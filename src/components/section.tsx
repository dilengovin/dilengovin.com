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
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="reveal pt-24 sm:pt-28"
    >
      <div className="mb-6 flex items-baseline justify-between gap-4">
        <h2
          id={`${id}-title`}
          className="font-mono text-xs font-medium tracking-[0.12em] text-fg uppercase"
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
          className="rounded-full bg-accent/10 px-2.5 py-1 font-mono text-[11px] leading-none text-accent"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}
