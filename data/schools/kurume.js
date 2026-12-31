// 久留米工業高等専門学校 学科変遷データ
// 出典: 久留米高専 公式サイト「沿革」 https://www.kurume-nct.ac.jp/ON/president/enkaku.html
//
// 確認済み: 1964年4月 機械工学科（2学級）・電気工学科・工業化学科・金属工学科の4学科5学級で開校。
//   1987年4月 金属工学科→材料工学科（改組）、1991年4月 機械工学科の1学級を制御情報工学科に改組、
//   1996年4月 工業化学科→生物応用化学科（改組）、2001年4月 電気工学科→電気電子工学科（名称変更）、
//   2017年4月 材料工学科→材料システム工学科（名称変更）。
// 未反映: 2027年4月に制御情報工学科を情報科学科（定員70名、3コース）に改組する構想が公表されているが、
//   認可前の構想段階（2026年12月時点）なので入れていない。実現したら J 系統に追加する。
// 前身の久留米高等工業学校（1939年）・久留米工業短期大学（1958年）・附属工業高等学校（1961年）は高専ではないので
//   founded は高専としての最初の入学年 1964 にした。
// 学科色: 公式に定めたものは確認できなかったので書いていない。
// 学校紹介の出典（2026-12-31 調査）:
//   歴代校長・学生数・寮名・英語名は 令和8年度 学校要覧 PDF（youran_2026.pdf）の沿革・定員現員・学生寮・各ページ下部の英語名で確認。
//   七代以降は公式サイト「沿革」にも同じ記載。学生数は「入学関係情報」adm-info.html の本科在学生数（1,064）と一致。
//   校訓: 公式サイト・学校要覧ともに「校訓」の記載はなく（「教育理念」のみ）、書いていない。
//   nameEn: 学校要覧は "National Institute of Technology (KOSEN), Kurume College"、英語ページのヘッダは
//     "National Institute of Technology, Kurume College"（KOSEN なし）。学校要覧の形を採った。
//   abbrEn "KNCT": 公式英語ページ "Access to KNCT"（css2/eng/AccessToKNCT.html）で使用を確認。
//   nameEnFormer "Kurume National College of Technology": 久留米高専の公式サイト内では見つからず、
//     高専機構サイトの全国高専リンク一覧と本校教員の論文所属表記（J-STAGE, 2006）で確認（公式では未確認）。
//   同窓会: 公式サイト「卒業生の方へ」からリンクされる「同窓会久留米工業会」。
//   教職員一覧: 公式サイトは学科ごとの「教員情報」ページ（/faculty/<学科>/staff）に分かれている。全教員（一般科目含む）を1ページに
//     載せている地域連携共創センターの「研究者情報・研究シーズ一覧」を links の教職員一覧にした。
//   supporters: テクノネット久留米（平成24年設立。会則第2条「久留米高専の教育研究に協力する」地元企業・個人・自治体の会。公式サイト内ページ）。
window.KOSEN_SCHOOLS = window.KOSEN_SCHOOLS || {};
window.KOSEN_SCHOOLS.kurume = {
  id: "kurume",
  name: "久留米工業高等専門学校",
  short: "久留米高専",
  type: "国立",
  pref: "福岡県",
  founded: 1964,
  nameEn: "National Institute of Technology (KOSEN), Kurume College",   // 学校要覧 令和8年度（英語ページのヘッダは "National Institute of Technology, Kurume College"）
  nameEnFormer: "Kurume National College of Technology",   // verified: false（出典: 高専機構サイト 全国高専リンク一覧、J-STAGE 論文所属表記。公式サイト内では未確認）
  abbrEn: "KNCT",   // 公式英語ページ "Access to KNCT"
  // 歴代校長（出典: 学校要覧 令和8年度 沿革、公式サイト 沿革）。to は次の校長の就任月
  principals: [
    { name: "和栗明", from: "1964-04", to: "1976-07" },
    { name: "園田正明", from: "1976-07", to: "1984-04" },
    { name: "西川兼康", from: "1984-04", to: "1989-04" },
    { name: "長谷川修", from: "1989-04", to: "1994-04" },
    { name: "谷口宏", from: "1994-04", to: "1999-04" },
    { name: "栁謙一", from: "1999-04", to: "2005-04" },
    { name: "前田三男", from: "2005-04", to: "2010-04" },
    { name: "上田孝", from: "2010-04", to: "2015-04" },
    { name: "三川譲二", from: "2015-04", to: "2020-04" },
    { name: "本庄春雄", from: "2020-04", to: "2022-04" },
    { name: "松村晶", from: "2022-04", to: "2025-04" },
    { name: "南新平", from: "2025-04", to: null }
  ],
  principalsAsOf: "2026-12",
  students: { total: 1064, female: 242, asOf: "2026-05-01" },   // 本科。学校要覧 令和8年度「定員・現員」、入学関係情報ページ
  dorms: ["筑水寮", "つつじ寮"],   // 男子寮・女子寮。「さつき」は筑水寮内の女子エリア（2026年）
  alumni: { name: "久留米工業会", url: "https://komorinokai.jimdofree.com/" },   // サイト名は「同窓会久留米工業会」
  supporters: { name: "テクノネット久留米", url: "https://www.kurume-nct.ac.jp/RCTC/industry/tnet.html" },   // 平成24年設立。久留米高専の教育研究に協力する地元企業等の会（公式サイト 地域連携共創センター内）
  links: [
    { label: "公式サイト", url: "https://www.kurume-nct.ac.jp/" },
    { label: "沿革", url: "https://www.kurume-nct.ac.jp/ON/president/enkaku.html" },
    { label: "教職員一覧", url: "https://www.kurume-nct.ac.jp/RCTC/academic/research.html" }
  ],
  sources: [
    { label: "久留米工業高等専門学校 沿革（公式サイト）", url: "https://www.kurume-nct.ac.jp/ON/president/enkaku.html" },
    { label: "久留米工業高等専門学校 公式サイト トップ（現行学科名）", url: "https://www.kurume-nct.ac.jp/" },
    { label: "久留米高専 学校要覧（令和8年度）", url: "https://www.kurume-nct.ac.jp/kikaku/Youran/youran_2026.pdf" },
    { label: "久留米高専 学校要覧 一覧（公式サイト）", url: "https://www.kurume-nct.ac.jp/kikaku/Gakkou_Youran.html" },
    { label: "久留米高専 入学関係情報・在籍学生数（公式サイト）", url: "http://www.kurume-nct.ac.jp/kikaku/KyoikuKenkyu/adm-info.html" },
    { label: "久留米高専 学生寮（公式サイト）", url: "https://www.kurume-nct.ac.jp/info/dormitory" },
    { label: "久留米高専 校長挨拶（公式サイト）", url: "https://www.kurume-nct.ac.jp/ON/president/kochoaisatu.html" },
    { label: "久留米高専 卒業生の方へ（公式サイト・同窓会リンク）", url: "https://www.kurume-nct.ac.jp/graduate" },
    { label: "同窓会久留米工業会（同窓会公式サイト）", url: "https://komorinokai.jimdofree.com/" },
    { label: "久留米高専 英語ページ（公式サイト）", url: "https://www.kurume-nct.ac.jp/e" },
    { label: "久留米高専 Access to KNCT（公式サイト英語ページ）", url: "https://www.kurume-nct.ac.jp/css2/eng/AccessToKNCT.html" },
    { label: "高専機構 全国高専リンク一覧（英語・旧英語名）", url: "https://www.kosen-k.go.jp/en/nationwide/all_kosen_linkmap" },
    { label: "J-STAGE 日本ロボット学会誌 24巻1号（所属表記 Kurume National College of Technology）", url: "https://www.jstage.jst.go.jp/article/jrsj1983/24/1/24_1_20/_article/-char/en" },
    { label: "久留米高専 研究者情報・研究シーズ一覧（公式サイト 地域連携共創センター）", url: "https://www.kurume-nct.ac.jp/RCTC/academic/research.html" },
    { label: "久留米高専 学科・専攻科等（公式サイト・学科ごとの教員情報の入口）", url: "https://www.kurume-nct.ac.jp/faculty" },
    { label: "テクノネット久留米（公式サイト）", url: "https://www.kurume-nct.ac.jp/RCTC/industry/tnet.html" },
    { label: "テクノネット久留米 会則・入会（公式サイト）", url: "https://www.kurume-nct.ac.jp/RCTC/industry/bylaw.html" }
  ],
  lineages: [
    {
      id: "M", label: "機械系",
      names: [
        { slug: "kikai", name: "機械工学科", from: 1964, to: null }
      ]
    },
    {
      id: "E", label: "電気系",
      names: [
        { slug: "denki", name: "電気工学科", from: 1964, to: 2000 },
        { slug: "denkidenshi", name: "電気電子工学科", from: 2001, to: null, change: "改称" }
      ]
    },
    {
      id: "J", label: "制御情報系",
      names: [
        { slug: "seigyojoho", name: "制御情報工学科", from: 1991, to: null }
      ]
    },
    {
      id: "C", label: "化学系",
      names: [
        { slug: "kogyokagaku", name: "工業化学科", from: 1964, to: 1995 },
        { slug: "seibutsuoyokagaku", name: "生物応用化学科", from: 1996, to: null, change: "改組" }
      ]
    },
    {
      id: "K", label: "材料系",
      names: [
        { slug: "kinzoku", name: "金属工学科", from: 1964, to: 1986 },
        { slug: "zairyo", name: "材料工学科", from: 1987, to: 2016, change: "改組" },
        { slug: "zairyosystem", name: "材料システム工学科", from: 2017, to: null, change: "改称" }
      ]
    }
  ]
};
