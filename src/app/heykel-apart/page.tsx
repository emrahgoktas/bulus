import { LandingView } from "@/components/landing-page";
import { heykelPage } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata(heykelPage);

export default function HeykelPage() {
  return <LandingView page={heykelPage} />;
}
