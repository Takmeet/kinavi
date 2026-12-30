// 福島工業高等専門学校 学科変遷データ
// 出典: 福島高専 公式サイト「学校案内 > 概要」 https://www.fukushima-nct.ac.jp/annai/gaiyou
//       福島高専 化学・バイオ工学科「学科の概要」 https://chemical.fukushima-nct.ac.jp/about.html
//
// 公式サイトに年表形式の「沿革」ページはなく、「概要」の本文に学科の変遷が書かれている。
// 未確認: 土木工学科→建設環境工学科の年（平成7年＝1995年）は公式サイトで確認できず、Wikipedia と学校作成の資料（復興庁サイト掲載）による → verified: false。
// 平工業高専→福島工業高専の改称は昭和42年（1967年）。月は資料により3月・6月と異なるが、年は一致。
// 工業化学科→物質工学科（平成8年4月）は化学・バイオ工学科の公式ページで確認。
// 学科色は公式に確認できなかったので書いていない。
window.KOSEN_SCHOOLS = window.KOSEN_SCHOOLS || {};
window.KOSEN_SCHOOLS.fukushima = {
  id: "fukushima",
  name: "福島工業高等専門学校",
  short: "福島高専",
  type: "国立",
  pref: "福島県",
  founded: 1962,
  formerNames: [
    { name: "平工業高等専門学校", short: "平高専", from: 1962, to: 1966 }
  ],
  links: [
    { label: "公式サイト", url: "https://www.fukushima-nct.ac.jp/" },
    { label: "概要（沿革）", url: "https://www.fukushima-nct.ac.jp/annai/gaiyou" }
  ],
  sources: [
    { label: "福島工業高等専門学校 概要（公式サイト）", url: "https://www.fukushima-nct.ac.jp/annai/gaiyou" },
    { label: "福島工業高等専門学校 化学・バイオ工学科 学科の概要（公式サイト）", url: "https://chemical.fukushima-nct.ac.jp/about.html" },
    { label: "福島県 県内の高等専門学校（福島県公式サイト）", url: "https://www.pref.fukushima.lg.jp/site/fukuken-build/gakkou-kousen.html" },
    { label: "Wikipedia 福島工業高等専門学校", url: "https://ja.wikipedia.org/wiki/%E7%A6%8F%E5%B3%B6%E5%B7%A5%E6%A5%AD%E9%AB%98%E7%AD%89%E5%B0%82%E9%96%80%E5%AD%A6%E6%A0%A1" }
  ],
  lineages: [
    {
      id: "M", label: "機械系",
      names: [
        { slug: "kikai", name: "機械工学科", from: 1962, to: 2016 },
        { slug: "kikaisystem", name: "機械システム工学科", from: 2017, to: null, change: "改組" }
      ]
    },
    {
      id: "E", label: "電気系",
      names: [
        { slug: "denki", name: "電気工学科", from: 1962, to: 2016 },
        { slug: "denkidenshisystem", name: "電気電子システム工学科", from: 2017, to: null, change: "改組" }
      ]
    },
    {
      id: "C", label: "化学系",
      names: [
        { slug: "kogyokagaku", name: "工業化学科", from: 1962, to: 1995 },
        { slug: "busshitsu", name: "物質工学科", from: 1996, to: 2016, change: "改組" },
        { slug: "kagakubio", name: "化学・バイオ工学科", from: 2017, to: null, change: "改組" }
      ]
    },
    {
      id: "Z", label: "土木系",
      names: [
        { slug: "doboku", name: "土木工学科", from: 1966, to: 1994, verified: false },
        { slug: "kensetsukankyo", name: "建設環境工学科", from: 1995, to: 2016, change: "改組", verified: false },
        { slug: "toshisystem", name: "都市システム工学科", from: 2017, to: null, change: "改組" }
      ]
    },
    {
      id: "B", label: "コミュニケーション系",
      names: [
        { slug: "comjoho", name: "コミュニケーション情報学科", from: 1994, to: 2015 },
        { slug: "businesscom", name: "ビジネスコミュニケーション学科", from: 2016, to: null, change: "改組" }
      ]
    }
  ]
};
