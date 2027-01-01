import { ArrowRight, Check, Clock } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { groomingServices, groomingSteps } from '../data/catalog';
import type { GroomingService } from '../types/shop';

interface GroomingSectionProps {
  selectedServiceId: string;
  onSelectService: (service: GroomingService) => void;
}

export function GroomingSection({
  selectedServiceId,
  onSelectService,
}: GroomingSectionProps) {
  return (
    <section
      id="grooming"
      aria-labelledby="grooming-heading"
      className="border-y border-pine/10 bg-pine-wash/55 px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        {/* Top split: Reception visual + process steps */}
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-pine">
              04 · Grooming experience
            </p>
            <h2
              id="grooming-heading"
              className="mt-2 font-display text-3xl font-semibold text-pine sm:text-4xl"
            >
              A bright, unhurried grooming corner for everyday care
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              Preview our non-medical grooming session menu below. Pick any service to
              pre-fill your local appointment enquiry — no veterinary treatments or
              clinical claims are offered.
            </p>

            {/* 4 calm steps */}
            <ol className="mt-7 grid gap-3 sm:grid-cols-2">
              {groomingSteps.map((item) => (
                <li
                  key={item.step}
                  className="rounded-2xl border border-pine/10 bg-white/90 p-4 shadow-xs"
                >
                  <span className="inline-flex rounded-full bg-peach-soft px-2.5 py-0.5 text-[11px] font-bold text-peach-deep">
                    Step {item.step}
                  </span>
                  <h3 className="mt-2 font-display text-base font-semibold text-pine">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-muted">
                    {item.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-[2rem] border border-pine/10 bg-white p-2.5 shadow-md shadow-pine/10 sm:p-3">
              <img
                src={siteConfig.assets.groomingReception}
                alt="Illustration of a bright boutique pet grooming reception desk in sky blue against a peach wall with pine green potted plants and neat rolled towels"
                width={800}
                height={560}
                loading="lazy"
                className="h-auto w-full rounded-[1.5rem] object-cover"
              />
            </div>
            <p className="mt-3 text-center text-xs text-muted">
              Illustrative reception concept · Non-medical grooming enquiries only.
            </p>
          </div>
        </div>

        {/* Grooming Service Menu Cards */}
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {groomingServices.map((service) => {
            const isSelected = selectedServiceId === service.id;
            return (
              <article
                key={service.id}
                className={`leo-card flex flex-col justify-between rounded-3xl border p-5 transition-colors ${
                  isSelected
                    ? 'border-pine bg-white ring-2 ring-pine/20'
                    : 'border-pine/10 bg-white'
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-sky-soft px-2.5 py-0.5 text-[11px] font-semibold text-sky-deep">
                      {service.petLabel}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-xl font-semibold text-pine">
                    {service.name}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted sm:text-[13px]">
                    {service.summary}
                  </p>

                  <ul className="mt-4 space-y-1.5 text-xs text-ink">
                    {service.includes.map((point) => (
                      <li key={point} className="flex items-start gap-2">
                        <Check
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-pine"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 border-t border-pine/10 pt-4">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-sm font-bold text-pine">
                      {service.illustrativeFeeInr}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] text-muted">
                      <Clock className="h-3 w-3" aria-hidden="true" />
                      {service.illustrativeDuration}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[10px] text-muted">
                    Illustrative demo fee range
                  </p>

                  <button
                    type="button"
                    onClick={() => onSelectService(service)}
                    className={`mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-semibold transition-colors ${
                      isSelected
                        ? 'bg-peach text-pine-deep hover:bg-peach/90'
                        : 'bg-pine text-white hover:bg-pine-deep'
                    }`}
                  >
                    <span>
                      {isSelected ? 'Selected for request' : 'Request this service'}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
