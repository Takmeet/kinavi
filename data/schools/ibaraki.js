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
  links: [
    { label: "公式サイト", url: "https://www.ibaraki-ct.ac.jp/" },
    { label: "沿革", url: "https://www.ibaraki-ct.ac.jp/about/history/index.html" },
    { label: "国際創造工学科", url: "https://www.ibaraki-ct.ac.jp/department/creative_engineering/index.html" }
  ],
  sources: [
    { label: "茨城工業高等専門学校 校章・校歌・沿革（公式サイト）", url: "https://www.ibaraki-ct.ac.jp/about/history/index.html" },
    { label: "茨城高専 国際創造工学科（公式サイト）", url: "https://www.ibaraki-ct.ac.jp/department/creative_engineering/index.html" },
    { label: "茨城高専 機械・制御系（公式サイト）", url: "https://www.ibaraki-ct.ac.jp/department/creative_engineering/mechanical/index.html" },
    { label: "Wikipedia 茨城工業高等専門学校（補助）", url: "https://ja.wikipedia.org/wiki/%E8%8C%A8%E5%9F%8E%E5%B7%A5%E6%A5%AD%E9%AB%98%E7%AD%89%E5%B0%82%E9%96%80%E5%AD%A6%E6%A0%A1" }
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
