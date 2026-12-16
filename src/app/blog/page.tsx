import type { Metadata } from "next";
import Link from "next/link";
import { formatDate, getPosts } from "@/lib/posts";
import { PostTitle } from "@/components/post-title";

export const metadata: Metadata = {
  title: "Writing",
  description: "Notes and articles on software engineering.",
};

export default async function BlogIndex() {
  const posts = await getPosts();

  return (
    <div className="pt-16 sm:pt-24">
      <h1 className="text-3xl font-semibold tracking-tight text-fg">Writing</h1>
      <p className="mt-3 text-muted">
        Notes on software engineering, projects, and things I&apos;m learning.
      </p>
      <ul className="mt-12 space-y-10">
        {posts.map((post) => (
          <li key={post.slug}>
            <article>
              <time
                dateTime={post.date}
                className="font-mono text-xs text-subtle"
              >
                {formatDate(post.date)}
              </time>
              <PostTitle slug={post.slug}>
                <h2 className="mt-1 w-fit text-lg font-semibold">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="text-fg transition-colors hover:text-accent"
                  >
                    {post.title}
                  </Link>
                </h2>
              </PostTitle>
              <p className="mt-2 leading-relaxed text-muted">{post.summary}</p>
            </article>
          </li>
        ))}
      </ul>
    </div>
  );
}
