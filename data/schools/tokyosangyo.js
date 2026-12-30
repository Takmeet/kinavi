// 東京都立産業技術高等専門学校 学科変遷データ
// 2006年（平成18年4月）に 東京都立工業高等専門学校（品川）と 東京都立航空工業高等専門学校（荒川）を統合・再編して開校。
// 旧2校は平成18年3月末で募集停止（最後の入学は2005年度）、平成22年3月閉校。
// 出典: 都立産技高専 公式サイト「沿革」 https://www.metro-cit.ac.jp/information/history.html
//       本科・専攻科案内 https://www.metro-cit.ac.jp/major/index.html
//       本科の教育プログラム（8コースの一覧） https://www.metro-cit.ac.jp/major/honkaprogram.html
//       受検生応援サイト（「品川キャンパス新コース（令和3年度以降入学生に適用）」） https://www.metro-cit.ac.jp/page_00125.html
//       電子情報工学コース（令和2年度以前入学生に適用） https://www.metro-cit.ac.jp/major/infotech.html
//       文部科学省 平成18年度開設予定高等専門学校一覧（旧2校の学科名・平成18年4月学生募集停止） https://www.mext.go.jp/b_menu/shingi/daigaku/toushin/06022705.htm
//       都立航空高専 機関別認証評価（試行）報告書 2005（学校の自己評価書の転載: 昭和37年 航空機体工学科・航空原動機工学科・機械工学科で開校、平成元年に航空工学科・機械工学科・電子工学科に改組） https://www.niad.ac.jp/sub_hyouka/ninsyou/hyoukahou/toritukoukuu.pdf
//
// 未確認点（公式沿革に学科名の記載がない。verified: false）:
//   - 旧都立工業高専の開校時（1962）の学科構成。機械工学科・電気工学科は昭和48年「電気工学科1学級増設」等から存在が分かるが、開校時からかは未確認。
//     工業化学科など他に学科があったかも未確認（あれば系統が足りない）。
//   - 旧都立工業高専の 生産システム工学科・電子情報工学科 の設置年。公式沿革は平成8年「新学科開設」とだけ書く（学科名なし）。Wikipedia は1996年設置。
//     ただし公式沿革の平成3年の項に「生産システム工学科,電子情報工学科 各1学級」の語があり、1996より前の可能性もある。
//   - ものづくり工学科の開校時（2006）の8コース名は公式の「本科の教育プログラム」の本文（機械システム・生産システム・電気電子・電子情報・情報通信・ロボット・航空宇宙・医療福祉）によるが、
//     2006年から同じ8コースだったかは公式沿革で確認できていない。
//   - 旧学科→コースの対応（successor）は名称の対応からの推定で、公式に示されたものではない。旧航空高専の機械工学科・電子工学科には付けていない。
// 確認済み: AIスマート工学コース・情報システム工学コースは令和3年度（2021）以降入学生の新コース（公式）。AIスマート工学コースは「生産システム工学コースに代わり新設」（公式ニュース）。
//   電子情報工学コースは令和2年度以前入学生に適用（公式）。電気電子エネルギー工学コースは令和7年度（2025）以降入学生、電気電子工学コースは令和6年度以前入学者に適用（公式）。
// コースは入れ替わりがあるので courses に from/to（入学年度）を添えている（FORMAT.md の拡張）。
// 学科色: 公式に決まっているか確認できず。color は書かない。
window.KOSEN_SCHOOLS = window.KOSEN_SCHOOLS || {};
window.KOSEN_SCHOOLS.tokyosangyo = {
  id: "tokyosangyo",
  name: "東京都立産業技術高等専門学校",
  short: "都立産技高専",
  type: "公立",
  pref: "東京都",
  founded: 1962,
  formerNames: [
    { name: "東京都立工業高等専門学校", short: "都立工業高専", from: 1962, to: 2005 },
    { name: "東京都立航空工業高等専門学校", short: "都立航空高専", from: 1962, to: 2005 }
  ],
  links: [
    { label: "公式サイト", url: "https://www.metro-cit.ac.jp/" },
    { label: "沿革", url: "https://www.metro-cit.ac.jp/information/history.html" },
    { label: "本科・専攻科案内", url: "https://www.metro-cit.ac.jp/major/index.html" }
  ],
  sources: [
    { label: "東京都立産業技術高等専門学校 沿革（公式サイト）", url: "https://www.metro-cit.ac.jp/information/history.html" },
    { label: "都立産技高専 本科・専攻科案内（公式サイト）", url: "https://www.metro-cit.ac.jp/major/index.html" },
    { label: "都立産技高専 本科の教育プログラム（公式サイト）", url: "https://www.metro-cit.ac.jp/major/honkaprogram.html" },
    { label: "都立産技高専 受検生応援サイト（公式サイト）", url: "https://www.metro-cit.ac.jp/page_00125.html" },
    { label: "都立産技高専 電子情報工学コース（令和2年度以前入学生に適用）（公式サイト）", url: "https://www.metro-cit.ac.jp/major/infotech.html" },
    { label: "都立産技高専 ビジネス創造コンテスト受賞記事（公式サイト）", url: "https://www.metro-cit.ac.jp/page_00952.html" },
    { label: "文部科学省 平成18年度開設予定高等専門学校一覧", url: "https://www.mext.go.jp/b_menu/shingi/daigaku/toushin/06022705.htm" },
    { label: "東京都立航空工業高等専門学校 機関別認証評価（試行的評価）評価報告書（大学評価・学位授与機構, 2005）", url: "https://www.niad.ac.jp/sub_hyouka/ninsyou/hyoukahou/toritukoukuu.pdf" },
    { label: "Wikipedia 東京都立工業高等専門学校", url: "https://ja.wikipedia.org/wiki/%E6%9D%B1%E4%BA%AC%E9%83%BD%E7%AB%8B%E5%B7%A5%E6%A5%AD%E9%AB%98%E7%AD%89%E5%B0%82%E9%96%80%E5%AD%A6%E6%A0%A1" },
    { label: "Wikipedia 東京都立航空工業高等専門学校", url: "https://ja.wikipedia.org/wiki/%E6%9D%B1%E4%BA%AC%E9%83%BD%E7%AB%8B%E8%88%AA%E7%A9%BA%E5%B7%A5%E6%A5%AD%E9%AB%98%E7%AD%89%E5%B0%82%E9%96%80%E5%AD%A6%E6%A0%A1" }
  ],
  lineages: [
    // ---- 旧 東京都立工業高等専門学校（品川） ----
    {
      id: "KM", label: "機械系（品川）",
      names: [
        { slug: "kikai", name: "機械工学科", from: 1962, to: 2005, verified: false }
      ],
      successor: { lineage: "S", course: "kikaisystem" }
    },
    {
      id: "KE", label: "電気系（品川）",
      names: [
        { slug: "denki", name: "電気工学科", from: 1962, to: 2005, verified: false }
      ],
      successor: { lineage: "S", course: "denkidenshi" }
    },
    {
      id: "KS", label: "生産システム系（品川）",
      names: [
        { slug: "seisan", name: "生産システム工学科", from: 1996, to: 2005, verified: false }
      ],
      successor: { lineage: "S", course: "seisan" }
    },
    {
      id: "KJ", label: "電子情報系（品川）",
      names: [
        { slug: "denshijoho", name: "電子情報工学科", from: 1996, to: 2005, verified: false }
      ],
      successor: { lineage: "S", course: "denshijoho" }
    },
    // ---- 旧 東京都立航空工業高等専門学校（荒川） ----
    {
      id: "AM", label: "機械系（荒川）",
      names: [
        { slug: "kikaiarakawa", name: "機械工学科", from: 1962, to: 2005 }
      ]
    },
    {
      id: "AB", label: "航空機体系（荒川）",
      names: [
        { slug: "kokukitai", name: "航空機体工学科", from: 1962, to: 1988 }
      ],
      successor: { lineage: "AA" }
    },
    {
      id: "AG", label: "航空原動機系（荒川）",
      names: [
        { slug: "kokugendoki", name: "航空原動機工学科", from: 1962, to: 1988 }
      ],
      successor: { lineage: "AA" }
    },
    {
      id: "AA", label: "航空系（荒川）",
      names: [
        { slug: "koku", name: "航空工学科", from: 1989, to: 2005, change: "改組" }
      ],
      predecessors: ["AB", "AG"],
      successor: { lineage: "S", course: "kokuuchu" }
    },
    {
      id: "AD", label: "電子系（荒川）",
      names: [
        { slug: "denshi", name: "電子工学科", from: 1989, to: 2005 }
      ]
    },
    // ---- 東京都立産業技術高等専門学校 ----
    {
      id: "S", label: "ものづくり工学系（品川・荒川）",
      names: [
        { slug: "monozukuri", name: "ものづくり工学科", from: 2006, to: null, change: "改組" }
      ],
      predecessors: ["KM", "KE", "KS", "KJ", "AM", "AA", "AD"],
      // コース（from/to は入学年度）。2006年開始のコースは 2006 からあったかが未確認。
      courses: [
        // 品川キャンパス
        { slug: "kikaisystem", name: "機械システム工学コース", lineage: "KM", from: 2006, to: null },
        { slug: "seisan", name: "生産システム工学コース", lineage: "KS", from: 2006, to: 2020 },
        { slug: "aismart", name: "AIスマート工学コース", from: 2021, to: null, change: "改組" },
        { slug: "denkidenshi", name: "電気電子工学コース", lineage: "KE", from: 2006, to: 2024 },
        { slug: "denkidenshienergy", name: "電気電子エネルギー工学コース", from: 2025, to: null, change: "改称" },
        { slug: "denshijoho", name: "電子情報工学コース", lineage: "KJ", from: 2006, to: 2020 },
        { slug: "johosystem", name: "情報システム工学コース", from: 2021, to: null, change: "改組" },
        // 荒川キャンパス
        { slug: "johotsushin", name: "情報通信工学コース", from: 2006, to: null },
        { slug: "robot", name: "ロボット工学コース", from: 2006, to: null },
        { slug: "kokuuchu", name: "航空宇宙工学コース", lineage: "AA", from: 2006, to: null },
        { slug: "iryofukushi", name: "医療福祉工学コース", from: 2006, to: null }
      ]
    }
  ]
};
