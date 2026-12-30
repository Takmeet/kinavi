// 長野工業高等専門学校 学科変遷データ
// 出典: 長野高専 公式サイト「校歌・校章・ロゴマーク・沿革」 https://www.nagano-nct.ac.jp/guide/symbol
//       長野高専 公式サイト「既存5学科（令和3年度以前入学生）」 https://www.nagano-nct.ac.jp/course/old
//
// 未確認点:
//   - 工学科の3つの系と旧5学科の対応は公式に表がない。系の公式ページの説明
//     （機械ロボティクス系=機械工学・制御工学、情報エレクトロニクス系=情報エレクトロニクス分野、都市デザイン系=社会基盤・まちづくり）
//     から、機械・電子制御→機械ロボティクス系、電気電子・電子情報→情報エレクトロニクス系、環境都市→都市デザイン系 と対応づけた。
//   - 学科色は公式サイトに記載がないため color は書いていない。
// 補足:
//   - 昭和38年4月 機械工学科（2学級）・電気工学科で開校。昭和42年4月 土木工学科、平成元年4月 電子情報工学科を設置。
//   - 平成4年4月 機械工学科2学級を機械工学科1学級・電子制御工学科1学級に改組。平成6年4月 土木工学科→環境都市工学科（改組）。
//   - 平成17年4月 電気工学科→電気電子工学科（名称変更）。
//   - 令和4年4月 5学科を工学科（定員200、3系）に改組。旧5学科は令和3年度入学生（59期生）まで。2年次進級時に系を選択。
//     公式沿革では電子制御工学科の廃止が令和7年3月（他学科より早い）だが、募集は令和3年度入学生までで同じ。
window.KOSEN_SCHOOLS = window.KOSEN_SCHOOLS || {};
window.KOSEN_SCHOOLS.nagano = {
  id: "nagano",
  name: "長野工業高等専門学校",
  short: "長野高専",
  type: "国立",
  pref: "長野県",
  founded: 1963,
  links: [
    { label: "公式サイト", url: "https://www.nagano-nct.ac.jp/" },
    { label: "沿革", url: "https://www.nagano-nct.ac.jp/guide/symbol" },
    { label: "工学科", url: "https://www.nagano-nct.ac.jp/course/engineering" },
    { label: "既存5学科（令和3年度以前入学生）", url: "https://www.nagano-nct.ac.jp/course/old" }
  ],
  sources: [
    { label: "長野工業高等専門学校 校歌・校章・ロゴマーク・沿革（公式サイト）", url: "https://www.nagano-nct.ac.jp/guide/symbol" },
    { label: "長野高専 既存5学科（公式サイト）", url: "https://www.nagano-nct.ac.jp/course/old" },
    { label: "長野高専 工学科（公式サイト）", url: "https://www.nagano-nct.ac.jp/course/engineering" },
    { label: "長野高専 機械ロボティクス系（公式サイト）", url: "https://www.nagano-nct.ac.jp/course/mr" },
    { label: "長野高専 情報エレクトロニクス系（公式サイト）", url: "https://www.nagano-nct.ac.jp/course/ie" },
    { label: "長野高専 都市デザイン系（公式サイト）", url: "https://www.nagano-nct.ac.jp/course/ce" },
    { label: "長野高専 学生の定員／現員（公式サイト）", url: "https://www.nagano-nct.ac.jp/guide/capa" },
    { label: "Wikipedia 長野工業高等専門学校（補助）", url: "https://ja.wikipedia.org/wiki/%E9%95%B7%E9%87%8E%E5%B7%A5%E6%A5%AD%E9%AB%98%E7%AD%89%E5%B0%82%E9%96%80%E5%AD%A6%E6%A0%A1" }
  ],
  lineages: [
    {
      id: "M", label: "機械系",
      names: [
        { slug: "kikai", name: "機械工学科", from: 1963, to: 2021 }
      ],
      successor: { lineage: "G", course: "mr" }
    },
    {
      id: "S", label: "電子制御系",
      names: [
        { slug: "denshiseigyo", name: "電子制御工学科", from: 1992, to: 2021 }
      ],
      successor: { lineage: "G", course: "mr" }
    },
    {
      id: "E", label: "電気系",
      names: [
        { slug: "denki", name: "電気工学科", from: 1963, to: 2004 },
        { slug: "denkidenshi", name: "電気電子工学科", from: 2005, to: 2021, change: "改称" }
      ],
      successor: { lineage: "G", course: "ie" }
    },
    {
      id: "J", label: "電子情報系",
      names: [
        { slug: "denshijoho", name: "電子情報工学科", from: 1989, to: 2021 }
      ],
      successor: { lineage: "G", course: "ie" }
    },
    {
      id: "Z", label: "土木系",
      names: [
        { slug: "doboku", name: "土木工学科", from: 1967, to: 1993 },
        { slug: "kankyotoshi", name: "環境都市工学科", from: 1994, to: 2021, change: "改組" }
      ],
      successor: { lineage: "G", course: "ce" }
    },
    {
      id: "G", label: "工学系",
      names: [
        { slug: "kogaku", name: "工学科", from: 2022, to: null, change: "改組" }
      ],
      predecessors: ["M", "S", "E", "J", "Z"],
      courses: [
        { slug: "ie", name: "情報エレクトロニクス系", lineage: "E" },
        { slug: "mr", name: "機械ロボティクス系", lineage: "M" },
        { slug: "ce", name: "都市デザイン系", lineage: "Z" }
      ]
    }
  ]
};
