// 明石工業高等専門学校 学科変遷データ
// 出典: 明石高専 公式サイト「沿革」 http://www.akashi.ac.jp/guide/mark.html
//
// 未確認点: なし（本科の学科の設置・改組はすべて公式沿革で確認）。
// 補足: 電気情報工学科には4年次から情報コース・電気電子コースのコース分けがある（公式の自己点検資料に「4年次以降コース制」とあるが、
//       コース名と設置年は公式沿革にないので courses には入れていない）。
// 学科色: 公式に定められていることが確認できなかったので書いていない。
window.KOSEN_SCHOOLS = window.KOSEN_SCHOOLS || {};
window.KOSEN_SCHOOLS.akashi = {
  id: "akashi",
  name: "明石工業高等専門学校",
  short: "明石高専",
  type: "国立",
  pref: "兵庫県",
  founded: 1962,
  links: [
    { label: "公式サイト", url: "https://www.akashi.ac.jp/" },
    { label: "沿革", url: "http://www.akashi.ac.jp/guide/mark.html" }
  ],
  sources: [
    { label: "明石工業高等専門学校 沿革（公式サイト）", url: "http://www.akashi.ac.jp/guide/mark.html" },
    { label: "明石高専 自己点検・評価報告書 目的・目標（公式サイト PDF）", url: "http://www.akashi.ac.jp/guide/o7en060000000bbl-att/2010selfassessment-goals.pdf" },
    { label: "Wikipedia 明石工業高等専門学校（補助）", url: "https://ja.wikipedia.org/wiki/%E6%98%8E%E7%9F%B3%E5%B7%A5%E6%A5%AD%E9%AB%98%E7%AD%89%E5%B0%82%E9%96%80%E5%AD%A6%E6%A0%A1" }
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
        { slug: "denki", name: "電気工学科", from: 1962, to: 1998 },
        { slug: "denkijoho", name: "電気情報工学科", from: 1999, to: null, change: "改組" }
      ]
    },
    {
      id: "Z", label: "土木系",
      names: [
        { slug: "doboku", name: "土木工学科", from: 1962, to: 1993 },
        { slug: "toshisystem", name: "都市システム工学科", from: 1994, to: null, change: "改組" }
      ]
    },
    {
      id: "A", label: "建築系",
      names: [
        { slug: "kenchiku", name: "建築学科", from: 1966, to: null }
      ]
    }
  ]
};
