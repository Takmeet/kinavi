// 広島商船高等専門学校 学科変遷データ
// 出典: 広島商船高専 公式サイト「沿革」 https://www.hiroshima-cmt.ac.jp/school/information/history/
//       商船学科のコース: 公式サイト「商船学科」 https://www.hiroshima-cmt.ac.jp/departments/shosen/
//       総合科学科のコース: 公式サイト「総合科学科」 https://www.hiroshima-cmt.ac.jp/departments/souka/
//
// 年の根拠（公式沿革）: 1967年6月1日 広島商船高等専門学校となる（航海学科・機関学科 各1学級） / 1969年4月1日 航海学科1学級増設 /
//   1985年4月1日 航海学科1学級を流通情報工学科1学級に改組 / 1988年4月1日 航海学科及び機関学科を商船学科1学級、電子制御工学科1学級に改組 /
//   2025年4月1日 電子制御工学科及び流通情報工学科を総合科学科（定員100人）に改組
// 補足:
//   ・高専としての最初の入学は1967年（前身の芸陽海員学校の創立は1898年。高専化前の校名は formerNames に入れない）。
//   ・商船学科は本校4年半＋乗船実習1年の5年6か月（duration: 5.5）。3年次から航海コース・機関コース。
//   ・総合科学科は3年次から4コース。流通マネジメント・流通情報の2コースは流通情報工学科、電子情報・電子システムの2コースは
//     電子制御工学科の内容を引き継ぐ（公式に「電子制御工学科と流通情報工学科を統合」とあり、コース名から対応づけた）。
// 未確認点: なし（学科の年はすべて公式沿革で確認）。学科色は公式に見つからず color は書かない。
// 学校紹介（2026-12-31 追加）: 歴代校長は令和8年度学校要覧（公式PDF）。学生数710名は実習課程33名を含む（公式ページの表記のまま）。旧英語名 Hiroshima National College of Maritime Technology は公式サイトで確認できず nameEnFormerVerified: false（要覧の英語表記は Hiroshima College of Maritime Technology）。校訓は公式になく（校是のみ）書かない。
window.KOSEN_SCHOOLS = window.KOSEN_SCHOOLS || {};
window.KOSEN_SCHOOLS.hiroshima = {
  id: "hiroshima",
  name: "広島商船高等専門学校",
  short: "広島商船高専",
  type: "国立",
  pref: "広島県",
  founded: 1967,
  nameEn: "National Institute of Technology (KOSEN), Hiroshima College",
  nameEnFormer: "Hiroshima National College of Maritime Technology",
  nameEnFormerVerified: false,
  principals: [
    { name: "原田三郎", from: "1967-06", to: "1976-03" },
    { name: "阿圡拓司", from: "1976-04", to: "1981-03" },
    { name: "小川武", from: "1981-04", to: "1987-03" },
    { name: "堀田秀夫", from: "1987-04", to: "1993-03" },
    { name: "久保利介", from: "1993-04", to: "2000-03" },
    { name: "堀籠教夫", from: "2000-04", to: "2008-03" },
    { name: "村上定瞭", from: "2008-04", to: "2016-03" },
    { name: "辻啓介", from: "2016-04", to: "2021-03" },
    { name: "河口信義", from: "2021-04", to: "2024-03" },
    { name: "逸見真", from: "2024-04", to: null }
  ],
  principalsAsOf: "2026-12",
  students: { total: 710, female: 178, asOf: "2026-05-01", note: "実習課程33名を含む" },
  dorms: ["若潮寮"],
  alumni: { name: "広島商船高等専門学校校友会", url: "https://hirosenkouyukai.jp/" },
  supporters: { name: "広島商船高等専門学校産業振興交流会", url: "https://www.hiroshima-cmt.ac.jp/research/exchange/" },
  links: [
    { label: "公式サイト", url: "https://www.hiroshima-cmt.ac.jp/" },
    { label: "教職員一覧", url: "https://www.hiroshima-cmt.ac.jp/departments/teacher/" },
    { label: "沿革", url: "https://www.hiroshima-cmt.ac.jp/school/information/history/" },
    { label: "学科・専攻科", url: "https://www.hiroshima-cmt.ac.jp/departments/" }
  ],
  sources: [
    { label: "広島商船高等専門学校 沿革（公式サイト）", url: "https://www.hiroshima-cmt.ac.jp/school/information/history/" },
    { label: "広島商船高等専門学校 商船学科（公式サイト）", url: "https://www.hiroshima-cmt.ac.jp/departments/shosen/" },
    { label: "広島商船高等専門学校 総合科学科（公式サイト）", url: "https://www.hiroshima-cmt.ac.jp/departments/souka/" },
    { label: "広島商船高専 令和8年度学校要覧 歴代校長（公式サイト）", url: "https://www.hiroshima-cmt.ac.jp/school/uploads/2026/10/30/d0037e72ade2b47961e40dd3296a504945958b07.pdf" },
    { label: "広島商船高専 校長挨拶（公式サイト）", url: "https://www.hiroshima-cmt.ac.jp/school/message/" },
    { label: "広島商船高専 学生数（公式サイト）", url: "https://www.hiroshima-cmt.ac.jp/school/information/student/" },
    { label: "広島商船高専 学生寮 若潮寮（公式サイト）", url: "https://www.hiroshima-cmt.ac.jp/facility/dormitory/" },
    { label: "広島商船高等専門学校校友会（同窓会）", url: "https://hirosenkouyukai.jp/" },
    { label: "広島商船高専 産業振興交流会（公式サイト）", url: "https://www.hiroshima-cmt.ac.jp/research/exchange/" }
  ],
  lineages: [
    {
      id: "N", label: "航海系",
      names: [
        { slug: "kokai", name: "航海学科", from: 1967, to: 1987, duration: 5.5 }
      ],
      successor: { lineage: "S", course: "kokai" }
    },
    {
      id: "K", label: "機関系",
      names: [
        { slug: "kikan", name: "機関学科", from: 1967, to: 1987, duration: 5.5 }
      ],
      successor: { lineage: "S", course: "kikan" }
    },
    {
      id: "S", label: "商船系",
      names: [
        { slug: "shosen", name: "商船学科", from: 1988, to: null, change: "改組", duration: 5.5 }
      ],
      predecessors: ["N", "K"],
      courses: [
        { slug: "kokai", name: "航海コース", lineage: "N" },
        { slug: "kikan", name: "機関コース", lineage: "K" }
      ]
    },
    {
      id: "R", label: "流通情報系",
      // 1985年に航海学科の1学級を改組して設置
      names: [
        { slug: "ryutsujoho", name: "流通情報工学科", from: 1985, to: 2024 }
      ],
      successor: { lineage: "T", course: "ryutsujoho" }
    },
    {
      id: "D", label: "電子制御系",
      // 1988年に航海学科・機関学科の改組で商船学科とともに設置
      names: [
        { slug: "seigyo", name: "電子制御工学科", from: 1988, to: 2024 }
      ],
      successor: { lineage: "T", course: "denshisystem" }
    },
    {
      id: "T", label: "総合科学系",
      names: [
        { slug: "sogokagaku", name: "総合科学科", from: 2025, to: null, change: "改組" }
      ],
      predecessors: ["R", "D"],
      courses: [
        { slug: "ryutsumanagement", name: "流通マネジメントコース", lineage: "R" },
        { slug: "ryutsujoho", name: "流通情報コース", lineage: "R" },
        { slug: "denshijoho", name: "電子情報コース", lineage: "D" },
        { slug: "denshisystem", name: "電子システムコース", lineage: "D" }
      ]
    }
  ]
};
