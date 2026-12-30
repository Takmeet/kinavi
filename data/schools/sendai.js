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
  links: [
    { label: "公式サイト", url: "https://www.sendai-nct.ac.jp/" },
    { label: "沿革", url: "https://www.sendai-nct.ac.jp/college/history/" },
    { label: "学科・専攻科", url: "https://www.sendai-nct.ac.jp/department/" }
  ],
  sources: [
    { label: "仙台高等専門学校 沿革（公式サイト）", url: "https://www.sendai-nct.ac.jp/college/history/" },
    { label: "仙台高等専門学校 学科・専攻科（公式サイト）", url: "https://www.sendai-nct.ac.jp/department/" },
    { label: "仙台高等専門学校 自己評価書（令和5年6月、NIAD）", url: "https://www.niad.ac.jp/storage/006/202403/no6_1_3_jiko_sendai_k_202403.pdf" },
    { label: "Wikipedia 宮城工業高等専門学校", url: "https://ja.wikipedia.org/wiki/%E5%AE%AE%E5%9F%8E%E5%B7%A5%E6%A5%AD%E9%AB%98%E7%AD%89%E5%B0%82%E9%96%80%E5%AD%A6%E6%A0%A1" },
    { label: "Wikipedia 仙台電波工業高等専門学校", url: "https://ja.wikipedia.org/wiki/%E4%BB%99%E5%8F%B0%E9%9B%BB%E6%B3%A2%E5%B7%A5%E6%A5%AD%E9%AB%98%E7%AD%89%E5%B0%82%E9%96%80%E5%AD%A6%E6%A0%A1" }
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
