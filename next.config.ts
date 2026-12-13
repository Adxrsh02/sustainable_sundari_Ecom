import type { NextConfig } from "next";

const IMMUTABLE = "public, max-age=31536000, immutable";

const nextConfig: NextConfig = {
  // Do not enable cacheComponents: on Workers (OpenNext) every page request hangs and returns 500.
  poweredByHeader: false,
  // Next's image optimizer does not run on Cloudflare Workers. We ship pre-built
  // AVIF/WebP/JPEG via <Picture> (components/ui/Picture.tsx) instead.
  images: { unoptimized: true },
  experimental: {
    // Tailwind output is tiny; inlining removes the render-blocking CSS request (better FCP/LCP on Slow 4G).
    inlineCss: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // Category pages moved under /collections.
  async redirects() {
    return ["necklaces", "earrings", "bracelets", "rings"].map((category) => ({
      source: `/${category}`,
      destination: `/collections/${category}`,
      permanent: true,
    }));
  },
  // Applies to `next start`. On Workers, static assets get headers from public/_headers.
  async headers() {
    return [{ source: "/images/:path*", headers: [{ key: "Cache-Control", value: IMMUTABLE }] }];
  },
};

export default nextConfig;

// Gives `next dev` access to Cloudflare bindings (D1/R2 later). No-op in production builds.
if (process.env.NODE_ENV === "development") {
  import("@opennextjs/cloudflare").then((m) => m.initOpenNextCloudflareForDev());
}
