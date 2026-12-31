// 福島工業高等専門学校 学科変遷データ
// 出典: 福島高専 公式サイト「学校案内 > 概要」 https://www.fukushima-nct.ac.jp/annai/gaiyou
//       福島高専 化学・バイオ工学科「学科の概要」 https://chemical.fukushima-nct.ac.jp/about.html
//
// 公式サイトに年表形式の「沿革」ページはなく、「概要」の本文に学科の変遷が書かれている。
// 未確認: 土木工学科→建設環境工学科の年（平成7年＝1995年）は公式サイトで確認できず、Wikipedia と学校作成の資料（復興庁サイト掲載）による → verified: false。
// 平工業高専→福島工業高専の改称は昭和42年（1967年）。月は資料により3月・6月と異なるが、年は一致。
// 工業化学科→物質工学科（平成8年4月）は化学・バイオ工学科の公式ページで確認。
// 学科色は公式に確認できなかったので書いていない。
window.KOSEN_SCHOOLS = window.KOSEN_SCHOOLS || {};
window.KOSEN_SCHOOLS.fukushima = {
  id: "fukushima",
  name: "福島工業高等専門学校",
  short: "福島高専",
  type: "国立",
  pref: "福島県",
  founded: 1962,
  formerNames: [
    { name: "平工業高等専門学校", short: "平高専", from: 1962, to: 1966 }
  ],
  nameEn: "National Institute of Technology (KOSEN), Fukushima College",
  nameEnFormer: "Fukushima National College of Technology",
  // 歴代校長は学校要覧2026「歴代校長」(p.5) による。初代は平高専時代の初代
  principals: [
    { name: "佐藤光", from: "1962-04", to: "1978-03" },
    { name: "柏木健三郎", from: "1978-04", to: "1984-03" },
    { name: "武田二郎", from: "1984-04", to: "1989-03" },
    { name: "寺門龍一", from: "1989-04", to: "1997-03" },
    { name: "岩松幸雄", from: "1997-04", to: "2003-03" },
    { name: "安久正紘", from: "2003-04", to: "2007-03" },
    { name: "奈良宏一", from: "2007-04", to: "2014-03" },
    { name: "中村隆行", from: "2014-04", to: "2018-03" },   // 要覧PDFの文字抽出では「中村 行」と「隆」が欠落。「隆」は JAEA 報告書等の表記による
    { name: "山下治", from: "2018-04", to: "2023-03" },
    { name: "田口重憲", from: "2023-04", to: "2025-03" },
    { name: "岡本任弘", from: "2025-04", to: null }
  ],
  principalsAsOf: "2026-12",
  students: { total: 998, female: 362, asOf: "2026-04-01" },   // 本科のみ（専攻科41名・研究生1名は含まない）。学校要覧2026「学生定員及び現員」
  dorms: ["磐陽寮"],
  alumni: { name: "福島高専同窓会", url: "https://www.fukushima-nct.ac.jp/sotsugyosei" },   // 同窓会ホームページは「現在停止中」（公式サイト「卒業生の方へ」）
  supporters: { name: "福島工業高等専門学校協力会", url: "https://www.fukushima-nct.ac.jp/chiiki_kigyo/kigyo/kyouryokukai" },   // 平成5年設立。公式サイトでは「福島高専協力会」とも
  links: [
    { label: "公式サイト", url: "https://www.fukushima-nct.ac.jp/" },
    { label: "概要（沿革）", url: "https://www.fukushima-nct.ac.jp/annai/gaiyou" },
    // 公式サイト（Google Sites）に教員紹介ページはなく、公式の教員一覧は学校要覧2026（p.6 役職員、p.8〜13 学科別教員）のみ
    { label: "教職員一覧", url: "https://drive.google.com/file/d/139Z_ZEgJdOTzZpLk1w2iGHOE_CGj7yZC/view" }
  ],
  sources: [
    { label: "福島工業高等専門学校 概要（公式サイト）", url: "https://www.fukushima-nct.ac.jp/annai/gaiyou" },
    { label: "福島工業高等専門学校 化学・バイオ工学科 学科の概要（公式サイト）", url: "https://chemical.fukushima-nct.ac.jp/about.html" },
    { label: "福島県 県内の高等専門学校（福島県公式サイト）", url: "https://www.pref.fukushima.lg.jp/site/fukuken-build/gakkou-kousen.html" },
    { label: "Wikipedia 福島工業高等専門学校", url: "https://ja.wikipedia.org/wiki/%E7%A6%8F%E5%B3%B6%E5%B7%A5%E6%A5%AD%E9%AB%98%E7%AD%89%E5%B0%82%E9%96%80%E5%AD%A6%E6%A0%A1" },
    { label: "福島工業高等専門学校要覧2026 歴代校長・役職員・学生数・学寮（公式サイト「広報誌」掲載PDF）", url: "https://drive.google.com/file/d/139Z_ZEgJdOTzZpLk1w2iGHOE_CGj7yZC/view" },
    { label: "福島高専 広報誌（学校要覧の掲載ページ、公式サイト）", url: "https://www.fukushima-nct.ac.jp/annai/kouhou" },
    { label: "福島高専 学生寄宿舎「磐陽寮」（公式サイト）", url: "https://www.fukushima-nct.ac.jp/annai/shisetsu/banyouryo" },
    { label: "福島高専 卒業生の方へ（同窓会、公式サイト）", url: "https://www.fukushima-nct.ac.jp/sotsugyosei" },
    { label: "高専機構 英語サイト 全国高専一覧（Fukushima National College of Technology の表記）", url: "https://www.kosen-k.go.jp/en/nationwide/all_kosen_linkmap" },
    { label: "NIAD-QE 福島工業高等専門学校（現在の英語名）", url: "https://www.nicjp.niad.ac.jp/en/institute/kosen000010.html" },
    { label: "福島高専協力会（公式サイト）", url: "https://www.fukushima-nct.ac.jp/chiiki_kigyo/kigyo/kyouryokukai" }
  ],
  lineages: [
    {
      id: "M", label: "機械系",
      names: [
        { slug: "kikai", name: "機械工学科", from: 1962, to: 2016 },
        { slug: "kikaisystem", name: "機械システム工学科", from: 2017, to: null, change: "改組" }
      ]
    },
    {
      id: "E", label: "電気系",
      names: [
        { slug: "denki", name: "電気工学科", from: 1962, to: 2016 },
        { slug: "denkidenshisystem", name: "電気電子システム工学科", from: 2017, to: null, change: "改組" }
      ]
    },
    {
      id: "C", label: "化学系",
      names: [
        { slug: "kogyokagaku", name: "工業化学科", from: 1962, to: 1995 },
        { slug: "busshitsu", name: "物質工学科", from: 1996, to: 2016, change: "改組" },
        { slug: "kagakubio", name: "化学・バイオ工学科", from: 2017, to: null, change: "改組" }
      ]
    },
    {
      id: "Z", label: "土木系",
      names: [
        { slug: "doboku", name: "土木工学科", from: 1966, to: 1994, verified: false },
        { slug: "kensetsukankyo", name: "建設環境工学科", from: 1995, to: 2016, change: "改組", verified: false },
        { slug: "toshisystem", name: "都市システム工学科", from: 2017, to: null, change: "改組" }
      ]
    },
    {
      id: "B", label: "コミュニケーション系",
      names: [
        { slug: "comjoho", name: "コミュニケーション情報学科", from: 1994, to: 2015 },
        { slug: "businesscom", name: "ビジネスコミュニケーション学科", from: 2016, to: null, change: "改組" }
      ]
    }
  ]
};
