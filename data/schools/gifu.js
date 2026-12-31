// 岐阜工業高等専門学校 学科変遷データ
// 出典: 岐阜高専 公式サイト「沿革」 https://www.gifu-nct.ac.jp/about/history/
//
// 未確認点: 学科色は公式に確認できなかったため書いていない。
window.KOSEN_SCHOOLS = window.KOSEN_SCHOOLS || {};
window.KOSEN_SCHOOLS.gifu = {
  id: "gifu",
  name: "岐阜工業高等専門学校",
  short: "岐阜高専",
  type: "国立",
  pref: "岐阜県",
  founded: 1963,
  nameEn: "National Institute of Technology (KOSEN), Gifu College",   // 学校要覧2026・公式サイト英語ページ
  nameEnFormer: "Gifu National College of Technology",               // 高専機構化前の英語名。公式サイト英語版 College Bulletin の沿革で確認
  // 歴代校長（出典: 公式サイト「沿革」。退任月は後任の就任月で揃えた）。from/to は "YYYY-MM"、to が null なら現職
  principals: [
    { name: "飯沼弘司", from: "1963-04", to: "1978-04" },
    { name: "古屋善正", from: "1978-04", to: "1984-04" },
    { name: "脇田仁", from: "1984-04", to: "1991-04" },
    { name: "沖津昭慶", from: "1991-04", to: "1998-04" },
    { name: "小﨑正光", from: "1998-04", to: "2006-04" },
    { name: "榊原建樹", from: "2006-04", to: "2011-04" },
    { name: "北田敏廣", from: "2011-04", to: "2016-04" },
    { name: "伊藤義人", from: "2016-04", to: "2021-04" },
    { name: "伊津野真一", from: "2021-04", to: "2025-04" },
    { name: "大塚友彦", from: "2025-04", to: null }
  ],
  principalsAsOf: "2026-12",
  students: { total: 1054, female: 275, asOf: "2026-04-01" },   // 本科。公式サイト「学生の定員および現員」（令和8年4月1日現在）
  dorms: ["雄志寮"],
  alumni: { name: "若鮎会（岐阜工業高等専門学校同窓会）", url: "https://www.wakaayu.org/" },
  supporters: { name: "岐阜工業高等専門学校地域連携協力会", url: "https://www.gifu-nct.ac.jp/cooperative/" },
  links: [
    { label: "公式サイト", url: "https://www.gifu-nct.ac.jp/" },
    { label: "沿革", url: "https://www.gifu-nct.ac.jp/about/history/" },
    { label: "学校要覧", url: "https://www.gifu-nct.ac.jp/about/outline/" },
    { label: "教職員一覧", url: "https://www.gifu-nct.ac.jp/research/teachers/" }
  ],
  sources: [
    { label: "岐阜工業高等専門学校 沿革（公式サイト）", url: "https://www.gifu-nct.ac.jp/about/history/" },
    { label: "岐阜工業高等専門学校 校長からのメッセージ（公式サイト）", url: "https://www.gifu-nct.ac.jp/about/message/" },
    { label: "岐阜工業高等専門学校 学生の定員および現員（公式サイト）", url: "https://www.gifu-nct.ac.jp/about/capacity/" },
    { label: "岐阜工業高等専門学校 学生寮「雄志寮」（公式サイト）", url: "https://www.gifu-nct.ac.jp/ryou/" },
    { label: "岐阜工業高等専門学校 卒業生の方へ（公式サイト、同窓会「若鮎会」リンク）", url: "https://www.gifu-nct.ac.jp/graduate/" },
    { label: "岐阜工業高等専門学校地域連携協力会（公式サイト）", url: "https://www.gifu-nct.ac.jp/cooperative/" },
    { label: "岐阜工業高等専門学校 令和8年度学校要覧（公式サイト）", url: "https://www.gifu-nct.ac.jp/about/outline/youran2026_J.pdf" },
    { label: "National Institute of Technology, Gifu College — College Bulletin（公式サイト英語版、旧英語名の確認）", url: "https://www.gifu-nct.ac.jp/eng/bulletin.pdf" }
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
        { slug: "denki", name: "電気工学科", from: 1963, to: 1999 },
        { slug: "denkijoho", name: "電気情報工学科", from: 2000, to: null, change: "改組" }
      ]
    },
    {
      id: "D", label: "電子制御系",
      names: [
        { slug: "denshiseigyo", name: "電子制御工学科", from: 1988, to: null }
      ]
    },
    {
      id: "Z", label: "土木系",
      names: [
        { slug: "doboku", name: "土木工学科", from: 1963, to: 1992 },
        { slug: "kankyotoshi", name: "環境都市工学科", from: 1993, to: null, change: "改組" }
      ]
    },
    {
      id: "A", label: "建築系",
      names: [
        { slug: "kenchiku", name: "建築学科", from: 1968, to: null }
      ]
    }
  ]
};
