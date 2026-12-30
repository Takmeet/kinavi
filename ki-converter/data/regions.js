// 地域（都道府県・地方）のできごと。学校データの region で参照する。
// 年は西暦、month は分かれば。1〜3月のできごとは前の年度として扱われる。
window.KOSEN_REGIONS = window.KOSEN_REGIONS || {};
window.KOSEN_REGIONS.hokkaido = {
  name: "北海道",
  events: [
    { year: 1972, month: 2, text: "札幌オリンピック開催（アジア初の冬季五輪、日の丸飛行隊）", source: "https://ja.wikipedia.org/wiki/1972年札幌オリンピック" },
    { year: 1996, month: 2, text: "豊浜トンネル岩盤崩落事故、20人が犠牲に", source: "https://ja.wikipedia.org/wiki/豊浜トンネル岩盤崩落事故" },
    { year: 1997, month: 11, text: "北海道拓殖銀行が経営破綻", source: "https://ja.wikipedia.org/wiki/北海道拓殖銀行" },
    { year: 1998, text: "コンサドーレ札幌がJ1で初シーズン（1年で降格、2001年に復帰）", source: "https://ja.wikipedia.org/wiki/北海道コンサドーレ札幌" },
    { year: 2000, month: 3, text: "有珠山が噴火、約1万7千人が避難。室蘭本線・道央道が一時不通", source: "https://ja.wikipedia.org/wiki/有珠山" },
    { year: 2001, month: 6, text: "札幌ドームが開業", source: "https://ja.wikipedia.org/wiki/札幌ドーム" },
    { year: 2002, month: 6, text: "日韓ワールドカップで札幌ドームが試合会場に", source: "https://ja.wikipedia.org/wiki/札幌ドーム" },
    { year: 2003, month: 9, text: "十勝沖地震（M8.0）、苫小牧で石油タンク火災", source: "https://ja.wikipedia.org/wiki/十勝沖地震_(2003年)" },
    { year: 2004, text: "日本ハムファイターズが北海道（札幌ドーム）に本拠地移転", source: "https://ja.wikipedia.org/wiki/北海道日本ハムファイターズ" },
    { year: 2006, month: 10, text: "北海道日本ハムファイターズが移転後初の日本一", source: "https://ja.wikipedia.org/wiki/北海道日本ハムファイターズ" },
    { year: 2007, month: 3, text: "夕張市が財政再建団体に（事実上の財政破綻）", source: "https://ja.wikipedia.org/wiki/夕張市" },
    { year: 2008, month: 7, text: "北海道洞爺湖サミット開催", source: "https://ja.wikipedia.org/wiki/第34回主要国首脳会議" },
    { year: 2018, month: 9, text: "北海道胆振東部地震で道内全域が停電（ブラックアウト）", source: "https://ja.wikipedia.org/wiki/北海道胆振東部地震" },
    { year: 2023, month: 3, text: "北広島にエスコンフィールドHOKKAIDOが開業", source: "https://ja.wikipedia.org/wiki/エスコンフィールドHOKKAIDO" }
  ]
};
