import type { Metadata } from "next";
import type { BlogPost } from "@/lib/blog";
import type { FaqItem, LandingPage } from "@/lib/content";
import { mapsHref, site } from "@/lib/site";

export function absoluteUrl(path: string) {
  return new URL(path, site.url).href;
}

function socialImage() {
  return {
    url: absoluteUrl("/opengraph-image"),
    width: 1200,
    height: 630,
    alt: `${site.name} — ${site.host}`,
  };
}

export function buildMetadata(page: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const url = absoluteUrl(page.path);
  const image = socialImage();

  return {
    title: { absolute: page.title },
    description: page.description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "tr_TR",
      url,
      siteName: site.name,
      title: page.title,
      description: page.description,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: page.title,
      description: page.description,
      images: [image.url],
    },
  };
}

export function buildArticleMetadata(post: {
  title: string;
  description: string;
  path: string;
  publishedAt: string;
  updatedAt?: string;
  images?: { src: string; alt: string }[];
}): Metadata {
  const url = absoluteUrl(post.path);
  const cover = post.images?.[0];
  const image = cover
    ? {
        url: absoluteUrl(cover.src),
        width: 960,
        height: 1280,
        alt: cover.alt,
      }
    : socialImage();

  return {
    title: { absolute: post.title },
    description: post.description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      locale: "tr_TR",
      url,
      siteName: site.name,
      title: post.title,
      description: post.description,
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt ?? post.publishedAt,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: [image.url],
    },
  };
}

export function lodgingJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["LodgingBusiness", "LocalBusiness"],
    "@id": `${site.url}/#business`,
    name: site.name,
    alternateName: site.alternateName,
    description: site.description,
    url: site.url,
    telephone: site.phoneE164,
    hasMap: mapsHref(),
    sameAs: [site.mapsCidUrl],
    email: site.email,
    image: [
      absoluteUrl("/logo.png"),
      absoluteUrl("/images/dis-cephe-gece-bulus-apart.jpg"),
      absoluteUrl("/images/oda-marmara-genel-1.jpg"),
      absoluteUrl("/images/pembe-oda-yatak-koltuk.jpg"),
    ],
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: site.phoneE164,
        contactType: "reservations",
        areaServed: "TR",
        availableLanguage: "Turkish",
      },
      {
        "@type": "ContactPoint",
        telephone: site.phoneE164,
        contactType: "customer support",
        url: `https://wa.me/${site.whatsapp}`,
        areaServed: "TR",
        availableLanguage: "Turkish",
      },
    ],
    priceRange: site.priceRange,
    currenciesAccepted: "TRY",
    paymentAccepted: "Telefon ile netleştirilir",
    address: {
      "@type": "PostalAddress",
      streetAddress: `${site.address.neighborhood}, ${site.address.street}`,
      addressLocality: site.address.district,
      addressRegion: site.address.city,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: site.geo.latitude,
      longitude: site.geo.longitude,
    },
    areaServed: [
      { "@type": "City", name: "Bursa" },
      { "@type": "AdministrativeArea", name: "Osmangazi" },
    ],
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "00:00",
      closes: "23:59",
    },
    amenityFeature: [
      { "@type": "LocationFeatureSpecification", name: "Ücretsiz Wi-Fi", value: true },
      { "@type": "LocationFeatureSpecification", name: "Eşyalı daire", value: true },
      { "@type": "LocationFeatureSpecification", name: "7/24 iletişim", value: true },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Konaklama süreleri",
      itemListElement: [
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Günlük apart", url: absoluteUrl("/bursa-apart-gunluk") } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Saatlik apart", url: absoluteUrl("/bursa-apart-saatlik") } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Haftalık apart", url: absoluteUrl("/bursa-apart-haftalik") } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Aylık apart", url: absoluteUrl("/bursa-apart-aylik") } },
      ],
    },
  };
}

export function faqJsonLd(faqs: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function landingJsonLd(page: LandingPage) {
  return [
    breadcrumbJsonLd([
      { name: "Ana Sayfa", path: "/" },
      { name: page.navLabel, path: page.path },
    ]),
    faqJsonLd(page.faqs),
  ];
}

export function articleJsonLd(post: BlogPost) {
  const images =
    post.images.length > 0
      ? post.images.map((photo) => absoluteUrl(photo.src))
      : [absoluteUrl("/opengraph-image")];

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    inLanguage: "tr-TR",
    mainEntityOfPage: absoluteUrl(post.path),
    author: {
      "@type": "Organization",
      name: site.name,
      url: site.url,
    },
    publisher: {
      "@type": "Organization",
      name: site.name,
      url: site.url,
      logo: {
        "@type": "ImageObject",
        url: absoluteUrl("/logo.png"),
      },
    },
    image: images,
  };
}
