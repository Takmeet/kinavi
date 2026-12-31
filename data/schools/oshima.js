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
// 学校紹介（2026-12-31 追加）: 歴代校長は公式「学校概要」の就任年月（退任月は次の校長の就任月とした）。学生数657名は実習生34名を含む。同窓会・協力会のサイトは見つからず alumni / supporters は書かない。旧英語名は公式に確認できず nameEnFormerVerified: false。
window.KOSEN_SCHOOLS = window.KOSEN_SCHOOLS || {};
window.KOSEN_SCHOOLS.oshima = {
  id: "oshima",
  name: "大島商船高等専門学校",
  short: "大島商船高専",
  type: "国立",
  pref: "山口県",
  founded: 1967,
  nameEn: "National Institute of Technology (KOSEN), Oshima College",
  nameEnFormer: "Oshima National College of Maritime Technology",
  nameEnFormerVerified: false,
  principals: [
    { name: "鮫島直人", from: "1967-06", to: "1975-04" },
    { name: "岩永道臣", from: "1975-04", to: "1983-04" },
    { name: "南正巳", from: "1983-04", to: "1988-04" },
    { name: "道嶋正美", from: "1988-04", to: "1993-04" },
    { name: "山﨑直樹", from: "1993-04", to: "2001-04" },
    { name: "和氣博嗣", from: "2001-04", to: "2008-04" },
    { name: "久保雅義", from: "2008-04", to: "2013-04" },
    { name: "石田廣史", from: "2013-04", to: "2018-01" },
    { name: "辻啓介", from: "2018-01", to: "2018-04" },
    { name: "福田勝哉", from: "2018-04", to: "2021-04" },
    { name: "古莊雅生", from: "2021-04", to: "2024-04" },
    { name: "藤本隆士", from: "2024-04", to: null }
  ],
  principalsAsOf: "2026-12",
  students: { total: 657, female: 181, asOf: "2026-04-01", note: "実習生34名を含む" },
  dorms: ["小松寮"],
  links: [
    { label: "公式サイト", url: "https://www.oshima-k.ac.jp/" },
    { label: "教職員一覧", url: "https://www.oshima-k.ac.jp/school/syllabus/" },
    { label: "沿革（学校概要）", url: "https://www.oshima-k.ac.jp/school/about/" },
    { label: "学校案内", url: "https://www.oshima-k.ac.jp/school/" }
  ],
  sources: [
    { label: "大島商船高等専門学校 学校概要・沿革（公式サイト）", url: "https://www.oshima-k.ac.jp/school/about/" },
    { label: "大島商船高等専門学校 商船学科（公式サイト）", url: "https://www.oshima-k.ac.jp/school/curriculum/shousen/" },
    { label: "大島商船高専 学生数（公式サイト）", url: "https://www.oshima-k.ac.jp/wp-content/uploads/2026/07/gaiyo_gakuseisuu.pdf" },
    { label: "大島商船高専 学生寮 小松寮（公式サイト）", url: "https://www.oshima-k.ac.jp/campus/gakuryou/" }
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
