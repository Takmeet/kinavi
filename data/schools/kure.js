// 呉工業高等専門学校 学科変遷データ
// 出典: 呉高専 公式サイト「沿革」 https://www.kure-nct.ac.jp/profile/enkaku/
//
// 年の根拠（公式沿革）: 昭和39年4月 機械工学科・電気工学科・建築学科で開校 / 昭和44年4月 土木工学科増設 /
//   平成8年4月 土木工学科を環境都市工学科に改組 / 平成14年4月 電気工学科を電気情報工学科に改組
// 未確認点: なし（学科の年はすべて公式沿革で確認）。学科色は公式に見つからず color は書かない。
window.KOSEN_SCHOOLS = window.KOSEN_SCHOOLS || {};
window.KOSEN_SCHOOLS.kure = {
  id: "kure",
  name: "呉工業高等専門学校",
  short: "呉高専",
  type: "国立",
  pref: "広島県",
  founded: 1964,
  links: [
    { label: "公式サイト", url: "https://www.kure-nct.ac.jp/" },
    { label: "沿革", url: "https://www.kure-nct.ac.jp/profile/enkaku/" },
    { label: "学校案内", url: "https://www.kure-nct.ac.jp/profile/" }
  ],
  sources: [
    { label: "呉工業高等専門学校 沿革（公式サイト）", url: "https://www.kure-nct.ac.jp/profile/enkaku/" },
    { label: "呉工業高等専門学校 学校案内（公式サイト）", url: "https://www.kure-nct.ac.jp/profile/" }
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
