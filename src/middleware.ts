import { NextResponse, type NextFetchEvent, type NextRequest } from "next/server";

const FARM_JA4 = new Set([
  "t13d2013h2_a09f3c656075_7f0f34a4126d",
  "t13d1517h2_8daaf6152771_cb7bf5808d99",
  "t13d1516h2_8daaf6152771_806a8c22fdea",
]);

// Arama + SEO crawler'ları ve AI/LLM botları (masaüstü tarayıcı engeline takılmasın).
// Reklam tıklama koruması (DubixGuard / farm / mobil tarayıcı filtresi) değişmez.
const CRAWLERS =
  /AdsBot-Google|Mediapartners-Google|Googlebot|Google-InspectionTool|bingbot|AhrefsBot|SemrushBot|meta-webindexer|PTST\/|Chrome-Lighthouse|GPTBot|OAI-SearchBot|ChatGPT-User|PerplexityBot|Perplexity-User|ClaudeBot|anthropic|Google-Extended|Applebot-Extended|Bytespider|CCBot/i;

const OTHER_BROWSER =
  /SamsungBrowser|OPR\/|Opera Mini|UCBrowser|YaBrowser|Edg\/|EdgA\/|EdgiOS|FxiOS|OPiOS|DuckDuckGo|FBAN|FBAV|Instagram|TikTok|Bytedance|MicroMessenger|GSA\/|Firefox\/|wv\)/i;

function isAllowedMobileBrowser(userAgent: string): boolean {
  if (!userAgent) return false;
  if (CRAWLERS.test(userAgent)) return true;
  const ios = /iPhone|iPad|iPod/i.test(userAgent);
  const android = /Android/i.test(userAgent);
  if (!ios && !android) return false;
  if (OTHER_BROWSER.test(userAgent)) return false;
  if (ios) {
    if (/CriOS\/\d/i.test(userAgent)) return true;
    return /Safari\/\d/i.test(userAgent) && !/Chrome\//i.test(userAgent);
  }
  return /Chrome\/\d/i.test(userAgent) && /Mobile/i.test(userAgent);
}

const AW = "AW-11152089642";

function passiveHtml(sendTo: string): string {
  const id = JSON.stringify(sendTo);
  return `<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="robots" content="noindex"><title></title></head><body><script async src="https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(sendTo)}"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag("js",new Date());gtag("config",${id},{send_page_view:false});gtag("event","dubix_block",{send_to:${id},dubix_status:"blocked"});</script></body></html>`;
}

export function middleware(request: NextRequest, event: NextFetchEvent) {
  const ua = request.headers.get("user-agent") ?? "";
  if (CRAWLERS.test(ua)) return NextResponse.next();

  const ja4 = request.headers.get("x-vercel-ja4-digest") ?? "";
  // Boş sayfa varsayılan KAPALI. JA4 tarayıcı ailesini tanımlar, cihazı değil:
  // bu listeler gerçek iPhone Safari ve güncel Chrome ziyaretçilerini de yakalıyordu.
  // Tekrar açmak için Vercel env: DG_FARM_BLOCK=1
  const farm = process.env.DG_FARM_BLOCK === "1" && FARM_JA4.has(ja4);
  const browserBlocked = !isAllowedMobileBrowser(ua);

  if (farm || browserBlocked) {
    const response = new NextResponse(passiveHtml(AW), {
      status: 200,
      headers: {
        "content-type": "text/html; charset=utf-8",
        "cache-control": "private, no-store",
      },
    });

    const token = process.env.DUBIX_API_KEY;
    if (token) {
      const gclid = request.nextUrl.searchParams.get("gclid");
      const campaign = request.nextUrl.searchParams.get("utm_campaign");
      event.waitUntil(
        fetch("https://dubixguard.io/api/v1/click", {
          method: "POST",
          headers: {
            "content-type": "application/json",
            "x-api-key": token,
          },
          body: JSON.stringify({
            eventType: "landing",
            ja4,
            userAgent: ua,
            ...(gclid ? { gclid } : {}),
            ...(campaign ? { campaign } : {}),
          }),
        }).catch(() => undefined)
      );
    }
    return response;
  }

  const requestHeaders = new Headers(request.headers);
  if (ja4) requestHeaders.set("x-dg-ja4", ja4);
  const response = NextResponse.next({ request: { headers: requestHeaders } });
  response.cookies.set("dg_blk", "", { path: "/", maxAge: 0 });
  if (ja4) {
    response.cookies.set("dg_ja4", ja4, {
      path: "/",
      maxAge: 60 * 10,
      sameSite: "lax",
      secure: true,
    });
  }
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\..*).*)"],
};
