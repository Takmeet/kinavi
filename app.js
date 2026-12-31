/* 期ナビ（高専の期・年表ツール）。名前は index.html の <title> と #app-name の2か所
   データは data/*.js が window.KOSEN_SCHOOLS に登録する。ここは学校に依存しない計算と描画だけ。 */
(function () {
  'use strict';

  window.KOSEN_SCHOOLS = window.KOSEN_SCHOOLS || {};
  var SCHOOLS = window.KOSEN_SCHOOLS;          // 読み込み済みの学校データ（data/schools/<id>.js が登録）
  var LIST = window.KOSEN_LIST || [];          // 全国の高専の一覧（data/schools.js）。ready: true の学校だけ選べる
  var LIST_BY_ID = {};
  LIST.forEach(function (e) { LIST_BY_ID[e.id] = e; });
  // 学校データを必要になったときに読む。読み終わったら cb(成功したか)
  var loading = {};
  function ensureSchool(id, cb) {
    if (SCHOOLS[id]) { cb(true); return; }
    if (!LIST_BY_ID[id]) { cb(false); return; }
    if (loading[id]) { loading[id].push(cb); return; }
    loading[id] = [cb];
    var el = document.createElement('script');
    el.src = 'data/schools/' + id + '.js';
    function done(ok) { var cbs = loading[id]; delete loading[id]; cbs.forEach(function (f) { f(ok); }); }
    el.onload = function () { done(!!SCHOOLS[id]); };
    el.onerror = function () { done(false); };
    document.head.appendChild(el);
  }
  // 学科の色。学校データの lineage.color、なければ既定の順。文字色は明るさで白か濃色
  var PALETTE = ['#2f6fb5', '#d1382d', '#2f8a4c', '#7a4fc2', '#e08a1f', '#f2c200', '#3fb0e0', '#b5356f', '#5b6b7a', '#8a6d3b', '#1f9e8e', '#c45a1c', '#6b8e23', '#8e4a9e', '#2b4a8c', '#a0522d'];
  function inkFor(hex) {
    var m = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(hex);
    if (!m) return '#fff';
    var r = parseInt(m[1], 16) / 255, g = parseInt(m[2], 16) / 255, b = parseInt(m[3], 16) / 255;
    var lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
    return lum > 0.5 ? '#1d1d1f' : '#fff';
  }
  // 学科名のジャンルごとの色（学校データに color がないとき）。上から順に最初に合ったもの
  var GENRES = [
    [/商船|航海|機関学科/, '#1f3f8f'],                       // 商船系 紺
    [/建築/, '#c2566e'],                                     // 建築 えんじ
    [/土木|建設|環境都市|都市|社会基盤|環境・建設|インフラ/, '#d1382d'], // 土木系 赤
    [/化学|物質|生物|バイオ|材料|金属|環境材料/, '#f2c200'],   // 化学・材料系 黄
    [/制御/, '#1f9e8e'],                                     // 制御系 青緑
    [/経営|流通|ビジネス|マネジメント/, '#5b8a72'],           // 経営・流通系 灰緑
    [/デザイン学科|ビジュアル|工業意匠|印刷|グラフィック/, '#b5356f'], // デザイン系 桃
    [/情報|メディア|コンピュータ|データ|AI|ソフト/, '#3fb0e0'], // 情報系 水色
    [/電気/, '#7a4fc2'],                                     // 電気系 紫
    [/電子|電波|通信|半導体/, '#2f6fb5'],                     // 電子・通信系 青
    [/機械|ロボ|メカ|エネルギー/, '#2f8a4c'],                 // 機械系 緑
    [/航空/, '#5b6b7a'],                                     // 航空 灰青
    [/総合|創造|生産|ものづくり|未来|ソーシャル|国際|グローバル|理工|工学科$/, '#e08a1f'] // 統合学科など 橙
  ];
  function genreColor(text) {
    for (var i = 0; i < GENRES.length; i++) if (GENRES[i][0].test(text)) return GENRES[i][1];
    return null;
  }
  var coloredSchool = null;
  function applySchoolColors(s) {
    if (coloredSchool === s.id) return;
    coloredSchool = s.id;
    var root = document.documentElement.style;
    var byId = {}, resolved = {}, used = 0;
    s.lineages.forEach(function (L) { byId[L.id] = L; });
    function colorOf(L, depth) {
      if (resolved[L.id]) return resolved[L.id];
      var c = L.color;
      // 色の指定がなければ学科名のジャンルで（最後の名前 → 最初の名前 → 系統の名前の順に見る）
      if (!c) { var ns = L.names; c = genreColor(ns[ns.length - 1].name) || genreColor(ns[0].name) || genreColor(L.label || ''); }
      // それでも決まらず、旧学科1つを引き継いだ系統なら旧学科と同じ色
      if (!c && L.predecessors && L.predecessors.length === 1 && byId[L.predecessors[0]] && depth < 5) c = colorOf(byId[L.predecessors[0]], depth + 1);
      if (!c) c = PALETTE[(used++) % PALETTE.length];
      resolved[L.id] = c;
      return c;
    }
    s.lineages.forEach(function (L) {
      var c = colorOf(L, 0);
      root.setProperty('--c-' + L.id, c);
      root.setProperty('--c-' + L.id + '-ink', inkFor(c));
    });
  }
  // その年にその学校が名乗っていた略称（統合前の旧校名など）
  function schoolShortAt(s, Y) {
    var f = s.formerNames || [];
    for (var i = 0; i < f.length; i++) if (Y >= f[i].from && Y <= f[i].to) return f[i].short || f[i].name;
    return s.short;
  }
  var COMMON = window.KOSEN_COMMON || { contests: [], events: [], sources: [] };
  var $ = function (id) { return document.getElementById(id); };

  var today = new Date();
  // 今年度の入学年（4月始まり）
  var CURRENT_ENTRY_YEAR = (today.getMonth() + 1 >= 4) ? today.getFullYear() : today.getFullYear() - 1;

  /* ---------- 和暦 ---------- */
  function wareki(y) {
    var era, n;
    if (y < 1989) { era = '昭和'; n = y - 1925; }
    else if (y < 2020) { era = '平成'; n = y - 1988; }
    else { era = '令和'; n = y - 2018; }
    return era + (n === 1 ? '元' : n) + '年';
  }
  function yearJa(y) { return y + '年（' + wareki(y) + '）'; }
  // 年度の和暦。2019年度だけは4月始まりでも令和元年度と呼ぶ
  function warekiFY(y) { return y === 2019 ? '令和元年' : wareki(y); }

  /* ---------- データ準備 ---------- */
  function prepare(school) {
    if (school._prepared) return school;
    school.byId = {};
    school.bySlug = {};
    school.lineages.forEach(function (L) {
      school.byId[L.id] = L;
      L.start = L.names[0].from;
      L.names.forEach(function (n) {
        // 数え方: 学科名が変わるたび（改称でも改組でも）に1期から数え直す
        n.countFrom = n.from;
        n.lineage = L;
        school.bySlug[n.slug] = n;
      });
      L.last = L.names[L.names.length - 1];
      L.end = L.last.to; // null なら現存
    });
    school._prepared = true;
    return school;
  }

  function nameAt(L, Y) {
    for (var i = 0; i < L.names.length; i++) {
      var n = L.names[i];
      if (Y >= n.from && (n.to === null || Y <= n.to)) return n;
    }
    return null;
  }
  function kiFor(n, Y, counting) {
    return Y - (counting === 'total' ? n.lineage.start : n.countFrom) + 1;
  }

  // 留年の上限。函館高専学則第14条: 在学できる期間は10年（休学期間を含めない）→ 卒業は最長で入学の10年後
  var MAX_EXTRA = 5;
  // 卒業年（3月に卒業する年）。extra = 留年の年数
  function gradYear(Y, extra) { return Y + 5 + (extra || 0); }

  // ある年のできごとを、入学年 Y の人から見てどう呼ぶか
  function relLabel(Y, year, extra) {
    var g = year - Y + 1, G = gradYear(Y, extra);
    if (year < Y) return '入学の' + (Y - year) + '年前';
    if (g >= 1 && g <= 5 && !extra) return g + '年生のとき';
    if (year < G) return '在学' + g + '年目';
    if (year === G) return '卒業した年の4月';
    return '卒業の' + (year - G) + '年後';
  }

  /* ---------- 状態 ---------- */
  var DEFAULT_SCHOOL = 'hakodate';   // 何も付けずに開いたときの高専
  var state = {
    school: DEFAULT_SCHOOL,
    slug: 'kikai',   // 開いたときは一番歴史の長い機械工学科
    course: '',
    mode: 'ki',       // ki | entry | grad | birth | age
    value: NaN,       // 開いたときは空。#… 付きで開いたときだけ入る
    month: 0,         // 生まれ年・年齢モードの早生まれ/遅生まれ。0 = 未入力, 'early', 'late'
    counting: 'reset', // 期の数え方。'reset' = 学科名が変わるたびに1期から（通算モードは廃止、値は固定）
    extra: 0,          // 留年の年数（0〜MAX_EXTRA）。卒業年と在学期間がその分あとにずれる
    pSchool: 'hakodate', // 比べる相手の高専
    pSlug: 'kikai',    // 比べる相手の学科
    pCourse: '',       // 相手のコース（統合学科のとき）
    pMode: 'ki',       // 相手の入力の種類（自分と同じ5通り）
    pValue: NaN,
    pMonth: 0,
    pExtra: 0          // 相手の留年の年数
  };

  function school() { return prepare(SCHOOLS[state.school]); }
  function selectedName() { return school().bySlug[state.slug] || school().lineages[0].names[0]; }
  function selectedCourse() {
    var L = selectedName().lineage;
    if (!L.courses || !state.course) return null;
    for (var i = 0; i < L.courses.length; i++) if (L.courses[i].slug === state.course) return L.courses[i];
    return null;
  }

  /* ---------- 生年月・年齢から入学年 ---------- */
  // 生まれた「年度」: 4月2日〜翌4月1日生まれが同じ学年。月だけなら 4月は 4月1日生まれを除いて当年度。
  // 入学年 = 生まれた年度 + 16（1987年度生まれ → 2003年4月に15歳で入学）。
  function fiscalOfDate(d) {
    var y = d.getFullYear(), m = d.getMonth() + 1, day = d.getDate();
    if (m > 4 || (m === 4 && day >= 2)) return y;
    return y - 1;
  }
  // 戻り値: { Y: 第一候補, alt: { Y, why } | null, note: string | null }
  // born: 0 = 未入力, 'early' = 早生まれ（1月1日〜4月1日）, 'late' = 遅生まれ（4月2日〜12月31日）
  function entryFromBirth(by, born) {
    if (born === 'early') return { Y: by + 15, alt: null, note: null };
    if (born === 'late') return { Y: by + 16, alt: null, note: null };
    return { Y: by + 16, alt: { Y: by + 15, why: '早生まれなら' }, note: null };
  }
  function entryFromAge(A, born) {
    var ty = today.getFullYear(), tm = today.getMonth() + 1, td = today.getDate();
    var afterApr1 = tm > 4 || (tm === 4 && td >= 2);   // 今日が4月2日以降か
    if (born === 'early') {
      // 早生まれ: 4月1日以降なら今年の誕生日は済んでいる。1月1日〜3月31日は済んだ人と まだの人がいる
      if (tm >= 4) return { Y: ty - A + 15, alt: null, note: null };
      return { Y: ty - A + 14, alt: { Y: ty - A + 15, why: '誕生日が済んでいれば' }, note: null };
    }
    if (born === 'late') {
      // 遅生まれ: 1月1日〜4月1日なら今年の誕生日はまだ。4月2日以降は済んだ人と まだの人がいる
      if (!afterApr1) return { Y: ty - A + 15, alt: null, note: null };
      return { Y: ty - A + 16, alt: { Y: ty - A + 15, why: '誕生日がまだなら' }, note: null };
    }
    {
      // 誕生日は today-(A+1)年+1日 〜 today-A年 のどこか
      var b1 = new Date(ty - A - 1, tm - 1, td + 1);
      var b2 = new Date(ty - A, tm - 1, td);
      var y1 = fiscalOfDate(b1) + 16, y2 = fiscalOfDate(b2) + 16;
      if (y1 === y2) return { Y: y2, alt: null, note: null };
      return { Y: y2, alt: { Y: y1, why: '早生まれか、誕生日がまだなら' }, note: null };
    }
  }

  // 入学年 Y の人の、早生まれ・遅生まれが未入力のときに第一候補が Y になる年齢
  function ageForEntry(Y) {
    var ty = today.getFullYear(), tm = today.getMonth() + 1, td = today.getDate();
    var afterApr1 = tm > 4 || (tm === 4 && td >= 2);
    return ty + (afterApr1 ? 16 : 15) - Y;
  }
  // 入力から入学年を求める（候補つき）
  function entryInfoFor(mode, v, month, n, extra) {
    if (!isFinite(v)) return null;
    if (mode === 'entry') return { Y: v, alt: null, note: null };
    if (mode === 'grad') return { Y: v - 5 - (extra || 0), alt: null, note: null };
    if (mode === 'birth') return entryFromBirth(v, month);
    if (mode === 'age') return entryFromAge(v, month);
    return { Y: n.countFrom + v - 1, alt: null, note: null };
  }
  function entryInfo() { return entryInfoFor(state.mode, state.value, state.month, selectedName(), state.extra); }
  function partnerName() { var ps = partnerSchool(); return ps.bySlug[state.pSlug] || ps.lineages[0].names[0]; }
  function partnerCourse() {
    var L = partnerName().lineage;
    if (!L.courses || !state.pCourse) return null;
    for (var i = 0; i < L.courses.length; i++) if (L.courses[i].slug === state.pCourse) return L.courses[i];
    return null;
  }
  function partnerInfo() { return entryInfoFor(state.pMode, state.pValue, state.pMonth, partnerName(), state.pExtra); }
  function entryYear() { var i = entryInfo(); return i ? i.Y : null; }

  // 入学年 Y の人の今の年齢の幅 [若い, 年上]
  function ageRange(Y) {
    var ty = today.getFullYear(), tm = today.getMonth() + 1, td = today.getDate();
    // 入学年 Y に15歳なら、生まれは Y-16 年4月2日 〜 Y-15 年4月1日
    var oldest = ty - (Y - 16) - ((tm < 4 || (tm === 4 && td < 2)) ? 1 : 0);   // Y-16年4月2日生まれ
    var youngest = ty - (Y - 15) - ((tm < 4 || (tm === 4 && td < 1)) ? 1 : 0); // Y-15年4月1日生まれ
    return [youngest, oldest];
  }

  /* ---------- UI 構築 ---------- */
  function selectableSchools() {
    var ids = LIST.filter(function (e) { return e.ready || SCHOOLS[e.id]; });
    if (!ids.length) ids = Object.keys(SCHOOLS).map(function (id) { return { id: id, name: SCHOOLS[id].name, region: '' }; });
    return ids;
  }
  function fillSchoolOptions(sel, value) {
    sel.innerHTML = '';
    var groups = {}, order = [];
    selectableSchools().forEach(function (e) {
      var g = e.region || '';
      if (!groups[g]) { groups[g] = []; order.push(g); }
      groups[g].push(e);
    });
    order.forEach(function (g) {
      var parent = sel;
      if (g && order.length > 1) { parent = document.createElement('optgroup'); parent.label = g; sel.appendChild(parent); }
      groups[g].forEach(function (e) {
        var o = document.createElement('option');
        o.value = e.id; o.textContent = e.name;
        parent.appendChild(o);
      });
    });
    var total = LIST.length || Object.keys(SCHOOLS).length;
    if (selectableSchools().length < total) {
      var more = document.createElement('option');
      more.disabled = true; more.textContent = 'ほかの高専は準備中';
      sel.appendChild(more);
    }
    sel.value = value;
  }
  function buildSchoolSelect() {
    fillSchoolOptions($('school'), state.school);
    if (!SCHOOLS[state.pSchool]) state.pSchool = state.school;
    fillSchoolOptions($('p-school'), state.pSchool);
    // 高専が1校しかないあいだは選ばせない（見出しに学校名が出ている）
    var single = selectableSchools().length < 2;
    $('school-field').hidden = single;
    $('p-school-field').hidden = single;
  }
  function partnerSchool() { return prepare(SCHOOLS[state.pSchool] || SCHOOLS[state.school]); }

  // Y を渡すと、その年に入学できた学科だけを並べる（年が分かっている入力のとき）
  // 学科の選択肢。年が決まっていればその年にあった学科だけ（系統ごと）。年が決まっていない（期モード）ときは
  // 「いまの学科」と「以前の学科」に分け、統合校の以前の学科はキャンパス（系統 label の「（名取）」）ごとに分ける
  function fillDeptOptions(sel, s, Y) {
    sel.innerHTML = '';
    var count = 0;
    function opt(n) {
      var o = document.createElement('option');
      o.value = n.slug;
      o.textContent = (Y != null) ? n.name : n.name + '（' + n.from + '〜' + (n.to === null ? '' : n.to + '年入学') + '）';
      count++;
      return o;
    }
    function group(label) { var g = document.createElement('optgroup'); g.label = label; return g; }
    if (Y != null) {
      s.lineages.forEach(function (L) {
        var g = group(L.label);
        L.names.forEach(function (n) { if (Y >= n.from && (n.to === null || Y <= n.to)) g.appendChild(opt(n)); });
        if (g.children.length) sel.appendChild(g);
      });
      return count;
    }
    var now = group('いまの学科'), olds = {}, oldOrder = [];
    s.lineages.forEach(function (L) {
      var m = /（(.+?)）\s*$/.exec(L.label);
      var campus = m ? m[1] : '';
      L.names.forEach(function (n) {
        if (n.to === null) { now.appendChild(opt(n)); return; }
        var k = campus ? '以前の学科（' + campus + '）' : '以前の学科';
        if (!olds[k]) { olds[k] = []; oldOrder.push(k); }
        olds[k].push(n);
      });
    });
    if (now.children.length) sel.appendChild(now);
    oldOrder.forEach(function (k) {
      var g = group(k);
      olds[k].sort(function (a, b) { return b.from - a.from; }).forEach(function (n) { g.appendChild(opt(n)); });
      sel.appendChild(g);
    });
    return count;
  }
  // 入力した年に合わせて、選べる学科を入れ替える。選んでいた学科がその年にないときは同じ系統の学科名（統合後ならコース）に付け替える
  // Y年に slug の学科がなければ、同じ系統の学科名（統合後ならコース）に付け替える。戻り値 { slug, course }
  function resolveSlugForYear(s, slug, course, Y) {
    var n = s.bySlug[slug];
    if (Y === null || !n || (Y >= n.from && (n.to === null || Y <= n.to))) return { slug: slug, course: course };
    var L = n.lineage;
    var n2 = nameAt(L, Y);
    if (n2) return { slug: n2.slug, course: course };
    if (L.successor && Y > (L.end === null ? Infinity : L.end)) {
      var SL = s.byId[L.successor.lineage];
      var n3 = nameAt(SL, Y);
      if (n3) return { slug: n3.slug, course: L.successor.course };
    }
    // 統合後の学科から前の年へ戻るとき: コースが決まっていれば、そのコースに統合された系統へ戻す
    if (course && Y < L.start) {
      for (var j = 0; j < s.lineages.length; j++) {
        var P = s.lineages[j];
        if (P.successor && P.successor.lineage === L.id && P.successor.course === course) {
          var n4 = nameAt(P, Y);
          if (n4) return { slug: n4.slug, course: '' };
        }
      }
    }
    for (var i = 0; i < s.lineages.length; i++) { var a = nameAt(s.lineages[i], Y); if (a) return { slug: a.slug, course: '' }; }
    return { slug: slug, course: course };
  }
  var deptOptionsKey = null, pDeptOptionsKey = null;
  function syncDeptOptions() {
    var s = school();
    var Y = (state.mode === 'ki') ? null : entryYear();
    if (Y !== null && Y < s.founded) Y = null;
    var r = resolveSlugForYear(s, state.slug, state.course, Y);
    state.slug = r.slug; state.course = r.course;
    var key = s.id + ':' + (Y === null ? 'all' : Y);
    if (key !== deptOptionsKey) {
      deptOptionsKey = key;
      if (!fillDeptOptions($('dept'), s, Y)) fillDeptOptions($('dept'), s, null);
      $('dept-label').textContent = (Y === null) ? '学科（入学したときの名前）' : '学科（' + Y + '年入学）';
    }
    if (!s.bySlug[state.slug]) state.slug = s.lineages[0].names[0].slug;
    if ($('dept').value !== state.slug) $('dept').value = state.slug;
    buildCourseSelect();
  }
  function syncPartnerDeptOptions() {
    var ps = partnerSchool();
    var info = state.pMode === 'ki' ? null : partnerInfo();
    var Y = info ? info.Y : null;
    if (Y !== null && Y < ps.founded) Y = null;
    var pr = resolveSlugForYear(ps, state.pSlug, state.pCourse, Y);
    state.pSlug = pr.slug; state.pCourse = pr.course;
    var key = ps.id + ':' + (Y === null ? 'all' : Y);
    if (key !== pDeptOptionsKey) {
      pDeptOptionsKey = key;
      if (!fillDeptOptions($('p-dept'), ps, Y)) fillDeptOptions($('p-dept'), ps, null);
      $('p-dept-label').textContent = (Y === null) ? '相手の学科（入学したときの名前）' : '相手の学科（' + Y + '年入学）';
    }
    if (!ps.bySlug[state.pSlug]) state.pSlug = ps.lineages[0].names[0].slug;
    if ($('p-dept').value !== state.pSlug) $('p-dept').value = state.pSlug;
    buildPartnerCourseSelect();
  }
  function buildDeptSelect() {
    deptOptionsKey = null;
    syncDeptOptions();
    buildPartnerDeptSelect();
  }
  function buildPartnerDeptSelect() {
    pDeptOptionsKey = null;
    syncPartnerDeptOptions();
  }

  function buildCourseSelect() { state.course = fillCourseSelect($('course-field'), $('course'), selectedName().lineage, state.course, entryYear()); }
  function buildPartnerCourseSelect() { var pi = partnerInfo(); state.pCourse = fillCourseSelect($('p-course-field'), $('p-course'), partnerName().lineage, state.pCourse, pi ? pi.Y : null); }
  // コースがその入学年にあったか（courses[].from/to は入学年度。無ければ常にあり）
  function courseActive(c, Y) {
    if (Y === null || Y === undefined) return true;
    return (!c.from || Y >= c.from) && (!c.to || Y <= c.to);
  }
  function coursesAt(L, Y) { return (L.courses || []).filter(function (c) { return courseActive(c, Y); }); }
  // コース欄を埋める。コースのない学科なら隠して '' を返す
  function fillCourseSelect(wrap, sel, L, current, Y) {
    var list = coursesAt(L, Y);
    if (!list.length) { wrap.hidden = true; return ''; }
    wrap.hidden = false;
    sel.innerHTML = '';
    var none = document.createElement('option');
    none.value = ''; none.textContent = '（選ばない）';
    sel.appendChild(none);
    list.forEach(function (c) {
      var o = document.createElement('option');
      o.value = c.slug; o.textContent = c.name;
      sel.appendChild(o);
    });
    sel.value = current || '';
    return sel.value;
  }

  function buildMonthSelect() { fillMonthSelect($('month'), state.month); fillMonthSelect($('p-month'), state.pMonth); }
  function fillMonthSelect(sel, born) {
    sel.innerHTML = '';
    [['0', '未入力'], ['early', '早生まれ（1月〜4月1日）'], ['late', '遅生まれ（4月2日〜12月）']].forEach(function (p) {
      var o = document.createElement('option');
      o.value = p[0]; o.textContent = p[1];
      sel.appendChild(o);
    });
    sel.value = born ? String(born) : '0';
  }
  function readBorn(v) { return (v === 'early' || v === 'late') ? v : 0; }
  function buildExtraSelect() { fillExtraSelect($('extra'), state.extra); fillExtraSelect($('p-extra'), state.pExtra); }
  function fillExtraSelect(sel, cur) {
    sel.innerHTML = '';
    for (var i = 0; i <= MAX_EXTRA; i++) {
      var o = document.createElement('option');
      o.value = String(i); o.textContent = i === 0 ? 'なし' : i + '年';
      sel.appendChild(o);
    }
    sel.value = String(cur || 0);
  }
  function readExtra(v) { var n = parseInt(v, 10); return (n >= 1 && n <= MAX_EXTRA) ? n : 0; }

  function applyModeToInput() { applyInputUI('', state.mode, state.value, school(), '', state.extra); }
  function applyPartnerInput() { applyInputUI('p-', state.pMode, state.pValue, partnerSchool(), '相手の', state.pExtra); }
  function applyInputUI(pre, mode, value, s, who, extra) {
    var input = $(pre + 'value');
    var showMonth = false;
    if (mode === 'ki') {
      $(pre + 'value-label').textContent = who + '期';
      $(pre + 'value-unit').textContent = '期';
      input.min = 1; input.max = 200;
    } else if (mode === 'entry') {
      $(pre + 'value-label').textContent = who + '入学年（西暦）';
      $(pre + 'value-unit').textContent = '年4月入学';
      input.min = s.founded; input.max = CURRENT_ENTRY_YEAR + 1;
    } else if (mode === 'grad') {
      $(pre + 'value-label').textContent = who + '卒業年（西暦）';
      $(pre + 'value-unit').textContent = '年3月卒業';
      input.min = s.founded + 5; input.max = CURRENT_ENTRY_YEAR + 6 + (extra || 0);
    } else if (mode === 'birth') {
      $(pre + 'value-label').textContent = who + '生まれた年（西暦）';
      $(pre + 'value-unit').textContent = '年';
      input.min = s.founded - 16; input.max = CURRENT_ENTRY_YEAR - 14;
      showMonth = true;
    } else {
      $(pre + 'value-label').textContent = who + '今の年齢';
      $(pre + 'value-unit').textContent = '歳';
      input.min = 15; input.max = 100;
      showMonth = true;
    }
    $(pre + 'month').hidden = !showMonth;
    input.value = isFinite(value) ? value : '';
  }

  /* ---------- 計算結果 ---------- */
  // 同期（同じ年に入学した学科）の1行
  function rowFor(L, Y, counting) {
    var s = school();
    var n = nameAt(L, Y);
    if (!n) return null;
    var r = { lineage: L, status: 'active', main: '', sub: [] };
    var ki = kiFor(n, Y, counting);
    r.name = n;
    r.ki = ki;
    r.main = n.name + ' <span class="k">' + ki + '</span>期';
    var next = null;
    for (var i = 0; i < L.names.length; i++) if (L.names[i].from > Y) { next = L.names[i]; break; }
    if (next) {
      r.sub.push(next.from + '年入学生から' + next.name + 'に' + (next.change || '変更') + '（' + relLabel(Y, next.from) + '）。');
    } else if (L.successor && L.end !== null && Y <= L.end) {
      var SL = s.byId[L.successor.lineage];
      var course = null;
      (SL.courses || []).forEach(function (c) { if (c.slug === L.successor.course) course = c; });
      r.sub.push(SL.start + '年入学生から' + SL.names[0].name + (course ? ' ' + course.name : '') + 'に改組（' + relLabel(Y, SL.start) + '）。');
    }
    return r;
  }


  // 先輩から見ると: あなたの入学より前に終わった学科名で、数え続けていたら何期か
  function seniorRows(Y) {
    var out = [];
    school().lineages.forEach(function (L) {
      L.names.forEach(function (n) {
        if (n.to === null || n.to >= Y) return;
        var lastKi = n.to - n.countFrom + 1;
        var ki = Y - n.countFrom + 1;
        // この名前の次（改称・改組先、または統合先）
        var next = null, change = '';
        for (var i = 0; i < L.names.length; i++) if (L.names[i].from === n.to + 1) { next = L.names[i].name; change = L.names[i].change || '変更'; }
        if (!next && L.successor && L.end === n.to) {
          var SL = school().byId[L.successor.lineage];
          var c = null;
          (SL.courses || []).forEach(function (x) { if (x.slug === L.successor.course) c = x; });
          next = SL.names[0].name + (c ? ' ' + c.name : ''); change = '改組';
        }
        out.push({ lineage: L, status: 'senior', sortKey: -n.to,
          main: n.name + 'でいうと <span class="k">' + ki + '</span>期',
          sub: [n.to + '年入学の' + lastKi + '期まで' + (next ? '、' + (n.to + 1) + '年から' + next + 'に' + change : '') + '。'] });
      });
    });
    return out.sort(function (a, b) { return a.sortKey - b.sortKey; });
  }

  // 後輩から見ると: あなたの入学より後にできた学科名。その1期から見て何年先輩か
  function juniorRows(Y) {
    var out = [];
    school().lineages.forEach(function (L) {
      L.names.forEach(function (n) {
        if (n.from <= Y) return;
        var courses = (L.courses || []).map(function (c) { return c.name; }).join('・');
        out.push({ lineage: L, status: 'junior', sortKey: n.from,
          main: n.name + ' は<span class="k">' + relLabel(Y, n.from) + '</span>にできた',
          sub: [n.from + '年入学生から' + (courses ? '（' + courses + '）' : '') + '。1期はあなたの' + (n.from - Y) + '年後輩。'] });
      });
    });
    return out.sort(function (a, b) { return a.sortKey - b.sortKey; });
  }
  // 在学期間（Y年4月〜卒業年3月）に在任した校長。from/to は "YYYY-MM"
  function principalsDuring(Y) {
    var s = school();
    var start = Y * 12 + 3, end = gradYear(Y, state.extra) * 12 + 2; // 月を通し番号に（4月=3）
    function ym(str) { var a = str.split('-'); return parseInt(a[0], 10) * 12 + (parseInt(a[1], 10) - 1); }
    return (s.principals || []).filter(function (p) {
      if (!p.from) return false;   // 就任年月が未確認の校長は在学中判定に使わない
      var a = ym(p.from), b = p.to ? ym(p.to) : Infinity;
      return a <= end && b >= start;
    }).map(function (p) {
      var fy = p.from.split('-')[0], ty = p.to ? p.to.split('-')[0] : '';
      return p.name + '（' + fy + '〜' + ty + '）';
    });
  }
  function summaryFor(Y) {
    var s = school();
    var n = selectedName();
    var L = n.lineage;
    var course = selectedCourse();
    var out = { warn: null, chips: [] };

    var active = Y >= n.from && (n.to === null || Y <= n.to);
    if (active) {
      var ki = kiFor(n, Y, state.counting);
      out.title = n.name + (course ? ' ' + course.name : '') + ' <b>' + ki + '</b>期';
      out.ki = ki;
      out.label = n.name + (course ? ' ' + course.name : '') + ' ' + ki + '期';
    } else {
      out.title = '<b>' + Y + '</b>年入学';
      out.label = Y + '年入学';
      var actual = nameAt(L, Y);
      if (Y < s.founded) {
        out.warn = schoolShortAt(s, s.founded) + 'の開校は' + s.founded + '年です。' + Y + '年には学校そのものがまだありません。';
      } else if (Y < n.from) {
        out.warn = n.name + 'は' + n.from + '年入学生からです。' + Y + '年入学は' +
          (actual ? actual.name + ' ' + kiFor(actual, Y, state.counting) + '期にあたります。' : (n === L.names[0] ? '' : L.names[0].name + 'もまだない年です。'));
      } else if (actual) {
        out.warn = n.name + 'は' + n.to + '年入学生までです。' + Y + '年入学は' + actual.name + ' ' + kiFor(actual, Y, state.counting) + '期にあたります。';
      } else {
        out.warn = n.name + 'は' + n.to + '年入学生までです。';
        if (L.successor) {
          var SL = s.byId[L.successor.lineage];
          var c = null;
          (SL.courses || []).forEach(function (x) { if (x.slug === L.successor.course) c = x; });
          out.warn += Y + '年入学は' + SL.names[0].name + (c ? ' ' + c.name : '') + ' ' + (Y - SL.start + 1) + '期にあたります。';
        }
      }
    }
    var G = gradYear(Y, state.extra);
    out.entry = yearJa(Y) + '4月入学';
    out.grad = yearJa(G) + '3月卒業';
    if (Y >= s.founded) out.chips.push(schoolShortAt(s, Y) + 'の第' + (Y - s.founded + 1) + '回入学生');
    // 本人によって変わるものだけ（開校年・校訓は全員共通なので出さない）
    out.school = [];
    var pr = principalsDuring(Y);
    if (pr.length) out.school.push('在学中の校長: ' + pr.join('、'));
    if (G <= CURRENT_ENTRY_YEAR) {
      var ago = CURRENT_ENTRY_YEAR - G;
      out.chips.push(ago === 0 ? G + '年3月に卒業したばかり' : '卒業から' + ago + '年');
    } else if (Y <= CURRENT_ENTRY_YEAR) {
      var nth = CURRENT_ENTRY_YEAR - Y + 1;
      out.chips.push(state.extra ? '在学中（' + nth + '年目）' : '在学中（' + nth + '年生）');
    }
    if (state.extra) out.chips.push('留年' + state.extra + '年');
    if (Y > CURRENT_ENTRY_YEAR) out.chips.push('まだ先の入学年です（参考値）');
    else {
      var ar = ageRange(Y);
      out.chips.push('今は ' + ar[0] + '〜' + ar[1] + ' 歳');
    }
    // 留年すると卒業がずれる。いっしょに卒業するのは留年分あとに入学した人たち（自分の年齢は変わらない）
    if (state.extra && Y >= s.founded) {
      var Y2 = Y + state.extra;   // 卒業時の同期の入学年
      var r2 = resolveSlugForYear(s, n.slug, course ? course.slug : '', Y2);
      var n2 = s.bySlug[r2.slug];
      if (n2 && Y2 >= n2.from && (n2.to === null || Y2 <= n2.to)) {
        var c2 = null;
        (n2.lineage.courses || []).forEach(function (x) { if (x.slug === r2.course) c2 = x; });
        var who = (n2 === n ? '' : n2.name + (c2 ? ' ' + c2.name : '') + ' ');
        out.chips.push('卒業時の同期は ' + who + kiFor(n2, Y2, state.counting) + '期');
      }
      if (Y2 <= CURRENT_ENTRY_YEAR) {
        var ar2 = ageRange(Y2);
        out.chips.push('卒業時の同期は今 ' + ar2[0] + '〜' + ar2[1] + ' 歳');
      }
    }
    return out;
  }

  /* ---------- 学校紹介 ---------- */
  // "YYYY-MM" の年。未確認（null）なら空文字
  function yearOf(v) { return v ? String(v).split('-')[0] : ''; }
  // 旧校の期間が重なっていれば統合校（同時に2校あった）。順に並ぶだけなら改称
  function isMergedSchool(s) {
    var f = s.formerNames || [];
    for (var i = 0; i < f.length; i++) for (var j = i + 1; j < f.length; j++) {
      if (f[i].from <= f[j].to && f[j].from <= f[i].to) return true;
    }
    return false;
  }
  // この高専だけを開く期ナビのURL（#<id>）
  function schoolUrl(s) { return location.origin + location.pathname + '#' + s.id; }
  function schoolCardHtml(s) {
    var rows = [];   // [見出し, HTML]
    function a(url, label) { return '<a href="' + esc(url) + '" target="_blank" rel="noopener">' + esc(label) + '</a>'; }
    var en = s.nameEnFormer || s.nameEn || '';
    var enLine = en ? esc(en) + (s.abbrEn ? '（' + esc(s.abbrEn) + '）' : '') : (s.abbrEn ? esc(s.abbrEn) : '');
    rows.push(['開校', yearJa(s.founded) + '、開校から' + (CURRENT_ENTRY_YEAR - s.founded) + '年']);
    // 統合校（旧校の期間が重なる: 仙台・富山・香川・熊本・都立産技）は「統合前」として旧校ごとに1行（旧校名、期間、英語名、初代校長）。
    // 改称だけの学校（平→福島、金沢→国際、育英→サレジオ、熊野→近大、六甲→神戸市立、府立→府大→大阪公立大）は「旧校名」として並べる
    var merged = isMergedSchool(s);
    if (s.formerNames && s.formerNames.length) {
      var enOld = {};
      (s.nameEnFormerSchools || []).forEach(function (x) { enOld[x.school] = x; });
      var lines = s.formerNames.map(function (f) {
        var key = f.short || f.name;
        var line = '<b>' + esc(f.name) + '</b>（' + f.from + '〜' + f.to + '年入学）';
        var e = enOld[key];
        if (e && e.nameEn) line += '<br><span class="sub">' + esc(e.nameEn) + (e.abbrEn ? '（' + esc(e.abbrEn) + '）' : '') + '</span>';
        var pf = (s.principals || []).filter(function (p) { return p.school === key; })[0];
        if (pf) line += '<br><span class="sub">初代校長 ' + esc(pf.name) + (yearOf(pf.from) ? '（' + yearOf(pf.from) + '年〜）' : '') + '</span>';
        return '<div class="former">' + line + '</div>';
      });
      var mergedFrom = Math.max.apply(null, s.formerNames.map(function (f) { return f.to; })) + 1;
      rows.push([merged ? '統合前' : '旧校名', lines.join('') + '<div class="former sub">' + mergedFrom + '年入学生から' + esc(s.short) + '</div>']);
    }
    if (s.motto) rows.push(['校訓', s.motto]);
    var pr = s.principals || [];
    if (pr.length) {
      // 初代 ○○（1962年〜）　現在 第11代 ○○（2025年〜、2026年12月現在）。代数は歴代が途切れなくそろっているときだけ
      var main = pr.filter(function (p) { return !p.school; });
      function ym(v) { var a = v.split('-'); return parseInt(a[0], 10) * 12 + (parseInt(a[1], 10) - 1); }
      // 開校前に就任した初代（沖縄: 2002年就任・2004年開校）や、高専化前からの通算（鳥羽商船: 1881年〜）も途切れていなければ代数を数える
      var firstYear = main.length && main[0].from ? parseInt(yearOf(main[0].from), 10) : null;
      // 高知は私立の1962年開校・1963年国立移管で、歴代は国立の初代から数えるので +1 まで許す
      var complete = main.length > 0 && firstYear !== null && (merged ? firstYear <= Math.max.apply(null, s.formerNames.map(function (f) { return f.to; })) + 1 : firstYear <= s.founded + 1);
      for (var i = 1; i < main.length && complete; i++) {
        if (!main[i].from) { complete = false; break; }
        // 空位（鳥羽商船 1893〜1895 など）は3年まで許す。それより開いていれば歴代が抜けているとみなす
        if (!main[i - 1].to || ym(main[i].from) - ym(main[i - 1].to) > 36 || ym(main[i].from) < ym(main[i - 1].to) - 1) complete = false;
      }
      var t = [];
      // 先頭が本当に初代のときだけ「初代」と書く（米子のように現職しか分かっていない校は現在だけ）
      var mergedFrom0 = merged ? Math.max.apply(null, s.formerNames.map(function (f) { return f.to; })) + 1 : null;
      var hasFirst = !!main[0] && firstYear !== null && (merged ? firstYear <= mergedFrom0 : firstYear <= s.founded + 1);
      if (hasFirst) t.push((merged ? '統合後の初代 ' : '初代 ') + main[0].name + '（' + firstYear + '年〜' + (firstYear < s.founded - 2 ? '、高専になる前から通算' : '') + '）');
      var cur = main.filter(function (p) { return p.to === null; }).pop();
      if (cur && (!hasFirst || cur !== main[0])) {
        var asOf = s.principalsAsOf ? s.principalsAsOf.split('-') : null;
        var curFrom = yearOf(cur.from);
        // principalsFirstOrdinal: 一覧の先頭が第何代か（サレジオは1934年の前身校から数えるので高専開校時の校長が第7代）
        var ordinal = main.length + ((s.principalsFirstOrdinal || 1) - 1);
        t.push('現在 ' + (complete ? '第' + ordinal + '代 ' : '') + cur.name + '（' + (curFrom ? curFrom + '年〜' : '') +
          (asOf ? (curFrom ? '、' : '') + asOf[0] + '年' + parseInt(asOf[1], 10) + '月現在' : '') + '）');
      }
      if (t.length) rows.push(['校長', t.join('　')]);
    }
    // students（学生数）と dorms（学生寮）はデータにあっても出さない（2026-12-31 ユーザー判断）
    // リンク列: 公式サイト・教職員一覧・同窓会・協力会 の4つだけ（沿革や学科紹介は出さない。出典として脚注には残る）
    var byLabel = {};
    (s.links || []).forEach(function (l) { byLabel[l.label] = l; });
    var links = [];
    ['公式サイト', '教職員一覧'].forEach(function (k) { if (byLabel[k]) links.push(a(byLabel[k].url, k)); });
    [].concat(s.alumni || []).forEach(function (al) { if (al && al.name) links.push(al.url ? a(al.url, al.name) : esc(al.name)); });
    if (s.supporters && s.supporters.name) links.push(s.supporters.url ? a(s.supporters.url, s.supporters.name) : esc(s.supporters.name));
    if (links.length) rows.push(['リンク', links.join('　')]);

    return (enLine ? '<p class="school-en">' + enLine + '</p>' : '') +
      '<dl class="facts">' + rows.map(function (r) { return '<div><dt>' + esc(r[0]) + '</dt><dd>' + nowrapNums(r[1]) + '</dd></div>'; }).join('') + '</dl>' +
      '<p class="school-url"><button type="button" class="ghost" id="copy-school-url" data-url="' + esc(schoolUrl(s)) + '">' + esc(s.short) + 'の期ナビのリンクをコピー</button> <span class="copy-done" id="copy-done" aria-live="polite"></span></p>';
  }
  // 学校紹介は折りたたみ。学校だけで開いたとき（入力なし）は開いて見せ、入力が入ったら閉じる。手で開け閉めしたあとは触らない
  var schoolCardTouched = false, schoolCardKey = null;
  function renderSchoolCard(s, hasInput) {
    var d = $('school-card');
    $('school-summary').innerHTML = '<span class="school-name">' + esc(s.name) + '</span><span class="toggle-hint">学校紹介</span>';
    $('school-body').innerHTML = schoolCardHtml(s);
    var key = s.id + ':' + (hasInput ? 'in' : 'none');
    if (key !== schoolCardKey) {
      schoolCardKey = key;
      if (!schoolCardTouched) { settingOpen = true; d.open = !hasInput; settingOpen = false; }
    }
  }
  var settingOpen = false;
  $('school-card').addEventListener('toggle', function () { if (!settingOpen) schoolCardTouched = true; });
  // コピーボタン（カードは描き直されるので、カード側で受ける）
  $('school-card').addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('#copy-school-url');
    if (!b) return;
    var url = b.getAttribute('data-url'), done = $('copy-done');
    function ok() { done.textContent = 'コピーしました'; setTimeout(function () { done.textContent = ''; }, 2500); }
    function fallback() {
      var t = document.createElement('textarea'); t.value = url; document.body.appendChild(t); t.select();
      try { document.execCommand('copy'); ok(); } catch (x) { done.textContent = url; }
      document.body.removeChild(t);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(ok, fallback);
    else fallback();
  });

  /* ---------- 描画 ---------- */
  // 数字とその単位（42期・29年後・2003年・4月）の間で折り返さない
  function nowrapNums(h) {
    return h.replace(/(\d+(?:〜\d+)?\s?(?:期|年後|年前|年生|年間|年度|年|月|歳|回))/g, '<span class="nw">$1</span>');
  }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  function renderSummary(Y, sum) {
    var lg = sum.ki ? legendOf(sum.ki) : null;
    $('summary').classList.toggle('is-legend', !!lg);
    var html = '<p class="you">あなた' + (lg ? ' <span class="legend-badge">★ ' + esc(lg.badge) + '</span>' : '') + '</p>' +
      '<p class="big">' + sum.title + '</p>' +
      '<p class="dates">' + esc(sum.entry) + ' ・ ' + esc(sum.grad) + '</p>';
    if (sum.chips.length) html += '<ul class="chips">' + sum.chips.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('') + '</ul>';
    if (sum.school && sum.school.length) html += '<div class="school-line">' + sum.school.map(function (t) { return '<p>' + esc(t) + '</p>'; }).join('') + '</div>';
    if (lg) html += '<p class="cmp-legend-line">★ ' + esc(lg.line) + '</p>';
    if (sum.warn) html += '<p class="warn">' + esc(sum.warn) + '</p>';
    $('summary').innerHTML = html;
  }

  function rowHtml(r, isYou) {
    var statusText = { active: '同期', senior: '先輩', junior: '後輩' }[r.status] || '';
    return '<article class="row' + (isYou ? ' is-you' : '') + '" style="--c: var(--c-' + r.lineage.id + ')">' +
      '<div class="stripe"></div>' +
      '<div class="body">' +
        '<div class="lineage">' + esc(r.lineage.label) + '</div>' +
        '<p class="main">' + r.main + '</p>' +
        (r.sub.length ? '<div class="sub">' + r.sub.map(function (t) { return '<p>' + nowrapNums(esc(t)) + '</p>'; }).join('') + '</div>' : '') +
      '</div>' +
      '<div class="status"><span class="' + (isYou ? 'you' : r.status) + '">' + (isYou ? 'あなた' : statusText) + '</span></div>' +
    '</article>';
  }
  function renderRows(Y, rows) {
    var mine = selectedName().lineage.id;
    $('rows').innerHTML = rows.map(function (r) { return rowHtml(r, r.lineage.id === mine); }).join('');
    var sr = seniorRows(Y), jr = juniorRows(Y);
    $('rows-senior').innerHTML = sr.length ? sr.map(function (r) { return rowHtml(r, false); }).join('') : '<p class="empty">あなたより前に終わった学科名はありません。</p>';
    $('rows-junior').innerHTML = jr.length ? jr.map(function (r) { return rowHtml(r, false); }).join('') : '<p class="empty">あなたより後にできた学科名はまだありません。</p>';
  }
  function renderTimeline(Y) {
    var s = school();
    var x0 = s.founded - 1;
    var G = gradYear(Y, state.extra);
    var x1 = Math.max(CURRENT_ENTRY_YEAR, G) + 2;
    var padL = 12, padR = 12, rowH = 50, top = 30, axisH = 44; // 帯は40px。コースの帯は2行書く
    var W = Math.max(960, (x1 - x0) * 18 + padL + padR); // 1年18px。画面より広ければ横スクロール（縮小はしない）
    // コース制の統合学科（生産システム工学科など）: 旧学科に対応する（lineage のある）コースは、元の学科の帯の後ろに同じ色でつなげる。
    // 全コースに対応があれば統合学科の段は作らない。対応のないコースがあれば統合学科の段も残す
    function courseLineages(c) { var v = c.lineage; return (v ? [].concat(v) : []).filter(function (id) { return !!s.byId[id]; }); }
    function hasMapped(L) { return !!(L.courses && L.courses.some(function (c) { return courseLineages(c).length > 0; })); }
    function allMapped(L) { return !!(L.courses && L.courses.length && L.courses.every(function (c) { return courseLineages(c).length > 0; })); }
    var rowLineages = s.lineages.filter(function (L) { return !allMapped(L); });
    var mergedLineages = s.lineages.filter(hasMapped);
    var rows = rowLineages.length;
    var H = top + rows * rowH + axisH;
    var px = function (yr) { return padL + (yr - x0) / (x1 - x0) * (W - padL - padR); };
    var out = [];
    out.push('<svg viewBox="0 0 ' + W + ' ' + H + '" style="min-width:' + W + 'px" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="学科の変遷と在学期間の年表">');
    // 在学期間の帯
    var bx = px(Y), bw = px(G) - bx;
    out.push('<rect x="' + bx + '" y="' + (top - 18) + '" width="' + bw + '" height="' + (rows * rowH + 18) + '" style="fill:var(--glow-soft)"/>');
    out.push('<rect x="' + bx + '" y="' + (top - 18) + '" width="' + bw + '" height="' + (rows * rowH + 18) + '" style="fill:none;stroke:var(--glow);stroke-width:1.5"/>');
    out.push('<text x="' + (bx + bw / 2) + '" y="' + (top - 6) + '" text-anchor="middle" font-size="15" font-weight="700" style="fill:var(--ink)">在学 ' + Y + '–' + G + '</text>');
    // 十年ごとの目盛
    var yr;
    for (yr = Math.ceil(x0 / 10) * 10; yr <= x1; yr += 10) {
      var gx = px(yr);
      out.push('<line x1="' + gx + '" y1="' + top + '" x2="' + gx + '" y2="' + (top + rows * rowH) + '" style="stroke:var(--line);stroke-width:1"/>');
      out.push('<text x="' + gx + '" y="' + (top + rows * rowH + 19) + '" text-anchor="middle" font-size="15" style="fill:var(--ink)">' + yr + '</text>');
      out.push('<text x="' + gx + '" y="' + (top + rows * rowH + 37) + '" text-anchor="middle" font-size="14" style="fill:var(--ink)">' + wareki(yr) + '</text>');
    }
    // 学科の帯
    // 帯と文字。labels は候補を長い順に並べ、幅に入る最初のものを書く。labels2 があれば2行目
    function barText(x, w, baseline, cid, labels) {
      // 15px で入る候補を探し、なければ 13px で試す（候補は長い順）
      var sizes = [[15, 14], [13, 12.2]];
      for (var si = 0; si < sizes.length; si++) {
        for (var k = 0; k < labels.length; k++) {
          if (w > labels[k].length * sizes[si][1] + 12) {
            out.push('<text x="' + (x + 8) + '" y="' + baseline + '" font-size="' + sizes[si][0] + '" font-weight="700" style="fill:var(--c-' + cid + '-ink, #fff)">' + esc(labels[k]) + '</text>');
            return;
          }
        }
      }
    }
    function bar(x, w, y, cid, labels, labels2, tip) {
      var h = rowH - 10;
      out.push('<rect x="' + x + '" y="' + y + '" width="' + Math.max(w, 2) + '" height="' + h + '" rx="4" style="fill:var(--c-' + cid + ')" opacity="0.9"><title>' + esc(tip || labels[0]) + '</title></rect>');
      if (labels2) {
        barText(x, w, y + 17, cid, labels);
        barText(x, w, y + 34, cid, labels2);
      } else {
        barText(x, w, y + h / 2 + 5, cid, labels);
      }
    }
    rowLineages.forEach(function (L, i) {
      var y = top + i * rowH + 5;
      L.names.forEach(function (n) {
        var from = n.from, to = (n.to === null ? CURRENT_ENTRY_YEAR : n.to) + 1;
        var x = px(from);
        var tip = n.name + ' ' + from + '〜' + (n.to === null ? '' : n.to) + '年入学';
        bar(x, px(to) - x, y, L.id, [n.name + ' ' + from + '〜', n.name, n.name.replace(/(工学科|学科)$/, '')], null, tip);
      });
      // この学科を引き継いだコース（生産システム工学科 機械コース など）を同じ色で後ろにつなげる。
      // 同じ期間のコースが複数あれば1本の帯に「・」でつなげて書く。コースの from/to があればその期間
      mergedLineages.forEach(function (S) {
        var groups = {}, order = [];
        S.courses.forEach(function (c) {
          if (courseLineages(c).indexOf(L.id) < 0) return;
          var from = c.from || S.names[0].from;
          var to = (c.to !== undefined && c.to !== null) ? c.to : S.end;
          var key = from + ':' + to;
          if (!groups[key]) { groups[key] = { from: from, to: to, names: [] }; order.push(key); }
          groups[key].names.push(c.name);
        });
        order.forEach(function (key) {
          var g = groups[key];
          var n = nameAt(S, g.from) || S.names[0];
          var toX = (g.to === null ? CURRENT_ENTRY_YEAR : g.to) + 1;
          var x = px(g.from) + 2;
          var joined = g.names.join('・');
          bar(x, px(toX) - x, y, L.id, [n.name, n.name.replace(/(工学科|学科)$/, '')], [joined + ' ' + g.from + '〜', joined, g.names[0]], n.name + ' ' + joined + ' ' + g.from + '〜' + (g.to === null ? '' : g.to) + '年入学');
        });
      });
      // 統合先への矢印（統合先が自分の段を持つときだけ）
      if (L.successor && L.end !== null) {
        var SL = s.byId[L.successor.lineage];
        var si = rowLineages.indexOf(SL);
        if (si >= 0) {
          var ax = px(L.end + 1);
          var ay1 = y + (rowH - 10) / 2;
          var ay2 = top + si * rowH + 5 + (rowH - 10) / 2;
          out.push('<path d="M' + ax + ' ' + ay1 + ' C ' + (ax + 10) + ' ' + ay1 + ', ' + (ax + 10) + ' ' + ay2 + ', ' + (ax + 1) + ' ' + ay2 + '" style="fill:none;stroke:var(--muted);stroke-width:1.2;stroke-dasharray:3 3"/>');
        }
      }
    });
    out.push('</svg>');
    var tl = $('timeline');
    tl.innerHTML = out.join('');
    // 横スクロールになる幅（スマホ）では、在学期間の帯が見えるところまで送っておく
    if (tl.scrollWidth > tl.clientWidth + 8) {
      var ratio = (bx + bw / 2) / W;
      tl.scrollLeft = Math.max(0, ratio * tl.scrollWidth - tl.clientWidth / 2);
    }
  }

  // できごとの種類（学校 / 大会 / 全国高専 / 函館）。タブで1種類ずつ表示する。scopeOrder() にない種類（世の中など）は出さない。
  var ALL_SCOPE = 'すべて', SCHOOL_SCOPE = '学校', CONTEST_SCOPE = '大会', COMMON_SCOPE = '全国高専';
  function scopeOrder() { var s = school(); return [SCHOOL_SCOPE, CONTEST_SCOPE, COMMON_SCOPE].concat(s.localScope ? [s.localScope] : []); }
  var eventScopes = null; // 選んでいる種類（null = すべて）。複数選べる
  var lastEventsY = null;
  function fiscalOf(e) { return (e.month && e.month < 4) ? e.year - 1 : e.year; }
  function allEventItems() {
    var s = school();
    var items = [];
    // 年度（4月始まり）で扱う。月が1〜3月のできごとは前の年度に属する。
    (s.events || []).forEach(function (e) {
      items.push({ year: e.year, month: e.month, fy: fiscalOf(e), text: e.text, scope: e.scope || SCHOOL_SCOPE, source: e.source, verified: e.verified });
    });
    (COMMON.events || []).forEach(function (e) {
      items.push({ year: e.year, month: e.month, fy: fiscalOf(e), text: e.text, scope: e.scope || COMMON_SCOPE, source: e.source, verified: e.verified });
    });
    // 地域のできごと（学校データの region で参照。表示しない場合は region を書かない）
    var region = s.region && window.KOSEN_REGIONS && window.KOSEN_REGIONS[s.region];
    if (region) {
      (region.events || []).forEach(function (e) {
        items.push({ year: e.year, month: e.month, fy: fiscalOf(e), text: e.text, scope: e.scope || region.name, source: e.source, verified: e.verified });
      });
    }
    // 大会: 各大会の第1回と、この学校の記録（年度）
    // 書き方を揃える: 「大会名 第N回（課題名）: 成績」。補足（ロボット名・スコアなど）は薄く後ろに
    var byId = {};
    (COMMON.contests || []).forEach(function (c) {
      byId[c.id] = c;
      items.push({ year: c.first, fy: c.first, head: c.name + ' 第1回', text: '大会が始まる', detail: c.full + (c.note ? '。' + c.note : ''), scope: CONTEST_SCOPE, fiscal: true });
    });
    (s.records || []).forEach(function (r) {
      var c = byId[r.contest];
      var round = c ? r.year - c.first + 1 : null;
      var head = (c ? c.name : r.contest) + (round ? ' 第' + round + '回' : '');
      var result = r.result, detail = r.detail || '';
      var m, theme = '';
      // 成績の頭の「第N回 」はその大会の回数と同じなら見出しに吸収
      if (round && (m = /^第(\d+)回\s+/.exec(result)) && parseInt(m[1], 10) === round) result = result.slice(m[0].length);
      // 補足の頭の「第N回 課題名。」は見出しに吸収（ロボコン）
      if (round && (m = /^第(\d+)回\s+([^。]+)(。|$)/.exec(detail)) && parseInt(m[1], 10) === round) {
        theme = m[2];
        detail = detail.slice(m[0].length);
      }
      items.push({ year: r.year, fy: r.year, head: head, theme: theme, text: result, detail: detail, scope: CONTEST_SCOPE, source: r.source, verified: r.verified, fiscal: true });
    });
    return items;
  }
  function scopeList() {
    var seen = {};
    allEventItems().forEach(function (e) { seen[e.scope] = true; });
    return scopeOrder().filter(function (k) { return seen[k]; });
  }
  // 在学期間（Y年度〜Y+4年度）のできごとを種類ごとに数えてタブを描く
  function renderEventTabs(Y, counts) {
    var box = $('event-tabs');
    if (!box) return;
    var list = scopeList();
    if (eventScopes) {
      eventScopes = eventScopes.filter(function (k) { return list.indexOf(k) >= 0; });
      if (!eventScopes.length || eventScopes.length === list.length) eventScopes = null;
    }
    function btn(k, on, n) {
      return '<button type="button" role="tab" aria-pressed="' + (on ? 'true' : 'false') + '" class="' + (on ? 'on' : '') + '" data-scope="' + esc(k) + '">' +
        esc(k) + '<span class="n">' + n + '</span></button>';
    }
    box.innerHTML = btn(ALL_SCOPE, !eventScopes, counts[ALL_SCOPE] || 0) + list.map(function (k) {
      return btn(k, !eventScopes || eventScopes.indexOf(k) >= 0, counts[k] || 0);
    }).join('');
    box.onclick = function (ev) {
      var t = ev.target;
      while (t && t !== box && !(t.dataset && t.dataset.scope)) t = t.parentNode;
      if (!t || t === box || !t.dataset || !t.dataset.scope) return;
      var k = t.dataset.scope;
      if (k === ALL_SCOPE) eventScopes = null;
      else if (!eventScopes) eventScopes = [k];          // すべて → その種類だけ
      else if (eventScopes.indexOf(k) >= 0) {            // 外す
        eventScopes = eventScopes.filter(function (x) { return x !== k; });
        if (!eventScopes.length) eventScopes = null;
      } else eventScopes.push(k);                        // 足す
      if (lastEventsY !== null) renderEvents(lastEventsY);
    };
  }

  function renderEvents(Y) {
    var s = school();
    lastEventsY = Y;
    var items = allEventItems();
    var G = gradYear(Y, state.extra);
    // 創立○周年
    for (var k = 10; s.founded + k <= G; k += 10) items.push({ year: s.founded + k, fy: s.founded + k, text: s.short + ' 創立' + k + '周年', scope: SCHOOL_SCOPE });
    items = items.filter(function (e) { return e.fy >= Y && e.fy < G; });
    var counts = {};
    items = items.filter(function (e) { return scopeOrder().indexOf(e.scope) >= 0; });
    items.forEach(function (e) { counts[e.scope] = (counts[e.scope] || 0) + 1; });
    counts[ALL_SCOPE] = items.length;
    renderEventTabs(Y, counts);
    var sel = eventScopes || scopeList();
    items = items.filter(function (e) { return sel.indexOf(e.scope) >= 0; });
    items.sort(function (a, b) { return a.fy - b.fy || a.year - b.year || (a.month || 0) - (b.month || 0); });
    var sumEl = $('contest-summary');
    if (sumEl) {
      sumEl.hidden = !(sel.length === 1 && sel[0] === CONTEST_SCOPE);
      if (!sumEl.hidden) sumEl.innerHTML = '<span class="lead">在学中の大会</span>' + contestLines(Y).map(function (l) {
        return '<span class="chip' + (l.cls ? ' ' + l.cls : '') + '">' + esc(l.name + ' ' + l.text) + '</span>';
      }).join('');
    }
    if (!items.length) {
      $('events').innerHTML = '<p class="empty">在学中（' + Y + '年4月〜' + G + '年3月）の「' + esc(sel.join('・')) + '」のできごとは記録していません。</p>';
      return;
    }
    // 学年ごとにまとめる。見出しに年度と学年、各行は月・種類・本文
    var groups = [];
    items.forEach(function (e) {
      var g = groups[groups.length - 1];
      if (!g || g.fy !== e.fy) { g = { fy: e.fy, items: [] }; groups.push(g); }
      g.items.push(e);
    });
    $('events').innerHTML = groups.map(function (g) {
      var head = '<h3><span class="rel">' + esc(relLabel(Y, g.fy, state.extra)) + '</span><span class="fy">' + g.fy + '年度（' + esc(warekiFY(g.fy)) + '）</span></h3>';
      var rows = g.items.map(function (e) {
        var marks = (e.source ? ' <a class="src" href="' + esc(e.source) + '" target="_blank" rel="noopener">出典</a>' : '') +
          (e.verified === false ? ' <span class="tag">未確認</span>' : '');
        var side = (e.month ? '<span class="m">' + e.month + '月</span>' : '') +
          (sel.length > 1 ? '<span class="tag scope">' + esc(e.scope) + '</span>' : '');
        var body;
        if (e.head) {
          // 大会: 大会名と回 ／ 成績（文ごとに改行）／ 補足
          var parts = String(e.text).split('。').filter(function (x) { return x; });
          body = '<b>' + esc(e.head) + (e.theme ? ' <span class="theme">「' + esc(e.theme) + '」</span>' : '') + '</b>' +
            parts.map(function (x, i) { return '<span class="line">' + nowrapNums(esc(x)) + (i === parts.length - 1 ? marks : '') + '</span>'; }).join('') +
            (e.detail ? '<span class="line detail">' + esc(e.detail) + '</span>' : '');
        } else {
          var ps = String(e.text).split('。').filter(function (x) { return x; });
          body = ps.map(function (x, i) { return '<span class="line">' + nowrapNums(esc(x)) + (i === ps.length - 1 ? marks : '') + '</span>'; }).join('') +
            (e.detail ? '<span class="line detail">' + esc(e.detail) + '</span>' : '');
        }
        return '<div class="ev' + (e.head ? ' contest' : '') + '"><div class="side">' + side + '</div><div class="body">' + body + '</div></div>';
      }).join('');
      return '<section class="year">' + head + rows + '</section>';
    }).join('');
  }

  // 在学中の全国大会は第何回か
  function contestLines(Y) {
    return (COMMON.contests || []).map(function (c) {
      var a = Math.max(c.first, Y), b = gradYear(Y, state.extra) - 1;
      var line = { name: c.name, full: c.full, cls: '' };
      if (c.first > b) {
        line.cls = 'none';
        line.text = 'まだない';
      } else {
        var n1 = a - c.first + 1, n2 = b - c.first + 1;
        line.text = (n1 === n2) ? '第' + n1 + '回' : '第' + n1 + '〜' + n2 + '回';
      }
      return line;
    });
  }
  // 学校の大会記録（data/<school>.js の records）を年度の範囲で取り出す
  /* ---------- レジェンド（一桁期） ---------- */
  function legendOf(ki) {
    if (!isFinite(ki) || ki > 9 || ki < 1) return null;
    if (ki === 1) return { badge: '第1期生・創設期のレジェンド', line: '第1期生です。学校と同い年の、生きる歴史。' };
    return { badge: '一桁期のレジェンド', line: '一桁期です。頭が上がりません。' };
  }

  /* ---------- 比べる ---------- */
  function renderCompare(Y) {
    var s = school();
    var ps = partnerSchool();
    var cross = ps.id !== s.id;
    var out = $('compare-out');
    var pn = partnerName();
    var pinfo = partnerInfo();
    if (!pn || !pinfo || (state.pMode === 'ki' && state.pValue < 1)) {
      out.innerHTML = '<p class="hint">相手のことを入れると、何年先輩・後輩かを出します。</p>';
      $('p-hint').textContent = '';
      return;
    }
    var PY = pinfo.Y;
    var pActive = PY >= pn.from && (pn.to === null || PY <= pn.to);
    fillHint($('p-hint'), pinfo, pn, state.pMode, state.pExtra, function (altY) {
      state.pMode = 'entry'; state.pValue = altY;
      $('p-mode-entry').checked = true;
      applyPartnerInput(); render();
    });
    if (!pActive) {
      var actual = nameAt(pn.lineage, PY);
      out.innerHTML = '<p class="hint">' + esc(pn.name + 'に' + (state.pMode === 'ki' ? state.pValue + '期' : PY + '年入学') + 'はありません（' + pn.from + (pn.to === null ? '年以降' : '〜' + pn.to + '年') + '入学生が対象）。' +
        (actual ? PY + '年入学は' + actual.name + ' ' + kiFor(actual, PY, state.counting) + '期です。' : '')) + '</p>';
      return;
    }
    var pk = kiFor(pn, PY, state.counting);

    var you = selectedName();
    var yourL = you.lineage;
    var yourKi = (Y >= you.from && (you.to === null || Y <= you.to)) ? kiFor(you, Y, state.counting) : null;
    var diff = PY - Y; // マイナス: 相手が先輩
    var G = gradYear(Y, state.extra), PG = gradYear(PY, state.pExtra);
    // 在学が重なる年数（Y年度〜G-1年度 と PY年度〜PG-1年度）
    var overlap = Math.min(G, PG) - Math.max(Y, PY);
    var rel, relSub;
    if (diff === 0) { rel = '同期'; relSub = '同じ年に入学'; }
    else if (diff < 0) { rel = (-diff) + '年先輩'; relSub = '相手が先に入学'; }
    else { rel = diff + '年後輩'; relSub = 'あなたが先に入学'; }

    var facts = [];
    var ad = Math.abs(diff);
    if (diff === 0) {
      if (!cross) facts.push(G === PG ? '入学式も卒業式も同じ日です。' : '入学式は同じ日です。');
    } else if (overlap >= 1) {
      if (!state.extra && !state.pExtra) {
        if (diff < 0) facts.push('あなたが1年生のとき、相手は' + (1 - diff) + '年生でした（在学が' + overlap + '年重なっています）。');
        else facts.push('相手が1年生のとき、あなたは' + (1 + diff) + '年生でした（在学が' + overlap + '年重なっています）。');
      } else {
        facts.push('在学が' + overlap + '年重なっています。');
      }
    } else if (diff < 0 && PG === Y) {
      facts.push('相手が卒業した年の4月にあなたが入学。入れ違いです。');
    } else if (diff > 0 && G === PY) {
      facts.push('あなたが卒業した年の4月に相手が入学。入れ違いです。');
    }
    // 在学が重ならず入れ違いでもない場合は「○年後輩/先輩」だけで十分（卒業からの年数は出さない）
    if (cross) {
      facts.push(schoolShortAt(ps, ps.founded) + 'は' + ps.founded + '年開校、' + schoolShortAt(s, s.founded) + 'は' + s.founded + '年開校です。先輩・後輩は入学年で比べています。');
    }
    // あなたを相手の学科名で数えると何期か（同じ高専で、学科が違うときだけ）
    if (!cross && pn.lineage.id !== yourL.id) {
      var yk = Y - pn.countFrom + 1;
      var pnActiveAtY = Y >= pn.from && (pn.to === null || Y <= pn.to);
      if (yk >= 1) {
        facts.push('あなたは' + pn.name + 'でいうと' + yk + '期' + (pnActiveAtY ? '' : '（' + pn.name + 'は' + pn.to + '年入学の' + (pn.to - pn.countFrom + 1) + '期まで）') + '。');
      } else {
        facts.push('あなたが入学した' + Y + '年に、' + pn.name + 'はまだありません（' + pn.from + '年から）。');
      }
    }

    // 相手側にはレジェンド表示を出さない（自分のカードだけ）
    var lg = null;
    var yc = selectedCourse(), pc = partnerCourse();
    var html = '<div class="cmp-grid">' +
      '<div class="cmp-person you"><span class="who">あなた</span>' +
        '<p class="name">' + (cross ? esc(schoolShortAt(s, Y)) + ' ' : '') + esc(you.name) + (yourKi !== null ? ' <span class="ki"><span class="k">' + yourKi + '</span>期</span>' : '') + '</p>' +
        (yc ? '<span class="course">' + esc(yc.name) + '</span>' : '') +
        '<p class="meta">' + Y + '年（' + wareki(Y) + '）入学・' + G + '年卒業</p></div>' +
      '<div class="cmp-rel">' + esc(rel) + '<small>' + esc(relSub) + '</small></div>' +
      '<div class="cmp-person them' + (lg ? ' is-legend' : '') + '"><span class="who">相手' + (lg ? ' <span class="legend-badge">★ ' + esc(lg.badge) + '</span>' : '') + '</span>' +
        '<p class="name">' + (cross ? esc(schoolShortAt(ps, PY)) + ' ' : '') + esc(pn.name) + ' <span class="ki"><span class="k">' + pk + '</span>期</span></p>' +
        (pc ? '<span class="course">' + esc(pc.name) + '</span>' : '') +
        '<p class="meta">' + PY + '年（' + wareki(PY) + '）入学・' + PG + '年卒業</p></div>' +
    '</div>';
    if (lg) html += '<p class="cmp-legend-line">★ ' + esc(lg.line) + '</p>';
    html += '<ul class="cmp-facts">' + facts.map(function (f) { return '<li>' + nowrapNums(esc(f)) + '</li>'; }).join('') + '</ul>';
    out.innerHTML = html;
  }

  function renderHint(info) {
    fillHint($('value-hint'), info, selectedName(), state.mode, state.extra, function (altY) {
      state.mode = 'entry'; state.value = altY;
      $('mode-entry').checked = true;
      applyModeToInput(); render();
    });
  }
  // 入力欄の下の1行: 「→ 入学年、学科 n期」。候補が2つあるときは末尾に切り替えリンク
  function fillHint(hint, info, n, mode, extra, onAlt) {
    var Y = info.Y;
    var active = Y >= n.from && (n.to === null || Y <= n.to);
    var kiText = active ? n.name + kiFor(n, Y, state.counting) + '期' : 'この年に' + n.name + 'はありません';
    var t;
    if (mode === 'ki') t = '→ ' + Y + '年（' + wareki(Y) + '）4月入学、' + gradYear(Y, extra) + '年3月卒業';
    else if (mode === 'birth' || mode === 'age') t = '→ ' + Y + '年（' + wareki(Y) + '）4月入学、' + kiText;
    else t = '→ ' + kiText;
    // 「、」の切れ目でだけ折り返す
    hint.innerHTML = t.split('、').map(function (x) { return '<span class="nw">' + esc(x) + '</span>'; }).join('、');
    if (info.alt) {
      hint.appendChild(document.createTextNode('。' + info.alt.why + ' '));
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'linkbtn';
      var altActive = n.from <= info.alt.Y && (n.to === null || info.alt.Y <= n.to);
      b.textContent = info.alt.Y + '年入学' + (altActive ? '（' + kiFor(n, info.alt.Y, state.counting) + '期）' : '');
      b.addEventListener('click', function () { onAlt(info.alt.Y); });
      hint.appendChild(b);
    }
  }

  function hashFor(Y) {
    var n = selectedName();
    var active = Y >= n.from && (n.to === null || Y <= n.to);
    if (!active) return null;
    var parts = [state.school, n.slug];
    if (state.course) parts.push(state.course);
    parts.push(kiFor(n, Y, state.counting));
    if (state.extra) parts.push('r' + state.extra);
    return parts.join('-');
  }


  // URL の # 部分。空なら # を消す（既定の学校・入力なしのときは何も付けない）
  function setHash(h) {
    try {
      if (h) { if (location.hash !== '#' + h) history.replaceState(null, '', '#' + h); }
      else if (location.hash) history.replaceState(null, '', location.pathname + location.search);
    } catch (e) { /* ignore */ }
  }
  function render() {
    syncDeptOptions();
    var info = entryInfo();
    document.body.classList.toggle('no-input', !info);
    var s0 = school();
    applySchoolColors(s0);
    $('school-eyebrow').textContent = s0.name;
    document.title = '期ナビ ' + s0.short;
    renderSchoolCard(s0, !!info);
    if (!info) {
      $('value-hint').textContent = '数字を入れてください';
      $('summary').innerHTML = '';
      ['rows', 'rows-senior', 'rows-junior', 'timeline', 'events'].forEach(function (id) { $(id).innerHTML = ''; });
      $('contest-summary').hidden = true;
      $('compare-out').innerHTML = '<p class="hint">自分の情報を入れると比べられます。</p>';
      setHash(state.school === DEFAULT_SCHOOL ? '' : state.school);
      return;
    }
    var Y = info.Y;
    var s = school();
    // 同期: 同じ年に入学した学科だけ。自分の学科を先頭に
    var ownId = selectedName().lineage.id;
    var rows = s.lineages.map(function (L) { return rowFor(L, Y, state.counting); }).filter(Boolean);
    rows = rows.map(function (r, i) { r._i = i; return r; }).sort(function (a, b) {
      return (a.lineage.id === ownId ? 0 : 1) - (b.lineage.id === ownId ? 0 : 1) || a._i - b._i;
    });
    var sum = summaryFor(Y);
    applySchoolColors(s);
    $('school-eyebrow').textContent = s.name;
    document.title = '期ナビ ' + s.short;
    renderHint(info);
    renderSummary(Y, sum);
    renderRows(Y, rows);
    syncPartnerDeptOptions();
    renderCompare(Y);
    renderTimeline(Y);
    renderEvents(Y);
    setHash(hashFor(Y) || (state.school === DEFAULT_SCHOOL ? '' : state.school));
    var links = $('school-links');
    if (links) {
      links.hidden = !(s.links && s.links.length);
      links.innerHTML = s.short + 'のページ: ' + (s.links || []).map(function (l) {
        return '<a href="' + esc(l.url) + '" target="_blank" rel="noopener">' + esc(l.label) + '</a>';
      }).join('、');
    }
    $('source-list').innerHTML = '出典: ' + (s.sources || []).concat(COMMON.sources || []).map(function (src) {
      return '<a href="' + esc(src.url) + '" target="_blank" rel="noopener">' + esc(src.label) + '</a>';
    }).join('、');
  }

  /* ---------- イベント ---------- */
  function readValue() {
    var v = parseInt($('value').value, 10);
    if (isFinite(v)) state.value = v;
  }

  $('school').addEventListener('change', function () {
    var id = this.value, sel = this;
    ensureSchool(id, function (ok) {
      if (!ok) { sel.value = state.school; return; }
      // 高専を変えたら数字・早生まれ・留年は空にして入力を待つ（期も年齢も学校ごとに意味が変わる）。種類はそのまま
      state.school = id; state.slug = ''; state.course = '';
      state.value = NaN; state.month = 0; state.extra = 0;
      $('value').value = ''; $('month').value = '0'; $('extra').value = '0';
      buildDeptSelect(); applyModeToInput(); render();
    });
  });
  $('dept').addEventListener('change', function () {
    state.slug = this.value; state.course = ''; buildCourseSelect(); render();
  });
  $('course').addEventListener('change', function () { state.course = this.value; render(); });
  $('value').addEventListener('input', function () { readValue(); render(); });

  Array.prototype.forEach.call(document.querySelectorAll('input[name="mode"]'), function (el) {
    el.addEventListener('change', function () {
      if (!this.checked) return;
      // 入学年を保ったまま入力の種類を切り替える
      var Y = entryYear();
      state.mode = this.value;
      if (Y !== null) {
        if (state.mode === 'entry') state.value = Y;
        else if (state.mode === 'grad') state.value = gradYear(Y, state.extra);
        else if (state.mode === 'birth') { state.value = Y - 16; state.month = 0; }
        else if (state.mode === 'age') {
          // 誕生月不明の第一候補が Y になる年齢
          state.value = ageForEntry(Y);
          state.month = 0;
        }
        else {
          var n = selectedName();
          var ki = kiFor(n, Y, state.counting);
          state.value = ki >= 1 ? ki : 1;
        }
      }
      $('month').value = state.month ? String(state.month) : '0';
      applyModeToInput(); render();
    });
  });
  // 大タブ
  (function () {
    var bar = $('main-tabs');
    if (!bar) return;
    bar.addEventListener('click', function (ev) {
      var t = ev.target;
      while (t && t !== bar && !(t.dataset && t.dataset.panel)) t = t.parentNode;
      if (!t || t === bar) return;
      Array.prototype.forEach.call(bar.querySelectorAll('button'), function (b) {
        var on = b === t;
        b.classList.toggle('on', on);
        b.setAttribute('aria-selected', on ? 'true' : 'false');
        var panel = $(b.dataset.panel);
        if (panel) panel.hidden = !on;
      });
    });
  })();
  $('p-school').addEventListener('change', function () {
    var id = this.value, sel = this;
    ensureSchool(id, function (ok) {
      if (!ok) { sel.value = state.pSchool; return; }
      state.pSchool = id; state.pSlug = ''; state.pCourse = '';
      state.pValue = NaN; state.pMonth = 0; state.pExtra = 0;
      $('p-value').value = ''; $('p-month').value = '0'; $('p-extra').value = '0';
      buildPartnerDeptSelect(); applyPartnerInput(); render();
    });
  });
  $('p-dept').addEventListener('change', function () { state.pSlug = this.value; state.pCourse = ''; render(); });
  $('p-course').addEventListener('change', function () { state.pCourse = this.value; render(); });
  // クリア: 数字・早生まれ・留年を空にして入力を待つ。種類と学科はそのまま（欄の並びが変わらないように）
  $('clear').addEventListener('click', function () {
    state.value = NaN; state.month = 0; state.extra = 0;
    $('value').value = ''; $('month').value = '0'; $('extra').value = '0';
    render();
    $('value').focus();
  });
  $('p-clear').addEventListener('click', function () {
    state.pValue = NaN; state.pMonth = 0; state.pExtra = 0;
    $('p-value').value = ''; $('p-month').value = '0'; $('p-extra').value = '0';
    render();
    $('p-value').focus();
  });
  $('p-value').addEventListener('input', function () { var v = parseInt(this.value, 10); state.pValue = isFinite(v) ? v : NaN; render(); });
  $('p-month').addEventListener('change', function () { state.pMonth = readBorn(this.value); render(); });
  Array.prototype.forEach.call(document.querySelectorAll('input[name="p-mode"]'), function (el) {
    el.addEventListener('change', function () {
      if (!this.checked) return;
      // 相手の入学年を保ったまま入力の種類を切り替える
      var info = partnerInfo();
      var PY = info ? info.Y : null;
      state.pMode = this.value;
      if (PY !== null) {
        if (state.pMode === 'entry') state.pValue = PY;
        else if (state.pMode === 'grad') state.pValue = gradYear(PY, state.pExtra);
        else if (state.pMode === 'birth') { state.pValue = PY - 16; state.pMonth = 0; }
        else if (state.pMode === 'age') { state.pValue = ageForEntry(PY); state.pMonth = 0; }
        else { var k = kiFor(partnerName(), PY, state.counting); state.pValue = k >= 1 ? k : 1; }
      }
      $('p-month').value = state.pMonth ? String(state.pMonth) : '0';
      applyPartnerInput(); render();
    });
  });
  $('month').addEventListener('change', function () { state.month = readBorn(this.value); render(); });
  // 留年: 卒業年モードのときは入力した卒業年を保つ（入学年がずれる）。ほかのモードは入学年を保つ（卒業年がずれる）
  $('extra').addEventListener('change', function () { state.extra = readExtra(this.value); applyModeToInput(); render(); });
  $('p-extra').addEventListener('change', function () { state.pExtra = readExtra(this.value); applyPartnerInput(); render(); });


  /* ---------- 初期化 ---------- */
  function readHash() {
    var h = (location.hash || '').replace(/^#/, '');
    // #tomakomai だけなら、その高専を選んだ空の入力画面
    if (/^[a-z]+$/.test(h) && SCHOOLS[h]) { state.school = h; state.slug = ''; state.course = ''; return; }
    var m = /^([a-z]+)-([a-z]+)(?:-([a-z]+))?-(\d+)(?:-r(\d))?(?:-(t))?$/.exec(h);
    if (!m) return;
    if (!SCHOOLS[m[1]]) return;
    var s = prepare(SCHOOLS[m[1]]);
    if (!s.bySlug[m[2]]) return;
    state.school = m[1];
    state.slug = m[2];
    state.course = m[3] || '';
    state.mode = 'ki';
    state.value = parseInt(m[4], 10);
    state.extra = readExtra(m[5]);
  }

  function init() {
    // #<school>-… で開かれたら、その学校のデータを先に読む
    var m = /^#([a-z]+)(?:-|$)/.exec(location.hash || '');
    var want = (m && LIST_BY_ID[m[1]]) ? m[1] : state.school;
    ensureSchool(want, function () { initWith(); });
  }
  function initWith() {
    readHash();
    buildSchoolSelect();
    buildDeptSelect();
    buildMonthSelect();
    buildExtraSelect();
    $('mode-' + state.mode).checked = true;
    $('p-mode-' + state.pMode).checked = true;
    applyModeToInput();
    applyPartnerInput();
    render();
  }
  init();
})();
