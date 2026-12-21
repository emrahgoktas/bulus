const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.bursaapartbulus.com";

export const site = {
  name: "Buluş Apart",
  alternateName: "Buluş Apart Bursa",
  shortName: "Buluş Apart",
  description:
    "Buluş Apart: Demirtaşpaşa, 2. Sabunevi Sk. No:6, Osmangazi/Bursa. Temiz, eşyalı günlük, saatlik, haftalık ve aylık daire. 7/24 telefon ve WhatsApp.",
  url: siteUrl,
  host: new URL(siteUrl).host,
  phoneDisplay: "0541 131 23 53",
  phoneTel: "05411312353",
  phoneE164: "+905411312353",
  whatsapp: "905411312353",
  email: "info@bursaapartbulus.com",
  address: {
    neighborhood: "Demirtaşpaşa",
    street: "2. Sabunevi Sk. No:6",
    district: "Osmangazi",
    city: "Bursa",
    postalCode: "16220",
    country: "TR",
  },
  geo: {
    latitude: 40.189694,
    longitude: 29.071831,
  },
  placeId: "0x14ca3ffb7a795dcb:0x90b9770084e402c2",
  mapsCidUrl: "https://www.google.com/maps?cid=10428497256266334914",
  mapQuery: "Buluş Apart, Demirtaşpaşa, 2. Sabunevi Sk. No:6, 16220 Osmangazi/Bursa",
  priceRange: "₺₺",
} as const;

export const navItems = [
  { href: "/", label: "Ana Sayfa" },
  { href: "/bursa-apart-gunluk", label: "Günlük" },
  { href: "/bursa-apart-saatlik", label: "Saatlik" },
  { href: "/bursa-apart-haftalik", label: "Haftalık" },
  { href: "/bursa-apart-aylik", label: "Aylık" },
  { href: "/blog", label: "Blog" },
  { href: "/iletisim", label: "İletişim" },
] as const;

export const districtLinks = [
  { href: "/osmangazi", label: "Osmangazi" },
  { href: "/altiparmak", label: "Altıparmak" },
  { href: "/heykel-apart", label: "Heykel" },
] as const;

const pageNames: Record<string, string> = {
  "/": "Buluş Apart",
  "/bursa-apart-gunluk": "Buluş Apart Günlük",
  "/bursa-apart-saatlik": "Buluş Apart Saatlik",
  "/bursa-apart-haftalik": "Buluş Apart Haftalık",
  "/bursa-apart-aylik": "Buluş Apart Aylık",
  "/iletisim": "iletişim",
  "/blog": "blog",
  "/osmangazi": "Osmangazi apart",
  "/altiparmak": "Altıparmak apart",
  "/heykel-apart": "Bursa Heykel Apart",
  "/jakuzili-apart": "Jakuzili apart",
  "/jakuzili-apart-osmangazi": "Jakuzili apart Osmangazi",
  "/bursa-gunluk-jakuzili-kiralik-daire": "Günlük jakuzili daire",
  "/bursa-merkez-jakuzili-apart": "Merkez jakuzili apart",
  "/osmangazi-gunluk-kiralik-jakuzili-daire": "Osmangazi günlük jakuzili daire",
  "/hakkimizda": "hakkımızda",
  "/kvkk": "KVKK",
  "/gizlilik-politikasi": "gizlilik politikası",
  "/cerez-politikasi": "çerez politikası",
};

export function pageNameFromPath(pathname: string) {
  if (pathname.startsWith("/blog/")) return "blog";
  return pageNames[pathname] ?? "Buluş Apart";
}

export function phoneHref() {
  return `tel:${site.phoneTel}`;
}

export function whatsappHref(pageName: string) {
  const text = `Merhaba, ${site.host} üzerinden ${pageName} için müsaitlik ve fiyat bilgisi almak istiyorum.`;
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}

export function mapsHref() {
  const place = encodeURIComponent(site.placeId);
  return `https://www.google.com/maps/place/Bulu%C5%9F+Apart/@${site.geo.latitude},${site.geo.longitude},17z/data=!4m6!3m5!1s${place}!8m2!3d${site.geo.latitude}!4d${site.geo.longitude}`;
}

export function mapsEmbedSrc() {
  const place = encodeURIComponent(site.placeId);
  const pb = `!1m18!1m12!1m3!1d3048!2d${site.geo.longitude}!3d${site.geo.latitude}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s${place}!2sBulu%C5%9F%20Apart!5e0!3m2!1str!2str!4v1732523400000!5m2!1str!2str`;
  return `https://www.google.com/maps/embed?pb=${pb}`;
}

export function formattedAddress() {
  return `${site.address.neighborhood}, ${site.address.street}, ${site.address.postalCode} ${site.address.district}/${site.address.city}`;
}
