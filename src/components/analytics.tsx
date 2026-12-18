import Script from "next/script";
import { getGa4MeasurementId, getGoogleAdsId } from "@/lib/ads";

/**
 * gtag.js is kept off the LCP/TBT path. A few lines of inline stub queue
 * GA4 and Google Ads config immediately; the library itself loads after the
 * window load event, or at once if a phone/WhatsApp click calls __loadGtag.
 */
function gtagBootstrap(googleAdsId: string, ga4Id: string | null) {
  const ga4Config = ga4Id
    ? `gtag('config',${JSON.stringify(ga4Id)},{send_page_view:false});`
    : "";
  const src = JSON.stringify(`https://www.googletagmanager.com/gtag/js?id=${googleAdsId}`);

  return `window.dataLayer=window.dataLayer||[];window.gtag=window.gtag||function(){dataLayer.push(arguments);};gtag('js',new Date());gtag('config',${JSON.stringify(googleAdsId)});${ga4Config}(function(){var src=${src};function load(){if(document.getElementById('gtag-js'))return;var s=document.createElement('script');s.id='gtag-js';s.async=true;s.src=src;document.head.appendChild(s);}window.__loadGtag=load;function arm(){setTimeout(load,3500);}if(document.readyState==='complete')arm();else window.addEventListener('load',arm,{once:true});})();`;
}

export function Analytics() {
  const googleAdsId = getGoogleAdsId();
  const ga4Id = getGa4MeasurementId();
  const clarityId = process.env.NEXT_PUBLIC_CLARITY_ID?.match(/^[a-z0-9]+$/i)?.[0];
  const hotjarId = process.env.NEXT_PUBLIC_HOTJAR_ID?.match(/^\d+$/)?.[0];

  return (
    <>
      {googleAdsId ? (
        <script dangerouslySetInnerHTML={{ __html: gtagBootstrap(googleAdsId, ga4Id) }} />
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
