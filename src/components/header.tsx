import Link from "next/link";
import { profile } from "@/content/site";

const nav = [
  { label: "Experience", href: "/#experience", hideOnMobile: true },
  { label: "Projects", href: "/#projects", hideOnMobile: false },
  { label: "Writing", href: "/blog", hideOnMobile: false },
];

export function Header() {
  return (
    <header
      className="sticky top-0 z-40 bg-bg/70 backdrop-blur-md"
      style={{ viewTransitionName: "site-header" }}
    >
      <div className="mx-auto flex h-16 max-w-3xl items-center justify-between gap-4 px-6">
        <Link
          href="/"
          className="font-mono text-sm font-semibold tracking-tight text-fg"
        >
          {profile.name.toLowerCase().replace(" ", "")}
          <span className="text-accent">.com</span>
        </Link>
        <nav aria-label="Main">
          <ul className="flex items-center gap-1 text-sm">
            {nav.map((item) => (
              <li
                key={item.href}
                className={item.hideOnMobile ? "hidden sm:block" : ""}
              >
                <Link
                  href={item.href}
                  className="block rounded-md px-2.5 py-2 text-muted transition-colors hover:text-fg"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
