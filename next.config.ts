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
