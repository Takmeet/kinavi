// 都城工業高等専門学校 学科変遷データ
// 出典: 都城高専 公式サイト「沿革」 https://www.miyakonojo-nct.ac.jp/guide/history/
//
// 確認済み: 1964年 機械工学科・電気工学科・工業化学科（各定員40）で設置（1964年3月27日法公布、同年4月開校）。
//   1969年4月 建築学科増設。1995年4月 工業化学科→物質工学科（改組）。2007年4月 電気工学科→電気情報工学科（名称変更）。
// 物質工学科に「物質工学コース・生物工学コース」があったとする記述が評価資料にあるが、公式サイトの学科案内では確認できず、
//   設置年も不明なので courses は入れていない。
// 学科色: 公式に定めたものは確認できなかったので書いていない。
// 学校紹介の出典（2026-12-31 調査）:
//   nameEn: 学校要覧2026・公式サイトフッター（National Institute of Technology, Miyakonojo College。学校自身は "(KOSEN)" を入れていない）
//   nameEnFormer: 本校発行の研究報告の英文誌名 "Research Report of Miyakonojo National College of Technology"（J-STAGE）
//   abbrEn: 公式サイト・学校要覧に英略称の使用例が無いので書かない
//   motto: 校訓は公式サイト・学校要覧に無い（教育理念はあるが校訓ではない）ので書かない
//   principals: 公式サイト「組織図・歴代校長」（就任・退任年月日つき）。学校要覧2026と高専機構「高等専門学校50年の歩み」歴代校長一覧でも一致。
//     第6代の姓は公式サイトでは「高見沢」、学校要覧2026・50年の歩みでは「髙見沢」。ここでは文書2点に合わせて髙見沢とした
//   students: 公式サイト「在籍者数及び外国人留学生数」令和8年4月1日現在の本科（留学生5名を含む）
//   dorms: 公式サイト「高千穂寮」・学校要覧2026（高千穂寮は5棟。国際寮・女子寮棟もこの中）
//   alumni: 公式サイトの同窓会リンク先「都城高専同窓会 深山会」
//   supporters: 霧島工業クラブ（一般社団法人）。都城高専を核とした都城圏域企業の異業種交流グループ（高専を囲む会）で、歴代会長は都城高専校長
//     （法人化後は顧問）。出典: 本校 自己評価書（令和2年・NIAD）、地域連携テクノセンターのリンク、霧島工業クラブ概要紹介PDF。
//     サイト http://www.bonchi.jp/kic/ は公式サイトからリンクされているが 2026-12 時点で 403 を返すので url は書いていない
//   教職員一覧: 公式サイト「研究者総覧」（教育情報の公表では「教員紹介・研究業績」）
window.KOSEN_SCHOOLS = window.KOSEN_SCHOOLS || {};
window.KOSEN_SCHOOLS.miyakonojo = {
  id: "miyakonojo",
  name: "都城工業高等専門学校",
  short: "都城高専",
  type: "国立",
  pref: "宮崎県",
  founded: 1964,
  nameEn: "National Institute of Technology, Miyakonojo College",
  nameEnFormer: "Miyakonojo National College of Technology",
  // 歴代校長（公式サイト「組織図・歴代校長」）。from/to は "YYYY-MM"、to が null なら現職
  principals: [
    { name: "吉村恂", from: "1964-04", to: "1971-03" },
    { name: "野口高", from: "1971-04", to: "1979-03" },
    { name: "海江田弘也", from: "1979-04", to: "1983-11" },
    { name: "野口博通", from: "1983-12", to: "1986-11" },
    { name: "篠塚脩", from: "1986-12", to: "1993-03" },
    { name: "髙見沢橄一郎", from: "1993-04", to: "1993-04" },   // 1993年4月14日 在職中に死去
    { name: "江藤守總", from: "1993-07", to: "1998-03" },
    { name: "松浦修平", from: "1998-04", to: "2003-03" },
    { name: "亀井伸雄", from: "2003-04", to: "2005-03" },
    { name: "廣瀨寛", from: "2005-04", to: "2008-03" },
    { name: "三村洋史", from: "2008-04", to: "2013-03" },
    { name: "桑原裕史", from: "2013-04", to: "2018-03" },
    { name: "岩佐健司", from: "2018-04", to: "2021-03" },
    { name: "和田清", from: "2021-04", to: "2023-03" },
    { name: "田村隆弘", from: "2023-04", to: null }
  ],
  principalsAsOf: "2026-12",
  students: { total: 825, female: 265, asOf: "2026-04-01" },   // 本科（留学生5名を含む）。専攻科53名は含めない
  dorms: ["高千穂寮"],
  alumni: { name: "都城高専同窓会 深山会", url: "https://miyakonojo-miyamakai.net" },
  supporters: { name: "霧島工業クラブ" },   // サイト http://www.bonchi.jp/kic/ は現在 403（先頭コメント参照）
  links: [
    { label: "公式サイト", url: "https://www.miyakonojo-nct.ac.jp/" },
    { label: "沿革", url: "https://www.miyakonojo-nct.ac.jp/guide/history/" },
    { label: "教職員一覧", url: "https://www.miyakonojo-nct.ac.jp/guide/researcher/" }
  ],
  sources: [
    { label: "都城工業高等専門学校 沿革（公式サイト）", url: "https://www.miyakonojo-nct.ac.jp/guide/history/" },
    { label: "都城工業高等専門学校 公式サイト トップ（現行学科名）", url: "https://www.miyakonojo-nct.ac.jp/" },
    { label: "都城高専 組織図・歴代校長（公式サイト）", url: "https://www.miyakonojo-nct.ac.jp/guide/organization/" },
    { label: "都城高専 校長挨拶（公式サイト）", url: "https://www.miyakonojo-nct.ac.jp/guide/greeting/" },
    { label: "都城高専 在籍者数及び外国人留学生数（公式サイト 教育情報の公表）", url: "https://www.miyakonojo-nct.ac.jp/edu-info/students/" },
    { label: "都城高専 高千穂寮（公式サイト）", url: "https://www.miyakonojo-nct.ac.jp/dormitory/" },
    { label: "都城高専 校歌・校章・ロゴマーク（公式サイト）", url: "https://www.miyakonojo-nct.ac.jp/guide/logo/" },
    { label: "都城高専 学校要覧 2026（PDF）", url: "https://www.miyakonojo-nct.ac.jp/guide/2026%E5%AD%A6%E6%A0%A1%E8%A6%81%E8%A6%A7%EF%BC%A0.pdf" },
    { label: "都城工業高等専門学校研究報告（J-STAGE、英文誌名）", url: "https://www.jstage.jst.go.jp/browse/miyako/-char/en" },
    { label: "高専機構 高等専門学校50年の歩み 付属資料（歴代校長一覧）", url: "https://www.kosen-k.go.jp/assets/pdf/about/50th/index/50nenshi_05.pdf" },
    { label: "都城高専 自己評価書（令和2年3月・NIAD。霧島工業クラブとの連携）", url: "https://www.niad.ac.jp/media/006/202003/no6_1_3_miyakonojo_k202003.pdf" },
    { label: "都城高専 地域連携テクノセンター（霧島工業クラブへのリンク）", url: "https://www.miyakonojo-nct.ac.jp/~techcen/" },
    { label: "霧島工業クラブ 概要紹介（PDF）", url: "http://www.bonchi.jp/kic/docu/kic.pdf" }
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
        { slug: "denki", name: "電気工学科", from: 1964, to: 2006 },
        { slug: "denkijoho", name: "電気情報工学科", from: 2007, to: null, change: "改称" }
      ]
    },
    {
      id: "C", label: "化学系",
      names: [
        { slug: "kogyokagaku", name: "工業化学科", from: 1964, to: 1994 },
        { slug: "busshitsu", name: "物質工学科", from: 1995, to: null, change: "改組" }
      ]
    },
    {
      id: "A", label: "建築系",
      names: [
        { slug: "kenchiku", name: "建築学科", from: 1969, to: null }
      ]
    }
  ]
};
