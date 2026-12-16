import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { alt, size } from "@/app/opengraph-image";
import { formatDate, getPosts, getPostSlugs } from "@/lib/posts";
import { ArrowLeftIcon } from "@/components/icons";
import { PostTitle } from "@/components/post-title";

export async function generateStaticParams() {
  const slugs = await getPostSlugs();
  return slugs.map((slug) => ({ slug }));
}

async function getPost(slug: string) {
  const posts = await getPosts();
  return posts.find((post) => post.slug === slug);
}

export async function generateMetadata({
  params,
}: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.summary,
    openGraph: {
      type: "article",
      title: post.title,
      description: post.summary,
      publishedTime: post.date,
      // Setting openGraph here drops the image inherited from the root layout.
      images: [{ url: "/opengraph-image", ...size, alt }],
    },
  };
}

export default async function PostPage({
  params,
}: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  const { default: Content } = await import(`@/content/posts/${slug}.mdx`);

  return (
    <article className="pt-12 sm:pt-16">
      <Link
        href="/blog"
        className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-accent"
      >
        <ArrowLeftIcon />
        All posts
      </Link>
      <header className="mt-8 border-b border-border pb-8">
        <time dateTime={post.date} className="font-mono text-xs text-subtle">
          {formatDate(post.date)}
        </time>
        <PostTitle slug={post.slug}>
          <h1 className="mt-2 w-fit text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
            {post.title}
          </h1>
        </PostTitle>
        <p className="mt-3 text-lg text-muted">{post.summary}</p>
      </header>
      <div className="prose mt-10">
        <Content />
      </div>
    </article>
  );
}
