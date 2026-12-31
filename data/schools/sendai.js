// 仙台高等専門学校 学科変遷データ（旧 宮城工業高等専門学校＝名取キャンパス、旧 仙台電波工業高等専門学校＝広瀬キャンパス）
// 出典: 仙台高専 公式サイト「沿革」 https://www.sendai-nct.ac.jp/college/history/
//       仙台高専 公式サイト「学科・専攻科」 https://www.sendai-nct.ac.jp/department/
//
// 年はすべて公式沿革で確認。
// 統合: 平成21年（2009年）10月1日に宮城高専と仙台電波高専を高度化再編して仙台高専を設置。新7学科の第1回入学式は2010年4月なので、
//   新学科の from は 2010、旧校の学科の to は 2009（2009年4月入学生は旧校の学科に入学）。旧校名の to も同じ理由で 2009。
// 情報デザイン学科（平成5年度設置）は公式沿革では表の外に書かれているが、公式の自己評価書で名取キャンパス（旧宮城高専）の5学科のひとつと確認。
// 2009年の新学科と旧学科の対応: 公式資料は「名取の5学科→4学科」「広瀬の4学科→3学科」としか書いておらず、個々の対応は名称から推定。
//   情報デザイン学科の行き先は推定できないため successor を付けていない。電子工学科・電子制御工学科→知能エレクトロニクス工学科は消去法による推定。
// 2017年の総合工学科Ⅱ類（ロボティクス・マテリアル環境・機械・エネルギー）は機械システム・電気システムの2学科と1対1に対応しない。
//   2025年のコース改組（電気電子・マテリアル・機械システム・情報と創造）で名称上の対応ができたので、successor の course はそちらを指している。
// 学科色: 公式の学校概要PDFに「Ⅰ類」「Ⅱ類」「Ⅲ類」の色指定はあるが具体的な色値は確認できなかったので書いていない。
// 学校紹介: 英語名・歴代校長・学生数・学生寮・同窓会は公式サイトと公式「学校概要2026」で確認。校訓は公式サイトに見当たらないので書いていない。
//   英略称 SNCT は公式「高専制度創設50周年記念誌」の寄稿文中の "Sendai National College of Technology (SNCT)" と公式ドメイン sendai-nct.ac.jp による。
//   宮城高専の英略称（Wikipedia では MNCT）は公式資料で確認できなかったので書いていない。
window.KOSEN_SCHOOLS = window.KOSEN_SCHOOLS || {};
window.KOSEN_SCHOOLS.sendai = {
  id: "sendai",
  name: "仙台高等専門学校",
  short: "仙台高専",
  type: "国立",
  pref: "宮城県",
  founded: 1963,
  formerNames: [
    { name: "宮城工業高等専門学校", short: "宮城高専", from: 1963, to: 2009 },
    { name: "仙台電波工業高等専門学校", short: "仙台電波高専", from: 1971, to: 2009 }
  ],
  nameEn: "National Institute of Technology (KOSEN), Sendai College",
  nameEnFormer: "Sendai National College of Technology",
  // 旧校の英語名。仙台電波高専の英語名は統合後の仙台高専と同じ "Sendai National College of Technology"（公式英語サイト「History」）
  nameEnFormerSchools: [
    { school: "宮城高専", nameEn: "Miyagi National College of Technology" },
    { school: "仙台電波高専", nameEn: "Sendai National College of Technology", abbrEn: "SNCT" }
  ],
  abbrEn: "SNCT",
  // 歴代校長は公式「学校概要2026」p.12「歴代校長・名誉教授」（令和8年5月1日現在）。氏名の漢字も同資料のまま（斉藤、髙橋、惠介）
  principals: [
    { name: "宮城光信", from: "2009-10", to: "2010-03" },
    { name: "内田龍男", from: "2010-04", to: "2016-03" },
    { name: "福村裕史", from: "2016-04", to: "2021-03" },
    { name: "澤田惠介", from: "2021-04", to: "2025-03" },
    { name: "橋爪秀利", from: "2025-04", to: null },
    // 旧 宮城工業高等専門学校（初代は昭和38年4月1日の1日のみ）
    { name: "黒川利雄", from: "1963-04", to: "1963-04", school: "宮城高専" },
    { name: "鈴木廉三九", from: "1963-04", to: "1976-04", school: "宮城高専" },
    { name: "河上房義", from: "1976-04", to: "1983-04", school: "宮城高専" },
    { name: "山口格", from: "1983-04", to: "1989-03", school: "宮城高専" },
    { name: "矢澤彬", from: "1989-04", to: "1995-03", school: "宮城高専" },
    { name: "斉藤正三郎", from: "1995-04", to: "2000-03", school: "宮城高専" },
    { name: "四ツ柳隆夫", from: "2000-04", to: "2007-03", school: "宮城高専" },
    { name: "宮城光信", from: "2007-04", to: "2009-09", school: "宮城高専" },
    // 旧 仙台電波工業高等専門学校（1971年の高専化以降）
    { name: "角川正", from: "1971-04", to: "1974-12", school: "仙台電波高専" },
    { name: "平原榮治", from: "1975-04", to: "1983-03", school: "仙台電波高専" },
    { name: "髙橋正", from: "1983-04", to: "1990-03", school: "仙台電波高専" },
    { name: "山田竹實", from: "1990-04", to: "1997-03", school: "仙台電波高専" },
    { name: "渡辺英夫", from: "1997-04", to: "2005-03", school: "仙台電波高専" },
    { name: "宮城光信", from: "2005-04", to: "2009-09", school: "仙台電波高専" }
  ],
  principalsAsOf: "2026-12",
  students: { total: 1422, female: 303, asOf: "2026-05-01" },   // 総合工学科（本科）計。公式「学校概要2026」p.49「学生の定員及び現員」
  dorms: ["萩花寮（名取）", "松韻寮（広瀬）"],
  alumni: [
    { name: "仙台高専同窓会", url: "https://www.sendai-nct.ac.jp/supporter/association/alumni/" },
    { name: "萩朋会（仙台高専同窓会名取キャンパス総支部）", url: "https://www.sendai-nct.ac.jp/natori/dousou/", school: "宮城高専" },
    { name: "松韻会（仙台高専同窓会広瀬キャンパス総支部）", url: "http://snct-dosokai.jp/", school: "仙台電波高専" }
  ],
  // 企業協力会。平成22年5月に 産業技術振興会（名取・旧宮城高専）と 産学連携テクノネット仙台（広瀬・旧仙台電波高専）が統合（公式サイト「産学連携振興会」）
  supporters: { name: "仙台高等専門学校産学連携振興会", url: "https://www.sendai-nct.ac.jp/natori/shinkoukai/" },
  links: [
    { label: "公式サイト", url: "https://www.sendai-nct.ac.jp/" },
    { label: "沿革", url: "https://www.sendai-nct.ac.jp/college/history/" },
    { label: "教職員一覧", url: "https://www.sendai-nct.ac.jp/college/staff/" },
    { label: "学科・専攻科", url: "https://www.sendai-nct.ac.jp/department/" }
  ],
  sources: [
    { label: "仙台高等専門学校 沿革（公式サイト）", url: "https://www.sendai-nct.ac.jp/college/history/" },
    { label: "仙台高等専門学校 学科・専攻科（公式サイト）", url: "https://www.sendai-nct.ac.jp/department/" },
    { label: "仙台高等専門学校 自己評価書（令和5年6月、NIAD）", url: "https://www.niad.ac.jp/storage/006/202403/no6_1_3_jiko_sendai_k_202403.pdf" },
    { label: "Wikipedia 宮城工業高等専門学校", url: "https://ja.wikipedia.org/wiki/%E5%AE%AE%E5%9F%8E%E5%B7%A5%E6%A5%AD%E9%AB%98%E7%AD%89%E5%B0%82%E9%96%80%E5%AD%A6%E6%A0%A1" },
    { label: "Wikipedia 仙台電波工業高等専門学校", url: "https://ja.wikipedia.org/wiki/%E4%BB%99%E5%8F%B0%E9%9B%BB%E6%B3%A2%E5%B7%A5%E6%A5%AD%E9%AB%98%E7%AD%89%E5%B0%82%E9%96%80%E5%AD%A6%E6%A0%A1" },
    { label: "仙台高等専門学校 学校概要2026（公式サイト、歴代校長・学生数・学生寮）", url: "https://www.sendai-nct.ac.jp/wp/wp-content/uploads/2026/07/sendaikosen_gaiyo2026_low-size.pdf" },
    { label: "仙台高等専門学校 校長からの挨拶（公式サイト）", url: "https://www.sendai-nct.ac.jp/college/greeting/" },
    { label: "仙台高等専門学校 Message from the President（公式英語サイト、現在の英語名）", url: "https://www.sendai-nct.ac.jp/english/college/message/" },
    { label: "仙台高等専門学校 History（公式英語サイト、旧校・統合後の英語名）", url: "https://www.sendai-nct.ac.jp/english/college/history/" },
    { label: "仙台高等専門学校 高専制度創設50周年記念誌（公式サイト、英略称 SNCT）", url: "https://www.sendai-nct.ac.jp/wp/wp-content/uploads/2018/03/112_05_01_50kinenshi.pdf" },
    { label: "仙台高等専門学校 同窓会（公式サイト）", url: "https://www.sendai-nct.ac.jp/supporter/association/alumni/" },
    { label: "萩朋会ホームページ（仙台高専同窓会名取キャンパス総支部）", url: "https://www.sendai-nct.ac.jp/natori/dousou/" },
    { label: "松韻会ホームページ（仙台高専同窓会広瀬キャンパス総支部）", url: "http://snct-dosokai.jp/" },
    { label: "仙台高等専門学校 教員紹介（公式サイト）", url: "https://www.sendai-nct.ac.jp/college/staff/" },
    { label: "仙台高等専門学校 産学連携振興会（公式サイト）", url: "https://www.sendai-nct.ac.jp/collaborate/industry-academia/" },
    { label: "仙台高等専門学校 産学連携振興会 ホームページ", url: "https://www.sendai-nct.ac.jp/natori/shinkoukai/" }
  ],
  lineages: [
    // ---- 旧 宮城工業高等専門学校（名取） ----
    {
      id: "NM", label: "機械系（名取）",
      names: [
        { slug: "kikai", name: "機械工学科", from: 1963, to: 2009 }
      ],
      successor: { lineage: "MS" }
    },
    {
      id: "NE", label: "電気系（名取）",
      names: [
        { slug: "denki", name: "電気工学科", from: 1963, to: 2009 }
      ],
      successor: { lineage: "ES" }
    },
    {
      id: "NA", label: "建築系（名取）",
      names: [
        { slug: "kenchiku", name: "建築学科", from: 1963, to: 2009 }
      ],
      successor: { lineage: "AD" }
    },
    {
      id: "NK", label: "材料系（名取）",
      names: [
        { slug: "kinzoku", name: "金属工学科", from: 1968, to: 1985 },
        { slug: "zairyo", name: "材料工学科", from: 1986, to: 2009, change: "改組" }
      ],
      successor: { lineage: "ME" }
    },
    {
      id: "ND", label: "情報デザイン系（名取）",
      names: [
        { slug: "johodesign", name: "情報デザイン学科", from: 1993, to: 2009 }
      ]
    },
    // ---- 旧 仙台電波工業高等専門学校（広瀬） ----
    {
      id: "HT", label: "通信系（広瀬）",
      names: [
        { slug: "dempatsushin", name: "電波通信学科", from: 1971, to: 1988 },
        { slug: "johotsushin", name: "情報通信工学科", from: 1989, to: 2009, change: "改称" }
      ],
      successor: { lineage: "IN" }
    },
    {
      id: "HE", label: "電子系（広瀬）",
      names: [
        { slug: "denshi", name: "電子工学科", from: 1977, to: 2009 }
      ],
      successor: { lineage: "KE" }
    },
    {
      id: "HJ", label: "情報系（広瀬）",
      names: [
        { slug: "joho", name: "情報工学科", from: 1978, to: 2009 }
      ],
      successor: { lineage: "IS" }
    },
    {
      id: "HC", label: "電子制御系（広瀬）",
      names: [
        { slug: "denshiseigyo", name: "電子制御工学科", from: 1985, to: 2009 }
      ],
      successor: { lineage: "KE" }
    },
    // ---- 仙台高等専門学校 2010〜2016年度入学の7学科 ----
    {
      id: "MS", label: "機械システム系（名取）",
      names: [
        { slug: "kikaisystem", name: "機械システム工学科", from: 2010, to: 2016, change: "改組" }
      ],
      predecessors: ["NM"],
      successor: { lineage: "S", course: "kikaisystem" }
    },
    {
      id: "ES", label: "電気システム系（名取）",
      names: [
        { slug: "denkisystem", name: "電気システム工学科", from: 2010, to: 2016, change: "改組" }
      ],
      predecessors: ["NE"],
      successor: { lineage: "S", course: "denkidenshi" }
    },
    {
      id: "ME", label: "マテリアル環境系（名取）",
      names: [
        { slug: "materialkankyo", name: "マテリアル環境工学科", from: 2010, to: 2016, change: "改組" }
      ],
      predecessors: ["NK"],
      successor: { lineage: "S", course: "material" }
    },
    {
      id: "AD", label: "建築デザイン系（名取）",
      names: [
        { slug: "kenchikudesign", name: "建築デザイン学科", from: 2010, to: 2016, change: "改組" }
      ],
      predecessors: ["NA"],
      successor: { lineage: "S", course: "kenchikudesign" }
    },
    {
      id: "KE", label: "知能エレクトロニクス系（広瀬）",
      names: [
        { slug: "chinoelectronics", name: "知能エレクトロニクス工学科", from: 2010, to: 2016, change: "改組" }
      ],
      predecessors: ["HE", "HC"],
      successor: { lineage: "S", course: "chinoelectronics" }
    },
    {
      id: "IS", label: "情報システム系（広瀬）",
      names: [
        { slug: "johosystem", name: "情報システム工学科", from: 2010, to: 2016, change: "改組" }
      ],
      predecessors: ["HJ"],
      successor: { lineage: "S", course: "johosystem" }
    },
    {
      id: "IN", label: "情報ネットワーク系（広瀬）",
      names: [
        { slug: "johonetwork", name: "情報ネットワーク工学科", from: 2010, to: 2016, change: "改組" }
      ],
      predecessors: ["HT"],
      successor: { lineage: "S", course: "johotsushin" }
    },
    // ---- 2017年度入学〜 総合工学科（1学科、類・コース制） ----
    {
      id: "S", label: "総合工学系",
      names: [
        { slug: "sogo", name: "総合工学科", from: 2017, to: null, change: "改組" }
      ],
      predecessors: ["MS", "ES", "ME", "AD", "KE", "IS", "IN"],
      // campus: 所属キャンパス。from/to はコースの設置・終了（入学年度）。無印は2017年から現存
      courses: [
        // Ⅰ類（広瀬）
        { slug: "johosystem", name: "情報システムコース", lineage: "IS", campus: "広瀬", group: "Ⅰ類" },
        { slug: "johotsushin", name: "情報通信コース", lineage: "IN", campus: "広瀬", group: "Ⅰ類" },
        { slug: "chinoelectronics", name: "知能エレクトロニクスコース", lineage: "KE", campus: "広瀬", group: "Ⅰ類" },
        // Ⅱ類（名取） 2017〜2024年度入学
        { slug: "robotics", name: "ロボティクスコース", campus: "名取", group: "Ⅱ類", from: 2017, to: 2024 },
        { slug: "materialkankyo", name: "マテリアル環境コース", lineage: "ME", campus: "名取", group: "Ⅱ類", from: 2017, to: 2024 },
        { slug: "kikaienergy", name: "機械・エネルギーコース", campus: "名取", group: "Ⅱ類", from: 2017, to: 2024 },
        // Ⅱ類（名取） 2025年度入学〜（令和7年4月コース改組）
        { slug: "denkidenshi", name: "電気電子コース", lineage: "ES", campus: "名取", group: "Ⅱ類", from: 2025 },
        { slug: "material", name: "マテリアルコース", lineage: "ME", campus: "名取", group: "Ⅱ類", from: 2025 },
        { slug: "kikaisystem", name: "機械システムコース", lineage: "MS", campus: "名取", group: "Ⅱ類", from: 2025 },
        { slug: "johosozo", name: "情報と創造コース", campus: "名取", group: "Ⅱ類", from: 2025 },
        // Ⅲ類（名取）
        { slug: "kenchikudesign", name: "建築デザインコース", lineage: "AD", campus: "名取", group: "Ⅲ類" },
        // Ⅰ〜Ⅲ類共通（4年次から）
        { slug: "oyokagaku", name: "応用科学コース", group: "Ⅰ〜Ⅲ類共通" }
      ]
    }
  ]
};
