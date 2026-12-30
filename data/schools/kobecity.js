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
  links: [
    { label: "公式サイト", url: "https://www.kobe-kosen.ac.jp/" },
    { label: "沿革", url: "https://www.kobe-kosen.ac.jp/introduction/history/" }
  ],
  sources: [
    { label: "神戸市立工業高等専門学校 沿革（公式サイト）", url: "https://www.kobe-kosen.ac.jp/introduction/history/" },
    { label: "神戸市立工業高等専門学校 学校案内（公式サイト、2026年度からの学科名）", url: "https://www.kobe-kosen.ac.jp/introduction/" }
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
