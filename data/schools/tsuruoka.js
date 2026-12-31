// 鶴岡工業高等専門学校 学科変遷データ
// 出典: 鶴岡高専 公式サイト「沿革」 https://www.tsuruoka-nct.ac.jp/annai/enkaku/
//       鶴岡高専 公式サイト「創造工学科」 https://www.tsuruoka-nct.ac.jp/gakka/souzou/
//
// 年はすべて公式沿革で確認（すべて4月1日付）。
// 制御情報工学科は平成2年に機械工学科2学級のうち1学級を改組して設置されたもの。別系統として扱う。
// 平成5年の物質工学科は公式沿革に「物質工学科（物質・生物コース）」とあるが、コース名の正確な区切りが読み取れないため courses には入れていない。
// 創造工学科の4コース（機械・電気・電子・情報・化学・生物）は平成27年の設置時から。デジタルデザインコースは令和7年（2025年）入学生から。
// コースと旧学科の対応は公式に明記がなく、名称から対応づけた。
// 学科色は公式に確認できなかったので書いていない。
window.KOSEN_SCHOOLS = window.KOSEN_SCHOOLS || {};
window.KOSEN_SCHOOLS.tsuruoka = {
  id: "tsuruoka",
  name: "鶴岡工業高等専門学校",
  short: "鶴岡高専",
  type: "国立",
  pref: "山形県",
  founded: 1963,
  nameEn: "National Institute of Technology, Tsuruoka College",   // 公式英語ページ（/en/）のヘッダー・コピーライト表記。「(KOSEN)」は付かない
  nameEnFormer: "Tsuruoka National College of Technology",       // 公式「創立50周年記念事業」サイトのコピーライト表記、高専機構 研究シーズ集（research.kosen-k.go.jp）の所属表記
  abbrEn: "TNCT",   // 公式サイトのファイル名・テーマ名での使用のみ確認（ロゴ画像 "tnct_logo.jpg"、英語版テーマ "tncten"、50周年サイト "tnct50th"、国際交流室 "tnct-kokusai"）。本文中の使用は未確認
  motto: "理魂工才・自学自習",   // 公式「校長のメッセージ」に「理魂工才・自学自習」という校訓のもと、とある
  // 歴代校長。第1〜12代は公式「沿革」の就任記事（就任日）から。to は後任の就任月の前月
  principals: [
    { name: "林茂助", from: "1963-04", to: "1971-03" },
    { name: "斎藤信義", from: "1971-04", to: "1976-09" },
    { name: "渡会正三", from: "1976-10", to: "1982-03" },
    { name: "染野檀", from: "1982-04", to: "1986-03" },
    { name: "清水二郎", from: "1986-04", to: "1993-03" },
    { name: "阿部光雄", from: "1993-04", to: "2000-03" },
    { name: "野中勉", from: "2000-04", to: "2006-03" },
    { name: "横山正明", from: "2006-04", to: "2011-03" },
    { name: "加藤靖", from: "2011-04", to: "2016-03" },
    { name: "髙橋幸司", from: "2016-04", to: "2021-03" },
    { name: "森政之", from: "2021-04", to: "2023-03" },
    { name: "太田道也", from: "2023-04", to: "2025-08" },   // 2025年8月21日に在任中に逝去（公式お知らせ）。以後2026年3月まで宍戸道明が校長事務代理
    { name: "長谷川章", from: "2026-04", to: null }        // 第13代。公式「学校総覧2026」沿革、令和8年度入学式のお知らせ
  ],
  principalsAsOf: "2026-12",
  students: { total: 777, female: 172, asOf: "2026-05-01" },   // 本科（創造工学科）計。公式「学生数及び入学者数」令和8年5月1日現在
  dorms: ["鶴鳴寮"],
  alumni: { name: "鶴岡高専同窓会「峰友会」", url: "https://note.com/hoyou" },   // 公式「卒業生の皆様へ」からのリンク先
  supporters: { name: "鶴岡高専技術振興会" },   // 鶴岡市・鶴岡高専等で構成する産学官連携の会（会長は鶴岡市長）。専用ページは公式サイト内にも独自サイトも見つからず url なし
  links: [
    { label: "公式サイト", url: "https://www.tsuruoka-nct.ac.jp/" },
    { label: "沿革", url: "https://www.tsuruoka-nct.ac.jp/annai/enkaku/" },
    { label: "創造工学科", url: "https://www.tsuruoka-nct.ac.jp/gakka/souzou/" },
    { label: "教職員一覧", url: "https://www.tsuruoka-nct.ac.jp/kyouiku_kenkyu/kyoin-kenkyu/" }
  ],
  sources: [
    { label: "鶴岡工業高等専門学校 沿革（公式サイト）", url: "https://www.tsuruoka-nct.ac.jp/annai/enkaku/" },
    { label: "鶴岡工業高等専門学校 創造工学科（公式サイト）", url: "https://www.tsuruoka-nct.ac.jp/gakka/souzou/" },
    { label: "鶴岡工業高等専門学校 コース紹介（公式サイト）", url: "https://www.tsuruoka-nct.ac.jp/navi/jukensei/top/%E3%82%B3%E3%83%BC%E3%82%B9%E7%B4%B9%E4%BB%8B/" },
    { label: "鶴岡工業高等専門学校 英語版トップページ（公式サイト）", url: "https://www.tsuruoka-nct.ac.jp/en/" },
    { label: "鶴岡工業高等専門学校 創立50周年記念事業サイト（公式サイト）", url: "https://www.tsuruoka-nct.ac.jp/50th/" },
    { label: "高専機構 研究シーズ集 鶴岡高専（所属の英語表記）", url: "https://research.kosen-k.go.jp/file/5361" },
    { label: "鶴岡工業高等専門学校 校長のメッセージ（公式サイト）", url: "https://www.tsuruoka-nct.ac.jp/annai/message/" },
    { label: "鶴岡工業高等専門学校 学校総覧2026（公式サイト PDF）", url: "https://www.tsuruoka-nct.ac.jp/wp-content/uploads/2026/06/souran2026-1.pdf" },
    { label: "「故 太田 道也 校長 お別れの会」を開催しました（公式サイト）", url: "https://www.tsuruoka-nct.ac.jp/2025/11/25/37298/" },
    { label: "令和８年度入学式を挙行いたしました（公式サイト）", url: "https://www.tsuruoka-nct.ac.jp/2026/04/08/38059/" },
    { label: "鶴岡工業高等専門学校 学生数及び入学者数 令和8年5月1日現在（公式サイト PDF）", url: "https://www.tsuruoka-nct.ac.jp/wp-content/uploads/2026/07/05-02_gakuseisu%E3%83%BBnyuugakusyasu.pdf" },
    { label: "鶴岡工業高等専門学校 学生寮のご案内（公式サイト）", url: "https://www.tsuruoka-nct.ac.jp/gakusei/gakusei-ryou/" },
    { label: "鶴岡工業高等専門学校 卒業生の皆様へ（公式サイト）", url: "https://www.tsuruoka-nct.ac.jp/navi/sotsugyousei/" },
    { label: "峰友会（鶴岡高専同窓会）note", url: "https://note.com/hoyou" },
    { label: "鶴岡工業高等専門学校 教員研究紹介（公式サイト）", url: "https://www.tsuruoka-nct.ac.jp/kyouiku_kenkyu/kyoin-kenkyu/" },
    { label: "鶴岡高専技術振興会会長賞の表彰式が行われました（公式サイト）", url: "https://www.tsuruoka-nct.ac.jp/2026/03/27/37938/" }
  ],
  lineages: [
    {
      id: "M", label: "機械系",
      names: [
        { slug: "kikai", name: "機械工学科", from: 1963, to: 2014 }
      ],
      successor: { lineage: "S", course: "kikai" }
    },
    {
      id: "E", label: "電気系",
      names: [
        { slug: "denki", name: "電気工学科", from: 1963, to: 2004 },
        { slug: "denkidenshi", name: "電気電子工学科", from: 2005, to: 2014, change: "改称" }
      ],
      successor: { lineage: "S", course: "denkidenshi" }
    },
    {
      id: "J", label: "制御情報系",
      names: [
        { slug: "seigyojoho", name: "制御情報工学科", from: 1990, to: 2014 }
      ],
      successor: { lineage: "S", course: "joho" }
    },
    {
      id: "C", label: "化学系",
      names: [
        { slug: "kogyokagaku", name: "工業化学科", from: 1967, to: 1992 },
        { slug: "busshitsu", name: "物質工学科", from: 1993, to: 2014, change: "改組" }
      ],
      successor: { lineage: "S", course: "kagakuseibutsu" }
    },
    {
      id: "S", label: "創造工学系",
      names: [
        { slug: "sozo", name: "創造工学科", from: 2015, to: null, change: "改組" }
      ],
      predecessors: ["M", "E", "J", "C"],
      // 2年進級時にコースを選択
      courses: [
        { slug: "kikai", name: "機械コース", lineage: "M" },
        { slug: "denkidenshi", name: "電気・電子コース", lineage: "E" },
        { slug: "joho", name: "情報コース", lineage: "J" },
        { slug: "kagakuseibutsu", name: "化学・生物コース", lineage: "C" },
        { slug: "digitaldesign", name: "デジタルデザインコース", from: 2025 }
      ]
    }
  ]
};
