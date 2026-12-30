// 神山まるごと高等専門学校 学科変遷データ
// 出典: 神山まるごと高専 公式サイト「学校概要」 https://kamiyama.ac.jp/guidance/about/ （開校日 2023年4月2日、デザイン・エンジニアリング学科、1学年40人）
//       神山まるごと高専 学則 https://kamiyama.ac.jp/disclosure/assets/gakusoku.pdf （第5条 デザイン・エンジニアリング学科、第11条 修業年限5年、2023年4月1日施行）
//       神山まるごと高専 公式サイト「学校創りの歩み」 https://kamiyama.ac.jp/information/growth/ （2022年8月31日 設置認可、2023年4月2日 開校）
//
// 私立（学校法人神山学園）。2023年4月開校、1学科のみで学科の改組・改称はない。
// 未確認点: なし。
// 学科色: 公式に定まっているか不明のため color は書かない。
window.KOSEN_SCHOOLS = window.KOSEN_SCHOOLS || {};
window.KOSEN_SCHOOLS.kamiyama = {
  id: "kamiyama",
  name: "神山まるごと高等専門学校",
  short: "神山まるごと高専",
  type: "私立",
  pref: "徳島県",
  founded: 2023,
  links: [
    { label: "公式サイト", url: "https://kamiyama.ac.jp/" },
    { label: "学校概要", url: "https://kamiyama.ac.jp/guidance/about/" },
    { label: "学校創りの歩み", url: "https://kamiyama.ac.jp/information/growth/" }
  ],
  sources: [
    { label: "神山まるごと高等専門学校 学校概要（公式サイト）", url: "https://kamiyama.ac.jp/guidance/about/" },
    { label: "神山まるごと高等専門学校 学則（公式サイト）", url: "https://kamiyama.ac.jp/disclosure/assets/gakusoku.pdf" },
    { label: "神山まるごと高等専門学校 学校創りの歩み（公式サイト）", url: "https://kamiyama.ac.jp/information/growth/" }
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
