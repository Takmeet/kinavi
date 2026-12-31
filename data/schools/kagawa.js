// 香川高等専門学校 学科変遷データ（旧 高松工業高等専門学校・旧 詫間電波工業高等専門学校を含む）
// 出典: 香川高専 公式サイト「沿革」 https://www.kagawa-nct.ac.jp/prospectus/development/enkaku.html
//       香川高専 自己評価書（平成29年3月、大学改革支援・学位授与機構） … 平成21年10月1日発足、新学科の入学者は平成22年度から
//
// 年の扱い:
//   香川高専は平成21年(2009年)10月1日に高松高専と詫間電波高専を高度化・再編して発足。
//   新7学科の最初の入学者は平成22年度(2010年)なので、旧学科は to: 2009、新学科は from: 2010、旧校名は to: 2009 とした。
//   名前が変わらなかった学科（機械工学科・電気情報工学科・建設環境工学科・情報工学科）は1つの names 要素で旧校時代からつないでいる。
// 未確認点:
//   公式沿革は平成21年に「創造基礎工学系（機械工学科，電気情報工学科，機械電子工学科，建設環境工学科）と
//   電子情報通信工学系（通信ネットワーク工学科，電子システム工学科，情報工学科）を設置」とあるだけで、
//   旧学科と新学科の対応は書かれていない。次の対応は学科名からの対応づけ（公式未確認）:
//     制御情報工学科 → 機械電子工学科、情報通信工学科 → 通信ネットワーク工学科、電子工学科＋電子制御工学科 → 電子システム工学科
//   公式沿革には月の記載がなく、各年の4月（統合は10月）と解釈した。
// 学科色: 公式沿革の色分け（緑＝高松、紫＝詫間）はキャンパスの区別で学科色ではないため color は書かない。
// 学校紹介（2026-12-31 追加。出典は sources）:
//   歴代校長は学校要覧2026「沿革」の就任年月から。退任年月は要覧にないので次代の就任年月を to とした（髙畑秀行は統合の前月）。
//   旧校の英語名は公式英語ページ History から。詫間電波高専は同ページでは Takuma National College of Technology、
//   校長 Message ページと高専機構のサイトでは Takuma Denpa National College of Technology と2通りある。
//   香川高専発足（2009年10月）〜高専機構の英語名統一前の英語名 Kagawa National College of Technology は高専機構「History of NIT」で確認。
//   英略称: 公式の現略称は NITKC。旧校時代の略称（Wikipedia の TNCT）は公式で確認できないので abbrEn は書かない。
//   教職員一覧: 全校の教員を1ページにまとめた日本語ページがなく、英語ページ Fulltime Academic Staff を入れた。
window.KOSEN_SCHOOLS = window.KOSEN_SCHOOLS || {};
window.KOSEN_SCHOOLS.kagawa = {
  id: "kagawa",
  name: "香川高等専門学校",
  short: "香川高専",
  type: "国立",
  pref: "香川県",
  founded: 1962,
  formerNames: [
    { name: "高松工業高等専門学校", short: "高松高専", from: 1962, to: 2009 },
    { name: "詫間電波工業高等専門学校", short: "詫間電波高専", from: 1971, to: 2009 }
  ],
  nameEn: "National Institute of Technology, Kagawa College",
  nameEnFormer: "Kagawa National College of Technology",
  nameEnFormerSchools: [
    { school: "高松高専", nameEn: "Takamatsu National College of Technology" },
    { school: "詫間電波高専", nameEn: "Takuma National College of Technology" }
  ],
  principals: [
    { name: "嘉門雅史", from: "2009-10", to: "2014-04" },
    { name: "八尾健", from: "2014-04", to: "2018-04" },
    { name: "安蘇芳雄", from: "2018-04", to: "2021-04" },
    { name: "田中正夫", from: "2021-04", to: "2024-04" },
    { name: "荒木信夫", from: "2024-04", to: null },
    { name: "増山義雄", from: "1962-04", to: "1974-04", school: "高松高専" },
    { name: "立松秋雄", from: "1974-04", to: "1982-04", school: "高松高専" },
    { name: "國松治男", from: "1982-04", to: "1986-06", school: "高松高専" },
    { name: "河西三省", from: "1986-06", to: "1991-04", school: "高松高専" },
    { name: "山本清", from: "1991-04", to: "1996-07", school: "高松高専" },
    { name: "平川忠男", from: "1996-07", to: "2001-04", school: "高松高専" },
    { name: "早野浩", from: "2001-04", to: "2005-04", school: "高松高専" },
    { name: "塩谷幾雄", from: "2005-04", to: "2008-10", school: "高松高専" },
    { name: "嘉門雅史", from: "2008-10", to: "2009-09", school: "高松高専" },
    { name: "石黒美種", from: "1971-04", to: "1979-04", school: "詫間電波高専" },
    { name: "田中哲郎", from: "1979-04", to: "1987-04", school: "詫間電波高専" },
    { name: "浅井健次郎", from: "1987-04", to: "1991-04", school: "詫間電波高専" },
    { name: "片山健一", from: "1991-04", to: "1996-04", school: "詫間電波高専" },
    { name: "布川昊", from: "1996-04", to: "2001-04", school: "詫間電波高専" },
    { name: "竹内賢一", from: "2001-04", to: "2006-04", school: "詫間電波高専" },
    { name: "髙畑秀行", from: "2006-04", to: "2009-09", school: "詫間電波高専" }
  ],
  principalsAsOf: "2026-12",
  students: { total: 1432, female: 208, asOf: "2026-05-01" },
  dorms: ["清雲寮", "七宝寮", "国際紫雲寮"],
  alumni: [
    { name: "高松工業会", url: "https://www.kagawa-nct.ac.jp/auminireunionI/kougyoukai.htm", school: "高松高専" },
    { name: "七宝会", url: "https://www.bikita.jp/class/index.php?cl=a4031a", school: "詫間電波高専" }
  ],
  supporters: { name: "香川高等専門学校産業技術振興会", url: "https://aip-kagawa-kosen.org/" },
  links: [
    { label: "公式サイト", url: "https://www.kagawa-nct.ac.jp/" },
    { label: "沿革", url: "https://www.kagawa-nct.ac.jp/prospectus/development/enkaku.html" },
    { label: "教職員一覧", url: "https://www.kagawa-nct.ac.jp/english/faculty/staff.html" }
  ],
  sources: [
    { label: "香川高等専門学校 沿革（公式サイト）", url: "https://www.kagawa-nct.ac.jp/prospectus/development/enkaku.html" },
    { label: "香川高等専門学校 自己評価書（平成29年3月）", url: "https://www.niad.ac.jp/sub_hyouka/ninsyou/hyoukahou201703/kousen/no6_1_3_jiko_kagawa_k201703.pdf" },
    { label: "Wikipedia 香川高等専門学校", url: "https://ja.wikipedia.org/wiki/%E9%A6%99%E5%B7%9D%E9%AB%98%E7%AD%89%E5%B0%82%E9%96%80%E5%AD%A6%E6%A0%A1" },
    { label: "香川高専 学校要覧2026 本校の概要・沿革（歴代校長）", url: "https://www.kagawa-nct.ac.jp/prospectus/publication/yoran/yoran_jp2026_02.pdf" },
    { label: "香川高専 学校要覧2026 学生数と志願状況", url: "https://www.kagawa-nct.ac.jp/prospectus/publication/yoran/yoran_jp2026_10.pdf" },
    { label: "香川高専 校長挨拶（公式サイト）", url: "https://www.kagawa-nct.ac.jp/prospectus/president/president.html" },
    { label: "香川高専 History（公式英語ページ）", url: "https://www.kagawa-nct.ac.jp/english/about/history.html" },
    { label: "高専機構 History of NIT（英語）", url: "https://www.kosen-k.go.jp/en/about/kosen_history" },
    { label: "香川高専 学生寮（公式サイト）", url: "https://www.kagawa-nct.ac.jp/usermenu/dormitory.html" },
    { label: "香川高専 同窓会案内（公式サイト）", url: "https://www.kagawa-nct.ac.jp/usermenu/alumnireunion.html" },
    { label: "香川高等専門学校産業技術振興会", url: "https://aip-kagawa-kosen.org/about/" },
    { label: "香川高専 Fulltime Academic Staff（公式英語ページ）", url: "https://www.kagawa-nct.ac.jp/english/faculty/staff.html" }
  ],
  lineages: [
    // ---- 高松キャンパス（旧 高松工業高等専門学校） ----
    {
      id: "M", label: "機械系（高松）",
      names: [
        { slug: "kikai", name: "機械工学科", from: 1962, to: null }
      ]
    },
    {
      id: "E", label: "電気系（高松）",
      names: [
        { slug: "denki", name: "電気工学科", from: 1962, to: 2000 },
        { slug: "denkijoho", name: "電気情報工学科", from: 2001, to: null, change: "改称" }
      ]
    },
    {
      id: "C", label: "制御情報・機械電子系（高松）",
      // 平成2年 機械工学科1学級を改組し制御情報工学科を設置。機械電子工学科への対応は学科名からの推定（公式未確認）
      names: [
        { slug: "seigyojoho", name: "制御情報工学科", from: 1990, to: 2009 },
        { slug: "kikaidenshi", name: "機械電子工学科", from: 2010, to: null, change: "改組" }
      ]
    },
    {
      id: "Z", label: "土木系（高松）",
      names: [
        { slug: "doboku", name: "土木工学科", from: 1966, to: 1993 },
        { slug: "kensetsukankyo", name: "建設環境工学科", from: 1994, to: null, change: "改組" }
      ]
    },
    // ---- 詫間キャンパス（旧 詫間電波工業高等専門学校） ----
    {
      id: "T", label: "通信系（詫間）",
      // 通信ネットワーク工学科への対応は学科名からの推定（公式未確認）
      names: [
        { slug: "denpatsushin", name: "電波通信学科", from: 1971, to: 1988 },
        { slug: "johotsushin", name: "情報通信工学科", from: 1989, to: 2009, change: "改称" },
        { slug: "tsushinnetwork", name: "通信ネットワーク工学科", from: 2010, to: null, change: "改組" }
      ]
    },
    {
      id: "D", label: "電子系（詫間）",
      // 昭和51年 電波通信学科2学級，電子工学科1学級に改組
      names: [
        { slug: "denshi", name: "電子工学科", from: 1976, to: 2009 }
      ],
      successor: { lineage: "ES" }
    },
    {
      id: "DC", label: "電子制御系（詫間）",
      names: [
        { slug: "denshiseigyo", name: "電子制御工学科", from: 1985, to: 2009 }
      ],
      successor: { lineage: "ES" }
    },
    {
      id: "ES", label: "電子システム系（詫間）",
      // 電子工学科・電子制御工学科からの統合は学科名からの推定（公式未確認）
      names: [
        { slug: "denshisystem", name: "電子システム工学科", from: 2010, to: null, change: "改組" }
      ],
      predecessors: ["D", "DC"]
    },
    {
      id: "J", label: "情報系（詫間）",
      // 昭和55年 電波通信学科2学級を電波通信学科1学級，情報工学科1学級に改組
      names: [
        { slug: "joho", name: "情報工学科", from: 1980, to: null }
      ]
    }
  ]
};
