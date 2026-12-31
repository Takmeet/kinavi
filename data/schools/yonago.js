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
// 学校紹介（2026-12-31 追加）: 初代校長・歴代校長は公式サイトの沿革に氏名がなく見つからないので現職のみ（就任年月も未確認）。学生数は公式の学校要覧が画像PDFで読めず書かない。旧英語名は公式に確認できず nameEnFormerVerified: false（同窓会ドメイン ynct-net.org に YNCT はあるが公式略称としては確認できないので abbrEn は書かない）。教職員一覧は総合工学科スタッフのページをリンクにした。
window.KOSEN_SCHOOLS = window.KOSEN_SCHOOLS || {};
window.KOSEN_SCHOOLS.yonago = {
  id: "yonago",
  name: "米子工業高等専門学校",
  short: "米子高専",
  type: "国立",
  pref: "鳥取県",
  founded: 1964,
  nameEn: "National Institute of Technology, Yonago College",
  nameEnFormer: "Yonago National College of Technology",
  nameEnFormerVerified: false,
  principals: [
    { name: "明石剛二", from: null, to: null, note: "現職。就任年月は公式に未確認" }
  ],
  principalsNote: "初代校長・歴代校長は公式サイトで見つからず（現職のみ）",
  principalsAsOf: "2026-12",
  dorms: ["高砂寮", "白鳥寮"],
  alumni: { name: "米子工業高等専門学校同窓会", url: "https://www.ynct-net.org/" },
  supporters: { name: "米子高専振興協力会", url: "https://www.yonago-k.ac.jp/center/jurisdiction/promotion/" },
  links: [
    { label: "公式サイト", url: "https://www.yonago-k.ac.jp/" },
    { label: "教職員一覧", url: "https://www.yonago-k.ac.jp/a086/x028/z341/x104/" },
    { label: "沿革", url: "https://www.yonago-k.ac.jp/a058/a059/" },
    { label: "総合工学科", url: "https://www.yonago-k.ac.jp/a086/x028/" }
  ],
  sources: [
    { label: "米子工業高等専門学校 米子高専の沿革・校章等（公式サイト）", url: "https://www.yonago-k.ac.jp/a058/a059/" },
    { label: "米子工業高等専門学校 総合工学科（公式サイト）", url: "https://www.yonago-k.ac.jp/a086/x028/" },
    { label: "Wikipedia 米子工業高等専門学校（補助）", url: "https://ja.wikipedia.org/wiki/%E7%B1%B3%E5%AD%90%E5%B7%A5%E6%A5%AD%E9%AB%98%E7%AD%89%E5%B0%82%E9%96%80%E5%AD%A6%E6%A0%A1" },
    { label: "米子高専 校長挨拶（公式サイト）", url: "https://www.yonago-k.ac.jp/a058/a060/" },
    { label: "米子高専 学生寮（公式サイト）", url: "https://www.yonago-k.ac.jp/a112/a254/" },
    { label: "米子工業高等専門学校同窓会", url: "https://www.ynct-net.org/" },
    { label: "米子高専振興協力会（公式サイト）", url: "https://www.yonago-k.ac.jp/center/jurisdiction/promotion/" }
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
