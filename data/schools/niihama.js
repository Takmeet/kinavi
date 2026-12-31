// 新居浜工業高等専門学校 学科変遷データ
// 出典: 新居浜高専 公式サイト「沿革」 https://www.niihama-nct.ac.jp/guide/history/
//
// 未確認点: なし。学科の設置・改組・名称変更の年はすべて公式沿革で確認した。
//   公式沿革の表記は「改組」（金属→材料、工業化学→生物応用化学、電気→電気情報）と「名称変更」（材料→環境材料）。
//   名称変更は change: "改称" として扱った。平成19年以降、学科の改組・改称はない（令和8年5月時点の沿革）。
// 学科色: 公式に定まっているか不明のため color は書かない。
// 学校紹介（2026-12-31 追加。出典は sources）:
//   歴代校長は公式「沿革」の就任・退官日から（昭和63年4月1日の校長事務取扱 加藤道友は入れていない）。
//   校訓は公式になく、教育理念「知恵・行動力・信頼」があるだけなので motto は書かない。
//   教職員一覧は公式サイトの「教育研究者総覧」（学科別の教員一覧）。
window.KOSEN_SCHOOLS = window.KOSEN_SCHOOLS || {};
window.KOSEN_SCHOOLS.niihama = {
  id: "niihama",
  name: "新居浜工業高等専門学校",
  short: "新居浜高専",
  type: "国立",
  pref: "愛媛県",
  founded: 1962,
  nameEn: "National Institute of Technology (KOSEN), Niihama College",
  nameEnFormer: "Niihama National College of Technology",
  abbrEn: "NNCT",   // 学校案内 COLLEGE BULLETIN 2026、機械工学科サイトで使用
  principals: [
    { name: "小藤甫", from: "1962-04", to: "1974-03" },
    { name: "郡利矩", from: "1974-04", to: "1982-06" },
    { name: "山田敏郎", from: "1982-07", to: "1988-03" },
    { name: "小門純一", from: "1988-04", to: "1993-03" },
    { name: "板谷良平", from: "1993-04", to: "1999-03" },
    { name: "砂本順三", from: "1999-04", to: "2002-03" },
    { name: "水野豊", from: "2002-04", to: "2007-03" },
    { name: "森澤良水", from: "2007-04", to: "2010-03" },
    { name: "鈴木幸一", from: "2010-04", to: "2015-03" },
    { name: "迫原修治", from: "2015-04", to: "2019-03" },
    { name: "八木雅夫", from: "2019-04", to: "2022-03" },
    { name: "鈴木康司", from: "2022-04", to: "2025-03" },
    { name: "東海明宏", from: "2025-04", to: null }
  ],
  principalsAsOf: "2026-12",
  students: { total: 1047, female: 320, asOf: "2026-05-01" },
  dorms: ["雄風寮", "松風寮", "蒼風寮", "紬寮", "蛍雪寮", "青雲寮"],
  alumni: { name: "燧会", url: "http://hiuchi.jp/" },
  supporters: { name: "新居浜工業高等専門学校技術振興協力会（愛テクフォーラム）", url: "https://www.niihama-nct.ac.jp/aiteku/" },
  links: [
    { label: "公式サイト", url: "https://www.niihama-nct.ac.jp/" },
    { label: "沿革", url: "https://www.niihama-nct.ac.jp/guide/history/" },
    { label: "学科・専攻科紹介", url: "https://www.niihama-nct.ac.jp/introduction/" },
    { label: "教職員一覧", url: "https://www.off.niihama-nct.ac.jp/shomu-a/ksouran/ksouran_top.html" }
  ],
  sources: [
    { label: "新居浜工業高等専門学校 沿革（公式サイト）", url: "https://www.niihama-nct.ac.jp/guide/history/" },
    { label: "新居浜高専 校長挨拶（公式サイト）", url: "https://www.niihama-nct.ac.jp/guide/president/" },
    { label: "新居浜高専 シンボル紹介（公式サイト、本校英名）", url: "https://www.niihama-nct.ac.jp/guide/symbol/" },
    { label: "新居浜高専 学校案内 COLLEGE BULLETIN 2026", url: "https://www.niihama-nct.ac.jp/guide.pdf" },
    { label: "新居浜高専 在学生数一覧（令和8年5月1日現在）", url: "https://www.niihama-nct.ac.jp/zaikoseisu.pdf" },
    { label: "新居浜高専 キャンパスマップ（公式サイト、学寮6棟）", url: "https://www.niihama-nct.ac.jp/guide/campusmap/" },
    { label: "新居浜高専 卒業生の方へ（公式サイト）", url: "https://www.niihama-nct.ac.jp/alumni/" },
    { label: "燧会（新居浜高専同窓会）", url: "http://hiuchi.jp/" },
    { label: "愛テクフォーラム ―新居浜工業高等専門学校 技術振興協力会―（公式サイト）", url: "https://www.niihama-nct.ac.jp/aiteku/" },
    { label: "新居浜高専 教育研究者総覧（公式サイト）", url: "https://www.off.niihama-nct.ac.jp/shomu-a/ksouran/ksouran_top.html" }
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
