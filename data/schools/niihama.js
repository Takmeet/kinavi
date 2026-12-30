// 新居浜工業高等専門学校 学科変遷データ
// 出典: 新居浜高専 公式サイト「沿革」 https://www.niihama-nct.ac.jp/guide/history/
//
// 未確認点: なし。学科の設置・改組・名称変更の年はすべて公式沿革で確認した。
//   公式沿革の表記は「改組」（金属→材料、工業化学→生物応用化学、電気→電気情報）と「名称変更」（材料→環境材料）。
//   名称変更は change: "改称" として扱った。平成19年以降、学科の改組・改称はない（令和8年5月時点の沿革）。
// 学科色: 公式に定まっているか不明のため color は書かない。
window.KOSEN_SCHOOLS = window.KOSEN_SCHOOLS || {};
window.KOSEN_SCHOOLS.niihama = {
  id: "niihama",
  name: "新居浜工業高等専門学校",
  short: "新居浜高専",
  type: "国立",
  pref: "愛媛県",
  founded: 1962,
  links: [
    { label: "公式サイト", url: "https://www.niihama-nct.ac.jp/" },
    { label: "沿革", url: "https://www.niihama-nct.ac.jp/guide/history/" },
    { label: "学科・専攻科紹介", url: "https://www.niihama-nct.ac.jp/introduction/" }
  ],
  sources: [
    { label: "新居浜工業高等専門学校 沿革（公式サイト）", url: "https://www.niihama-nct.ac.jp/guide/history/" }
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
        { slug: "denkijoho", name: "電気情報工学科", from: 2003, to: null, change: "改組" }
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
        { slug: "kinzoku", name: "金属工学科", from: 1966, to: 1986 },
        { slug: "zairyo", name: "材料工学科", from: 1987, to: 2006, change: "改組" },
        { slug: "kankyozairyo", name: "環境材料工学科", from: 2007, to: null, change: "改称" }
      ]
    },
    {
      id: "D", label: "電子制御系",
      names: [
        { slug: "denshiseigyo", name: "電子制御工学科", from: 1988, to: null }
      ]
    }
  ]
};
