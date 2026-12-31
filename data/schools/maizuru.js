// 舞鶴工業高等専門学校 学科変遷データ
// 出典: 舞鶴高専 公式サイト「沿革・歴代校長・名誉教授」 https://www.maizuru-ct.ac.jp/introduction/history/
//
// 未確認点: なし（本科の学科の設置・改組・改称はすべて公式沿革で確認）。
// 補足: 1965年開校時の機械工学科は2学級で、1990年にその1学級分を電子制御工学科に改組した（機械工学科は1学級で継続）。
//       2006年から建設システム工学科に「都市環境系」「建築系」の科目履修コースが置かれている（公式沿革）。
// 学科色: 公式に定められていることが確認できなかったので書いていない。
window.KOSEN_SCHOOLS = window.KOSEN_SCHOOLS || {};
window.KOSEN_SCHOOLS.maizuru = {
  id: "maizuru",
  name: "舞鶴工業高等専門学校",
  short: "舞鶴高専",
  type: "国立",
  pref: "京都府",
  founded: 1965,
  // 学校紹介（出典: 公式サイト「歴代校長・名誉教授」PDF、校長からのメッセージ、情報公開「在学者数」PDF、寮生活、卒業生の方へ、学校概要2025）
  nameEn: "National Institute of Technology (KOSEN), Maizuru College",
  nameEnFormer: "Maizuru National College of Technology",   // 紀要の英題 "Bulletin of Maizuru National College of Technology"（37〜50号、CiNii）
  // abbrEn: 公式・同窓会・学会誌で使われている英略称は確認できなかったので書いていない
  // motto: 公式サイトに校訓の記載なし（「使命」「教育目的と三つの方針」のみ）
  principals: [
    { name: "木村作治郎", from: "1965-04", to: "1977-04" },
    { name: "水渡英二", from: "1977-04", to: "1985-03" },
    { name: "東愼之介", from: "1985-04", to: "1992-03" },
    { name: "若林二郎", from: "1992-04", to: "1996-03" },
    { name: "白石成人", from: "1996-04", to: "2001-03" },
    { name: "東邦夫", from: "2001-04", to: "2003-04" },
    { name: "荻野文丸", from: "2003-04", to: "2005-05" },
    { name: "小野紘一", from: "2005-06", to: "2010-03" },
    { name: "太田泰雄", from: "2010-04", to: "2015-03" },
    { name: "齋藤福栄", from: "2015-04", to: "2018-03" },
    { name: "内海康雄", from: "2018-04", to: "2023-03" },
    { name: "林康裕", from: "2023-04", to: null }
  ],
  principalsAsOf: "2026-12",
  students: { total: 782, asOf: "2026-04-01" },   // 本科計。女子数は公式の在学者数PDFに記載なし
  dorms: ["鶴友寮"],
  alumni: { name: "舞鶴工業高等専門学校同窓会", url: "http://dosokai.maizuru-ct.ac.jp/" },
  supporters: { name: "舞鶴高専地域テクノアカデミア", url: "https://www.maizuru-ct.ac.jp/contribution/techno_academia/" },   // 2014年設立の会員企業の会（公式サイト）
  links: [
    { label: "公式サイト", url: "https://www.maizuru-ct.ac.jp/" },
    { label: "沿革", url: "https://www.maizuru-ct.ac.jp/introduction/history/" },
    { label: "教職員一覧", url: "https://www.maizuru-ct.ac.jp/introduction/faculty/" }
  ],
  sources: [
    { label: "舞鶴工業高等専門学校 沿革・歴代校長・名誉教授（公式サイト）", url: "https://www.maizuru-ct.ac.jp/introduction/history/" },
    { label: "舞鶴高専 歴代校長・名誉教授（公式サイト PDF）", url: "https://www.maizuru-ct.ac.jp/wp-content/uploads/2024/06/kouchoumeiyokyoujyu_20240401.pdf" },
    { label: "舞鶴高専 校長からのメッセージ（公式サイト）", url: "https://www.maizuru-ct.ac.jp/introduction/greeting/" },
    { label: "舞鶴高専 学生の入学定員、収容定員及び在学者数 令和8年4月1日現在（公式サイト PDF）", url: "https://www.maizuru-ct.ac.jp/wp-content/uploads/2026/10/number-of-students_r8.pdf" },
    { label: "舞鶴高専 寮生活（公式サイト）", url: "https://www.maizuru-ct.ac.jp/campuslife/dormitory/" },
    { label: "舞鶴高専 卒業生の方へ（公式サイト、同窓会リンク）", url: "https://www.maizuru-ct.ac.jp/graduates/" },
    { label: "舞鶴高専 学校概要2025（公式サイト PDF、英語名）", url: "https://www.maizuru-ct.ac.jp/wp-content/uploads/2025/08/gaiyou2025.pdf" },
    { label: "CiNii 舞鶴工業高等専門学校紀要 書誌（旧英語名 Bulletin of Maizuru National College of Technology）", url: "https://ci.nii.ac.jp/ncid/AA1187256X" }
  ],
  lineages: [
    {
      id: "M", label: "機械系",
      names: [
        { slug: "kikai", name: "機械工学科", from: 1965, to: null }
      ]
    },
    {
      id: "SC", label: "電子制御系",
      names: [
        { slug: "denshiseigyo", name: "電子制御工学科", from: 1990, to: null }
      ],
      predecessors: ["M"]
    },
    {
      id: "E", label: "電気系",
      names: [
        { slug: "denki", name: "電気工学科", from: 1965, to: 2003 },
        { slug: "denkijoho", name: "電気情報工学科", from: 2004, to: null, change: "改称" }
      ]
    },
    {
      id: "Z", label: "土木系",
      names: [
        { slug: "doboku", name: "土木工学科", from: 1970, to: 1993 },
        { slug: "kensetsusystem", name: "建設システム工学科", from: 1994, to: null, change: "改組" }
      ],
      // 2006年度から置かれた科目履修コース（公式沿革）
      courses: [
        { slug: "toshikankyo", name: "都市環境系" },
        { slug: "kenchiku", name: "建築系" }
      ]
    }
  ]
};
