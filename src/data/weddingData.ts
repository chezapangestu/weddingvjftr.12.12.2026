export interface PersonInfo {
  fullName: string;
  parents: string;
  instagram: string;
  photo: string;
}

export interface EventDetail {
  title: string;
  time: string;
  venue: string;
  address: string;
  mapUrl: string;
}

export interface WeddingData {
  couple: {
    nickname: string;
    groom: PersonInfo;
    bride: PersonInfo;
    heroPhoto: string;
  };
  story: string;
  event: {
    dateISO: string;
    displayDate: string;
    akad: EventDetail;
    resepsi: EventDetail;
  };
  quote: {
    arabic: string;
    text: string;
    source: string;
  };
  gallery: string[];
  gift: {
    bankName: string;
    accountNumber: string;
    accountHolder: string;
  };
  audioUrl: string;
}

export const weddingData: WeddingData = {
  couple: {
    nickname: "Fitri & Vijay",
    groom: {
      fullName: "Vijay Cheza Pangestu",
      parents: "Putra Kedua dari Alm. Bapak. Jaka & Ibu Emmy",
      instagram: "@vijaycheza",
      photo: "/image/mempelai-1.webp",
    },
    bride: {
      fullName: "Fitri Yuni",
      parents: "Putri Kedua dari Bapak. Dadang & Ibu Yuyun",
      instagram: "@fitri.yuni",
      photo: "/image/mempelai-2.webp",
    },
    heroPhoto: "/image/hero-1.webp",
  },
  story: `We were once just two strangers, living our own little worlds—not too far apart, yet never quite close enough to cross paths.

Until one day, life brought us to the same office.

Nothing extraordinary happened between us at first. Just two colleagues, sharing the same space, exchanging occasional glances, and quietly noticing each other from a distance. Little did we know, beneath all those ordinary days, a beautiful story was slowly finding its way to us.

Months passed before we finally found ourselves talking, just the two of us. And somehow, conversation came so naturally. We discovered little pieces of ourselves in each other—our shared hobbies, the music we loved, our favourite foods, and countless other things that made us wonder how two people could have so much in common.

Then came that one ride home, with Malibu Night-LANY songs playing in the background. Somewhere between the melodies, the conversations, and the quiet moments, we found our *click.* A feeling that was difficult to explain, yet impossible to ignore.

From then on, it wasn't just about two people who happened to meet. It was about two hearts choosing to walk in the same direction, making a promise to turn each other's dreams into something real.

And among all those dreams was one we knew we wanted to share: to spend a lifetime together.

So, here we are.

From two strangers who once only knew each other from a distance, to two souls choosing forever. Slowly turning our little dreams into a beautiful reality, one chapter at a time.

And when our day finally comes, we'll bring all those dreams a little closer to reality as we begin a new chapter together. With grateful hearts, endless love, and a countless prayer to guide us into the life we've always dreamed of sharing.

And with that, we begin it all with one beautiful word—

*Bismillah.*`,
  event: {
    dateISO: "2026-12-12T08:00:00+07:00",
    displayDate: "Sabtu, 12 Desember 2026",
    akad: {
      title: "Akad Nikah",
      time: "08.00 - 10.00 WIB",
      venue: "Masjid Al-Amanah, Ponyo Resto & Wedding - Cinunuk Cileunyi",
      address:
        "Jl. Raya Cinunuk No.186, Cinunuk, Kec. Cileunyi, Kabupaten Bandung, Jawa Barat 40624",
      mapUrl: "https://maps.app.goo.gl/YxLmGAQMyhWin5cL7",
    },
    resepsi: {
      title: "Resepsi Pernikahan",
      time: "11.00 - 14.00 WIB",
      venue: "Ponyo Resto & Wedding - Cinunuk Cileunyi",
      address:
        "Jl. Raya Cinunuk No.186, Cinunuk, Kec. Cileunyi, Kabupaten Bandung, Jawa Barat 40624",
      mapUrl: "https://maps.app.goo.gl/Gi4JyZjuLXGyjiZ78",
    },
  },
  quote: {
    arabic:
      "وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً ۚ إِنَّ فِي ذَٰلِكَ لَآيَاتٍ لِّقَوْمٍ يَتَفَكَّرُونَ",
    text: "Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu cenderung dan merasa tenteram kepadanya, dan Dia menjadikan di antaramu rasa kasih dan sayang. Sungguh, pada yang demikian itu benar-benar terdapat tanda-tanda (kebesaran Allah) bagi kaum yang berpikir.",
    source: "QS. Ar-Rum 30:21",
  },
  gallery: [
    "/image/gallery-1.webp",
    "/image/gallery-4.webp",
    "/image/gallery-5.webp",
    "/image/gallery-6.webp",
    "/image/gallery-2.webp",
    "/image/gallery-3.webp",
  ],
  gift: {
    bankName: "Mandiri",
    accountNumber: "1300018577992",
    accountHolder: "Fitri Yuni",
  },
  audioUrl: "/audio/1000x.mp3",
};
