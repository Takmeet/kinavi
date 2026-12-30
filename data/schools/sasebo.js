// 佐世保工業高等専門学校 学科変遷データ
// 出典: 佐世保高専 公式サイト「沿革」 https://www.sasebo.ac.jp/about-us/outline/
//
// 確認済み: 1962年4月 機械工学科（2学級）・電気工学科で開校。1966年4月 工業化学科増設。
//   1988年4月 機械工学科（2学級）を機械工学科と電子制御工学科に改組。1991年4月 工業化学科→物質工学科（改組）。
//   2005年4月 電気工学科→電気電子工学科（名称変更）。
//   2025年4月 機械工学科→機械制御工学科、電子制御工学科→情報知能工学科、物質工学科→化学・生物工学科（改組、各学科定員40→45）。
//   電気電子工学科は2025年の改組でも名称変更なし。
// 学科色: 公式に定めたものは確認できなかったので書いていない。
window.KOSEN_SCHOOLS = window.KOSEN_SCHOOLS || {};
window.KOSEN_SCHOOLS.sasebo = {
  id: "sasebo",
  name: "佐世保工業高等専門学校",
  short: "佐世保高専",
  type: "国立",
  pref: "長崎県",
  founded: 1962,
  links: [
    { label: "公式サイト", url: "https://www.sasebo.ac.jp/" },
    { label: "沿革", url: "https://www.sasebo.ac.jp/about-us/outline/" }
  ],
  sources: [
    { label: "佐世保工業高等専門学校 沿革（公式サイト）", url: "https://www.sasebo.ac.jp/about-us/outline/" },
    { label: "佐世保工業高等専門学校 公式サイト トップ（新旧学科名）", url: "https://www.sasebo.ac.jp/" }
  ],
  lineages: [
    {
      id: "M", label: "機械系",
      names: [
        { slug: "kikai", name: "機械工学科", from: 1962, to: 2024 },
        { slug: "kikaiseigyo", name: "機械制御工学科", from: 2025, to: null, change: "改組" }
      ]
    },
    {
      id: "E", label: "電気系",
      names: [
        { slug: "denki", name: "電気工学科", from: 1962, to: 2004 },
        { slug: "denkidenshi", name: "電気電子工学科", from: 2005, to: null, change: "改称" }
      ]
    },
    {
      id: "D", label: "電子制御系",
      names: [
        { slug: "denshiseigyo", name: "電子制御工学科", from: 1988, to: 2024 },
        { slug: "johochino", name: "情報知能工学科", from: 2025, to: null, change: "改組" }
      ]
    },
    {
      id: "C", label: "化学系",
      names: [
        { slug: "kogyokagaku", name: "工業化学科", from: 1966, to: 1990 },
        { slug: "busshitsu", name: "物質工学科", from: 1991, to: 2024, change: "改組" },
        { slug: "kagakuseibutsu", name: "化学・生物工学科", from: 2025, to: null, change: "改組" }
      ]
    }
  ]
};
