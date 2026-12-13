/* =========================================================================
   page.js — どうぶつの ページ（#/a/<id>）

   ■ なにを する ページか
     図書室の ずかんの かわりに 読む、1しゅぶんの ページ。
     「どうぶつの 赤ちゃん」の さいごの 学習で、子どもは この ページを 読んで、
     生まれた ときの ようすや 大きく なって いく ようすが 書いて ある ところを
     じぶんで 見つけ、ワークシートや ノートに 書きぬく。

   ■ わざと しない こと
     ・文に 観点（大きさ・目や 耳・おかあさんに にて いるか・うごき・おちち・
       じぶんで たべる）の ラベルや 色を つけて 出す こと。観点ごとの 表。
       zukan-data.js の k は、材料が そろって いるかの 検査（tools/check-zukan.mjs）に
       だけ つかう。画面では つかわない。
     ・線を ひいた 文を メモに あつめる こと、まとめの 書きだしの 型。

   ■ 文に 線を ひく
     教科書に 線を ひく のと おなじ ように、子どもが ペンを えらんで 文を なぞると、
     その ところに 線が ひける。どこに ひくかは 子どもが きめる（先生が
     「生まれた ときの ようすは あか」の ように きめて つかっても よい）。
     アプリは「あって いる」とも「ちがう」とも 言わない。線は 画面に のこる だけ。
       あかの ペン … あかい ふとい 線
       あおの ペン … あおい 2本の 線（色が 見わけにくい 子でも かたちで わかる）
       けしゴム   … なぞった ところを けす。1かい おすと、そこに つながった 線を けす
     ペンを えらんで いる あいだは、文の 上で ゆびを うごかしても 画面は うごかない。

   ■ 線の ほぞん
     ab.sen.<id> = { <文の かぎ>: "..rrrr...bb.." }
     文の かぎは 見出しの まとまりの 文字から 作り、1もじに 1つ（ふりがなの ついた
     ことばは まとめて 1つ）、'.' か 'r' か 'b' を ならべる。文を 書きかえると
     その 線は 消える（ちがう ところに 線が うつって しまう より よい）。
   ========================================================================= */
(function () {
  'use strict';

  var A = null;            /* app.js が 用意する 道具（window.abApp） */
  var S = null;            /* いま ひらいて いる ページ */
  var bound = false;

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  function dataOf(id) {
    var all = window.zukanData || {};
    return Object.prototype.hasOwnProperty.call(all, id) ? all[id] : null;
  }

  function esc(s) { return A.esc(s); }

  /* ------------------------------------------------------------------
     写真の 出典（photo-credits.js）
     ライセンスの きまりで 出す。写真の 下には 撮影者と ライセンスだけを 小さく、
     ファイル名・元の ページ・かえた ところは「おとなの かたへ」に まとめる。
     ------------------------------------------------------------------ */
  var STAGE_NAME = {
    umare: '<ruby>生<rt>う</rt></ruby>まれた ばかり',
    sodachi: '<ruby>大<rt>おお</rt></ruby>きく なって きた ころ',
    otona: 'おとな'
  };

  function licenseLink(c) {
    return c.licenseUrl
      ? '<a href="' + esc(c.licenseUrl) + '" target="_blank" rel="noopener noreferrer">' + esc(c.license) + '</a>'
      : esc(c.license);
  }

  function creditShort(c) {
    if (!c) { return ''; }
    return '📷 <a href="' + esc(c.source) + '" target="_blank" rel="noopener noreferrer">' + esc(c.author || 'Wikimedia Commons') + '</a>' +
      '（' + licenseLink(c) + '）';
  }

  function creditFull(a) {
    var list = A.photosOf(a);
    if (!list.length) { return ''; }
    return '<h4>写真の 出典</h4><ul class="otona__photos">' + list.map(function (c) {
      return '<li>' + (list.length > 1 ? '<b>' + (STAGE_NAME[c.stage] || '') + '</b>：' : '') +
        '<a href="' + esc(c.source) + '" target="_blank" rel="noopener noreferrer">' + esc(c.title) + '</a>' +
        '／撮影：' + esc(c.author || '') + '／' + licenseLink(c) + '（Wikimedia Commons）' +
        (c.changes ? '<br>かえた ところ：' + esc(c.changes) : '') + '</li>';
    }).join('') + '</ul>';
  }

  /* 写真と、時期を えらぶ ボタン。はじめは いちばん はやい 時期（ふつうは 生まれた ばかり）を 出す。 */
  function badgeText(c) {
    if (!c) { return ''; }
    return (STAGE_NAME[c.stage] || '') + (c.age ? '<span class="photo__age">（' + c.age + '）</span>' : '');
  }

  function photoHTML(a) {
    var list = A.photosOf(a);
    var c = list[0] || null;
    var src = c && c.file ? c.file : A.photoOf(a);
    var alt = c && c.alt ? c.alt : A.bare(a.name) + 'の 赤ちゃんの しゃしん';
    var tabs = list.length > 1
      ? '<div class="stages" role="group" aria-label="しゃしんの 時期">' + list.map(function (p, i) {
        return '<button type="button" class="stage js-stage" data-i="' + i + '" aria-pressed="' + (i === 0) + '">' +
          '<span class="stage__no" aria-hidden="true">' + (i + 1) + '</span>' +
          '<span class="stage__name">' + (STAGE_NAME[p.stage] || '') + '</span></button>';
      }).join('') + '</div>'
      : '';
    return '<figure class="photo">' +
      '<div class="photo__frame"><img class="js-photo" src="' + esc(src) + '" width="800" height="600" alt="' + esc(alt) + '" decoding="async">' +
      (list.length > 1 ? '<p class="photo__badge js-badge">' + badgeText(c) + '</p>' : '') + '</div>' +
      tabs +
      '<figcaption class="credit js-credit">' + creditShort(c) + '</figcaption>' +
      '</figure>';
  }

  function showStage(i) {
    if (!S) { return; }
    var c = A.photosOf(S.a)[i];
    if (!c) { return; }
    var img = $('.js-photo', S.el);
    if (img) { img.src = c.file; img.alt = c.alt || ''; }
    var badge = $('.js-badge', S.el);
    if (badge) { badge.innerHTML = badgeText(c); }
    var cr = $('.js-credit', S.el);
    if (cr) { cr.innerHTML = creditShort(c); }
    $$('.js-stage', S.el).forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-i') === String(i)));
    });
  }

  /* ------------------------------------------------------------------
     線を ひく — 文を 1もじずつに わける
     ------------------------------------------------------------------ */
  var HINT = {
    none: 'ペンを えらんで、<ruby>文<rt>ぶん</rt></ruby>を なぞります。',
    r: 'あかの ペン。<ruby>文<rt>ぶん</rt></ruby>を なぞります。',
    b: 'あおの ペン。<ruby>文<rt>ぶん</rt></ruby>を なぞります。',
    e: 'けしたい <ruby>線<rt>せん</rt></ruby>を なぞるか、おします。',
    clear: 'もう いちど おすと、ぜんぶ きえます。'
  };

  /* <ruby>…</ruby> は まとめて 1つ、ほかは 1もじずつ */
  var TOKEN = /<ruby>[\s\S]*?<\/ruby>|<[^>]+>|&[#a-zA-Z0-9]+;|[\uD800-\uDBFF][\uDC00-\uDFFF]|[\s\S]/g;

  function paraSource(pg) {
    return pg.s.map(function (s) { return s.t; }).join(' ');
  }

  function tokensOf(html) {
    return String(html).match(TOKEN) || [];
  }

  function isMarkable(tok) {
    return tok.charAt(0) !== '<' || tok.indexOf('<ruby>') === 0;
  }

  function countOf(html) {
    return tokensOf(html).filter(isMarkable).length;
  }

  function pkey(html) {
    var s = A.bare(html), h = 5381, i;
    for (i = 0; i < s.length; i++) { h = ((h << 5) + h + s.charCodeAt(i)) | 0; }
    return (h >>> 0).toString(36);
  }

  function blank(n) {
    var a = [], i;
    for (i = 0; i < n; i++) { a.push('.'); }
    return a;
  }

  function loadSen(d) {
    var saved = A.store.get('sen.' + S.a.id, {}), out = [];
    if (!saved || typeof saved !== 'object' || Array.isArray(saved)) { saved = {}; }
    d.pages.forEach(function (pg) {
      var html = paraSource(pg), n = countOf(html), m = saved[pkey(html)];
      out.push(typeof m === 'string' && m.length === n && /^[.rb]*$/.test(m) ? m.split('') : blank(n));
    });
    return out;
  }

  function saveSen() {
    if (!S) { return; }
    var o = {}, any = false;
    S.d.pages.forEach(function (pg, i) {
      var m = S.sen[i].join('');
      if (/[rb]/.test(m)) { o[pkey(paraSource(pg))] = m; any = true; }
    });
    if (any) { A.store.set('sen.' + S.a.id, o); }
    else { A.store.remove('sen.' + S.a.id); }
  }

  /* おなじ ペンが つづく ところは 1つの <span class="sen"> に まとめる
     （1もじずつ 線を かくと、もじの さかいめに すきまが 見える） */
  function paraBody(pi) {
    var marks = S.sen[pi], n = 0, open = '', out = '';
    tokensOf(paraSource(S.d.pages[pi])).forEach(function (tok) {
      if (isMarkable(tok)) {
        var i = n++, k = marks[i] === 'r' || marks[i] === 'b' ? marks[i] : '';
        if (k !== open) {
          if (open) { out += '</span>'; }
          if (k) { out += '<span class="sen is-' + k + '">'; }
          open = k;
        }
        out += '<span class="ch" data-i="' + i + '">' + tok + '</span>';
      } else {
        out += tok;
      }
    });
    return out + (open ? '</span>' : '');
  }

  function penbarHTML() {
    function tool(k, label) {
      return '<button type="button" class="pen js-pen pen--' + k + '" data-tool="' + k + '" aria-pressed="false">' +
        '<span class="pen__sample" aria-hidden="true"></span>' +
        '<span class="pen__name">' + label + '</span></button>';
    }
    return '<div class="penbar" role="group" aria-labelledby="penbar-h">' +
      '<p class="penbar__h"><b id="penbar-h"><span aria-hidden="true">✏️</span> <ruby>線<rt>せん</rt></ruby>を ひく</b>' +
      '<span class="penbar__hint" id="penbar-hint" aria-live="polite">' + HINT.none + '</span></p>' +
      '<div class="penbar__tools">' +
      tool('r', 'あか') +
      tool('b', 'あお') +
      tool('e', 'けしゴム') +
      '<button type="button" class="pen pen--undo js-undo" disabled><span class="pen__name">↩ もどす</span></button>' +
      '<button type="button" class="pen pen--clear js-clear" data-label="ぜんぶ けす"><span class="pen__name">ぜんぶ けす</span></button>' +
      '</div>' +
      '</div>';
  }

  /* ------------------------------------------------------------------
     ページの 中身
     ------------------------------------------------------------------ */
  function audioBtn(label) {
    var html = '🔊 よむ';
    return '<button type="button" class="btn btn--audio js-say" data-label="' + html + '" ' +
      'aria-label="「' + esc(label) + '」を こえで きく">' + html + '</button>';
  }

  function secHTML(pg, pi) {
    return '<section class="sec">' +
      '<div class="sec__head">' +
      '<h3 class="sec__h js-h">' + pg.h + '</h3>' +
      audioBtn(A.bare(pg.h)) +
      '</div>' +
      '<p class="sec__p js-p" data-pi="' + pi + '">' + paraBody(pi) + '</p>' +
      '</section>';
  }

  function kazuHTML(d) {
    if (!d.kazu || !d.kazu.length) { return ''; }
    return '<section class="kazu">' +
      '<h3 class="kazu__h">🔢 かずで <ruby>見<rt>み</rt></ruby>る</h3>' +
      '<dl class="kazu__dl">' + d.kazu.map(function (kz) {
        return '<div class="kazu__row"><dt>' + kz.l + '</dt><dd>' + kz.v + '</dd></div>';
      }).join('') + '</dl>' +
      '<p class="kazu__note"><a href="#/kurabe">⚖️ ほかの どうぶつと おもさくらべ</a></p>' +
      '</section>';
  }

  function turnHTML(a) {
    var B = A.book, prev = B.prev(a.id), next = B.next(a.id);
    function link(x, cls, dir) {
      return '<a class="turn__a ' + cls + '" href="#/a/' + x.id + '" data-chap="' + x.chapter + '">' +
        '<span class="turn__dir">' + dir + '</span>' +
        '<span class="turn__name"><span class="turn__no">' + B.pageOf(x.id) + '</span>' + x.name + '</span></a>';
    }
    return '<nav class="turn" aria-label="ページを めくる">' +
      (prev ? link(prev, 'turn__a--prev', '← まえの ページ') : '<span></span>') +
      (next ? link(next, 'turn__a--next', 'つぎの ページ →') : '<span></span>') +
      '</nav>';
  }

  function otonaHTML(a, d) {
    var src = (d.src && d.src.length) ? '<h4>この ページを 書く ために しらべた 資料</h4><ul class="otona__src">' +
      d.src.map(function (s) {
        return '<li><a href="' + esc(s.u) + '" target="_blank" rel="noopener noreferrer">' + esc(s.n) + '</a></li>';
      }).join('') + '</ul>' : '';
    return '<details class="otona otona--page">' +
      '<summary>おとなの かたへ（しらべた 資料・写真の 出典）</summary>' +
      '<div class="otona__body">' +
      (a.full && a.full !== a.name ? '<p>この ページの どうぶつ：' + esc(a.full) + '</p>' : '') +
      src +
      '<p>数は「やく」「くらい」の めやすです。おなじ しゅるいでも、1頭ずつ ちがいます。' +
      '本や 資料に よって 数が ちがう ことも あります。</p>' +
      creditFull(a) +
      '</div></details>';
  }

  function pageHTML(a, d) {
    var chap = A.chapMap[a.chapter] || { icon: '', name: '' };
    var no = A.book.pageOf(a.id);
    var full = a.full && a.full !== a.name && a.full.indexOf(a.name) < 0 &&
      a.full.replace(/[ァ-ヶ]/g, function (ch) { return String.fromCharCode(ch.charCodeAt(0) - 0x60); }).indexOf(a.kana) < 0
      ? '<span class="page__full">（' + esc(a.full) + '）</span>' : '';

    return '<article class="page" data-chap="' + a.chapter + '">' +

      '<header class="page__head">' +
      '<div class="page__band">' +
      '<span class="page__chap"><span class="page__chap-ico" aria-hidden="true">' + chap.icon + '</span>' + chap.name + '</span>' +
      '<span class="page__no">' + no + '<small>ページ</small></span>' +
      '</div>' +
      '<div class="page__title">' +
      '<h2 class="page__name">' + a.name + full + '</h2>' +
      '<p class="page__catch">' + d.catch + '</p>' +
      '</div>' +
      '</header>' +

      '<div class="page__body">' +

      '<div class="page__fig">' +
      photoHTML(a) +
      kazuHTML(d) +
      '</div>' +

      '<div class="page__text">' +
      penbarHTML() +
      d.pages.map(secHTML).join('') +
      '</div>' +

      '</div>' +

      turnHTML(a) +
      otonaHTML(a, d) +
      '</article>';
  }

  /* ------------------------------------------------------------------
     こえで きく（見出しと 文だけ。ボタンの 文字は 読まない）
     ------------------------------------------------------------------ */
  function speakSection(btn) {
    var sec = btn.closest('.sec');
    if (!sec) { return; }
    var box = document.createElement('div');
    box.appendChild($('.js-h', sec).cloneNode(true));
    box.appendChild(document.createTextNode('。'));
    box.appendChild($('.js-p', sec).cloneNode(true));
    A.speak(btn, box);
  }

  /* ------------------------------------------------------------------
     線を ひく — ペンを えらぶ・なぞる・けす・もどす
     ------------------------------------------------------------------ */
  function setHint(k) {
    var h = $('#penbar-hint');
    if (h) { h.innerHTML = HINT[k] || HINT.none; }
  }

  function setTool(k) {
    if (!S) { return; }
    S.tool = (k && S.tool !== k) ? k : null;
    $$('.js-pen', S.el).forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-tool') === S.tool));
    });
    var page = $('.page', S.el);
    if (page) {
      page.classList.toggle('is-pen', !!S.tool);
      page.setAttribute('data-tool', S.tool || '');
    }
    disarmClear();
    setHint(S.tool || 'none');
  }

  function paint(pi) {
    var p = $('.js-p[data-pi="' + pi + '"]', S.el);
    if (p) { p.innerHTML = paraBody(pi); }
  }

  function syncUndo() {
    var b = $('.js-undo', S.el);
    if (b) { b.disabled = !S.undo.length; }
  }

  /* ゆびの ところに ある 1もじ。ゆびは 文字より すこし 下に ずれやすいので、上も さがす */
  function hitAt(p, x, y) {
    var dy = [0, -8, 8, -16], i, el;
    for (i = 0; i < dy.length; i++) {
      el = document.elementFromPoint(x, y + dy[i]);
      el = el && el.closest && el.closest('.ch');
      if (el && p.contains(el)) { return +el.getAttribute('data-i'); }
    }
    return -1;
  }

  function strokeApply() {
    var st = S.stroke, a = Math.min(st.from, st.to), b = Math.max(st.from, st.to), i;
    var m = st.before.slice(), v = st.tool === 'e' ? '.' : st.tool;
    for (i = a; i <= b; i++) { m[i] = v; }
    S.sen[st.pi] = m;
    paint(st.pi);
  }

  function eraseRun(pi, i) {
    var m = S.sen[pi].slice(), k = m[i], a = i, b = i;
    if (k !== 'r' && k !== 'b') { return false; }
    while (a > 0 && m[a - 1] === k) { a--; }
    while (b < m.length - 1 && m[b + 1] === k) { b++; }
    for (; a <= b; a++) { m[a] = '.'; }
    S.sen[pi] = m;
    paint(pi);
    return true;
  }

  function same(a, b) { return a.join('') === b.join(''); }

  function onDown(e) {
    if (!S || !S.tool || S.stroke || e.isPrimary === false) { return; }
    if (e.pointerType === 'mouse' && e.button !== 0) { return; }
    var p = e.target.closest && e.target.closest('.js-p');
    if (!p || !S.el.contains(p)) { return; }
    var i = hitAt(p, e.clientX, e.clientY);
    if (i < 0) { return; }
    e.preventDefault();
    var pi = +p.getAttribute('data-pi');
    S.stroke = { id: e.pointerId, p: p, pi: pi, from: i, to: i, moved: false, tool: S.tool, before: S.sen[pi].slice() };
    try { p.setPointerCapture(e.pointerId); } catch (err) { /* なくても うごく */ }
    if (S.tool !== 'e') { strokeApply(); }
  }

  function onMove(e) {
    var st = S && S.stroke;
    if (!st || e.pointerId !== st.id) { return; }
    e.preventDefault();
    var i = hitAt(st.p, e.clientX, e.clientY);
    if (i < 0 || i === st.to) { return; }
    st.to = i;
    st.moved = true;
    strokeApply();
  }

  function onUp(e) {
    var st = S && S.stroke;
    if (!st || e.pointerId !== st.id) { return; }
    S.stroke = null;
    if (st.tool === 'e' && !st.moved) { eraseRun(st.pi, st.from); }
    if (!same(st.before, S.sen[st.pi])) {
      S.undo.push([{ pi: st.pi, before: st.before }]);
      if (S.undo.length > 50) { S.undo.shift(); }
      saveSen();
      syncUndo();
    }
  }

  function onCancel(e) {
    var st = S && S.stroke;
    if (!st || e.pointerId !== st.id) { return; }
    S.stroke = null;
    S.sen[st.pi] = st.before;
    paint(st.pi);
  }

  function undo() {
    var u = S.undo.pop();
    if (!u) { return; }
    u.forEach(function (x) { S.sen[x.pi] = x.before; paint(x.pi); });
    saveSen();
    syncUndo();
  }

  /* ぜんぶ けす は 2かい おす（まちがえて おしても すぐには きえない） */
  function disarmClear() {
    if (!S) { return; }
    clearTimeout(S.clearTimer);
    S.clearArmed = false;
    var b = $('.js-clear', S.el);
    if (b) { b.classList.remove('is-armed'); $('.pen__name', b).textContent = b.getAttribute('data-label'); }
  }

  function clearAll(btn) {
    if (!S.clearArmed) {
      S.clearArmed = true;
      btn.classList.add('is-armed');
      $('.pen__name', btn).textContent = 'ほんとうに けす？';
      setHint('clear');
      S.clearTimer = setTimeout(function () { disarmClear(); setHint(S && S.tool || 'none'); }, 4000);
      return;
    }
    disarmClear();
    var step = [];
    S.sen.forEach(function (m, pi) {
      if (/[rb]/.test(m.join(''))) {
        step.push({ pi: pi, before: m.slice() });
        S.sen[pi] = blank(m.length);
        paint(pi);
      }
    });
    if (step.length) { S.undo.push(step); saveSen(); syncUndo(); }
    setHint(S.tool || 'none');
  }

  /* ------------------------------------------------------------------
     うけつけ
     ------------------------------------------------------------------ */
  function bind(el) {
    if (bound) { return; }
    bound = true;

    el.addEventListener('click', function (e) {
      if (!S) { return; }
      var b;
      if ((b = e.target.closest('.js-stage'))) { showStage(Number(b.getAttribute('data-i'))); return; }
      if ((b = e.target.closest('.js-say'))) { speakSection(b); return; }
      if ((b = e.target.closest('.js-pen'))) { setTool(b.getAttribute('data-tool')); return; }
      if ((b = e.target.closest('.js-undo'))) { undo(); return; }
      if ((b = e.target.closest('.js-clear'))) { clearAll(b); }
    });

    el.addEventListener('pointerdown', onDown);
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerup', onUp);
    el.addEventListener('pointercancel', onCancel);
    el.addEventListener('lostpointercapture', onUp);

    document.addEventListener('keydown', function (e) {
      if (S && e.key === 'Escape' && S.tool) { setTool(null); }
    });
  }

  function mount(a, el) {
    A = window.abApp;
    var d = dataOf(a.id);
    if (!d) { return false; }
    unmount();
    S = { a: a, d: d, el: el, tool: null, stroke: null, undo: [], clearArmed: false, clearTimer: 0 };
    S.sen = loadSen(d);
    el.innerHTML = pageHTML(a, d);
    bind(el);
    return true;
  }

  function unmount() {
    if (!S) { return; }
    clearTimeout(S.clearTimer);
    saveSen();
    S = null;
  }

  window.abPage = {
    has: function (id) { return !!dataOf(id); },
    mount: mount,
    unmount: unmount,
    flush: saveSen
  };
})();
