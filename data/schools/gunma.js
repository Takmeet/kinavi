// 群馬工業高等専門学校 学科変遷データ
// 出典: 群馬高専 公式サイト「設置の経緯・沿革」 https://www.gunma-ct.ac.jp/school_info/history/
//
// 未確認点: なし（学科の設置・改組の年はすべて公式沿革で確認）。
//   - 学科色は公式サイトに記載がないため color は書いていない。
// 補足:
//   - 昭和37年4月 機械工学科・電気工学科・土木工学科で開校（第1期校）。昭和41年4月 工業化学科、昭和62年4月 電子情報工学科を増設。
//   - 平成4年4月 工業化学科→物質工学科、平成9年4月 土木工学科→環境都市工学科、平成15年4月 電気工学科→電子メディア工学科（公式沿革ではいずれも「改組」）。
window.KOSEN_SCHOOLS = window.KOSEN_SCHOOLS || {};
window.KOSEN_SCHOOLS.gunma = {
  id: "gunma",
  name: "群馬工業高等専門学校",
  short: "群馬高専",
  type: "国立",
  pref: "群馬県",
  founded: 1962,
  links: [
    { label: "公式サイト", url: "https://www.gunma-ct.ac.jp/" },
    { label: "沿革", url: "https://www.gunma-ct.ac.jp/school_info/history/" },
    { label: "学科・専攻科", url: "https://www.gunma-ct.ac.jp/departments/" }
  ],
  sources: [
    { label: "群馬工業高等専門学校 設置の経緯・沿革（公式サイト）", url: "https://www.gunma-ct.ac.jp/school_info/history/" },
    { label: "群馬高専 学科・専攻科（公式サイト）", url: "https://www.gunma-ct.ac.jp/departments/" }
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
        { slug: "denki", name: "電気工学科", from: 1962, to: 2002 },
        { slug: "denshimedia", name: "電子メディア工学科", from: 2003, to: null, change: "改組" }
      ]
    },
    {
      id: "J", label: "電子情報系",
      names: [
        { slug: "denshijoho", name: "電子情報工学科", from: 1987, to: null }
      ]
    },
    {
      id: "C", label: "化学系",
      names: [
        { slug: "kogyokagaku", name: "工業化学科", from: 1966, to: 1991 },
        { slug: "busshitsu", name: "物質工学科", from: 1992, to: null, change: "改組" }
      ]
    },
    {
      id: "Z", label: "土木系",
      names: [
        { slug: "doboku", name: "土木工学科", from: 1962, to: 1996 },
        { slug: "kankyotoshi", name: "環境都市工学科", from: 1997, to: null, change: "改組" }
      ]
    }
  ]
};
