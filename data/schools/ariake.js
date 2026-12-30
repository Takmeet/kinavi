// 有明工業高等専門学校 学科変遷データ
// 出典: 有明高専 公式サイト「沿革・組織」 https://www.ariake-nct.ac.jp/aboutanct/history-organization
//
// 確認済み: 1963年4月 機械工学科・電気工学科・工業化学科で開校。1968年4月 建築学科増設。1989年4月 電子情報工学科増設。
//   1994年4月 工業化学科→物質工学科（改組）。2016年4月 5学科を創造工学科1学科に改組（2系6コース）。
// コースと旧学科の対応は公式サイトに明記がなく、コース名から対応させた（メカニクス←機械、エネルギー←電気、
//   情報システム←電子情報、応用化学・環境生命←物質、建築←建築）。環境生命コースは物質工学科の生物系と見て C に付けた。
// コースの設置年は沿革に記載がないため、学科と同じ2016年とした（6コース体制は学科紹介ページで確認）。
// 学科色: 公式に定めたものは確認できなかったので書いていない。
window.KOSEN_SCHOOLS = window.KOSEN_SCHOOLS || {};
window.KOSEN_SCHOOLS.ariake = {
  id: "ariake",
  name: "有明工業高等専門学校",
  short: "有明高専",
  type: "国立",
  pref: "福岡県",
  founded: 1963,
  links: [
    { label: "公式サイト", url: "https://www.ariake-nct.ac.jp/" },
    { label: "沿革・組織", url: "https://www.ariake-nct.ac.jp/aboutanct/history-organization" },
    { label: "コース・専攻案内", url: "https://www.ariake-nct.ac.jp/department" }
  ],
  sources: [
    { label: "有明工業高等専門学校 沿革・組織（公式サイト）", url: "https://www.ariake-nct.ac.jp/aboutanct/history-organization" },
    { label: "有明工業高等専門学校 緒言（公式サイト・2系6コースの構成）", url: "https://www.ariake-nct.ac.jp/aboutanct/introduction" },
    { label: "有明工業高等専門学校 コース・専攻案内（公式サイト）", url: "https://www.ariake-nct.ac.jp/department" }
  ],
  lineages: [
    {
      id: "M", label: "機械系",
      names: [
        { slug: "kikai", name: "機械工学科", from: 1963, to: 2015 }
      ],
      successor: { lineage: "S", course: "mechanics" }
    },
    {
      id: "E", label: "電気系",
      names: [
        { slug: "denki", name: "電気工学科", from: 1963, to: 2015 }
      ],
      successor: { lineage: "S", course: "energy" }
    },
    {
      id: "J", label: "電子情報系",
      names: [
        { slug: "denshijoho", name: "電子情報工学科", from: 1989, to: 2015 }
      ],
      successor: { lineage: "S", course: "johosystem" }
    },
    {
      id: "C", label: "化学系",
      names: [
        { slug: "kogyokagaku", name: "工業化学科", from: 1963, to: 1993 },
        { slug: "busshitsu", name: "物質工学科", from: 1994, to: 2015, change: "改組" }
      ],
      successor: { lineage: "S", course: "oyokagaku" }
    },
    {
      id: "A", label: "建築系",
      names: [
        { slug: "kenchiku", name: "建築学科", from: 1968, to: 2015 }
      ],
      successor: { lineage: "S", course: "kenchiku" }
    },
    {
      id: "S", label: "創造工学系",
      names: [
        { slug: "sozo", name: "創造工学科", from: 2016, to: null, change: "改組" }
      ],
      predecessors: ["M", "E", "J", "C", "A"],
      // 環境・エネルギー工学系: エネルギー・応用化学・環境生命 / 人間・福祉工学系: メカニクス・情報システム・建築
      courses: [
        { slug: "energy", name: "エネルギーコース", lineage: "E" },
        { slug: "oyokagaku", name: "応用化学コース", lineage: "C" },
        { slug: "kankyoseimei", name: "環境生命コース", lineage: "C" },
        { slug: "mechanics", name: "メカニクスコース", lineage: "M" },
        { slug: "johosystem", name: "情報システムコース", lineage: "J" },
        { slug: "kenchiku", name: "建築コース", lineage: "A" }
      ]
    }
  ]
};
