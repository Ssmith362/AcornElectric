/**
 * PLAIN JAVASCRIPT ON PURPOSE. Do not convert to next.config.ts.
 * (Same reason as the Everclean/EREP builds: some shared hosts ship a glibc too
 * old for Next's SWC binary, which a TypeScript config needs to compile.)
 *
 * DEPLOY TARGET: a Node.js app (Vercel, or Hostinger Business/Cloud Node).
 *   npm run build  ->  npm run start
 * There is no static-export route for this site: the contact and careers
 * forms need the /api routes, which only run on a Node server.
 */

/**
 * 301s from the current site (callacornelectric.com, a Wix site at the time of
 * writing). Confirmed URLs are listed first; standard Wix patterns follow. Before launch, export the
 * full list of indexed URLs (Search Console → Pages, or a crawl) and map every
 * one here. See docs/handoff.md → "Redirects".
 *
 * @type {{ from: string, to: string }[]}
 */
export const legacyRedirects = [
  { from: "/about", to: "/" },
  { from: "/book-online", to: "/contact" },
  { from: "/booking-calendar/demand-call", to: "/contact" },
  { from: "/booking-calendar/home-inspection", to: "/contact" },
  { from: "/booking-calendar/system-upgrade", to: "/contact" },
  { from: "/booking-form", to: "/contact" },
  { from: "/portfolio", to: "/services" },
  { from: "/portfolio-collections/my-portfolio", to: "/services" },
  { from: "/portfolio-collections/my-portfolio/new-system-installations", to: "/services/new-home-electrical" },
  { from: "/portfolio-collections/my-portfolio/upgrading-current-electrical-system", to: "/services/electrical-panel-upgrades" },
  { from: "/service-page/demand-call", to: "/services/electrical-repair" },
  { from: "/service-page/home-inspection", to: "/services/electrical-inspections" },
  { from: "/service-page/system-upgrade", to: "/services/electrical-panel-upgrades" },
  { from: "/services/electrical-service-upgrade", to: "/services/electrical-panel-upgrades#service-upgrades" },
  { from: "/services/whole-home-surge-protection", to: "/services/electrical-inspections#surge-protection" },
  { from: "/services/grounding-and-bonding-upgrades", to: "/services/electrical-inspections#grounding-and-bonding" },
  { from: "/services/real-estate-electrical-repairs", to: "/services/electrical-repair#home-sale-repairs" },
  { from: "/services/recessed-lighting", to: "/services/lighting-installation#recessed-lighting" },
  { from: "/services/exterior-lighting", to: "/services/lighting-installation#exterior-lighting" },
  { from: "/services/attic-fan-installation", to: "/services/ceiling-fan-installation#attic-fans" },
  // Standard Wix URLs not on the confirmed list (Dec 5 2026 audit). The
  // catch-alls come after the exact entries above, which win because Next
  // matches redirects in order.
  { from: "/home", to: "/" },
  { from: "/blank", to: "/" },
  { from: "/booking-calendar/:slug*", to: "/contact" },
  { from: "/service-page/:slug*", to: "/services" },
];

/**
 * The one host that may be indexed. Every other host (vercel.app aliases,
 * branch previews, localhost) gets X-Robots-Tag: noindex on every response,
 * including after launch, when the same deployment also answers on
 * acornelectric.vercel.app. Pages also carry a robots meta tag unless the
 * build is the launch build (see src/lib/seo.ts).
 *
 * Domain redirects (apex callacornelectric.com -> www, http -> https) are set
 * in Vercel's Domains settings, not here; see docs/handoff.md, "Launch".
 */
const CANONICAL_HOST = "www.callacornelectric.com";

/** @type {import("next").NextConfig} */
const nextConfig = {
  images: { formats: ["image/avif", "image/webp"] },
  poweredByHeader: false,
  reactStrictMode: true,
  compress: true,

  async redirects() {
    return legacyRedirects.flatMap(({ from, to }) => [
      { source: from, destination: to, statusCode: 301 },
      { source: `${from}/`, destination: to, statusCode: 301 },
    ]);
  },

  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
        ],
      },
      {
        source: "/:path*",
        missing: [{ type: "host", value: CANONICAL_HOST }],
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
      {
        source: "/api/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
      {
        source: "/:all*(svg|jpg|jpeg|png|webp|avif|ico|woff2)",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
};

export default nextConfig;
