"use client";

import { useEffect, useState } from "react";
import { PhoneLink, WhatsAppLink } from "@/components/cta-buttons";
import { usePageName } from "@/components/use-page-name";

function findConsentBanner(): HTMLElement | null {
  const accept = document.querySelector('[data-dg-consent="accept"]');
  if (accept) {
    const dialog = accept.closest('[role="dialog"]');
    if (dialog instanceof HTMLElement) return dialog;
  }

  for (const node of document.querySelectorAll('[role="dialog"]')) {
    if (!(node instanceof HTMLElement)) continue;
    const style = window.getComputedStyle(node);
    if (style.position !== "fixed" || style.display === "none" || style.visibility === "hidden") {
      continue;
    }
    if (style.bottom === "0px" || style.bottom === "0") return node;
  }
  return null;
}

const barClassName =
  "fixed inset-x-0 border-t border-line bg-white/95 backdrop-blur md:hidden";

const barInnerClassName =
  "grid grid-cols-2 gap-2 px-3 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]";

export function MobileCtaBar() {
  const pageName = usePageName();
  const [bannerHeight, setBannerHeight] = useState(0);

  useEffect(() => {
    let resizeObserver: ResizeObserver | null = null;
    let observedBanner: HTMLElement | null = null;

    const applyHeight = (raw: number) => {
      const height = raw > 0 ? Math.ceil(raw) : 0;
      setBannerHeight(height);
      document.documentElement.style.setProperty("--dg-banner-height", `${height}px`);
    };

    const observeBanner = (banner: HTMLElement | null) => {
      if (resizeObserver) {
        resizeObserver.disconnect();
        resizeObserver = null;
      }
      observedBanner = banner;
      if (!banner) {
        applyHeight(0);
        return;
      }
      applyHeight(banner.getBoundingClientRect().height);
      resizeObserver = new ResizeObserver((entries) => {
        for (const entry of entries) {
          applyHeight(entry.contentRect.height || banner.getBoundingClientRect().height);
        }
      });
      resizeObserver.observe(banner);
    };

    let frame = 0;

    const syncNow = () => {
      const banner = findConsentBanner();
      if (banner !== observedBanner) {
        observeBanner(banner);
      } else if (banner) {
        applyHeight(banner.getBoundingClientRect().height);
      } else {
        applyHeight(0);
      }
    };

    const sync = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        syncNow();
      });
    };

    syncNow();

    const mutationObserver = new MutationObserver(sync);
    // childList only: the consent banner is appended to body. Watching every
    // style/class mutation on the tree runs during hydration and adds TBT.
    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true,
    });
    window.addEventListener("resize", sync);

    return () => {
      mutationObserver.disconnect();
      resizeObserver?.disconnect();
      window.removeEventListener("resize", sync);
      if (frame) window.cancelAnimationFrame(frame);
      document.documentElement.style.setProperty("--dg-banner-height", "0px");
    };
  }, []);

  return (
    <div
      id="pr-mobile-sticky"
      data-testid="mobile-sticky-bar"
      data-sticky-offset={bannerHeight}
      className={barClassName}
      style={{ bottom: bannerHeight, zIndex: 0x7fffffff }}
    >
      <div className={barInnerClassName}>
        <PhoneLink size="lg" label="Hemen Ara" className="w-full gap-1.5 px-1.5 text-[13px] leading-none whitespace-nowrap" />
        <WhatsAppLink
          pageName={pageName}
          size="lg"
          label="WhatsApp'tan Sor"
          className="w-full gap-1.5 px-1.5 text-[13px] leading-none whitespace-nowrap"
        />
      </div>
    </div>
  );
}

export function MobileCtaFallback() {
  return (
    <div
      id="pr-mobile-sticky"
      data-testid="mobile-sticky-bar"
      className={`${barClassName} bottom-0 z-40 bg-white`}
    >
      <div className={barInnerClassName}>
        <PhoneLink size="lg" label="Hemen Ara" className="w-full gap-1.5 px-1.5 text-[13px] leading-none whitespace-nowrap" />
        <WhatsAppLink
          pageName="Buluş Apart"
          size="lg"
          label="WhatsApp'tan Sor"
          className="w-full gap-1.5 px-1.5 text-[13px] leading-none whitespace-nowrap"
        />
      </div>
    </div>
  );
}
