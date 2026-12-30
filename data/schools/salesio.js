// サレジオ工業高等専門学校 学科変遷データ
// 校名: 育英高等専門学校（1963開校）→ 育英工業高等専門学校（1967）→ サレジオ工業高等専門学校（2005、杉並区から町田市へ移転）
// 出典: サレジオ高専 公式サイト「沿革」 https://www.salesio-sp.ac.jp/main/about_us/history.html
//       公式サイト「JABEEへの取組」（学科の変遷の説明: 1963年 電気工学科・印刷工学科・工業意匠学科、1990年 電気工学科から分離して電子工学科・情報工学科を設置し5学科、
//         2005年 電気・電子・情報・デザインの4学科体制とし校名改称、2008年 電子工学科を機械電子工学科に改称） https://www.salesio-sp.ac.jp/main/about_us/jabee.html
//       公式サイト 情報工学科ページ（「2025年度からは情報工学科が中心となった教育体制」） https://www.salesio-sp.ac.jp/main/departments/cs.html
//       2026年度 入試要項（本科の募集は情報工学科のみ） https://www.salesio-sp.ac.jp/main/pdf/to_examinee/2026-honka-yoko.pdf
//
// 注意: 作成時、公式サイト（salesio-sp.ac.jp）に直接アクセスできず（タイムアウト）、公式ページの内容は検索結果の抜粋で確認した。
//   公式で確認できた年: 1963 開校・3学科、1967 校名変更、1990 電子工学科・情報工学科 設置、2005 移転・改称・4学科、2008 機械電子工学科に改称。
//   （学校法人育英学院 令和3年度事業報告書の沿革表では電子・情報の開設を「平成元年」(1989) としており、JABEE ページの 1990 と食い違う。ここでは 1990 を採用）
// 未確認点（verified: false）:
//   - デザイン系の改称年: 工業意匠学科→工業デザイン学科（1967）、→デザイン工学科（1997）、→デザイン学科（2010）は Wikipedia による。
//   - 印刷系の改称年: 印刷工学科→グラフィック工学科（1975）、→ビジュアル情報工学科（1997）は Wikipedia による。2005年の4学科体制で終わったこと自体は公式（JABEE ページ）。
//   - 2025年度のデザイン学科・電気工学科・機械電子工学科の募集停止（to: 2024）。公式は「2025年度から情報工学科が中心の教育体制」「2026年度入試要項は情報工学科のみ」。
//     募集停止と明記した公式ページは未確認（Wikipedia は 2025年4月 募集停止）。
// 学科色: 公式に決まっているか確認できず。color は書かない。
window.KOSEN_SCHOOLS = window.KOSEN_SCHOOLS || {};
window.KOSEN_SCHOOLS.salesio = {
  id: "salesio",
  name: "サレジオ工業高等専門学校",
  short: "サレジオ高専",
  type: "私立",
  pref: "東京都",
  founded: 1963,
  formerNames: [
    { name: "育英高等専門学校", short: "育英高専", from: 1963, to: 1966 },
    { name: "育英工業高等専門学校", short: "育英工業高専", from: 1967, to: 2004 }
  ],
  links: [
    { label: "公式サイト", url: "https://www.salesio-sp.ac.jp/" },
    { label: "沿革", url: "https://www.salesio-sp.ac.jp/main/about_us/history.html" },
    { label: "サレジオ高専の歴史", url: "https://www.salesio-sp.ac.jp/main/history/index.html" }
  ],
  sources: [
    { label: "サレジオ工業高等専門学校 沿革（公式サイト）", url: "https://www.salesio-sp.ac.jp/main/about_us/history.html" },
    { label: "サレジオ高専 JABEEへの取組（公式サイト）", url: "https://www.salesio-sp.ac.jp/main/about_us/jabee.html" },
    { label: "サレジオ高専 情報工学科（公式サイト）", url: "https://www.salesio-sp.ac.jp/main/departments/cs.html" },
    { label: "サレジオ高専 2026年度 入試要項（公式サイト）", url: "https://www.salesio-sp.ac.jp/main/pdf/to_examinee/2026-honka-yoko.pdf" },
    { label: "学校法人育英学院 令和3年度事業報告書", url: "https://www.salesio-sp.ac.jp/main/pdf/about_us/business_report/r03_jigyou_houkoku.pdf" },
    { label: "Wikipedia サレジオ工業高等専門学校", url: "https://ja.wikipedia.org/wiki/%E3%82%B5%E3%83%AC%E3%82%B8%E3%82%AA%E5%B7%A5%E6%A5%AD%E9%AB%98%E7%AD%89%E5%B0%82%E9%96%80%E5%AD%A6%E6%A0%A1" }
  ],
  lineages: [
    {
      id: "E", label: "電気系",
      names: [
        { slug: "denki", name: "電気工学科", from: 1963, to: 2024, verified: false }
      ]
    },
    {
      id: "P", label: "印刷系",
      names: [
        { slug: "insatsu", name: "印刷工学科", from: 1963, to: 1974, verified: false },
        { slug: "graphic", name: "グラフィック工学科", from: 1975, to: 1996, change: "改称", verified: false },
        { slug: "visualjoho", name: "ビジュアル情報工学科", from: 1997, to: 2004, change: "改称", verified: false }
      ]
    },
    {
      id: "D", label: "デザイン系",
      names: [
        { slug: "kogyoisho", name: "工業意匠学科", from: 1963, to: 1966 },
        { slug: "kogyodesign", name: "工業デザイン学科", from: 1967, to: 1996, change: "改称", verified: false },
        { slug: "designkogaku", name: "デザイン工学科", from: 1997, to: 2009, change: "改称", verified: false },
        { slug: "design", name: "デザイン学科", from: 2010, to: 2024, change: "改称", verified: false }
      ]
    },
    {
      id: "M", label: "電子・機械電子系",
      names: [
        { slug: "denshi", name: "電子工学科", from: 1990, to: 2007 },
        { slug: "kikaidenshi", name: "機械電子工学科", from: 2008, to: 2024, change: "改称", verified: false }
      ]
    },
    {
      id: "J", label: "情報系",
      names: [
        { slug: "joho", name: "情報工学科", from: 1990, to: null }
      ]
    }
  ]
};
