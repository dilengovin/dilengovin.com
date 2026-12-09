import Image from "next/image";
import Link from "next/link";
import {
  education,
  experience,
  links,
  profile,
  projects,
  skills,
} from "@/content/site";
import { formatDate, getPosts } from "@/lib/posts";
import { getGitHubActivity } from "@/lib/github";
import { GitHubActivity } from "@/components/github-activity";
import { PostTitle } from "@/components/post-title";
import { Section, Tags } from "@/components/section";
import {
  ArrowUpRightIcon,
  GitHubIcon,
  ArizonaBlockAIcon,
  LinkedInIcon,
  MailIcon,
} from "@/components/icons";

const linkIcons = {
  GitHub: GitHubIcon,
  LinkedIn: LinkedInIcon,
  Email: MailIcon,
};

/** Renders text with *starred* words in the accent color. */
function Emphasis({ text }: { text: string }) {
  return text.split(/\*(.+?)\*/).map((part, i) =>
    i % 2 === 1 ? (
      <span key={i} className="text-accent">
        {part}
      </span>
    ) : (
      part
    ),
  );
}

// Shared styles for a row card: a date column beside the content, which
// lights up on hover. Used by Experience and Writing.
const rowCard =
  "-mx-5 flex flex-col gap-2 rounded-xl border border-transparent p-5 transition duration-200 hover:border-accent/20 hover:bg-surface sm:flex-row sm:gap-6";
const rowDate = "shrink-0 pt-0.5 font-mono text-xs text-subtle sm:w-36";

/** "dnd-campaign-manager" from "https://github.com/dilengovin/dnd-campaign-manager". */
function repoName(url: string | undefined): string | undefined {
  return url?.replace(/\/$/, "").split("/").pop();
}

export default async function Home() {
  const [allPosts, activity] = await Promise.all([
    getPosts(),
    getGitHubActivity(),
  ]);
  const posts = allPosts.slice(0, 3);

  return (
    <>
      <section className="pt-16 sm:pt-28" aria-label="Introduction">
        <Image
          src={profile.photo}
          alt={`Portrait of ${profile.name}`}
          width={88}
          height={88}
          priority
          className="size-20 rounded-full border border-border object-cover sm:size-22"
        />
        <h1 className="mt-6 text-5xl leading-none font-bold tracking-[-0.045em] text-fg sm:text-7xl">
          {profile.name}
        </h1>
        <p className="mt-3 text-lg font-medium text-fg/90 sm:text-xl">
          {profile.role}
        </p>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted sm:text-[22px] sm:leading-normal">
          <Emphasis text={profile.pitch} />
        </p>
        <p className="mt-6 flex items-center gap-2 font-mono text-xs text-subtle">
          <span aria-hidden className="size-2 rounded-full bg-accent" />
          {profile.location} · {profile.availability}
        </p>
        <ul className="mt-6 -ml-2.5 flex flex-wrap items-center gap-1">
          {links.map((link) => {
            const Icon = linkIcons[link.label];
            return (
              <li key={link.label}>
                <a
                  href={link.href}
                  aria-label={link.label}
                  className="flex size-11 items-center justify-center rounded-lg text-muted transition-colors hover:bg-surface hover:text-accent"
                >
                  <Icon width={20} height={20} />
                </a>
              </li>
            );
          })}
          <li className="ml-2.5">
            <a
              href={profile.resume}
              className="inline-flex h-11 items-center rounded-lg bg-accent px-5 text-sm font-semibold text-on-accent transition-opacity hover:opacity-90"
            >
              Resume
            </a>
          </li>
        </ul>
      </section>

      <Section id="about" title="About">
        <div className="space-y-4 text-[17px] leading-relaxed text-muted">
          {profile.bio.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <dl className="mt-10 grid gap-6 sm:grid-cols-2">
          {skills.map((group) => (
            <div key={group.group}>
              <dt className="mb-3 text-sm font-medium text-fg">
                {group.group}
              </dt>
              <dd>
                <Tags items={group.items} />
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="experience" title="Experience">
        <ol className="dim-siblings space-y-2">
          {experience.map((job) => (
            <li
              key={`${job.company}-${job.start}`}
              className={rowCard}
            >
              <p className={rowDate}>
                {job.start} – {job.end}
              </p>
              <div className="min-w-0 flex-1">
                <h3 className="font-semibold text-fg">
                  {job.title}
                  <span className="font-normal text-muted">
                    {" "}
                    · {job.company}
                  </span>
                </h3>
                {job.compact ? (
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {job.compact.summary}
                  </p>
                ) : (
                  <>
                    <ul className="mt-3 list-disc space-y-1.5 pl-4 text-sm leading-relaxed text-muted marker:text-subtle">
                      {job.highlights.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                    <div className="mt-4">
                      <Tags items={job.tech} />
                    </div>
                  </>
                )}
              </div>
            </li>
          ))}
        </ol>
        <a
          href={profile.resume}
          className="mt-6 inline-block text-sm font-medium text-fg transition-colors hover:text-accent"
        >
          View full résumé →
        </a>
      </Section>

      <Section id="education" title="Education">
        <div className="flex items-start gap-4 rounded-xl border border-border bg-surface p-5">
          <span className="grid size-10 shrink-0 place-items-center rounded-lg border border-border bg-bg">
            <ArizonaBlockAIcon width={24} height={24} />
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
              <h3 className="font-semibold text-fg">{education.degree}</h3>
              <p className="shrink-0 font-mono text-xs whitespace-nowrap text-subtle">
                {education.graduated}
              </p>
            </div>
            <p className="mt-1 text-sm text-muted">{education.school}</p>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {education.honors.join(" · ")} · Minors in{" "}
              {education.minors.join(" and ")}
            </p>
          </div>
        </div>
      </Section>

      <Section id="projects" title="Projects">
        <ul className="dim-siblings grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-4">
          {projects.map((project) => {
            const href = project.href ?? project.repo;
            const name = repoName(project.repo);
            const updated = name ? activity?.pushedAgo[name] : undefined;
            return (
              <li
                key={project.name}
                className="group relative flex flex-col gap-3 rounded-2xl border border-border/60 bg-surface/40 p-5 transition duration-200 hover:border-accent/40 hover:bg-surface motion-safe:hover:-translate-y-0.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="font-mono text-[11px] text-subtle">
                    {project.period}
                  </p>
                  {href && (
                    <ArrowUpRightIcon className="shrink-0 text-subtle transition-colors group-hover:text-accent" />
                  )}
                </div>
                <h3 className="leading-snug font-semibold text-fg transition-colors group-hover:text-accent">
                  {href ? (
                    <a
                      href={href}
                      className="after:absolute after:inset-0 after:rounded-2xl"
                    >
                      {project.name}
                    </a>
                  ) : (
                    project.name
                  )}
                </h3>
                <p className="flex-1 text-sm leading-relaxed text-muted">
                  {project.description}
                </p>
                <Tags items={project.tech} />
                {updated && (
                  <p className="font-mono text-[11px] text-subtle">
                    Updated {updated}
                  </p>
                )}
              </li>
            );
          })}
        </ul>
      </Section>

      {activity && <GitHubActivity commits={activity.commits} />}

      <Section
        id="writing"
        title="Writing"
        action={
          <Link
            href="/blog"
            className="text-sm text-muted transition-colors hover:text-accent"
          >
            All posts →
          </Link>
        }
      >
        <ul className="dim-siblings space-y-2">
          {posts.map((post) => (
            <li key={post.slug} className="transition-opacity">
              <Link href={`/blog/${post.slug}`} className={`group ${rowCard}`}>
                <time dateTime={post.date} className={rowDate}>
                  {formatDate(post.date)}
                </time>
                <span className="min-w-0 flex-1">
                  <PostTitle slug={post.slug}>
                    <span className="block w-fit font-semibold text-fg transition-colors group-hover:text-accent">
                      {post.title}
                    </span>
                  </PostTitle>
                  <span className="mt-2 block text-sm leading-relaxed text-muted">
                    {post.summary}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <section
        id="contact"
        aria-labelledby="contact-title"
        className="reveal mt-24 border-t border-border pt-12 sm:mt-28"
      >
        <h2
          id="contact-title"
          className="text-3xl font-semibold tracking-tight text-fg sm:text-4xl"
        >
          Let&apos;s build something.
        </h2>
        <p className="mt-4 max-w-xl leading-relaxed text-muted">
          I&apos;m open to software engineering roles in Angular, full-stack,
          and AI automation. Email is the fastest way to reach me, or connect
          on{" "}
          <a
            href={links[1].href}
            className="text-fg underline decoration-accent underline-offset-4"
          >
            LinkedIn
          </a>
          .
        </p>
        <a
          href={`mailto:${profile.email}`}
          className="mt-6 inline-flex h-11 items-center rounded-lg bg-accent px-5 text-sm font-semibold text-on-accent transition-opacity hover:opacity-90"
        >
          {profile.email}
        </a>
      </section>
    </>
  );
}
