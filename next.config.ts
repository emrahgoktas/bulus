import type { NextConfig } from "next";

const siteUrl = "https://www.bursaapartbulus.com";

const nextConfig: NextConfig = {
  env: {
    NEXT_PUBLIC_SITE_URL: siteUrl,
  },
  images: {
    formats: ["image/avif", "image/webp"],
    // Lightbox uses quality={90}; Next 16 only allows listed qualities by default ([75]).
    qualities: [75, 90],
    // Source photos are at most 1400px wide. Drop 1920/2048/3840 so the
    // src fallback is not an upscaled candidate.
    deviceSizes: [640, 750, 828, 1080, 1200, 1400],
    // Repeat visits reuse optimized images for 30 days (default is 4 hours).
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
  async headers() {
    return [
      {
        source: "/images/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=2592000" }],
      },
      {
        source: "/logo.png",
        headers: [{ key: "Cache-Control", value: "public, max-age=2592000" }],
      },
      {
        source: "/logo-mark.png",
        headers: [{ key: "Cache-Control", value: "public, max-age=2592000" }],
      },
      {
        source: "/sw.js",
        headers: [{ key: "Cache-Control", value: "public, max-age=0, must-revalidate" }],
      },
    ];
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
