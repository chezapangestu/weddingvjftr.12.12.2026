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
  event: {
    dateISO: string;
    displayDate: string;
    akad: EventDetail;
    resepsi: EventDetail;
  };
  quote: {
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
      fullName: "Vijay Cheza Pangestu, S.Kom.",
      parents: "Putra Kedua dari Alm. Bpk. Jaka & Ibu Emmy",
      instagram: "@vijaycheza",
      photo:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80",
    },
    bride: {
      fullName: "Fitri Yuni",
      parents: "Putri Kedua dari Bpk. Dadang & Ibu Yuyun",
      instagram: "@fitri.yuni",
      photo:
        "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600&q=80",
    },
    heroPhoto:
      "https://images.unsplash.com/photo-1519741497674-611481863552?w=1000&q=80",
  },
  event: {
    dateISO: "2026-12-12T08:00:00+07:00",
    displayDate: "Sabtu, 12 Desember 2026",
    akad: {
      title: "Akad Nikah",
      time: "08.00 - 10.00 WIB",
      venue: "Ponyo® Resto & Wedding - Cinunuk Cileunyi",
      address:
        "Jl. Raya Cinunuk No.186, Cinunuk, Kec. Cileunyi, Kabupaten Bandung, Jawa Barat 40624",
      mapUrl: "https://maps.app.goo.gl/Gi4JyZjuLXGyjiZ78",
    },
    resepsi: {
      title: "Resepsi Pernikahan",
      time: "11.00 - 14.00 WIB",
      venue: "Ponyo® Resto & Wedding - Cinunuk Cileunyi",
      address:
        "Jl. Raya Cinunuk No.186, Cinunuk, Kec. Cileunyi, Kabupaten Bandung, Jawa Barat 40624",
      mapUrl: "https://maps.app.goo.gl/Gi4JyZjuLXGyjiZ78",
    },
  },
  quote: {
    text: "Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu cenderung dan merasa tenteram kepadanya.",
    source: "QS. Ar-Rum: 21",
  },
  gallery: [
    "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=600&q=80",
    "https://images.unsplash.com/photo-1520854221256-17451cc331bf?w=600&q=80",
    "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=600&q=80",
    "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=600&q=80",
  ],
  gift: {
    bankName: "Mandiri",
    accountNumber: "1300018577992",
    accountHolder: "Fitri Yuni",
  },
  // audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
  // audioUrl: "/audio/kita-usahakan-rumah-itu.mp3",
  audioUrl: "/audio/1000x.mp3",
};
