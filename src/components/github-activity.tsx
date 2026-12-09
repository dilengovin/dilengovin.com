import type { RecentCommit } from "@/lib/github";
import { GITHUB_USER } from "@/lib/github";
import { Section } from "@/components/section";

export function GitHubActivity({ commits }: { commits: RecentCommit[] }) {
  if (commits.length === 0) return null;

  return (
    <Section
      id="activity"
      title="Recently shipped"
      action={
        <a
          href={`https://github.com/${GITHUB_USER}`}
          className="flex items-center gap-2 font-mono text-[11px] text-subtle transition-colors hover:text-accent"
        >
          <span aria-hidden className="size-1.5 rounded-full bg-accent" />
          live from GitHub
        </a>
      }
    >
      <ol className="overflow-hidden rounded-xl border border-border">
        {commits.map((commit) => (
          <li key={commit.url} className="border-t border-border first:border-t-0">
            <a
              href={commit.url}
              className="group flex flex-col gap-1 px-5 py-3.5 transition-colors hover:bg-surface sm:flex-row sm:items-baseline sm:gap-4"
            >
              <span className="shrink-0 font-mono text-xs text-accent sm:w-44">
                {commit.repo}
              </span>
              <span className="min-w-0 flex-1 truncate text-sm text-fg/90 transition-colors group-hover:text-fg">
                {commit.message}
              </span>
              <time
                dateTime={commit.date}
                className="shrink-0 font-mono text-[11px] text-subtle"
              >
                {commit.ago}
              </time>
            </a>
          </li>
        ))}
      </ol>
    </Section>
  );
}
