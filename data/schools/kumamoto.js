// 熊本高等専門学校 学科変遷データ（旧 熊本電波工業高等専門学校 + 旧 八代工業高等専門学校）
// 出典:
//   熊本高専 公式サイト「沿革」 https://kumamoto-nct.ac.jp/general/history/
//     （1971年 熊本電波工業高専に改称、1974年 八代工業高専設置、2009年10月1日 熊本高専設置、2010年4月 新設学科に一期生入学）
//   熊本高専 学則（令和8年度改組版・公式サイト掲載）https://kumamoto-nct.ac.jp/wp/wp-content/uploads/2025/06/R8kaiso_2-3_gakusoku.pdf
//     （現行6学科名と定員。附則に統合時の旧8学科名: 情報通信工学科・電子工学科・電子制御工学科・情報工学科・
//       機械電気工学科・情報電子工学科・土木建築工学科・生物工学科）
//   熊本高専 自己評価書 平成29年（NIAD掲載）: 2009年設置時の6学科名（情報通信エレクトロニクス・制御情報システム・人間情報システム・
//       機械知能システム・建築社会デザイン・生物化学システム）
//   熊本電波工業高専 自己評価書 平成18年（NIAD掲載）: 昭和46年 電波通信学科2クラスで開校、昭和52年 1クラスを電子工学科に改組、
//       昭和54年 情報工学科増設、昭和63年 電子制御工学科増設、平成元年 電波通信学科→情報通信工学科（名称変更）
//   八代工業高専 自己評価書 平成18年（NIAD掲載）: 昭和49年 機械電気工学科・情報電子工学科・土木建築工学科で設置、平成元年 生物工学科設置
//   文部科学省 令和8年度 高等専門学校の学科設置・定員変更一覧: 熊本キャンパス旧3学科は令和8年4月募集停止、
//       電子情報通信工学科・知能制御情報工学科・情報工学科（各43名）を令和8年度設置
//
// 旧2校の学科年は公式サイトの沿革ページには載っておらず、各校が作成した自己評価書（学校の公式文書）で確認した。
// founded: 熊本電波工業高専として高専になった1971年（最初の高専入学年）。前身の熊本無線電信講習所（1943年）・熊本電波高等学校（1949年）は
//   高専ではないので含めない。
// 統合: 2009年10月1日に熊本高専設置。新学科の一期生は2010年4月入学なので、旧学科は to: 2009、新学科は from: 2010。
// 推定している点（公式に新旧学科の対応表がないため、名称から対応させた。年は確認済み）:
//   2010年 熊本キャンパス: 情報通信工学科・電子工学科→情報通信エレクトロニクス工学科、電子制御工学科→制御情報システム工学科、
//     情報工学科→人間情報システム工学科。八代キャンパス: 機械電気工学科→機械知能システム工学科（情報電子工学科は名前の合う行き先がないので successor なし）、
//     土木建築工学科→建築社会デザイン工学科、生物工学科→生物化学システム工学科。
//   2026年 熊本キャンパス: 情報通信エレクトロニクス工学科→電子情報通信工学科、制御情報システム工学科→知能制御情報工学科、
//     人間情報システム工学科→情報工学科。
// 学科色: 公式に定めたものは確認できなかったので書いていない。
// 学校紹介の出典（2026-12-31 調査）:
//   nameEn: 公式サイトフッター・「熊本高専 概要 2026」表紙（National Institute of Technology (KOSEN), Kumamoto College）
//   nameEnFormerSchools: 2009年統合（機構化後）の設立なので統合後の学校としての旧英語名は無い。旧2校の英語名は公式英語ページ
//     Message from President の "Kumamoto National College of Technology"（熊本電波高専）/ "Yatsushiro National College of Technology"（八代高専）
//   abbrEn: 統合後の学校としての英略称は無い。旧 熊本電波高専の "KNCT" は公式サイトの旧ファイル名（H22-knct-handbook）と
//     熊本電波同窓会サイトの URL（knct-ob）に使われているだけで文章中の表記例が無いので、nameEnFormerSchools に verified: false 付きで入れた
//   motto: 校訓は公式サイト・学校要覧に無い（「やってみよう」が未来をつくる はキャッチフレーズ）ので書かない
//   principals: 歴代は高専機構「高等専門学校50年の歩み」付属資料「歴代校長一覧」（熊本電波・八代・熊本の在職期間年月日）。
//     統合後は 宮川英明（公式サイトが「初代校長」と明記）→ 長谷川勉（運営諮問会議報告書 平成25〜29年度に「熊本高等専門学校長 長谷川勉」。
//     就任月は researchmap・週刊経済 2013年5月の記事）→ 荒木啓二郎（概要2019・2021、運営諮問会議報告書 平成30年度。就任月は Wikipedia 等）
//     → 髙松洋（令和8年度改組 教員名簿: 令和4年4月〜令和8年3月）→ 林健司（校長挨拶、第17回入学式告示「今年度から着任」）
//   students: 公式サイト「学生数」2025年5月1日現在の本科現員（留学生を含む）
//   dorms: 公式サイト「学生寮」。八代の女子寮は同ページで「タ葉寮」（カタカナのタ）と表記されているが、概要2026の施設一覧では「夕葉寮」なので夕葉寮とした
//   alumni: 旧校（キャンパス）ごとに2つ。公式サイト「同窓会」リンク集と各会サイトの表記: 熊本電波同窓会（熊本キャンパス同窓会）、
//     楷友会（熊本高等専門学校八代キャンパス同窓会、会則第1条）
//   supporters: 熊本高専地域連携振興会（2018年12月設立、会員約110社。公式サイト「転職・Uターン就職」ページと振興会サイト arcp.kumamoto-nct.ac.jp）
window.KOSEN_SCHOOLS = window.KOSEN_SCHOOLS || {};
window.KOSEN_SCHOOLS.kumamoto = {
  id: "kumamoto",
  name: "熊本高等専門学校",
  short: "熊本高専",
  type: "国立",
  pref: "熊本県",
  founded: 1971,
  formerNames: [
    { name: "熊本電波工業高等専門学校", short: "熊本電波高専", from: 1971, to: 2009 },
    { name: "八代工業高等専門学校", short: "八代高専", from: 1974, to: 2009 }
  ],
  nameEn: "National Institute of Technology (KOSEN), Kumamoto College",
  // 旧2校の英語名（公式英語ページ Message from President）。統合後の学校としての旧英語名・英略称は無い
  nameEnFormerSchools: [
    { school: "熊本電波高専", nameEn: "Kumamoto National College of Technology", abbrEn: "KNCT", verified: false },   // KNCT は公式サイトの旧ファイル名（H22-knct-handbook）と熊本電波同窓会サイトの URL（/knct-ob）に使われているだけで、文章中の表記例は未確認
    { school: "八代高専", nameEn: "Yatsushiro National College of Technology" }
  ],
  // 歴代校長。統合後（熊本高専）と旧2校。from/to は "YYYY-MM"、to が null なら現職
  principals: [
    { name: "宮川英明", from: "2009-10", to: "2013-03" },
    { name: "長谷川勉", from: "2013-04", to: "2018-03" },
    { name: "荒木啓二郎", from: "2018-04", to: "2022-03" },
    { name: "髙松洋", from: "2022-04", to: "2026-03" },
    { name: "林健司", from: "2026-04", to: null },
    { name: "福井武弘", from: "1971-04", to: "1980-04", school: "熊本電波高専" },
    { name: "岡田正秀", from: "1980-04", to: "1987-03", school: "熊本電波高専" },
    { name: "中村勝吾", from: "1987-04", to: "1994-03", school: "熊本電波高専" },
    { name: "上野文男", from: "1994-04", to: "2001-03", school: "熊本電波高専" },
    { name: "江端正直", from: "2001-04", to: "2009-03", school: "熊本電波高専" },
    { name: "宮川英明", from: "2009-04", to: "2009-09", school: "熊本電波高専" },
    { name: "清田堅吉", from: "1974-06", to: "1983-04", school: "八代高専" },
    { name: "井上正康", from: "1983-04", to: "1990-03", school: "八代高専" },
    { name: "小林朝人", from: "1990-04", to: "1998-03", school: "八代高専" },
    { name: "佐藤泰生", from: "1998-04", to: "2005-03", school: "八代高専" },
    { name: "宮川英明", from: "2005-04", to: "2009-09", school: "八代高専" }
  ],
  principalsAsOf: "2026-12",
  students: { total: 1294, female: 366, asOf: "2025-05-01" },   // 本科現員（留学生を含む）。専攻科110名は含めない
  dorms: ["明和寮", "八龍寮", "夕葉寮"],   // 明和寮=熊本キャンパス、八龍寮（男子）・夕葉寮（女子）=八代キャンパス
  // 同窓会は旧校（キャンパス）ごと。公式サイトの同窓会リンク集 https://kumamoto-nct.ac.jp/alum/link-alum/
  alumni: [
    { school: "熊本電波高専", name: "熊本電波同窓会", url: "https://web-dousoukai.com/knct-ob" },
    { school: "八代高専", name: "楷友会", url: "https://after5.y.kumamoto-nct.ac.jp/" }
  ],
  supporters: { name: "熊本高専地域連携振興会", url: "https://arcp.kumamoto-nct.ac.jp/" },
  links: [
    { label: "公式サイト", url: "https://kumamoto-nct.ac.jp/" },
    { label: "沿革", url: "https://kumamoto-nct.ac.jp/general/history/" },
    { label: "学校概要", url: "https://kumamoto-nct.ac.jp/general/" },
    { label: "教職員一覧", url: "https://kumamoto-nct.ac.jp/staff/" }
  ],
  sources: [
    { label: "熊本高等専門学校 沿革（公式サイト）", url: "https://kumamoto-nct.ac.jp/general/history/" },
    { label: "熊本高等専門学校 学則（令和8年度改組版）", url: "https://kumamoto-nct.ac.jp/wp/wp-content/uploads/2025/06/R8kaiso_2-3_gakusoku.pdf" },
    { label: "熊本高等専門学校 自己評価書（平成29年3月・NIAD）", url: "https://www.niad.ac.jp/sub_hyouka/ninsyou/hyoukahou201703/kousen/no6_1_3_jiko_kumamoto_k201703.pdf" },
    { label: "熊本電波工業高等専門学校 自己評価書（平成18年6月・NIAD）", url: "https://www.niad.ac.jp/sub_hyouka/ninsyou/hyoukahou200703/kousen/jiko_kumamotokousen.pdf" },
    { label: "八代工業高等専門学校 自己評価書（平成18年・NIAD）", url: "https://www.niad.ac.jp/sub_hyouka/ninsyou/hyoukahou200703/kousen/jiko_yatsushirokousen.pdf" },
    { label: "文部科学省 令和8年度 高等専門学校 学科設置・定員変更一覧", url: "https://www.mext.go.jp/content/20250408-mxt_koutou02-000041598_03.pdf" },
    { label: "熊本高等専門学校 公式サイト トップ（現行学科名）", url: "https://kumamoto-nct.ac.jp/" },
    { label: "熊本高専 校長挨拶（公式サイト）", url: "https://kumamoto-nct.ac.jp/general/greeting/" },
    { label: "熊本高専 学生数（公式サイト）", url: "https://kumamoto-nct.ac.jp/general/data/" },
    { label: "熊本高専 学生寮（公式サイト）", url: "https://kumamoto-nct.ac.jp/life/dormitory/" },
    { label: "熊本高専 英語ページ Message from President（旧校英語名）", url: "https://kumamoto-nct.ac.jp/en/general/president/" },
    { label: "熊本高専 概要 2026（PDF）", url: "https://kumamoto-nct.ac.jp/wp/wp-content/uploads/2026/11/nit-kumamoto-gaiyo2026.pdf" },
    { label: "高専機構 高等専門学校50年の歩み 付属資料（歴代校長一覧）", url: "https://www.kosen-k.go.jp/assets/pdf/about/50th/index/50nenshi_05.pdf" },
    { label: "熊本高専 運営諮問会議報告書（平成25年度〜、校長名の確認）", url: "https://kumamoto-nct.ac.jp/openinfo/unei/" },
    { label: "熊本高専 令和8年度改組 教員名簿（校長 髙松洋 令和4年4月〜令和8年3月）", url: "https://kumamoto-nct.ac.jp/wp/wp-content/uploads/2025/06/R8kaiso_1-1-6_kyoin-meibo.pdf" },
    { label: "熊本高専 活動報告 宮川英明名誉教授（初代校長）", url: "https://kumamoto-nct.ac.jp/update/2022/06/20220609a/" },
    { label: "熊本高専 第17回入学式（林健司校長 着任）", url: "https://kumamoto-nct.ac.jp/activity-report/2026/04/20260410a/" },
    { label: "熊本電波同窓会（熊本キャンパス同窓会）", url: "https://web-dousoukai.com/knct-ob" },
    { label: "楷友会（熊本高専八代キャンパス同窓会）", url: "https://after5.y.kumamoto-nct.ac.jp/" },
    { label: "Wikipedia 荒木啓二郎（校長就任月の参考）", url: "https://ja.wikipedia.org/wiki/%E8%8D%92%E6%9C%A8%E5%95%93%E4%BA%8C%E9%83%8E" },
    { label: "熊本高専地域連携振興会（公式サイト）", url: "https://arcp.kumamoto-nct.ac.jp/" },
    { label: "熊本高専 転職・Uターン就職（地域連携振興会の案内）", url: "https://kumamoto-nct.ac.jp/jobchanging/" }
  ],
  lineages: [
    // ---- 熊本キャンパス（旧 熊本電波工業高専） ----
    {
      id: "T", label: "情報通信系（熊本）",
      names: [
        { slug: "denpatsushin", name: "電波通信学科", from: 1971, to: 1988 },
        { slug: "johotsushin", name: "情報通信工学科", from: 1989, to: 2009, change: "改称" },
        { slug: "johotsushinelectronics", name: "情報通信エレクトロニクス工学科", from: 2010, to: 2025, change: "改組" },
        { slug: "denshijohotsushin", name: "電子情報通信工学科", from: 2026, to: null, change: "改組" }
      ],
      predecessors: ["D"]
    },
    {
      id: "D", label: "電子系（熊本）",
      names: [
        { slug: "denshi", name: "電子工学科", from: 1977, to: 2009 }
      ],
      // 2010年の統合で情報通信エレクトロニクス工学科に（名称からの推定）
      successor: { lineage: "T" }
    },
    {
      id: "S", label: "制御情報系（熊本）",
      names: [
        { slug: "denshiseigyo", name: "電子制御工学科", from: 1988, to: 2009 },
        { slug: "seigyojohosystem", name: "制御情報システム工学科", from: 2010, to: 2025, change: "改組" },
        { slug: "chinoseigyojoho", name: "知能制御情報工学科", from: 2026, to: null, change: "改組" }
      ]
    },
    {
      id: "J", label: "情報系（熊本）",
      names: [
        { slug: "joho", name: "情報工学科", from: 1979, to: 2009 },
        { slug: "ningenjohosystem", name: "人間情報システム工学科", from: 2010, to: 2025, change: "改組" },
        { slug: "johokogaku", name: "情報工学科", from: 2026, to: null, change: "改組" }
      ]
    },
    // ---- 八代キャンパス（旧 八代工業高専） ----
    {
      id: "M", label: "機械電気系（八代）",
      names: [
        { slug: "kikaidenki", name: "機械電気工学科", from: 1974, to: 2009 },
        { slug: "kikaichinosystem", name: "機械知能システム工学科", from: 2010, to: null, change: "改組" }
      ],
      predecessors: ["I"]
    },
    {
      id: "I", label: "情報電子系（八代）",
      names: [
        { slug: "johodenshi", name: "情報電子工学科", from: 1974, to: 2009 }
      ],
      // 2010年の統合先は名前の合う学科がないので successor を付けていない
    },
    {
      id: "Z", label: "土木建築系（八代）",
      names: [
        { slug: "dobokukenchiku", name: "土木建築工学科", from: 1974, to: 2009 },
        { slug: "kenchikushakaidesign", name: "建築社会デザイン工学科", from: 2010, to: null, change: "改組" }
      ]
    },
    {
      id: "B", label: "生物系（八代）",
      names: [
        { slug: "seibutsu", name: "生物工学科", from: 1989, to: 2009 },
        { slug: "seibutsukagakusystem", name: "生物化学システム工学科", from: 2010, to: null, change: "改組" }
      ]
    }
  ]
};
