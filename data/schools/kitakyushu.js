// 北九州工業高等専門学校 学科変遷データ
// 出典: 北九州高専 公式サイト「沿革」 https://www.kct.ac.jp/about/history
//
// 確認済み: 1965年4月 機械工学科（定員80）・電気工学科（定員40）で開校。1970年4月 化学工学科増設。1987年4月 電子制御工学科増設。
//   1989年4月 機械工学科（2学級）を機械工学科と制御情報工学科に分離・改組。1998年4月 化学工学科→物質化学工学科（改組）。
//   2002年4月 電気工学科→電気電子工学科（名称変更）。2015年4月 5学科を生産デザイン工学科1学科5コースに改組。
// コースと旧学科の対応は公式サイトに明記がなく、コース名から対応させた。機械創造システム←機械、電気電子←電気電子、
//   物質化学←物質化学 は名称が一致。知能ロボットシステム←電子制御、情報システム←制御情報 は名称からの推定。
// 学科色: 公式に定めたものは確認できなかったので書いていない。
//
// 学校紹介の出典（2026-12-31 確認）:
//   nameEn … 公式サイト「シンボルマーク・校章・スクールカラー」に「北九州高専の英語表記 National Institute of Technology, Kitakyushu College」と明記。
//     学校要覧2026の表紙は "National Institute of Technology (KOSEN), Kitakyushu College" 表記。
//   nameEnFormer … 国立国会図書館WARP に収録された本校「研究報告」の並列タイトル "Research report of Kitakyushu National College of Technology"
//     （公開者: 北九州工業高等専門学校、起点URL kct.ac.jp）で確認。現行の公式サイト・学校要覧2026には出てこないので verified: false。
//   abbrEn … 「KNCT」「KCT」の英略称が実際に使われている例を公式・同窓会・論文で見つけられなかったので書いていない
//     （公式サイトは「NIT, Kitakyushu College」を略称表記としている）。
//   motto … 校訓の定めは見つからず。公式サイト「学校案内・広報誌」と学校要覧に「校是」として「志遠」（身近而志遠）があるのでそれを書いた。
//   principals … 学校要覧2026「歴代校長」（在任期間つき）と沿革の「第N代校長○○就任」で確認。現職は公式サイト「校長からの挨拶」。
//   students … 公式サイト「各種データ」入学定員及び現員（R8.4.1現在）。本科のみ、( )内女子を female に。
//   dorms … 公式サイト「学生寮での生活」。alumni … 公式サイト「卒業生の方へ」からのリンク先 kct-ob.jp。
//   supporters … 公式サイト「北九州高専技術コンソーシアム」（研究・地域連携）。協力会・振興会の名の会は見つからず、地元企業・自治体が会員のこの会を充てた。
//   教職員一覧 … 公式サイト「教員紹介」（コース別、researchmap へのリンク）。
window.KOSEN_SCHOOLS = window.KOSEN_SCHOOLS || {};
window.KOSEN_SCHOOLS.kitakyushu = {
  id: "kitakyushu",
  name: "北九州工業高等専門学校",
  short: "北九州高専",
  type: "国立",
  pref: "福岡県",
  founded: 1965,
  nameEn: "National Institute of Technology, Kitakyushu College",
  nameEnFormer: "Kitakyushu National College of Technology",   // verified: false（出典: 国立国会図書館WARP「北九州工業高等専門学校研究報告」並列タイトル https://warp.ndl.go.jp/waid/54419 ）
  motto: "志遠",   // 校是（「身近而志遠」に因む。平成2年 創立25周年を機に選定。出典: 公式サイト 学校案内・広報誌、学校要覧2026）
  // 歴代校長（出典: 学校要覧2026「歴代校長」、公式沿革）。from/to は "YYYY-MM"、to が null なら現職
  principals: [
    { name: "加藤常太郎", from: "1965-04", to: "1974-04" },
    { name: "坂井渡", from: "1974-04", to: "1976-05" },
    { name: "田口胤三", from: "1976-05", to: "1985-03" },
    { name: "眞武友一", from: "1985-04", to: "1989-03" },
    { name: "植田安昭", from: "1989-04", to: "1995-03" },
    { name: "坂本正史", from: "1995-04", to: "2002-03" },
    { name: "陣内靖介", from: "2002-04", to: "2009-03" },
    { name: "塚本寛", from: "2009-04", to: "2017-03" },
    { name: "原田信弘", from: "2017-04", to: "2020-03" },
    { name: "本江哲行", from: "2020-04", to: "2022-03" },
    { name: "鶴見智", from: "2022-04", to: "2025-03" },
    { name: "片山佳樹", from: "2025-04", to: null }
  ],
  principalsAsOf: "2026-12",
  students: { total: 1023, female: 288, asOf: "2026-04-01" },   // 本科（生産デザイン工学科）。出典: 公式サイト「各種データ」R8.4.1現在
  dorms: ["浩志寮"],
  alumni: { name: "北九州工業高等専門学校同窓会（雄志会）", url: "https://kct-ob.jp/" },
  supporters: { name: "北九州高専技術コンソーシアム", url: "https://www.kct.ac.jp/contribution/consortium" },   // 平成30年7月設立。地域産業界・自治体の会員（法人会員・個人会員）で北九州高専の教育研究の振興を図る会
  links: [
    { label: "公式サイト", url: "https://www.kct.ac.jp/" },
    { label: "沿革", url: "https://www.kct.ac.jp/about/history" },
    { label: "教職員一覧", url: "https://www.kct.ac.jp/about/staff" },
    { label: "生産デザイン工学科", url: "https://www.kct.ac.jp/department/creative-engineering/" }
  ],
  sources: [
    { label: "北九州工業高等専門学校 沿革（公式サイト）", url: "https://www.kct.ac.jp/about/history" },
    { label: "北九州工業高等専門学校 公式サイト トップ（現行コース名）", url: "https://www.kct.ac.jp/" },
    { label: "北九州高専 学校要覧2026（歴代校長・沿革）", url: "https://www.kct.ac.jp/files/uploads/youran_2026_HP.pdf" },
    { label: "北九州高専 校長からの挨拶（公式サイト）", url: "https://www.kct.ac.jp/about/message" },
    { label: "北九州高専 シンボルマーク・校章・スクールカラー（英語表記）（公式サイト）", url: "https://www.kct.ac.jp/about/symbols" },
    { label: "北九州高専 学校案内・広報誌（校是「志遠」の由来）（公式サイト）", url: "https://www.kct.ac.jp/about/publish/" },
    { label: "北九州高専 各種データ（入学定員及び現員）（公式サイト）", url: "https://www.kct.ac.jp/educational-activity/data" },
    { label: "北九州高専 学生寮での生活（公式サイト）", url: "https://www.kct.ac.jp/campuslife/dormitory-life" },
    { label: "北九州工業高等専門学校同窓会（雄志会）", url: "https://kct-ob.jp/" },
    { label: "国立国会図書館WARP 北九州工業高等専門学校研究報告（並列タイトル）", url: "https://warp.ndl.go.jp/waid/54419" },
    { label: "北九州高専 教員紹介（公式サイト）", url: "https://www.kct.ac.jp/about/staff" },
    { label: "北九州高専技術コンソーシアム（公式サイト）", url: "https://www.kct.ac.jp/contribution/consortium" }
  ],
  lineages: [
    {
      id: "M", label: "機械系",
      names: [
        { slug: "kikai", name: "機械工学科", from: 1965, to: 2014 }
      ],
      successor: { lineage: "S", course: "kikaisozo" }
    },
    {
      id: "E", label: "電気系",
      names: [
        { slug: "denki", name: "電気工学科", from: 1965, to: 2001 },
        { slug: "denkidenshi", name: "電気電子工学科", from: 2002, to: 2014, change: "改称" }
      ],
      successor: { lineage: "S", course: "denkidenshi" }
    },
    {
      id: "C", label: "化学系",
      names: [
        { slug: "kagakukogaku", name: "化学工学科", from: 1970, to: 1997 },
        { slug: "busshitsukagaku", name: "物質化学工学科", from: 1998, to: 2014, change: "改組" }
      ],
      successor: { lineage: "S", course: "busshitsukagaku" }
    },
    {
      id: "D", label: "電子制御系",
      names: [
        { slug: "denshiseigyo", name: "電子制御工学科", from: 1987, to: 2014 }
      ],
      successor: { lineage: "S", course: "chinorobot" }
    },
    {
      id: "J", label: "制御情報系",
      names: [
        { slug: "seigyojoho", name: "制御情報工学科", from: 1989, to: 2014 }
      ],
      successor: { lineage: "S", course: "johosystem" }
    },
    {
      id: "S", label: "生産デザイン工学系",
      names: [
        { slug: "seisandesign", name: "生産デザイン工学科", from: 2015, to: null, change: "改組" }
      ],
      predecessors: ["M", "E", "C", "D", "J"],
      courses: [
        { slug: "kikaisozo", name: "機械創造システムコース", lineage: "M" },
        { slug: "chinorobot", name: "知能ロボットシステムコース", lineage: "D" },
        { slug: "denkidenshi", name: "電気電子コース", lineage: "E" },
        { slug: "johosystem", name: "情報システムコース", lineage: "J" },
        { slug: "busshitsukagaku", name: "物質化学コース", lineage: "C" }
      ]
    }
  ]
};
