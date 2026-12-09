import Link from "next/link";
import { profile } from "@/content/site";

const nav = [
  { label: "About", href: "/#about" },
  { label: "Experience", href: "/#experience" },
  { label: "Projects", href: "/#projects" },
  { label: "Writing", href: "/blog" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-bg/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-3xl items-center justify-between gap-4 px-6">
        <Link
          href="/"
          className="font-mono text-sm font-semibold tracking-tight text-fg"
        >
          {profile.name.toLowerCase().replace(" ", "")}
          <span className="text-accent">.com</span>
        </Link>
        <nav aria-label="Main">
          <ul className="flex items-center gap-1 text-sm sm:gap-2">
            {nav.map((item) => (
              <li
                key={item.href}
                className={item.href === "/blog" ? "" : "hidden sm:block"}
              >
                <Link
                  href={item.href}
                  className="rounded-md px-2 py-1.5 text-muted transition-colors hover:text-fg"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <a
                href={profile.resume}
                className="ml-1 rounded-md border border-border bg-surface px-3 py-1.5 font-medium text-fg transition-colors hover:border-accent hover:text-accent"
              >
                Resume
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
