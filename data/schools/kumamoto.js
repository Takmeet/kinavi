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
//     情報工学科→人間情報システム工学科。八代キャンパス: 機械電気工学科・情報電子工学科→機械知能システム工学科、
//     土木建築工学科→建築社会デザイン工学科、生物工学科→生物化学システム工学科。
//   2026年 熊本キャンパス: 情報通信エレクトロニクス工学科→電子情報通信工学科、制御情報システム工学科→知能制御情報工学科、
//     人間情報システム工学科→情報工学科。
// 学科色: 公式に定めたものは確認できなかったので書いていない。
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
  links: [
    { label: "公式サイト", url: "https://kumamoto-nct.ac.jp/" },
    { label: "沿革", url: "https://kumamoto-nct.ac.jp/general/history/" },
    { label: "学校概要", url: "https://kumamoto-nct.ac.jp/general/" }
  ],
  sources: [
    { label: "熊本高等専門学校 沿革（公式サイト）", url: "https://kumamoto-nct.ac.jp/general/history/" },
    { label: "熊本高等専門学校 学則（令和8年度改組版）", url: "https://kumamoto-nct.ac.jp/wp/wp-content/uploads/2025/06/R8kaiso_2-3_gakusoku.pdf" },
    { label: "熊本高等専門学校 自己評価書（平成29年3月・NIAD）", url: "https://www.niad.ac.jp/sub_hyouka/ninsyou/hyoukahou201703/kousen/no6_1_3_jiko_kumamoto_k201703.pdf" },
    { label: "熊本電波工業高等専門学校 自己評価書（平成18年6月・NIAD）", url: "https://www.niad.ac.jp/sub_hyouka/ninsyou/hyoukahou200703/kousen/jiko_kumamotokousen.pdf" },
    { label: "八代工業高等専門学校 自己評価書（平成18年・NIAD）", url: "https://www.niad.ac.jp/sub_hyouka/ninsyou/hyoukahou200703/kousen/jiko_yatsushirokousen.pdf" },
    { label: "文部科学省 令和8年度 高等専門学校 学科設置・定員変更一覧", url: "https://www.mext.go.jp/content/20250408-mxt_koutou02-000041598_03.pdf" },
    { label: "熊本高等専門学校 公式サイト トップ（現行学科名）", url: "https://kumamoto-nct.ac.jp/" }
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
      // 2010年の統合で機械知能システム工学科に（名称からの推定）
      successor: { lineage: "M" }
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
