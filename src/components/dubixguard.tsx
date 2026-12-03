const DEFAULT_TOKEN = "dg_live_d49138ad0b94228993efad0ab1003df95cf0eb0fb34211ed";
const TOKEN_RE = /^dg_live_[a-f0-9]{32,64}$/i;
const SDK_SRC = "https://dubixguard.io/dubixguard.min.js?v=2.6.0";

function getDubixGuardToken() {
  const fromEnv = process.env.NEXT_PUBLIC_DUBIXGUARD_TOKEN?.trim();
  const token = fromEnv || DEFAULT_TOKEN;
  return TOKEN_RE.test(token) ? token : null;
}

/**
 * DubixGuard click-protection snippet at end of <body>:
 * 1) inline config (must run first)
 * 2) deferred SDK — same order as the vendor snippet; root layout loads once.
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

  return (
    <>
      <script
        dangerouslySetInnerHTML={{
          __html: `window.DubixGuardConfig=${JSON.stringify(config)};`,
        }}
      />
      <script src={SDK_SRC} defer />
    </>
  );
}
