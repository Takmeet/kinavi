// 沼津工業高等専門学校 学科変遷データ
// 出典: 沼津高専 公式サイト「学校概要」内の沿革 https://www.numazu-ct.ac.jp/college/outline/
//
// 1992年4月、機械工学科（2学級）を機械工学科（1学級）と制御情報工学科（1学級）に改組。
// 制御情報工学科は機械工学科から分かれてできた学科なので別系統として置き、機械工学科は継続扱い。
// 1999年4月の電気工学科→電気電子工学科は公式沿革の表記どおり「改組」。
// 未確認点: 学科色は公式に確認できなかったため書いていない。
window.KOSEN_SCHOOLS = window.KOSEN_SCHOOLS || {};
window.KOSEN_SCHOOLS.numazu = {
  id: "numazu",
  name: "沼津工業高等専門学校",
  short: "沼津高専",
  type: "国立",
  pref: "静岡県",
  founded: 1962,
  links: [
    { label: "公式サイト", url: "https://www.numazu-ct.ac.jp/" },
    { label: "沿革（学校概要）", url: "https://www.numazu-ct.ac.jp/college/outline/" },
    { label: "学科・専攻科", url: "https://www.numazu-ct.ac.jp/department/" }
  ],
  sources: [
    { label: "沼津工業高等専門学校 学校概要・沿革（公式サイト）", url: "https://www.numazu-ct.ac.jp/college/outline/" }
  ],
  lineages: [
    {
      id: "M", label: "機械系",
      names: [
        { slug: "kikai", name: "機械工学科", from: 1962, to: null }
      ]
    },
    {
      id: "E", label: "電気系",
      names: [
        { slug: "denki", name: "電気工学科", from: 1962, to: 1998 },
        { slug: "denkidenshi", name: "電気電子工学科", from: 1999, to: null, change: "改組" }
      ]
    },
    {
      id: "D", label: "電子制御系",
      names: [
        { slug: "denshiseigyo", name: "電子制御工学科", from: 1986, to: null }
      ]
    },
    {
      id: "S", label: "制御情報系",
      names: [
        { slug: "seigyojoho", name: "制御情報工学科", from: 1992, to: null }
      ]
    },
    {
      id: "C", label: "化学系",
      names: [
        { slug: "kogyokagaku", name: "工業化学科", from: 1966, to: 1988 },
        { slug: "busshitsu", name: "物質工学科", from: 1989, to: null, change: "改組" }
      ]
    }
  ]
};
