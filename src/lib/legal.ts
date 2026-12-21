import { formattedAddress, site } from "@/lib/site";

export const kvkkPage = {
  path: "/kvkk",
  title: "KVKK Aydınlatma Metni",
  metaTitle: "KVKK Aydınlatma Metni | Buluş Apart | bursaapartbulus.com",
  description:
    "Buluş Apart KVKK aydınlatma metni. Kişisel verilerinizin işlenme amacı, hukuki dayanak ve haklarınız. bursaapartbulus.com",
  h1: "KVKK Aydınlatma Metni",
  intro:
    "6698 sayılı Kişisel Verilerin Korunması Kanunu (“KVKK”) kapsamında, Buluş Apart olarak kişisel verilerinizin işlenmesine ilişkin bilgilendirme aşağıdadır.",
  sections: [
    {
      title: "Veri sorumlusu",
      paragraphs: [
        `Veri sorumlusu: ${site.name} (${site.alternateName}). İletişim: ${site.phoneDisplay}, WhatsApp üzerinden ${site.phoneDisplay}, e-posta ${site.email}. Adres: ${formattedAddress()}.`,
        "Ticari unvan, vergi kimlik numarası ve MERSİS gibi resmi sicil bilgileri bu metinde yer almamaktadır; güncel sicil bilgisi talep edildiğinde telefon veya e-posta ile paylaşılır.",
      ],
    },
    {
      title: "İşlenen kişisel veriler",
      paragraphs: [
        "Konaklama talebi ve rezervasyon sürecinde ad-soyad, telefon numarası, WhatsApp yazışma içeriği, tercih ettiğiniz tarihler, kişi sayısı, konaklama süresi ve kimlik bilgisi (yasal konaklama kaydı için gerekli olduğunda) işlenebilir.",
        "Web sitesi kullanımı sırasında teknik günlükler, IP adresi ve tarayıcı bilgileri gibi sınırlı teknik veriler, güvenlik ve sitenin çalışması için işlenebilir. Sitede çevrim içi ödeme alınmaz.",
      ],
    },
    {
      title: "İşleme amaçları ve hukuki sebepler",
      paragraphs: [
        "Verileriniz; müsaitlik ve fiyat bilgilendirmesi, rezervasyon ve konaklama süreçlerinin yürütülmesi, yasal bildirim yükümlülüklerinin yerine getirilmesi, iletişim taleplerinin yanıtlanması ve meşru menfaat kapsamında hizmet kalitesinin korunması amacıyla işlenir.",
        "Hukuki dayanaklar arasında KVKK md. 5 kapsamında sözleşmenin kurulması/ifası, hukuki yükümlülük ve meşru menfaat bulunur. Açık rıza gerektiren durumlar ayrıca belirtilir.",
      ],
    },
    {
      title: "Aktarım ve saklama",
      paragraphs: [
        "Verileriniz, hizmetin yürütülmesi için zorunlu teknik hizmet sağlayıcılarla (ör. barındırma, iletişim altyapısı) ve kanunla yetkili kamu kurumlarıyla paylaşılabilir. Yurt dışına aktarım söz konusu olduğunda KVKK’daki güvencelere uyulur.",
        "Saklama süresi, işleme amacının gerektirdiği süre ve ilgili mevzuattaki zamanaşımı süreleriyle sınırlıdır. Süre bitiminde veriler silinir, yok edilir veya anonim hale getirilir.",
      ],
    },
    {
      title: "Haklarınız",
      paragraphs: [
        "KVKK md. 11 uyarınca verilerinizin işlenip işlenmediğini öğrenme, işlenmişse bilgi talep etme, amacına uygun kullanılıp kullanılmadığını öğrenme, yurt içinde veya yurt dışında aktarıldığı üçüncü kişileri bilme, eksik/yanlış işlenmişse düzeltilmesini isteme, silinmesini veya yok edilmesini talep etme, itiraz etme ve zararın giderilmesini isteme haklarına sahipsiniz.",
        `Başvurularınızı ${site.email} adresine veya ${site.phoneDisplay} numarasına iletebilirsiniz. Talepleriniz, mevzuatta öngörülen sürelerde yanıtlanır.`,
      ],
    },
  ],
} as const;

export const gizlilikPage = {
  path: "/gizlilik-politikasi",
  title: "Gizlilik Politikası",
  metaTitle: "Gizlilik Politikası | Buluş Apart | bursaapartbulus.com",
  description:
    "Buluş Apart gizlilik politikası. Hangi bilgileri neden topladığımız ve nasıl koruduğumuz. bursaapartbulus.com",
  h1: "Gizlilik Politikası",
  intro:
    "Bu politika, bursaapartbulus.com üzerinden Buluş Apart ile iletişime geçtiğinizde kişisel bilgilerinizin nasıl kullanıldığını sade bir dille açıklar.",
  sections: [
    {
      title: "Kimiz?",
      paragraphs: [
        `${site.name}, Bursa Osmangazi’de günlük, saatlik, haftalık ve aylık eşyalı daire konaklaması sunar. Site üzerinden online ödeme veya otomatik rezervasyon yapılmaz; iletişim telefon ve WhatsApp ile yürür.`,
        `Adres: ${formattedAddress()}. Telefon: ${site.phoneDisplay}.`,
      ],
    },
    {
      title: "Hangi bilgileri topluyoruz?",
      paragraphs: [
        "Bize yazdığınızda veya aradığınızda paylaştığınız iletişim bilgileri, konaklama talebiniz (tarih, süre, kişi sayısı) ve gerekli olduğunda kimlik bilgisi alınır.",
        "Site ziyaretinde güvenlik ve performans için teknik kayıtlar tutulabilir. Google Ads gibi reklam ölçüm araçları kullanıldığında, ilgili hizmet sağlayıcıların kendi gizlilik kuralları da geçerlidir.",
      ],
    },
    {
      title: "Bilgileri neden kullanıyoruz?",
      paragraphs: [
        "Talebinize dönüş yapmak, müsait daire ve fiyat bilgisini iletmek, konaklamayı organize etmek ve yasal yükümlülükleri yerine getirmek için kullanırız.",
        "Bilgilerinizi izinsiz olarak satmayız. Yalnızca hizmetin yürütülmesi, yasal zorunluluklar veya meşru işletme ihtiyaçları için gerekli ölçüde paylaşırız.",
      ],
    },
    {
      title: "Güvenlik ve iletişim",
      paragraphs: [
        "Erişimi ihtiyacı olan kişilerle sınırlı tutmaya ve makul teknik/idari önlemler almaya özen gösteririz. İnternet üzerinden iletimin %100 risksiz olmadığını hatırlatırız.",
        `Gizlilik ile ilgili sorularınız için ${site.email} veya ${site.phoneDisplay} üzerinden bize ulaşabilirsiniz. Ayrıntılı aydınlatma için KVKK sayfamıza bakınız.`,
      ],
    },
  ],
} as const;

export const cerezPage = {
  path: "/cerez-politikasi",
  title: "Çerez Politikası",
  metaTitle: "Çerez Politikası | Buluş Apart | bursaapartbulus.com",
  description:
    "Buluş Apart çerez politikası. Sitede kullanılan çerez ve benzeri teknolojiler hakkında bilgi. bursaapartbulus.com",
  h1: "Çerez Politikası",
  intro:
    "Bu sayfa, bursaapartbulus.com’da çerez ve benzeri teknolojilerin ne için kullanılabileceğini açıklar. Sitede ayrı bir çerez onay bandı bulunmayabilir; tarayıcı ayarlarınızdan çerezleri yönetebilirsiniz.",
  sections: [
    {
      title: "Çerez nedir?",
      paragraphs: [
        "Çerezler, bir siteyi ziyaret ettiğinizde tarayıcınıza kaydedilebilen küçük metin dosyalarıdır. Benzer teknolojiler (yerel depolama, piksel vb.) de benzer amaçlarla kullanılabilir.",
      ],
    },
    {
      title: "Hangi türler kullanılabilir?",
      paragraphs: [
        "Zorunlu / teknik çerezler: Sitenin temel işlevleri, güvenlik ve oturum sürekliliği için gerekli olabilir.",
        "Performans ve analitik: Site kullanımını anlamamıza yardımcı olmak için (ör. isteğe bağlı Microsoft Clarity veya Hotjar) kullanılabilir. Bu araçlar yapılandırılmadığında ilgili betikler yüklenmez.",
        "Reklam ve dönüşüm ölçümü: Google Ads gibi hizmetler, reklam performansını ölçmek için çerez veya benzeri tanımlayıcılar kullanabilir. Dönüşüm olayları telefon ve WhatsApp tıklamalarında tetiklenebilir.",
      ],
    },
    {
      title: "Yönetim",
      paragraphs: [
        "Tarayıcı ayarlarından çerezleri silebilir veya engelleyebilirsiniz. Bazı çerezleri kapatmak sitenin bazı özelliklerini etkileyebilir.",
        `Çerezler hakkında sorularınız için ${site.email} veya ${site.phoneDisplay} ile iletişime geçebilirsiniz. Kişisel veriler için KVKK ve gizlilik sayfalarımıza da bakabilirsiniz.`,
      ],
    },
  ],
} as const;

export const hakkimizdaPage = {
  path: "/hakkimizda",
  title: "Hakkımızda",
  metaTitle: "Hakkımızda | Buluş Apart | bursaapartbulus.com",
  description:
    "Buluş Apart hakkında: Demirtaşpaşa Osmangazi’de temiz, eşyalı günlük ve uzun süreli daire. Olanaklar, ulaşım ve iletişim. bursaapartbulus.com",
  h1: "Hakkımızda",
  intro:
    "Buluş Apart; Bursa Osmangazi’de, Demirtaşpaşa’daki tek adresinde temiz ve eşyalı dairelerle kısa ve uzun süreli konaklama sunar. Online ödeme yoktur; müsaitlik ve fiyat telefon veya WhatsApp ile netleşir.",
  sections: [
    {
      title: "İşletme bilgileri",
      paragraphs: [
        `Marka: ${site.name}. Web: ${site.host}. Adres: ${formattedAddress()}.`,
        `Telefon ve WhatsApp: ${site.phoneDisplay}. E-posta: ${site.email}. Hat 7/24 açıktır.`,
        "Google Haritalar profilimiz üzerinden yol tarifi alabilirsiniz. Sitede sabit fiyat listesi yayımlamayız; süre ve kişi sayısına göre güncel tutarı telefonda söyleriz.",
      ],
    },
    {
      title: "Ne sunuyoruz?",
      paragraphs: [
        "Günlük, saatlik, haftalık ve aylık eşyalı daire seçenekleri. Amacımız; otel odasına kıyasla daha ev düzeninde, merkeze yakın ve şeffaf iletişimli bir konaklama sağlamaktır.",
        "Daire tipi, süre ve kişi sayısına göre müsaitlik değişir. Ayırdığımız dairenin güncel fotoğrafını WhatsApp üzerinden paylaşırız. Jakuzili daire talebi ayrıca sorulabilir.",
      ],
    },
    {
      title: "Olanaklar",
      paragraphs: [
        "Eşyalı daire: yatak, oturma alanı, temel mutfak kullanımı ve banyo hazırdır.",
        "Ücretsiz Wi-Fi, temiz teslim ve 7/24 telefon / WhatsApp iletişimi standarttır.",
        "Online rezervasyon veya site üzerinden ödeme yoktur; süreç telefon ve WhatsApp ile yürür.",
      ],
    },
    {
      title: "Konum ve ulaşım",
      paragraphs: [
        `Konumumuz: ${formattedAddress()}. Heykel, Altıparmak, Setbaşı, Kent Meydanı ve çarşı yakınımızdaki referans noktalarıdır; ayrı şube değildir.`,
        "Demirtaşpaşa Metro’ya yaklaşık 7 dakika yürüme mesafesi; Şehreküstü Metro, Kozahan, Heykel ve Zafer Plaza da yürüme mesafesindedir.",
        "Harita ve yol tarifi için iletişim sayfamızı veya sitenin altındaki haritayı kullanabilirsiniz.",
      ],
    },
    {
      title: "İletişim",
      paragraphs: [
        `Telefon: ${site.phoneDisplay}. WhatsApp: aynı numara üzerinden yazabilirsiniz. Hat 7/24 açıktır.`,
        "Ticari unvan, vergi numarası ve benzeri resmi sicil bilgileri bu sayfada yayımlanmamıştır; ihtiyaç halinde telefon veya e-posta ile talep edebilirsiniz.",
      ],
    },
  ],
} as const;

export const legalPages = [kvkkPage, gizlilikPage, cerezPage, hakkimizdaPage] as const;

export const legalLinks = [
  { href: hakkimizdaPage.path, label: "Hakkımızda" },
  { href: kvkkPage.path, label: "KVKK" },
  { href: gizlilikPage.path, label: "Gizlilik" },
  { href: cerezPage.path, label: "Çerez Politikası" },
] as const;
