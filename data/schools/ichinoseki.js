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
  nameEn: "National Institute of Technology, Ichinoseki College",   // 公式サイト英語ページ https://www.ichinoseki.ac.jp/english.html
  nameEnFormer: "Ichinoseki National College of Technology",       // 機構化前の英語名。論文の所属表記（IPSJ J-STAGE、Springer）で確認
  abbrEn: "INCT",   // 公式サイト情報公開ページのPDFファイル名（INCT_hyouka_kekka.pdf 等）と同窓会サイトのドメイン（kodama-inct）で使用。本文中の表記は未確認
  // 歴代校長は公式「沿革」から。昭和39年4月1日に樋口盛一（岩手大学長）が校長併任、翌4月2日に初代校長 渡邊元雄が就任。沿革には「堀　清」と書かれている（空白は除いた）
  principals: [
    { name: "渡邊元雄", from: "1964-04", to: "1970-10" },
    { name: "土居茂樹", from: "1970-10", to: "1980-04" },
    { name: "河上忠男", from: "1980-04", to: "1985-04" },
    { name: "永倉喜一郎", from: "1985-04", to: "1990-04" },
    { name: "堀清", from: "1990-04", to: "1995-04" },
    { name: "池田俊夫", from: "1995-04", to: "2000-04" },
    { name: "高浪五男", from: "2000-04", to: "2005-04" },
    { name: "丹野浩一", from: "2005-04", to: "2012-04" },
    { name: "柴田尚志", from: "2012-04", to: "2018-04" },
    { name: "吉田正道", from: "2018-04", to: "2021-04" },
    { name: "荒木信夫", from: "2021-04", to: "2024-04" },
    { name: "小林淳哉", from: "2024-04", to: null }
  ],
  principalsAsOf: "2026-12",
  students: { total: 784, female: 165, asOf: "2026-05-01" },   // 本科（未来創造工学科）のみ。公式「各種データ」令和8年5月1日現在
  dorms: ["北寮", "南寮", "新南寮", "東寮", "白萩寮"],   // 公式「学生寮」ページの5居住棟
  alumni: { name: "一関工業高等専門学校同窓会", url: "https://kodama-inct.sakura.ne.jp/wp/" },
  supporters: { name: "一関工業高等専門学校教育研究振興会", url: "https://www.ichinoseki.ac.jp/techc/sinkoukai.html" },   // 1992年設立、地域企業等の会（公式サイト 地域共同テクノセンター内）
  links: [
    { label: "公式サイト", url: "https://www.ichinoseki.ac.jp/" },
    { label: "沿革", url: "https://www.ichinoseki.ac.jp/about/enkaku.php" },
    { label: "未来創造工学科", url: "https://www.ichinoseki.ac.jp/departments/new_dep.html" },
    { label: "教職員一覧", url: "https://www.ichinoseki.ac.jp/techc/teacher.html" }
  ],
  sources: [
    { label: "一関工業高等専門学校 沿革（公式サイト）", url: "https://www.ichinoseki.ac.jp/about/enkaku.php" },
    { label: "一関工業高等専門学校 未来創造工学科（公式サイト）", url: "https://www.ichinoseki.ac.jp/departments/new_dep.html" },
    { label: "一関高専 English（公式サイト・英語名）", url: "https://www.ichinoseki.ac.jp/english.html" },
    { label: "一関高専 校長挨拶（公式サイト・現職校長）", url: "https://www.ichinoseki.ac.jp/about/president.html" },
    { label: "一関高専 各種データ（公式サイト・在籍学生数）", url: "https://www.ichinoseki.ac.jp/about/data.html" },
    { label: "一関高専 学生寮（公式サイト）", url: "https://www.ichinoseki.ac.jp/life/dormitory.html" },
    { label: "一関高専 情報公開（公式サイト・INCT を含むPDFファイル名）", url: "https://www.ichinoseki.ac.jp/about/disclosure.html" },
    { label: "一関工業高等専門学校同窓会 ~木魂Web~（同窓会サイト・会則）", url: "https://kodama-inct.sakura.ne.jp/wp/" },
    { label: "IPSJ Journal of Information Processing 22(2) 所属表記 Ichinoseki National College of Technology（J-STAGE）", url: "https://www.jstage.jst.go.jp/article/ipsjjip/22/2/22_366/_article" },
    { label: "Springer 所属表記 Ichinoseki National College of Technology", url: "https://link.springer.com/chapter/10.1007/978-3-540-75997-3_497" },
    { label: "一関高専 教員総覧（公式サイト・地域共同テクノセンター）", url: "https://www.ichinoseki.ac.jp/techc/teacher.html" },
    { label: "一関工業高等専門学校教育研究振興会（公式サイト・地域共同テクノセンター）", url: "https://www.ichinoseki.ac.jp/techc/sinkoukai.html" }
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
