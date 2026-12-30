// 長岡工業高等専門学校 学科変遷データ
// 出典: 長岡高専 公式サイト「歴史」 https://www.nagaoka-ct.ac.jp/college-info/history/
//
// 未確認点: なし（学科の設置・改組・改称の年はすべて公式沿革で確認）。
//   - 学科色は公式サイトに記載がないため color は書いていない。
// 補足:
//   - 前身は昭和36年4月開学の国立長岡工業短期大学（機械工学科2学級・電気工学科・工業化学科）。昭和37年4月に同じ学科構成で
//     長岡工業高等専門学校が設置され（第1期校）、短期大学は昭和41年3月に廃止。別の学校のため formerNames には入れない。
//   - 昭和43年4月 土木工学科を設置。平成2年4月 機械工学科の1学級を電子制御工学科に改組。
//   - 平成6年4月 工業化学科→物質工学科、平成7年4月 土木工学科→環境都市工学科（改組）。平成16年4月 電気工学科→電気電子システム工学科（改称）。
window.KOSEN_SCHOOLS = window.KOSEN_SCHOOLS || {};
window.KOSEN_SCHOOLS.nagaoka = {
  id: "nagaoka",
  name: "長岡工業高等専門学校",
  short: "長岡高専",
  type: "国立",
  pref: "新潟県",
  founded: 1962,
  links: [
    { label: "公式サイト", url: "https://www.nagaoka-ct.ac.jp/" },
    { label: "沿革（歴史）", url: "https://www.nagaoka-ct.ac.jp/college-info/history/" },
    { label: "学科・専攻科", url: "https://www.nagaoka-ct.ac.jp/department/" }
  ],
  sources: [
    { label: "長岡工業高等専門学校 歴史（公式サイト）", url: "https://www.nagaoka-ct.ac.jp/college-info/history/" },
    { label: "長岡高専 学科・専攻科（公式サイト）", url: "https://www.nagaoka-ct.ac.jp/department/" }
  ],
  lineages: [
    {
      id: "M", label: "機械系",
      names: [
        { slug: "kikai", name: "機械工学科", from: 1962, to: null }
      ]
    },
    {
      id: "S", label: "電子制御系",
      names: [
        { slug: "denshiseigyo", name: "電子制御工学科", from: 1990, to: null }
      ]
    },
    {
      id: "E", label: "電気系",
      names: [
        { slug: "denki", name: "電気工学科", from: 1962, to: 2003 },
        { slug: "denkidenshisystem", name: "電気電子システム工学科", from: 2004, to: null, change: "改称" }
      ]
    },
    {
      id: "C", label: "化学系",
      names: [
        { slug: "kogyokagaku", name: "工業化学科", from: 1962, to: 1993 },
        { slug: "busshitsu", name: "物質工学科", from: 1994, to: null, change: "改組" }
      ]
    },
    {
      id: "Z", label: "土木系",
      names: [
        { slug: "doboku", name: "土木工学科", from: 1968, to: 1994 },
        { slug: "kankyotoshi", name: "環境都市工学科", from: 1995, to: null, change: "改組" }
      ]
    }
  ]
};
