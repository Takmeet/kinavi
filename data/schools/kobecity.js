// 神戸市立工業高等専門学校 学科変遷データ
// 出典: 神戸高専 公式サイト「沿革」 https://www.kobe-kosen.ac.jp/introduction/history/
//
// 未確認点: なし（本科の学科の設置・改称・改組はすべて公式沿革で確認）。
// 補足: 1988年の電子工学科は電気工学科からの分科、2026年の知能ロボット工学科は機械工学科からの分科（公式沿革）。
//       2026年4月に電子工学科はシステム情報工学科に改組、ほかの4学科は改称。
//       機械工学科には1990年からコース制（設計システム・システム制御 → 2017年からロボティクス・デザイン／エネルギー・システム）があったが、
//       2026年の改組でコース構成がどうなったか公式沿革にないので courses には入れていない。
//       校名: 神戸市立六甲工業高等専門学校（1963〜1965年度入学）→ 神戸市立工業高等専門学校（1966〜）。
// 学科色: 公式に定められていることが確認できなかったので書いていない。
window.KOSEN_SCHOOLS = window.KOSEN_SCHOOLS || {};
window.KOSEN_SCHOOLS.kobecity = {
  id: "kobecity",
  name: "神戸市立工業高等専門学校",
  short: "神戸高専",
  type: "公立",
  pref: "兵庫県",
  founded: 1963,
  formerNames: [
    { name: "神戸市立六甲工業高等専門学校", short: "六甲高専", from: 1963, to: 1965 }
  ],
  // 学校紹介（出典: 公式サイト「沿革」と 学校要覧2025（歴代校長の在職期間）、神戸高専が目指しているもの（校長）、情報公開「在学生情報」、卒業生の方（六神会））
  nameEn: "Kobe City College of Technology",   // 公式サイト・学校要覧の表記。公立校なので開校以来この英語名
  // abbrEn: 公式ページ本文で使われている英略称は確認できなかった（公式リンク先 UIJターン支援サイトのドメイン kcct-uij-turn.jp にあるのみ）ので書いていない
  // motto: 公式サイトに校訓の記載なし（教育方針3本柱のみ）
  principals: [
    { name: "近藤泰夫", from: "1963-04", to: "1971-03" },
    { name: "山崎博", from: "1971-04", to: "1976-03" },
    { name: "山下哲則", from: "1976-04", to: "1989-03" },
    { name: "村尾正信", from: "1989-04", to: "1995-03" },
    { name: "松本安夫", from: "1995-04", to: "2000-03" },
    { name: "西野種夫", from: "2000-04", to: "2006-03" },
    { name: "黒田勝彦", from: "2006-04", to: "2011-03" },
    { name: "伊藤文平", from: "2011-04", to: "2016-03" },
    { name: "山﨑聡一", from: "2016-04", to: "2020-03" },
    { name: "末永清冬", from: "2020-04", to: "2023-03" },
    { name: "林泰三", from: "2023-04", to: null }
  ],
  principalsAsOf: "2026-12",
  students: { total: 1229, asOf: "2026-04-01" },   // 準学士課程（本科）全体。公式は「2026年4月現在」。女子の内数は非公表
  // dorms: 学生寮なし（公式サイトに寮の記載なし）
  alumni: { name: "六神会", url: "https://www.kobe-kosen.ac.jp/rokushin/Welcome.html" },   // 神戸市立六甲工業高等学校および神戸市立工業高等専門学校の卒業生の同窓会
  // supporters: 企業の協力会「神戸高専TECH共創会」は地域共創テクノセンター開所（2027年度予定）に合わせて発足予定で、2026年12月時点では準備委員会（神戸市 記者発表）。発足後に足す
  links: [
    { label: "公式サイト", url: "https://www.kobe-kosen.ac.jp/" },
    { label: "沿革", url: "https://www.kobe-kosen.ac.jp/introduction/history/" },
    { label: "教職員一覧", url: "https://www.kobe-kosen.ac.jp/department/staff/" }
  ],
  sources: [
    { label: "神戸市立工業高等専門学校 沿革（公式サイト）", url: "https://www.kobe-kosen.ac.jp/introduction/history/" },
    { label: "神戸市立工業高等専門学校 学校案内（公式サイト、2026年度からの学科名）", url: "https://www.kobe-kosen.ac.jp/introduction/" },
    { label: "神戸高専 学校要覧 2025年度（公式サイト PDF、歴代校長の在職期間・英語名）", url: "https://www.kobe-kosen.ac.jp/kobekosen_ac_wp/wp-content/uploads/2025_youran.pdf" },
    { label: "神戸高専 神戸高専が目指しているもの（公式サイト、校長）", url: "https://www.kobe-kosen.ac.jp/introduction/message/" },
    { label: "神戸高専 在学生情報（公式サイト）", url: "https://www.kobe-kosen.ac.jp/introduction/koukai/gakusei/" },
    { label: "神戸高専 卒業生の方（公式サイト、六神会リンク）", url: "https://www.kobe-kosen.ac.jp/sotsugyousei/" }
  ],
  lineages: [
    {
      id: "M", label: "機械系",
      names: [
        { slug: "kikai", name: "機械工学科", from: 1963, to: 2025 },
        { slug: "kikaisystem", name: "機械システム工学科", from: 2026, to: null, change: "改称" }
      ]
    },
    {
      id: "R", label: "知能ロボット系",
      names: [
        { slug: "chinorobot", name: "知能ロボット工学科", from: 2026, to: null }
      ],
      predecessors: ["M"]
    },
    {
      id: "E", label: "電気系",
      names: [
        { slug: "denki", name: "電気工学科", from: 1963, to: 2025 },
        { slug: "denkidenshidesign", name: "電気電子デザイン工学科", from: 2026, to: null, change: "改称" }
      ]
    },
    {
      id: "D", label: "電子系",
      names: [
        { slug: "denshi", name: "電子工学科", from: 1988, to: 2025 },
        { slug: "systemjoho", name: "システム情報工学科", from: 2026, to: null, change: "改組" }
      ],
      predecessors: ["E"]
    },
    {
      id: "C", label: "化学系",
      names: [
        { slug: "kogyokagaku", name: "工業化学科", from: 1963, to: 1989 },
        { slug: "oyokagaku", name: "応用化学科", from: 1990, to: 2025, change: "改称" },
        { slug: "kankyooyokagaku", name: "環境応用化学科", from: 2026, to: null, change: "改称" }
      ]
    },
    {
      id: "Z", label: "土木系",
      names: [
        { slug: "doboku", name: "土木工学科", from: 1963, to: 1993 },
        { slug: "toshi", name: "都市工学科", from: 1994, to: 2025, change: "改称" },
        { slug: "toshidesign", name: "都市デザイン工学科", from: 2026, to: null, change: "改称" }
      ]
    }
  ]
};
