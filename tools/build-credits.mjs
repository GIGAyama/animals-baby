#!/usr/bin/env node
// ==========================================================================
// build-credits.mjs — 写真の 出典の 一覧（credits.html）を 作る
//
//   node tools/build-credits.mjs           … credits.html を 書きなおす
//   node tools/build-credits.mjs --check   … 書きなおさず、js/photo-credits.js と ずれて いたら 落ちる（CI 用）
//
// credits.html は JavaScript なしで 読める ように、出典を HTML に 書きこんで おく。
// 正は js/photo-credits.js。credits.html を 手で 直さない こと。
// ==========================================================================
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const repo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ctx = { window: {} };
vm.createContext(ctx);
for (const f of ['js/animals-data.js', 'js/photo-credits.js']) {
  vm.runInContext(fs.readFileSync(path.join(repo, f), 'utf8'), ctx, { filename: f });
}
const { animalsData, animalChapters, photoCredits } = ctx.window;

const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const bare = (h) => String(h).replace(/<rt>.*?<\/rt>/g, '').replace(/<[^>]+>/g, '');

const order = [];
for (const c of animalChapters) for (const a of animalsData) if (a.chapter === c.id) order.push(a);

// 1しゅ ぶんは 3つの 時期の 写真（生まれた ばかり・大きく なって きた ころ・おとな）。ない 時期も ある
const STAGE = { umare: '生まれた ばかり', sodachi: '大きく なって きた ころ', otona: 'おとな' };
const ORDER = ['umare', 'sodachi', 'otona'];
let count = 0;
const items = order.map((a, i) => {
  const raw = photoCredits[a.id];
  if (!raw) return '';
  const list = (Array.isArray(raw) ? raw : [raw]).slice().sort((x, y) => ORDER.indexOf(x.stage) - ORDER.indexOf(y.stage));
  count += list.length;
  return list.map((c) => `      <li>
        <img src="${esc(c.file)}" width="160" height="120" alt="${esc(c.alt || bare(a.name))}" loading="lazy" decoding="async">
        <div>
          <p class="name">${i + 1}ページ　${esc(bare(a.name))}${a.full && a.full !== a.name ? `（${esc(a.full)}）` : ''}${c.stage ? `　<span class="stage">${esc(STAGE[c.stage] || c.stage)}${c.age ? `（${esc(bare(c.age))}）` : ''}</span>` : ''}</p>
          <p><a class="file" href="${esc(c.source)}" target="_blank" rel="noopener noreferrer">${esc(c.title)}</a></p>
          <p>撮影：${esc(c.author)}／<a href="${esc(c.licenseUrl)}" target="_blank" rel="noopener noreferrer">${esc(c.license)}</a>（Wikimedia Commons）</p>
          <p>かえた ところ：${esc(c.changes)}</p>
        </div>
      </li>`).join('\n');
}).join('\n');

const html = `<!DOCTYPE html>
<html lang="ja">
<!-- このファイルは tools/build-credits.mjs が js/photo-credits.js から作る。手で直さないこと。 -->
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
  <title>写真の出典｜どうぶつの赤ちゃんずかん</title>
  <meta name="description" content="どうぶつの赤ちゃんずかん で使っている写真の、撮影者・ライセンス・元のページの一覧です。">
  <link rel="stylesheet" href="./fonts.css">
  <style>
    * { box-sizing: border-box; }
    body { font-family: 'BIZ UDPGothic', 'Hiragino Kaku Gothic ProN', Meiryo, sans-serif; margin: 0 auto; max-width: 880px;
      padding: 24px max(16px, env(safe-area-inset-right)) 48px max(16px, env(safe-area-inset-left)); color: #1f2430; background: #fff; line-height: 1.8; }
    h1 { font-size: 1.6rem; border-bottom: 3px solid #9a4708; padding-bottom: 8px; }
    a { color: #1d4fa0; word-break: break-all; }
    .lead { color: #545b69; }
    ul { list-style: none; padding: 0; }
    li { display: grid; grid-template-columns: 160px 1fr; gap: 14px; padding: 14px 0; border-bottom: 1px solid #e7e0d2; }
    li img { width: 160px; height: 120px; object-fit: cover; border-radius: 10px; }
    li p { margin: 0; font-size: .9rem; }
    li .name { font-weight: 700; font-size: 1.05rem; }
    li .stage { font-weight: 400; font-size: .9rem; color: #545b69; }
    .back { display: inline-flex; align-items: center; min-height: 48px; }
    /* 1行に 1つだけの リンクは、指で おしやすい 高さを とる */
    .file { display: inline-flex; align-items: center; min-height: 48px; }
    @media (max-width: 520px) { li { grid-template-columns: 1fr; } }
  </style>
</head>
<body>
  <main>
    <h1>写真の出典</h1>
    <p class="lead">
      この ずかんの 写真は、すべて <a href="https://commons.wikimedia.org/" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> で
      使う ことが ゆるされて いる 本物の 写真（CC0・パブリックドメイン・CC BY・CC BY-SA）です。
      ライセンスの きまりに したがって、撮影者・ライセンス・元の ページ・かえた ところを のせて います。
      切りぬき・縮小した 画像の ライセンスは、元の 写真と おなじです。
    </p>
    <ul>
${items}
    </ul>
    <p><a class="back" href="./">← ずかんに もどる</a></p>
  </main>
</body>
</html>
`;

const out = path.join(repo, 'credits.html');
if (process.argv.includes('--check')) {
  const cur = fs.existsSync(out) ? fs.readFileSync(out, 'utf8') : '';
  if (cur !== html) {
    console.error('❌ credits.html が js/photo-credits.js と ずれて います。node tools/build-credits.mjs で 作りなおして ください。');
    process.exit(1);
  }
  console.log('credits.html は 最新です。');
} else {
  fs.writeFileSync(out, html, 'utf8');
  console.log(`credits.html を 書きました（${count}まい）。`);
}
