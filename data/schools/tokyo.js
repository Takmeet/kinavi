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
  links: [
    { label: "公式サイト", url: "https://www.tokyo-ct.ac.jp/" },
    { label: "沿革", url: "https://www.tokyo-ct.ac.jp/school_summary/evolution/" },
    { label: "学科等改組（令和9年度）", url: "https://www.tokyo-ct.ac.jp/school_summary/newcurriculum/" },
    { label: "学科・専攻科", url: "https://www.tokyo-ct.ac.jp/department/" }
  ],
  sources: [
    { label: "東京工業高等専門学校 沿革（公式サイト）", url: "https://www.tokyo-ct.ac.jp/school_summary/evolution/" },
    { label: "東京高専 学科等改組（公式サイト）", url: "https://www.tokyo-ct.ac.jp/school_summary/newcurriculum/" },
    { label: "東京高専 学科等改組 案内図（公式PDF）", url: "https://www.tokyo-ct.ac.jp/wp-content/uploads/2026/09/R09kaiso3.pdf" },
    { label: "東京高専 学科設置等に関する情報の公表（公式サイト）", url: "https://www.tokyo-ct.ac.jp/school_summary/newcurriculum/department_establish/" },
    { label: "Wikipedia 東京工業高等専門学校（補助）", url: "https://ja.wikipedia.org/wiki/%E6%9D%B1%E4%BA%AC%E5%B7%A5%E6%A5%AD%E9%AB%98%E7%AD%89%E5%B0%82%E9%96%80%E5%AD%A6%E6%A0%A1" }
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
