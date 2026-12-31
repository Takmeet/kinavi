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
//   - 学校紹介: 統合後の歴代校長の交代月は国立高専機構の事業報告書（各年5月1日現在の校長名）からの推定で verified: false。旧富山工業高専・旧富山商船高専の初代校長は未確認（書いていない）。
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
  nameEn: "National Institute of Technology, Toyama College",   // 公式サイト英語ページ
  // 旧校の英語名（出典: 公式サイト COLLEGE CATALOGUE 2019 の認証評価の項 "Toyama National College of Maritime Technology and Toyama National College of Technology"）
  nameEnFormerSchools: [
    { school: "富山工業高専", nameEn: "Toyama National College of Technology" },
    { school: "富山商船高専", nameEn: "Toyama National College of Maritime Technology" }
  ],
  // 統合後の歴代校長。公式サイトに一覧がないため、氏名は国立高専機構の各年度事業報告書（資料編、各年5月1日現在の校長名）と
  // 公式サイトのニュース（2022年4月 國枝校長着任式）で確認。交代の月は年度替わり（4月）とみなした推定なので verified: false。
  // 初代が米田政明であることは Wikipedia にもよる。旧 富山工業高専（1964年）・旧 富山商船高専（1967年）の初代校長は公式・機構資料で確認できず書いていない。
  // from/to は "YYYY-MM"、to が null なら現職
  principals: [
    { name: "米田政明", from: "2009-10", to: "2014-03", verified: false },
    { name: "石原外美", from: "2014-04", to: "2016-03", verified: false },
    { name: "賞雅寛而", from: "2016-04", to: "2022-03", verified: false },
    { name: "國枝佳明", from: "2022-04", to: null }
  ],
  principalsAsOf: "2026-12",
  // 本科。公式サイト「学生数・教職員数」（令和8年5月1日現在）。本郷 669−専攻科52＝617、射水 702−専攻科37＝665（商船学科の実習生35名を含む）
  students: { total: 1282, female: 485, asOf: "2026-05-01", note: "商船学科の実習生（6年次）35名を含む" },
  dorms: ["仰岳寮", "和海寮"],   // 仰岳寮＝本郷キャンパス、和海寮＝射水キャンパス
  // 統合後の同窓会。旧校の同窓会は ほんごう会（旧富山工業高専 https://hongoukai.sakura.ne.jp/）と 北斗会（旧富山商船高専 https://www.toyama-hokutokai.net/）
  alumni: { name: "富山高専同窓会", url: "https://nc-toyama-dousoukai.jp/" },
  supporters: { name: "富山高等専門学校技術振興会", url: "https://www.nc-toyama.ac.jp/research/association/" },
  links: [
    { label: "公式サイト", url: "https://www.nc-toyama.ac.jp/" },
    { label: "沿革", url: "https://www.nc-toyama.ac.jp/about/history/" },
    { label: "学科", url: "https://www.nc-toyama.ac.jp/departments/faculty/" },
    { label: "教職員一覧", url: "https://www.nc-toyama.ac.jp/staff/" },
    { label: "ほんごう会（旧富山工業高専同窓会）", url: "https://hongoukai.sakura.ne.jp/" },
    { label: "北斗会（旧富山商船高専同窓会）", url: "https://www.toyama-hokutokai.net/" }
  ],
  sources: [
    { label: "富山高等専門学校 沿革（公式サイト）", url: "https://www.nc-toyama.ac.jp/about/history/" },
    { label: "富山高等専門学校 学生数・教職員数（公式サイト）", url: "https://www.nc-toyama.ac.jp/about/number-2-2-2/" },
    { label: "富山高等専門学校 商船学科（公式サイト）", url: "https://www.nc-toyama.ac.jp/departments/faculty/cs/" },
    { label: "富山高等専門学校 ごあいさつ（公式サイト、現職校長）", url: "https://www.nc-toyama.ac.jp/about/greeting-2/" },
    { label: "富山高等専門学校 國枝佳明校長の着任式を実施しました（公式サイト 2022年4月）", url: "https://www.nc-toyama.ac.jp/2022/04/14/19703/" },
    { label: "国立高等専門学校機構 平成25年度事業報告書 資料編（平成25年5月1日現在の校長名: 米田政明）", url: "https://www.kosen-k.go.jp/assets/pdf/release/225/H25jigyohokokusho2.pdf" },
    { label: "国立高等専門学校機構 平成26年度事業報告書 資料編（平成26年5月1日現在の校長名: 石原外美）", url: "https://www.kosen-k.go.jp/assets/pdf/release/225/H26jigyohokokusho2.pdf" },
    { label: "国立高等専門学校機構 平成28年度事業報告書 資料編（平成28年5月1日現在の校長名: 賞雅寛而）", url: "https://www.kosen-k.go.jp/assets/pdf/release/225/H28jigyohokokusho2.pdf" },
    { label: "富山高等専門学校 歴代校長（Wikipedia）", url: "https://ja.wikipedia.org/wiki/富山高等専門学校" },
    { label: "富山高等専門学校 学生寮（公式サイト）", url: "https://www.nc-toyama.ac.jp/dormitory/" },
    { label: "富山高等専門学校同窓会（公式サイト内の案内）", url: "https://www.nc-toyama.ac.jp/同窓会/" },
    { label: "富山高等専門学校技術振興会（公式サイト）", url: "https://www.nc-toyama.ac.jp/research/association/" },
    { label: "National Institute of Technology, Toyama College（公式サイト英語ページ）", url: "https://www.nc-toyama.ac.jp/en/" },
    { label: "富山高等専門学校 COLLEGE CATALOGUE 2019（公式サイト、旧校の英語名）", url: "https://www.nc-toyama.ac.jp/wp/wp-content/uploads/2019/11/COLLEGECATALOGUE2019.pdf" }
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
