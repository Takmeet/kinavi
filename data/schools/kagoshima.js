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
  // 学校紹介の出典: 英語名・歴代校長・学生数・学寮名は学校要覧 2026(令和8)年度（公式PDF）。nameEnFormer は 2005年度 学校要覧（公式PDF）の表紙
  //   「KAGOSHIMA NATIONAL COLLEGE OF TECHNOLOGY」で確認。同窓会は公式同窓会サイトで確認。
  //   校訓: 公式サイト・学校要覧に「校訓」はない（教育理念「未来の技術を創る人を育てる」のみ）ので書いていない。
  //   英略称: 「KNCT」などの表記は公式サイト・学校要覧・同窓会サイトのどこにも見つからなかったので書いていない。
  nameEn: "National Institute of Technology (KOSEN), Kagoshima College",   // 学校要覧 2026 表紙。公式サイトの表記は "National Institute of Technology, Kagoshima College"
  nameEnFormer: "Kagoshima National College of Technology",               // 2005年度 学校要覧 表紙
  // 歴代校長（出典: 学校要覧 2026年度 p.30「歴代校長」）
  principals: [
    { name: "小原貞敏", from: "1963-04", to: "1976-03" },
    { name: "垂水春雄", from: "1976-04", to: "1983-03" },
    { name: "山下貞二", from: "1983-04", to: "1988-03" },
    { name: "碇醇", from: "1988-04", to: "1995-03" },
    { name: "深井晃", from: "1995-04", to: "2000-03" },
    { name: "前田滋", from: "2000-04", to: "2007-03" },
    { name: "赤坂裕", from: "2007-04", to: "2014-03" },
    { name: "丁子哲治", from: "2014-04", to: "2019-03" },
    { name: "氷室昭三", from: "2019-04", to: "2023-03" },
    { name: "上田悦子", from: "2023-04", to: "2026-03" },
    { name: "道地慶子", from: "2026-04", to: null }
  ],
  principalsAsOf: "2026-12",
  students: { total: 1055, female: 227, asOf: "2026-04-01" },   // 本科5学科＋創造デザイン工学科の合計。学校要覧 2026 p.67「学科・専攻科の定員及び現員（令和8年4月現在）」。専攻科は含まない
  dorms: ["志学寮"],
  alumni: { name: "一般社団法人鹿児島工業高等専門学校同窓会", url: "https://www.web-dousoukai.com/kagoshima-ct/" },
  // 協力会: 1998年3月「錦江湾テクノパーククラブ」として設立、2016年4月に改称。会員企業126社（学校要覧 2026 p.87、公式サイト「鹿児島高専テクノクラブ（略称：KTC)」）。サイトは公式ページに案内のある移転先
  supporters: { name: "鹿児島高専テクノクラブ", url: "https://kk-techno.org/" },
  links: [
    { label: "公式サイト", url: "https://www.kagoshima-ct.ac.jp/" },
    { label: "沿革", url: "https://www.kagoshima-ct.ac.jp/school-guide/history/" },
    { label: "教職員一覧", url: "https://www.kagoshima-ct.ac.jp/school-guide/committee/" },   // 公式サイトに教員個人の一覧ページはなく、役職員・教職員数を載せた「組織図（委員会）、教職員・役職員」が最も近い。教員全員の一覧は学校要覧 p.32〜
    { label: "創造デザイン工学科", url: "https://www.kagoshima-ct.ac.jp/courses/creative_design/" },
    { label: "学校要覧", url: "https://www.kagoshima-ct.ac.jp/school-guide/handbook/" }
  ],
  sources: [
    { label: "鹿児島工業高等専門学校 沿革（公式サイト）", url: "https://www.kagoshima-ct.ac.jp/school-guide/history/" },
    { label: "鹿児島工業高等専門学校 創造デザイン工学科（公式サイト）", url: "https://www.kagoshima-ct.ac.jp/courses/creative_design/" },
    { label: "鹿児島工業高等専門学校 学校要覧 2026(令和8)年度", url: "https://www.kagoshima-ct.ac.jp/kousenR/wp-content/uploads/2026/09/64c1b2ef03b61d7fac4c68e20e9771f1.pdf" },
    { label: "鹿児島工業高等専門学校 学校要覧 2005(平成17)年度（旧英語名）", url: "https://www.kagoshima-ct.ac.jp/kousenR/wp-content/uploads/2021/02/youran_h17.pdf" },
    { label: "鹿児島高専 学寮（志学寮）（公式サイト）", url: "https://www.kagoshima-ct.ac.jp/student/dormitory/" },
    { label: "一般社団法人鹿児島工業高等専門学校同窓会（公式サイト）", url: "https://www.web-dousoukai.com/kagoshima-ct/" },
    { label: "鹿児島高専 組織図（委員会）、教職員・役職員（公式サイト）", url: "https://www.kagoshima-ct.ac.jp/school-guide/committee/" },
    { label: "鹿児島高専テクノクラブ（略称：KTC）（公式サイト内）", url: "https://www.kagoshima-ct.ac.jp/enterprise/technoclub/" },
    { label: "鹿児島高専テクノクラブ（公式サイト）", url: "https://kk-techno.org/" }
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
