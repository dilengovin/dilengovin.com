import type { ReactNode } from "react";

export function Section({
  id,
  title,
  children,
  action,
}: {
  id: string;
  title: string;
  children: ReactNode;
  action?: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="pt-20">
      <div className="mb-8 flex items-baseline justify-between gap-4">
        <h2
          id={`${id}-title`}
          className="font-mono text-xs font-medium tracking-[0.2em] text-accent uppercase"
        >
          {title}
        </h2>
        {action}
      </div>
      {children}
    </section>
  );
}

export function Tags({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Technologies">
      {items.map((item) => (
        <li
          key={item}
          className="rounded-full border border-border px-2.5 py-0.5 font-mono text-[11px] text-muted"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}
