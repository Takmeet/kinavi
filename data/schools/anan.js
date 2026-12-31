// 阿南工業高等専門学校 学科変遷データ
// 出典: 阿南高専 公式サイト「沿革」 https://www.anan-nct.ac.jp/about/history/
//
// 未確認点: なし。学科の設置・改組・改称の年はすべて公式沿革で確認した。
//   創造技術工学科の5コース名は公式サイト「創造技術工学科」ページで確認（コース配属は2年次）。
//   沿革には「機械工学科,電気電子工学科,制御情報工学科及び建設システム工学科を創造技術工学科に改組」とだけあり、
//   コースと旧学科の対応は名前から対応づけた。化学コースは対応する旧学科がないため lineage なし。
// 学科色: 公式に定まっているか不明のため color は書かない。
// 学校紹介（2026-12-31 追加。出典は sources）:
//   歴代校長は公式「沿革」の任命・退任日から。昭和38年4月1日に児玉桂三（徳島大学）が校長に併任され、翌4月2日に太田友弥が任命されているが、
//   1日だけの併任なので一覧には入れず、太田友弥を初代とした。
//   英略称: 現公式英語ページでは NITAC が使われるが旧英語名の略称ではないので abbrEn は書かない。旧略称 ANCT は公式で確認できず。
//   学生数は公式「学生現員表」（画像）を読み取った値。
window.KOSEN_SCHOOLS = window.KOSEN_SCHOOLS || {};
window.KOSEN_SCHOOLS.anan = {
  id: "anan",
  name: "阿南工業高等専門学校",
  short: "阿南高専",
  type: "国立",
  pref: "徳島県",
  founded: 1963,
  nameEn: "National Institute of Technology, Anan College",
  nameEnFormer: "Anan National College of Technology",   // 2004年当時の公式英語ページ（Web Archive）
  motto: "真理・創造・礼節",
  principals: [
    { name: "太田友弥", from: "1963-04", to: "1972-10" },
    { name: "美馬源次郎", from: "1972-10", to: "1981-04" },
    { name: "西村正太郎", from: "1981-04", to: "1987-03" },
    { name: "濵田實", from: "1987-04", to: "1993-03" },
    { name: "西口公之", from: "1993-04", to: "1999-03" },
    { name: "米山宏", from: "1999-04", to: "2006-03" },
    { name: "小松満男", from: "2006-04", to: "2012-03" },
    { name: "吉田靖", from: "2012-04", to: "2015-03" },
    { name: "寺沢計二", from: "2015-04", to: "2020-03" },
    { name: "平山けい", from: "2020-04", to: "2022-03" },
    { name: "箕島弘二", from: "2022-04", to: "2025-03" },
    { name: "大和田恭子", from: "2025-04", to: null }
  ],
  principalsAsOf: "2026-12",
  students: { total: 808, female: 218, asOf: "2026-12-16" },
  dorms: ["明正寮"],
  alumni: { name: "悠久校友会", url: "https://yukyu-dosokai.com/" },
  supporters: { name: "阿南高専科学技術振興会", url: "https://www.anan-nct.ac.jp/facility/techno/ast/" },
  links: [
    { label: "公式サイト", url: "https://www.anan-nct.ac.jp/" },
    { label: "沿革", url: "https://www.anan-nct.ac.jp/about/history/" },
    { label: "学科・コース", url: "https://www.anan-nct.ac.jp/department/" },
    { label: "悠久校友会（同窓会）", url: "https://www.anan-nct.ac.jp/about/alumni/" },
    { label: "教職員一覧", url: "https://www.anan-nct.ac.jp/education/researchers/" }
  ],
  sources: [
    { label: "阿南工業高等専門学校 沿革（公式サイト）", url: "https://www.anan-nct.ac.jp/about/history/" },
    { label: "阿南工業高等専門学校 創造技術工学科（公式サイト）", url: "https://www.anan-nct.ac.jp/department/regular/" },
    { label: "阿南高専 校訓・校歌（公式サイト）", url: "https://www.anan-nct.ac.jp/about/precepts/" },
    { label: "阿南高専 校長挨拶（公式サイト）", url: "https://www.anan-nct.ac.jp/about/president/" },
    { label: "阿南高専 学生現員表（公式サイト）", url: "https://www.anan-nct.ac.jp/about/information/list-of-present-members/" },
    { label: "阿南高専 明正寮（公式サイト）", url: "https://www.anan-nct.ac.jp/campuslife/dormitory/" },
    { label: "阿南高専 悠久校友会", url: "https://yukyu-dosokai.com/" },
    { label: "阿南高専 科学技術振興会（公式サイト）", url: "https://www.anan-nct.ac.jp/facility/techno/ast/" },
    { label: "阿南高専 研究者情報（公式サイト）", url: "https://www.anan-nct.ac.jp/education/researchers/" },
    { label: "阿南高専 English（公式サイト）", url: "https://www.anan-nct.ac.jp/en/" },
    { label: "Anan National College of Technology 英語トップ（2004年、Web Archive）", url: "http://web.archive.org/web/20040216205154/http://www.anan-nct.ac.jp:80/english/" }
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
