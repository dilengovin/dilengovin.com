import { ViewTransition, type ReactNode } from "react";

/**
 * Wraps a post title so it morphs between the post lists and the post page
 * when navigating with <Link>. Each slug must render one PostTitle per page.
 */
export function PostTitle({
  slug,
  children,
}: {
  slug: string;
  children: ReactNode;
}) {
  return (
    <ViewTransition name={`post-title-${slug}`} share="morph" default="none">
      {children}
    </ViewTransition>
  );
}
