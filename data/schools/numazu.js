// 沼津工業高等専門学校 学科変遷データ
// 出典: 沼津高専 公式サイト「学校概要」内の沿革 https://www.numazu-ct.ac.jp/college/outline/
//
// 1992年4月、機械工学科（2学級）を機械工学科（1学級）と制御情報工学科（1学級）に改組。
// 制御情報工学科は機械工学科から分かれてできた学科なので別系統として置き、機械工学科は継続扱い。
// 1999年4月の電気工学科→電気電子工学科は公式沿革の表記どおり「改組」。
// 未確認点: 学科色は公式に確認できなかったため書いていない。
//   - 学校紹介: 歴代校長の一覧が公式サイトにないため、初代 井形厚臣（1962-04〜1964-04）は Wikipedia による（verified: false）。現職 山田光太郎 は公式（2026年4月 入学式、概要2026）。
window.KOSEN_SCHOOLS = window.KOSEN_SCHOOLS || {};
window.KOSEN_SCHOOLS.numazu = {
  id: "numazu",
  name: "沼津工業高等専門学校",
  short: "沼津高専",
  type: "国立",
  pref: "静岡県",
  founded: 1962,
  nameEn: "National Institute of Technology (KOSEN), Numazu College",   // 概要2026・公式サイト英語ページ
  nameEnFormer: "Numazu National College of Technology",               // 高専機構化前の英語名。公式サイトの概要2013（PDF）で確認
  // 歴代校長。公式サイトに一覧がないため初代と現職のみ。初代の氏名・年はWikipediaによる（verified: false）。
  // 現職 山田光太郎 は公式サイト「令和8年度入学式を挙行」（2026年4月6日）と概要2026で確認
  principals: [
    { name: "井形厚臣", from: "1962-04", to: "1964-04", verified: false },
    { name: "山田光太郎", from: "2026-04", to: null }
  ],
  principalsAsOf: "2026-12",
  students: { total: 1023, female: 207, asOf: "2026-04-01" },   // 本科。公式サイト「学生定員及び現員等」（令和8年4月1日現在）
  dorms: ["翔峰寮", "栄峰寮", "光峰寮", "優峰寮", "明峰寮", "清峰寮", "秀峰寮"],
  alumni: { name: "沼津高専同窓会", url: "https://www.nct-dsk.com/" },
  links: [
    { label: "公式サイト", url: "https://www.numazu-ct.ac.jp/" },
    { label: "沿革（学校概要）", url: "https://www.numazu-ct.ac.jp/college/outline/" },
    { label: "学科・専攻科", url: "https://www.numazu-ct.ac.jp/department/" },
    { label: "教職員一覧", url: "https://research.kosen-k.go.jp/researcher-list?affiliation=6600" }
  ],
  sources: [
    { label: "沼津工業高等専門学校 学校概要・沿革（公式サイト）", url: "https://www.numazu-ct.ac.jp/college/outline/" },
    { label: "沼津工業高等専門学校 校長挨拶（公式サイト）", url: "https://www.numazu-ct.ac.jp/college/president/" },
    { label: "沼津工業高等専門学校 令和8年度入学式を挙行（公式サイト）", url: "https://www.numazu-ct.ac.jp/news/14214/" },
    { label: "沼津工業高等専門学校 概要2026（公式サイト）", url: "https://www.numazu-ct.ac.jp/wp-content/uploads/2026/07/gaiyou2026.pdf" },
    { label: "沼津工業高等専門学校 学生定員及び現員等（公式サイト）", url: "https://www.numazu-ct.ac.jp/college/data_student/" },
    { label: "沼津工業高等専門学校 学生寮（公式サイト）", url: "https://www.numazu-ct.ac.jp/campuslife/dormitory/" },
    { label: "沼津工業高等専門学校 卒業生の方（公式サイト、同窓会HPリンク）", url: "https://www.numazu-ct.ac.jp/for-graduate/" },
    { label: "沼津工業高等専門学校 概要2013（公式サイト、旧英語名の確認）", url: "https://www.numazu-ct.ac.jp/document/college/magazine/gaiyou2013.pdf" },
    { label: "沼津工業高等専門学校 歴代校長（Wikipedia、初代のみ参照）", url: "https://ja.wikipedia.org/wiki/沼津工業高等専門学校" }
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
        { slug: "denkidenshi", name: "電気電子工学科", from: 1999, to: null, change: "改組" }
      ]
    },
    {
      id: "D", label: "電子制御系",
      names: [
        { slug: "denshiseigyo", name: "電子制御工学科", from: 1986, to: null }
      ]
    },
    {
      id: "S", label: "制御情報系",
      names: [
        { slug: "seigyojoho", name: "制御情報工学科", from: 1992, to: null }
      ]
    },
    {
      id: "C", label: "化学系",
      names: [
        { slug: "kogyokagaku", name: "工業化学科", from: 1966, to: 1988 },
        { slug: "busshitsu", name: "物質工学科", from: 1989, to: null, change: "改組" }
      ]
    }
  ]
};
