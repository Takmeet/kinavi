// 大阪公立大学工業高等専門学校 学科変遷データ
// 出典: 大阪公立大学高専 公式サイト「沿革」 https://www.ct.omu.ac.jp/about/outline/history/
//       同「本科紹介」（現行コースと2021年度以前のコース） https://www.ct.omu.ac.jp/courses/
//
// 未確認点:
//   - 初代校長 柴林穂の在任期間は Wikipedia による（公式に歴代校長の一覧なし）→ verified: false。2代〜前職（東健司）までの校長は入れていない。
//   - 工業化学科・土木工学科の設置年（1964年度入学から）。公式沿革ページには1966年の「工業化学科・土木工学科専門棟完成」はあるが
//     増設の年月の行が見当たらなかった。Wikipedia では1963年12月25日に増設認可とあり、1964年4月入学からとみられる → verified: false。
//   - 2005〜2010年度入学生の総合工学システム学科の6コース名。公式沿革は「6コース制」とだけ書いており、コース名は日本生物工学会支部記事と
//     Wikipedia による → courses の該当要素に verified: false。2011年度以降の5コース、2022年度以降の4コースは公式「本科紹介」で確認。
// 補足: 2005年度から1学科（総合工学システム学科）で、コースは2005・2011・2022年度入学生で3度変わっている。
//       courses の from/to は入学年度。現行の4コース（2022〜）は旧5学科と1対1に対応しないので lineage は付けていない。
//       校名: 大阪府立工業高等専門学校（1963〜2010年度入学）→ 大阪府立大学工業高等専門学校（2011〜2021）→ 大阪公立大学工業高等専門学校（2022〜）。
// 学科色: 公式に定められていることが確認できなかったので書いていない。
// 旧学科の行き先コース（successor の course）は名前が同じものだけ。メカトロニクス←システム制御、環境都市システム←建設工学科 は名前が違うので course を付けていない。
window.KOSEN_SCHOOLS = window.KOSEN_SCHOOLS || {};
window.KOSEN_SCHOOLS.osakakoritsu = {
  id: "osakakoritsu",
  name: "大阪公立大学工業高等専門学校",
  short: "大阪公立大高専",
  type: "公立",
  pref: "大阪府",
  founded: 1963,
  formerNames: [
    { name: "大阪府立工業高等専門学校", short: "府立高専", from: 1963, to: 2010 },
    { name: "大阪府立大学工業高等専門学校", short: "府大高専", from: 2011, to: 2021 }
  ],
  // 学校紹介（出典: 公式サイト 校長からのメッセージ、データで見る大阪公立大学高専 2025、学校要覧2021（英語名）、同窓会だより、産学連携推進会）
  nameEn: "Osaka Metropolitan University College of Technology",   // 公式サイトのフッター・公式資料の表記
  nameEnFormer: "Osaka Prefecture University College of Technology",   // 大阪府立大学工業高等専門学校（2011〜2021年）時代の英語名（公式 学校要覧2021）。大阪府立工業高等専門学校（1963〜2010年）時代の英語名は公式で確認できず
  abbrEn: "OPUCT",                                                       // 公式 学校要覧2021 で使用（府大高専時代）
  // motto: 校訓の記載なし（「進取」「実践」「共生」は養成する人材像）
  // 歴代校長の一覧は公式サイト・学校要覧になし。初代は Wikipedia による（verified: false）。現職は校長からのメッセージ（2025年4月就任と明記）。
  //   2025年3月までの校長は 東健司（校長からのメッセージの写真キャプション）だが就任年月が分からないので入れていない。
  principals: [
    { name: "柴林穂", from: "1963-04", to: "1969-03", verified: false },
    { name: "秋田成司", from: "2025-04", to: null }
  ],
  principalsAsOf: "2026-12",
  students: { total: 809, female: 117, asOf: "2025-05-01" },   // 本科1〜5年の計（データで見る大阪公立大学高専 2025「学生数」）
  // dorms: 学生寮は公式サイトで確認できず。書いていない
  alumni: { name: "大阪公立大学工業高等専門学校同窓会" },   // 独自サイトなし（同窓会だよりは公式サイト内のPDF）
  supporters: { name: "大阪公立大学工業高等専門学校産学連携推進会", url: "https://www.ct.omu.ac.jp/suishinkai/" },   // 趣旨に賛同する団体・法人会員の会（会則）
  links: [
    { label: "公式サイト", url: "https://www.ct.omu.ac.jp/" },
    { label: "沿革", url: "https://www.ct.omu.ac.jp/about/outline/history/" },
    { label: "本科紹介（コース）", url: "https://www.ct.omu.ac.jp/courses/" },
    { label: "教職員一覧", url: "https://www.ct.omu.ac.jp/studies/teachers/staff/" }
  ],
  sources: [
    { label: "大阪公立大学工業高等専門学校 沿革（公式サイト）", url: "https://www.ct.omu.ac.jp/about/outline/history/" },
    { label: "大阪公立大学工業高等専門学校 本科紹介（公式サイト）", url: "https://www.ct.omu.ac.jp/courses/" },
    { label: "Wikipedia 大阪公立大学工業高等専門学校（補助）", url: "https://ja.wikipedia.org/wiki/%E5%A4%A7%E9%98%AA%E5%85%AC%E7%AB%8B%E5%A4%A7%E5%AD%A6%E5%B7%A5%E6%A5%AD%E9%AB%98%E7%AD%89%E5%B0%82%E9%96%80%E5%AD%A6%E6%A0%A1" },
    { label: "日本生物工学会 関西支部紹介記事（2005年の6コース名、補助）", url: "https://sbj.or.jp/wp-content/uploads/file/sbj/8809_branch_spirit.pdf" },
    { label: "大阪公立大学高専 校長からのメッセージ（公式サイト）", url: "https://www.ct.omu.ac.jp/about/message/index.html" },
    { label: "大阪公立大学高専 データで見る大阪公立大学高専 2025（公式サイト PDF、学生数）", url: "https://www.ct.omu.ac.jp/assets/data2025_kosenVer2.pdf" },
    { label: "大阪府立大学高専 学校要覧2021（公式サイト PDF、英語名 OPUCT）", url: "https://www.ct.omu.ac.jp/assets/%E9%AB%98%E5%B0%82_%E5%AD%A6%E6%A0%A1%E8%A6%81%E8%A6%A72021.pdf" },
    { label: "大阪公立大学高専 同窓会だより（公式サイト PDF）", url: "https://www.ct.omu.ac.jp/assets/dousoukai2022.pdf" },
    { label: "大阪公立大学高専 産学連携推進会 会則（公式サイト PDF）", url: "https://www.ct.omu.ac.jp/suishinkai/assets/kaisoku_2.pdf" }
  ],
  lineages: [
    {
      id: "M", label: "機械系",
      names: [
        { slug: "kikai", name: "機械工学科", from: 1963, to: 2004 }
      ],
      successor: { lineage: "S", course: "kikaisystem" }
    },
    {
      id: "E", label: "電気系",
      names: [
        { slug: "denki", name: "電気工学科", from: 1963, to: 1990 },
        { slug: "denshijoho", name: "電子情報工学科", from: 1991, to: 2004, change: "改称" }
      ],
      successor: { lineage: "S", course: "denshijoho" }
    },
    {
      id: "SC", label: "システム制御系",
      names: [
        { slug: "systemseigyo", name: "システム制御工学科", from: 1991, to: 2004 }
      ],
      successor: { lineage: "S" }
    },
    {
      id: "C", label: "化学系",
      names: [
        { slug: "kogyokagaku", name: "工業化学科", from: 1964, to: 2004, verified: false }
      ],
      successor: { lineage: "S", course: "busshitsukagaku" }
    },
    {
      id: "Z", label: "土木系",
      names: [
        { slug: "doboku", name: "土木工学科", from: 1964, to: 1990, verified: false },
        { slug: "kensetsu", name: "建設工学科", from: 1991, to: 2004, change: "改称" }
      ],
      successor: { lineage: "S" }
    },
    {
      id: "S", label: "総合工学システム系",
      names: [
        { slug: "sogokogakusystem", name: "総合工学システム学科", from: 2005, to: null, change: "改組" }
      ],
      predecessors: ["M", "E", "SC", "C", "Z"],
      // from/to は入学年度。2005〜2010年度入学生は6コース、2011〜2021年度入学生は5コース、2022年度入学生からは4コース
      courses: [
        { slug: "kikaisystem", name: "機械システムコース", from: 2005, to: 2021, verified: false },
        { slug: "systemdesign", name: "システムデザインコース", from: 2005, to: 2010, verified: false },
        { slug: "mechatronics", name: "メカトロニクスコース", from: 2005, to: 2021, verified: false },
        { slug: "denshijoho", name: "電子情報コース", from: 2005, to: 2021, verified: false },
        { slug: "busshitsukagaku", name: "物質化学コース", from: 2005, to: 2010, verified: false },
        { slug: "kankyotoshisystem", name: "環境都市システムコース", from: 2005, to: 2010, verified: false },
        { slug: "kankyobusshitsukagaku", name: "環境物質化学コース", from: 2011, to: 2021 },
        { slug: "toshikankyo", name: "都市環境コース", from: 2011, to: 2021 },
        { slug: "energykikai", name: "エネルギー機械コース", from: 2022, to: null },
        { slug: "productdesign", name: "プロダクトデザインコース", from: 2022, to: null },
        { slug: "electronics", name: "エレクトロニクスコース", from: 2022, to: null },
        { slug: "chinojoho", name: "知能情報コース", from: 2022, to: null }
      ]
    }
  ]
};
