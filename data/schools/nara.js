// 奈良工業高等専門学校 学科変遷データ
// 出典: 奈良高専 公式サイト「沿革と組織」 https://www.nara-k.ac.jp/guide/history/
//
// 未確認点:
//   - 令和9年度（2027年度）入学生からの学科再編（5学科 → システムデザイン工学科・情報科学科・物質創成化学科の3学科）。
//     公式サイトの改組予告ページ https://www.nara-k.ac.jp/feature/others/reorganization/2027notice.html は実施年度（令和9年度入学生から）だけを示し、
//     新学科名・コース名は公式PDF https://www.nara-k.ac.jp/feature/pdf/NitNara2027Reorganization.pdf にあるが「認可申請予定のため変更の可能性あり」とされている。
//     そのため 2027年以降の要素と、現行学科の to: 2026 には verified: false を付けた。公式沿革ページに載った時点で確認すること。
// 補足: 1964年開校時の機械工学科は2学級で、1990年に機械工学科1学級と電子制御工学科1学級に改組（公式沿革）。
//       1987〜1989年度入学生の機械工学科には「機械設計」「機械システム」のコース制があった（公式沿革。短期間なので courses には入れていない）。
// 学科色: 公式に定められていることが確認できなかったので書いていない。
// 名前が同じコースだけ旧学科につないでいる。ロボティクス情報コース←電子制御工学科は名前が違うのでつないでいない。
window.KOSEN_SCHOOLS = window.KOSEN_SCHOOLS || {};
window.KOSEN_SCHOOLS.nara = {
  id: "nara",
  name: "奈良工業高等専門学校",
  short: "奈良高専",
  type: "国立",
  pref: "奈良県",
  founded: 1964,
  // 学校紹介（出典: 公式サイト「沿革と組織」（歴代校長の就任日）、校長挨拶、学校概要 R8「学生概況」「学寮」、英語ページ、学校概要（旧版 gaiyouall.pdf の英文）、同窓会サイト）
  nameEn: "National Institute of Technology (KOSEN), Nara College",
  nameEnFormer: "Nara National College of Technology",   // 2004年の高専機構化前の英語名（公式 学校概要の沿革英文）
  abbrEn: "NNCT",                                         // 公式 学校概要（英文）で "The Nara National College of Technology (NNCT)" として使用
  // motto: 校訓の記載なし。教育理念は「創造の意欲」「幅広い視野」「自律と友愛」の3つ
  principals: [
    { name: "八濱義和", from: "1964-04", to: "1974-03" },
    { name: "小森三郎", from: "1974-04", to: "1982-03" },
    { name: "櫻井洸", from: "1982-04", to: "1989-03" },
    { name: "中西義郎", from: "1989-04", to: "1994-03" },
    { name: "福岡秀和", from: "1994-04", to: "2000-03" },
    { name: "一岡芳樹", from: "2000-04", to: "2006-03" },
    { name: "冷水佐壽", from: "2006-04", to: "2011-03" },
    { name: "谷口研二", from: "2011-04", to: "2016-03" },
    { name: "後藤景子", from: "2016-04", to: "2023-03" },
    { name: "近藤科江", from: "2023-04", to: "2026-03" },
    { name: "江崎修央", from: "2026-04", to: null }
  ],
  principalsAsOf: "2026-12",
  students: { total: 1020, female: 269, asOf: "2026-04-06" },   // 本科計（留学生8名を含む）
  dorms: ["鳥見寮", "飛鳥寮", "斑鳩寮", "朱雀寮"],
  alumni: { name: "奈良工業高等専門学校同窓会", url: "https://narakosen-dosokai.com/" },
  supporters: { name: "奈良工業高等専門学校 地域イノベーションコンソーシアム（NaRIC）", url: "https://www.nara-k.ac.jp/cooperation/innovation/" },   // 趣旨に賛同する企業・個人の会員制組織（公式サイト）
  links: [
    { label: "公式サイト", url: "https://www.nara-k.ac.jp/" },
    { label: "沿革", url: "https://www.nara-k.ac.jp/guide/history/" },
    { label: "令和9年度入学生からの改組について", url: "https://www.nara-k.ac.jp/feature/others/reorganization/2027notice.html" },
    { label: "教職員一覧", url: "https://www.nara-k.ac.jp/education/teachingstaff/" }
  ],
  sources: [
    { label: "奈良工業高等専門学校 沿革と組織（公式サイト）", url: "https://www.nara-k.ac.jp/guide/history/" },
    { label: "奈良高専 令和9年度入学生からの改組について（公式サイト）", url: "https://www.nara-k.ac.jp/feature/others/reorganization/2027notice.html" },
    { label: "奈良高専 2027年度学科再編 案内（公式サイト PDF）", url: "https://www.nara-k.ac.jp/feature/pdf/NitNara2027Reorganization.pdf" },
    { label: "奈良高専 校長挨拶（公式サイト）", url: "https://www.nara-k.ac.jp/guide/principal/" },
    { label: "奈良高専 学校概要 R8 学生概況（公式サイト PDF）", url: "https://www.nara-k.ac.jp/guide/uploads/16-R8_gakkougaiyo_data.pdf" },
    { label: "奈良高専 学校概要 R8 学寮（公式サイト PDF）", url: "https://www.nara-k.ac.jp/guide/uploads/13-R8_gakkougaiyo_dormitory.pdf" },
    { label: "奈良高専 学校概要 R8 沿革概要（公式サイト PDF、英文沿革）", url: "https://www.nara-k.ac.jp/guide/uploads/4-R8_gakkougaiyo_history.pdf" },
    { label: "奈良高専 学校概要（公式サイト PDF、旧版。英文に Nara National College of Technology (NNCT)）", url: "https://www.nara-k.ac.jp/guide/gaiyouall.pdf" },
    { label: "奈良高専 English（公式サイト）", url: "https://www.nara-k.ac.jp/guide/english/" }
  ],
  lineages: [
    {
      id: "M", label: "機械系",
      names: [
        { slug: "kikai", name: "機械工学科", from: 1964, to: 2026, verified: false }
      ],
      successor: { lineage: "S", course: "kikaijoho" }
    },
    {
      id: "E", label: "電気系",
      names: [
        { slug: "denki", name: "電気工学科", from: 1964, to: 2026, verified: false }
      ],
      successor: { lineage: "S", course: "denkidenshijoho" }
    },
    {
      id: "SC", label: "電子制御系",
      names: [
        { slug: "denshiseigyo", name: "電子制御工学科", from: 1990, to: 2026, verified: false }
      ],
      predecessors: ["M"],
      successor: { lineage: "S" }
    },
    {
      id: "S", label: "システムデザイン工学系",
      names: [
        { slug: "systemdesign", name: "システムデザイン工学科", from: 2027, to: null, change: "改組", verified: false }
      ],
      predecessors: ["M", "E", "SC"],
      courses: [
        { slug: "kikaijoho", name: "機械情報コース", lineage: "M" },
        { slug: "denkidenshijoho", name: "電気電子情報コース", lineage: "E" },
        { slug: "roboticsjoho", name: "ロボティクス情報コース" }
      ]
    },
    {
      id: "J", label: "情報系",
      names: [
        { slug: "joho", name: "情報工学科", from: 1986, to: 2026, verified: false },
        { slug: "johokagaku", name: "情報科学科", from: 2027, to: null, change: "改組", verified: false }
      ],
      courses: [
        { slug: "computerscience", name: "コンピュータサイエンスコース" },
        { slug: "datascience", name: "データサイエンスコース" }
      ]
    },
    {
      id: "C", label: "化学系",
      names: [
        { slug: "kagakukogaku", name: "化学工学科", from: 1969, to: 1996 },
        { slug: "busshitsukagaku", name: "物質化学工学科", from: 1997, to: 2026, change: "改組", verified: false },
        { slug: "busshitsusosei", name: "物質創成化学科", from: 2027, to: null, change: "改組", verified: false }
      ]
    }
  ]
};
