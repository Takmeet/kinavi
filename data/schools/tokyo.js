// 東京工業高等専門学校 学科変遷データ
// 出典: 東京高専 公式サイト「沿革」 https://www.tokyo-ct.ac.jp/school_summary/evolution/
//       東京高専 公式サイト「学科等改組」 https://www.tokyo-ct.ac.jp/school_summary/newcurriculum/
//
// 未確認点:
//   - 電子工学科の設置は公式沿革では「昭和45年5月」（Wikipedia は昭和45年4月1日）。入学年度としては1970年度（1期 = 1970年入学）として扱う。
//   - 令和9年度（2027年度）入学生からの総合工学科への改組は、公式「学科等改組」ページ（文部科学省の設置認可済み）と
//     その案内図（R09kaiso3.pdf）で確認。5コースの名称は案内図のとおり。実施前の予定のため、年度は実施後に再確認する。
//   - 学科色は公式サイトに記載がないため color は書いていない（案内図の帯の色は図版の配色で、学科色の明示ではない）。
// 補足:
//   - 昭和40年4月 機械工学科・電気工学科・工業化学科で開校。昭和63年4月 情報工学科を設置。平成5年4月 工業化学科→物質工学科（改組）。
//   - 令和9年4月 5学科を総合工学科（定員200、5コース）に改組。1年次は全コース共通、2年次からコース選択。
window.KOSEN_SCHOOLS = window.KOSEN_SCHOOLS || {};
window.KOSEN_SCHOOLS.tokyo = {
  id: "tokyo",
  name: "東京工業高等専門学校",
  short: "東京高専",
  type: "国立",
  pref: "東京都",
  founded: 1965,
  // 学校紹介（出典: 公式サイト 本校について・校長メッセージ・創立50周年記念事業・学生寮・東京高専技術懇談会、学校案内2027「各学科定員及び現員」「同窓会」）
  // 初代校長 岡俊平 の退任年月、現校長 樋口聰 の就任年月は公式サイトに記載がない（2023年9月の公式ニュースでは谷合校長、2024年12月の公開資料では樋口校長）
  nameEn: "National Institute of Technology, Tokyo College",
  principals: [
    { name: "岡俊平", from: "1965-04" },
    { name: "樋口聰", from: "2024-04", to: null, verified: false }
  ],
  principalsAsOf: "2026-12",
  students: { total: 1036, asOf: "2026-04", note: "学校案内2027（2026年5月発行）掲載。基準日の記載なし" },
  // 学生寮は第1〜第3寄宿舎・国際寮で固有名がない
  alumni: { name: "東京工業高等専門学校同窓会", url: "https://dosokai.ne.jp/tnct/" },
  supporters: { name: "一般社団法人東京高専技術懇談会", url: "http://www.gizyutsucon.com/" },
  links: [
    { label: "公式サイト", url: "https://www.tokyo-ct.ac.jp/" },
    { label: "沿革", url: "https://www.tokyo-ct.ac.jp/school_summary/evolution/" },
    { label: "学科等改組（令和9年度）", url: "https://www.tokyo-ct.ac.jp/school_summary/newcurriculum/" },
    { label: "学科・専攻科", url: "https://www.tokyo-ct.ac.jp/department/" },
    { label: "教職員一覧", url: "https://www.tokyo-ct.ac.jp/school_summary/20181002-2/" }
  ],
  sources: [
    { label: "東京工業高等専門学校 沿革（公式サイト）", url: "https://www.tokyo-ct.ac.jp/school_summary/evolution/" },
    { label: "東京高専 学科等改組（公式サイト）", url: "https://www.tokyo-ct.ac.jp/school_summary/newcurriculum/" },
    { label: "東京高専 学科等改組 案内図（公式PDF）", url: "https://www.tokyo-ct.ac.jp/wp-content/uploads/2026/09/R09kaiso3.pdf" },
    { label: "東京高専 学科設置等に関する情報の公表（公式サイト）", url: "https://www.tokyo-ct.ac.jp/school_summary/newcurriculum/department_establish/" },
    { label: "Wikipedia 東京工業高等専門学校（補助）", url: "https://ja.wikipedia.org/wiki/%E6%9D%B1%E4%BA%AC%E5%B7%A5%E6%A5%AD%E9%AB%98%E7%AD%89%E5%B0%82%E9%96%80%E5%AD%A6%E6%A0%A1" },
    { label: "東京高専 本校について（公式サイト）", url: "https://www.tokyo-ct.ac.jp/school_summary/about_school/" },
    { label: "東京高専 校長メッセージ（公式サイト）", url: "https://www.tokyo-ct.ac.jp/school_summary/head_teacher/" },
    { label: "東京高専 創立50周年記念事業・校長式辞（公式サイト。初代校長 岡俊平）", url: "https://www.tokyo-ct.ac.jp/school_summary/50th_aniversary/" },
    { label: "東京高専 学校案内2027（公式PDF。各学科定員及び現員・同窓会・技術懇談会）", url: "https://www.tokyo-ct.ac.jp/wp-content/uploads/2026/05/tokyokosen2027_0508.pdf" },
    { label: "東京高専 学生寮（公式サイト）", url: "https://www.tokyo-ct.ac.jp/student_life/students_domitory/" },
    { label: "東京工業高等専門学校同窓会", url: "https://dosokai.ne.jp/tnct/" },
    { label: "東京高専 一般社団法人東京高専技術懇談会（公式サイト）", url: "https://www.tokyo-ct.ac.jp/industry_university_cooperation/round_table_conference/" }
  ],
  lineages: [
    {
      id: "M", label: "機械系",
      names: [
        { slug: "kikai", name: "機械工学科", from: 1965, to: 2026 }
      ],
      successor: { lineage: "G", course: "kikai" }
    },
    {
      id: "E", label: "電気系",
      names: [
        { slug: "denki", name: "電気工学科", from: 1965, to: 2026 }
      ],
      successor: { lineage: "G", course: "denki" }
    },
    {
      id: "D", label: "電子系",
      names: [
        { slug: "denshi", name: "電子工学科", from: 1970, to: 2026 }
      ],
      successor: { lineage: "G", course: "denshi" }
    },
    {
      id: "J", label: "情報系",
      names: [
        { slug: "joho", name: "情報工学科", from: 1988, to: 2026 }
      ],
      successor: { lineage: "G", course: "joho" }
    },
    {
      id: "C", label: "化学系",
      names: [
        { slug: "kogyokagaku", name: "工業化学科", from: 1965, to: 1992 },
        { slug: "busshitsu", name: "物質工学科", from: 1993, to: 2026, change: "改組" }
      ],
      successor: { lineage: "G", course: "busshitsu" }
    },
    {
      id: "G", label: "総合工学系",
      names: [
        { slug: "sogokogaku", name: "総合工学科", from: 2027, to: null, change: "改組" }
      ],
      predecessors: ["M", "E", "D", "J", "C"],
      courses: [
        { slug: "kikai", name: "機械系コース", lineage: "M" },
        { slug: "denki", name: "電気系コース", lineage: "E" },
        { slug: "denshi", name: "電子系コース", lineage: "D" },
        { slug: "joho", name: "情報系コース", lineage: "J" },
        { slug: "busshitsu", name: "物質系コース", lineage: "C" }
      ]
    }
  ]
};
