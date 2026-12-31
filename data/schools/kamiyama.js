// 神山まるごと高等専門学校 学科変遷データ
// 出典: 神山まるごと高専 公式サイト「学校概要」 https://kamiyama.ac.jp/guidance/about/ （開校日 2023年4月2日、デザイン・エンジニアリング学科、1学年40人）
//       神山まるごと高専 学則 https://kamiyama.ac.jp/disclosure/assets/gakusoku.pdf （第5条 デザイン・エンジニアリング学科、第11条 修業年限5年、2023年4月1日施行）
//       神山まるごと高専 公式サイト「学校創りの歩み」 https://kamiyama.ac.jp/information/growth/ （2022年8月31日 設置認可、2023年4月2日 開校）
//
// 私立（学校法人神山学園）。2023年4月開校、1学科のみで学科の改組・改称はない。
// 未確認点: なし。
// 学科色: 公式に定まっているか不明のため color は書かない。
// 学校紹介（2026-12-31 追加。出典は sources）:
//   英語名: 公式サイトに英語表記がないため、大学改革支援・学位授与機構 NIC-Japan の機関情報の表記を入れた（公式未確認）。
//   設置認可申請の基本計画書（2022年）では "Kamiyama Marugoto College of Design,Technology and Entrepreneurship"。旧英語名・英略称はない。
//   校長: 初代 大蔵峰樹（開校 2023年4月〜2024年8月退任）、第2代 五十棲浩二（2024年9月7日就任）。公式プレスリリース・Leaders ページで確認。
//   校訓は公式になく（ミッション・建学の理念のみ）motto は書かない。学生数は男女別がないので female なし。専攻科はない。
//   同窓会はまだない（初卒業は2028年3月）。企業の会に当たる団体名はなく、公式「パートナー」ページに支援企業が区分別に載るだけなので supporters は書かない。
window.KOSEN_SCHOOLS = window.KOSEN_SCHOOLS || {};
window.KOSEN_SCHOOLS.kamiyama = {
  id: "kamiyama",
  name: "神山まるごと高等専門学校",
  short: "神山まるごと高専",
  type: "私立",
  pref: "徳島県",
  founded: 2023,
  nameEn: "Kamiyama Marugoto College of Design, Engineering and Entrepreneurship",   // 公式サイトに英語表記なし。NIC-Japan（大学改革支援・学位授与機構）の表記
  principals: [
    { name: "大蔵峰樹", from: "2023-04", to: "2024-08" },
    { name: "五十棲浩二", from: "2024-09", to: null }
  ],
  principalsAsOf: "2026-12",
  students: { total: 168, asOf: "2026-05-01" },
  dorms: ["HOME", "ROOMS"],
  links: [
    { label: "公式サイト", url: "https://kamiyama.ac.jp/" },
    { label: "学校概要", url: "https://kamiyama.ac.jp/guidance/about/" },
    { label: "学校創りの歩み", url: "https://kamiyama.ac.jp/information/growth/" },
    { label: "教職員一覧", url: "https://kamiyama.ac.jp/guidance/staff/" }
  ],
  sources: [
    { label: "神山まるごと高等専門学校 学校概要（公式サイト）", url: "https://kamiyama.ac.jp/guidance/about/" },
    { label: "神山まるごと高等専門学校 学則（公式サイト）", url: "https://kamiyama.ac.jp/disclosure/assets/gakusoku.pdf" },
    { label: "神山まるごと高等専門学校 学校創りの歩み（公式サイト）", url: "https://kamiyama.ac.jp/information/growth/" },
    { label: "神山まるごと高専 Leaders（公式サイト）", url: "https://kamiyama.ac.jp/guidance/leaders/" },
    { label: "神山まるごと高専 プレスリリース 学校長に五十棲浩二が就任（2024年9月17日）", url: "https://kamiyama.ac.jp/news/20240917-01/" },
    { label: "神山まるごと高専 2026年度 設置計画履行状況報告書", url: "https://kamiyama.ac.jp/disclosure/assets/2026/2026_situation.pdf" },
    { label: "神山まるごと高専 プレスリリース 4・5年生向け学生寮「ROOMS」が完成（2026年3月25日）", url: "https://kamiyama.ac.jp/news/20260325-01/" },
    { label: "神山まるごと高専 学び舎（公式サイト）", url: "https://kamiyama.ac.jp/school-life/environment/" },
    { label: "神山まるごと高専 スタッフ紹介（公式サイト）", url: "https://kamiyama.ac.jp/guidance/staff/" },
    { label: "NIC-Japan 機関情報 Kamiyama Marugoto College of Design, Engineering and Entrepreneurship", url: "https://www.nicjp.niad.ac.jp/en/institute/kosen000072.html" }
  ],
  lineages: [
    {
      id: "D", label: "デザイン・エンジニアリング系",
      names: [
        { slug: "designengineering", name: "デザイン・エンジニアリング学科", from: 2023, to: null }
      ]
    }
  ]
};
