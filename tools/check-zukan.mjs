#!/usr/bin/env node
// ==========================================================================
// check-zukan.mjs — どうぶつの ページの 中身（zukan-data.js）を 検査する
//
//   node tools/check-zukan.mjs               … zukan-data.js と photo-credits.js を 検査（30しゅ そろって いるかも 見る）
//   node tools/check-zukan.mjs <a.json…>     … 書きかけの 原稿（{ "<id>": {…} }）を 検査
//
// 見る こと（どれも 1年生が 読む ページとして こまる もの）
//   ・ふりがなの ない 漢字、1・2年で ならわない 漢字、rt が かなでない、ルビの 形が こわれて いる
//   ・分かち書きに なって いない、「。」で おわらない、ながすぎる
//   ・見出しや ひとことに、教科書の 観点の ことば（大きさ・目・耳・にて いる・おちち）を 書いて いる
//     → どこを 読めば よいかの こたえに なる。見つけるのは 子ども
//   ・観点の 材料（k）が たりない。6つの 観点に 1つずつ と、その ほかが 2つ いじょう
//     （k は 画面には 出ない。ずかんは こたえを 言わない）
//   ・src（しらべた ところ）が 2つ より すくない
//   ・写真の 出典（photo-credits.js）が そろって いない、ライセンスが きまりの 外
//
// ⚠️ 事実が 正しいかは 機械では 見られない。src を 読んで 人が たしかめる こと。
// ==========================================================================
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import { kanjiForGrades } from './fonts/chars.mjs';

const repo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const rest = process.argv.slice(2);
const all = rest.length === 0;

const ctx = { window: {} };
vm.createContext(ctx);
const load = (f) => vm.runInContext(fs.readFileSync(`${repo}/${f}`, 'utf8'), ctx, { filename: f });
load('js/animals-data.js');
const W = ctx.window;
const animals = new Map(W.animalsData.map((a) => [a.id, a]));
const chapters = new Set(W.animalChapters.map((c) => c.id));

let data = {};
if (all) {
  load('js/zukan-data.js');
  data = W.zukanData || {};
} else {
  for (const f of rest) Object.assign(data, JSON.parse(fs.readFileSync(f, 'utf8')));
}

const errs = [], warns = [];
const E = (id, m) => errs.push(`${id}: ${m}`);
const Wn = (id, m) => warns.push(`${id}: ${m}`);

/* 1・2年で ならう 漢字（教科書の 配当）。ここに ない 字は ひらがなで 書く。
   配って いる 書体（fonts.config.json の grades）にも この 字しか 入って いない。 */
const ALLOWED = new Set([...kanjiForGrades([1, 2])]);
const KANJI = /[㐀-鿿豈-﫿々〆]/;
const KANJI_G = /[㐀-鿿豈-﫿々〆]/g;
const plain = (h) => String(h).replace(/<rt>.*?<\/rt>/g, '').replace(/<[^>]+>/g, '');
const norm = (s) => s.replace(/\s+/g, ' ').trim();
const nospace = (s) => s.replace(/\s+/g, '');

/* 観点（教科書「どうぶつの 赤ちゃん」で くらべて いる こと）。k に だけ つかう。画面には 出さない。 */
const VIEW = {
  ookisa: '生まれた ときの 大きさ',
  me: '目や 耳の ようす',
  oya: 'おかあさんに にて いるか',
  ugoki: 'うごきかた（あるく・はしる・はこんで もらう など）',
  nomu: 'おちちを のむ あいだ（おやから たべものを もらう あいだ）',
  taberu: 'じぶんで たべものを とって たべる ように なる とき'
};
const KINDS = [...Object.keys(VIEW), 'o'];

/* 見出しと ひとことに 書かない ことば（観点の こたえに なる） */
const LABEL = /大きさ|目|耳|にて|似て|そっくり|おちち/;

const LICENSES = /^(CC0|Public domain|PD|CC BY(-SA)? [0-9.]+)/i;

function checkText(id, where, html, { maxLen = 90, sentence = false } = {}) {
  if (typeof html !== 'string' || !html.trim()) { E(id, `${where}: 空`); return; }
  const tags = [...html.matchAll(/<\/?([a-zA-Z]+)[^>]*>/g)].map((m) => m[1].toLowerCase());
  const bad = tags.filter((t) => t !== 'ruby' && t !== 'rt');
  if (bad.length) E(id, `${where}: 使えない タグ ${[...new Set(bad)].join(',')}`);
  if ((html.match(/<ruby>/g) || []).length !== (html.match(/<\/ruby>/g) || []).length) E(id, `${where}: <ruby> の 閉じ忘れ`);
  for (const m of html.matchAll(/<ruby>(.*?)<\/ruby>/g)) {
    const inner = m[1];
    const mm = inner.match(/^([^<]+)<rt>([^<]+)<\/rt>$/);
    if (!mm) { E(id, `${where}: ruby の 形が ちがう「${inner}」`); continue; }
    if (!KANJI.test(mm[1])) Wn(id, `${where}: ruby の 中に 漢字が ない「${mm[1]}」`);
    if (!/^[ぁ-ゟ゠-ヿー]+$/.test(mm[2])) E(id, `${where}: rt が かなでない「${mm[2]}」`);
  }
  const outside = html.replace(/<ruby>.*?<\/ruby>/g, '');
  const k = outside.match(KANJI_G);
  if (k) E(id, `${where}: ふりがなの ない 漢字「${[...new Set(k)].join('')}」`);
  const p = norm(plain(html));
  const hard = [...new Set((p.match(KANJI_G) || []).filter((c) => !ALLOWED.has(c)))];
  if (hard.length) E(id, `${where}: 1・2年で ならわない 漢字「${hard.join('')}」は ひらがなで 書く「${p}」`);
  if (p.length > maxLen) E(id, `${where}: ながすぎる（${p.length}字）「${p}」`);
  if (/[Ａ-Ｚａ-ｚ０-９]/.test(p)) E(id, `${where}: 全角英数字は 半角に「${p}」`);
  if (/[A-Za-z]/.test(p)) E(id, `${where}: 英字は 1年生が 読めない（グラム・キログラム・センチメートル と かなで 書く）「${p}」`);
  if (/[〜~]/.test(p) && sentence) Wn(id, `${where}: 「〜」は 1年生に 読みにくい。「〇から △くらい」と 書く「${p}」`);
  if (sentence) {
    if (!/[。！？]$/.test(p)) E(id, `${where}: 「。」で おわって いない「${p}」`);
    const chunks = p.split(/[ 、。]/).filter(Boolean);
    const longest = chunks.reduce((n, c) => Math.max(n, c.length), 0);
    if (longest > 14) E(id, `${where}: 分かち書きに なって いない ところが ある（${longest}字 つづく）「${p}」`);
    if (/^(これ|それ|この|その|ここ|そこ|あれ|あの)/.test(p)) E(id, `${where}: 「これ・その」で はじまる 文は、1文だけ 書きぬくと いみが とおらない。主語を 書く「${p}」`);
  }
}

const seen = new Set();
for (const [id, e] of Object.entries(data)) {
  if (id.startsWith('_')) continue;
  const a = animals.get(id);
  if (!a) { E(id, 'animals-data.js に ない id'); continue; }
  seen.add(id);
  checkText(id, 'catch', e.catch, { maxLen: 36 });
  const noLabel = (where, html) => {
    if (typeof html === 'string' && LABEL.test(plain(html))) {
      E(id, `${where}: 観点の ことば（大きさ・目・耳・にて いる・おちち）は 見出しや ひとことに つかわない（どこが こたえかを 教えて しまう）「${norm(plain(html))}」`);
    }
  };
  noLabel('catch', e.catch);
  if (!Array.isArray(e.pages) || e.pages.length < 3 || e.pages.length > 5) E(id, `pages は 3〜5（${e.pages && e.pages.length}）`);
  const cnt = Object.fromEntries(KINDS.map((k) => [k, 0]));
  const texts = new Set();
  let total = 0;
  let hasKurabe = false;
  (e.pages || []).forEach((pg, i) => {
    checkText(id, `pages[${i}].h`, pg.h, { maxLen: 20 });
    noLabel(`pages[${i}].h`, pg.h);
    if (!Array.isArray(pg.s) || pg.s.length < 2 || pg.s.length > 5) E(id, `pages[${i}].s は 2〜5（${pg.s && pg.s.length}）`);
    (pg.s || []).forEach((s, j) => {
      const w = `pages[${i}].s[${j}]`;
      total++;
      checkText(id, w, s.t, { maxLen: 70, sentence: true });
      if (!KINDS.includes(s.k)) E(id, `${w}: k は ${KINDS.join('/')}`);
      else cnt[s.k]++;
      if (s.k === 'ookisa' && /[くぐ]らい/.test(plain(s.t || ''))) hasKurabe = true;
      const key = nospace(plain(s.t || ''));
      if (texts.has(key)) E(id, `${w}: おなじ 文が 2かい`);
      texts.add(key);
      const extra = Object.keys(s).filter((x) => !['t', 'k'].includes(x));
      if (extra.length) E(id, `${w}: しらない キー ${extra.join(',')}`);
    });
  });
  if (total < 10 || total > 16) E(id, `文の かずは 10〜16（${total}）`);
  for (const [k, label] of Object.entries(VIEW)) {
    if (cnt[k] < 1) E(id, `「${label}」（k:${k}）の 文が ない`);
  }
  if (cnt.o < 2) E(id, `その ほか（k:o）の 文が 2つ より すくない（${cnt.o}）`);
  if (!hasKurabe) Wn(id, '生まれた ときの 大きさを、みぢかな ものと くらべた 文（「〜くらい」）が ない。1年生は グラムを まだ ならって いない');
  if (!Array.isArray(e.kazu) || e.kazu.length < 2 || e.kazu.length > 4) E(id, 'kazu は 2〜4');
  (e.kazu || []).forEach((kz, i) => {
    checkText(id, `kazu[${i}].l`, kz.l, { maxLen: 16 });
    checkText(id, `kazu[${i}].v`, kz.v, { maxLen: 26 });
    if (!/[0-9]/.test(plain(kz.v || ''))) E(id, `kazu[${i}].v に すうじが ない`);
    if (/おちち|たべ/.test(plain(kz.l || ''))) E(id, `kazu[${i}].l: おちちの 期間や じぶんで たべる 時期は かずで 見るに 入れない（観点の こたえの 表に なる）`);
  });
  if (!Array.isArray(e.omosa) || e.omosa.length !== 2 || !e.omosa.every((n) => typeof n === 'number' && n > 0) || e.omosa[0] > e.omosa[1]) {
    E(id, 'omosa は [いちばん かるい グラム, いちばん おもい グラム]（生まれた ときの おもさ。大きさくらべ の ページに つかう）');
  }
  if (!Array.isArray(e.src) || e.src.length < 2) E(id, 'src は 2つ いじょう');
  (e.src || []).forEach((s, i) => {
    if (!s.n || !/^https:\/\//.test(s.u || '')) E(id, `src[${i}] は { n, u(https) }`);
  });
  const extraTop = Object.keys(e).filter((x) => !['catch', 'pages', 'kazu', 'omosa', 'src', '_notes', 'id'].includes(x));
  if (extraTop.length) E(id, `しらない キー ${extraTop.join(',')}`);
}

if (all) {
  for (const id of animals.keys()) if (!seen.has(id)) E(id, 'zukan-data.js に ない');
  // 一覧の きまり
  const ids = new Set();
  for (const a of W.animalsData) {
    if (ids.has(a.id)) E(a.id, 'id が 2かい');
    ids.add(a.id);
    if (!/^[a-z]+$/.test(a.id)) E(a.id, 'id は 半角の 小文字だけ');
    if (!chapters.has(a.chapter)) E(a.id, `chapter「${a.chapter}」が animalChapters に ない`);
    if (!/^[ぁ-ゟー]+$/.test(a.kana)) E(a.id, `kana は ひらがな「${a.kana}」`);
    if (KANJI.test(a.name)) E(a.id, `name に 漢字を つかわない「${a.name}」`);
  }
  // 写真と 出典
  load('js/photo-credits.js');
  const pc = W.photoCredits || {};
  // 1しゅ ぶんは 配列（3つの 時期: umare 生まれた ばかり → sodachi 大きく なって きた ころ → otona おとな）。
  // main: true の 1まいを もくじの カードなどに つかう。ない 時期が あっても よい（むりに うめない）。
  const STAGES = ['umare', 'sodachi', 'otona'];
  let swHash = [];
  try { swHash = JSON.parse(fs.readFileSync(`${repo}/sw-build.config.json`, 'utf8')).extraHash || []; } catch { /* sw-build.config が 無い */ }
  for (const a of W.animalsData) {
    const raw = pc[a.id];
    if (!raw) { E(a.id, 'photo-credits.js に 出典が ない'); continue; }
    const list = Array.isArray(raw) ? raw : [raw];
    if (list.filter((c) => c.main).length !== 1) E(a.id, 'photo-credits の main: true は 1まいだけ');
    let last = -1;
    const seen = new Set();
    list.forEach((c, i) => {
      const w = `photo-credits[${i}]`;
      const si = STAGES.indexOf(c.stage);
      if (si < 0) E(a.id, `${w}: stage は ${STAGES.join(' / ')}「${c.stage}」`);
      if (seen.has(c.stage)) E(a.id, `${w}: おなじ 時期が 2まい「${c.stage}」`);
      seen.add(c.stage);
      if (si >= 0 && si < last) E(a.id, `${w}: 時期の ならびは ${STAGES.join(' → ')}`);
      last = Math.max(last, si);
      if (c.file !== `assets/${a.id}-${c.stage}.webp`) E(a.id, `${w}: file は assets/${a.id}-${c.stage}.webp「${c.file}」`);
      if (!fs.existsSync(`${repo}/${c.file}`)) E(a.id, `${w}: 写真が ない ${c.file}`);
      else if (fs.statSync(`${repo}/${c.file}`).size > 80 * 1024) E(a.id, `${w}: 写真が おもすぎる（${Math.round(fs.statSync(`${repo}/${c.file}`).size / 1024)}KB。80KB まで）`);
      if (c.file && swHash.length && !swHash.includes(c.file)) E(a.id, `${w}: sw-build.config.json の extraHash に ${c.file} が ない（さしかえても 端末に とどかない）`);
      for (const k of ['title', 'author', 'license', 'licenseUrl', 'source', 'changes', 'alt']) {
        if (!c[k] || typeof c[k] !== 'string') E(a.id, `${w}: ${k} が ない`);
      }
      if (c.license && (!LICENSES.test(c.license) || /NC|ND/.test(c.license))) E(a.id, `${w}: つかえない ライセンス「${c.license}」（CC0・パブリックドメイン・CC BY・CC BY-SA だけ）`);
      if (c.source && !/^https:\/\/commons\.wikimedia\.org\/wiki\/File:/.test(c.source)) E(a.id, `${w}: source は Commons の ファイルの ページ「${c.source}」`);
      // 写真の 上に 出る 年れい（子どもが 読む）。1・2年の 漢字・ルビ・分かち書きの きまりで 見る
      if (c.age) checkText(a.id, `${w}.age`, c.age, { maxLen: 16 });
    });
  }
  for (const id of Object.keys(pc)) if (!animals.has(id)) E(id, 'photo-credits.js に、一覧に ない id が ある');
}

// 子どもが 読む 文に、配って いる 書体に ない 漢字が ないか（fonts.config.json）。
try {
  const cfg = JSON.parse(fs.readFileSync(`${repo}/fonts.config.json`, 'utf8'));
  const have = new Set([...kanjiForGrades(cfg.grades || []) + (cfg.extra || '')]);
  const miss = new Set();
  for (const f of cfg.scan || []) {
    const s = fs.readFileSync(`${repo}/${f}`, 'utf8').replace(/<!--[\s\S]*?-->/g, '').replace(/\/\*[\s\S]*?\*\//g, '');
    for (const c of s.match(KANJI_G) || []) if (!have.has(c)) miss.add(c);
  }
  if (miss.size) warns.push(`書体: 配って いる 書体に ない 漢字「${[...miss].join('')}」（fonts.config.json の extra に 足して build-fonts を 走らせる）`);
} catch { /* fonts.config.json が まだ ない */ }

for (const w of warns) console.log('⚠️  ' + w);
for (const e of errs) console.log('❌ ' + e);
const n = Object.keys(data).filter((k) => !k.startsWith('_')).length;
if (errs.length) {
  console.log(`\n${n}しゅ を 見ました。${errs.length} こ 直す ところが あります。`);
  process.exit(1);
}
console.log(`\n${n}しゅ を 見ました。きまりは ぜんぶ まもれて います${warns.length ? `（ちゅうい ${warns.length} こ）` : ''}。`);
