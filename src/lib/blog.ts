import type { Photo } from "@/lib/apartments";
import type { FaqItem } from "@/lib/content";
import { faqBlogPosts } from "@/lib/blog-faq-posts";
import { site } from "@/lib/site";

export type BlogTextPart = string | { href: string; text: string };

export type BlogSection = {
  heading: string;
  level?: 2 | 3;
  paragraphs: BlogTextPart[][];
};

export type BlogPost = {
  slug: string;
  path: string;
  title: string;
  description: string;
  h1: string;
  excerpt: string;
  publishedAt: string;
  updatedAt: string;
  images: Photo[];
  answerLead: string[];
  sections: BlogSection[];
  faqs: FaqItem[];
  relatedSlugs: string[];
  ctaTitle: string;
  ctaText: string;
};

export const BLOG_PUBLISHED_AT = "2026-12-17";

const phone = site.phoneDisplay;
const roomPos = "center 28%";
const bathPos = "center 35%";

export const blogPosts: BlogPost[] = [
  {
    slug: "bursada-sevgiliyle-yalniz-kalinabilecek-yerler",
    path: "/blog/bursada-sevgiliyle-yalniz-kalinabilecek-yerler",
    title: "Bursa'da Sevgiliyle Yalnız Kalınacak Yerler",
    description:
      "Bursa'da sevgiliyle sakin ve özel bir gün için merkez apart, Tophane ve çarşı önerileri. Müsaitlik için Buluş Apart'ı arayın.",
    h1: "Bursa'da sevgiliyle yalnız kalınabilecek yerler nerelerdir?",
    excerpt:
      "Bursa merkezde sakin bir apart, Tophane manzarası ve çarşı yürüyüşüyle özel bir gün planlamak isteyen çiftler için pratik rehber.",
    publishedAt: BLOG_PUBLISHED_AT,
    updatedAt: BLOG_PUBLISHED_AT,
    images: [
      {
        src: "/images/oda-marmara-yatak-on.jpg",
        alt: "Buluş Apart Bursa günlük apart yatak alanı; sevgiliyle sakin kalış için düzenli oda",
        position: roomPos,
      },
      {
        src: "/images/oda-marmara-oturma-3.jpg",
        alt: "Osmangazi merkezde eşyalı Buluş Apart oturma köşesi; çiftler için sakin mola alanı",
        position: roomPos,
      },
      {
        src: "/images/oda-gokkusagi.jpg",
        alt: "Buluş Apart gökkuşağı tavanlı stüdyo oda; Bursa Heykel ve Altıparmak yakını özel kalış",
        position: roomPos,
      },
      {
        src: "/images/oda-marmara-yatak.jpg",
        alt: "Temiz çarşaflı Buluş Apart yatak odası; Bursa'da sevgiliyle yalnız kalınacak daire",
        position: roomPos,
      },
    ],
    answerLead: [
      "Bursa'da sevgiliyle yalnız kalmak isteyenler için en pratik seçenek, Osmangazi merkezde temiz ve eşyalı bir apart dairedir; böylece hem şehir gezisini hem de sakin bir mola alanını aynı günde birleştirirsiniz.",
      "Heykel, Altıparmak, Tophane, Kozahan ve Kapalıçarşı çevresi romantik yürüyüş için uygundur; kalış için Demirtaşpaşa'daki Buluş Apart gibi merkezi bir daire tercih edilir.",
      "Aşağıda yalnız kalmaya uygun ortamları, gezilecek sakin noktaları ve rezervasyonda nelere bakmanız gerektiğini adım adım özetliyoruz.",
    ],
    sections: [
      {
        heading: "Önce özel alan: merkezi eşyalı apart",
        paragraphs: [
          [
            "Çiftlerin en sık sorduğu şey “nerede yalnız kalırız” sorusudur. Bursa’da bu ihtiyaç çoğu zaman otel lobisi, kalabalık kafe veya gürültülü cadde yerine, kendi anahtarınızın olduğu sakin bir daireyle çözülür. Özel alan, günün temposunu sizin belirlemenizi sağlar: dışarıda kısa bir gezi, içeride sessiz bir mola.",
          ],
          [
            { href: "/bursa-apart-gunluk", text: "Günlük apart" },
            " bir gece veya birkaç gün için; daha kısa bir molada ",
            { href: "/bursa-apart-saatlik", text: "saatlik apart" },
            " seçenekleri, şehrin merkezinde temiz bir oda sunar. Her iki seçenekte de amaç aynıdır: kalabalıktan uzak, düzenli ve kullanıma hazır bir iç mekân.",
          ],
          [
            "Buluş Apart, Demirtaşpaşa, 2. Sabunevi Sk. No:6, 16220 Osmangazi/Bursa adresindedir. Heykel ve Altıparmak çevresine yakın konum, hem çarşıya çıkmayı hem de daireye kısa sürede dönmeyi kolaylaştırır. Daireler eşyalıdır; yatak, oturma alanı, temel mutfak eşyası, banyo ve ücretsiz Wi-Fi hazır bulunur. Jakuzili daire isteyenler bunu ilk mesajda belirtmelidir; müsaitlik ayrıca kontrol edilir.",
          ],
          [
            "Fiyat süreye ve kişi sayısına göre değişir; sitede sabit liste yoktur. Güncel müsaitlik ve net fiyat için ",
            phone,
            " numarayı arayın veya WhatsApp yazın. Online ödeme yoktur; daire telefonda ayrılır. Aynı gün giriş, daire boşsa sorulabilir.",
          ],
        ],
      },
      {
        heading: "Şehir içinde sakin ve romantik duraklar",
        paragraphs: [
          [
            "Apart dışında Bursa’nın merkezinde yalnız kalmaya uygun birkaç klasik rota vardır. Bunlar abartılı etkinlik veya pahalı sürpriz gerektirmez; yürüyüş, çay, manzara ve yavaş tempo odaklıdır. Ailece uygun ve sakin bir dil tercih ettiğimiz için önerilerimiz de aynı çizgidedir.",
          ],
          [
            "Planı “çok yer gezmek” üzerine kurmak yerine iki veya üç durak seçmek genelde daha iyi sonuç verir. Böylece yorgunluk birikmez, sohbet ve dinlenme için zaman kalır. Merkezde kaldığınızda duraklar arasında geçiş de daha kolaydır.",
          ],
        ],
      },
      {
        heading: "Tophane ve tarihi sur çevresi",
        level: 3,
        paragraphs: [
          [
            "Tophane, Bursa’da akşam saatlerinde sakin bir yürüyüş ve şehir manzarası için sık tercih edilir. Özellikle gün batımına yakın saatlerde atmosfer yumuşar. Kalabalık tur saatlerinden sonra daha rahat olur; hafta içi genellikle hafta sonuna göre daha sakin seyreder.",
          ],
          [
            "Tophane molası uzun olmak zorunda değildir. Kısa bir yürüyüş, birkaç fotoğraf ve sessiz bir bakış çoğu çift için yeterlidir. Buradan merkeze dönüp dairede dinlenmek, günü iki parçaya ayırır: dışarıda kısa gezi, içeride özel zaman. Hava soğuk veya yağmurluysa süreyi kısaltıp apartta devam etmek daha rahattır.",
          ],
        ],
      },
      {
        heading: "Kozahan ve Kapalıçarşı",
        level: 3,
        paragraphs: [
          [
            "Kozahan ve Kapalıçarşı, çay molası ve yavaş tempo için uygundur. Alışveriş şart değildir; avlu atmosferi, taş doku ve hanların ritmi başlı başına yeterlidir. Yoğun günlerde erken saatler daha sakin geçer. Öğle saatlerinde kalabalık artabilir; sabah veya erken akşam tercih edilebilir.",
          ],
          [
            "Çarşıdan sonra Osmangazi merkezdeki daireye dönüş kısadır. Valiz veya alışveriş torbası varsa merkeze yakın kalışın avantajı burada ortaya çıkar. Yorgunluk birikmeden özel alana dönmek, günün ikinci yarısını daha keyifli kılar.",
          ],
        ],
      },
      {
        heading: "Heykel ve Altıparmak aksı",
        level: 3,
        paragraphs: [
          [
            "Heykel çevresi ve Altıparmak, yeme içme ve kısa yürüyüş için merkez aksıdır. Cadde hareketli olabilir; daha sakin bir ara sokak veya üst kat isteyenler bunu rezervasyonda baştan söylemeli. ",
            { href: "/heykel-apart", text: "Heykel apart" },
            " arayanlar genellikle aynı ihtiyaçtan gelir: merkeze yakın, temiz ve eşyalı bir daire.",
          ],
          [
            "Akşam yemeği sonrası uzun mesafe istemeyen çiftler için bu aks pratiktir. Yemekten sonra daireye kısa sürede dönmek, geceyi sakin geçirmeyi kolaylaştırır. ",
            { href: "/altiparmak", text: "Altıparmak" },
            " ve ",
            { href: "/osmangazi", text: "Osmangazi" },
            " sayfalarından bölge konumunu da inceleyebilirsiniz.",
          ],
        ],
      },
      {
        heading: "Otogar üzerinden gelen çiftler için not",
        paragraphs: [
          [
            "Şehirler arası otobüs terminali (Otogar) üzerinden Bursa’ya gelen çiftler için merkezde kalmak, transfer sonrası dinlenmeyi kolaylaştırır. Uzun yolculuk sonrası hemen yoğun bir gezi programı yerine önce daireye yerleşmek çoğu zaman daha iyidir.",
          ],
          [
            "Otogar’dan merkeze ulaşım seçenekleri vardır; tam süreyi trafik ve saate göre planlamak gerekir. Daireyi önceden ayırtmak, özellikle hafta sonu ve bayram öncesi için faydalıdır. Gece geç saatte varışta hat 7/24 açık olduğu için müsaitlik sorulabilir.",
          ],
        ],
      },
      {
        heading: "Yalnız kalınacak yer seçerken nelere bakın?",
        paragraphs: [
          [
            "Adresin net olması, güncel fotoğraf görmeniz, kimlik kaydı ve giriş saatinin açık konuşulması önemlidir. “En ucuz” vaadi yerine temiz teslim, merkezi konum ve 7/24 ulaşılabilir hat daha güvenilir bir işarettir. Belirsiz ilanlar, yalnızca mesajla acele kapora isteyen teklifler risklidir.",
          ],
          [
            "Buluş Apart’ta hattımız 7/24 açıktır. Tarihinizi ve kişi sayınızı yazın; boş daireyi, güncel fotoğrafını ve net fiyatı telefon veya WhatsApp ile iletelim. İletişim için ",
            { href: "/iletisim", text: "iletişim sayfasını" },
            " da kullanabilirsiniz.",
          ],
          [
            "Daha uzun bir şehir tatili planlıyorsanız ",
            { href: "/bursa-apart-haftalik", text: "haftalık apart" },
            " seçeneğini sorun. Haftalık kalışta mutfak ve aynı adreste kalmak, her gün oda değiştirmekten daha rahat eder.",
          ],
        ],
      },
      {
        heading: "Örnek bir gün planı",
        paragraphs: [
          [
            "Öğleden sonra Kapalıçarşı veya Kozahan’da kısa bir yürüyüş, akşam üstü Tophane’de manzara, geceyi Osmangazi merkezdeki eşyalı dairede geçirmek birçok çift için dengeli bir gündür. Ertesi sabah Heykel veya Altıparmak çevresinde kahvaltı sonrası çıkış yapılabilir.",
          ],
          [
            "Bu plan esnetilebilir: yağmur varsa çarşı içi ve daire ağırlıklı gider; hava güzelse Tophane süresi uzatılabilir. Önemli olan, günü doldurmak değil; birlikte sakin zaman ayırmaktır.",
          ],
          [
            "Bu yazıyla birlikte ",
            { href: "/blog/sevgilimle-degisik-ne-yapabilirim-bursa", text: "Bursa’da sevgiliyle yapılacak değişik aktiviteler" },
            " rehberine ve ",
            { href: "/blog/gunluk-kiralik-daire-icin-ne-gerekli", text: "günlük kiralık daire için gerekli belgeler" },
            " yazısına da göz atabilirsiniz.",
          ],
        ],
      },
    ],
    faqs: [
      {
        question: "Bursa'da sevgiliyle kalmak için apart mı otel mi?",
        answer:
          "Özel ve sakin bir alan istiyorsanız eşyalı apart daire çoğu zaman daha rahat eder. Merkezi konum ve temiz teslim önemliyse Buluş Apart gibi Osmangazi’deki seçenekleri sorun.",
      },
      {
        question: "Aynı gün giriş olur mu?",
        answer:
          "Daire boşsa aynı gün giriş sorulabilir. Giriş saatini aradığınızda netleştiririz; yoğun günlerde erken sormanız yer ayırtmayı kolaylaştırır.",
      },
      {
        question: "Dairede neler hazır?",
        answer:
          "Yatak, oturma alanı, temel mutfak eşyası, banyo ve ücretsiz Wi-Fi standarttır. Kalacağınız dairenin güncel fotoğraflarını ayırtmadan önce WhatsApp’tan göndeririz.",
      },
      {
        question: "Fiyatı nereden öğrenebilirim?",
        answer:
          "Sitede sabit fiyat listesi yoktur. Süre ve kişi sayısı belli olunca net fiyatı telefonda söyleriz. 0541 131 23 53 veya WhatsApp yeterlidir.",
      },
    ],
    relatedSlugs: [
      "sevgilimle-degisik-ne-yapabilirim-bursa",
      "gunluk-kiralik-daire-icin-ne-gerekli",
      "apart-ve-otel-arasindaki-fark-nedir",
    ],
    ctaTitle: "Merkezde sakin bir daire için yazın",
    ctaText:
      "Tarihinizi ve kişi sayınızı iletin. Osmangazi’de müsait eşyalı daireyi ve net fiyatı hemen söyleyelim.",
  },
  {
    slug: "sevgilimle-degisik-ne-yapabilirim-bursa",
    path: "/blog/sevgilimle-degisik-ne-yapabilirim-bursa",
    title: "Sevgilimle Değişik Ne Yapabilirim? Bursa",
    description:
      "Bursa'da sevgiliyle yapılacak sakin ve farklı tarih fikirleri: Tophane, Kozahan, çarşı ve merkez apart molası. Müsaitlik için arayın.",
    h1: "Sevgilimle değişik ne yapabilirim? Bursa odaklı fikirler",
    excerpt:
      "Bursa’da sıradan restoran turundan sıkılan çiftler için yürüyüş, tarihi çarşı, manzara ve merkezi apart molası içeren pratik tarih fikirleri.",
    publishedAt: BLOG_PUBLISHED_AT,
    updatedAt: BLOG_PUBLISHED_AT,
    images: [
      {
        src: "/images/oda-marmara-oturma-tv.jpg",
        alt: "Buluş Apart oturma alanı ve TV köşesi; Bursa'da sevgiliyle sakin tarih molası",
        position: roomPos,
      },
      {
        src: "/images/oda-marmara-yatak-koltuk.jpg",
        alt: "Bursa günlük kiralık dairede yatak ve sarı koltuk; Osmangazi merkezde çift kalışı",
        position: roomPos,
      },
      {
        src: "/images/oda-marmara-genel-2.jpg",
        alt: "Buluş Apart eşyalı genel oda görünümü; Tophane ve çarşı sonrası dinlenme alanı",
        position: roomPos,
      },
      {
        src: "/images/banyo.jpg",
        alt: "Buluş Apart modern banyo; Bursa merkez apartta temiz ve kullanıma hazır duş",
        position: bathPos,
      },
    ],
    answerLead: [
      "Bursa’da sevgiliyle değişik bir gün için pahalı sürprizler şart değildir; Tophane manzarası, Kozahan çayı, Kapalıçarşı yürüyüşü ve merkezde sakin bir apart molası çoğu çifte yeter.",
      "Osmangazi ve Altıparmak aksında kısa bir şehir turu sonrası eşyalı dairede dinlenmek, günü hem dışarıda hem içeride dengeler.",
      "Aşağıda ailece uygun, sakin ve uygulanabilir tarih fikirlerini; ardından rezervasyon ve tempo önerilerini bulacaksınız.",
    ],
    sections: [
      {
        heading: "Neden “değişik” plan merkezden başlamalı?",
        paragraphs: [
          [
            "Birçok çift “değişik bir şey yapalım” dediğinde aklına uzak ve yorucu programlar gelir. Bursa’da ise fark çoğu zaman mekânın uzaklığında değil, tempodadır. Merkezde kaldığınızda Tophane, çarşı, Heykel ve Altıparmak arasında kısa geçişlerle günü doldurabilirsiniz.",
          ],
          [
            "Merkezi bir apart, günün “üs” noktası olur. Sabah çıkış, öğleden sonra dönüş, akşam yeniden kısa bir yürüyüş… Bu esneklik otel lobisine bağlı kalmadan kendi ritminizi kurmanızı sağlar. ",
            { href: "/bursa-apart-gunluk", text: "Günlük kiralık daire" },
            " veya kısa molada ",
            { href: "/bursa-apart-saatlik", text: "saatlik apart" },
            " bu yüzden sık tercih edilir.",
          ],
        ],
      },
      {
        heading: "1. Tarihi çarşı + yavaş tempo",
        paragraphs: [
          [
            "Kapalıçarşı ve Kozahan, “ne yapalım” sıkışmasında güvenli bir başlangıçtır. Hedef alışveriş değil; avluda oturmak, çay içmek ve şehrin ritmini izlemektir. Yoğun saatlerden kaçınmak için sabah veya erken akşam daha keyifli olur.",
          ],
          [
            "Hanların iç avluları, dar geçitler ve esnaf tezgâhları yürüyüşe doğal bir ritim verir. Alışveriş yapmasanız bile atmosfer değişik bir gün hissi yaratır. Yanınıza hafif giyinmek ve rahat ayakkabı seçmek yeterlidir.",
          ],
          [
            "Tur bitince merkeze yakın bir daireye dönmek, valiz taşımadan dinlenmeyi sağlar. ",
            { href: "/osmangazi", text: "Osmangazi apart" },
            " seçenekleri bu rota için uygundur. Çarşı molası sonrası dairede kısa bir çay molası, günün ikinci yarısını açar.",
          ],
        ],
      },
      {
        heading: "2. Tophane’de manzara molası",
        paragraphs: [
          [
            "Tophane, Bursa’da sakin bir romantik duraktır. Kısa bir yürüyüş, fotoğraf ve şehir silueti yeterlidir. Hava soğuksa süreyi kısa tutup merkezdeki daireye dönmek daha rahattır. Gün batımına yakın saatler özellikle tercih edilir.",
          ],
          [
            "Tophane’yi “uzun bir program” gibi değil, günün vurgusu gibi düşünün. On beş–kırk dakikalık bir mola bile sohbet için yer açar. Gece geç saatte dışarıda uzun kalmak istemeyen çiftler için daire rezervasyonu günü tamamlar.",
          ],
          [
            "Müsaitlik için ",
            phone,
            " hattını arayın veya WhatsApp yazın. Net fiyat süreye göre telefonda söylenir.",
          ],
        ],
      },
      {
        heading: "3. Heykel ve Altıparmak’ta yeme-içme aksı",
        paragraphs: [
          [
            "Heykel çevresi ile Altıparmak, yürüme mesafesinde seçenek sunar. Menü yarışı yerine sakin bir masa ve iyi bir sohbet daha anlamlıdır. Cadde gürültüsünden kaçınmak isterseniz ara sokak veya daha erken saat tercih edin.",
          ],
          [
            "Yemek sonrası uzun yol istemiyorsanız merkeze yakın kalış avantajlıdır. ",
            { href: "/altiparmak", text: "Altıparmak apart" },
            " ve ",
            { href: "/heykel-apart", text: "Heykel apart" },
            " sayfalarından bölge konumunu inceleyebilirsiniz. Kalacağınız dairenin sokağını rezervasyonda netleştiririz.",
          ],
          [
            "Tatlı veya kahve molasını da aynı aksa sığdırabilirsiniz. Önemli olan zincirleme mekân listesi değil; bir veya iki durakta kaliteli zaman geçirmektir.",
          ],
        ],
      },
      {
        heading: "4. Merkezde özel apart molası",
        paragraphs: [
          [
            "Değişik bir planın en sade parçası, kalabalktan uzak kendi alanınızdır. Film izlemek, sohbet etmek veya sadece dinlenmek için eşyalı bir daire çoğu zaman en “farklı” seçenektir; çünkü tempo size aittir.",
          ],
          [
            "Buluş Apart daireleri eşyalıdır ve temiz teslim edilir. Yatak, oturma alanı, temel mutfak ve banyo hazırdır; ücretsiz Wi-Fi standarttır. Jakuzili daire isteyenler bunu baştan yazmalıdır. Fiyatı sitede listelemiyoruz; süre belli olunca telefonda söyleriz.",
          ],
          [
            "Adresimiz Demirtaşpaşa, 2. Sabunevi Sk. No:6, 16220 Osmangazi/Bursa’dır. Detaylı iletişim için ",
            { href: "/iletisim", text: "iletişim sayfasına" },
            " bakabilirsiniz.",
          ],
        ],
      },
      {
        heading: "5. Şehir dışından gelenler için yarım günlük rota",
        paragraphs: [
          [
            "Otogar (şehirler arası otobüs terminali) üzerinden gelen çiftler için öneri: merkeze yerleş, kısa bir çarşı veya Tophane turu yap, akşamı dairede geçir. Uzun mesafe sonrası abartılı program yerine dinlenmeli tempo daha iyi sonuç verir.",
          ],
          [
            "Aynı gün giriş için müsaitlik sorulabilir. Yoğun günlerde erken yazmanız yer ayırtmayı kolaylaştırır. Valizle dolaşmamak için önce daireyi netleştirmek, sonra gezmek daha pratiktir.",
          ],
          [
            "Bir geceden uzun kalacaksanız ",
            { href: "/bursa-apart-haftalik", text: "haftalık apart" },
            " seçeneğini de sorun. Birkaç gün aynı adreste kalmak, her sabah plan kurmayı kolaylaştırır.",
          ],
        ],
      },
      {
        heading: "Kaçınılması gerekenler",
        paragraphs: [
          [
            "Çok fazla mekânı aynı güne sığdırmak, trafik ve yorgunluk yüzünden keyfi düşürür. Ayrıca adresi belirsiz, fotoğrafı eski veya yalnızca mesajla “kapora at” diyen ilanlara temkinli yaklaşın. Net adres, güncel fotoğraf ve kimlik süreci olan yerleri tercih edin.",
          ],
          [
            "Hava durumunu da hesaba katın. Yağmurlu günde açık alan programını zorlamak yerine çarşı içi ve daire ağırlıklı plan daha keyifli olur. Esnek bir B planı, sürprizleri yumuşatır.",
          ],
          [
            "Daha fazla konum önerisi için ",
            {
              href: "/blog/bursada-sevgiliyle-yalniz-kalinabilecek-yerler",
              text: "sevgiliyle yalnız kalınabilecek yerler",
            },
            " yazısına bakın. Kiralama terimleri için ",
            { href: "/blog/gunluk-ev-kiralamaya-ne-denir", text: "günlük ev kiralamaya ne denir" },
            " rehberi faydalı olur.",
          ],
        ],
      },
      {
        heading: "Küçük bütçeyle değişik gün: pratik ipuçları",
        paragraphs: [
          [
            "Değişik bir gün pahalı olmak zorunda değildir. Bir çay molası, kısa bir yürüyüş ve temiz bir daire çoğu zaman yeterlidir. Bütçeyi mekân sayısına değil, tempo kalitesine ayırın.",
          ],
          [
            "Öğle saatlerinde yoğun mekânlardan kaçının; erken veya geç saatler hem daha sakin hem daha uygun olabilir. Dışarıda az, içeride kaliteli zaman geçirmek birçok çift için daha unutulur.",
          ],
          [
            "Telefon veya WhatsApp ile müsaitliği önceden sormak, günü “yer var mı” stresiyle geçirmemenizi sağlar. Özellikle hafta sonu ve tatil öncesi bu adım fark eder.",
          ],
        ],
      },
      {
        heading: "Birlikte tempo seçmek",
        paragraphs: [
          [
            "Değişik bir günün sırrı çoğu zaman sürprizin büyüklüğünde değil, tempo uyumundadır. Biri uzun yürüyüş isterken diğeri erken dinlenmek isteyebilir. Merkezde eşyalı bir daire, bu farkı yumuşatır: dışarıda ortak bir rota, içeride herkesin ritmine uygun mola.",
          ],
          [
            "Sabah çarşı, öğleden sonra Tophane, akşam daire gibi üç parçalı bir iskelet çoğu çifte yeter. Parçaları uzatıp kısaltmak serbesttir. Önemli olan günü yarışa çevirmemektir.",
          ],
          [
            "Planı telefonda daireyle netleştirdikten sonra WhatsApp’tan fotoğraf istemeyi unutmayın. Görsel teyit, beklentiyi hizalar ve “acaba nasıl bir yer” gerilimini azaltır.",
          ],
        ],
      },
    ],
    faqs: [
      {
        question: "Bursa'da ücretsiz romantik aktivite var mı?",
        answer:
          "Tophane yürüyüşü, Kozahan ve Kapalıçarşı çevresinde yavaş tempo gibi seçenekler bütçeyi zorlamadan yapılabilir. Çay ve ulaşım dışında büyük harcama şart değildir.",
      },
      {
        question: "Yağmurlu günde ne yapılır?",
        answer:
          "Çarşı ve han içi yürüyüş, ardından merkezde eşyalı dairede dinlenme iyi bir plandır. Saatlik veya günlük apart müsaitliğini telefonla sorun.",
      },
      {
        question: "Çift kalış için hangi süre uygun?",
        answer:
          "Kısa mola için saatlik, geceyi geçirmek için günlük tarife daha doğrudur. Emin değilseniz saatinizi söyleyin, uygun olanı önerelim.",
      },
      {
        question: "Rezervasyon nasıl yapılır?",
        answer:
          "Yalnızca telefon ve WhatsApp ile. Online ödeme yoktur. Tarih ve kişi sayısı netleşince daireyi ayırırız.",
      },
    ],
    relatedSlugs: [
      "bursada-sevgiliyle-yalniz-kalinabilecek-yerler",
      "gunluk-ev-kiralamaya-ne-denir",
    ],
    ctaTitle: "Bursa’da sakin bir tarih için daire sorun",
    ctaText:
      "Planınızı ve saatinizi yazın. Merkezde temiz, eşyalı daireyi ve net fiyatı iletelim.",
  },
  {
    slug: "gunluk-apartlar-yasal-mi",
    path: "/blog/gunluk-apartlar-yasal-mi",
    title: "Günlük Apartlar Yasal mı? 7464 Sayılı Kanun",
    description:
      "Günlük apartlar yasal mı? 7464 sayılı kanun, turizm amaçlı kiralama izin belgesi ve kat malikleri oy birliği hakkında nötr özet.",
    h1: "Günlük apartlar yasal mı?",
    excerpt:
      "7464 sayılı Kanun çerçevesinde kısa süreli konut kiralamalarının izin belgesi ve kat malikleri kararına bağlandığını nötr bir dille özetleyen rehber.",
    publishedAt: BLOG_PUBLISHED_AT,
    updatedAt: BLOG_PUBLISHED_AT,
    images: [
      {
        src: "/images/oda-marmara-genel-1.jpg",
        alt: "Buluş Apart Osmangazi eşyalı daire genel görünüm; Bursa günlük apart örneği",
        position: roomPos,
      },
      {
        src: "/images/oda-marmara-genel-3.jpg",
        alt: "Bursa merkez günlük kiralık daire oturma ve yatak düzeni; Buluş Apart oda",
        position: roomPos,
      },
      {
        src: "/images/oda-marmara-genel-4.jpg",
        alt: "Eşyalı Buluş Apart stüdyo oda; günlük apart konaklamasında hazır mobilya düzeni",
        position: roomPos,
      },
    ],
    answerLead: [
      "Günlük apartlar Türkiye’de yasak değildir; ancak konutların turizm amaçlı ve kısa süreli kiralanması 7464 sayılı Kanun ile kurallara bağlanmıştır.",
      "Kanuna göre, en fazla yüz gün süreli turizm amaçlı kiralamalarda sözleşme yapılmadan önce Kültür ve Turizm Bakanlığından izin belgesi alınması gerekir; birden fazla bağımsız bölümlü binalarda kat maliklerinin oy birliğiyle alınan karar da aranır.",
      "Bu yazı bilgilendirme amaçlıdır, hukuki tavsiye değildir; güncel yükümlülükler için resmi kaynaklara ve gerektiğinde uzmana bakılmalıdır.",
    ],
    sections: [
      {
        heading: "7464 sayılı Kanun neyi düzenler?",
        paragraphs: [
          [
            "7464 sayılı “Konutların Turizm Amaçlı Kiralanmasına İlişkin Kanun”, konutların gerçek ve tüzel kişilere turizm amaçlı kiralanmasının usul ve esaslarını belirler. Resmî Gazete’de 2 Kasım 2023’te yayımlanmış; izin belgesine ilişkin temel hükümler 1 Ocak 2024 itibarıyla uygulamaya girmiştir.",
          ],
          [
            "Kanunun kapsamı, konutların kullanıcıya en fazla yüz gün süreyle kiralanmasını “turizm amaçlı kiralama” olarak tanımlar. Tek seferde yüz günden fazla yapılan kiralamalar bu Kanunun kapsamı dışındadır. Yani her uzun dönem kira sözleşmesi otomatik olarak bu kanunun konusu değildir.",
          ],
          [
            "Halk dilindeki “günlük apart” ifadesi ile kanundaki “turizm amaçlı kiralama” birebir eş anlamlı olmayabilir; yine de kısa süreli konut kiralamalarını araştıranların bu çerçeveyi bilmesi faydalıdır. Terimler için ",
            { href: "/blog/gunluk-ev-kiralamaya-ne-denir", text: "günlük ev kiralamaya ne denir" },
            " yazısına da bakabilirsiniz.",
          ],
        ],
      },
      {
        heading: "İzin belgesi zorunluluğu",
        paragraphs: [
          [
            "Kanuna göre konutların turizm amaçlı kiralanabilmesi için, kiralama sözleşmesi yapılmadan önce izin belgesi alınması zorunludur. İzin belgesi vermeye Kültür ve Turizm Bakanlığı yetkilidir; Bakanlık bu yetkisini valilik aracılığıyla da kullanabilir.",
          ],
          [
            "Başvurular e-Devlet üzerinden yürütülür. Vatandaşlar için “Turizm Amaçlı Konut İzin Belgesi” hizmeti e-Devlet’te yer alır. Bakanlıkça nitelikleri belirlenen plaketin, turizm amaçlı kiralama yapılan konutun girişine asılması da kanunda öngörülmüştür.",
          ],
          [
            "İzin belgesi ücretleri Bakanlıkça belirlenir. Başvuru belgelerinin ayrıntıları yönetmelik ve Bakanlık kılavuzlarında listelenir; kimlik, tapu kaydı ve ilgili karar örnekleri gibi unsurlar sık anılır. Güncel liste için resmi başvuru sayfasına bakılmalıdır.",
          ],
          [
            "Bu metin, Buluş Apart’ın veya herhangi bir işletmenin izin belgesine sahip olduğunu iddia etmez. Belge durumu işletmeden işletmeye değişir; kiracılar rezervasyon öncesi adres, kimlik süreci ve güvenilir iletişim gibi pratik unsurlara bakmalıdır.",
          ],
        ],
      },
      {
        heading: "Kat malikleri oy birliği",
        paragraphs: [
          [
            "İzin belgesi başvurularında, turizm amaçlı kiralama faaliyetinin uygun görüldüğüne ilişkin olarak bağımsız bölümün bulunduğu binadaki kat maliklerinin oy birliğiyle aldığı kararın ibrazı zorunludur. Konut sitelerinde bu kural, kiralama yapılan konutun bulunduğu bina için aranır; izin belgesi örneğinin site yönetimine iletilmesi de kanunda yer alır.",
          ],
          [
            "Aynı kiraya veren adına aynı binada izin belgesi düzenlenebilecek bağımsız bölüm sayısı için kanunda ayrıca sınırlar vardır. Belirli eşikleri aşan başvurularda işyeri açma ve çalışma ruhsatı gibi ek belgeler istenebilir. Detaylar mevzuat metninde ve Bakanlık başvuru kılavuzunda yer alır.",
          ],
          [
            "Bu kurallar kiraya verenin yükümlülüğüdür. Kiracı olarak “oy birliği belgesini cebinizde taşımanız” beklenmez; ancak güvenilir bir işletmeyle çalışmak, net adres ve şeffaf süreç istemek her zaman doğrudur.",
          ],
        ],
      },
      {
        heading: "100 gün sınırı ne anlama gelir?",
        paragraphs: [
          [
            "Kanundaki “en fazla yüz gün” ifadesi, turizm amaçlı kiralama tanımının süresini işaret eder. Tek seferde yüz günden fazla yapılan kiralamalar bu Kanunun kapsamı dışındadır. Bu, uzun dönem kiralamaların tamamen kuralsız olduğu anlamına gelmez; yalnızca 7464’ün kapsam sınırını belirtir.",
          ],
          [
            "Pratikte günlük, haftalık veya birkaç haftalık kalışlar kısa süreli konaklama arayanların dilinde “günlük apart” diye geçer. Süre uzadıkça işletmeler farklı tarife ve koşullar uygulayabilir. Bursa’da ",
            { href: "/bursa-apart-haftalik", text: "haftalık" },
            " veya ",
            { href: "/bursa-apart-aylik", text: "aylık" },
            " seçenekleri ayrıca sorulabilir.",
          ],
        ],
      },
      {
        heading: "Kiracı olarak nelere dikkat edilmeli?",
        paragraphs: [
          [
            "Yasal çerçeve kiraya verenin yükümlülüğünü düzenler; kiracı açısından pratikte net adres, güncel fotoğraf, telefonla doğrulanabilir iletişim ve girişte kimlik kaydı önemlidir. Belirsiz ilanlar, yalnızca kapora isteyen ve adresi son anda veren teklifler risklidir.",
          ],
          [
            "Bursa’da kısa süreli konaklama arıyorsanız ",
            { href: "/bursa-apart-gunluk", text: "günlük apart" },
            " sayfamızdan daire tipimizi inceleyebilir, müsaitlik için ",
            phone,
            " numarayı veya WhatsApp’ı kullanabilirsiniz. Adresimiz Demirtaşpaşa, 2. Sabunevi Sk. No:6, Osmangazi/Bursa’dır.",
          ],
          [
            "Girişte kimlik bilgisi alınır; kurallar daire ayrılmadan önce kısaca anlatılır. Online ödeme ve site üzerinden rezervasyon yoktur. İletişim bilgileri ",
            { href: "/iletisim", text: "iletişim sayfasındadır" },
            ".",
          ],
        ],
      },
      {
        heading: "Resmi kaynaklar ve uyarı",
        paragraphs: [
          [
            "Güncel metin için mevzuat.gov.tr üzerindeki 7464 sayılı Kanun metnine, uygulama yönetmeliğine ve Kültür ve Turizm Bakanlığı / e-Devlet başvuru sayfalarına bakın. Kurallar zamanla güncellenebilir; bu yüzden karar vermeden önce resmi kaynağı kontrol etmek en doğrusudur.",
          ],
          [
            "Bu içerik hukuki danışmanlık değildir. İşletmeniz veya kişisel durumunuz için yükümlülükleri bir avukata veya yetkili kuruma danışarak netleştirin. Genel bilgilendirme, özel durumu çözmez.",
          ],
          [
            "İlgili okumalar: ",
            {
              href: "/blog/gunluk-kiralik-daire-icin-ne-gerekli",
              text: "günlük kiralık daire için ne gerekli",
            },
            " ve yukarıda bağlantısı verilen terimler yazısı.",
          ],
        ],
      },
      {
        heading: "Bursa’da kısa süreli konaklama arayanlar için pratik özet",
        paragraphs: [
          [
            "Yasal çerçeveyi bilmek faydalıdır; günlük hayatta ise net adres, temiz teslim ve ulaşılabilir iletişim çoğu kiracı için asıl karar kriteridir. Osmangazi merkezde Heykel, Altıparmak ve çarşı çevresine yakın kalmak isteyenler için Buluş Apart bu pratik ihtiyaca yanıt verir.",
          ],
          [
            "Süre kısa da olsa uzun da olsa aynı hat geçerlidir. Saatlik, günlük, haftalık veya aylık tercihinizi yazın; müsait daireyi ve net fiyatı birlikte netleştirelim. Bu, yasal özetten bağımsız olarak konaklama planınızı somutlaştırır.",
          ],
        ],
      },
      {
        heading: "Sık karıştırılan noktalar",
        paragraphs: [
          [
            "“Yasal mı?” sorusu bazen “herkes belgesiz mi çalışıyor?” endişesine dönüşür. Doğru yaklaşım, genel yasağı varsaymak değil; kısa süreli turizm amaçlı kiralamaların izin belgesi ve ilgili şartlara bağlandığını bilmektir. Detaylar işletmeye ve konut tipine göre değişir.",
          ],
          [
            "Kiracı olarak sizden beklenen, kimlik ve dürüst kalış bilgisidir. İşletmeden beklenen ise şeffaf iletişim ve temiz teslimdir. Bu pratik denge, hukuki özetten bağımsız olarak güvenli bir konaklama deneyiminin temelidir.",
          ],
          [
            "Bursa Osmangazi’de Heykel veya Altıparmak çevresinde kalmayı planlıyorsanız önce müsaitliği sorun, sonra gezi rotanızı kurun. Böylece yasal çerçeveyi bilmekle günlük planı ayırmak kolaylaşır.",
          ],
        ],
      },
    ],
    faqs: [
      {
        question: "Günlük kiralık daire tamamen yasak mı?",
        answer:
          "Hayır. Kısa süreli turizm amaçlı konut kiralamaları 7464 sayılı Kanun ile izin belgesi ve ilgili şartlara bağlanmıştır; yasak değildir.",
      },
      {
        question: "İzin belgesini kim alır?",
        answer:
          "Kanuna göre izin belgesini alma yükümlülüğü kiraya verenededir. Başvurular e-Devlet üzerinden yapılır.",
      },
      {
        question: "100 günden uzun kiralama bu kanuna mı girer?",
        answer:
          "Tek seferde yüz günden fazla süreli kiralamalar 7464 sayılı Kanunun kapsamı dışındadır. Yine de diğer mevzuat yükümlülükleri ayrıca değerlendirilmelidir.",
      },
      {
        question: "Bu yazı hukuki tavsiye midir?",
        answer:
          "Hayır. Genel bilgilendirmedir. Karar vermeden önce resmi metinlere ve gerektiğinde uzmana başvurun.",
      },
    ],
    relatedSlugs: [
      "gunluk-ev-kiralamaya-ne-denir",
      "gunluk-kiralik-daire-icin-ne-gerekli",
      "bulus-apart-fiyatlari-ne-kadar",
    ],
    ctaTitle: "Bursa’da günlük konaklama için sorun",
    ctaText:
      "Tarih ve kişi sayınızı yazın. Osmangazi merkezde müsait daireyi ve net fiyatı telefon veya WhatsApp ile söyleyelim.",
  },
  {
    slug: "gunluk-ev-kiralamaya-ne-denir",
    path: "/blog/gunluk-ev-kiralamaya-ne-denir",
    title: "Günlük Ev Kiralamaya Ne Denir?",
    description:
      "Günlük ev kiralamaya ne denir? Günlük apart, short-term rental ve turizm amaçlı kiralama terimlerini sade dille açıklıyoruz.",
    h1: "Günlük ev kiralamaya ne denir?",
    excerpt:
      "Günlük kiralık daire, günlük apart ve turizm amaçlı kısa süreli kiralama gibi terimlerin ne anlama geldiğini ve Bursa’da nasıl kullanıldığını anlatan rehber.",
    publishedAt: BLOG_PUBLISHED_AT,
    updatedAt: BLOG_PUBLISHED_AT,
    images: [
      {
        src: "/images/oda-marmara-oturma-1.jpg",
        alt: "Bursa günlük apart oturma alanı; Buluş Apart eşyalı kiralık daire örneği",
        position: roomPos,
      },
      {
        src: "/images/oda-marmara-genel-2.jpg",
        alt: "Günlük kiralık daire genel görünüm; Osmangazi merkezde mobilyalı Buluş Apart",
        position: roomPos,
      },
      {
        src: "/images/oda-marmara-yatak-on.jpg",
        alt: "Günlük ev kiralama için hazır yatak alanı; Bursa apart temiz oda",
        position: roomPos,
      },
      {
        src: "/images/banyo.jpg",
        alt: "Günlük apart banyo detayı; Buluş Apart cam kabinli duş ve lavabo",
        position: bathPos,
      },
    ],
    answerLead: [
      "Günlük ev kiralamaya günlük dilde çoğu zaman “günlük apart”, “günlük kiralık daire” veya “kısa süreli kiralık ev” denir.",
      "Mevzuatta bu tür kısa süreli konut kiralamaları, şartları sağlandığında “turizm amaçlı kiralama” kapsamında ele alınabilir; halk arasında apart otel tarzı konaklama ile de karıştırılır.",
      "Aşağıda terimleri, süre seçeneklerini ve Bursa’da arama yaparken nelere bakılacağını özetliyoruz.",
    ],
    sections: [
      {
        heading: "Yaygın isimler",
        paragraphs: [
          [
            "Türkiye’de arama motorlarında ve günlük konuşmada şu ifadeler sık geçer: günlük kiralık daire, günlük apart, günlük kiralık ev, saatlik apart, haftalık daire, aylık eşyalı daire. Hepsi “kısa veya orta süreli, mobilyalı konaklama” ihtiyacını işaret eder. Kelime seçimi kişiden kişiye değişir; aranan şey çoğu zaman aynıdır.",
          ],
          [
            "İngilizce kaynaklarda short-term rental veya vacation rental denir. Otelle farkı, genellikle bağımsız daire düzeni, mutfak kullanımı ve daha ev benzeri bir düzendir. Yine de işletmeden işletmeye hizmet seviyesi değişir; bazı yerler resepsiyonlu apart otel gibi, bazıları bağımsız daire gibi çalışır.",
          ],
          [
            "Bursa özelinde “Osmangazi günlük apart”, “Heykel apart”, “Altıparmak kiralık daire” gibi bölgesel aramalar da aynı ihtiyaç ailesine girer. Konum kelimesi, süreyi değil mahalleyi vurgular.",
          ],
        ],
      },
      {
        heading: "Günlük apart ile otel farkı",
        paragraphs: [
          [
            "Otel odasında resepsiyon ve kat hizmeti ön plandadır. Günlük apartta ise yatak, oturma alanı, temel mutfak ve banyo aynı dairede sunulur. Kahvaltı alışkanlığı, çay demleme veya kısa süreli ev düzeni isteyenler için apart daha uygundur.",
          ],
          [
            { href: "/bursa-apart-gunluk", text: "Bursa günlük apart" },
            " arayanlar çoğunlukla bu ev konforunu ister. Temizlik, Wi-Fi ve merkezi konum da sık sorulan başlıklardır. Buluş Apart’ta daireler eşyalıdır; ücretsiz Wi-Fi standarttır. Online rezervasyon yoktur; müsaitlik telefon ve WhatsApp ile netleşir.",
          ],
          [
            "Fiyat karşılaştırmasında yalnızca gece ücretine bakmak yetmez. Konum, daire tipi, kişi sayısı ve giriş saati sonucu değiştirir. Bizde net fiyat ",
            phone,
            " hattından süre belli olunca söylenir.",
          ],
        ],
      },
      {
        heading: "Süreye göre isimler",
        paragraphs: [
          [
            "Saatlik: birkaç saatlik dinlenme veya mola. Bütün gece tutmadan kısa süre için tercih edilir. ",
            { href: "/bursa-apart-saatlik", text: "Saatlik apart" },
            " sayfamız bu ihtiyaca yöneliktir.",
          ],
          [
            "Günlük: bir gece veya birkaç gece. En sık kullanılan ifadedir. İş görüşmesi, aile ziyareti veya kısa şehir molasında öne çıkar.",
          ],
          [
            "Haftalık: birkaç gün ile iki hafta arası. ",
            { href: "/bursa-apart-haftalik", text: "Haftalık apart" },
            " mutfaklı yaşam için sorulur. Her gece oda değiştirmek istemeyenler için uygundur.",
          ],
          [
            "Aylık: eşya taşımadan daha uzun kalış. ",
            { href: "/bursa-apart-aylik", text: "Aylık apart" },
            " koşulları telefonda konuşulur; depozito ve fatura gibi başlıklar süreye göre değişebilir.",
          ],
        ],
      },
      {
        heading: "Bursa’da arama nasıl yapılır?",
        paragraphs: [
          [
            "Osmangazi, Altıparmak, Heykel ve çarşı çevresi merkez konaklama için sık aranır. “Bursa günlük kiralık daire”, “Osmangazi apart”, “Heykel apart” gibi aramalar aynı ihtiyacı farklı kelimelerle ifade eder. Tophane, Kozahan ve Kapalıçarşı’ya yakın kalmak isteyenler de genellikle Osmangazi merkezini hedefler.",
          ],
          [
            "İlan bakarken net adres, güncel fotoğraf, telefonla dönüş ve girişte kimlik süreci olup olmadığına bakın. Fiyatı sitede görmemek tek başına sorun değildir; birçok işletme güncel rakamı telefonda söyler. Adresi son ana bırakan veya yalnızca kapora isteyen tekliflerde temkinli olun.",
          ],
          [
            "Konum için ",
            { href: "/osmangazi", text: "Osmangazi" },
            ", ",
            { href: "/altiparmak", text: "Altıparmak" },
            " ve ",
            { href: "/iletisim", text: "iletişim" },
            " sayfalarına bakabilirsiniz. Adres: Demirtaşpaşa, 2. Sabunevi Sk. No:6, 16220 Osmangazi/Bursa.",
          ],
          [
            "Otogar (şehirler arası otobüs terminali) üzerinden gelenler için merkezde kalış, transfer sonrası dinlenmeyi kolaylaştırır. Önce daireyi ayırtıp sonra gezmek, valizle dolaşmamayı sağlar.",
          ],
        ],
      },
      {
        heading: "Yasal isimlendirme notu",
        paragraphs: [
          [
            "Halk dilindeki “günlük apart” ifadesi ile kanundaki “turizm amaçlı kiralama” aynı cümlede geçebilir ama birebir eş anlamlı değildir. Kısa süreli konut kiralamalarının izin belgesi gibi şartlara bağlandığı 7464 sayılı Kanun çerçevesini ",
            { href: "/blog/gunluk-apartlar-yasal-mi", text: "günlük apartlar yasal mı" },
            " yazısında özetledik.",
          ],
          [
            "Kiracı tarafında pratik kontrol listesi için ",
            {
              href: "/blog/gunluk-kiralik-daire-icin-ne-gerekli",
              text: "günlük kiralık daire için ne gerekli",
            },
            " rehberine bakın. Orada kimlik, rezervasyon adımları ve güvenlik kontrolleri yer alır.",
          ],
          [
            "Özetle: aradığınız şey kısa süreli eşyalı konaklamaysa “günlük apart” demeniz yeterlidir. İşletmeyle konuşurken süreyi (saatlik, günlük, haftalık, aylık) netleştirmek, doğru tarife ve daire tipini bulmanızı kolaylaştırır.",
          ],
        ],
      },
      {
        heading: "Hangi kelimeyle ararsanız arayın: aynı kontrol listesi",
        paragraphs: [
          [
            "İster “günlük ev”, ister “kısa süreli kiralık daire”, ister “Bursa apart” yazın; kontrol listesi değişmez: net adres, güncel fotoğraf, telefonla dönüş, kimlik süreci ve açık fiyat konuşması. Bu dört-beş madde, isim karmaşasını pratikte çözer.",
          ],
          [
            "Buluş Apart’ta süreç basittir. Tarih ve kişi sayısını yazarsınız; müsait daireyi ve net fiyatı söyleriz. Heykel, Altıparmak, Tophane veya çarşı çevresi tercihiniz varsa bunu da ekleyin; konuma göre öneri kolaylaşır.",
          ],
          [
            "Şehirler arası otobüs terminali (Otogar) üzerinden geliyorsanız varış saatini paylaşmak, giriş planını netleştirir. Gece varışlarda da hat açık olduğu için yazmanız yeterlidir.",
          ],
        ],
      },
      {
        heading: "Arama motorunda doğru kelimeyi seçmek",
        paragraphs: [
          [
            "Bazı kullanıcılar “günlük ev”, bazıları “apart daire”, bazıları “kısa süreli kiralık” yazar. Sonuçlar farklı görünse de filtre aynı kalmalıdır: temiz fotoğraf, net adres, telefonla dönüş. Kelime oyunu değil, doğrulama süreci karar verir.",
          ],
          [
            "Bursa’da “merkez”, “Osmangazi”, “Heykel”, “Altıparmak” eklemek sonuçları konum olarak daraltır. Tophane, Kozahan veya Kapalıçarşı’ya yakın kalmak istiyorsanız bunu mesajda açıkça yazın; işletme müsait daireyi buna göre önerir.",
          ],
          [
            "Fiyatı sitede görmediğiniz için vazgeçmeyin. Birçok yerel işletme güncel rakamı telefonda söyler. Önemli olan, rakamı süre ve kişi sayısıyla birlikte duymak ve yazılı teyit almaktır.",
          ],
          [
            "Özet cümle: aradığınız hizmet kısa süreli eşyalı konaklamaysa “günlük apart” veya “günlük kiralık daire” demeniz yeter; ardından süre, kişi sayısı ve mahalle tercihini netleştirin. Bu üç bilgi, doğru tarife ve doğru daire tipine giden en kısa yoldur. Müsaitlik için 0541 131 23 53 veya WhatsApp yeterli; Demirtaşpaşa adresimizi girişten önce teyit ederiz. Kozahan veya Kapalıçarşı’ya yakın kalmak istiyorsanız bunu da ilk mesajda yazın.",
          ],
        ],
      },
    ],
    faqs: [
      {
        question: "Günlük apart ile günlük kiralık daire aynı şey mi?",
        answer:
          "Çoğu aramada aynı ihtiyacı ifade eder: kısa süreli, eşyalı konaklama. İşletme modeli ve hizmet detayı yerden yere değişir.",
      },
      {
        question: "Apart otel demek doğru mu?",
        answer:
          "Bazı yerler apart otel gibi işletilir; bazıları bağımsız daire kiralar. Rezervasyonda daire mi oda mı, mutfak var mı diye netleştirin.",
      },
      {
        question: "Saatlik kiralama da günlük apart sayılır mı?",
        answer:
          "Halk dilinde aynı kategoride anılır ama süre ve tarife farklıdır. Gece kalacaksanız günlük tarife genelde daha doğru olur.",
      },
      {
        question: "Buluş Apart hangi süreleri sunuyor?",
        answer:
          "Saatlik, günlük, haftalık ve aylık. Süreyi söyleyin; müsait daireyi ve net fiyatı iletelim.",
      },
    ],
    relatedSlugs: [
      "gunluk-apartlar-yasal-mi",
      "gunluk-kiralik-daire-icin-ne-gerekli",
      "apart-ve-otel-arasindaki-fark-nedir",
    ],
    ctaTitle: "Günlük apart için müsaitlik sorun",
    ctaText:
      "Kaç gece ve kaç kişi kalacağınızı yazın. Merkezdeki boş daireyi ve fiyatı hemen dönelim.",
  },
  {
    slug: "gunluk-kiralik-daire-icin-ne-gerekli",
    path: "/blog/gunluk-kiralik-daire-icin-ne-gerekli",
    title: "Günlük Kiralık Daire İçin Ne Gerekli?",
    description:
      "Günlük kiralık daire için ne gerekli? Kimlik, rezervasyon adımları, güvenlik kontrolleri ve Bursa’da pratik checklist.",
    h1: "Günlük kiralık daire için ne gerekli?",
    excerpt:
      "Günlük daire kiralamadan önce kimlik, tarih, kişi sayısı ve güvenlik kontrollerini adım adım anlatan pratik Bursa rehberi.",
    publishedAt: BLOG_PUBLISHED_AT,
    updatedAt: BLOG_PUBLISHED_AT,
    images: [
      {
        src: "/images/oda-marmara-genel-1.jpg",
        alt: "Günlük kiralık daire için hazır Buluş Apart oda; Bursa Osmangazi eşyalı konaklama",
        position: roomPos,
      },
      {
        src: "/images/oda-marmara-oturma-2.jpg",
        alt: "Rezervasyon öncesi istenen güncel daire fotoğrafı örneği; Buluş Apart oturma köşesi",
        position: roomPos,
      },
      {
        src: "/images/banyo.jpg",
        alt: "Günlük apart girişinde kontrol edilen banyo; Buluş Apart temiz duş alanı",
        position: bathPos,
      },
      {
        src: "/images/oda-marmara-yatak.jpg",
        alt: "Kalış için hazırlanmış yatak; Bursa günlük kiralık daire checklist görseli",
        position: roomPos,
      },
    ],
    answerLead: [
      "Günlük kiralık daire için kiracı tarafında genellikle geçerli kimlik, net kalış tarihi, kişi sayısı ve telefonla doğrulanmış rezervasyon yeterlidir.",
      "Girişte kimlik bilgisi alınması yaygındır; ödeme ve depozito koşulları işletmeye göre değişir, baştan sorulmalıdır.",
      "Aşağıda rezervasyon öncesi checklist, güvenlik uyarıları ve Buluş Apart’ta sürecin nasıl işlediğini bulacaksınız.",
    ],
    sections: [
      {
        heading: "Kiracı olarak yanınızda olması gerekenler",
        paragraphs: [
          [
            "Geçerli kimlik: T.C. kimlik kartı veya pasaport. Kısa süreli konaklamada kimlik bilgisi alınması standarttır. Kimlik olmadan giriş sürecinin tamamlanması beklenmemelidir.",
          ],
          [
            "Kalış bilgisi: giriş-çıkış günü veya saat aralığı, kaç kişi kalacağınız. Bu bilgiler olmadan net fiyat ve doğru daire tipi söylenemez. Çocuklu veya birden fazla kişiyseniz kişi sayısını baştan bildirin.",
          ],
          [
            "İletişim: ulaşılabilir telefon numarası. WhatsApp üzerinden fotoğraf ve yol tarifi paylaşımı sık kullanılır. Yanlış numara veya kapalı hat, aynı gün girişlerde gecikmeye yol açabilir.",
          ],
          [
            "İsteğe bağlı ama faydalı: kalacağınız dairenin fotoğraflarını kayıtlı tutmak, giriş saatini not etmek ve adres pinini haritada kaydetmek. Böylece gece geç varışlarda kaybolmazsınız.",
          ],
        ],
      },
      {
        heading: "Rezervasyon adımları (pratik sıra)",
        paragraphs: [
          [
            "1) Tarih ve kişi sayısını yazın. 2) Müsait daireyi ve güncel fotoğrafı isteyin. 3) Net fiyatı, giriş saatini ve kuralları sorun. 4) Adresi netleştirin. 5) Girişte kimlik kaydını tamamlayın.",
          ],
          [
            "Bu sıra, hem sizi hem işletmeyi korur. Fotoğraf görmeden ve adres netleşmeden kapora göndermek risklidir. Fiyatı da süre ve kişi sayısı netleşmeden “tahmini” bırakmayın; net rakamı sorun.",
          ],
          [
            "Buluş Apart’ta süreç telefon ve WhatsApp ile yürür; sitede online ödeme yoktur. ",
            { href: "/bursa-apart-gunluk", text: "Günlük apart" },
            " sayfasından daire tipini inceleyip ",
            phone,
            " hattından yazabilirsiniz. Saatlik ihtiyaç varsa ",
            { href: "/bursa-apart-saatlik", text: "saatlik apart" },
            " seçeneğini belirtin.",
          ],
        ],
      },
      {
        heading: "Güvenlik: ilan seçerken kontrol listesi",
        paragraphs: [
          [
            "Net adres ve mahalle bilgisi var mı? Osmangazi, Altıparmak, Heykel gibi bölge isimleri tek başına yetmez; sokak ve bina netleşmeden kapora göndermeyin. Haritada pin paylaşımı veya açık adres istemek doğrudur.",
          ],
          [
            "Güncel fotoğraf isteyin. Sitedeki görseller tip gösterir; kalacağınız dairenin güncel karelerini rezervasyon öncesi istemek doğrudur. Eski veya stok görsellerle yetinmeyin.",
          ],
          [
            "Telefonla konuşulabiliyor mu? Yalnızca mesajla acele kapora isteyen, adresi son ana bırakan tekliflerden uzak durun. 7/24 ulaşılabilir hat, özellikle gece varışlarda önemlidir.",
          ],
          [
            "Fiyatı “çok ucuz” gösteren ama koşulları belirsiz ilanlarda ekstra ücret, depozito veya temizlik kalemlerini yazılı sorun. Bizde net rakamı telefonda söyleriz; sürpriz kalem bırakmamaya özen gösteririz.",
          ],
        ],
      },
      {
        heading: "İşletme tarafında sık sorulan belgeler (genel bilgi)",
        paragraphs: [
          [
            "Kısa süreli turizm amaçlı konut kiralamalarında kiraya veren için 7464 sayılı Kanun kapsamında izin belgesi gibi yükümlülükler söz konusu olabilir. Bu, kiracının “yanında taşıyacağı evrak” değildir; işletmenin uyması gereken çerçevedir. Özet için ",
            { href: "/blog/gunluk-apartlar-yasal-mi", text: "günlük apartlar yasal mı" },
            " yazısına bakın.",
          ],
          [
            "Bu sitede izin belgesi sahibi olduğumuz iddiası yer almaz. Kiracı olarak sizin için önemli olan temiz teslim, doğrulanabilir iletişim ve şeffaf koşullardır. Şüpheniz varsa rezervasyonu netleştirmeden ilerlemeyin.",
          ],
          [
            "Terimler karışıyorsa ",
            { href: "/blog/gunluk-ev-kiralamaya-ne-denir", text: "günlük ev kiralamaya ne denir" },
            " yazısı tamamlayıcıdır. Günlük apart, kısa süreli kiralık daire ve benzeri ifadeler çoğu aramada aynı ihtiyacı anlatır.",
          ],
        ],
      },
      {
        heading: "Bursa merkezde konum ve ulaşım notu",
        paragraphs: [
          [
            "Buluş Apart adresi: Demirtaşpaşa, 2. Sabunevi Sk. No:6, 16220 Osmangazi/Bursa. Heykel, Altıparmak ve çarşı çevresine yakın konum, şehir içi planlar için pratiktir. Tophane, Kozahan ve Kapalıçarşı gibi merkez duraklara yakın kalmak isteyenler için Osmangazi avantajlıdır.",
          ],
          [
            "Otogar (şehirler arası otobüs terminali) üzerinden gelenler merkeze yerleştikten sonra gezilerini planlayabilir. Valizle dolaşmamak için önce daireyi ayırtmak, giriş saatini netleştirmek iyi bir alışkanlıktır.",
          ],
          [
            "Bölge sayfaları: ",
            { href: "/osmangazi", text: "Osmangazi" },
            ", ",
            { href: "/altiparmak", text: "Altıparmak" },
            ", ",
            { href: "/heykel-apart", text: "Heykel" },
            ". İletişim: ",
            { href: "/iletisim", text: "iletişim sayfası" },
            ". Daha uzun kalış için ",
            { href: "/bursa-apart-haftalik", text: "haftalık" },
            " veya ",
            { href: "/bursa-apart-aylik", text: "aylık" },
            " seçenekleri de sorulabilir.",
          ],
        ],
      },
      {
        heading: "Giriş günü kısa checklist",
        paragraphs: [
          [
            "Kimliğiniz yanınızda mı? Giriş saati net mi? Adres ve kat bilgisi kayıtlı mı? Kişi sayısı değiştiyse işletmeye haber verdiniz mi? Bu dört soru, çoğu aksaklığı önler.",
          ],
          [
            "Gece geç varışta hattın açık olduğundan emin olun. Buluş Apart’ta hat 7/24 açıktır; yine de yoğun saatlerde kısa bir onay süresi olabilir. Erken yazmak yer ayırtmayı kolaylaştırır.",
          ],
        ],
      },
      {
        heading: "Ödeme ve fiyat hakkında net sorular",
        paragraphs: [
          [
            "Rezervasyon öncesi şu soruları sorun: Net gecelik veya saatlik bedel nedir? Temizlik veya depozito ayrıca mı? İptal veya erken çıkışta ne olur? Bu soruların cevabı net değilse acele etmeyin.",
          ],
          [
            "Buluş Apart’ta sitede sabit fiyat listesi yoktur çünkü süre ve daire tipine göre rakam değişir. Güncel tutarı telefonda söyleriz. Online ödeme alınmaz; süreç telefon ve WhatsApp üzerinden yürür.",
          ],
          [
            "Fiyatı öğrendikten sonra daire fotoğrafını ve giriş saatini aynı görüşmede netleştirmek, son dakika sürprizlerini azaltır. Tercihen yazıyla da teyit alın.",
          ],
        ],
      },
      {
        heading: "Aile, iş ve kısa şehir molası senaryoları",
        paragraphs: [
          [
            "Günlük kiralık daire yalnızca tatil için değildir. Hastane randevusu, iş görüşmesi, aile ziyareti veya Otogar üzerinden kısa aktarma molası da aynı checklist ile yürür: kimlik, tarih, kişi sayısı, net fiyat, güncel fotoğraf.",
          ],
          [
            "İş için gelenler sessiz bir oda ve Wi-Fi ister; aile ziyaretinde daha geniş daire gerekebilir. Tercihinizi ilk mesajda yazmak, yanlış daire tipiyle vakit kaybetmenizi engeller.",
          ],
          [
            "Çift olarak sakin bir gün planlıyorsanız da aynı süreç geçerlidir. Önce daireyi ayırın, sonra Tophane veya çarşı rotasını kurun. Merkezde kalmak, programa esneklik katar.",
          ],
          [
            "Kısaca: gerekli olan evrak listesi abartılı değildir. Geçerli kimlik, net tarih, kişi sayısı ve güvenilir bir telefon hattı ile süreç tamamlanır. Geri kalanı işletmeyle açık konuşarak netleştirilir; emin olmadığınız her kalemi girişten önce sorun. Bursa Osmangazi merkezde kalmayı planlıyorsanız daire tipi ve süre tercihinizi yazın; müsait daireyi buna göre önerelim.",
          ],
        ],
      },
    ],
    faqs: [
      {
        question: "Girişte kimlik zorunlu mu?",
        answer:
          "Kısa süreli konaklamada kimlik bilgisi alınması yaygındır. Buluş Apart’ta da girişte kimlik bilgisi alınır; kurallar daire ayrılmadan önce kısaca anlatılır.",
      },
      {
        question: "Depozito her zaman var mı?",
        answer:
          "İşletmeye ve kalış süresine göre değişir. Özellikle daha uzun kalışlarda depozito istenebilir; tutarı girişten önce sorun.",
      },
      {
        question: "Aynı gün giriş için ne gerekir?",
        answer:
          "Daire boşsa aynı gün giriş sorulabilir. Erken yazmanız, kimlik ve kişi sayısı bilgisini hazır bulundurmanız süreci hızlandırır.",
      },
      {
        question: "Çocuklu veya birden fazla kişi için ek evrak?",
        answer:
          "Genelde kişi sayısını baştan bildirmek yeterlidir. Özel bir durum varsa rezervasyonda söyleyin; daire tipini ona göre öneririz.",
      },
      {
        question: "Fiyatı önceden nasıl öğrenirim?",
        answer:
          "Süre ve kişi sayısıyla 0541 131 23 53 veya WhatsApp’tan yazın. Net fiyatı telefonda söyleriz.",
      },
    ],
    relatedSlugs: [
      "gunluk-apartlar-yasal-mi",
      "gunluk-ev-kiralamaya-ne-denir",
      "bursada-gunluk-apart-daireler-sahibinden",
    ],
    ctaTitle: "Günlük daire için checklist’i tamamlayın",
    ctaText:
      "Tarih, kişi sayısı ve tercihinizi yazın. Müsait daireyi, fotoğrafını ve net fiyatı hemen iletelim.",
  },
  ...faqBlogPosts,
];

export function getAllBlogPosts() {
  return [...blogPosts].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt) || a.slug.localeCompare(b.slug));
}

export function getBlogPost(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}

export function getRelatedPosts(post: BlogPost) {
  return post.relatedSlugs
    .map((slug) => getBlogPost(slug))
    .filter((related): related is BlogPost => Boolean(related));
}

export function formatBlogDate(isoDate: string) {
  const date = new Date(`${isoDate}T12:00:00+03:00`);
  return new Intl.DateTimeFormat("tr-TR", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Europe/Istanbul",
  }).format(date);
}
