// 津山工業高等専門学校 学科変遷データ
// 出典: 津山高専 公式サイト「沿革」 https://www.tsuyama-ct.ac.jp/gaiyou/enkaku.html
//       総合理工学科の系: 公式サイト「学科紹介」 https://www.tsuyama-ct.ac.jp/gakka.html
//
// 年の根拠（公式沿革）: 昭和38年4月 機械工学科2学級・電気工学科1学級で開校 / 昭和42年4月 金属工学科増設 /
//   昭和61年4月 金属工学科を情報工学科に改組 / 平成3年4月 機械工学科2学級を機械工学科1学級・電子制御工学科1学級に改組 /
//   平成15年4月 電気工学科を電気電子工学科に名称変更 / 平成28年4月 4学科を統合し総合理工学科に改組
//   （令和2年3月 電気電子工学科廃止、令和3年3月 機械工学科・電子制御工学科廃止＝最終学年の卒業）
// 未確認点:
//   ・総合理工学科の4つの系と旧学科の対応は公式に明示されていない。名前から明らかな3つの系だけ lineage を付け、
//     先進科学系（新設の理学系）は lineage なし。電子制御工学科は公式に「全学的な融合カリキュラムとして取り組み」とあり
//     特定の系に対応しないので、行き先は総合理工学科とだけ記す。
//   ・学科色は公式に見つからず color は書かない。
// 学校紹介（2026-12-31 追加）: 歴代校長・学生数は令和8年度学校要覧（公式PDF）。津山高専技術交流プラザは独自サイトが見つからず名前のみ。旧英語名は公式に確認できず nameEnFormerVerified: false。
window.KOSEN_SCHOOLS = window.KOSEN_SCHOOLS || {};
window.KOSEN_SCHOOLS.tsuyama = {
  id: "tsuyama",
  name: "津山工業高等専門学校",
  short: "津山高専",
  type: "国立",
  pref: "岡山県",
  founded: 1963,
  nameEn: "National Institute of Technology, Tsuyama College",
  nameEnFormer: "Tsuyama National College of Technology",
  nameEnFormerVerified: false,
  principals: [
    { name: "山下敬治", from: "1963-04", to: "1969-03" },
    { name: "坂手邦夫", from: "1969-04", to: "1976-03" },
    { name: "角南正志", from: "1976-04", to: "1983-03" },
    { name: "片山嘉雄", from: "1983-04", to: "1987-03" },
    { name: "伊藤俊夫", from: "1987-04", to: "1991-03" },
    { name: "和田力", from: "1991-04", to: "1998-03" },
    { name: "大森晋爾", from: "1998-04", to: "2003-03" },
    { name: "阿部武治", from: "2003-04", to: "2008-03" },
    { name: "稲葉英男", from: "2008-04", to: "2013-03" },
    { name: "則次俊郎", from: "2013-04", to: "2018-03" },
    { name: "磯山武司", from: "2018-04", to: "2021-03" },
    { name: "岩佐健司", from: "2021-04", to: "2025-03" },
    { name: "佐藤貴哉", from: "2025-04", to: null }
  ],
  principalsAsOf: "2026-12",
  students: { total: 836, female: 180, asOf: "2026-04-01" },
  dorms: ["北辰寮"],
  alumni: { name: "津山工業高等専門学校同窓会「弥生会」", url: "https://www.tsuyama-ct.ac.jp/sotsugyousei/sotsugyousei.html" },
  supporters: { name: "津山高専技術交流プラザ" },
  links: [
    { label: "公式サイト", url: "https://www.tsuyama-ct.ac.jp/" },
    { label: "教職員一覧", url: "https://www.tsuyama-ct.ac.jp/kyousyokuin/kyouin.html" },
    { label: "沿革", url: "https://www.tsuyama-ct.ac.jp/gaiyou/enkaku.html" },
    { label: "学科紹介", url: "https://www.tsuyama-ct.ac.jp/gakka.html" }
  ],
  sources: [
    { label: "津山工業高等専門学校 沿革（公式サイト）", url: "https://www.tsuyama-ct.ac.jp/gaiyou/enkaku.html" },
    { label: "津山工業高等専門学校 学科紹介（公式サイト）", url: "https://www.tsuyama-ct.ac.jp/gakka.html" },
    { label: "Wikipedia 津山工業高等専門学校（補助）", url: "https://ja.wikipedia.org/wiki/%E6%B4%A5%E5%B1%B1%E5%B7%A5%E6%A5%AD%E9%AB%98%E7%AD%89%E5%B0%82%E9%96%80%E5%AD%A6%E6%A0%A1" },
    { label: "津山高専 令和8年度学校要覧 歴代校長・学生数（公式サイト）", url: "https://www.tsuyama-ct.ac.jp/images/gaiyou/youran/youran-R08.pdf" },
    { label: "津山高専 校長挨拶（公式サイト）", url: "https://www.tsuyama-ct.ac.jp/gaiyou/aisatsu.html" },
    { label: "津山高専 北辰寮（公式サイト）", url: "https://www.tsuyama-ct.ac.jp/hokushinryou/hokushinryou.html" },
    { label: "津山高専 卒業生の方へ（同窓会 弥生会）（公式サイト）", url: "https://www.tsuyama-ct.ac.jp/sotsugyousei/sotsugyousei.html" }
  ],
  lineages: [
    {
      id: "M", label: "機械系",
      names: [
        { slug: "kikai", name: "機械工学科", from: 1963, to: 2015 }
      ],
      successor: { lineage: "S", course: "kikaisystem" }
    },
    {
      id: "E", label: "電気系",
      names: [
        { slug: "denki", name: "電気工学科", from: 1963, to: 2002 },
        { slug: "denkidenshi", name: "電気電子工学科", from: 2003, to: 2015, change: "改称" }
      ],
      successor: { lineage: "S", course: "denkidenshisystem" }
    },
    {
      id: "J", label: "情報系",
      names: [
        { slug: "kinzoku", name: "金属工学科", from: 1967, to: 1985 },
        { slug: "joho", name: "情報工学科", from: 1986, to: 2015, change: "改組" }
      ],
      successor: { lineage: "S", course: "johosystem" }
    },
    {
      id: "D", label: "電子制御系",
      // 平成3年に機械工学科の1学級を改組して設置
      names: [
        { slug: "seigyo", name: "電子制御工学科", from: 1991, to: 2015 }
      ],
      successor: { lineage: "S" }
    },
    {
      id: "S", label: "総合理工学系",
      names: [
        { slug: "sogoriko", name: "総合理工学科", from: 2016, to: null, change: "改組" }
      ],
      predecessors: ["M", "E", "J", "D"],
      // 1年次は系に所属せず、2年進級時に系に配属
      courses: [
        { slug: "senshinkagaku", name: "先進科学系" },
        { slug: "kikaisystem", name: "機械システム系", lineage: "M" },
        { slug: "denkidenshisystem", name: "電気電子システム系", lineage: "E" },
        { slug: "johosystem", name: "情報システム系", lineage: "J" }
      ]
    }
  ]
};
