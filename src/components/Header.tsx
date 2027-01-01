import { useEffect, useState } from 'react';
import { BookmarkCheck, Menu, X } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { BrandLogoBadge } from './BrandMark';

interface HeaderProps {
  shortlistCount: number;
}

export function Header({ shortlistCount }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-pine/10 bg-cream/92 backdrop-blur-md">
      {/* Subtle top demo bar */}
      <div className="bg-pine px-4 py-1.5 text-center text-[11px] font-medium tracking-wide text-peach-soft sm:text-xs">
        <span>{siteConfig.demoNotice}</span>
        <span className="mx-2 hidden opacity-60 sm:inline" aria-hidden="true">
          ·
        </span>
        <span className="hidden text-sky-soft sm:inline">
          No real checkout, booking, or backend connected.
        </span>
      </div>

      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        {/* Top brand lockup with Legendary One logo placed beside LEO Pet Shop */}
        <a
          href="#hero"
          className="group flex min-w-0 items-center gap-2.5 sm:gap-3"
          aria-label={`${siteConfig.businessName} — back to top`}
        >
          <BrandLogoBadge size="md" />
          <div className="min-w-0 leading-tight">
            <span className="block truncate font-display text-lg font-semibold text-pine sm:text-xl">
              {siteConfig.businessName}
            </span>
            <span className="block truncate text-[10px] font-semibold uppercase tracking-[0.12em] text-muted sm:text-[11px]">
              {siteConfig.businessTagline}
            </span>
          </div>
        </a>

        {/* Desktop navigation */}
        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {siteConfig.navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="rounded-full px-3.5 py-2 text-sm font-medium text-ink/85 transition-colors hover:bg-peach-soft hover:text-pine"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-2">
          <a
            href="#appointment"
            className="inline-flex items-center gap-1.5 rounded-full bg-pine px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-pine-deep sm:px-4 sm:text-sm"
          >
            <BookmarkCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">Shortlist</span>
            <span
              className="inline-flex min-w-5 items-center justify-center rounded-full bg-peach px-1.5 py-0.5 text-[11px] font-bold leading-none text-pine-deep"
              aria-label={`${shortlistCount} items in shortlist`}
            >
              {shortlistCount}
            </span>
          </a>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-pine/20 bg-white text-pine transition-colors hover:bg-peach-soft md:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="border-t border-pine/10 bg-cream px-4 pb-5 pt-3 shadow-lg md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {siteConfig.navLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  className="block rounded-xl px-3.5 py-3 text-base font-medium text-ink transition-colors hover:bg-peach-soft hover:text-pine"
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#appointment"
            onClick={() => setMenuOpen(false)}
            className="mt-3 flex w-full items-center justify-center rounded-full bg-pine px-5 py-3 text-sm font-semibold text-white hover:bg-pine-deep"
          >
            Preview Grooming / Enquiry Request
          </a>
        </nav>
      )}
    </header>
  );
}
