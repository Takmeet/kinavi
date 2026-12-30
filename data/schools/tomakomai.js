// 苫小牧工業高等専門学校 学科変遷データ
// 出典: 苫小牧高専 公式サイト「沿革」 https://www.tomakomai-ct.ac.jp/information/history
//       創造工学科ページ https://www.tomakomai-ct.ac.jp/department/creative_engineering
//       各種統計データ（系と旧学科の対応の注記） https://www.tomakomai-ct.ac.jp/information/disclosure/statistics
//
// 年はすべて公式沿革で確認済み（未確認点なし）。
// 公式沿革の表記: 平成6年「工業化学科から物質工学科への改組」、平成7年「土木工学科から環境都市工学科への改組」、
//   平成12年「電気工学科から電気電子工学科への名称変更」、平成28年「創造工学科設置」（5学科→1学科5系）、
//   令和8年「本科2系(電気電子系，情報科学・工学系)から情報エレクトロニクス系(電気情報システムコース，情報科学・工学コース)へ改組」。
// 創造工学科の「系」は courses に入れた。系は入れ替わりがあるので courses に from/to（入学年度）を添えている（FORMAT.md の拡張）。
// 学科色: 公式に決まっているか確認できず。color は書かない。
window.KOSEN_SCHOOLS = window.KOSEN_SCHOOLS || {};
window.KOSEN_SCHOOLS.tomakomai = {
  id: "tomakomai",
  name: "苫小牧工業高等専門学校",
  short: "苫小牧高専",
  type: "国立",
  pref: "北海道",
  founded: 1964,
  links: [
    { label: "公式サイト", url: "https://www.tomakomai-ct.ac.jp/" },
    { label: "沿革", url: "https://www.tomakomai-ct.ac.jp/information/history" },
    { label: "創造工学科", url: "https://www.tomakomai-ct.ac.jp/department/creative_engineering" }
  ],
  sources: [
    { label: "苫小牧工業高等専門学校 沿革（公式サイト）", url: "https://www.tomakomai-ct.ac.jp/information/history" },
    { label: "苫小牧高専 創造工学科（公式サイト）", url: "https://www.tomakomai-ct.ac.jp/department/creative_engineering" },
    { label: "苫小牧高専 各種統計データ（公式サイト）", url: "https://www.tomakomai-ct.ac.jp/information/disclosure/statistics" }
  ],
  lineages: [
    {
      id: "M", label: "機械系",
      names: [
        { slug: "kikai", name: "機械工学科", from: 1964, to: 2015 }
      ],
      successor: { lineage: "S", course: "kikai" }
    },
    {
      id: "E", label: "電気系",
      names: [
        { slug: "denki", name: "電気工学科", from: 1964, to: 1999 },
        { slug: "denkidenshi", name: "電気電子工学科", from: 2000, to: 2015, change: "改称" }
      ],
      successor: { lineage: "S", course: "denkidenshi" }
    },
    {
      id: "J", label: "情報系",
      names: [
        { slug: "joho", name: "情報工学科", from: 1990, to: 2015 }
      ],
      successor: { lineage: "S", course: "johokagaku" }
    },
    {
      id: "C", label: "化学系",
      names: [
        { slug: "kogyokagaku", name: "工業化学科", from: 1964, to: 1993 },
        { slug: "busshitsu", name: "物質工学科", from: 1994, to: 2015, change: "改組" }
      ],
      successor: { lineage: "S", course: "oyokagaku" }
    },
    {
      id: "Z", label: "土木系",
      names: [
        { slug: "doboku", name: "土木工学科", from: 1969, to: 1994 },
        { slug: "kankyotoshi", name: "環境都市工学科", from: 1995, to: 2015, change: "改組" }
      ],
      successor: { lineage: "S", course: "toshikankyo" }
    },
    {
      id: "S", label: "創造工学系",
      names: [
        { slug: "sozo", name: "創造工学科", from: 2016, to: null, change: "改組" }
      ],
      predecessors: ["M", "E", "J", "C", "Z"],
      // 系（from/to は入学年度）。2016〜2025年度入学は5系、2026年度入学から4系。
      courses: [
        { slug: "kikai", name: "機械系", lineage: "M", from: 2016, to: null },
        { slug: "denkidenshi", name: "電気電子系", lineage: "E", from: 2016, to: 2025 },
        { slug: "johokagaku", name: "情報科学・工学系", lineage: "J", from: 2016, to: 2025 },
        { slug: "oyokagaku", name: "応用化学・生物系", lineage: "C", from: 2016, to: null },
        { slug: "toshikankyo", name: "都市・環境系", lineage: "Z", from: 2016, to: null },
        // 電気電子系と情報科学・工学系を統合（令和8年4月）。中に電気情報システムコース・情報科学・工学コース。
        { slug: "johoelectronics", name: "情報エレクトロニクス系", from: 2026, to: null, change: "改組" }
      ]
    }
  ]
};
