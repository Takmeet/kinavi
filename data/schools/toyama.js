// 富山高等専門学校 学科変遷データ
// 出典: 富山高専 公式サイト「沿革」 https://www.nc-toyama.ac.jp/about/history/
//       学科と所在キャンパスの対応: 公式サイト「学生数・教職員数」 https://www.nc-toyama.ac.jp/about/number-2-2-2/
//
// 2009年10月に旧 富山工業高等専門学校（本郷）と旧 富山商船高等専門学校（射水）が統合して設置。
// 新6学科は2010年4月入学生から（沿革「平成22年4月 新学科生・新専攻科生受け入れ」）。旧学科の最終入学年度は2009。
// 富山商船高専のルーツは1906年の新湊町立新湊甲種商船学校だが、高専としての開校（航海学科・機関学科の入学）は1967年。
//
// 未確認点:
//   - 旧学科から新学科への対応（物質工学科・環境材料工学科→物質化学工学科、情報工学科・電子制御工学科→電子情報工学科、
//     国際流通学科→国際ビジネス学科）は公式沿革に明記がなく、学科の分野から対応付けたもの。年はすべて公式沿革で確認済み。
//   - 学科色は公式に確認できなかったため書いていない。
window.KOSEN_SCHOOLS = window.KOSEN_SCHOOLS || {};
window.KOSEN_SCHOOLS.toyama = {
  id: "toyama",
  name: "富山高等専門学校",
  short: "富山高専",
  type: "国立",
  pref: "富山県",
  founded: 1964,
  formerNames: [
    { name: "富山工業高等専門学校", short: "富山工業高専", from: 1964, to: 2009 },
    { name: "富山商船高等専門学校", short: "富山商船高専", from: 1967, to: 2009 }
  ],
  links: [
    { label: "公式サイト", url: "https://www.nc-toyama.ac.jp/" },
    { label: "沿革", url: "https://www.nc-toyama.ac.jp/about/history/" },
    { label: "学科", url: "https://www.nc-toyama.ac.jp/departments/faculty/" }
  ],
  sources: [
    { label: "富山高等専門学校 沿革（公式サイト）", url: "https://www.nc-toyama.ac.jp/about/history/" },
    { label: "富山高等専門学校 学生数・教職員数（公式サイト）", url: "https://www.nc-toyama.ac.jp/about/number-2-2-2/" },
    { label: "富山高等専門学校 商船学科（公式サイト）", url: "https://www.nc-toyama.ac.jp/departments/faculty/cs/" }
  ],
  lineages: [
    // ---- 本郷キャンパス（旧 富山工業高専） ----
    {
      id: "M", label: "機械系（本郷）",
      names: [
        { slug: "kikai", name: "機械工学科", from: 1964, to: 2009 },
        { slug: "kikaisystem", name: "機械システム工学科", from: 2010, to: null, change: "改組" }
      ]
    },
    {
      id: "E", label: "電気系（本郷）",
      names: [
        { slug: "denki", name: "電気工学科", from: 1964, to: 2009 },
        { slug: "denkiseigyosystem", name: "電気制御システム工学科", from: 2010, to: null, change: "改組" }
      ]
    },
    {
      id: "C", label: "化学系（本郷）",
      names: [
        { slug: "kogyokagaku", name: "工業化学科", from: 1964, to: 1988 },
        { slug: "busshitsu", name: "物質工学科", from: 1989, to: 2009, change: "改組" }
      ],
      successor: { lineage: "MC" }
    },
    {
      id: "K", label: "金属・材料系（本郷）",
      names: [
        { slug: "kinzoku", name: "金属工学科", from: 1969, to: 1994 },
        { slug: "kankyozairyo", name: "環境材料工学科", from: 1995, to: 2009, change: "改組" }
      ],
      successor: { lineage: "MC" }
    },
    {
      id: "MC", label: "物質化学系（本郷）",
      names: [
        { slug: "busshitsukagaku", name: "物質化学工学科", from: 2010, to: null, change: "改組" }
      ],
      predecessors: ["C", "K"]
    },
    // ---- 射水キャンパス（旧 富山商船高専） ----
    {
      id: "N", label: "航海系（射水）",
      names: [
        { slug: "kokai", name: "航海学科", from: 1967, to: 1987, duration: 5.5 }
      ],
      successor: { lineage: "S", course: "kokai" }
    },
    {
      id: "G", label: "機関系（射水）",
      names: [
        { slug: "kikan", name: "機関学科", from: 1967, to: 1987, duration: 5.5 }
      ],
      successor: { lineage: "S", course: "kikan" }
    },
    {
      id: "S", label: "商船系（射水）",
      names: [
        { slug: "shosenpre", name: "商船学科", from: 1988, to: 2009, change: "改組", duration: 5.5 },
        { slug: "shosen", name: "商船学科", from: 2010, to: null, change: "改組", duration: 5.5 }
      ],
      predecessors: ["N", "G"],
      courses: [
        { slug: "kokai", name: "航海コース", lineage: "N" },
        { slug: "kikan", name: "機関コース", lineage: "G" }
      ]
    },
    {
      id: "J", label: "情報系（射水）",
      names: [
        { slug: "joho", name: "情報工学科", from: 1985, to: 2009 }
      ],
      successor: { lineage: "EI" }
    },
    {
      id: "D", label: "電子制御系（射水）",
      names: [
        { slug: "denshiseigyo", name: "電子制御工学科", from: 1988, to: 2009 }
      ],
      successor: { lineage: "EI" }
    },
    {
      id: "EI", label: "電子情報系（射水）",
      names: [
        { slug: "denshijoho", name: "電子情報工学科", from: 2010, to: null, change: "改組" }
      ],
      predecessors: ["J", "D"]
    },
    {
      id: "B", label: "国際ビジネス系（射水）",
      names: [
        { slug: "kokusairyutsu", name: "国際流通学科", from: 1996, to: 2009 },
        { slug: "kokusaibusiness", name: "国際ビジネス学科", from: 2010, to: null, change: "改組" }
      ]
    }
  ]
};
