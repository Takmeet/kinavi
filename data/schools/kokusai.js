// 国際高等専門学校（旧 金沢工業高等専門学校） 学科変遷データ
// 出典: 国際高専 公式サイト「沿革」 https://www.ict-kanazawa.ac.jp/ja/about/history/
//
// 2018年4月、校名を国際高等専門学校に変更し国際理工学科を増設。電気電子工学科・機械工学科・グローバル情報学科は同時に学生募集停止（最終入学年度 2017）。
// 2015年4月、グローバル情報学科を増設し、グローバル情報工学科は学生募集停止（最終入学年度 2014）。
// 国際理工学科にコースはないので courses は置かず、predecessors だけで旧3学科とつないでいる。
// 未確認点: 学科色は公式に確認できなかったため書いていない。
window.KOSEN_SCHOOLS = window.KOSEN_SCHOOLS || {};
window.KOSEN_SCHOOLS.kokusai = {
  id: "kokusai",
  name: "国際高等専門学校",
  short: "国際高専",
  type: "私立",
  pref: "石川県",
  founded: 1962,
  formerNames: [
    { name: "金沢工業高等専門学校", short: "金沢高専", from: 1962, to: 2017 }
  ],
  links: [
    { label: "公式サイト", url: "https://www.ict-kanazawa.ac.jp/ja/" },
    { label: "沿革", url: "https://www.ict-kanazawa.ac.jp/ja/about/history/" },
    { label: "国際理工学科", url: "https://www.ict-kanazawa.ac.jp/ja/education/department/" }
  ],
  sources: [
    { label: "国際高等専門学校 沿革（公式サイト）", url: "https://www.ict-kanazawa.ac.jp/ja/about/history/" }
  ],
  lineages: [
    {
      id: "E", label: "電気系",
      names: [
        { slug: "denki", name: "電気工学科", from: 1962, to: 2002 },
        { slug: "denkijoho", name: "電気情報工学科", from: 2003, to: 2008, change: "改称" },
        { slug: "denkidenshi", name: "電気電子工学科", from: 2009, to: 2017, change: "改称" }
      ],
      successor: { lineage: "R" }
    },
    {
      id: "M", label: "機械系",
      names: [
        { slug: "kikai", name: "機械工学科", from: 1963, to: 2017 }
      ],
      successor: { lineage: "R" }
    },
    {
      id: "G", label: "国際情報系",
      names: [
        { slug: "kokusaicomm", name: "国際コミュニケーション情報工学科", from: 2003, to: 2008 },
        { slug: "globaljohokogaku", name: "グローバル情報工学科", from: 2009, to: 2014, change: "改称" },
        { slug: "globaljoho", name: "グローバル情報学科", from: 2015, to: 2017, change: "改組" }
      ],
      successor: { lineage: "R" }
    },
    {
      id: "R", label: "国際理工系",
      names: [
        { slug: "kokusairiko", name: "国際理工学科", from: 2018, to: null, change: "改組" }
      ],
      predecessors: ["E", "M", "G"]
    }
  ]
};
