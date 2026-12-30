// 豊田工業高等専門学校 学科変遷データ
// 出典: 豊田高専 公式サイト「学校の沿革」 https://www.toyota-ct.ac.jp/about/history/
//
// 未確認点: 学科色は公式に確認できなかったため書いていない。
window.KOSEN_SCHOOLS = window.KOSEN_SCHOOLS || {};
window.KOSEN_SCHOOLS.toyota = {
  id: "toyota",
  name: "豊田工業高等専門学校",
  short: "豊田高専",
  type: "国立",
  pref: "愛知県",
  founded: 1963,
  links: [
    { label: "公式サイト", url: "https://www.toyota-ct.ac.jp/" },
    { label: "沿革", url: "https://www.toyota-ct.ac.jp/about/history/" },
    { label: "学科・専攻科紹介", url: "https://www.toyota-ct.ac.jp/introduction/" }
  ],
  sources: [
    { label: "豊田工業高等専門学校 学校の沿革（公式サイト）", url: "https://www.toyota-ct.ac.jp/about/history/" }
  ],
  lineages: [
    {
      id: "M", label: "機械系",
      names: [
        { slug: "kikai", name: "機械工学科", from: 1963, to: null }
      ]
    },
    {
      id: "E", label: "電気系",
      names: [
        { slug: "denki", name: "電気工学科", from: 1963, to: 1998 },
        { slug: "denkidenshisystem", name: "電気・電子システム工学科", from: 1999, to: null, change: "改称" }
      ]
    },
    {
      id: "J", label: "情報系",
      names: [
        { slug: "joho", name: "情報工学科", from: 1987, to: null }
      ]
    },
    {
      id: "Z", label: "土木系",
      names: [
        { slug: "doboku", name: "土木工学科", from: 1968, to: 1992 },
        { slug: "kankyotoshi", name: "環境都市工学科", from: 1993, to: null, change: "改組" }
      ]
    },
    {
      id: "A", label: "建築系",
      names: [
        { slug: "kenchiku", name: "建築学科", from: 1963, to: null }
      ]
    }
  ]
};
