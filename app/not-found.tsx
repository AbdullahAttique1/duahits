import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-svh place-items-center px-6 text-center">
      <div>
        <h1 className="font-serif text-5xl">Page not found</h1>
        <p className="mt-3 text-sm text-charcoal/70">The page you are looking for does not exist.</p>
        <Link href="/" className="mt-8 inline-block bg-ink px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-ivory">
          Back to home
        </Link>
      </div>
    </main>
  );
}
