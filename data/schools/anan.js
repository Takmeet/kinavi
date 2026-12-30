// 阿南工業高等専門学校 学科変遷データ
// 出典: 阿南高専 公式サイト「沿革」 https://www.anan-nct.ac.jp/about/history/
//
// 未確認点: なし。学科の設置・改組・改称の年はすべて公式沿革で確認した。
//   創造技術工学科の5コース名は公式サイト「創造技術工学科」ページで確認（コース配属は2年次）。
//   沿革には「機械工学科,電気電子工学科,制御情報工学科及び建設システム工学科を創造技術工学科に改組」とだけあり、
//   コースと旧学科の対応は名前から対応づけた。化学コースは対応する旧学科がないため lineage なし。
// 学科色: 公式に定まっているか不明のため color は書かない。
window.KOSEN_SCHOOLS = window.KOSEN_SCHOOLS || {};
window.KOSEN_SCHOOLS.anan = {
  id: "anan",
  name: "阿南工業高等専門学校",
  short: "阿南高専",
  type: "国立",
  pref: "徳島県",
  founded: 1963,
  links: [
    { label: "公式サイト", url: "https://www.anan-nct.ac.jp/" },
    { label: "沿革", url: "https://www.anan-nct.ac.jp/about/history/" },
    { label: "学科・コース", url: "https://www.anan-nct.ac.jp/department/" },
    { label: "悠久校友会（同窓会）", url: "https://www.anan-nct.ac.jp/about/alumni/" }
  ],
  sources: [
    { label: "阿南工業高等専門学校 沿革（公式サイト）", url: "https://www.anan-nct.ac.jp/about/history/" },
    { label: "阿南工業高等専門学校 創造技術工学科（公式サイト）", url: "https://www.anan-nct.ac.jp/department/regular/" }
  ],
  lineages: [
    {
      id: "M", label: "機械系",
      names: [
        { slug: "kikai", name: "機械工学科", from: 1963, to: 2013 }
      ],
      successor: { lineage: "S", course: "kikai" }
    },
    {
      id: "E", label: "電気系",
      names: [
        { slug: "denki", name: "電気工学科", from: 1963, to: 2001 },
        { slug: "denkidenshi", name: "電気電子工学科", from: 2002, to: 2013, change: "改称" }
      ],
      successor: { lineage: "S", course: "denki" }
    },
    {
      id: "C", label: "制御情報系",
      // 平成元年4月 機械工学科(2学級)を機械工学科(1学級)と制御情報工学科(1学級)に改組
      names: [
        { slug: "seigyojoho", name: "制御情報工学科", from: 1989, to: 2013 }
      ],
      successor: { lineage: "S", course: "joho" }
    },
    {
      id: "Z", label: "土木系",
      names: [
        { slug: "doboku", name: "土木工学科", from: 1967, to: 1992 },
        { slug: "kensetsusystem", name: "建設システム工学科", from: 1993, to: 2013, change: "改組" }
      ],
      successor: { lineage: "S", course: "kensetsu" }
    },
    {
      id: "S", label: "創造技術工学系",
      names: [
        { slug: "sozogijutsu", name: "創造技術工学科", from: 2014, to: null, change: "改組" }
      ],
      predecessors: ["M", "E", "C", "Z"],
      courses: [
        { slug: "kikai", name: "機械コース", lineage: "M" },
        { slug: "denki", name: "電気コース", lineage: "E" },
        { slug: "joho", name: "情報コース", lineage: "C" },
        { slug: "kensetsu", name: "建設コース", lineage: "Z" },
        { slug: "kagaku", name: "化学コース" }
      ]
    }
  ]
};
