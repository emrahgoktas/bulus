import { headers } from "next/headers";

/** Vercel kenarının ilettiği JA4. Snippet bunu tıklama kaydına yazar. */
export async function Ja4Inject() {
  const headerList = await headers();
  const ja4 = headerList.get("x-dg-ja4") ?? "";
  if (!/^t1[23][a-z0-9_]{8,80}$/i.test(ja4)) return null;

  return (
    <script
      dangerouslySetInnerHTML={{
        __html: `window.__DG_JA4=${JSON.stringify(ja4)};`,
      }}
    />
  );
}
