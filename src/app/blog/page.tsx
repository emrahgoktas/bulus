import Image from "next/image";
import Link from "next/link";
import { Breadcrumb } from "@/components/breadcrumb";
import { JsonLd } from "@/components/json-ld";
import { formatBlogDate, getAllBlogPosts } from "@/lib/blog";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

const path = "/blog";

export const metadata = buildMetadata({
  title: "Blog | Bursa Apart Rehberi | Buluş Apart",
  description:
    "Bursa günlük apart, sevgiliyle gezilecek yerler ve kısa süreli kiralama hakkında rehber yazılar. Buluş Apart blog.",
  path,
});

export default function BlogIndexPage() {
  const posts = getAllBlogPosts();

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Ana Sayfa", path: "/" },
          { name: "Blog", path },
        ])}
      />
      <section className="bg-white">
        <div className="mx-auto w-full max-w-3xl px-4 py-8 md:py-12">
          <Breadcrumb items={[{ name: "Ana Sayfa", path: "/" }, { name: "Blog" }]} />
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-ink md:text-4xl">
            Bursa Apart Blog
          </h1>
          <p className="mt-4 text-base leading-7 text-muted">
            Günlük kiralama, Bursa merkezde konaklama ve şehirde sakin planlar hakkında {site.name}{" "}
            rehberleri. Sorularınız için telefon veya WhatsApp yeterlidir.
          </p>
          <ul className="mt-10 space-y-5">
            {posts.map((post, index) => {
              const cover = post.images[0];
              return (
                <li key={post.slug}>
                  <article className="overflow-hidden rounded-2xl border border-line hover:border-ink">
                    {cover ? (
                      <Link href={post.path} className="relative block aspect-[16/9] bg-surface">
                        <Image
                          src={cover.src}
                          alt={cover.alt}
                          fill
                          sizes="(max-width: 768px) calc(100vw - 2rem), 720px"
                          preload={index === 0}
                          loading={index === 0 ? "eager" : "lazy"}
                          fetchPriority={index === 0 ? "high" : "low"}
                          className="object-cover"
                          style={
                            cover.position ? { objectPosition: cover.position } : undefined
                          }
                        />
                      </Link>
                    ) : null}
                    <div className="p-5">
                      <p className="text-sm font-semibold text-muted">
                        <time dateTime={post.publishedAt}>{formatBlogDate(post.publishedAt)}</time>
                      </p>
                      <h2 className="mt-2 text-xl font-bold tracking-tight text-ink">
                        <Link href={post.path} className="hover:text-coral-text">
                          {post.title}
                        </Link>
                      </h2>
                      <p className="mt-2 text-base leading-7 text-muted">{post.excerpt}</p>
                      <Link
                        href={post.path}
                        className="mt-4 inline-flex text-sm font-bold text-coral-text underline underline-offset-4"
                      >
                        Yazıyı oku
                      </Link>
                    </div>
                  </article>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </>
  );
}
