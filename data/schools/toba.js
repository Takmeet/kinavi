// 鳥羽商船高等専門学校 学科変遷データ
// 出典: 鳥羽商船高専 公式サイト「校旗・校歌・沿革」 https://www.toba-cmt.ac.jp/about/kuni/
//       商船学科のコース: 公式サイト「学科 概要」 https://www.toba-cmt.ac.jp/gakka/gaiyo/
//
// 創立は1881年（鳥羽商船黌）だが、高専としての発足（航海学科・機関学科の入学）は1967年なので founded は 1967。
// 1985年: 機関学科を分離改組し、機関学科と電子機械工学科に。
// 1988年: 航海学科と機関学科を改組し、商船学科（航海コース・機関コース）と制御情報工学科に。
// 2019年: 電子機械工学科と制御情報工学科を改組し、情報機械システム工学科に。
// 2025年: 情報機械システム工学科に高度情報工学コースを開設（学科内の一コースなので courses には入れていない）。
// 未確認点: 学科色は公式に確認できなかったため書いていない。
window.KOSEN_SCHOOLS = window.KOSEN_SCHOOLS || {};
window.KOSEN_SCHOOLS.toba = {
  id: "toba",
  name: "鳥羽商船高等専門学校",
  short: "鳥羽商船高専",
  type: "国立",
  pref: "三重県",
  founded: 1967,
  links: [
    { label: "公式サイト", url: "https://www.toba-cmt.ac.jp/" },
    { label: "沿革", url: "https://www.toba-cmt.ac.jp/about/kuni/" },
    { label: "学科", url: "https://www.toba-cmt.ac.jp/gakka/" }
  ],
  sources: [
    { label: "鳥羽商船高等専門学校 校旗・校歌・沿革（公式サイト）", url: "https://www.toba-cmt.ac.jp/about/kuni/" },
    { label: "鳥羽商船高等専門学校 学科 概要（公式サイト）", url: "https://www.toba-cmt.ac.jp/gakka/gaiyo/" }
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
      names: [
        { slug: "denshikikai", name: "電子機械工学科", from: 1985, to: 2018 }
      ],
      successor: { lineage: "I" }
    },
    {
      id: "C", label: "制御情報系",
      names: [
        { slug: "seigyojoho", name: "制御情報工学科", from: 1988, to: 2018 }
      ],
      successor: { lineage: "I" }
    },
    {
      id: "I", label: "情報機械システム系",
      names: [
        { slug: "johokikaisystem", name: "情報機械システム工学科", from: 2019, to: null, change: "改組" }
      ],
      predecessors: ["D", "C"]
    }
  ]
};
