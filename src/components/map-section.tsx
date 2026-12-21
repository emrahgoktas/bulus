"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { PhoneTextLink } from "@/components/cta-buttons";
import { exteriorPhoto } from "@/lib/apartments";
import { mapsEmbedSrc, mapsHref, site, formattedAddress } from "@/lib/site";

const frameClass = "h-[340px] w-full rounded-2xl border border-line bg-white md:h-[380px]";
const mapLabel = "Buluş Apart haritası, Demirtaşpaşa Osmangazi Bursa";

/**
 * The Maps embed is ~480 KiB. Keep the same frame, and attach the iframe
 * only once the frame is near the viewport so it does not compete with LCP.
 */
export function MapEmbed({ className = "" }: { className?: string }) {
  const [src, setSrc] = useState<string | null>(null);
  const holderRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = holderRef.current;
    if (!el || src) return;

    const load = () => setSrc((current) => current ?? mapsEmbedSrc());
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        load();
        observer.disconnect();
      },
      { rootMargin: "640px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [src]);

  if (src) {
    return (
      <iframe
        title={mapLabel}
        src={src}
        className={`${frameClass} ${className}`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
    );
  }

  return (
    <div
      ref={holderRef}
      className={`${frameClass} ${className}`}
      role="img"
      aria-label={mapLabel}
    />
  );
}

export function MapSection() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <div className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-line bg-white md:aspect-auto md:min-h-[340px]">
        <Image
          src={exteriorPhoto.src}
          alt={exteriorPhoto.alt}
          fill
          sizes="(max-width: 768px) calc(100vw - 2rem), 480px"
          className="object-cover"
          style={exteriorPhoto.position ? { objectPosition: exteriorPhoto.position } : undefined}
        />
      </div>
      <div className="rounded-2xl border border-line bg-white p-5">
        <h3 className="text-lg font-bold text-ink">Adres</h3>
        <p className="mt-3 text-base leading-7 text-ink">{formattedAddress()}</p>
        <p className="mt-2 text-sm leading-6 text-muted">
          Buluş Apart tek adreste hizmet verir. Giriş saatini telefon veya WhatsApp ile netleştiririz.
        </p>
        <dl className="mt-5 space-y-3 text-sm">
          <div>
            <dt className="font-bold text-ink">Çalışma</dt>
            <dd className="text-muted">7/24 telefon ve WhatsApp</dd>
          </div>
          <div>
            <dt className="font-bold text-ink">Site</dt>
            <dd>
              <a className="font-semibold text-ink" href={site.url}>
                {site.host}
              </a>
            </dd>
          </div>
          <div>
            <dt className="font-bold text-ink">Telefon</dt>
            <dd>
              <PhoneTextLink className="font-semibold text-coral-text underline underline-offset-4">
                {site.phoneDisplay}
              </PhoneTextLink>
            </dd>
          </div>
        </dl>
        <a
          href={mapsHref()}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex h-12 items-center justify-center rounded-xl bg-ink px-4 text-sm font-bold text-white"
        >
          Yol tarifi al
        </a>
      </div>
    </div>
  );
}
