"""AdPulse - Meta Ads spend matched with real sales (Harness Maxxing page extension).

Spend comes from the Meta Marketing API (key META_ADS_TOKEN, ad account chosen in the page settings).
Sales come from a Harness "store" webhook (Settings -> Automate -> Webhooks): one row per paid sale,
with the ad name (utm_content) so each sale is tied to its ad. Nothing is sent anywhere else.

Routes (GET/POST /api/ext/adpulse/<path>):
  GET  data?period=this_month|today|yesterday|last_7d|lifetime|custom&from=YYYY-MM-DD&to=YYYY-MM-DD&fresh=1
  GET  settings            POST settings {account, webhook, net_rate, cpa_max}
  POST hide {id, hide}     hide / show a campaign on the page (nothing changes on Meta)
  POST action {kind, id, op}   pause / activate a campaign, ad set or ad on Meta (the page asks first)
"""
import json
import re
import time
import urllib.error
import urllib.parse
import urllib.request
from datetime import date, datetime, timedelta, timezone
from pathlib import Path

GRAPH = "https://graph.facebook.com/v21.0"
PERIODS = ["today", "yesterday", "last_7d", "this_month", "lifetime"]
PRESET = {"today": "today", "yesterday": "yesterday", "last_7d": "last_7d", "this_month": "this_month",
          "lifetime": "maximum"}
ALL_STATUS = ["ACTIVE", "PAUSED", "CAMPAIGN_PAUSED", "ADSET_PAUSED", "IN_PROCESS", "PENDING_REVIEW", "PREAPPROVED",
              "DISAPPROVED", "WITH_ISSUES", "PENDING_BILLING_INFO", "ARCHIVED", "DELETED"]
LIVE = {"ACTIVE", "WITH_ISSUES"}
REVIEW = {"IN_PROCESS", "PENDING_REVIEW", "PREAPPROVED"}
META_SOURCES = ("facebook", "fb", "instagram", "ig", "meta", "messenger", "audience_network")
DEFAULTS = {"account": "", "webhook": "Ad sales", "net_rate": 100.0, "cpa_max": None}
TTL = {"today": 300, "yesterday": 1800, "last_7d": 900, "this_month": 600, "lifetime": 3600, "custom": 900}


# ---------------------------------------------------------------- small helpers
def _state(ctx):
    p = Path(ctx["state_dir"])
    p.mkdir(parents=True, exist_ok=True)
    return p


def _read(ctx, name, default):
    f = _state(ctx) / name
    try:
        return json.loads(f.read_text())
    except (OSError, ValueError):
        return default


def _write(ctx, name, data):
    f = _state(ctx) / name
    tmp = f.with_suffix(".tmp")
    tmp.write_text(json.dumps(data))
    tmp.replace(f)


def _settings(ctx):
    s = dict(DEFAULTS)
    s.update(_read(ctx, "settings.json", {}))
    return s


def _q(query, k, default=""):
    v = (query or {}).get(k, default)
    return (v[0] if v else default) if isinstance(v, list) else v


def norm(name):
    return re.sub(r"[^0-9a-z]+", " ", str(name or "").lower()).strip()


def _num(v):
    try:
        return float(v)
    except (TypeError, ValueError):
        return 0.0


class MetaError(Exception):
    pass


def _get(token, path, **params):
    """One Graph API GET, following paging (each request <= 10 s)."""
    params["access_token"] = token
    url = f"{GRAPH}/{path}?" + urllib.parse.urlencode(params)
    out, pages = [], 0
    while url and pages < 20:
        try:
            with urllib.request.urlopen(urllib.request.Request(url), timeout=10) as r:
                d = json.loads(r.read().decode())
        except urllib.error.HTTPError as e:
            try:
                msg = json.loads(e.read().decode()).get("error", {}).get("message", "")
            except ValueError:
                msg = ""
            raise MetaError(msg or f"HTTP {e.code}") from None
        except (urllib.error.URLError, TimeoutError) as e:
            raise MetaError(str(getattr(e, "reason", e))) from None
        if "data" not in d:
            return d
        out += d["data"]
        url = (d.get("paging") or {}).get("next")
        pages += 1
    return out


def _cached(ctx, key, ttl, fresh, fn):
    cache = _read(ctx, "cache.json", {})
    hit = cache.get(key)
    if hit and not fresh and time.time() - hit["at"] < ttl:
        return hit["v"], hit["at"]
    v = fn()
    cache = {k: c for k, c in cache.items() if time.time() - c["at"] < 86400}
    cache[key] = {"at": time.time(), "v": v}
    _write(ctx, "cache.json", cache)
    return v, cache[key]["at"]


# ---------------------------------------------------------------- Meta
def _act(account):
    a = re.sub(r"[^0-9]", "", str(account or ""))
    return f"act_{a}" if a else ""


def _structure(token, act):
    filt = json.dumps([{"field": "effective_status", "operator": "IN", "value": ALL_STATUS}])
    acc = _get(token, act, fields="name,currency,timezone_name")
    camps = _get(token, f"{act}/campaigns", fields="id,name,effective_status,daily_budget,lifetime_budget",
                 filtering=filt, limit=200)
    sets = _get(token, f"{act}/adsets", fields="id,name,campaign_id,effective_status,daily_budget",
                filtering=filt, limit=300)
    ads = _get(token, f"{act}/ads", fields="id,name,adset_id,campaign_id,effective_status,updated_time,"
                                           "creative{thumbnail_url}", filtering=filt, limit=500)
    return {"account": {"name": acc.get("name"), "currency": acc.get("currency") or "",
                        "timezone": acc.get("timezone_name") or "UTC"},
            "campaigns": [{"id": c["id"], "name": c.get("name", ""), "status": c.get("effective_status"),
                           "budget": _num(c.get("daily_budget")) / 100 or None} for c in camps],
            "sets": [{"id": s["id"], "name": s.get("name", ""), "campaign": s.get("campaign_id"),
                      "status": s.get("effective_status"), "budget": _num(s.get("daily_budget")) / 100 or None}
                     for s in sets],
            "ads": [{"id": a["id"], "name": a.get("name", ""), "set": a.get("adset_id"), "campaign": a.get("campaign_id"),
                     "status": a.get("effective_status"), "updated": a.get("updated_time"),
                     "thumb": ((a.get("creative") or {}).get("thumbnail_url"))} for a in ads]}


def _purchases(row):
    best = 0.0
    for a in row.get("actions") or []:
        if a.get("action_type") in ("purchase", "omni_purchase", "offsite_conversion.fb_pixel_purchase"):
            best = max(best, _num(a.get("value")))
    return best


def _insights(token, act, preset=None, since=None, until=None):
    p = {"level": "ad", "fields": "ad_id,spend,impressions,clicks,actions", "limit": 500,
         "filtering": json.dumps([{"field": "ad.effective_status", "operator": "IN", "value": ALL_STATUS}])}
    if preset:
        p["date_preset"] = preset
    else:
        p["time_range"] = json.dumps({"since": since, "until": until})
    return {r["ad_id"]: {"spend": _num(r.get("spend")), "impr": _num(r.get("impressions")),
                         "clicks": _num(r.get("clicks")), "buys": _purchases(r)}
            for r in _get(token, f"{act}/insights", **p)}


def _bounds(period, tzname, d_from=None, d_to=None):
    """Start/end (unix) of the period in the ad account's time zone, the way Meta counts days."""
    try:
        from zoneinfo import ZoneInfo
        tz = ZoneInfo(tzname)
    except Exception:
        tz = timezone.utc
    today = datetime.now(tz).date()
    rng = {"today": (today, today), "yesterday": (today - timedelta(days=1),) * 2,
           "last_7d": (today - timedelta(days=7), today - timedelta(days=1)),
           "this_month": (today.replace(day=1), today), "lifetime": (date(2000, 1, 1), today)}
    lo, hi = (d_from, d_to) if period == "custom" else rng[period]
    start = datetime.combine(lo, datetime.min.time(), tz).timestamp()
    end = datetime.combine(hi + timedelta(days=1), datetime.min.time(), tz).timestamp()
    return start, end


# ---------------------------------------------------------------- sales (Harness webhook rows)
def _sales(ctx, hook):
    """[{at, amount, ad, source, renewal}] from the "store" webhook named in the settings."""
    fn = ctx.get("webhook_data")
    if not fn or not hook:
        return []
    rows, after = [], -1
    for _ in range(50):
        batch = fn(hook, after=after, limit=1000)
        if not batch:
            break
        rows += batch
        after = batch[-1]["id"]
        if len(batch) < 1000:
            break
    out = []
    for r in rows:
        d = r.get("fields") or (r.get("data") if isinstance(r.get("data"), dict) else {}) or {}
        pick = lambda *ks: next((d[k] for k in ks if d.get(k) not in (None, "")), None)
        amount = _num(pick("amount", "value", "total", "revenue", "price"))
        if not amount:
            continue
        at = pick("at", "created_at", "date", "time")
        ts = r.get("at") or time.time()
        if at is not None:
            try:
                ts = float(at) / (1000 if float(at) > 1e11 else 1)
            except (TypeError, ValueError):
                try:
                    ts = datetime.fromisoformat(str(at).replace("Z", "+00:00")).timestamp()
                except ValueError:
                    pass
        out.append({"at": ts, "amount": amount, "ad": str(pick("ad", "utm_content", "ad_name", "ad_id") or ""),
                    "source": str(pick("source", "utm_source") or "").lower(),
                    "fbclid": bool(pick("fbclid", "fbc")),
                    "renewal": str(pick("renewal", "renew", "recurring") or "").lower() in ("1", "true", "yes")})
    return out


# ---------------------------------------------------------------- view
def _state_of(status):
    if status in LIVE:
        return "on"
    if status in REVIEW:
        return "review"
    if status == "DISAPPROVED":
        return "refused"
    if status == "DELETED":
        return "deleted"
    return "off"


def _match(sales, ads, start, end, net_rate):
    """{ad id: {sales, renew, net}} + unknown (Meta trace, ad not found) + other (no Meta trace)."""
    by_id = {a["id"]: a["id"] for a in ads}
    by_name = {}
    for a in ads:
        by_name.setdefault(norm(a["name"]), a["id"])
    per, unknown = {}, {"sales": 0, "renew": 0, "net": 0.0}
    for s in sales:
        if not (start <= s["at"] < end):
            continue
        aid = by_id.get(s["ad"].strip()) or by_name.get(norm(s["ad"])) if s["ad"] else None
        meta_trace = s["fbclid"] or any(s["source"] == k or s["source"].startswith(k + " ") or
                                        s["source"].startswith(k + "/") for k in META_SOURCES)
        if not aid and not meta_trace:
            continue
        b = per.setdefault(aid, {"sales": 0, "renew": 0, "net": 0.0}) if aid else unknown
        b["renew" if s["renewal"] else "sales"] += 1
        b["net"] += s["amount"] * net_rate / 100
    return per, unknown


def _row(name, spend=0.0, buys=0.0, impr=0.0, clicks=0.0, sales=0, renew=0, net=0.0, **extra):
    r = dict(name=name, spend=round(spend, 2), buys=buys, impr=int(impr), clicks=int(clicks), sales=sales, renew=renew,
             net=round(net, 2), profit=round(net - spend, 2), roas=round(net / spend, 2) if spend else None)
    r.update(extra)
    return r


def _view(st, stats, life, per, life_per, unknown, hidden, log):
    sets = {s["id"]: s for s in st["sets"]}
    active, archived, by_camp = [], [], []
    tot = {"spend": 0.0, "net": 0.0, "sales": 0, "renew": 0, "buys": 0.0}
    keys = ("spend", "buys", "impr", "clicks", "sales", "renew", "net")
    for c in st["campaigns"]:
        if c["id"] in hidden:
            continue
        acc = dict.fromkeys(keys, 0)
        groups = []
        for s in [s for s in st["sets"] if s["campaign"] == c["id"]]:
            g_acc, rows = dict.fromkeys(keys, 0), []
            for a in [a for a in st["ads"] if a["set"] == s["id"]]:
                v = dict(stats.get(a["id"]) or {}, **(per.get(a["id"]) or {}))
                for k in keys:
                    g_acc[k] += v.get(k, 0)
                state = _state_of(a["status"])
                if state in ("on", "review") and _state_of(s["status"]) in ("on", "review") \
                        and _state_of(c["status"]) in ("on", "review"):
                    rows.append(_row(a["name"], **{k: v.get(k, 0) for k in keys}, id=a["id"], state=state,
                                     thumb=a.get("thumb")))
                else:
                    lv = dict(life.get(a["id"]) or {}, **(life_per.get(a["id"]) or {}))
                    if lv.get("spend") or lv.get("sales") or lv.get("renew"):
                        archived.append(_row(a["name"], **{k: lv.get(k, 0) for k in keys}, id=a["id"],
                                             state=_state_of(a["status"]) if state not in ("on", "review") else "off",
                                             thumb=a.get("thumb"), campaign=c["name"], at=a.get("updated")))
            if rows:
                groups.append(_row(s["name"], **g_acc, id=s["id"], budget=s.get("budget"), ads=rows))
            for k in keys:
                acc[k] += g_acc[k]
        for k in tot:
            tot[k] += acc[k]
        if acc["spend"] or acc["net"]:
            by_camp.append(_row(c["name"], **acc, id=c["id"]))
        if groups:
            active.append(_row(c["name"], **acc, id=c["id"], budget=c.get("budget"), groups=groups))
    if unknown["sales"] or unknown["renew"]:
        tot["sales"] += unknown["sales"]
        tot["renew"] += unknown["renew"]
        tot["net"] += unknown["net"]
    archived.sort(key=lambda r: str(r.get("at") or ""), reverse=True)
    by_camp.sort(key=lambda r: -r["spend"])
    sold = tot["sales"] + tot["renew"]
    kpi = dict(spend=round(tot["spend"], 2), net=round(tot["net"], 2), profit=round(tot["net"] - tot["spend"], 2),
               roas=round(tot["net"] / tot["spend"], 2) if tot["spend"] else None, sales=sold, buys=round(tot["buys"]),
               cps=round(tot["spend"] / sold, 2) if sold else None)
    return active, archived, by_camp, kpi


def _data(ctx, query):
    s = _settings(ctx)
    token, act = ctx["secret"]("META_ADS_TOKEN"), _act(s["account"])
    setup = {"token": bool(token), "account": bool(act), "webhook": s["webhook"]}
    if not token or not act:
        return {"setup": setup, "settings": s, "periods": PERIODS}
    period = _q(query, "period", "this_month")
    fresh = _q(query, "fresh") == "1"
    d_from = d_to = None
    if period == "custom":
        try:
            d_from, d_to = sorted([date.fromisoformat(_q(query, "from")), date.fromisoformat(_q(query, "to"))])
        except ValueError:
            period = "this_month"
    if period not in PERIODS and period != "custom":
        period = "this_month"
    try:
        st, at = _cached(ctx, f"structure:{act}", 900, fresh, lambda: _structure(token, act))
        if period == "custom":
            stats, _ = _cached(ctx, f"ins:{act}:{d_from}:{d_to}", TTL["custom"], fresh,
                               lambda: _insights(token, act, since=d_from.isoformat(), until=d_to.isoformat()))
        else:
            stats, _ = _cached(ctx, f"ins:{act}:{period}", TTL[period], fresh,
                               lambda: _insights(token, act, preset=PRESET[period]))
        life = stats if period == "lifetime" else _cached(ctx, f"ins:{act}:lifetime", TTL["lifetime"], fresh,
                                                          lambda: _insights(token, act, preset="maximum"))[0]
    except MetaError as e:
        return {"setup": setup, "settings": s, "periods": PERIODS, "error": str(e)[:300]}
    sales = _sales(ctx, s["webhook"])
    tzname = st["account"]["timezone"]
    start, end = _bounds(period, tzname, d_from, d_to)
    per, unknown = _match(sales, st["ads"], start, end, float(s["net_rate"] or 100))
    lstart, lend = _bounds("lifetime", tzname)
    life_per, _ = _match(sales, st["ads"], lstart, lend, float(s["net_rate"] or 100))
    hidden = set(_read(ctx, "hidden.json", []))
    log = []
    try:
        for line in (_state(ctx) / "log.jsonl").read_text().splitlines()[-200:]:
            try:
                log.append(json.loads(line))
            except ValueError:
                pass
    except OSError:
        pass
    active, archived, by_camp, kpi = _view(st, stats, life, per, life_per, unknown, hidden, log)
    return {"setup": setup, "settings": s, "periods": PERIODS, "period": period, "updated": at,
            "range": {"from": d_from.isoformat(), "to": d_to.isoformat()} if d_from else None,
            "account": st["account"], "kpi": kpi, "active": active, "archived": archived, "campaigns": by_camp,
            "unknown": dict(unknown, net=round(unknown["net"], 2)) if (unknown["sales"] or unknown["renew"]) else None, "sales_rows": len(sales),
            "hidden": [{"id": c["id"], "name": c["name"]} for c in st["campaigns"] if c["id"] in hidden],
            "log": list(reversed(log))[:100]}


def _log(ctx, entry):
    with open(_state(ctx) / "log.jsonl", "a") as f:
        f.write(json.dumps(entry, ensure_ascii=False) + "\n")


def _action(ctx, body):
    body = body or {}
    kind, oid, op = body.get("kind"), str(body.get("id") or ""), body.get("op")
    if kind not in ("campaign", "set", "ad") or op not in ("pause", "activate") or not oid.isdigit():
        return {"ok": False, "error": "bad_request"}
    token = ctx["secret"]("META_ADS_TOKEN")
    if not token:
        return {"ok": False, "error": "no_key", "keys": ["META_ADS_TOKEN"]}
    data = urllib.parse.urlencode({"status": "PAUSED" if op == "pause" else "ACTIVE", "access_token": token}).encode()
    try:
        with urllib.request.urlopen(urllib.request.Request(f"{GRAPH}/{oid}", data=data, method="POST"), timeout=10) as r:
            ok = json.loads(r.read().decode()).get("success", False)
    except urllib.error.HTTPError as e:
        try:
            msg = json.loads(e.read().decode()).get("error", {}).get("message", "")
        except ValueError:
            msg = ""
        return {"ok": False, "error": "meta", "message": msg or f"HTTP {e.code}"}
    except (urllib.error.URLError, TimeoutError) as e:
        return {"ok": False, "error": "meta", "message": str(getattr(e, "reason", e))}
    if ok:
        _log(ctx, {"at": int(time.time()), "kind": kind, "op": op, "who": "page",
                   "campaign": str(body.get("campaign") or ""), "text": str(body.get("name") or oid)})
        _write(ctx, "cache.json", {})
    return {"ok": bool(ok)}


def handle(ctx, method, path, query, body):
    if method == "GET" and path == "data":
        return _data(ctx, query)
    if path == "settings":
        if method == "POST":
            b, s = body or {}, _settings(ctx)
            if "account" in b:
                s["account"] = re.sub(r"[^0-9]", "", str(b["account"]))[:30]
            if "webhook" in b:
                s["webhook"] = str(b["webhook"]).strip()[:80]
            if "net_rate" in b:
                s["net_rate"] = min(100.0, max(1.0, _num(b["net_rate"]) or 100.0))
            if "cpa_max" in b:
                s["cpa_max"] = _num(b["cpa_max"]) or None
            _write(ctx, "settings.json", s)
            _write(ctx, "cache.json", {})
        return {"settings": _settings(ctx)}
    if method == "POST" and path == "hide":
        b = body or {}
        cid = str(b.get("id") or "")
        hid = set(_read(ctx, "hidden.json", []))
        if cid.isdigit():
            (hid.add if b.get("hide") else hid.discard)(cid)
            _write(ctx, "hidden.json", sorted(hid))
        return {"hidden": sorted(hid)}
    if method == "POST" and path == "action":
        return _action(ctx, body)
    return {"error": "not_found", "message": f"{method} {path}"}
