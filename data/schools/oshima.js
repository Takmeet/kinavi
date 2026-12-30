// 大島商船高等専門学校 学科変遷データ
// 出典: 大島商船高専 公式サイト「学校概要」（沿革を含む） https://www.oshima-k.ac.jp/school/about/
//       商船学科のコース: 公式サイト「商船学科」 https://www.oshima-k.ac.jp/school/curriculum/shousen/
//
// 年の根拠（公式沿革）: 1967年6月 国立大島商船高等専門学校に昇格（航海学科40名・機関学科40名） /
//   1969年4月 機関学科1学級増設 / 1985年4月 機関学科1学級を電子機械工学科に改組 /
//   1988年4月 航海学科・機関学科を商船学科・情報工学科に改組（現在の学科体制になる）
// 補足:
//   ・高専としての最初の入学は1967年（前身の大島海員学校の開設は1897年。高専化前の校名は formerNames に入れない）。
//   ・商船学科は5年6か月（duration: 5.5）。3年生から航海コース・機関コース。
//   ・1985年の電子機械工学科、1988年の情報工学科はそれぞれ新しい系統として扱う（旧学科の1学級分の定員を振り替えたもの）。
// 未確認点: なし（学科の年はすべて公式沿革で確認）。学科色は公式に見つからず color は書かない。
window.KOSEN_SCHOOLS = window.KOSEN_SCHOOLS || {};
window.KOSEN_SCHOOLS.oshima = {
  id: "oshima",
  name: "大島商船高等専門学校",
  short: "大島商船高専",
  type: "国立",
  pref: "山口県",
  founded: 1967,
  links: [
    { label: "公式サイト", url: "https://www.oshima-k.ac.jp/" },
    { label: "沿革（学校概要）", url: "https://www.oshima-k.ac.jp/school/about/" },
    { label: "学校案内", url: "https://www.oshima-k.ac.jp/school/" }
  ],
  sources: [
    { label: "大島商船高等専門学校 学校概要・沿革（公式サイト）", url: "https://www.oshima-k.ac.jp/school/about/" },
    { label: "大島商船高等専門学校 商船学科（公式サイト）", url: "https://www.oshima-k.ac.jp/school/curriculum/shousen/" }
  ],
  lineages: [
    {
      id: "N", label: "航海系",
      names: [
        { slug: "kokai", name: "航海学科", from: 1967, to: 1987, duration: 5.5 }
      ],
      successor: { lineage: "S", course: "kokai" }
    },
    {
      id: "K", label: "機関系",
      names: [
        { slug: "kikan", name: "機関学科", from: 1967, to: 1987, duration: 5.5 }
      ],
      successor: { lineage: "S", course: "kikan" }
    },
    {
      id: "S", label: "商船系",
      names: [
        { slug: "shosen", name: "商船学科", from: 1988, to: null, change: "改組", duration: 5.5 }
      ],
      predecessors: ["N", "K"],
      courses: [
        { slug: "kokai", name: "航海コース", lineage: "N" },
        { slug: "kikan", name: "機関コース", lineage: "K" }
      ]
    },
    {
      id: "D", label: "電子機械系",
      // 1985年に機関学科の1学級を改組して設置
      names: [
        { slug: "denshikikai", name: "電子機械工学科", from: 1985, to: null }
      ]
    },
    {
      id: "J", label: "情報系",
      // 1988年に航海学科・機関学科の改組で商船学科とともに設置
      names: [
        { slug: "joho", name: "情報工学科", from: 1988, to: null }
      ]
    }
  ]
};
