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
import { Section, Tags } from "@/components/section";
import {
  ArrowUpRightIcon,
  FileIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
} from "@/components/icons";

const linkIcons = {
  GitHub: GitHubIcon,
  LinkedIn: LinkedInIcon,
  Email: MailIcon,
};

export default async function Home() {
  const posts = (await getPosts()).slice(0, 3);

  return (
    <>
      <section className="pt-16 sm:pt-24" aria-label="Introduction">
        <div className="flex flex-col-reverse gap-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-mono text-sm text-accent">Hi, I&apos;m</p>
            <h1 className="mt-2 text-4xl font-semibold tracking-tight text-fg sm:text-5xl">
              {profile.name}
            </h1>
            <p className="mt-3 text-lg text-muted">
              {profile.role} · {profile.focus}
            </p>
            <p className="mt-1 font-mono text-xs text-subtle">
              {profile.location}
            </p>
          </div>
          <Image
            src={profile.photo}
            alt={`Portrait of ${profile.name}`}
            width={128}
            height={128}
            priority
            className="size-24 rounded-full border border-border object-cover sm:size-32"
          />
        </div>
        <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted">
          {profile.summary}
        </p>
        <ul className="mt-8 flex flex-wrap gap-3">
          {links.map((link) => {
            const Icon = linkIcons[link.label];
            return (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-4 py-2 text-sm font-medium text-fg transition-colors hover:border-accent hover:text-accent"
                >
                  <Icon />
                  {link.label}
                </a>
              </li>
            );
          })}
          <li>
            <a
              href={profile.resume}
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-medium text-bg transition-opacity hover:opacity-90"
            >
              <FileIcon />
              Resume
            </a>
          </li>
        </ul>
      </section>

      <Section id="about" title="About">
        <div className="space-y-4 leading-relaxed text-muted">
          {profile.bio.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <dl className="mt-10 grid gap-6 sm:grid-cols-3">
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
        <ol className="relative space-y-10 border-l border-border pl-6">
          {experience.map((job) => (
            <li key={`${job.company}-${job.start}`} className="relative">
              <span
                aria-hidden
                className="absolute top-2 -left-[29px] size-2.5 rounded-full border-2 border-bg bg-accent"
              />
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="font-semibold text-fg">
                  {job.title}
                  <span className="font-normal text-muted">
                    {" "}
                    · {job.company}
                  </span>
                </h3>
                <p className="shrink-0 font-mono text-xs text-subtle">
                  {job.start} – {job.end}
                </p>
              </div>
              <ul className="mt-3 list-disc space-y-1.5 pl-4 text-sm leading-relaxed text-muted marker:text-border">
                {job.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <div className="mt-4">
                <Tags items={job.tech} />
              </div>
            </li>
          ))}
        </ol>
        <div className="mt-12 rounded-xl border border-border bg-surface p-5">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
            <h3 className="font-semibold text-fg">
              {education.degree}
              <span className="font-normal text-muted">
                {" "}
                · {education.school}
              </span>
            </h3>
            <p className="font-mono text-xs text-subtle">
              {education.graduated}
            </p>
          </div>
          <p className="mt-1 text-sm text-muted">
            {education.honors.join(" · ")} · Minors in{" "}
            {education.minors.join(" and ")}
          </p>
        </div>
      </Section>

      <Section id="projects" title="Projects">
        <ul className="grid gap-4 sm:grid-cols-2">
          {projects.map((project) => {
            const href = project.href ?? project.repo;
            return (
              <li
                key={project.name}
                className="group relative flex flex-col rounded-xl border border-border bg-surface p-5 transition-colors hover:border-accent"
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-semibold text-fg">
                    {href ? (
                      <a
                        href={href}
                        className="after:absolute after:inset-0 after:rounded-xl"
                      >
                        {project.name}
                      </a>
                    ) : (
                      project.name
                    )}
                  </h3>
                  {href && (
                    <ArrowUpRightIcon className="mt-1 shrink-0 text-subtle transition-colors group-hover:text-accent" />
                  )}
                </div>
                <p className="mt-1 font-mono text-xs text-subtle">
                  {project.period}
                </p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                  {project.description}
                </p>
                <div className="mt-4">
                  <Tags items={project.tech} />
                </div>
              </li>
            );
          })}
        </ul>
      </Section>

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
        <ul className="divide-y divide-border">
          {posts.map((post) => (
            <li key={post.slug}>
              <Link
                href={`/blog/${post.slug}`}
                className="group flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
              >
                <span className="font-medium text-fg transition-colors group-hover:text-accent">
                  {post.title}
                </span>
                <time
                  dateTime={post.date}
                  className="shrink-0 font-mono text-xs text-subtle"
                >
                  {formatDate(post.date)}
                </time>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="contact" title="Contact">
        <p className="max-w-xl leading-relaxed text-muted">
          The best way to reach me is by email at{" "}
          <a
            href={`mailto:${profile.email}`}
            className="text-fg underline decoration-accent underline-offset-4"
          >
            {profile.email}
          </a>
          , or connect with me on{" "}
          <a
            href={links[1].href}
            className="text-fg underline decoration-accent underline-offset-4"
          >
            LinkedIn
          </a>
          .
        </p>
      </Section>
    </>
  );
}
