// 徳山工業高等専門学校 学科変遷データ
// 出典: 徳山高専 公式サイト「沿革」 https://www.tokuyama.ac.jp/school/info/enkaku.html
//
// 年の根拠（公式沿革）: 昭和48年12月29日 創設が閣議決定（機械電気工学科、情報電子工学科、土木建築工学科 各40名） /
//   昭和49年6月7日 開校、6月15日 第1回入学式
//   国立高専で最初の複合学科制。開校以来、学科の改称・改組はない。
// 未確認点: なし。学科色は公式に見つからず color は書かない。
// 学校紹介（2026-12-31 追加）: 歴代校長の一覧は公式サイト・学校要覧になく、初代（城温三、1974年6月7日就任＝要覧の沿革）と現職（阿部恵）のみ。初代の退任、現職の就任年月は未確認で書かない。旧英語名は公式に確認できず nameEnFormerVerified: false。
window.KOSEN_SCHOOLS = window.KOSEN_SCHOOLS || {};
window.KOSEN_SCHOOLS.tokuyama = {
  id: "tokuyama",
  name: "徳山工業高等専門学校",
  short: "徳山高専",
  type: "国立",
  pref: "山口県",
  founded: 1974,
  nameEn: "National Institute of Technology, Tokuyama College",
  nameEnFormer: "Tokuyama National College of Technology",
  nameEnFormerVerified: false,
  principals: [
    { name: "城温三", from: "1974-06", note: "初代。退任年月は公式に未確認" },
    { name: "阿部恵", from: null, to: null, note: "現職。就任年月は公式に未確認" }
  ],
  principalsNote: "歴代校長の一覧は公式サイトにない（初代と現職のみ）",
  principalsAsOf: "2026-12",
  students: { total: 620, female: 167, asOf: "2026-04-01" },
  dorms: ["高城寮"],
  alumni: { name: "徳山高専同窓会 高城会", url: "https://bikita.jp/class/index.php?cl=0f2b47" },
  supporters: { name: "徳山高専テクノ・アカデミア", url: "http://technotokuyama.jp/academia/" },
  links: [
    { label: "公式サイト", url: "https://www.tokuyama.ac.jp/" },
    { label: "教職員一覧", url: "https://www.tokuyama.ac.jp/school/info/teacher.html" },
    { label: "沿革", url: "https://www.tokuyama.ac.jp/school/info/enkaku.html" },
    { label: "学校案内", url: "https://www.tokuyama.ac.jp/school/index.html" }
  ],
  sources: [
    { label: "徳山工業高等専門学校 沿革（公式サイト）", url: "https://www.tokuyama.ac.jp/school/info/enkaku.html" },
    { label: "徳山工業高等専門学校 学校案内（公式サイト）", url: "https://www.tokuyama.ac.jp/school/whats/index.html" },
    { label: "徳山高専 令和8年度学校要覧 沿革・役職者・学生数（公式サイト）", url: "https://www.tokuyama.ac.jp/school/info/pdf/catalogue2026.pdf" },
    { label: "徳山高専 校長挨拶（公式サイト）", url: "https://www.tokuyama.ac.jp/school/messege/index.html" },
    { label: "徳山高専 高城寮（公式サイト）", url: "https://dormitory.tokuyama.ac.jp/" },
    { label: "徳山高専同窓会 高城会", url: "https://bikita.jp/class/index.php?cl=0f2b47" },
    { label: "徳山高専テクノ・アカデミア", url: "http://technotokuyama.jp/academia/" }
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
