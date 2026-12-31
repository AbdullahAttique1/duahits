import { Suspense, type ReactNode } from "react";
import Link from "next/link";
import { connection } from "next/server";
import { isAdmin } from "@/lib/admin-auth";
import { ensureSchema } from "@/lib/db";
import { login, logout } from "./actions";

export const field = "w-full rounded-xl border border-ink/15 bg-white px-4 py-3 text-sm focus:border-sand";
export const card = "rounded-2xl bg-white/80 p-5 shadow-lg shadow-ink/5 ring-1 ring-ink/5";
export const button = "rounded-xl bg-ink px-5 py-3 text-sm font-semibold text-ivory transition hover:-translate-y-0.5 hover:shadow-lg";
export const small = "rounded-lg bg-ink px-4 py-2 text-xs font-semibold text-ivory hover:opacity-85";
export const tones: Record<string, string> = {
  new: "bg-amber-100 text-amber-900", confirmed: "bg-sky-100 text-sky-900", shipped: "bg-violet-100 text-violet-900",
  delivered: "bg-emerald-100 text-emerald-900", cancelled: "bg-red-100 text-red-900",
};
const link = "rounded-xl px-4 py-2 text-sm font-semibold whitespace-nowrap hover:bg-ivory/10 hover:text-sand";

/** Centred dark screen, used for sign in and setup messages. */
function Gate({ children }: { children: ReactNode }) {
  return (
    <div className="grid min-h-screen place-items-center bg-[radial-gradient(circle_at_top,#34414e,#1a2026_65%)] p-4">
      <div className="w-full max-w-sm rounded-3xl bg-ivory p-8 text-center shadow-2xl">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/logo.png" alt="" className="mx-auto mb-4 h-24 w-auto rounded-2xl" />
        <h1 className="mb-4 font-serif text-3xl">Dua Fits admin</h1>
        {children}
      </div>
    </div>
  );
}

const messages: Record<string, string> = {
  wrong: "Sign-in failed. Check the password.", added: "Product added.", saved: "Saved.", deleted: "Product deleted.",
  invalid: "Enter a name, a whole price, and upload an image or paste an https:// link.",
  file: "Use a JPG, PNG or WebP image up to 4 MB.", upload: "Upload failed. Check UPLOADTHING_TOKEN and try again.",
};
type Props = { title: string; searchParams: Promise<{ m?: string }>; load: () => Promise<ReactNode> };

/** Every admin page goes through here: nothing is loaded before the sign-in check. */
async function Content({ title, searchParams, load }: Props) {
  await connection();
  const { m = "" } = await searchParams;
  const note = messages[m] && (
    <p role="status" className="mb-5 rounded-xl border-l-4 border-sand bg-white px-4 py-3 text-sm font-semibold shadow">{messages[m]}</p>
  );
  if ((process.env.ADMIN_PASSWORD?.length ?? 0) < 12) return (
    <Gate><p>Admin is not set up. Add ADMIN_PASSWORD (at least 12 characters) to .env.local, then restart the server.</p></Gate>
  );
  if (!(await isAdmin())) return (
    <Gate>
      <form action={login} className="space-y-3">
        {note}
        <input type="password" name="password" required autoFocus aria-label="Password" placeholder="Admin password" className={field} />
        <button className={`${button} w-full`}>Sign in</button>
      </form>
    </Gate>
  );
  let body: ReactNode;
  try {
    await ensureSchema();
    body = await load();
  } catch (error) {
    console.error(error);
    return <Gate><p>Database not reachable. Check DATABASE_URL, then open /api/health.</p></Gate>;
  }
  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[15rem_minmax(0,1fr)]">
      <aside className="bg-ink p-4 text-ivory lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:p-6">
        <div className="flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/logo.png" alt="" className="h-14 w-auto rounded-xl ring-1 ring-sand/40" />
          <p className="font-serif text-2xl">Dua Fits</p>
        </div>
        <nav aria-label="Admin" className="mt-4 flex gap-1 overflow-x-auto lg:mt-8 lg:flex-col">
          {[["Dashboard", "/admin"], ["Orders", "/admin/orders"], ["Products", "/admin/products"], ["Add product", "/admin/products/new"]].map(([label, href]) => (
            <Link key={href} href={href} aria-current={title === label ? "page" : undefined}
              className={`${link} ${title === label ? "bg-ivory/15 text-sand" : ""}`}>{label}</Link>
          ))}
          <Link href="/" className={link}>View store ↗</Link>
        </nav>
        <form action={logout} className="mt-3 lg:mt-auto">
          <button className="w-full rounded-xl border border-sand/50 px-4 py-2 text-sm font-semibold hover:bg-sand hover:text-ink">Sign out</button>
        </form>
      </aside>
      <div className="p-4 sm:p-8">
        {note}
        <h1 className="mb-6 font-serif text-4xl">{title}</h1>
        {body}
      </div>
    </div>
  );
}

export default function Shell(props: Props) {
  return (
    <main>
      <Suspense fallback={<p className="p-8">Loading…</p>}><Content {...props} /></Suspense>
    </main>
  );
}
