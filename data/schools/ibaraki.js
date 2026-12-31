// 茨城工業高等専門学校 学科変遷データ
// 出典: 茨城高専 公式サイト「校章・校歌・沿革」 https://www.ibaraki-ct.ac.jp/about/history/index.html
//
// 未確認点:
//   - 国際創造工学科の4つの系と旧5学科の対応は公式に表がない。系の名称と、機械・制御系が4年次に
//     「機械コース」「制御コース」に分かれること（公式の系ページ）から対応づけた。
//   - 学科色は公式サイトに記載がないため color は書いていない。
// 補足:
//   - 開校時の機械工学科は2学級（定員80）。平成3年4月に機械工学科1学級を電子制御工学科に改組。
//   - 平成16年4月の機械システム工学科・電気電子システム工学科は公式沿革では「改称」。
//   - 旧5学科の廃止は 電子制御工学科 令和3年3月、機械システム・電気電子システム 令和4年3月、
//     電子情報・物質 令和5年3月（公式沿革）。募集は全学科とも平成28年度入学生が最後。
window.KOSEN_SCHOOLS = window.KOSEN_SCHOOLS || {};
window.KOSEN_SCHOOLS.ibaraki = {
  id: "ibaraki",
  name: "茨城工業高等専門学校",
  short: "茨城高専",
  type: "国立",
  pref: "茨城県",
  founded: 1964,
  // 学校紹介（出典: 公式サイト 英語ページ・校長メッセージ・校章・校歌・沿革・組織「学生定員及び現員」・学寮、同窓会サイト）
  nameEn: "National Institute of Technology (KOSEN), Ibaraki College",
  // 歴代校長（公式沿革の就任記事から。to は次代の就任月）。第12代の退任と第13代の就任月は公式沿革にまだなく、
  // 第12代 鈴木秋弘 が令和8年4月1日に長岡高専校長に就任したこと（長岡高専公式）からの推定
  principals: [
    { name: "真野克己", from: "1964-04", to: "1974-04" },
    { name: "千早正", from: "1974-04", to: "1978-03" },
    { name: "一色貞文", from: "1978-03", to: "1984-04" },
    { name: "澤田徹", from: "1984-04", to: "1991-04" },
    { name: "中村賢二郎", from: "1991-04", to: "1996-07" },
    { name: "木村直", from: "1996-07", to: "2001-04" },
    { name: "鈴木伸一", from: "2001-04", to: "2006-04" },
    { name: "角田幸紀", from: "2006-04", to: "2011-04" },
    { name: "日下部治", from: "2011-04", to: "2016-04" },
    { name: "喜多英治", from: "2016-04", to: "2020-04" },
    { name: "米倉達広", from: "2020-04", to: "2023-04" },
    { name: "鈴木秋弘", from: "2023-04", to: "2026-04", verified: false },
    { name: "伊藤彰則", from: "2026-04", to: null, verified: false }
  ],
  principalsAsOf: "2026-12",
  students: { total: 1031, female: 213, asOf: "2026-05-01" },
  dorms: ["有朋寮"],   // 棟は 新友館・西友館（男子）、紫峰館・北友館（女子）、虹友館（国際寮）
  alumni: { name: "茨城工業高等専門学校同窓会（茨香会）", url: "http://www.ibakosen-doso.jp/" },
  links: [
    { label: "公式サイト", url: "https://www.ibaraki-ct.ac.jp/" },
    { label: "沿革", url: "https://www.ibaraki-ct.ac.jp/about/history/index.html" },
    { label: "国際創造工学科", url: "https://www.ibaraki-ct.ac.jp/department/creative_engineering/index.html" },
    { label: "教職員一覧", url: "https://www.ibaraki-ct.ac.jp/department/teacher/index.html" }
  ],
  sources: [
    { label: "茨城工業高等専門学校 校章・校歌・沿革（公式サイト）", url: "https://www.ibaraki-ct.ac.jp/about/history/index.html" },
    { label: "茨城高専 国際創造工学科（公式サイト）", url: "https://www.ibaraki-ct.ac.jp/department/creative_engineering/index.html" },
    { label: "茨城高専 機械・制御系（公式サイト）", url: "https://www.ibaraki-ct.ac.jp/department/creative_engineering/mechanical/index.html" },
    { label: "Wikipedia 茨城工業高等専門学校（補助）", url: "https://ja.wikipedia.org/wiki/%E8%8C%A8%E5%9F%8E%E5%B7%A5%E6%A5%AD%E9%AB%98%E7%AD%89%E5%B0%82%E9%96%80%E5%AD%A6%E6%A0%A1" },
    { label: "茨城高専 校長メッセージ（公式サイト）", url: "https://www.ibaraki-ct.ac.jp/about/message/index.html" },
    { label: "茨城高専 学生定員及び現員 令和8年5月1日現在（公式PDF）", url: "https://www.ibaraki-ct.ac.jp/about/organization/pdf/r8_capacity.pdf" },
    { label: "茨城高専 学寮（公式サイト）", url: "https://www.ibaraki-ct.ac.jp/admission/dormitory/index.html" },
    { label: "茨城高専 English（公式サイト）", url: "https://www.ibaraki-ct.ac.jp/en/index.html" },
    { label: "茨城工業高等専門学校同窓会 茨香会", url: "http://www.ibakosen-doso.jp/" },
    { label: "長岡高専 歴代校長（公式サイト。鈴木秋弘の令和8年4月就任）", url: "https://www.nagaoka-ct.ac.jp/college-info/successive/" }
  ],
  lineages: [
    {
      id: "M", label: "機械系",
      names: [
        { slug: "kikai", name: "機械工学科", from: 1964, to: 2003 },
        { slug: "kikaisystem", name: "機械システム工学科", from: 2004, to: 2016, change: "改称" }
      ],
      successor: { lineage: "G", course: "kikaiseigyo" }
    },
    {
      id: "S", label: "電子制御系",
      names: [
        { slug: "denshiseigyo", name: "電子制御工学科", from: 1991, to: 2016 }
      ],
      successor: { lineage: "G", course: "kikaiseigyo" }
    },
    {
      id: "E", label: "電気系",
      names: [
        { slug: "denki", name: "電気工学科", from: 1964, to: 2003 },
        { slug: "denkidenshisystem", name: "電気電子システム工学科", from: 2004, to: 2016, change: "改称" }
      ],
      successor: { lineage: "G", course: "denkidenshi" }
    },
    {
      id: "J", label: "電子情報系",
      names: [
        { slug: "denshijoho", name: "電子情報工学科", from: 1986, to: 2016 }
      ],
      successor: { lineage: "G", course: "joho" }
    },
    {
      id: "C", label: "化学系",
      names: [
        { slug: "kogyokagaku", name: "工業化学科", from: 1969, to: 1995 },
        { slug: "busshitsu", name: "物質工学科", from: 1996, to: 2016, change: "改組" }
      ],
      successor: { lineage: "G", course: "kagaku" }
    },
    {
      id: "G", label: "国際創造工学系",
      names: [
        { slug: "kokusaisozo", name: "国際創造工学科", from: 2017, to: null, change: "改組" }
      ],
      predecessors: ["M", "S", "E", "J", "C"],
      courses: [
        { slug: "kikaiseigyo", name: "機械・制御系", lineage: "M" },
        { slug: "denkidenshi", name: "電気・電子系", lineage: "E" },
        { slug: "joho", name: "情報系", lineage: "J" },
        { slug: "kagaku", name: "化学・生物・環境系", lineage: "C" }
      ]
    }
  ]
};
