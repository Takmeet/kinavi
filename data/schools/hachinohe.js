// 八戸工業高等専門学校 学科変遷データ
// 出典: 八戸高専 公式サイト「学校案内 > 概要」（沿革の記述を含む） https://www.hachinohe-ct.ac.jp/schoolguide/index.php
//
// 公式の記述では、昭和38年の開校日以外は年のみで月の記載がない（平成3年・平成7年・平成17年の改組、平成27年度の1学科化、令和3年のコース名称変更）。
// いずれも4月改組とみなして入学年度にしている。
// 電気工学科→電気情報工学科（平成17年）は公式が「改組」と書いているのでそれに従う。
// 産業システム工学科の各コースと旧学科の対応は公式に明記がなく、名称から対応づけた。
// 学科色は公式に確認できなかったので書いていない。
window.KOSEN_SCHOOLS = window.KOSEN_SCHOOLS || {};
window.KOSEN_SCHOOLS.hachinohe = {
  id: "hachinohe",
  name: "八戸工業高等専門学校",
  short: "八戸高専",
  type: "国立",
  pref: "青森県",
  founded: 1963,
  links: [
    { label: "公式サイト", url: "https://www.hachinohe-ct.ac.jp/" },
    { label: "沿革（学校案内・概要）", url: "https://www.hachinohe-ct.ac.jp/schoolguide/index.php" },
    { label: "学科・コース", url: "https://www.hachinohe-ct.ac.jp/subjects/index.php" }
  ],
  sources: [
    { label: "八戸工業高等専門学校 学校案内・概要（公式サイト）", url: "https://www.hachinohe-ct.ac.jp/schoolguide/index.php" },
    { label: "八戸工業高等専門学校 学科・コース（公式サイト）", url: "https://www.hachinohe-ct.ac.jp/subjects/index.php" }
  ],
  lineages: [
    {
      id: "M", label: "機械系",
      names: [
        { slug: "kikai", name: "機械工学科", from: 1963, to: 2014 }
      ],
      successor: { lineage: "S", course: "kikaiiko" }
    },
    {
      id: "E", label: "電気系",
      names: [
        { slug: "denki", name: "電気工学科", from: 1963, to: 2004 },
        { slug: "denkijoho", name: "電気情報工学科", from: 2005, to: 2014, change: "改組" }
      ],
      successor: { lineage: "S", course: "denkijoho" }
    },
    {
      id: "C", label: "化学系",
      names: [
        { slug: "kogyokagaku", name: "工業化学科", from: 1963, to: 1990 },
        { slug: "busshitsu", name: "物質工学科", from: 1991, to: 2014, change: "改組" }
      ],
      successor: { lineage: "S", course: "materialbio" }
    },
    {
      id: "Z", label: "土木系",
      names: [
        { slug: "doboku", name: "土木工学科", from: 1968, to: 1994 },
        { slug: "kensetsukankyo", name: "建設環境工学科", from: 1995, to: 2014, change: "改組" }
      ],
      successor: { lineage: "S", course: "kankyotoshikenchiku" }
    },
    {
      id: "S", label: "産業システム工学系",
      names: [
        { slug: "sangyosystem", name: "産業システム工学科", from: 2015, to: null, change: "改組" }
      ],
      predecessors: ["M", "E", "C", "Z"],
      courses: [
        // 2015〜2020年度入学は「機械システムデザインコース」。令和3年（2021年）に機械・医工学コースへ名称変更
        { slug: "kikaiiko", name: "機械・医工学コース", lineage: "M", formerName: "機械システムデザインコース", renamed: 2021 },
        { slug: "denkijoho", name: "電気情報工学コース", lineage: "E" },
        { slug: "materialbio", name: "マテリアル・バイオ工学コース", lineage: "C" },
        { slug: "kankyotoshikenchiku", name: "環境都市・建築デザインコース", lineage: "Z" }
      ]
    }
  ]
};
