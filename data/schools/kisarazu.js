// 木更津工業高等専門学校 学科変遷データ
// 出典: 木更津高専 公式サイト「沿革」 https://www.kisarazu.ac.jp/gaiyo/enkaku/
//
// 未確認点: なし（学科の設置・改組・改称の年はすべて公式沿革で確認）。
//   - 学科色は公式サイトに記載がないため color は書いていない。
// 補足:
//   - 昭和42年6月 機械工学科・電気工学科・土木工学科で開校（開校式・第1回入学式は6月）。1期生の入学年度は1967。
//   - 昭和58年4月 電子制御工学科、平成2年4月 情報工学科を新設。
//   - 平成6年4月 土木工学科→環境都市工学科（改組）、平成12年4月 電気工学科→電気電子工学科（改称）。
window.KOSEN_SCHOOLS = window.KOSEN_SCHOOLS || {};
window.KOSEN_SCHOOLS.kisarazu = {
  id: "kisarazu",
  name: "木更津工業高等専門学校",
  short: "木更津高専",
  type: "国立",
  pref: "千葉県",
  founded: 1967,
  links: [
    { label: "公式サイト", url: "https://www.kisarazu.ac.jp/" },
    { label: "沿革", url: "https://www.kisarazu.ac.jp/gaiyo/enkaku/" },
    { label: "学科一覧", url: "https://www.kisarazu.ac.jp/gaiyo/gakka-list/" }
  ],
  sources: [
    { label: "木更津工業高等専門学校 沿革（公式サイト）", url: "https://www.kisarazu.ac.jp/gaiyo/enkaku/" },
    { label: "木更津高専 学科一覧（公式サイト）", url: "https://www.kisarazu.ac.jp/gaiyo/gakka-list/" }
  ],
  lineages: [
    {
      id: "M", label: "機械系",
      names: [
        { slug: "kikai", name: "機械工学科", from: 1967, to: null }
      ]
    },
    {
      id: "E", label: "電気系",
      names: [
        { slug: "denki", name: "電気工学科", from: 1967, to: 1999 },
        { slug: "denkidenshi", name: "電気電子工学科", from: 2000, to: null, change: "改称" }
      ]
    },
    {
      id: "S", label: "電子制御系",
      names: [
        { slug: "denshiseigyo", name: "電子制御工学科", from: 1983, to: null }
      ]
    },
    {
      id: "J", label: "情報系",
      names: [
        { slug: "joho", name: "情報工学科", from: 1990, to: null }
      ]
    },
    {
      id: "Z", label: "土木系",
      names: [
        { slug: "doboku", name: "土木工学科", from: 1967, to: 1993 },
        { slug: "kankyotoshi", name: "環境都市工学科", from: 1994, to: null, change: "改組" }
      ]
    }
  ]
};
