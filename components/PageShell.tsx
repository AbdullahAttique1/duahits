import { Suspense, type ReactNode } from "react";
import Header from "./Header";

export default function PageShell({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <div className="relative min-h-screen">
      <Header />
      <main className="mx-auto max-w-7xl px-4 pt-32 pb-20 sm:px-6">
        {title && <h1 className="mb-8 font-serif text-4xl sm:text-5xl">{title}</h1>}
        <Suspense fallback={<p>Loading…</p>}>{children}</Suspense>
      </main>
    </div>
  );
}
