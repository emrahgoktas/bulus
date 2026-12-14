import Link from "next/link";
import { PhoneLink, WhatsAppLink } from "@/components/cta-buttons";
import { Faq } from "@/components/faq";
import { Hero } from "@/components/hero";
import { JsonLd } from "@/components/json-ld";
import { MapSection } from "@/components/map-section";
import { Section } from "@/components/section";
import type { JakuziPage } from "@/lib/jakuzi-pages";
import { breadcrumbJsonLd, faqJsonLd } from "@/lib/seo";

export function JakuziLanding({ page }: { page: JakuziPage }) {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Ana Sayfa", path: "/" },
            { name: page.navLabel, path: page.path },
          ]),
          faqJsonLd(page.faqs),
        ]}
      />
      <Hero
        h1={page.h1}
        subtitle={page.subtitle}
        pageName={page.whatsappLabel}
        images={page.gallery}
        breadcrumb={[
          { name: "Ana Sayfa", path: "/" },
          { name: page.navLabel },
        ]}
      />
      {page.sections.map((section, index) => (
        <Section key={section.title} title={section.title} tone={index % 2 === 0 ? "surface" : "white"}>
          <div className="max-w-3xl space-y-4 text-base leading-7 text-ink">
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          {section.showMap ? (
            <div className="mt-8">
              <MapSection />
            </div>
          ) : null}
          {section.showLinks ? (
            <>
              <ul className="mt-8 grid gap-3 md:grid-cols-2">
                {page.related.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="block h-full rounded-2xl border border-line p-5 transition-colors hover:border-coral"
                    >
                      <h3 className="text-lg font-bold text-ink">{item.title}</h3>
                      <p className="mt-2 text-sm leading-6 text-muted">{item.text}</p>
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <PhoneLink className="w-full sm:w-auto" />
                <WhatsAppLink pageName={page.whatsappLabel} className="w-full sm:w-auto" />
              </div>
            </>
          ) : null}
        </Section>
      ))}
      <Section id="sss" tone="white" title="Sık sorulan sorular">
        <Faq items={page.faqs} />
      </Section>
    </>
  );
}
