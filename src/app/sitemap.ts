import type { MetadataRoute } from "next";
import { profile } from "@/content/site";
import { getPosts } from "@/lib/posts";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getPosts();
  return [
    { url: profile.url, priority: 1 },
    { url: `${profile.url}/blog`, priority: 0.8 },
    ...posts.map((post) => ({
      url: `${profile.url}/blog/${post.slug}`,
      lastModified: post.date,
    })),
  ];
}
