// 大分工業高等専門学校 学科変遷データ
// 出典: 大分高専 公式サイト「あゆみ」 https://www.oita-ct.ac.jp/wpct/ayumi
//       大分高専 学校要覧 2026年度（沿革の項）https://www.oita-ct.ac.jp/wpct/data/Bulletin/CollegeBulletin2026.pdf
//
// 確認済み: 1963年4月 機械工学科（2学級）・電気工学科で開校。1967年4月 土木工学科増設。
//   1989年4月 機械工学科（2学級）を機械工学科（1学級）と制御情報工学科（1学級）に改組。
//   2001年4月 電気工学科→電気電子工学科（学校要覧は「名称変更」、あゆみページは「改組」。ここでは改称とした）。
//   2004年4月 土木工学科→都市システム工学科（名称変更）。2011年4月 都市システム工学科→都市・環境工学科（名称変更）。
//   2012年4月 制御情報工学科→情報工学科（名称変更）。
//   2011年・2012年の名称変更は公式サイトの「あゆみ」ページには載っておらず、学校要覧（公式）の沿革で確認した。
// 学科色: 公式に定めたものは確認できなかったので書いていない。
// 学校紹介の出典: 歴代校長・学生数・寮名・英語名は学校要覧 2026（公式PDF）、現職校長は公式「学校長メッセージ」、
//   同窓会（明愛会）とテクノフォーラムは公式サイトのリンク先・会則で確認。
//   校訓: 公式サイト・学校要覧に「校訓」はない（校章・校歌のみ）ので motto は書いていない。
//   abbrEn "ONCT" は公式サイトのサブドメイン onct.oita-ct.ac.jp（図書館・テクノセンター等）に使われているだけで、
//   学校要覧・公式ページの文章中に "ONCT" の表記は見つからなかったため verified: false 扱い。
//   「大分高専後援会」もあるが保護者の会なので supporters には入れていない。
window.KOSEN_SCHOOLS = window.KOSEN_SCHOOLS || {};
window.KOSEN_SCHOOLS.oita = {
  id: "oita",
  name: "大分工業高等専門学校",
  short: "大分高専",
  type: "国立",
  pref: "大分県",
  founded: 1963,
  nameEn: "National Institute of Technology (KOSEN), Oita College",   // 学校要覧 2026 表紙・各ページ下部
  nameEnFormer: "Oita National College of Technology",                 // 学校要覧 2020 英文（学生会の説明）、学校要覧 2026 行事英文
  abbrEn: "ONCT",   // verified: false（公式サイトのサブドメイン onct.oita-ct.ac.jp として使われているだけで、文章中の表記例は未確認）
  // 歴代校長（出典: 学校要覧 2026 p.9「歴代校長」。在職期間は要覧の年月日から。現職は公式「学校長メッセージ」で確認）
  principals: [
    { name: "松尾春雄", from: "1963-04", to: "1974-04" },
    { name: "篠原謹爾", from: "1974-04", to: "1980-04" },
    { name: "平野冨士夫", from: "1980-04", to: "1986-03" },
    { name: "佐治泰次", from: "1986-04", to: "1991-03" },
    { name: "松田勗", from: "1991-04", to: "1996-03" },
    { name: "神田幸則", from: "1996-04", to: "2001-03" },
    { name: "沖憲典", from: "2001-04", to: "2006-03" },
    { name: "大城桂作", from: "2006-04", to: "2012-03" },
    { name: "古川明德", from: "2012-04", to: "2018-03" },
    { name: "日野伸一", from: "2018-04", to: "2021-03" },
    { name: "山口利幸", from: "2021-04", to: "2024-03" },
    { name: "坪井泰士", from: "2024-04", to: null }
  ],
  principalsAsOf: "2026-12",
  students: { total: 807, female: 180, asOf: "2026-05-01" },   // 本科4学科の現員合計（学校要覧 2026「定員及び現員」令和8年5月1日現在）。専攻科は含まない
  dorms: ["明野寮"],
  alumni: { name: "大分工業高等専門学校同窓会 明愛会", url: "https://www.bikita.jp/class/index.php?cl=ed7a1b" },
  supporters: { name: "大分高専テクノフォーラム", url: "https://onct.oita-ct.ac.jp/techno/techno_outline.html" },   // 会則第1条「本会は、大分高専テクノフォーラムと称する」。地域産業界の会員企業の会
  links: [
    { label: "公式サイト", url: "https://www.oita-ct.ac.jp/" },
    { label: "あゆみ（沿革）", url: "https://www.oita-ct.ac.jp/wpct/ayumi" },
    { label: "学校要覧", url: "https://www.oita-ct.ac.jp/wpct/yoran" },
    { label: "教職員一覧", url: "https://www.oita-ct.ac.jp/wpct/kennkyu" }
  ],
  sources: [
    { label: "大分工業高等専門学校 あゆみ（公式サイト）", url: "https://www.oita-ct.ac.jp/wpct/ayumi" },
    { label: "大分工業高等専門学校 学校要覧 2026年度（沿革・歴代校長・定員及び現員・学寮・英語名）", url: "https://www.oita-ct.ac.jp/wpct/data/Bulletin/CollegeBulletin2026.pdf" },
    { label: "大分工業高等専門学校 学校要覧 2020年度（旧英語名 Oita National College of Technology）", url: "https://www.oita-ct.ac.jp/wpct/data/Bulletin/CollegeBulletin2020.pdf" },
    { label: "大分工業高等専門学校 学校長メッセージ（公式サイト・現職校長）", url: "https://www.oita-ct.ac.jp/wpct/gakucho" },
    { label: "大分工業高等専門学校 教員一覧（研究者情報）（公式サイト）", url: "https://www.oita-ct.ac.jp/wpct/kennkyu" },
    { label: "大分高専明野寮（公式サイト）", url: "https://www.oita-ct.ac.jp/akenoryo/top/" },
    { label: "大分工業高等専門学校同窓会 明愛会（公式サイトからリンク）", url: "https://www.bikita.jp/class/index.php?cl=ed7a1b" },
    { label: "大分高専テクノフォーラム 会員会則（公式サイト）", url: "https://onct.oita-ct.ac.jp/techno/techno_member.html" }
  ],
  lineages: [
    {
      id: "M", label: "機械系",
      names: [
        { slug: "kikai", name: "機械工学科", from: 1963, to: null }
      ]
    },
    {
      id: "E", label: "電気系",
      names: [
        { slug: "denki", name: "電気工学科", from: 1963, to: 2000 },
        { slug: "denkidenshi", name: "電気電子工学科", from: 2001, to: null, change: "改称" }
      ]
    },
    {
      id: "J", label: "情報系",
      names: [
        { slug: "seigyojoho", name: "制御情報工学科", from: 1989, to: 2011 },
        { slug: "joho", name: "情報工学科", from: 2012, to: null, change: "改称" }
      ]
    },
    {
      id: "Z", label: "土木系",
      names: [
        { slug: "doboku", name: "土木工学科", from: 1967, to: 2003 },
        { slug: "toshisystem", name: "都市システム工学科", from: 2004, to: 2010, change: "改称" },
        { slug: "toshikankyo", name: "都市・環境工学科", from: 2011, to: null, change: "改称" }
      ]
    }
  ]
};
