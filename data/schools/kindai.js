// 近畿大学工業高等専門学校 学科変遷データ
// 出典: 近大高専 公式サイト「学校沿革」 https://www.ktc.ac.jp/about/outline/history/
//       同 トップページ「学び・コース」（現行コース名） https://www.ktc.ac.jp/
//
// 未確認点: なし（本科の学科の設置・改称・統合はすべて公式沿革で確認）。
// 補足: 校名は 熊野高等専門学校（1962〜1966年度入学。1967年3月1日改称）→ 熊野工業高等専門学校（1967〜1999。1999年12月1日改称）
//       → 近畿大学工業高等専門学校（2000〜）。2011年4月に三重県熊野市から名張市へ移転。
//       2005年に3学科を統合して総合システム工学科（4コース）。情報コミュニケーションコースは2015年に制御情報コースへ改称。
//       制御情報コースがどの旧学科に対応するかは公式沿革に記載がないので lineage を付けていない。
// 学科色: 公式に定められていることが確認できなかったので書いていない。
// 学校紹介（2026-12-31 追加。出典は sources）:
//   公式サイトに歴代校長の一覧はない。初代〜6代の氏名・在職期間は『高等専門学校五十年史』（2012年、国立高専機構・全国公立高専協会・
//   日本私立高専協会）付属資料「歴代校長一覧」によるもので verified: false。神野稔→村田圭治の交代月は一次資料で確定できず
//   （2013年9月時点で神野、2014年9月時点で村田）、年度替わりの 2014-04 とした（verified: false）。
//   現職 齊藤公博 は公式「校長メッセージ」と学校法人近畿大学のニュースリリース（令和4年4月1日付就任）で確認。
//   旧英語名 Kinki University Technical College は旧公式サイト（2005年、Web Archive）で確認。熊野工業高専時代の英語名は公式で確認できず書かない。
//   校訓は公式になく（「建学の精神」「教育理念」のみ）motto は書かない。学生数は男女別がないので female なし。
//   同窓会サイト（https://sites.google.com/a/ktc.ac.jp/dousoukai/ 、近畿大学校友会の同窓会情報に掲載）はログインが必要で外部から見られないので url は書かない。
//   協力会・振興会の類は公式サイトに見つからず（旧「後援会」の性格は未確認）。
// 名前が同じコースだけ旧学科につないでいる。都市環境コース←建設システム工学科（旧 土木工学科）は名前が違うのでつないでいない。
window.KOSEN_SCHOOLS = window.KOSEN_SCHOOLS || {};
window.KOSEN_SCHOOLS.kindai = {
  id: "kindai",
  name: "近畿大学工業高等専門学校",
  short: "近大高専",
  type: "私立",
  pref: "三重県",
  founded: 1962,
  formerNames: [
    { name: "熊野高等専門学校", short: "熊野高専", from: 1962, to: 1966 },
    { name: "熊野工業高等専門学校", short: "熊野高専", from: 1967, to: 1999 }
  ],
  nameEn: "Kindai University Technical College",
  nameEnFormer: "Kinki University Technical College",   // 2000〜2016年（近畿大学の英語名変更まで）
  abbrEn: "KUTC",   // 公式英語ページ・学則ファイル名などで使用
  principals: [
    { name: "益子充", from: "1962-04", to: "1975-03", verified: false },
    { name: "斉藤渥", from: "1975-04", to: "1987-03", verified: false },
    { name: "合田進", from: "1987-04", to: "1999-03", verified: false },
    { name: "福住弘治", from: "1999-04", to: "2001-03", verified: false },
    { name: "古久保克巳", from: "2001-04", to: "2003-09", verified: false },
    { name: "神野稔", from: "2003-10", to: "2014-04", verified: false },
    { name: "村田圭治", from: "2014-04", to: "2022-03", verified: false },
    { name: "齊藤公博", from: "2022-04", to: null }
  ],
  principalsAsOf: "2026-12",
  students: { total: 769, asOf: "2026-04-01" },
  dorms: ["百合が丘寮", "メゾンラピタ"],
  alumni: { name: "近畿大学工業高等専門学校同窓会" },
  links: [
    { label: "公式サイト", url: "https://www.ktc.ac.jp/" },
    { label: "沿革", url: "https://www.ktc.ac.jp/about/outline/history/" },
    { label: "教職員一覧", url: "https://www.ktc.ac.jp/about/teachers/" }
  ],
  sources: [
    { label: "近畿大学工業高等専門学校 学校沿革（公式サイト）", url: "https://www.ktc.ac.jp/about/outline/history/" },
    { label: "近畿大学工業高等専門学校 トップページ 学び・コース（公式サイト）", url: "https://www.ktc.ac.jp/" },
    { label: "Wikipedia 近畿大学工業高等専門学校（補助）", url: "https://ja.wikipedia.org/wiki/%E8%BF%91%E7%95%BF%E5%A4%A7%E5%AD%A6%E5%B7%A5%E6%A5%AD%E9%AB%98%E7%AD%89%E5%B0%82%E9%96%80%E5%AD%A6%E6%A0%A1" },
    { label: "近大高専 校長メッセージ（公式サイト）", url: "https://www.ktc.ac.jp/about/outline/principal/" },
    { label: "学校法人近畿大学 ニュースリリース 近畿大学工業高等専門学校 新校長に齊藤公博が就任（2022年4月）", url: "https://www.kindai.ac.jp/others/news/news-release/2022/04/035470.html" },
    { label: "高等専門学校五十年史 付属資料 歴代校長一覧（高専機構）", url: "https://www.kosen-k.go.jp/assets/pdf/about/50th/index/50nenshi_05.pdf" },
    { label: "近大高専 入学・進路に関するデータ（公式サイト）", url: "https://www.ktc.ac.jp/disclosure/students/" },
    { label: "近大高専 学生寮（公式サイト）", url: "https://www.ktc.ac.jp/life/dormitory/" },
    { label: "近大高専 学生便覧2026（学生寮規則）", url: "https://www.ktc.ac.jp/img/disclosure/2026_gakuseibinran.pdf" },
    { label: "近畿大学校友会 同窓会情報", url: "https://kindai-koyu.jp/branch/association/" },
    { label: "近大高専 English（公式サイト）", url: "https://www.ktc.ac.jp/english/" },
    { label: "Kinki University Technical College 英語ページ（2005年、Web Archive）", url: "http://web.archive.org/web/20050206092606/http://www.ktc.ac.jp/eng/index.htm" },
    { label: "近大高専 教員・研究室（公式サイト）", url: "https://www.ktc.ac.jp/about/teachers/" }
  ],
  lineages: [
    {
      id: "M", label: "機械系",
      names: [
        { slug: "kikai", name: "機械工学科", from: 1962, to: 1999 },
        { slug: "kikaisystem", name: "機械システム工学科", from: 2000, to: 2004, change: "改称" }
      ],
      successor: { lineage: "S", course: "kikaisystem" }
    },
    {
      id: "E", label: "電気系",
      names: [
        { slug: "denki", name: "電気工学科", from: 1962, to: 1999 },
        { slug: "denkijoho", name: "電気情報工学科", from: 2000, to: 2004, change: "改称" }
      ],
      successor: { lineage: "S", course: "denkidenshi" }
    },
    {
      id: "Z", label: "土木系",
      names: [
        { slug: "doboku", name: "土木工学科", from: 1963, to: 1999 },
        { slug: "kensetsusystem", name: "建設システム工学科", from: 2000, to: 2004, change: "改称" }
      ],
      successor: { lineage: "S" }
    },
    {
      id: "S", label: "総合システム工学系",
      names: [
        { slug: "sogosystem", name: "総合システム工学科", from: 2005, to: null, change: "改組" }
      ],
      predecessors: ["M", "E", "Z"],
      // 2005年設置時は 機械システム・電気電子・情報コミュニケーション・都市環境 の4コース。2015年に情報コミュニケーション → 制御情報 に改称（公式沿革）
      courses: [
        { slug: "kikaisystem", name: "機械システムコース", lineage: "M" },
        { slug: "denkidenshi", name: "電気電子コース", lineage: "E" },
        { slug: "seigyojoho", name: "制御情報コース", formerName: "情報コミュニケーションコース", renamed: 2015 },
        { slug: "toshikankyo", name: "都市環境コース" }
      ]
    }
  ]
};
