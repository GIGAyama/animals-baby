/* =========================================================================
   animals-data.js — のって いる どうぶつの 一覧（30しゅ）

   ■ ならびが ページばんごうに なる
     animalChapters の じゅん → その 中は animalsData の じゅん で 1〜30。
     もくじ・さくいん・どうぶつの ページで おなじ 数を 出す
     （「11ページの パンダ」で つたえあえる）。
     とちゅうに 足すと、うしろの ページばんごうが ぜんぶ ずれる。
     子どもは ページばんごうで おぼえて いる ことが あるので、
     足す ときは なるべく しょうの さいごに 足す こと。

   ■ 1しゅぶんの 形
     {
       id:      'lion',          … 半角英字。URL（#/a/lion）と 写真の ファイル名に なる
       name:    'ライオン',       … 画面に 出る 名まえ（漢字を つかわない）
       kana:    'らいおん',       … よみ（ひらがな）。さくいんの ならびと 読み上げに つかう
       full:    'ライオン',       … しゅるいの 名まえ。name と ちがう ときだけ 小さく 出す
       chapter: 'sougen'          … animalChapters の id
     }
     写真は assets/<id>.webp、出典は js/photo-credits.js、ページの 中身は js/zukan-data.js。
     しょうの 色は css/zukan.css の [data-chap]（ここには 書かない）。

   ⚠️ ここに 教科書の 観点（大きさ・目や耳・おかあさんに にて いるか・うごき・
      おちち・じぶんで たべる）の 答えを 書かない こと。それを 見つけるのは 子ども。
   ========================================================================= */

window.animalChapters = [
  { id: 'sougen', name: 'そうげんに すむ どうぶつ', short: 'そうげん', icon: '🌾' },
  { id: 'mori', name: 'もりに すむ どうぶつ', short: 'もり', icon: '🌳' },
  { id: 'mizu', name: 'うみや <ruby>川<rt>かわ</rt></ruby>、こおりの くにの どうぶつ', short: 'うみ・<ruby>川<rt>かわ</rt></ruby>', icon: '🌊' },
  { id: 'bokujo', name: 'ぼくじょうの どうぶつ', short: 'ぼくじょう', icon: '🏡' },
  { id: 'ie', name: 'いえや <ruby>学校<rt>がっこう</rt></ruby>で かう どうぶつ', short: 'いえ・<ruby>学校<rt>がっこう</rt></ruby>', icon: '🏠' }
];

window.animalsData = [
  /* ---------- そうげん（教科書の じゅん：ライオン → しまうま → カンガルー） ---------- */
  { id: 'lion', name: 'ライオン', kana: 'らいおん', full: 'ライオン', chapter: 'sougen' },
  { id: 'zebra', name: 'しまうま', kana: 'しまうま', full: 'サバンナシマウマ', chapter: 'sougen' },
  { id: 'kangaroo', name: 'カンガルー', kana: 'かんがるー', full: 'アカカンガルー', chapter: 'sougen' },
  { id: 'giraffe', name: 'キリン', kana: 'きりん', full: 'キリン', chapter: 'sougen' },
  { id: 'elephant', name: 'ぞう', kana: 'ぞう', full: 'アフリカゾウ', chapter: 'sougen' },
  { id: 'cheetah', name: 'チーター', kana: 'ちーたー', full: 'チーター', chapter: 'sougen' },
  { id: 'rhino', name: 'サイ', kana: 'さい', full: 'シロサイ', chapter: 'sougen' },

  /* ---------- もり ---------- */
  { id: 'gorilla', name: 'ゴリラ', kana: 'ごりら', full: 'ニシゴリラ', chapter: 'mori' },
  { id: 'chimpanzee', name: 'チンパンジー', kana: 'ちんぱんじー', full: 'チンパンジー', chapter: 'mori' },
  { id: 'orangutan', name: 'オランウータン', kana: 'おらんうーたん', full: 'オランウータン', chapter: 'mori' },
  { id: 'panda', name: 'パンダ', kana: 'ぱんだ', full: 'ジャイアントパンダ', chapter: 'mori' },
  { id: 'tiger', name: 'トラ', kana: 'とら', full: 'トラ', chapter: 'mori' },
  { id: 'macaque', name: 'ニホンザル', kana: 'にほんざる', full: 'ニホンザル', chapter: 'mori' },
  { id: 'koala', name: 'コアラ', kana: 'こあら', full: 'コアラ', chapter: 'mori' },

  /* ---------- うみ・川・こおり ---------- */
  { id: 'penguin', name: 'ペンギン', kana: 'ぺんぎん', full: 'コウテイペンギン', chapter: 'mizu' },
  { id: 'polarbear', name: 'ホッキョクグマ', kana: 'ほっきょくぐま', full: 'ホッキョクグマ', chapter: 'mizu' },
  { id: 'seaotter', name: 'ラッコ', kana: 'らっこ', full: 'ラッコ', chapter: 'mizu' },
  { id: 'dolphin', name: 'イルカ', kana: 'いるか', full: 'ハンドウイルカ', chapter: 'mizu' },
  { id: 'hippo', name: 'カバ', kana: 'かば', full: 'カバ', chapter: 'mizu' },
  { id: 'seal', name: 'アザラシ', kana: 'あざらし', full: 'ゴマフアザラシ', chapter: 'mizu' },

  /* ---------- ぼくじょう ---------- */
  { id: 'cow', name: 'うし', kana: 'うし', full: 'ウシ（ホルスタイン）', chapter: 'bokujo' },
  { id: 'horse', name: 'うま', kana: 'うま', full: 'ウマ', chapter: 'bokujo' },
  { id: 'pig', name: 'ぶた', kana: 'ぶた', full: 'ブタ', chapter: 'bokujo' },
  { id: 'sheep', name: 'ひつじ', kana: 'ひつじ', full: 'ヒツジ', chapter: 'bokujo' },
  { id: 'goat', name: 'やぎ', kana: 'やぎ', full: 'ヤギ', chapter: 'bokujo' },

  /* ---------- いえ・学校 ---------- */
  { id: 'dog', name: 'いぬ', kana: 'いぬ', full: 'イヌ', chapter: 'ie' },
  { id: 'cat', name: 'ねこ', kana: 'ねこ', full: 'ネコ', chapter: 'ie' },
  { id: 'rabbit', name: 'うさぎ', kana: 'うさぎ', full: 'カイウサギ', chapter: 'ie' },
  { id: 'guineapig', name: 'モルモット', kana: 'もるもっと', full: 'モルモット', chapter: 'ie' },
  { id: 'hamster', name: 'ハムスター', kana: 'はむすたー', full: 'ゴールデンハムスター', chapter: 'ie' }
];
