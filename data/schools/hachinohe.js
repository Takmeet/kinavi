// 八戸工業高等専門学校 学科変遷データ
// 出典: 八戸高専 公式サイト「学校案内 > 概要」（沿革の記述を含む） https://www.hachinohe-ct.ac.jp/schoolguide/index.php
//
// 公式の記述では、昭和38年の開校日以外は年のみで月の記載がない（平成3年・平成7年・平成17年の改組、平成27年度の1学科化、令和3年のコース名称変更）。
// いずれも4月改組とみなして入学年度にしている。
// 電気工学科→電気情報工学科（平成17年）は公式が「改組」と書いているのでそれに従う。
// 産業システム工学科の各コースと旧学科の対応は公式に明記がなく、名称から対応づけた。
// 学科色は公式に確認できなかったので書いていない。
// 名前が同じコースだけ旧学科につないでいる。マテリアル・バイオ工学コース←物質工学科は名前が違うのでつないでいない（物質工学科の行き先は産業システム工学科とだけ記す）。
window.KOSEN_SCHOOLS = window.KOSEN_SCHOOLS || {};
window.KOSEN_SCHOOLS.hachinohe = {
  id: "hachinohe",
  name: "八戸工業高等専門学校",
  short: "八戸高専",
  type: "国立",
  pref: "青森県",
  founded: 1963,
  nameEn: "National Institute of Technology (KOSEN), Hachinohe College",
  nameEnFormer: "Hachinohe National College of Technology",
  abbrEn: "HNCT",
  motto: "誠実 進取 協調",
  // 歴代校長は学校要覧2026「歴代校長」から。事務取扱（名取雅雄 1971-03、鈴木幸三 1971-04〜05、佐藤勝俊 2006-04-01）は入れていない
  principals: [
    { name: "小出義雄", from: "1963-04", to: "1971-03" },
    { name: "重倉珉祐", from: "1971-06", to: "1980-03" },
    { name: "玉手統", from: "1980-04", to: "1988-03" },
    { name: "穴山武", from: "1988-04", to: "1994-03" },
    { name: "永井伸樹", from: "1994-04", to: "2000-03" },
    { name: "柳沢栄司", from: "2000-04", to: "2006-03" },
    { name: "井口泰孝", from: "2006-04", to: "2011-03" },
    { name: "岡田益男", from: "2011-04", to: "2017-03" },
    { name: "圓山重直", from: "2017-04", to: "2023-03" },
    { name: "土屋範芳", from: "2023-04", to: null }
  ],
  principalsAsOf: "2026-12",
  students: { total: 777, female: 225, asOf: "2026-04-01" },
  dorms: ["北辰寮"],
  alumni: { name: "八戸高専同窓会「北辰会」", url: "https://www.hachinohe-ct-dsk.jp/" },
  supporters: { name: "八戸工業高等専門学校産業技術振興会" },
  links: [
    { label: "公式サイト", url: "https://www.hachinohe-ct.ac.jp/" },
    { label: "沿革（学校案内・概要）", url: "https://www.hachinohe-ct.ac.jp/schoolguide/index.php" },
    { label: "学科・コース", url: "https://www.hachinohe-ct.ac.jp/subjects/index.php" },
    { label: "教職員一覧", url: "https://www.hachinohe-ct.ac.jp/seeds/course/index.php" }
  ],
  sources: [
    { label: "八戸工業高等専門学校 学校案内・概要（公式サイト）", url: "https://www.hachinohe-ct.ac.jp/schoolguide/index.php" },
    { label: "八戸工業高等専門学校 学科・コース（公式サイト）", url: "https://www.hachinohe-ct.ac.jp/subjects/index.php" },
    { label: "八戸高専 学校要覧2026 COLLEGE BULLETIN 2026（歴代校長・学生数・英語名）", url: "https://www.hachinohe-ct.ac.jp/schoolguide/upload/docs/college-bulletin2026.pdf" },
    { label: "八戸高専 教育情報の公表「学生」令和8年4月1日現在（本科現員）", url: "https://www.hachinohe-ct.ac.jp/disclosure/educational-information/docs/students-r08.pdf" },
    { label: "八戸高専 校長挨拶（現職校長）", url: "https://www.hachinohe-ct.ac.jp/schoolguide/greeting.php" },
    { label: "八戸高専 学寮（北辰寮）", url: "https://www.hachinohe-ct.ac.jp/schoollife/dormitory/index.php" },
    { label: "八戸高専同窓会「北辰会」", url: "https://www.hachinohe-ct-dsk.jp/" },
    { label: "八戸高専 English（現在の英語名）", url: "https://www.hachinohe-ct.ac.jp/en/index.html" },
    { label: "八戸高専 創立50周年記念事業サイト（伝統的英語名 Hachinohe National College of Technology）", url: "https://www.hachinohe-ct.ac.jp/50th/" },
    { label: "八戸工業高等専門学校紀要 第49号（Hachinohe National College of Technology (HNCT) の表記）", url: "https://www.jstage.jst.go.jp/article/hnctech/49/0/49_KJ00009611999/_article/-char/ja" },
    { label: "八戸高専 沿革（平成5年6月17日 八戸工業高等専門学校産業技術振興会が発足）", url: "https://www.hachinohe-ct.ac.jp/schoolguide/history.php" },
    { label: "八戸高専 地域テクノセンター報 第34号（令和6年度 八戸工業高等専門学校産業技術振興会事業）", url: "https://www.hachinohe-ct.ac.jp/facilities/technocenter/upload/docs/technocenter034-20251216.pdf" },
    { label: "八戸高専 シーズ集 コース／教員一覧（公式サイト）", url: "https://www.hachinohe-ct.ac.jp/seeds/course/index.php" }
  ],
  lineages: [
    {
      id: "M", label: "機械系",
      names: [
        { slug: "kikai", name: "機械工学科", from: 1963, to: 2014 }
      ],
      successor: { lineage: "S", course: "kikaiiko" }
    },
    {
      id: "E", label: "電気系",
      names: [
        { slug: "denki", name: "電気工学科", from: 1963, to: 2004 },
        { slug: "denkijoho", name: "電気情報工学科", from: 2005, to: 2014, change: "改組" }
      ],
      successor: { lineage: "S", course: "denkijoho" }
    },
    {
      id: "C", label: "化学系",
      names: [
        { slug: "kogyokagaku", name: "工業化学科", from: 1963, to: 1990 },
        { slug: "busshitsu", name: "物質工学科", from: 1991, to: 2014, change: "改組" }
      ],
      successor: { lineage: "S" }
    },
    {
      id: "Z", label: "土木系",
      names: [
        { slug: "doboku", name: "土木工学科", from: 1968, to: 1994 },
        { slug: "kensetsukankyo", name: "建設環境工学科", from: 1995, to: 2014, change: "改組" }
      ],
      successor: { lineage: "S", course: "kankyotoshikenchiku" }
    },
    {
      id: "S", label: "産業システム工学系",
      names: [
        { slug: "sangyosystem", name: "産業システム工学科", from: 2015, to: null, change: "改組" }
      ],
      predecessors: ["M", "E", "C", "Z"],
      courses: [
        // 2015〜2020年度入学は「機械システムデザインコース」。令和3年（2021年）に機械・医工学コースへ名称変更
        { slug: "kikaiiko", name: "機械・医工学コース", lineage: "M", formerName: "機械システムデザインコース", renamed: 2021 },
        { slug: "denkijoho", name: "電気情報工学コース", lineage: "E" },
        { slug: "materialbio", name: "マテリアル・バイオ工学コース" },
        { slug: "kankyotoshikenchiku", name: "環境都市・建築デザインコース", lineage: "Z" }
      ]
    }
  ]
};
