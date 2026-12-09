import { readdir } from "node:fs/promises";
import path from "node:path";
import { cacheLife } from "next/cache";

export type PostMeta = {
  slug: string;
  title: string;
  date: string;
  summary: string;
};

const POSTS_DIR = path.join(process.cwd(), "src/content/posts");

export async function getPostSlugs(): Promise<string[]> {
  "use cache";
  // Posts only change on deploy, so never revalidate on a timer.
  cacheLife("max");
  const files = await readdir(POSTS_DIR);
  return files
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => file.replace(/\.mdx$/, ""));
}

export async function getPosts(): Promise<PostMeta[]> {
  "use cache";
  // Posts only change on deploy, so never revalidate on a timer.
  cacheLife("max");
  const slugs = await getPostSlugs();
  const posts = await Promise.all(
    slugs.map(async (slug) => {
      const { metadata } = await import(`@/content/posts/${slug}.mdx`);
      return { slug, ...metadata } as PostMeta;
    }),
  );
  return posts.sort((a, b) => b.date.localeCompare(a.date));
}

export function formatDate(date: string): string {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}
