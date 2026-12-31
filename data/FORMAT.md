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
- 学科が「○○学科 △△コース」の形なら、学科を names に、コースを courses に。コース名は「機械コース」のように短く。コースが入れ替わる学校は courses の要素に from/to（入学年度）を付ける。旧学科に対応するコースには lineage を付ける（年表で旧学科の帯の後ろにつながる）。付けるのは公式に対応が示されているか、名前が同じとき（機械系←機械工学科。旧学科の改称前の名前と同じでもよい）だけ。消去法や分野の近さで決めない（successor も同じ）。2つの旧学科を1つに統合したコースは `lineage: ["E", "J"]` のように配列で。対応のないコースは lineage なし。
- 本科（5年制）の学科だけ。専攻科は入れない。商船学科（5年6か月）は names に `duration: 5.5` を付ける。
- 統合でできた学校（仙台=宮城+仙台電波 など）は現在の学校1つにまとめ、旧校の学科も lineages に入れる。label にキャンパス名を添える。`founded` は一番古い旧校の開校年、`formerNames` に旧校名。
- 学生名は絶対に入れない。教員の氏名も入れない（教職員一覧へのリンクで済ます）。校長は公開の役職歴なので `principals` に入れてよい。

## 学校紹介（2026-12-31 追加）

`founded` の下、`links` の前に書く。出典はすべて `sources` に足す。公式サイトで確認できないものは `verified: false` を付けるか、書かない。

```js
  nameEn: "National Institute of Technology (KOSEN), Hakodate College",   // 公式サイト英語ページの現在の英語名
  nameEnFormer: "Hakodate National College of Technology",               // 高専機構化（2004年）前からの伝統的な英語名。あれば
  abbrEn: "HNCT",                                                        // 伝統的な英略称。公式・同窓会・学会誌などで使われるもの。あれば
  motto: "汝が夢を持て 大志を抱け 力強かれ",   // 校訓。公式にあるときだけ
  // 歴代校長。初代と現職は必ず。間は公式に一覧があれば全員。from/to は "YYYY-MM"、to が null なら現職
  principals: [
    { name: "太秦康光", from: "1962-04", to: "1975-04" },
    { name: "清水一道", from: "2025-04", to: null }
  ],
  principalsAsOf: "2026-12",            // 現職を確認した年月（校長は数年で交代するので、古くなったら分かるように）
  principalsFirstOrdinal: 7,            // 一覧の先頭が公式の通算で第何代か。前身校から数える学校だけ（サレジオ: 高専開校時の校長が第7代）。省略なら1
  // 就任・退任の年月が公式で確認できないときは null。一覧がそろっていない校は principalsNote に理由を書く
  students: { total: 1021, female: 214, asOf: "2025-05-01" },   // 本科（5年制）の学生数。女子は分かれば。asOf は統計の基準日（データのみ。紹介カードには出さない）
  dorms: ["春潮寮"],                     // 学生寮の名前（データのみ。紹介カードには出さない）
  alumni: { name: "函館高専同窓会", url: "https://..." },         // 同窓会の名前とサイト。サイトがなければ url を省く
  supporters: { name: "函館高専振興会", url: "https://..." },     // 協力会・振興会・後援会・技術振興会など、学校を支える地元企業の会。名前は学校ごとに違うので正式名で。サイトがなければ url を省く
```

- 統合校は現在の学校の初代校長（統合後の初代）と、旧校それぞれの初代校長を `principals` に入れ、旧校の分は `school: "宮城高専"`（formerNames の short と同じ文字列）を付ける。旧校の英語名は `nameEnFormerSchools: [{ school: "宮城高専", nameEn: "...", abbrEn: "..." }]`。同窓会が旧校・キャンパスごとにあるなら `alumni` は配列にして、旧校の分に `school` を付ける。
- 校長の氏名は公式ページの漢字をそのまま写す（旧字・異体字も）。"氏" "先生" "校長" は付けない。
- `links` には「公式サイト」「沿革」に加えて「教職員一覧」（公式の教員紹介・教員一覧ページ）を必ず入れる。紹介カードのリンク列は 公式サイト・教職員一覧・同窓会・協力会 の4つだけ。
- 年は公式サイトの「沿革」で確認する。公式で確認できなかった年には、その names の要素に `verified: false` を付け、ファイル先頭のコメントに何が未確認かを書く。推測で埋めない。
- 色は公式に学科色が決まっている学校だけ `color` を書く（出典をコメントに）。不明なら書かない（app が既定の色を割り当てる）。
