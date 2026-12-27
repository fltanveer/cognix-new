import type { NextConfig } from "next";
import { legacyPathRedirects, legacyPrefixRedirects } from "./src/lib/legacy";

const nextConfig: NextConfig = {
  // Lets a production build run beside `next dev` without overwriting its .next folder.
  distDir: process.env.NEXT_DIST_DIR || ".next",
  // Next streams metadata for dynamic pages (/contact reads the query string) after <head>, where Lighthouse and simple
  // crawlers don't look. Treating every client as "HTML-limited" keeps title, description and canonical in <head>.
  htmlLimitedBots: /.*/,
  // Trailing-slash stripping is handled in middleware so legacy URLs can 308 straight to the canonical path.
  skipTrailingSlashRedirect: true,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      ...Object.entries(legacyPathRedirects).flatMap(([source, destination]) => [
        { source, destination, permanent: true },
        { source: `${source}/`, destination, permanent: true },
      ]),
      ...legacyPrefixRedirects.flatMap((rule) =>
        rule.keepRest
          ? [
              { source: `${rule.prefix}:path*`, destination: `${rule.destination}:path*`, permanent: true },
              { source: `${rule.prefix}:path*/`, destination: `${rule.destination}:path*`, permanent: true },
            ]
          : [
              { source: `${rule.prefix}:path*`, destination: rule.destination, permanent: true },
              { source: `${rule.prefix}:path*/`, destination: rule.destination, permanent: true },
            ]
      ),
    ];
  },
};

export default nextConfig;
