// 群馬工業高等専門学校 学科変遷データ
// 出典: 群馬高専 公式サイト「設置の経緯・沿革」 https://www.gunma-ct.ac.jp/school_info/history/
//
// 未確認点: なし（学科の設置・改組の年はすべて公式沿革で確認）。
//   - 学科色は公式サイトに記載がないため color は書いていない。
// 補足:
//   - 昭和37年4月 機械工学科・電気工学科・土木工学科で開校（第1期校）。昭和41年4月 工業化学科、昭和62年4月 電子情報工学科を増設。
//   - 平成4年4月 工業化学科→物質工学科、平成9年4月 土木工学科→環境都市工学科、平成15年4月 電気工学科→電子メディア工学科（公式沿革ではいずれも「改組」）。
window.KOSEN_SCHOOLS = window.KOSEN_SCHOOLS || {};
window.KOSEN_SCHOOLS.gunma = {
  id: "gunma",
  name: "群馬工業高等専門学校",
  short: "群馬高専",
  type: "国立",
  pref: "群馬県",
  founded: 1962,
  // 学校紹介（出典: 令和8年度学校要覧「歴代校長」「学科の在学生数」「沿革（英文）」、公式サイト 校長メッセージ・学生寮・群嶺テクノ懇話会）
  nameEn: "National Institute of Technology (KOSEN), Gunma College",
  nameEnFormer: "Gunma National College of Technology",
  principals: [
    { name: "下田功", from: "1962-04", to: "1977-03" },
    { name: "安保英司", from: "1977-04", to: "1984-03" },
    { name: "林博男", from: "1984-04", to: "1992-03" },
    { name: "桑形昭正", from: "1992-04", to: "2000-03" },
    { name: "吉澤晴行", from: "2000-04", to: "2004-08" },
    { name: "本間清", from: "2004-09", to: "2010-03" },
    { name: "竹本廣文", from: "2010-04", to: "2013-03" },
    { name: "西尾典眞", from: "2013-04", to: "2017-03" },
    { name: "山㟢誠", from: "2017-04", to: "2022-03" },
    { name: "三谷卓也", from: "2022-04", to: "2025-03" },
    { name: "大金伸光", from: "2025-04", to: null }
  ],
  principalsAsOf: "2026-12",
  students: { total: 1042, female: 253, asOf: "2026-04-01" },
  dorms: ["鴻志寮", "藤寮"],   // 鴻志寮（男子、北寮・中寮・南寮の3棟）、藤寮（女子）
  // 同窓会は公式サイト・学校要覧に記載が見つからない
  supporters: { name: "群嶺テクノ懇話会", url: "https://www.gunma-ct.ac.jp/collaboration/gunrei/" },
  links: [
    { label: "公式サイト", url: "https://www.gunma-ct.ac.jp/" },
    { label: "沿革", url: "https://www.gunma-ct.ac.jp/school_info/history/" },
    { label: "学科・専攻科", url: "https://www.gunma-ct.ac.jp/departments/" },
    { label: "教職員一覧", url: "https://www.gunma-ct.ac.jp/departments/teacher/" }
  ],
  sources: [
    { label: "群馬工業高等専門学校 設置の経緯・沿革（公式サイト）", url: "https://www.gunma-ct.ac.jp/school_info/history/" },
    { label: "群馬高専 学科・専攻科（公式サイト）", url: "https://www.gunma-ct.ac.jp/departments/" },
    { label: "群馬高専 令和8年度学校要覧（公式PDF）", url: "https://www.gunma-ct.ac.jp/cms/wp-content/uploads/2026/07/yoran2026.pdf" },
    { label: "群馬高専 校長メッセージ（公式サイト）", url: "https://www.gunma-ct.ac.jp/school_info/message/" },
    { label: "群馬高専 学生寮（公式サイト）", url: "https://www.gunma-ct.ac.jp/facility_info/dormitory/" },
    { label: "群嶺テクノ懇話会（公式サイト）", url: "https://www.gunma-ct.ac.jp/collaboration/gunrei/" }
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
        { slug: "denshimedia", name: "電子メディア工学科", from: 2003, to: null, change: "改組" }
      ]
    },
    {
      id: "J", label: "電子情報系",
      names: [
        { slug: "denshijoho", name: "電子情報工学科", from: 1987, to: null }
      ]
    },
    {
      id: "C", label: "化学系",
      names: [
        { slug: "kogyokagaku", name: "工業化学科", from: 1966, to: 1991 },
        { slug: "busshitsu", name: "物質工学科", from: 1992, to: null, change: "改組" }
      ]
    },
    {
      id: "Z", label: "土木系",
      names: [
        { slug: "doboku", name: "土木工学科", from: 1962, to: 1996 },
        { slug: "kankyotoshi", name: "環境都市工学科", from: 1997, to: null, change: "改組" }
      ]
    }
  ]
};
