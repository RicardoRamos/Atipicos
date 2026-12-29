import React from 'react';
import { BrandSettings } from '../types';

export const DEFAULT_FAVICON_URL = '/favicon.svg';

interface BrandMarkProps {
  brand: BrandSettings;
  size?: 'sm' | 'md';
}

export const BrandMark: React.FC<BrandMarkProps> = ({ brand, size = 'md' }) => {
  const iconSizeClass = size === 'sm' ? 'h-8 w-8' : 'h-11 w-11';
  const label = brand.brandName || 'Bússola Atípica';

  return (
    <span
      title={label}
      className="inline-flex items-center justify-center shrink-0"
    >
      {brand.logoDataUrl ? (
        <span
          className={`${iconSizeClass} inline-flex items-center justify-center shrink-0`}
        >
          <img
            src={brand.logoDataUrl}
            alt={label}
            className="h-full w-full object-contain"
          />
        </span>
      ) : (
        <span
          className={`${iconSizeClass} inline-flex items-center justify-center text-[#111318] dark:text-[#F8FAFC] shrink-0`}
        >
          {/* Minimalist Bússola Atípica geometric compass symbol (no background) */}
          <svg
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className="h-full w-full"
          >
            <circle
              cx="12"
              cy="12"
              r="9.5"
              stroke="currentColor"
              strokeWidth="1.65"
              strokeOpacity="0.9"
            />
            <path
              d="M12 2.5V4.6M12 19.4V21.5M2.5 12H4.6M19.4 12H21.5"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeOpacity="0.5"
            />
            <path
              d="M16.6 7.4L13.6 13.6L7.4 16.6L10.4 10.4L16.6 7.4Z"
              stroke="currentColor"
              strokeWidth="1.45"
              strokeLinejoin="round"
            />
            <path
              d="M16.6 7.4L13.6 13.6L10.4 10.4L16.6 7.4Z"
              className="fill-[#0284C7] dark:fill-[#38BDF8]"
            />
            <circle
              cx="12"
              cy="12"
              r="1.15"
              fill="currentColor"
            />
          </svg>
          <span className="sr-only">{label}</span>
        </span>
      )}
    </span>
  );
};
