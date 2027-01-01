import { Clock, MapPin, ShieldCheck } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { faqItems } from '../data/catalog';

export function VisitFaqSection() {
  return (
    <section
      id="visit-faq"
      aria-labelledby="visit-faq-heading"
      className="border-t border-pine/10 bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-12">
        {/* Left: Visit Store Placeholders */}
        <div className="lg:col-span-5">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-peach-deep">
            06 · Visit store &amp; FAQ
          </p>
          <h2
            id="visit-faq-heading"
            className="mt-2 font-display text-3xl font-semibold text-pine sm:text-4xl"
          >
            Editable store details &amp; common questions
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Below are explicit placeholder slots ready for a real shop owner to fill in
            verified location, timings, and contact links before going live.
          </p>

          <div className="mt-6 space-y-3 rounded-3xl border border-pine/10 bg-cream p-5 sm:p-6">
            <div className="flex items-start gap-3">
              <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-peach-soft text-peach-deep">
                <MapPin className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-sans text-sm font-bold text-ink">
                  Store location (Placeholder)
                </h3>
                <p className="text-xs leading-relaxed text-muted">
                  {siteConfig.contactPlaceholders.address}
                  <br />
                  {siteConfig.contactPlaceholders.cityPin}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 border-t border-pine/10 pt-3">
              <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sky-soft text-sky-deep">
                <Clock className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-sans text-sm font-bold text-ink">
                  Opening hours (Placeholder)
                </h3>
                <p className="text-xs leading-relaxed text-muted">
                  {siteConfig.contactPlaceholders.hours}
                  <br />
                  {siteConfig.contactPlaceholders.serviceArea}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 border-t border-pine/10 pt-3">
              <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-pine-wash text-pine">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-sans text-sm font-bold text-ink">
                  Demo privacy &amp; accuracy note
                </h3>
                <p className="text-xs leading-relaxed text-muted">
                  No real phone, email, reviews, ratings, certifications, or live
                  booking endpoints are embedded in this fictional showcase.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Accessible native <details> FAQ Accordion */}
        <div className="lg:col-span-7">
          <div className="faq-accordion rounded-3xl border border-pine/10 bg-cream/60 px-5 py-2 sm:px-7 sm:py-3">
            {faqItems.map((item, idx) => (
              <details key={item.id} open={idx === 0}>
                <summary className="text-sm sm:text-base">{item.question}</summary>
                <div className="pb-4 pl-10 pr-2 text-xs leading-relaxed text-muted sm:text-sm">
                  {item.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
