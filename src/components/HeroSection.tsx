import { ArrowDownRight, CalendarHeart, Sparkles } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

const quickCategories = [
  { label: 'Pet food overview', tone: 'bg-peach-soft text-pine' },
  { label: 'Toys & accessories', tone: 'bg-sky-soft text-sky-deep' },
  { label: 'Cosy bedding', tone: 'bg-pine-wash text-pine' },
  { label: 'Grooming enquiries', tone: 'bg-peach-soft text-peach-deep' },
];

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative overflow-x-clip px-4 pb-16 pt-10 sm:px-6 sm:pb-20 sm:pt-14 lg:px-8 lg:pb-24 lg:pt-16"
    >
      {/* Subtle organic background shapes */}
      <div
        className="shape-hero-peach pointer-events-none absolute -right-24 -top-16 -z-10 h-80 w-80 bg-peach-soft/80 sm:h-[26rem] sm:w-[26rem]"
        aria-hidden="true"
      />
      <div
        className="shape-hero-sky pointer-events-none absolute -left-28 bottom-4 -z-10 h-64 w-64 bg-sky-soft/75 sm:h-80 sm:w-80"
        aria-hidden="true"
      />

      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left copy column */}
        <div className="lg:col-span-6">
          <div className="mb-4 inline-flex flex-wrap items-center gap-2 rounded-full border border-pine/15 bg-white/80 px-3.5 py-1.5 text-xs font-semibold text-pine shadow-xs">
            <Sparkles className="h-3.5 w-3.5 text-peach-deep" aria-hidden="true" />
            <span>{siteConfig.hero.eyebrow}</span>
          </div>

          <p className="mb-2 text-sm font-medium text-sky-deep" lang="ta">
            {siteConfig.tamilAccent}{' '}
            <span className="font-normal text-muted" lang="en">
              — {siteConfig.tamilAccentMeaning}
            </span>
          </p>

          <h1 className="font-display text-4xl font-semibold leading-[1.08] text-pine sm:text-5xl lg:text-[3.5rem]">
            {siteConfig.hero.headline}
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            {siteConfig.hero.subheadline}
          </p>

          {/* Primary / Secondary CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#shop"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-pine px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-pine-deep sm:text-base"
            >
              <span>{siteConfig.hero.primaryCta}</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#appointment"
              className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-pine/25 bg-white px-6 py-3 text-sm font-semibold text-pine transition-colors hover:border-pine hover:bg-peach-soft sm:text-base"
            >
              <CalendarHeart className="h-4 w-4 text-peach-deep" aria-hidden="true" />
              <span>{siteConfig.hero.secondaryCta}</span>
            </a>
          </div>

          {/* Offering tags */}
          <div className="mt-8 flex flex-wrap gap-2" aria-label="Store offerings overview">
            {quickCategories.map((item) => (
              <span
                key={item.label}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold ${item.tone}`}
              >
                {item.label}
              </span>
            ))}
          </div>
        </div>

        {/* Right visual column */}
        <div className="relative lg:col-span-6">
          <div className="relative mx-auto max-w-xl overflow-hidden rounded-[2rem] bg-peach-soft/70 p-2.5 shadow-lg shadow-pine/10 ring-1 ring-pine/10 sm:p-3">
            <img
              src={siteConfig.assets.heroPets}
              alt="Editorial illustration of a happy golden dog and calm tabby cat resting on a sky blue cushion beside a pine green plant"
              width={800}
              height={600}
              loading="eager"
              decoding="async"
              className="h-auto w-full rounded-[1.5rem] object-cover"
            />
          </div>

          {/* Subtle illustrative caption card */}
          <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl border border-pine/10 bg-white px-4 py-3 text-xs text-muted shadow-sm sm:mx-auto sm:max-w-md">
            <span>
              Original editorial illustration · All catalogue details are{' '}
              <strong className="font-semibold text-ink">illustrative demo data</strong>.
            </span>
            <a
              href="#grooming"
              className="shrink-0 font-semibold text-sky-deep underline decoration-sky underline-offset-4 hover:text-pine"
            >
              Grooming →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
