import { JakuziLanding } from "@/components/jakuzi-landing";
import { getJakuziPage } from "@/lib/jakuzi-pages";
import { buildMetadata } from "@/lib/seo";

const page = getJakuziPage("/jakuzili-apart-osmangazi");

export const metadata = buildMetadata(page);

export default function JakuziliApartOsmangaziPage() {
  return <JakuziLanding page={page} />;
}
