import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static marketing site: no Cache Components, so hidden <Activity> route copies
  // never keep duplicate section ids in the DOM (keeps anchor landing exact).
  cacheComponents: false,
  partialPrefetching: false,
  images: {
    // Images are pre-resized WebP files in /public/img (two widths each, served via srcset),
    // so the Vercel Image Optimization quota is never used.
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
};

export default nextConfig;
