import { JakuziLanding } from "@/components/jakuzi-landing";
import { getJakuziPage } from "@/lib/jakuzi-pages";
import { buildMetadata } from "@/lib/seo";

const page = getJakuziPage("/bursa-merkez-jakuzili-apart");

export const metadata = buildMetadata(page);

export default function BursaMerkezJakuziliApartPage() {
  return <JakuziLanding page={page} />;
}
