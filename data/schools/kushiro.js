// 釧路工業高等専門学校 学科変遷データ
// 出典: 釧路高専 公式サイト「沿革概要」 https://www.kushiro-ct.ac.jp/2011/05/20/3254/
//       創造工学科ページ https://www.kushiro-ct.ac.jp/sstudy/div-creat/
//       H27年度入学以前の学科 https://www.kushiro-ct.ac.jp/sstudy/div-before2015/
//
// 年はすべて公式沿革で確認済み（未確認点なし）。
// 公式沿革の表記: 昭和40年「釧路工業高等専門学校（機械工学科，電気工学科，建築学科）が設置」、昭和45年「電子工学科が設置」、
//   昭和61年「情報工学科が設置」、平成28年「学科改組を実施し，5学科から1学科3コース制へ移行」。
// 創造工学科は 3コース・5分野。分野が旧学科に1対1で対応するので、courses は分野ごとにし、名前の頭にコース名を添えた。
//   スマートメカニクスコース = 情報工学分野＋機械工学分野、エレクトロニクスコース = 電気工学分野＋電子工学分野、建築デザインコース = 建築学分野。
// 学科色: 公式に決まっているか確認できず。color は書かない。
window.KOSEN_SCHOOLS = window.KOSEN_SCHOOLS || {};
window.KOSEN_SCHOOLS.kushiro = {
  id: "kushiro",
  name: "釧路工業高等専門学校",
  short: "釧路高専",
  type: "国立",
  pref: "北海道",
  founded: 1965,
  nameEn: "National Institute of Technology (KOSEN), Kushiro College",
  nameEnFormer: "Kushiro National College of Technology",
  abbrEn: "KNCT",
  // 歴代校長。公式「沿革概要」の就任記述から。to は次の校長の就任年月
  principals: [
    { name: "坂元義男", from: "1965-04", to: "1973-04" },
    { name: "仲丸由正", from: "1973-04", to: "1982-04" },
    { name: "黒部貞一", from: "1982-04", to: "1987-04" },
    { name: "永田邦一", from: "1987-04", to: "1994-04" },
    { name: "芳村仁", from: "1994-04", to: "2001-04" },
    { name: "木谷勝", from: "2001-04", to: "2007-04" },
    { name: "岸浪建史", from: "2007-04", to: "2012-04" },
    { name: "岸徳光", from: "2012-04", to: "2018-04" },
    { name: "小林幸夫", from: "2018-04", to: "2022-04" },
    { name: "大塚友彦", from: "2022-04", to: "2025-04" },
    { name: "長尾和彦", from: "2025-04", to: null }
  ],
  principalsAsOf: "2026-12",
  students: { total: 690, female: 131, asOf: "2026-05-01" },
  dorms: ["鶴翔寮"],
  alumni: { name: "釧路高専同窓会", url: "https://www.kushiro-kosen.org/" },
  supporters: { name: "釧路高専地域振興協力会", url: "https://www.kushiro-ct.ac.jp/CTC/contents8.html" },
  links: [
    { label: "公式サイト", url: "https://www.kushiro-ct.ac.jp/" },
    { label: "沿革", url: "https://www.kushiro-ct.ac.jp/2011/05/20/3254/" },
    { label: "教職員一覧", url: "https://www.kushiro-ct.ac.jp/2011/09/09/3465/" },
    { label: "創造工学科", url: "https://www.kushiro-ct.ac.jp/sstudy/div-creat/" },
    { label: "卒業生の方", url: "https://www.kushiro-ct.ac.jp/for-graduate/" }
  ],
  sources: [
    { label: "釧路工業高等専門学校 沿革概要（公式サイト）", url: "https://www.kushiro-ct.ac.jp/2011/05/20/3254/" },
    { label: "釧路高専 創造工学科（公式サイト）", url: "https://www.kushiro-ct.ac.jp/sstudy/div-creat/" },
    { label: "釧路高専 H27年度入学以前の学科（公式サイト）", url: "https://www.kushiro-ct.ac.jp/sstudy/div-before2015/" },
    { label: "釧路高専 組織・役職員・教職員数（公式サイト、現職校長）", url: "https://www.kushiro-ct.ac.jp/2011/05/20/3264/" },
    { label: "釧路高専 本科学生数（公式サイト 各種統計）", url: "https://www.kushiro-ct.ac.jp/2020/05/01/3673/" },
    { label: "釧路高専 学生寮（公式サイト）", url: "https://www.kushiro-ct.ac.jp/2015/11/10/3512/" },
    { label: "釧路高専 History（公式英語サイト、旧英語名・略称）", url: "https://www.kushiro-ct.ac.jp/english/History.html" },
    { label: "釧路高専 公式英語サイト", url: "https://www.kushiro-ct.ac.jp/english/" },
    { label: "釧路高専同窓会（公式サイト）", url: "https://www.kushiro-kosen.org/" },
    { label: "釧路高専研究シーズ集（公式サイト、校長・全分野の教員・技術職員の一覧）", url: "https://www.kushiro-ct.ac.jp/2011/09/09/3465/" },
    { label: "釧路高専地域振興協力会（公式サイト 地域共同テクノセンター内）", url: "https://www.kushiro-ct.ac.jp/CTC/contents8.html" }
  ],
  lineages: [
    {
      id: "M", label: "機械系",
      names: [
        { slug: "kikai", name: "機械工学科", from: 1965, to: 2015 }
      ],
      successor: { lineage: "S", course: "kikai" }
    },
    {
      id: "E", label: "電気系",
      names: [
        { slug: "denki", name: "電気工学科", from: 1965, to: 2015 }
      ],
      successor: { lineage: "S", course: "denki" }
    },
    {
      id: "D", label: "電子系",
      names: [
        { slug: "denshi", name: "電子工学科", from: 1970, to: 2015 }
      ],
      successor: { lineage: "S", course: "denshi" }
    },
    {
      id: "J", label: "情報系",
      names: [
        { slug: "joho", name: "情報工学科", from: 1986, to: 2015 }
      ],
      successor: { lineage: "S", course: "joho" }
    },
    {
      id: "A", label: "建築系",
      names: [
        { slug: "kenchiku", name: "建築学科", from: 1965, to: 2015 }
      ],
      successor: { lineage: "S", course: "kenchiku" }
    },
    {
      id: "S", label: "創造工学系",
      names: [
        { slug: "sozo", name: "創造工学科", from: 2016, to: null, change: "改組" }
      ],
      predecessors: ["M", "E", "D", "J", "A"],
      courses: [
        { slug: "joho", name: "スマートメカニクスコース 情報工学分野", lineage: "J" },
        { slug: "kikai", name: "スマートメカニクスコース 機械工学分野", lineage: "M" },
        { slug: "denki", name: "エレクトロニクスコース 電気工学分野", lineage: "E" },
        { slug: "denshi", name: "エレクトロニクスコース 電子工学分野", lineage: "D" },
        { slug: "kenchiku", name: "建築デザインコース 建築学分野", lineage: "A" }
      ]
    }
  ]
};
