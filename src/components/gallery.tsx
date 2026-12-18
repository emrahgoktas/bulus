"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState, type TouchEvent } from "react";
import { createPortal } from "react-dom";
import { CloseIcon } from "@/components/icons";
import type { Photo } from "@/lib/apartments";

/** Same ceiling as MobileCtaBar; portal mounts later on body so lightbox stacks above it. */
const LIGHTBOX_Z_INDEX = 2147483647;

export function Gallery({
  images,
  sizes,
  priority = false,
  className = "",
}: {
  images: Photo[];
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const closeRef = useRef<HTMLButtonElement>(null);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const titleId = useId();
  const cover = images[0];
  const current = images[index] ?? cover;

  useEffect(() => {
    if (!open) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
      if (event.key === "ArrowRight") {
        setIndex((value) => (value + 1) % images.length);
      }
      if (event.key === "ArrowLeft") {
        setIndex((value) => (value - 1 + images.length) % images.length);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, images.length]);

  if (!cover || !current) return null;

  const goPrev = () => {
    setIndex((value) => (value - 1 + images.length) % images.length);
  };

  const goNext = () => {
    setIndex((value) => (value + 1) % images.length);
  };

  const onTouchStart = (event: TouchEvent) => {
    const touch = event.changedTouches[0];
    if (!touch) return;
    touchStartX.current = touch.clientX;
    touchStartY.current = touch.clientY;
  };

  const onTouchEnd = (event: TouchEvent) => {
    if (touchStartX.current == null || touchStartY.current == null) return;
    const touch = event.changedTouches[0];
    if (!touch) return;

    const dx = touch.clientX - touchStartX.current;
    const dy = touch.clientY - touchStartY.current;
    touchStartX.current = null;
    touchStartY.current = null;

    if (images.length < 2) return;
    // Horizontal swipe only; ignore mostly-vertical gestures
    if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy)) return;
    if (dx < 0) goNext();
    else goPrev();
  };

  return (
    <>
      <button
        type="button"
        className={`group relative block aspect-[3/2] w-full overflow-hidden bg-surface text-left ${className}`}
        onClick={() => {
          setIndex(0);
          setOpen(true);
        }}
      >
        <Image
          src={cover.src}
          alt={cover.alt}
          fill
          sizes={sizes}
          preload={priority}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "low"}
          className="object-cover motion-safe:transition motion-safe:duration-300 motion-safe:group-hover:scale-[1.03]"
          style={cover.position ? { objectPosition: cover.position } : undefined}
        />
        <span className="absolute right-3 bottom-3 rounded-full bg-white/95 px-3 py-1.5 text-xs font-bold text-ink shadow-sm">
          {images.length} fotoğraf
        </span>
      </button>
      {open
        ? createPortal(
            <div
              className="fixed inset-0 flex h-dvh w-screen flex-col bg-black text-white"
              style={{ zIndex: LIGHTBOX_Z_INDEX }}
              role="dialog"
              aria-modal="true"
              aria-labelledby={titleId}
            >
              <div className="relative z-20 flex shrink-0 items-center justify-between gap-3 px-4 py-3">
                <p id={titleId} className="text-sm font-semibold">
                  {index + 1} / {images.length}
                </p>
                <button
                  ref={closeRef}
                  type="button"
                  className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/10 hover:bg-white/20"
                  onClick={() => setOpen(false)}
                  aria-label="Galeriyi kapat"
                >
                  <CloseIcon />
                </button>
              </div>
              <div
                className="relative flex min-h-0 w-full flex-1 items-center justify-center"
                onTouchStart={onTouchStart}
                onTouchEnd={onTouchEnd}
              >
                <button
                  type="button"
                  className="absolute inset-0 z-0"
                  aria-label="Galeriyi kapat"
                  onClick={() => setOpen(false)}
                />
                {/* pointer-events-none: taps pass through to backdrop close; arrows/thumbs stay above */}
                <div className="pointer-events-none relative z-10 h-full w-full">
                  <Image
                    src={current.src}
                    alt={current.alt}
                    fill
                    sizes="100vw"
                    quality={90}
                    loading="eager"
                    fetchPriority="auto"
                    className="object-contain"
                  />
                </div>
                {images.length > 1 ? (
                  <>
                    <button
                      type="button"
                      className="absolute top-1/2 left-3 z-20 inline-flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white text-lg font-bold text-ink"
                      aria-label="Önceki fotoğraf"
                      onClick={goPrev}
                    >
                      ‹
                    </button>
                    <button
                      type="button"
                      className="absolute top-1/2 right-3 z-20 inline-flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white text-lg font-bold text-ink"
                      aria-label="Sonraki fotoğraf"
                      onClick={goNext}
                    >
                      ›
                    </button>
                  </>
                ) : null}
              </div>
              <div className="relative z-20 flex shrink-0 gap-2 overflow-x-auto px-4 py-4">
                {images.map((image, imageIndex) => (
                  <button
                    key={image.src}
                    type="button"
                    className={`relative h-16 w-24 shrink-0 overflow-hidden rounded-lg ${imageIndex === index ? "ring-2 ring-white" : "opacity-70"}`}
                    onClick={() => setIndex(imageIndex)}
                    aria-label={`${imageIndex + 1}. fotoğrafı göster`}
                  >
                    <Image
                      src={image.src}
                      alt=""
                      fill
                      sizes="96px"
                      fetchPriority="low"
                      className="object-cover"
                      style={image.position ? { objectPosition: image.position } : undefined}
                    />
                  </button>
                ))}
              </div>
            </div>,
            document.body,
          )
        : null}
    </>
  );
}
