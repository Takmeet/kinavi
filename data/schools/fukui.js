// 福井工業高等専門学校 学科変遷データ
// 出典: 福井高専 公式サイト「沿革」 https://www.fukui-nct.ac.jp/information/history/
//       未来社会デザイン工学科の系・コース: https://www.fukui-nct.ac.jp/new-department/
//
// 令和8年（2026年）4月、5学科を「未来社会デザイン工学科」1学科5系9コースに改組（2026年入学生から）。
// 5系（機械系・電気電子系・情報系・材料・生物系・都市・建築系）を courses に置き、旧学科と対応付けた。
// 9コース（情報系以外の4系に「専門探究コース」「情報融合コース」、情報系に「コンピュータサイエンスコース」）は2年後期に選ぶ系内の区分なので入れていない。
// 未確認点: 学科色は公式に確認できなかったため書いていない。
// 名前が同じ系だけ旧学科につないでいる。材料・生物系←物質工学科（旧 工業化学科）は名前が違うのでつないでいない。
window.KOSEN_SCHOOLS = window.KOSEN_SCHOOLS || {};
window.KOSEN_SCHOOLS.fukui = {
  id: "fukui",
  name: "福井工業高等専門学校",
  short: "福井高専",
  type: "国立",
  pref: "福井県",
  founded: 1965,
  nameEn: "National Institute of Technology, Fukui College",   // 公式サイト英語ページ
  nameEnFormer: "Fukui National College of Technology",       // 高専機構化前の英語名。公式サイトには残っていないので論文の所属表記（J-STAGE）で確認
  // 歴代校長（出典: 公式サイト「沿革」。退任月は後任の就任月で揃えた）。from/to は "YYYY-MM"、to が null なら現職
  principals: [
    { name: "内藤敏夫", from: "1965-04", to: "1970-12" },
    { name: "木村毅一", from: "1970-12", to: "1978-04" },
    { name: "大谷泰之", from: "1978-04", to: "1986-04" },
    { name: "丹羽義次", from: "1986-04", to: "1992-03" },
    { name: "田中茂利", from: "1992-04", to: "1997-04" },
    { name: "生越久靖", from: "1997-04", to: "2003-03" },
    { name: "駒井謙治郎", from: "2003-04", to: "2008-04" },
    { name: "池田大祐", from: "2008-04", to: "2013-04" },
    { name: "松田理", from: "2013-04", to: "2019-04" },
    { name: "田村隆弘", from: "2019-04", to: "2023-04" },
    { name: "長谷川章", from: "2023-04", to: "2026-04" },
    { name: "上田悦子", from: "2026-04", to: null }
  ],
  principalsAsOf: "2026-12",
  students: { total: 983, female: 238, asOf: "2026-05-01" },   // 本科。情報公開「入学者数、収容定員、在籍学生数」（令和8年5月1日現在）
  dorms: ["青武寮"],
  alumni: { name: "進和会（福井高専同窓会）", url: "http://www.shinwakai-ob.com/" },
  supporters: { name: "福井高専地域連携アカデミア", url: "https://www.fukui-nct.ac.jp/cooperation/academia/" },
  links: [
    { label: "公式サイト", url: "https://www.fukui-nct.ac.jp/" },
    { label: "沿革", url: "https://www.fukui-nct.ac.jp/information/history/" },
    { label: "学科・専攻科", url: "https://www.fukui-nct.ac.jp/course" },
    { label: "未来社会デザイン工学科の設置について", url: "https://www.fukui-nct.ac.jp/new-department/" },
    { label: "教職員一覧", url: "https://research.kosen-k.go.jp/researcher-list?affiliation=6584" }
  ],
  sources: [
    { label: "福井工業高等専門学校 沿革（公式サイト）", url: "https://www.fukui-nct.ac.jp/information/history/" },
    { label: "令和8年度からの未来社会デザイン工学科の設置について（公式サイト）", url: "https://www.fukui-nct.ac.jp/new-department/" },
    { label: "福井工業高等専門学校 あいさつ（公式サイト）", url: "https://www.fukui-nct.ac.jp/information/greeting/" },
    { label: "福井工業高等専門学校 入学者数、収容定員、在籍学生数（公式サイト 情報公開）", url: "https://www.fukui-nct.ac.jp/wp/wp-content/uploads/2026/10/Students-1.pdf" },
    { label: "福井工業高等専門学校 学生寮（公式サイト）", url: "https://www.fukui-nct.ac.jp/facility/sd/" },
    { label: "福井工業高等専門学校 卒業生の方へ（公式サイト、同窓会「進和会」リンク）", url: "https://www.fukui-nct.ac.jp/user_graduate" },
    { label: "福井高専地域連携アカデミア（公式サイト）", url: "https://www.fukui-nct.ac.jp/cooperation/academia/" },
    { label: "National Institute of Technology, Fukui College（公式サイト英語ページ）", url: "https://www.fukui-nct.ac.jp/en" },
    { label: "旧英語名 Fukui National College of Technology の所属表記（J-STAGE）", url: "https://www.jstage.jst.go.jp/article/jssep/23/0/23_135/_article/-char/en" }
  ],
  lineages: [
    {
      id: "M", label: "機械系",
      names: [
        { slug: "kikai", name: "機械工学科", from: 1965, to: 2025 }
      ],
      successor: { lineage: "F", course: "kikai" }
    },
    {
      id: "E", label: "電気系",
      names: [
        { slug: "denki", name: "電気工学科", from: 1965, to: 2004 },
        { slug: "denkidenshi", name: "電気電子工学科", from: 2005, to: 2025, change: "改称" }
      ],
      successor: { lineage: "F", course: "denkidenshi" }
    },
    {
      id: "J", label: "電子情報系",
      names: [
        { slug: "denshijoho", name: "電子情報工学科", from: 1988, to: 2025 }
      ],
      successor: { lineage: "F", course: "joho" }
    },
    {
      id: "C", label: "化学系",
      names: [
        { slug: "kogyokagaku", name: "工業化学科", from: 1965, to: 1994 },
        { slug: "busshitsu", name: "物質工学科", from: 1995, to: 2025, change: "改組" }
      ],
      successor: { lineage: "F" }
    },
    {
      id: "Z", label: "土木系",
      names: [
        { slug: "doboku", name: "土木工学科", from: 1970, to: 1992 },
        { slug: "kankyotoshi", name: "環境都市工学科", from: 1993, to: 2025, change: "改組" }
      ],
      successor: { lineage: "F", course: "toshikenchiku" }
    },
    {
      id: "F", label: "未来社会デザイン工学系",
      names: [
        { slug: "miraishakai", name: "未来社会デザイン工学科", from: 2026, to: null, change: "改組" }
      ],
      predecessors: ["M", "E", "J", "C", "Z"],
      courses: [
        { slug: "kikai", name: "機械系", lineage: "M" },
        { slug: "denkidenshi", name: "電気電子系", lineage: "E" },
        { slug: "joho", name: "情報系", lineage: "J" },
        { slug: "zairyoseibutsu", name: "材料・生物系" },
        { slug: "toshikenchiku", name: "都市・建築系", lineage: "Z" }
      ]
    }
  ]
};
