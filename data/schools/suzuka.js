// 鈴鹿工業高等専門学校 学科変遷データ
// 出典: 鈴鹿高専 公式サイト「沿革」 https://www.suzuka-ct.ac.jp/guide/guide_index/school/history/
//
// 1997年4月、工業化学科を生物応用化学科に改組し応用化学・生物化学の2コース制を開設（公式沿革）。
// 現在もこの2コースが置かれているか公式で確認できなかったので courses には入れていない。
// 未確認点: 学科色は公式に確認できなかったため書いていない。
window.KOSEN_SCHOOLS = window.KOSEN_SCHOOLS || {};
window.KOSEN_SCHOOLS.suzuka = {
  id: "suzuka",
  name: "鈴鹿工業高等専門学校",
  short: "鈴鹿高専",
  type: "国立",
  pref: "三重県",
  founded: 1962,
  nameEn: "National Institute of Technology (KOSEN), Suzuka College",   // 公式サイト英語ページ
  nameEnFormer: "Suzuka National College of Technology",               // 高専機構化前の英語名。公式サイト英語ページには残っていないので論文の所属表記（J-STAGE）で確認
  abbrEn: "SNCT",   // 公式サイトのURL（/admission/admission_index/snct_intro/）と高専祭サイト（snct-fes.info）で使われている略称
  // 歴代校長（出典: 公式サイト「沿革」）。from/to は "YYYY-MM"、to が null なら現職
  principals: [
    { name: "木村和三郎", from: "1962-04", to: "1977-04" },
    { name: "矢野弥", from: "1977-04", to: "1985-04" },
    { name: "久保田郁夫", from: "1985-04", to: "1993-04" },
    { name: "戸田成一", from: "1993-04", to: "1998-07" },
    { name: "勝山正嗣", from: "1998-07", to: "2003-10" },
    { name: "中根孝司", from: "2003-10", to: "2007-04" },
    { name: "高橋誠記", from: "2007-04", to: "2012-04" },
    { name: "新田保次", from: "2012-04", to: "2018-04" },
    { name: "吉田潤一", from: "2018-04", to: "2019-12" },
    { name: "林祐司", from: "2020-01", to: "2020-03" },
    { name: "竹茂求", from: "2020-04", to: "2024-03" },
    { name: "藤本愼司", from: "2024-04", to: null }
  ],
  principalsAsOf: "2026-12",
  students: { total: 1069, female: 331, asOf: "2026-04-01" },   // 本科。公式サイト「統計情報」在籍者数（令和8年4月1日現在）
  dorms: ["青峰寮"],
  alumni: { name: "青峰同窓会", url: "http://www.suzuka-ct.ac.jp/~almn/" },
  supporters: { name: "鈴鹿高専テクノプラザ", url: "http://www.suzuka-ct.ac.jp/facilities/techno-plaza/" },
  links: [
    { label: "公式サイト", url: "https://www.suzuka-ct.ac.jp/" },
    { label: "沿革", url: "https://www.suzuka-ct.ac.jp/guide/guide_index/school/history/" },
    { label: "学科・専攻科", url: "https://www.suzuka-ct.ac.jp/department/department_index/" },
    { label: "教職員一覧", url: "https://www.suzuka-ct.ac.jp/corporation/db/" }
  ],
  sources: [
    { label: "鈴鹿工業高等専門学校 沿革（公式サイト）", url: "https://www.suzuka-ct.ac.jp/guide/guide_index/school/history/" },
    { label: "鈴鹿工業高等専門学校 校長挨拶（公式サイト）", url: "https://www.suzuka-ct.ac.jp/guide/guide_index/greeting" },
    { label: "鈴鹿工業高等専門学校 統計情報（公式サイト、在籍者数）", url: "https://www.suzuka-ct.ac.jp/guide/guide_index/school/statistics/" },
    { label: "鈴鹿工業高等専門学校 青峰寮（公式サイト）", url: "https://www.suzuka-ct.ac.jp/guide/guide_index/facility/domitory/" },
    { label: "青峰同窓会（鈴鹿高専同窓会）", url: "http://www.suzuka-ct.ac.jp/~almn/" },
    { label: "鈴鹿高専テクノプラザ（公式サイト）", url: "http://www.suzuka-ct.ac.jp/facilities/techno-plaza/" },
    { label: "National Institute of Technology (KOSEN), Suzuka College（公式サイト英語ページ）", url: "https://www.suzuka-ct.ac.jp/english/" },
    { label: "旧英語名 Suzuka National College of Technology の所属表記（J-STAGE 工学教育 2008）", url: "https://www.jstage.jst.go.jp/article/jsee/56/3/56_3_3_68/_article/-char/en" }
  ],
  lineages: [
    {
      id: "M", label: "機械系",
      names: [
        { slug: "kikai", name: "機械工学科", from: 1962, to: null }
      ]
    },
    {
      id: "E", label: "電気系",
      names: [
        { slug: "denki", name: "電気工学科", from: 1962, to: 2002 },
        { slug: "denkidenshi", name: "電気電子工学科", from: 2003, to: null, change: "改称" }
      ]
    },
    {
      id: "J", label: "電子情報系",
      names: [
        { slug: "denshijoho", name: "電子情報工学科", from: 1989, to: null }
      ]
    },
    {
      id: "C", label: "化学系",
      names: [
        { slug: "kogyokagaku", name: "工業化学科", from: 1962, to: 1996 },
        { slug: "seibutsuoyokagaku", name: "生物応用化学科", from: 1997, to: null, change: "改組" }
      ]
    },
    {
      id: "K", label: "材料系",
      names: [
        { slug: "kinzoku", name: "金属工学科", from: 1966, to: 1985 },
        { slug: "zairyo", name: "材料工学科", from: 1986, to: null, change: "改組" }
      ]
    }
  ]
};
