// 和歌山工業高等専門学校 学科変遷データ
// 出典: 和歌山高専 公式サイト「沿革」 https://www.wakayama-nct.ac.jp/about/profile/history/
//
// 未確認点: なし（本科の学科の設置・改組はすべて公式沿革で確認）。
// 学科色: 公式に定められていることが確認できなかったので書いていない。
window.KOSEN_SCHOOLS = window.KOSEN_SCHOOLS || {};
window.KOSEN_SCHOOLS.wakayama = {
  id: "wakayama",
  name: "和歌山工業高等専門学校",
  short: "和歌山高専",
  type: "国立",
  pref: "和歌山県",
  founded: 1964,
  links: [
    { label: "公式サイト", url: "https://www.wakayama-nct.ac.jp/" },
    { label: "沿革", url: "https://www.wakayama-nct.ac.jp/about/profile/history/" }
  ],
  sources: [
    { label: "和歌山工業高等専門学校 沿革（公式サイト）", url: "https://www.wakayama-nct.ac.jp/about/profile/history/" }
  ],
  lineages: [
    {
      id: "M", label: "機械系",
      names: [
        { slug: "kikai", name: "機械工学科", from: 1964, to: 2008 },
        { slug: "chinokikai", name: "知能機械工学科", from: 2009, to: null, change: "改組" }
      ]
    },
    {
      id: "E", label: "電気系",
      names: [
        { slug: "denki", name: "電気工学科", from: 1964, to: 2003 },
        { slug: "denkijoho", name: "電気情報工学科", from: 2004, to: null, change: "改組" }
      ]
    },
    {
      id: "C", label: "化学系",
      names: [
        { slug: "kogyokagaku", name: "工業化学科", from: 1964, to: 1992 },
        { slug: "busshitsu", name: "物質工学科", from: 1993, to: 2016, change: "改組" },
        { slug: "seibutsuoyokagaku", name: "生物応用化学科", from: 2017, to: null, change: "改組" }
      ]
    },
    {
      id: "Z", label: "土木系",
      names: [
        { slug: "doboku", name: "土木工学科", from: 1969, to: 1993 },
        { slug: "kankyotoshi", name: "環境都市工学科", from: 1994, to: null, change: "改組" }
      ]
    }
  ]
};
