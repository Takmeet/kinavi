// 高知工業高等専門学校 学科変遷データ
// 出典: 高知高専 公式サイト「高知高専の沿革」 https://www.kochi-ct.ac.jp/college/history （沿革は画像2枚。読み取って転記）
//
// 開校の扱い:
//   公式沿革「創立の概要」によると、昭和37年度(1962年)に県当局の斡旋で私立高知工業高等専門学校が発足
//   （機械工学・電気工学・化学工学の3学科、各45名）し、翌年度に国立移管。年表は 1963年4月1日
//   「国立高知工業高等専門学校設立・開校（機械工学科、電気工学科、工業化学科）」から始まる。
//   最初の入学年は私立時代の1962年なので founded: 1962 とした。
// 未確認点:
//   ・化学系の学科名は、私立時代（1962年度）は「化学工学」、国立開校（1963年）からは「工業化学科」と公式沿革にある。
//     1962年入学者を工業化学科の1期として数えられるよう 工業化学科 from: 1962 としたが、1962年度の正式な学科名は未確認（verified: false）。
//   ・ソーシャルデザイン工学科の5コース（3年次から）は公式「ソーシャルデザイン工学科」ページで確認。
//     旧4学科と5コースは1対1に対応しないため、コースに lineage は付けていない。
// 学科色: 公式に定まっているか不明のため color は書かない。
window.KOSEN_SCHOOLS = window.KOSEN_SCHOOLS || {};
window.KOSEN_SCHOOLS.kochi = {
  id: "kochi",
  name: "高知工業高等専門学校",
  short: "高知高専",
  type: "国立",
  pref: "高知県",
  founded: 1962,
  links: [
    { label: "公式サイト", url: "https://www.kochi-ct.ac.jp/" },
    { label: "沿革", url: "https://www.kochi-ct.ac.jp/college/history" },
    { label: "ソーシャルデザイン工学科", url: "https://www.kochi-ct.ac.jp/reborn/" }
  ],
  sources: [
    { label: "高知工業高等専門学校 高知高専の沿革（公式サイト）", url: "https://www.kochi-ct.ac.jp/college/history" },
    { label: "高知工業高等専門学校 ソーシャルデザイン工学科（公式サイト）", url: "https://www.kochi-ct.ac.jp/reborn/" },
    { label: "Wikipedia 高知工業高等専門学校", url: "https://ja.wikipedia.org/wiki/%E9%AB%98%E7%9F%A5%E5%B7%A5%E6%A5%AD%E9%AB%98%E7%AD%89%E5%B0%82%E9%96%80%E5%AD%A6%E6%A0%A1" }
  ],
  lineages: [
    {
      id: "M", label: "機械系",
      names: [
        { slug: "kikai", name: "機械工学科", from: 1962, to: 2015 }
      ],
      successor: { lineage: "S" }
    },
    {
      id: "E", label: "電気系",
      names: [
        { slug: "denki", name: "電気工学科", from: 1962, to: 2008 },
        { slug: "denkijoho", name: "電気情報工学科", from: 2009, to: 2015, change: "改称" }
      ],
      successor: { lineage: "S" }
    },
    {
      id: "C", label: "化学系",
      names: [
        { slug: "kogyokagaku", name: "工業化学科", from: 1962, to: 1994, verified: false },
        { slug: "busshitsu", name: "物質工学科", from: 1995, to: 2015, change: "改組" }
      ],
      successor: { lineage: "S" }
    },
    {
      id: "Z", label: "土木系",
      names: [
        { slug: "doboku", name: "土木工学科", from: 1966, to: 1995 },
        { slug: "kensetsusystem", name: "建設システム工学科", from: 1996, to: 2008, change: "改組" },
        { slug: "kankyotoshidesign", name: "環境都市デザイン工学科", from: 2009, to: 2015, change: "改組" }
      ],
      successor: { lineage: "S" }
    },
    {
      id: "S", label: "ソーシャルデザイン工学系",
      // 平成28年4月 機械工学科、電気情報工学科、物質工学科及び環境都市デザイン工学科をソーシャルデザイン工学科1学科に改組
      names: [
        { slug: "socialdesign", name: "ソーシャルデザイン工学科", from: 2016, to: null, change: "改組" }
      ],
      predecessors: ["M", "E", "C", "Z"],
      courses: [
        { slug: "energy", name: "エネルギー・環境コース" },
        { slug: "robotics", name: "ロボティクスコース" },
        { slug: "security", name: "情報セキュリティコース" },
        { slug: "machizukuri", name: "まちづくり・防災コース" },
        { slug: "shinsozai", name: "新素材・生命コース" }
      ]
    }
  ]
};
