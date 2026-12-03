import { InfoPage } from "@/components/info-page";
import { gizlilikPage } from "@/lib/legal";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: gizlilikPage.metaTitle,
  description: gizlilikPage.description,
  path: gizlilikPage.path,
});

export default function GizlilikPolitikasiPage() {
  return (
    <InfoPage
      path={gizlilikPage.path}
      title={gizlilikPage.title}
      h1={gizlilikPage.h1}
      intro={gizlilikPage.intro}
      sections={[...gizlilikPage.sections]}
    />
  );
}
