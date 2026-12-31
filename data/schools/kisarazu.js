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
  // 学校紹介（出典: 公式サイト 校長挨拶「歴代校長一覧」・学生寮・同窓会・技術振興交流会、英語ページ History）
  // 学生数は公式の学校要覧2026・教育情報PDFが文字情報を持たないPDFで読み取れず、未記入
  nameEn: "National Institute of Technology, Kisarazu College",
  nameEnFormer: "Kisarazu National College of Technology",
  abbrEn: "KNCT",
  principals: [
    { name: "村上成一", from: "1967-06", to: "1973-06" },
    { name: "渡辺哲利", from: "1973-07", to: "1979-06" },
    { name: "西田亀久夫", from: "1979-06", to: "1985-04" },
    { name: "関根太郎", from: "1985-04", to: "1988-03" },
    { name: "高野文雄", from: "1988-04", to: "1991-06" },
    { name: "宮野禮一", from: "1991-07", to: "1995-03" },
    { name: "山田勝兵", from: "1995-04", to: "2000-06" },
    { name: "北尾美成", from: "2000-07", to: "2002-07" },
    { name: "小田島章", from: "2002-08", to: "2005-03" },
    { name: "河上恭雄", from: "2005-04", to: "2010-03" },
    { name: "工藤敏夫", from: "2010-04", to: "2014-03" },
    { name: "前野一夫", from: "2014-04", to: "2018-03" },
    { name: "佐久間研二", from: "2018-04", to: "2022-03" },
    { name: "山﨑誠", from: "2022-04", to: "2024-03" },
    { name: "先村律雄", from: "2024-04", to: null }
  ],
  principalsAsOf: "2026-12",
  dorms: ["雄峰寮", "なのはな寮", "国際寮"],   // 雄峰寮（男子）、なのはな寮（女子）、国際寮（令和4年開設、固有名なし）
  alumni: { name: "木更津高専同窓会", url: "https://www.kisarazu.ac.jp/shinro/dsk/" },   // 公式ページの呼び方「木更津高専の同窓会」。正式名は公式に記載なし
  supporters: { name: "木更津高専技術振興交流会", url: "https://www.kisarazu.ac.jp/techno/gsk/" },
  links: [
    { label: "公式サイト", url: "https://www.kisarazu.ac.jp/" },
    { label: "沿革", url: "https://www.kisarazu.ac.jp/gaiyo/enkaku/" },
    { label: "学科一覧", url: "https://www.kisarazu.ac.jp/gaiyo/gakka-list/" },
    { label: "教職員一覧", url: "https://www.kisarazu.ac.jp/gaiyo/gakka-list/" }   // 全校の教員一覧ページはなく、学科ごとの「教員と研究室」への入口
  ],
  sources: [
    { label: "木更津工業高等専門学校 沿革（公式サイト）", url: "https://www.kisarazu.ac.jp/gaiyo/enkaku/" },
    { label: "木更津高専 学科一覧（公式サイト）", url: "https://www.kisarazu.ac.jp/gaiyo/gakka-list/" },
    { label: "木更津高専 校長挨拶・歴代校長一覧（公式サイト）", url: "https://www.kisarazu.ac.jp/gaiyo/principa/" },
    { label: "木更津高専 History of Kisarazu KOSEN（公式英語ページ）", url: "https://www.kisarazu.ac.jp/en/about/history/" },
    { label: "木更津高専 学生寮（公式サイト）", url: "https://www.kisarazu.ac.jp/schoollife/ryou/" },
    { label: "木更津高専 同窓会（公式サイト）", url: "https://www.kisarazu.ac.jp/shinro/dsk/" },
    { label: "木更津高専技術振興交流会（公式サイト）", url: "https://www.kisarazu.ac.jp/techno/gsk/" }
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
