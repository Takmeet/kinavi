// 旭川工業高等専門学校 学科変遷データ
// 出典: 旭川高専 公式サイト「旭川高専とは（沿革）」 https://www.asahikawa-nct.ac.jp/college_info/history/
//       令和8年度 学科改組のお知らせ https://www.asahikawa-nct.ac.jp/guide/news/2025/05/8.html
//       新たな5つの学科 https://asahikawa-nct.ac.jp/guide/rs2026/index
//
// 年はすべて公式沿革で確認済み（未確認点なし）。
// 公式沿革の表記: 昭和37年「機械工学科2学級、電気工学科1学級」で設置、昭和41年「工業化学科1学級が設置」、
//   昭和63年「機械工学科2学級を機械工学科1学級と制御情報工学科1学級に改組」（機械工学科は名前が続くので系統はそのまま、制御情報工学科を新系統にした）、
//   平成10年「工業化学科を物質化学工学科に改組」、平成15年「電気工学科を電気情報工学科に名称変更」、
//   平成16年「機械工学科を機械システム工学科に名称変更」、平成23年「制御情報工学科をシステム制御情報工学科に名称変更」、
//   令和8年「4学科を AI・デジタル情報工学科、ロボット・システムデザイン工学科、半導体・電気情報通信工学科、エネルギー・機械デザイン工学科、化学・生命工学科の5学科に改組」。
// 2026年の改組は「既設全4学科を廃止し新学科を新設」（設置趣旨書類）で、旧学科と新学科の1対1の対応は公式に示されていない。
//   そのため旧4系統は to: 2025 で終わり（successor なし）、新5学科は独立した系統（predecessors なし）にした。
// 学科色: 公式に決まっているか確認できず。color は書かない。
window.KOSEN_SCHOOLS = window.KOSEN_SCHOOLS || {};
window.KOSEN_SCHOOLS.asahikawa = {
  id: "asahikawa",
  name: "旭川工業高等専門学校",
  short: "旭川高専",
  type: "国立",
  pref: "北海道",
  founded: 1962,
  links: [
    { label: "公式サイト", url: "https://www.asahikawa-nct.ac.jp/" },
    { label: "沿革", url: "https://www.asahikawa-nct.ac.jp/college_info/history/" },
    { label: "学科・専攻科", url: "https://www.asahikawa-nct.ac.jp/class/" }
  ],
  sources: [
    { label: "旭川工業高等専門学校 旭川高専とは・沿革（公式サイト）", url: "https://www.asahikawa-nct.ac.jp/college_info/history/" },
    { label: "旭川高専 【令和8年度】学科改組のお知らせ（公式サイト）", url: "https://www.asahikawa-nct.ac.jp/guide/news/2025/05/8.html" },
    { label: "旭川高専 新たな5つの学科（公式サイト）", url: "https://asahikawa-nct.ac.jp/guide/rs2026/index" },
    { label: "旭川高専 学科・専攻科（公式サイト）", url: "https://www.asahikawa-nct.ac.jp/class/" }
  ],
  lineages: [
    {
      id: "M", label: "機械系",
      names: [
        { slug: "kikai", name: "機械工学科", from: 1962, to: 2003 },
        { slug: "kikaisystem", name: "機械システム工学科", from: 2004, to: 2025, change: "改称" }
      ]
    },
    {
      id: "E", label: "電気系",
      names: [
        { slug: "denki", name: "電気工学科", from: 1962, to: 2002 },
        { slug: "denkijoho", name: "電気情報工学科", from: 2003, to: 2025, change: "改称" }
      ]
    },
    {
      id: "S", label: "制御情報系",
      names: [
        { slug: "seigyojoho", name: "制御情報工学科", from: 1988, to: 2010 },
        { slug: "systemseigyo", name: "システム制御情報工学科", from: 2011, to: 2025, change: "改称" }
      ]
    },
    {
      id: "C", label: "化学系",
      names: [
        { slug: "kogyokagaku", name: "工業化学科", from: 1966, to: 1997 },
        { slug: "busshitsukagaku", name: "物質化学工学科", from: 1998, to: 2025, change: "改組" }
      ]
    },
    // 2026年度入学から（令和8年4月改組）
    {
      id: "AI", label: "AI・デジタル情報系",
      names: [
        { slug: "aidigital", name: "AI・デジタル情報工学科", from: 2026, to: null }
      ]
    },
    {
      id: "R", label: "ロボット・システムデザイン系",
      names: [
        { slug: "robot", name: "ロボット・システムデザイン工学科", from: 2026, to: null }
      ]
    },
    {
      id: "H", label: "半導体・電気情報通信系",
      names: [
        { slug: "handotai", name: "半導体・電気情報通信工学科", from: 2026, to: null }
      ]
    },
    {
      id: "N", label: "エネルギー・機械デザイン系",
      names: [
        { slug: "energy", name: "エネルギー・機械デザイン工学科", from: 2026, to: null }
      ]
    },
    {
      id: "L", label: "化学・生命系",
      names: [
        { slug: "kagakuseimei", name: "化学・生命工学科", from: 2026, to: null }
      ]
    }
  ]
};
