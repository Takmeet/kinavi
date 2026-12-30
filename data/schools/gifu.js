// 岐阜工業高等専門学校 学科変遷データ
// 出典: 岐阜高専 公式サイト「沿革」 https://www.gifu-nct.ac.jp/about/history/
//
// 未確認点: 学科色は公式に確認できなかったため書いていない。
window.KOSEN_SCHOOLS = window.KOSEN_SCHOOLS || {};
window.KOSEN_SCHOOLS.gifu = {
  id: "gifu",
  name: "岐阜工業高等専門学校",
  short: "岐阜高専",
  type: "国立",
  pref: "岐阜県",
  founded: 1963,
  links: [
    { label: "公式サイト", url: "https://www.gifu-nct.ac.jp/" },
    { label: "沿革", url: "https://www.gifu-nct.ac.jp/about/history/" },
    { label: "学校要覧", url: "https://www.gifu-nct.ac.jp/about/outline/" }
  ],
  sources: [
    { label: "岐阜工業高等専門学校 沿革（公式サイト）", url: "https://www.gifu-nct.ac.jp/about/history/" }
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
        { slug: "denki", name: "電気工学科", from: 1963, to: 1999 },
        { slug: "denkijoho", name: "電気情報工学科", from: 2000, to: null, change: "改組" }
      ]
    },
    {
      id: "D", label: "電子制御系",
      names: [
        { slug: "denshiseigyo", name: "電子制御工学科", from: 1988, to: null }
      ]
    },
    {
      id: "Z", label: "土木系",
      names: [
        { slug: "doboku", name: "土木工学科", from: 1963, to: 1992 },
        { slug: "kankyotoshi", name: "環境都市工学科", from: 1993, to: null, change: "改組" }
      ]
    },
    {
      id: "A", label: "建築系",
      names: [
        { slug: "kenchiku", name: "建築学科", from: 1968, to: null }
      ]
    }
  ]
};
