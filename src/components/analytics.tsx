import Script from "next/script";
import { getGa4MeasurementId, getGoogleAdsId } from "@/lib/ads";

export function Analytics() {
  const googleAdsId = getGoogleAdsId();
  const ga4Id = getGa4MeasurementId();
  const clarityId = process.env.NEXT_PUBLIC_CLARITY_ID?.match(/^[a-z0-9]+$/i)?.[0];
  const hotjarId = process.env.NEXT_PUBLIC_HOTJAR_ID?.match(/^\d+$/)?.[0];

  return (
    <>
      {googleAdsId ? (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${googleAdsId}`}
            strategy="afterInteractive"
          />
          <Script id="google-ads-gtag" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${googleAdsId}');${ga4Id ? `gtag('config','${ga4Id}',{send_page_view:false});` : ""}`}
          </Script>
        </>
      ) : null}
      {clarityId ? (
        <Script id="microsoft-clarity" strategy="lazyOnload">
          {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","${clarityId}");`}
        </Script>
      ) : null}
      {hotjarId ? (
        <Script id="hotjar" strategy="lazyOnload">
          {`(function(h,o,t,j,a,r){h.hj=h.hj||function(){(h.hj.q=h.hj.q||[]).push(arguments)};h._hjSettings={hjid:${hotjarId},hjsv:6};a=o.getElementsByTagName("head")[0];r=o.createElement("script");r.async=1;r.src=t+h._hjSettings.hjid+j+h._hjSettings.hjsv;a.appendChild(r);})(window,document,"https://static.hotjar.com/c/hotjar-",".js?sv=");`}
        </Script>
      ) : null}
    </>
  );
}
