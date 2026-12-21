export type Photo = {
  src: string;
  alt: string;
  /** object-position for landscape crops of vertical photos */
  position?: string;
};

export type StayKey = "gunluk" | "saatlik" | "haftalik" | "aylik";

export type Apartment = {
  id: string;
  name: string;
  neighborhood: string;
  rooms: string;
  guests: number;
  size: number;
  summary: string;
  stays: StayKey[];
  images: Photo[];
};

export const stayLabels: Record<StayKey, string> = {
  gunluk: "Günlük",
  saatlik: "Saatlik",
  haftalik: "Haftalık",
  aylik: "Aylık",
};

/** Default crop bias: keep gergi tavan + mobilya in 3:2 cards */
const roomPos = "center 28%";
const bathPos = "center 35%";

const photo = {
  genel1: {
    src: "/images/oda-marmara-genel-1.jpg",
    alt: "Buluş Apart marmara desenli gergi tavanlı geniş oda; sarı ve bej koltuklar, yatak ve yuvarlak sehpa",
    position: roomPos,
  },
  genel2: {
    src: "/images/oda-marmara-genel-2.jpg",
    alt: "Buluş Apart oturma alanından yatağa bakış; turuncu-turkuaz ebru tavan ve mermer zemin",
    position: roomPos,
  },
  genel3: {
    src: "/images/oda-marmara-genel-3.jpg",
    alt: "Buluş Apart yuvarlak sehpa merkezli genel oda görünümü, gergi tavan aydınlatması",
    position: roomPos,
  },
  genel4: {
    src: "/images/oda-marmara-genel-4.jpg",
    alt: "Buluş Apart buzdolabı tarafından yatağa bakış; eşyalı geniş apart oda",
    position: roomPos,
  },
  oturma1: {
    src: "/images/oda-marmara-oturma-1.jpg",
    alt: "Buluş Apart yataktan oturma alanına bakış; kapı, buzdolabı ve bej koltuk",
    position: roomPos,
  },
  oturma2: {
    src: "/images/oda-marmara-oturma-2.jpg",
    alt: "Buluş Apart oturma köşesi; sarı koltuk, sehpa ve marmara gergi tavan",
    position: roomPos,
  },
  oturma3: {
    src: "/images/oda-marmara-oturma-3.jpg",
    alt: "Buluş Apart bej ve sarı koltuklar ile buzdolabı görünen oturma alanı",
    position: roomPos,
  },
  oturmaTv: {
    src: "/images/oda-marmara-oturma-tv.jpg",
    alt: "Buluş Apart bej koltuk, TV duvarı ve sehpa ile oturma alanı",
    position: roomPos,
  },
  yatakKoltuk: {
    src: "/images/oda-marmara-yatak-koltuk.jpg",
    alt: "Buluş Apart sarı koltuk ve çift kişilik yatak yan yana, ebru desenli tavan",
    position: roomPos,
  },
  yatak: {
    src: "/images/oda-marmara-yatak.jpg",
    alt: "Buluş Apart yatak, pencere ve havlu süslemeli düzenli yatak alanı; marmara gergi tavan",
    position: roomPos,
  },
  yatakOn: {
    src: "/images/oda-marmara-yatak-on.jpg",
    alt: "Buluş Apart yatak önde, havlu kuğu süs ve sarı koltuk; aydınlatmalı gergi tavan",
    position: roomPos,
  },
  gokkusagi: {
    src: "/images/oda-gokkusagi.jpg",
    alt: "Buluş Apart gökkuşağı desenli gergi tavanlı koyu stüdyo oda; yatak ve oturma alanı",
    position: roomPos,
  },
  banyo: {
    src: "/images/banyo.jpg",
    alt: "Buluş Apart cam kabinli duş, lavabo ve tuvaletli modern banyo",
    position: bathPos,
  },
  pembeKoltuk: {
    src: "/images/pembe-oda-yatak-koltuk.jpg",
    alt: "Buluş Apart pembe mermer duvarlı oda; çift kişilik yatak ve gri koltuk",
    position: roomPos,
  },
  pembeTv: {
    src: "/images/pembe-oda-yatak-tv.jpg",
    alt: "Buluş Apart pembe oda; yatak, televizyon ve mini buzdolabı",
    position: roomPos,
  },
  pembeYakin: {
    src: "/images/pembe-oda-yatak-yakin.jpg",
    alt: "Buluş Apart pembe oda yatak yakını; düzenli çarşaf ve gri koltuk",
    position: roomPos,
  },
  marmaraSari: {
    src: "/images/marmara-oda-sari-koltuk.jpg",
    alt: "Buluş Apart marmara tavanlı oda; sarı koltuk, yatak ve mini buzdolabı",
    position: roomPos,
  },
  disCephe: {
    src: "/images/dis-cephe-gece-bulus-apart.jpg",
    alt: "Buluş Apart gece dış cephe; Demirtaşpaşa 2. Sabunevi Sokak tabelası",
    position: "center 40%",
  },
} as const;

/** Ana sayfa / genel galeri — daire kartına bağlanmayan işletme fotoğrafları */
export const generalGallery: Photo[] = [
  photo.genel1,
  photo.pembeKoltuk,
  photo.pembeTv,
  photo.pembeYakin,
  photo.marmaraSari,
  photo.yatak,
  photo.banyo,
];

export const exteriorPhoto: Photo = photo.disCephe;

export const apartments: Apartment[] = [
  {
    id: "altiparmak-suit",
    name: "Kompakt Suit",
    neighborhood: "Demirtaşpaşa",
    rooms: "1+1",
    guests: 2,
    size: 48,
    summary:
      "Çiftler ve kısa iş seyahati için kompakt 1+1. Oturma alanı ve ayrı yatak odası var. Adres: Demirtaşpaşa, 2. Sabunevi Sk. No:6.",
    stays: ["gunluk", "saatlik", "haftalik"],
    images: [photo.genel1, photo.yatak, photo.banyo],
  },
  {
    id: "heykel-studio",
    name: "Stüdyo",
    neighborhood: "Demirtaşpaşa",
    rooms: "Stüdyo",
    guests: 2,
    size: 28,
    summary:
      "Kısa giriş ve çıkışlarda pratik, tek alandan oluşan stüdyo. Saatlik ve günlük planlara uygundur.",
    stays: ["gunluk", "saatlik"],
    images: [photo.gokkusagi, photo.oturmaTv],
  },
  {
    id: "setbasi-daire",
    name: "Geniş 1+1",
    neighborhood: "Demirtaşpaşa",
    rooms: "1+1",
    guests: 3,
    size: 55,
    summary:
      "Biraz daha geniş oturma alanı. Üç kişiye kadar günlük, haftalık ve aylık kalışlarda sorulabilir.",
    stays: ["gunluk", "haftalik", "aylik"],
    images: [photo.genel2, photo.yatakOn, photo.banyo],
  },
  {
    id: "osmangazi-aile",
    name: "Aile 2+1",
    neighborhood: "Demirtaşpaşa",
    rooms: "2+1",
    guests: 4,
    size: 85,
    summary:
      "Aile ve uzun kalış için iki yatak odalı eşyalı düzen. Haftalık ve aylık planlarda öne çıkar.",
    stays: ["haftalik", "aylik"],
    images: [photo.oturma1, photo.yatakKoltuk, photo.banyo],
  },
  {
    id: "carsi-loft",
    name: "Loft 1+1",
    neighborhood: "Demirtaşpaşa",
    rooms: "1+1",
    guests: 2,
    size: 42,
    summary:
      "Yeme içme ve ulaşımın yakın olduğu 1+1. Günlük ve haftalık iş planlarına uygundur.",
    stays: ["gunluk", "saatlik", "haftalik"],
    images: [photo.oturma3, photo.genel4],
  },
  {
    id: "panorama-oda",
    name: "Panorama Stüdyo",
    neighborhood: "Demirtaşpaşa",
    rooms: "Stüdyo",
    guests: 2,
    size: 32,
    summary:
      "Kısa süreli dinlenme için sade stüdyo. Saatlik ve günlük müsaitlik için bizi arayın.",
    stays: ["saatlik", "gunluk"],
    images: [photo.genel3, photo.oturma2],
  },
];

export function apartmentsByIds(ids: string[]) {
  return ids
    .map((id) => apartments.find((apartment) => apartment.id === id))
    .filter((apartment): apartment is Apartment => Boolean(apartment));
}
