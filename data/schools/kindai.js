// 近畿大学工業高等専門学校 学科変遷データ
// 出典: 近大高専 公式サイト「学校沿革」 https://www.ktc.ac.jp/about/outline/history/
//       同 トップページ「学び・コース」（現行コース名） https://www.ktc.ac.jp/
//
// 未確認点: なし（本科の学科の設置・改称・統合はすべて公式沿革で確認）。
// 補足: 校名は 熊野高等専門学校（1962〜1966年度入学。1967年3月1日改称）→ 熊野工業高等専門学校（1967〜1999。1999年12月1日改称）
//       → 近畿大学工業高等専門学校（2000〜）。2011年4月に三重県熊野市から名張市へ移転。
//       2005年に3学科を統合して総合システム工学科（4コース）。情報コミュニケーションコースは2015年に制御情報コースへ改称。
//       制御情報コースがどの旧学科に対応するかは公式沿革に記載がないので lineage を付けていない。
// 学科色: 公式に定められていることが確認できなかったので書いていない。
window.KOSEN_SCHOOLS = window.KOSEN_SCHOOLS || {};
window.KOSEN_SCHOOLS.kindai = {
  id: "kindai",
  name: "近畿大学工業高等専門学校",
  short: "近大高専",
  type: "私立",
  pref: "三重県",
  founded: 1962,
  formerNames: [
    { name: "熊野高等専門学校", short: "熊野高専", from: 1962, to: 1966 },
    { name: "熊野工業高等専門学校", short: "熊野高専", from: 1967, to: 1999 }
  ],
  links: [
    { label: "公式サイト", url: "https://www.ktc.ac.jp/" },
    { label: "沿革", url: "https://www.ktc.ac.jp/about/outline/history/" }
  ],
  sources: [
    { label: "近畿大学工業高等専門学校 学校沿革（公式サイト）", url: "https://www.ktc.ac.jp/about/outline/history/" },
    { label: "近畿大学工業高等専門学校 トップページ 学び・コース（公式サイト）", url: "https://www.ktc.ac.jp/" },
    { label: "Wikipedia 近畿大学工業高等専門学校（補助）", url: "https://ja.wikipedia.org/wiki/%E8%BF%91%E7%95%BF%E5%A4%A7%E5%AD%A6%E5%B7%A5%E6%A5%AD%E9%AB%98%E7%AD%89%E5%B0%82%E9%96%80%E5%AD%A6%E6%A0%A1" }
  ],
  lineages: [
    {
      id: "M", label: "機械系",
      names: [
        { slug: "kikai", name: "機械工学科", from: 1962, to: 1999 },
        { slug: "kikaisystem", name: "機械システム工学科", from: 2000, to: 2004, change: "改称" }
      ],
      successor: { lineage: "S", course: "kikaisystem" }
    },
    {
      id: "E", label: "電気系",
      names: [
        { slug: "denki", name: "電気工学科", from: 1962, to: 1999 },
        { slug: "denkijoho", name: "電気情報工学科", from: 2000, to: 2004, change: "改称" }
      ],
      successor: { lineage: "S", course: "denkidenshi" }
    },
    {
      id: "Z", label: "土木系",
      names: [
        { slug: "doboku", name: "土木工学科", from: 1963, to: 1999 },
        { slug: "kensetsusystem", name: "建設システム工学科", from: 2000, to: 2004, change: "改称" }
      ],
      successor: { lineage: "S", course: "toshikankyo" }
    },
    {
      id: "S", label: "総合システム工学系",
      names: [
        { slug: "sogosystem", name: "総合システム工学科", from: 2005, to: null, change: "改組" }
      ],
      predecessors: ["M", "E", "Z"],
      // 2005年設置時は 機械システム・電気電子・情報コミュニケーション・都市環境 の4コース。2015年に情報コミュニケーション → 制御情報 に改称（公式沿革）
      courses: [
        { slug: "kikaisystem", name: "機械システムコース", lineage: "M" },
        { slug: "denkidenshi", name: "電気電子コース", lineage: "E" },
        { slug: "seigyojoho", name: "制御情報コース", formerName: "情報コミュニケーションコース", renamed: 2015 },
        { slug: "toshikankyo", name: "都市環境コース", lineage: "Z" }
      ]
    }
  ]
};
