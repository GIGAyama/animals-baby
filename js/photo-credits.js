/* =========================================================================
   photo-credits.js — 写真の 出典（30まい）

   すべて Wikimedia Commons の 自由ライセンスの 写真（CC0・パブリックドメイン・CC BY・CC BY-SA）。
   ライセンスの 条件なので、消さない こと。どうぶつの ページでは 写真の 下に 撮影者と
   ライセンスを 小さく 出し、のこりは「おとなの かたへ」と credits.html に 出す。
   写真を かえたら node tools/build-credits.mjs で credits.html を 作り直す。

     file        assets/<id>.webp（800×600）
     title       Commons の ファイル名
     author      撮影者（Commons の 表示の とおり）
     license     ライセンスの 名まえ
     licenseUrl  ライセンスの ページ
     source      Commons の ファイルの ページ
     changes     この 図鑑で 変えた ところ（CC BY・CC BY-SA の 条件）
     alt         写真の 説明（読み上げ・画像が 出ない ときに つかう）
   ========================================================================= */
window.photoCredits = {
  lion: {
    file: "assets/lion.webp",
    title: "File:Asiatic Lioness with around 30 days old cub.jpg",
    author: "Priyank Dhami",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    source: "https://commons.wikimedia.org/wiki/File:Asiatic_Lioness_with_around_30_days_old_cub.jpg",
    changes: "切りぬき・縮小",
    alt: "ねそべった おかあさんの 前あしの あいだに すわる、生まれて 1か月くらいの ライオンの 赤ちゃん（インドの ギル国立公園で とった アジアライオン）"
  },
  zebra: {
    file: "assets/zebra.webp",
    title: "File:Burchell's zebra (Equus quagga) male 1d old.jpg",
    author: "Charles J. Sharp",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    source: "https://commons.wikimedia.org/wiki/File:Burchell%27s_zebra_(Equus_quagga)_male_1d_old.jpg",
    changes: "切りぬき・縮小",
    alt: "草の 上に 立つ、生まれて 1日めの しまうまの 赤ちゃん。せなかの しまが 茶色っぽい（南アフリカ）"
  },
  kangaroo: {
    file: "assets/kangaroo.webp",
    title: "File:Rotes Riesenkänguru (Zoo Dresden) (13).jpg",
    author: "Fiver, der Hellseher",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    source: "https://commons.wikimedia.org/wiki/File:Rotes_Riesenk%C3%A4nguru_(Zoo_Dresden)_(13).jpg",
    changes: "切りぬき・縮小",
    alt: "草を たべる おかあさんの おなかの ふくろから、顔を 出して いる アカカンガルーの 赤ちゃん"
  },
  giraffe: {
    file: "assets/giraffe.webp",
    title: "File:Eastern Serengeti 2012 06 01 3297 (7522728330).jpg",
    author: "Harvey Barrison from Massapequa, NY, USA",
    license: "CC BY-SA 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/",
    source: "https://commons.wikimedia.org/wiki/File:Eastern_Serengeti_2012_06_01_3297_(7522728330).jpg",
    changes: "切りぬき・縮小",
    alt: "そうげんで おかあさんの そばに 立つ、生まれて まもない キリンの 赤ちゃん（タンザニアの セレンゲティ）"
  },
  elephant: {
    file: "assets/elephant.webp",
    title: "File:3-Day-Old Elephant (43681826690).jpg",
    author: "Andy Morffew from Itchen Abbas, Hampshire, UK",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
    source: "https://commons.wikimedia.org/wiki/File:3-Day-Old_Elephant_(43681826690).jpg",
    changes: "切りぬき・縮小",
    alt: "かわいた 土の 上を あるく、生まれて 3日めの アフリカゾウの 赤ちゃん（南アフリカ）"
  },
  cheetah: {
    file: "assets/cheetah.webp",
    title: "File:Cheetah cub on the Masai Mara - panoramio.jpg",
    author: "David Hewitt",
    license: "CC BY 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
    source: "https://commons.wikimedia.org/wiki/File:Cheetah_cub_on_the_Masai_Mara_-_panoramio.jpg",
    changes: "切りぬき・縮小",
    alt: "かれ草の 中で ふせて こちらを 見て いる、せなかに はいいろの ながい 毛が ある チーターの 赤ちゃん"
  },
  rhino: {
    file: "assets/rhino.webp",
    title: "File:White Rhino (Ceratotherium simum) calf (17296168779).jpg",
    author: "Bernard DUPONT from FRANCE",
    license: "CC BY-SA 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/",
    source: "https://commons.wikimedia.org/wiki/File:White_Rhino_(Ceratotherium_simum)_calf_(17296168779).jpg",
    changes: "切りぬき・縮小",
    alt: "草原の 中に 立って いる、つのが まだ 小さい シロサイの 赤ちゃん"
  },
  gorilla: {
    file: "assets/gorilla.webp",
    title: "File:Baby Gorilla Smiles From Mom's Lap (17387037804).jpg",
    author: "Eric Kilby from Somerville, MA, USA",
    license: "CC BY-SA 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/",
    source: "https://commons.wikimedia.org/wiki/File:Baby_Gorilla_Smiles_From_Mom%27s_Lap_(17387037804).jpg",
    changes: "切りぬき・縮小",
    alt: "おかあさんの うでの 中で ねころんで、目を あけて こちらを 見て いる ゴリラの 赤ちゃん"
  },
  chimpanzee: {
    file: "assets/chimpanzee.webp",
    title: "File:Eastern chimpanzee baby.jpg",
    author: "Roland",
    license: "CC BY-SA 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/",
    source: "https://commons.wikimedia.org/wiki/File:Eastern_chimpanzee_baby.jpg",
    changes: "切りぬき・縮小",
    alt: "森の 中で 木の えだに つかまって いる、かおの 色が うすい チンパンジーの 赤ちゃん"
  },
  orangutan: {
    file: "assets/orangutan.webp",
    title: "File:Baby Orangutan.jpg",
    author: "Nngowen",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    source: "https://commons.wikimedia.org/wiki/File:Baby_Orangutan.jpg",
    changes: "切りぬき・縮小・ファイルを かるく する ための わずかな ぼかし",
    alt: "おかあさんの 毛に つつまれて、目の まわりと 口の まわりの 色が うすい オランウータンの 赤ちゃんが こちらを 見て いる"
  },
  panda: {
    file: "assets/panda.webp",
    title: "File:Panda Mom and cub play (25114209140).jpg",
    author: "J. Young Photos",
    license: "Public domain",
    licenseUrl: "https://creativecommons.org/publicdomain/mark/1.0/",
    source: "https://commons.wikimedia.org/wiki/File:Panda_Mom_and_cub_play_(25114209140).jpg",
    changes: "切りぬき・縮小",
    alt: "おかあさんに だきかかえられて いる、生まれて 5か月ごろの パンダの 赤ちゃん"
  },
  tiger: {
    file: "assets/tiger.webp",
    title: "File:Indian tiger cub.jpg",
    author: "Tjdeena",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    source: "https://commons.wikimedia.org/wiki/File:Indian_tiger_cub.jpg",
    changes: "切りぬき・縮小",
    alt: "青い 目で こちらを 見て いる、小さな トラの 子ども（インドの 動物園で とった ベンガルトラ）"
  },
  macaque: {
    file: "assets/macaque.webp",
    title: "File:Snow monkey baby milk time.jpg",
    author: "Daisuke tashiro",
    license: "CC BY-SA 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/",
    source: "https://commons.wikimedia.org/wiki/File:Snow_monkey_baby_milk_time.jpg",
    changes: "切りぬき・縮小",
    alt: "おかあさんの むねに だかれて おちちを のむ ニホンザルの 赤ちゃん"
  },
  koala: {
    file: "assets/koala.webp",
    title: "File:Koala and joey.jpg",
    author: "Benjamint444",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
    source: "https://commons.wikimedia.org/wiki/File:Koala_and_joey.jpg",
    changes: "切りぬき・縮小・ファイルを かるく するため わずかに ぼかし",
    alt: "ユーカリの 木の 上で、おかあさんの せなかに つかまって いる コアラの 子ども"
  },
  penguin: {
    file: "assets/penguin.webp",
    title: "File:EmperorPenguinChick.jpg",
    author: "Mtpaley",
    license: "CC BY 2.5",
    licenseUrl: "https://creativecommons.org/licenses/by/2.5/",
    source: "https://commons.wikimedia.org/wiki/File:EmperorPenguinChick.jpg",
    changes: "縮小",
    alt: "おやの 足の 上に のって いる、小さな コウテイペンギンの ひな（白黒写真）"
  },
  polarbear: {
    file: "assets/polarbear.webp",
    title: "File:Eisbär Flocke.jpg",
    author: "Freak-Line-Community",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    source: "https://commons.wikimedia.org/wiki/File:Eisb%C3%A4r_Flocke.jpg",
    changes: "切りぬき・縮小",
    alt: "水べで 水を のぞきこんで いる、生まれて 4か月くらいの ホッキョクグマの 赤ちゃん"
  },
  seaotter: {
    file: "assets/seaotter.webp",
    title: "File:Sea otter with fluffy pup.jpg",
    author: "Mike Baird from Morro Bay, USA",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
    source: "https://commons.wikimedia.org/wiki/File:Sea_otter_with_fluffy_pup.jpg",
    changes: "切りぬき・縮小",
    alt: "海に あおむけに ういた おかあさんの むねの 上で だかれて いる、ふわふわの 毛の ラッコの 赤ちゃん"
  },
  dolphin: {
    file: "assets/dolphin.webp",
    title: "File:Common Bottlenose Dolphin Mother and Baby.jpg",
    author: "Paul Harrison",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    source: "https://commons.wikimedia.org/wiki/File:Common_Bottlenose_Dolphin_Mother_and_Baby.jpg",
    changes: "切りぬき・縮小",
    alt: "すきとおった 海で、おかあさんの そばを およぎながら 水の 上に 顔を 出した、色の うすい ハンドウイルカの 赤ちゃん"
  },
  hippo: {
    file: "assets/hippo.webp",
    title: "File:Mother and very small baby hippo.jpg",
    author: "Frank Wouters",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
    source: "https://commons.wikimedia.org/wiki/File:Mother_and_very_small_baby_hippo.jpg",
    changes: "切りぬき・縮小",
    alt: "水の 中で、草を たべて いる おかあさんに 顔を よせる、小さな カバの 赤ちゃん"
  },
  seal: {
    file: "assets/seal.webp",
    title: "File:Spotted seal mother and pup in the Bering Sea.jpg",
    author: "NOAA Fisheries",
    license: "Public domain",
    licenseUrl: "https://creativecommons.org/publicdomain/mark/1.0/",
    source: "https://commons.wikimedia.org/wiki/File:Spotted_seal_mother_and_pup_in_the_Bering_Sea.jpg",
    changes: "切りぬき・縮小",
    alt: "海に うかぶ こおりの 上で、もようの ある おかあさんの そばに ねそべる ゴマフアザラシの 赤ちゃん"
  },
  cow: {
    file: "assets/cow.webp",
    title: "File:Holstein cow with one-day calf 01.jpg",
    author: "Witia",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    source: "https://commons.wikimedia.org/wiki/File:Holstein_cow_with_one-day_calf_01.jpg",
    changes: "切りぬき（4:3。おかあさんの 耳の 番号札が 入らない ように）・800×600 に 拡大・軽い ぼかし・WebP に 変換",
    alt: "わらの 上で ねて いる、生まれて 1日の ホルスタインの 子牛と、そばに 立つ おかあさんの 足"
  },
  horse: {
    file: "assets/horse.webp",
    title: "File:Foal (18217113239).jpg",
    author: "Rob Mitchell",
    license: "CC0",
    licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    source: "https://commons.wikimedia.org/wiki/File:Foal_(18217113239).jpg",
    changes: "切りぬき（4:3）・800×600 に 縮小・軽い ぼかし・WebP に 変換",
    alt: "ぼくじょうの 土の 上で、足を のばして すわって いる 白っぽい 子うま"
  },
  pig: {
    file: "assets/pig.webp",
    title: "File:Sow with piglet.jpg",
    author: "Scott Bauer, USDA",
    license: "Public domain",
    licenseUrl: "https://creativecommons.org/publicdomain/mark/1.0/",
    source: "https://commons.wikimedia.org/wiki/File:Sow_with_piglet.jpg",
    changes: "切りぬき（4:3。おかあさんの 耳の 札が 入らない ように）・800×600 に 縮小・WebP に 変換",
    alt: "おかあさんぶたの おなかの 下で、おちちを のんで いる ピンク色の 子ぶた"
  },
  sheep: {
    file: "assets/sheep.webp",
    title: "File:Ewe and newborn lamb at Cregneash - geograph.org.uk - 4880932.jpg",
    author: "Neil Theasby",
    license: "CC BY-SA 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/",
    source: "https://commons.wikimedia.org/wiki/File:Ewe_and_newborn_lamb_at_Cregneash_-_geograph.org.uk_-_4880932.jpg",
    changes: "切りぬき（4:3。おかあさんの 耳の 札が 入らない ように）・800×600 に 縮小・軽い ぼかし・WebP に 変換",
    alt: "草の 上で、おかあさんの よこに すわって いる ひつじの 赤ちゃん"
  },
  goat: {
    file: "assets/goat.webp",
    title: "File:Biquette et chevreau par Maisrimer.jpg",
    author: "Maisrimer",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    source: "https://commons.wikimedia.org/wiki/File:Biquette_et_chevreau_par_Maisrimer.jpg",
    changes: "切りぬき（4:3）・800×600 に 縮小・軽い ぼかし・WebP に 変換",
    alt: "草の 上で、おかあさんやぎの おなかの 下に 顔を よせて おちちを さがす、生まれた ばかりの 子やぎ"
  },
  dog: {
    file: "assets/dog.webp",
    title: "File:Cur puppies.JPG",
    author: "Boksi",
    license: "CC BY 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
    source: "https://commons.wikimedia.org/wiki/File:Cur_puppies.JPG",
    changes: "縮小（960×720 の サムネイルから 800×600）・WebP に 変換",
    alt: "毛の しきものの 上で、目を とじて かたまって ねむる、生まれて 5日の 子いぬたち"
  },
  cat: {
    file: "assets/cat.webp",
    title: "File:5-day-old kittens 11.jpg",
    author: "0x010C",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    source: "https://commons.wikimedia.org/wiki/File:5-day-old_kittens_11.jpg",
    changes: "切りぬき（4:3）・800×600 に 縮小・WebP に 変換",
    alt: "おかあさんねこの そばで、かさなりあって ねむる 生まれて 5日の 子ねこたち。目は とじて いる"
  },
  rabbit: {
    file: "assets/rabbit.webp",
    title: "File:GVB Voedster met jong.jpg",
    author: "GerardM（Dutch Wikipedia）",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
    source: "https://commons.wikimedia.org/wiki/File:GVB_Voedster_met_jong.jpg",
    changes: "縮小（1280×960 の サムネイルから 800×600）・WebP に 変換",
    alt: "わらの 上に いる、オレンジ色の おかあさんうさぎと 2ひきの 子うさぎ"
  },
  guineapig: {
    file: "assets/guineapig.webp",
    title: "File:Cochons d'inde de 24H.jpg",
    author: "J-Luc",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
    source: "https://commons.wikimedia.org/wiki/File:Cochons_d%27inde_de_24H.jpg",
    changes: "切りぬき（4:3）・縮小（800×600）・WebP に 変換",
    alt: "手のひらに のった、生まれて 1日の 2ひきの モルモットの 赤ちゃん。毛が 生えて いて、目を あけて いる"
  },
  hamster: {
    file: "assets/hamster.webp",
    title: "File:Hamster with babies.jpg",
    author: "Jaksmata at English Wikipedia",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
    source: "https://commons.wikimedia.org/wiki/File:Hamster_with_babies.jpg",
    changes: "切りぬき（4:3）・800×600 に 縮小・WebP に 変換",
    alt: "木くずの 上で、トンネルから 顔を 出した おかあさんの ゴールデンハムスターと、生まれて 1週間に ならない 2ひきの 赤ちゃん"
  }
};
