// 呉工業高等専門学校 学科変遷データ
// 出典: 呉高専 公式サイト「沿革」 https://www.kure-nct.ac.jp/profile/enkaku/
//
// 年の根拠（公式沿革）: 昭和39年4月 機械工学科・電気工学科・建築学科で開校 / 昭和44年4月 土木工学科増設 /
//   平成8年4月 土木工学科を環境都市工学科に改組 / 平成14年4月 電気工学科を電気情報工学科に改組
// 未確認点: なし（学科の年はすべて公式沿革で確認）。学科色は公式に見つからず color は書かない。
// 学校紹介（2026-12-31 追加）: 歴代校長は公式「沿革」の就任年月（退任月は次の校長の就任月とした）。公式の「後援会」は在校生の保護者の会なので supporters には入れない（地元企業の会は見つからず）。旧英語名は公式に確認できず nameEnFormerVerified: false。教職員一覧は学科ごとのページなので学科紹介の入口をリンクにした。
window.KOSEN_SCHOOLS = window.KOSEN_SCHOOLS || {};
window.KOSEN_SCHOOLS.kure = {
  id: "kure",
  name: "呉工業高等専門学校",
  short: "呉高専",
  type: "国立",
  pref: "広島県",
  founded: 1964,
  nameEn: "National Institute of Technology (KOSEN), Kure College",
  nameEnFormer: "Kure National College of Technology",
  nameEnFormerVerified: false,
  principals: [
    { name: "葛西重男", from: "1964-04", to: "1975-04" },
    { name: "佐藤重夫", from: "1975-04", to: "1983-06" },
    { name: "西正任", from: "1983-06", to: "1990-04" },
    { name: "片島三朗", from: "1990-04", to: "1996-04" },
    { name: "長町三生", from: "1996-04", to: "2001-04" },
    { name: "福永秀春", from: "2001-04", to: "2007-04" },
    { name: "遠藤一太", from: "2007-04", to: "2012-04" },
    { name: "森野数博", from: "2012-04", to: "2019-04" },
    { name: "篠﨑賢二", from: "2019-04", to: "2022-04" },
    { name: "餘利野直人", from: "2022-04", to: "2026-04" },
    { name: "由井義通", from: "2026-04", to: null }
  ],
  principalsAsOf: "2026-12",
  students: { total: 839, female: 221, asOf: "2026-04-01" },
  dorms: ["嶺陽寮"],
  alumni: { name: "呉工業高等専門学校同窓会", url: "https://kurekosen-dosokai.jp/" },
  links: [
    { label: "公式サイト", url: "https://www.kure-nct.ac.jp/" },
    { label: "教職員一覧", url: "https://www.kure-nct.ac.jp/department/" },
    { label: "沿革", url: "https://www.kure-nct.ac.jp/profile/enkaku/" },
    { label: "学校案内", url: "https://www.kure-nct.ac.jp/profile/" }
  ],
  sources: [
    { label: "呉工業高等専門学校 沿革（公式サイト）", url: "https://www.kure-nct.ac.jp/profile/enkaku/" },
    { label: "呉工業高等専門学校 学校案内（公式サイト）", url: "https://www.kure-nct.ac.jp/profile/" },
    { label: "呉高専 在学状況等 学生数（公式サイト）", url: "https://www.kure-nct.ac.jp/profile/zaigaku/" },
    { label: "呉高専 学生寮 嶺陽寮（公式サイト）", url: "https://www.kure-nct.ac.jp/profile/dorm/" },
    { label: "呉工業高等専門学校同窓会", url: "https://kurekosen-dosokai.jp/" }
  ],
  lineages: [
    {
      id: "M", label: "機械系",
      names: [
        { slug: "kikai", name: "機械工学科", from: 1964, to: null }
      ]
    },
    {
      id: "E", label: "電気系",
      names: [
        { slug: "denki", name: "電気工学科", from: 1964, to: 2001 },
        { slug: "denkijoho", name: "電気情報工学科", from: 2002, to: null, change: "改組" }
      ]
    },
    {
      id: "Z", label: "土木系",
      names: [
        { slug: "doboku", name: "土木工学科", from: 1969, to: 1995 },
        { slug: "kankyotoshi", name: "環境都市工学科", from: 1996, to: null, change: "改組" }
      ]
    },
    {
      id: "A", label: "建築系",
      names: [
        { slug: "kenchiku", name: "建築学科", from: 1964, to: null }
      ]
    }
  ]
};
