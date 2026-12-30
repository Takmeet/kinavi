// 石川工業高等専門学校 学科変遷データ
// 出典: 石川高専 公式サイト「沿革」 https://www.ishikawa-nct.ac.jp/outline/history.html
//
// 開校以来、学科名の変更は土木工学科→環境都市工学科（平成6年4月改組）のみ。
// 未確認点: 学科色は公式に確認できなかったため書いていない。
//           令和7年度に各学科へ「情報融合コース」を置く計画が報じられているが、公式沿革・学科ページで確認できなかったので入れていない。
window.KOSEN_SCHOOLS = window.KOSEN_SCHOOLS || {};
window.KOSEN_SCHOOLS.ishikawa = {
  id: "ishikawa",
  name: "石川工業高等専門学校",
  short: "石川高専",
  type: "国立",
  pref: "石川県",
  founded: 1965,
  links: [
    { label: "公式サイト", url: "https://www.ishikawa-nct.ac.jp/" },
    { label: "沿革", url: "https://www.ishikawa-nct.ac.jp/outline/history.html" },
    { label: "学科紹介", url: "https://www.ishikawa-nct.ac.jp/dept/" }
  ],
  sources: [
    { label: "石川工業高等専門学校 沿革（公式サイト）", url: "https://www.ishikawa-nct.ac.jp/outline/history.html" },
    { label: "石川工業高等専門学校 学科紹介（公式サイト）", url: "https://www.ishikawa-nct.ac.jp/dept/" }
  ],
  lineages: [
    {
      id: "M", label: "機械系",
      names: [
        { slug: "kikai", name: "機械工学科", from: 1965, to: null }
      ]
    },
    {
      id: "E", label: "電気系",
      names: [
        { slug: "denki", name: "電気工学科", from: 1965, to: null }
      ]
    },
    {
      id: "J", label: "電子情報系",
      names: [
        { slug: "denshijoho", name: "電子情報工学科", from: 1987, to: null }
      ]
    },
    {
      id: "Z", label: "土木系",
      names: [
        { slug: "doboku", name: "土木工学科", from: 1965, to: 1993 },
        { slug: "kankyotoshi", name: "環境都市工学科", from: 1994, to: null, change: "改組" }
      ]
    },
    {
      id: "A", label: "建築系",
      names: [
        { slug: "kenchiku", name: "建築学科", from: 1970, to: null }
      ]
    }
  ]
};
