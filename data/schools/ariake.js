// 有明工業高等専門学校 学科変遷データ
// 出典: 有明高専 公式サイト「沿革・組織」 https://www.ariake-nct.ac.jp/aboutanct/history-organization
//
// 確認済み: 1963年4月 機械工学科・電気工学科・工業化学科で開校。1968年4月 建築学科増設。1989年4月 電子情報工学科増設。
//   1994年4月 工業化学科→物質工学科（改組）。2016年4月 5学科を創造工学科1学科に改組（2系6コース）。
// コースと旧学科の対応は公式サイトに明記がなく、コース名から対応させた（メカニクス←機械、エネルギー←電気、
//   情報システム←電子情報、応用化学・環境生命←物質、建築←建築）。環境生命コースは物質工学科の生物系と見て C に付けた。
// コースの設置年は沿革に記載がないため、学科と同じ2016年とした（6コース体制は学科紹介ページで確認）。
// 学科色: 公式に定めたものは確認できなかったので書いていない。
// 学校紹介の出典（2026-12-31 調査）:
//   歴代校長は公式サイト「沿革・組織」の沿革（初代〜第14代、就任年月日つき）。第2代 誉田敏雄は昭和45年11月6日に在職中死去、
//     第3代就任（昭和46年1月20日）までの校長事務取扱（大石豊二郎）は代理なので入れていない。
//   校訓は公式サイト「校章・ロゴマーク・校訓・校歌」の画像（進取創造・和神養素・友愛協調、平成25年12月19日制定）で確認。
//   学生数は公式サイト「学生数」（令和8年5月1日現在、本科 1,025 名うち女子 341 名）。
//   寮名は公式サイト「学生寮」（岱明寮。寮舎は若葉・紅葉・銀杏・桜の4棟）。
//   同窓会は公式サイト「卒業生の方」からリンクされる「有友倶楽部」（https://www.yc.ariake-nct.ac.jp/）。
//   nameEn は公式英語ページの見出し "National Institute of Technology (KOSEN), Ariake College"
//     （ヘッダ・フッタは "National Institute of Technology, Ariake College"）。
//   nameEnFormer "Ariake National College of Technology" と abbrEn "ANCT" は公式英語ページ College Emblem の本文で確認。
//   教職員一覧: 公式サイト「研究者データベース」（2026年度研究者情報。校長・各系・一般教育科の教員を氏名で一覧）。
//   supporters: 有明広域産業技術振興会（平成11年組織、大牟田・荒尾の地元企業75社と教職員の技術交流・研究支援の会）。
//     名前は公式サイトの講演会案内（毎年）で確認。会の性格は本校の自己評価書（2020年、NIAD掲載）による。
//     専用ページは見つからず（地域共同テクノセンターのサイト rc.ariake-nct.ac.jp は調査時に停止中）、url は書いていない。
//     「有明工業高等専門学校後援会」もあるが保護者の会なので supporters には入れていない。
window.KOSEN_SCHOOLS = window.KOSEN_SCHOOLS || {};
window.KOSEN_SCHOOLS.ariake = {
  id: "ariake",
  name: "有明工業高等専門学校",
  short: "有明高専",
  type: "国立",
  pref: "福岡県",
  founded: 1963,
  nameEn: "National Institute of Technology (KOSEN), Ariake College",   // 公式英語ページ（ヘッダは "National Institute of Technology, Ariake College"）
  nameEnFormer: "Ariake National College of Technology",   // 公式英語ページ College Emblem の本文
  abbrEn: "ANCT",   // 公式英語ページ College Emblem の本文、英語ページの URL（/english/about-anct/）
  motto: "進取創造 和神養素 友愛協調",   // 平成25年12月19日制定（公式サイト 校章・ロゴマーク・校訓・校歌、沿革）
  // 歴代校長（出典: 公式サイト 沿革・組織）。to は次の校長の就任月（第2代は在職中に死去した月）
  principals: [
    { name: "牛尾広恵", from: "1963-04", to: "1968-09" },
    { name: "誉田敏雄", from: "1968-09", to: "1970-11" },
    { name: "轟一郎", from: "1971-01", to: "1980-04" },
    { name: "吉村虎蔵", from: "1980-04", to: "1986-04" },
    { name: "竹村哲男", from: "1986-04", to: "1992-04" },
    { name: "高松康生", from: "1992-04", to: "1997-04" },
    { name: "山藤馨", from: "1997-04", to: "2002-04" },
    { name: "尾崎龍夫", from: "2002-04", to: "2008-04" },
    { name: "立居場光生", from: "2008-04", to: "2013-04" },
    { name: "福島健郎", from: "2013-04", to: "2016-04" },
    { name: "高橋薫", from: "2016-04", to: "2019-04" },
    { name: "江﨑尚和", from: "2019-04", to: "2022-04" },
    { name: "八木雅夫", from: "2022-04", to: "2026-04" },
    { name: "大塚弘文", from: "2026-04", to: null }
  ],
  principalsAsOf: "2026-12",
  students: { total: 1025, female: 341, asOf: "2026-05-01" },   // 本科（創造工学科）。公式サイト「学生数」
  dorms: ["岱明寮"],   // 寮舎は若葉棟・紅葉棟・銀杏棟・桜棟（女子寮）
  alumni: { name: "有友倶楽部", url: "https://www.yc.ariake-nct.ac.jp/" },
  supporters: { name: "有明広域産業技術振興会" },   // 平成11年組織の地元企業の会。専用ページ未確認のため url なし
  links: [
    { label: "公式サイト", url: "https://www.ariake-nct.ac.jp/" },
    { label: "沿革・組織", url: "https://www.ariake-nct.ac.jp/aboutanct/history-organization" },
    { label: "コース・専攻案内", url: "https://www.ariake-nct.ac.jp/department" },
    { label: "教職員一覧", url: "https://www.ariake-nct.ac.jp/cooperation/researcher-database" }
  ],
  sources: [
    { label: "有明工業高等専門学校 沿革・組織（公式サイト）", url: "https://www.ariake-nct.ac.jp/aboutanct/history-organization" },
    { label: "有明工業高等専門学校 緒言（公式サイト・2系6コースの構成）", url: "https://www.ariake-nct.ac.jp/aboutanct/introduction" },
    { label: "有明工業高等専門学校 コース・専攻案内（公式サイト）", url: "https://www.ariake-nct.ac.jp/department" },
    { label: "有明高専 校長挨拶（公式サイト）", url: "https://www.ariake-nct.ac.jp/aboutanct/president" },
    { label: "有明高専 校章・ロゴマーク・校訓・校歌（公式サイト）", url: "https://www.ariake-nct.ac.jp/aboutanct/emblem-song" },
    { label: "有明高専 学生数（公式サイト）", url: "https://www.ariake-nct.ac.jp/aboutanct/students" },
    { label: "有明高専 学生寮（公式サイト）", url: "https://www.ariake-nct.ac.jp/aboutanct/dormitory" },
    { label: "有明高専 同窓会（有友倶楽部）（公式サイト）", url: "https://www.ariake-nct.ac.jp/graduate/alumni-association" },
    { label: "有友倶楽部（同窓会公式サイト）", url: "https://www.yc.ariake-nct.ac.jp/" },
    { label: "有明高専 Introduction（公式サイト英語ページ）", url: "https://www.ariake-nct.ac.jp/english/about-anct/introduction" },
    { label: "有明高専 College Emblem, College Song（公式サイト英語ページ・旧英語名と ANCT）", url: "https://www.ariake-nct.ac.jp/english/about-anct/emblem-song" },
    { label: "有明高専 研究者データベース（公式サイト・教員一覧）", url: "https://www.ariake-nct.ac.jp/cooperation/researcher-database" },
    { label: "有明高専 2026年度有明広域産業技術振興会講演会（公式サイト）", url: "https://www.ariake-nct.ac.jp/event-info/2026/10/30569.html" },
    { label: "有明高専 自己評価書 2020年（NIAD 掲載・有明広域産業技術振興会の説明）", url: "https://www.niad.ac.jp/media/006/202003/no6_1_3_jiko_ariake_s_h202003.pdf" }
  ],
  lineages: [
    {
      id: "M", label: "機械系",
      names: [
        { slug: "kikai", name: "機械工学科", from: 1963, to: 2015 }
      ],
      successor: { lineage: "S", course: "mechanics" }
    },
    {
      id: "E", label: "電気系",
      names: [
        { slug: "denki", name: "電気工学科", from: 1963, to: 2015 }
      ],
      successor: { lineage: "S", course: "energy" }
    },
    {
      id: "J", label: "電子情報系",
      names: [
        { slug: "denshijoho", name: "電子情報工学科", from: 1989, to: 2015 }
      ],
      successor: { lineage: "S", course: "johosystem" }
    },
    {
      id: "C", label: "化学系",
      names: [
        { slug: "kogyokagaku", name: "工業化学科", from: 1963, to: 1993 },
        { slug: "busshitsu", name: "物質工学科", from: 1994, to: 2015, change: "改組" }
      ],
      successor: { lineage: "S", course: "oyokagaku" }
    },
    {
      id: "A", label: "建築系",
      names: [
        { slug: "kenchiku", name: "建築学科", from: 1968, to: 2015 }
      ],
      successor: { lineage: "S", course: "kenchiku" }
    },
    {
      id: "S", label: "創造工学系",
      names: [
        { slug: "sozo", name: "創造工学科", from: 2016, to: null, change: "改組" }
      ],
      predecessors: ["M", "E", "J", "C", "A"],
      // 環境・エネルギー工学系: エネルギー・応用化学・環境生命 / 人間・福祉工学系: メカニクス・情報システム・建築
      courses: [
        { slug: "energy", name: "エネルギーコース", lineage: "E" },
        { slug: "oyokagaku", name: "応用化学コース", lineage: "C" },
        { slug: "kankyoseimei", name: "環境生命コース", lineage: "C" },
        { slug: "mechanics", name: "メカニクスコース", lineage: "M" },
        { slug: "johosystem", name: "情報システムコース", lineage: "J" },
        { slug: "kenchiku", name: "建築コース", lineage: "A" }
      ]
    }
  ]
};
