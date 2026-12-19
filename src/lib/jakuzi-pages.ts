import type { Photo } from "@/lib/apartments";
import type { FaqItem, RelatedLink } from "@/lib/content";

export type JakuziSection = {
  title: string;
  paragraphs: string[];
  showMap?: boolean;
  showLinks?: boolean;
};

export type JakuziPage = {
  path: string;
  navLabel: string;
  whatsappLabel: string;
  title: string;
  description: string;
  h1: string;
  subtitle: string;
  gallery: Photo[];
  sections: JakuziSection[];
  related: RelatedLink[];
  faqs: FaqItem[];
};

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
  oturma1: {
    src: "/images/oda-marmara-oturma-1.jpg",
    alt: "Buluş Apart yataktan oturma alanına bakış; kapı, buzdolabı ve bej koltuk",
    position: roomPos,
  },
  oturma3: {
    src: "/images/oda-marmara-oturma-3.jpg",
    alt: "Buluş Apart bej ve sarı koltuklar ile buzdolabı görünen oturma alanı",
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
  banyo: {
    src: "/images/banyo.jpg",
    alt: "Buluş Apart cam kabinli duş, lavabo ve tuvaletli modern banyo",
    position: bathPos,
  },
} as const satisfies Record<string, Photo>;

const address = "Demirtaşpaşa, 2. Sabunevi Sk. No:6, 16220 Osmangazi/Bursa";
const phone = "0541 131 23 53";

export const jakuziPages: JakuziPage[] = [
  {
    path: "/jakuzili-apart",
    navLabel: "Jakuzili apart",
    whatsappLabel: "Jakuzili apart",
    title: "Jakuzili Apart | Buluş Apart | bursaapartbulus.com",
    description:
      "Jakuzili apart: Buluş Apart, Osmangazi'de eşyalı ve temiz daire sunar. Wi-Fi hazır. Net fiyat için 7/24 telefon veya WhatsApp. bursaapartbulus.com",
    h1: "Jakuzili apart",
    subtitle:
      "Buluş Apart'ta jakuzili daire, Osmangazi'de eşyalı ve temiz bir konaklamadır. Net fiyat için telefonla veya WhatsApp'tan ulaşın.",
    gallery: [photo.genel1, photo.yatak, photo.banyo],
    sections: [
      {
        title: "Jakuzili apartta kalmak",
        paragraphs: [
          "Jakuzili apart, içinde jakuzi bulunan eşyalı bir dairedir. Buluş Apart bu daireleri Bursa'da, Osmangazi ilçesinde sunar. Jakuzi her dairede yoktur. Hangi dairenin jakuzili olduğunu ve seçtiğiniz tarihte boş olup olmadığını telefon veya WhatsApp konuşmasında söyleriz.",
          "Sitedeki görseller daire tiplerini gösterir. Kalacağınız jakuzili dairenin güncel fotoğrafını, yer ayırmadan önce WhatsApp'tan göndeririz. Odayı, jakuziyi ve eşyayı böylece gelmeden görürsünüz. Sitede ödeme alınmaz ve otomatik rezervasyon yoktur.",
          "Buluş Apart ve Bursa Apart aynı yerin iki adıdır. bursaapartbulus.com üzerinden gelen misafir de bu dairelere bakar. Jakuzili seçenek, eşyalı dairenin bir türüdür; ayrı bir tesis değildir. Jakuzi istediğinizi ilk mesajda yazın. Böylece boş olan jakuzili daireye bakarız, jakuzi istemiyorsanız onu da açıkça söylersiniz.",
        ],
      },
      {
        title: "Osmangazi'de adres",
        showMap: true,
        paragraphs: [
          `Adres ${address}. Altıparmak, Heykel, Setbaşı ve Kent Meydanı bu merkezin içindedir. Çarşı tarafı da aynı çevrededir. Seçilen dairenin sokağını, daire belli olunca tarif ederiz. Giriş saatini de telefon veya WhatsApp ile netleştiririz.`,
          "Merkeze inmek isteyen misafir bunu mesajda yazar. Heykel aksı, Setbaşı tarafı veya Altıparmak hattı gibi bir tercih varsa, o an boş olan jakuzili dairenin yerini ona göre söyleriz. Her sokağı aynı cümleyle anlatmayız.",
        ],
      },
      {
        title: "Eşyalı ve temiz daire",
        paragraphs: [
          "Jakuzili daire eşyalı teslim edilir. Yatak, oturma alanı ve temel mutfak kullanımı hazırdır. Banyo dairededir. Wi-Fi konaklama boyunca kullanılır. Her çıkıştan sonra daire kontrol edilir ve düzenli açılır.",
          "Ocak, buzdolabı ve küçük mutfak eşyasının durumu daireden daireye değişir. Neyin hazır olduğunu güncel fotoğrafla gösteririz. Eksik gördüğünüz bir parçayı girişten önce sorabilirsiniz. Jakuzinin ölçüsünü veya suyunu sitede sayıyla yazmayız; daireyi fotoğraftan anlatırız.",
          "Wi-Fi dairede hazırdır. Ayrı bir internet kalemi sitede yazmaz. Bağlantı iş, ders ve günlük kullanım içindir. Temiz teslim, girişte kontrol edilmiş daire demektir. Gün içinde tekrarlanan bir hizmet ilan etmiyoruz. Çıkıştan sonraki kontrol, sonraki girişin düzenini kurar.",
        ],
      },
      {
        title: "Günlük ve haftalık kalış",
        paragraphs: [
          "Jakuzili daireyi bir gece için de, birkaç gün süren haftalık plan için de sorabilirsiniz. Saatlik ve aylık konaklama da aynı hattın işidir. Süreyi siz yazarsınız, biz o süreye göre daire bakarız. Kısa kalışta kimlik bilgisi alınır.",
          "Giriş kurallarını daireyi ayırmadan önce kısaca anlatırız. Müsait daire varsa giriş günü telefonda netleşir. Yoğun günde erken yazmanız, boş jakuzili daireyi tutmayı kolaylaştırır. Süreyi uzatmak isterseniz, daire söz verilmediyse bunu ayrıca konuşuruz.",
          "Haftalık planda aynı dairede kalırsınız ve her sabah adres değiştirmezsiniz. Günlük planda geceyi kapatıp çıkarsınız. İkisinin koşulları da girişten önce konuşulur. Fiyat ikisinde de sitede durmaz.",
        ],
      },
      {
        title: "Net fiyat ve müsaitlik",
        showLinks: true,
        paragraphs: [
          `Sitede sabit bir fiyat listesi yoktur. Net fiyat için telefonla veya WhatsApp'tan ulaşın. Rakam süreye ve daire tipine göre değişir; onu aradığınızda söyleriz. Hat 7/24 açıktır. Numara ${phone}.`,
          "Mesajda tarihi ve süreyi yazmanız yeter. Size boş jakuzili daireyi, güncel fotoğrafını ve net fiyatı döneriz. Geliş saatini önceden iletirseniz girişi ona göre konuşuruz. bursaapartbulus.com üzerinden gelen yazışma da aynı hatta düşer.",
        ],
      },
    ],
    related: [
      {
        href: "/jakuzili-apart-osmangazi",
        title: "Jakuzili apart Osmangazi",
        text: "Demirtaşpaşa adresinde, ilçedeki jakuzili daire.",
      },
      {
        href: "/bursa-gunluk-jakuzili-kiralik-daire",
        title: "Günlük jakuzili daire",
        text: "Bir gece için jakuzili kiralama.",
      },
      {
        href: "/bursa-apart-gunluk",
        title: "Günlük apart",
        text: "Jakuzi dışında günlük eşyalı daire seçenekleri.",
      },
      {
        href: "/osmangazi",
        title: "Osmangazi apart",
        text: "Heykel, Setbaşı ve Kent Meydanı çevresi.",
      },
    ],
    faqs: [
      {
        question: "Jakuzi her dairede var mı?",
        answer:
          "Hayır. Jakuzili daireler ayrıdır. Hangi dairenin jakuzili olduğunu ve o tarihte boş olup olmadığını telefon veya WhatsApp ile söyleriz.",
      },
      {
        question: "Jakuzili dairenin fotoğrafını görebilir miyim?",
        answer:
          "Evet. Ayıracağımız dairenin güncel fotoğraflarını girişten önce WhatsApp'tan göndeririz. Sitedeki görseller daire tiplerini anlatır.",
      },
      {
        question: "Günlük mü, haftalık mı bakmalıyım?",
        answer:
          "Bir gece veya kısa bir geliş için günlük plan konuşulur. Birkaç gün aynı evde kalacaksanız haftalık süreye bakarız. Süreyi yazmanız yeter.",
      },
      {
        question: "Ödemeyi siteden yapabilir miyim?",
        answer:
          "Hayır. Online ödeme ve otomatik rezervasyon yoktur. Tarih, süre ve daire telefon veya WhatsApp ile netleşir.",
      },
      {
        question: "Gece arayabilir miyim?",
        answer:
          "Evet. Telefon ve WhatsApp hattı 7/24 açıktır. Gece giriş, müsait daire varsa yapılır.",
      },
    ],
  },
  {
    path: "/jakuzili-apart-osmangazi",
    navLabel: "Jakuzili apart Osmangazi",
    whatsappLabel: "Jakuzili apart Osmangazi",
    title: "Jakuzili Apart Osmangazi | Buluş Apart | bursaapartbulus.com",
    description:
      "Jakuzili apart Osmangazi: Demirtaşpaşa'da eşyalı, temiz daire. Altıparmak ve Heykel çevresi. 7/24 telefon ve WhatsApp. bursaapartbulus.com",
    h1: "Jakuzili apart Osmangazi",
    subtitle:
      "Osmangazi'de jakuzili apart, Demirtaşpaşa'daki eşyalı dairelerimizdir. Temiz teslim ve Wi-Fi vardır. Net fiyat için telefonla veya WhatsApp'tan ulaşın.",
    gallery: [photo.genel3, photo.oturma1, photo.banyo],
    sections: [
      {
        title: "Osmangazi'de jakuzili apart",
        paragraphs: [
          "Osmangazi, Bursa'nın merkez ilçesidir. Jakuzili apart arayan misafir burada otel odası yerine eşyalı bir dairede kalır. Buluş Apart'ın jakuzili daireleri bu ilçededir. İlçenin her sokağında jakuzi olduğunu söylemeyiz.",
          "Elinizdeki tarih için hangi dairenin jakuzili ve boş olduğunu telefon veya WhatsApp ile açıklarız. Konuşma bitmeden daire ayrılmış sayılmaz. Sitedeki kartlar tip gösterir; o günkü boş daire yazışmada belli olur.",
          "Osmangazi sayfası ilçeyi anlatır. Jakuzi bu ilçedeki bazı dairelerde vardır, ilçenin tamamında değil. Buluş Apart'ı aradığınızda önce tarihi söyleyin, sonra jakuzi isteyip istemediğinizi ekleyin. İkisi birden yazılırsa boş daire daha çabuk belli olur.",
        ],
      },
      {
        title: "Demirtaşpaşa ve çevre semtler",
        showMap: true,
        paragraphs: [
          `Kapımız ${address} adresindedir. Heykel ve Setbaşı aksı, Altıparmak ve Kent Meydanı çevresi buradan tarif edilir. Çarşıya yakın durmak isteyen misafir bunu baştan yazar.`,
          "Daire kesinleşince konumunu ve katını fotoğrafla birlikte iletiriz. Ana aks hareketlidir. Daha sakin bir ara sokak istiyorsanız mesajda belirtin, o anki boş daireye göre bakalım. Haritayı aşağıdaki adres kutusundan açabilirsiniz.",
          "Demirtaşpaşa, Osmangazi'nin merkez tarafındadır. Altıparmak'a, Heykel'e, Setbaşı'na ve Kent Meydanı'na buradan tarif verilir. Çarşı da bu çevrededir. Dairenin katı ve sokağı fotoğrafla birlikte gider. Adresi ezberlemeniz gerekmez; girişten önce yazarız. Haritadaki adres ile yazışmada söylenen sokak aynı kapıya aittir.",
        ],
      },
      {
        title: "Temiz teslim ve Wi-Fi",
        paragraphs: [
          "Osmangazi'deki jakuzili daire temiz teslim edilir. Çıkışın ardından daire yeniden kontrol edilir. İçeride yatak ve oturma alanı hazırdır, temel mutfak kullanımı vardır. Wi-Fi dairededir.",
          "İş, ders veya şehirde geçen kısa bir gün için aynı bağlantı kullanılır. Eksik gördüğünüz bir eşyayı girişten önce sorun. Fotoğraf, konuşmanın parçasıdır. Jakuziyi de o fotoğrafta görürsünüz; sitede ayrı bir jakuzi ölçüsü yayınlamıyoruz.",
          "Eşyalı dairede yatak ve oturma alanı hazırdır. Temel mutfak kullanımı da öyledir. Banyodaki jakuziyi, ayıracağımız dairenin fotoğrafında görürsünüz. Fotoğraf gelmeden jakuzinin biçimi üzerine söz vermeyiz. Wi-Fi bu dairede de açıktır.",
        ],
      },
      {
        title: "Kısa süre ve haftalık plan",
        paragraphs: [
          "Osmangazi jakuzili daire günlük tutulabilir. Kalış birkaç güne yayılırsa haftalık tarife konuşulur. Saatlik bir mola veya aylık bir plan da aynı numaradan sorulur. Süreyi baştan yazmak, dolu güne denk gelmemenizi kolaylaştırır.",
          "Koşulları girişten önce açıkça konuşuruz. Kimlik, kısa süreli konaklamada alınır. Müsait daire varsa giriş gününü telefonda netleştiririz. Uzatma ihtimaliniz varsa bunu ilk mesajda söylemeniz yer ayırmayı rahatlatır.",
          "Osmangazi'de kalış yalnızca jakuzi cümlesinden ibaret değildir. Daire eşyalıdır, temiz açılır ve Wi-Fi hazırdır. 7/24 telefon ve WhatsApp ile giriş saati netleşir. Net fiyat için telefonla veya WhatsApp'tan ulaşın. Hat 0541 131 23 53 numarasıdır ve 7/24 açıktır. Online ödeme bu sayfada da yoktur.",
        ],
      },
      {
        title: "Telefon ve WhatsApp hattı",
        showLinks: true,
        paragraphs: [
          `Net fiyat için telefonla veya WhatsApp'tan ulaşın. ${phone} numarası hem arama hem WhatsApp içindir ve 7/24 açıktır. Mesajda tarihi ve süreyi yazmanız yeter.`,
          "Size boş jakuzili daireyi, güncel fotoğrafını ve net fiyatı döneriz. Sitede fiyat listesi yayınlamıyoruz. Online ödeme yoktur. bursaapartbulus.com bu hattın adresidir.",
        ],
      },
    ],
    related: [
      {
        href: "/jakuzili-apart",
        title: "Jakuzili apart",
        text: "Jakuzili dairenin genel anlatımı.",
      },
      {
        href: "/osmangazi-gunluk-kiralik-jakuzili-daire",
        title: "Osmangazi günlük jakuzili",
        text: "İlçede bir gecelik jakuzili daire.",
      },
      {
        href: "/altiparmak",
        title: "Altıparmak apart",
        text: "Merkez aksında eşyalı konaklama.",
      },
      {
        href: "/bursa-apart-haftalik",
        title: "Haftalık apart",
        text: "Birkaç gün aynı eşyalı dairede kalış.",
      },
    ],
    faqs: [
      {
        question: "Jakuzili apart Osmangazi'de nerede?",
        answer: `Adres ${address}. Altıparmak, Heykel, Setbaşı ve Kent Meydanı bu çevrededir. Dairenin sokağını ayırınca söyleriz.`,
      },
      {
        question: "Heykel veya Setbaşı tarafını isteyebilir miyim?",
        answer:
          "Tercihinizi baştan yazın. O an müsait olan jakuzili dairenin konumunu paylaşırız. Her sokak aynı noktaya aynı biçimde bağlanmaz.",
      },
      {
        question: "Wi-Fi var mı?",
        answer:
          "Evet. Jakuzili dairede Wi-Fi hazırdır. İş, ders ve günlük kullanım için bağlantı dairededir.",
      },
      {
        question: "Aynı gün Osmangazi'de giriş olur mu?",
        answer:
          "Müsait daire varsa giriş günü telefonda netleşir. Yoğun günde erken sormanız yer ayırtmayı kolaylaştırır.",
      },
      {
        question: "Rezervasyon nereden yapılıyor?",
        answer:
          "Yalnızca telefon ve WhatsApp. Online ödeme yoktur. Tarih ve süre netleşince daireyi ayırırız.",
      },
    ],
  },
  {
    path: "/bursa-gunluk-jakuzili-kiralik-daire",
    navLabel: "Günlük jakuzili daire",
    whatsappLabel: "Günlük jakuzili daire",
    title: "Bursa Günlük Jakuzili Kiralık Daire | Buluş Apart | bursaapartbulus.com",
    description:
      "Bursa günlük jakuzili kiralık daire. Osmangazi'de temiz, eşyalı, Wi-Fi'lı konaklama. Net fiyat için 7/24 arayın. bursaapartbulus.com",
    h1: "Bursa Apart: Osmangazi Merkezde Eşyalı & Jakuzili Daireler",
    subtitle:
      "Bir gece için jakuzili, eşyalı ve temiz daire. Osmangazi merkezde, Wi-Fi hazır. Net fiyat için telefonla veya WhatsApp'tan ulaşın.",
    gallery: [photo.genel2, photo.yatakOn, photo.banyo],
    sections: [
      {
        title: "Günlük jakuzili kiralık daire",
        paragraphs: [
          "Bursa günlük jakuzili kiralık daire, bir gece veya kısa bir şehir işi için tutulan jakuzili aparttır. Buluş Apart'ta bu talep Osmangazi'deki eşyalı dairelerle karşılanır. Günlük planda bütün haftayı baştan bağlamanız gerekmez.",
          "Jakuzili daire o gece boşsa onu ayırırız. Boş değilse başka bir günü veya jakuzisiz eşyalı daireyi açıkça söyleriz. Seçim telefon veya WhatsApp ile kesinleşir. Sitedeki ilan, o gecenin müsaitliği değildir.",
          "Günlük jakuzili kiralama, kısa bir şehir işi veya aile ziyareti için sorulur. Gece sayısı belli olunca daire tipi de netleşir. Jakuzi o gece doluysa bunu saklamayız. Eşyalı başka bir daire varsa onu ayrıca söyleriz. İkisini karıştırmayız.",
        ],
      },
      {
        title: "Günlük kalışın adresi",
        showMap: true,
        paragraphs: [
          `Günlük kalışın adresi ${address} şeklindedir. Altıparmak, Heykel, Setbaşı, Kent Meydanı ve çarşı bu merkezdedir. Sabah bir randevuya çıkmak isteyen misafir bunu söyler.`,
          "Biz o anki boş dairenin yerini tarif ederiz. Giriş saati doluluğa bağlıdır ve aradığınız anda netleşir. Yol tarifini daire belli olunca WhatsApp'tan göndeririz. Harita bu sayfanın adres bölümündedir.",
        ],
      },
      {
        title: "Günlük teslimde hazır olanlar",
        paragraphs: [
          "Günlük jakuzili daire temiz açılır. Yatak, oturma alanı, banyo ve temel mutfak kullanımı hazırdır. Wi-Fi dairededir. Çıkıştan sonra daire yeniden kontrol edilir. Bir sonraki misafir, kontrol edilmemiş bir eve girmez.",
          "Ocak, buzdolabı ve küçük ev aletleri daireye göre değişir; fotoğrafta gösterilir. Güncel görseli ve net fiyatı aynı WhatsApp yazışmasında iletiriz. Jakuzi için sitede ayrı bir rakam satırı yoktur.",
          "Günlük teslimde kimlik alınır. Kurallar daire ayrılmadan anlatılır. Giriş saati müsaitliğe göre telefonda kalır. Aynı gün yazan misafir, boş daire varsa bekletilmeden konuşulur. Yoğun saatte kısa bir onay payı olabilir.",
          "Günlük jakuzili dairede banyo, yatak ve oturma alanı bir aradadır. Wi-Fi açıktır. Temel mutfak kullanımı hazırdır. Bunların fotoğrafı ayıracağımız daireye aittir. Sitedeki kareler tipi gösterir. Jakuzi o karelerin hepsinde yoktur; jakuzili dairenin görselini ayrıca yollarız.",
        ],
      },
      {
        title: "Gece uzarsa ne olur",
        paragraphs: [
          "Bir gece yetmezse ve daire sonraki misafire söz verilmediyse kalış uzayabilir. Birkaç güne çıkan planda haftalık süre konuşulur. Bütün gece kalmayacaksanız saatlik ihtiyacı baştan yazın. Aynı hat hem kısa hem günlük talebi dinler.",
          "Uzatma koşullarını süre dolmadan söyleriz. Kararınızı çıkıştan önce yazmanız yeter. Aylık eşyalı düzen de bu numaradan sorulur. Günlük sayfa, aylık koşulların maddelerini baştan ilan etmez; onları ayrıca konuşuruz.",
          "Haftalık süre, birkaç gün aynı evde kalan misafir içindir. Günlük gece kapanınca çıkılır. Hangisinin size denk geldiğini süre belli olunca söyleriz. İkisinin de net fiyatı sitede yazmaz.",
        ],
      },
      {
        title: "Günlük net fiyat nasıl sorulur",
        showLinks: true,
        paragraphs: [
          `Günlük net fiyat sitede asılı durmaz. Net fiyat için telefonla veya WhatsApp'tan ulaşın. ${phone} hattı 7/24 açıktır. Mesajda geceyi ve süreyi yazın.`,
          "Size müsait jakuzili daireyi ve net rakamı dönelim. Kimlik, kısa süreli konaklamada alınır. Online ödeme yoktur. bursaapartbulus.com üzerinden yazmanız, aynı numaraya ulaşmanız demektir.",
        ],
      },
    ],
    related: [
      {
        href: "/bursa-merkez-jakuzili-apart",
        title: "Merkez jakuzili apart",
        text: "Altıparmak ve Heykel çevresinde jakuzili daire.",
      },
      {
        href: "/jakuzili-apart",
        title: "Jakuzili apart",
        text: "Jakuzili dairelerin ortak sayfası.",
      },
      {
        href: "/bursa-apart-saatlik",
        title: "Saatlik apart",
        text: "Bütün gece kalmadan kısa kullanım.",
      },
      {
        href: "/iletisim",
        title: "İletişim",
        text: "Telefon, WhatsApp ve Demirtaşpaşa adresi.",
      },
    ],
    faqs: [
      {
        question: "Günlük jakuzili daire aynı gün bulunur mu?",
        answer:
          "Boş daire varsa aynı gün konuşulur. Giriş saatini aradığınız anda netleştiririz. Yoğun saatte kısa bir onay süresi olabilir.",
      },
      {
        question: "Günlük ile haftalık arasındaki fark nedir?",
        answer:
          "Günlük plan bir gece ve kısa geliş içindir. Birkaç gün aynı dairede kalacaksanız haftalık süreye bakarız. Süreyi söylemeniz yeter.",
      },
      {
        question: "Mutfak günlük planda kullanılabiliyor mu?",
        answer:
          "Günlük dairede temel mutfak kullanımı vardır. Ocak, buzdolabı ve küçük ev aletlerinin durumu daireye göre değişir; fotoğrafta gösterilir.",
      },
      {
        question: "Gece gelen misafir için hat açık mı?",
        answer: "Evet. 7/24 telefon ve WhatsApp vardır. Gece giriş, müsait daire varsa yapılır.",
      },
      {
        question: "Sitede günlük fiyat var mı?",
        answer:
          "Hayır. Sitede fiyat yayınlamıyoruz. Net fiyat için telefonla veya WhatsApp'tan ulaşın.",
      },
    ],
  },
  {
    path: "/bursa-merkez-jakuzili-apart",
    navLabel: "Merkez jakuzili apart",
    whatsappLabel: "Merkez jakuzili apart",
    title: "Bursa Merkez Jakuzili Apart | Buluş Apart | bursaapartbulus.com",
    description:
      "Bursa merkez jakuzili apart. Heykel, Setbaşı, Altıparmak ve Kent Meydanı çevresinde eşyalı daire. Buluş Apart. bursaapartbulus.com",
    h1: "Bursa merkez jakuzili apart",
    subtitle:
      "Bursa merkezde jakuzili apart: Altıparmak, Heykel, Setbaşı ve Kent Meydanı çevresinde eşyalı daire. Net fiyat için telefonla veya WhatsApp'tan ulaşın.",
    gallery: [photo.oturma3, photo.genel1, photo.yatak],
    sections: [
      {
        title: "Merkezde jakuzili apart",
        paragraphs: [
          "Bursa merkez jakuzili apart, şehrin dışında değil Osmangazi'nin içindeki bir dairedir. Buluş Apart, Demirtaşpaşa'da eşyalı daire sunar ve bunların bir kısmı jakuzilidir. Merkeze inen misafir jakuziyi kendi dairesinde kullanır.",
          "Ardından Altıparmak, Heykel, Setbaşı veya Kent Meydanı tarafına çıkar. Hangi dairenin o tarihte jakuzili ve boş olduğu telefonda belli olur. Üç semti birden aynı daireye bağladığımızı iddia etmeyiz; boş olanın yerini söyleriz.",
          "Merkez jakuzili apart, Bursa'nın içindeki bir ev düzenidir. Misafir banko başında değil, kendi dairesinde kalır. Jakuzi o dairenin içindedir. Kapı Demirtaşpaşa'dadır. Semt tercihiniz varsa onu mesaja ekleyin. Tercih yazılmazsa o an boş olanı söyleriz.",
        ],
      },
      {
        title: "Altıparmak, Heykel, Setbaşı ve Kent Meydanı",
        showMap: true,
        paragraphs: [
          `Merkez dediğimiz çevre Altıparmak, Heykel, Setbaşı, Kent Meydanı ve çarşıdır. Adres ${address}. Bu noktalara gidişi, dairenin sokağına göre tarif ederiz. Sitede tek bir süre yazmayız.`,
          "Daha sakin bir ara sokak istiyorsanız bunu baştan söyleyin. Ana aks hareketlidir. Kent Meydanı çevresi için de aynı hattan sorabilirsiniz. Daire seçilince katını ve konumunu fotoğrafla iletiriz.",
          "Altıparmak hareketli bir akstır. Heykel ve Setbaşı da merkezin bilinen duraklarındandır. Kent Meydanı çevresi için de aynı hattan yazılır. Çarşıya inmek isteyen misafir bunu söyler. Boş dairenin yerini o günkü müsaitliğe göre tarif ederiz.",
        ],
      },
      {
        title: "Merkezde ev düzeni",
        paragraphs: [
          "Merkezdeki jakuzili apart eşyalıdır. Yatak ve oturma alanı kullanıma hazırdır, temel mutfak vardır, banyo dairededir. Wi-Fi açıktır. Teslim temizdir: daire kontrol edilmiş ve düzenli açılır.",
          "Mutfaklı daire, otel odasına göre daha ev düzeninde bir kalış sunar. Çayınızı veya basit bir öğünü dairede hazırlayabilirsiniz. Mutfak eşyasının tam listesi daireye göre değişir; onu fotoğrafta görürsünüz.",
          "Wi-Fi merkezdeki jakuzili dairede de açıktır. Yatak, oturma alanı ve temel mutfak kullanımı hazırdır. Temiz teslim, kontrol edilmiş giriş demektir. Gün içi tekrar hizmeti ilan etmeyiz. Çıkıştan sonra daire yeniden kontrol edilir.",
        ],
      },
      {
        title: "Merkezde günlük ya da haftalık",
        paragraphs: [
          "Merkez jakuzili apart bir gece tutulabilir. İş, ziyaret veya birkaç güne yayılan bir plan varsa haftalık kalış aynı dairede konuşulur. Saatlik ve aylık planlar da bu adresten sorulur.",
          "Online sözleşme sayfası yoktur. Koşullar telefon ve WhatsApp ile yazılır. Süreyi uzatmak istiyorsanız daire müsaitse bunu ayrıca söyleriz. Kısa kalışta kimlik alınır ve kurallar baştan anlatılır.",
        ],
      },
      {
        title: "Merkezde net fiyat",
        showLinks: true,
        paragraphs: [
          `Merkez jakuzili apart için sitede asılı bir rakam yoktur. Net fiyat için telefonla veya WhatsApp'tan ulaşın. ${phone} numarası 7/24 açıktır. Tarihi yazın, boş daireyi ve net fiyatı söyleyelim.`,
          "Güncel fotoğraf da bu mesajın içindedir. Geliş saatini birlikte netleştiririz. bursaapartbulus.com üzerinde ödeme alınmaz. Fiyat, süre ve daire tipi değişince değişir; onu konuşmada öğrenirsiniz.",
          "Merkezde net fiyat, süre ve daire tipi belli olunca söylenir. Sitede rakam aramayın. 0541 131 23 53 numarası 7/24 açıktır. WhatsApp mesajına boş daire, fotoğraf ve net fiyat ile döneriz. Geliş saatini de aynı yazışmada bırakırız. bursaapartbulus.com bu hattın sitesidir.",
        ],
      },
    ],
    related: [
      {
        href: "/jakuzili-apart-osmangazi",
        title: "Jakuzili apart Osmangazi",
        text: "Merkez ilçedeki jakuzili daireler.",
      },
      {
        href: "/bursa-gunluk-jakuzili-kiralik-daire",
        title: "Günlük jakuzili kiralama",
        text: "Bir gece için jakuzili daire.",
      },
      {
        href: "/bursa-apart-gunluk",
        title: "Günlük daire",
        text: "Merkezde günlük eşyalı konaklama.",
      },
      {
        href: "/altiparmak",
        title: "Altıparmak",
        text: "Çarşı ve ulaşım aksına yakın sayfa.",
      },
    ],
    faqs: [
      {
        question: "Bursa merkez derken neresi kastediliyor?",
        answer:
          "Osmangazi içinde Altıparmak, Heykel, Setbaşı, Kent Meydanı ve çarşı çevresi. Adres Demirtaşpaşa, 2. Sabunevi Sk. No:6 üzerindedir.",
      },
      {
        question: "Kent Meydanı için daire bakar mısınız?",
        answer:
          "Kent Meydanı çevresi için de müsaitlik sorulur. O an boş olan jakuzili dairenin yerini söyleriz.",
      },
      {
        question: "Her merkez dairesi jakuzili mi?",
        answer:
          "Hayır. Jakuzili olanları ayrıca belirtiriz. Jakuzi istemiyorsanız eşyalı diğer dairelere de bakarız.",
      },
      {
        question: "Haftalık merkez kalışı mümkün mü?",
        answer:
          "Evet, müsaitliğe bağlı. Birkaç gün sürecek plan için haftalık kalışı telefonda netleştiririz.",
      },
      {
        question: "Merkezdeki daireye nasıl ulaşırım?",
        answer: `${phone} numarasına telefon veya WhatsApp. Hat 7/24 açıktır. Yol tarifini girişten önce göndeririz.`,
      },
    ],
  },
  {
    path: "/osmangazi-gunluk-kiralik-jakuzili-daire",
    navLabel: "Osmangazi jakuzili daire",
    whatsappLabel: "Osmangazi günlük jakuzili daire",
    title: "Osmangazi Günlük Jakuzili Daire | Buluş Apart | bursaapartbulus.com",
    description:
      "Osmangazi günlük kiralık jakuzili daire. Temiz, eşyalı, Wi-Fi'lı. Net fiyat için telefon veya WhatsApp. bursaapartbulus.com",
    h1: "Osmangazi günlük kiralık jakuzili daire",
    subtitle:
      "Osmangazi'de günlük kiralık jakuzili daire: temiz, eşyalı ve Wi-Fi'lı. Heykel ve Setbaşı çevresi. Net fiyat için telefonla veya WhatsApp'tan ulaşın.",
    gallery: [photo.yatakOn, photo.genel2, photo.banyo],
    sections: [
      {
        title: "Osmangazi'de günlük jakuzili daire",
        paragraphs: [
          "Osmangazi günlük kiralık jakuzili daire, ilçede bir gece kalacak misafir için jakuzili ve eşyalı aparttır. Buluş Apart bu talebi Demirtaşpaşa adresinden karşılar. Günlük kiralama, jakuzili daire boşsa o gece için yapılır.",
          "Boş değilse bunu gizlemeden söyler, başka bir günü veya eşyalı başka bir daireyi açıklarız. Karar telefon veya WhatsApp ile kesinleşir. Sayfa tipi tanıtır, o gecenin boş olduğunu ilan etmez.",
          "Osmangazi'de günlük jakuzili daire arayan misafir, ilçe ile süreyi birlikte söyler. Bir gece için jakuzi, eşyalı daire ve temiz teslim aynı konuşmada sorulur. Buluş Apart bu üçünü Demirtaşpaşa adresinde toplar. Ayrı bir jakuzi tesisi adı kullanmayız.",
        ],
      },
      {
        title: "Günlük kalışın merkezi",
        showMap: true,
        paragraphs: [
          `Günlük dairenin adresi ${address} şeklindedir. Altıparmak, Heykel, Setbaşı ve Kent Meydanı bu adresin tarifinde geçer. Çarşı ve merkez duraklar da aynı bölgededir.`,
          "Sokak hareketliyse ve daha sakin bir ara sokak istiyorsanız mesaja yazın. Kat ve konum, daire seçilince fotoğrafla birlikte gider. Giriş saatini de o yazışmada netleştiririz.",
        ],
      },
      {
        title: "Günlük dairede hazır olanlar",
        paragraphs: [
          "Günlük jakuzili dairede yatak hazırdır, oturma alanı vardır, temel mutfak kullanımı açıktır ve Wi-Fi çalışır. Banyo daireye dahildir. Teslim temizdir. Her çıkıştan sonra kontrol yapılır.",
          "Jakuzi için sitede ayrı bir rakam yoktur. Neyin hazır olduğunu ve net fiyatı telefon konuşmasında birlikte söyleriz. Güncel fotoğraf, ayırtmadan önce WhatsApp'tan gider. Sitedeki kareler daire tiplerini gösterir.",
          "Günlük planda Wi-Fi, yatak ve mutfak hazırdır. Banyo dairededir. Jakuziyi fotoğrafta görürsünüz. Fotoğraf, yer ayırmadan önce WhatsApp'tan gider. Sitedeki görseller tip içindir; o gecenin dairesini ayrıca göndeririz.",
        ],
      },
      {
        title: "Günlükten haftalığa uzayan kalış",
        paragraphs: [
          "Osmangazi'de günlük başlayan kalış, daire müsaitse uzayabilir. Birkaç gece aynı evde kalacaksanız haftalık planı baştan konuşmak daha açıktır. Aylık eşyalı düzen ve saatlik kısa kullanım da bu ilçede, aynı telefondadır.",
          "Koşullar girişten önce konuşulur. Sürpriz kalem bırakmamak için neyin dahil olduğunu yazarız. Kimlik kısa kalışta alınır. Online ödeme sayfası yoktur.",
          "Süre bir geceden uzunsa haftalık planı aynı yazışmada açarız. Saatlik bir mola da bu ilçede sorulabilir. Aylık eşyalı kalış, koşulları ayrı konuşulan daha uzun bir düzendir. Hangisi olduğunu siz yazarsınız. Net fiyat her birinde telefonda söylenir.",
        ],
      },
      {
        title: "Osmangazi için 7/24 hat",
        showLinks: true,
        paragraphs: [
          `Net fiyat için telefonla veya WhatsApp'tan ulaşın. Numara ${phone}, hat 7/24. bursaapartbulus.com üzerinden yazıyorsanız tarihi ve süreyi eklemeniz yeter.`,
          "Günlük jakuzili daireyi, fotoğrafını ve net fiyatı size döneriz. Geliş saatini aynı konuşmada netleştiririz. Gece de yazabilirsiniz. Müsait daire varsa gece giriş yapılır.",
          "Osmangazi günlük jakuzili daire; Heykel, Setbaşı, Altıparmak ve Kent Meydanı çevresinden sorulur. Çarşı da bu merkezdedir. Adres Demirtaşpaşa, 2. Sabunevi Sk. No:6, 16220 Osmangazi/Bursa olarak sabittir. Sokağı daire seçilince tarif ederiz. Giriş, müsait daire varsa telefonda netleşir. Kimlik kısa kalışta alınır ve kurallar baştan anlatılır.",
        ],
      },
    ],
    related: [
      {
        href: "/jakuzili-apart-osmangazi",
        title: "Jakuzili apart Osmangazi",
        text: "İlçedeki jakuzili dairelerin sayfası.",
      },
      {
        href: "/bursa-merkez-jakuzili-apart",
        title: "Bursa merkez jakuzili",
        text: "Heykel, Setbaşı ve Kent Meydanı.",
      },
      {
        href: "/bursa-apart-haftalik",
        title: "Haftalık daire",
        text: "Günlük kalış uzarsa haftalık plan.",
      },
      {
        href: "/osmangazi",
        title: "Osmangazi",
        text: "İlçedeki diğer eşyalı daireler.",
      },
    ],
    faqs: [
      {
        question: "Osmangazi'de günlük jakuzili daire var mı?",
        answer:
          "Jakuzili dairelerimiz vardır. O gün boş olanı telefon veya WhatsApp ile söyleriz. Her gün her daire açık olmayabilir.",
      },
      {
        question: "Günlük kiralama yalnızca bir gece mi sürer?",
        answer:
          "Günlük plan bir gece ve kısa kalış içindir. Süre uzarsa, müsaitse haftalık olarak devamı konuşulur.",
      },
      {
        question: "Günlük jakuzili dairenin adresi neresi?",
        answer: `${address}. Heykel, Setbaşı, Altıparmak ve Kent Meydanı çevresindeyiz. Sokağı daire seçilince söyleriz.`,
      },
      {
        question: "Wi-Fi ve mutfak günlük planda da var mı?",
        answer:
          "Evet. Wi-Fi, yatak, oturma alanı ve temel mutfak kullanımı günlük teslimde de hazırdır. Ayrıntı fotoğrafta görünür.",
      },
      {
        question: "Fiyatı neden sitede göremiyorum?",
        answer: `Sabit liste tutmuyoruz. Net fiyat için telefonla veya WhatsApp'tan ulaşın. ${phone} hattı 7/24 açıktır.`,
      },
    ],
  },
];

const pagesByPath = new Map(jakuziPages.map((page) => [page.path, page]));

export function getJakuziPage(path: string): JakuziPage {
  const page = pagesByPath.get(path);
  if (!page) throw new Error(`Unknown jakuzi page: ${path}`);
  return page;
}

export const jakuziFooterLinks = jakuziPages.map((page) => ({
  href: page.path,
  label: page.navLabel,
}));
