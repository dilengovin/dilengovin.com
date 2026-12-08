import { links, profile } from "@/content/site";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border">
      <div className="mx-auto flex max-w-3xl flex-col gap-3 px-6 py-8 text-sm text-subtle sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {profile.name} · {profile.location}
        </p>
        <ul className="flex gap-5">
          {links.map((link) => (
            <li key={link.label}>
              <a href={link.href} className="transition-colors hover:text-fg">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
