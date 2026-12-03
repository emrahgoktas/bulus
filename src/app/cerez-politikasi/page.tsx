import { InfoPage } from "@/components/info-page";
import { cerezPage } from "@/lib/legal";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: cerezPage.metaTitle,
  description: cerezPage.description,
  path: cerezPage.path,
});

export default function CerezPolitikasiPage() {
  return (
    <InfoPage
      path={cerezPage.path}
      title={cerezPage.title}
      h1={cerezPage.h1}
      intro={cerezPage.intro}
      sections={[...cerezPage.sections]}
    />
  );
}
