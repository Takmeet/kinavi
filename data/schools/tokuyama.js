// 徳山工業高等専門学校 学科変遷データ
// 出典: 徳山高専 公式サイト「沿革」 https://www.tokuyama.ac.jp/school/info/enkaku.html
//
// 年の根拠（公式沿革）: 昭和48年12月29日 創設が閣議決定（機械電気工学科、情報電子工学科、土木建築工学科 各40名） /
//   昭和49年6月7日 開校、6月15日 第1回入学式
//   国立高専で最初の複合学科制。開校以来、学科の改称・改組はない。
// 未確認点: なし。学科色は公式に見つからず color は書かない。
window.KOSEN_SCHOOLS = window.KOSEN_SCHOOLS || {};
window.KOSEN_SCHOOLS.tokuyama = {
  id: "tokuyama",
  name: "徳山工業高等専門学校",
  short: "徳山高専",
  type: "国立",
  pref: "山口県",
  founded: 1974,
  links: [
    { label: "公式サイト", url: "https://www.tokuyama.ac.jp/" },
    { label: "沿革", url: "https://www.tokuyama.ac.jp/school/info/enkaku.html" },
    { label: "学校案内", url: "https://www.tokuyama.ac.jp/school/index.html" }
  ],
  sources: [
    { label: "徳山工業高等専門学校 沿革（公式サイト）", url: "https://www.tokuyama.ac.jp/school/info/enkaku.html" },
    { label: "徳山工業高等専門学校 学校案内（公式サイト）", url: "https://www.tokuyama.ac.jp/school/whats/index.html" }
  ],
  lineages: [
    {
      id: "M", label: "機械電気系",
      names: [
        { slug: "kikaidenki", name: "機械電気工学科", from: 1974, to: null }
      ]
    },
    {
      id: "J", label: "情報電子系",
      names: [
        { slug: "johodenshi", name: "情報電子工学科", from: 1974, to: null }
      ]
    },
    {
      id: "Z", label: "土木建築系",
      names: [
        { slug: "dobokukenchiku", name: "土木建築工学科", from: 1974, to: null }
      ]
    }
  ]
};
