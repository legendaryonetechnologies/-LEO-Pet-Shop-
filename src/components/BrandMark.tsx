import { useState } from 'react';
import { siteConfig } from '../config/siteConfig';

interface BrandLogoBadgeProps {
  size?: 'sm' | 'md' | 'lg';
}

export function BrandLogoBadge({ size = 'md' }: BrandLogoBadgeProps) {
  const [failed, setFailed] = useState(false);

  const dims =
    size === 'sm'
      ? 'h-8 w-8 rounded-lg'
      : size === 'lg'
        ? 'h-11 w-11 rounded-xl'
        : 'h-9 w-9 sm:h-10 sm:w-10 rounded-xl';

  if (failed) {
    return (
      <span
        className={`${dims} inline-flex shrink-0 items-center justify-center bg-pine text-xs font-bold tracking-tight text-white`}
        aria-hidden="true"
      >
        L1
      </span>
    );
  }

  return (
    <span
      className={`${dims} brand-logo-badge inline-flex shrink-0 items-center justify-center overflow-hidden p-0.5 ring-1 ring-pine/20`}
    >
      <img
        src={siteConfig.developerLogoPath}
        alt="Legendary One logo"
        width={40}
        height={40}
        className="h-full w-full object-contain"
        onError={() => setFailed(true)}
      />
    </span>
  );
}
