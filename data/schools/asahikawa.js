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
  nameEn: "National Institute of Technology (KOSEN), Asahikawa College",
  nameEnFormer: "Asahikawa National College of Technology",
  abbrEn: "ANCT",
  motto: "明朗誠実　自主創造",
  // 歴代校長。初代校長 原田準平 は公式サイト「旭川高専とは」（校章の由来）で確認。
  // 現職 矢久保考介 は令和8年度学校要覧の沿革「令和7年4月1日 十二代目校長として北海道大学教授矢久保考介が就任」で確認。
  // 清水啓一郎（2014-04就任: 公式英語サイトの校長経歴）、高橋薫（2019年度赴任: 学校だより）、五十嵐敏文（2022年4月赴任: 学校だより）は公式資料で確認。
  // 初代の退任年月と2代〜8代は公式サイトに一覧がなく（学校要覧の沿革ページは画像）、Wikipedia の歴代校長表によるため verified: false。
  principals: [
    { name: "原田準平", from: "1962-04", to: "1970-03", verified: false },
    { name: "星光一", from: "1970-04", to: "1979-04", verified: false },
    { name: "三浦良一", from: "1979-04", to: "1984-04", verified: false },
    { name: "青村和夫", from: "1984-04", to: "1991-03", verified: false },
    { name: "田川遼三郎", from: "1991-04", to: "1997-03", verified: false },
    { name: "吉田宏", from: "1997-04", to: "2002-03", verified: false },
    { name: "前晉爾", from: "2002-04", to: "2008-03", verified: false },
    { name: "高橋英明", from: "2008-04", to: "2014-03", verified: false },
    { name: "清水啓一郎", from: "2014-04", to: "2019-03" },
    { name: "高橋薫", from: "2019-04", to: "2022-03" },
    { name: "五十嵐敏文", from: "2022-04", to: "2025-03" },
    { name: "矢久保考介", from: "2025-04", to: null }
  ],
  principalsAsOf: "2026-12",
  students: { total: 717, female: 133, asOf: "2026-05-01" },
  dorms: ["明誠寮"],
  alumni: { name: "旭川工業高等専門学校同窓会", url: "https://kyokusen-dosokai.jp/" },
  supporters: { name: "旭川工業高等専門学校産業技術振興会", url: "https://www.asahikawa-nct.ac.jp/rc_info/techno/index2.html" },
  links: [
    { label: "公式サイト", url: "https://www.asahikawa-nct.ac.jp/" },
    { label: "沿革", url: "https://www.asahikawa-nct.ac.jp/college_info/history/" },
    { label: "学科・専攻科", url: "https://www.asahikawa-nct.ac.jp/class/" },
    { label: "教職員一覧", url: "https://www.asahikawa-nct.ac.jp/rc_info/techno/index4.html" }
  ],
  sources: [
    { label: "旭川工業高等専門学校 旭川高専とは・沿革（公式サイト）", url: "https://www.asahikawa-nct.ac.jp/college_info/history/" },
    { label: "旭川高専 【令和8年度】学科改組のお知らせ（公式サイト）", url: "https://www.asahikawa-nct.ac.jp/guide/news/2025/05/8.html" },
    { label: "旭川高専 新たな5つの学科（公式サイト）", url: "https://asahikawa-nct.ac.jp/guide/rs2026/index" },
    { label: "旭川高専 学科・専攻科（公式サイト）", url: "https://www.asahikawa-nct.ac.jp/class/" },
    { label: "旭川高専 校長挨拶（公式サイト）", url: "https://www.asahikawa-nct.ac.jp/college_info/kocho/" },
    { label: "旭川高専 令和8年度 学校要覧（公式サイト・PDF。英語名、現職校長の就任、本科学生数、明誠寮）", url: "https://www.asahikawa-nct.ac.jp/info/file/R8gakkouyouran.pdf" },
    { label: "旭川高専 学校要覧 一覧（公式サイト）", url: "https://www.asahikawa-nct.ac.jp/info/index2.html" },
    { label: "旭川高専 英語サイト（公式。Asahikawa National College of Technology）", url: "https://asahikawa-nct.ac.jp/en/" },
    { label: "旭川高専 英語サイト 校長挨拶・経歴（公式）", url: "https://asahikawa-nct.ac.jp/en/gakkou/" },
    { label: "旭川高専 学校だより tayori121（公式・PDF。「ANCT VOICE」欄）", url: "https://www.asahikawa-nct.ac.jp/information/file/tayori121.pdf" },
    { label: "旭川高専 学校だより tayori134-4（公式・PDF。高橋薫 校長 2019年度赴任）", url: "https://asahikawa-nct.ac.jp/information/file/tayori134-4.pdf" },
    { label: "旭川高専 学校だより tayori137-7（公式・PDF。五十嵐敏文 校長 2022年4月赴任）", url: "https://asahikawa-nct.ac.jp/information/file/tayori137-7.pdf" },
    { label: "旭川高専 学校行事・学生寮（公式 学校案内サイト）", url: "https://www.asahikawa-nct.ac.jp/guide/life/events/" },
    { label: "旭川高専 卒業生・修了生の皆さま（公式サイト）", url: "https://www.asahikawa-nct.ac.jp/graduated/" },
    { label: "旭川工業高等専門学校同窓会（同窓会サイト・会則）", url: "https://kyokusen-dosokai.jp/outline/" },
    { label: "高専機構 令和8年度 各高専における在学生数及び女子学生比率（PDF）", url: "https://www.kosen-k.go.jp/wp/wp-content/uploads/2026/07/R8_gakusei_table.pdf" },
    { label: "旭川高専 産業技術振興会（公式サイト。規約名「旭川工業高等専門学校産業技術振興会規約」）", url: "https://www.asahikawa-nct.ac.jp/rc_info/techno/index2.html" },
    { label: "旭川高専 研究・技術シーズ一覧（公式サイト。校長・全学科・人文理数総合科・技術創造部の教職員氏名一覧）", url: "https://www.asahikawa-nct.ac.jp/rc_info/techno/index4.html" },
    { label: "Wikipedia 旭川工業高等専門学校（歴代校長の表。verified: false の根拠）", url: "https://ja.wikipedia.org/wiki/%E6%97%AD%E5%B7%9D%E5%B7%A5%E6%A5%AD%E9%AB%98%E7%AD%89%E5%B0%82%E9%96%80%E5%AD%A6%E6%A0%A1" }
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
