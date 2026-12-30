// 米子工業高等専門学校 学科変遷データ
// 出典: 米子高専 公式サイト「米子高専の沿革・校章等」 https://www.yonago-k.ac.jp/a058/a059/
//       総合工学科のコース名: 公式サイト「総合工学科」 https://www.yonago-k.ac.jp/a086/x028/
//
// 年の根拠（公式沿革）: 昭和39年4月 機械・電気・工業化学の3学科で開校 / 昭和44年 建築学科増設 /
//   昭和62年 電子制御工学科増設 / 平成6年 工業化学科を物質工学科に改組 / 平成16年 電気工学科を電気情報工学科に名称変更 /
//   令和3年4月 1学科5コースの総合工学科に学科再編
// 未確認点:
//   ・総合工学科の5コースと旧学科の対応は公式に明示されていない。名前から明らかな4コースだけ lineage を付け、
//     情報システムコースは lineage なし（電子制御工学科の行き先は総合工学科とだけ記す）。
//   ・学科色: 公式ページに「カラーバージョンでは、花びらに、学科のシンボルカラーを用います」とあるが色の指定は見つからず、color は書かない。
window.KOSEN_SCHOOLS = window.KOSEN_SCHOOLS || {};
window.KOSEN_SCHOOLS.yonago = {
  id: "yonago",
  name: "米子工業高等専門学校",
  short: "米子高専",
  type: "国立",
  pref: "鳥取県",
  founded: 1964,
  links: [
    { label: "公式サイト", url: "https://www.yonago-k.ac.jp/" },
    { label: "沿革", url: "https://www.yonago-k.ac.jp/a058/a059/" },
    { label: "総合工学科", url: "https://www.yonago-k.ac.jp/a086/x028/" }
  ],
  sources: [
    { label: "米子工業高等専門学校 米子高専の沿革・校章等（公式サイト）", url: "https://www.yonago-k.ac.jp/a058/a059/" },
    { label: "米子工業高等専門学校 総合工学科（公式サイト）", url: "https://www.yonago-k.ac.jp/a086/x028/" },
    { label: "Wikipedia 米子工業高等専門学校（補助）", url: "https://ja.wikipedia.org/wiki/%E7%B1%B3%E5%AD%90%E5%B7%A5%E6%A5%AD%E9%AB%98%E7%AD%89%E5%B0%82%E9%96%80%E5%AD%A6%E6%A0%A1" }
  ],
  lineages: [
    {
      id: "M", label: "機械系",
      names: [
        { slug: "kikai", name: "機械工学科", from: 1964, to: 2020 }
      ],
      successor: { lineage: "S", course: "kikaisystem" }
    },
    {
      id: "E", label: "電気系",
      names: [
        { slug: "denki", name: "電気工学科", from: 1964, to: 2003 },
        { slug: "denkijoho", name: "電気情報工学科", from: 2004, to: 2020, change: "改称" }
      ],
      successor: { lineage: "S", course: "denkidenshi" }
    },
    {
      id: "C", label: "化学系",
      names: [
        { slug: "kogyokagaku", name: "工業化学科", from: 1964, to: 1993 },
        { slug: "busshitsu", name: "物質工学科", from: 1994, to: 2020, change: "改組" }
      ],
      successor: { lineage: "S", course: "kagakubio" }
    },
    {
      id: "A", label: "建築系",
      names: [
        { slug: "kenchiku", name: "建築学科", from: 1969, to: 2020 }
      ],
      successor: { lineage: "S", course: "kenchikudesign" }
    },
    {
      id: "D", label: "電子制御系",
      names: [
        { slug: "seigyo", name: "電子制御工学科", from: 1987, to: 2020 }
      ],
      // 総合工学科のどのコースに当たるかは公式に明示されていないので course は書かない
      successor: { lineage: "S" }
    },
    {
      id: "S", label: "総合工学系",
      names: [
        { slug: "sogo", name: "総合工学科", from: 2021, to: null, change: "改組" }
      ],
      predecessors: ["M", "E", "C", "A", "D"],
      courses: [
        { slug: "kikaisystem", name: "機械システムコース", lineage: "M" },
        { slug: "denkidenshi", name: "電気電子コース", lineage: "E" },
        { slug: "johosystem", name: "情報システムコース" },
        { slug: "kagakubio", name: "化学・バイオコース", lineage: "C" },
        { slug: "kenchikudesign", name: "建築デザインコース", lineage: "A" }
      ]
    }
  ]
};
