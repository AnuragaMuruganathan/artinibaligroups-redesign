import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // Images are pre-sized and compressed to WebP in /public/img (800w + 1600w),
  // so the Vercel Image Optimization service is not used.
  images: {
    unoptimized: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // single-page site: the old stay, gallery and journal pages land on their section
  async redirects() {
    return [
      { source: "/stays/:slug", destination: "/#rooms", permanent: true },
      { source: "/gallery", destination: "/#gallery", permanent: true },
      { source: "/journal/:slug", destination: "/#journal", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/:dir(img|brand)/:file*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
};

export default nextConfig;
