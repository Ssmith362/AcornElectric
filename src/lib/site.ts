/**
 * THE single source of business facts for the whole site.
 *
 * Header, footer, contact page, structured data, emails and forms all read
 * from here. Change a fact once, here, and it changes everywhere.
 *
 * VERIFICATION RULE: every fact carries a `verified` flag. Anything not yet
 * confirmed directly by Acorn is `false`, and:
 *   - it is kept OUT of structured data (see src/lib/schema.ts), and
 *   - it shows a small "confirm" marker in preview builds
 *     (NEXT_PUBLIC_SHOW_REVIEW_FLAGS, see src/components/ui/review-flag.tsx).
 *
 * Sources for the current values are listed in docs/client-facts-checklist.md.
 */

// Sources live in comments, never in values: this object is imported by client
// components, so anything stored here ships to every visitor's browser.
type Fact<T> = { value: T; verified: boolean };

export const site = {
  name: "Acorn Electric",
  // Source: Eric's email signature (Oct 16 2026): "Owner- Acorn Electric LLC".
  legalName: { value: "Acorn Electric LLC", verified: true } as Fact<string>,

  /** Shown in copy as the person behind the business. Public license record. */
  // Source: Eric's email signature, Oct 16 2026.
  owner: { value: "Eric Beisley", verified: true } as Fact<string>,

  phone: {
    value: { display: "(509) 808-1925", e164: "+15098081925" },
    verified: true,
    // Source: Eric's email signature (Oct 16 2026), current website and license listing all agree.
  } as Fact<{ display: string; e164: string }>,

  email: {
    value: "eric@callacornelectric.com",
    verified: true,
    // Source: Eric's business email (signature, Oct 16 2026). Form leads go wherever LEADS_TO points.
  } as Fact<string>,

  /**
   * DELIBERATELY UNSET. The current website shows 4615 E 6th Ave, Spokane
   * Valley; Google reportedly shows 3707 E Decatur Ave #2, Spokane. Until Acorn
   * says which is correct, and whether they want a public address at all
   * (service-area business), no street address is published or put in schema.
   */
  address: null as null | {
    street: string;
    city: string;
    region: string;
    postalCode: string;
  },

  /** City used for "based in" copy. Safe either way: both candidates are Spokane-area. */
  baseCity: "Spokane",
  region: "WA",

  license: {
    value: "ACORNEL752C5",
    verified: true,
    // Source: WA L&I contractor lookup, Nov 17 2026: ACORN ELECTRIC LLC, Electrical Contractor, Active, expires 02/25/2027. Re-check before that date.
  } as Fact<string>,

  /**
   * Office hours, matching the Google Business Profile (confirmed by Acorn,
   * Nov 2026). Shown on the contact page and in the Electrician schema.
   * `dayCodes` are schema.org day names; `opens`/`closes` are 24-hour times.
   */
  hours: {
    value: [
      {
        label: "Monday–Saturday",
        dayCodes: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        display: "8 a.m.–5 p.m.",
        opens: "08:00",
        closes: "17:00",
      },
      { label: "Sunday", dayCodes: ["Sunday"], display: "Closed", opens: null, closes: null },
    ],
    verified: true,
    // Source: Google Business Profile hours, confirmed by the owner (Nov 2026).
  } as Fact<{ label: string; dayCodes: string[]; display: string; opens: string | null; closes: string | null }[]>,

  /** No 24/7 or emergency promise anywhere on the site until this is confirmed. */
  emergencyService: { value: false, verified: false } as Fact<boolean>,

  url: "https://www.callacornelectric.com",

  /** Only genuine, confirmed Acorn profiles go here. Empty on purpose. */
  social: [] as { label: string; href: string }[],

  /**
   * Third-party directory listings that are about Acorn (found in the Dec 5
   * 2026 audit; ChatGPT cites both). Used in schema sameAs only, not shown as
   * social links. Add BBB here once its address matches the Google profile.
   */
  directoryProfiles: [
    "https://www.buildzoom.com/contractor/acorn-electric-llc-spokane-wa",
    "https://spokane.contractors/contractors/electrical/acorn-electric",
  ] as string[],

  /** Google Business Profile links (found Oct 19, 2026). */
  google: {
    // Public Maps link for the listing (3707 E Decatur Ave #2 shows on it; the
    // address itself is still unresolved, see docs/client-facts-checklist.md).
    profileUrl: "https://www.google.com/maps?cid=10070915066178567807" as string | null,
    reviewUrl: "https://www.google.com/maps?cid=10070915066178567807" as string | null,
  },
} as const;

export const tel = `tel:${site.phone.value.e164}`;
export const mailto = `mailto:${site.email.value}`;
