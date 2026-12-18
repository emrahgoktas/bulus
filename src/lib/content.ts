import type { Photo } from "@/lib/apartments";
import { BLOG_PUBLISHED_AT, getAllBlogPosts } from "@/lib/blog";
import { jakuziPages } from "@/lib/jakuzi-pages";

export type FaqItem = {
  question: string;
  answer: string;
};

export type RelatedLink = {
  href: string;
  title: string;
  text: string;
};

export type LandingPage = {
  path: string;
  navLabel: string;
  whatsappLabel: string;
  title: string;
  description: string;
  h1: string;
  subtitle: string;
  hero: Photo;
  gallery: Photo[];
  introTitle: string;
  paragraphs: string[];
  extraSections?: { title: string; paragraphs: string[] }[];
  highlights: { title: string; text: string }[];
  apartmentIds: string[];
  faqs: FaqItem[];
  finalTitle: string;
  finalText: string;
  related: RelatedLink[];
};

const stayLinks = {
  gunluk: {
    href: "/bursa-apart-gunluk",
    title: "Günlük apart",
    text: "Bir gece ve kısa şehir planları için eşyalı daire.",
  },
  saatlik: {
    href: "/bursa-apart-saatlik",
    title: "Saatlik apart",
    text: "Günübirlik mola ve kısa dinlenme için temiz oda.",
  },
  haftalik: {
    href: "/bursa-apart-haftalik",
    title: "Haftalık apart",
    text: "Birkaç gün ile iki hafta arası, ev düzeninde kalış.",
  },
  aylik: {
    href: "/bursa-apart-aylik",
    title: "Aylık apart",
    text: "Eşya taşımadan, merkezde uzun süreli yaşam.",
  },
  osmangazi: {
    href: "/osmangazi",
    title: "Osmangazi",
    text: "Merkez ilçede günlükten aylığa daire seçenekleri.",
  },
  altiparmak: {
    href: "/altiparmak",
    title: "Altıparmak",
    text: "Çarşı ve ulaşım aksına yakın konaklama.",
  },
  heykel: {
    href: "/heykel-apart",
    title: "Heykel",
    text: "Osmangazi merkezde, Heykel çevresine yakın eşyalı daire.",
  },
} as const;

/** Default crop bias for vertical room photos in landscape cards */
const roomPos = "center 28%";
const bathPos = "center 35%";

const hero = {
  genel1: {
    src: "/images/oda-marmara-genel-1.jpg",
    alt: "Buluş Apart marmara desenli gergi tavanlı geniş oda; sarı ve bej koltuklar ile yatak",
    position: roomPos,
  },
  genel2: {
    src: "/images/oda-marmara-genel-2.jpg",
    alt: "Bursa apart günlük konaklama için eşyalı oda; ebru tavan ve oturma alanı",
    position: roomPos,
  },
  genel3: {
    src: "/images/oda-marmara-genel-3.jpg",
    alt: "Osmangazi merkezde eşyalı apart oda; yuvarlak sehpa ve gergi tavan",
    position: roomPos,
  },
  oturma1: {
    src: "/images/oda-marmara-oturma-1.jpg",
    alt: "Haftalık kalış için eşyalı oturma alanı; koltuklar ve marmara tavan",
    position: roomPos,
  },
  oturma3: {
    src: "/images/oda-marmara-oturma-3.jpg",
    alt: "Aylık konaklamaya uygun sıcak tonlarda apart oturma köşesi",
    position: roomPos,
  },
  oturmaTv: {
    src: "/images/oda-marmara-oturma-tv.jpg",
    alt: "Bej koltuk ve TV duvarı ile ferah apart oturma alanı",
    position: roomPos,
  },
  yatak: {
    src: "/images/oda-marmara-yatak.jpg",
    alt: "Temiz çarşaflı apart yatak alanı; pencere ve marmara gergi tavan",
    position: roomPos,
  },
  yatakOn: {
    src: "/images/oda-marmara-yatak-on.jpg",
    alt: "Kontrol edilmiş, kullanıma hazır apart yatağı ve sarı koltuk",
    position: roomPos,
  },
  gokkusagi: {
    src: "/images/oda-gokkusagi.jpg",
    alt: "Saatlik ve günlük konaklama için gökkuşağı tavanlı stüdyo oda",
    position: roomPos,
  },
  banyo: {
    src: "/images/banyo.jpg",
    alt: "Cam kabinli duş ve lavabolu modern apart banyo",
    position: bathPos,
  },
} as const;

export const gunlukPage: LandingPage = {
  path: "/bursa-apart-gunluk",
  navLabel: "Günlük",
  whatsappLabel: "Bursa Apart Günlük",
  title: "Bursa Günlük Kiralık Daire ve Apart | Buluş Apart",
  description:
    "Bursa günlük kiralık daire: Osmangazi ve Altıparmak'ta temiz, eşyalı apart. Heykel ve Setbaşı yakını, 7/24 telefon ve WhatsApp, net fiyat telefonda.",
  h1: "Bursa günlük kiralık daire ve günlük apart: Osmangazi ve Altıparmak",
  subtitle:
    "Bir gece veya birkaç gün için temiz, eşyalı günlük kiralık daire. Aynı gün giriş sorun, net fiyatı telefonda söyleyelim.",
  hero: hero.genel2,
  gallery: [hero.genel2, hero.yatakOn, hero.banyo],
  introTitle: "Kısa şehir planı için günlük kiralık daire",
  paragraphs: [
    "Bursa günlük kiralık daire arayanlar için Buluş Apart, Osmangazi ve Altıparmak'ta eşyalı apart daireler sunar. Günlük kiralık Bursa konaklaması, şehre kısa süreli gelenler içindir: temiz ve eşyalı bir dairede kalırsınız. Demirtaşpaşa Metro'ya 7 dakika yürüme mesafesi (507 m), Şehreküstü Metro'ya 12 dakika yürüme (915 m).",
    "Heykel 14 dakika yürüme (1,1 km), Kozahan Tarihi Çarşı 15 dakika yürüme (1,1 km), Setbaşı 16 dakika yürüme (1,2 km), Ulu Camii ve Zafer Plaza 18 dakika yürüme (1,3 km). Heykel'de Bursa Kent Müzesi, Setbaşı'nda Tarihi Irgandı Köprüsü vardır. Çarşıdaki Kozahan, Tarihi Kapalı Çarşı ve Ulu Camii ile Tophane'deki Osman Gazi ve Orhan Gazi Türbeleri de Osmangazi merkezinin tarihi yerleri arasındadır.",
    "İş görüşmesi, hastane randevusu veya aile ziyaretinde mutfaklı günlük kiralık daire, otel odasına göre daha rahat eder. Günlük kiralık ev arayanlar da aynı daireleri sorabilir. Müsait daireyi kişi sayınıza göre telefonda ayırırız.",
    "Online ödeme ve site üzerinden rezervasyon yok. Fiyat, süre ve daire tipine göre değişir; net rakamı aradığınızda söyleriz. Giriş saati doluluğa bağlıdır, aynı gün için de sorabilirsiniz.",
  ],
  highlights: [
    { title: "Aynı gün giriş", text: "Müsaitlik varsa beklemeden o gün teslim ederiz." },
    {
      title: "Merkezde kalın",
      text: "Demirtaşpaşa Metro'ya 7 dakika yürüme mesafesi. Heykel, Kozahan, Setbaşı ve Zafer Plaza yürüme mesafesinde.",
    },
    { title: "Net fiyat", text: "Süre ve kişi sayısı belli olunca fiyatı telefonda söyleriz." },
  ],
  apartmentIds: ["altiparmak-suit", "heykel-studio", "setbasi-daire", "carsi-loft", "panorama-oda"],
  faqs: [
    {
      question: "Bursa günlük kiralık daire fiyatı nasıl belirlenir?",
      answer:
        "Fiyat gece sayısı, kişi adedi ve daire tipine göre değişir. Sitede sabit bir liste tutmuyoruz; güncel fiyatı telefon veya WhatsApp ile söylüyoruz.",
    },
    {
      question: "Aynı gün giriş yapabilir miyim?",
      answer:
        "Daire boşsa aynı gün giriş olur. Giriş saatini aradığınız anda netleştiririz. Yoğun günlerde erken sormanız yer ayırtmayı kolaylaştırır.",
    },
    {
      question: "Girişte kimlik gerekir mi?",
      answer:
        "Evet. Kısa süreli konaklamada kimlik bilgisi alınır. Giriş kurallarını daireyi ayırmadan önce kısaca anlatırız.",
    },
    {
      question: "Günlük dairede neler hazır?",
      answer:
        "Yatak, oturma alanı, temel mutfak eşyası, banyo ve ücretsiz Wi-Fi standarttır. Hangi dairede ne olduğunu fotoğrafla gösteririz.",
    },
    {
      question: "Günlük ile saatlik konaklama arasındaki fark nedir?",
      answer:
        "Saatlik plan birkaç saatlik dinlenme içindir. Geceyi geçirecekseniz günlük tarife daha doğru olur. Emin değilseniz saatinizi söyleyin, biz uygun olanı önerelim.",
    },
    {
      question: "Günlük kiralık daire ile otel odası arasındaki fark nedir?",
      answer:
        "Günlük kiralık dairede yatak, oturma alanı, temel mutfak eşyası ve banyo birlikte gelir; ücretsiz Wi-Fi standarttır. Hangi dairede ne olduğunu fotoğrafla gösteririz.",
    },
    {
      question: "Yakındaki müzeler ve tarihi yerler nerede?",
      answer:
        "Heykel'de Bursa Kent Müzesi, Setbaşı'nda Tarihi Irgandı Köprüsü vardır. Çarşıda Kozahan, Tarihi Kapalı Çarşı ve Ulu Camii bulunur. Tophane'deki Osman Gazi ve Orhan Gazi Türbeleri de Osmangazi merkezindedir. Demirtaşpaşa Metro'ya 7 dakika yürüme mesafesi; Şehreküstü Metro, Heykel, Kozahan, Setbaşı ve Zafer Plaza da yürüme mesafesindedir.",
    },
  ],
  finalTitle: "Günlük kiralık daire için müsaitliği sorun",
  finalText: "Tarihinizi ve kişi sayınızı yazın. Size boş daireyi ve net fiyatı dönelim.",
  related: [stayLinks.saatlik, stayLinks.haftalik, stayLinks.altiparmak],
};

export const saatlikPage: LandingPage = {
  path: "/bursa-apart-saatlik",
  navLabel: "Saatlik",
  whatsappLabel: "Bursa Apart Saatlik",
  title: "Bursa Apart Saatlik | Temiz Daireler | bursaapartbulus.com",
  description:
    "Bursa apart saatlik kiralık daire. Osmangazi ve Altıparmak'ta kısa süreli, temiz ve merkezi konaklama. 7/24 hat. bursaapartbulus.com",
  h1: "Bursa apart saatlik, Bursa apart Osmangazi saatlik ve Bursa apart Altıparmak saatlik",
  subtitle:
    "İki randevu arası veya yol molası için temiz daire. Bütün gece ayırmadan, net fiyatla giriş yapın.",
  hero: hero.gokkusagi,
  gallery: [hero.gokkusagi, hero.yatak, hero.genel1],
  introTitle: "Kısa süre için saatlik apart",
  paragraphs: [
    "Bursa apart saatlik konaklama, günübirlik planı olanlar içindir. Bursa apart Osmangazi saatlik ve Bursa apart Altıparmak saatlik ihtiyaçta bütün gece tutmadan, merkezi ve temiz bir daire kullanılır.",
    "Şehirlerarası molada, iki iş arasında veya akşam geç gelen misafirde daire havalandırılmış ve kontrol edilmiş teslim edilir. Sizi çarşıdan uzak bir adrese göndermeyiz.",
    "Saatlik girişte kimlik alınır. Süre uzarsa, günlük tarifeye geçmeden önce sizi bilgilendiririz. Müsaitlik gün içinde hızla değiştiği için arayıp sormanız en doğrusudur.",
  ],
  highlights: [
    { title: "Kısa süre", text: "Birkaç saatlik plan için bütün gece ödemeyin." },
    { title: "Hızlı dönüş", text: "WhatsApp mesajına müsait daire ve fiyat ile dönüyoruz." },
    { title: "Temiz teslim", text: "Her çıkıştan sonra daire kontrol edilir." },
  ],
  apartmentIds: ["heykel-studio", "panorama-oda", "altiparmak-suit", "carsi-loft"],
  faqs: [
    {
      question: "Saatlik apartta en kısa süre ne kadar?",
      answer:
        "Süre doluluğa ve saate göre değişir. Aradığınızda kaç saat kalacağınızı söyleyin, o an uygun olan aralığı ve fiyatı paylaşalım.",
    },
    {
      question: "Gece saatlik giriş olur mu?",
      answer:
        "Hat 7/24 açıktır. Gece müsait daire varsa giriş yapılır. Yoğun saatlerde kısa bir onay süresi olabilir.",
    },
    {
      question: "Saatlik daireler nerede?",
      answer:
        "Adresimiz Demirtaşpaşa, 2. Sabunevi Sk. No:6, 16220 Osmangazi/Bursa. Altıparmak, Heykel ve çarşı bu çevrededir. Giriş saatini telefonda söyleriz.",
    },
    {
      question: "Süre uzarsa ne olur?",
      answer:
        "Daire boşsa kalabilirsiniz. Uzatma ücretini, süre dolmadan söyleriz. Günlük tarife daha uygunsa onu öneririz.",
    },
    {
      question: "Kalacağım dairenin fotoğrafını görebilir miyim?",
      answer:
        "Evet. Ayırdığımız dairenin güncel fotoğraflarını WhatsApp'tan göndeririz. Sitedeki görseller daire tiplerini anlatır.",
    },
  ],
  finalTitle: "Saatlik müsaitlik için yazın",
  finalText: "Saatinizi ve kaç kişi olduğunuzu belirtin. Size uygun daireyi hemen söyleyelim.",
  related: [stayLinks.gunluk, stayLinks.haftalik, stayLinks.osmangazi],
};

export const haftalikPage: LandingPage = {
  path: "/bursa-apart-haftalik",
  navLabel: "Haftalık",
  whatsappLabel: "Bursa Apart Haftalık",
  title: "Bursa Apart Haftalık | Eşyalı Daire | bursaapartbulus.com",
  description:
    "Bursa apart haftalık kiralık daire. Osmangazi ve Altıparmak'ta mutfaklı, Wi-Fi'lı, eşyalı konaklama. 7/24 arayın. bursaapartbulus.com",
  h1: "Bursa apart haftalık, Bursa apart Osmangazi haftalık ve Bursa apart Altıparmak haftalık",
  subtitle:
    "Proje, tedavi veya aile ziyareti için birkaç gün aynı evde kalın. Her gece otel değiştirmek zorunda değilsiniz.",
  hero: hero.oturma1,
  gallery: [hero.oturma1, hero.banyo, hero.yatak],
  introTitle: "Bir haftayı ev düzeninde geçirin",
  paragraphs: [
    "Bursa apart haftalık kiralama, birkaç gün ile iki hafta arasında kalanlar içindir. Bursa apart Osmangazi haftalık ve Bursa apart Altıparmak haftalık seçeneklerde mutfak, ücretsiz Wi-Fi ve eşya hazırdır.",
    "Aynı dairede çamaşır, mutfak ve çalışma alanı olduğu için her sabah valiz toplamazsınız. Market ve ulaşım yürüme mesafesindedir. Dört kişiyseniz 2+1 daire bakarız.",
    "Haftalık fiyatta gece sayısını birlikte netleştiririz. Uzatma ihtimaliniz varsa baştan söylemeniz, dolu güne denk gelmemenizi sağlar. Koşulları girişten önce açıkça konuşuruz.",
  ],
  highlights: [
    { title: "Ev konforu", text: "Mutfak ve oturma alanı birkaç günlük yaşam için hazır." },
    { title: "Tek adres", text: "Süre boyunca aynı dairede kalırsınız." },
    { title: "Esnek uzatma", text: "Müsaitse haftayı gün gün uzatabilirsiniz." },
  ],
  apartmentIds: ["setbasi-daire", "osmangazi-aile", "altiparmak-suit", "carsi-loft"],
  faqs: [
    {
      question: "Haftalık fiyat, gece geceden daha mı avantajlı?",
      answer:
        "Genelde birkaç gece ve üzeri kalışta haftalık tarife daha uygun olur. Tam rakamı gece sayınız belli olunca söyleriz.",
    },
    {
      question: "Mutfak kullanılabiliyor mu?",
      answer:
        "Evet. Haftalık dairelerde temel mutfak eşyası vardır. Ocak, buzdolabı ve küçük ev aletlerinin durumu daireye göre değişir; fotoğrafta gösteririz.",
    },
    {
      question: "Kaç kişi kalabilir?",
      answer:
        "Stüdyo ve 1+1 daireler iki veya üç kişi, 2+1 daireler dört kişi içindir. Kişi sayısını söylerseniz doğru planı ayıralım.",
    },
    {
      question: "Hafta içinde temizlik yapıyor musunuz?",
      answer:
        "Standart teslim, girişte temiz dairedir. Uzun kalışta ara temizlik istenirse ayrıca konuşulur ve ücreti baştan söylenir.",
    },
    {
      question: "Süreyi uzatabilir miyim?",
      answer:
        "Daire bir sonraki misafire söz verilmediyse uzatma olur. Kararınızı çıkıştan bir gün önce bildirmeniz yeterli.",
    },
  ],
  finalTitle: "Haftalık planınızı birlikte netleştirelim",
  finalText: "Başlangıç gününüzü ve kaç gece kalacağınızı yazın. Uygun daireyi ve haftalık fiyatı iletelim.",
  related: [stayLinks.gunluk, stayLinks.aylik, stayLinks.osmangazi],
};

export const aylikPage: LandingPage = {
  path: "/bursa-apart-aylik",
  navLabel: "Aylık",
  whatsappLabel: "Bursa Apart Aylık",
  title: "Bursa Apart Aylık | Eşyalı Daire | bursaapartbulus.com",
  description:
    "Bursa apart aylık kiralık eşyalı daire. Osmangazi ve Altıparmak'ta uzun konaklama. Koşullar telefonda netleşir. bursaapartbulus.com",
  h1: "Bursa apart aylık, Bursa apart Osmangazi aylık ve Bursa apart Altıparmak aylık",
  subtitle:
    "İş ataması, üniversite veya ev bakma sürecinde eşyalı daire. Eşya taşımadan, merkezde bir ay ve üzeri kalın.",
  hero: hero.oturma3,
  gallery: [hero.oturma3, hero.banyo, hero.oturmaTv],
  introTitle: "Aylık eşyalı apart, taşınmadan yaşayın",
  paragraphs: [
    "Bursa apart aylık kiralık daire, eşya taşımadan merkezde yaşamak isteyenler içindir. Bursa apart Osmangazi aylık ve Bursa apart Altıparmak aylık planlarda yatak, mutfak ve Wi-Fi hazırdır.",
    "Depozito, faturalar ve ev kuralları telefonda açıkça konuşulur. Sürpriz kalem bırakmamak için koşulları girişten önce yazarız.",
    "Aylık kalışta mutfak ve çamaşır, günlük plana göre daha önemlidir. Hangi dairede ne olduğunu güncel fotoğraflarla WhatsApp üzerinden gösteririz. Online sözleşme veya ödeme sayfası yoktur.",
  ],
  highlights: [
    { title: "Eşyalı düzen", text: "Yatak, oturma ve mutfak ile giriş yapılır." },
    { title: "Yazılı koşullar", text: "Depozito ve fatura bilgisini girişten önce netleştiririz." },
    { title: "Merkezde yaşam", text: "Market, ulaşım ve iş aksı yürüme mesafesindedir." },
  ],
  apartmentIds: ["osmangazi-aile", "setbasi-daire"],
  faqs: [
    {
      question: "Aylık dairede depozito var mı?",
      answer:
        "Uzun kalışta depozito istenebilir. Tutarı daireye göre değişir ve girişten önce söylenir. Koşullar dışında kesinti yapılmaz.",
    },
    {
      question: "Faturalar kiraya dahil mi?",
      answer:
        "Bu daireye ve mevsime göre değişir. Elektrik, su ve aidat bilgisini fiyatı söylerken ayrıca belirtiriz.",
    },
    {
      question: "Daire tamamen eşyalı mı?",
      answer:
        "Aylık planladığımız daireler yaşam için eşyalıdır. Eksik gördüğünüz bir parça varsa girişten önce konuşuruz.",
    },
    {
      question: "Sözleşme yapılıyor mu?",
      answer:
        "Evet. Süre, bedel ve kurallar yazılı paylaşılır. İşlem telefon ve WhatsApp üzerinden yürür, sitede ödeme alınmaz.",
    },
    {
      question: "Ev bakarken bir aylıktan kısa kalınır mı?",
      answer:
        "Evet. Ev arayan misafirler için haftalık tarife de vardır. Süreyi söyleyin, uygun olanı önerelim.",
    },
  ],
  finalTitle: "Aylık daire için tarih bırakın",
  finalText: "Kaç ay kalacağınızı ve kaç kişi olduğunuzu yazın. Eşyalı seçenekleri ve koşulları iletelim.",
  related: [stayLinks.haftalik, stayLinks.gunluk, stayLinks.osmangazi],
};

export const osmangaziPage: LandingPage = {
  path: "/osmangazi",
  navLabel: "Osmangazi",
  whatsappLabel: "Osmangazi apart",
  title: "Osmangazi Apart | Heykel, Setbaşı | bursaapartbulus.com",
  description:
    "Osmangazi apart: Heykel, Setbaşı ve Kent Meydanı çevresinde günlük, saatlik, haftalık ve aylık eşyalı daire. Başlangıç fiyatı ve müsaitlik için ara / WhatsApp. bursaapartbulus.com",
  h1: "Osmangazi Apart: Heykel, Setbaşı ve Kent Meydanı",
  subtitle:
    "Heykel ve Setbaşı aksına, Kent Meydanı çevresine yakın eşyalı daire. Başlangıç fiyatı ve müsaitlik için ara / WhatsApp.",
  hero: hero.genel3,
  gallery: [hero.genel3, hero.genel1, hero.banyo],
  introTitle: "Heykel, Setbaşı ve Kent Meydanı’nda Osmangazi apart",
  paragraphs: [
    "Osmangazi, Bursa’nın merkez ilçesidir. Bursa apart Osmangazi arayanlar için Heykel ve Setbaşı çevresinde, Kent Meydanı’na yürüme mesafesindeki eşyalı dairelerle günlük, saatlik, haftalık ve aylık konaklama sunarız. Kent Meydanı apart veya Kent Meydanı günlük apart arıyorsanız aynı hattan müsaitliği sorun.",
    "Heykel tarafında kısa konaklama, Setbaşı çevresinde biraz daha sakin sokaklar sık tercih edilir. Bursa apart Osmangazi günlük, saatlik, haftalık ve aylık planların hepsinde aynı telefon hattı geçerlidir; Altıparmak, Heykel, Setbaşı, Kent Meydanı ve çarşı çevresinden kişi sayınıza uygun olanı ayırırız.",
    "Adresimiz Demirtaşpaşa, 2. Sabunevi Sk. No:6, 16220 Osmangazi/Bursa. Net TL listesi sitede yoktur; başlangıç fiyatı ve müsaitlik için ara / WhatsApp. Giriş saatini ve güncel fotoğrafı ayırtmadan önce göndeririz.",
  ],
  highlights: [
    { title: "Heykel & Setbaşı", text: "Merkez aksına ve bilinen duraklara yakın daireler." },
    { title: "Kent Meydanı", text: "Kent Meydanı çevresi için günlük ve kısa süreli seçenek." },
    { title: "Tek hat", text: "Başlangıç fiyatı ve müsaitlik için 7/24 ara / WhatsApp." },
  ],
  apartmentIds: [
    "altiparmak-suit",
    "heykel-studio",
    "setbasi-daire",
    "osmangazi-aile",
    "carsi-loft",
    "panorama-oda",
  ],
  faqs: [
    {
      question: "Osmangazi'de hangi çevrelerde daireniz var?",
      answer:
        "Heykel, Setbaşı, Kent Meydanı, Altıparmak ve çarşı çevresi. Güncel boş daire hangi sokaktaysa onu söyleriz.",
    },
    {
      question: "Heykel veya Setbaşı’na yakın daire istersek?",
      answer:
        "Tercihinizi baştan yazın. Heykel aksı veya Setbaşı tarafı için o an müsait olan daireyi ve konumunu paylaşırız.",
    },
    {
      question: "Kent Meydanı’na uzaklık nasıl?",
      answer:
        "Çoğu dairemiz Kent Meydanı ve merkez duraklara yürüme veya kısa mesafe içindedir. Tam süreyi seçilen daireye göre tarif ederiz.",
    },
    {
      question: "Fiyatı sitede görebiliyor muyum?",
      answer:
        "Hayır, net TL fiyatı sitede yayımlamıyoruz. Başlangıç fiyatı ve müsaitlik için ara / WhatsApp; süre ve kişi sayısına göre güncel rakamı söyleriz.",
    },
    {
      question: "Rezervasyon nasıl yapılıyor?",
      answer:
        "Telefon veya WhatsApp ile. Online ödeme yok. Tarih, kişi sayısı ve süre netleşince daireyi ayırırız.",
    },
  ],
  finalTitle: "Heykel, Setbaşı veya Kent Meydanı için yer sorun",
  finalText: "Mahalle tercihiniz varsa yazın. Başlangıç fiyatı ve müsaitlik için ara / WhatsApp; merkeze en uygun boş daireyi önerelim.",
  related: [stayLinks.gunluk, stayLinks.aylik, stayLinks.altiparmak],
};

export const altiparmakPage: LandingPage = {
  path: "/altiparmak",
  navLabel: "Altıparmak",
  whatsappLabel: "Altıparmak apart",
  title: "Altıparmak Apart | Günlük Daire | bursaapartbulus.com",
  description:
    "Altıparmak apart daire. Bursa Altıparmak'ta günlük ve saatlik temiz, eşyalı konaklama. Merkezi konum, 7/24 hat. bursaapartbulus.com",
  h1: "Bursa Apart Altıparmak Günlük Daire",
  subtitle:
    "Bursa'nın bilinen merkez aksında, çarşıya ve ulaşımına yakın eşyalı daire. Kısa sürede de, haftalık planda da sorulabilir.",
  hero: hero.genel1,
  gallery: [hero.genel1, hero.yatak, hero.yatakOn],
  introTitle: "Bursa apart Altıparmak konumunda",
  paragraphs: [
    "Altıparmak, Osmangazi'nin hareketli merkez aksıdır. Bursa apart Altıparmak günlük ve Bursa apart Altıparmak saatlik talep, çarşıya ve duraklara yürümek isteyenler içindir.",
    "Haftalık ve aylık için de aynı çevrede daha geniş daire bakarız. Bursa apart Osmangazi aramasının merkez ayağı bu bölgedir.",
    "Sokak hareketlidir. Daha sakin bir ara sokak istiyorsanız bunu baştan söyleyin. Müsait daireyi ve kat bilgisini fotoğrafla birlikte iletiriz.",
  ],
  highlights: [
    { title: "Yürüme mesafesi", text: "Çarşı, yeme içme ve ulaşım yakındır." },
    { title: "Kısa konaklama", text: "Günlük ve saatlik talep için hızlı dönüş." },
    { title: "Şeffaf adres", text: "Daire kesinleşince konumu ve katı söyleriz." },
  ],
  apartmentIds: ["altiparmak-suit", "panorama-oda", "heykel-studio", "carsi-loft"],
  faqs: [
    {
      question: "Altıparmak tam olarak nerede?",
      answer:
        "Osmangazi ilçesinde, Bursa merkezinin bilinen caddelerinden biridir. Haritayı sayfanın altındaki bölümden açabilirsiniz.",
    },
    {
      question: "Cadde gürültülü mü?",
      answer:
        "Ana aks hareketlidir. Sessiz bir ara sokak veya üst kat istiyorsanız aradığınızda belirtin, ona göre daire bakalım.",
    },
    {
      question: "Nereye yürüme mesafesinde?",
      answer:
        "Çarşı, yeme içme yerleri ve merkez duraklar bu çevrededir. Tam dakika, seçilen dairenin sokağına göre değişir.",
    },
    {
      question: "Saatlik daire var mı?",
      answer:
        "Evet, müsaitliğe bağlı. Saatlik ve günlük için aynı hattan yazmanız yeterli.",
    },
    {
      question: "Nasıl ulaşırım?",
      answer:
        "Önce telefon veya WhatsApp ile daireyi netleştirin. Adres ve yol tarifini girişten önce göndeririz.",
    },
  ],
  finalTitle: "Altıparmak'ta müsait daire sorun",
  finalText: "Günlük, saatlik veya daha uzun süreyi yazın. Merkezdeki boş daireyi iletelim.",
  related: [stayLinks.gunluk, stayLinks.saatlik, stayLinks.osmangazi],
};

export const heykelPage: LandingPage = {
  path: "/heykel-apart",
  navLabel: "Heykel",
  whatsappLabel: "Bursa Heykel Apart",
  title: "Bursa Heykel Apart | Eşyalı Günlük Daire | Buluş Apart",
  description:
    "Bursa Heykel apart: Osmangazi merkezde, Heykel, Altıparmak ve Setbaşı yakınında temiz, eşyalı daireler. 7/24 telefon ve WhatsApp, net fiyat telefonda.",
  h1: "Bursa Heykel Apart: Osmangazi Merkezde Eşyalı Daire",
  subtitle:
    "Heykel, Altıparmak ve Setbaşı çevresine yakın, temiz ve eşyalı daireler. Müsaitliği telefon veya WhatsApp'tan sorun, net fiyatı telefonda söyleyelim.",
  hero: hero.genel3,
  gallery: [hero.genel3, hero.yatakOn, hero.banyo],
  introTitle: "Bursa Heykel apart arayanlar için Osmangazi merkezde konaklama",
  paragraphs: [
    "Bursa Heykel apart araması çoğu zaman aynı ihtiyaçtan gelir: şehrin merkezinde, Heykel çevresine yakın, temiz ve eşyalı bir daire. Buluş Apart, Osmangazi merkezde tam bu ihtiyaç için çalışır. Heykel, Altıparmak, Setbaşı ve Kent Meydanı çevresine yakın dairelerimizi günlük kalış için hazırlarız.",
    "Heykel, Bursa merkezinin bilinen noktalarından biridir. Bu çevrede kalmak isteyen misafirler genellikle çarşıya, duraklara ve yeme içme yerlerine kolay ulaşmayı arar. Heykel apart seçerken tarihinizi ve kişi sayınızı yazmanız yeterlidir. O gün müsait olan dairenin konumunu ve güncel fotoğrafını WhatsApp'tan göndeririz.",
    "Dairelerimiz eşyalıdır. Yatak, oturma alanı, temel mutfak eşyası ve banyo hazır bulunur; ücretsiz Wi-Fi standarttır. Daireyi teslim etmeden önce temiz olarak hazırlarız. Jakuzili daire isteyenler bunu baştan söylemelidir; jakuzili dairelerimiz için müsaitliği ayrıca soruyoruz.",
    "Fiyatı sitede liste olarak yayımlamıyoruz. Süre, kişi sayısı ve daire tipi belli olunca net fiyatı telefonda söyleriz. Hattımız 7/24 açıktır; telefon veya WhatsApp ile gece de gündüz de ulaşabilirsiniz. Online ödeme ve site üzerinden rezervasyon yoktur, daire telefonda ayrılır.",
    "Adresimiz Demirtaşpaşa, 2. Sabunevi Sk. No:6, 16220 Osmangazi/Bursa'dır. Heykel çevresi, Altıparmak, Setbaşı ve Kent Meydanı için hangi dairenin müsait olduğunu aradığınızda birlikte seçeriz. Heykel Studio gibi Heykel adını taşıyan dairelerimizin müsaitliğini de sorabilirsiniz.",
    "Kalış süresi kısa da olsa uzun da olsa aynı düzen geçerlidir: önce telefon veya WhatsApp ile müsaitlik, sonra net fiyat, ardından daire fotoğrafı ve giriş saati. Gece geç saatte yazarsanız da hat açıktır; aynı gün giriş için erken sormanız yer ayırtmayı kolaylaştırır.",
  ],
  highlights: [
    {
      title: "Heykel çevresine yakın",
      text: "Osmangazi merkezde, Heykel, Altıparmak ve Setbaşı aksına yakın daireler.",
    },
    {
      title: "Eşyalı ve temiz",
      text: "Yatak, oturma alanı, temel mutfak ve ücretsiz Wi-Fi hazır; daire temiz teslim edilir.",
    },
    {
      title: "7/24 telefon ve WhatsApp",
      text: "Hat gece gündüz açık. Net fiyatı telefonda söyleriz.",
    },
  ],
  apartmentIds: ["heykel-studio", "altiparmak-suit", "setbasi-daire", "panorama-oda"],
  extraSections: [
    {
      title: "Heykel apart seçerken nelere bakılır?",
      paragraphs: [
        "Heykel çevresinde konaklarken dört şeye bakmanızı öneririz: konum, daire tipi, kalış süresi ve jakuzi tercihi. Konum için Heykel, Altıparmak, Setbaşı veya Kent Meydanı çevresinden hangisini istediğinizi yazın. Daire tipi için stüdyo, 1+1 ve 2+1 seçeneklerinden kişi sayınıza göre birini öneririz.",
        "Kalış süresi günlük, saatlik, haftalık veya aylık olabilir. Süreyi söylediğinizde müsait daireyi ve net fiyatı birlikte iletiriz. Jakuzili daire istiyorsanız bunu ilk mesajda belirtin; müsaitlik ona göre kontrol edilir.",
        "Heykel apart sayfasında fiyat listesi görmezsiniz çünkü fiyat süre ve daire tipine göre değişir. Bu yüzden her arama için güncel rakamı telefonda söylüyor, fotoğrafı ve giriş saatini aynı görüşmede netleştiriyoruz.",
      ],
    },
    {
      title: "Buluş Apart'ta rezervasyon nasıl ilerler?",
      paragraphs: [
        "Önce telefon veya WhatsApp'tan tarihinizi ve kişi sayınızı yazarsınız. Biz müsait daireyi ve güncel fotoğrafı göndeririz. Net fiyatı telefonda söyleriz. Giriş saatini netleştirir ve daireyi ayırırız. Girişte kimlik bilgisi alınır; giriş kurallarını daireyi ayırmadan önce kısaca anlatırız.",
        "Hat 7/24 açık olduğu için gece geç saatte gelen misafirler de müsaitliği sorabilir. Heykel apart arayıp hangi çevrenin size daha rahat geleceğinden emin değilseniz, yazın; Altıparmak ve Setbaşı seçeneklerini de yanında gösterelim.",
      ],
    },
  ],
  faqs: [
    {
      question: "Bursa Heykel apart nerede?",
      answer:
        "Daireler Osmangazi merkezde, Heykel, Altıparmak ve Setbaşı çevresine yakındır. Hangi dairenin hangi sokakta olduğunu müsaitlik netleşince fotoğrafla birlikte söyleriz.",
    },
    {
      question: "Heykel apart için fiyat nedir?",
      answer:
        "Sitede fiyat listesi yoktur. Gece sayısı, kişi sayısı ve daire tipi belli olunca net fiyatı telefonda söyleriz.",
    },
    {
      question: "Aynı gün giriş yapabilir miyim?",
      answer: "Daire boşsa aynı gün giriş sorulabilir. Giriş saatini aradığınızda netleştiririz.",
    },
    {
      question: "Heykel apart dairelerinde neler var?",
      answer:
        "Yatak, oturma alanı, temel mutfak eşyası, banyo ve ücretsiz Wi-Fi standarttır. Hangi dairede ne olduğunu fotoğrafla gösteririz.",
    },
    {
      question: "Jakuzili daire var mı?",
      answer: "Jakuzili dairelerimiz var. Müsaitliği ve hangi dairede olduğunu aradığınızda söyleriz.",
    },
    {
      question: "Rezervasyon nasıl yapılıyor?",
      answer:
        "Telefon veya WhatsApp ile. Online ödeme yok. Tarih, kişi sayısı ve süre netleşince daireyi ayırırız.",
    },
    {
      question: "Heykel apart saatlik veya haftalık da kiralanır mı?",
      answer: "Günlük, saatlik, haftalık ve aylık seçenekler vardır. Süreyi söyleyin, müsait daireyi iletelim.",
    },
    {
      question: "Girişte kimlik gerekir mi?",
      answer:
        "Evet. Kısa süreli konaklamada kimlik bilgisi alınır. Giriş kurallarını daireyi ayırmadan önce kısaca anlatırız.",
    },
  ],
  finalTitle: "Bursa Heykel apart için müsaitliği sorun",
  finalText: "Tarihinizi ve kişi sayınızı yazın. Boş daireyi, güncel fotoğrafını ve net fiyatı dönelim.",
  related: [stayLinks.gunluk, stayLinks.osmangazi, stayLinks.altiparmak],
};

export const landingPages = [
  gunlukPage,
  saatlikPage,
  haftalikPage,
  aylikPage,
  osmangaziPage,
  altiparmakPage,
];

export const homePage = {
  path: "/",
  title: "Bursa Apart | Temiz Daireler | bursaapartbulus.com",
  description:
    "bursaapartbulus.com üzerinde Bursa Osmangazi ve Altıparmak'ta temiz, eşyalı apart. Günlük, saatlik, haftalık ve aylık. 7/24 telefon ve WhatsApp.",
  h1: "Bursa Apart: Günlük, Saatlik, Haftalık ve Aylık Daire",
  subtitle:
    "Osmangazi ve Altıparmak'ta temiz, eşyalı, merkezi konaklama. Müsaitlik ve fiyat için telefon veya WhatsApp yeterli.",
  hero: hero.genel1,
  gallery: [hero.genel1, hero.genel2, hero.yatak],
  faqs: [
    {
      question: "Rezervasyon nasıl yapılıyor?",
      answer:
        "Yalnızca telefon ve WhatsApp üzerinden. Sitede ödeme veya online rezervasyon yoktur. Tarihinizi yazın, müsait daire ve fiyatı söyleyelim.",
    },
    {
      question: "Hangi sürelerde daire kiralıyorsunuz?",
      answer:
        "Saatlik, günlük, haftalık ve aylık. Süreyi siz söyleyin, doğru tarifeyi ve daire tipini önerelim.",
    },
    {
      question: "Daireler nerede?",
      answer:
        "Demirtaşpaşa, 2. Sabunevi Sk. No:6, 16220 Osmangazi/Bursa. Altıparmak, Heykel, Setbaşı ve çarşı yakınımızdadır. Demirtaşpaşa Metro'ya 7 dakika yürüme mesafesi; Kozahan ve Zafer Plaza da yürüme mesafesindedir.",
    },
    {
      question: "Fotoğraflar güncel mi?",
      answer:
        "Sitedeki görseller daire tiplerini gösterir. Kalacağınız dairenin güncel fotoğraflarını ayırtmadan önce WhatsApp'tan göndeririz.",
    },
    {
      question: "Gece ulaşabilir miyim?",
      answer:
        "Evet. Hat 7/24 açıktır. Gece giriş, müsait daire varsa yapılır.",
    },
  ] satisfies FaqItem[],
};

export const contactPage = {
  path: "/iletisim",
  title: "İletişim | Bursa Apart | bursaapartbulus.com",
  description:
    "Buluş Apart iletişim: 0541 131 23 53, WhatsApp ve Demirtaşpaşa, 2. Sabunevi Sk. No:6, Osmangazi/Bursa. 7/24. bursaapartbulus.com",
  h1: "Bursa Apart İletişim",
  subtitle:
    "bursaapartbulus.com üzerinden ulaştınız. Tarihi, süreyi ve kişi sayısını yazın; müsait daire ve net fiyatı hemen söyleyelim.",
};

export const testimonials = [
  {
    initial: "E",
    name: "Elif K.",
    stars: 5,
    stay: "Günlük",
    text: "Daire tertemiz teslim edildi. Çarşıya yakındı, sabah işe yürüyerek gittim.",
  },
  {
    initial: "M",
    name: "Murat A.",
    stars: 5,
    stay: "Konum",
    text: "Osmangazi merkezde, durağa birkaç dakika. Personel WhatsApp’tan hemen dönüş yaptı.",
  },
  {
    initial: "S",
    name: "Selin T.",
    stars: 5,
    stay: "Fiyat",
    text: "Haftalık fiyat telefonda net söylendi. Mutfak ve Wi-Fi işimizi gördü, sürpriz kalem çıkmadı.",
  },
  {
    initial: "A",
    name: "Ahmet Y.",
    stars: 4,
    stay: "Gece giriş",
    text: "Geç saatte hat açıktı. Karşılama düzgündü, daire söz edildiği gibi düzenliydi.",
  },
  {
    initial: "D",
    name: "Deniz Y.",
    stars: 5,
    stay: "Temizlik",
    text: "Banyo ve yatak temizdi. Konum Demirtaşpaşa’da, ihtiyacımız olan her yere yakındı.",
  },
];

export const indexableRoutes: {
  path: string;
  priority: number;
  changeFrequency: "weekly" | "monthly";
  lastModified?: string;
}[] = [
  { path: "/", priority: 1, changeFrequency: "weekly" },
  { path: gunlukPage.path, priority: 0.9, changeFrequency: "weekly" },
  { path: saatlikPage.path, priority: 0.9, changeFrequency: "weekly" },
  { path: haftalikPage.path, priority: 0.9, changeFrequency: "weekly" },
  { path: aylikPage.path, priority: 0.9, changeFrequency: "weekly" },
  { path: osmangaziPage.path, priority: 0.8, changeFrequency: "weekly" },
  { path: altiparmakPage.path, priority: 0.8, changeFrequency: "weekly" },
  { path: heykelPage.path, priority: 0.8, changeFrequency: "weekly" },
  ...jakuziPages.map((page) => ({
    path: page.path,
    priority: 0.8,
    changeFrequency: "weekly" as const,
    lastModified: "2026-12-14",
  })),
  { path: contactPage.path, priority: 0.7, changeFrequency: "monthly" },
  { path: "/blog", priority: 0.7, changeFrequency: "weekly", lastModified: BLOG_PUBLISHED_AT },
  ...getAllBlogPosts().map((post) => ({
    path: post.path,
    priority: 0.7,
    changeFrequency: "monthly" as const,
    lastModified: post.updatedAt,
  })),
  { path: "/hakkimizda", priority: 0.5, changeFrequency: "monthly" },
  { path: "/kvkk", priority: 0.4, changeFrequency: "monthly" },
  { path: "/gizlilik-politikasi", priority: 0.4, changeFrequency: "monthly" },
  { path: "/cerez-politikasi", priority: 0.4, changeFrequency: "monthly" },
];
