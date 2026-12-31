// 明石工業高等専門学校 学科変遷データ
// 出典: 明石高専 公式サイト「沿革」 http://www.akashi.ac.jp/guide/mark.html
//
// 未確認点: 学科の設置・改組はすべて公式沿革で確認。校長は第十二代 土居信数の退任月と現職 金寺登の就任月が公式で未確認（2026-03 / 2026-04 は推定、verified: false）。
// 補足: 電気情報工学科には4年次から情報コース・電気電子コースのコース分けがある（公式の自己点検資料に「4年次以降コース制」とあるが、
//       コース名と設置年は公式沿革にないので courses には入れていない）。
// 学科色: 公式に定められていることが確認できなかったので書いていない。
window.KOSEN_SCHOOLS = window.KOSEN_SCHOOLS || {};
window.KOSEN_SCHOOLS.akashi = {
  id: "akashi",
  name: "明石工業高等専門学校",
  short: "明石高専",
  type: "国立",
  pref: "兵庫県",
  founded: 1962,
  // 学校紹介（出典: 公式サイト「歴代校長一覧」PDF、校長挨拶、情報公開「収容定員・入学定員・入学者数・在籍者数」、学生寮、同窓会）
  // 公式サイトに英語ページがないので、英語名は大学改革支援・学位授与機構の英文評価報告書の表記。
  nameEn: "National Institute of Technology, Akashi College",
  nameEnFormer: "Akashi National College of Technology",   // 2004年の高専機構化前の英語名（論文の所属表記、同窓会「明石高専建築会」のURL anctkenchikukai）
  abbrEn: "ANCT",                                           // 同窓会「明石高専建築会」のURL（anctkenchikukai.sakura.ne.jp）での使用のみ確認
  // motto: 公式サイトに校訓の記載なし（「本校の使命と教育目標」のみ）
  // 歴代校長一覧PDFは第十二代 土居信数（令和4年4月1日〜）まで。現職の金寺登は校長挨拶ページで確認。
  // 金寺登の就任年月は公式で未確認（科研費DBでは2025年時点で宇部高専校長）→ 2026-04 は推定で verified: false。昭和46年4月1〜5日の事務取扱 大坪経之は入れていない。
  principals: [
    { name: "村田治郎", from: "1962-04", to: "1971-03" },
    { name: "鷲尾健三", from: "1971-04", to: "1978-04" },
    { name: "荒木謙一", from: "1978-04", to: "1985-03" },
    { name: "佐藤讓", from: "1985-04", to: "1992-12" },
    { name: "大谷巖", from: "1992-12", to: "1997-03" },
    { name: "近藤昌彦", from: "1997-04", to: "2001-03" },
    { name: "行田博", from: "2001-04", to: "2003-11" },
    { name: "髙久晴", from: "2003-12", to: "2008-03" },
    { name: "京兼純", from: "2008-04", to: "2015-03" },
    { name: "笠井秀明", from: "2015-04", to: "2020-03" },
    { name: "神戸宣明", from: "2020-04", to: "2022-03" },
    { name: "土居信数", from: "2022-04", to: "2026-03", verified: false },
    { name: "金寺登", from: "2026-04", to: null, verified: false }
  ],
  principalsAsOf: "2026-12",
  students: { total: 844, female: 257, asOf: "2026-05-01" },   // 本科計（留学生21名を含む）
  dorms: ["潮寮"],
  alumni: { name: "明石工業高等専門学校同窓会", url: "https://www.akashi.ac.jp/for/alumni.html" },   // 独自サイトなし（公式サイト内の同窓会ページ）
  // supporters: 協力会・技術振興会にあたる会は公式サイトで見つからなかった（寄附・ネーミングライツのみ）
  links: [
    { label: "公式サイト", url: "https://www.akashi.ac.jp/" },
    { label: "沿革", url: "http://www.akashi.ac.jp/guide/mark.html" },
    { label: "教職員一覧", url: "https://www.akashi.ac.jp/education-and-research/researcher.html" }
  ],
  sources: [
    { label: "明石工業高等専門学校 沿革（公式サイト）", url: "http://www.akashi.ac.jp/guide/mark.html" },
    { label: "明石高専 自己点検・評価報告書 目的・目標（公式サイト PDF）", url: "http://www.akashi.ac.jp/guide/o7en060000000bbl-att/2010selfassessment-goals.pdf" },
    { label: "Wikipedia 明石工業高等専門学校（補助）", url: "https://ja.wikipedia.org/wiki/%E6%98%8E%E7%9F%B3%E5%B7%A5%E6%A5%AD%E9%AB%98%E7%AD%89%E5%B0%82%E9%96%80%E5%AD%A6%E6%A0%A1" },
    { label: "明石高専 歴代校長一覧（公式サイト PDF）", url: "https://www.akashi.ac.jp/guide/o7en060000000av8-att/biub2r00000011v8.pdf" },
    { label: "明石高専 校長挨拶（公式サイト）", url: "https://www.akashi.ac.jp/guide/message.html" },
    { label: "明石高専 収容定員・入学定員・入学者数・在籍者数（公式サイト）", url: "https://www.akashi.ac.jp/guide/information_disclosure/student_data.html" },
    { label: "明石高専 学生寮（公式サイト）", url: "https://www.akashi.ac.jp/dormitory.html" },
    { label: "大学改革支援・学位授与機構 認証評価結果 英文（英語名 National Institute of Technology, Akashi College）", url: "https://www.niad.ac.jp/media/006/201905/no6_1_3_akashi_ke_201903.pdf" },
    { label: "CiNii 論文（旧英語名 Akashi National College of Technology の所属表記）", url: "https://cir.nii.ac.jp/crid/1573668927062745088" },
    { label: "KAKEN 研究者情報 金寺登（2025年時点の所属）", url: "https://nrid.nii.ac.jp/nrid/1000050194931" }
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
        { slug: "denki", name: "電気工学科", from: 1962, to: 1998 },
        { slug: "denkijoho", name: "電気情報工学科", from: 1999, to: null, change: "改組" }
      ]
    },
    {
      id: "Z", label: "土木系",
      names: [
        { slug: "doboku", name: "土木工学科", from: 1962, to: 1993 },
        { slug: "toshisystem", name: "都市システム工学科", from: 1994, to: null, change: "改組" }
      ]
    },
    {
      id: "A", label: "建築系",
      names: [
        { slug: "kenchiku", name: "建築学科", from: 1966, to: null }
      ]
    }
  ]
};
