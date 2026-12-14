import { JakuziLanding } from "@/components/jakuzi-landing";
import { getJakuziPage } from "@/lib/jakuzi-pages";
import { buildMetadata } from "@/lib/seo";

const page = getJakuziPage("/bursa-gunluk-jakuzili-kiralik-daire");

export const metadata = buildMetadata(page);

export default function BursaGunlukJakuziliKiralikDairePage() {
  return <JakuziLanding page={page} />;
}
