// 沖縄工業高等専門学校 学科変遷データ
// 出典: 沖縄高専 公式サイト「沿革」 https://www.okinawa-ct.ac.jp/about/overview/history/
//
// 確認済み: 2002年10月1日 開学（機械システム工学科・情報通信システム工学科・メディア情報工学科・生物資源工学科の4学科を設置）。
//   2004年4月10日 第1回入学式（175名）。以後、学科の改称・改組・募集停止はない（2026年12月時点の公式沿革・学科案内で確認）。
// founded は最初の入学年の 2004（開学は2002年10月だが、学生の入学は2004年4月から）。
// 学科色: 公式に定めたものは確認できなかったので書いていない。
window.KOSEN_SCHOOLS = window.KOSEN_SCHOOLS || {};
window.KOSEN_SCHOOLS.okinawa = {
  id: "okinawa",
  name: "沖縄工業高等専門学校",
  short: "沖縄高専",
  type: "国立",
  pref: "沖縄県",
  founded: 2004,
  links: [
    { label: "公式サイト", url: "https://www.okinawa-ct.ac.jp/" },
    { label: "沿革", url: "https://www.okinawa-ct.ac.jp/about/overview/history/" },
    { label: "本科（学科案内）", url: "https://www.okinawa-ct.ac.jp/faculty/main/" }
  ],
  sources: [
    { label: "沖縄工業高等専門学校 沿革（公式サイト）", url: "https://www.okinawa-ct.ac.jp/about/overview/history/" },
    { label: "沖縄工業高等専門学校 本科 学科案内（公式サイト）", url: "https://www.okinawa-ct.ac.jp/faculty/main/" }
  ],
  lineages: [
    {
      id: "M", label: "機械系",
      names: [
        { slug: "kikaisystem", name: "機械システム工学科", from: 2004, to: null }
      ]
    },
    {
      id: "T", label: "情報通信系",
      names: [
        { slug: "johotsushinsystem", name: "情報通信システム工学科", from: 2004, to: null }
      ]
    },
    {
      id: "J", label: "メディア情報系",
      names: [
        { slug: "mediajoho", name: "メディア情報工学科", from: 2004, to: null }
      ]
    },
    {
      id: "B", label: "生物資源系",
      names: [
        { slug: "seibutsushigen", name: "生物資源工学科", from: 2004, to: null }
      ]
    }
  ]
};
