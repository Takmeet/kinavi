// 弓削商船高等専門学校 学科変遷データ
// 出典: 弓削商船高専 公式サイト「沿革」 http://www.yuge.ac.jp/school-guide/school_introduction/history
//       弓削商船高専 公式サイト「学科設置等に関する情報の公表」基本計画書（令和8年4月 創造工学科設置・電子機械工学科学生募集停止）
//         https://www.yuge.ac.jp/disclosure/establishment_of_department
//
// 前史: 明治34年 弓削海員学校 → 弓削甲種商船学校 → 愛媛県立弓削商船学校 → 昭和26年 弓削商船高等学校（文部省移管）。
//       高専としては昭和42年(1967年)6月1日に航海学科・機関学科で設置。founded は高専としての最初の入学年 1967 とした。
// 未確認点:
//   ・航海学科・機関学科の修業年限 5年6か月（duration: 5.5）は商船高専の制度によるもので、公式沿革には修業年限の記載がない。
//     商船学科の 5.5年 は基本計画書で確認。
//   ・商船学科の航海コース・機関コース（3年次に選択）は公式「商船学科」ページで確認。旧学科との対応は付けていない
//     （公式沿革では機関学科の改組先は情報工学科）。
//   ・創造工学科（令和8年4月設置）のコースは基本計画書に「ものづくりコース」のみ記載。情報工学科のコース新設は公式未確認のため入れていない。
// 学科色: 公式に定まっているか不明のため color は書かない。
window.KOSEN_SCHOOLS = window.KOSEN_SCHOOLS || {};
window.KOSEN_SCHOOLS.yuge = {
  id: "yuge",
  name: "弓削商船高等専門学校",
  short: "弓削商船高専",
  type: "国立",
  pref: "愛媛県",
  founded: 1967,
  links: [
    { label: "公式サイト", url: "https://www.yuge.ac.jp/" },
    { label: "沿革", url: "http://www.yuge.ac.jp/school-guide/school_introduction/history" },
    { label: "学科・専攻科", url: "https://www.yuge.ac.jp/subject" },
    { label: "同窓会", url: "http://www.yuge-kosen.com/" }
  ],
  sources: [
    { label: "弓削商船高等専門学校 沿革（公式サイト）", url: "http://www.yuge.ac.jp/school-guide/school_introduction/history" },
    { label: "弓削商船高等専門学校 学科設置等に関する情報の公表（公式サイト）", url: "https://www.yuge.ac.jp/disclosure/establishment_of_department" },
    { label: "弓削商船高等専門学校 創造工学科 基本計画書（令和7年4月）", url: "https://www.yuge.ac.jp/wp-content/themes/yugekousen/data/download/2025/eod_2504_01.pdf" },
    { label: "弓削商船高等専門学校 商船学科（公式サイト）", url: "https://www.yuge.ac.jp/subject/ship" },
    { label: "弓削商船高等専門学校 本科入学者選抜（公式サイト）", url: "https://www.yuge.ac.jp/entrance/country" }
  ],
  lineages: [
    {
      id: "N", label: "航海・商船系",
      names: [
        { slug: "kokai", name: "航海学科", from: 1967, to: 1987, duration: 5.5 },
        { slug: "shosen", name: "商船学科", from: 1988, to: null, change: "改組", duration: 5.5 }
      ],
      courses: [
        { slug: "kokai", name: "航海コース" },
        { slug: "kikan", name: "機関コース" }
      ]
    },
    {
      id: "K", label: "機関・情報系",
      // 昭和63年4月 機関学科を情報工学科に改組（公式沿革）
      names: [
        { slug: "kikan", name: "機関学科", from: 1967, to: 1987, duration: 5.5 },
        { slug: "joho", name: "情報工学科", from: 1988, to: null, change: "改組" }
      ]
    },
    {
      id: "M", label: "電子機械・創造工学系",
      // 昭和60年4月 機関学科1学級を電子機械工学科に改組。令和8年4月 創造工学科を設置、電子機械工学科は学生募集停止
      names: [
        { slug: "denshikikai", name: "電子機械工学科", from: 1985, to: 2025 },
        { slug: "sozo", name: "創造工学科", from: 2026, to: null, change: "改組" }
      ]
    }
  ]
};
