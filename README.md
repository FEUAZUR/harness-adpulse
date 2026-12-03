# AdPulse - Harness Maxxing page

See whether your Meta ads really pay. AdPulse puts your Meta Ads spend next to the sales your business actually
received, ad by ad, and shows the net profit, the net ROAS and the real CPA. It does not rely on the purchases Meta
reports.

## What it shows

- **Active**: your campaigns, ad sets and ads that are running, with spend, real sales, CPA, profit and ROAS. You can
  hide a campaign from the page or pause a campaign, an ad set or an ad. Meta is only changed after you confirm.
- **Ended**: paused, rejected and deleted ads that spent or sold, with their lifetime figures. You can reactivate a
  paused ad from there.
- **Net profitability**: net revenue, net profit and net ROAS per campaign.
- **Log**: the pauses made from this page and the lines an agent adds (see below).
- **One date button**: Today, Yesterday, Last 7 days, This month, Since the start, or any two dates.
- **Languages**: English, French, Spanish, German, Chinese and Japanese, following the Harness language. Works in
  light and dark mode and on a phone.

## What it needs

1. **A Meta access token**, saved in **Settings -> Keys** under the name `META_ADS_TOKEN`.
   - It needs the `ads_read` permission. Add `ads_management` if you want the pause buttons to work.
   - A token from a system user of your Business Manager does not expire: Business settings -> Users -> System users
     -> Generate new token, with your ad account assigned to that user.
2. **Your ad account ID**: the number after `act_` in Ads Manager. Type it in the page's **Settings**.
3. **Your sales, sent to a Harness webhook.** Create one in **Settings -> Automate -> Webhooks**:
   - action **Store**;
   - name `Ad sales` (or any name, then type that name in the page's settings).

   Send it one call per paid sale, in JSON, from Stripe, Shopify, your backend, Zapier or n8n:

   ```json
   {"amount": 49.00, "ad": "Video - Morning routine", "source": "facebook", "renewal": false}
   ```

   | Field | Meaning | Also accepted |
   |---|---|---|
   | `amount` | amount paid, in the currency of your ad account | `value`, `total`, `revenue`, `price` |
   | `ad` | name or ID of the ad the buyer came from | `utm_content`, `ad_name`, `ad_id` |
   | `source` | where the buyer came from | `utm_source` |
   | `renewal` | `true` for a subscription renewal | `renew`, `recurring` |
   | `fbclid` | optional: present when the buyer clicked a Meta ad | `fbc` |
   | `at` | optional: time of the sale (ISO date or unix time); otherwise the time the webhook received it | `created_at`, `date` |

   To get the ad name on each sale, add `utm_source=facebook&utm_content={{ad.name}}` to the URL parameters of your
   ads (Ads Manager -> the ad -> Tracking -> URL parameters). Then save `utm_content` with the order and send it
   with the sale.

### How sales are counted

- A sale whose `ad` matches an ad of the account counts for that ad. The match is by ID, or by name ignoring case,
  spaces and punctuation.
- A sale with a Meta source or an `fbclid` but an unknown ad name shows on its own line, "Meta sales, ad not
  found". It counts in the totals.
- Every other sale (Google, organic, newsletter...) is ignored.
- **Net share** (settings): the part of a sale you keep after payment fees, taxes and exchange. For example, 85 means
  a sale of 100 brings 85 of net revenue. Leave it at 100 to work on gross amounts.
- **Maximum CPA** (settings, optional): any CPA above it shows in red.

## Log written by an agent

An agent (or a script) can add a line to the log. Each line is a JSON object appended to
`<state dir>/extensions/adpulse/log.jsonl`:

```json
{"at": 1767225600, "campaign": "Spring launch", "who": "agent", "kind": "budget", "text": "Budget 10 -> 15 USD/day"}
```

`at` is a unix time, or a short text such as `"12/03 08:35"`. `kind` picks the icon: `pause`, `activate`, `cut`,
`add`, `budget` or `keep`.

## What it sends where

- **Meta (graph.facebook.com)**: it reads your campaigns, ad sets, ads (with their thumbnails) and their insights.
  It sends a status change only when you click a pause or reactivate button and confirm.
- **Nothing else**: no other server and no analytics. Sales are read from your own Harness webhook. Meta answers
  are cached in the extension's folder for 5 minutes, the page reloads them every 5 minutes, and the Refresh
  button skips the cache.
- The thumbnails are loaded by your browser from Meta's servers.

## Install

Ask Claude in Harness Maxxing: *"Install the community extension AdPulse from `<repository URL>`"*. Claude checks it
first and shows you what it does.

Then open **Settings -> Pages -> Rescan** and open **AdPulse** under Extensions.

## Remove

Delete the folder `<workspace>/extensions/adpulse/`, then **Settings -> Pages -> Rescan**. Its data (settings,
cache, log) is in the extension's state folder; delete it too if you want. You can also delete the key
`META_ADS_TOKEN` and the webhook.

## Files

- `manifest.json`: the page declaration.
- `api.py`: the server side, Python standard library only. It calls the Meta API with a 10 s timeout per request.
- `page.js`: the page, in one file, because Harness serves only `page.js`.

License: MIT.
