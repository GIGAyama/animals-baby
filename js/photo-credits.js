/* =========================================================================
   photo-credits.js — 写真の 出典（3つの 時期: 生まれた ばかり・大きく なって きた ころ・おとな）

   すべて Wikimedia Commons の 自由ライセンスの 写真（CC0・パブリックドメイン・CC BY・CC BY-SA）。
   ライセンスの 条件なので、消さない こと。どうぶつの ページでは 写真の 下に 撮影者と
   ライセンスを 小さく 出し、のこりは「おとなの かたへ」と credits.html に 出す。
   写真を かえたら node tools/build-credits.mjs で credits.html を 作り直し、
   sw-build.config.json の extraHash にも ファイルを 足す（check-zukan が 見る）。

   1しゅ ぶんは 配列で、ならびは umare → sodachi → otona。ない 時期も ある（むりに うめない）。
     stage       umare 生まれた ばかり / sodachi 大きく なって きた ころ / otona おとな
     age         写真の 上に 出す 年れい（Commons の 説明に 書いて ある ときだけ。ルビつき）
     main        もくじの カード・さくいん・おもさくらべ に つかう 1まい
     file        assets/<id>-<stage>.webp（800×600）
     title       Commons の ファイル名
     author      撮影者（Commons の 表示の とおり）
     license     ライセンスの 名まえ
     licenseUrl  ライセンスの ページ
     source      Commons の ファイルの ページ
     changes     この 図鑑で 変えた ところ（CC BY・CC BY-SA の 条件）
     alt         写真の 説明（読み上げ・画像が 出ない ときに つかう）
   時期と 年れいは、Commons の 説明に 書いて ある ことで きめた（tools では 見て いない）。
   ========================================================================= */
window.photoCredits = {
  lion: [
    {
      stage: "umare",
      age: "<ruby>生<rt>う</rt></ruby>まれて 8<ruby>日<rt>か</rt></ruby>",
      file: "assets/lion-umare.webp",
      title: "File:De acht dagen oude leeuwtjes worden gewogen, Bestanddeelnr 918-2854.jpg",
      author: "Joost Evers / Anefo（Nationaal Archief）",
      license: "CC0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source: "https://commons.wikimedia.org/wiki/File:De_acht_dagen_oude_leeuwtjes_worden_gewogen,_Bestanddeelnr_918-2854.jpg",
      changes: "切りぬき（4:3）・縮小（800×600）・ファイルを かるく するため わずかに ぼかし・WebP に 変換",
      alt: "体重計の あみの かごから 顔を 出す、生まれて 8日の 2頭の ライオンの 赤ちゃん（1965年、アムステルダムの アルティス動物園。白黒写真）"
    },
    {
      stage: "sodachi",
      age: "<ruby>生<rt>う</rt></ruby>まれて 30<ruby>日<rt>にち</rt></ruby>くらい",
      file: "assets/lion-sodachi.webp",
      title: "File:Asiatic Lioness with around 30 days old cub.jpg",
      author: "Priyank Dhami",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source: "https://commons.wikimedia.org/wiki/File:Asiatic_Lioness_with_around_30_days_old_cub.jpg",
      changes: "切りぬき・縮小",
      alt: "ねそべった おかあさんの 前あしの あいだに すわる、生まれて 1か月くらいの ライオンの 赤ちゃん（インドの ギル国立公園で とった アジアライオン）",
      main: true
    },
    {
      stage: "otona",
      age: "",
      file: "assets/lion-otona.webp",
      title: "File:020 The lion king Snyggve in the Serengeti National Park Photo by Giles Laurent.jpg",
      author: "Giles Laurent",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source: "https://commons.wikimedia.org/wiki/File:020_The_lion_king_Snyggve_in_the_Serengeti_National_Park_Photo_by_Giles_Laurent.jpg",
      changes: "切りぬき（4:3）・縮小（800×600）・WebP に 変換",
      alt: "岩の 上に ねそべって 遠くを 見て いる、たてがみの ある おとなの おすの ライオン（タンザニアの セレンゲティ国立公園）"
    }
  ],
  zebra: [
    {
      stage: "umare",
      age: "<ruby>生<rt>う</rt></ruby>まれて 1<ruby>日<rt>にち</rt></ruby>",
      file: "assets/zebra-umare.webp",
      title: "File:Burchell's zebra (Equus quagga) male 1d old.jpg",
      author: "Charles J. Sharp",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source: "https://commons.wikimedia.org/wiki/File:Burchell%27s_zebra_(Equus_quagga)_male_1d_old.jpg",
      changes: "切りぬき・縮小",
      alt: "草の 上に 立つ、生まれて 1日めの しまうまの 赤ちゃん。せなかの しまが 茶色っぽい（南アフリカ）",
      main: true
    },
    {
      stage: "sodachi",
      age: "",
      file: "assets/zebra-sodachi.webp",
      title: "File:Grant's zebra (Equus quagga boehmi) juvenile Serengeti.jpg",
      author: "Charles J. Sharp",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source: "https://commons.wikimedia.org/wiki/File:Grant%27s_zebra_(Equus_quagga_boehmi)_juvenile_Serengeti.jpg",
      changes: "切りぬき（4:3）・縮小（800×600）・WebP に 変換",
      alt: "草原を あるく、しまが まだ 少し 茶色っぽい サバンナシマウマの 子ども（タンザニアの セレンゲティ国立公園）"
    },
    {
      stage: "otona",
      age: "",
      file: "assets/zebra-otona.webp",
      title: "File:Equus quagga burchellii - Etosha, 2014.jpg",
      author: "Yathin S Krishnappa",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      source: "https://commons.wikimedia.org/wiki/File:Equus_quagga_burchellii_-_Etosha,_2014.jpg",
      changes: "切りぬき（4:3）・縮小（800×600）・WebP に 変換",
      alt: "草原に 立つ、白と 黒の しまが はっきりした おとなの サバンナシマウマ（ナミビアの エトーシャ国立公園）"
    }
  ],
  kangaroo: [
    {
      stage: "sodachi",
      age: "",
      file: "assets/kangaroo-sodachi.webp",
      title: "File:Rotes Riesenkänguru (Zoo Dresden) (13).jpg",
      author: "Fiver, der Hellseher",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source: "https://commons.wikimedia.org/wiki/File:Rotes_Riesenk%C3%A4nguru_(Zoo_Dresden)_(13).jpg",
      changes: "切りぬき・縮小",
      alt: "草を たべる おかあさんの おなかの ふくろから、顔を 出して いる アカカンガルーの 赤ちゃん",
      main: true
    },
    {
      stage: "otona",
      age: "",
      file: "assets/kangaroo-otona.webp",
      title: "File:Macropus rufus (43920873094).jpg",
      author: "Donald Hobern from Copenhagen, Denmark",
      license: "CC BY 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
      source: "https://commons.wikimedia.org/wiki/File:Macropus_rufus_(43920873094).jpg",
      changes: "切りぬき（4:3）・縮小（800×600）・WebP に 変換・ファイルを かるく する ための わずかな ぼかし",
      alt: "かれ草の 中で 後ろあしと しっぽで 体を ささえて 立つ、おとなの アカカンガルー（オーストラリアの 南オーストラリア州）"
    }
  ],
  giraffe: [
    {
      stage: "umare",
      age: "<ruby>生<rt>う</rt></ruby>まれて 1<ruby>日<rt>にち</rt></ruby>",
      file: "assets/giraffe-umare.webp",
      title: "File:One day old giraffe with mother -Birmingham Zoo.jpg",
      author: "Ralph Daily",
      license: "CC BY 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
      source: "https://commons.wikimedia.org/wiki/File:One_day_old_giraffe_with_mother_-Birmingham_Zoo.jpg",
      changes: "切りぬき（4:3）・縮小（800×600）・WebP に 変換",
      alt: "おかあさんの 体の よこから 顔を 出す、生まれて 1日めの キリンの 赤ちゃん（アメリカの バーミングハム動物園）"
    },
    {
      stage: "sodachi",
      age: "",
      file: "assets/giraffe-sodachi.webp",
      title: "File:Eastern Serengeti 2012 06 01 3297 (7522728330).jpg",
      author: "Harvey Barrison from Massapequa, NY, USA",
      license: "CC BY-SA 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/",
      source: "https://commons.wikimedia.org/wiki/File:Eastern_Serengeti_2012_06_01_3297_(7522728330).jpg",
      changes: "切りぬき・縮小",
      alt: "そうげんで おかあさんの そばに 立つ、キリンの 子ども（タンザニアの セレンゲティ）",
      main: true
    },
    {
      stage: "otona",
      age: "",
      file: "assets/giraffe-otona.webp",
      title: "File:Jirafa (Giraffa camelopardalis), parque nacional del Lago Mburo, Uganda, 2024-02-01, DD 36.jpg",
      author: "Diego Delso",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source: "https://commons.wikimedia.org/wiki/File:Jirafa_(Giraffa_camelopardalis),_parque_nacional_del_Lago_Mburo,_Uganda,_2024-02-01,_DD_36.jpg",
      changes: "切りぬき（4:3）・縮小（800×600）・WebP に 変換・ファイルを かるく する ための わずかな ぼかし",
      alt: "木の 前に 立って こちらを 見て いる、首の 長い おとなの キリン（ウガンダの ムブロ湖国立公園）"
    }
  ],
  elephant: [
    {
      stage: "umare",
      age: "<ruby>生<rt>う</rt></ruby>まれて 3<ruby>日<rt>か</rt></ruby>",
      file: "assets/elephant-umare.webp",
      title: "File:3-Day-Old Elephant (43681826690).jpg",
      author: "Andy Morffew from Itchen Abbas, Hampshire, UK",
      license: "CC BY 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
      source: "https://commons.wikimedia.org/wiki/File:3-Day-Old_Elephant_(43681826690).jpg",
      changes: "切りぬき・縮小",
      alt: "かわいた 土の 上を あるく、生まれて 3日めの アフリカゾウの 赤ちゃん（南アフリカ）",
      main: true
    },
    {
      stage: "sodachi",
      age: "<ruby>生<rt>う</rt></ruby>まれて 3<ruby>年<rt>ねん</rt></ruby>",
      file: "assets/elephant-sodachi.webp",
      title: "File:Desert elephant (Loxodonta africana) juvenile 3 years charging.jpg",
      author: "Charles J. Sharp",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source: "https://commons.wikimedia.org/wiki/File:Desert_elephant_(Loxodonta_africana)_juvenile_3_years_charging.jpg",
      changes: "切りぬき（4:3）・縮小（800×600）・WebP に 変換",
      alt: "耳を 大きく ひろげて こちらへ あるいて くる、生まれて 3年の アフリカゾウの 子ども（ナミビアの ダマラランド）"
    },
    {
      stage: "otona",
      age: "",
      file: "assets/elephant-otona.webp",
      title: "File:178 Male African bush elephant in Etosha National Park Photo by Giles Laurent.jpg",
      author: "Giles Laurent",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source: "https://commons.wikimedia.org/wiki/File:178_Male_African_bush_elephant_in_Etosha_National_Park_Photo_by_Giles_Laurent.jpg",
      changes: "切りぬき（4:3）・縮小（800×600）・WebP に 変換",
      alt: "かれ草の 草原を あるく、きばの ある おとなの おすの アフリカゾウ（ナミビアの エトーシャ国立公園）"
    }
  ],
  cheetah: [
    {
      stage: "sodachi",
      age: "",
      file: "assets/cheetah-sodachi.webp",
      title: "File:Cheetah cub on the Masai Mara - panoramio.jpg",
      author: "David Hewitt",
      license: "CC BY 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
      source: "https://commons.wikimedia.org/wiki/File:Cheetah_cub_on_the_Masai_Mara_-_panoramio.jpg",
      changes: "切りぬき・縮小",
      alt: "かれ草の 中で ふせて こちらを 見て いる、せなかに はいいろの ながい 毛が ある チーターの 赤ちゃん",
      main: true
    },
    {
      stage: "otona",
      age: "",
      file: "assets/cheetah-otona.webp",
      title: "File:South African cheetah (Acinonyx jubatus jubatus).jpg",
      author: "Charles J. Sharp",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source: "https://commons.wikimedia.org/wiki/File:South_African_cheetah_(Acinonyx_jubatus_jubatus).jpg",
      changes: "切りぬき（4:3）・縮小（800×600）・WebP に 変換",
      alt: "草原に 立って こちらを 見て いる、黒い はんてんもようの おとなの チーター（ナミビアの エトーシャ国立公園）"
    }
  ],
  rhino: [
    {
      stage: "umare",
      age: "",
      file: "assets/rhino-umare.webp",
      title: "File:075 White rhinoceros mother and her newborn baby in the Kalahari Desert of Namibia Photo by Giles Laurent.jpg",
      author: "Giles Laurent",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source: "https://commons.wikimedia.org/wiki/File:075_White_rhinoceros_mother_and_her_newborn_baby_in_the_Kalahari_Desert_of_Namibia_Photo_by_Giles_Laurent.jpg",
      changes: "切りぬき（4:3）・縮小（800×600）・WebP に 変換・ファイルを かるく する ための わずかな ぼかし",
      alt: "赤い 砂の 上で おかあさんの 顔の 前に 立つ、生まれた ばかりの シロサイの 赤ちゃん（ナミビアの カラハリ砂漠）"
    },
    {
      stage: "sodachi",
      age: "",
      file: "assets/rhino-sodachi.webp",
      title: "File:White Rhino (Ceratotherium simum) calf (17296168779).jpg",
      author: "Bernard DUPONT from FRANCE",
      license: "CC BY-SA 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/",
      source: "https://commons.wikimedia.org/wiki/File:White_Rhino_(Ceratotherium_simum)_calf_(17296168779).jpg",
      changes: "切りぬき・縮小",
      alt: "草原の 中に 立って いる、つのが まだ 小さい シロサイの 赤ちゃん",
      main: true
    },
    {
      stage: "otona",
      age: "",
      file: "assets/rhino-otona.webp",
      title: "File:Rinoceronte blanco (Ceratotherium simum), Santuario de Rinocerontes Khama, Botsuana, 2018-08-02, DD 06.jpg",
      author: "Diego Delso",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source: "https://commons.wikimedia.org/wiki/File:Rinoceronte_blanco_(Ceratotherium_simum),_Santuario_de_Rinocerontes_Khama,_Botsuana,_2018-08-02,_DD_06.jpg",
      changes: "切りぬき（4:3）・縮小（800×600）・WebP に 変換・ファイルを かるく する ための わずかな ぼかし",
      alt: "かわいた 草原を あるく、大きな つのが 2本 ある おとなの シロサイ（ボツワナの カーマ・ライノ・サンクチュアリ）"
    }
  ],
  gorilla: [
    {
      stage: "umare",
      age: "<ruby>生<rt>う</rt></ruby>まれて 9<ruby>日<rt>か</rt></ruby>くらい",
      file: "assets/gorilla-umare.webp",
      title: "File:Moka with baby gorilla at Pittsburgh Zoo 12, 2012-02-17.jpg",
      author: "Sage Ross",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      source: "https://commons.wikimedia.org/wiki/File:Moka_with_baby_gorilla_at_Pittsburgh_Zoo_12,_2012-02-17.jpg",
      changes: "切りぬき（4:3）・縮小（800×600）・WebP に 変換",
      alt: "おかあさんの うでに だかれて、目を ひらいて こちらを 見る、生まれて 9日くらいの ニシゴリラの 赤ちゃん（アメリカの ピッツバーグ動物園）"
    },
    {
      stage: "sodachi",
      age: "",
      file: "assets/gorilla-sodachi.webp",
      title: "File:Baby Gorilla Smiles From Mom's Lap (17387037804).jpg",
      author: "Eric Kilby from Somerville, MA, USA",
      license: "CC BY-SA 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/",
      source: "https://commons.wikimedia.org/wiki/File:Baby_Gorilla_Smiles_From_Mom%27s_Lap_(17387037804).jpg",
      changes: "切りぬき・縮小",
      alt: "おかあさんの うでの 中で ねころんで、目を あけて こちらを 見て いる ゴリラの 赤ちゃん",
      main: true
    },
    {
      stage: "otona",
      age: "",
      file: "assets/gorilla-otona.webp",
      title: "File:Male Gorilla gorilla gorilla Apenheul 2023 02.jpg",
      author: "Tuxyso",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source: "https://commons.wikimedia.org/wiki/File:Male_Gorilla_gorilla_gorilla_Apenheul_2023_02.jpg",
      changes: "切りぬき（4:3）・縮小（800×600）・WebP に 変換・ファイルを かるく する ための わずかな ぼかし",
      alt: "草の 上を 4本の あしで あるく、せなかの 毛が 銀色の おとなの おすの ニシゴリラ（オランダの アペンフール）"
    }
  ],
  chimpanzee: [
    {
      stage: "sodachi",
      age: "",
      file: "assets/chimpanzee-sodachi.webp",
      title: "File:Eastern chimpanzee baby.jpg",
      author: "Roland",
      license: "CC BY-SA 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/",
      source: "https://commons.wikimedia.org/wiki/File:Eastern_chimpanzee_baby.jpg",
      changes: "切りぬき・縮小",
      alt: "森の 中で 木の えだに つかまって いる、かおの 色が うすい チンパンジーの 赤ちゃん",
      main: true
    },
    {
      stage: "otona",
      age: "",
      file: "assets/chimpanzee-otona.webp",
      title: "File:013 Alpha male chimpanzee at Kibale forest National Park Photo by Giles Laurent.jpg",
      author: "Giles Laurent",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source: "https://commons.wikimedia.org/wiki/File:013_Alpha_male_chimpanzee_at_Kibale_forest_National_Park_Photo_by_Giles_Laurent.jpg",
      changes: "切りぬき（4:3）・縮小（800×600）・WebP に 変換・ファイルを かるく する ための わずかな ぼかし",
      alt: "森の 中で すわって いる、おとなの おすの チンパンジー（ウガンダの キバレ国立公園）"
    }
  ],
  orangutan: [
    {
      stage: "umare",
      age: "<ruby>生<rt>う</rt></ruby>まれて 1<ruby>週<rt>しゅう</rt></ruby><ruby>間<rt>かん</rt></ruby>",
      file: "assets/orangutan-umare.webp",
      title: "File:Nanga with male baby.jpg",
      author: "mt7",
      license: "CC BY 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
      source: "https://commons.wikimedia.org/wiki/File:Nanga_with_male_baby.jpg",
      changes: "切りぬき（4:3）・縮小（800×600）・WebP に 変換",
      alt: "わらの 下で おかあさんに だかれて いる、生まれて 1週間の ボルネオオランウータンの 赤ちゃん（顔は おかあさんの 手で 半分 かくれて いる。スロバキアの ボイニツェ動物園）"
    },
    {
      stage: "sodachi",
      age: "",
      file: "assets/orangutan-sodachi.webp",
      title: "File:Baby Orangutan.jpg",
      author: "Nngowen",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source: "https://commons.wikimedia.org/wiki/File:Baby_Orangutan.jpg",
      changes: "切りぬき・縮小・ファイルを かるく する ための わずかな ぼかし",
      alt: "おかあさんの 毛に つつまれて、目の まわりと 口の まわりの 色が うすい オランウータンの 赤ちゃんが こちらを 見て いる",
      main: true
    },
    {
      stage: "otona",
      age: "",
      file: "assets/orangutan-otona.webp",
      title: "File:Male Orangutan - Rusti (9165300228).jpg",
      author: "Daniel Ramirez from Honolulu, USA",
      license: "CC BY 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
      source: "https://commons.wikimedia.org/wiki/File:Male_Orangutan_-_Rusti_(9165300228).jpg",
      changes: "切りぬき（4:3）・縮小（800×600）・WebP に 変換・ファイルを かるく する ための わずかな ぼかし",
      alt: "しばふの 上に すわる、ほおが 大きく はり出した おとなの おすの オランウータン（アメリカの ホノルル動物園）"
    }
  ],
  panda: [
    {
      stage: "umare",
      age: "<ruby>生<rt>う</rt></ruby>まれて 1<ruby>週間<rt>しゅうかん</rt></ruby>くらい",
      file: "assets/panda-umare.webp",
      title: "File:Chengdu-pandas-d18.jpg",
      author: "Colegota",
      license: "CC BY-SA 2.5 ES",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/2.5/es/",
      source: "https://commons.wikimedia.org/wiki/File:Chengdu-pandas-d18.jpg",
      changes: "切りぬき（4:3）・拡大（800×600）・WebP に 変換",
      alt: "保育器の タオルの 上で ねむる、生まれて 1週間くらいの ジャイアントパンダの 赤ちゃん。毛が まだ うすく、はだが ピンク色に 見える（中国・成都の パンダ繁殖研究基地）"
    },
    {
      stage: "sodachi",
      age: "<ruby>生<rt>う</rt></ruby>まれて 5か<ruby>月<rt>げつ</rt></ruby>",
      file: "assets/panda-sodachi.webp",
      title: "File:Panda Mom and cub play (25114209140).jpg",
      author: "J. Young Photos",
      license: "Public domain",
      licenseUrl: "https://creativecommons.org/publicdomain/mark/1.0/",
      source: "https://commons.wikimedia.org/wiki/File:Panda_Mom_and_cub_play_(25114209140).jpg",
      changes: "切りぬき・縮小",
      alt: "おかあさんに だきかかえられて いる、生まれて 5か月ごろの パンダの 赤ちゃん",
      main: true
    },
    {
      stage: "otona",
      age: "",
      file: "assets/panda-otona.webp",
      title: "File:Berlin-BaoBao1-Asio.jpg",
      author: "Asio otus",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      source: "https://commons.wikimedia.org/wiki/File:Berlin-BaoBao1-Asio.jpg",
      changes: "切りぬき（4:3）・縮小（800×600）・WebP に 変換",
      alt: "地面に すわって ニンジンを 食べる、おとなの ジャイアントパンダ（ベルリン動物園に いた バオバオ。1978年 生まれ）"
    }
  ],
  tiger: [
    {
      stage: "sodachi",
      age: "",
      file: "assets/tiger-sodachi.webp",
      title: "File:Indian tiger cub.jpg",
      author: "Tjdeena",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source: "https://commons.wikimedia.org/wiki/File:Indian_tiger_cub.jpg",
      changes: "切りぬき・縮小",
      alt: "青い 目で こちらを 見て いる、小さな トラの 子ども（インドの 動物園で とった ベンガルトラ）",
      main: true
    },
    {
      stage: "otona",
      age: "",
      file: "assets/tiger-otona.webp",
      title: "File:Bengal tiger (Panthera tigris tigris) female.jpg",
      author: "Charles J. Sharp",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source: "https://commons.wikimedia.org/wiki/File:Bengal_tiger_(Panthera_tigris_tigris)_female.jpg",
      changes: "切りぬき（4:3）・縮小（800×600）・ファイルを かるく するため 背景を わずかに ぼかし・WebP に 変換",
      alt: "草はらを 歩く、おとなの めすの ベンガルトラ（インドの カーナ国立公園）"
    }
  ],
  macaque: [
    {
      stage: "sodachi",
      age: "",
      file: "assets/macaque-sodachi.webp",
      title: "File:Snow monkey baby milk time.jpg",
      author: "Daisuke tashiro",
      license: "CC BY-SA 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/",
      source: "https://commons.wikimedia.org/wiki/File:Snow_monkey_baby_milk_time.jpg",
      changes: "切りぬき・縮小",
      alt: "おかあさんの むねに だかれて おちちを のむ ニホンザルの 赤ちゃん",
      main: true
    },
    {
      stage: "otona",
      age: "",
      file: "assets/macaque-otona.webp",
      title: "File:Macaca fuscata 166252187.jpg",
      author: "Mark Bolnik",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
      source: "https://commons.wikimedia.org/wiki/File:Macaca_fuscata_166252187.jpg",
      changes: "切りぬき（4:3）・縮小（800×600）・ファイルを かるく するため 背景を わずかに ぼかし・WebP に 変換",
      alt: "雪の 森で、木の そばに すわって こちらを 見る ニホンザル（おとな）"
    }
  ],
  koala: [
    {
      stage: "sodachi",
      age: "",
      file: "assets/koala-sodachi.webp",
      title: "File:Koala and joey.jpg",
      author: "Benjamint444",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      source: "https://commons.wikimedia.org/wiki/File:Koala_and_joey.jpg",
      changes: "切りぬき・縮小・ファイルを かるく するため わずかに ぼかし",
      alt: "ユーカリの 木の 上で、おかあさんの せなかに つかまって いる コアラの 子ども",
      main: true
    },
    {
      stage: "otona",
      age: "",
      file: "assets/koala-otona.webp",
      title: "File:Maloo.jpg",
      author: "Cburnett",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      source: "https://commons.wikimedia.org/wiki/File:Maloo.jpg",
      changes: "切りぬき（4:3）・縮小（800×600）・WebP に 変換",
      alt: "木の えだに もたれて まるくなって ねむる、おとなの おすの コアラ（サンディエゴ動物園の マルー）"
    }
  ],
  penguin: [
    {
      stage: "sodachi",
      age: "",
      file: "assets/penguin-sodachi.webp",
      title: "File:EmperorPenguinChick.jpg",
      author: "Mtpaley",
      license: "CC BY 2.5",
      licenseUrl: "https://creativecommons.org/licenses/by/2.5/",
      source: "https://commons.wikimedia.org/wiki/File:EmperorPenguinChick.jpg",
      changes: "縮小",
      alt: "おやの 足の 上に のって いる、小さな コウテイペンギンの ひな（白黒写真）",
      main: true
    },
    {
      stage: "otona",
      age: "",
      file: "assets/penguin-otona.webp",
      title: "File:Manchot Empereur.jpg",
      author: "TESSIER Ewan",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source: "https://commons.wikimedia.org/wiki/File:Manchot_Empereur.jpg",
      changes: "切りぬき（4:3）・縮小（800×600）・WebP に 変換",
      alt: "氷の 上に まっすぐ 立つ、おとなの コウテイペンギン。うしろに なかまの むれが 見える（南極・デュモン・デュルビル基地）"
    }
  ],
  polarbear: [
    {
      stage: "sodachi",
      age: "<ruby>生<rt>う</rt></ruby>まれて 4か<ruby>月<rt>げつ</rt></ruby>",
      file: "assets/polarbear-sodachi.webp",
      title: "File:Eisbär Flocke.jpg",
      author: "Freak-Line-Community",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source: "https://commons.wikimedia.org/wiki/File:Eisb%C3%A4r_Flocke.jpg",
      changes: "切りぬき・縮小",
      alt: "水べで 水を のぞきこんで いる、生まれて 4か月くらいの ホッキョクグマの 赤ちゃん",
      main: true
    },
    {
      stage: "otona",
      age: "",
      file: "assets/polarbear-otona.webp",
      title: "File:Polar bear near Sjuøyane with a typical gesture assessing the situation.jpg",
      author: "Andreas Weith",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source: "https://commons.wikimedia.org/wiki/File:Polar_bear_near_Sju%C3%B8yane_with_a_typical_gesture_assessing_the_situation.jpg",
      changes: "切りぬき（4:3）・縮小（800×600）・WebP に 変換",
      alt: "海に うかぶ 氷の 上に 立ち、鼻を 上に 向けて においを かぐ ホッキョクグマ（ノルウェー・スバールバル諸島）"
    }
  ],
  seaotter: [
    {
      stage: "umare",
      age: "<ruby>生<rt>う</rt></ruby>まれて 1<ruby>日<rt>にち</rt></ruby>か 2<ruby>日<rt>か</rt></ruby>",
      file: "assets/seaotter-umare.webp",
      title: "File:Mother sea otter with rare twin baby pups (9139425522).jpg",
      author: "Mike Baird from Morro Bay, USA",
      license: "CC BY 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
      source: "https://commons.wikimedia.org/wiki/File:Mother_sea_otter_with_rare_twin_baby_pups_(9139425522).jpg",
      changes: "切りぬき（4:3）・縮小（800×600）・WebP に 変換",
      alt: "海に あおむけに ういた おかあさんの むねの 上に のる、生まれて 1日か 2日の ふたごの ラッコの 赤ちゃん（アメリカ・モロベイ）",
      main: true
    },
    {
      stage: "sodachi",
      age: "",
      file: "assets/seaotter-sodachi.webp",
      title: "File:Sea otters at Point Pinos (12320).jpg",
      author: "Rhododendrites",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source: "https://commons.wikimedia.org/wiki/File:Sea_otters_at_Point_Pinos_(12320).jpg",
      changes: "切りぬき（4:3）・縮小（800×600）・ファイルを かるく するため わずかに ぼかし・WebP に 変換",
      alt: "海べの 岩の 上で、おとなの ラッコ（左）の よこに ねそべる、大きく なった ラッコの 子ども（アメリカ・カリフォルニアの モントレー湾）"
    },
    {
      stage: "otona",
      age: "",
      file: "assets/seaotter-otona.webp",
      title: "File:California Sea Otter (30265783205).jpg",
      author: "Bureau of Land Management (mypubliclands)",
      license: "CC BY 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
      source: "https://commons.wikimedia.org/wiki/File:California_Sea_Otter_(30265783205).jpg",
      changes: "切りぬき（4:3）・縮小（800×600）・WebP に 変換",
      alt: "海藻の ういた 海に あおむけに うかび、前足で 顔を かくして 休む ラッコ（アメリカ・カリフォルニア）"
    }
  ],
  dolphin: [
    {
      stage: "sodachi",
      age: "",
      file: "assets/dolphin-sodachi.webp",
      title: "File:Common Bottlenose Dolphin Mother and Baby.jpg",
      author: "Paul Harrison",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source: "https://commons.wikimedia.org/wiki/File:Common_Bottlenose_Dolphin_Mother_and_Baby.jpg",
      changes: "切りぬき・縮小",
      alt: "すきとおった 海で、おかあさんの そばを およぎながら 水の 上に 顔を 出した、色の うすい ハンドウイルカの 赤ちゃん",
      main: true
    },
    {
      stage: "otona",
      age: "",
      file: "assets/dolphin-otona.webp",
      title: "File:010 Atlantic bottlenose dolphin jumping at Pelican point Photo by Giles Laurent.jpg",
      author: "Giles Laurent",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source: "https://commons.wikimedia.org/wiki/File:010_Atlantic_bottlenose_dolphin_jumping_at_Pelican_point_Photo_by_Giles_Laurent.jpg",
      changes: "切りぬき（4:3）・縮小（800×600）・WebP に 変換",
      alt: "海から 体ごと 高く とび上がる ハンドウイルカ（ナミビアの ペリカンポイント）"
    }
  ],
  hippo: [
    {
      stage: "umare",
      age: "<ruby>生<rt>う</rt></ruby>まれて 1<ruby>週間<rt>しゅうかん</rt></ruby>くらい",
      file: "assets/hippo-umare.webp",
      title: "File:Mother and very small baby hippo.jpg",
      author: "Frank Wouters",
      license: "CC BY 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
      source: "https://commons.wikimedia.org/wiki/File:Mother_and_very_small_baby_hippo.jpg",
      changes: "切りぬき・縮小",
      alt: "水の 中で 草を 食べて いる おかあさんに 顔を よせる、生まれて 1週間くらいの カバの 赤ちゃん（ベルギーの アントワープ動物園の イマニ）",
      main: true
    },
    {
      stage: "sodachi",
      age: "<ruby>生<rt>う</rt></ruby>まれて 2か<ruby>月<rt>げつ</rt></ruby>くらい",
      file: "assets/hippo-sodachi.webp",
      title: "File:Imani first walk outdoors (785707440).jpg",
      author: "belgianchocolate from antwerpen, belgium",
      license: "CC BY 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
      source: "https://commons.wikimedia.org/wiki/File:Imani_first_walk_outdoors_(785707440).jpg",
      changes: "切りぬき（4:3）・縮小（800×600）・背景の 一部を ぼかし・WebP に 変換",
      alt: "水べの 台の 上を 歩く カバの 子どもと、水の 中から 見まもる おとなの カバ（生まれて 2か月くらいの イマニ。ベルギーの アントワープ動物園）"
    },
    {
      stage: "otona",
      age: "",
      file: "assets/hippo-otona.webp",
      title: "File:Hippopotamus in Chobe National Park 03.jpg",
      author: "Bernard Gagnon",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source: "https://commons.wikimedia.org/wiki/File:Hippopotamus_in_Chobe_National_Park_03.jpg",
      changes: "切りぬき（4:3）・縮小（800×600）・ファイルを かるく するため 背景を わずかに ぼかし・WebP に 変換",
      alt: "草はらで 草を 食べる、おとなの カバ（ボツワナの チョベ国立公園）"
    }
  ],
  seal: [
    {
      stage: "sodachi",
      age: "",
      file: "assets/seal-sodachi.webp",
      title: "File:Spotted seal mother and pup in the Bering Sea.jpg",
      author: "NOAA Fisheries",
      license: "Public domain",
      licenseUrl: "https://creativecommons.org/publicdomain/mark/1.0/",
      source: "https://commons.wikimedia.org/wiki/File:Spotted_seal_mother_and_pup_in_the_Bering_Sea.jpg",
      changes: "切りぬき・縮小",
      alt: "海に うかぶ こおりの 上で、もようの ある おかあさんの そばに ねそべる ゴマフアザラシの 赤ちゃん",
      main: true
    },
    {
      stage: "otona",
      age: "",
      file: "assets/seal-otona.webp",
      title: "File:Phoca largha Bering Sea 1.jpg",
      author: "jomilo75",
      license: "CC BY 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
      source: "https://commons.wikimedia.org/wiki/File:Phoca_largha_Bering_Sea_1.jpg",
      changes: "切りぬき（4:3）・WebP に 変換",
      alt: "氷の 上に はらばいに なった、黒い はん点もようの ゴマフアザラシ（アラスカ・ベーリング海）"
    }
  ],
  cow: [
    {
      stage: "umare",
      age: "<ruby>生<rt>う</rt></ruby>まれて 1<ruby>日<rt>にち</rt></ruby>",
      file: "assets/cow-umare.webp",
      title: "File:Holstein cow with one-day calf 01.jpg",
      author: "Witia",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source: "https://commons.wikimedia.org/wiki/File:Holstein_cow_with_one-day_calf_01.jpg",
      changes: "切りぬき（4:3。おかあさんの 耳の 番号札が 入らない ように）・800×600 に 拡大・軽い ぼかし・WebP に 変換",
      alt: "わらの 上で ねて いる、生まれて 1日の ホルスタインの 子牛と、そばに 立つ おかあさんの 足",
      main: true
    },
    {
      stage: "sodachi",
      age: "",
      file: "assets/cow-sodachi.webp",
      title: "File:Holstein Cow by Roshan Patel.jpg",
      author: "Roshan Patel",
      license: "CC0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source: "https://commons.wikimedia.org/wiki/File:Holstein_Cow_by_Roshan_Patel.jpg",
      changes: "切りぬき（4:3）・縮小（800×600）・WebP に 変換",
      alt: "赤い 頭絡を つけて 草地を 走って くる、白と 黒の ホルスタインの 子牛"
    },
    {
      stage: "otona",
      age: "",
      file: "assets/cow-otona.webp",
      title: "File:Two cattle near Wantastiquet Mountain.jpg",
      author: "redjar – jared benedict",
      license: "CC BY-SA 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/",
      source: "https://commons.wikimedia.org/wiki/File:Two_cattle_near_Wantastiquet_Mountain.jpg",
      changes: "切りぬき（4:3。右の 1頭だけ）・800×600 に 拡大・軽い ぼかし・WebP に 変換",
      alt: "牧草地で 頭を 下げて 草を 食べる、白と 黒の ホルスタイン 1頭"
    }
  ],
  horse: [
    {
      stage: "umare",
      age: "",
      file: "assets/horse-umare.webp",
      title: "File:Fazenda do IZ em Colina (49195236168).jpg",
      author: "Daniel Guimarães/AgriculturaSP（Flickr: agriculturasp）",
      license: "CC BY 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
      source: "https://commons.wikimedia.org/wiki/File:Fazenda_do_IZ_em_Colina_(49195236168).jpg",
      changes: "切りぬき（4:3）・縮小（800×600）・WebP に 変換",
      alt: "草を 食べる おかあさんうまの そばに 立つ、生まれた ばかりの 茶色の 子うま"
    },
    {
      stage: "sodachi",
      age: "",
      file: "assets/horse-sodachi.webp",
      title: "File:Foal (18217113239).jpg",
      author: "Rob Mitchell",
      license: "CC0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source: "https://commons.wikimedia.org/wiki/File:Foal_(18217113239).jpg",
      changes: "切りぬき（4:3）・800×600 に 縮小・軽い ぼかし・WebP に 変換",
      alt: "ぼくじょうの 土の 上で、足を のばして すわって いる 白っぽい 子うま",
      main: true
    },
    {
      stage: "otona",
      age: "",
      file: "assets/horse-otona.webp",
      title: "File:Gallop.jpg",
      author: "Opittman",
      license: "CC0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source: "https://commons.wikimedia.org/wiki/File:Gallop.jpg",
      changes: "切りぬき（4:3）・縮小（800×600）・WebP に 変換",
      alt: "かれ草の 牧場を かける、こげ茶色の サラブレッドの めすうま"
    }
  ],
  pig: [
    {
      stage: "umare",
      age: "",
      file: "assets/pig-umare.webp",
      title: "File:Pueblo31D.jpg",
      author: "Diego Cabrera",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source: "https://commons.wikimedia.org/wiki/File:Pueblo31D.jpg",
      changes: "切りぬき（4:3）・縮小（800×600）・WebP に 変換",
      alt: "柵の むこうで、よこに なった おかあさんぶたの おちちを のむ、生まれた ばかりの 子ぶたたち"
    },
    {
      stage: "sodachi",
      age: "",
      file: "assets/pig-sodachi.webp",
      title: "File:Sow with piglet.jpg",
      author: "Scott Bauer, USDA",
      license: "Public domain",
      licenseUrl: "https://creativecommons.org/publicdomain/mark/1.0/",
      source: "https://commons.wikimedia.org/wiki/File:Sow_with_piglet.jpg",
      changes: "切りぬき（4:3。おかあさんの 耳の 札が 入らない ように）・800×600 に 縮小・WebP に 変換",
      alt: "おかあさんぶたの おなかの 下で、おちちを のんで いる ピンク色の 子ぶた",
      main: true
    },
    {
      stage: "otona",
      age: "",
      file: "assets/pig-otona.webp",
      title: "File:Cochon domestique (Sus scrofa domesticus) (2).jpg",
      author: "Gzen92",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source: "https://commons.wikimedia.org/wiki/File:Cochon_domestique_(Sus_scrofa_domesticus)_(2).jpg",
      changes: "切りぬき（4:3）・縮小（800×600）・軽い ぼかし・WebP に 変換",
      alt: "ほりかえした 土の 上を 歩く、白い おとなの めすぶた"
    }
  ],
  sheep: [
    {
      stage: "umare",
      age: "",
      file: "assets/sheep-umare.webp",
      title: "File:Ewe and newborn lamb at Cregneash - geograph.org.uk - 4880932.jpg",
      author: "Neil Theasby",
      license: "CC BY-SA 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/",
      source: "https://commons.wikimedia.org/wiki/File:Ewe_and_newborn_lamb_at_Cregneash_-_geograph.org.uk_-_4880932.jpg",
      changes: "切りぬき（4:3。おかあさんの 耳の 札が 入らない ように）・800×600 に 縮小・軽い ぼかし・WebP に 変換",
      alt: "草の 上で、おかあさんの よこに すわって いる ひつじの 赤ちゃん",
      main: true
    },
    {
      stage: "sodachi",
      age: "",
      file: "assets/sheep-sodachi.webp",
      title: "File:Hauslamm auf Deich bei Tettens.jpg",
      author: "Jacek Rużyczka",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source: "https://commons.wikimedia.org/wiki/File:Hauslamm_auf_Deich_bei_Tettens.jpg",
      changes: "切りぬき（4:3）・縮小（800×600）・WebP に 変換",
      alt: "海べの 土手の 草地に 立つ、白い ひつじの 子ども"
    },
    {
      stage: "otona",
      age: "",
      file: "assets/sheep-otona.webp",
      title: "File:Ovella. Galiza.jpg",
      author: "Luis Miguel Bugallo Sánchez (Lmbuga)",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      source: "https://commons.wikimedia.org/wiki/File:Ovella._Galiza.jpg",
      changes: "切りぬき（4:3）・縮小（800×600）・軽い ぼかし・WebP に 変換",
      alt: "草地に よこ向きに 立つ、毛の のびた 白い おとなの ひつじ"
    }
  ],
  goat: [
    {
      stage: "umare",
      age: "<ruby>生<rt>う</rt></ruby>まれて 2<ruby>日<rt>か</rt></ruby>",
      file: "assets/goat-umare.webp",
      title: "File:Chevreau de Tozeur (2).jpg",
      author: "Tsaag Valren",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source: "https://commons.wikimedia.org/wiki/File:Chevreau_de_Tozeur_(2).jpg",
      changes: "切りぬき（4:3）・縮小（800×600）・軽い ぼかし・WebP に 変換",
      alt: "わらの 上で ねそべる、耳の たれた 茶色の 子やぎ",
      main: true
    },
    {
      stage: "sodachi",
      age: "<ruby>生<rt>う</rt></ruby>まれて 6か<ruby>月<rt>げつ</rt></ruby>",
      file: "assets/goat-sodachi.webp",
      title: "File:Kid at kasarani estate.jpg",
      author: "Ngangaesther",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source: "https://commons.wikimedia.org/wiki/File:Kid_at_kasarani_estate.jpg",
      changes: "切りぬき（4:3）・拡大（800×600）・WebP に 変換",
      alt: "石の かべの 前で、平らな 石の 上に 立つ、茶色と 白の 子やぎ（生まれて 6か月。ケニア）"
    },
    {
      stage: "otona",
      age: "",
      file: "assets/goat-otona.webp",
      title: "File:Capra domestica.jpg",
      author: "PROPOLI87",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source: "https://commons.wikimedia.org/wiki/File:Capra_domestica.jpg",
      changes: "切りぬき（4:3）・縮小（800×600）・軽い ぼかし・WebP に 変換",
      alt: "草むらに 立つ、つのと あごひげの ある 白い おとなの やぎ"
    }
  ],
  dog: [
    {
      stage: "umare",
      age: "<ruby>生<rt>う</rt></ruby>まれて 5<ruby>日<rt>か</rt></ruby>",
      file: "assets/dog-umare.webp",
      title: "File:Cur puppies.JPG",
      author: "Boksi",
      license: "CC BY 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
      source: "https://commons.wikimedia.org/wiki/File:Cur_puppies.JPG",
      changes: "縮小（960×720 の サムネイルから 800×600）・WebP に 変換",
      alt: "毛の しきものの 上で、目を とじて かたまって ねむる、生まれて 5日の 子いぬたち",
      main: true
    },
    {
      stage: "sodachi",
      age: "<ruby>生<rt>う</rt></ruby>まれて 3か<ruby>月<rt>げつ</rt></ruby>くらい",
      file: "assets/dog-sodachi.webp",
      title: "File:Choclolate Labrador Retriever puppy 12 weeks.jpg",
      author: "Rob Hanson",
      license: "CC BY 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
      source: "https://commons.wikimedia.org/wiki/File:Choclolate_Labrador_Retriever_puppy_12_weeks.jpg",
      changes: "切りぬき（4:3）・縮小（800×600）・WebP に 変換",
      alt: "草の 上に ふせて 白い ものを くわえた、チョコレート色の ラブラドール・レトリバーの 子いぬ"
    },
    {
      stage: "otona",
      age: "",
      file: "assets/dog-otona.webp",
      title: "File:Chocolate Labrador Retriever.jpg",
      author: "Tλε Rαnδom Eδιτor",
      license: "Public domain",
      licenseUrl: "https://creativecommons.org/publicdomain/mark/1.0/",
      source: "https://commons.wikimedia.org/wiki/File:Chocolate_Labrador_Retriever.jpg",
      changes: "切りぬき（4:3）・800×600 に 拡大（960 の サムネイルから）・軽い ぼかし・WebP に 変換",
      alt: "草地に 立って こちらを 見る、チョコレート色の ラブラドール・レトリバー"
    }
  ],
  cat: [
    {
      stage: "umare",
      age: "<ruby>生<rt>う</rt></ruby>まれて 5<ruby>日<rt>か</rt></ruby>",
      file: "assets/cat-umare.webp",
      title: "File:5-day-old kittens 11.jpg",
      author: "0x010C",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source: "https://commons.wikimedia.org/wiki/File:5-day-old_kittens_11.jpg",
      changes: "切りぬき（4:3）・800×600 に 縮小・WebP に 変換",
      alt: "おかあさんねこの そばで、かさなりあって ねむる 生まれて 5日の 子ねこたち。目は とじて いる",
      main: true
    },
    {
      stage: "sodachi",
      age: "<ruby>生<rt>う</rt></ruby>まれて 3か<ruby>月<rt>げつ</rt></ruby>",
      file: "assets/cat-sodachi.webp",
      title: "File:Pequeña gatita atigrada.jpg",
      author: "Azul Pagnotta",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source: "https://commons.wikimedia.org/wiki/File:Peque%C3%B1a_gatita_atigrada.jpg",
      changes: "切りぬき（4:3）・縮小（800×600）・WebP に 変換",
      alt: "前足を のばして こちらを 見る、しまもようの 子ねこ"
    },
    {
      stage: "otona",
      age: "",
      file: "assets/cat-otona.webp",
      title: "File:20200816 Kot domowy, na polu w Rżuchowie, świętokrzyskie 0803 3618.jpg",
      author: "Jakub Hałun",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source: "https://commons.wikimedia.org/wiki/File:20200816_Kot_domowy,_na_polu_w_R%C5%BCuchowie,_%C5%9Bwi%C4%99tokrzyskie_0803_3618.jpg",
      changes: "切りぬき（4:3）・縮小（800×600）・軽い ぼかし・WebP に 変換",
      alt: "かりとった わらの 上に 立って こちらを 見る、しまもようの おとなの ねこ"
    }
  ],
  rabbit: [
    {
      stage: "umare",
      age: "",
      file: "assets/rabbit-umare.webp",
      title: "File:Newborn baby rabbit in India 04.jpg",
      author: "Pinakpani",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source: "https://commons.wikimedia.org/wiki/File:Newborn_baby_rabbit_in_India_04.jpg",
      changes: "縮小（800×600）・WebP に 変換",
      alt: "赤い 布の 上で ねむる、毛の みじかい 生まれた ばかりの 白い 子うさぎ。目は とじて いる"
    },
    {
      stage: "sodachi",
      age: "",
      file: "assets/rabbit-sodachi.webp",
      title: "File:GVB Voedster met jong.jpg",
      author: "GerardM（Dutch Wikipedia）",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      source: "https://commons.wikimedia.org/wiki/File:GVB_Voedster_met_jong.jpg",
      changes: "縮小（1280×960 の サムネイルから 800×600）・WebP に 変換",
      alt: "わらの 上に いる、オレンジ色の おかあさんうさぎと 2ひきの 子うさぎ",
      main: true
    },
    {
      stage: "otona",
      age: "",
      file: "assets/rabbit-otona.webp",
      title: "File:Heimtier 004 2023 08 26.jpg",
      author: "Friedrich Haag",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source: "https://commons.wikimedia.org/wiki/File:Heimtier_004_2023_08_26.jpg",
      changes: "切りぬき（4:3）・縮小（800×600）・軽い ぼかし・WebP に 変換",
      alt: "石だたみの 上に すわる、白と 茶色の もようの おとなの うさぎ"
    }
  ],
  guineapig: [
    {
      stage: "umare",
      age: "<ruby>生<rt>う</rt></ruby>まれて 1<ruby>日<rt>にち</rt></ruby>",
      file: "assets/guineapig-umare.webp",
      title: "File:Cochons d'inde de 24H.jpg",
      author: "J-Luc",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      source: "https://commons.wikimedia.org/wiki/File:Cochons_d%27inde_de_24H.jpg",
      changes: "切りぬき（4:3）・縮小（800×600）・WebP に 変換",
      alt: "手のひらに のった、生まれて 1日の 2ひきの モルモットの 赤ちゃん。毛が 生えて いて、目を あけて いる",
      main: true
    },
    {
      stage: "sodachi",
      age: "",
      file: "assets/guineapig-sodachi.webp",
      title: "File:Young quinea pigs.JPG",
      author: "Marzper（Czech Wikipedia）",
      license: "Public domain",
      licenseUrl: "https://creativecommons.org/publicdomain/mark/1.0/",
      source: "https://commons.wikimedia.org/wiki/File:Young_quinea_pigs.JPG",
      changes: "縮小（800×600）・WebP に 変換",
      alt: "木くずと 草の 上に いる、白・黒・茶色の もようの モルモットの 子ども"
    },
    {
      stage: "otona",
      age: "",
      file: "assets/guineapig-otona.webp",
      title: "File:A white, orange and black guinea pig.jpg",
      author: "Rex tremendae majestatis",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source: "https://commons.wikimedia.org/wiki/File:A_white,_orange_and_black_guinea_pig.jpg",
      changes: "切りぬき（4:3）・縮小（800×600）・WebP に 変換",
      alt: "小屋の すみに いる、白・オレンジ・黒の もようの おとなの モルモット"
    }
  ],
  hamster: [
    {
      stage: "umare",
      age: "<ruby>生<rt>う</rt></ruby>まれて 1<ruby>週間<rt>しゅうかん</rt></ruby>に ならない",
      file: "assets/hamster-umare.webp",
      title: "File:Hamster with babies.jpg",
      author: "Jaksmata at English Wikipedia",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      source: "https://commons.wikimedia.org/wiki/File:Hamster_with_babies.jpg",
      changes: "切りぬき（4:3）・800×600 に 縮小・WebP に 変換",
      alt: "木くずの 上で、トンネルから 顔を 出した おかあさんの ゴールデンハムスターと、生まれて 1週間に ならない 2ひきの 赤ちゃん",
      main: true
    },
    {
      stage: "sodachi",
      age: "",
      file: "assets/hamster-sodachi.webp",
      title: "File:Juvenile Female Mesocricetus auratus in Pet Store enclosure, Illinois, USA.jpg",
      author: "Wschlitz",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
      source: "https://commons.wikimedia.org/wiki/File:Juvenile_Female_Mesocricetus_auratus_in_Pet_Store_enclosure,_Illinois,_USA.jpg",
      changes: "切りぬき（4:3。耳から 前足まで）・縮小（960 の サムネイルから 800×600）・WebP に 変換",
      alt: "床材の 上で 後ろ足で 立ち、こちらを 見る ゴールデンハムスターの 子ども（顔と 前足の あたり）"
    },
    {
      stage: "otona",
      age: "<ruby>生<rt>う</rt></ruby>まれて 1<ruby>年<rt>ねん</rt></ruby>くらい",
      file: "assets/hamster-otona.webp",
      title: "File:Golden hamster side 1.jpg",
      author: "Adamjennison111（English Wikipedia）",
      license: "CC BY 2.5",
      licenseUrl: "https://creativecommons.org/licenses/by/2.5/",
      source: "https://commons.wikimedia.org/wiki/File:Golden_hamster_side_1.jpg",
      changes: "切りぬき（4:3）・縮小（800×600）・WebP に 変換",
      alt: "うすい 水色の 背景の 前で よこを 向く、おとなの ゴールデンハムスター"
    }
  ]
};
