import { InfoPage } from "@/components/info-page";
import { kvkkPage } from "@/lib/legal";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: kvkkPage.metaTitle,
  description: kvkkPage.description,
  path: kvkkPage.path,
});

export default function KvkkPage() {
  return (
    <InfoPage
      path={kvkkPage.path}
      title={kvkkPage.title}
      h1={kvkkPage.h1}
      intro={kvkkPage.intro}
      sections={[...kvkkPage.sections]}
    />
  );
}
