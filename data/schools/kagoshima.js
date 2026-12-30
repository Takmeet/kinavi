// 鹿児島工業高等専門学校 学科変遷データ
// 出典: 鹿児島高専 公式サイト「沿革」 https://www.kagoshima-ct.ac.jp/school-guide/history/
//       鹿児島高専 学校要覧 2026(令和8)年度 https://www.kagoshima-ct.ac.jp/kousenR/wp-content/uploads/2026/09/64c1b2ef03b61d7fac4c68e20e9771f1.pdf
//
// 確認済み: 1963年4月 機械工学科（2学級）・電気工学科（1学級）で設置、同年4月20日開校。1967年4月 土木工学科設置。
//   1986年4月 情報工学科設置。1991年4月 機械工学科2学級のうち1学級を電子制御工学科に改組。2003年4月 電気工学科→電気電子工学科（改称）。
//   2010年4月 土木工学科→都市環境デザイン工学科（改称）。2026年4月 5学科を創造デザイン工学科の1学科3類5コースに改組。
//   3類5コース（学校要覧 2026年度・公式サイト）: Ⅰ類 コンピュータサイエンスコース・データサイエンスコース、
//   Ⅱ類 知能ロボティクスコース・先進エレクトロニクスコース、Ⅲ類 都市環境デザインコース。
// 未確認: 創造デザイン工学科の各コースと旧5学科の対応は公式資料に記載がない。名称が一致する都市環境デザインコース←都市環境デザイン工学科
//   だけ lineage を付け、他の4コースは lineage を付けていない（Ⅰ類2コースは旧情報工学科の分野、Ⅱ類2コースは旧機械・電気電子・電子制御の
//   分野とみられるが、1対1の対応は不明）。旧4学科の successor は course なしで S 系統に向けてある。
// 学科色: 公式に定めたものは確認できなかったので書いていない。
window.KOSEN_SCHOOLS = window.KOSEN_SCHOOLS || {};
window.KOSEN_SCHOOLS.kagoshima = {
  id: "kagoshima",
  name: "鹿児島工業高等専門学校",
  short: "鹿児島高専",
  type: "国立",
  pref: "鹿児島県",
  founded: 1963,
  links: [
    { label: "公式サイト", url: "https://www.kagoshima-ct.ac.jp/" },
    { label: "沿革", url: "https://www.kagoshima-ct.ac.jp/school-guide/history/" },
    { label: "創造デザイン工学科", url: "https://www.kagoshima-ct.ac.jp/courses/creative_design/" },
    { label: "学校要覧", url: "https://www.kagoshima-ct.ac.jp/school-guide/handbook/" }
  ],
  sources: [
    { label: "鹿児島工業高等専門学校 沿革（公式サイト）", url: "https://www.kagoshima-ct.ac.jp/school-guide/history/" },
    { label: "鹿児島工業高等専門学校 創造デザイン工学科（公式サイト）", url: "https://www.kagoshima-ct.ac.jp/courses/creative_design/" },
    { label: "鹿児島工業高等専門学校 学校要覧 2026(令和8)年度", url: "https://www.kagoshima-ct.ac.jp/kousenR/wp-content/uploads/2026/09/64c1b2ef03b61d7fac4c68e20e9771f1.pdf" }
  ],
  lineages: [
    {
      id: "M", label: "機械系",
      names: [
        { slug: "kikai", name: "機械工学科", from: 1963, to: 2025 }
      ],
      successor: { lineage: "S" }
    },
    {
      id: "E", label: "電気系",
      names: [
        { slug: "denki", name: "電気工学科", from: 1963, to: 2002 },
        { slug: "denkidenshi", name: "電気電子工学科", from: 2003, to: 2025, change: "改称" }
      ],
      successor: { lineage: "S" }
    },
    {
      id: "D", label: "電子制御系",
      names: [
        { slug: "denshiseigyo", name: "電子制御工学科", from: 1991, to: 2025 }
      ],
      successor: { lineage: "S" }
    },
    {
      id: "J", label: "情報系",
      names: [
        { slug: "joho", name: "情報工学科", from: 1986, to: 2025 }
      ],
      successor: { lineage: "S" }
    },
    {
      id: "Z", label: "土木系",
      names: [
        { slug: "doboku", name: "土木工学科", from: 1967, to: 2009 },
        { slug: "toshikankyodesign", name: "都市環境デザイン工学科", from: 2010, to: 2025, change: "改称" }
      ],
      successor: { lineage: "S", course: "toshikankyodesign" }
    },
    {
      id: "S", label: "創造デザイン工学系",
      names: [
        { slug: "sozodesign", name: "創造デザイン工学科", from: 2026, to: null, change: "改組" }
      ],
      predecessors: ["M", "E", "D", "J", "Z"],
      // Ⅰ類: コンピュータサイエンス・データサイエンス / Ⅱ類: 知能ロボティクス・先進エレクトロニクス / Ⅲ類: 都市環境デザイン
      courses: [
        { slug: "computerscience", name: "コンピュータサイエンスコース" },
        { slug: "datascience", name: "データサイエンスコース" },
        { slug: "chinorobotics", name: "知能ロボティクスコース" },
        { slug: "senshinelectronics", name: "先進エレクトロニクスコース" },
        { slug: "toshikankyodesign", name: "都市環境デザインコース", lineage: "Z" }
      ]
    }
  ]
};
