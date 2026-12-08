/**
 * Real last-change dates for the sitemap (ISO, YYYY-MM-DD). Google only trusts
 * lastmod when it is accurate, so these are NOT build dates: bump a group's
 * date in the same commit that changes that page's copy, content or layout.
 *
 * Seeded from git history on 2026-11-24 (last commit touching each group's
 * source files).
 */
export const lastModified = {
  home: "2026-12-08",
  servicesIndex: "2026-12-08",
  servicePages: "2026-12-08",
  areasIndex: "2026-12-08",
  areaPages: "2026-12-08",
  careers: "2026-12-08",
  contact: "2026-12-08",
} as const;
