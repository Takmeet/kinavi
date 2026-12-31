// 豊田工業高等専門学校 学科変遷データ
// 出典: 豊田高専 公式サイト「学校の沿革」 https://www.toyota-ct.ac.jp/about/history/
//
// 未確認点: 学科色は公式に確認できなかったため書いていない。
window.KOSEN_SCHOOLS = window.KOSEN_SCHOOLS || {};
window.KOSEN_SCHOOLS.toyota = {
  id: "toyota",
  name: "豊田工業高等専門学校",
  short: "豊田高専",
  type: "国立",
  pref: "愛知県",
  founded: 1963,
  nameEn: "National Institute of Technology (KOSEN), Toyota College",   // 公式サイト英語ページ
  nameEnFormer: "Toyota National College of Technology",               // 高専機構化前の英語名。公式サイト英語ページ（Why choose Toyota Kosen?）で使われている
  // 歴代校長（出典: 令和8年度学校要覧「歴代校長」、公式サイト「学校の沿革」）。from/to は "YYYY-MM"、to が null なら現職
  principals: [
    { name: "須賀太郎", from: "1963-04", to: "1974-04" },
    { name: "榊米一郎", from: "1974-04", to: "1976-09" },
    { name: "市川眞人", from: "1976-10", to: "1985-03" },
    { name: "岩田幸二", from: "1985-04", to: "1990-09" },
    { name: "堀井憲爾", from: "1990-10", to: "1995-03" },
    { name: "鬼頭幸生", from: "1995-04", to: "2000-03" },
    { name: "髙木不折", from: "2000-04", to: "2005-03" },
    { name: "末松良一", from: "2005-04", to: "2011-03" },
    { name: "髙井吉明", from: "2011-04", to: "2017-03" },
    { name: "田川智彦", from: "2017-04", to: "2022-03" },
    { name: "山田陽滋", from: "2022-04", to: "2025-03" },
    { name: "阿波賀邦夫", from: "2025-04", to: null }
  ],
  principalsAsOf: "2026-12",
  students: { total: 1101, female: 292, asOf: "2026-04-01" },   // 本科。情報公開「学生数（定員及び現員）一覧表」（令和8年4月現在）
  dorms: ["大志寮", "創志寮", "高志寮", "輝志寮", "栄志寮", "友志寮", "明志寮"],
  alumni: { name: "豊田高専同窓会", url: "https://www.toyota-kosen-dosokai2.jp/top/index.html" },
  links: [
    { label: "公式サイト", url: "https://www.toyota-ct.ac.jp/" },
    { label: "沿革", url: "https://www.toyota-ct.ac.jp/about/history/" },
    { label: "学科・専攻科紹介", url: "https://www.toyota-ct.ac.jp/introduction/" },
    { label: "教職員一覧", url: "https://research.kosen-k.go.jp/researcher-list?affiliation=6604" }
  ],
  sources: [
    { label: "豊田工業高等専門学校 学校の沿革（公式サイト）", url: "https://www.toyota-ct.ac.jp/about/history/" },
    { label: "豊田工業高等専門学校 校長の挨拶（公式サイト）", url: "https://www.toyota-ct.ac.jp/about/kouchou_gorokusyu/kouchou_aisatsu/" },
    { label: "豊田工業高等専門学校 令和8年度学校要覧（公式サイト、歴代校長）", url: "https://www.toyota-ct.ac.jp/wp/wp-content/uploads/2026/07/20260703gakkouyouran.pdf" },
    { label: "豊田工業高等専門学校 学生数（公式サイト 情報公開）", url: "https://www.toyota-ct.ac.jp/wp/wp-content/uploads/2026/04/20260421soumukikaku1r8gakuseisuu.pdf" },
    { label: "豊田工業高等専門学校 学生寮について（公式サイト）", url: "https://www.toyota-ct.ac.jp/examinee/gakuryou/" },
    { label: "豊田工業高等専門学校 学寮等（公式サイト、寮の名前）", url: "https://www.toyota-ct.ac.jp/student/gakuryougyouji/" },
    { label: "豊田工業高等専門学校 同窓会（公式サイト）", url: "https://www.toyota-ct.ac.jp/guardian/dousoukai/" },
    { label: "National Institute of Technology (KOSEN), Toyota College（公式サイト英語ページ）", url: "https://www.toyota-ct.ac.jp/en/" },
    { label: "Why choose Toyota Kosen?（公式サイト英語ページ、旧英語名 Toyota National College of Technology）", url: "https://www.toyota-ct.ac.jp/en/entrance/why-choose-toyota-national-college-of-technology/" }
  ],
  lineages: [
    {
      id: "M", label: "機械系",
      names: [
        { slug: "kikai", name: "機械工学科", from: 1963, to: null }
      ]
    },
    {
      id: "E", label: "電気系",
      names: [
        { slug: "denki", name: "電気工学科", from: 1963, to: 1998 },
        { slug: "denkidenshisystem", name: "電気・電子システム工学科", from: 1999, to: null, change: "改称" }
      ]
    },
    {
      id: "J", label: "情報系",
      names: [
        { slug: "joho", name: "情報工学科", from: 1987, to: null }
      ]
    },
    {
      id: "Z", label: "土木系",
      names: [
        { slug: "doboku", name: "土木工学科", from: 1968, to: 1992 },
        { slug: "kankyotoshi", name: "環境都市工学科", from: 1993, to: null, change: "改組" }
      ]
    },
    {
      id: "A", label: "建築系",
      names: [
        { slug: "kenchiku", name: "建築学科", from: 1963, to: null }
      ]
    }
  ]
};
