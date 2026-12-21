import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogArticle } from "@/components/blog-article";
import { getAllBlogPosts, getBlogPost } from "@/lib/blog";
import { buildArticleMetadata } from "@/lib/seo";

const notFoundMetadata: Metadata = {
  title: { absolute: "Sayfa bulunamadı | bursaapartbulus.com" },
  robots: { index: false, follow: true },
};

export async function generateStaticParams() {
  return getAllBlogPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  // cacheComponents ile dynamicParams=false kullanılamıyor; bilinmeyen slug'da
  // boş metadata ana sayfa başlığına düşmesin diye not-found metadata dönülür.
  if (!post) {
    return notFoundMetadata;
  }
  return buildArticleMetadata(post);
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) {
    notFound();
  }
  return <BlogArticle post={post} />;
}
