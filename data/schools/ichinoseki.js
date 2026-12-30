// 一関工業高等専門学校 学科変遷データ
// 出典: 一関高専 公式サイト「沿革」 https://www.ichinoseki.ac.jp/about/enkaku.php
//       一関高専 公式サイト「未来創造工学科」 https://www.ichinoseki.ac.jp/departments/new_dep.html
//
// 年はすべて公式沿革で確認（すべて4月1日付）。
// 制御情報工学科は平成元年に機械工学科2学級のうち1学級を改組して設置されたもの。別系統として扱う。
// 未来創造工学科の系と旧学科の対応: 公式ページに「機械・知能系は従来の機械系を強化」「情報・ソフトウェア系は電気情報・制御情報の情報系コースを統合」とある。
// 電気・電子系←電気情報工学科、化学・バイオ系←物質化学工学科は名称からの対応づけ。
// 学科色は公式に確認できなかったので書いていない。
window.KOSEN_SCHOOLS = window.KOSEN_SCHOOLS || {};
window.KOSEN_SCHOOLS.ichinoseki = {
  id: "ichinoseki",
  name: "一関工業高等専門学校",
  short: "一関高専",
  type: "国立",
  pref: "岩手県",
  founded: 1964,
  links: [
    { label: "公式サイト", url: "https://www.ichinoseki.ac.jp/" },
    { label: "沿革", url: "https://www.ichinoseki.ac.jp/about/enkaku.php" },
    { label: "未来創造工学科", url: "https://www.ichinoseki.ac.jp/departments/new_dep.html" }
  ],
  sources: [
    { label: "一関工業高等専門学校 沿革（公式サイト）", url: "https://www.ichinoseki.ac.jp/about/enkaku.php" },
    { label: "一関工業高等専門学校 未来創造工学科（公式サイト）", url: "https://www.ichinoseki.ac.jp/departments/new_dep.html" }
  ],
  lineages: [
    {
      id: "M", label: "機械系",
      names: [
        { slug: "kikai", name: "機械工学科", from: 1964, to: 2016 }
      ],
      successor: { lineage: "S", course: "kikaichino" }
    },
    {
      id: "E", label: "電気系",
      names: [
        { slug: "denki", name: "電気工学科", from: 1964, to: 2002 },
        { slug: "denkijoho", name: "電気情報工学科", from: 2003, to: 2016, change: "改称" }
      ],
      successor: { lineage: "S", course: "denkidenshi" }
    },
    {
      id: "J", label: "制御情報系",
      names: [
        { slug: "seigyojoho", name: "制御情報工学科", from: 1989, to: 2016 }
      ],
      successor: { lineage: "S", course: "johosoftware" }
    },
    {
      id: "C", label: "化学系",
      names: [
        { slug: "kagakukogaku", name: "化学工学科", from: 1969, to: 1994 },
        { slug: "busshitsukagaku", name: "物質化学工学科", from: 1995, to: 2016, change: "改組" }
      ],
      successor: { lineage: "S", course: "kagakubio" }
    },
    {
      id: "S", label: "未来創造工学系",
      names: [
        { slug: "miraisozo", name: "未来創造工学科", from: 2017, to: null, change: "改組" }
      ],
      predecessors: ["M", "E", "J", "C"],
      // 2年進級時に系を選択
      courses: [
        { slug: "kikaichino", name: "機械・知能系", lineage: "M" },
        { slug: "denkidenshi", name: "電気・電子系", lineage: "E" },
        { slug: "johosoftware", name: "情報・ソフトウェア系", lineage: "J" },
        { slug: "kagakubio", name: "化学・バイオ系", lineage: "C" }
      ]
    }
  ]
};
