/*
 * ─────────────────────────────────────────────────────────────
 *  ХУВИЙН БҮХ ҮГ ЭНЭ ФАЙЛД БАЙНА.
 *  [ ] хаалттай бүх зүйл түр орлуулга — өөрийнхөө үгээр солиорой.
 *
 *  All the personal text lives in this file. Everything in [brackets]
 *  is a temporary placeholder for you to replace with your own words.
 * ─────────────────────────────────────────────────────────────
 *
 *  • Захидал: гацуур дээр хамгийн ихдээ 6 багтана. Нэмэх бол доорх
 *    захидлын блокийг хуулж тавиарай; хасах бол устгаарай.
 *  • `body` — догол мөр бүр тусдаа "..." мөр.
 *  • `date` хоосон ("") бол огноо харагдахгүй.
 *  • `password` — тухайн захидлын 6 оронтой нууц үг (зөвхөн тоо).
 *    Захидал бүрт өөр өөр байж болно. Хоосон ("") бол нууц үггүй нээгдэнэ.
 *    Одоо зөвхөн 4-р захидал нууц үгтэй (061826).
 */
window.GIFT_CONTENT = {
  letters: [
    {
      label: "",
      password: "",
      date: "",
      greeting: "Хайрт Мөнхдөө",
      body: [
        "Чи бид хоёрын анхны шинэ жилийн баярын мэнд!:3",
        "Дээш доош гүйлдэх энэ цасан ширхэгүүдийг чамтайгаа хамт хараад зогсож байвал хичнээн сайхан бэ хайраа:3 Би хаана ч байсан чи тэнд байдаг. Чи минь хаана ч байсан хайр нь дэргэд чинь байх юм шүү. Хамтдаа л байвал энэ дэлхий дээрх хамгийн жаргалтай хүмүүс шүү хоёулаа. Залуу насаа чамаар л нэрлэе хайрт Мөнх минь❤️🌌"
      ],
      signoff: "",
      signature: "HOSMEZ"
    },
    {
      label: "",
      password: "",
      date: "",
      greeting: "You are nominated to the best boyfriend in the whole world",
      body: [
        "Never have i ever been this closer and safer with someone other than you love. You know i “used to” write, draw and some other activities. But guess what!!?? The word “used to” is no longer with me now. Since i started dating you everything has been going perfect. Your love makes me feel like i have wings. And i want to be the best girlfriend for you too. I hope our love never ends. To my soulmate, love u to eternity. Happy new year baby❤️"
      ],
      signoff: "",
      signature: ""
    },
    {
      // 3-р захидал: текстийн оронд гэрэл зургийн жижиг овоо.
      // Зургаа assets/photos/ хавтсанд хийгээд `src`-д замыг нь бичнэ
      // (жишээ нь "assets/photos/01.jpg"). `src` хоосон бол түр орлуулга харагдана.
      // `caption` — зургийн доор гараар бичсэн мэт жижиг үг (хүсвэл).
      // `doodle` — үг бичээгүй үед доор нь гарах жижиг зураас зураг:
      //   kiss, thread, ring, panda, plane, rose (хоосон бол юу ч гарахгүй).
      // `alt` — зургийг харж чадахгүй хүнд зориулсан товч тайлбар (хүсвэл).
      // 5–6 зураг тохиромжтой (хамгийн ихдээ 8).
      label: "",
      password: "",
      date: "",
      greeting: "",
      photos: [
        { src: "assets/photos/01.jpg", caption: "", doodle: "kiss", alt: "Хацар дээр үнсэж буй хосын сэлфи" },
        { src: "assets/photos/02.jpg", caption: "", doodle: "thread", alt: "Хацраа нийлүүлсэн хосын сэлфи" },
        { src: "assets/photos/03.jpg", caption: "", doodle: "ring", alt: "Ижил хүрэм, зангиатай хос лифтний толинд" },
        { src: "assets/photos/04.jpg", caption: "", doodle: "panda", alt: "Чихмэл тоглоомон малгайтай хосын сэлфи" },
        { src: "assets/photos/05.jpg", caption: "", doodle: "plane", alt: "Ижил хар цамцтай, хөтлөлцсөн хос нисэх буудалд" },
        { src: "assets/photos/06.jpg", caption: "", doodle: "rose", alt: "Сарнай барьж, уруулаа цорвойлгосон хар цагаан сэлфи" }
      ],
      signoff: "",
      signature: ""
    },
    {
      label: "",
      password: "061826",
      date: "",
      greeting: "Шинэ жилийн мэнд хайрт минь",
      body: [
        "Хязгааргүй их хайртай шүү"
      ],
      signoff: "",
      signature: "ZESMOH HOSMEZ",
      keepsake: true          // үгс голдоо, доор нь зүрхэн дотор хоёр панда
    }
  ],

  // Гацуур дээрх жижигхэн цагтай чимэглэлд нуугдсан үг.
  secret: {
    title: "",        // хүсвэл энд гарчиг бичнэ
    text: ""          // хүсвэл энд бичнэ; хоёулаа хоосон бол зөвхөн тоолуур харагдана
  }
};

// Арын хөгжим: тоглуулагч энэ файлыг тоглуулна. Файл олдохгүй бол
// хөгжмийн хайрцаг (Нам гүм шөнө) тоглоно.
window.GIFT_MUSIC_SRC = "assets/music/wonderwall.mp3";
window.GIFT_MUSIC_TITLE = "Wonderwall";
window.GIFT_MUSIC_SUBTITLE = "Oasis";
