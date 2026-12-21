import type { BlogPost } from "@/lib/blog";
import { site } from "@/lib/site";

const phone = site.phoneDisplay;
const roomPos = "center 28%";
const bathPos = "center 35%";

/** Google “Diğer sorular” listesinden blog yazıları (21 Aralık 2026). */
export const BLOG_FAQ_PUBLISHED_AT = "2026-12-21";

export const faqBlogPosts: BlogPost[] = [
  {
    slug: "bursada-hangi-apart-oteller-var",
    path: "/blog/bursada-hangi-apart-oteller-var",
    title: "Bursa'da Hangi Apart Oteller Var?",
    description:
      "Bursa'da apart otel ve eşyalı apart daire seçeneklerine nasıl bakılır? Merkez konum, süre ve iletişim ipuçları. Buluş Apart.",
    h1: "Bursa'da hangi apart oteller var?",
    excerpt:
      "Bursa’da apart otel arayanlar için seçim kriterleri, apart ile otel farkı ve Osmangazi merkezde eşyalı daireye nasıl ulaşılır.",
    publishedAt: BLOG_FAQ_PUBLISHED_AT,
    updatedAt: BLOG_FAQ_PUBLISHED_AT,
    images: [
      {
        src: "/images/oda-marmara-genel-1.jpg",
        alt: "Buluş Apart eşyalı oda; Bursa'da apart otel arayanlar için merkez daire örneği",
        position: roomPos,
      },
      {
        src: "/images/dis-cephe-gece-bulus-apart.jpg",
        alt: "Buluş Apart gece dış cephe; Demirtaşpaşa Osmangazi Bursa",
        position: "center 40%",
      },
      {
        src: "/images/oda-marmara-oturma-2.jpg",
        alt: "Bursa apart otel tarzı eşyalı oturma alanı; sarı koltuk ve marmara tavan",
        position: roomPos,
      },
      {
        src: "/images/banyo.jpg",
        alt: "Buluş Apart modern banyo; günlük apart otel konaklaması",
        position: bathPos,
      },
    ],
    answerLead: [
      "Bursa’da “apart otel” araması çoğu zaman eşyalı, kısa süreli ve merkeze yakın bir daire ihtiyacını ifade eder; tek bir resmi liste yoktur, seçenek işletmeye ve tarihe göre değişir.",
      "Osmangazi / Demirtaşpaşa çevresinde Buluş Apart gibi eşyalı daireler günlük, saatlik, haftalık ve aylık kalış için sorulabilir.",
      "Aşağıda apart otel ile oteli ayırt etmeyi, nelere bakmanız gerektiğini ve müsaitliği nasıl soracağınızı özetliyoruz.",
    ],
    sections: [
      {
        heading: "Apart otel ne anlama gelir?",
        paragraphs: [
          [
            "Türkiye’de “apart otel” ifadesi bazen markalı bir otel zincirini, bazen de eşyalı günlük daireyi anlatır. Ortak beklenti şudur: yatak ve banyonun yanında oturma alanı veya temel mutfak kullanımı, otel lobisinden daha ev düzeninde bir kalış.",
          ],
          [
            "Bursa’da arama yapanlar sıkça ",
            { href: "/bursa-apart-gunluk", text: "günlük apart" },
            ", ",
            { href: "/osmangazi", text: "Osmangazi apart" },
            " veya merkezde kısa konaklama yazar. Bunlar çoğu zaman aynı ihtiyaç ailesine girer: temiz, eşyalı, merkezi bir daire.",
          ],
          [
            "Bu yazı rakip işletmelerin güncel listesini veya puanlarını yayımlamaz; çünkü müsaitlik ve işletme bilgisi sürekli değişir. Bunun yerine seçim kriterlerini netleştirip Buluş Apart’ın sunduğu pratik yolu anlatır.",
          ],
        ],
      },
      {
        heading: "Bursa’da apart otel seçerken nelere bakılır?",
        paragraphs: [
          [
            "Önce adresi netleştirin. “Merkez”, “Heykel” veya “Altıparmak” tek başına yetmez; sokak ve bina belli olmadan kapora veya peşin ödeme göndermeyin. Haritada pin veya açık adres istemek doğrudur.",
          ],
          [
            "İkinci olarak kalış süresini netleştirin: saatlik, günlük, haftalık veya aylık. Aynı işletmede farklı süreler farklı daire tipi ve fiyat mantığı getirebilir. ",
            { href: "/bursa-apart-saatlik", text: "Saatlik" },
            " ile ",
            { href: "/bursa-apart-aylik", text: "aylık" },
            " ihtiyaç aynı dairede çözülmeyebilir.",
          ],
          [
            "Üçüncü olarak iletişim kanalını kontrol edin. 7/24 telefon veya WhatsApp, güncel fotoğraf paylaşımı ve net fiyat konuşması güven için önemlidir. Sitede sabit fiyat listesi olmayan işletmelerde süre ve kişi sayısı söylendiğinde rakam telefonda netleşir.",
          ],
          [
            "Dördüncü olarak olanakları sorun: Wi-Fi, mutfak, temizlik, giriş saati, kimlik kaydı. Jakuzi gibi özel talepleri ilk mesajda yazın; müsaitlik ayrıca kontrol edilir.",
          ],
        ],
      },
      {
        heading: "Buluş Apart bu aramada nereye oturur?",
        paragraphs: [
          [
            "Buluş Apart, Demirtaşpaşa, 2. Sabunevi Sk. No:6, 16220 Osmangazi/Bursa adresinde eşyalı daire sunar. Heykel, Altıparmak, Setbaşı ve çarşı yakınımızdaki referans noktalarıdır; ayrı şube değildir.",
          ],
          [
            "Daireler günlük, saatlik, haftalık ve aylık sorulabilir. Online ödeme yoktur; müsaitlik, güncel fotoğraf ve net fiyat telefon veya WhatsApp ile iletilir. Hat: ",
            phone,
            ".",
          ],
          [
            "Apart mı otel mi diye bakıyorsanız önce ihtiyacınızı yazın: süre, kişi sayısı, merkez tercihi. Size uygun daire tipini söyleyelim. Ayrıntılı fark için ",
            { href: "/blog/apart-ve-otel-arasindaki-fark-nedir", text: "apart ve otel arasındaki fark" },
            " yazısına da bakabilirsiniz.",
          ],
        ],
      },
      {
        heading: "Liste yerine doğru sorular",
        paragraphs: [
          [
            "“Bursa’da hangi apart oteller var?” sorusunun sağlıklı cevabı, değişen bir işletme listesi değil; sizin tarihinize ve kişi sayınıza göre müsait, adresı net, fotoğrafı güncel bir dairedir.",
          ],
          [
            "İlan sitelerinde veya arama motorlarında gördüğünüz her sonucu aynı güvenilirlikte saymayın. Adres, iletişim ve fotoğraf teyidi olmadan ilerlemeyin. Şüphede kaldığınızda doğrudan işletmeyi arayın.",
          ],
        ],
      },
    ],
    faqs: [
      {
        question: "Bursa’da tek bir apart otel listesi var mı?",
        answer:
          "Hayır. Müsaitlik ve işletmeler değişir. Adresi net, iletişimi açık ve fotoğrafı güncel seçenekleri tercih edin.",
      },
      {
        question: "Apart otel ile günlük apart aynı şey mi?",
        answer:
          "Çoğu aramada benzer ihtiyacı anlatır: eşyalı, kısa süreli daire. Marka veya tesis türü işletmeye göre değişir; olanakları ve adresi sorun.",
      },
      {
        question: "Buluş Apart nerede?",
        answer:
          "Demirtaşpaşa, 2. Sabunevi Sk. No:6, 16220 Osmangazi/Bursa. Heykel, Altıparmak ve çarşı yakındır.",
      },
      {
        question: "Fiyatı nasıl öğrenirim?",
        answer:
          "Süre ve kişi sayısını yazın; net fiyatı telefonda söyleriz. Sitede sabit liste yoktur. 0541 131 23 53 veya WhatsApp yeterlidir.",
      },
    ],
    relatedSlugs: [
      "apart-ve-otel-arasindaki-fark-nedir",
      "bulus-apart-fiyatlari-ne-kadar",
      "gunluk-ev-kiralamaya-ne-denir",
    ],
    ctaTitle: "Bursa merkezde eşyalı daire sorun",
    ctaText:
      "Tarihinizi ve kişi sayınızı yazın. Osmangazi Demirtaşpaşa’da müsait daireyi ve net fiyatı hemen iletelim.",
  },
  {
    slug: "bulus-apart-fiyatlari-ne-kadar",
    path: "/blog/bulus-apart-fiyatlari-ne-kadar",
    title: "Buluş Apart'ın Fiyatları Ne Kadar?",
    description:
      "Buluş Apart fiyatı süre, kişi sayısı ve daire tipine göre değişir. Net rakam telefonda; sitede sabit liste yok. Osmangazi Bursa.",
    h1: "Buluş Apart'ın fiyatları ne kadar?",
    excerpt:
      "Buluş Apart’ta sabit fiyat listesi yoktur. Fiyatı etkileyen etkenleri ve güncel tutarı nasıl öğreneceğinizi anlatıyoruz.",
    publishedAt: BLOG_FAQ_PUBLISHED_AT,
    updatedAt: BLOG_FAQ_PUBLISHED_AT,
    images: [
      {
        src: "/images/pembe-oda-yatak-koltuk.jpg",
        alt: "Buluş Apart pembe oda; fiyat sorusu için eşyalı daire örneği",
        position: roomPos,
      },
      {
        src: "/images/oda-marmara-yatak.jpg",
        alt: "Buluş Apart yatak alanı; günlük ve saatlik fiyat telefonda netleşir",
        position: roomPos,
      },
      {
        src: "/images/pembe-oda-yatak-tv.jpg",
        alt: "Buluş Apart oda TV köşesi; Osmangazi eşyalı apart",
        position: roomPos,
      },
      {
        src: "/images/marmara-oda-sari-koltuk.jpg",
        alt: "Buluş Apart marmara tavanlı oda ve sarı koltuk",
        position: roomPos,
      },
    ],
    answerLead: [
      "Buluş Apart’ta sitede sabit bir fiyat listesi yayımlanmaz; tutar kalış süresi, kişi sayısı ve daire tipine göre değişir.",
      "Net rakamı öğrenmek için tarih ve kişi sayınızı telefon veya WhatsApp ile iletmeniz yeterlidir: " +
        phone +
        ".",
      "Aşağıda fiyatı etkileyen etkenleri ve rezervasyon sürecini şeffaf biçimde özetliyoruz; uydurma gecelik rakam vermiyoruz.",
    ],
    sections: [
      {
        heading: "Neden sitede fiyat listesi yok?",
        paragraphs: [
          [
            "Kısa süreli konaklamada müsait daire tipi ve talep günü sürekli değişir. Sabit bir tablo, o günkü gerçek tutarı yansıtmayabilir. Bu yüzden Buluş Apart güncel fiyatı telefonda söyler.",
          ],
          [
            "Online ödeme veya site üzerinden otomatik rezervasyon yoktur. Süreç telefon ve WhatsApp ile yürür; böylece daire fotoğrafı, giriş saati ve tutar aynı görüşmede netleşir.",
          ],
        ],
      },
      {
        heading: "Fiyatı etkileyen başlıca etkenler",
        paragraphs: [
          [
            "Kalış süresi: ",
            { href: "/bursa-apart-saatlik", text: "saatlik" },
            ", ",
            { href: "/bursa-apart-gunluk", text: "günlük" },
            ", ",
            { href: "/bursa-apart-haftalik", text: "haftalık" },
            " ve ",
            { href: "/bursa-apart-aylik", text: "aylık" },
            " planlar farklı mantıkla değerlendirilir. Aynı daire tipi bile süreye göre farklı tutar alabilir.",
          ],
          [
            "Kişi sayısı: Tek kişi ile iki veya daha fazla kişi için uygun daire tipi değişebilir. Kişi sayısını ilk mesajda yazmak yanlış daire önerisini azaltır.",
          ],
          [
            "Daire tipi: Stüdyo, 1+1 veya daha geniş düzenler olanak ve alan olarak ayrılır. Jakuzili daire talebi ayrıca müsaitlik kontrolü ister.",
          ],
          [
            "Tarih ve yoğunluk: Aynı gün veya yoğun dönemlerde boş daire seti değişir. Erken sormak seçenekleri artırır; kesin tutar yine o anki müsaitliğe göre söylenir.",
          ],
        ],
      },
      {
        heading: "Net fiyatı nasıl öğrenirsiniz?",
        paragraphs: [
          [
            "Mesajınıza şunları ekleyin: giriş tarihi (ve çıkış veya tahmini süre), kişi sayısı, varsa daire tipi veya jakuzi tercihi. ",
            phone,
            " veya WhatsApp yeterli.",
          ],
          [
            "Size müsait daire tipini, güncel fotoğrafını ve net tutarı iletiriz. Giriş saatini ve kimlik/giriş kurallarını da aynı görüşmede kısaca anlatırız.",
          ],
          [
            "Fiyatı öğrendikten sonra acele kapora göndermeden adresi teyit edin. Adresimiz sabittir: Demirtaşpaşa, 2. Sabunevi Sk. No:6, 16220 Osmangazi/Bursa.",
          ],
        ],
      },
      {
        heading: "Sık karıştırılan noktalar",
        paragraphs: [
          [
            "Başka sitelerde veya ilanlarda görülen rakamlar Buluş Apart fiyatı değildir. Güncel tutarı yalnızca işletmeden sorun.",
          ],
          [
            "“Ne kadar?” sorusuna tek bir sabit sayı vermemek, gizlilik değil; doğru bilgilendirmedir. Süre ve kişi belli olmadan verilen rakam yanıltıcı olabilir.",
          ],
        ],
      },
    ],
    faqs: [
      {
        question: "Gecelik fiyat sitede neden yazmıyor?",
        answer:
          "Süre, kişi sayısı ve daire tipine göre tutar değiştiği için sabit liste yayımlamıyoruz. Güncel rakamı telefonda söyleriz.",
      },
      {
        question: "Saatlik ile günlük aynı fiyat mı?",
        answer:
          "Hayır. Süreye göre değerlendirme değişir. İhtiyacınızı yazın, uygun tarife ve daire tipini söyleyelim.",
      },
      {
        question: "Depozito var mı?",
        answer:
          "Kalış süresine ve işletme uygulamasına göre değişebilir. Girişten önce tutarı ve koşulları sorun.",
      },
      {
        question: "Aynı gün fiyat alabilir miyim?",
        answer:
          "Evet. Daire boşsa aynı gün için de tutarı ve giriş saatini telefonda netleştiririz. Yoğun günde erken yazmanız iyi olur.",
      },
    ],
    relatedSlugs: [
      "bursada-hangi-apart-oteller-var",
      "gunluk-kiralik-daire-icin-ne-gerekli",
      "apart-ve-otel-arasindaki-fark-nedir",
    ],
    ctaTitle: "Güncel fiyatı sorun",
    ctaText:
      "Tarih ve kişi sayınızı yazın. Müsait daireyi, fotoğrafını ve net fiyatı telefon veya WhatsApp’tan iletelim.",
  },
  {
    slug: "bursada-gunluk-apart-daireler-sahibinden",
    path: "/blog/bursada-gunluk-apart-daireler-sahibinden",
    title: "Bursa'da Günlük Apart Daireler Sahibinden'de Nerede Bulunur?",
    description:
      "Bursa günlük apart daireyi Sahibinden ve benzeri ilanlarda ararken nelere dikkat edilir? Güvenli iletişim ve Buluş Apart alternatifi.",
    h1: "Bursa'da günlük apart daireler Sahibinden'de nerede bulabilirim?",
    excerpt:
      "İlan sitelerinde Bursa günlük apart ararken adres, fotoğraf ve iletişim teyidi; doğrudan işletmeyle konuşmanın avantajları.",
    publishedAt: BLOG_FAQ_PUBLISHED_AT,
    updatedAt: BLOG_FAQ_PUBLISHED_AT,
    images: [
      {
        src: "/images/oda-marmara-genel-2.jpg",
        alt: "Bursa günlük apart eşyalı oda; ilan sitesi yerine doğrudan işletme",
        position: roomPos,
      },
      {
        src: "/images/oda-marmara-oturma-1.jpg",
        alt: "Osmangazi günlük kiralık daire oturma alanı; Buluş Apart",
        position: roomPos,
      },
      {
        src: "/images/pembe-oda-yatak-yakin.jpg",
        alt: "Buluş Apart yatak yakını; güncel fotoğraf WhatsApp ile paylaşılır",
        position: roomPos,
      },
      {
        src: "/images/oda-gokkusagi.jpg",
        alt: "Buluş Apart stüdyo oda; Bursa günlük apart arayanlar için",
        position: roomPos,
      },
    ],
    answerLead: [
      "Sahibinden ve benzeri ilan platformlarında Bursa günlük apart araması yapılabilir; ancak ilanlar sürekli değişir ve her sonuç güvenilir işletme demek değildir.",
      "Daha güvenli yol, adresi net, iletişimi açık bir işletmeyle doğrudan konuşmaktır. Buluş Apart’ta müsaitlik telefon veya WhatsApp ile sorulur.",
      "Bu yazı Sahibinden’in arayüzünü veya güncel ilan listesini anlatmaz; ilan okurken nelere bakacağınızı ve doğrudan rezervasyon sürecini özetler.",
    ],
    sections: [
      {
        heading: "İlan sitelerinde arama nasıl yapılır?",
        paragraphs: [
          [
            "Platformda konum olarak Bursa / Osmangazi veya “günlük kiralık” benzeri ifadelerle filtre kullanabilirsiniz. Sonuçlar tarihe, anahtar kelimeye ve ilan sahibine göre değişir; sabit bir “tek doğru ilan” yoktur.",
          ],
          [
            "İlan metninde açık adres, güncel fotoğraf, telefon numarası ve kalış süresi koşullarına bakın. Yalnızca semt adı yazan, fotoğrafı bulanık veya iletişim kanalı belirsiz ilanlarda temkinli olun.",
          ],
          [
            "Peşin havale istemeden önce işletmeyi arayın, fotoğraf isteyin ve adresi teyit edin. Güvenli iletişim için ",
            { href: "/blog/gunluk-kiralik-daire-icin-ne-gerekli", text: "günlük kiralık daire için ne gerekli" },
            " checklist’ine de bakabilirsiniz.",
          ],
        ],
      },
      {
        heading: "İlanda kontrol listesi",
        paragraphs: [
          [
            "Adres net mi? Osmangazi, Heykel veya Altıparmak tek başına yetmez; sokak bilgisi veya harita pini isteyin.",
          ],
          [
            "Fotoğraflar güncel mi? Stok veya eski görseller olabilir. Kalacağınız dairenin güncel karesini WhatsApp’tan isteyin.",
          ],
          [
            "Fiyat neyi kapsıyor? Süre, kişi sayısı, temizlik veya depozito ayrı mı? Net tutarı yazıyla teyit edin. Sitede veya ilanda görülen rakam her zaman o günkü gerçek tutar olmayabilir.",
          ],
          [
            "Yasal / kimlik süreci anlatılıyor mu? Kısa süreli konaklamada kimlik bilgisi alınması yaygındır. Kuralları girişten önce sorun. Ayrıntı için ",
            { href: "/blog/gunluk-apartlar-yasal-mi", text: "günlük apartlar yasal mı" },
            " yazısına bakın.",
          ],
        ],
      },
      {
        heading: "Doğrudan Buluş Apart ile ilerlemek",
        paragraphs: [
          [
            "Buluş Apart ilan sitesine bağlı olmadan çalışır. Adres: Demirtaşpaşa, 2. Sabunevi Sk. No:6, 16220 Osmangazi/Bursa. ",
            { href: "/bursa-apart-gunluk", text: "Günlük apart" },
            " ve diğer süreler aynı hattan sorulur.",
          ],
          [
            "Tarih ve kişi sayısını yazın; müsait daire tipini, güncel fotoğrafı ve net fiyatı iletelim. Online ödeme yoktur. Hat: ",
            phone,
            ".",
          ],
          [
            "İlan sitesinde gezinmek yerine doğrudan işletmeyle konuşmak, yanlış adrese veya güncel olmayan fotoğrafa düşme riskini azaltır.",
          ],
        ],
      },
    ],
    faqs: [
      {
        question: "Sahibinden’de Buluş Apart ilanı var mı?",
        answer:
          "İlan yayınları zamanla değişebilir. Güncel müsaitlik için bursaapartbulus.com üzerinden telefon veya WhatsApp ile yazmanız en doğrusudur.",
      },
      {
        question: "İlanda fiyat görüp güvenebilir miyim?",
        answer:
          "İlan fiyatı eski veya koşullara bağlı olabilir. Süre ve kişi sayısıyla işletmeden güncel tutarı sorun.",
      },
      {
        question: "Kapora göndermeden önce ne yapmalıyım?",
        answer:
          "Adresi, güncel fotoğrafı ve iletişim numarasını teyit edin. Emin değilseniz göndermeyin; önce arayın.",
      },
      {
        question: "Aynı gün daire bulabilir miyim?",
        answer:
          "Daire boşsa aynı gün giriş sorulabilir. Yoğun günde erken yazmak seçenekleri artırır.",
      },
    ],
    relatedSlugs: [
      "gunluk-kiralik-daire-icin-ne-gerekli",
      "gunluk-apartlar-yasal-mi",
      "bulus-apart-fiyatlari-ne-kadar",
    ],
    ctaTitle: "İlan yerine doğrudan sorun",
    ctaText:
      "Tarihinizi yazın. Demirtaşpaşa’da müsait günlük daireyi, fotoğrafını ve net fiyatı iletelim.",
  },
  {
    slug: "bursa-ogretmenevi-sinif-fiyatlari",
    path: "/blog/bursa-ogretmenevi-sinif-fiyatlari",
    title: "Bursa Öğretmenevi'nde Sınıf Fiyatları Ne Kadar?",
    description:
      "Bursa Öğretmenevi sınıf veya konaklama ücretleri kurum tarifesine bağlıdır; burada rakam uydurulmaz. Alternatif olarak eşyalı apart seçenekleri.",
    h1: "Bursa Öğretmenevi'nde sınıf fiyatları ne kadar?",
    excerpt:
      "Öğretmenevi sınıf/konaklama ücretleri resmi tarife ile netleşir. Bu yazı rakam uydurmaz; Bursa’da konaklama alternatiflerini anlatır.",
    publishedAt: BLOG_FAQ_PUBLISHED_AT,
    updatedAt: BLOG_FAQ_PUBLISHED_AT,
    images: [
      {
        src: "/images/oda-marmara-oturma-tv.jpg",
        alt: "Bursa konaklama alternatifi: Buluş Apart oturma alanı",
        position: roomPos,
      },
      {
        src: "/images/oda-marmara-genel-3.jpg",
        alt: "Osmangazi eşyalı apart oda; seminer veya kısa şehir kalışı",
        position: roomPos,
      },
      {
        src: "/images/oda-marmara-yatak-on.jpg",
        alt: "Buluş Apart yatak alanı; öğretmen evi dışında apart seçeneği",
        position: roomPos,
      },
      {
        src: "/images/banyo.jpg",
        alt: "Buluş Apart banyo; merkezi eşyalı daire",
        position: bathPos,
      },
    ],
    answerLead: [
      "Bursa Öğretmenevi’ndeki sınıf (veya konaklama) ücretleri ilgili kurumun güncel tarifesine bağlıdır; bu sitede resmi olmayan rakam yayımlamayız.",
      "Ücreti öğrenmek için Öğretmenevi’nin kendi iletişim kanallarını veya resmi duyurularını kullanın.",
      "Aynı aramada sıkça çıkan ihtiyaç — Bursa merkezde kısa veya orta süreli kalış — için eşyalı apart daire seçeneklerini de aşağıda özetliyoruz.",
    ],
    sections: [
      {
        heading: "Sınıf fiyatı neden burada yazılmaz?",
        paragraphs: [
          [
            "Öğretmenevi tarifeleri dönem, üye statüsü, sınıf tipi veya konaklama paketine göre değişebilir. Güncel olmayan bir rakam yazmak yanıltıcı olur.",
          ],
          [
            "Bu yüzden Buluş Apart blogunda kurum ücreti uydurulmaz. Doğru kaynak, Öğretmenevi’nin kendi birimi veya resmi sitesidir.",
          ],
        ],
      },
      {
        heading: "Soru konaklama mı, eğitim salonu mu?",
        paragraphs: [
          [
            "“Sınıf fiyatları” ifadesi eğitim salonu / toplantı ücreti anlamına gelebileceği gibi, bazı aramalarda konaklama ücretiyle de karışabilir. Hangisini aradığınızı netleştirmek, doğru muhataba gitmenizi sağlar.",
          ],
          [
            "Eğitim veya etkinlik salonu için doğrudan Öğretmenevi ile görüşün. Konaklama arıyorsanız hem kurum seçeneklerini hem de şehirdeki eşyalı daireleri karşılaştırabilirsiniz.",
          ],
        ],
      },
      {
        heading: "Bursa’da konaklama alternatifi: eşyalı apart",
        paragraphs: [
          [
            "Kısa şehir kalışı, seminer günü veya aile ziyareti için ",
            { href: "/bursa-apart-gunluk", text: "günlük" },
            " veya ",
            { href: "/bursa-apart-haftalik", text: "haftalık" },
            " eşyalı daire tercih edilebilir. Otel lobisi yerine kendi anahtarınızın olduğu bir düzen sunar.",
          ],
          [
            "Buluş Apart adresi: Demirtaşpaşa, 2. Sabunevi Sk. No:6, 16220 Osmangazi/Bursa. Merkez noktalara yakındır. Müsaitlik ve net fiyat için ",
            phone,
            " veya WhatsApp yazın.",
          ],
          [
            "Apart ile otel farkını merak ediyorsanız ",
            { href: "/blog/apart-ve-otel-arasindaki-fark-nedir", text: "apart ve otel arasındaki fark" },
            " yazısına bakın. Fiyat mantığı için ",
            { href: "/blog/bulus-apart-fiyatlari-ne-kadar", text: "Buluş Apart fiyatları" },
            " rehberine de göz atabilirsiniz.",
          ],
        ],
      },
      {
        heading: "Pratik öneri",
        paragraphs: [
          [
            "Öğretmenevi ücreti için resmi kanaldan net rakam alın. Aynı günlerde şehirde kalacaksanız apart müsaitliğini ayrı sorun; iki süreç birbirinin yerine geçmez.",
          ],
          [
            "Konaklamada kimlik, giriş saati ve daire fotoğrafını peşinen netleştirmek, son dakika sürprizlerini azaltır.",
          ],
        ],
      },
    ],
    faqs: [
      {
        question: "Buluş Apart Öğretmenevi sınıf ücreti biliyor mu?",
        answer:
          "Hayır; kurum tarifesi Öğretmenevi’ne aittir. Güncel ücret için doğrudan kuruma başvurun.",
      },
      {
        question: "Seminer günü için apart tutulur mu?",
        answer:
          "Evet, müsaitlik varsa günlük veya saatlik daire sorulabilir. Tarih ve kişi sayısını yazmanız yeterlidir.",
      },
      {
        question: "Adres neresi?",
        answer:
          "Buluş Apart: Demirtaşpaşa, 2. Sabunevi Sk. No:6, 16220 Osmangazi/Bursa.",
      },
      {
        question: "Fiyat nasıl öğrenilir?",
        answer:
          "Apart için süre ve kişi sayısıyla 0541 131 23 53 veya WhatsApp. Öğretmenevi için kurumun kendi hattı.",
      },
    ],
    relatedSlugs: [
      "bulus-apart-fiyatlari-ne-kadar",
      "apart-ve-otel-arasindaki-fark-nedir",
      "bursada-hangi-apart-oteller-var",
    ],
    ctaTitle: "Konaklama için apart sorun",
    ctaText:
      "Tarihinizi yazın. Osmangazi merkezde eşyalı daire müsaitliğini ve net fiyatı iletelim.",
  },
  {
    slug: "bursa-park-apart-otel-fiyatlari",
    path: "/blog/bursa-park-apart-otel-fiyatlari",
    title: "Bursa Park Apart Otelinin Fiyatları Ne Kadar?",
    description:
      "Bursa Park Apart otel fiyatı ilgili işletmeye aittir; burada rakam uydurulmaz. Apart otel fiyatını neyin belirlediği ve Buluş Apart.",
    h1: "Bursa Park Apart otelinin fiyatları ne kadar?",
    excerpt:
      "Rakip işletme fiyatı yayımlanmaz. Apart otel tutarını etkileyen etkenler ve Osmangazi’de Buluş Apart ile güncel fiyat sorma yolu.",
    publishedAt: BLOG_FAQ_PUBLISHED_AT,
    updatedAt: BLOG_FAQ_PUBLISHED_AT,
    images: [
      {
        src: "/images/oda-marmara-genel-4.jpg",
        alt: "Buluş Apart eşyalı oda; apart otel fiyat araştırması için örnek",
        position: roomPos,
      },
      {
        src: "/images/oda-marmara-yatak-koltuk.jpg",
        alt: "Bursa apart otel tarzı yatak ve koltuk; Buluş Apart",
        position: roomPos,
      },
      {
        src: "/images/pembe-oda-yatak-koltuk.jpg",
        alt: "Buluş Apart pembe oda; fiyat telefonda netleşir",
        position: roomPos,
      },
      {
        src: "/images/dis-cephe-gece-bulus-apart.jpg",
        alt: "Buluş Apart dış cephe gece; Demirtaşpaşa Bursa",
        position: "center 40%",
      },
    ],
    answerLead: [
      "Bursa Park Apart otelinin güncel fiyatları yalnızca o işletmenin kendi kanallarından öğrenilir; bu sitede rakip fiyatı yayımlamayız veya uydurmayız.",
      "Apart otel tutarı genelde süre, kişi sayısı, daire/oda tipi ve tarihe göre değişir.",
      "Aynı aramada Bursa merkezde eşyalı daire arıyorsanız Buluş Apart müsaitliğini ve net fiyatını telefon veya WhatsApp ile sorabilirsiniz.",
    ],
    sections: [
      {
        heading: "Rakip fiyatı neden yazılmıyor?",
        paragraphs: [
          [
            "Başka bir işletmenin tarifesi sürekli değişebilir ve yalnızca o işletme tarafından doğrulanabilir. Yanlış veya eski rakam yazmak hem okuyucuyu hem işletmeyi yanıltır.",
          ],
          [
            "Bu yazı olumsuz karşılaştırma yapmaz. Amaç, “apart otel fiyatı nasıl oluşur?” sorusunu açıklamak ve Buluş Apart’ın şeffaf iletişim yolunu anlatmaktır.",
          ],
        ],
      },
      {
        heading: "Apart otel fiyatını ne belirler?",
        paragraphs: [
          [
            "Kalış süresi (saatlik, gecelik, haftalık), kişi sayısı, oda veya daire tipi, sezon/yoğunluk ve ek hizmetler (ör. özel olanaklar) tutarı etkiler.",
          ],
          [
            "Birçok işletmede sitede sabit liste yerine güncel müsaitliğe göre fiyat söylenir. Bu, gizlilik değil; o günkü boş daireye göre doğru bilgilendirme olabilir.",
          ],
          [
            "Fiyat sorarken tarih, kişi sayısı ve ihtiyacınızı (ör. mutfak, jakuzi, sessiz oda) yazmak daha net cevap almanızı sağlar.",
          ],
        ],
      },
      {
        heading: "Buluş Apart’ta fiyat nasıl sorulur?",
        paragraphs: [
          [
            "Buluş Apart, Demirtaşpaşa, 2. Sabunevi Sk. No:6, Osmangazi/Bursa adresinde eşyalı daire sunar. Sitede sabit fiyat listesi yoktur; net tutar telefonda söylenir.",
          ],
          [
            { href: "/bursa-apart-gunluk", text: "Günlük" },
            ", ",
            { href: "/bursa-apart-saatlik", text: "saatlik" },
            ", ",
            { href: "/bursa-apart-haftalik", text: "haftalık" },
            " veya ",
            { href: "/bursa-apart-aylik", text: "aylık" },
            " ihtiyacınızı yazın. ",
            phone,
            " veya WhatsApp ile müsait daire, fotoğraf ve fiyatı iletelim.",
          ],
          [
            "Ayrıntılı fiyat mantığı için ",
            { href: "/blog/bulus-apart-fiyatlari-ne-kadar", text: "Buluş Apart'ın fiyatları ne kadar?" },
            " yazısına bakabilirsiniz.",
          ],
        ],
      },
      {
        heading: "Doğru işletmeye ulaşmak",
        paragraphs: [
          [
            "Arama sonuçlarında benzer isimler çıkabilir. Adres, telefon ve web sitesini teyit edin. Buluş Apart’ın sitesi bursaapartbulus.com’dur.",
          ],
          [
            "Başka bir markanın fiyatını öğrenmek için o markanın kendi hattını kullanın. Bu sayfa yalnızca genel fiyat etkenlerini ve Buluş Apart sürecini anlatır.",
          ],
        ],
      },
    ],
    faqs: [
      {
        question: "Bursa Park Apart fiyatını burada bulabilir miyim?",
        answer:
          "Hayır. O işletmenin güncel tarifesi için doğrudan kendilerine ulaşın. Bu sitede rakip fiyatı yayımlamayız.",
      },
      {
        question: "Buluş Apart ile aynı yer mi?",
        answer:
          "Hayır. Buluş Apart ayrı bir işletmedir; adresi Demirtaşpaşa, 2. Sabunevi Sk. No:6, Osmangazi/Bursa’dır.",
      },
      {
        question: "Apart otel fiyatı neden değişir?",
        answer:
          "Süre, kişi sayısı, oda/daire tipi ve tarihe göre değişir. Güncel tutarı işletmeden sorun.",
      },
      {
        question: "Buluş Apart fiyatını nasıl öğrenirim?",
        answer:
          "Tarih ve kişi sayısıyla 0541 131 23 53 veya WhatsApp yazın. Net fiyatı telefonda söyleriz.",
      },
    ],
    relatedSlugs: [
      "bulus-apart-fiyatlari-ne-kadar",
      "bursada-hangi-apart-oteller-var",
      "apart-ve-otel-arasindaki-fark-nedir",
    ],
    ctaTitle: "Buluş Apart güncel fiyatı",
    ctaText:
      "Tarihinizi yazın. Demirtaşpaşa’da müsait daireyi ve net tutarı hemen söyleyelim.",
  },
  {
    slug: "apart-ve-otel-arasindaki-fark-nedir",
    path: "/blog/apart-ve-otel-arasindaki-fark-nedir",
    title: "Apart ve Otel Arasındaki Fark Nedir?",
    description:
      "Apart daire ile otel odası farkı: eşya, mutfak, giriş düzeni ve kısa konaklama. Bursa Osmangazi'de Buluş Apart örneği.",
    h1: "Apart ve otel arasındaki fark nedir?",
    excerpt:
      "Eşyalı apart daire ile klasik otel odasını süre, alan ve hizmet açısından sade bir dille karşılaştırıyoruz.",
    publishedAt: BLOG_FAQ_PUBLISHED_AT,
    updatedAt: BLOG_FAQ_PUBLISHED_AT,
    images: [
      {
        src: "/images/oda-marmara-oturma-3.jpg",
        alt: "Apart daire oturma alanı; otelden farkı eşyalı ev düzeni",
        position: roomPos,
      },
      {
        src: "/images/oda-marmara-yatak.jpg",
        alt: "Buluş Apart yatak odası; otel yerine eşyalı daire",
        position: roomPos,
      },
      {
        src: "/images/pembe-oda-yatak-tv.jpg",
        alt: "Apart dairede TV ve yatak; Bursa günlük konaklama",
        position: roomPos,
      },
      {
        src: "/images/oda-marmara-oturma-2.jpg",
        alt: "Eşyalı apart oturma köşesi; mutfaklı kalış",
        position: roomPos,
      },
    ],
    answerLead: [
      "Apart (eşyalı daire) genelde ev düzeninde alan sunar; otel ise oda + tesis hizmeti odaklıdır. İkisi de konaklamadır ama deneyim farklıdır.",
      "Kısa şehir kalışında mutfak, oturma alanı ve daha özel bir alan isteyenler apartı; resepsiyon ve standart oda hizmeti isteyenler oteli tercih eder.",
      "Bursa Osmangazi’de Buluş Apart eşyalı daire modeliyle çalışır; aşağıdaki farklar seçiminizi netleştirmeye yardımcı olur.",
    ],
    sections: [
      {
        heading: "Alan ve eşya düzeni",
        paragraphs: [
          [
            "Otel odasında yatak ve banyo merkezdedir; oturma alanı sınırlı olabilir, mutfak çoğu zaman yoktur. Apart dairede oturma köşesi, temel mutfak eşyası ve daha ev benzeri bir düzen sık görülür.",
          ],
          [
            "Bu fark, birkaç saatlik molada bile hissedilir: çay demlemek veya kısa bir dinlenme için ayrı bir oturma alanı işe yarar. Günlük ve haftalık kalışta mutfak avantajı artar.",
          ],
        ],
      },
      {
        heading: "Hizmet ve giriş düzeni",
        paragraphs: [
          [
            "Otelde resepsiyon, kat hizmetleri ve tesis içi olanaklar ön plandadır. Apartta iletişim çoğu zaman telefon veya WhatsApp ile yürür; anahtar teslimi ve giriş saati işletmeyle netleşir.",
          ],
          [
            "Buluş Apart’ta online ödeme yoktur; müsaitlik ve fiyat telefonda söylenir. Girişte kimlik bilgisi alınır. Hat: ",
            phone,
            ".",
          ],
        ],
      },
      {
        heading: "Hangi süre için hangisi?",
        paragraphs: [
          [
            "Çok kısa bir uyku molası veya yalnızca oda isteyenler oteli yeterli bulabilir. ",
            { href: "/bursa-apart-saatlik", text: "Saatlik" },
            " veya ",
            { href: "/bursa-apart-gunluk", text: "günlük" },
            " planda eşyalı daire, özel alan arayanlar için uygundur.",
          ],
          [
            { href: "/bursa-apart-haftalik", text: "Haftalık" },
            " ve ",
            { href: "/bursa-apart-aylik", text: "aylık" },
            " kalışta apartın ev düzeni genelde daha rahat eder: eşya taşımadan merkezde yaşamak.",
          ],
          [
            "“Apart otel” ifadesi bazen ikisinin karışımını anlatır. Olanak listesini ve adresi her zaman sorun. ",
            { href: "/blog/bursada-hangi-apart-oteller-var", text: "Bursa'da hangi apart oteller var?" },
            " yazısı seçim kriterlerini özetler.",
          ],
        ],
      },
      {
        heading: "Buluş Apart modeli",
        paragraphs: [
          [
            "Adres: Demirtaşpaşa, 2. Sabunevi Sk. No:6, 16220 Osmangazi/Bursa. Daireler eşyalıdır; Wi-Fi, yatak, oturma alanı ve temel mutfak hazırdır.",
          ],
          [
            "Fiyat süre ve kişi sayısına göre değişir; sitede sabit liste yoktur. Güncel tutar için ",
            { href: "/blog/bulus-apart-fiyatlari-ne-kadar", text: "fiyat rehberine" },
            " bakın veya doğrudan yazın.",
          ],
        ],
      },
    ],
    faqs: [
      {
        question: "Apart otelden daha mı ucuz?",
        answer:
          "Her zaman değil. Tutar süreye, tarihe ve işletmeye göre değişir. Karşılaştırırken aynı tarih ve kişi sayısıyla net fiyat sorun.",
      },
      {
        question: "Apartta kahvaltı var mı?",
        answer:
          "Klasik otel kahvaltısı genelde yoktur. Temel mutfak ile kendi hazırlığınızı yapabilirsiniz; olanak listesini işletmeden sorun.",
      },
      {
        question: "Temizlik nasıl?",
        answer:
          "Buluş Apart’ta daire temiz teslim edilir. Gün içi tekrar hizmet modeli otelden farklı olabilir; ihtiyacınızı rezervasyonda sorun.",
      },
      {
        question: "Hangisini seçmeliyim?",
        answer:
          "Özel alan ve mutfak istiyorsanız apart; resepsiyon ve tesis hizmeti istiyorsanız otel. Şüphede kalırsanız ihtiyacınızı yazın, daire tipini önerelim.",
      },
    ],
    relatedSlugs: [
      "bursada-hangi-apart-oteller-var",
      "bulus-apart-fiyatlari-ne-kadar",
      "gunluk-ev-kiralamaya-ne-denir",
    ],
    ctaTitle: "Eşyalı apart mı, otel mi emin değil misiniz?",
    ctaText:
      "Süreyi ve kişi sayısını yazın. Osmangazi’de size uygun daire tipini ve net fiyatı söyleyelim.",
  },
];
