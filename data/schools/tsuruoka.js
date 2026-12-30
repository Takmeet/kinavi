// 鶴岡工業高等専門学校 学科変遷データ
// 出典: 鶴岡高専 公式サイト「沿革」 https://www.tsuruoka-nct.ac.jp/annai/enkaku/
//       鶴岡高専 公式サイト「創造工学科」 https://www.tsuruoka-nct.ac.jp/gakka/souzou/
//
// 年はすべて公式沿革で確認（すべて4月1日付）。
// 制御情報工学科は平成2年に機械工学科2学級のうち1学級を改組して設置されたもの。別系統として扱う。
// 平成5年の物質工学科は公式沿革に「物質工学科（物質・生物コース）」とあるが、コース名の正確な区切りが読み取れないため courses には入れていない。
// 創造工学科の4コース（機械・電気・電子・情報・化学・生物）は平成27年の設置時から。デジタルデザインコースは令和7年（2025年）入学生から。
// コースと旧学科の対応は公式に明記がなく、名称から対応づけた。
// 学科色は公式に確認できなかったので書いていない。
window.KOSEN_SCHOOLS = window.KOSEN_SCHOOLS || {};
window.KOSEN_SCHOOLS.tsuruoka = {
  id: "tsuruoka",
  name: "鶴岡工業高等専門学校",
  short: "鶴岡高専",
  type: "国立",
  pref: "山形県",
  founded: 1963,
  links: [
    { label: "公式サイト", url: "https://www.tsuruoka-nct.ac.jp/" },
    { label: "沿革", url: "https://www.tsuruoka-nct.ac.jp/annai/enkaku/" },
    { label: "創造工学科", url: "https://www.tsuruoka-nct.ac.jp/gakka/souzou/" }
  ],
  sources: [
    { label: "鶴岡工業高等専門学校 沿革（公式サイト）", url: "https://www.tsuruoka-nct.ac.jp/annai/enkaku/" },
    { label: "鶴岡工業高等専門学校 創造工学科（公式サイト）", url: "https://www.tsuruoka-nct.ac.jp/gakka/souzou/" },
    { label: "鶴岡工業高等専門学校 コース紹介（公式サイト）", url: "https://www.tsuruoka-nct.ac.jp/navi/jukensei/top/%E3%82%B3%E3%83%BC%E3%82%B9%E7%B4%B9%E4%BB%8B/" }
  ],
  lineages: [
    {
      id: "M", label: "機械系",
      names: [
        { slug: "kikai", name: "機械工学科", from: 1963, to: 2014 }
      ],
      successor: { lineage: "S", course: "kikai" }
    },
    {
      id: "E", label: "電気系",
      names: [
        { slug: "denki", name: "電気工学科", from: 1963, to: 2004 },
        { slug: "denkidenshi", name: "電気電子工学科", from: 2005, to: 2014, change: "改称" }
      ],
      successor: { lineage: "S", course: "denkidenshi" }
    },
    {
      id: "J", label: "制御情報系",
      names: [
        { slug: "seigyojoho", name: "制御情報工学科", from: 1990, to: 2014 }
      ],
      successor: { lineage: "S", course: "joho" }
    },
    {
      id: "C", label: "化学系",
      names: [
        { slug: "kogyokagaku", name: "工業化学科", from: 1967, to: 1992 },
        { slug: "busshitsu", name: "物質工学科", from: 1993, to: 2014, change: "改組" }
      ],
      successor: { lineage: "S", course: "kagakuseibutsu" }
    },
    {
      id: "S", label: "創造工学系",
      names: [
        { slug: "sozo", name: "創造工学科", from: 2015, to: null, change: "改組" }
      ],
      predecessors: ["M", "E", "J", "C"],
      // 2年進級時にコースを選択
      courses: [
        { slug: "kikai", name: "機械コース", lineage: "M" },
        { slug: "denkidenshi", name: "電気・電子コース", lineage: "E" },
        { slug: "joho", name: "情報コース", lineage: "J" },
        { slug: "kagakuseibutsu", name: "化学・生物コース", lineage: "C" },
        { slug: "digitaldesign", name: "デジタルデザインコース", from: 2025 }
      ]
    }
  ]
};
