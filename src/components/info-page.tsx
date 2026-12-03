import { Breadcrumb } from "@/components/breadcrumb";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbJsonLd } from "@/lib/seo";

export type InfoSection = {
  title: string;
  paragraphs: readonly string[];
};

export function InfoPage({
  path,
  title,
  h1,
  intro,
  sections,
}: {
  path: string;
  title: string;
  h1: string;
  intro: string;
  sections: InfoSection[];
}) {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Ana Sayfa", path: "/" },
          { name: title, path },
        ])}
      />
      <article className="bg-white">
        <div className="mx-auto w-full max-w-3xl px-4 py-8 md:py-12">
          <Breadcrumb items={[{ name: "Ana Sayfa", path: "/" }, { name: title }]} />
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-ink md:text-4xl">{h1}</h1>
          <p className="mt-4 text-base leading-7 text-muted">{intro}</p>
          <div className="mt-10 space-y-8">
            {sections.map((section) => (
              <section key={section.title}>
                <h2 className="text-xl font-bold tracking-tight text-ink">{section.title}</h2>
                <div className="mt-3 space-y-3 text-base leading-7 text-ink">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </article>
    </>
  );
}
