import PageShell from "@/components/PageShell";
import ListView from "@/components/ListView";

export default function Page() {
  return <PageShell title="Your bag"><ListView list="cart" /></PageShell>;
}
