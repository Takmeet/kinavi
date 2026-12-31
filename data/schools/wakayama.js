// 和歌山工業高等専門学校 学科変遷データ
// 出典: 和歌山高専 公式サイト「沿革」 https://www.wakayama-nct.ac.jp/about/profile/history/
//
// 未確認点: 学科の設置・改組はすべて公式沿革で確認。校長は10代 角田範義の退任月と11代 北風幸一の就任月（2020-03/2020-04 か 2021-03/2021-04）が未確認（verified: false）。
// 学科色: 公式に定められていることが確認できなかったので書いていない。
window.KOSEN_SCHOOLS = window.KOSEN_SCHOOLS || {};
window.KOSEN_SCHOOLS.wakayama = {
  id: "wakayama",
  name: "和歌山工業高等専門学校",
  short: "和歌山高専",
  type: "国立",
  pref: "和歌山県",
  founded: 1964,
  // 学校紹介（出典: 公式サイト 学校要覧（令和元年度版に歴代校長の在任期間、各年度版の校長挨拶）、校長挨拶、学生数・卒業生・修了生数、学校概要、同窓会、English）
  nameEn: "National Institute of Technology (KOSEN), Wakayama College",
  nameEnFormer: "Wakayama National College of Technology",   // 2004年の高専機構化前の英語名。公式ドメイン wakayama-nct に残る。日本ロボット学会の学校紹介資料でも使用
  // abbrEn: 公式・同窓会・学会誌で使われている英略称は確認できなかったので書いていない
  // motto: 公式サイト・学校要覧に校訓の記載なし（Wikipedia にある碑文「学業修めむ 真理究めむ 技術磨かむ」は校歌の一節で、公式に校訓とはされていない）
  // 歴代校長: 初代〜10代の在任期間は令和元年度 学校要覧。10代 角田範義の退任と11代 北風幸一の就任は、
  //   令和元年度(2019年6月発行)の校長挨拶が角田、令和3年度(2021年6月発行)が北風で、令和2年度版は画像のみで読めず 2020-04 か 2021-04 か未確認 → verified: false。
  //   12代 井上示恩は令和4年度版が北風、令和5年度版が井上なので 2023-04。
  principals: [
    { name: "澤井八洲男", from: "1964-04", to: "1972-03" },
    { name: "近藤繁人", from: "1972-04", to: "1980-04" },
    { name: "市原松平", from: "1980-04", to: "1985-03" },
    { name: "阿河利男", from: "1985-04", to: "1991-03" },
    { name: "岡本平", from: "1991-04", to: "1997-03" },
    { name: "興地斐男", from: "1997-04", to: "2003-03" },
    { name: "山本博", from: "2003-04", to: "2004-12" },
    { name: "韮澤弘志", from: "2005-04", to: "2009-03" },
    { name: "堀江振一郎", from: "2009-04", to: "2016-03" },
    { name: "角田範義", from: "2016-04", to: "2020-03", verified: false },
    { name: "北風幸一", from: "2020-04", to: "2023-03", verified: false },
    { name: "井上示恩", from: "2023-04", to: null }
  ],
  principalsAsOf: "2026-12",
  students: { total: 803, female: 206, asOf: "2026-04-01" },   // 本科計（留学生7名を含む）
  dorms: ["柑紀寮"],
  alumni: { name: "和歌山高専同窓会", url: "https://www.wakayama-nct.ac.jp/about/alumni/" },   // 独自サイトなし（公式サイト内の同窓会ページ）
  // supporters: 協力会・振興会にあたる会は公式サイトで見つからなかった
  links: [
    { label: "公式サイト", url: "https://www.wakayama-nct.ac.jp/" },
    { label: "沿革", url: "https://www.wakayama-nct.ac.jp/about/profile/history/" },
    { label: "教職員一覧", url: "https://www.wakayama-nct.ac.jp/department/" }
  ],
  sources: [
    { label: "和歌山工業高等専門学校 沿革（公式サイト）", url: "https://www.wakayama-nct.ac.jp/about/profile/history/" },
    { label: "和歌山高専 校長挨拶（公式サイト）", url: "https://www.wakayama-nct.ac.jp/about/introduction/message/" },
    { label: "和歌山高専 学生数、卒業生・修了生数（公式サイト）", url: "https://www.wakayama-nct.ac.jp/campuslife/campuslife/statistics/" },
    { label: "和歌山高専 学校要覧 令和元年度（公式サイト PDF、歴代校長の在任期間）", url: "https://www.wakayama-nct.ac.jp/wp-content/uploads/2023/12/youran2019.pdf" },
    { label: "和歌山高専 学校要覧 令和3年度（公式サイト PDF、校長 北風幸一）", url: "https://www.wakayama-nct.ac.jp/wp-content/uploads/2023/12/youran2021.pdf" },
    { label: "和歌山高専 学校要覧 令和5年度（公式サイト PDF、校長 井上示恩）", url: "https://www.wakayama-nct.ac.jp/wp-content/uploads/2023/12/youran2023.pdf" },
    { label: "和歌山高専 学校要覧 令和8年度（公式サイト PDF）", url: "https://www.wakayama-nct.ac.jp/wp-content/uploads/2026/09/4e2f89c0e637cdbcc18a5f80d1ee0974.pdf" },
    { label: "和歌山高専 学校概要（公式サイト、学生寮 柑紀寮）", url: "https://www.wakayama-nct.ac.jp/about/profile/outline/" },
    { label: "和歌山高専 English（公式サイト）", url: "https://www.wakayama-nct.ac.jp/en/" },
    { label: "日本ロボット学会 学校紹介資料（旧英語名 Wakayama National College of Technology）", url: "https://www.rsj.or.jp/databox/education/irh2015/report/13_School-Introduction.pdf" }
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
