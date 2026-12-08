import { SHOW_REVIEW_FLAGS } from "@/components/ui/review-flag";
import type { Service } from "./types";

/** Small shared index for navigation and forms. Do not import the long service
 * copy into client components. Ordering and labels are owned here once.
 */
export const serviceIndex: Pick<Service, "slug" | "name" | "short" | "confirmed">[] = [
  {
    "slug": "electrical-repair",
    "name": "Electrical repairs",
    "short": "Electrical repairs",
    "confirmed": true
  },
  {
    "slug": "electrical-panel-upgrades",
    "name": "Panel upgrades",
    "short": "Panel upgrades",
    "confirmed": true
  },
  {
    "slug": "ev-charger-installation",
    "name": "EV charger installation",
    "short": "EV charger installation",
    "confirmed": true
  },
  {
    "slug": "generator-installation",
    "name": "Generator installation",
    "short": "Generator installation",
    "confirmed": true
  },
  {
    "slug": "ceiling-fan-installation",
    "name": "Ceiling and attic fan installation",
    "short": "Ceiling and attic fan installation",
    "confirmed": true
  },
  {
    "slug": "commercial-electrical",
    "name": "Commercial electrical",
    "short": "Commercial electrical",
    "confirmed": true
  },
  {
    "slug": "bathroom-fan-replacement",
    "name": "Bathroom fan replacement",
    "short": "Bathroom fan replacement",
    "confirmed": true
  },
  {
    "slug": "lighting-installation",
    "name": "Lighting installation",
    "short": "Lighting installation",
    "confirmed": true
  },
  {
    "slug": "hot-tub-wiring",
    "name": "Hot tub wiring",
    "short": "Hot tub wiring",
    "confirmed": true
  },
  {
    "slug": "knob-and-tube-rewiring",
    "name": "Knob and tube replacement",
    "short": "Knob and tube replacement",
    "confirmed": true
  },
  {
    "slug": "electrical-inspections",
    "name": "Electrical inspections",
    "short": "Electrical inspections",
    "confirmed": true
  },
  {
    "slug": "dedicated-appliance-circuits",
    "name": "Dedicated circuit installation",
    "short": "Dedicated circuit installation",
    "confirmed": true
  },
  {
    "slug": "subpanel-installation",
    "name": "Subpanel installation",
    "short": "Subpanel installation",
    "confirmed": true
  },
  {
    "slug": "remodel-and-addition-wiring",
    "name": "Remodel and addition wiring",
    "short": "Remodel and addition wiring",
    "confirmed": true
  },
  {
    "slug": "new-home-electrical",
    "name": "New custom home electrical",
    "short": "New custom home electrical",
    "confirmed": true
  },
  {
    "slug": "service-mast-repair",
    "name": "Service mast repair",
    "short": "Service mast repair",
    "confirmed": true
  }
];

export const publishedServiceIndex = serviceIndex.filter((s) => s.confirmed || SHOW_REVIEW_FLAGS);

export const serviceGroupDefs: { id: string; title: string; slugs: string[] }[] = [
  {
    "id": "power-and-panels",
    "title": "Power, panels and charging",
    "slugs": [
      "electrical-panel-upgrades",
      "ev-charger-installation",
      "generator-installation",
      "subpanel-installation",
      "dedicated-appliance-circuits",
      "hot-tub-wiring"
    ]
  },
  {
    "id": "safety-and-repairs",
    "title": "Repairs, safety and older wiring",
    "slugs": [
      "electrical-repair",
      "electrical-inspections",
      "knob-and-tube-rewiring",
      "service-mast-repair"
    ]
  },
  {
    "id": "projects-and-lighting",
    "title": "Lighting, fans and projects",
    "slugs": [
      "ceiling-fan-installation",
      "bathroom-fan-replacement",
      "lighting-installation",
      "remodel-and-addition-wiring",
      "new-home-electrical",
      "commercial-electrical"
    ]
  }
];
