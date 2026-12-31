// 佐世保工業高等専門学校 学科変遷データ
// 出典: 佐世保高専 公式サイト「沿革」 https://www.sasebo.ac.jp/about-us/outline/
//
// 確認済み: 1962年4月 機械工学科（2学級）・電気工学科で開校。1966年4月 工業化学科増設。
//   1988年4月 機械工学科（2学級）を機械工学科と電子制御工学科に改組。1991年4月 工業化学科→物質工学科（改組）。
//   2005年4月 電気工学科→電気電子工学科（名称変更）。
//   2025年4月 機械工学科→機械制御工学科、電子制御工学科→情報知能工学科、物質工学科→化学・生物工学科（改組、各学科定員40→45）。
//   電気電子工学科は2025年の改組でも名称変更なし。
// 学科色: 公式に定めたものは確認できなかったので書いていない。
//
// 学校紹介の出典（2026-12-31 確認）:
//   nameEn … 公式サイトのフッターと学校要覧2026の表紙 "National Institute of Technology (KOSEN), Sasebo College"。
//   nameEnFormer … 学校要覧2026 の英文沿革に "Sasebo National College of Technology" とあるのを確認。
//   abbrEn … "SNCT" は本校教員の国際会議ポスター（厦門理工学院との交流報告、indico.in2p3.fr 掲載）で
//     "Sasebo National College of Technology (SNCT)" と使われているのを確認。公式サイト・学校要覧では未確認なので verified: false。
//   motto … 校訓は公式サイト・学校要覧に見当たらないので書いていない（教育理念はあるが校訓ではない）。
//   principals … 公式サイト「沿革」の「○○が第N代校長に任ぜられた」（初代〜第13代、任命日つき）。現職は「校長挨拶」で確認。
//     to は次の校長の任命月を入れた。
//   students … 公式サイト「教育情報の公表」の「本科の定員・現員」PDF（令和8年5月1日現在）。外数の外国人留学生5名は含めていない。
//   dorms … 公式サイト「学寮」（西雲寮）。alumni … 公式サイト「卒業生の皆様へ」→「同窓会からのお知らせ」のリンク先 sasebo-ct.net。
//   supporters … 協力会・振興会・後援会の名の企業の会は公式サイト・学校要覧に見当たらず。公式サイト「産学官連携・地域貢献」がリンクする
//     「西九州テクノコンソーシアム」（長崎県北地域の産学官民連携組織、事務局は佐世保高専内、会員企業あり）を充てた。
//   教職員一覧 … 全教員を1ページにまとめた公式ページは無く、各学科ページ内の「スタッフ紹介」に分かれているので入口の「学科・専攻科」を入れた。
window.KOSEN_SCHOOLS = window.KOSEN_SCHOOLS || {};
window.KOSEN_SCHOOLS.sasebo = {
  id: "sasebo",
  name: "佐世保工業高等専門学校",
  short: "佐世保高専",
  type: "国立",
  pref: "長崎県",
  founded: 1962,
  nameEn: "National Institute of Technology (KOSEN), Sasebo College",
  nameEnFormer: "Sasebo National College of Technology",
  abbrEn: "SNCT",   // verified: false（出典: 本校教員の国際会議ポスター https://indico.in2p3.fr/event/2481/contributions/24403/attachments/19764/24287/sasebo-poster-A0.pdf ）
  // 歴代校長（出典: 公式サイト「沿革」、校長挨拶）。from/to は "YYYY-MM"、to が null なら現職
  principals: [
    { name: "大脇策市", from: "1962-04", to: "1967-04" },
    { name: "葛西泰二郎", from: "1967-04", to: "1969-10" },
    { name: "大隅芳雄", from: "1969-10", to: "1978-04" },
    { name: "田中武英", from: "1978-04", to: "1984-04" },
    { name: "松田公扶", from: "1984-04", to: "1989-04" },
    { name: "青木和男", from: "1989-04", to: "1994-04" },
    { name: "徳永洋一", from: "1994-04", to: "1999-04" },
    { name: "根本實", from: "1999-04", to: "2004-04" },
    { name: "井上雅弘", from: "2004-04", to: "2010-04" },
    { name: "中尾充宏", from: "2010-04", to: "2016-04" },
    { name: "東田賢二", from: "2016-04", to: "2021-04" },
    { name: "中島寛", from: "2021-04", to: "2024-04" },
    { name: "下田貞幸", from: "2024-04", to: null }
  ],
  principalsAsOf: "2026-12",
  students: { total: 858, female: 263, asOf: "2026-05-01" },   // 本科4学科。出典: 公式サイト「本科の定員・現員」（令和8年5月1日現在）
  dorms: ["西雲寮"],
  alumni: { name: "佐世保高専同窓会", url: "https://www.sasebo-ct.net/" },
  supporters: { name: "西九州テクノコンソーシアム", url: "https://ntc.gr.jp/" },   // 平成18年4月設立の長崎県北地域の産学官民連携組織。事務局は佐世保高専内。会員企業を持ち、公式サイト「産学官連携・地域貢献」からリンク
  links: [
    { label: "公式サイト", url: "https://www.sasebo.ac.jp/" },
    { label: "沿革", url: "https://www.sasebo.ac.jp/about-us/outline/" },
    { label: "教職員一覧", url: "https://www.sasebo.ac.jp/department/" }
  ],
  sources: [
    { label: "佐世保工業高等専門学校 沿革（公式サイト）", url: "https://www.sasebo.ac.jp/about-us/outline/" },
    { label: "佐世保工業高等専門学校 公式サイト トップ（新旧学科名）", url: "https://www.sasebo.ac.jp/" },
    { label: "佐世保高専 校長挨拶（公式サイト）", url: "https://www.sasebo.ac.jp/about-us/greet/" },
    { label: "佐世保高専 学校要覧2026（英語名・英文沿革）", url: "https://www.sasebo.ac.jp/yoran/2026youran.pdf" },
    { label: "佐世保高専 本科の定員・現員（令和8年5月1日現在）（公式サイト）", url: "https://www.sasebo.ac.jp/wp-content/uploads/2026/05/R8honka.pdf" },
    { label: "佐世保高専 学寮（公式サイト）", url: "https://www.sasebo.ac.jp/facility/dormitory/" },
    { label: "佐世保高専同窓会", url: "https://www.sasebo-ct.net/" },
    { label: "佐世保高専教員 国際会議ポスター（SNCT の略称表記）", url: "https://indico.in2p3.fr/event/2481/contributions/24403/attachments/19764/24287/sasebo-poster-A0.pdf" },
    { label: "佐世保高専 学科・専攻科（各学科ページにスタッフ紹介）（公式サイト）", url: "https://www.sasebo.ac.jp/department/" },
    { label: "佐世保高専 産学官連携・地域貢献（西九州テクノコンソーシアムへのリンク）（公式サイト）", url: "https://www.sasebo.ac.jp/collaboration/" },
    { label: "西九州テクノコンソーシアム", url: "https://ntc.gr.jp/" }
  ],
  lineages: [
    {
      id: "M", label: "機械系",
      names: [
        { slug: "kikai", name: "機械工学科", from: 1962, to: 2024 },
        { slug: "kikaiseigyo", name: "機械制御工学科", from: 2025, to: null, change: "改組" }
      ]
    },
    {
      id: "E", label: "電気系",
      names: [
        { slug: "denki", name: "電気工学科", from: 1962, to: 2004 },
        { slug: "denkidenshi", name: "電気電子工学科", from: 2005, to: null, change: "改称" }
      ]
    },
    {
      id: "D", label: "電子制御系",
      names: [
        { slug: "denshiseigyo", name: "電子制御工学科", from: 1988, to: 2024 },
        { slug: "johochino", name: "情報知能工学科", from: 2025, to: null, change: "改組" }
      ]
    },
    {
      id: "C", label: "化学系",
      names: [
        { slug: "kogyokagaku", name: "工業化学科", from: 1966, to: 1990 },
        { slug: "busshitsu", name: "物質工学科", from: 1991, to: 2024, change: "改組" },
        { slug: "kagakuseibutsu", name: "化学・生物工学科", from: 2025, to: null, change: "改組" }
      ]
    }
  ]
};
