// 国際高等専門学校（旧 金沢工業高等専門学校） 学科変遷データ
// 出典: 国際高専 公式サイト「沿革」 https://www.ict-kanazawa.ac.jp/ja/about/history/
//
// 2018年4月、校名を国際高等専門学校に変更し国際理工学科を増設。電気電子工学科・機械工学科・グローバル情報学科は同時に学生募集停止（最終入学年度 2017）。
// 2015年4月、グローバル情報学科を増設し、グローバル情報工学科は学生募集停止（最終入学年度 2014）。
// 国際理工学科にコースはないので courses は置かず、predecessors だけで旧3学科とつないでいる。
// 未確認点: 学科色は公式に確認できなかったため書いていない。
// 学校紹介（2026-12-31 追加。出典は sources）:
//   歴代校長: 公式沿革にあるのは初代（英語版のみ Hyoukichi Aoyama）・第七代・第八代だけ。初代〜第六代の氏名（漢字）と在職期間は
//   『高等専門学校五十年史』（2012年、国立高専機構・全国公立高専協会・日本私立高専協会）付属資料「歴代校長一覧」によるもので verified: false。
//   初代 青山兵吉 の氏名は学園の EAGLE BOOK（金沢工業大学）の「初代校長・学長の青山兵吉先生」でも確認。
//   五十年史の表は 新名健吉 53.6.1〜61.3.31、佐久間亘 54.4.2〜7.3.31、堀岡雅清 41.4.1〜18.3.31 と読め、在職期間が重なって矛盾する
//   （誤植か）。ここでは退任年月（1986-03、1995-03、2006-03）を採り、佐久間・堀岡の就任は前任の退任翌月（1986-04、1995-04）とした。
//   新名の退任が 54.3.31（1979-03）で佐久間の就任が 1979-04 という読み方もあり得るので、この2人の境目は特に未確認。
//   堀岡雅清が1998〜2006年、山田弘文が2006〜2014年に校長だったことは旧公式サイト（Web Archive）で確認。
//   校訓は公式になく（学園の「三大建学旗標」など）motto は書かない。学生寮は固有の愛称がなく公式の施設名「国際高専学生寮」。
//   同窓会は学園同窓会「こぶし会」の高専部会「金沢国際高専同窓会」。協力会・振興会の類は見つからず。
window.KOSEN_SCHOOLS = window.KOSEN_SCHOOLS || {};
window.KOSEN_SCHOOLS.kokusai = {
  id: "kokusai",
  name: "国際高等専門学校",
  short: "国際高専",
  type: "私立",
  pref: "石川県",
  founded: 1962,
  formerNames: [
    { name: "金沢工業高等専門学校", short: "金沢高専", from: 1962, to: 2017 }
  ],
  nameEn: "International College of Technology, Kanazawa",
  nameEnFormer: "Kanazawa Technical College",   // 金沢工業高等専門学校時代（1962〜2017）
  abbrEn: "KTC",   // 旧公式サイト・同窓会で使用。現校名の略称は ICT
  principals: [
    { name: "青山兵吉", from: "1962-04", to: "1965-11", verified: false },
    { name: "竹村重武", from: "1965-12", to: "1978-05", verified: false },
    { name: "新名健吉", from: "1978-06", to: "1986-03", verified: false },
    { name: "佐久間亘", from: "1986-04", to: "1995-03", verified: false },
    { name: "堀岡雅清", from: "1995-04", to: "2006-03", verified: false },
    { name: "山田弘文", from: "2006-04", to: "2014-04", verified: false },
    { name: "ルイス・バークスデール", from: "2014-04", to: "2023-04" },
    { name: "鹿田正昭", from: "2023-04", to: null }
  ],
  principalsAsOf: "2026-12",
  students: { total: 94, female: 19, asOf: "2026-05-01" },
  dorms: ["国際高専学生寮"],
  alumni: { name: "金沢国際高専同窓会（こぶし会）", url: "https://www.kobushi.jp/" },
  links: [
    { label: "公式サイト", url: "https://www.ict-kanazawa.ac.jp/ja/" },
    { label: "沿革", url: "https://www.ict-kanazawa.ac.jp/ja/about/history/" },
    { label: "国際理工学科", url: "https://www.ict-kanazawa.ac.jp/ja/education/department/" },
    { label: "教職員一覧", url: "https://www.ict-kanazawa.ac.jp/ja/about/staff/" }
  ],
  sources: [
    { label: "国際高等専門学校 沿革（公式サイト）", url: "https://www.ict-kanazawa.ac.jp/ja/about/history/" },
    { label: "国際高専 History（公式英語ページ）", url: "https://www.ict-kanazawa.ac.jp/en/about/history/" },
    { label: "国際高専 校長メッセージ（公式サイト）", url: "https://www.ict-kanazawa.ac.jp/ja/about/vision/" },
    { label: "高等専門学校五十年史 付属資料 歴代校長一覧（高専機構）", url: "https://www.kosen-k.go.jp/assets/pdf/about/50th/index/50nenshi_05.pdf" },
    { label: "金沢工業大学 EAGLE BOOK（初代校長・学長 青山兵吉）", url: "https://www.kanazawa-it.ac.jp/pdf/eagle-book.pdf" },
    { label: "金沢工業高等専門学校 校長のメッセージ（1998年、Web Archive）", url: "http://web.archive.org/web/19980128105114/http://www.kanazawa-tc.ac.jp/annai/koutyo.html" },
    { label: "金沢工業高等専門学校 金沢高専について（2006年、Web Archive）", url: "http://web.archive.org/web/20061118121736/http://www.kanazawa-tc.ac.jp/about/index.html" },
    { label: "Kanazawa Technical College 英語ページ（2017年、Web Archive）", url: "http://web.archive.org/web/20170531161012/http://www.kanazawa-tc.ac.jp/en/" },
    { label: "国際高専 学生数・教員数（公式サイト）", url: "https://www.ict-kanazawa.ac.jp/ja/about/gakuseisuu/" },
    { label: "国際高専 白山麓キャンパス（公式サイト）", url: "https://www.ict-kanazawa.ac.jp/ja/campuslife/hakusanroku_campus/" },
    { label: "こぶし会（金沢工大学園同窓会）こぶし会とは", url: "https://www.kobushi.jp/about/" },
    { label: "国際高専 教員情報（公式サイト）", url: "https://www.ict-kanazawa.ac.jp/ja/about/staff/" }
  ],
  lineages: [
    {
      id: "E", label: "電気系",
      names: [
        { slug: "denki", name: "電気工学科", from: 1962, to: 2002 },
        { slug: "denkijoho", name: "電気情報工学科", from: 2003, to: 2008, change: "改称" },
        { slug: "denkidenshi", name: "電気電子工学科", from: 2009, to: 2017, change: "改称" }
      ],
      successor: { lineage: "R" }
    },
    {
      id: "M", label: "機械系",
      names: [
        { slug: "kikai", name: "機械工学科", from: 1963, to: 2017 }
      ],
      successor: { lineage: "R" }
    },
    {
      id: "G", label: "国際情報系",
      names: [
        { slug: "kokusaicomm", name: "国際コミュニケーション情報工学科", from: 2003, to: 2008 },
        { slug: "globaljohokogaku", name: "グローバル情報工学科", from: 2009, to: 2014, change: "改称" },
        { slug: "globaljoho", name: "グローバル情報学科", from: 2015, to: 2017, change: "改組" }
      ],
      successor: { lineage: "R" }
    },
    {
      id: "R", label: "国際理工系",
      names: [
        { slug: "kokusairiko", name: "国際理工学科", from: 2018, to: null, change: "改組" }
      ],
      predecessors: ["E", "M", "G"]
    }
  ]
};
