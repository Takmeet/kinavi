// 全国の高専の一覧（選択欄の順番 = この順）。学校の中身は data/schools/<id>.js を必要になったときに読む。
// id は英小文字だけ（URL の #<id>-<学科>-<期> に使う）。ready: true の学校だけ選択欄に出す（データを確認したら付ける）。
window.KOSEN_LIST = [
  // 北海道
  { id: "hakodate", name: "函館工業高等専門学校", short: "函館高専", region: "北海道", ready: true },
  { id: "tomakomai", name: "苫小牧工業高等専門学校", short: "苫小牧高専", region: "北海道", ready: true },
  { id: "kushiro", name: "釧路工業高等専門学校", short: "釧路高専", region: "北海道", ready: true },
  { id: "asahikawa", name: "旭川工業高等専門学校", short: "旭川高専", region: "北海道", ready: true },
  // 東北
  { id: "hachinohe", name: "八戸工業高等専門学校", short: "八戸高専", region: "東北", ready: true },
  { id: "ichinoseki", name: "一関工業高等専門学校", short: "一関高専", region: "東北", ready: true },
  { id: "sendai", name: "仙台高等専門学校", short: "仙台高専", region: "東北", ready: true },
  { id: "akita", name: "秋田工業高等専門学校", short: "秋田高専", region: "東北", ready: true },
  { id: "tsuruoka", name: "鶴岡工業高等専門学校", short: "鶴岡高専", region: "東北", ready: true },
  { id: "fukushima", name: "福島工業高等専門学校", short: "福島高専", region: "東北", ready: true },
  // 関東信越
  { id: "ibaraki", name: "茨城工業高等専門学校", short: "茨城高専", region: "関東信越", ready: true },
  { id: "oyama", name: "小山工業高等専門学校", short: "小山高専", region: "関東信越", ready: true },
  { id: "gunma", name: "群馬工業高等専門学校", short: "群馬高専", region: "関東信越", ready: true },
  { id: "kisarazu", name: "木更津工業高等専門学校", short: "木更津高専", region: "関東信越", ready: true },
  { id: "tokyo", name: "東京工業高等専門学校", short: "東京高専", region: "関東信越", ready: true },
  { id: "nagaoka", name: "長岡工業高等専門学校", short: "長岡高専", region: "関東信越", ready: true },
  { id: "nagano", name: "長野工業高等専門学校", short: "長野高専", region: "関東信越", ready: true },
  // 東海北陸
  { id: "toyama", name: "富山高等専門学校", short: "富山高専", region: "東海北陸", ready: true },
  { id: "ishikawa", name: "石川工業高等専門学校", short: "石川高専", region: "東海北陸", ready: true },
  { id: "fukui", name: "福井工業高等専門学校", short: "福井高専", region: "東海北陸", ready: true },
  { id: "gifu", name: "岐阜工業高等専門学校", short: "岐阜高専", region: "東海北陸", ready: true },
  { id: "numazu", name: "沼津工業高等専門学校", short: "沼津高専", region: "東海北陸", ready: true },
  { id: "toyota", name: "豊田工業高等専門学校", short: "豊田高専", region: "東海北陸", ready: true },
  { id: "toba", name: "鳥羽商船高等専門学校", short: "鳥羽商船高専", region: "東海北陸", ready: true },
  { id: "suzuka", name: "鈴鹿工業高等専門学校", short: "鈴鹿高専", region: "東海北陸", ready: true },
  // 近畿
  { id: "maizuru", name: "舞鶴工業高等専門学校", short: "舞鶴高専", region: "近畿", ready: true },
  { id: "akashi", name: "明石工業高等専門学校", short: "明石高専", region: "近畿", ready: true },
  { id: "nara", name: "奈良工業高等専門学校", short: "奈良高専", region: "近畿", ready: true },
  { id: "wakayama", name: "和歌山工業高等専門学校", short: "和歌山高専", region: "近畿", ready: true },
  // 中国
  { id: "yonago", name: "米子工業高等専門学校", short: "米子高専", region: "中国", ready: true },
  { id: "matsue", name: "松江工業高等専門学校", short: "松江高専", region: "中国", ready: true },
  { id: "tsuyama", name: "津山工業高等専門学校", short: "津山高専", region: "中国", ready: true },
  { id: "hiroshima", name: "広島商船高等専門学校", short: "広島商船高専", region: "中国", ready: true },
  { id: "kure", name: "呉工業高等専門学校", short: "呉高専", region: "中国", ready: true },
  { id: "tokuyama", name: "徳山工業高等専門学校", short: "徳山高専", region: "中国", ready: true },
  { id: "ube", name: "宇部工業高等専門学校", short: "宇部高専", region: "中国", ready: true },
  { id: "oshima", name: "大島商船高等専門学校", short: "大島商船高専", region: "中国", ready: true },
  // 四国
  { id: "anan", name: "阿南工業高等専門学校", short: "阿南高専", region: "四国", ready: true },
  { id: "kagawa", name: "香川高等専門学校", short: "香川高専", region: "四国", ready: true },
  { id: "niihama", name: "新居浜工業高等専門学校", short: "新居浜高専", region: "四国", ready: true },
  { id: "yuge", name: "弓削商船高等専門学校", short: "弓削商船高専", region: "四国", ready: true },
  { id: "kochi", name: "高知工業高等専門学校", short: "高知高専", region: "四国", ready: true },
  // 九州沖縄
  { id: "kurume", name: "久留米工業高等専門学校", short: "久留米高専", region: "九州沖縄", ready: true },
  { id: "ariake", name: "有明工業高等専門学校", short: "有明高専", region: "九州沖縄", ready: true },
  { id: "kitakyushu", name: "北九州工業高等専門学校", short: "北九州高専", region: "九州沖縄", ready: true },
  { id: "sasebo", name: "佐世保工業高等専門学校", short: "佐世保高専", region: "九州沖縄", ready: true },
  { id: "kumamoto", name: "熊本高等専門学校", short: "熊本高専", region: "九州沖縄", ready: true },
  { id: "oita", name: "大分工業高等専門学校", short: "大分高専", region: "九州沖縄", ready: true },
  { id: "miyakonojo", name: "都城工業高等専門学校", short: "都城高専", region: "九州沖縄", ready: true },
  { id: "kagoshima", name: "鹿児島工業高等専門学校", short: "鹿児島高専", region: "九州沖縄", ready: true },
  { id: "okinawa", name: "沖縄工業高等専門学校", short: "沖縄高専", region: "九州沖縄", ready: true },
  // 公立
  { id: "tokyosangyo", name: "東京都立産業技術高等専門学校", short: "都立産技高専", region: "公立", ready: true },
  { id: "osakakoritsu", name: "大阪公立大学工業高等専門学校", short: "大阪公立大高専", region: "公立", ready: true },
  { id: "kobecity", name: "神戸市立工業高等専門学校", short: "神戸高専", region: "公立", ready: true },
  // 私立
  { id: "salesio", name: "サレジオ工業高等専門学校", short: "サレジオ高専", region: "私立", ready: true },
  { id: "kindai", name: "近畿大学工業高等専門学校", short: "近大高専", region: "私立", ready: true },
  { id: "kokusai", name: "国際高等専門学校", short: "国際高専", region: "私立", ready: true },
  { id: "kamiyama", name: "神山まるごと高等専門学校", short: "神山まるごと高専", region: "私立", ready: true }
];
