import PageShell from "@/components/PageShell";
import Link from "next/link";

export default function Page() {
  return <PageShell title="Account"><p>Sign-in is not open yet. You can still use your <Link href="/cart" className="underline">bag</Link> and <Link href="/wishlist" className="underline">wishlist</Link> on this device.</p></PageShell>;
}
