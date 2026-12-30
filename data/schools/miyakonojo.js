// 都城工業高等専門学校 学科変遷データ
// 出典: 都城高専 公式サイト「沿革」 https://www.miyakonojo-nct.ac.jp/guide/history/
//
// 確認済み: 1964年 機械工学科・電気工学科・工業化学科（各定員40）で設置（1964年3月27日法公布、同年4月開校）。
//   1969年4月 建築学科増設。1995年4月 工業化学科→物質工学科（改組）。2007年4月 電気工学科→電気情報工学科（名称変更）。
// 物質工学科に「物質工学コース・生物工学コース」があったとする記述が評価資料にあるが、公式サイトの学科案内では確認できず、
//   設置年も不明なので courses は入れていない。
// 学科色: 公式に定めたものは確認できなかったので書いていない。
window.KOSEN_SCHOOLS = window.KOSEN_SCHOOLS || {};
window.KOSEN_SCHOOLS.miyakonojo = {
  id: "miyakonojo",
  name: "都城工業高等専門学校",
  short: "都城高専",
  type: "国立",
  pref: "宮崎県",
  founded: 1964,
  links: [
    { label: "公式サイト", url: "https://www.miyakonojo-nct.ac.jp/" },
    { label: "沿革", url: "https://www.miyakonojo-nct.ac.jp/guide/history/" }
  ],
  sources: [
    { label: "都城工業高等専門学校 沿革（公式サイト）", url: "https://www.miyakonojo-nct.ac.jp/guide/history/" },
    { label: "都城工業高等専門学校 公式サイト トップ（現行学科名）", url: "https://www.miyakonojo-nct.ac.jp/" }
  ],
  lineages: [
    {
      id: "M", label: "機械系",
      names: [
        { slug: "kikai", name: "機械工学科", from: 1964, to: null }
      ]
    },
    {
      id: "E", label: "電気系",
      names: [
        { slug: "denki", name: "電気工学科", from: 1964, to: 2006 },
        { slug: "denkijoho", name: "電気情報工学科", from: 2007, to: null, change: "改称" }
      ]
    },
    {
      id: "C", label: "化学系",
      names: [
        { slug: "kogyokagaku", name: "工業化学科", from: 1964, to: 1994 },
        { slug: "busshitsu", name: "物質工学科", from: 1995, to: null, change: "改組" }
      ]
    },
    {
      id: "A", label: "建築系",
      names: [
        { slug: "kenchiku", name: "建築学科", from: 1969, to: null }
      ]
    }
  ]
};
