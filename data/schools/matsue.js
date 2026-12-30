// 松江工業高等専門学校 学科変遷データ
// 出典: 松江高専 公式サイト「沿革」 https://www.matsue-ct.ac.jp/information/outline/history/
//
// 年の根拠（公式沿革）: 昭和39年4月1日 機械・電気・土木工学科で設置 / 昭和44年4月1日 生産機械工学科を設置 /
//   昭和62年4月1日 生産機械工学科を電子制御工学科に改組 / 平成4年4月1日 情報工学科を設置 /
//   平成16年4月1日 土木工学科を環境・建設工学科に改称 / 平成27年4月1日 電気工学科を電気情報工学科に改称
// 未確認点: なし（学科の年はすべて公式沿革で確認）。学科色は公式に見つからず color は書かない。
window.KOSEN_SCHOOLS = window.KOSEN_SCHOOLS || {};
window.KOSEN_SCHOOLS.matsue = {
  id: "matsue",
  name: "松江工業高等専門学校",
  short: "松江高専",
  type: "国立",
  pref: "島根県",
  founded: 1964,
  links: [
    { label: "公式サイト", url: "https://www.matsue-ct.ac.jp/" },
    { label: "沿革", url: "https://www.matsue-ct.ac.jp/information/outline/history/" },
    { label: "学科紹介", url: "https://www.matsue-ct.ac.jp/department/" }
  ],
  sources: [
    { label: "松江工業高等専門学校 沿革（公式サイト）", url: "https://www.matsue-ct.ac.jp/information/outline/history/" },
    { label: "松江工業高等専門学校 学科紹介（公式サイト）", url: "https://www.matsue-ct.ac.jp/department/" }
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
        { slug: "denki", name: "電気工学科", from: 1964, to: 2014 },
        { slug: "denkijoho", name: "電気情報工学科", from: 2015, to: null, change: "改称" }
      ]
    },
    {
      id: "D", label: "電子制御系",
      names: [
        { slug: "seisankikai", name: "生産機械工学科", from: 1969, to: 1986 },
        { slug: "seigyo", name: "電子制御工学科", from: 1987, to: null, change: "改組" }
      ]
    },
    {
      id: "J", label: "情報系",
      names: [
        { slug: "joho", name: "情報工学科", from: 1992, to: null }
      ]
    },
    {
      id: "Z", label: "土木系",
      names: [
        { slug: "doboku", name: "土木工学科", from: 1964, to: 2003 },
        { slug: "kankyokensetsu", name: "環境・建設工学科", from: 2004, to: null, change: "改称" }
      ]
    }
  ]
};
