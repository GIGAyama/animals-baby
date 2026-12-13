/* =========================================================================
   app.js — どうぶつの赤ちゃんずかん の がめんの きりかえ

   ■ ページ（ハッシュ）
     #/            ひょうし と もくじ（すむ ところ ＝ しょう ごとに ならぶ）
     #/a/<id>      どうぶつの ページ（中身は js/page.js）
     #/sakuin      さくいん（名まえの あいうえお じゅん）
     #/kurabe      おもさくらべ（生まれた ときの おもさを、みぢかな ものと ならべる）
     #/mikata      ずかんの 見かた

   ■ この ずかんで しない こと（じどう車ずかん と おなじ かんがえ）
     ・教科書の 観点（大きさ・目や 耳・おかあさんに にて いるか・うごき・
       おちち・じぶんで たべる）ごとの 表や 見出しを 出す こと
     ・観点の じゅんに ならべた 教科書の 型の 文を 出す こと
     ・線を ひいた 文を メモに あつめて、まとめの 型に ならべる こと
     子どもが アプリを そうさして 書きうつす だけで まとめが できて しまう。
     本物の ずかんと おなじに、読んで、見つけて、じぶんで 書く。

   ■ ページばんごう
     animalChapters の じゅん → その 中は animalsData の じゅん で 1〜30。
     もくじ・さくいん・どうぶつの ページで おなじ 数を 出す。

   ■ ほぞん（この 端末の localStorage だけ。名まえなどは ほぞんしない）
     ab.shiori  … しおりを はさんだ どうぶつの id
     ab.filter  … もくじで さいごに えらんだ しょう
     ab.sen.<id> … 文に ひいた 線（js/page.js）
   ========================================================================= */
(function () {
  'use strict';

  var animals = window.animalsData || [];
  var chaps = window.animalChapters || [];
  var chapMap = {};
  chaps.forEach(function (c) { chapMap[c.id] = c; });

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  var views = {
    mokuji: $('#view-mokuji'),
    page: $('#view-page'),
    sakuin: $('#view-sakuin'),
    kurabe: $('#view-kurabe'),
    mikata: $('#view-mikata')
  };
  var elTopbar = $('#topbar');
  var elWhere = $('#topbar-where');
  var btnShiori = $('#btn-shiori');

  var TITLE = 'どうぶつの赤ちゃんずかん';

  /* ------------------------------------------------------------------
     ほぞん（学校の たんまつで ブロックされて いても うごくように）
     ------------------------------------------------------------------ */
  var store = {
    get: function (k, def) {
      try {
        var v = window.localStorage.getItem('ab.' + k);
        return v === null ? def : JSON.parse(v);
      } catch (e) { return def; }
    },
    set: function (k, v) {
      try { window.localStorage.setItem('ab.' + k, JSON.stringify(v)); return true; }
      catch (e) { return false; }
    },
    remove: function (k) {
      try { window.localStorage.removeItem('ab.' + k); } catch (e) { /* なにも しない */ }
    }
  };

  function shioriList() {
    var s = store.get('shiori', []);
    return Array.isArray(s) ? s : [];
  }
  function isShiori(id) { return shioriList().indexOf(id) >= 0; }
  function toggleShiori(id) {
    var s = shioriList(), i = s.indexOf(id);
    if (i >= 0) { s.splice(i, 1); } else { s.push(id); }
    store.set('shiori', s);
    return i < 0;
  }

  /* ------------------------------------------------------------------
     ちいさな 道具
     ------------------------------------------------------------------ */
  function plain(html) {
    var d = document.createElement('div');
    d.innerHTML = html;
    return d.textContent.replace(/\s+/g, ' ').trim();
  }

  /* ふりがなを のぞいた 文字（title や alt に つかう） */
  function bare(html) {
    return plain(String(html).replace(/<rt>[\s\S]*?<\/rt>/g, ''));
  }

  function esc(t) {
    return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  /* <ruby>漢字<rt>よみ</rt></ruby> → よみ に して から 読み上げる */
  function readingOf(el) {
    var clone = el.cloneNode(true);
    $$('ruby', clone).forEach(function (ruby) {
      var rt = ruby.querySelector('rt');
      if (rt) { ruby.parentNode.replaceChild(document.createTextNode(rt.textContent.trim()), ruby); }
    });
    return clone.textContent.replace(/\s+/g, ' ').trim();
  }

  function animalById(id) {
    for (var i = 0; i < animals.length; i++) { if (animals[i].id === id) { return animals[i]; } }
    return null;
  }

  /* 写真は 3つの 時期（生まれた ばかり・大きく なって きた ころ・おとな）。
     photo-credits.js の 1しゅ ぶんは 配列。main: true の 1まいを、もくじの カードなどに つかう。 */
  var STAGES = ['umare', 'sodachi', 'otona'];
  function photosOf(a) {
    var c = window.photoCredits && window.photoCredits[a.id];
    if (!c) { return []; }
    var list = Array.isArray(c) ? c.slice() : [c];
    return list.sort(function (x, y) { return STAGES.indexOf(x.stage) - STAGES.indexOf(y.stage); });
  }
  function mainPhoto(a) {
    var list = photosOf(a);
    for (var i = 0; i < list.length; i++) { if (list[i].main) { return list[i]; } }
    return list[0] || null;
  }
  function photoOf(a) {
    var m = mainPhoto(a);
    return m && m.file ? m.file : 'assets/' + a.id + '.webp';
  }

  /* ------------------------------------------------------------------
     ページばんごう
     ------------------------------------------------------------------ */
  var bookList = [];
  chaps.forEach(function (c) {
    animals.forEach(function (a) { if (a.chapter === c.id) { bookList.push(a); } });
  });
  animals.forEach(function (a) { if (bookList.indexOf(a) < 0) { bookList.push(a); } });
  var pageNo = {};
  bookList.forEach(function (a, i) { pageNo[a.id] = i + 1; });

  var book = {
    list: bookList,
    pageOf: function (id) { return pageNo[id] || 0; },
    prev: function (id) { return bookList[(pageNo[id] || 0) - 2] || null; },
    next: function (id) { return pageNo[id] ? (bookList[pageNo[id]] || null) : null; },
    range: function (chapId) {
      var first = 0, last = 0;
      bookList.forEach(function (a, i) {
        if (a.chapter !== chapId) { return; }
        if (!first) { first = i + 1; }
        last = i + 1;
      });
      return { first: first, last: last };
    }
  };

  function rangeText(chapId) {
    var r = book.range(chapId);
    return r.first === r.last ? r.first + 'ページ' : r.first + '〜' + r.last + 'ページ';
  }

  function imgHTML(a, cls, lazy) {
    return '<img class="' + (cls || '') + '" src="' + esc(photoOf(a)) + '" width="800" height="600" alt=""' +
      (lazy ? ' loading="lazy"' : '') + ' decoding="async">';
  }

  /* ------------------------------------------------------------------
     こえで きく
     ------------------------------------------------------------------ */
  var playing = null;

  function stopSpeech() {
    if (window.speechSynthesis) { window.speechSynthesis.cancel(); }
    if (playing) {
      playing.classList.remove('is-playing');
      playing.innerHTML = playing.getAttribute('data-label');
      playing = null;
    }
  }

  function speak(btn, target) {
    if (btn === playing) { stopSpeech(); return; }
    stopSpeech();
    if (!window.speechSynthesis || !window.SpeechSynthesisUtterance || !target) { return; }

    var u = new window.SpeechSynthesisUtterance(readingOf(target));
    u.lang = 'ja-JP';
    u.rate = 0.8;    /* 1年生が ついて いける はやさ */
    u.pitch = 1.1;

    var done = function () {
      btn.classList.remove('is-playing');
      btn.innerHTML = btn.getAttribute('data-label');
      if (playing === btn) { playing = null; }
    };
    u.onstart = function () {
      btn.classList.add('is-playing');
      btn.innerHTML = '⏹️ とめる';
      playing = btn;
    };
    u.onend = done;
    u.onerror = done;
    window.speechSynthesis.speak(u);
  }

  /* page.js に わたす 道具 */
  window.abApp = {
    store: store, book: book, chapMap: chapMap, esc: esc, bare: bare,
    speak: speak, stopSpeech: stopSpeech, photoOf: photoOf, photosOf: photosOf, mainPhoto: mainPhoto
  };

  /* ==================================================================
     もくじ
     ================================================================== */
  var filter = store.get('filter', 'all');
  if (filter !== 'all' && filter !== 'shiori' && !chapMap[filter]) { filter = 'all'; }

  var lastId = null;       /* さっき 見て いた どうぶつ（もくじに もどった ときに わくを つける） */
  var lastListY = 0;       /* もくじで どこまで スクロールして いたか */

  function tabHTML(id, icon, name, sub, attrs) {
    var on = filter === id;
    return '<button type="button" class="tab' + (on ? ' is-active' : '') + '" data-filter="' + id + '"' +
      (attrs || '') + ' aria-pressed="' + on + '">' +
      '<span class="tab__icon" aria-hidden="true">' + icon + '</span>' +
      '<span class="tab__text"><span class="tab__name">' + name + '</span>' +
      '<span class="tab__pages">' + sub + '</span></span></button>';
  }

  function renderTabs() {
    var n = shioriList().filter(function (id) { return !!animalById(id); }).length;
    var html = tabHTML('all', '📚', 'ぜんぶ', '1〜' + bookList.length + 'ページ');
    chaps.forEach(function (c) {
      html += tabHTML(c.id, c.icon, c.short, rangeText(c.id), ' data-chap="' + c.id + '"');
    });
    html += tabHTML('shiori', '🔖', 'しおり', n ? n + 'ページ' : 'まだ ない', ' data-chap="shiori"');
    $('#tabs').innerHTML = html;
  }

  function cardHTML(a) {
    var no = book.pageOf(a.id);
    var on = isShiori(a.id);
    return '<a class="card' + (a.id === lastId ? ' is-last' : '') + '" href="#/a/' + a.id + '" ' +
      'data-chap="' + a.chapter + '" data-id="' + a.id + '" ' +
      'aria-label="' + esc(a.kana) + '、' + no + 'ページ' + (on ? '、しおり' : '') + '">' +
      '<span class="card__art">' + imgHTML(a, '', true) + '</span>' +
      '<span class="card__body">' +
      '<span class="card__no" aria-hidden="true">' + no + '</span>' +
      '<span class="card__name">' + a.name + '</span>' +
      '</span>' +
      (on ? '<span class="card__shiori" aria-hidden="true">🔖</span>' : '') +
      '</a>';
  }

  function chapHTML(c) {
    var list = bookList.filter(function (x) { return x.chapter === c.id; });
    if (!list.length) { return ''; }
    return '<section class="chap" data-chap="' + c.id + '">' +
      '<h3 class="chap__head">' +
      '<span class="chap__icon" aria-hidden="true">' + c.icon + '</span>' +
      '<span class="chap__name">' + c.name + '</span>' +
      '<span class="chap__pages">' + rangeText(c.id) + '</span></h3>' +
      '<div class="chap__grid">' + list.map(cardHTML).join('') + '</div>' +
      '</section>';
  }

  function renderList() {
    var grid = $('#grid');
    var empty = false;
    if (filter === 'shiori') {
      var list = bookList.filter(function (a) { return isShiori(a.id); });
      grid.className = 'grid';
      grid.innerHTML = list.length ? '<div class="chap__grid">' + list.map(cardHTML).join('') + '</div>' : '';
      empty = list.length === 0;
    } else {
      grid.className = 'grid grid--chaps';
      grid.innerHTML = chaps.filter(function (c) { return filter === 'all' || c.id === filter; })
        .map(chapHTML).join('');
    }
    $('#empty').hidden = !empty;
  }

  $('#tabs').addEventListener('click', function (e) {
    var tab = e.target.closest('.tab[data-filter]');
    if (!tab) { return; }
    filter = tab.getAttribute('data-filter');
    store.set('filter', filter);
    renderTabs();
    renderList();
  });

  /* ひょうしの え（教科書の 3しゅ） */
  function renderCover() {
    var box = $('#cover-art');
    if (!box || box.childNodes.length) { return; }
    box.innerHTML = ['lion', 'zebra', 'kangaroo'].map(animalById).filter(Boolean).map(function (a) {
      return '<span class="cover__photo">' + imgHTML(a, '', false) + '</span>';
    }).join('');
  }

  function showMokuji() {
    renderCover();
    renderTabs();
    renderList();
    setView('mokuji');
    document.title = TITLE + ' - 30しゅの どうぶつ';
    if (lastId) {
      var card = $('.card[data-id="' + lastId + '"]');
      if (lastListY) { window.scrollTo(0, lastListY); }
      else if (card) { card.scrollIntoView({ block: 'center' }); }
    }
  }

  /* ==================================================================
     どうぶつの ページ（中身は page.js）
     ================================================================== */
  function syncShiori(a) {
    var on = isShiori(a.id);
    btnShiori.setAttribute('aria-pressed', String(on));
    $('.btn--shiori__text', btnShiori).textContent = on ? 'しおりを はさんだ' : 'しおりを はさむ';
  }

  function showPage(a) {
    lastId = a.id;
    setView('page', book.pageOf(a.id) + 'ページ');
    if (!window.abPage.mount(a, views.page)) { location.replace('#/'); return; }
    syncShiori(a);
    btnShiori.hidden = false;
    document.title = bare(a.name) + '（' + book.pageOf(a.id) + 'ページ） - ' + TITLE;
  }

  btnShiori.addEventListener('click', function () {
    var a = animalById(lastId);
    if (!a) { return; }
    toggleShiori(a.id);
    syncShiori(a);
  });

  /* ==================================================================
     さくいん（名まえの あいうえお じゅん）
     ================================================================== */
  var GYO = [
    ['あ', 'あいうえおぁぃぅぇぉ'], ['か', 'かきくけこ'], ['さ', 'さしすせそ'],
    ['た', 'たちつてとっ'], ['な', 'なにぬねの'], ['は', 'はひふへほ'], ['ま', 'まみむめも'],
    ['や', 'やゆよゃゅょ'], ['ら', 'らりるれろ'], ['わ', 'わをん']
  ];

  function gyoOf(kana) {
    var c = String(kana);
    if (c.normalize) { c = c.normalize('NFD'); }      /* が → か ＋ ゛ */
    c = c.charAt(0);
    for (var i = 0; i < GYO.length; i++) { if (GYO[i][1].indexOf(c) >= 0) { return i; } }
    return -1;
  }

  function showSakuin() {
    var groups = GYO.map(function (g) { return { head: g[0], list: [] }; });
    bookList.slice().sort(function (x, y) { return x.kana < y.kana ? -1 : x.kana > y.kana ? 1 : 0; })
      .forEach(function (a) {
        var i = gyoOf(a.kana);
        if (i >= 0) { groups[i].list.push(a); }
      });
    var html = '<div class="sheet">' +
      '<h2 class="sheet__h"><span aria-hidden="true">あ</span> さくいん</h2>' +
      '<p class="sheet__lead">どうぶつの <ruby>名<rt>な</rt></ruby>まえを、あいうえおの じゅんに ならべました。' +
      '<ruby>名<rt>な</rt></ruby>まえの よこの <ruby>数<rt>かず</rt></ruby>が ページばんごうです。</p>' +
      '<nav class="sakuin__gyo" aria-label="ぎょうへ とぶ">' + groups.map(function (g, i) {
        return g.list.length
          ? '<a class="gyo" href="#gyo-' + i + '" data-gyo="' + i + '">' + g.head + '</a>'
          : '<span class="gyo is-empty" aria-hidden="true">' + g.head + '</span>';
      }).join('') + '</nav>' +
      groups.map(function (g, i) {
        if (!g.list.length) { return ''; }
        return '<section class="sakuin__group" id="gyo-' + i + '">' +
          '<h3 class="sakuin__head">' + g.head + '</h3><ul class="sakuin__list">' +
          g.list.map(function (a) {
            return '<li><a class="sakuin__a" href="#/a/' + a.id + '" data-chap="' + a.chapter + '">' +
              '<span class="sakuin__thumb">' + imgHTML(a, '', true) + '</span>' +
              '<span class="sakuin__name">' + a.name + '</span>' +
              '<span class="sakuin__dots" aria-hidden="true"></span>' +
              '<span class="sakuin__no">' + book.pageOf(a.id) + '<small>ページ</small></span></a></li>';
          }).join('') + '</ul></section>';
      }).join('') +
      '</div>';
    views.sakuin.innerHTML = html;
    setView('sakuin', 'さくいん');
    document.title = 'さくいん - ' + TITLE;
  }

  /* ぎょうの ボタンは、ハッシュを かえずに その ばしょへ（#/ の ページの きりかえと ぶつからない ように） */
  views.sakuin.addEventListener('click', function (e) {
    var g = e.target.closest('a.gyo');
    if (!g) { return; }
    e.preventDefault();
    var t = document.getElementById('gyo-' + g.getAttribute('data-gyo'));
    if (t) { t.scrollIntoView({ block: 'start' }); }
  });

  /* ==================================================================
     おもさくらべ（生まれた ときの おもさ）
     ================================================================== */
  /* くらべる みぢかな もの（brief の 表と おなじ 数） */
  var MONO = [
    { name: '<ruby>1円玉<rt>いちえんだま</rt></ruby> 1まい', g: 1, ico: '🪙' },
    { name: 'たまご 1こ', g: 60, ico: '🥚' },
    { name: 'りんご 1こ', g: 300, ico: '🍎' },
    { name: '<ruby>牛<rt>ぎゅう</rt></ruby>にゅうパック 1<ruby>本<rt>ぽん</rt></ruby>', g: 1000, ico: '🥛' },
    { name: '1<ruby>年生<rt>ねんせい</rt></ruby> 1<ruby>人<rt>にん</rt></ruby>', g: 20000, ico: '🧒' }
  ];

  var LOG_MIN = Math.log(0.5) / Math.LN10;      /* 0.5グラム */
  var LOG_MAX = Math.log(150000) / Math.LN10;   /* 150キログラム */

  function pos(g) {
    var v = (Math.log(g) / Math.LN10 - LOG_MIN) / (LOG_MAX - LOG_MIN);
    return Math.max(0, Math.min(1, v)) * 100;
  }

  function num(n) {
    var r = n >= 100 ? Math.round(n) : Math.round(n * 10) / 10;
    return String(r);
  }

  function gramsText(g) {
    return g >= 1000 ? num(g / 1000) + 'キログラム' : num(g) + 'グラム';
  }

  function rangeGrams(r) {
    if (r[0] === r[1]) { return gramsText(r[0]) + 'くらい'; }
    var kg = r[1] >= 1000;
    if (kg && r[0] >= 1000) { return num(r[0] / 1000) + 'から ' + num(r[1] / 1000) + 'キログラムくらい'; }
    if (!kg) { return num(r[0]) + 'から ' + num(r[1]) + 'グラムくらい'; }
    return gramsText(r[0]) + 'から ' + gramsText(r[1]) + 'くらい';
  }

  function showKurabe() {
    var data = window.zukanData || {};
    var rows = [];
    bookList.forEach(function (a) {
      var d = data[a.id];
      if (!d || !d.omosa) { return; }
      rows.push({ a: a, r: d.omosa, mid: Math.sqrt(d.omosa[0] * d.omosa[1]) });
    });
    MONO.forEach(function (m) { rows.push({ m: m, r: [m.g, m.g], mid: m.g }); });
    rows.sort(function (x, y) { return x.mid - y.mid || (x.m ? -1 : 1); });

    var html = '<div class="sheet sheet--kurabe">' +
      '<h2 class="sheet__h"><span aria-hidden="true">⚖️</span> おもさくらべ</h2>' +
      '<p class="sheet__lead"><ruby>生<rt>う</rt></ruby>まれた ときの おもさを、かるい じゅんに ならべました。' +
      '<span class="kurabe__mono-sample" aria-hidden="true"></span>のように かこんだ ものは、みぢかな ものの おもさです。</p>' +
      '<p class="kurabe__scale" aria-hidden="true"><span>← かるい</span><span>おもい →</span></p>' +
      '<ol class="kurabe">' + rows.map(function (x) {
        var left = pos(x.r[0]), right = pos(x.r[1]);
        var w = right - left;
        /* はばが せまい ものは、まんなかが その おもさに くるように おく（目もりの 線と ずれない ように） */
        if (w < 1.5) { left = (left + right) / 2 - 0.75; w = 1.5; }
        if (x.m) {
          return '<li class="kurabe__row kurabe__row--mono">' +
            '<span class="kurabe__label"><span class="kurabe__ico" aria-hidden="true">' + x.m.ico + '</span>' +
            '<span class="kurabe__name">' + x.m.name + '</span>' +
            '<span class="kurabe__val">' + gramsText(x.m.g) + (x.m.g >= 20000 || x.m.g === 60 || x.m.g >= 300 ? 'くらい' : '') + '</span></span>' +
            '<span class="kurabe__bar" aria-hidden="true"><i style="--l:' + left.toFixed(2) + '%;--w:' + w.toFixed(2) + '%"></i></span></li>';
        }
        return '<li class="kurabe__row" data-chap="' + x.a.chapter + '">' +
          '<a class="kurabe__label" href="#/a/' + x.a.id + '">' +
          '<span class="kurabe__thumb">' + imgHTML(x.a, '', true) + '</span>' +
          '<span class="kurabe__name">' + x.a.name + '</span>' +
          '<span class="kurabe__val">' + rangeGrams(x.r) + '</span></a>' +
          '<span class="kurabe__bar" aria-hidden="true"><i style="--l:' + left.toFixed(2) + '%;--w:' + w.toFixed(2) + '%"></i></span></li>';
      }).join('') + '</ol>' +
      '<details class="otona otona--inline"><summary>おとなの かたへ（この ページの 見かた）</summary><div class="otona__body">' +
      '<p>おもさの ちがいが とても 大きい（1グラムより かるい カンガルーから、100キログラムを こえる ぞう まで）ので、' +
      'ぼうの 長さは 目もりを 10ばいごとに おなじ はばに した ものです（たいすうの 目もり）。ぼうの 長さを くらべて「何ばい」とは 読めません。' +
      'ならびの じゅんと、みぢかな ものとの 前後で くらべて ください。おもさは 各ページの 資料に よる めやすです。</p>' +
      '</div></details>' +
      '</div>';
    views.kurabe.innerHTML = html;
    setView('kurabe', 'おもさくらべ');
    document.title = 'おもさくらべ - ' + TITLE;
  }

  /* ==================================================================
     ずかんの 見かた
     ================================================================== */
  function showMikata() {
    var lion = animalById('lion') || bookList[0];
    var html = '<div class="sheet sheet--mikata">' +
      '<h2 class="sheet__h"><span aria-hidden="true">📖</span> ずかんの <ruby>見<rt>み</rt></ruby>かた</h2>' +

      '<h3 class="mikata__h">1ページに のって いる もの</h3>' +
      '<div class="mikata">' +
      '<div class="mikata__page" aria-hidden="true">' +
      '<div class="mk mk--band"><b>1</b>そうげんに すむ どうぶつ<span>1ページ</span></div>' +
      '<div class="mk mk--name"><b>2</b>' + lion.name + '</div>' +
      '<div class="mk mk--photo"><b>3</b>' + imgHTML(lion, '', true) +
      '<span class="mk__stages" aria-hidden="true"><i>1</i><i>2</i><i>3</i></span></div>' +
      '<div class="mk mk--pen"><b>4</b>✏️ <ruby>線<rt>せん</rt></ruby>を ひく</div>' +
      '<div class="mk mk--head"><b>5</b><ruby>見出<rt>みだ</rt></ruby>し　🔊</div>' +
      '<div class="mk mk--text"><b>6</b><i></i><i></i><i></i></div>' +
      '<div class="mk mk--kazu"><b>7</b>🔢 かずで <ruby>見<rt>み</rt></ruby>る</div>' +
      '<div class="mk mk--turn"><b>8</b>← まえ　　つぎ →</div>' +
      '</div>' +
      '<ol class="mikata__list">' +
      '<li><b>1</b>すむ ところの なかまと、ページばんごう。「〇ページの △△」と つたえあえます。</li>' +
      '<li><b>2</b>どうぶつの <ruby>名<rt>な</rt></ruby>まえと、ひとこと。</li>' +
      '<li><b>3</b><ruby>赤<rt>あか</rt></ruby>ちゃんの しゃしん。<ruby>下<rt>した</rt></ruby>の ボタンで、' +
      '「<ruby>生<rt>う</rt></ruby>まれた ばかり」「<ruby>大<rt>おお</rt></ruby>きく なって きた ころ」「おとな」の しゃしんに かわります。</li>' +
      '<li><b>4</b>ペンを えらんで <ruby>文<rt>ぶん</rt></ruby>を なぞると、<ruby>線<rt>せん</rt></ruby>が ひけます。</li>' +
      '<li><b>5</b><ruby>見出<rt>みだ</rt></ruby>し。🔊を おすと、こえで よみます。</li>' +
      '<li><b>6</b>せつめいの <ruby>文<rt>ぶん</rt></ruby>。</li>' +
      '<li><b>7</b>おもさや <ruby>大<rt>おお</rt></ruby>きさを <ruby>数<rt>かず</rt></ruby>で しめします。</li>' +
      '<li><b>8</b>まえの ページ・つぎの ページへ めくります。</li>' +
      '</ol>' +
      '</div>' +

      '<h3 class="mikata__h">どうぶつの さがしかた</h3>' +
      '<ul class="mikata__find">' +
      '<li><span aria-hidden="true">📚</span><b>もくじ</b>すむ ところの なかまごとに ならんで います。</li>' +
      '<li><span aria-hidden="true">あ</span><b>さくいん</b><ruby>名<rt>な</rt></ruby>まえの あいうえおの じゅんに ならんで います。</li>' +
      '<li><span aria-hidden="true">🔖</span><b>しおり</b>しらべたい どうぶつに はさむと、もくじの「しおり」に あつまります。</li>' +
      '<li><span aria-hidden="true">⚖️</span><b>おもさくらべ</b><ruby>生<rt>う</rt></ruby>まれた ときの おもさを、かるい じゅんに ならべて あります。</li>' +
      '</ul>' +
      '<p class="mikata__go"><a class="btn btn--big" href="#/">もくじを ひらく</a></p>' +
      '</div>';
    views.mikata.innerHTML = html;
    setView('mikata', 'ずかんの みかた');
    document.title = 'ずかんの 見かた - ' + TITLE;
  }

  /* ==================================================================
     画面の きりかえ
     ================================================================== */
  var current = 'mokuji';

  function setView(name, where) {
    stopSpeech();
    if (current === 'page' && name !== 'page') { window.abPage.unmount(); }
    Object.keys(views).forEach(function (k) { views[k].hidden = k !== name; });
    elTopbar.hidden = name === 'mokuji';
    btnShiori.hidden = true;
    elWhere.textContent = where || '';
    document.body.setAttribute('data-view', name);
    current = name;
  }

  function route() {
    var h = location.hash.replace(/^#\/?/, '');
    var parts = h.split('/');
    if (current === 'mokuji') { lastListY = window.scrollY || 0; }

    if (parts[0] === 'a' && parts[1]) {
      var a = animalById(decodeURIComponent(parts[1]));
      if (!a) { location.replace('#/'); return; }
      showPage(a);
      window.scrollTo(0, 0);
      return;
    }
    if (parts[0] === 'sakuin') { showSakuin(); window.scrollTo(0, 0); return; }
    if (parts[0] === 'kurabe') { showKurabe(); window.scrollTo(0, 0); return; }
    if (parts[0] === 'mikata') { showMikata(); window.scrollTo(0, 0); return; }
    if (h && h !== '') { location.replace('#/'); return; }
    showMokuji();
  }

  window.addEventListener('hashchange', route);

  /* Chromebook は メモリが たりないと タブを すてる。とじる まえに 線を ほぞんし、読み上げを とめる */
  window.addEventListener('pagehide', function () {
    if (window.abPage) { window.abPage.flush(); }
    stopSpeech();
  });

  route();

  /* ==================================================================
     オフラインでも ひらける ように（Service Worker）
     更新の おしらせ と きりかえは web/giga-sw-updater.js が うけもつ。
     ================================================================== */
  function registerSW() {
    navigator.serviceWorker.register('./sw.js').catch(function () { /* なくても ずかんは うごく */ });
  }
  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    if (document.readyState === 'complete') { registerSW(); }
    else { window.addEventListener('load', registerSW); }
  }
})();
