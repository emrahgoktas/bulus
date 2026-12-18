import Image from "next/image";
import Link from "next/link";
import { Breadcrumb } from "@/components/breadcrumb";
import { Faq } from "@/components/faq";
import { FinalCta } from "@/components/final-cta";
import { JsonLd } from "@/components/json-ld";
import {
  formatBlogDate,
  getRelatedPosts,
  type BlogPost,
  type BlogTextPart,
} from "@/lib/blog";
import { articleJsonLd, breadcrumbJsonLd, faqJsonLd } from "@/lib/seo";
import { site } from "@/lib/site";

function RichParagraph({ parts }: { parts: BlogTextPart[] }) {
  return (
    <p className="text-base leading-7 text-ink">
      {parts.map((part, index) => {
        if (typeof part === "string") {
          return <span key={index}>{part}</span>;
        }
        return (
          <Link
            key={index}
            href={part.href}
            className="font-semibold text-coral-text underline decoration-line underline-offset-4 hover:decoration-coral-text"
          >
            {part.text}
          </Link>
        );
      })}
    </p>
  );
}

function BlogPhotoGrid({ post }: { post: BlogPost }) {
  const photos = post.images;
  if (photos.length === 0) return null;

  return (
    <figure className="mt-8">
      <div className="grid gap-3 sm:grid-cols-2">
        {photos.map((photo, index) => {
          const featured = index === 0;
          return (
            <div
              key={`${photo.src}-${index}`}
              className={`relative overflow-hidden rounded-2xl bg-surface ${
                featured ? "aspect-[3/2] sm:col-span-2" : "aspect-[3/2]"
              }`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes={
                  featured
                    ? "(max-width: 768px) calc(100vw - 2rem), 720px"
                    : "(max-width: 640px) calc(100vw - 2rem), 360px"
                }
                preload={featured}
                loading={featured ? "eager" : "lazy"}
                fetchPriority={featured ? "high" : "low"}
                className="object-cover"
                style={photo.position ? { objectPosition: photo.position } : undefined}
              />
            </div>
          );
        })}
      </div>
      <figcaption className="mt-3 text-sm text-muted">
        {site.name} daire fotoğrafları — Demirtaşpaşa, Osmangazi/Bursa.
      </figcaption>
    </figure>
  );
}

export function BlogArticle({ post }: { post: BlogPost }) {
  const related = getRelatedPosts(post);
  const publishedLabel = formatBlogDate(post.publishedAt);

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Ana Sayfa", path: "/" },
            { name: "Blog", path: "/blog" },
            { name: post.title, path: post.path },
          ]),
          articleJsonLd(post),
          faqJsonLd(post.faqs),
        ]}
      />
      <article className="bg-white">
        <div className="mx-auto w-full max-w-3xl px-4 py-8 md:py-12">
          <Breadcrumb
            items={[
              { name: "Ana Sayfa", path: "/" },
              { name: "Blog", path: "/blog" },
              { name: post.title },
            ]}
          />
          <header className="mt-3">
            <p className="text-sm font-semibold text-muted">
              <time dateTime={post.publishedAt}>{publishedLabel}</time>
              <span aria-hidden="true"> · </span>
              {site.name}
            </p>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-ink md:text-4xl">
              {post.h1}
            </h1>
          </header>

          <BlogPhotoGrid post={post} />

          <div className="mt-8 space-y-4 border-b border-line pb-8">
            {post.answerLead.map((paragraph) => (
              <p key={paragraph} className="text-base leading-7 text-ink">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="mt-10 space-y-10">
            {post.sections.map((section) => {
              const HeadingTag = section.level === 3 ? "h3" : "h2";
              const headingClass =
                section.level === 3
                  ? "text-lg font-bold tracking-tight text-ink"
                  : "text-xl font-bold tracking-tight text-ink md:text-2xl";

              return (
                <section key={section.heading}>
                  <HeadingTag className={headingClass}>{section.heading}</HeadingTag>
                  <div className="mt-3 space-y-3">
                    {section.paragraphs.map((parts, index) => (
                      <RichParagraph key={`${section.heading}-${index}`} parts={parts} />
                    ))}
                  </div>
                </section>
              );
            })}
          </div>

          <section className="mt-12">
            <h2 className="text-xl font-bold tracking-tight text-ink md:text-2xl">Sıkça sorulan sorular</h2>
            <div className="mt-4">
              <Faq items={post.faqs} />
            </div>
          </section>

          {related.length > 0 ? (
            <section className="mt-12">
              <h2 className="text-xl font-bold tracking-tight text-ink">İlgili yazılar</h2>
              <ul className="mt-4 space-y-3">
                {related.map((item) => {
                  const cover = item.images[0];
                  return (
                    <li key={item.slug}>
                      <Link
                        href={item.path}
                        className="flex gap-3 rounded-xl border border-line p-3 hover:border-ink sm:gap-4"
                      >
                        {cover ? (
                          <span className="relative block h-20 w-28 shrink-0 overflow-hidden rounded-lg bg-surface">
                            <Image
                              src={cover.src}
                              alt={cover.alt}
                              fill
                              sizes="112px"
                              fetchPriority="low"
                              className="object-cover"
                              style={
                                cover.position ? { objectPosition: cover.position } : undefined
                              }
                            />
                          </span>
                        ) : null}
                        <span className="min-w-0">
                          <span className="font-semibold text-ink">{item.title}</span>
                          <span className="mt-1 block text-sm text-muted">{item.excerpt}</span>
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </section>
          ) : null}
        </div>
      </article>
      <FinalCta title={post.ctaTitle} text={post.ctaText} pageName={post.title} />
    </>
  );
}
