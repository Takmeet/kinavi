// 鈴鹿工業高等専門学校 学科変遷データ
// 出典: 鈴鹿高専 公式サイト「沿革」 https://www.suzuka-ct.ac.jp/guide/guide_index/school/history/
//
// 1997年4月、工業化学科を生物応用化学科に改組し応用化学・生物化学の2コース制を開設（公式沿革）。
// 現在もこの2コースが置かれているか公式で確認できなかったので courses には入れていない。
// 未確認点: 学科色は公式に確認できなかったため書いていない。
window.KOSEN_SCHOOLS = window.KOSEN_SCHOOLS || {};
window.KOSEN_SCHOOLS.suzuka = {
  id: "suzuka",
  name: "鈴鹿工業高等専門学校",
  short: "鈴鹿高専",
  type: "国立",
  pref: "三重県",
  founded: 1962,
  links: [
    { label: "公式サイト", url: "https://www.suzuka-ct.ac.jp/" },
    { label: "沿革", url: "https://www.suzuka-ct.ac.jp/guide/guide_index/school/history/" },
    { label: "学科・専攻科", url: "https://www.suzuka-ct.ac.jp/department/department_index/" }
  ],
  sources: [
    { label: "鈴鹿工業高等専門学校 沿革（公式サイト）", url: "https://www.suzuka-ct.ac.jp/guide/guide_index/school/history/" }
  ],
  lineages: [
    {
      id: "M", label: "機械系",
      names: [
        { slug: "kikai", name: "機械工学科", from: 1962, to: null }
      ]
    },
    {
      id: "E", label: "電気系",
      names: [
        { slug: "denki", name: "電気工学科", from: 1962, to: 2002 },
        { slug: "denkidenshi", name: "電気電子工学科", from: 2003, to: null, change: "改称" }
      ]
    },
    {
      id: "J", label: "電子情報系",
      names: [
        { slug: "denshijoho", name: "電子情報工学科", from: 1989, to: null }
      ]
    },
    {
      id: "C", label: "化学系",
      names: [
        { slug: "kogyokagaku", name: "工業化学科", from: 1962, to: 1996 },
        { slug: "seibutsuoyokagaku", name: "生物応用化学科", from: 1997, to: null, change: "改組" }
      ]
    },
    {
      id: "K", label: "材料系",
      names: [
        { slug: "kinzoku", name: "金属工学科", from: 1966, to: 1985 },
        { slug: "zairyo", name: "材料工学科", from: 1986, to: null, change: "改組" }
      ]
    }
  ]
};
