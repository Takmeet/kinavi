// 北九州工業高等専門学校 学科変遷データ
// 出典: 北九州高専 公式サイト「沿革」 https://www.kct.ac.jp/about/history
//
// 確認済み: 1965年4月 機械工学科（定員80）・電気工学科（定員40）で開校。1970年4月 化学工学科増設。1987年4月 電子制御工学科増設。
//   1989年4月 機械工学科（2学級）を機械工学科と制御情報工学科に分離・改組。1998年4月 化学工学科→物質化学工学科（改組）。
//   2002年4月 電気工学科→電気電子工学科（名称変更）。2015年4月 5学科を生産デザイン工学科1学科5コースに改組。
// コースと旧学科の対応は公式サイトに明記がなく、コース名から対応させた。機械創造システム←機械、電気電子←電気電子、
//   物質化学←物質化学 は名称が一致。知能ロボットシステム←電子制御、情報システム←制御情報 は名称からの推定。
// 学科色: 公式に定めたものは確認できなかったので書いていない。
window.KOSEN_SCHOOLS = window.KOSEN_SCHOOLS || {};
window.KOSEN_SCHOOLS.kitakyushu = {
  id: "kitakyushu",
  name: "北九州工業高等専門学校",
  short: "北九州高専",
  type: "国立",
  pref: "福岡県",
  founded: 1965,
  links: [
    { label: "公式サイト", url: "https://www.kct.ac.jp/" },
    { label: "沿革", url: "https://www.kct.ac.jp/about/history" },
    { label: "生産デザイン工学科", url: "https://www.kct.ac.jp/department/creative-engineering/" }
  ],
  sources: [
    { label: "北九州工業高等専門学校 沿革（公式サイト）", url: "https://www.kct.ac.jp/about/history" },
    { label: "北九州工業高等専門学校 公式サイト トップ（現行コース名）", url: "https://www.kct.ac.jp/" }
  ],
  lineages: [
    {
      id: "M", label: "機械系",
      names: [
        { slug: "kikai", name: "機械工学科", from: 1965, to: 2014 }
      ],
      successor: { lineage: "S", course: "kikaisozo" }
    },
    {
      id: "E", label: "電気系",
      names: [
        { slug: "denki", name: "電気工学科", from: 1965, to: 2001 },
        { slug: "denkidenshi", name: "電気電子工学科", from: 2002, to: 2014, change: "改称" }
      ],
      successor: { lineage: "S", course: "denkidenshi" }
    },
    {
      id: "C", label: "化学系",
      names: [
        { slug: "kagakukogaku", name: "化学工学科", from: 1970, to: 1997 },
        { slug: "busshitsukagaku", name: "物質化学工学科", from: 1998, to: 2014, change: "改組" }
      ],
      successor: { lineage: "S", course: "busshitsukagaku" }
    },
    {
      id: "D", label: "電子制御系",
      names: [
        { slug: "denshiseigyo", name: "電子制御工学科", from: 1987, to: 2014 }
      ],
      successor: { lineage: "S", course: "chinorobot" }
    },
    {
      id: "J", label: "制御情報系",
      names: [
        { slug: "seigyojoho", name: "制御情報工学科", from: 1989, to: 2014 }
      ],
      successor: { lineage: "S", course: "johosystem" }
    },
    {
      id: "S", label: "生産デザイン工学系",
      names: [
        { slug: "seisandesign", name: "生産デザイン工学科", from: 2015, to: null, change: "改組" }
      ],
      predecessors: ["M", "E", "C", "D", "J"],
      courses: [
        { slug: "kikaisozo", name: "機械創造システムコース", lineage: "M" },
        { slug: "chinorobot", name: "知能ロボットシステムコース", lineage: "D" },
        { slug: "denkidenshi", name: "電気電子コース", lineage: "E" },
        { slug: "johosystem", name: "情報システムコース", lineage: "J" },
        { slug: "busshitsukagaku", name: "物質化学コース", lineage: "C" }
      ]
    }
  ]
};
