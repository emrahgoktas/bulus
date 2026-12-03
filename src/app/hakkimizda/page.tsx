import { InfoPage } from "@/components/info-page";
import { hakkimizdaPage } from "@/lib/legal";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: hakkimizdaPage.metaTitle,
  description: hakkimizdaPage.description,
  path: hakkimizdaPage.path,
});

export default function HakkimizdaPage() {
  return (
    <InfoPage
      path={hakkimizdaPage.path}
      title={hakkimizdaPage.title}
      h1={hakkimizdaPage.h1}
      intro={hakkimizdaPage.intro}
      sections={[...hakkimizdaPage.sections]}
    />
  );
}
