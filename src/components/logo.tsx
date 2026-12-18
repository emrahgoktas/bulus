import Image from "next/image";
import Link from "next/link";

/**
 * Header logo is about 85×64 CSS px (106×80 from md). Width/height drive a
 * 1x/2x srcset (~256px) instead of the intrinsic 748px file at 2x (w=1920).
 * It is not the LCP image, so it is not preloaded.
 */
export function Logo({ variant = "header" }: { variant?: "header" | "footer" }) {
  if (variant === "footer") {
    return (
      <Link href="/" className="inline-flex">
        <Image
          src="/logo.png"
          alt="Buluş Apart, Bursa Apart"
          width={128}
          height={96}
          className="h-24 w-auto"
        />
      </Link>
    );
  }

  return (
    <Link href="/" className="mr-auto flex min-w-0 items-center">
      <Image
        src="/logo.png"
        alt="Buluş Apart, Bursa Apart"
        width={106}
        height={80}
        loading="eager"
        fetchPriority="low"
        className="h-16 w-auto shrink-0 md:h-20"
      />
    </Link>
  );
}
