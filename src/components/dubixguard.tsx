const DEFAULT_TOKEN = "dg_live_d49138ad0b94228993efad0ab1003df95cf0eb0fb34211ed";
const TOKEN_RE = /^dg_live_[a-f0-9]{32,64}$/i;
const SDK_SRC = "https://dubixguard.io/dubixguard.min.js?v=2.6.0";

function getDubixGuardToken() {
  const fromEnv = process.env.NEXT_PUBLIC_DUBIXGUARD_TOKEN?.trim();
  const token = fromEnv || DEFAULT_TOKEN;
  return TOKEN_RE.test(token) ? token : null;
}

/**
 * DubixGuard click-protection snippet:
 * 1) inline config (must exist before the SDK runs)
 * 2) SDK after load, or on the first pointer/key, so it is not render-blocking
 *    and still attaches before a typical contact click.
 */
export function DubixGuard() {
  const token = getDubixGuardToken();
  if (!token) return null;

  const config = {
    token,
    endpoint: "https://dubixguard.io/api/v1/click",
    logClickEndpoint: "https://dubixguard.io/log-click",
    telemetryEndpoint: "https://track.dubixguard.io/click",
    optOutEndpoint: "https://dubixguard.io/api/v1/opt-out",
    consent: {
      mode: "required",
      privacyUrl: "https://dubixguard.io/privacy",
      locale: "tr",
    },
  };

  const loader = `(function(){var src=${JSON.stringify(SDK_SRC)};function load(){if(document.querySelector('script[data-dg-sdk]'))return;var s=document.createElement('script');s.src=src;s.async=true;s.setAttribute('data-dg-sdk','');document.body.appendChild(s);}function arm(){setTimeout(load,3500);}if(document.readyState==='complete')arm();else window.addEventListener('load',arm,{once:true});window.addEventListener('pointerdown',load,{once:true,passive:true});window.addEventListener('keydown',load,{once:true});})();`;

  return (
    <>
      <script
        dangerouslySetInnerHTML={{
          __html: `window.DubixGuardConfig=${JSON.stringify(config)};`,
        }}
      />
      <script dangerouslySetInnerHTML={{ __html: loader }} />
    </>
  );
}
