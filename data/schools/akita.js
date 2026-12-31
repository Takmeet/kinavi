// 秋田工業高等専門学校 学科変遷データ
// 出典: 秋田高専 公式サイト「秋田高専の沿革」 https://www.akita-nct.ac.jp/school/enkaku/
//       秋田高専 公式サイト「本科・専攻科」 https://www.akita-nct.ac.jp/course/
//
// 年はすべて公式沿革で確認。平成5年（1993年）の土木工学科→環境都市工学科だけ公式沿革に月の記載がなく、4月改組とみなしている。
// 創造システム工学科の系と旧学科の対応は、公式サイト（進路実績ページ）の「機械系(機械工学科)」「電気・電子・情報系(電気情報工学科)」などの表記による。
// 学科色は公式に確認できなかったので書いていない。
window.KOSEN_SCHOOLS = window.KOSEN_SCHOOLS || {};
window.KOSEN_SCHOOLS.akita = {
  id: "akita",
  name: "秋田工業高等専門学校",
  short: "秋田高専",
  type: "国立",
  pref: "秋田県",
  founded: 1964,
  nameEn: "National Institute of Technology,Akita College",   // 公式英語ページの表記（カンマの後にスペースなし）
  nameEnFormer: "Akita National College of Technology",       // 公式英語ページ本文、2008年当時の公式サイト（Wayback）のコピーライト表記
  abbrEn: "ANCT",   // 公式サイトのファイル名での使用のみ確認（学校要覧2020 PDF "anct2020.pdf"、校歌音声 "anct_koka.mp3"）。本文中の使用は未確認
  motto: "3S「創造・誠実・責任」と3K「健康・研究・協働」",   // 公式「秋田高専の教育理念」より
  // 歴代校長（公式サイト「歴代校長・名誉教授」）
  principals: [
    { name: "丹桂之助", from: "1964-04", to: "1965-05" },
    { name: "赤尾孝太郎", from: "1965-07", to: "1966-04" },
    { name: "野口清", from: "1966-07", to: "1974-03" },
    { name: "亀田満雄", from: "1974-04", to: "1977-01" },
    { name: "梅津良之", from: "1977-03", to: "1981-02" },
    { name: "鈴木一夫", from: "1981-02", to: "1987-09" },
    { name: "島田平八", from: "1987-10", to: "1993-03" },
    { name: "萬谷志郎", from: "1993-04", to: "1999-03" },
    { name: "石亀希男", from: "1999-04", to: "2004-03" },
    { name: "島田昌彦", from: "2004-04", to: "2009-03" },
    { name: "山田宗慶", from: "2009-04", to: "2015-03" },
    { name: "米本年邦", from: "2015-04", to: "2019-03" },
    { name: "植松康", from: "2019-04", to: "2023-03" },
    { name: "高橋雅之", from: "2023-04", to: "2026-03" },
    { name: "坂下鈴鹿", from: "2026-04", to: null }
  ],
  principalsAsOf: "2026-12",
  students: { total: 780, female: 186, asOf: "2026-04-01" },   // 本科（創造システム工学科）現員。公式「学生の概況」令和8年4月1日現在
  dorms: ["青雲寮"],
  alumni: { name: "秋田高専同窓会", url: "https://akt-sunayama.jp/" },
  supporters: { name: "秋田工業高等専門学校グローカル人材育成会", url: "https://akita-nct.coop-edu.jp/nitac-ghrd" },   // 2022年創設。公式「産学官連携」ページからリンク（旧 秋田高専産学協力会が合流）
  links: [
    { label: "公式サイト", url: "https://www.akita-nct.ac.jp/" },
    { label: "沿革", url: "https://www.akita-nct.ac.jp/school/enkaku/" },
    { label: "教職員一覧", url: "https://www.akita-nct.ac.jp/laboratory/" },
    { label: "本科・専攻科", url: "https://www.akita-nct.ac.jp/course/" }
  ],
  sources: [
    { label: "秋田工業高等専門学校 沿革（公式サイト）", url: "https://www.akita-nct.ac.jp/school/enkaku/" },
    { label: "秋田工業高等専門学校 本科・専攻科（公式サイト）", url: "https://www.akita-nct.ac.jp/course/" },
    { label: "秋田工業高等専門学校 進路実績（公式サイト）", url: "https://akita-nct.ac.jp/career/achievement" },
    { label: "秋田工業高等専門学校 English（公式サイト）", url: "https://www.akita-nct.ac.jp/english/" },
    { label: "秋田工業高等専門学校 歴代校長・名誉教授（公式サイト）", url: "https://www.akita-nct.ac.jp/school/rekidai/" },
    { label: "秋田工業高等専門学校 役職員（公式サイト）", url: "https://www.akita-nct.ac.jp/school/soshiki/" },
    { label: "秋田工業高等専門学校 学生の概況（公式サイト）", url: "https://www.akita-nct.ac.jp/school/gaikyo/" },
    { label: "秋田工業高等専門学校 秋田高専の教育理念（公式サイト）", url: "https://www.akita-nct.ac.jp/school/rinen/" },
    { label: "秋田工業高等専門学校 学生寮（公式サイト）", url: "https://www.akita-nct.ac.jp/dormitory/" },
    { label: "秋田工業高等専門学校 学校要覧（データ集）（公式サイト）", url: "https://www.akita-nct.ac.jp/school/date/" },
    { label: "秋田工業高等専門学校 同窓会（公式サイト）", url: "https://www.akita-nct.ac.jp/dousoukai/" },
    { label: "秋田高専同窓会 すなやま", url: "https://akt-sunayama.jp/" },
    { label: "秋田工業高等専門学校 教員・研究者一覧（公式サイト）", url: "https://www.akita-nct.ac.jp/laboratory/" },
    { label: "秋田工業高等専門学校 産学官連携（公式サイト）", url: "https://www.akita-nct.ac.jp/iag/" },
    { label: "秋田工業高等専門学校グローカル人材育成会（地域連携外部ページ）", url: "https://akita-nct.coop-edu.jp/nitac-ghrd" }
  ],
  lineages: [
    {
      id: "M", label: "機械系",
      names: [
        { slug: "kikai", name: "機械工学科", from: 1964, to: 2016 }
      ],
      successor: { lineage: "S", course: "kikai" }
    },
    {
      id: "E", label: "電気系",
      names: [
        { slug: "denki", name: "電気工学科", from: 1964, to: 2003 },
        { slug: "denkijoho", name: "電気情報工学科", from: 2004, to: 2016, change: "改称" }
      ],
      successor: { lineage: "S", course: "denkidenshijoho" }
    },
    {
      id: "C", label: "化学系",
      names: [
        { slug: "kogyokagaku", name: "工業化学科", from: 1964, to: 1991 },
        { slug: "busshitsu", name: "物質工学科", from: 1992, to: 2016, change: "改組" }
      ],
      successor: { lineage: "S", course: "busshitsuseibutsu" }
    },
    {
      id: "Z", label: "土木系",
      names: [
        { slug: "doboku", name: "土木工学科", from: 1969, to: 1992 },
        { slug: "kankyotoshi", name: "環境都市工学科", from: 1993, to: 2016, change: "改組" }
      ],
      successor: { lineage: "S", course: "dobokukenchiku" }
    },
    {
      id: "S", label: "創造システム工学系",
      names: [
        { slug: "sozosystem", name: "創造システム工学科", from: 2017, to: null, change: "改組" }
      ],
      predecessors: ["M", "E", "C", "Z"],
      // 2年進級時に系を選択、4年進級時に系の中のコースを選択
      courses: [
        { slug: "kikai", name: "機械系", lineage: "M" },
        { slug: "denkidenshijoho", name: "電気・電子・情報系", lineage: "E" },
        { slug: "busshitsuseibutsu", name: "物質・生物系", lineage: "C" },
        { slug: "dobokukenchiku", name: "土木・建築系", lineage: "Z" }
      ]
    }
  ]
};
