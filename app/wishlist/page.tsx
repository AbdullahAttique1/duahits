import PageShell from "@/components/PageShell";
import ListView from "@/components/ListView";

export default function Page() {
  return <PageShell title="Wishlist"><ListView list="wishlist" /></PageShell>;
}
