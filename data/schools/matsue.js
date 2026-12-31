// 松江工業高等専門学校 学科変遷データ
// 出典: 松江高専 公式サイト「沿革」 https://www.matsue-ct.ac.jp/information/outline/history/
//
// 年の根拠（公式沿革）: 昭和39年4月1日 機械・電気・土木工学科で設置 / 昭和44年4月1日 生産機械工学科を設置 /
//   昭和62年4月1日 生産機械工学科を電子制御工学科に改組 / 平成4年4月1日 情報工学科を設置 /
//   平成16年4月1日 土木工学科を環境・建設工学科に改称 / 平成27年4月1日 電気工学科を電気情報工学科に改称
// 未確認点: なし（学科の年はすべて公式沿革で確認）。学科色は公式に見つからず color は書かない。
// 学校紹介（2026-12-31 追加）: 歴代校長・学生数は学校要覧2026（公式PDF）。2代校長の表記は要覧の表が「鐵造」、公式沿革ページが「鐡造」で、沿革ページに合わせた。旧英語名は公式英語ページの Outline で確認。松江テクノフォーラムは独自サイトが見つからず、公式の「企業の方へ」ページをリンクにした。
window.KOSEN_SCHOOLS = window.KOSEN_SCHOOLS || {};
window.KOSEN_SCHOOLS.matsue = {
  id: "matsue",
  name: "松江工業高等専門学校",
  short: "松江高専",
  type: "国立",
  pref: "島根県",
  founded: 1964,
  nameEn: "National Institute of Technology, Matsue College",
  nameEnFormer: "Matsue National College of Technology",
  principals: [
    { name: "馬場純一", from: "1964-04", to: "1976-08" },
    { name: "江角鐡造", from: "1976-09", to: "1984-04" },
    { name: "小野木重治", from: "1984-04", to: "1989-03" },
    { name: "岐美格", from: "1989-04", to: "1995-03" },
    { name: "高橋幹二", from: "1995-04", to: "2000-03" },
    { name: "宮本武明", from: "2000-04", to: "2006-03" },
    { name: "荒木光彦", from: "2006-04", to: "2012-03" },
    { name: "井上明", from: "2012-04", to: "2017-03" },
    { name: "平山けい", from: "2017-04", to: "2020-03" },
    { name: "大津宏康", from: "2020-04", to: "2023-03" },
    { name: "和田清", from: "2023-04", to: null }
  ],
  principalsAsOf: "2026-12",
  students: { total: 1037, female: 231, asOf: "2026-05-01" },
  dorms: ["直野寮"],
  alumni: { name: "松江高専同窓会", url: "https://dosokai.matsue-ct.jp/" },
  supporters: { name: "一般社団法人松江テクノフォーラム", url: "https://www.matsue-ct.ac.jp/community-and-business/businesses/" },
  links: [
    { label: "公式サイト", url: "https://www.matsue-ct.ac.jp/" },
    { label: "教職員一覧", url: "https://www.matsue-ct.ac.jp/information/outline/faculty-list/" },
    { label: "沿革", url: "https://www.matsue-ct.ac.jp/information/outline/history/" },
    { label: "学科紹介", url: "https://www.matsue-ct.ac.jp/department/" }
  ],
  sources: [
    { label: "松江工業高等専門学校 沿革（公式サイト）", url: "https://www.matsue-ct.ac.jp/information/outline/history/" },
    { label: "松江工業高等専門学校 学科紹介（公式サイト）", url: "https://www.matsue-ct.ac.jp/department/" },
    { label: "松江高専 学校要覧2026 歴代校長・学生数（公式サイト）", url: "https://www.matsue-ct.ac.jp/wp-content/uploads/2026/10/yoran2026.pdf" },
    { label: "松江高専 英語ページ Outline（公式サイト）", url: "https://www.matsue-ct.jp/en-information/outline/" },
    { label: "松江高専 直野寮（公式サイト）", url: "https://ryo.matsue-ct.ac.jp/" },
    { label: "松江高専同窓会", url: "https://dosokai.matsue-ct.jp/" },
    { label: "松江高専 企業の方へ（松江テクノフォーラム）（公式サイト）", url: "https://www.matsue-ct.ac.jp/community-and-business/businesses/" }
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
        { slug: "denki", name: "電気工学科", from: 1964, to: 2014 },
        { slug: "denkijoho", name: "電気情報工学科", from: 2015, to: null, change: "改称" }
      ]
    },
    {
      id: "D", label: "電子制御系",
      names: [
        { slug: "seisankikai", name: "生産機械工学科", from: 1969, to: 1986 },
        { slug: "seigyo", name: "電子制御工学科", from: 1987, to: null, change: "改組" }
      ]
    },
    {
      id: "J", label: "情報系",
      names: [
        { slug: "joho", name: "情報工学科", from: 1992, to: null }
      ]
    },
    {
      id: "Z", label: "土木系",
      names: [
        { slug: "doboku", name: "土木工学科", from: 1964, to: 2003 },
        { slug: "kankyokensetsu", name: "環境・建設工学科", from: 2004, to: null, change: "改称" }
      ]
    }
  ]
};
