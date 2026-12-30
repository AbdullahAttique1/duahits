/** Sample payment methods: keep only the ones you accept. */
const payments = ["Cash on delivery", "JazzCash", "Easypaisa"];

export default function FooterBottom() {
  return (
    <div className="mt-14 border-t border-ink/10 pt-8 text-center">
      <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="text-xs uppercase tracking-widest text-charcoal/70">Pakistan · PKR</p>
        <ul aria-label="Payment methods" className="flex flex-wrap justify-center gap-2">
          {payments.map((p) => (
            <li key={p} className="border border-ink/20 px-3 py-1 text-xs">{p}</li>
          ))}
        </ul>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/images/logo.png" alt="" className="mx-auto mt-10 h-28 w-auto rounded-2xl" />
      <p className="mt-4 font-serif text-4xl font-semibold uppercase tracking-[0.18em]">Dua Fits</p>
      <a href="#main" className="mt-4 inline-block text-xs font-semibold uppercase tracking-widest hover:underline">Back to top</a>
      <p className="mt-3 text-xs text-charcoal/60">© 2026 Dua Fits. All rights reserved.</p>
    </div>
  );
}
