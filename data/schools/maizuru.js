// 舞鶴工業高等専門学校 学科変遷データ
// 出典: 舞鶴高専 公式サイト「沿革・歴代校長・名誉教授」 https://www.maizuru-ct.ac.jp/introduction/history/
//
// 未確認点: なし（本科の学科の設置・改組・改称はすべて公式沿革で確認）。
// 補足: 1965年開校時の機械工学科は2学級で、1990年にその1学級分を電子制御工学科に改組した（機械工学科は1学級で継続）。
//       2006年から建設システム工学科に「都市環境系」「建築系」の科目履修コースが置かれている（公式沿革）。
// 学科色: 公式に定められていることが確認できなかったので書いていない。
window.KOSEN_SCHOOLS = window.KOSEN_SCHOOLS || {};
window.KOSEN_SCHOOLS.maizuru = {
  id: "maizuru",
  name: "舞鶴工業高等専門学校",
  short: "舞鶴高専",
  type: "国立",
  pref: "京都府",
  founded: 1965,
  links: [
    { label: "公式サイト", url: "https://www.maizuru-ct.ac.jp/" },
    { label: "沿革", url: "https://www.maizuru-ct.ac.jp/introduction/history/" }
  ],
  sources: [
    { label: "舞鶴工業高等専門学校 沿革・歴代校長・名誉教授（公式サイト）", url: "https://www.maizuru-ct.ac.jp/introduction/history/" }
  ],
  lineages: [
    {
      id: "M", label: "機械系",
      names: [
        { slug: "kikai", name: "機械工学科", from: 1965, to: null }
      ]
    },
    {
      id: "SC", label: "電子制御系",
      names: [
        { slug: "denshiseigyo", name: "電子制御工学科", from: 1990, to: null }
      ],
      predecessors: ["M"]
    },
    {
      id: "E", label: "電気系",
      names: [
        { slug: "denki", name: "電気工学科", from: 1965, to: 2003 },
        { slug: "denkijoho", name: "電気情報工学科", from: 2004, to: null, change: "改称" }
      ]
    },
    {
      id: "Z", label: "土木系",
      names: [
        { slug: "doboku", name: "土木工学科", from: 1970, to: 1993 },
        { slug: "kensetsusystem", name: "建設システム工学科", from: 1994, to: null, change: "改組" }
      ],
      // 2006年度から置かれた科目履修コース（公式沿革）
      courses: [
        { slug: "toshikankyo", name: "都市環境系" },
        { slug: "kenchiku", name: "建築系" }
      ]
    }
  ]
};
