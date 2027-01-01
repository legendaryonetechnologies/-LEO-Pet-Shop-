import { siteConfig } from '../config/siteConfig';
import { BrandLogoBadge } from './BrandMark';

export function Footer() {
  return (
    <footer className="bg-pine text-peach-soft">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
          {/* Brand summary */}
          <div className="max-w-sm">
            <div className="flex items-center gap-3">
              <BrandLogoBadge size="md" />
              <div>
                <p className="font-display text-xl font-semibold text-white">
                  {siteConfig.businessName}
                </p>
                <p className="text-xs text-sky-soft">
                  {siteConfig.businessTagline}
                </p>
              </div>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-peach-soft/85">
              {siteConfig.demoNotice} All products, grooming fees, availability notes,
              and store placeholders shown on this page are illustrative fictional
              examples with no real checkout or booking backend.
            </p>
          </div>

          {/* Section links */}
          <nav aria-label="Footer">
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-sky-soft">
              Quick Navigation
            </p>
            <ul className="mt-3 grid grid-cols-2 gap-x-8 gap-y-2 text-sm">
              {siteConfig.navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className="text-peach-soft/90 underline-offset-4 hover:text-white hover:underline"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Privacy note */}
          <div className="max-w-xs text-xs leading-relaxed text-peach-soft/85">
            <p className="font-bold uppercase tracking-[0.12em] text-sky-soft">
              Local-Only Privacy Notice
            </p>
            <p className="mt-2.5">
              Enquiry previews and product shortlists stay inside your browser session
              only. Do not enter confidential, financial, or medical records into demo
              fields.
            </p>
          </div>
        </div>

        {/* Bottom credit bar */}
        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/15 pt-6 sm:flex-row sm:items-center">
          <a
            href={siteConfig.developerUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 text-xs font-medium text-white/95 transition-opacity hover:opacity-85 sm:text-sm"
          >
            <BrandLogoBadge size="sm" />
            <span>{siteConfig.developerCredit}</span>
          </a>

          <p className="text-xs text-peach-soft/75">
            Website #064 · Fictional Demo · Static React/Vite Build
          </p>
        </div>
      </div>
    </footer>
  );
}
