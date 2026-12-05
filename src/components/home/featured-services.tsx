import Link from "next/link";
import { publishedServices as services } from "@/content/services";
import { ServiceDeck } from "./service-deck";

/** The bigger, most-requested jobs come first in the rail. Photos are illustrative, not a portfolio. */
const FEATURED = [
  "ev-charger-installation",
  "electrical-panel-upgrades",
  "generator-installation",
  "hot-tub-wiring",
  "remodel-and-addition-wiring",
  "new-home-electrical",
] as const;

/** A short introduction leads directly into the swipeable service cards. */
export function FeaturedServices() {
  const top = FEATURED.map((slug) => services.find((s) => s.slug === slug)).filter((s) => s !== undefined);
  return (
    <section className="bg-mist-50 pt-12 pb-10 sm:pt-16 sm:pb-12 lg:pt-24 lg:pb-14" aria-labelledby="story-title">
      <div className="container-x">
        <div className="grid gap-5 sm:gap-6 lg:grid-cols-12 lg:items-center lg:gap-14">
          <header className="lg:col-span-7" data-reveal>
            <h2 id="story-title" className="text-[1.85rem] leading-[1.02] font-bold sm:text-5xl lg:text-[3.4rem]">
              Still charging the Tesla at Fred Meyer?
            </h2>
          </header>
          <div className="lg:col-span-5" data-reveal>
            <p className="text-[1.05rem] leading-relaxed text-ink-soft sm:text-lg">
              Your driveway could do that. We install EV chargers, upgrade panels, and tackle the electrical fixes you&apos;ve been putting off for homes and businesses all over Spokane. We handle the permit and deal with the power company, so you don&apos;t have to.
            </p>
          </div>
        </div>

        
        <div className="mt-8 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 sm:mt-10" data-reveal>
          <h3 className="label-mono flex items-center gap-3 text-copper-700">
            <span aria-hidden="true" className="h-px w-8 bg-copper-500/60" />
            What we do most
          </h3>
          <p className="label-mono text-ink-mute">Common electrical projects</p>
        </div>

        <ServiceDeck
          titleAs="h4"
          items={top.map((s) => ({ slug: s.slug, name: s.name, short: s.short, problem: s.problem, image: s.image }))}
        />

        <div className="mt-7 flex flex-col gap-5 border-t border-ink/15 pt-6 sm:flex-row sm:items-center sm:justify-between sm:gap-10">
        <p className="max-w-[48ch] text-sm leading-relaxed text-ink-soft">
          These are a few common requests. Have another project for your home or business?{" "}
          <Link href="/contact" className="font-semibold underline underline-offset-4 hover:text-copper-700">Let&apos;s talk.</Link>
        </p>

        <Link
          href="/services"
          className="flex min-h-12 shrink-0 items-center justify-center gap-4 border border-ink/25 px-5 text-sm font-semibold text-ink transition-colors hover:border-ink hover:bg-ink hover:text-volt-400"
        >
          Explore our services <span aria-hidden="true">→</span>
        </Link>
        </div>
      </div>
    </section>
  );
}
