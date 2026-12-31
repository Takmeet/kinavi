// 宇部工業高等専門学校 学科変遷データ
// 出典: 宇部高専 公式サイト「沿革」 https://www.ube-k.ac.jp/about/history/
//       令和8年度 学科改組: 公式サイト https://www.ube-k.ac.jp/departments/r8kaiso/
//
// 年の根拠（公式沿革）: 1962年4月1日 開校、機械工学科・電気工学科設置 / 1966年4月1日 工業化学科設置 /
//   1988年4月1日 制御情報工学科設置 / 1992年4月1日 経営情報学科設置 / 2026年4月1日 電気工学科を電気システム工学科に改組
//   （前身の宇部工業短期大学は1961年設置。高専としての最初の入学は1962年）
// 未確認点:
//   ・工業化学科 → 物質工学科 の改組年は公式沿革に記載がない。Wikipedia と化学工学会誌の記事（物質工学科教員の執筆）は
//     1990年4月としているので from: 1990 / to: 1989 とし、両方に verified: false を付けた。
//   ・2026年度の学科改組で機械工学科（機械工学コース・知能機械システムコース）と物質工学科（化学・生物コース・データサイエンスコース）に
//     4年次からのコース制が入る。コースは2026年度以降の入学生が対象（公式ページでは入学年度の明示なし）。学科名は変わらない。
//   ・学科色は公式に見つからず color は書かない。
// 学校紹介（2026-12-31 追加）: 歴代校長・学生数は学校要覧2026（公式PDF）。旧英語名 Ube National College of Technology は公式サイトで確認できず nameEnFormerVerified: false。校訓・英略称は公式に見当たらないので書かない。
window.KOSEN_SCHOOLS = window.KOSEN_SCHOOLS || {};
window.KOSEN_SCHOOLS.ube = {
  id: "ube",
  name: "宇部工業高等専門学校",
  short: "宇部高専",
  type: "国立",
  pref: "山口県",
  founded: 1962,
  nameEn: "National Institute of Technology, Ube College",
  nameEnFormer: "Ube National College of Technology",
  nameEnFormerVerified: false,
  principals: [
    { name: "田中晃", from: "1962-04", to: "1962-04" },
    { name: "加藤常太郎", from: "1962-04", to: "1965-03" },
    { name: "山縣清", from: "1965-04", to: "1972-03" },
    { name: "今川博", from: "1972-04", to: "1979-04" },
    { name: "木村規", from: "1979-06", to: "1987-03" },
    { name: "大原資生", from: "1987-04", to: "1995-03" },
    { name: "三分一政男", from: "1995-04", to: "2001-03" },
    { name: "幡中憲治", from: "2001-04", to: "2009-03" },
    { name: "福政修", from: "2009-04", to: "2014-03" },
    { name: "三谷知世", from: "2014-04", to: "2019-03" },
    { name: "山川昌男", from: "2019-04", to: "2023-03" },
    { name: "金寺登", from: "2023-04", to: "2026-03" },
    { name: "川村淳浩", from: "2026-04", to: null }
  ],
  principalsAsOf: "2026-12",
  students: { total: 1037, female: 355, asOf: "2026-05-01" },
  dorms: ["白鳥寮"],
  alumni: { name: "一般社団法人宇部しらとり会", url: "https://ube-shiratorikai.jp/" },
  supporters: { name: "宇部高専テックアンドビジネスコラボレイト", url: "http://ube-tb.sakura.ne.jp/" },
  links: [
    { label: "公式サイト", url: "https://www.ube-k.ac.jp/" },
    { label: "教職員一覧", url: "https://www.ube-k.ac.jp/staff/" },
    { label: "沿革", url: "https://www.ube-k.ac.jp/about/history/" },
    { label: "令和8年度 学科改組", url: "https://www.ube-k.ac.jp/departments/r8kaiso/" }
  ],
  sources: [
    { label: "宇部工業高等専門学校 沿革（公式サイト）", url: "https://www.ube-k.ac.jp/about/history/" },
    { label: "宇部工業高等専門学校 令和8年度 学科改組（公式サイト）", url: "https://www.ube-k.ac.jp/departments/r8kaiso/" },
    { label: "宇部工業高等専門学校 自己評価書（令和7年、大学改革支援・学位授与機構）", url: "https://www.niad.ac.jp/storage/006/202502/no6_1_3_jiko_ube_k_202502.pdf" },
    { label: "Wikipedia 宇部工業高等専門学校（補助・物質工学科の改組年）", url: "https://ja.wikipedia.org/wiki/%E5%AE%87%E9%83%A8%E5%B7%A5%E6%A5%AD%E9%AB%98%E7%AD%89%E5%B0%82%E9%96%80%E5%AD%A6%E6%A0%A1" },
    { label: "化学工学会 研究室紹介「宇部工業高等専門学校物質工学科」（補助・物質工学科の改組年）", url: "https://magazine.scej.org/articles/2598/" },
    { label: "宇部高専 学校要覧2026 歴代校長（公式サイト）", url: "https://www.ube-k.ac.jp/cms/wp-content/uploads/2015/03/gakkouyoran2026.pdf" },
    { label: "宇部高専 校長挨拶（公式サイト）", url: "https://www.ube-k.ac.jp/message/" },
    { label: "宇部高専 データで見る宇部高専 学生数（公式サイト）", url: "https://www.ube-k.ac.jp/about/data/" },
    { label: "宇部高専 英語ページ（公式サイト）", url: "https://www.ube-k.ac.jp/en/" },
    { label: "宇部高専 白鳥寮（公式サイト）", url: "https://www.ube-k.ac.jp/hakucho-domitory/" },
    { label: "一般社団法人宇部しらとり会（同窓会）", url: "https://ube-shiratorikai.jp/" },
    { label: "宇部高専テックアンドビジネスコラボレイト", url: "http://ube-tb.sakura.ne.jp/" }
  ],
  lineages: [
    {
      id: "M", label: "機械系",
      names: [
        { slug: "kikai", name: "機械工学科", from: 1962, to: null }
      ],
      // 2026年度入学生から4年次にコース選択（機械工学コース35名・知能機械システムコース5名）
      courses: [
        { slug: "kikaikogaku", name: "機械工学コース" },
        { slug: "chinokikai", name: "知能機械システムコース" }
      ]
    },
    {
      id: "E", label: "電気系",
      names: [
        { slug: "denki", name: "電気工学科", from: 1962, to: 2025 },
        { slug: "denkisystem", name: "電気システム工学科", from: 2026, to: null, change: "改組" }
      ]
    },
    {
      id: "C", label: "化学系",
      names: [
        { slug: "kogyokagaku", name: "工業化学科", from: 1966, to: 1989, verified: false },
        { slug: "busshitsu", name: "物質工学科", from: 1990, to: null, change: "改組", verified: false }
      ],
      // 2026年度入学生から4年次にコース選択（化学・生物コース35名・データサイエンスコース5名）
      courses: [
        { slug: "kagakuseibutsu", name: "化学・生物コース" },
        { slug: "datascience", name: "データサイエンスコース" }
      ]
    },
    {
      id: "S", label: "制御情報系",
      names: [
        { slug: "seigyojoho", name: "制御情報工学科", from: 1988, to: null }
      ]
    },
    {
      id: "B", label: "経営情報系",
      names: [
        { slug: "keieijoho", name: "経営情報学科", from: 1992, to: null }
      ]
    }
  ]
};
