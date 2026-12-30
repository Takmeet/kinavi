// 久留米工業高等専門学校 学科変遷データ
// 出典: 久留米高専 公式サイト「沿革」 https://www.kurume-nct.ac.jp/ON/president/enkaku.html
//
// 確認済み: 1964年4月 機械工学科（2学級）・電気工学科・工業化学科・金属工学科の4学科5学級で開校。
//   1987年4月 金属工学科→材料工学科（改組）、1991年4月 機械工学科の1学級を制御情報工学科に改組、
//   1996年4月 工業化学科→生物応用化学科（改組）、2001年4月 電気工学科→電気電子工学科（名称変更）、
//   2017年4月 材料工学科→材料システム工学科（名称変更）。
// 未反映: 2027年4月に制御情報工学科を情報科学科（定員70名、3コース）に改組する構想が公表されているが、
//   認可前の構想段階（2026年12月時点）なので入れていない。実現したら J 系統に追加する。
// 前身の久留米高等工業学校（1939年）・久留米工業短期大学（1958年）・附属工業高等学校（1961年）は高専ではないので
//   founded は高専としての最初の入学年 1964 にした。
// 学科色: 公式に定めたものは確認できなかったので書いていない。
window.KOSEN_SCHOOLS = window.KOSEN_SCHOOLS || {};
window.KOSEN_SCHOOLS.kurume = {
  id: "kurume",
  name: "久留米工業高等専門学校",
  short: "久留米高専",
  type: "国立",
  pref: "福岡県",
  founded: 1964,
  links: [
    { label: "公式サイト", url: "https://www.kurume-nct.ac.jp/" },
    { label: "沿革", url: "https://www.kurume-nct.ac.jp/ON/president/enkaku.html" }
  ],
  sources: [
    { label: "久留米工業高等専門学校 沿革（公式サイト）", url: "https://www.kurume-nct.ac.jp/ON/president/enkaku.html" },
    { label: "久留米工業高等専門学校 公式サイト トップ（現行学科名）", url: "https://www.kurume-nct.ac.jp/" }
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
        { slug: "denki", name: "電気工学科", from: 1964, to: 2000 },
        { slug: "denkidenshi", name: "電気電子工学科", from: 2001, to: null, change: "改称" }
      ]
    },
    {
      id: "J", label: "制御情報系",
      names: [
        { slug: "seigyojoho", name: "制御情報工学科", from: 1991, to: null }
      ]
    },
    {
      id: "C", label: "化学系",
      names: [
        { slug: "kogyokagaku", name: "工業化学科", from: 1964, to: 1995 },
        { slug: "seibutsuoyokagaku", name: "生物応用化学科", from: 1996, to: null, change: "改組" }
      ]
    },
    {
      id: "K", label: "材料系",
      names: [
        { slug: "kinzoku", name: "金属工学科", from: 1964, to: 1986 },
        { slug: "zairyo", name: "材料工学科", from: 1987, to: 2016, change: "改組" },
        { slug: "zairyosystem", name: "材料システム工学科", from: 2017, to: null, change: "改称" }
      ]
    }
  ]
};
