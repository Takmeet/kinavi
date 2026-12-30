// 福井工業高等専門学校 学科変遷データ
// 出典: 福井高専 公式サイト「沿革」 https://www.fukui-nct.ac.jp/information/history/
//       未来社会デザイン工学科の系・コース: https://www.fukui-nct.ac.jp/new-department/
//
// 令和8年（2026年）4月、5学科を「未来社会デザイン工学科」1学科5系9コースに改組（2026年入学生から）。
// 5系（機械系・電気電子系・情報系・材料・生物系・都市・建築系）を courses に置き、旧学科と対応付けた。
// 9コース（情報系以外の4系に「専門探究コース」「情報融合コース」、情報系に「コンピュータサイエンスコース」）は2年後期に選ぶ系内の区分なので入れていない。
// 未確認点: 学科色は公式に確認できなかったため書いていない。
window.KOSEN_SCHOOLS = window.KOSEN_SCHOOLS || {};
window.KOSEN_SCHOOLS.fukui = {
  id: "fukui",
  name: "福井工業高等専門学校",
  short: "福井高専",
  type: "国立",
  pref: "福井県",
  founded: 1965,
  links: [
    { label: "公式サイト", url: "https://www.fukui-nct.ac.jp/" },
    { label: "沿革", url: "https://www.fukui-nct.ac.jp/information/history/" },
    { label: "学科・専攻科", url: "https://www.fukui-nct.ac.jp/course" },
    { label: "未来社会デザイン工学科の設置について", url: "https://www.fukui-nct.ac.jp/new-department/" }
  ],
  sources: [
    { label: "福井工業高等専門学校 沿革（公式サイト）", url: "https://www.fukui-nct.ac.jp/information/history/" },
    { label: "令和8年度からの未来社会デザイン工学科の設置について（公式サイト）", url: "https://www.fukui-nct.ac.jp/new-department/" }
  ],
  lineages: [
    {
      id: "M", label: "機械系",
      names: [
        { slug: "kikai", name: "機械工学科", from: 1965, to: 2025 }
      ],
      successor: { lineage: "F", course: "kikai" }
    },
    {
      id: "E", label: "電気系",
      names: [
        { slug: "denki", name: "電気工学科", from: 1965, to: 2004 },
        { slug: "denkidenshi", name: "電気電子工学科", from: 2005, to: 2025, change: "改称" }
      ],
      successor: { lineage: "F", course: "denkidenshi" }
    },
    {
      id: "J", label: "電子情報系",
      names: [
        { slug: "denshijoho", name: "電子情報工学科", from: 1988, to: 2025 }
      ],
      successor: { lineage: "F", course: "joho" }
    },
    {
      id: "C", label: "化学系",
      names: [
        { slug: "kogyokagaku", name: "工業化学科", from: 1965, to: 1994 },
        { slug: "busshitsu", name: "物質工学科", from: 1995, to: 2025, change: "改組" }
      ],
      successor: { lineage: "F", course: "zairyoseibutsu" }
    },
    {
      id: "Z", label: "土木系",
      names: [
        { slug: "doboku", name: "土木工学科", from: 1970, to: 1992 },
        { slug: "kankyotoshi", name: "環境都市工学科", from: 1993, to: 2025, change: "改組" }
      ],
      successor: { lineage: "F", course: "toshikenchiku" }
    },
    {
      id: "F", label: "未来社会デザイン工学系",
      names: [
        { slug: "miraishakai", name: "未来社会デザイン工学科", from: 2026, to: null, change: "改組" }
      ],
      predecessors: ["M", "E", "J", "C", "Z"],
      courses: [
        { slug: "kikai", name: "機械系", lineage: "M" },
        { slug: "denkidenshi", name: "電気電子系", lineage: "E" },
        { slug: "joho", name: "情報系", lineage: "J" },
        { slug: "zairyoseibutsu", name: "材料・生物系", lineage: "C" },
        { slug: "toshikenchiku", name: "都市・建築系", lineage: "Z" }
      ]
    }
  ]
};
