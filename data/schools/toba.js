// 鳥羽商船高等専門学校 学科変遷データ
// 出典: 鳥羽商船高専 公式サイト「校旗・校歌・沿革」 https://www.toba-cmt.ac.jp/about/kuni/
//       商船学科のコース: 公式サイト「学科 概要」 https://www.toba-cmt.ac.jp/gakka/gaiyo/
//
// 創立は1881年（鳥羽商船黌）だが、高専としての発足（航海学科・機関学科の入学）は1967年なので founded は 1967。
// 1985年: 機関学科を分離改組し、機関学科と電子機械工学科に。
// 1988年: 航海学科と機関学科を改組し、商船学科（航海コース・機関コース）と制御情報工学科に。
// 2019年: 電子機械工学科と制御情報工学科を改組し、情報機械システム工学科に。
// 2025年: 情報機械システム工学科に高度情報工学コースを開設（学科内の一コースなので courses には入れていない）。
// 未確認点: 学科色は公式に確認できなかったため書いていない。
window.KOSEN_SCHOOLS = window.KOSEN_SCHOOLS || {};
window.KOSEN_SCHOOLS.toba = {
  id: "toba",
  name: "鳥羽商船高等専門学校",
  short: "鳥羽商船高専",
  type: "国立",
  pref: "三重県",
  founded: 1967,
  nameEn: "National Institute of Technology, Toba College",         // 公式サイト（フッター表記）
  nameEnFormer: "Toba National College of Maritime Technology",    // 高専機構化前の英語名。令和8年度学校要覧の沿革（英訳）で確認
  // 歴代校長（出典: 令和8年度学校要覧「歴代校長」）。学校は1881年の鳥羽商船黌から代を数えるので、高専になってからの最初の校長は13代 小谷信市（1967年6月〜）。
  // 1989年9月〜11月の校長事務代理（長尾行雄）は入れていない。from/to は "YYYY-MM"、to が null なら現職
  principals: [
    { name: "近藤真琴", from: "1881-10", to: "1886-09" },
    { name: "近藤基樹", from: "1886-09", to: "1893-03" },
    { name: "山内万寿治", from: "1895-10", to: "1899-07" },
    { name: "角利助", from: "1899-08", to: "1905-03" },
    { name: "鶴田丘一", from: "1905-03", to: "1913-08" },
    { name: "正戸為太郎", from: "1913-09", to: "1918-08" },
    { name: "北村鑅三郎", from: "1918-08", to: "1924-12" },
    { name: "金岡孫三", from: "1924-12", to: "1927-12" },
    { name: "矢野馬吉", from: "1927-12", to: "1939-08" },
    { name: "富岡外雄", from: "1939-08", to: "1945-07" },
    { name: "大脇泰次", from: "1945-08", to: "1961-03" },
    { name: "村野謙二", from: "1961-04", to: "1967-05" },
    { name: "小谷信市", from: "1967-06", to: "1971-03" },
    { name: "谷川英一", from: "1971-04", to: "1979-04" },
    { name: "山門豊文", from: "1979-04", to: "1984-04" },
    { name: "矢島澄夫", from: "1984-04", to: "1989-09" },
    { name: "手塚俊一", from: "1989-12", to: "1996-03" },
    { name: "飯島幸人", from: "1996-04", to: "2000-03" },
    { name: "佐藤修臣", from: "2000-04", to: "2005-03" },
    { name: "山田猛敏", from: "2005-04", to: "2010-03" },
    { name: "藤田稔彦", from: "2010-04", to: "2015-03" },
    { name: "新田保次", from: "2015-04", to: "2017-03" },
    { name: "林祐司", from: "2017-04", to: "2021-03" },
    { name: "和泉充", from: "2021-04", to: "2024-03" },
    { name: "古山雄一", from: "2024-04", to: "2026-03" },
    { name: "三村治夫", from: "2026-04", to: null }
  ],
  principalsAsOf: "2026-12",
  students: { total: 670, female: 132, asOf: "2026-05-01", note: "商船学科の実習課程（6年次）40名を含む" },   // 本科。公式サイト「在籍学生数」（令和8年5月1日現在）
  dorms: ["暁寮"],
  alumni: { name: "鳥羽商船同窓会" },   // 公式サイトのトピックスで確認。同窓会サイトは見つからず
  supporters: { name: "鳥羽商船高専連携協力会", url: "https://www.toba-cmt.ac.jp/kyouryokukai/" },
  links: [
    { label: "公式サイト", url: "https://www.toba-cmt.ac.jp/" },
    { label: "沿革", url: "https://www.toba-cmt.ac.jp/about/kuni/" },
    { label: "学科", url: "https://www.toba-cmt.ac.jp/gakka/" },
    { label: "教職員一覧", url: "https://research.kosen-k.go.jp/researcher-list?affiliation=6612" }
  ],
  sources: [
    { label: "鳥羽商船高等専門学校 校旗・校歌・沿革（公式サイト）", url: "https://www.toba-cmt.ac.jp/about/kuni/" },
    { label: "鳥羽商船高等専門学校 学科 概要（公式サイト）", url: "https://www.toba-cmt.ac.jp/gakka/gaiyo/" },
    { label: "鳥羽商船高等専門学校 校長挨拶（公式サイト）", url: "https://www.toba-cmt.ac.jp/about/koucho/" },
    { label: "鳥羽商船高等専門学校 学校要覧 令和8年度（公式サイト、歴代校長・沿革英訳）", url: "https://koho.s.toba-cmt.ac.jp/wp/wp-content/uploads/R8_yoran-2.pdf" },
    { label: "鳥羽商船高等専門学校 在籍学生数（公式サイト）", url: "https://koho.s.toba-cmt.ac.jp/wp/wp-content/uploads/zaisekgakusei.pdf" },
    { label: "鳥羽商船高等専門学校 学生寮（暁寮）（公式サイト）", url: "https://www.toba-cmt.ac.jp/gakusei/akatsuki/" },
    { label: "鳥羽商船同窓会に感謝状を贈呈（公式サイト トピックス）", url: "https://www.toba-cmt.ac.jp/topics/entry/13877/" },
    { label: "鳥羽商船高専連携協力会（公式サイト）", url: "https://www.toba-cmt.ac.jp/kyouryokukai/" }
  ],
  lineages: [
    {
      id: "N", label: "航海系",
      names: [
        { slug: "kokai", name: "航海学科", from: 1967, to: 1987, duration: 5.5 }
      ],
      successor: { lineage: "S", course: "kokai" }
    },
    {
      id: "K", label: "機関系",
      names: [
        { slug: "kikan", name: "機関学科", from: 1967, to: 1987, duration: 5.5 }
      ],
      successor: { lineage: "S", course: "kikan" }
    },
    {
      id: "S", label: "商船系",
      names: [
        { slug: "shosen", name: "商船学科", from: 1988, to: null, change: "改組", duration: 5.5 }
      ],
      predecessors: ["N", "K"],
      courses: [
        { slug: "kokai", name: "航海コース", lineage: "N" },
        { slug: "kikan", name: "機関コース", lineage: "K" }
      ]
    },
    {
      id: "D", label: "電子機械系",
      names: [
        { slug: "denshikikai", name: "電子機械工学科", from: 1985, to: 2018 }
      ],
      successor: { lineage: "I" }
    },
    {
      id: "C", label: "制御情報系",
      names: [
        { slug: "seigyojoho", name: "制御情報工学科", from: 1988, to: 2018 }
      ],
      successor: { lineage: "I" }
    },
    {
      id: "I", label: "情報機械システム系",
      names: [
        { slug: "johokikaisystem", name: "情報機械システム工学科", from: 2019, to: null, change: "改組" }
      ],
      predecessors: ["D", "C"]
    }
  ]
};
