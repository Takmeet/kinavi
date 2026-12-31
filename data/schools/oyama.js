// 小山工業高等専門学校 学科変遷データ
// 出典: 小山高専 公式サイト「沿革」 https://www.oyama-ct.ac.jp/about/outline/history/
//
// 未確認点: なし（学科の設置・改組の年はすべて公式沿革で確認）。
//   - 学科色は公式サイトに記載がないため color は書いていない。
// 補足:
//   - 昭和40年4月 機械工学科・電気工学科・工業化学科で開校。昭和45年4月 建築学科、昭和60年4月 電子制御工学科を新設。
//   - 平成2年4月 工業化学科→物質工学科、平成13年4月 電気工学科→電気情報工学科（いずれも改組）。
//   - 平成25年4月 電気情報工学科と電子制御工学科を統合し電気電子創造工学科を設置。
window.KOSEN_SCHOOLS = window.KOSEN_SCHOOLS || {};
window.KOSEN_SCHOOLS.oyama = {
  id: "oyama",
  name: "小山工業高等専門学校",
  short: "小山高専",
  type: "国立",
  pref: "栃木県",
  founded: 1965,
  // 学校紹介（出典: 公式サイト 英語ページ・学校長あいさつ・学生寮「青嵐寮」・同窓会・地域連携協力会、学校要覧2026「歴代校長」「在籍者数」）
  nameEn: "National Institute of Technology (KOSEN), Oyama College",
  principals: [
    { name: "島津秀雄", from: "1965-04", to: "1974-09" },
    { name: "菅野誠", from: "1975-01", to: "1978-03" },
    { name: "角井宏", from: "1978-04", to: "1986-03" },
    { name: "德平滋", from: "1986-04", to: "1993-03" },
    { name: "山口淳三", from: "1993-04", to: "2001-03" },
    { name: "霜鳥秋則", from: "2001-04", to: "2004-03" },
    { name: "藤本光宏", from: "2004-04", to: "2009-03" },
    { name: "苅谷勇雅", from: "2009-04", to: "2014-03" },
    { name: "大久保惠", from: "2014-04", to: "2020-03" },
    { name: "堀憲之", from: "2020-04", to: "2025-03" },
    { name: "鶴見智", from: "2025-04", to: null }
  ],
  principalsAsOf: "2026-12",
  students: { total: 1016, female: 292, asOf: "2026-05-01" },
  dorms: ["青嵐寮"],
  alumni: { name: "小山高専同窓会", url: "https://www.oyama-ct.ac.jp/dousoukai/" },
  supporters: { name: "小山高専地域連携協力会", url: "https://www.oyama-ct.ac.jp/coop_00/" },
  links: [
    { label: "公式サイト", url: "https://www.oyama-ct.ac.jp/" },
    { label: "沿革", url: "https://www.oyama-ct.ac.jp/about/outline/history/" },
    { label: "学科・専攻科紹介", url: "https://www.oyama-ct.ac.jp/gakka/" },
    { label: "教職員一覧", url: "https://www.oyama-ct.ac.jp/?page_id=104" }
  ],
  sources: [
    { label: "小山工業高等専門学校 沿革（公式サイト）", url: "https://www.oyama-ct.ac.jp/about/outline/history/" },
    { label: "小山高専 学科・専攻科紹介（公式サイト）", url: "https://www.oyama-ct.ac.jp/gakka/" },
    { label: "小山高専 学校要覧2026 歴代校長・在籍者数（公式PDF）", url: "https://www.oyama-ct.ac.jp/wp-content/uploads/2026/12/yoran2026-2.pdf" },
    { label: "小山高専 学校長あいさつ（公式サイト）", url: "https://www.oyama-ct.ac.jp/about/greeting/" },
    { label: "小山高専 English（公式サイト）", url: "https://www.oyama-ct.ac.jp/en/" },
    { label: "小山高専 学生寮「青嵐寮」（公式サイト）", url: "https://www.oyama-ct.ac.jp/college_life/seiranryou/" },
    { label: "小山高専 同窓会（公式サイト）", url: "https://www.oyama-ct.ac.jp/dousoukai/" },
    { label: "小山高専地域連携協力会（公式サイト）", url: "https://www.oyama-ct.ac.jp/coop_00/" }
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
        { slug: "denki", name: "電気工学科", from: 1965, to: 2000 },
        { slug: "denkijoho", name: "電気情報工学科", from: 2001, to: 2012, change: "改組" }
      ],
      successor: { lineage: "X" }
    },
    {
      id: "S", label: "電子制御系",
      names: [
        { slug: "denshiseigyo", name: "電子制御工学科", from: 1985, to: 2012 }
      ],
      successor: { lineage: "X" }
    },
    {
      id: "X", label: "電気電子創造系",
      names: [
        { slug: "denkidenshisozo", name: "電気電子創造工学科", from: 2013, to: null, change: "改組" }
      ],
      predecessors: ["E", "S"]
    },
    {
      id: "C", label: "化学系",
      names: [
        { slug: "kogyokagaku", name: "工業化学科", from: 1965, to: 1989 },
        { slug: "busshitsu", name: "物質工学科", from: 1990, to: null, change: "改組" }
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
