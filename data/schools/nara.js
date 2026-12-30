// 奈良工業高等専門学校 学科変遷データ
// 出典: 奈良高専 公式サイト「沿革と組織」 https://www.nara-k.ac.jp/guide/history/
//
// 未確認点:
//   - 令和9年度（2027年度）入学生からの学科再編（5学科 → システムデザイン工学科・情報科学科・物質創成化学科の3学科）。
//     公式サイトの改組予告ページ https://www.nara-k.ac.jp/feature/others/reorganization/2027notice.html は実施年度（令和9年度入学生から）だけを示し、
//     新学科名・コース名は公式PDF https://www.nara-k.ac.jp/feature/pdf/NitNara2027Reorganization.pdf にあるが「認可申請予定のため変更の可能性あり」とされている。
//     そのため 2027年以降の要素と、現行学科の to: 2026 には verified: false を付けた。公式沿革ページに載った時点で確認すること。
// 補足: 1964年開校時の機械工学科は2学級で、1990年に機械工学科1学級と電子制御工学科1学級に改組（公式沿革）。
//       1987〜1989年度入学生の機械工学科には「機械設計」「機械システム」のコース制があった（公式沿革。短期間なので courses には入れていない）。
// 学科色: 公式に定められていることが確認できなかったので書いていない。
window.KOSEN_SCHOOLS = window.KOSEN_SCHOOLS || {};
window.KOSEN_SCHOOLS.nara = {
  id: "nara",
  name: "奈良工業高等専門学校",
  short: "奈良高専",
  type: "国立",
  pref: "奈良県",
  founded: 1964,
  links: [
    { label: "公式サイト", url: "https://www.nara-k.ac.jp/" },
    { label: "沿革", url: "https://www.nara-k.ac.jp/guide/history/" },
    { label: "令和9年度入学生からの改組について", url: "https://www.nara-k.ac.jp/feature/others/reorganization/2027notice.html" }
  ],
  sources: [
    { label: "奈良工業高等専門学校 沿革と組織（公式サイト）", url: "https://www.nara-k.ac.jp/guide/history/" },
    { label: "奈良高専 令和9年度入学生からの改組について（公式サイト）", url: "https://www.nara-k.ac.jp/feature/others/reorganization/2027notice.html" },
    { label: "奈良高専 2027年度学科再編 案内（公式サイト PDF）", url: "https://www.nara-k.ac.jp/feature/pdf/NitNara2027Reorganization.pdf" }
  ],
  lineages: [
    {
      id: "M", label: "機械系",
      names: [
        { slug: "kikai", name: "機械工学科", from: 1964, to: 2026, verified: false }
      ],
      successor: { lineage: "S", course: "kikaijoho" }
    },
    {
      id: "E", label: "電気系",
      names: [
        { slug: "denki", name: "電気工学科", from: 1964, to: 2026, verified: false }
      ],
      successor: { lineage: "S", course: "denkidenshijoho" }
    },
    {
      id: "SC", label: "電子制御系",
      names: [
        { slug: "denshiseigyo", name: "電子制御工学科", from: 1990, to: 2026, verified: false }
      ],
      predecessors: ["M"],
      successor: { lineage: "S", course: "roboticsjoho" }
    },
    {
      id: "S", label: "システムデザイン工学系",
      names: [
        { slug: "systemdesign", name: "システムデザイン工学科", from: 2027, to: null, change: "改組", verified: false }
      ],
      predecessors: ["M", "E", "SC"],
      courses: [
        { slug: "kikaijoho", name: "機械情報コース", lineage: "M" },
        { slug: "denkidenshijoho", name: "電気電子情報コース", lineage: "E" },
        { slug: "roboticsjoho", name: "ロボティクス情報コース", lineage: "SC" }
      ]
    },
    {
      id: "J", label: "情報系",
      names: [
        { slug: "joho", name: "情報工学科", from: 1986, to: 2026, verified: false },
        { slug: "johokagaku", name: "情報科学科", from: 2027, to: null, change: "改組", verified: false }
      ],
      courses: [
        { slug: "computerscience", name: "コンピュータサイエンスコース" },
        { slug: "datascience", name: "データサイエンスコース" }
      ]
    },
    {
      id: "C", label: "化学系",
      names: [
        { slug: "kagakukogaku", name: "化学工学科", from: 1969, to: 1996 },
        { slug: "busshitsukagaku", name: "物質化学工学科", from: 1997, to: 2026, change: "改組", verified: false },
        { slug: "busshitsusosei", name: "物質創成化学科", from: 2027, to: null, change: "改組", verified: false }
      ]
    }
  ]
};
