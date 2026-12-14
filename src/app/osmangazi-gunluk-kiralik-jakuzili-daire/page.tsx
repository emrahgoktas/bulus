import { JakuziLanding } from "@/components/jakuzi-landing";
import { getJakuziPage } from "@/lib/jakuzi-pages";
import { buildMetadata } from "@/lib/seo";

const page = getJakuziPage("/osmangazi-gunluk-kiralik-jakuzili-daire");

export const metadata = buildMetadata(page);

export default function OsmangaziGunlukKiralikJakuziliDairePage() {
  return <JakuziLanding page={page} />;
}
