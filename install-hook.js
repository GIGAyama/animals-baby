/* =========================================================================
   install-hook.js — ホーム画面に 入れる 合図（beforeinstallprompt）を うけとる

   この 合図は ページを ひらいて すぐ 1かいだけ 飛ぶ。<head> の いちばん さきで
   うけとって おかないと、のちの スクリプトが 読みこまれる まえに 飛んで しまい、
   あとから「ホーム画面に 入れる」を 出せなく なる。
   いまの ずかんは じぶんから すすめる ボタンを 出さない（ブラウザの メニューから 入れられる）。
   合図を とって おく だけ。
   ========================================================================= */
(function () {
  'use strict';
  window.abInstallPrompt = null;
  window.addEventListener('beforeinstallprompt', function (e) {
    window.abInstallPrompt = e;
  });
})();
