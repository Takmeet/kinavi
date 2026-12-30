// 小山工業高等専門学校 学科変遷データ
// 出典: 小山高専 公式サイト「沿革」 https://www.oyama-ct.ac.jp/about/outline/history/
//
// 未確認点: なし（学科の設置・改組の年はすべて公式沿革で確認）。
//   - 学科色は公式サイトに記載がないため color は書いていない。
// 補足:
//   - 昭和40年4月 機械工学科・電気工学科・工業化学科で開校。昭和45年4月 建築学科、昭和60年4月 電子制御工学科を新設。
//   - 平成2年4月 工業化学科→物質工学科、平成13年4月 電気工学科→電気情報工学科（いずれも改組）。
//   - 平成25年4月 電気情報工学科と電子制御工学科を統合し電気電子創造工学科を設置。
window.KOSEN_SCHOOLS = window.KOSEN_SCHOOLS || {};
window.KOSEN_SCHOOLS.oyama = {
  id: "oyama",
  name: "小山工業高等専門学校",
  short: "小山高専",
  type: "国立",
  pref: "栃木県",
  founded: 1965,
  links: [
    { label: "公式サイト", url: "https://www.oyama-ct.ac.jp/" },
    { label: "沿革", url: "https://www.oyama-ct.ac.jp/about/outline/history/" },
    { label: "学科・専攻科紹介", url: "https://www.oyama-ct.ac.jp/gakka/" }
  ],
  sources: [
    { label: "小山工業高等専門学校 沿革（公式サイト）", url: "https://www.oyama-ct.ac.jp/about/outline/history/" },
    { label: "小山高専 学科・専攻科紹介（公式サイト）", url: "https://www.oyama-ct.ac.jp/gakka/" }
  ],
  lineages: [
    {
      id: "M", label: "機械系",
      names: [
        { slug: "kikai", name: "機械工学科", from: 1965, to: null }
      ]
    },
    {
      id: "E", label: "電気系",
      names: [
        { slug: "denki", name: "電気工学科", from: 1965, to: 2000 },
        { slug: "denkijoho", name: "電気情報工学科", from: 2001, to: 2012, change: "改組" }
      ],
      successor: { lineage: "X" }
    },
    {
      id: "S", label: "電子制御系",
      names: [
        { slug: "denshiseigyo", name: "電子制御工学科", from: 1985, to: 2012 }
      ],
      successor: { lineage: "X" }
    },
    {
      id: "X", label: "電気電子創造系",
      names: [
        { slug: "denkidenshisozo", name: "電気電子創造工学科", from: 2013, to: null, change: "改組" }
      ],
      predecessors: ["E", "S"]
    },
    {
      id: "C", label: "化学系",
      names: [
        { slug: "kogyokagaku", name: "工業化学科", from: 1965, to: 1989 },
        { slug: "busshitsu", name: "物質工学科", from: 1990, to: null, change: "改組" }
      ]
    },
    {
      id: "A", label: "建築系",
      names: [
        { slug: "kenchiku", name: "建築学科", from: 1970, to: null }
      ]
    }
  ]
};
