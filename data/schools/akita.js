// 秋田工業高等専門学校 学科変遷データ
// 出典: 秋田高専 公式サイト「秋田高専の沿革」 https://www.akita-nct.ac.jp/school/enkaku/
//       秋田高専 公式サイト「本科・専攻科」 https://www.akita-nct.ac.jp/course/
//
// 年はすべて公式沿革で確認。平成5年（1993年）の土木工学科→環境都市工学科だけ公式沿革に月の記載がなく、4月改組とみなしている。
// 創造システム工学科の系と旧学科の対応は、公式サイト（進路実績ページ）の「機械系(機械工学科)」「電気・電子・情報系(電気情報工学科)」などの表記による。
// 学科色は公式に確認できなかったので書いていない。
window.KOSEN_SCHOOLS = window.KOSEN_SCHOOLS || {};
window.KOSEN_SCHOOLS.akita = {
  id: "akita",
  name: "秋田工業高等専門学校",
  short: "秋田高専",
  type: "国立",
  pref: "秋田県",
  founded: 1964,
  links: [
    { label: "公式サイト", url: "https://www.akita-nct.ac.jp/" },
    { label: "沿革", url: "https://www.akita-nct.ac.jp/school/enkaku/" },
    { label: "本科・専攻科", url: "https://www.akita-nct.ac.jp/course/" }
  ],
  sources: [
    { label: "秋田工業高等専門学校 沿革（公式サイト）", url: "https://www.akita-nct.ac.jp/school/enkaku/" },
    { label: "秋田工業高等専門学校 本科・専攻科（公式サイト）", url: "https://www.akita-nct.ac.jp/course/" },
    { label: "秋田工業高等専門学校 進路実績（公式サイト）", url: "https://akita-nct.ac.jp/career/achievement" }
  ],
  lineages: [
    {
      id: "M", label: "機械系",
      names: [
        { slug: "kikai", name: "機械工学科", from: 1964, to: 2016 }
      ],
      successor: { lineage: "S", course: "kikai" }
    },
    {
      id: "E", label: "電気系",
      names: [
        { slug: "denki", name: "電気工学科", from: 1964, to: 2003 },
        { slug: "denkijoho", name: "電気情報工学科", from: 2004, to: 2016, change: "改称" }
      ],
      successor: { lineage: "S", course: "denkidenshijoho" }
    },
    {
      id: "C", label: "化学系",
      names: [
        { slug: "kogyokagaku", name: "工業化学科", from: 1964, to: 1991 },
        { slug: "busshitsu", name: "物質工学科", from: 1992, to: 2016, change: "改組" }
      ],
      successor: { lineage: "S", course: "busshitsuseibutsu" }
    },
    {
      id: "Z", label: "土木系",
      names: [
        { slug: "doboku", name: "土木工学科", from: 1969, to: 1992 },
        { slug: "kankyotoshi", name: "環境都市工学科", from: 1993, to: 2016, change: "改組" }
      ],
      successor: { lineage: "S", course: "dobokukenchiku" }
    },
    {
      id: "S", label: "創造システム工学系",
      names: [
        { slug: "sozosystem", name: "創造システム工学科", from: 2017, to: null, change: "改組" }
      ],
      predecessors: ["M", "E", "C", "Z"],
      // 2年進級時に系を選択、4年進級時に系の中のコースを選択
      courses: [
        { slug: "kikai", name: "機械系", lineage: "M" },
        { slug: "denkidenshijoho", name: "電気・電子・情報系", lineage: "E" },
        { slug: "busshitsuseibutsu", name: "物質・生物系", lineage: "C" },
        { slug: "dobokukenchiku", name: "土木・建築系", lineage: "Z" }
      ]
    }
  ]
};
