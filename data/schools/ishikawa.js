// 石川工業高等専門学校 学科変遷データ
// 出典: 石川高専 公式サイト「沿革」 https://www.ishikawa-nct.ac.jp/outline/history.html
//
// 開校以来、学科名の変更は土木工学科→環境都市工学科（平成6年4月改組）のみ。
// 未確認点: 学科色は公式に確認できなかったため書いていない。
//           令和7年度に各学科へ「情報融合コース」を置く計画が報じられているが、公式沿革・学科ページで確認できなかったので入れていない。
window.KOSEN_SCHOOLS = window.KOSEN_SCHOOLS || {};
window.KOSEN_SCHOOLS.ishikawa = {
  id: "ishikawa",
  name: "石川工業高等専門学校",
  short: "石川高専",
  type: "国立",
  pref: "石川県",
  founded: 1965,
  nameEn: "National Institute of Technology, Ishikawa College",   // 公式サイト英語ページ
  nameEnFormer: "Ishikawa National College of Technology",       // 高専機構化前の英語名。公式サイトには残っていないので論文の所属表記（J-STAGE）で確認
  // 歴代校長（出典: 学校要覧2026「歴代校長」）。from/to は "YYYY-MM"、to が null なら現職
  principals: [
    { name: "永井時一", from: "1965-04", to: "1973-04" },
    { name: "三輪武雄", from: "1973-04", to: "1979-04" },
    { name: "喜内敏", from: "1979-04", to: "1986-03" },
    { name: "枷場重正", from: "1986-04", to: "1990-03" },
    { name: "横山恭男", from: "1990-04", to: "1998-03" },
    { name: "松村文夫", from: "1998-04", to: "2004-03" },
    { name: "金岡千嘉男", from: "2004-04", to: "2011-03" },
    { name: "村本健一郎", from: "2011-04", to: "2016-03" },
    { name: "須田義昭", from: "2016-04", to: "2022-03" },
    { name: "嶋倉剛", from: "2022-04", to: "2024-03" },
    { name: "富田大志", from: "2024-04", to: null }
  ],
  principalsAsOf: "2026-12",
  students: { total: 1070, female: 324, asOf: "2026-04-01" },   // 本科。学校要覧2026「在学者数」（R8.4.1現在）
  dorms: ["有朋寮"],
  alumni: { name: "石川高専同窓会", url: "https://www.ishikawa-nct.ac.jp/dousou/" },
  supporters: { name: "石川工業高等専門学校技術振興交流会", url: "https://www.ishikawa-nct.ac.jp/sinkoukai/" },
  links: [
    { label: "公式サイト", url: "https://www.ishikawa-nct.ac.jp/" },
    { label: "沿革", url: "https://www.ishikawa-nct.ac.jp/outline/history.html" },
    { label: "学科紹介", url: "https://www.ishikawa-nct.ac.jp/dept/" },
    { label: "教職員一覧", url: "https://www.ishikawa-nct.ac.jp/dept/" }
  ],
  sources: [
    { label: "石川工業高等専門学校 沿革（公式サイト）", url: "https://www.ishikawa-nct.ac.jp/outline/history.html" },
    { label: "石川工業高等専門学校 学科紹介（公式サイト）", url: "https://www.ishikawa-nct.ac.jp/dept/" },
    { label: "石川工業高等専門学校 校長挨拶（公式サイト）", url: "https://www.ishikawa-nct.ac.jp/outline/president.html" },
    { label: "石川工業高等専門学校 学校要覧2026（公式サイト、歴代校長・在学者数）", url: "https://www.ishikawa-nct.ac.jp/uploads/media/Bd9pQ2GgVAA" },
    { label: "石川工業高等専門学校 学生寮（有朋寮）（公式サイト）", url: "https://www.ishikawa-nct.ac.jp/cam/dormitory/" },
    { label: "石川高専同窓会（公式サイト）", url: "https://www.ishikawa-nct.ac.jp/dousou/" },
    { label: "石川工業高等専門学校 技術振興交流会（公式サイト）", url: "https://www.ishikawa-nct.ac.jp/sinkoukai/" },
    { label: "National Institute of Technology, Ishikawa College（公式サイト英語ページ）", url: "https://www.ishikawa-nct.ac.jp/eng/" },
    { label: "旧英語名 Ishikawa National College of Technology の所属表記（J-STAGE 電気学会論文誌C 2009）", url: "https://www.jstage.jst.go.jp/article/ieejeiss/129/9/129_9_1655/_article/-char/en" }
  ],
  lineages: [
    {
      id: "M", label: "機械系",
      names: [
        { slug: "kikai", name: "機械工学科", from: 1965, to: null }
      ]
    },
    {
      id: "E", label: "電気系",
      names: [
        { slug: "denki", name: "電気工学科", from: 1965, to: null }
      ]
    },
    {
      id: "J", label: "電子情報系",
      names: [
        { slug: "denshijoho", name: "電子情報工学科", from: 1987, to: null }
      ]
    },
    {
      id: "Z", label: "土木系",
      names: [
        { slug: "doboku", name: "土木工学科", from: 1965, to: 1993 },
        { slug: "kankyotoshi", name: "環境都市工学科", from: 1994, to: null, change: "改組" }
      ]
    },
    {
      id: "A", label: "建築系",
      names: [
        { slug: "kenchiku", name: "建築学科", from: 1970, to: null }
      ]
    }
  ]
};
