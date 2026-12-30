// 全国の高専に共通するできごと（scope 省略 = 全国高専、"世の中" = 一般のできごと）と全国大会
// 出典: 国立高専機構「国立高専機構の沿革」 https://kosen-k.go.jp/nationwide/feature/hj_1-11kosen_enkaku.html
//       大会の第1回年度も同ページの記載（年度）。年は4月始まりの年度で持つ。
window.KOSEN_COMMON = {
  sources: [
    { label: "国立高専機構の沿革", url: "https://kosen-k.go.jp/nationwide/feature/hj_1-11kosen_enkaku.html" }
  ],
  // 全国大会。first は第1回の年度。第n回 = 年度 - first + 1
  contests: [
    { id: "robocon", name: "高専ロボコン", full: "アイデア対決・全国高等専門学校ロボットコンテスト", first: 1988 },
    { id: "procon", name: "高専プロコン", full: "全国高等専門学校プログラミングコンテスト", first: 1990 },
    { id: "descon", name: "デザコン", full: "全国高等専門学校デザインコンペティション", first: 2004 },
    { id: "precon", name: "英語プレコン", full: "全国高等専門学校英語プレゼンテーションコンテスト", first: 2007, note: "第1回は2007年度（大会は2008年1月）" },
    { id: "taiiku", name: "全国高専体育大会", full: "全国高等専門学校体育大会", first: 1966 },
    { id: "rugby", name: "全国高専ラグビー", full: "全国高等専門学校ラグビーフットボール大会", first: 1970, note: "第1回は1970年度（大会は1971年1月）" },
    { id: "shogi", name: "全国高専将棋大会", full: "全国高等専門学校将棋大会", first: 1994 },
    { id: "wicon", name: "高専ワイヤレステックコンテスト", full: "高専ワイヤレスIoT技術実証コンテスト（2023年度から高専ワイヤレステックコンテスト）", first: 2017 }
  ],
  events: [
    { year: 1961, text: "高専制度が創設される（5年制の高等教育機関として制度化）" },
    { year: 1962, text: "最初の国立高専12校が開校（函館・旭川・平・群馬・長岡・沼津・鈴鹿・明石・宇部・高松・新居浜・佐世保）" },
    { year: 1963, text: "国立高専12校が開校（八戸・宮城・鶴岡・長野・岐阜・豊田・津山・阿南・高知・有明・大分・鹿児島）" },
    { year: 1964, text: "国立高専12校が開校（苫小牧・一関・秋田・茨城・富山・奈良・和歌山・米子・松江・呉・久留米・都城）" },
    { year: 1965, text: "国立高専7校が開校（釧路・小山・東京・石川・福井・舞鶴・北九州）" },
    { year: 1967, text: "国立商船高専5校（富山・鳥羽・広島・大島・弓削）と木更津高専が開校。平高専が福島高専に改称" },
    { year: 1971, text: "国立電波工業高専3校（仙台電波・詫間電波・熊本電波）が開校" },
    { year: 1972, text: "高専創設10周年記念中央大会" },
    { year: 1974, text: "徳山高専・八代高専が開校" },
    { year: 1976, text: "高専卒業生の進学先として長岡技術科学大学・豊橋技術科学大学が開学" },
    { year: 1982, text: "高専創設20周年記念祝賀会" },
    { year: 1991, text: "卒業生に「準学士」の称号。専攻科制度が創設される" },
    { year: 1992, text: "国立高専創設30周年記念祝賀会" },
    { year: 2002, text: "沖縄高専が開校" },
    { year: 2004, text: "独立行政法人国立高等専門学校機構が発足" },
    { year: 2009, text: "国立高専4校の高度化再編（仙台・富山・香川・熊本）" },
    { year: 2012, text: "高専制度創設50周年記念式典" },
    { year: 2022, text: "高専制度創設60周年" },
    // 世の中のできごと（scope: "世の中"）。誰もが覚えている大きなもの。出典は Wikipedia の該当記事。
    { year: 1964, month: 10, scope: "世の中", text: "東京オリンピック開催。東海道新幹線も開業", source: "https://ja.wikipedia.org/wiki/1964年東京オリンピック" },
    { year: 1970, month: 3, scope: "世の中", text: "大阪万博（日本万国博覧会）開幕", source: "https://ja.wikipedia.org/wiki/日本万国博覧会" },
    { year: 1972, month: 5, scope: "世の中", text: "沖縄が日本に復帰", source: "https://ja.wikipedia.org/wiki/沖縄返還" },
    { year: 1973, month: 10, scope: "世の中", text: "第1次オイルショック、トイレットペーパー騒動", source: "https://ja.wikipedia.org/wiki/オイルショック" },
    { year: 1983, month: 4, scope: "世の中", text: "東京ディズニーランド開園", source: "https://ja.wikipedia.org/wiki/東京ディズニーランド" },
    { year: 1983, month: 7, scope: "世の中", text: "ファミリーコンピュータ発売", source: "https://ja.wikipedia.org/wiki/ファミリーコンピュータ" },
    { year: 1985, month: 8, scope: "世の中", text: "日本航空123便墜落事故", source: "https://ja.wikipedia.org/wiki/日本航空123便墜落事故" },
    { year: 1987, month: 4, scope: "世の中", text: "国鉄が分割民営化、JR各社が発足", source: "https://ja.wikipedia.org/wiki/国鉄分割民営化" },
    { year: 1989, month: 1, scope: "世の中", text: "昭和から平成へ", source: "https://ja.wikipedia.org/wiki/平成" },
    { year: 1989, month: 4, scope: "世の中", text: "消費税（3%）導入", source: "https://ja.wikipedia.org/wiki/消費税" },
    { year: 1995, month: 1, scope: "世の中", text: "阪神・淡路大震災", source: "https://ja.wikipedia.org/wiki/阪神・淡路大震災" },
    { year: 1995, month: 3, scope: "世の中", text: "地下鉄サリン事件", source: "https://ja.wikipedia.org/wiki/地下鉄サリン事件" },
    { year: 1995, month: 11, scope: "世の中", text: "Windows 95 日本語版発売", source: "https://ja.wikipedia.org/wiki/Microsoft_Windows_95" },
    { year: 1997, month: 4, scope: "世の中", text: "消費税が5%に", source: "https://ja.wikipedia.org/wiki/消費税" },
    { year: 1998, month: 2, scope: "世の中", text: "長野オリンピック開催", source: "https://ja.wikipedia.org/wiki/1998年長野オリンピック" },
    { year: 1999, month: 2, scope: "世の中", text: "NTTドコモ「iモード」サービス開始", source: "https://ja.wikipedia.org/wiki/Iモード" },
    { year: 2000, month: 1, scope: "世の中", text: "2000年問題（Y2K）を迎える", source: "https://ja.wikipedia.org/wiki/2000年問題" },
    { year: 2002, month: 5, scope: "世の中", text: "日韓共催 FIFAワールドカップ開幕", source: "https://ja.wikipedia.org/wiki/2002_FIFAワールドカップ" },
    { year: 2008, month: 7, scope: "世の中", text: "iPhone 3G が日本で発売", source: "https://ja.wikipedia.org/wiki/IPhone_3G" },
    { year: 2008, month: 9, scope: "世の中", text: "リーマン・ショック", source: "https://ja.wikipedia.org/wiki/リーマン・ショック" },
    { year: 2011, month: 3, scope: "世の中", text: "東日本大震災", source: "https://ja.wikipedia.org/wiki/東日本大震災" },
    { year: 2012, month: 5, scope: "世の中", text: "東京スカイツリー開業", source: "https://ja.wikipedia.org/wiki/東京スカイツリー" },
    { year: 2014, month: 4, scope: "世の中", text: "消費税が8%に", source: "https://ja.wikipedia.org/wiki/消費税" },
    { year: 2019, month: 5, scope: "世の中", text: "平成から令和へ", source: "https://ja.wikipedia.org/wiki/令和" },
    { year: 2019, month: 10, scope: "世の中", text: "消費税が10%に", source: "https://ja.wikipedia.org/wiki/消費税" },
    { year: 2020, month: 3, scope: "世の中", text: "新型コロナで全国の小中高が一斉休校（3月2日〜）", source: "https://www.mext.go.jp/magazine/backnumber/1422844_00012.htm" },
    { year: 2020, month: 4, scope: "世の中", text: "新型コロナで初の緊急事態宣言", source: "https://ja.wikipedia.org/wiki/新型コロナウイルス感染症対策の特別措置法に基づく緊急事態宣言" },
    { year: 2021, month: 7, scope: "世の中", text: "東京2020オリンピックが1年遅れで開催", source: "https://ja.wikipedia.org/wiki/2020年東京オリンピック" },
    { year: 2024, month: 7, scope: "世の中", text: "新紙幣（渋沢栄一・津田梅子・北里柴三郎）発行", source: "https://ja.wikipedia.org/wiki/日本の紙幣" },
    { year: 2025, month: 4, scope: "世の中", text: "大阪・関西万博開幕", source: "https://ja.wikipedia.org/wiki/2025年日本国際博覧会" }
  ]
};
