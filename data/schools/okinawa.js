// 沖縄工業高等専門学校 学科変遷データ
// 出典: 沖縄高専 公式サイト「沿革」 https://www.okinawa-ct.ac.jp/about/overview/history/
//
// 確認済み: 2002年10月1日 開学（機械システム工学科・情報通信システム工学科・メディア情報工学科・生物資源工学科の4学科を設置）。
//   2004年4月10日 第1回入学式（175名）。以後、学科の改称・改組・募集停止はない（2026年12月時点の公式沿革・学科案内で確認）。
// founded は最初の入学年の 2004（開学は2002年10月だが、学生の入学は2004年4月から）。
// 学科色: 公式に定めたものは確認できなかったので書いていない。
window.KOSEN_SCHOOLS = window.KOSEN_SCHOOLS || {};
window.KOSEN_SCHOOLS.okinawa = {
  id: "okinawa",
  name: "沖縄工業高等専門学校",
  short: "沖縄高専",
  type: "国立",
  pref: "沖縄県",
  founded: 2004,
  // 学校紹介の出典: 歴代校長は公式沿革と学校要覧 2026年度（公式PDF）「歴代校長」、現職は公式「校長挨拶」で確認。学生数は学校要覧 2026年度 p.31。
  //   nameEn は公式サイトの表記。nameEnFormer・abbrEn は 2014年度 学校要覧（公式PDF。表紙 "Okinawa National College of Technology"、
  //   「沖縄高専セミナー／ONCT Seminar」）と公式英語ページ（/en/global/ 等に旧名が残る）、同窓会公式サイトのURL（/onct/）で確認。
  //   校訓: 公式サイト・学校要覧に「校訓」はない（理念「人々に信頼され、開拓精神あふれる技術者の育成により、社会の発展に寄与する」のみ）ので書いていない。
  //   学生寮: 公式サイト・学校要覧とも「沖縄高専学生寮」「学生寮」とだけ呼び、固有の寮名がないので dorms は書いていない。
  nameEn: "National Institute of Technology, Okinawa College",
  nameEnFormer: "Okinawa National College of Technology",   // 2014年度 学校要覧。2004年の機構化後の開学だが、2015年3月まで英語名はこの形
  abbrEn: "ONCT",                                           // 2014年度 学校要覧「ONCT Seminar」、同窓会サイト URL
  // 歴代校長（出典: 公式沿革、学校要覧 2026年度「歴代校長」）。初代の就任は開学の 2002年10月（第1回入学は 2004年4月）
  principals: [
    { name: "糸村昌祐", from: "2002-10", to: "2010-03" },
    { name: "伊東繁", from: "2010-04", to: "2015-03" },
    { name: "安藤安則", from: "2015-04", to: "2020-03" },
    { name: "伊原博隆", from: "2020-04", to: "2022-03" },
    { name: "佐藤貴哉", from: "2022-04", to: "2025-03" },
    { name: "鈴木康司", from: "2025-04", to: null }
  ],
  principalsAsOf: "2026-12",
  students: { total: 840, female: 224, asOf: "2026-05-01" },   // 本科4学科の現員。学校要覧 2026年度 p.31「学生定員・現員」。専攻科（52人）は含まない
  alumni: { name: "沖縄工業高等専門学校同窓会", url: "https://www.web-dousoukai.com/onct/" },
  // 協力会: 2004年4月設置、県内外の企業団体164・個人会員19（学校要覧 2026年度 p.44「産業界との連携」）。サイトは公式トップのバナーから（2026-12 時点メンテナンス中）
  supporters: { name: "沖縄工業高等専門学校産学連携協力会", url: "https://www.sangaku-okinawa-ct.jp/" },
  links: [
    { label: "公式サイト", url: "https://www.okinawa-ct.ac.jp/" },
    { label: "沿革", url: "https://www.okinawa-ct.ac.jp/about/overview/history/" },
    { label: "教職員一覧", url: "https://www.okinawa-ct.ac.jp/faculty/teachers/" },
    { label: "本科（学科案内）", url: "https://www.okinawa-ct.ac.jp/faculty/main/" }
  ],
  sources: [
    { label: "沖縄工業高等専門学校 沿革（公式サイト）", url: "https://www.okinawa-ct.ac.jp/about/overview/history/" },
    { label: "沖縄工業高等専門学校 本科 学科案内（公式サイト）", url: "https://www.okinawa-ct.ac.jp/faculty/main/" },
    { label: "沖縄工業高等専門学校 校長挨拶（公式サイト）", url: "https://www.okinawa-ct.ac.jp/about/greeting/" },
    { label: "沖縄工業高等専門学校 学校要覧 2026年度", url: "https://www.okinawa-ct.ac.jp/userfiles/files/autoupload/2026/07/1782871080.pdf" },
    { label: "沖縄工業高等専門学校 学校要覧 2014年度（旧英語名・ONCT）", url: "https://www.okinawa-ct.ac.jp/userfiles/files/autoupload/school_handbook/140728youran.pdf" },
    { label: "沖縄工業高等専門学校 学生数（公式サイト）", url: "https://www.okinawa-ct.ac.jp/about/overview/pub_info/nstudents/" },
    { label: "沖縄工業高等専門学校 学生寮（公式サイト）", url: "https://www.okinawa-ct.ac.jp/campus_life/dormitories/" },
    { label: "沖縄工業高等専門学校同窓会（公式サイト）", url: "https://www.web-dousoukai.com/onct/" },
    { label: "沖縄工業高等専門学校 教員一覧（公式サイト）", url: "https://www.okinawa-ct.ac.jp/faculty/teachers/" },
    { label: "沖縄工業高等専門学校産学連携協力会（公式サイト）", url: "https://www.sangaku-okinawa-ct.jp/" }
  ],
  lineages: [
    {
      id: "M", label: "機械系",
      names: [
        { slug: "kikaisystem", name: "機械システム工学科", from: 2004, to: null }
      ]
    },
    {
      id: "T", label: "情報通信系",
      names: [
        { slug: "johotsushinsystem", name: "情報通信システム工学科", from: 2004, to: null }
      ]
    },
    {
      id: "J", label: "メディア情報系",
      names: [
        { slug: "mediajoho", name: "メディア情報工学科", from: 2004, to: null }
      ]
    },
    {
      id: "B", label: "生物資源系",
      names: [
        { slug: "seibutsushigen", name: "生物資源工学科", from: 2004, to: null }
      ]
    }
  ]
};
