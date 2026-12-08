import Link from "next/link";

export default function NotFound() {
  return (
    <div className="pt-24 text-center">
      <p className="font-mono text-sm text-accent">404</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight text-fg">
        Page not found
      </h1>
      <p className="mt-3 text-muted">
        That page doesn&apos;t exist, or it moved.
      </p>
      <Link
        href="/"
        className="mt-8 inline-block rounded-lg border border-border bg-surface px-4 py-2 text-sm font-medium text-fg transition-colors hover:border-accent hover:text-accent"
      >
        Back home
      </Link>
    </div>
  );
}
