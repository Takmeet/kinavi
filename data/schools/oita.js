// 大分工業高等専門学校 学科変遷データ
// 出典: 大分高専 公式サイト「あゆみ」 https://www.oita-ct.ac.jp/wpct/ayumi
//       大分高専 学校要覧 2026年度（沿革の項）https://www.oita-ct.ac.jp/wpct/data/Bulletin/CollegeBulletin2026.pdf
//
// 確認済み: 1963年4月 機械工学科（2学級）・電気工学科で開校。1967年4月 土木工学科増設。
//   1989年4月 機械工学科（2学級）を機械工学科（1学級）と制御情報工学科（1学級）に改組。
//   2001年4月 電気工学科→電気電子工学科（学校要覧は「名称変更」、あゆみページは「改組」。ここでは改称とした）。
//   2004年4月 土木工学科→都市システム工学科（名称変更）。2011年4月 都市システム工学科→都市・環境工学科（名称変更）。
//   2012年4月 制御情報工学科→情報工学科（名称変更）。
//   2011年・2012年の名称変更は公式サイトの「あゆみ」ページには載っておらず、学校要覧（公式）の沿革で確認した。
// 学科色: 公式に定めたものは確認できなかったので書いていない。
window.KOSEN_SCHOOLS = window.KOSEN_SCHOOLS || {};
window.KOSEN_SCHOOLS.oita = {
  id: "oita",
  name: "大分工業高等専門学校",
  short: "大分高専",
  type: "国立",
  pref: "大分県",
  founded: 1963,
  links: [
    { label: "公式サイト", url: "https://www.oita-ct.ac.jp/" },
    { label: "あゆみ（沿革）", url: "https://www.oita-ct.ac.jp/wpct/ayumi" },
    { label: "学校要覧", url: "https://www.oita-ct.ac.jp/wpct/yoran" }
  ],
  sources: [
    { label: "大分工業高等専門学校 あゆみ（公式サイト）", url: "https://www.oita-ct.ac.jp/wpct/ayumi" },
    { label: "大分工業高等専門学校 学校要覧 2026年度（沿革）", url: "https://www.oita-ct.ac.jp/wpct/data/Bulletin/CollegeBulletin2026.pdf" }
  ],
  lineages: [
    {
      id: "M", label: "機械系",
      names: [
        { slug: "kikai", name: "機械工学科", from: 1963, to: null }
      ]
    },
    {
      id: "E", label: "電気系",
      names: [
        { slug: "denki", name: "電気工学科", from: 1963, to: 2000 },
        { slug: "denkidenshi", name: "電気電子工学科", from: 2001, to: null, change: "改称" }
      ]
    },
    {
      id: "J", label: "情報系",
      names: [
        { slug: "seigyojoho", name: "制御情報工学科", from: 1989, to: 2011 },
        { slug: "joho", name: "情報工学科", from: 2012, to: null, change: "改称" }
      ]
    },
    {
      id: "Z", label: "土木系",
      names: [
        { slug: "doboku", name: "土木工学科", from: 1967, to: 2003 },
        { slug: "toshisystem", name: "都市システム工学科", from: 2004, to: 2010, change: "改称" },
        { slug: "toshikankyo", name: "都市・環境工学科", from: 2011, to: null, change: "改称" }
      ]
    }
  ]
};
