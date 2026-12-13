/* =========================================================================
   zukan-data.js — どうぶつの ページの 中身（30しゅ）

   ■ 1しゅ ぶんの かたち
     catch  名まえの 下に 出る ひとこと
     pages  見出し（h）と 文（s）。3〜5つ
       s.k  その 文が なにに ついて 書いて あるかの 目じるし。**画面には 出さない**
            ookisa 大きさ / me 目や 耳 / oya おかあさんと くらべて / ugoki うごき /
            nomu おちち / taberu じぶんで たべる / o それ いがい
            （材料が たりて いるかを tools/check-zukan.mjs が 見る ためだけに つかう）
     kazu   かずで 見る（l 見出し / v 数）
     omosa  生まれた ときの おもさ [いちばん かるい, いちばん おもい]（グラム）。おもさくらべに つかう
     src    しらべた 資料（おとなの かたへ に 出る）

   ■ 書く ときの きまり（くわしくは README.md。node tools/check-zukan.mjs が 見る）
     ・教科書の 型（「〜ぐらいの 大きさです。目や 耳は、〜」）に しない
     ・見出しと ひとことに 観点の ことば（大きさ・目・耳・にて・そっくり・おちち）を つかわない
     ・1文だけ 書きぬかれても 通じる ように、主語を 入れる（「これは」「その」で はじめない）
     ・分かち書き。漢字は 1・2年生の 字だけ、すべて <ruby>
     ・事実は 公式の 資料で たしかめ、src に 2つ いじょう 書く。数には「やく」「くらい」

   ■ 文は 教科書や 市販の 図鑑の 文を 写さず、動物園・水族館・大学・研究機関・省庁・
     業界団体の 資料で しらべた 事実から 新しく 書いた。1しゅずつ、書いた 担当とは
     べつの 担当が 出典で たしかめ直して いる。
   ========================================================================= */
window.zukanData = {
  lion: {
    catch: "なかまと むれを つくって くらす <ruby>大<rt>おお</rt></ruby>きな ネコ",
    pages: [
      { h: "そうげんの むれ", s: [
        { k: "o", t: "ライオンは、おもに アフリカの そうげんで、なかまと むれを つくって くらして います。" },
        { k: "o", t: "ライオンは、インドの <ruby>森<rt>もり</rt></ruby>にも すこしだけ すんで います。" },
        { k: "o", t: "ライオンの むれでは、おもに めすが かりを して、<ruby>子<rt>こ</rt></ruby>どもを そだてます。" }
      ] },
      { h: "しずかな かくれがで", s: [
        { k: "o", t: "ライオンの おかあさんは、むれから はなれた しずかな ところで <ruby>赤<rt>あか</rt></ruby>ちゃんを うみます。" },
        { k: "me", t: "<ruby>生<rt>う</rt></ruby>まれた ばかりの ライオンの <ruby>赤<rt>あか</rt></ruby>ちゃんは、まだ <ruby>目<rt>め</rt></ruby>が <ruby>見<rt>み</rt></ruby>えません。" },
        { k: "ookisa", t: "ライオンの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>生<rt>う</rt></ruby>まれた とき 1から 2キログラムくらいの おもさです。" },
        { k: "ookisa", t: "ライオンの <ruby>赤<rt>あか</rt></ruby>ちゃんの おもさは、<ruby>牛<rt>ぎゅう</rt></ruby>にゅうパック <ruby>1本<rt>いっぽん</rt></ruby>から <ruby>2本<rt>にほん</rt></ruby>ぶんくらいです。" },
        { k: "o", t: "ライオンの おかあさんは、<ruby>赤<rt>あか</rt></ruby>ちゃんが <ruby>2か月<rt>にかげつ</rt></ruby>くらいに なるまで、かくれがに かくして そだてます。" }
      ] },
      { h: "はんてんもようの <ruby>毛<rt>け</rt></ruby>", s: [
        { k: "oya", t: "ライオンの <ruby>赤<rt>あか</rt></ruby>ちゃんの <ruby>毛<rt>け</rt></ruby>には、こい <ruby>色<rt>いろ</rt></ruby>の まるい はんてんが あります。" },
        { k: "oya", t: "ライオンの はんてんは、<ruby>大<rt>おお</rt></ruby>きく なるに つれて だんだん うすく なります。" },
        { k: "me", t: "ライオンの <ruby>赤<rt>あか</rt></ruby>ちゃんの <ruby>目<rt>め</rt></ruby>は、<ruby>生<rt>う</rt></ruby>まれて <ruby>2週間<rt>にしゅうかん</rt></ruby>くらいまでに あきます。" }
      ] },
      { h: "よちよち あるきから", s: [
        { k: "ugoki", t: "ライオンの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>生<rt>う</rt></ruby>まれて <ruby>2週間<rt>にしゅうかん</rt></ruby>くらいで あるきはじめます。" },
        { k: "ugoki", t: "ライオンの <ruby>子<rt>こ</rt></ruby>どもは、<ruby>1か月<rt>いっかげつ</rt></ruby>くらいで はしれるように なります。" }
      ] },
      { h: "かりを おぼえる まで", s: [
        { k: "nomu", t: "ライオンの <ruby>子<rt>こ</rt></ruby>どもは、<ruby>3か月<rt>さんかげつ</rt></ruby>くらいから、おとなが とった <ruby>肉<rt>にく</rt></ruby>も たべはじめます。" },
        { k: "nomu", t: "ライオンの <ruby>子<rt>こ</rt></ruby>どもは、<ruby>6か月<rt>ろっかげつ</rt></ruby>くらいまで おかあさんの おちちを のみます。" },
        { k: "taberu", t: "ライオンの <ruby>子<rt>こ</rt></ruby>どもは、<ruby>1年<rt>いちねん</rt></ruby>くらいで、おとなの かりに くわわるように なります。" }
      ] }
    ],
    kazu: [
      { l: "<ruby>生<rt>う</rt></ruby>まれた ときの おもさ", v: "1から 2キログラムくらい" },
      { l: "おとなの おもさ（おす）", v: "150から 250キログラムくらい" },
      { l: "おとなの おもさ（めす）", v: "120から 180キログラムくらい" },
      { l: "いちどに <ruby>生<rt>う</rt></ruby>まれる かず", v: "1から <ruby>4頭<rt>よんとう</rt></ruby>くらい" }
    ],
    omosa: [1000, 2000],
    src: [
      { n: "Smithsonian's National Zoo「Lion」", u: "https://nationalzoo.si.edu/animals/lion" },
      { n: "San Diego Zoo Wildlife Alliance「Lion」", u: "https://animals.sandiegozoo.org/animals/lion" },
      { n: "San Diego Zoo Wildlife Alliance Kids「Learning to be lions」", u: "https://kids.sandiegozoo.org/node/304" },
      { n: "Denver Zoo Conservation Alliance「African Lion」", u: "https://denverzoo.org/animals/african-lion/" },
      { n: "Oregon Zoo「Lion」", u: "https://www.oregonzoo.org/animals/lion" },
      { n: "Lion Landscapes「Lion Cubs」", u: "https://www.lionlandscapes.org/lion-cubs" }
    ]
  },

  zebra: {
    catch: "しろと くろの しまもようが めじるしの うまの なかま",
    pages: [
      { h: "そうげんを むれで", s: [
        { k: "o", t: "しまうまは、アフリカの そうげんで むれを つくって くらす、うまの なかまです。" },
        { k: "o", t: "しまうまの しまもようは、<ruby>1頭<rt>いっとう</rt></ruby>ずつ ちがいます。" }
      ] },
      { h: "<ruby>生<rt>う</rt></ruby>まれた ばかりの しまうま", s: [
        { k: "ookisa", t: "しまうまの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>生<rt>う</rt></ruby>まれた とき 30から 40キログラムくらいの おもさです。" },
        { k: "o", t: "しまうまの おかあさんは、<ruby>赤<rt>あか</rt></ruby>ちゃんが <ruby>生<rt>う</rt></ruby>まれると、しばらく むれから すこし はなれて すごします。" },
        { k: "me", t: "しまうまの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>生<rt>う</rt></ruby>まれて まもない ころに、おかあさんの しまもようを <ruby>見<rt>み</rt></ruby>て おぼえます。" },
        { k: "ookisa", t: "しまうまの <ruby>赤<rt>あか</rt></ruby>ちゃんの おもさは、<ruby>中<rt>なか</rt></ruby>みの <ruby>入<rt>はい</rt></ruby>った ランドセル 8こから 10こぶんくらいです。" }
      ] },
      { h: "<ruby>茶色<rt>ちゃいろ</rt></ruby>っぽい しま", s: [
        { k: "oya", t: "しまうまの <ruby>赤<rt>あか</rt></ruby>ちゃんの しまは、おとなより <ruby>茶色<rt>ちゃいろ</rt></ruby>っぽい <ruby>色<rt>いろ</rt></ruby>を して います。" },
        { k: "oya", t: "しまうまの <ruby>赤<rt>あか</rt></ruby>ちゃんの <ruby>毛<rt>け</rt></ruby>は、おとなより ふさふさして います。" },
        { k: "ugoki", t: "しまうまの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>生<rt>う</rt></ruby>まれて <ruby>15分<rt>じゅうごふん</rt></ruby>くらいで <ruby>立<rt>た</rt></ruby>ちあがります。" },
        { k: "nomu", t: "しまうまの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>生<rt>う</rt></ruby>まれて <ruby>1時間<rt>いちじかん</rt></ruby>くらいの うちに、はじめて おちちを のみます。" },
        { k: "ugoki", t: "しまうまの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>生<rt>う</rt></ruby>まれて <ruby>1時間<rt>いちじかん</rt></ruby>くらいで はしれるように なります。" }
      ] },
      { h: "<ruby>草<rt>くさ</rt></ruby>を たべはじめる ころ", s: [
        { k: "taberu", t: "しまうまの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>生<rt>う</rt></ruby>まれて <ruby>1週間<rt>いっしゅうかん</rt></ruby>から <ruby>2週間<rt>にしゅうかん</rt></ruby>くらいで <ruby>草<rt>くさ</rt></ruby>を たべはじめます。" },
        { k: "nomu", t: "しまうまの <ruby>子<rt>こ</rt></ruby>どもは、<ruby>7か月<rt>ななかげつ</rt></ruby>から <ruby>1年4か月<rt>いちねんよんかげつ</rt></ruby>くらいまで おちちを のみます。" },
        { k: "o", t: "しまうまの むれには、ふつう おすが <ruby>1頭<rt>いっとう</rt></ruby> いて、むれを まもります。" }
      ] }
    ],
    kazu: [
      { l: "<ruby>生<rt>う</rt></ruby>まれた ときの おもさ", v: "30から 40キログラムくらい" },
      { l: "おとなの おもさ", v: "170から 340キログラムくらい" }
    ],
    omosa: [30000, 40000],
    src: [
      { n: "San Diego Zoo Wildlife Alliance「Zebra」", u: "https://animals.sandiegozoo.org/animals/zebra" },
      { n: "Zoo Atlanta「Plains Zebra」", u: "https://zooatlanta.org/animal/plains-zebra/" },
      { n: "The Maryland Zoo「Plains Zebra」", u: "https://www.marylandzoo.org/animal/plains-zebra/" },
      { n: "Pittsburgh Zoo & Aquarium「Grant's Zebra」", u: "https://www.pittsburghzoo.org/animal/zebra-grants/" },
      { n: "Columbus Zoo「Grant's zebra」", u: "https://www.columbuszoo.org/animals/grants-zebra" },
      { n: "African Wildlife Foundation「Zebra」", u: "https://www.awf.org/wildlife-conservation/zebra" }
    ]
  },

  kangaroo: {
    catch: "おなかの ふくろで <ruby>子<rt>こ</rt></ruby>どもを そだてる どうぶつ",
    pages: [
      { h: "オーストラリアの そうげんで", s: [
        { k: "o", t: "アカカンガルーは、オーストラリアの かわいた そうげんに すんで います。" },
        { k: "o", t: "アカカンガルーの おすは <ruby>赤<rt>あか</rt></ruby>っぽい <ruby>毛<rt>け</rt></ruby>の <ruby>色<rt>いろ</rt></ruby>で、めすは <ruby>青<rt>あお</rt></ruby>っぽい はいいろの ことが おおいです。" }
      ] },
      { h: "<ruby>小<rt>ちい</rt></ruby>さな <ruby>小<rt>ちい</rt></ruby>さな <ruby>赤<rt>あか</rt></ruby>ちゃん", s: [
        { k: "ookisa", t: "アカカンガルーの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>生<rt>う</rt></ruby>まれた とき 1グラムも ない おもさです。" },
        { k: "oya", t: "<ruby>生<rt>う</rt></ruby>まれた ばかりの アカカンガルーの <ruby>赤<rt>あか</rt></ruby>ちゃんには、まだ <ruby>毛<rt>け</rt></ruby>が <ruby>生<rt>は</rt></ruby>えて いません。" },
        { k: "ookisa", t: "アカカンガルーの <ruby>赤<rt>あか</rt></ruby>ちゃんの おもさは、<ruby>1円玉<rt>いちえんだま</rt></ruby> 1まいにも ならないくらいです。" },
        { k: "me", t: "アカカンガルーの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>生<rt>う</rt></ruby>まれた ときは まだ <ruby>目<rt>め</rt></ruby>が あいて いません。" },
        { k: "ookisa", t: "アカカンガルーの <ruby>赤<rt>あか</rt></ruby>ちゃんの <ruby>体<rt>からだ</rt></ruby>の ながさは、2センチメートルくらいです。" }
      ] },
      { h: "ふくろまでの たび", s: [
        { k: "ugoki", t: "アカカンガルーの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>生<rt>う</rt></ruby>まれると <ruby>前<rt>まえ</rt></ruby>あしで おかあさんの <ruby>毛<rt>け</rt></ruby>を つかみながら、ふくろまで のぼります。" },
        { k: "o", t: "アカカンガルーの <ruby>赤<rt>あか</rt></ruby>ちゃんが ふくろに たどりつくまでは、<ruby>3分<rt>さんぷん</rt></ruby>くらいです。" },
        { k: "nomu", t: "アカカンガルーの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>2か月<rt>にかげつ</rt></ruby>ほど、ふくろの <ruby>中<rt>なか</rt></ruby>で おちちの <ruby>出<rt>で</rt></ruby>る ところに すいついたまま すごします。" }
      ] },
      { h: "ふくろから <ruby>顔<rt>かお</rt></ruby>を <ruby>出<rt>だ</rt></ruby>す ひ", s: [
        { k: "ugoki", t: "アカカンガルーの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>生<rt>う</rt></ruby>まれて <ruby>5か月<rt>ごかげつ</rt></ruby>くらいで、はじめて ふくろから <ruby>顔<rt>かお</rt></ruby>を <ruby>出<rt>だ</rt></ruby>します。" },
        { k: "taberu", t: "アカカンガルーの <ruby>子<rt>こ</rt></ruby>どもは、ふくろから <ruby>顔<rt>かお</rt></ruby>を <ruby>出<rt>だ</rt></ruby>すように なると まもなく、ふくろの <ruby>中<rt>なか</rt></ruby>から <ruby>草<rt>くさ</rt></ruby>を たべはじめます。" },
        { k: "ugoki", t: "アカカンガルーの <ruby>子<rt>こ</rt></ruby>どもは、<ruby>生<rt>う</rt></ruby>まれて <ruby>8か月<rt>はちかげつ</rt></ruby>くらいで、ふくろを <ruby>出<rt>で</rt></ruby>て くらすように なります。" },
        { k: "nomu", t: "アカカンガルーの <ruby>子<rt>こ</rt></ruby>どもは、ふくろを <ruby>出<rt>で</rt></ruby>た あとも、<ruby>1年<rt>いちねん</rt></ruby>くらいまで おちちを のみます。" }
      ] }
    ],
    kazu: [
      { l: "<ruby>生<rt>う</rt></ruby>まれた ときの おもさ", v: "1グラムも ないくらい" },
      { l: "<ruby>生<rt>う</rt></ruby>まれた ときの ながさ", v: "2センチメートルくらい" },
      { l: "おとなの おもさ（おす）", v: "60から 90キログラムくらい" },
      { l: "おとなの おもさ（めす）", v: "25から 40キログラムくらい" }
    ],
    omosa: [0.75, 1],
    src: [
      { n: "Australian Museum「Red Kangaroo」", u: "https://australian.museum/learn/animals/mammals/red-kangaroo/" },
      { n: "Taronga Conservation Society Australia「Red Kangaroo」", u: "https://taronga.org.au/animals/kangaroo-wallaby" },
      { n: "CSIROpedia「Birth of the red kangaroo (1965)」", u: "https://csiropedia.csiro.au/birth-red-kangaroo-1965/" },
      { n: "San Diego Zoo Wildlife Alliance Library「Red Kangaroo Fact Sheet: Reproduction & Development」", u: "https://ielc.libguides.com/sdzg/factsheets/redkangaroo/reproduction" },
      { n: "名古屋市東山動植物園「ワークシート（カンガルー）」", u: "https://www.higashiyama.city.nagoya.jp/document/group/worksheet05.pdf" },
      { n: "Zoos Victoria Healesville Sanctuary「Kangaroo Country」", u: "https://www.zoo.org.au/healesville/habitats/kangaroo-country/" }
    ]
  },

  giraffe: {
    catch: "<ruby>首<rt>くび</rt></ruby>と あしが ながい、せの いちばん <ruby>高<rt>たか</rt></ruby>い どうぶつ",
    pages: [
      { h: "アフリカの そうげんで", s: [
        { k: "o", t: "キリンは、アフリカの そうげんに すんで います。" },
        { k: "o", t: "キリンは、せかいで いちばん せの <ruby>高<rt>たか</rt></ruby>い どうぶつです。" },
        { k: "o", t: "キリンは、45から 50センチメートルくらいも ある ながい したで、<ruby>木<rt>き</rt></ruby>の はを まきとって たべます。" }
      ] },
      { h: "<ruby>生<rt>う</rt></ruby>まれた ばかりの キリン", s: [
        { k: "ookisa", t: "キリンの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>生<rt>う</rt></ruby>まれた とき 50から 70キログラムくらいの おもさです。" },
        { k: "me", t: "キリンの <ruby>赤<rt>あか</rt></ruby>ちゃんの <ruby>目<rt>め</rt></ruby>は、おとなに なるまでに、2ばいくらいの <ruby>大<rt>おお</rt></ruby>きさに そだちます。" },
        { k: "ookisa", t: "キリンの <ruby>赤<rt>あか</rt></ruby>ちゃんの おもさは、おとなの <ruby>人<rt>ひと</rt></ruby> <ruby>1人<rt>ひとり</rt></ruby>ぶんくらいです。" },
        { k: "oya", t: "キリンの <ruby>赤<rt>あか</rt></ruby>ちゃんには、<ruby>生<rt>う</rt></ruby>まれた ときから あみめの もようが あります。" },
        { k: "oya", t: "キリンの <ruby>赤<rt>あか</rt></ruby>ちゃんの もようの <ruby>形<rt>かたち</rt></ruby>には、おかあさんと にた ところが あります。" }
      ] },
      { h: "すぐに <ruby>立<rt>た</rt></ruby>ちあがる", s: [
        { k: "ookisa", t: "キリンの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>生<rt>う</rt></ruby>まれた ときから せの <ruby>高<rt>たか</rt></ruby>さが 180センチメートルくらい あります。" },
        { k: "ugoki", t: "キリンの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>生<rt>う</rt></ruby>まれて <ruby>1時間<rt>いちじかん</rt></ruby>くらいの うちに <ruby>立<rt>た</rt></ruby>ちあがります。" },
        { k: "ugoki", t: "キリンの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>立<rt>た</rt></ruby>ちあがると まもなく、はしる ことも できるように なります。" },
        { k: "o", t: "キリンの <ruby>赤<rt>あか</rt></ruby>ちゃんの <ruby>頭<rt>あたま</rt></ruby>の つのは、<ruby>生<rt>う</rt></ruby>まれた ときは やわらかく、<ruby>頭<rt>あたま</rt></ruby>に ねて います。" }
      ] },
      { h: "<ruby>子<rt>こ</rt></ruby>どもたちの あつまり", s: [
        { k: "o", t: "キリンの <ruby>子<rt>こ</rt></ruby>どもたちは、あつまって <ruby>1頭<rt>いっとう</rt></ruby>の おとなに <ruby>見<rt>み</rt></ruby>まもられる ことが あります。" },
        { k: "taberu", t: "キリンの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>生<rt>う</rt></ruby>まれて <ruby>1週間<rt>いっしゅうかん</rt></ruby>から <ruby>4か月<rt>よんかげつ</rt></ruby>くらいの あいだに、<ruby>木<rt>き</rt></ruby>の はを たべはじめます。" },
        { k: "nomu", t: "キリンの <ruby>子<rt>こ</rt></ruby>どもは、<ruby>1年<rt>いちねん</rt></ruby>くらいまで おかあさんの おちちを のみます。" },
        { k: "o", t: "キリンの <ruby>子<rt>こ</rt></ruby>どもは、<ruby>生<rt>う</rt></ruby>まれてから <ruby>1年<rt>いちねん</rt></ruby>で、せの <ruby>高<rt>たか</rt></ruby>さが 2ばいちかくに なります。" }
      ] }
    ],
    kazu: [
      { l: "<ruby>生<rt>う</rt></ruby>まれた ときの おもさ", v: "50から 70キログラムくらい" },
      { l: "<ruby>生<rt>う</rt></ruby>まれた ときの せ", v: "180センチメートルくらい" },
      { l: "おとなの おもさ", v: "700から 1900キログラムくらい" },
      { l: "おとなの せの <ruby>高<rt>たか</rt></ruby>さ", v: "430から 550センチメートルくらい" }
    ],
    omosa: [50000, 70000],
    src: [
      { n: "Giraffe Conservation Foundation「Baby giraffe: your questions, answered」", u: "https://giraffeconservation.org/facts-about-giraffe/faqs-about-baby-giraffe/" },
      { n: "San Diego Zoo Wildlife Alliance「Giraffe」", u: "https://animals.sandiegozoo.org/animals/giraffe" },
      { n: "Denver Zoo Conservation Alliance「Reticulated Giraffe」", u: "https://denverzoo.org/animals/reticulated-giraffe/" },
      { n: "African Wildlife Foundation「Giraffe」", u: "https://www.awf.org/wildlife-conservation/giraffe" },
      { n: "Penn State News「Giraffe babies inherit spot patterns from their mothers」", u: "https://www.psu.edu/news/research/story/giraffe-babies-inherit-spot-patterns-their-mothers" },
      { n: "University of Pretoria Repository「Orbit orientation and eye morphometrics in giraffes」", u: "https://repository.up.ac.za/bitstreams/47a4d91a-a57d-41f4-b2a6-d6ed0b08f7cb/download" },
      { n: "Animal Diversity Web（University of Michigan）「Grzimek's Animal Life: Giraffidae（creche）」", u: "https://animaldiversity.org/collections/contributors/Grzimek_mammals/Giraffidae/v12_id136_con_creche/" }
    ]
  },

  elephant: {
    catch: "りくに すむ どうぶつで いちばん <ruby>大<rt>おお</rt></ruby>きい どうぶつ",
    pages: [
      { h: "めすが みちびく むれ", s: [
        { k: "o", t: "アフリカゾウは、りくに すむ どうぶつの なかで、いちばん <ruby>大<rt>おお</rt></ruby>きな どうぶつです。" },
        { k: "o", t: "アフリカゾウは、アフリカの そうげんや <ruby>林<rt>はやし</rt></ruby>に すんで います。" },
        { k: "o", t: "アフリカゾウの むれは、いちばん としうえの めすが みちびきます。" }
      ] },
      { h: "<ruby>生<rt>う</rt></ruby>まれた ばかりの ぞう", s: [
        { k: "o", t: "アフリカゾウの <ruby>赤<rt>あか</rt></ruby>ちゃんは、おかあさんの おなかの <ruby>中<rt>なか</rt></ruby>に <ruby>2年<rt>にねん</rt></ruby>ちかく いてから <ruby>生<rt>う</rt></ruby>まれます。" },
        { k: "ookisa", t: "アフリカゾウの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>生<rt>う</rt></ruby>まれた とき 90から 120キログラムくらいの おもさです。" },
        { k: "oya", t: "アフリカゾウの <ruby>赤<rt>あか</rt></ruby>ちゃんの <ruby>体<rt>からだ</rt></ruby>には、<ruby>毛<rt>け</rt></ruby>が たくさん <ruby>生<rt>は</rt></ruby>えて います。" },
        { k: "ookisa", t: "アフリカゾウの <ruby>赤<rt>あか</rt></ruby>ちゃんの おもさは、<ruby>1年生<rt>いちねんせい</rt></ruby> <ruby>5人<rt>ごにん</rt></ruby>ぶんくらいです。" },
        { k: "me", t: "アフリカゾウの <ruby>赤<rt>あか</rt></ruby>ちゃんの <ruby>耳<rt>みみ</rt></ruby>の うらがわは、<ruby>生<rt>う</rt></ruby>まれた ばかりの ころ、ピンク<ruby>色<rt>いろ</rt></ruby>を して います。" }
      ] },
      { h: "すぐに <ruby>立<rt>た</rt></ruby>って あるく", s: [
        { k: "oya", t: "アフリカゾウの <ruby>赤<rt>あか</rt></ruby>ちゃんの はなは、おとなに くらべて ずっと みじかいです。" },
        { k: "ugoki", t: "アフリカゾウの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>生<rt>う</rt></ruby>まれて <ruby>20分<rt>にじゅっぷん</rt></ruby>から <ruby>30分<rt>さんじゅっぷん</rt></ruby>くらいで <ruby>立<rt>た</rt></ruby>ちあがります。" },
        { k: "ugoki", t: "アフリカゾウの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>立<rt>た</rt></ruby>ちあがってから <ruby>1時間<rt>いちじかん</rt></ruby>くらいで あるけるように なります。" },
        { k: "o", t: "アフリカゾウの むれでは、わかい めすたちも <ruby>赤<rt>あか</rt></ruby>ちゃんの せわを <ruby>手<rt>て</rt></ruby>つだいます。" }
      ] },
      { h: "はなの つかいかた", s: [
        { k: "nomu", t: "アフリカゾウの <ruby>赤<rt>あか</rt></ruby>ちゃんは、はなでは なく <ruby>口<rt>くち</rt></ruby>で おちちを のみます。" },
        { k: "o", t: "アフリカゾウの <ruby>赤<rt>あか</rt></ruby>ちゃんが はなを おもいどおりに つかえるように なるには、なんか<ruby>月<rt>げつ</rt></ruby>から <ruby>1年<rt>いちねん</rt></ruby>くらい かかります。" },
        { k: "taberu", t: "アフリカゾウの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>生<rt>う</rt></ruby>まれて なんか<ruby>月<rt>げつ</rt></ruby>か たつと、<ruby>草<rt>くさ</rt></ruby>などを <ruby>口<rt>くち</rt></ruby>に <ruby>入<rt>い</rt></ruby>れて ためしはじめます。" },
        { k: "nomu", t: "アフリカゾウの <ruby>子<rt>こ</rt></ruby>どもは、<ruby>2年<rt>にねん</rt></ruby>から <ruby>3年<rt>さんねん</rt></ruby>くらい おかあさんの おちちを のみます。" }
      ] }
    ],
    kazu: [
      { l: "<ruby>生<rt>う</rt></ruby>まれた ときの おもさ", v: "90から 120キログラムくらい" },
      { l: "<ruby>生<rt>う</rt></ruby>まれた ときの せ", v: "1メートルくらい" },
      { l: "おとなの おもさ（おす）", v: "4000から 7000キログラムくらい" },
      { l: "おとなの おもさ（めす）", v: "4000キログラムくらいまで" }
    ],
    omosa: [90000, 120000],
    src: [
      { n: "WWF「African savanna elephants」", u: "https://www.worldwildlife.org/species/elephant/african-elephant/african-savanna-elephant/" },
      { n: "San Diego Zoo Wildlife Alliance「Elephant」", u: "https://animals.sandiegozoo.org/animals/elephant" },
      { n: "San Diego Zoo Wildlife Alliance ブログ「Baby Elephants are “Awwww”fully Cute!」（2018年）", u: "https://adminblogs.sandiegozoo.org/2018/08/30/baby-elephants-are-awwww-fully-cute/" },
      { n: "Zoo Atlanta「African Savanna Elephant」", u: "https://zooatlanta.org/animal/african-elephant/" },
      { n: "The Maryland Zoo「African Savanna Elephant」", u: "https://www.marylandzoo.org/animal/african-elephant/" },
      { n: "ElephantVoices「Elephant Social Learning」", u: "https://www.elephantvoices.org/elephant-social-learning" },
      { n: "Sheldrick Wildlife Trust「Neonates: The Fragile Beginnings of Nature's Titans」（2025年11月）", u: "https://www.sheldrickwildlifetrust.org/news/fieldnotes/november-2025" },
      { n: "Sheldrick Wildlife Trust「About Elephants」", u: "https://www.sheldrickwildlifetrust.org/about/species-we-protect-elephants" },
      { n: "Sheldrick Wildlife Trust「Lorian」", u: "https://www.sheldrickwildlifetrust.org/orphans/lorian" },
      { n: "Sheldrick Wildlife Trust「Kithaka」", u: "https://www.sheldrickwildlifetrust.org/orphans/kithaka" }
    ]
  },

  cheetah: {
    catch: "りくで いちばん はやく はしる どうぶつ",
    pages: [
      { h: "アフリカの そうげんで", s: [
        { k: "o", t: "チーターは、アフリカの そうげんなどに すむ、ネコの なかまです。" },
        { k: "o", t: "チーターは、りくに すむ どうぶつの <ruby>中<rt>なか</rt></ruby>で、いちばん はやく はしります。" }
      ] },
      { h: "<ruby>草<rt>くさ</rt></ruby>むらで <ruby>生<rt>う</rt></ruby>まれた <ruby>赤<rt>あか</rt></ruby>ちゃん", s: [
        { k: "o", t: "チーターの おかあさんは、いちどに 3びきから 5ひきくらいの <ruby>赤<rt>あか</rt></ruby>ちゃんを うみます。" },
        { k: "ookisa", t: "チーターの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>生<rt>う</rt></ruby>まれた とき 150から 400グラムくらいで、りんご 1こほどの おもさです。" },
        { k: "me", t: "チーターの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>目<rt>め</rt></ruby>が とじた まま <ruby>生<rt>う</rt></ruby>まれて きます。" }
      ] },
      { h: "おかあさんの ひっこし", s: [
        { k: "ugoki", t: "チーターの おかあさんは、<ruby>赤<rt>あか</rt></ruby>ちゃんの <ruby>首<rt>くび</rt></ruby>の うしろを <ruby>口<rt>くち</rt></ruby>で くわえて、べつの かくれがへ はこびます。" },
        { k: "me", t: "チーターの <ruby>赤<rt>あか</rt></ruby>ちゃんの <ruby>目<rt>め</rt></ruby>は、<ruby>生<rt>う</rt></ruby>まれて <ruby>4日<rt>よっか</rt></ruby>から <ruby>2週間<rt>にしゅうかん</rt></ruby>くらいで ひらきます。" },
        { k: "ugoki", t: "チーターの <ruby>子<rt>こ</rt></ruby>どもは、<ruby>生<rt>う</rt></ruby>まれて <ruby>6週間<rt>ろくしゅうかん</rt></ruby>くらいから、おかあさんの あとに ついて あるくように なります。" },
        { k: "oya", t: "チーターの <ruby>赤<rt>あか</rt></ruby>ちゃんの せなかには、はいいろの ながい <ruby>毛<rt>け</rt></ruby>が あり、おとなとは ちがう すがたを して います。" }
      ] },
      { h: "かりの れんしゅう", s: [
        { k: "o", t: "チーターの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>生<rt>う</rt></ruby>まれて <ruby>6週間<rt>ろくしゅうかん</rt></ruby>くらいから、<ruby>肉<rt>にく</rt></ruby>も たべはじめます。" },
        { k: "nomu", t: "チーターの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>生<rt>う</rt></ruby>まれて <ruby>3か月<rt>さんかげつ</rt></ruby>から <ruby>5か月<rt>ごかげつ</rt></ruby>くらいまで、おかあさんの おちちを のみます。" },
        { k: "o", t: "チーターの <ruby>子<rt>こ</rt></ruby>どもは、<ruby>1年<rt>いちねん</rt></ruby>くらいから、おかあさんの かりに くわわって、かりの しかたを おぼえます。" },
        { k: "taberu", t: "チーターの <ruby>子<rt>こ</rt></ruby>どもは、<ruby>1年<rt>いちねん</rt></ruby>はんから <ruby>2年<rt>にねん</rt></ruby>くらいで おかあさんと わかれ、じぶんで かりを するように なります。" }
      ] }
    ],
    kazu: [
      { l: "<ruby>生<rt>う</rt></ruby>まれた ときの おもさ", v: "150から 400グラムくらい" },
      { l: "おとなの おもさ", v: "35から 65キログラムくらい" },
      { l: "いちどに <ruby>生<rt>う</rt></ruby>まれる かず", v: "ふつう 3から 5ひきくらい" }
    ],
    omosa: [150, 400],
    src: [
      { n: "Smithsonian's National Zoo and Conservation Biology Institute「Cheetah」", u: "https://nationalzoo.si.edu/animals/cheetah" },
      { n: "Smithsonian's National Zoo「'They're All the Brave One': Keepers on the SCBI Cheetah Cubs」", u: "https://nationalzoo.si.edu/news/news/theyre-all-brave-one-keepers-scbi-cheetah-cubs" },
      { n: "Smithsonian's National Zoo「Cheetah Cubdate #8: Meat for Meals」", u: "https://nationalzoo.si.edu/animals/news/cheetah-cubdate-8-meat-meals" },
      { n: "San Diego Zoo Wildlife Alliance「Cheetah」", u: "https://animals.sandiegozoo.org/animals/cheetah" },
      { n: "Cheetah Conservation Fund「About Cheetahs」", u: "https://cheetah.org/learn/about-cheetahs/" },
      { n: "Cheetah Conservation Fund「Cheetah Facts」", u: "https://cheetah.org/uk/cheetahfacts/" },
      { n: "Cheetah Conservation Fund「CHEETAHS: A predator's role in the ecosystem — Teacher's Resource Guide」", u: "https://cheetah.org/cheetah-2019/wp-content/uploads/sites/6/2020/09/CCF-Teacher-Resource-Guide_FINAL.pdf" },
      { n: "Cheetah Conservation Fund Canada「What is the Key to Cheetah Cubs' Survival?」", u: "https://cheetah.org/canada/2019/04/02/the-key-to-cheetah-cubs-survival/" },
      { n: "Denver Zoo Conservation Alliance「Cheetah（ファクトシート）」", u: "https://denverzoo.org/wp-content/uploads/2018/09/Cheetah.pdf" }
    ]
  },

  rhino: {
    catch: "アフリカの そうげんで <ruby>草<rt>くさ</rt></ruby>を たべる <ruby>大<rt>おお</rt></ruby>きな どうぶつ",
    pages: [
      { h: "<ruby>草<rt>くさ</rt></ruby>を たべる シロサイ", s: [
        { k: "o", t: "シロサイは、アフリカの そうげんに すんで います。" },
        { k: "o", t: "シロサイは、ひろくて たいらな くちびるで、じめんの <ruby>草<rt>くさ</rt></ruby>を むしって たべます。" }
      ] },
      { h: "<ruby>生<rt>う</rt></ruby>まれた ばかりの シロサイ", s: [
        { k: "o", t: "シロサイの おかあさんは、<ruby>16か月<rt>じゅうろっかげつ</rt></ruby>くらい、おなかの <ruby>中<rt>なか</rt></ruby>で <ruby>赤<rt>あか</rt></ruby>ちゃんを そだてます。" },
        { k: "ookisa", t: "シロサイの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>生<rt>う</rt></ruby>まれた とき 40から 60キログラムくらいの おもさが あります。" },
        { k: "ookisa", t: "シロサイの <ruby>赤<rt>あか</rt></ruby>ちゃんの おもさは、<ruby>1年生<rt>いちねんせい</rt></ruby> <ruby>2人<rt>ふたり</rt></ruby>から <ruby>3人<rt>さんにん</rt></ruby>ぶんくらいです。" },
        { k: "ugoki", t: "シロサイの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>生<rt>う</rt></ruby>まれて <ruby>1時間<rt>いちじかん</rt></ruby>ほどで <ruby>立<rt>た</rt></ruby>ちあがり、おちちを のもうと します。" }
      ] },
      { h: "おかあさんの まえを あるく", s: [
        { k: "oya", t: "シロサイの <ruby>赤<rt>あか</rt></ruby>ちゃんには、<ruby>生<rt>う</rt></ruby>まれた とき まだ つのが ありません。" },
        { k: "me", t: "シロサイの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>生<rt>う</rt></ruby>まれた ばかりの ころから <ruby>大<rt>おお</rt></ruby>きな <ruby>耳<rt>みみ</rt></ruby>を して います。" },
        { k: "o", t: "シロサイは、<ruby>目<rt>め</rt></ruby>は あまり よく <ruby>見<rt>み</rt></ruby>えませんが、<ruby>耳<rt>みみ</rt></ruby>は とても よく ききます。" },
        { k: "ugoki", t: "シロサイの <ruby>子<rt>こ</rt></ruby>どもは、おかあさんの すぐ まえを あるく ことが おおいです。" }
      ] },
      { h: "どろあびと <ruby>草<rt>くさ</rt></ruby>の ごはん", s: [
        { k: "taberu", t: "シロサイの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>生<rt>う</rt></ruby>まれて <ruby>2か月<rt>にかげつ</rt></ruby>くらいで <ruby>草<rt>くさ</rt></ruby>を たべはじめます。" },
        { k: "o", t: "シロサイは、どろの <ruby>中<rt>なか</rt></ruby>で ころがって、<ruby>日<rt>ひ</rt></ruby>ざしや <ruby>虫<rt>むし</rt></ruby>から <ruby>体<rt>からだ</rt></ruby>を まもります。" },
        { k: "nomu", t: "シロサイの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>1年<rt>いちねん</rt></ruby>から <ruby>2年<rt>にねん</rt></ruby>くらい、おかあさんの おちちを のみます。" },
        { k: "o", t: "シロサイの <ruby>子<rt>こ</rt></ruby>どもは、<ruby>2年<rt>にねん</rt></ruby>から <ruby>3年<rt>さんねん</rt></ruby>くらい、おかあさんの そばで くらします。" }
      ] }
    ],
    kazu: [
      { l: "<ruby>生<rt>う</rt></ruby>まれた ときの おもさ", v: "40から 60キログラムくらい" },
      { l: "おとなの おもさ", v: "1800から 2700キログラムくらい" },
      { l: "おとなの かたの たかさ", v: "150から 180センチメートルくらい" },
      { l: "いちどに <ruby>生<rt>う</rt></ruby>まれる かず", v: "<ruby>1頭<rt>いっとう</rt></ruby>" }
    ],
    omosa: [40000, 60000],
    src: [
      { n: "San Diego Zoo Wildlife Alliance「White Rhinoceros」", u: "https://animals.sandiegozoo.org/animals/white-rhinoceros" },
      { n: "Save the Rhino International「White Rhino」", u: "https://www.savetherhino.org/rhino-info/rhino-species/white-rhinos/" },
      { n: "International Rhino Foundation「White Rhino」", u: "https://rhinos.org/about-rhinos/rhino-species/white-rhino/" },
      { n: "Zoo Atlanta「Southern White Rhinoceros」", u: "https://zooatlanta.org/animal/southern-white-rhinoceros/" },
      { n: "Taronga Conservation Society Australia「White Rhinoceros」", u: "https://taronga.org.au/animals/white-rhinoceros" },
      { n: "WWF「Wildlife Café: 10 Most-Asked Rhino Questions Answered」", u: "https://www.worldwildlife.org/our-work/wildlife/wildlife-cafe/10-most-asked-rhino-questionsanswered-by-a-wildlife-expert/" },
      { n: "San Diego Zoo Wildlife Alliance ブログ「Three-Day-Old Southern White Rhino Relaxes with Mother」", u: "https://blogs.sandiegozoo.org/2016/04/06/three-day-old-southern-white-rhino-relaxes-with-mother/" }
    ]
  },

  gorilla: {
    catch: "アフリカの <ruby>森<rt>もり</rt></ruby>で、かぞくで くらす どうぶつ",
    pages: [
      { h: "<ruby>森<rt>もり</rt></ruby>の <ruby>中<rt>なか</rt></ruby>の むれ", s: [
        { k: "o", t: "ゴリラは、アフリカの <ruby>森<rt>もり</rt></ruby>に すんで います。" },
        { k: "o", t: "ゴリラの むれは、せなかの <ruby>毛<rt>け</rt></ruby>が <ruby>白<rt>しろ</rt></ruby>っぽい おとなの おすと、めすや <ruby>子<rt>こ</rt></ruby>どもたちで できて います。" }
      ] },
      { h: "<ruby>生<rt>う</rt></ruby>まれた ばかりの ゴリラ", s: [
        { k: "ookisa", t: "ゴリラの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>生<rt>う</rt></ruby>まれた とき 2キログラムくらいで、2リットルの ペットボトル <ruby>1本<rt>いっぽん</rt></ruby>ほどの おもさです。" },
        { k: "ugoki", t: "ゴリラの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>生<rt>う</rt></ruby>まれた ときから、<ruby>手<rt>て</rt></ruby>で おかあさんの むねの <ruby>毛<rt>け</rt></ruby>に しがみつく ことが できます。" },
        { k: "o", t: "ゴリラの おかあさんは、<ruby>赤<rt>あか</rt></ruby>ちゃんが <ruby>生<rt>う</rt></ruby>まれて しばらくの あいだ、むねに だいて ささえます。" },
        { k: "me", t: "ゴリラの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>人<rt>ひと</rt></ruby>の <ruby>赤<rt>あか</rt></ruby>ちゃんと おなじように、だんだん <ruby>目<rt>め</rt></ruby>で ものを おいかけるように なります。" }
      ] },
      { h: "おかあさんの せなかに のって", s: [
        { k: "oya", t: "ゴリラの <ruby>赤<rt>あか</rt></ruby>ちゃんの おしりには、おとなには ない <ruby>白<rt>しろ</rt></ruby>い <ruby>毛<rt>け</rt></ruby>の たばが あります。" },
        { k: "o", t: "ゴリラの おかあさんは、おしりの <ruby>白<rt>しろ</rt></ruby>い <ruby>毛<rt>け</rt></ruby>を <ruby>目<rt>め</rt></ruby>じるしに して、<ruby>赤<rt>あか</rt></ruby>ちゃんを <ruby>見<rt>み</rt></ruby>まもります。" },
        { k: "ugoki", t: "ゴリラの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>生<rt>う</rt></ruby>まれて <ruby>3か月<rt>さんかげつ</rt></ruby>くらいで、はいはいを したり、おかあさんの せなかに のったり します。" }
      ] },
      { h: "まいばん つくる ベッド", s: [
        { k: "taberu", t: "ゴリラの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>生<rt>う</rt></ruby>まれて <ruby>6か月<rt>ろっかげつ</rt></ruby>くらいから、はっぱなどを すこしずつ たべはじめます。" },
        { k: "o", t: "ゴリラは、まいばん ねる まえに、あたらしい ベッドを つくります。" },
        { k: "o", t: "ゴリラの <ruby>赤<rt>あか</rt></ruby>ちゃんは、おかあさんの ベッドで いっしょに ねます。" },
        { k: "nomu", t: "ゴリラの <ruby>赤<rt>あか</rt></ruby>ちゃんは、3さいから 4さいくらいまで、おかあさんの おちちを のみます。" },
        { k: "o", t: "おとなの ゴリラの おすは、めすより ずっと <ruby>大<rt>おお</rt></ruby>きく なります。" }
      ] }
    ],
    kazu: [
      { l: "<ruby>生<rt>う</rt></ruby>まれた ときの おもさ", v: "2キログラムくらい" },
      { l: "おとなの おもさ", v: "70から 180キログラムくらい" },
      { l: "いちどに <ruby>生<rt>う</rt></ruby>まれる かず", v: "<ruby>1頭<rt>いっとう</rt></ruby>" }
    ],
    omosa: [2000, 2000],
    src: [
      { n: "Smithsonian's National Zoo and Conservation Biology Institute「Western lowland gorilla」", u: "https://nationalzoo.si.edu/animals/western-lowland-gorilla" },
      { n: "Smithsonian's National Zoo「Gorilla Group Social Structure」", u: "https://nationalzoo.si.edu/animals/news/gorilla-group-social-structure" },
      { n: "Denver Zoo Conservation Alliance「Western Lowland Gorilla」", u: "https://denverzoo.org/animals/western-lowland-gorilla/" },
      { n: "Zoo Atlanta「Western Lowland Gorilla」", u: "https://zooatlanta.org/animal/western-lowland-gorilla/" },
      { n: "San Diego Zoo Wildlife Alliance Kids「Western lowland gorilla」", u: "https://kids.sandiegozoo.org/index.php/animals/western-lowland-gorilla" },
      { n: "Woodland Park Zoo Blog「What to expect when expecting, with gorilla moms Olympia and Jamani」（2026年4月）", u: "https://blog.zoo.org/2026/04/what-to-expect-when-expecting-with.html" },
      { n: "Woodland Park Zoo Blog「What to expect when expecting a baby gorilla: Akenji edition!」（2024年5月）", u: "https://blog.zoo.org/2024/05/what-to-expect-when-expecting-baby.html" }
    ]
  },

  chimpanzee: {
    catch: "アフリカの <ruby>森<rt>もり</rt></ruby>で、どうぐを つかう どうぶつ",
    pages: [
      { h: "<ruby>森<rt>もり</rt></ruby>で くらす チンパンジー", s: [
        { k: "o", t: "チンパンジーは、アフリカの <ruby>森<rt>もり</rt></ruby>に すんで います。" },
        { k: "o", t: "チンパンジーは、<ruby>木<rt>き</rt></ruby>の えだや <ruby>草<rt>くさ</rt></ruby>の くきを どうぐに して、シロアリを つって たべます。" }
      ] },
      { h: "<ruby>生<rt>う</rt></ruby>まれた ばかりの チンパンジー", s: [
        { k: "o", t: "チンパンジーの おかあさんは、ふつう いちどに <ruby>1頭<rt>いっとう</rt></ruby>の <ruby>赤<rt>あか</rt></ruby>ちゃんを うみます。" },
        { k: "ookisa", t: "チンパンジーの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>生<rt>う</rt></ruby>まれた とき 1から 2キログラムくらいの おもさです。" },
        { k: "ookisa", t: "チンパンジーの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>牛<rt>ぎゅう</rt></ruby>にゅうパック <ruby>1本<rt>いっぽん</rt></ruby>から 2リットルの ペットボトル <ruby>1本<rt>いっぽん</rt></ruby>くらいの おもさです。" },
        { k: "me", t: "チンパンジーの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>生<rt>う</rt></ruby>まれた ばかりの ころ、<ruby>人<rt>ひと</rt></ruby>の <ruby>赤<rt>あか</rt></ruby>ちゃんと おなじように、まだ ものが よく <ruby>見<rt>み</rt></ruby>えません。" },
        { k: "o", t: "チンパンジーの <ruby>赤<rt>あか</rt></ruby>ちゃんの <ruby>目<rt>め</rt></ruby>は、<ruby>1年<rt>いちねん</rt></ruby>くらいの あいだに、ずっと よく <ruby>見<rt>み</rt></ruby>えるように なります。" }
      ] },
      { h: "おかあさんの おなかに つかまって", s: [
        { k: "ugoki", t: "チンパンジーの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>生<rt>う</rt></ruby>まれて なん<ruby>日<rt>にち</rt></ruby>か すると、じぶんの <ruby>力<rt>ちから</rt></ruby>で おかあさんの おなかに しがみつきます。" },
        { k: "oya", t: "チンパンジーの <ruby>赤<rt>あか</rt></ruby>ちゃんの かおは <ruby>毛<rt>け</rt></ruby>が なくて ピンクいろで、<ruby>年<rt>とし</rt></ruby>を とると <ruby>黒<rt>くろ</rt></ruby>っぽく なります。" },
        { k: "ugoki", t: "チンパンジーの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>5か月<rt>ごかげつ</rt></ruby>から <ruby>7か月<rt>ななかげつ</rt></ruby>ごろに なると、おかあさんの せなかに のるように なります。" }
      ] },
      { h: "おかあさんから まなぶ", s: [
        { k: "taberu", t: "チンパンジーの <ruby>子<rt>こ</rt></ruby>どもは、3さいくらいに なると、じぶんで たべものを とって たべる じかんが ながく なります。" },
        { k: "nomu", t: "チンパンジーの <ruby>子<rt>こ</rt></ruby>どもは、3さいから 5さいくらいまで、おかあさんの おちちを のみます。" },
        { k: "o", t: "チンパンジーの <ruby>子<rt>こ</rt></ruby>どもは、おかあさんの する ことを <ruby>見<rt>み</rt></ruby>て、どうぐの つかいかたを おぼえます。" }
      ] }
    ],
    kazu: [
      { l: "<ruby>生<rt>う</rt></ruby>まれた ときの おもさ", v: "1から 2キログラムくらい" },
      { l: "おとなの おもさ", v: "30から 60キログラムくらい" },
      { l: "いちどに <ruby>生<rt>う</rt></ruby>まれる かず", v: "ふつう <ruby>1頭<rt>いっとう</rt></ruby>" }
    ],
    omosa: [1000, 2000],
    src: [
      { n: "San Diego Zoo Wildlife Alliance「Chimpanzee」", u: "https://animals.sandiegozoo.org/animals/chimpanzee" },
      { n: "Tulsa Zoo「Chimpanzee」（ファクトシート）", u: "https://tulsazoo.org/wp-content/uploads/2016/03/CHIMPANZEE.pdf" },
      { n: "The Maryland Zoo「Chimpanzee Born at The Maryland Zoo」", u: "https://www.marylandzoo.org/news-and-updates/2019/07/chimpanzee-born-at-the-maryland-zoo/" },
      { n: "Copenhagen Zoo「Chimpanzee」", u: "https://www.zoo.dk/en/animal-encyclopedia/chimpanzee" },
      { n: "名古屋市 報道資料（東山動物園 チンパンジーの解説）", u: "https://www.city.nagoya.jp/houdou/_res/projects/project_houdou/_page_/003/002/161/250602.pdf" },
      { n: "京都大学「チンパンジーは『三にして立つ?』行動研究からわかったチンパンジーの栄養的自立の時期」", u: "https://www.kyoto-u.ac.jp/ja/research-news/2017-03-31" },
      { n: "University of Portsmouth Research Portal「Development of visual acuity in infant chimpanzees」（Bard ほか 1995）", u: "https://researchportal.port.ac.uk/en/publications/development-of-visual-acuity-in-infant-chimpanzees/" },
      { n: "Jane Goodall Institute「Chimpanzee Cultures: Knowledge Passed Through Generations」", u: "https://janegoodall.org/news/chimpanzee-cultures-knowledge-passed-through-generations/" },
      { n: "Jane Goodall Institute「How Jane Changed Science Forever」", u: "https://janegoodall.org/news/how-jane-changed-science-forever/" }
    ]
  },

  orangutan: {
    catch: "<ruby>木<rt>き</rt></ruby>の <ruby>上<rt>うえ</rt></ruby>で くらす、「<ruby>森<rt>もり</rt></ruby>の <ruby>人<rt>ひと</rt></ruby>」",
    pages: [
      { h: "ボルネオと スマトラの <ruby>森<rt>もり</rt></ruby>", s: [
        { k: "o", t: "オランウータンは、ボルネオと スマトラと いう しまの <ruby>森<rt>もり</rt></ruby>に すんで います。" },
        { k: "o", t: "オランウータンと いう <ruby>名前<rt>なまえ</rt></ruby>は、「<ruby>森<rt>もり</rt></ruby>の <ruby>人<rt>ひと</rt></ruby>」と いう いみです。" },
        { k: "o", t: "オランウータンは、<ruby>木<rt>き</rt></ruby>の <ruby>上<rt>うえ</rt></ruby>で くらす どうぶつの <ruby>中<rt>なか</rt></ruby>で、いちばん <ruby>大<rt>おお</rt></ruby>きな どうぶつです。" }
      ] },
      { h: "<ruby>生<rt>う</rt></ruby>まれた ばかりの オランウータン", s: [
        { k: "ookisa", t: "オランウータンの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>生<rt>う</rt></ruby>まれた とき 1500から 2000グラムくらいの おもさです。" },
        { k: "ookisa", t: "オランウータンの <ruby>赤<rt>あか</rt></ruby>ちゃんは、2リットルの ペットボトル <ruby>1本<rt>いっぽん</rt></ruby>くらいの おもさです。" },
        { k: "me", t: "オランウータンの <ruby>赤<rt>あか</rt></ruby>ちゃんの <ruby>目<rt>め</rt></ruby>と <ruby>口<rt>くち</rt></ruby>の まわりは、ピンク<ruby>色<rt>いろ</rt></ruby>を して います。" },
        { k: "oya", t: "オランウータンの <ruby>赤<rt>あか</rt></ruby>ちゃんの かおの <ruby>色<rt>いろ</rt></ruby>は、<ruby>大<rt>おお</rt></ruby>きく なるに つれて こく なり、ちゃいろや <ruby>黒<rt>くろ</rt></ruby>に かわります。" }
      ] },
      { h: "おかあさんと <ruby>森<rt>もり</rt></ruby>の <ruby>中<rt>なか</rt></ruby>へ", s: [
        { k: "ugoki", t: "オランウータンの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>生<rt>う</rt></ruby>まれて しばらくの あいだ、おかあさんの おなかに しっかり つかまって います。" },
        { k: "o", t: "オランウータンの おかあさんは、<ruby>赤<rt>あか</rt></ruby>ちゃんを おなかに つけた まま、<ruby>木<rt>き</rt></ruby>から <ruby>木<rt>き</rt></ruby>へ うつって くだものを さがします。" },
        { k: "oya", t: "オランウータンの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>頭<rt>あたま</rt></ruby>の <ruby>毛<rt>け</rt></ruby>が つんつんと <ruby>上<rt>うえ</rt></ruby>に <ruby>立<rt>た</rt></ruby>って います。" },
        { k: "ugoki", t: "オランウータンの <ruby>子<rt>こ</rt></ruby>どもは、2さいくらいに なると、おかあさんの せなかに のるように なります。" }
      ] },
      { h: "おかあさんを <ruby>見<rt>み</rt></ruby>て おぼえる", s: [
        { k: "taberu", t: "オランウータンの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>3か月<rt>さんかげつ</rt></ruby>から <ruby>6か月<rt>ろっかげつ</rt></ruby>くらいで、おちちの ほかに やわらかい くだものなども たべはじめます。" },
        { k: "nomu", t: "オランウータンの <ruby>子<rt>こ</rt></ruby>どもは、6さいから 8さいくらいまで、おかあさんの おちちを のみます。" },
        { k: "o", t: "オランウータンの <ruby>子<rt>こ</rt></ruby>どもは、たべものの さがしかたや ねる ベッドの つくりかたを、おかあさんを <ruby>見<rt>み</rt></ruby>て おぼえます。" },
        { k: "o", t: "オランウータンの <ruby>子<rt>こ</rt></ruby>どもは、8さいくらいで おかあさんから はなれて くらすように なります。" }
      ] }
    ],
    kazu: [
      { l: "<ruby>生<rt>う</rt></ruby>まれた ときの おもさ", v: "1500から 2000グラムくらい" },
      { l: "おとなの おもさ", v: "35から 100キログラムくらい" }
    ],
    omosa: [1500, 2000],
    src: [
      { n: "Smithsonian's National Zoo and Conservation Biology Institute「Orangutan」", u: "https://nationalzoo.si.edu/animals/orangutan" },
      { n: "Smithsonian's National Zoo「Meet the Orangutans Living at the Smithsonian's National Zoo」", u: "https://nationalzoo.si.edu/animals/news/meet-orangutans-living-smithsonians-national-zoo" },
      { n: "San Diego Zoo Wildlife Alliance「Orangutan」", u: "https://animals.sandiegozoo.org/animals/orangutan" },
      { n: "SeaWorld Parks & Entertainment「All About Orangutans - Care of Young」", u: "https://seaworld.org/animals/all-about/orangutan/care-of-young/" },
      { n: "Orangutan Foundation International「Orangutan Behavior」", u: "https://orangutan.org/orangutans/orangutan-behavior/" },
      { n: "Max Planck Society「Orangutan mothers help offspring to learn」", u: "https://www.mpg.de/17986047" },
      { n: "久世濃子（国立科学博物館）「オランウータンってどんな『ヒト』？」（東山動植物園 講演資料）", u: "https://www.higashiyama.city.nagoya.jp/document/evolution/31th_forum.pdf" },
      { n: "旭川市旭山動物園「おめでとう！リアン！！」", u: "https://www.city.asahikawa.hokkaido.jp/asahiyamazoo/news-blog/blog/genchannikki/d0551981.html" }
    ]
  },

  panda: {
    catch: "<ruby>中国<rt>ちゅうごく</rt></ruby>の <ruby>山<rt>やま</rt></ruby>で <ruby>竹<rt>たけ</rt></ruby>を たべて くらす どうぶつ",
    pages: [
      { h: "<ruby>竹<rt>たけ</rt></ruby>の <ruby>森<rt>もり</rt></ruby>に くらす パンダ", s: [
        { k: "o", t: "パンダは、<ruby>中国<rt>ちゅうごく</rt></ruby>の <ruby>山<rt>やま</rt></ruby>の、<ruby>竹<rt>たけ</rt></ruby>が たくさん <ruby>生<rt>は</rt></ruby>えた <ruby>森<rt>もり</rt></ruby>に すんで います。" },
        { k: "o", t: "パンダの おかあさんは、いちどに <ruby>1頭<rt>いっとう</rt></ruby>か <ruby>2頭<rt>にとう</rt></ruby>の <ruby>赤<rt>あか</rt></ruby>ちゃんを うみます。" },
        { k: "ookisa", t: "パンダの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>生<rt>う</rt></ruby>まれた ときは みかん 1こから 2こくらいの おもさです。" }
      ] },
      { h: "<ruby>生<rt>う</rt></ruby>まれた ばかりの パンダ", s: [
        { k: "oya", t: "パンダの <ruby>赤<rt>あか</rt></ruby>ちゃんは、ピンク<ruby>色<rt>いろ</rt></ruby>の <ruby>体<rt>からだ</rt></ruby>に、<ruby>白<rt>しろ</rt></ruby>い <ruby>毛<rt>け</rt></ruby>が すこし <ruby>生<rt>は</rt></ruby>えて いる だけです。" },
        { k: "me", t: "パンダの <ruby>赤<rt>あか</rt></ruby>ちゃんの <ruby>目<rt>め</rt></ruby>は とじて いて、<ruby>1か月半<rt>いっかげつはん</rt></ruby>から <ruby>2か月<rt>にかげつ</rt></ruby>くらいで あきます。" }
      ] },
      { h: "おかあさんに まもられて", s: [
        { k: "oya", t: "パンダの <ruby>赤<rt>あか</rt></ruby>ちゃんの <ruby>黒<rt>くろ</rt></ruby>い もようは、<ruby>生<rt>う</rt></ruby>まれて <ruby>3週間<rt>さんしゅうかん</rt></ruby>くらいまでに <ruby>見<rt>み</rt></ruby>えて きます。" },
        { k: "nomu", t: "パンダの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>1年<rt>いちねん</rt></ruby>くらい おかあさんの おちちを のみます。" }
      ] },
      { h: "はじめての <ruby>竹<rt>たけ</rt></ruby>", s: [
        { k: "ugoki", t: "パンダの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>生<rt>う</rt></ruby>まれて <ruby>3か月<rt>さんかげつ</rt></ruby>くらいで、よちよち あるきはじめます。" },
        { k: "taberu", t: "パンダの <ruby>子<rt>こ</rt></ruby>どもは、<ruby>4か月<rt>よんかげつ</rt></ruby>から <ruby>6か月<rt>ろっかげつ</rt></ruby>くらいで、<ruby>竹<rt>たけ</rt></ruby>を かじって みるように なります。" },
        { k: "o", t: "おとなの パンダは、<ruby>1年生<rt>いちねんせい</rt></ruby> <ruby>4人<rt>よにん</rt></ruby>から <ruby>6人<rt>ろくにん</rt></ruby>ぶんくらいの おもさに なります。" }
      ] }
    ],
    kazu: [
      { l: "<ruby>生<rt>う</rt></ruby>まれた ときの おもさ", v: "80から 200グラムくらい" },
      { l: "おとなの おもさ", v: "70から 125キログラムくらい" },
      { l: "おとなの からだの ながさ", v: "120から 180センチメートルくらい" },
      { l: "いちどに <ruby>生<rt>う</rt></ruby>まれる かず", v: "<ruby>1頭<rt>いっとう</rt></ruby>か <ruby>2頭<rt>にとう</rt></ruby>" }
    ],
    omosa: [80, 200],
    src: [
      { n: "Smithsonian's National Zoo「Giant Panda Cub FAQs」", u: "https://nationalzoo.si.edu/animals/giant-panda-cub-faqs" },
      { n: "Smithsonian's National Zoo「#PandaStory: Six Weeks Old」", u: "https://nationalzoo.si.edu/animals/news/pandastory-six-weeks-old" },
      { n: "Smithsonian's National Zoo「#PandaStory: Cub Day 19」", u: "https://nationalzoo.si.edu/animals/news/pandastory-cub-day-19" },
      { n: "Smithsonian's National Zoo「#PandaStory: Xiao Qi Ji Takes His First Steps」", u: "https://www.nationalzoo.si.edu/node/15880" },
      { n: "San Diego Zoo Wildlife Alliance「Giant Panda」", u: "https://animals.sandiegozoo.org/animals/giant-panda" },
      { n: "東京ズーネット（東京動物園協会）「動物園水族園教材集『どうぶつの赤ちゃん』」", u: "https://www.tokyo-zoo.net/education/school-resources/baby/" },
      { n: "アドベンチャーワールド「75gで誕生したジャイアントパンダの赤ちゃんの体重が1kgを超えました」", u: "https://www.aws-s.com/en/topics/detail?id=top1339" },
      { n: "アドベンチャーワールド「ジャイアントパンダの赤ちゃんNEWS 44日齢 右目が開きました」", u: "https://www.aws-s.com/en/topics/detail?id=top2139" },
      { n: "東京ズーネット「ジャイアントパンダ『シンシン』2頭出産のお知らせ」", u: "https://www.tokyo-zoo.net/topic/topics_detail?kind=news&inst=ueno&link_num=26858" }
    ]
  },

  tiger: {
    catch: "アジアの <ruby>森<rt>もり</rt></ruby>に すむ、しまもようの ネコの なかま",
    pages: [
      { h: "アジアに すむ トラ", s: [
        { k: "o", t: "トラは、ネコの なかまで いちばん <ruby>大<rt>おお</rt></ruby>きな どうぶつです。" },
        { k: "o", t: "トラは、アジアの <ruby>森<rt>もり</rt></ruby>などに すんで います。" },
        { k: "ookisa", t: "トラの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>生<rt>う</rt></ruby>まれた ときは <ruby>牛<rt>ぎゅう</rt></ruby>にゅうパック <ruby>1本<rt>いっぽん</rt></ruby>くらいの おもさです。" }
      ] },
      { h: "かくれた すあなで", s: [
        { k: "o", t: "トラの おかあさんは、いちどに <ruby>2頭<rt>にとう</rt></ruby>から <ruby>3頭<rt>さんとう</rt></ruby>くらいの <ruby>赤<rt>あか</rt></ruby>ちゃんを うみます。" },
        { k: "me", t: "トラの <ruby>赤<rt>あか</rt></ruby>ちゃんの <ruby>目<rt>め</rt></ruby>は、<ruby>生<rt>う</rt></ruby>まれた ときは とじて いて、<ruby>1週間<rt>いっしゅうかん</rt></ruby>から <ruby>2週間<rt>にしゅうかん</rt></ruby>くらいで あきます。" },
        { k: "oya", t: "トラの <ruby>赤<rt>あか</rt></ruby>ちゃんの <ruby>毛<rt>け</rt></ruby>には、<ruby>生<rt>う</rt></ruby>まれた ときから しまもようが あります。" }
      ] },
      { h: "おかあさんの そばで", s: [
        { k: "ugoki", t: "トラの <ruby>子<rt>こ</rt></ruby>どもは、<ruby>2か月<rt>にかげつ</rt></ruby>くらいに なると、おかあさんに ついて あるくように なります。" },
        { k: "nomu", t: "トラの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>5か月<rt>ごかげつ</rt></ruby>から <ruby>6か月<rt>ろっかげつ</rt></ruby>くらいまで おかあさんの おちちを のみます。" }
      ] },
      { h: "かりを おぼえる まで", s: [
        { k: "taberu", t: "トラの <ruby>子<rt>こ</rt></ruby>どもが じぶんで えものを とれるように なるのは、<ruby>1年半<rt>いちねんはん</rt></ruby>から <ruby>2年<rt>にねん</rt></ruby>くらい たってからです。" },
        { k: "o", t: "おとなの トラは、<ruby>大<rt>おお</rt></ruby>きい もので おとなの <ruby>人<rt>ひと</rt></ruby> <ruby>5人<rt>ごにん</rt></ruby>ぶんくらいの おもさが あります。" }
      ] }
    ],
    kazu: [
      { l: "<ruby>生<rt>う</rt></ruby>まれた ときの おもさ", v: "1キログラムくらい" },
      { l: "おとなの おもさ", v: "<ruby>大<rt>おお</rt></ruby>きい もので 300キログラムくらい" },
      { l: "いちどに <ruby>生<rt>う</rt></ruby>まれる かず", v: "<ruby>2頭<rt>にとう</rt></ruby>から <ruby>3頭<rt>さんとう</rt></ruby>くらい" }
    ],
    omosa: [1000, 1000],
    src: [
      { n: "San Diego Zoo Wildlife Alliance「Tiger」", u: "https://animals.sandiegozoo.org/animals/tiger" },
      { n: "San Diego Zoo Wildlife Alliance Library「Tigers Fact Sheet: Reproduction & Development」", u: "https://ielc.libguides.com/sdzg/factsheets/tiger/reproduction" },
      { n: "San Diego Zoo Wildlife Alliance「Sumatran Tiger」", u: "https://animals.sandiegozoo.org/node/87" },
      { n: "Smithsonian's National Zoo「Tiger」", u: "https://nationalzoo.si.edu/animals/tiger" },
      { n: "SeaWorld Parks & Entertainment「All About Tigers - Care of Young」", u: "https://seaworld.org/animals/all-about/tiger/care-of-young/" },
      { n: "Animal Diversity Web（University of Michigan）「Panthera tigris」", u: "https://animaldiversity.org/accounts/Panthera_tigris/" },
      { n: "WWF-UK「Tiger Fact Sheet」", u: "https://www.wwf.org.uk/sites/default/files/2016-12/Tiger_Fact_Sheet.pdf" },
      { n: "仙台市八木山動物公園「トラの繁殖」（2025年）", u: "https://www.city.sendai.jp/zoo/sns/documents/20250219_torahansyoku.pdf" },
      { n: "東京ズーネット（東京動物園協会）「動物園水族園教材集『どうぶつの赤ちゃん』」", u: "https://www.tokyo-zoo.net/education/school-resources/baby/" }
    ]
  },

  macaque: {
    catch: "<ruby>日本<rt>にほん</rt></ruby>の <ruby>森<rt>もり</rt></ruby>で むれを つくって くらす サル",
    pages: [
      { h: "<ruby>日本<rt>にほん</rt></ruby>の <ruby>森<rt>もり</rt></ruby>の サル", s: [
        { k: "o", t: "ニホンザルは、<ruby>日本<rt>にほん</rt></ruby>の <ruby>森<rt>もり</rt></ruby>で、むれを つくって くらして います。" },
        { k: "o", t: "ニホンザルの <ruby>赤<rt>あか</rt></ruby>ちゃんは、おもに <ruby>春<rt>はる</rt></ruby>から <ruby>夏<rt>なつ</rt></ruby>に <ruby>生<rt>う</rt></ruby>まれます。" },
        { k: "ookisa", t: "ニホンザルの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>生<rt>う</rt></ruby>まれた ときは みかん 5こくらいの おもさです。" }
      ] },
      { h: "<ruby>生<rt>う</rt></ruby>まれた ばかりの ニホンザル", s: [
        { k: "oya", t: "ニホンザルの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>黒<rt>くろ</rt></ruby>っぽい <ruby>毛<rt>け</rt></ruby>が <ruby>生<rt>は</rt></ruby>えて いて、<ruby>顔<rt>かお</rt></ruby>は うすい ピンク<ruby>色<rt>いろ</rt></ruby>です。" },
        { k: "me", t: "ニホンザルの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>生<rt>う</rt></ruby>まれた ばかりでも、<ruby>目<rt>め</rt></ruby>を しっかり あけて います。" },
        { k: "o", t: "ニホンザルの <ruby>顔<rt>かお</rt></ruby>は、おとなに なると <ruby>赤<rt>あか</rt></ruby>く なります。" }
      ] },
      { h: "おかあさんに しがみついて", s: [
        { k: "ugoki", t: "ニホンザルの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>生<rt>う</rt></ruby>まれて すぐに おかあさんの おなかに しがみつきます。" },
        { k: "ugoki", t: "ニホンザルの おかあさんは、はじめは <ruby>赤<rt>あか</rt></ruby>ちゃんを おなかに つけて はこび、やがて せなかにも のせます。" },
        { k: "ugoki", t: "ニホンザルの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>生<rt>う</rt></ruby>まれて <ruby>1週間<rt>いっしゅうかん</rt></ruby>くらいで あるけるように なります。" }
      ] },
      { h: "むれの <ruby>中<rt>なか</rt></ruby>で そだつ", s: [
        { k: "oya", t: "ニホンザルの <ruby>赤<rt>あか</rt></ruby>ちゃんの <ruby>黒<rt>くろ</rt></ruby>っぽい <ruby>毛<rt>け</rt></ruby>は、<ruby>3か月<rt>さんかげつ</rt></ruby>くらいで おとなと おなじ <ruby>色<rt>いろ</rt></ruby>に かわって いきます。" },
        { k: "taberu", t: "ニホンザルの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>生<rt>う</rt></ruby>まれて <ruby>3か月<rt>さんかげつ</rt></ruby>から <ruby>4か月<rt>よんかげつ</rt></ruby>くらいで、おちちの ほかの たべものも たべはじめます。" },
        { k: "nomu", t: "ニホンザルの <ruby>赤<rt>あか</rt></ruby>ちゃんは、ふつう <ruby>6か月<rt>ろっかげつ</rt></ruby>から <ruby>1年<rt>いちねん</rt></ruby>くらい、おかあさんの おちちを のみます。" }
      ] }
    ],
    kazu: [
      { l: "<ruby>生<rt>う</rt></ruby>まれた ときの おもさ", v: "500から 550グラムくらい" },
      { l: "おとなの おもさ", v: "8から 14キログラムくらい" }
    ],
    omosa: [500, 550],
    src: [
      { n: "京都大学「最初の笑顔：ニホンザルの赤ちゃんにおける自発的微笑」（研究成果の資料）", u: "https://www.kyoto-u.ac.jp/sites/default/files/embed/jaresearchresearch_results2016documents160803_101.pdf" },
      { n: "Animal Diversity Web（University of Michigan）「Macaca fuscata」", u: "https://animaldiversity.org/accounts/Macaca_fuscata/" },
      { n: "Wisconsin National Primate Research Center「Primate Info Net: Japanese macaque」", u: "https://primate.wisc.edu/primate-info-net/pin-factsheets/pin-factsheet-japanese-macaque/" },
      { n: "国土交通省 観光庁 多言語解説文データベース「嵐山モンキーパーク」", u: "https://www.mlit.go.jp/tagengo-db/common/001557575.pdf" },
      { n: "地獄谷野猿公苑 公式サイト（ニホンザルの知識・一生のページ）", u: "https://jigokudani-yaenkoen.co.jp/knowledge/lifetime/" },
      { n: "東京ズーネット「サル山の新たな命」", u: "https://www.tokyo-zoo.net/topic/topics_detail?kind=news&inst=&link_num=26339" },
      { n: "東京ズーネット「北限のサル、サル山で初めての出産」", u: "https://www.tokyo-zoo.net/topic/topics_detail?kind=news&inst=ueno&link_num=14959" },
      { n: "日本モンキーセンター プレスリリース（2016年4月26日 赤ちゃん誕生）", u: "https://www.j-monkey.jp/press/pdf/20160426_baby.pdf" },
      { n: "市川市動植物園「サル山2010初夏」", u: "https://www.city.ichikawa.lg.jp/site/zoo/2819.html" },
      { n: "東京ズーネット（多摩動物公園）「たまZOO・かんさつシート ニホンザルのからだ」", u: "https://www.tokyo-zoo.net/file/tama/education/watching_sheet/j_macaque_K.pdf" }
    ]
  },

  koala: {
    catch: "オーストラリアの <ruby>木<rt>き</rt></ruby>の <ruby>上<rt>うえ</rt></ruby>で くらす どうぶつ",
    pages: [
      { h: "ユーカリの <ruby>木<rt>き</rt></ruby>の <ruby>上<rt>うえ</rt></ruby>で", s: [
        { k: "o", t: "コアラは、オーストラリアの ユーカリの <ruby>森<rt>もり</rt></ruby>に すんで います。" },
        { k: "o", t: "コアラは、<ruby>1日<rt>いちにち</rt></ruby>の ほとんどを <ruby>木<rt>き</rt></ruby>の <ruby>上<rt>うえ</rt></ruby>で ねて すごします。" },
        { k: "ookisa", t: "コアラの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>生<rt>う</rt></ruby>まれた ときは <ruby>1円玉<rt>いちえんだま</rt></ruby> 1まいくらいか、もっと かるいです。" }
      ] },
      { h: "<ruby>生<rt>う</rt></ruby>まれた ばかりの コアラ", s: [
        { k: "oya", t: "コアラの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>生<rt>う</rt></ruby>まれた ときは <ruby>毛<rt>け</rt></ruby>が <ruby>生<rt>は</rt></ruby>えて いません。" },
        { k: "ugoki", t: "コアラの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>生<rt>う</rt></ruby>まれると じぶんで はって、おかあさんの ふくろに <ruby>入<rt>はい</rt></ruby>ります。" },
        { k: "me", t: "コアラの <ruby>赤<rt>あか</rt></ruby>ちゃんの <ruby>目<rt>め</rt></ruby>は、<ruby>生<rt>う</rt></ruby>まれた ときは あいて いなくて、<ruby>5か月<rt>ごかげつ</rt></ruby>くらいで あきます。" },
        { k: "me", t: "コアラの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>生<rt>う</rt></ruby>まれた ときは、<ruby>耳<rt>みみ</rt></ruby>も まだ できて いません。" }
      ] },
      { h: "ふくろの <ruby>中<rt>なか</rt></ruby>で", s: [
        { k: "nomu", t: "コアラの <ruby>赤<rt>あか</rt></ruby>ちゃんは、ふくろの <ruby>中<rt>なか</rt></ruby>で おかあさんの おちちを のんで そだちます。" },
        { k: "ugoki", t: "コアラの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>5か月<rt>ごかげつ</rt></ruby>から <ruby>6か月<rt>ろっかげつ</rt></ruby>くらいで ふくろから <ruby>顔<rt>かお</rt></ruby>を <ruby>出<rt>だ</rt></ruby>しはじめます。" }
      ] },
      { h: "おかあさんの せなかで", s: [
        { k: "ugoki", t: "ふくろから <ruby>出<rt>で</rt></ruby>た コアラの <ruby>子<rt>こ</rt></ruby>どもは、おかあさんの せなかに のって すごします。" },
        { k: "taberu", t: "コアラの <ruby>子<rt>こ</rt></ruby>どもは、<ruby>7か月<rt>ななかげつ</rt></ruby>くらいで、じぶんで ユーカリの はを たべはじめます。" },
        { k: "nomu", t: "コアラの <ruby>子<rt>こ</rt></ruby>どもは、<ruby>1年<rt>いちねん</rt></ruby>くらい おかあさんの おちちも のみます。" },
        { k: "o", t: "おとなの コアラは、ランドセル 1こから 3こぶんくらいの おもさです。" }
      ] }
    ],
    kazu: [
      { l: "<ruby>生<rt>う</rt></ruby>まれた ときの おもさ", v: "1グラムより かるい" },
      { l: "おとなの おもさ", v: "4から 14キログラムくらい" },
      { l: "<ruby>生<rt>う</rt></ruby>まれた ときの ながさ", v: "2センチメートルくらい" }
    ],
    omosa: [0.5, 1],
    src: [
      { n: "Australian Koala Foundation「Life cycle of the Koala」", u: "https://savethekoala.com/about-koalas/life-cycle-koala/" },
      { n: "Australian Koala Foundation「Interesting Facts」", u: "https://savethekoala.com/about-koalas/interesting-facts/" },
      { n: "Government of South Australia, Department for Environment and Water「Koala life」（ファクトシート）", u: "https://cdn.environment.sa.gov.au/environment/docs/pa-fact-koalalife.pdf" },
      { n: "Queensland Government「Koala facts」", u: "https://www.qld.gov.au/environment/plants-animals/animals/living-with/koalas/koala-information/koala-facts" },
      { n: "San Diego Zoo Wildlife Alliance「Koala」", u: "https://animals.sandiegozoo.org/animals/koala" },
      { n: "San Diego Zoo Wildlife Alliance Library「Koala Fact Sheet: Reproduction & Development」", u: "https://ielc.libguides.com/sdzg/factsheets/koala/reproduction" },
      { n: "Phillip Island Nature Parks「Koala Nature Note」", u: "https://penguins.org.au/assets/conservation/education/Nature-Notes/2024/2023_koala_Nature-Note.pdf" },
      { n: "Taronga Conservation Society Australia「Koala joey emerges from the pouch in time for summer」", u: "https://www.taronga.org.au/about/newsroom/media-releases/koala-joey-emerges-from-the-pouch-in-time-for-summer" }
    ]
  },

  penguin: {
    catch: "<ruby>南<rt>みなみ</rt></ruby>きょくの こおりの <ruby>上<rt>うえ</rt></ruby>で くらす <ruby>鳥<rt>とり</rt></ruby>",
    pages: [
      { h: "<ruby>南<rt>みなみ</rt></ruby>きょくの <ruby>大<rt>おお</rt></ruby>きな ペンギン", s: [
        { k: "o", t: "コウテイペンギンは、ペンギンの なかで いちばん <ruby>大<rt>おお</rt></ruby>きな <ruby>鳥<rt>とり</rt></ruby>です。" },
        { k: "o", t: "コウテイペンギンは、<ruby>南<rt>みなみ</rt></ruby>きょくの <ruby>海<rt>うみ</rt></ruby>と こおりの <ruby>上<rt>うえ</rt></ruby>で くらして います。" }
      ] },
      { h: "おとうさんの <ruby>足<rt>あし</rt></ruby>の <ruby>上<rt>うえ</rt></ruby>で", s: [
        { k: "o", t: "コウテイペンギンの たまごは、おとうさんが <ruby>足<rt>あし</rt></ruby>の <ruby>上<rt>うえ</rt></ruby>に のせて あたためます。" },
        { k: "o", t: "コウテイペンギンの おとうさんは、たまごを あたためる あいだ、なにも たべずに すごします。" },
        { k: "ookisa", t: "コウテイペンギンの ひなは、たまごから かえった ときは みかん 3こくらいの おもさです。" }
      ] },
      { h: "かえった ばかりの ひな", s: [
        { k: "oya", t: "コウテイペンギンの ひなは、かえった ときは <ruby>毛<rt>け</rt></ruby>が とても すくないです。" },
        { k: "me", t: "コウテイペンギンの ひなは、たくさんの なかまの <ruby>中<rt>なか</rt></ruby>から、おやの なき<ruby>声<rt>ごえ</rt></ruby>を <ruby>耳<rt>みみ</rt></ruby>で <ruby>聞<rt>き</rt></ruby>きわけます。" },
        { k: "o", t: "コウテイペンギンの おとうさんは、おかあさんが まだ もどって いない ときは、のどから <ruby>出<rt>だ</rt></ruby>す たべものを ひなに あげます。" },
        { k: "ugoki", t: "コウテイペンギンの ひなは、<ruby>50日<rt>ごじゅうにち</rt></ruby>くらい、おやの <ruby>足<rt>あし</rt></ruby>の <ruby>上<rt>うえ</rt></ruby>で おなかの ひだに つつまれて すごします。" }
      ] },
      { h: "<ruby>海<rt>うみ</rt></ruby>へ でかける ひ", s: [
        { k: "nomu", t: "コウテイペンギンの ひなは、<ruby>5か月<rt>ごかげつ</rt></ruby>くらい、おやが おなかから もどした たべものを もらって そだちます。" },
        { k: "ugoki", t: "<ruby>大<rt>おお</rt></ruby>きく なった コウテイペンギンの ひなたちは、ひなどうしで あつまって すごします。" },
        { k: "o", t: "コウテイペンギンの ひなの ふわふわの <ruby>毛<rt>け</rt></ruby>は、<ruby>5か月<rt>ごかげつ</rt></ruby>くらいで ぬけはじめます。" },
        { k: "taberu", t: "コウテイペンギンの <ruby>子<rt>こ</rt></ruby>どもは、<ruby>5か月<rt>ごかげつ</rt></ruby>くらいで <ruby>海<rt>うみ</rt></ruby>に <ruby>出<rt>で</rt></ruby>て、じぶんで <ruby>魚<rt>さかな</rt></ruby>などを とるように なります。" }
      ] }
    ],
    kazu: [
      { l: "かえった ときの おもさ", v: "300グラムくらい" },
      { l: "おとなの おもさ", v: "20から 45キログラムくらい" },
      { l: "おとなの せの たかさ", v: "110から 120センチメートルくらい" }
    ],
    omosa: [300, 300],
    src: [
      { n: "Australian Antarctic Program「Emperor penguin breeding cycle」", u: "https://www.antarctica.gov.au/about-antarctica/animals/penguins/emperor-penguin/breeding-cycle/" },
      { n: "Australian Antarctic Program「Emperor penguin」", u: "https://www.antarctica.gov.au/about-antarctica/animals/penguins/emperor-penguin/" },
      { n: "British Antarctic Survey「Emperor penguin」", u: "https://www.bas.ac.uk/about/antarctica/wildlife/penguins/emperor-penguin/" },
      { n: "Australian Antarctic Program「This week at Mawson: 31 May 2013」", u: "https://www.antarctica.gov.au/news/stations/mawson/2013/this-week-at-mawson-31-may-2013/" },
      { n: "SeaWorld Parks & Entertainment「All About Penguins - Hatching & Care of Young」", u: "https://seaworld.org/animals/all-about/penguin/hatching-and-care-of-young/" },
      { n: "SeaWorld Parks & Entertainment「Emperor Penguin Facts and Information」", u: "https://seaworld.org/animals/facts/birds/emperor-penguin/" },
      { n: "The Open University（OpenLearn）「Animals at the extremes: polar biology — 3.2 Penguins」", u: "https://www.open.edu/openlearn/nature-environment/natural-history/animals-the-extremes-polar-biology/content-section-3.2" },
      { n: "Woods Hole Oceanographic Institution「Fascinating facts about emperor penguins」", u: "https://www.whoi.edu/oceanus/feature/fascinating-facts-about-emperor-penguins/" },
      { n: "Aubin, Jouventin & Hildebrand「Penguins use the two-voice system to recognize each other」（Proc. R. Soc. B, 2000。HAL）", u: "https://hal.archives-ouvertes.fr/hal-02555352" },
      { n: "アドベンチャーワールド「9月30日 エンペラーペンギンの赤ちゃん誕生（A Baton of Life to be Tied to the Future）」", u: "https://www.aws-s.com/en/topics/detail?id=top4424" },
      { n: "アドベンチャーワールド ニュースリリース（2026年2月24日 “ひな”まつりに性別発表）", u: "https://www.aws-s.com/zh-tw/pressrelease/pdf/260224.pdf" }
    ]
  },

  polarbear: {
    catch: "ほっきょくの こおりの <ruby>海<rt>うみ</rt></ruby>で くらす <ruby>白<rt>しろ</rt></ruby>い クマ",
    pages: [
      { h: "ゆきの あなの <ruby>中<rt>なか</rt></ruby>で", s: [
        { k: "o", t: "ホッキョクグマは、ほっきょくの こおりの <ruby>海<rt>うみ</rt></ruby>で、アザラシを とって くらして います。" },
        { k: "o", t: "ホッキョクグマの おかあさんは、<ruby>冬<rt>ふゆ</rt></ruby>に ゆきの <ruby>中<rt>なか</rt></ruby>に あなを ほって、<ruby>赤<rt>あか</rt></ruby>ちゃんを うみます。" },
        { k: "ookisa", t: "ホッキョクグマの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>生<rt>う</rt></ruby>まれた ときの おもさが 450から 700グラムくらいです。" },
        { k: "ookisa", t: "ホッキョクグマの <ruby>赤<rt>あか</rt></ruby>ちゃんは、りんご 2こくらいの おもさで <ruby>生<rt>う</rt></ruby>まれます。" }
      ] },
      { h: "まっくらな あなの <ruby>中<rt>なか</rt></ruby>で", s: [
        { k: "me", t: "ホッキョクグマの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>生<rt>う</rt></ruby>まれた ときは <ruby>目<rt>め</rt></ruby>が とじて いて、なにも <ruby>見<rt>み</rt></ruby>えません。" },
        { k: "o", t: "ホッキョクグマの <ruby>赤<rt>あか</rt></ruby>ちゃんは、2ひき いっしょに <ruby>生<rt>う</rt></ruby>まれる ことが おおいです。" },
        { k: "oya", t: "ホッキョクグマの <ruby>赤<rt>あか</rt></ruby>ちゃんの <ruby>毛<rt>け</rt></ruby>は、とても みじかくて うすいので、はだかの ように <ruby>見<rt>み</rt></ruby>えます。" },
        { k: "o", t: "ホッキョクグマの おかあさんは、あなの <ruby>中<rt>なか</rt></ruby>に いる あいだ、<ruby>何か月<rt>なんかげつ</rt></ruby>も なにも たべません。" }
      ] },
      { h: "はじめて そとへ", s: [
        { k: "me", t: "ホッキョクグマの <ruby>赤<rt>あか</rt></ruby>ちゃんの <ruby>目<rt>め</rt></ruby>が あくのは、<ruby>生<rt>う</rt></ruby>まれて <ruby>1か月<rt>いっかげつ</rt></ruby>くらい たった ころです。" },
        { k: "ugoki", t: "ホッキョクグマの <ruby>子<rt>こ</rt></ruby>どもは、<ruby>生<rt>う</rt></ruby>まれて <ruby>3か月<rt>さんかげつ</rt></ruby>から <ruby>4か月<rt>よんかげつ</rt></ruby>くらいで、おかあさんと あなを <ruby>出<rt>で</rt></ruby>ます。" }
      ] },
      { h: "アザラシを とる <ruby>日<rt>ひ</rt></ruby>まで", s: [
        { k: "nomu", t: "ホッキョクグマの <ruby>子<rt>こ</rt></ruby>どもは、おかあさんの おちちを <ruby>1年<rt>いちねん</rt></ruby>から <ruby>2年<rt>にねん</rt></ruby>くらい のみます。" },
        { k: "taberu", t: "ホッキョクグマの <ruby>子<rt>こ</rt></ruby>どもは、<ruby>2年半<rt>にねんはん</rt></ruby>くらい おかあさんの そばで、アザラシの とりかたを おぼえます。" },
        { k: "o", t: "おとなの オスの ホッキョクグマは、おとなの <ruby>人<rt>ひと</rt></ruby> <ruby>5人<rt>ごにん</rt></ruby>から <ruby>10人<rt>じゅうにん</rt></ruby>ぶんくらいの おもさに なります。" }
      ] }
    ],
    kazu: [
      { l: "<ruby>生<rt>う</rt></ruby>まれた ときの おもさ", v: "450から 700グラムくらい" },
      { l: "おとなの おもさ", v: "150から 600キログラムくらい" },
      { l: "いちどに <ruby>生<rt>う</rt></ruby>まれる かず", v: "1から 3びき（2ひきが おおい）" }
    ],
    omosa: [450, 700],
    src: [
      { n: "San Diego Zoo Wildlife Alliance「Polar Bear」", u: "https://animals.sandiegozoo.org/animals/polar-bear" },
      { n: "San Diego Zoo Wildlife Alliance Library「Polar Bear Fact Sheet: Reproduction & Development」", u: "https://ielc.libguides.com/sdzg/factsheets/polarbear/reproduction" },
      { n: "Polar Bears International「Life Cycle」", u: "https://polarbearsinternational.org/polar-bears/life-cycle/" },
      { n: "Polar Bears International「Top Mom and Cub Facts」", u: "https://polarbearsinternational.org/news-media/articles/polar-bear-mom-cub-facts" },
      { n: "Polar Bears International「Adaptations and Characteristics」", u: "https://polarbearsinternational.org/polar-bears/polar-bear-facts/adaptations-characteristics/" },
      { n: "SeaWorld Parks & Entertainment「All About Polar Bears - Care of Young」", u: "https://seaworld.org/animals/all-about/polar-bears/care-of-young/" },
      { n: "天王寺動物園（大阪市）「なきごえ 2015年7月号 ホッキョクグマ・モモの成長記録」", u: "https://www.tennojizoo.jp/nakigoe/2015/07/report02.html" }
    ]
  },

  seaotter: {
    catch: "<ruby>海<rt>うみ</rt></ruby>に ぷかぷか ういて くらす どうぶつ",
    pages: [
      { h: "<ruby>海<rt>うみ</rt></ruby>の <ruby>上<rt>うえ</rt></ruby>の ゆりかご", s: [
        { k: "o", t: "ラッコは、<ruby>海<rt>うみ</rt></ruby>に もぐって たべものを とって くらす どうぶつです。" },
        { k: "ookisa", t: "ラッコの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>生<rt>う</rt></ruby>まれた ときの おもさが 1から 2キログラムくらいです。" },
        { k: "ookisa", t: "ラッコの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>牛<rt>ぎゅう</rt></ruby>にゅうパック <ruby>1本<rt>いっぽん</rt></ruby>から <ruby>2本<rt>にほん</rt></ruby>ぶんくらいの おもさで <ruby>生<rt>う</rt></ruby>まれます。" },
        { k: "me", t: "ラッコの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>生<rt>う</rt></ruby>まれた ときから <ruby>目<rt>め</rt></ruby>が あいて います。" }
      ] },
      { h: "おかあさんの おなかの <ruby>上<rt>うえ</rt></ruby>で", s: [
        { k: "oya", t: "ラッコの <ruby>赤<rt>あか</rt></ruby>ちゃんは、うすい ちゃいろの、ふわふわした <ruby>毛<rt>け</rt></ruby>に つつまれて います。" },
        { k: "ugoki", t: "ラッコの <ruby>赤<rt>あか</rt></ruby>ちゃんは、まだ およげないので、おかあさんの おなかの <ruby>上<rt>うえ</rt></ruby>に のって すごします。" },
        { k: "o", t: "ラッコの <ruby>赤<rt>あか</rt></ruby>ちゃんの <ruby>毛<rt>け</rt></ruby>は、ふわふわで よく うくので、じぶんで もぐる ことが できません。" },
        { k: "oya", t: "ラッコの <ruby>赤<rt>あか</rt></ruby>ちゃんの ふわふわの <ruby>毛<rt>け</rt></ruby>は、<ruby>3か月<rt>さんかげつ</rt></ruby>くらいで おとなの <ruby>毛<rt>け</rt></ruby>に はえかわります。" }
      ] },
      { h: "かいそうの ベッド", s: [
        { k: "o", t: "ラッコの おかあさんは、<ruby>赤<rt>あか</rt></ruby>ちゃんの <ruby>毛<rt>け</rt></ruby>を ていねいに ととのえて、きれいに します。" },
        { k: "o", t: "ラッコの おかあさんは、もぐる とき、<ruby>赤<rt>あか</rt></ruby>ちゃんが ながされないように かいそうで くるみます。" },
        { k: "nomu", t: "ラッコの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>生<rt>う</rt></ruby>まれて <ruby>6か月<rt>ろっかげつ</rt></ruby>から <ruby>1年<rt>いちねん</rt></ruby>くらい、おかあさんの おちちを のみます。" }
      ] },
      { h: "もぐる れんしゅう", s: [
        { k: "ugoki", t: "ラッコの <ruby>子<rt>こ</rt></ruby>どもは、<ruby>生<rt>う</rt></ruby>まれて <ruby>2か月<rt>にかげつ</rt></ruby>くらいで、じぶんで およいだり もぐったり します。" },
        { k: "taberu", t: "ラッコの <ruby>子<rt>こ</rt></ruby>どもは、おかあさんから たべものの とりかたを おそわって、<ruby>半年<rt>はんとし</rt></ruby>から <ruby>1年<rt>いちねん</rt></ruby>くらいで じぶんで とって たべる ように なります。" }
      ] }
    ],
    kazu: [
      { l: "<ruby>生<rt>う</rt></ruby>まれた ときの おもさ", v: "1から 2.3キログラムくらい" },
      { l: "おとなの おもさ", v: "14から 45キログラムくらい" },
      { l: "いちどに <ruby>生<rt>う</rt></ruby>まれる かず", v: "ふつうは 1ぴき" }
    ],
    omosa: [1000, 2300],
    src: [
      { n: "U.S. National Park Service（Channel Islands）「Sea Otter」", u: "https://www.nps.gov/chis/learn/nature/sea-otter.htm" },
      { n: "U.S. National Park Service「Sea Otter」", u: "https://www.nps.gov/places/sea-otter.htm" },
      { n: "U.S. National Park Service（Island of the Blue Dolphins）「Sea Otter」", u: "https://home.nps.gov/subjects/islandofthebluedolphins/sea-otter.htm" },
      { n: "SeaWorld「All About Otters - Birth & Care of Young」", u: "https://seaworld.org/animals/all-about/otters/care-of-young/" },
      { n: "カリフォルニア大学デービス校 Wildlife Health Center「Sea Otter Facts」", u: "https://whc.vetmed.ucdavis.edu/node/1111" },
      { n: "Oregon Zoo「Sea otter」", u: "https://oregonzoo.org/animals/sea-otter" },
      { n: "Aquarium of the Pacific「Southern Sea Otter」", u: "https://aquariumofpacific.org/onlinelearningcenter/species/southern_sea_otter" },
      { n: "Alaska Department of Fish and Game「Sea Otter: Wildlife Notebook Series」", u: "https://adfg.alaska.gov/static/education/wns/sea_otter.pdf" },
      { n: "U.S. Fish and Wildlife Service「Southern Sea Otter」", u: "https://fws.gov/species/southern-sea-otter-enhydra-lutris-nereis" }
    ]
  },

  dolphin: {
    catch: "あたたかい <ruby>海<rt>うみ</rt></ruby>で なかまと くらす イルカ",
    pages: [
      { h: "<ruby>海<rt>うみ</rt></ruby>の <ruby>中<rt>なか</rt></ruby>で <ruby>生<rt>う</rt></ruby>まれる", s: [
        { k: "o", t: "ハンドウイルカは、せかいの あたたかい <ruby>海<rt>うみ</rt></ruby>に すむ イルカの なかまです。" },
        { k: "o", t: "ハンドウイルカの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>海<rt>うみ</rt></ruby>の <ruby>中<rt>なか</rt></ruby>で、たいてい しっぽの ほうから <ruby>生<rt>う</rt></ruby>まれます。" },
        { k: "ookisa", t: "ハンドウイルカの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>生<rt>う</rt></ruby>まれた ときの おもさが 10から 20キログラムくらいです。" },
        { k: "ookisa", t: "ハンドウイルカの <ruby>赤<rt>あか</rt></ruby>ちゃんは、ランドセル 3こから 5こぶんくらいの おもさで <ruby>生<rt>う</rt></ruby>まれます。" }
      ] },
      { h: "おかあさんの すぐ よこで", s: [
        { k: "me", t: "ハンドウイルカの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>生<rt>う</rt></ruby>まれた ときから <ruby>目<rt>め</rt></ruby>が あいて います。" },
        { k: "ugoki", t: "ハンドウイルカの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>生<rt>う</rt></ruby>まれて すぐ、おかあさんの すぐ そばを およぎます。" },
        { k: "ugoki", t: "ハンドウイルカの <ruby>赤<rt>あか</rt></ruby>ちゃんは、おかあさんが およぐ ときに できる <ruby>水<rt>みず</rt></ruby>の ながれに のって ついて いきます。" },
        { k: "o", t: "ハンドウイルカの おかあさんは、<ruby>赤<rt>あか</rt></ruby>ちゃんに <ruby>口<rt>くち</rt></ruby>ぶえの ような <ruby>声<rt>こえ</rt></ruby>を ずっと きかせて、おぼえさせます。" }
      ] },
      { h: "すくすく そだつ", s: [
        { k: "oya", t: "ハンドウイルカの <ruby>赤<rt>あか</rt></ruby>ちゃんの <ruby>体<rt>からだ</rt></ruby>の よこには、<ruby>白<rt>しろ</rt></ruby>っぽい たての すじが あります。" },
        { k: "oya", t: "ハンドウイルカの <ruby>赤<rt>あか</rt></ruby>ちゃんの たての すじは、<ruby>生<rt>う</rt></ruby>まれて <ruby>6か月<rt>ろっかげつ</rt></ruby>くらいまでに きえます。" },
        { k: "nomu", t: "ハンドウイルカの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>水<rt>みず</rt></ruby>の <ruby>中<rt>なか</rt></ruby>で おかあさんの おちちを のみ、<ruby>1年半<rt>いちねんはん</rt></ruby>から <ruby>2年<rt>にねん</rt></ruby>くらい のみつづけます。" }
      ] },
      { h: "さかなを とる ひ", s: [
        { k: "taberu", t: "ハンドウイルカの <ruby>子<rt>こ</rt></ruby>どもは、はが はえて くる <ruby>3か月<rt>さんかげつ</rt></ruby>から <ruby>6か月<rt>ろっかげつ</rt></ruby>くらいに、さかなを たべはじめます。" },
        { k: "o", t: "ハンドウイルカの <ruby>子<rt>こ</rt></ruby>どもは、<ruby>3年<rt>さんねん</rt></ruby>から <ruby>6年<rt>ろくねん</rt></ruby>くらい おかあさんと いっしょに くらします。" }
      ] }
    ],
    kazu: [
      { l: "<ruby>生<rt>う</rt></ruby>まれた ときの おもさ", v: "10から 20キログラムくらい" },
      { l: "おとなの おもさ", v: "150から 600キログラムくらい" },
      { l: "おとなの ながさ", v: "2から 4メートルくらい" }
    ],
    omosa: [10000, 20000],
    src: [
      { n: "NOAA Fisheries（アメリカ海洋大気庁）「Common Bottlenose Dolphin」", u: "https://www.fisheries.noaa.gov/species/common-bottlenose-dolphin" },
      { n: "SeaWorld「All About Bottlenose Dolphins - Birth & Care of Young」", u: "https://seaworld.org/animals/all-about/bottlenose-dolphin/care-of-young/" },
      { n: "SeaWorld「Bottlenose Dolphin Facts and Information」", u: "https://seaworld.org/animals/facts/mammals/bottlenose-dolphin/" },
      { n: "Lyamin ほか（カリフォルニア大学ロサンゼルス校）「ハンドウイルカの 母と 子の ねむりの ようす」", u: "https://teams.semel.ucla.edu/sites/default/files/publications/07%20dolphin%20behavior%20lyamin.pdf" },
      { n: "Biology Bulletin（2020）「生まれたばかりの ハンドウイルカと おとなの 目の 網膜」", u: "https://link.springer.com/article/10.1134/S1062359020060102" },
      { n: "セント・アンドルーズ大学「Postpartum whistle production in bottlenose dolphins」", u: "https://research-portal.st-andrews.ac.uk/en/publications/postpartum-whistle-production-in-bottlenose-dolphins/" },
      { n: "ミシガン大学 Animal Diversity Web「Tursiops truncatus」", u: "https://animaldiversity.org/accounts/Tursiops_truncatus" },
      { n: "メリーランド州 天然資源局「Bottlenose Dolphin」", u: "https://stg-dnr.maryland.gov/fisheries/Documents/Bottlenose_Dolphin.pdf" }
    ]
  },

  hippo: {
    catch: "<ruby>水<rt>みず</rt></ruby>べで くらす、とても おもい どうぶつ",
    pages: [
      { h: "<ruby>水<rt>みず</rt></ruby>の <ruby>中<rt>なか</rt></ruby>で <ruby>生<rt>う</rt></ruby>まれる", s: [
        { k: "o", t: "カバの おかあさんは、<ruby>水<rt>みず</rt></ruby>の <ruby>中<rt>なか</rt></ruby>で <ruby>赤<rt>あか</rt></ruby>ちゃんを うむ ことが おおいです。" },
        { k: "ookisa", t: "カバの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>生<rt>う</rt></ruby>まれた ときの おもさが 25から 50キログラムくらいです。" },
        { k: "ookisa", t: "カバの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>1年生<rt>いちねんせい</rt></ruby> <ruby>1人<rt>ひとり</rt></ruby>から <ruby>2人<rt>ふたり</rt></ruby>ぶんくらいの おもさで <ruby>生<rt>う</rt></ruby>まれます。" },
        { k: "ugoki", t: "カバの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>生<rt>う</rt></ruby>まれて すぐに <ruby>水<rt>みず</rt></ruby>の <ruby>中<rt>なか</rt></ruby>を およぐ ことが できます。" }
      ] },
      { h: "<ruby>水<rt>みず</rt></ruby>の <ruby>中<rt>なか</rt></ruby>の くらし", s: [
        { k: "o", t: "カバの おかあさんは、<ruby>赤<rt>あか</rt></ruby>ちゃんが <ruby>生<rt>う</rt></ruby>まれて <ruby>何日<rt>なんにち</rt></ruby>かは、なにも たべずに <ruby>水<rt>みず</rt></ruby>の <ruby>中<rt>なか</rt></ruby>で そばに います。" },
        { k: "nomu", t: "カバの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>水<rt>みず</rt></ruby>の <ruby>中<rt>なか</rt></ruby>でも おかあさんの おちちを のみます。" },
        { k: "me", t: "カバの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>水<rt>みず</rt></ruby>の <ruby>中<rt>なか</rt></ruby>で おちちを のむ とき、<ruby>耳<rt>みみ</rt></ruby>を たたんで、はなの あなを とじます。" },
        { k: "oya", t: "カバの <ruby>赤<rt>あか</rt></ruby>ちゃんも、おかあさんと おなじ ように、<ruby>目<rt>め</rt></ruby>と <ruby>耳<rt>みみ</rt></ruby>と はなの あなが <ruby>頭<rt>あたま</rt></ruby>の <ruby>上<rt>うえ</rt></ruby>の ほうに あります。" },
        { k: "o", t: "カバの <ruby>赤<rt>あか</rt></ruby>ちゃんは、ながく いきを とめて いられないので、なんども <ruby>水<rt>みず</rt></ruby>の <ruby>上<rt>うえ</rt></ruby>に <ruby>出<rt>で</rt></ruby>て いきを します。" }
      ] },
      { h: "<ruby>草<rt>くさ</rt></ruby>を たべる ひ", s: [
        { k: "nomu", t: "カバの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>6か月<rt>ろっかげつ</rt></ruby>から <ruby>1年<rt>いちねん</rt></ruby>くらい、おかあさんの おちちを のみます。" },
        { k: "taberu", t: "カバの <ruby>子<rt>こ</rt></ruby>どもは、<ruby>生<rt>う</rt></ruby>まれて <ruby>5か月<rt>ごかげつ</rt></ruby>くらいまでに、<ruby>草<rt>くさ</rt></ruby>を しっかり たべる ように なります。" },
        { k: "o", t: "おとなの カバは、おとなの <ruby>人<rt>ひと</rt></ruby> <ruby>20人<rt>にじゅうにん</rt></ruby>ぶんより おもく なります。" }
      ] }
    ],
    kazu: [
      { l: "<ruby>生<rt>う</rt></ruby>まれた ときの おもさ", v: "25から 50キログラムくらい" },
      { l: "おとなの おもさ", v: "1200から 2800キログラムくらい" }
    ],
    omosa: [25000, 50000],
    src: [
      { n: "San Diego Zoo Wildlife Alliance「Hippo」", u: "https://zoo.sandiegozoo.org/animals/hippo" },
      { n: "San Diego Zoo Global ファクトシート「Hippopotamus - Reproduction」", u: "https://ielc.libguides.com/sdzg/factsheets/hippopotamus/reproduction" },
      { n: "San Diego Zoo Global ファクトシート「Hippopotamus - Physical Characteristics」", u: "https://ielc.libguides.com/sdzg/factsheets/hippopotamus/characteristics" },
      { n: "京都市動物園「あのね」（質問への回答）", u: "https://zoo.city.kyoto.lg.jp/zoo/uploads/image/anone359.pdf" },
      { n: "Philadelphia Zoo「Hippopotamus」", u: "https://www.philadelphiazoo.org/Animals/Mammals/Hoofed-Mammals/Hippopotamus.aspx" },
      { n: "Dublin Zoo「Common hippopotamus」", u: "https://dublinzoo.ie/animal/hippopotamus" },
      { n: "Denver Zoo「River Hippopotamus」", u: "https://denverzoo.org/animals/river-hippopotamus/" },
      { n: "Mpala Research Centre「Hippopotamus」", u: "https://mpala.org/field_guide/view/hippopotamus/" }
    ]
  },

  seal: {
    catch: "さむい <ruby>北<rt>きた</rt></ruby>の こおりの <ruby>海<rt>うみ</rt></ruby>で くらす アザラシ",
    pages: [
      { h: "こおりの <ruby>上<rt>うえ</rt></ruby>で <ruby>生<rt>う</rt></ruby>まれる", s: [
        { k: "o", t: "ゴマフアザラシは、さむい <ruby>北<rt>きた</rt></ruby>の <ruby>海<rt>うみ</rt></ruby>に すみ、こおりの <ruby>上<rt>うえ</rt></ruby>で <ruby>赤<rt>あか</rt></ruby>ちゃんを うみます。" },
        { k: "o", t: "ゴマフアザラシの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>冬<rt>ふゆ</rt></ruby>の おわりから <ruby>春<rt>はる</rt></ruby>に かけて <ruby>生<rt>う</rt></ruby>まれます。" },
        { k: "ookisa", t: "ゴマフアザラシの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>生<rt>う</rt></ruby>まれた ときの おもさが 7から 12キログラムくらいです。" },
        { k: "ookisa", t: "ゴマフアザラシの <ruby>赤<rt>あか</rt></ruby>ちゃんは、ランドセル 2こから 3こぶんくらいの おもさで <ruby>生<rt>う</rt></ruby>まれます。" }
      ] },
      { h: "ながれる こおりの <ruby>上<rt>うえ</rt></ruby>で", s: [
        { k: "oya", t: "ゴマフアザラシの <ruby>赤<rt>あか</rt></ruby>ちゃんは、ごまの ような もようが なく、<ruby>白<rt>しろ</rt></ruby>い ふわふわの <ruby>毛<rt>け</rt></ruby>に つつまれて います。" },
        { k: "o", t: "ゴマフアザラシの <ruby>赤<rt>あか</rt></ruby>ちゃんの <ruby>白<rt>しろ</rt></ruby>い <ruby>毛<rt>け</rt></ruby>は、こおりの <ruby>上<rt>うえ</rt></ruby>で <ruby>体<rt>からだ</rt></ruby>を あたたかく たもつ やくに たちます。" },
        { k: "me", t: "ゴマフアザラシの <ruby>赤<rt>あか</rt></ruby>ちゃんの <ruby>頭<rt>あたま</rt></ruby>には、<ruby>耳<rt>みみ</rt></ruby>の あなが あるだけで、そとに <ruby>出<rt>で</rt></ruby>た <ruby>耳<rt>みみ</rt></ruby>は ありません。" },
        { k: "oya", t: "ゴマフアザラシの <ruby>赤<rt>あか</rt></ruby>ちゃんの <ruby>毛<rt>け</rt></ruby>は、<ruby>生<rt>う</rt></ruby>まれて <ruby>2週間<rt>にしゅうかん</rt></ruby>から <ruby>4週間<rt>よんしゅうかん</rt></ruby>くらいで、おかあさんと おなじ ごまもように かわります。" }
      ] },
      { h: "ぐんぐん ふとる", s: [
        { k: "nomu", t: "ゴマフアザラシの <ruby>赤<rt>あか</rt></ruby>ちゃんが おちちを のむのは、<ruby>生<rt>う</rt></ruby>まれて <ruby>3週間<rt>さんしゅうかん</rt></ruby>から <ruby>6週間<rt>ろくしゅうかん</rt></ruby>くらいの あいだです。" },
        { k: "o", t: "ゴマフアザラシの <ruby>赤<rt>あか</rt></ruby>ちゃんは、おちちを のむ あいだに、おもさが 3ばいくらいに なります。" },
        { k: "ugoki", t: "ゴマフアザラシの <ruby>赤<rt>あか</rt></ruby>ちゃんは、おちちを のむ あいだ、ほとんど <ruby>水<rt>みず</rt></ruby>に <ruby>入<rt>はい</rt></ruby>らず、こおりの <ruby>上<rt>うえ</rt></ruby>で すごします。" }
      ] },
      { h: "ひとりで <ruby>海<rt>うみ</rt></ruby>へ", s: [
        { k: "ugoki", t: "おちちを やめた ゴマフアザラシの <ruby>子<rt>こ</rt></ruby>どもは、しばらく こおりの <ruby>上<rt>うえ</rt></ruby>で やすみながら、もぐる れんしゅうを します。" },
        { k: "taberu", t: "ゴマフアザラシの <ruby>子<rt>こ</rt></ruby>どもは、はじめは <ruby>小<rt>ちい</rt></ruby>さな エビの ような いきものを とって たべます。" }
      ] }
    ],
    kazu: [
      { l: "<ruby>生<rt>う</rt></ruby>まれた ときの おもさ", v: "7から 12キログラムくらい" },
      { l: "おとなの おもさ", v: "65から 115キログラムくらい" },
      { l: "おとなの ながさ", v: "1.5メートルくらい" }
    ],
    omosa: [7000, 12000],
    src: [
      { n: "NOAA Fisheries（アメリカ海洋大気庁）「Spotted Seal」", u: "https://www.fisheries.noaa.gov/species/spotted-seal" },
      { n: "Alaska Department of Fish and Game「Spotted Seal: Wildlife Notebook Series」", u: "https://www.adfg.alaska.gov/static/education/wns/spotted_seal.pdf" },
      { n: "Alaska Department of Fish and Game「New Information on Foods of the Spotted Seal」", u: "https://www.adfg.alaska.gov/static/home/library/pdfs/wildlife/research_pdfs/new_information_foods_spotted_seal_bering_sea_spring.pdf" },
      { n: "NOAA Fisheries「Is It a Seal or a Sea Lion?」", u: "https://www.fisheries.noaa.gov/feature-story/it-seal-or-sea-lion" },
      { n: "ミシガン大学 Animal Diversity Web「Phoca largha」", u: "https://animaldiversity.org/accounts/Phoca_largha/" },
      { n: "東武動物公園 プレスリリース（2022年3月14日。ゴマフアザラシの 赤ちゃん）", u: "https://www.tobuzoo.com/newsrelease/pdf/2022/press_20220314.pdf" }
    ]
  },

  cow: {
    catch: "<ruby>白<rt>しろ</rt></ruby>と <ruby>黒<rt>くろ</rt></ruby>の もようの、<ruby>牛<rt>ぎゅう</rt></ruby>にゅうを くれる うし",
    pages: [
      { h: "ぼくじょうで <ruby>生<rt>う</rt></ruby>まれた <ruby>子牛<rt>こうし</rt></ruby>", s: [
        { k: "o", t: "ホルスタインは、<ruby>牛<rt>ぎゅう</rt></ruby>にゅうを とる ために かわれる うしで、もともとは ヨーロッパの オランダなどで かわれて いました。" },
        { k: "oya", t: "ホルスタインの <ruby>子牛<rt>こうし</rt></ruby>は、<ruby>生<rt>う</rt></ruby>まれた ときから、おかあさんと おなじ ように <ruby>白<rt>しろ</rt></ruby>と <ruby>黒<rt>くろ</rt></ruby>の もようが あります。" },
        { k: "ookisa", t: "ホルスタインの <ruby>子牛<rt>こうし</rt></ruby>は、<ruby>生<rt>う</rt></ruby>まれた とき 40から 45キログラムくらいの おもさです。" },
        { k: "ookisa", t: "ホルスタインの <ruby>子牛<rt>こうし</rt></ruby>の おもさは、<ruby>1年生<rt>いちねんせい</rt></ruby>の <ruby>子<rt>こ</rt></ruby>ども <ruby>2人分<rt>ふたりぶん</rt></ruby>くらいです。" }
      ] },
      { h: "ふらふらと <ruby>立<rt>た</rt></ruby>ち<ruby>上<rt>あ</rt></ruby>がる", s: [
        { k: "o", t: "ホルスタインの おかあさんは、<ruby>生<rt>う</rt></ruby>まれた <ruby>子牛<rt>こうし</rt></ruby>の <ruby>体<rt>からだ</rt></ruby>を なめて、<ruby>立<rt>た</rt></ruby>ち<ruby>上<rt>あ</rt></ruby>がる <ruby>力<rt>ちから</rt></ruby>を つけさせます。" },
        { k: "ugoki", t: "ホルスタインの <ruby>子牛<rt>こうし</rt></ruby>は、<ruby>生<rt>う</rt></ruby>まれて <ruby>数時間<rt>すうじかん</rt></ruby>の うちに、じぶんの <ruby>足<rt>あし</rt></ruby>で <ruby>立<rt>た</rt></ruby>ち<ruby>上<rt>あ</rt></ruby>がります。" },
        { k: "me", t: "ホルスタインの <ruby>子牛<rt>こうし</rt></ruby>も、おかあさんと おなじ ように <ruby>顔<rt>かお</rt></ruby>の よこに <ruby>目<rt>め</rt></ruby>が あって、まわりを ひろく <ruby>見<rt>み</rt></ruby>る ことが できます。" },
        { k: "nomu", t: "ぼくじょうでは、<ruby>人<rt>ひと</rt></ruby>が おかあさんの はじめの おちちを しぼって、<ruby>子牛<rt>こうし</rt></ruby>に のませます。" }
      ] },
      { h: "ミルクと えさで そだつ", s: [
        { k: "taberu", t: "ホルスタインの <ruby>子牛<rt>こうし</rt></ruby>は、<ruby>生<rt>う</rt></ruby>まれて <ruby>1週間<rt>いっしゅうかん</rt></ruby>くらいから、<ruby>子牛<rt>こうし</rt></ruby><ruby>用<rt>よう</rt></ruby>の えさを たべはじめます。" },
        { k: "nomu", t: "ぼくじょうの <ruby>子牛<rt>こうし</rt></ruby>は、<ruby>人<rt>ひと</rt></ruby>が あげる ミルクを、<ruby>生<rt>う</rt></ruby>まれて <ruby>6週間<rt>ろくしゅうかん</rt></ruby>から <ruby>10週間<rt>じっしゅうかん</rt></ruby>くらいまで のみます。" }
      ] },
      { h: "おかあさんに なる ホルスタイン", s: [
        { k: "o", t: "ホルスタインの めすは、2さいくらいで <ruby>子牛<rt>こうし</rt></ruby>を うみ、<ruby>牛<rt>ぎゅう</rt></ruby>にゅうに なる おちちを <ruby>出<rt>だ</rt></ruby>す ように なります。" },
        { k: "o", t: "おとなの ホルスタインの めすは、650から 700キログラムくらいの おもさに なります。" }
      ] }
    ],
    kazu: [
      { l: "<ruby>生<rt>う</rt></ruby>まれた ときの おもさ", v: "40から 45キログラムくらい" },
      { l: "おとなの おもさ", v: "650から 700キログラムくらい（めす）" },
      { l: "おとなの せの たかさ", v: "140から 150センチメートルくらい" }
    ],
    omosa: [40000, 45000],
    src: [
      { n: "家畜改良事業団 LIAJ News 213号 掲載 資料（日本ホルスタイン登録協会の ホルスタイン雌牛 月齢別 推奨発育値）", u: "https://liaj.lin.gr.jp/wp-content/uploads/2025/09/liaj213_04.pdf" },
      { n: "北海道大学 学術成果（ホルスタイン種の 正常発育標準値。生時体重）", u: "https://eprints.lib.hokudai.ac.jp/repo/huscap/all/12028/14(3)_p301-310.pdf" },
      { n: "Holstein Association USA「Registration」（子牛の 登録に 白黒の もようの 図か 写真を つける）", u: "https://www.holsteinusa.com/animal_id/register.html" },
      { n: "岩手県 資料（子牛の 立ち上がり・母牛の なめる 行動・初乳。hh18_2_24）", u: "https://www.pref.iwate.jp/_res/projects/default_project/_page_/001/007/947/hh18_2_24.pdf" },
      { n: "ペンシルベニア州立大学エクステンション「Can Extended Colostrum Feeding Benefit Calf Health and Growth?」", u: "https://extension.psu.edu/can-extended-colostrum-feeding-benefit-calf-health-and-growth" },
      { n: "ネブラスカ大学リンカーン校 エクステンション「G2293」（生まれた 子牛の 立ち上がりと 初乳）", u: "https://extensionpubs.unl.edu/publication/g2293/2017/pdf/view/g2293-2017.pdf" },
      { n: "Teagasc（アイルランド農業食品開発公社）「The principles of successful calf rearing」", u: "https://teagasc.ie/insights/the-principles-of-successful-calf-rearing/" },
      { n: "Teagasc（子牛の 離乳の 時期）", u: "https://teagasc.ie/?p=124265" },
      { n: "Teagasc（はじめの 1週間で 子牛用の えさを あたえる）", u: "https://teagasc.ie/?p=124061" },
      { n: "オハイオ州立大学エクステンション Ohioline「Fact Sheet 1029」（うしの 見える はんい）", u: "https://ohioline.osu.edu/factsheet/1029" },
      { n: "ニューサウスウェールズ州 教育省「Cattle – introduction」", u: "https://education.nsw.gov.au/teaching-and-learning/animals-in-schools/animals-in-schools-species/animals-in-schools-cattle/cattle-introduction.html" },
      { n: "ミシガン州立大学エクステンション「History of dairy cow breeds: Holstein」", u: "https://www.canr.msu.edu/news/history_of_dairy_cow_breeds_holstein" },
      { n: "オクラホマ州立大学「Breeds of Livestock: Holstein Cattle」", u: "https://breeds.okstate.edu/cattle/holstein-cattle.html" }
    ]
  },

  horse: {
    catch: "ぼくじょうの <ruby>草<rt>くさ</rt></ruby>はらを かける どうぶつ",
    pages: [
      { h: "ぼくじょうで <ruby>生<rt>う</rt></ruby>まれる <ruby>子<rt>こ</rt></ruby>うま", s: [
        { k: "o", t: "うまの <ruby>赤<rt>あか</rt></ruby>ちゃんは、おかあさんの おなかの <ruby>中<rt>なか</rt></ruby>で <ruby>11か月<rt>じゅういっかげつ</rt></ruby>くらい そだってから <ruby>生<rt>う</rt></ruby>まれます。" },
        { k: "ookisa", t: "うまの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>生<rt>う</rt></ruby>まれた とき 45から 60キログラムくらいの おもさです。" },
        { k: "ookisa", t: "うまの <ruby>赤<rt>あか</rt></ruby>ちゃんの おもさは、おとなの <ruby>人<rt>ひと</rt></ruby> <ruby>1人<rt>ひとり</rt></ruby>と おなじか、すこし かるい くらいです。" },
        { k: "oya", t: "うまの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>体<rt>からだ</rt></ruby>の わりに <ruby>足<rt>あし</rt></ruby>が とても ながいです。" }
      ] },
      { h: "<ruby>1時間<rt>いちじかん</rt></ruby>で <ruby>立<rt>た</rt></ruby>ち<ruby>上<rt>あ</rt></ruby>がる", s: [
        { k: "ugoki", t: "うまの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>生<rt>う</rt></ruby>まれて <ruby>1時間<rt>いちじかん</rt></ruby>くらいで、じぶんの <ruby>足<rt>あし</rt></ruby>で <ruby>立<rt>た</rt></ruby>ち<ruby>上<rt>あ</rt></ruby>がります。" },
        { k: "me", t: "うまの <ruby>赤<rt>あか</rt></ruby>ちゃんの <ruby>目<rt>め</rt></ruby>は、おかあさんと おなじ ように <ruby>顔<rt>かお</rt></ruby>の よこに あり、まわりを ぐるりと <ruby>見<rt>み</rt></ruby>わたせます。" },
        { k: "ugoki", t: "うまの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>生<rt>う</rt></ruby>まれて <ruby>4時間<rt>よじかん</rt></ruby>から <ruby>5時間<rt>ごじかん</rt></ruby>で、おかあさんに ついて あるける ように なります。" }
      ] },
      { h: "おかあさんの そばで そだつ", s: [
        { k: "o", t: "うまの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>生<rt>う</rt></ruby>まれて <ruby>1か月<rt>いっかげつ</rt></ruby>で、おもさが 2ばいくらいに なります。" },
        { k: "taberu", t: "うまの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>生<rt>う</rt></ruby>まれて <ruby>数週間<rt>すうしゅうかん</rt></ruby>で、<ruby>草<rt>くさ</rt></ruby>を すこしずつ かじりはじめます。" },
        { k: "nomu", t: "うまの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>4か月<rt>よんかげつ</rt></ruby>から <ruby>6か月<rt>ろっかげつ</rt></ruby>くらい、おかあさんの おちちを のみます。" },
        { k: "o", t: "おかあさんと はなれた <ruby>子<rt>こ</rt></ruby>うまは、おなじ <ruby>年<rt>とし</rt></ruby>に <ruby>生<rt>う</rt></ruby>まれた なかまと いっしょに くらします。" }
      ] }
    ],
    kazu: [
      { l: "<ruby>生<rt>う</rt></ruby>まれた ときの おもさ", v: "45から 60キログラムくらい" },
      { l: "おとなの おもさ", v: "400から 500キログラムくらい" },
      { l: "おなかの <ruby>中<rt>なか</rt></ruby>に いる あいだ", v: "<ruby>11か月<rt>じゅういっかげつ</rt></ruby>くらい" }
    ],
    omosa: [45000, 60000],
    src: [
      { n: "JRA（日本中央競馬会）「サラブレッド講座 サラブレッドの一生」", u: "https://www.jra.go.jp/kouza/thoroughbred/" },
      { n: "北海道大学 学位論文（田辺 智樹。サラブレッドの 誕生時体重と 発育）", u: "https://eprints.lib.hokudai.ac.jp/repo/huscap/all/84655/Tomoki_TANABE.pdf" },
      { n: "JRA-VAN（JRA システムサービス）「サラブレッドの 体」", u: "https://jra-van.jp/fun/baken/index27.html" },
      { n: "コーネル大学 獣医学部「Foal speed ahead: caring for your newborn horse」", u: "https://www.vet.cornell.edu/news/20230203/foal-speed-ahead-caring-newborn-horse" },
      { n: "horses.extension.org（米国 Cooperative Extension）「Foal Behavior After Birth」", u: "https://horses.extension.org/care-of-the-newborn-foal/" },
      { n: "horses.extension.org（米国 Cooperative Extension。うまの 骨の そだち）", u: "https://horses.extension.org/?p=954" },
      { n: "カリフォルニア大学デービス校 Center for Equine Health「A Bone to Pick」", u: "https://horsereport.vetmed.ucdavis.edu/node/1511" },
      { n: "カリフォルニア大学デービス校 Center for Equine Health「Equine Vision and Performance」", u: "https://horsereport.vetmed.ucdavis.edu/node/1381" },
      { n: "ミシガン大学 BioKIDS「Equus caballus, horse」", u: "https://biokids.umich.edu/critters/Equus_caballus" },
      { n: "Kentucky Equine Research「What Foals Eat When: The First Days, Weeks, Months」", u: "https://ker.com/?p=15208" },
      { n: "アメリカ馬臨床獣医師協会（AAEP）「Foal Growth, Special Care and Nutrition」", u: "https://aaep.org/horsehealth/foal-growth-special-care-and-nutrition" },
      { n: "オクラホマ州立大学エクステンション「Weaning and Management of Weanling Horses」", u: "https://extension.okstate.edu/fact-sheets/weaning-and-management-of-weanling-horses.html" }
    ]
  },

  pig: {
    catch: "いちどに たくさんの <ruby>赤<rt>あか</rt></ruby>ちゃんが <ruby>生<rt>う</rt></ruby>まれる どうぶつ",
    pages: [
      { h: "いちどに たくさん <ruby>生<rt>う</rt></ruby>まれる", s: [
        { k: "o", t: "ぶたの おかあさんは、いちどに <ruby>10頭<rt>じゅっとう</rt></ruby>くらいの <ruby>赤<rt>あか</rt></ruby>ちゃんを うみます。" },
        { k: "ookisa", t: "ぶたの <ruby>赤<rt>あか</rt></ruby>ちゃんの おもさは、<ruby>生<rt>う</rt></ruby>まれた とき 1キログラムを すこし こえる くらいです。" },
        { k: "ookisa", t: "ぶたの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>牛<rt>ぎゅう</rt></ruby>にゅうパック <ruby>1本<rt>いっぽん</rt></ruby>より すこし おもい くらいです。" },
        { k: "oya", t: "ぶたの <ruby>赤<rt>あか</rt></ruby>ちゃんの <ruby>体<rt>からだ</rt></ruby>には、<ruby>毛<rt>け</rt></ruby>が すこししか はえて いません。" }
      ] },
      { h: "おかあさんの おなかへ まっしぐら", s: [
        { k: "ugoki", t: "ぶたの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>生<rt>う</rt></ruby>まれて <ruby>1分<rt>いっぷん</rt></ruby>か <ruby>2分<rt>にふん</rt></ruby>で <ruby>立<rt>た</rt></ruby>ち<ruby>上<rt>あ</rt></ruby>がり、おかあさんの おなかへ むかいます。" },
        { k: "nomu", t: "ぶたの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>生<rt>う</rt></ruby>まれて <ruby>15分<rt>じゅうごふん</rt></ruby>くらいで、おかあさんの おちちを のみはじめます。" },
        { k: "me", t: "ぶたの <ruby>赤<rt>あか</rt></ruby>ちゃんは、おかあさんの よぶ <ruby>声<rt>こえ</rt></ruby>を <ruby>聞<rt>き</rt></ruby>くと、おちちを のみに あつまります。" },
        { k: "o", t: "ぶたの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>生<rt>う</rt></ruby>まれて <ruby>数日<rt>すうじつ</rt></ruby>から <ruby>1週間<rt>いっしゅうかん</rt></ruby>くらいで、じぶんが のむ おちちの ばしょが きまります。" }
      ] },
      { h: "あたたかい へやで そだつ", s: [
        { k: "o", t: "ぶたの <ruby>赤<rt>あか</rt></ruby>ちゃんは さむさに よわいので、ぼくじょうでは へやを あたたかく して そだてます。" },
        { k: "o", t: "ぶたの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>生<rt>う</rt></ruby>まれた ときから <ruby>小<rt>ちい</rt></ruby>さな はが <ruby>生<rt>は</rt></ruby>えて います。" },
        { k: "taberu", t: "ぼくじょうの <ruby>子<rt>こ</rt></ruby>ぶたは、<ruby>生<rt>う</rt></ruby>まれて <ruby>1週間<rt>いっしゅうかん</rt></ruby>くらいから、<ruby>子<rt>こ</rt></ruby>ぶた<ruby>用<rt>よう</rt></ruby>の えさを たべはじめます。" },
        { k: "nomu", t: "ぼくじょうの <ruby>子<rt>こ</rt></ruby>ぶたは、<ruby>3週間<rt>さんしゅうかん</rt></ruby>から <ruby>4週間<rt>よんしゅうかん</rt></ruby>くらい おちちを のみます。" }
      ] }
    ],
    kazu: [
      { l: "<ruby>生<rt>う</rt></ruby>まれた ときの おもさ", v: "1300から 1500グラムくらい" },
      { l: "おとなの おもさ", v: "200キログラムを こえる ものも いる" },
      { l: "いちどに <ruby>生<rt>う</rt></ruby>まれる かず", v: "<ruby>8頭<rt>はっとう</rt></ruby>から <ruby>12頭<rt>じゅうにとう</rt></ruby>くらい" }
    ],
    omosa: [1300, 1500],
    src: [
      { n: "宮城県 試験成績（子豚の 離乳日齢 14・17・21・28日の くらべ）", u: "https://www.pref.miyagi.jp/documents/20211/69595.pdf" },
      { n: "埼玉県 研究報告（豚は 1回の 分娩で 平均 10頭 前後の 子豚を 産む）", u: "https://www.pref.saitama.lg.jp/documents/60178/r3-12.pdf" },
      { n: "神奈川県 教材資料（大ヨークシャー種の 産子数 平均 12頭）", u: "https://pen-kanagawa.ed.jp/chuo-ah/seikatsu/documents/r60517_fukei35.pdf" },
      { n: "香川県 研究資料（品種ごとの 一腹産子数）", u: "https://www.pref.kagawa.lg.jp/documents/49934/072024.pdf" },
      { n: "神奈川県 資料（多産系母豚の 体重）", u: "https://www.pref.kanagawa.jp/documents/84481/5031.pdf" },
      { n: "Swine Extension（米国 Cooperative Extension）「Baby Pig Management – Birth to Weaning」", u: "https://swine.extension.org/baby-pig-management-birth-to-weaning" },
      { n: "NADIS（英国 獣医の 情報サービス）「Husbandry and Handling of Young Pigs」", u: "https://nadis.org.uk/disease-a-z/pigs/husbandry-and-handling-young-pigs/" },
      { n: "ミズーリ大学エクステンション「G2500」（子豚の 歯）", u: "https://extension.missouri.edu/publications/g2500" },
      { n: "MSD獣医マニュアル「Social Behavior of Swine」（母豚の よび声・乳頭の 順番）", u: "https://www.msdvetmanual.com/en-gb/behavior/normal-social-behavior-and-behavioral-problems-of-domestic-animals/social-behavior-of-swine" },
      { n: "PLOS ONE（2023）（生まれた 子豚は 脂肪が 少なく 毛も まばら）", u: "https://doi.org/10.1371/journal.pone.0294336" },
      { n: "ペンシルベニア州立大学エクステンション「Helping Low Birthweight Piglets Survive and Thrive」", u: "https://extension.psu.edu/helping-low-birthweight-piglets-survive-and-thrive" },
      { n: "カナダ オンタリオ州 農業食料省「Creep feeding to improve piglet performance」", u: "https://www.ontario.ca/page/creep-feeding-improve-piglet-performance" },
      { n: "ウィスコンシン大学エクステンション「Utilizing creep feed and diet complexity for piglets」", u: "https://livestock.extension.wisc.edu/articles/utilizing-creep-feed-and-diet-complexity-for-piglets" }
    ]
  },

  sheep: {
    catch: "ふわふわの <ruby>毛<rt>け</rt></ruby>に つつまれた どうぶつ",
    pages: [
      { h: "ぼくじょうで <ruby>生<rt>う</rt></ruby>まれる <ruby>子<rt>こ</rt></ruby>ひつじ", s: [
        { k: "o", t: "ひつじの おかあさんは、<ruby>1頭<rt>いっとう</rt></ruby>を うむ ことも、ふたごや みつごを うむ ことも あります。" },
        { k: "ookisa", t: "ひつじの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>生<rt>う</rt></ruby>まれた とき 3から 6キログラムくらいの おもさです。" },
        { k: "ookisa", t: "ひつじの <ruby>赤<rt>あか</rt></ruby>ちゃんの おもさは、<ruby>牛<rt>ぎゅう</rt></ruby>にゅうパック <ruby>3本<rt>さんぼん</rt></ruby>から <ruby>6本<rt>ろっぽん</rt></ruby>ぶんくらいです。" }
      ] },
      { h: "すぐに <ruby>立<rt>た</rt></ruby>ち<ruby>上<rt>あ</rt></ruby>がる", s: [
        { k: "ugoki", t: "ひつじの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>生<rt>う</rt></ruby>まれて <ruby>30分<rt>さんじゅっぷん</rt></ruby>から <ruby>1時間<rt>いちじかん</rt></ruby>くらいで <ruby>立<rt>た</rt></ruby>ち<ruby>上<rt>あ</rt></ruby>がり、おちちを のみます。" },
        { k: "oya", t: "ひつじの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>生<rt>う</rt></ruby>まれた ときから、おかあさんより みじかい <ruby>毛<rt>け</rt></ruby>に つつまれて います。" },
        { k: "o", t: "ひつじの おかあさんは、<ruby>子<rt>こ</rt></ruby>どもが <ruby>生<rt>う</rt></ruby>まれて <ruby>1日<rt>いちにち</rt></ruby>くらいで、じぶんの <ruby>子<rt>こ</rt></ruby>どもの なき<ruby>声<rt>ごえ</rt></ruby>が わかる ように なります。" },
        { k: "me", t: "ひつじの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>生<rt>う</rt></ruby>まれて <ruby>2日<rt>ふつか</rt></ruby>くらいで、おかあさんの なき<ruby>声<rt>ごえ</rt></ruby>を <ruby>聞<rt>き</rt></ruby>き<ruby>分<rt>わ</rt></ruby>けられる ように なります。" }
      ] },
      { h: "<ruby>草<rt>くさ</rt></ruby>を おぼえる <ruby>子<rt>こ</rt></ruby>ひつじ", s: [
        { k: "taberu", t: "ひつじの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>生<rt>う</rt></ruby>まれて <ruby>1週間<rt>いっしゅうかん</rt></ruby>から <ruby>2週間<rt>にしゅうかん</rt></ruby>くらいで、ほし<ruby>草<rt>くさ</rt></ruby>や えさを すこしずつ かじりはじめます。" },
        { k: "nomu", t: "ひつじの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>2か月<rt>にかげつ</rt></ruby>から <ruby>4か月<rt>よんかげつ</rt></ruby>くらい、おかあさんの おちちを のみます。" },
        { k: "o", t: "ぼくじょうの ひつじは、<ruby>1年<rt>いちねん</rt></ruby>に 1かい、のびた <ruby>毛<rt>け</rt></ruby>を かりとって もらいます。" }
      ] }
    ],
    kazu: [
      { l: "<ruby>生<rt>う</rt></ruby>まれた ときの おもさ", v: "3から 6キログラムくらい" },
      { l: "おとなの おもさ", v: "50から 80キログラムくらい（めす）" },
      { l: "いちどに <ruby>生<rt>う</rt></ruby>まれる かず", v: "<ruby>1頭<rt>いっとう</rt></ruby>から <ruby>3頭<rt>さんとう</rt></ruby>くらい" }
    ],
    omosa: [3000, 6000],
    src: [
      { n: "Teagasc（アイルランド農業食品開発公社）「Lamb birth weight」", u: "https://teagasc.ie/news--events/daily-archive/lamb-birth-weight/" },
      { n: "Australian Meat Processor Corporation「Lamb weight and growth」ファクトシート", u: "https://www.ampc.com.au/media/x4ubz0ab/ampc_lambweightandgrowth_factsheet.pdf" },
      { n: "ビクトリア州 農業局「Effect of live weight at joining on birth weight and weaning weight of lambs」", u: "https://agriculture.vic.gov.au/support-and-resources/newsletters/sheep-notes-newsletter/spring-2016/effect-of-live-weight-at-joining-on-birth-weight-and-weaning-weight-of-lambs" },
      { n: "MSD獣医マニュアル「Breeding, Parturition, and Common Lamb Diseases of Sheep」", u: "https://www.msdvetmanual.com/management-and-nutrition/preventative-health-care-and-husbandry-of-sheep/breeding,-parturition,-and-common-lamb-diseases-of-sheep" },
      { n: "ミネソタ動物園「First 24 on the farm」（子ひつじ・子やぎは 1時間以内に 立つ）", u: "https://mnzoo.org/blog/first-24-on-the-farm/" },
      { n: "Searby & Jouventin（2003）Proceedings of the Royal Society B（ひつじの 母子の 声の 聞き分け）", u: "https://pmc.ncbi.nlm.nih.gov/articles/PMC1691449" },
      { n: "INRAE「How and when do lambs recognize the bleats of their mothers?」", u: "https://hal.archives-ouvertes.fr/hal-01129599" },
      { n: "CSIRO Australian Journal of Experimental Agriculture「The relation of birth coat and lamb survival」", u: "https://publish.csiro.au/AN/EA9660084" },
      { n: "ペンシルベニア州立大学エクステンション「Creep Feeding Principles for Lambs and Goat Kids」", u: "https://extension.psu.edu/creep-feeding-principles-for-lambs-and-goat-kids" },
      { n: "サウスダコタ州立大学エクステンション「Creep Feeding Lambs」", u: "https://extension.sdstate.edu/creep-feeding-lambs" },
      { n: "ノースカロライナ州立大学エクステンション「Weaning Time for Lambs and Kids」", u: "https://stokes.ces.ncsu.edu/news/weaning-time-for-lambs-and-kids/" },
      { n: "ノースダコタ州「North Dakota Studies」（ひつじの 毛は 1年に 1回 かる）", u: "https://www.ndstudies.gov/gr4/node/616" },
      { n: "カナダ オンタリオ州 農業食料省「Choosing breeds for producing profitable market lambs」", u: "https://ontario.ca/page/choosing-breeds-producing-profitable-market-lambs" }
    ]
  },

  goat: {
    catch: "メェと なく、ぼくじょうの なかま",
    pages: [
      { h: "ふたごや みつごも", s: [
        { k: "o", t: "やぎの おかあさんは、<ruby>1頭<rt>いっとう</rt></ruby>を うむ ことも、ふたごや みつごを うむ ことも あります。" },
        { k: "ookisa", t: "やぎの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>生<rt>う</rt></ruby>まれた とき 3キログラムくらいの おもさです。" },
        { k: "ookisa", t: "やぎの <ruby>赤<rt>あか</rt></ruby>ちゃんの おもさは、<ruby>牛<rt>ぎゅう</rt></ruby>にゅうパック <ruby>3本<rt>さんぼん</rt></ruby>くらいです。" }
      ] },
      { h: "ものかげで まつ <ruby>子<rt>こ</rt></ruby>やぎ", s: [
        { k: "ugoki", t: "やぎの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>生<rt>う</rt></ruby>まれて <ruby>1時間<rt>いちじかん</rt></ruby>くらいで <ruby>立<rt>た</rt></ruby>ち<ruby>上<rt>あ</rt></ruby>がり、<ruby>2時間<rt>にじかん</rt></ruby>くらいまでに おちちを のみます。" },
        { k: "ugoki", t: "やぎの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>生<rt>う</rt></ruby>まれて <ruby>1週間<rt>いっしゅうかん</rt></ruby>くらいは ものかげで じっと して いて、おかあさんが おちちを のませに きます。" },
        { k: "oya", t: "やぎの <ruby>赤<rt>あか</rt></ruby>ちゃんには、おとなの ような つのは まだ ありません。" },
        { k: "me", t: "やぎの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>生<rt>う</rt></ruby>まれて <ruby>1週間<rt>いっしゅうかん</rt></ruby>の ころには、おかあさんの なき<ruby>声<rt>ごえ</rt></ruby>を <ruby>聞<rt>き</rt></ruby>き<ruby>分<rt>わ</rt></ruby>けます。" }
      ] },
      { h: "<ruby>草<rt>くさ</rt></ruby>を おぼえる <ruby>子<rt>こ</rt></ruby>やぎ", s: [
        { k: "o", t: "やぎの <ruby>子<rt>こ</rt></ruby>どもは、<ruby>生<rt>う</rt></ruby>まれて <ruby>5週間<rt>ごしゅうかん</rt></ruby>くらいで、むれの なかまに くわわります。" },
        { k: "taberu", t: "やぎの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>生<rt>う</rt></ruby>まれて <ruby>1週間<rt>いっしゅうかん</rt></ruby>から <ruby>2週間<rt>にしゅうかん</rt></ruby>くらいで、ほし<ruby>草<rt>くさ</rt></ruby>や えさを すこしずつ かじりはじめます。" },
        { k: "nomu", t: "やぎの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>2か月<rt>にかげつ</rt></ruby>から <ruby>4か月<rt>よんかげつ</rt></ruby>くらい、おちちを のんで そだちます。" },
        { k: "o", t: "やぎの おかあさんは、<ruby>子<rt>こ</rt></ruby>どもと わかれて <ruby>1年<rt>いちねん</rt></ruby>くらい たっても、その なき<ruby>声<rt>ごえ</rt></ruby>を おぼえて いる ことが あります。" }
      ] }
    ],
    kazu: [
      { l: "<ruby>生<rt>う</rt></ruby>まれた ときの おもさ", v: "2.5から 4キログラムくらい" },
      { l: "おとなの おもさ", v: "30から 65キログラムくらい（めす）" },
      { l: "いちどに <ruby>生<rt>う</rt></ruby>まれる かず", v: "<ruby>1頭<rt>いっとう</rt></ruby>から <ruby>3頭<rt>さんとう</rt></ruby>くらい" }
    ],
    omosa: [2500, 4000],
    src: [
      { n: "MSD獣医マニュアル「Behavior of Goats」", u: "https://www.merckvetmanual.com/behavior/behavior-of-production-animals/behavior-of-goats" },
      { n: "ロンドン大学クイーン・メアリー校「Mother and kid goat vocals strike a chord」（2011年）", u: "https://www.qmul.ac.uk/news/latest-news/2011/se/mother-and-kid-goat-vocals-strike-a-chord.html" },
      { n: "ロンドン大学クイーン・メアリー校「Mother goats do not forget their kids」（2012年）", u: "https://www.qmul.ac.uk/news/latest-news/2012/se/mother-goats-do-not-forget-their-kids.html" },
      { n: "CSIRO Animal Production Science（やぎの 産子数と 生まれたときの 体重。5つの 遺伝的グループ）", u: "https://publish.csiro.au/AN/AN10112" },
      { n: "メリーランド大学イースタンショア校 エクステンション（子やぎの 生まれたときの 体重と 産子数）", u: "https://www.umes.edu/extension/?p=8387" },
      { n: "Scientific Papers. Series D. Animal Science（2025）（アングロヌビアンの ひとりっ子・ふたご・みつごの 体重）", u: "https://animalsciencejournal.usamv.ro/pdf/2025/issue_2/Art2.pdf" },
      { n: "ミシシッピ州立大学エクステンション「Methods for Disbudding Goat Kids」（子やぎの つのの もとの 出かた）", u: "https://extension.msstate.edu/publications/methods-for-disbudding-goat-kids" },
      { n: "メリーランド大学エクステンション Sheep & Goat（子やぎの 頭の つのの もと）", u: "https://www.sheepandgoat.com/_files/ugd/aded98_704ea0027721493599ccc3f04d7ef8ae.pdf" },
      { n: "ペンシルベニア州立大学エクステンション「Creep Feeding Principles for Lambs and Goat Kids」", u: "https://extension.psu.edu/creep-feeding-principles-for-lambs-and-goat-kids" },
      { n: "ノースカロライナ州立大学エクステンション「Weaning Time for Lambs and Kids」", u: "https://stokes.ces.ncsu.edu/news/weaning-time-for-lambs-and-kids/" },
      { n: "American Goat Society「Breed Standards」", u: "https://www.americangoatsociety.com/breed-standards.php" },
      { n: "国際連合食糧農業機関（FAO）在来やぎの 品種の 資料", u: "https://www.fao.org/docrep/pdf/009/t0376e/t0376e08.pdf" }
    ]
  },

  dog: {
    catch: "<ruby>人<rt>ひと</rt></ruby>と いっしょに くらす、しゅるいの おおい どうぶつ",
    pages: [
      { h: "いろいろな いぬ", s: [
        { k: "o", t: "いぬには たくさんの しゅるいが あり、とても <ruby>小<rt>ちい</rt></ruby>さな いぬから、とても <ruby>大<rt>おお</rt></ruby>きな いぬまで います。" },
        { k: "o", t: "おとなの いぬの おもさは、<ruby>小<rt>ちい</rt></ruby>さな チワワでは 2キログラムくらい、<ruby>大<rt>おお</rt></ruby>きな マスティフでは 60から 100キログラムくらいです。" },
        { k: "ookisa", t: "いぬの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>生<rt>う</rt></ruby>まれた とき、<ruby>小<rt>ちい</rt></ruby>さな いぬでは 100から 200グラムくらい、とても <ruby>大<rt>おお</rt></ruby>きな いぬでは 600から 800グラムくらいです。" },
        { k: "ookisa", t: "いぬの <ruby>赤<rt>あか</rt></ruby>ちゃんの おもさは、<ruby>小<rt>ちい</rt></ruby>さな いぬでは みかん 1こから 2こ、とても <ruby>大<rt>おお</rt></ruby>きな いぬでは りんご 2こから 3こくらいです。" }
      ] },
      { h: "あたたかい はこの <ruby>中<rt>なか</rt></ruby>で", s: [
        { k: "me", t: "いぬの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>生<rt>う</rt></ruby>まれた とき <ruby>目<rt>め</rt></ruby>も <ruby>耳<rt>みみ</rt></ruby>も とじて いて、<ruby>10日<rt>とおか</rt></ruby>から <ruby>2週間<rt>にしゅうかん</rt></ruby>くらいで ひらきはじめます。" },
        { k: "o", t: "いぬの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>生<rt>う</rt></ruby>まれて <ruby>1週間<rt>いっしゅうかん</rt></ruby>から <ruby>2週間<rt>にしゅうかん</rt></ruby>くらいは、じぶんで <ruby>体<rt>からだ</rt></ruby>を あたためる ことが できません。" },
        { k: "o", t: "いぬの <ruby>赤<rt>あか</rt></ruby>ちゃんが いる はこは、あたたかく して おきます。" },
        { k: "o", t: "いぬの おかあさんは、<ruby>子<rt>こ</rt></ruby>いぬが <ruby>生<rt>う</rt></ruby>まれて しばらくは、ほとんどの じかんを <ruby>子<rt>こ</rt></ruby>いぬの そばで すごします。" }
      ] },
      { h: "ぶちもようは あとから", s: [
        { k: "oya", t: "ダルメシアンと いう いぬの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>生<rt>う</rt></ruby>まれた ときは まっ<ruby>白<rt>しろ</rt></ruby>です。" },
        { k: "o", t: "ダルメシアンの ぶちもようは、<ruby>生<rt>う</rt></ruby>まれて <ruby>10日<rt>とおか</rt></ruby>から <ruby>2週間<rt>にしゅうかん</rt></ruby>くらいで <ruby>出<rt>で</rt></ruby>はじめます。" }
      ] },
      { h: "よちよち あるきから", s: [
        { k: "ugoki", t: "いぬの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>生<rt>う</rt></ruby>まれて <ruby>2週間<rt>にしゅうかん</rt></ruby>くらいで <ruby>立<rt>た</rt></ruby>とうと し、<ruby>4週間<rt>よんしゅうかん</rt></ruby>くらいで あるいたり はしったり します。" },
        { k: "taberu", t: "いぬの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>生<rt>う</rt></ruby>まれて <ruby>1か月<rt>いっかげつ</rt></ruby>くらいで、やわらかい ごはんを じぶんで たべはじめます。" },
        { k: "nomu", t: "いぬの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>生<rt>う</rt></ruby>まれて <ruby>2か月<rt>にかげつ</rt></ruby>くらいまで、おかあさんの おちちを のみます。" }
      ] }
    ],
    kazu: [
      { l: "<ruby>生<rt>う</rt></ruby>まれた ときの おもさ", v: "100から 800グラムくらい" },
      { l: "おとなの おもさ", v: "2から 100キログラムくらい" }
    ],
    omosa: [100, 800],
    src: [
      { n: "VCA Animal Hospitals「Breeding for Dog Owners: Caring from Birth to Weaning」", u: "https://vcahospitals.com/know-your-pet/breeding-for-dog-owners-caring-from-birth-to-weaning" },
      { n: "VCA Animal Hospitals「Breeding for Dog Owners: Caring for Newborn Puppies」", u: "https://vcahospitals.com/know-your-pet/caring-for-newborn-puppies" },
      { n: "アメリカン・ケネル・クラブ（AKC）「Managing the Neonate: Early Detection」", u: "https://www.akc.org/expert-advice/dog-breeding/managing-neonate-early-detection/" },
      { n: "dvm360「Evaluating normal neonates (Proceedings)」", u: "https://dvm360.com/view/evaluating-normal-neonates-proceedings" },
      { n: "アメリカン・ケネル・クラブ（AKC）「Whelping and Caring for Newborn Puppies」", u: "https://www.akc.org/expert-advice/dog-breeding/whelping-and-caring-for-newborn-puppies/" },
      { n: "パデュー大学 Croney Research Group「Puppy Developmental Stages」", u: "https://caninewelfare.centers.purdue.edu/resource/puppy-developmental-stages" },
      { n: "イリノイ大学 ANSC207「Development, Communication and Social Behavior in the Dog」", u: "https://cdn.citl.illinois.edu/courses/ANSC207/week3/6_puppy_development/web_data/slides_and_notes.htm" },
      { n: "アメリカン・ケネル・クラブ（AKC）「What Makes Dalmatian Spots?」", u: "https://www.akc.org/expert-advice/dog-breeding/what-makes-dalmatian-spots/" },
      { n: "ロイヤルカナン「Dalmatian」（犬種の解説）", u: "https://www.royalcanin.com/ph/dogs/breeds/dalmatian" },
      { n: "ロイヤルカナン「Weaning period」（離乳の時期）", u: "https://www.royalcanin.com/uk/dogs/puppy/weaning-period" },
      { n: "ヒルズ「Puppy growth timeline」", u: "https://www.hillspet.com/dog-care/new-pet-parent/puppy-growth-timeline" },
      { n: "アメリカン・ケネル・クラブ（AKC）「Breed Weight Chart」", u: "https://www.akc.org/expert-advice/nutrition/breed-weight-chart/" },
      { n: "Dogs Australia「Chihuahua」（犬種標準）", u: "https://dogsaustralia.org.au/breed/detail/20" }
    ]
  },

  cat: {
    catch: "<ruby>人<rt>ひと</rt></ruby>と いっしょに いえで くらす どうぶつ",
    pages: [
      { h: "<ruby>人<rt>ひと</rt></ruby>と くらす ねこ", s: [
        { k: "o", t: "いえで くらす ねこの もとに なったのは、リビアヤマネコと いう <ruby>山<rt>やま</rt></ruby>ねこです。" },
        { k: "o", t: "ねこの おかあさんは、いちどに 4ひきくらいの <ruby>赤<rt>あか</rt></ruby>ちゃんを うみます。" }
      ] },
      { h: "<ruby>生<rt>う</rt></ruby>まれた ばかりの <ruby>子<rt>こ</rt></ruby>ねこ", s: [
        { k: "ookisa", t: "ねこの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>生<rt>う</rt></ruby>まれた とき 90から 100グラムくらいの おもさです。" },
        { k: "ookisa", t: "ねこの <ruby>赤<rt>あか</rt></ruby>ちゃんの おもさは、みかん 1こくらいです。" },
        { k: "o", t: "ねこの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>1日<rt>いちにち</rt></ruby>の ほとんどを ねて すごします。" },
        { k: "me", t: "ねこの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>生<rt>う</rt></ruby>まれた とき <ruby>目<rt>め</rt></ruby>を とじて いて、<ruby>1週間<rt>いっしゅうかん</rt></ruby>から <ruby>2週間<rt>にしゅうかん</rt></ruby>くらいで あきます。" }
      ] },
      { h: "きょうだいと くっついて", s: [
        { k: "o", t: "ねこの <ruby>赤<rt>あか</rt></ruby>ちゃんは、きょうだいと くっついて、おたがいの <ruby>体<rt>からだ</rt></ruby>で あたためあいます。" },
        { k: "me", t: "ねこの <ruby>赤<rt>あか</rt></ruby>ちゃんの <ruby>耳<rt>みみ</rt></ruby>は、<ruby>生<rt>う</rt></ruby>まれた ときは ぺたんと おれて いて、<ruby>2週間<rt>にしゅうかん</rt></ruby>くらいまでに ひらきます。" },
        { k: "oya", t: "ねこの <ruby>赤<rt>あか</rt></ruby>ちゃんは、おなじ おかあさんから <ruby>生<rt>う</rt></ruby>まれても、1ぴきずつ <ruby>毛<rt>け</rt></ruby>の <ruby>色<rt>いろ</rt></ruby>が ちがう ことが あります。" },
        { k: "oya", t: "シャムと いう ねこの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>生<rt>う</rt></ruby>まれた ときは <ruby>白<rt>しろ</rt></ruby>っぽく、あとから <ruby>耳<rt>みみ</rt></ruby>や <ruby>足<rt>あし</rt></ruby>の <ruby>先<rt>さき</rt></ruby>が こい <ruby>色<rt>いろ</rt></ruby>に なります。" }
      ] },
      { h: "おかあさんに くわえられて", s: [
        { k: "ugoki", t: "ねこの おかあさんは、<ruby>赤<rt>あか</rt></ruby>ちゃんを はこぶ とき、<ruby>首<rt>くび</rt></ruby>の うしろを <ruby>口<rt>くち</rt></ruby>で くわえます。" },
        { k: "ugoki", t: "ねこの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>生<rt>う</rt></ruby>まれて <ruby>3週間<rt>さんしゅうかん</rt></ruby>くらいで、よちよち あるきはじめます。" }
      ] },
      { h: "おとなの ねこに なるまで", s: [
        { k: "taberu", t: "ねこの <ruby>子<rt>こ</rt></ruby>どもは、<ruby>生<rt>う</rt></ruby>まれて <ruby>1か月<rt>いっかげつ</rt></ruby>くらいで、じぶんで ごはんを たべはじめます。" },
        { k: "me", t: "ねこの <ruby>子<rt>こ</rt></ruby>どもの <ruby>目<rt>め</rt></ruby>は、はじめは <ruby>青<rt>あお</rt></ruby>っぽい <ruby>色<rt>いろ</rt></ruby>で、<ruby>2か月<rt>にかげつ</rt></ruby>くらいまでに おとなの <ruby>色<rt>いろ</rt></ruby>に なって いきます。" },
        { k: "nomu", t: "ねこの <ruby>子<rt>こ</rt></ruby>どもは、<ruby>1か月半<rt>いっかげつはん</rt></ruby>から <ruby>2か月<rt>にかげつ</rt></ruby>くらいまで、おかあさんの おちちを のみます。" },
        { k: "o", t: "おとなの ねこの おもさは 4キログラムくらいで、<ruby>中<rt>なか</rt></ruby>みの <ruby>入<rt>はい</rt></ruby>った ランドセル 1こぶんくらいです。" }
      ] }
    ],
    kazu: [
      { l: "<ruby>生<rt>う</rt></ruby>まれた ときの おもさ", v: "90から 100グラムくらい" },
      { l: "おとなの おもさ", v: "4キログラムくらい" },
      { l: "いちどに <ruby>生<rt>う</rt></ruby>まれる かず", v: "4ひきくらい" }
    ],
    omosa: [90, 100],
    src: [
      { n: "VCA Animal Hospitals「Raising Kittens」", u: "https://vcahospitals.com/know-your-pet/kitten-raising-kittens" },
      { n: "VCA Animal Hospitals「Feeding the Nursing Cat」", u: "https://vcahospitals.com/know-your-pet/feeding-the-nursing-cat" },
      { n: "VCA Animal Hospitals「True or False: Coat color can sometimes change as pets age」", u: "https://vcahospitals.com/resources/conditions-cat/skin-coat/true-or-false-coat-colors-can-change-over-time" },
      { n: "International Cat Care「Bringing up a litter of kittens: health considerations」", u: "https://icatcare.org/articles/bringing-up-a-litter-of-kittens-health-considerations" },
      { n: "International Cat Care「Hand-rearing kittens」", u: "https://icatcare.org/articles/hand-rearing-kittens" },
      { n: "International Cat Care「Cat pregnancy」", u: "https://icatcare.org/articles/cat-pregnancy" },
      { n: "コーネル大学 獣医学部 シェルター医療（Cornell Shelter Medicine）「What is “Kitten Mountain” and How Can I Help?」", u: "https://blogs.cornell.edu/cornellsheltermedicine/2023/06/01/what-is-kitten-mountain-and-how-can-i-help/" },
      { n: "Alley Cat Allies「Newborn Kitten Progression & Cat Age Chart」", u: "https://www.alleycat.org/resources/kitten-progression/" },
      { n: "Alley Cat Allies「How Old Is That Kitten? Kitten Guide: One Week」", u: "https://www.alleycat.org/resources/how-old-is-that-kitten-guide-one-week/" },
      { n: "Cats Protection「Kitten Ageing Chart」", u: "https://www.cats.org.uk/help-and-advice/pregnancy-and-kitten-care/kitten-ageing-chart" },
      { n: "Cats Protection「Cat colours」", u: "https://www.cats.org.uk/cats-blog/why-are-cats-different-colours" },
      { n: "Cats Protection「How to pick up a cat」", u: "https://www.cats.org.uk/cats-blog/how-to-pick-up-a-cat" },
      { n: "Cats Protection「Is my cat the right weight?」", u: "https://www.cats.org.uk/cats-blog/is-my-cat-the-correct-weight" },
      { n: "PDSA（イギリスの 動物病院の 慈善団体）「Domestic breeds」", u: "https://www.pdsa.org.uk/pet-help-and-advice/looking-after-your-pet/kittens-cats/domestic-breeds" },
      { n: "カリフォルニア大学デービス校 獣医遺伝学研究所（UC Davis VGL）「Colorpoint Restriction」", u: "https://vgl.vetmed.ucdavis.edu/test/colorpoint-restriction" },
      { n: "Heredity（2022年）Nilson ほか「Genetics of randomly bred cats support the cradle of cat domestication being in the Near East」", u: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9708682" }
    ]
  },

  rabbit: {
    catch: "いえや <ruby>学校<rt>がっこう</rt></ruby>で かわれる、アナウサギの なかま",
    pages: [
      { h: "かいうさぎの ふるさと", s: [
        { k: "o", t: "かいうさぎは、ヨーロッパに すむ アナウサギを、<ruby>人<rt>ひと</rt></ruby>が かいならした どうぶつです。" },
        { k: "o", t: "かいうさぎには たくさんの しゅるいが あり、1キログラムくらいの ものから、5キログラムより おもい ものまで います。" }
      ] },
      { h: "<ruby>毛<rt>け</rt></ruby>で つくった ふかふかの す", s: [
        { k: "o", t: "かいうさぎの おかあさんは、<ruby>赤<rt>あか</rt></ruby>ちゃんを うむ <ruby>前<rt>まえ</rt></ruby>に、じぶんの <ruby>体<rt>からだ</rt></ruby>の <ruby>毛<rt>け</rt></ruby>を ぬいて すを つくります。" },
        { k: "ookisa", t: "かいうさぎの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>生<rt>う</rt></ruby>まれた とき 35から 90グラムくらいで、たまご 1こくらいの おもさの <ruby>子<rt>こ</rt></ruby>が おおいです。" },
        { k: "oya", t: "かいうさぎの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>生<rt>う</rt></ruby>まれた ときは <ruby>毛<rt>け</rt></ruby>が <ruby>生<rt>は</rt></ruby>えて いません。" },
        { k: "me", t: "かいうさぎの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>生<rt>う</rt></ruby>まれた とき、<ruby>目<rt>め</rt></ruby>も <ruby>耳<rt>みみ</rt></ruby>も とじて います。" }
      ] },
      { h: "<ruby>1日<rt>いちにち</rt></ruby>に すこしだけ", s: [
        { k: "o", t: "かいうさぎの おかあさんは、<ruby>1日<rt>いちにち</rt></ruby>に 1かいか 2かいだけ、<ruby>3分<rt>さんぷん</rt></ruby>より みじかい あいだ、<ruby>赤<rt>あか</rt></ruby>ちゃんに おちちを あげます。" },
        { k: "oya", t: "かいうさぎの <ruby>赤<rt>あか</rt></ruby>ちゃんの <ruby>毛<rt>け</rt></ruby>は、<ruby>生<rt>う</rt></ruby>まれて <ruby>2日<rt>ふつか</rt></ruby>から <ruby>3日<rt>みっか</rt></ruby>くらいで <ruby>生<rt>は</rt></ruby>えはじめます。" },
        { k: "me", t: "かいうさぎの <ruby>赤<rt>あか</rt></ruby>ちゃんの <ruby>目<rt>め</rt></ruby>と <ruby>耳<rt>みみ</rt></ruby>は、<ruby>生<rt>う</rt></ruby>まれて <ruby>10日<rt>とおか</rt></ruby>くらいで ひらきます。" }
      ] },
      { h: "すから <ruby>出<rt>で</rt></ruby>て くる ひ", s: [
        { k: "ugoki", t: "かいうさぎの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>生<rt>う</rt></ruby>まれて <ruby>10日<rt>とおか</rt></ruby>から <ruby>3週間<rt>さんしゅうかん</rt></ruby>くらいで、じぶんで うごいて すから <ruby>出<rt>で</rt></ruby>て きます。" },
        { k: "taberu", t: "かいうさぎの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>生<rt>う</rt></ruby>まれて <ruby>2週間<rt>にしゅうかん</rt></ruby>から <ruby>3週間<rt>さんしゅうかん</rt></ruby>くらいで、ほし<ruby>草<rt>くさ</rt></ruby>などを じぶんで たべはじめます。" },
        { k: "nomu", t: "かいうさぎの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>生<rt>う</rt></ruby>まれて <ruby>1か月<rt>いっかげつ</rt></ruby>から <ruby>2か月<rt>にかげつ</rt></ruby>くらいまで、おかあさんの おちちを のみます。" }
      ] }
    ],
    kazu: [
      { l: "<ruby>生<rt>う</rt></ruby>まれた ときの おもさ", v: "35から 90グラムくらい" },
      { l: "おとなの おもさ", v: "1キログラムくらいから 5キログラムいじょう" },
      { l: "いちどに <ruby>生<rt>う</rt></ruby>まれる かず", v: "1から 12ひきくらい" }
    ],
    omosa: [35, 90],
    src: [
      { n: "SPCA New Zealand「Caring for rabbits and kits」", u: "https://www.spca.nz/advice-and-welfare/article/caring-for-rabbits-and-kits" },
      { n: "MSD（Merck）獣医マニュアル 飼い主向け「Breeding and Reproduction of Rabbits」", u: "https://www.merckvetmanual.com/en-ca/all-other-pets/rabbits/breeding-and-reproduction-of-rabbits" },
      { n: "英国王立獣医大学（RVC）「Rabbit handrearing guide」", u: "https://www.rvc.ac.uk/Media/Default/small-animal/documents/Rabbit_handrearing_guide_2021.pdf" },
      { n: "仙台市八木山動物公園「教えて！飼育員さん！（ウサギの赤ちゃん）」", u: "https://www.city.sendai.jp/zoo/sns/documents/20250416_rabbit_baby.pdf" },
      { n: "米国国立医学図書館 PMC 掲載の ウサギの総説（巣に 約3週・15日ころから固形飼料）", u: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7158356" },
      { n: "米国国立医学図書館 PMC 掲載の ウサギの生物学データ表（1回の子の数・離乳）", u: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7150119/table/t0055" },
      { n: "ユタ州立大学エクステンション「Basic Rabbit Selection and Breeding Considerations」", u: "https://extension.usu.edu/small-acreage-livestock/research/basic-rabbit-selection-and-breeding-consideration" },
      { n: "LafeberVet「Rabbit Breed Basics Slideshow」", u: "https://lafeber.com/vet/rabbit-breed-basics-slideshow/4/" },
      { n: "日本関税協会『関税率表解説』の資料（ウサギはアナウサギを家畜化したもの）", u: "https://www.kanzei.or.jp/sites/default/files/pdfs/book/rei202202.pdf" },
      { n: "Veterinarija ir Zootechnika（リトアニア健康科学大学）2024年の論文（子うさぎの生まれたときの体重）", u: "https://vetzoo.lsmuni.lt/data/vols/2024/8201/en/ezzeroug.pdf" },
      { n: "Asian-Australasian Journal of Animal Sciences 2004年の論文（子うさぎの生まれたときの体重）", u: "https://koreascience.kr/article/JAKO200410103492998.pdf" }
    ]
  },

  guineapig: {
    catch: "<ruby>南<rt>みなみ</rt></ruby>アメリカから きた、<ruby>草<rt>くさ</rt></ruby>を たべる どうぶつ",
    pages: [
      { h: "<ruby>山<rt>やま</rt></ruby>の くにから きた なかま", s: [
        { k: "o", t: "モルモットの もとに なった どうぶつは、いまも <ruby>南<rt>みなみ</rt></ruby>アメリカの アンデスの <ruby>山<rt>やま</rt></ruby>に すんで います。" },
        { k: "o", t: "モルモットは、ずっと むかしから <ruby>人<rt>ひと</rt></ruby>に かわれて きた どうぶつです。" },
        { k: "o", t: "おとなの モルモットは、おすの ほうが めすより <ruby>大<rt>おお</rt></ruby>きく なります。" }
      ] },
      { h: "おなかの <ruby>中<rt>なか</rt></ruby>で そだって", s: [
        { k: "o", t: "モルモットの おかあさんは、おなかに <ruby>赤<rt>あか</rt></ruby>ちゃんが できて <ruby>2か月<rt>にかげつ</rt></ruby>と すこしで、<ruby>赤<rt>あか</rt></ruby>ちゃんを うみます。" },
        { k: "o", t: "モルモットの おかあさんは、いちどに 2ひきから 5ひきくらいの <ruby>赤<rt>あか</rt></ruby>ちゃんを うむ ことが おおいです。" },
        { k: "ookisa", t: "モルモットの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>生<rt>う</rt></ruby>まれた とき 60から 120グラムくらいで、たまご 1こから みかん 1こくらいの おもさです。" }
      ] },
      { h: "<ruby>生<rt>う</rt></ruby>まれた ばかりの モルモット", s: [
        { k: "oya", t: "モルモットの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>生<rt>う</rt></ruby>まれた ときから <ruby>体<rt>からだ</rt></ruby>じゅうが <ruby>毛<rt>け</rt></ruby>で おおわれ、はも <ruby>生<rt>は</rt></ruby>えて います。" },
        { k: "me", t: "モルモットの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>生<rt>う</rt></ruby>まれた ときから <ruby>目<rt>め</rt></ruby>が ひらいて います。" },
        { k: "ugoki", t: "モルモットの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>生<rt>う</rt></ruby>まれて なん<ruby>時間<rt>じかん</rt></ruby>かの うちに、じぶんで あるいて うごきまわります。" }
      ] },
      { h: "ほし<ruby>草<rt>くさ</rt></ruby>を かじって", s: [
        { k: "taberu", t: "モルモットの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>生<rt>う</rt></ruby>まれた <ruby>日<rt>ひ</rt></ruby>から <ruby>2、3日<rt>にさんにち</rt></ruby>の うちに、ほし<ruby>草<rt>くさ</rt></ruby>などを じぶんで たべはじめます。" },
        { k: "o", t: "モルモットの おかあさんは、<ruby>赤<rt>あか</rt></ruby>ちゃんの せわを あまり しません。" },
        { k: "nomu", t: "モルモットの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>生<rt>う</rt></ruby>まれて <ruby>3週間<rt>さんしゅうかん</rt></ruby>くらいまで、おかあさんの おちちも のみます。" }
      ] }
    ],
    kazu: [
      { l: "<ruby>生<rt>う</rt></ruby>まれた ときの おもさ", v: "60から 120グラムくらい" },
      { l: "おとなの おもさ", v: "700から 1200グラムくらい" },
      { l: "いちどに <ruby>生<rt>う</rt></ruby>まれる かず", v: "2から 5ひきくらい" }
    ],
    omosa: [60, 120],
    src: [
      { n: "RSPCA Australia Knowledgebase「How do guinea pigs breed?」", u: "https://kb.rspca.org.au/knowledge-base/how-do-guinea-pigs-breed/" },
      { n: "英国王立獣医大学（RVC）「Guinea pig guide to pregnancies」", u: "https://www.rvc.ac.uk/Media/Default/Beaumont%20Sainsbury%20Animal%20Hospital/documents/Guinea-pig-guide-to-pregnancies-RVC-March2020.pdf" },
      { n: "英国王立獣医大学（RVC）「Guinea pig hand rearing guide」", u: "https://www.rvc.ac.uk/Media/Default/Beaumont%20Sainsbury%20Animal%20Hospital/documents/guinea-pig-hand-rearing-guide-RVC-March2020.pdf" },
      { n: "MSD Veterinary Manual「Physiological Data for Guinea Pigs」", u: "https://www.msdvetmanual.com/multimedia/table/physiological-data-for-guinea-pigs" },
      { n: "MSD Veterinary Manual「Guinea Pigs at a Glance」", u: "https://www.msdvetmanual.com/multimedia/table/guinea-pigs-at-a-glance" },
      { n: "スミソニアン国立動物園「Guinea pig」", u: "https://nationalzoo.si.edu/animals/guinea-pig" },
      { n: "スミソニアン協会「Amazonia Exhibit at the Smithsonian's National Zoo Now Includes a Guinea Pig Village」", u: "https://si.edu/es/newsdesk/releases/amazonia-exhibit-smithsonians-national-zoo-now-includes-guinea-pig-village" },
      { n: "フロリダ大学 文理学部ニュース「Uncovering the Origin of the Domesticated Guinea Pig」", u: "https://news.clas.ufl.edu/uncovering-the-origin-of-the-domesticated-guinea-pig" },
      { n: "米国国立医学図書館 PMC 掲載の モルモットの母子の総説", u: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4197192" },
      { n: "ミシガン大学 Animal Diversity Web「Cavia porcellus」", u: "https://animaldiversity.org/accounts/cavia_porcellus" }
    ]
  },

  hamster: {
    catch: "1ぴきずつ かわれる、<ruby>手<rt>て</rt></ruby>のひらに のる どうぶつ",
    pages: [
      { h: "すの <ruby>中<rt>なか</rt></ruby>で <ruby>生<rt>う</rt></ruby>まれる", s: [
        { k: "o", t: "ゴールデンハムスターの おかあさんは、おなかに <ruby>赤<rt>あか</rt></ruby>ちゃんが できて <ruby>16日<rt>じゅうろくにち</rt></ruby>から <ruby>17日<rt>じゅうしちにち</rt></ruby>くらいで、<ruby>赤<rt>あか</rt></ruby>ちゃんを うみます。" },
        { k: "ookisa", t: "ゴールデンハムスターの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>生<rt>う</rt></ruby>まれた とき 2から 3グラムくらいで、<ruby>1円玉<rt>いちえんだま</rt></ruby> 2まいから 3まいほどの おもさです。" },
        { k: "oya", t: "ゴールデンハムスターの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>生<rt>う</rt></ruby>まれた ときは <ruby>毛<rt>け</rt></ruby>が <ruby>生<rt>は</rt></ruby>えて いません。" },
        { k: "me", t: "ゴールデンハムスターの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>生<rt>う</rt></ruby>まれた とき、<ruby>目<rt>め</rt></ruby>も <ruby>耳<rt>みみ</rt></ruby>も とじて います。" }
      ] },
      { h: "そっと <ruby>見<rt>み</rt></ruby>まもる <ruby>1週間<rt>いっしゅうかん</rt></ruby>", s: [
        { k: "o", t: "ハムスターの <ruby>赤<rt>あか</rt></ruby>ちゃんが <ruby>生<rt>う</rt></ruby>まれたら、すくなくとも <ruby>1週間<rt>いっしゅうかん</rt></ruby>は、おかあさんと <ruby>赤<rt>あか</rt></ruby>ちゃんを そっと して おきます。" },
        { k: "me", t: "ゴールデンハムスターの <ruby>赤<rt>あか</rt></ruby>ちゃんの <ruby>目<rt>め</rt></ruby>は、<ruby>生<rt>う</rt></ruby>まれて <ruby>2週間<rt>にしゅうかん</rt></ruby>くらいで ひらきます。" },
        { k: "taberu", t: "ゴールデンハムスターの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>生<rt>う</rt></ruby>まれて <ruby>1週間<rt>いっしゅうかん</rt></ruby>から <ruby>10日<rt>とおか</rt></ruby>くらいで、たべものを じぶんで たべはじめます。" }
      ] },
      { h: "すの そとへ でかけよう", s: [
        { k: "ugoki", t: "ゴールデンハムスターの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>生<rt>う</rt></ruby>まれて <ruby>10日<rt>とおか</rt></ruby>を すぎる ころに、はじめて すの そとへ <ruby>出<rt>で</rt></ruby>て きます。" },
        { k: "nomu", t: "ゴールデンハムスターの <ruby>赤<rt>あか</rt></ruby>ちゃんは、<ruby>生<rt>う</rt></ruby>まれて <ruby>3週間<rt>さんしゅうかん</rt></ruby>から <ruby>4週間<rt>よんしゅうかん</rt></ruby>くらいまで、おかあさんの おちちを のみます。" },
        { k: "o", t: "おとなの ゴールデンハムスターは、ほかの ハムスターと けんかを しやすいので、1ぴきずつ べつべつに かいます。" }
      ] },
      { h: "おとなに なった ハムスター", s: [
        { k: "o", t: "おとなの ゴールデンハムスターは、みかん 1こより すこし おもいくらいです。" },
        { k: "o", t: "ゴールデンハムスターは、めすの ほうが おすより すこし <ruby>大<rt>おお</rt></ruby>きく なります。" }
      ] }
    ],
    kazu: [
      { l: "<ruby>生<rt>う</rt></ruby>まれた ときの おもさ", v: "2から 3グラムくらい" },
      { l: "おとなの おもさ", v: "110から 140グラムくらい" },
      { l: "おとなの <ruby>体<rt>からだ</rt></ruby>の ながさ", v: "15から 20センチメートルくらい" },
      { l: "いちどに <ruby>生<rt>う</rt></ruby>まれる かず", v: "6から 8ひきくらい" }
    ],
    omosa: [2, 3],
    src: [
      { n: "MSD Veterinary Manual（飼い主向け）「Breeding and Reproduction of Hamsters」", u: "https://www.msdvetmanual.com/all-other-pets/hamsters/breeding-and-reproduction-of-hamsters" },
      { n: "MSD Veterinary Manual（飼い主向け）「Description and Physical Characteristics of Hamsters」", u: "https://www.merckvetmanual.com/all-other-pets/hamsters/description-and-physical-characteristics-of-hamsters?ruleredirectid=19" },
      { n: "MSD Veterinary Manual（獣医師向け）「Hamsters」", u: "https://www.msdvetmanual.com/en-au/exotic-and-laboratory-animals/rodents/hamsters" },
      { n: "米国学術研究会議（National Academies Press）『Nutrient Requirements of Laboratory Animals』第5章 ハムスター（NCBI Bookshelf）", u: "https://www.ncbi.nlm.nih.gov/books/NBK231928/" },
      { n: "米国国立医学図書館 PMC 掲載の ハムスターの総説（おとなの大きさ・めすが大きいこと）", u: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7158296" },
      { n: "英国王立獣医大学（RVC）「Caring for your hamster」", u: "https://www.rvc.ac.uk/Media/Default/Beaumont%20Sainsbury%20Animal%20Hospital/documents/Caring-for-your-hamster-RVC-advice-2022.pdf" },
      { n: "LafeberVet「Basic Information Sheet: Hamster」", u: "https://lafeber.com/vet/?p=4204" },
      { n: "英国 NC3Rs「Housing and husbandry: Hamster」", u: "https://nc3rs.org.uk/housing-and-husbandry-hamster" },
      { n: "Schoenfeld & Corwin（1985）Developmental Psychobiology 18巻6号（ゴールデンハムスターの子が はじめて巣から出る日齢）", u: "https://doi.org/10.1002/dev.420180608" }
    ]
  }
};
