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
  // 学校紹介（出典: 公式サイト 歴代校長・名誉教授、English、学生寮、技術協力会、学校概要2026「ロゴマーク」、学校要覧2024「定員及び現員」、同窓会 高志会サイト）
  nameEn: "National Institute of Technology (KOSEN), Nagaoka College",
  nameEnFormer: "Nagaoka National College of Technology",
  abbrEn: "NNCT",   // ロゴマークは旧英語表記 Nagaoka National College of Technology の頭文字 NNCT のデザイン（学校概要2026）
  principals: [
    { name: "山崎貫三", from: "1962-04", to: "1970-03" },
    { name: "田健一", from: "1970-04", to: "1978-03" },
    { name: "大戸敬二郎", from: "1978-04", to: "1980-04" },
    { name: "池田朔次", from: "1980-06", to: "1984-02" },
    { name: "高橋旦", from: "1984-04", to: "1990-03" },
    { name: "岡本祥一", from: "1990-04", to: "1996-03" },
    { name: "小川正二", from: "1996-04", to: "2003-03" },
    { name: "高田孝次", from: "2003-04", to: "2011-03" },
    { name: "渡邉和忠", from: "2011-04", to: "2017-03" },
    { name: "竹茂求", from: "2017-04", to: "2020-03" },
    { name: "原田信弘", from: "2020-04", to: "2022-03" },
    { name: "小林幸夫", from: "2022-04", to: "2026-03" },
    { name: "鈴木秋弘", from: "2026-04", to: null }
  ],
  principalsAsOf: "2026-12",
  students: { total: 1036, female: 208, asOf: "2024-04-01" },   // 学校要覧2024。学校概要2026には学生数の記載がない
  dorms: ["高志寮", "清花寮", "悠和寮"],   // 高志寮（男子）、清花寮（女子）、悠和寮（国際寮、令和3年）
  alumni: { name: "長岡工業高等専門学校同窓会 高志会", url: "https://kinpoku.nagaoka-ct.ac.jp/dousoukai/" },
  supporters: { name: "長岡工業高等専門学校技術協力会", url: "https://www.nagaoka-ct.ac.jp/for-companies/cooperation-meeting/" },
  links: [
    { label: "公式サイト", url: "https://www.nagaoka-ct.ac.jp/" },
    { label: "沿革（歴史）", url: "https://www.nagaoka-ct.ac.jp/college-info/history/" },
    { label: "学科・専攻科", url: "https://www.nagaoka-ct.ac.jp/department/" },
    { label: "教職員一覧", url: "https://www.nagaoka-ct.ac.jp/college-info/faculty-overview/" }
  ],
  sources: [
    { label: "長岡工業高等専門学校 歴史（公式サイト）", url: "https://www.nagaoka-ct.ac.jp/college-info/history/" },
    { label: "長岡高専 学科・専攻科（公式サイト）", url: "https://www.nagaoka-ct.ac.jp/department/" },
    { label: "長岡高専 歴代校長・名誉教授（公式サイト）", url: "https://www.nagaoka-ct.ac.jp/college-info/successive/" },
    { label: "長岡高専 English（公式サイト）", url: "https://www.nagaoka-ct.ac.jp/en/" },
    { label: "長岡高専 学校概要2026（公式PDF。ロゴマークと旧英語表記 NNCT）", url: "https://www.nagaoka-ct.ac.jp/wp/wp-content/uploads/2026/01/%E5%AD%A6%E6%A0%A1%E6%A6%82%E8%A6%81%E5%AE%8C%E6%88%90%E7%89%882026.pdf" },
    { label: "長岡高専 学校要覧2024（公式PDF。定員及び現員）", url: "https://www.nagaoka-ct.ac.jp/wp/wp-content/uploads/2024/07/学校要覧完成版2024.pdf" },
    { label: "長岡高専 学生寮（公式サイト）", url: "https://www.nagaoka-ct.ac.jp/college-info/facility-info/dormitory/" },
    { label: "長岡高専同窓会 高志会", url: "https://kinpoku.nagaoka-ct.ac.jp/dousoukai/" },
    { label: "長岡高専 技術協力会（公式サイト）", url: "https://www.nagaoka-ct.ac.jp/for-companies/cooperation-meeting/" }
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
