# 学校データの書き方（data/schools/<id>.js）

1校1ファイル。`window.KOSEN_SCHOOLS.<id>` に登録する。app.js は学校に依存しない。
手本: `data/schools/hakodate.js`（函館高専）。

```js
window.KOSEN_SCHOOLS = window.KOSEN_SCHOOLS || {};
window.KOSEN_SCHOOLS.tomakomai = {
  id: "tomakomai",                 // 英小文字だけ（URL の #tomakomai-kikai-13 に使う。ハイフン・数字は不可）
  name: "苫小牧工業高等専門学校",   // 正式名称（現在）
  short: "苫小牧高専",             // 略称
  type: "国立",                    // 国立 | 公立 | 私立
  pref: "北海道",
  founded: 1964,                   // 最初の入学年（開校の年）
  // 学校名が変わった・統合した場合だけ。from/to は入学年度
  formerNames: [
    { name: "宮城工業高等専門学校", short: "宮城高専", from: 1963, to: 2009 }   // 2009年10月統合、新学科の最初の入学は2010年
  ],
  links: [
    { label: "公式サイト", url: "https://..." },
    { label: "沿革", url: "https://..." }
  ],
  sources: [
    { label: "○○高専 沿革（公式サイト）", url: "https://..." }
  ],
  lineages: [
    {
      id: "M",                     // 学校内で一意。英大文字1〜2文字
      label: "機械系",             // 統合校でキャンパスが分かれるなら「機械系（名取）」のように
      color: "#2f8a4c",            // その学校の学科色が公式に分かるときだけ。不明なら書かない
      names: [
        { slug: "kikai", name: "機械工学科", from: 1964, to: 2012 },
        { slug: "sozo", name: "創造工学科", from: 2013, to: null, change: "改組" }
      ],
      successor: { lineage: "S", course: "kikai" }   // 他の学科に統合されたときの行き先。対応するコースがなければ { lineage: "S" } だけ
    },
    {
      id: "S", label: "創造工学系",
      names: [ { slug: "sozo", name: "創造工学科", from: 2013, to: null, change: "改組" } ],
      predecessors: ["M", "E"],
      courses: [
        { slug: "kikai", name: "機械系", lineage: "M" },   // lineage = 対応する旧系統。全コースに lineage があれば年表で旧学科の帯の後ろにつなぐ
        { slug: "denki", name: "電気電子系", lineage: "E" },
        { slug: "johoele", name: "情報エレクトロニクス系", from: 2026, to: null }   // コースの入れ替わりは from/to（入学年度）で。無ければ学科と同じ期間
      ]
    }
  ]
};
```

## 決まり

- **from / to は入学年度**。「平成12年4月 電気工学科を電気電子工学科に改称」なら 電気工学科 `to: 1999`、電気電子工学科 `from: 2000`。「平成25年4月 生産システム工学科を設置（機械・電気電子・情報を改組）」なら旧3学科 `to: 2012`、新学科 `from: 2013`。
- `to: null` は現存。1期 = `from` の年に入学した人。改称でも改組でも新しい名前になった年から 1期と数え直す。
- `change` は "改称"（名前だけ変更）か "改組"（新しい学科として設置）。最初の名前には付けない。
- `slug` は学校内で一意の英小文字。同じ名前なら他校と同じ slug にそろえる（kikai, denki, denkidenshi, denshi, joho, seigyo, kagaku, busshitsu, doboku, kenchiku, kankyotoshi, shakaikiban, seisan, sozo など）。
- 学科が「○○学科 △△コース」の形なら、学科を names に、コースを courses に。コース名は「機械コース」のように短く。コースが入れ替わる学校は courses の要素に from/to（入学年度）を付ける。旧学科に対応するコースには lineage を付ける（年表で旧学科の帯の後ろにつながる）。対応のないコースは lineage なし。
- 本科（5年制）の学科だけ。専攻科は入れない。商船学科（5年6か月）は names に `duration: 5.5` を付ける。
- 統合でできた学校（仙台=宮城+仙台電波 など）は現在の学校1つにまとめ、旧校の学科も lineages に入れる。label にキャンパス名を添える。`founded` は一番古い旧校の開校年、`formerNames` に旧校名。
- 人名は入れない（校長も当面は入れない）。学生名は絶対に入れない。
- 年は公式サイトの「沿革」で確認する。公式で確認できなかった年には、その names の要素に `verified: false` を付け、ファイル先頭のコメントに何が未確認かを書く。推測で埋めない。
- 色は公式に学科色が決まっている学校だけ `color` を書く（出典をコメントに）。不明なら書かない（app が既定の色を割り当てる）。
