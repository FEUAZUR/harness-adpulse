// AdPulse - Meta Ads spend matched with real sales. Harness Maxxing page extension (one file: Harness serves only page.js).
const D = {
  en: {
    title: "AdPulse", updated: "Updated {ago}", never: "never", now: "just now", minAgo: "{n} min ago", hAgo: "{n} h ago", dAgo: "{n} d ago",
    refresh: "Refresh", settings: "Settings", readFail: "Could not read: {e}", metaError: "Meta answered: {e}",
    tabActive: "Active", tabArchived: "Ended", tabProfit: "Net profitability", tabLog: "Log",
    today: "Today", yesterday: "Yesterday", last_7d: "Last 7 days", this_month: "This month", lifetime: "Since the start",
    custom: "Dates", from: "From", to: "To", apply: "Apply",
    kSpend: "Ad spend", kNet: "Net revenue", kNetHint: "real sales x {rate} %", kProfit: "Net profit", kProfitHint: "net revenue - spend",
    kRoas: "Net ROAS", kRoasHint: "net revenue / spend", kCpa: "Real CPA", kCpaHint: "{sales} real sales · {buys} reported by Meta",
    on: "Active", review: "In review", refused: "Rejected", deleted: "Deleted", off: "Paused",
    colAd: "Ad", colCampaign: "Campaign", colSpend: "Spend", colSales: "Sales", colCpa: "CPA", colProfit: "Profit", colRoas: "ROAS",
    colNet: "Net revenue", colNetProfit: "Net profit", colNetRoas: "Net ROAS", cpaTitle: "Spend / real sales",
    activeTitle: "Campaigns", emptyActive: "No active ad", emptyActiveSub: "Nothing is running on this ad account.",
    perDay: "{v} {cur}/day", pauseCampaign: "Pause the campaign", pauseGroup: "Pause the ad set", pauseAd: "Pause the ad",
    hide: "Hide from this page", hiddenLabel: "Hidden:", show: "Show",
    unknown: "Meta sales, ad not found", unknownTitle: "Sales with a Meta source or an fbclid whose ad name matches no ad of the account",
    archTitle: "Ended ads", archSub: "Paused, rejected or deleted · lifetime figures", archEmpty: "No ended ad with spend or sales.", reactivate: "Reactivate",
    profitTitle: "Net profitability by campaign", profitSub: "Net revenue = sales x {rate} % (set the share in the settings)",
    logTitle: "Log", logEmpty: "Nothing logged yet. Pauses made from this page and lines an agent adds to log.jsonl show here.", logMore: "See the whole log",
    confirmPause: "Pause \"{name}\" on Meta?", confirmActivate: "Activate \"{name}\" on Meta?", donePause: "{name} paused.", doneActivate: "{name} activated.",
    noKey: "Add {keys} in Settings -> Keys.", failed: "Failed: {e}",
    setupTitle: "Connect your Meta ad account", setupToken: "Add META_ADS_TOKEN in Settings -> Keys: a Meta access token with ads_read (ads_management to pause from this page).",
    setupAccount: "Type your ad account ID in the settings.", setupSales: "Send each paid sale to a Harness webhook named \"{hook}\" (action Store) with amount, ad (utm_content), source (utm_source) and renewal. The README shows how.",
    noSales: "No sale received yet on the webhook \"{hook}\": spend shows, revenue stays at 0 until sales arrive.",
    sAccount: "Ad account ID", sAccountHint: "the number after act_", sWebhook: "Sales webhook", sWebhookHint: "name of a Store webhook (Settings -> Automate -> Webhooks)",
    sRate: "Net share of a sale (%)", sRateHint: "what you keep after fees, taxes and exchange; 100 = gross", sCpa: "Maximum CPA", sCpaHint: "a CPA above it shows in red; empty = no limit",
    save: "Save", cancel: "Cancel", agent: "agent", page: "this page",
  },
  fr: {
    title: "AdPulse", updated: "Mis à jour {ago}", never: "jamais", now: "à l'instant", minAgo: "il y a {n} min", hAgo: "il y a {n} h", dAgo: "il y a {n} j",
    refresh: "Actualiser", settings: "Réglages", readFail: "Lecture impossible : {e}", metaError: "Réponse de Meta : {e}",
    tabActive: "Actives", tabArchived: "Terminées", tabProfit: "Rentabilité nette", tabLog: "Journal",
    today: "Aujourd'hui", yesterday: "Hier", last_7d: "7 derniers jours", this_month: "Ce mois", lifetime: "Depuis le début",
    custom: "Dates", from: "Du", to: "Au", apply: "Appliquer",
    kSpend: "Dépense pubs", kNet: "Revenu net", kNetHint: "ventes réelles x {rate} %", kProfit: "Profit net", kProfitHint: "revenu net - dépense",
    kRoas: "ROAS net", kRoasHint: "revenu net / dépense", kCpa: "CPA réel", kCpaHint: "{sales} ventes réelles · {buys} déclarées par Meta",
    on: "Active", review: "En examen", refused: "Refusée", deleted: "Supprimée", off: "En pause",
    colAd: "Pub", colCampaign: "Campagne", colSpend: "Dépense", colSales: "Ventes", colCpa: "CPA", colProfit: "Profit", colRoas: "ROAS",
    colNet: "Revenu net", colNetProfit: "Profit net", colNetRoas: "ROAS net", cpaTitle: "Dépense / ventes réelles",
    activeTitle: "Campagnes", emptyActive: "Aucune pub active", emptyActiveSub: "Rien ne tourne sur ce compte publicitaire.",
    perDay: "{v} {cur}/j", pauseCampaign: "Mettre la campagne en pause", pauseGroup: "Mettre l'ensemble en pause", pauseAd: "Mettre la pub en pause",
    hide: "Masquer de cette page", hiddenLabel: "Masquées :", show: "Afficher",
    unknown: "Ventes Meta, pub introuvable", unknownTitle: "Ventes avec une source Meta ou un fbclid dont le nom de pub ne correspond à aucune pub du compte",
    archTitle: "Pubs terminées", archSub: "En pause, refusées ou supprimées · chiffres depuis le début", archEmpty: "Aucune pub terminée avec dépense ou vente.", reactivate: "Réactiver",
    profitTitle: "Rentabilité nette par campagne", profitSub: "Revenu net = ventes x {rate} % (part réglable dans les réglages)",
    logTitle: "Journal", logEmpty: "Rien pour l'instant. Les pauses faites depuis cette page et les lignes qu'un agent ajoute à log.jsonl s'affichent ici.", logMore: "Voir tout le journal",
    confirmPause: "Mettre « {name} » en pause sur Meta ?", confirmActivate: "Activer « {name} » sur Meta ?", donePause: "{name} en pause.", doneActivate: "{name} activée.",
    noKey: "Ajoutez {keys} dans Réglages -> Clés.", failed: "Échec : {e}",
    setupTitle: "Connectez votre compte publicitaire Meta", setupToken: "Ajoutez META_ADS_TOKEN dans Réglages -> Clés : un jeton d'accès Meta avec ads_read (ads_management pour mettre en pause depuis cette page).",
    setupAccount: "Saisissez l'ID de votre compte publicitaire dans les réglages.", setupSales: "Envoyez chaque vente payée à un webhook Harness nommé « {hook} » (action Stocker) avec amount, ad (utm_content), source (utm_source) et renewal. Le README explique comment.",
    noSales: "Aucune vente reçue sur le webhook « {hook} » : la dépense s'affiche, le revenu reste à 0 jusqu'aux premières ventes.",
    sAccount: "ID du compte publicitaire", sAccountHint: "le numéro après act_", sWebhook: "Webhook des ventes", sWebhookHint: "nom d'un webhook Stocker (Réglages -> Automatiser -> Webhooks)",
    sRate: "Part nette d'une vente (%)", sRateHint: "ce qui reste après frais, taxes et change ; 100 = brut", sCpa: "CPA maximum", sCpaHint: "un CPA au-dessus s'affiche en rouge ; vide = sans limite",
    save: "Enregistrer", cancel: "Annuler", agent: "agent", page: "cette page",
  },
  es: {
    title: "AdPulse", updated: "Actualizado {ago}", never: "nunca", now: "ahora mismo", minAgo: "hace {n} min", hAgo: "hace {n} h", dAgo: "hace {n} d",
    refresh: "Actualizar", settings: "Ajustes", readFail: "No se pudo leer: {e}", metaError: "Respuesta de Meta: {e}",
    tabActive: "Activos", tabArchived: "Terminados", tabProfit: "Rentabilidad neta", tabLog: "Registro",
    today: "Hoy", yesterday: "Ayer", last_7d: "Últimos 7 días", this_month: "Este mes", lifetime: "Desde el inicio",
    custom: "Fechas", from: "Del", to: "Al", apply: "Aplicar",
    kSpend: "Gasto en anuncios", kNet: "Ingreso neto", kNetHint: "ventas reales x {rate} %", kProfit: "Beneficio neto", kProfitHint: "ingreso neto - gasto",
    kRoas: "ROAS neto", kRoasHint: "ingreso neto / gasto", kCpa: "CPA real", kCpaHint: "{sales} ventas reales · {buys} declaradas por Meta",
    on: "Activo", review: "En revisión", refused: "Rechazado", deleted: "Eliminado", off: "En pausa",
    colAd: "Anuncio", colCampaign: "Campaña", colSpend: "Gasto", colSales: "Ventas", colCpa: "CPA", colProfit: "Beneficio", colRoas: "ROAS",
    colNet: "Ingreso neto", colNetProfit: "Beneficio neto", colNetRoas: "ROAS neto", cpaTitle: "Gasto / ventas reales",
    activeTitle: "Campañas", emptyActive: "Ningún anuncio activo", emptyActiveSub: "No hay nada en marcha en esta cuenta publicitaria.",
    perDay: "{v} {cur}/día", pauseCampaign: "Pausar la campaña", pauseGroup: "Pausar el conjunto", pauseAd: "Pausar el anuncio",
    hide: "Ocultar de esta página", hiddenLabel: "Ocultas:", show: "Mostrar",
    unknown: "Ventas de Meta, anuncio no encontrado", unknownTitle: "Ventas con fuente Meta o fbclid cuyo nombre de anuncio no coincide con ningún anuncio de la cuenta",
    archTitle: "Anuncios terminados", archSub: "En pausa, rechazados o eliminados · cifras desde el inicio", archEmpty: "Ningún anuncio terminado con gasto o ventas.", reactivate: "Reactivar",
    profitTitle: "Rentabilidad neta por campaña", profitSub: "Ingreso neto = ventas x {rate} % (ajústalo en los ajustes)",
    logTitle: "Registro", logEmpty: "Nada todavía. Las pausas hechas desde esta página y las líneas que un agente añade a log.jsonl aparecen aquí.", logMore: "Ver todo el registro",
    confirmPause: "¿Pausar «{name}» en Meta?", confirmActivate: "¿Activar «{name}» en Meta?", donePause: "{name} en pausa.", doneActivate: "{name} activado.",
    noKey: "Añade {keys} en Ajustes -> Claves.", failed: "Error: {e}",
    setupTitle: "Conecta tu cuenta publicitaria de Meta", setupToken: "Añade META_ADS_TOKEN en Ajustes -> Claves: un token de acceso de Meta con ads_read (ads_management para pausar desde esta página).",
    setupAccount: "Escribe el ID de tu cuenta publicitaria en los ajustes.", setupSales: "Envía cada venta pagada a un webhook de Harness llamado «{hook}» (acción Guardar) con amount, ad (utm_content), source (utm_source) y renewal. El README explica cómo.",
    noSales: "Aún no hay ventas en el webhook «{hook}»: el gasto se muestra, el ingreso queda en 0 hasta las primeras ventas.",
    sAccount: "ID de la cuenta publicitaria", sAccountHint: "el número después de act_", sWebhook: "Webhook de ventas", sWebhookHint: "nombre de un webhook Guardar (Ajustes -> Automatizar -> Webhooks)",
    sRate: "Parte neta de una venta (%)", sRateHint: "lo que queda tras comisiones, impuestos y cambio; 100 = bruto", sCpa: "CPA máximo", sCpaHint: "un CPA mayor se muestra en rojo; vacío = sin límite",
    save: "Guardar", cancel: "Cancelar", agent: "agente", page: "esta página",
  },
  de: {
    title: "AdPulse", updated: "Aktualisiert {ago}", never: "nie", now: "gerade eben", minAgo: "vor {n} Min.", hAgo: "vor {n} Std.", dAgo: "vor {n} T.",
    refresh: "Aktualisieren", settings: "Einstellungen", readFail: "Lesen fehlgeschlagen: {e}", metaError: "Antwort von Meta: {e}",
    tabActive: "Aktiv", tabArchived: "Beendet", tabProfit: "Nettorentabilität", tabLog: "Protokoll",
    today: "Heute", yesterday: "Gestern", last_7d: "Letzte 7 Tage", this_month: "Dieser Monat", lifetime: "Seit Beginn",
    custom: "Datum", from: "Von", to: "Bis", apply: "Anwenden",
    kSpend: "Werbeausgaben", kNet: "Nettoumsatz", kNetHint: "echte Verkäufe x {rate} %", kProfit: "Nettogewinn", kProfitHint: "Nettoumsatz - Ausgaben",
    kRoas: "Netto-ROAS", kRoasHint: "Nettoumsatz / Ausgaben", kCpa: "Echter CPA", kCpaHint: "{sales} echte Verkäufe · {buys} von Meta gemeldet",
    on: "Aktiv", review: "In Prüfung", refused: "Abgelehnt", deleted: "Gelöscht", off: "Pausiert",
    colAd: "Anzeige", colCampaign: "Kampagne", colSpend: "Ausgaben", colSales: "Verkäufe", colCpa: "CPA", colProfit: "Gewinn", colRoas: "ROAS",
    colNet: "Nettoumsatz", colNetProfit: "Nettogewinn", colNetRoas: "Netto-ROAS", cpaTitle: "Ausgaben / echte Verkäufe",
    activeTitle: "Kampagnen", emptyActive: "Keine aktive Anzeige", emptyActiveSub: "Auf diesem Werbekonto läuft nichts.",
    perDay: "{v} {cur}/Tag", pauseCampaign: "Kampagne pausieren", pauseGroup: "Anzeigengruppe pausieren", pauseAd: "Anzeige pausieren",
    hide: "Auf dieser Seite ausblenden", hiddenLabel: "Ausgeblendet:", show: "Anzeigen",
    unknown: "Meta-Verkäufe, Anzeige nicht gefunden", unknownTitle: "Verkäufe mit Meta-Quelle oder fbclid, deren Anzeigenname zu keiner Anzeige des Kontos passt",
    archTitle: "Beendete Anzeigen", archSub: "Pausiert, abgelehnt oder gelöscht · Zahlen seit Beginn", archEmpty: "Keine beendete Anzeige mit Ausgaben oder Verkäufen.", reactivate: "Reaktivieren",
    profitTitle: "Nettorentabilität nach Kampagne", profitSub: "Nettoumsatz = Verkäufe x {rate} % (in den Einstellungen änderbar)",
    logTitle: "Protokoll", logEmpty: "Noch nichts. Pausen von dieser Seite und Zeilen, die ein Agent in log.jsonl schreibt, erscheinen hier.", logMore: "Ganzes Protokoll ansehen",
    confirmPause: "„{name}“ auf Meta pausieren?", confirmActivate: "„{name}“ auf Meta aktivieren?", donePause: "{name} pausiert.", doneActivate: "{name} aktiviert.",
    noKey: "Füge {keys} unter Einstellungen -> Schlüssel hinzu.", failed: "Fehlgeschlagen: {e}",
    setupTitle: "Verbinde dein Meta-Werbekonto", setupToken: "Füge META_ADS_TOKEN unter Einstellungen -> Schlüssel hinzu: ein Meta-Zugriffstoken mit ads_read (ads_management, um hier zu pausieren).",
    setupAccount: "Trage die ID deines Werbekontos in den Einstellungen ein.", setupSales: "Sende jeden bezahlten Verkauf an einen Harness-Webhook namens „{hook}“ (Aktion Speichern) mit amount, ad (utm_content), source (utm_source) und renewal. Das README zeigt, wie.",
    noSales: "Noch kein Verkauf auf dem Webhook „{hook}“: Ausgaben werden angezeigt, der Umsatz bleibt bei 0 bis zu den ersten Verkäufen.",
    sAccount: "Werbekonto-ID", sAccountHint: "die Zahl nach act_", sWebhook: "Verkaufs-Webhook", sWebhookHint: "Name eines Speichern-Webhooks (Einstellungen -> Automatisieren -> Webhooks)",
    sRate: "Nettoanteil eines Verkaufs (%)", sRateHint: "was nach Gebühren, Steuern und Wechselkurs bleibt; 100 = brutto", sCpa: "Maximaler CPA", sCpaHint: "ein höherer CPA wird rot angezeigt; leer = keine Grenze",
    save: "Speichern", cancel: "Abbrechen", agent: "Agent", page: "diese Seite",
  },
  zh: {
    title: "AdPulse", updated: "更新于 {ago}", never: "从未", now: "刚刚", minAgo: "{n} 分钟前", hAgo: "{n} 小时前", dAgo: "{n} 天前",
    refresh: "刷新", settings: "设置", readFail: "读取失败：{e}", metaError: "Meta 返回：{e}",
    tabActive: "投放中", tabArchived: "已结束", tabProfit: "净盈利", tabLog: "日志",
    today: "今天", yesterday: "昨天", last_7d: "最近 7 天", this_month: "本月", lifetime: "自开始以来",
    custom: "日期", from: "从", to: "到", apply: "应用",
    kSpend: "广告花费", kNet: "净收入", kNetHint: "真实销售 x {rate} %", kProfit: "净利润", kProfitHint: "净收入 - 花费",
    kRoas: "净 ROAS", kRoasHint: "净收入 / 花费", kCpa: "真实 CPA", kCpaHint: "{sales} 笔真实销售 · Meta 上报 {buys} 笔",
    on: "投放中", review: "审核中", refused: "已拒绝", deleted: "已删除", off: "已暂停",
    colAd: "广告", colCampaign: "广告系列", colSpend: "花费", colSales: "销售", colCpa: "CPA", colProfit: "利润", colRoas: "ROAS",
    colNet: "净收入", colNetProfit: "净利润", colNetRoas: "净 ROAS", cpaTitle: "花费 / 真实销售",
    activeTitle: "广告系列", emptyActive: "没有投放中的广告", emptyActiveSub: "此广告账户上没有在投放的内容。",
    perDay: "{v} {cur}/天", pauseCampaign: "暂停广告系列", pauseGroup: "暂停广告组", pauseAd: "暂停广告",
    hide: "在此页隐藏", hiddenLabel: "已隐藏：", show: "显示",
    unknown: "Meta 销售，未找到广告", unknownTitle: "来源为 Meta 或带 fbclid、但广告名与账户内任何广告都不匹配的销售",
    archTitle: "已结束的广告", archSub: "已暂停、被拒或已删除 · 自开始以来的数据", archEmpty: "没有有花费或销售的已结束广告。", reactivate: "重新启用",
    profitTitle: "按广告系列的净盈利", profitSub: "净收入 = 销售 x {rate} %（可在设置中调整）",
    logTitle: "日志", logEmpty: "暂无记录。在此页的暂停操作以及代理写入 log.jsonl 的内容会显示在这里。", logMore: "查看全部日志",
    confirmPause: "在 Meta 上暂停「{name}」？", confirmActivate: "在 Meta 上启用「{name}」？", donePause: "{name} 已暂停。", doneActivate: "{name} 已启用。",
    noKey: "请在 设置 -> 密钥 中添加 {keys}。", failed: "失败：{e}",
    setupTitle: "连接你的 Meta 广告账户", setupToken: "在 设置 -> 密钥 中添加 META_ADS_TOKEN：带 ads_read 权限的 Meta 访问令牌（在此页暂停需 ads_management）。",
    setupAccount: "在设置中填写你的广告账户 ID。", setupSales: "将每笔已付款销售发送到名为「{hook}」的 Harness 网络钩子（动作：存储），包含 amount、ad (utm_content)、source (utm_source) 和 renewal。README 有说明。",
    noSales: "网络钩子「{hook}」尚未收到销售：花费会显示，收入在首笔销售前保持为 0。",
    sAccount: "广告账户 ID", sAccountHint: "act_ 后面的数字", sWebhook: "销售网络钩子", sWebhookHint: "一个存储类网络钩子的名称（设置 -> 自动化 -> 网络钩子）",
    sRate: "每笔销售的净占比 (%)", sRateHint: "扣除手续费、税费和汇率后剩下的部分；100 = 毛额", sCpa: "最高 CPA", sCpaHint: "超过此值的 CPA 显示为红色；留空 = 不限",
    save: "保存", cancel: "取消", agent: "代理", page: "此页",
  },
  ja: {
    title: "AdPulse", updated: "{ago} に更新", never: "未取得", now: "たった今", minAgo: "{n} 分前", hAgo: "{n} 時間前", dAgo: "{n} 日前",
    refresh: "更新", settings: "設定", readFail: "読み込めません：{e}", metaError: "Meta の応答：{e}",
    tabActive: "配信中", tabArchived: "終了", tabProfit: "純収益性", tabLog: "ログ",
    today: "今日", yesterday: "昨日", last_7d: "過去 7 日間", this_month: "今月", lifetime: "開始以来",
    custom: "日付", from: "開始", to: "終了", apply: "適用",
    kSpend: "広告費", kNet: "純収益", kNetHint: "実際の売上 x {rate} %", kProfit: "純利益", kProfitHint: "純収益 - 広告費",
    kRoas: "純 ROAS", kRoasHint: "純収益 / 広告費", kCpa: "実 CPA", kCpaHint: "実売上 {sales} 件 · Meta 報告 {buys} 件",
    on: "配信中", review: "審査中", refused: "不承認", deleted: "削除済み", off: "停止中",
    colAd: "広告", colCampaign: "キャンペーン", colSpend: "広告費", colSales: "売上", colCpa: "CPA", colProfit: "利益", colRoas: "ROAS",
    colNet: "純収益", colNetProfit: "純利益", colNetRoas: "純 ROAS", cpaTitle: "広告費 / 実売上",
    activeTitle: "キャンペーン", emptyActive: "配信中の広告はありません", emptyActiveSub: "この広告アカウントで配信中のものはありません。",
    perDay: "{v} {cur}/日", pauseCampaign: "キャンペーンを停止", pauseGroup: "広告セットを停止", pauseAd: "広告を停止",
    hide: "このページで非表示", hiddenLabel: "非表示：", show: "表示",
    unknown: "Meta の売上（広告不明）", unknownTitle: "Meta 由来または fbclid 付きで、広告名がアカウント内のどの広告とも一致しない売上",
    archTitle: "終了した広告", archSub: "停止・不承認・削除 · 開始以来の数値", archEmpty: "広告費または売上のある終了広告はありません。", reactivate: "再開",
    profitTitle: "キャンペーン別の純収益性", profitSub: "純収益 = 売上 x {rate} %（設定で変更可）",
    logTitle: "ログ", logEmpty: "まだ記録はありません。このページからの停止と、エージェントが log.jsonl に書いた行がここに表示されます。", logMore: "ログをすべて表示",
    confirmPause: "Meta で「{name}」を停止しますか？", confirmActivate: "Meta で「{name}」を有効にしますか？", donePause: "{name} を停止しました。", doneActivate: "{name} を有効にしました。",
    noKey: "設定 -> キー に {keys} を追加してください。", failed: "失敗：{e}",
    setupTitle: "Meta 広告アカウントを接続", setupToken: "設定 -> キー に META_ADS_TOKEN を追加：ads_read 権限付きの Meta アクセストークン（このページから停止するには ads_management）。",
    setupAccount: "設定に広告アカウント ID を入力してください。", setupSales: "支払い済みの売上を「{hook}」という名前の Harness Webhook（アクション：保存）に送ってください。項目は amount、ad (utm_content)、source (utm_source)、renewal。手順は README に。",
    noSales: "Webhook「{hook}」にまだ売上がありません：広告費は表示され、収益は最初の売上まで 0 のままです。",
    sAccount: "広告アカウント ID", sAccountHint: "act_ の後の数字", sWebhook: "売上 Webhook", sWebhookHint: "保存タイプの Webhook 名（設定 -> 自動化 -> Webhook）",
    sRate: "売上の純取り分 (%)", sRateHint: "手数料・税・為替を引いた残り；100 = 総額", sCpa: "最大 CPA", sCpaHint: "これを超える CPA は赤で表示；空欄 = 制限なし",
    save: "保存", cancel: "キャンセル", agent: "エージェント", page: "このページ",
  },
};

const LOCALE = { en: "en-US", fr: "fr-FR", es: "es-ES", de: "de-DE", zh: "zh-CN", ja: "ja-JP" };

function makeT(lang) {
  const l = D[lang] ? lang : "en";
  const t = (k, vars) => {
    let s = (D[l][k] ?? D.en[k] ?? k);
    if (vars) for (const [n, v] of Object.entries(vars)) s = s.split(`{${n}}`).join(String(v));
    return s;
  };
  t.locale = LOCALE[l];
  return t;
}

// Meta logo (simple-icons, CC0): a constant of this file, never external data.
const P = {
  "meta": "<path fill=\"#0467DF\" d=\"M6.915 4.03c-1.968 0-3.683 1.28-4.871 3.113C.704 9.208 0 11.883 0 14.449c0 .706.07 1.369.21 1.973a6.624 6.624 0 0 0 .265.86 5.297 5.297 0 0 0 .371.761c.696 1.159 1.818 1.927 3.593 1.927 1.497 0 2.633-.671 3.965-2.444.76-1.012 1.144-1.626 2.663-4.32l.756-1.339.186-.325c.061.1.121.196.183.3l2.152 3.595c.724 1.21 1.665 2.556 2.47 3.314 1.046.987 1.992 1.22 3.06 1.22 1.075 0 1.876-.355 2.455-.843a3.743 3.743 0 0 0 .81-.973c.542-.939.861-2.127.861-3.745 0-2.72-.681-5.357-2.084-7.45-1.282-1.912-2.957-2.93-4.716-2.93-1.047 0-2.088.467-3.053 1.308-.652.57-1.257 1.29-1.82 2.05-.69-.875-1.335-1.547-1.958-2.056-1.182-.966-2.315-1.303-3.454-1.303zm10.16 2.053c1.147 0 2.188.758 2.992 1.999 1.132 1.748 1.647 4.195 1.647 6.4 0 1.548-.368 2.9-1.839 2.9-.58 0-1.027-.23-1.664-1.004-.496-.601-1.343-1.878-2.832-4.358l-.617-1.028a44.908 44.908 0 0 0-1.255-1.98c.07-.109.141-.224.211-.327 1.12-1.667 2.118-2.602 3.358-2.602zm-10.201.553c1.265 0 2.058.791 2.675 1.446.307.327.737.871 1.234 1.579l-1.02 1.566c-.757 1.163-1.882 3.017-2.837 4.338-1.191 1.649-1.81 1.817-2.486 1.817-.524 0-1.038-.237-1.383-.794-.263-.426-.464-1.13-.464-2.046 0-2.221.63-4.535 1.66-6.088.454-.687.964-1.226 1.533-1.533a2.264 2.264 0 0 1 1.088-.285z\"/>",
};
function logo(id, size = 14) {
  const s = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  s.setAttribute("viewBox", "0 0 24 24");
  s.setAttribute("width", String(size));
  s.setAttribute("height", String(size));
  s.setAttribute("aria-hidden", "true");
  s.classList.add("pb-logo");
  if (P[id]) s.innerHTML = P[id];
  return s;
}

let t = makeT("en");
const eur = (v) => (v == null ? "-" : Number(v).toLocaleString(t.locale, { minimumFractionDigits: 2, maximumFractionDigits: 2 }));
const int = (v) => (v == null ? "-" : Math.round(Number(v)).toLocaleString(t.locale));
const roas = (v) => (v == null ? "-" : Number(v).toLocaleString(t.locale, { minimumFractionDigits: 2, maximumFractionDigits: 2 }));
const signed = (v) => (v > 0 ? "+" : "") + eur(v);
const STATE = { on: "ui-success", review: "ui-warning", refused: "ui-error", deleted: "ui-outline", off: "ui-outline" };
const pfTag = (pf) => { const s = document.createElement("span"); s.className = "pb-pf"; s.title = "Meta"; s.append(logo(pf, 14)); return s; };

function h(tag, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text != null) e.textContent = text;
  return e;
}
const tone = (v) => (v == null ? "" : v > 0 ? "pb-g" : v < 0 ? "pb-r" : "");
const ago = (at) => {
  if (!at) return t("never");
  const s = Math.max(0, Date.now() / 1000 - at);
  if (s < 90) return t("now");
  if (s < 3600) return t("minAgo", { n: Math.round(s / 60) });
  if (s < 86400) return t("hAgo", { n: Math.round(s / 3600) });
  return t("dAgo", { n: Math.round(s / 86400) });
};

const CSS = `
.pb-root{--pb-ease:cubic-bezier(.2,.7,.2,1)}
.pb-top{display:flex;flex-wrap:wrap;gap:12px;align-items:flex-start;justify-content:space-between}
.pb-top>div:first-child{flex:1 1 360px;min-width:0}
.pb-acts{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.pb-root button,.pb-root select{transition:background-color .18s var(--pb-ease),color .18s var(--pb-ease),border-color .18s var(--pb-ease),transform .12s var(--pb-ease),opacity .18s}
.pb-root button:not(:disabled):active{transform:scale(.96)}
.pb-tabs{display:flex;gap:4px;overflow-x:auto;border-bottom:1px solid var(--border);scrollbar-width:none}
.pb-tabs button{position:relative;flex:none;border:0;background:none;font:inherit;font-size:.9375rem;color:var(--muted-foreground);padding:10px 14px;cursor:pointer;border-radius:8px 8px 0 0}
.pb-tabs button:hover{color:var(--foreground);background:color-mix(in oklab,var(--muted) 50%,transparent)}
.pb-tabs button::after{content:"";position:absolute;left:10px;right:10px;bottom:-1px;height:2px;border-radius:2px;background:var(--primary);transform:scaleX(0);transition:transform .25s var(--pb-ease)}
.pb-tabs button[aria-selected=true]{color:var(--foreground);font-weight:600}
.pb-tabs button[aria-selected=true]::after{transform:scaleX(1)}
.pb-tabs small{margin-left:6px;color:var(--muted-foreground);font-weight:400}
.pb-chips{display:flex;gap:6px;flex-wrap:wrap;align-items:center}
.pb-chips button{border:1px solid var(--border);background:none;color:var(--muted-foreground);font:inherit;font-size:.75rem;padding:3px 10px;border-radius:999px;cursor:pointer}
.pb-chips button:not(:disabled):hover{border-color:color-mix(in oklab,var(--primary) 60%,var(--border));color:var(--foreground)}
.pb-chips button[aria-pressed=true]{border-color:var(--primary);color:var(--foreground);background:color-mix(in oklab,var(--primary) 12%,transparent)}
.pb-chips button:disabled{opacity:.4;border-style:dashed;cursor:default}
.pb-chips .pb-sep{width:10px}
.pb-kpis{display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(170px,1fr))}
.pb-kpi{transition:transform .2s var(--pb-ease),box-shadow .2s var(--pb-ease)}
.pb-kpi:hover{transform:translateY(-2px)}
.pb-kpi b{display:block;font-size:1.375rem;line-height:1.3;font-variant-numeric:tabular-nums}
.pb-prods{display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(220px,1fr))}
.pb-prod-h{display:flex;justify-content:space-between;gap:8px;align-items:baseline}
.pb-bar{height:6px;border-radius:3px;background:var(--muted);margin-top:8px;overflow:hidden}
.pb-bar i{display:block;height:6px;border-radius:3px;transform-origin:left;animation:pb-grow .7s var(--pb-ease) both}
.pb-cols{display:grid;grid-template-columns:minmax(0,1fr);gap:16px;align-items:stretch}
@media (min-width:1400px){.pb-cols{grid-template-columns:minmax(0,1fr) 320px}}
.pb-cols>*{min-width:0}
.pb-wrap{overflow-x:auto;margin:0 -4px;padding:0 4px}
.pb-t{width:100%;border-collapse:collapse;font-size:.8125rem;font-variant-numeric:tabular-nums}
.pb-t th{color:var(--muted-foreground);font-weight:500;font-size:.75rem;text-align:right;padding:8px;border-bottom:1px solid var(--border);white-space:nowrap}
.pb-t td{padding:7px 8px;border-bottom:1px solid color-mix(in oklab,var(--border) 60%,transparent);text-align:right;white-space:nowrap}
.pb-t th:first-child,.pb-t td:first-child{text-align:left;white-space:normal;width:100%}
.pb-t tbody tr{transition:background-color .15s}
.pb-t tbody tr:hover td{background:color-mix(in oklab,var(--muted) 35%,transparent)}
.pb-t tr.pb-c td{background:color-mix(in oklab,var(--muted) 45%,transparent);font-weight:600}
.pb-t tr.pb-gr td:first-child{padding-left:26px;color:var(--muted-foreground)}
.pb-t tr.pb-ad td:first-child{padding-left:26px}
.pb-t tr.pb-un td:first-child{padding-left:26px;font-style:italic;color:var(--muted-foreground)}
.pb-nm{display:flex;align-items:center;gap:10px;min-width:0}
.pb-nm>span{min-width:0}
.pb-th{width:40px;height:40px;border-radius:8px;object-fit:cover;border:1px solid var(--border);flex:none;background:var(--muted);transition:transform .2s var(--pb-ease)}
.pb-ad:hover .pb-th{transform:scale(1.08)}
.pb-pf{display:inline-flex;align-items:center;justify-content:center;width:22px;height:22px;border:1px solid var(--border);border-radius:6px;margin-right:8px;vertical-align:middle;background:var(--card);color:var(--foreground);flex:none}
.pb-logo{display:block}
.pb-chips button{display:inline-flex;align-items:center;gap:6px}
.pb-chips button:disabled .pb-logo{filter:grayscale(1)}
.pb-note{display:block;font-size:11px;color:var(--muted-foreground);font-weight:400;white-space:normal}
.pb-st{margin-left:6px;vertical-align:1px}
.pb-g{color:var(--success)}.pb-r{color:var(--destructive,var(--error))}
.pb-tog{cursor:pointer;background:none;border:0;color:inherit;font:inherit;padding:0;display:inline-flex;align-items:center;gap:6px;text-align:left}
.pb-chev{display:inline-block;width:7px;height:7px;border-right:2px solid currentColor;border-bottom:2px solid currentColor;transform:rotate(-45deg);transition:transform .25s var(--pb-ease);margin-right:2px;flex:none}
.pb-tog[aria-expanded=true] .pb-chev{transform:rotate(45deg)}
.pb-log li{display:flex;gap:10px;align-items:flex-start}
.pb-log .ui-icon-box{flex:none}
.pb-in{animation:pb-in .32s var(--pb-ease) both}
.pb-row-in{animation:pb-row .28s var(--pb-ease) both}
.pb-root .ui-callout{animation:pb-in .3s var(--pb-ease) both}
@keyframes pb-in{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
@keyframes pb-row{from{opacity:0;transform:translateY(-4px)}to{opacity:1;transform:none}}
@keyframes pb-grow{from{transform:scaleX(0)}to{transform:scaleX(1)}}
@media (max-width:760px){
  .pb-wrap{overflow:visible;margin:0;padding:0}
  .pb-t thead{display:none}
  .pb-t,.pb-t tbody{display:block}
  .pb-t tr{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:4px 8px;padding:10px 4px;border-bottom:1px solid color-mix(in oklab,var(--border) 60%,transparent);position:relative}
  .pb-t td{display:block;border:0;padding:0;text-align:left;white-space:nowrap;font-size:.75rem;overflow:hidden;text-overflow:ellipsis}
  .pb-t td:first-child{grid-column:1/-1;width:auto;padding-right:40px;font-size:.8125rem;white-space:normal}
  .pb-t td[data-l]::before{content:attr(data-l);display:block;font-size:10px;color:var(--muted-foreground);font-weight:500}
  .pb-t td.pb-act{position:absolute;top:6px;right:0}
  .pb-t td.pb-act:empty{display:none}
  .pb-t td.pb-act{display:flex;gap:2px}
  .pb-t td.pb-empty{visibility:hidden}
  .pb-t tr.pb-c{background:color-mix(in oklab,var(--muted) 45%,transparent);border-radius:8px;margin-top:6px}
  .pb-t tr.pb-c td{background:none}
  .pb-t tr.pb-gr td:first-child,.pb-t tr.pb-ad td:first-child,.pb-t tr.pb-un td:first-child{padding-left:0}
  .pb-t tr.pb-gr,.pb-t tr.pb-ad,.pb-t tr.pb-un{margin-left:10px}
  .pb-t tr.pb-ad td:first-child .pb-th{width:34px;height:34px}
  .pb-chips button:disabled{display:none}
  .pb-t tbody tr:hover td{background:none}
}
.pb-tcard{padding:0;overflow:hidden}
.pb-thead{display:flex;flex-wrap:wrap;gap:10px 16px;align-items:center;justify-content:space-between;padding:16px 18px 12px}
.pb-thead .ui-h2{margin:0;font-size:1rem}
.pb-dates{display:flex;flex-wrap:wrap;gap:8px 12px;align-items:center}
.pb-seg{display:inline-flex;gap:2px;padding:3px;border-radius:10px;background:color-mix(in oklab,var(--muted) 55%,transparent);overflow-x:auto;scrollbar-width:none;max-width:100%}
.pb-seg button{border:0;background:none;color:var(--muted-foreground);font:inherit;font-size:.75rem;padding:4px 10px;border-radius:7px;cursor:pointer;white-space:nowrap}
.pb-seg button:hover{color:var(--foreground)}
.pb-seg button[aria-pressed=true]{background:var(--card);color:var(--foreground);box-shadow:0 1px 2px rgb(0 0 0/.15)}
.pb-range{display:flex;gap:8px;align-items:center;animation:pb-in .25s var(--pb-ease) both}
.pb-range label{display:flex;gap:6px;align-items:center;font-size:.75rem;color:var(--muted-foreground)}
.pb-range input{width:auto;height:30px;padding:2px 8px;font-size:.75rem;color-scheme:light dark}
.pb-warn{flex-basis:100%;margin:0;font-size:.6875rem;color:var(--muted-foreground)}
.pb-tcard .pb-wrap{margin:0;padding:0}
.pb-tcard .pb-t th{font-size:.6875rem;text-transform:uppercase;letter-spacing:.04em;padding:6px 12px;border-bottom:1px solid color-mix(in oklab,var(--border) 70%,transparent)}
.pb-tcard .pb-t td{padding:8px 12px;border-bottom:1px solid color-mix(in oklab,var(--border) 35%,transparent)}
.pb-tcard .pb-t tr:last-child td{border-bottom:0}
.pb-tcard .pb-t th:first-child,.pb-tcard .pb-t td:first-child{padding-left:18px}
.pb-tcard .pb-t tr.pb-c td{background:none;font-weight:600;padding-top:12px}
.pb-tcard .pb-t tr.pb-ad td:first-child,.pb-tcard .pb-t tr.pb-gr td:first-child,.pb-tcard .pb-t tr.pb-un td:first-child{padding-left:40px}
.pb-tcard .pb-th{width:28px;height:28px;border-radius:6px}
.pb-tcard .pb-note{display:inline;margin-left:8px;font-size:.6875rem}
@media (hover:hover){.pb-tcard td.pb-act .ui-btn{opacity:0;transition:opacity .15s}.pb-tcard tr:hover td.pb-act .ui-btn,.pb-tcard td.pb-act .ui-btn:focus-visible{opacity:1}}
@media (max-width:760px){
  .pb-thead{padding:12px}
  .pb-tcard .pb-t tr{padding:10px 12px}
  .pb-tcard .pb-t td,.pb-tcard .pb-t td:first-child{padding:0}
  .pb-tcard .pb-t tr.pb-ad td:first-child,.pb-tcard .pb-t tr.pb-gr td:first-child,.pb-tcard .pb-t tr.pb-un td:first-child{padding-left:0}
  .pb-tcard .pb-t tr.pb-c{border-radius:0;margin-top:0}
  .pb-tcard .pb-note{display:block;margin-left:0}
}
.pb-sub{margin:2px 0 0;font-size:.75rem;color:var(--muted-foreground)}
.pb-foot{margin:0;padding:10px 18px 14px;font-size:.6875rem;color:var(--muted-foreground)}
.pb-t tr.pb-off td{opacity:.55}
.pb-logcard .ui-link{display:block;padding:8px 18px 14px;font-size:.8125rem}
.pb-log{list-style:none;margin:0;padding:0;font-size:.8125rem;line-height:1.4}
.pb-log li{display:block;padding:8px 18px;border-top:1px solid color-mix(in oklab,var(--border) 35%,transparent)}
.pb-lc{display:flex;align-items:center;gap:5px;font-weight:600;font-size:.8125rem}
.pb-lm{font-size:.6875rem;color:var(--muted-foreground);margin-top:2px}
.pb-dd{position:relative;display:flex;flex-wrap:wrap;align-items:center;gap:6px}
.pb-ddb{display:inline-flex;align-items:center;gap:8px}
.pb-chev-d{transform:rotate(45deg);width:6px;height:6px;margin:0 0 3px 2px}
.pb-ddb[aria-expanded=true] .pb-chev-d{transform:rotate(-135deg);margin:3px 0 0 2px}
.pb-ddp{position:absolute;right:0;top:calc(100% + 6px);z-index:30;width:240px;padding:6px;border:1px solid var(--border);border-radius:12px;background:var(--popover,var(--card));box-shadow:0 10px 30px rgb(0 0 0/.25);animation:pb-in .18s var(--pb-ease) both}
.pb-ddo{display:block;width:100%;text-align:left;border:0;background:none;color:var(--foreground);font:inherit;font-size:.8125rem;padding:7px 10px;border-radius:8px;cursor:pointer}
.pb-ddo:hover{background:color-mix(in oklab,var(--muted) 60%,transparent)}
.pb-ddo[aria-pressed=true]{background:color-mix(in oklab,var(--primary) 14%,transparent);font-weight:600}
.pb-ddr{display:grid;gap:6px;margin-top:6px;padding:8px 4px 4px;border-top:1px solid var(--border)}
.pb-ddt{font-size:.6875rem;color:var(--muted-foreground);text-transform:uppercase;letter-spacing:.04em;padding:0 6px}
.pb-ddr label{display:grid;grid-template-columns:34px 1fr;align-items:center;gap:6px;font-size:.75rem;color:var(--muted-foreground);padding:0 6px}
.pb-ddr input{height:30px;padding:2px 8px;font-size:.75rem;color-scheme:light dark}
.pb-ddr .ui-btn{margin:2px 6px 0}
@media (max-width:760px){.pb-ddp{left:0;right:auto}}
@media (prefers-reduced-motion:reduce){.pb-root *,.pb-root *::before,.pb-root *::after{animation:none!important;transition:none!important}}
`;

const CSS2 = `
.pb-form{display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));align-items:start}
.pb-form .ui-row{grid-column:1/-1}
.pb-hid{margin-top:-4px}
.pb-lc svg{width:12px;height:12px;flex:none}
`;

const LOG_ICON = { pause: "x", activate: "play", cut: "x", add: "plus", create: "plus", budget: "wallet", keep: "check" };

export function mount(el, ctx) {
  t = makeT(ctx.lang);
  const st = { tab: "active", period: "this_month", from: "", to: "", open: null, data: null, msg: null, anim: true,
    fresh: null, ddOpen: false, settingsOpen: false };
  const style = h("style");
  style.textContent = CSS + CSS2;
  const page = h("div", "ui-page pb-root");
  page.style.maxWidth = "1500px";
  el.replaceChildren(style, page);
  let timer = null;
  const cur = () => ((st.data || {}).account || {}).currency || "";
  const money = (v) => (v == null ? "-" : eur(v) + (cur() ? " " + cur() : ""));
  const rate = () => Number(((st.data || {}).settings || {}).net_rate || 100);
  const cpaMax = () => ((st.data || {}).settings || {}).cpa_max;

  const load = async (fresh) => {
    const q = { period: st.period };
    if (st.period === "custom") { q.from = st.from; q.to = st.to; }
    if (fresh) q.fresh = "1";
    try {
      st.data = await ctx.api("data?" + new URLSearchParams(q).toString());
      if (st.data.error) st.msg = t("metaError", { e: st.data.error });
    } catch (e) {
      st.msg = t("readFail", { e: e.message || e });
    }
    if (st.open === null && st.data && st.data.active) st.open = new Set(st.data.active.map((c) => c.id));
    render();
  };
  const go = (fn) => { fn(); st.anim = true; return load(); };
  const show = (fn) => { fn(); st.anim = true; render(); };

  const act = async (row, kind, op, campaign) => {
    const vars = { name: row.name };
    if (!confirm(t(op === "pause" ? "confirmPause" : "confirmActivate", vars))) return;
    const r = await ctx.api("action", { method: "POST", body: { kind, id: row.id, op, name: row.name, campaign: campaign || "" } });
    st.msg = r.ok ? t(op === "pause" ? "donePause" : "doneActivate", vars)
      : r.error === "no_key" ? t("noKey", { keys: (r.keys || []).join(", ") }) : t("failed", { e: r.message || r.error || "?" });
    if (r.ok) load(true); else render();
  };
  const hide = async (c, on) => {
    await ctx.api("hide", { method: "POST", body: { id: c.id, hide: on } });
    st.anim = true;
    load();
  };

  const iconBtn = (name, title, fn) => {
    const b = h("button", "ui-btn ui-ghost ui-sm ui-icon-only");
    b.title = title;
    b.setAttribute("aria-label", title);
    b.append(ctx.icon(name));
    b.onclick = fn;
    return b;
  };

  const header = () => {
    const d = st.data || {};
    const top = h("div", "pb-top");
    const left = h("div");
    left.append(h("h1", "ui-h1", t("title")));
    if (d.account && d.account.name) left.append(h("p", "ui-muted", d.account.name));
    const acts = h("div", "pb-acts");
    if (d.updated) acts.append(h("span", "ui-small ui-muted", t("updated", { ago: ago(d.updated) })));
    const rb = h("button", "ui-btn ui-outline ui-sm");
    rb.append(ctx.icon("refresh-cw"), " " + t("refresh"));
    rb.onclick = () => { st.anim = true; load(true); };
    const sb = h("button", "ui-btn ui-outline ui-sm");
    sb.append(ctx.icon("settings"), " " + t("settings"));
    sb.onclick = () => show(() => { st.settingsOpen = !st.settingsOpen; });
    acts.append(rb, sb);
    top.append(left, acts);
    return top;
  };

  const settingsCard = () => {
    const s = (st.data || {}).settings || {};
    const card = h("div", "ui-card pb-in");
    const form = h("form", "pb-form");
    const field = (label, hint, name, value, type) => {
      const l = h("label", "ui-field");
      const i = h("input", "ui-input");
      i.name = name;
      i.type = type || "text";
      if (type === "number") { i.step = "any"; i.min = "0"; }
      i.value = value == null ? "" : String(value);
      l.append(h("span", "ui-label", label), i, h("span", "ui-small ui-muted", hint));
      return l;
    };
    form.append(field(t("sAccount"), t("sAccountHint"), "account", s.account),
      field(t("sWebhook"), t("sWebhookHint"), "webhook", s.webhook),
      field(t("sRate"), t("sRateHint"), "net_rate", s.net_rate, "number"),
      field(t("sCpa"), t("sCpaHint"), "cpa_max", s.cpa_max, "number"));
    const row = h("div", "ui-row");
    const ok = h("button", "ui-btn", t("save"));
    ok.type = "submit";
    const no = h("button", "ui-btn ui-ghost", t("cancel"));
    no.type = "button";
    no.onclick = () => show(() => { st.settingsOpen = false; });
    row.append(ok, no);
    form.append(row);
    form.onsubmit = async (e) => {
      e.preventDefault();
      const f = new FormData(form);
      await ctx.api("settings", { method: "POST", body: Object.fromEntries(f.entries()) });
      st.settingsOpen = false;
      st.anim = true;
      load(true);
    };
    card.append(form);
    return card;
  };

  const setup = () => {
    const d = st.data || {};
    const s = d.setup || {};
    const card = h("div", "ui-card");
    const hd = h("div", "ui-card-header");
    const ib = h("div", "ui-icon-box");
    ib.append(ctx.icon("plug"));
    const tt = h("div");
    tt.append(h("h2", "ui-h2", t("setupTitle")));
    hd.append(ib, tt);
    const ol = h("ol", "ui-steps");
    [[s.token, t("setupToken")], [s.account, t("setupAccount")], [false, t("setupSales", { hook: s.webhook || "" })]]
      .forEach(([done, txt], i) => {
        const li = h("li");
        const n = h("span", "ui-step-num", done ? "" : String(i + 1));
        if (done) n.append(ctx.icon("check"));
        li.append(n, h("div", null, txt));
        ol.append(li);
      });
    card.append(hd, ol);
    if (!s.account) {
      const b = h("button", "ui-btn", t("settings"));
      b.style.justifySelf = "start";
      b.style.width = "auto";
      b.onclick = () => show(() => { st.settingsOpen = true; });
      card.append(b);
    }
    return card;
  };

  const hiddenBar = () => {
    const hs = (st.data || {}).hidden || [];
    if (!hs.length) return null;
    const bar = h("div", "pb-chips pb-hid");
    bar.append(h("span", "ui-small ui-muted", t("hiddenLabel")));
    hs.forEach((c) => {
      const b = h("button", null, c.name + " · " + t("show"));
      b.onclick = () => hide(c, false);
      bar.append(b);
    });
    return bar;
  };

  const iso = (d) => new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  const fmtD = (x) => new Date(x + "T12:00").toLocaleDateString(t.locale, { day: "numeric", month: "short" });
  const dates = () => {
    const d = st.data || {};
    const box = h("div", "pb-dd");
    const btn = h("button", "ui-btn ui-outline ui-sm pb-ddb");
    btn.append(ctx.icon("calendar"), h("span", null, st.period === "custom" && st.from ? `${fmtD(st.from)} - ${fmtD(st.to)}` : t(st.period)), h("span", "pb-chev pb-chev-d"));
    btn.setAttribute("aria-expanded", String(st.ddOpen));
    btn.setAttribute("aria-haspopup", "true");
    btn.onclick = (e) => { e.stopPropagation(); st.ddOpen = !st.ddOpen; render(); };
    box.append(btn);
    if (st.ddOpen) {
      const pan = h("div", "pb-ddp");
      pan.onclick = (e) => e.stopPropagation();
      (d.periods || ["this_month"]).forEach((k) => {
        const o = h("button", "pb-ddo", t(k));
        o.setAttribute("aria-pressed", String(st.period === k));
        o.onclick = () => { st.ddOpen = false; go(() => { st.period = k; }); };
        pan.append(o);
      });
      const n = new Date();
      const rg = h("div", "pb-ddr");
      const mk = (lab, v) => {
        const l = h("label");
        const i = h("input", "ui-input");
        i.type = "date";
        i.value = v;
        i.max = iso(n);
        l.append(h("span", null, lab), i);
        return [l, i];
      };
      const [lf, iF] = mk(t("from"), st.from || iso(new Date(n.getFullYear(), n.getMonth(), 1)));
      const [lt, iT] = mk(t("to"), st.to || iso(n));
      const ok = h("button", "ui-btn ui-sm", t("apply"));
      ok.onclick = () => {
        if (!iF.value || !iT.value) return;
        st.ddOpen = false;
        go(() => { st.period = "custom"; [st.from, st.to] = [iF.value, iT.value].sort(); });
      };
      rg.append(h("div", "pb-ddt", t("custom")), lf, lt, ok);
      pan.append(rg);
      box.append(pan);
    }
    return box;
  };

  const tabs = () => {
    const d = st.data || {};
    const bar = h("div", "pb-tabs");
    bar.setAttribute("role", "tablist");
    [["active", t("tabActive"), (d.active || []).reduce((n, c) => n + c.groups.reduce((m, g) => m + g.ads.length, 0), 0)],
      ["archived", t("tabArchived"), (d.archived || []).length], ["profit", t("tabProfit")], ["log", t("tabLog")]]
      .forEach(([k, label, n]) => {
        const b = h("button", null, label);
        b.setAttribute("role", "tab");
        b.setAttribute("aria-selected", String(st.tab === k));
        if (n != null) b.append(h("small", null, String(n)));
        b.onclick = () => show(() => { st.tab = k; });
        bar.append(b);
      });
    return bar;
  };

  const kpis = () => {
    const k = (st.data || {}).kpi || {};
    const max = cpaMax();
    const g = h("div", "pb-kpis");
    [[t("kSpend"), money(k.spend), ""],
      [t("kNet"), money(k.net), t("kNetHint", { rate: rate() })],
      [t("kProfit"), (k.profit > 0 ? "+" : "") + money(k.profit), t("kProfitHint"), tone(k.profit)],
      [t("kRoas"), roas(k.roas), t("kRoasHint"), k.roas == null ? "" : k.roas >= 1 ? "pb-g" : "pb-r"],
      [t("kCpa"), money(k.cps), t("kCpaHint", { sales: int(k.sales), buys: int(k.buys) }), k.cps == null || !max ? "" : k.cps > max ? "pb-r" : "pb-g"]]
      .forEach(([l, v, hint, cls]) => {
        const c = h("div", "ui-card pb-kpi");
        c.append(h("span", "ui-small ui-muted", l), h("b", cls || "", v));
        if (hint) c.append(h("span", "ui-small ui-muted", hint));
        g.append(c);
      });
    return g;
  };

  const thumb = (src) => {
    const i = h("img", "pb-th");
    i.alt = "";
    i.referrerPolicy = "no-referrer";
    i.loading = "lazy";
    if (src) i.src = src;
    return i;
  };
  const badge = (s) => h("span", "ui-badge " + (STATE[s] || "ui-outline"), STATE[s] ? t(s) : s);
  const td = (label, text, cls) => { const c = h("td", cls || "", text); if (label) c.dataset.l = label; return c; };
  const metricCells = (tr, r) => {
    const sold = r.sales + (r.renew || 0);
    const c = sold ? r.spend / sold : null;
    const max = cpaMax();
    const cp = td(t("colCpa"), c == null ? "-" : eur(c), c == null || !max ? "" : c > max ? "pb-r" : "pb-g");
    cp.title = t("cpaTitle");
    tr.append(td(t("colSpend"), eur(r.spend)), td(t("colSales"), int(sold)), cp,
      td(t("colProfit"), signed(r.profit), tone(r.profit)),
      td(t("colRoas"), roas(r.roas), r.roas == null ? "" : r.roas >= 1 ? "pb-g" : "pb-r"));
  };
  const table = (cols) => {
    const tbl = h("table", "pb-t");
    const th = h("thead");
    const hr = h("tr");
    cols.forEach((c) => hr.append(h("th", null, c)));
    th.append(hr);
    const tb = h("tbody");
    tbl.append(th, tb);
    return [tbl, tb];
  };
  const actCell = (...btns) => { const c = h("td", "pb-act"); btns.forEach((b) => b && c.append(b)); return c; };
  const COLS = () => [t("colSpend"), t("colSales"), t("colCpa"), t("colProfit"), t("colRoas")];

  const adRow = (ad, add, campaign) => {
    const ar = h("tr", "pb-ad");
    const an = h("td");
    const nm = h("div", "pb-nm");
    const lb = h("span", null, ad.name);
    if (ad.state && ad.state !== "on") { const b = badge(ad.state); b.classList.add("pb-st"); lb.append(b); }
    nm.append(thumb(ad.thumb), lb);
    an.append(nm);
    ar.append(an);
    metricCells(ar, ad);
    ar.append(actCell(iconBtn("x", t("pauseAd"), () => act(ad, "ad", "pause", campaign))));
    add(ar);
  };

  const activeTable = () => {
    const d = st.data || {};
    const card = h("div", "ui-card pb-tcard");
    const hd = h("div", "pb-thead");
    hd.append(h("h2", "ui-h2", t("activeTitle")), dates());
    card.append(hd);
    if (!(d.active || []).length) {
      const e = h("div", "ui-empty");
      const b = h("div", "ui-icon-box ui-lg ui-neutral");
      b.append(ctx.icon("target"));
      e.append(b, h("h2", "ui-h2", t("emptyActive")), h("p", "ui-muted", t("emptyActiveSub")));
      card.append(e);
      return card;
    }
    const wrap = h("div", "pb-wrap");
    const [tbl, tb] = table([t("colAd"), ...COLS(), ""]);
    d.active.forEach((c) => {
      const open = st.open.has(c.id);
      const tr = h("tr", "pb-c");
      const n = h("td");
      const tog = h("button", "pb-tog");
      tog.setAttribute("aria-expanded", String(open));
      const lab = h("span");
      lab.append(document.createTextNode(c.name));
      const solo = c.groups.length === 1;
      const bud = c.budget || (solo && c.groups[0].budget);
      if (bud) lab.append(h("span", "pb-note", t("perDay", { v: eur(bud), cur: cur() })));
      tog.append(h("span", "pb-chev"), pfTag("meta"), lab);
      tog.onclick = () => { open ? st.open.delete(c.id) : st.open.add(c.id); st.fresh = open ? null : c.id; render(); };
      n.append(tog);
      tr.append(n);
      metricCells(tr, c);
      tr.append(actCell(iconBtn("eye", t("hide"), () => hide(c, true)),
        iconBtn("x", t("pauseCampaign"), () => act(c, "campaign", "pause", c.name))));
      tb.append(tr);
      if (!open) return;
      const anim = st.fresh === c.id;
      const add = (row) => { if (anim) row.classList.add("pb-row-in"); tb.append(row); };
      c.groups.forEach((g) => {
        if (!solo) {
          const gr = h("tr", "pb-gr");
          const gn = h("td");
          gn.append(document.createTextNode(g.name));
          if (g.budget) gn.append(h("span", "pb-note", t("perDay", { v: eur(g.budget), cur: cur() })));
          gr.append(gn);
          metricCells(gr, g);
          gr.append(actCell(iconBtn("x", t("pauseGroup"), () => act(g, "set", "pause", c.name))));
          add(gr);
        }
        g.ads.forEach((ad) => adRow(ad, add, c.name));
      });
    });
    const u = d.unknown;
    if (u) {
      const ur = h("tr", "pb-un");
      ur.title = t("unknownTitle");
      ur.append(h("td", null, t("unknown")), td("", "", "pb-empty"), td(t("colSales"), int(u.sales + u.renew)),
        td("", "", "pb-empty"), td(t("colProfit"), "+" + eur(u.net), "pb-g"), td("", "", "pb-empty"), actCell());
      tb.append(ur);
    }
    st.fresh = null;
    wrap.append(tbl);
    card.append(wrap);
    return card;
  };

  const archivedTable = () => {
    const d = st.data || {};
    const card = h("div", "ui-card pb-tcard");
    const hd = h("div", "pb-thead");
    const tt = h("div");
    tt.append(h("h2", "ui-h2", t("archTitle")), h("p", "pb-sub", t("archSub")));
    hd.append(tt);
    card.append(hd);
    const rows = d.archived || [];
    if (!rows.length) {
      card.append(h("p", "pb-foot", t("archEmpty")));
      return card;
    }
    const wrap = h("div", "pb-wrap");
    const [tbl, tb] = table([t("colAd"), ...COLS(), ""]);
    rows.forEach((a) => {
      const tr = h("tr", "pb-ad");
      const n = h("td");
      const nm = h("div", "pb-nm");
      const lb = h("span", null, a.name);
      const b = badge(a.state);
      b.classList.add("pb-st");
      lb.append(b, h("span", "pb-note", a.campaign));
      nm.append(thumb(a.thumb), lb);
      n.append(nm);
      tr.append(n);
      metricCells(tr, a);
      tr.append(actCell(a.state === "off" ? iconBtn("play", t("reactivate"), () => act(a, "ad", "activate", a.campaign)) : null));
      tb.append(tr);
    });
    wrap.append(tbl);
    card.append(wrap);
    return card;
  };

  const profitView = () => {
    const d = st.data || {};
    const card = h("div", "ui-card pb-tcard");
    const hd = h("div", "pb-thead");
    const tt = h("div");
    tt.append(h("h2", "ui-h2", t("profitTitle")), h("p", "pb-sub", t("profitSub", { rate: rate() })));
    hd.append(tt, dates());
    card.append(hd);
    const wrap = h("div", "pb-wrap");
    const [tbl, tb] = table([t("colCampaign"), t("colSpend"), t("colSales"), t("colNet"), t("colNetProfit"), t("colNetRoas")]);
    (d.campaigns || []).forEach((c) => {
      const tr = h("tr");
      const n = h("td");
      const pw = h("div", "pb-nm");
      pw.append(pfTag("meta"), h("span", null, c.name));
      n.append(pw);
      tr.append(n, td(t("colSpend"), eur(c.spend)), td(t("colSales"), int(c.sales + c.renew)), td(t("colNet"), eur(c.net)),
        td(t("colNetProfit"), signed(c.profit), tone(c.profit)),
        td(t("colNetRoas"), roas(c.roas), c.roas == null ? "" : c.roas >= 1 ? "pb-g" : "pb-r"));
      tb.append(tr);
    });
    wrap.append(tbl);
    card.append(wrap);
    return card;
  };

  const logCard = (full) => {
    const d = st.data || {};
    const card = h("div", "ui-card pb-tcard pb-logcard");
    const hd = h("div", "pb-thead");
    hd.append(h("h2", "ui-h2", t("logTitle")));
    card.append(hd);
    const all = d.log || [];
    const rows = all.slice(0, full ? 100 : 8);
    if (!rows.length) {
      card.append(h("p", "pb-foot", t("logEmpty")));
      return card;
    }
    const ul = h("ul", "pb-log");
    rows.forEach((l) => {
      const li = h("li");
      const tx = h("div", "pb-lt");
      const cp = h("div", "pb-lc");
      cp.append(ctx.icon(LOG_ICON[l.op || l.kind] || "info"), document.createTextNode(l.campaign || "Meta"));
      const when = typeof l.at === "number" ? new Date(l.at * 1000).toLocaleString(t.locale, { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" }) : (l.at || "");
      const who = l.who === "page" ? t("page") : l.who === "agent" ? t("agent") : (l.who || "");
      const text = l.op ? t(l.op === "pause" ? "donePause" : "doneActivate", { name: l.text }) : (l.text || "");
      tx.append(cp, h("div", null, text), h("div", "pb-lm", when + (who ? ` · ${who}` : "")));
      li.append(tx);
      ul.append(li);
    });
    card.append(ul);
    if (!full && all.length > 8) {
      const more = h("button", "ui-link", t("logMore"));
      more.onclick = () => show(() => { st.tab = "log"; });
      card.append(more);
    }
    return card;
  };

  const render = () => {
    page.replaceChildren(header());
    if (st.msg) {
      const c = h("div", "ui-callout ui-info");
      c.append(ctx.icon("info"), h("div", null, st.msg));
      page.append(c);
      st.msg = null;
    }
    if (st.settingsOpen) page.append(settingsCard());
    const d = st.data;
    if (!d) {
      const sk = h("div", "ui-skeleton");
      sk.style.height = "420px";
      page.append(sk);
      return;
    }
    if (!d.kpi) {
      page.append(setup());
      return;
    }
    page.append(tabs());
    const hb = hiddenBar();
    if (hb) page.append(hb);
    if (!d.sales_rows) {
      const c = h("div", "ui-callout ui-warning");
      c.append(ctx.icon("triangle-alert"), h("div", null, t("noSales", { hook: (d.settings || {}).webhook || "" })));
      page.append(c);
    }
    const body = h("div", "ui-stack");
    body.style.gap = "16px";
    if (st.anim) body.classList.add("pb-in");
    st.anim = false;
    if (st.tab === "active") {
      body.append(kpis());
      const cols = h("div", "pb-cols");
      cols.append(activeTable(), logCard(false));
      body.append(cols);
    } else if (st.tab === "archived") body.append(archivedTable());
    else if (st.tab === "profit") body.append(kpis(), profitView());
    else body.append(logCard(true));
    page.append(body);
  };

  const closeDd = () => { if (st.ddOpen) { st.ddOpen = false; render(); } };
  const onKey = (e) => { if (e.key === "Escape") closeDd(); };
  document.addEventListener("click", closeDd);
  document.addEventListener("keydown", onKey);
  render();
  load();
  timer = setInterval(() => load(), 300000);
  return () => {
    clearInterval(timer);
    document.removeEventListener("click", closeDd);
    document.removeEventListener("keydown", onKey);
  };
}
