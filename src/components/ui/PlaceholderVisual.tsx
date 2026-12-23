import { useState } from 'react';
import type { Category } from '../../data/categories';

export type VisualMotif = Category['motif'] | 'hero' | 'about' | 'facility';

interface PlaceholderVisualProps {
  motif: VisualMotif;
  label: string;
  assetSlot?: string;
  imageSrc?: string;
  alt: string;
  aspectClass?: string;
  compact?: boolean;
  fit?: 'cover' | 'contain';
}

const MOTIF_STYLES: Record<
  VisualMotif,
  {
    bgClass: string;
    badgeColor: string;
    ringColor: string;
    secondaryColor: string;
    tag: string;
  }
> = {
  spices: {
    bgClass: 'bg-[#F7F8F5]',
    badgeColor: 'text-[#C99A19] border-[#C99A19]/35 bg-white',
    ringColor: '#C99A19',
    secondaryColor: '#0B2B63',
    tag: 'Aromatic Spices',
  },
  groundnuts: {
    bgClass: 'bg-[#F7F8F5]',
    badgeColor: 'text-[#0B2B63] border-[#0B2B63]/25 bg-white',
    ringColor: '#0B2B63',
    secondaryColor: '#C99A19',
    tag: 'Gujarat Origin',
  },
  coconut: {
    bgClass: 'bg-[#F7F8F5]',
    badgeColor: 'text-[#15952F] border-[#15952F]/30 bg-white',
    ringColor: '#15952F',
    secondaryColor: '#0B2B63',
    tag: 'Tropical Harvest',
  },
  herbs: {
    bgClass: 'bg-[#F7F8F5]',
    badgeColor: 'text-[#15952F] border-[#15952F]/30 bg-white',
    ringColor: '#15952F',
    secondaryColor: '#C99A19',
    tag: 'Botanicals & Foods',
  },
  pulses: {
    bgClass: 'bg-[#F7F8F5]',
    badgeColor: 'text-[#0B2B63] border-[#0B2B63]/25 bg-white',
    ringColor: '#0B2B63',
    secondaryColor: '#15952F',
    tag: 'Grains & Legumes',
  },
  millets: {
    bgClass: 'bg-[#F7F8F5]',
    badgeColor: 'text-[#C99A19] border-[#C99A19]/35 bg-white',
    ringColor: '#C99A19',
    secondaryColor: '#15952F',
    tag: 'Nutri-Cereals',
  },
  oilseeds: {
    bgClass: 'bg-[#F7F8F5]',
    badgeColor: 'text-[#0B2B63] border-[#0B2B63]/25 bg-white',
    ringColor: '#0B2B63',
    secondaryColor: '#C99A19',
    tag: 'Commercial Seeds',
  },
  general: {
    bgClass: 'bg-[#F7F8F5]',
    badgeColor: 'text-[#15952F] border-[#15952F]/30 bg-white',
    ringColor: '#15952F',
    secondaryColor: '#0B2B63',
    tag: 'Bulk Commodities',
  },
  hero: {
    bgClass: 'bg-[#0B2B63]',
    badgeColor: 'text-white border-white/25 bg-white/10',
    ringColor: '#C99A19',
    secondaryColor: '#15952F',
    tag: 'Global Export Logistics',
  },
  about: {
    bgClass: 'bg-[#F7F8F5]',
    badgeColor: 'text-[#0B2B63] border-[#0B2B63]/25 bg-white',
    ringColor: '#0B2B63',
    secondaryColor: '#15952F',
    tag: 'Sourcing & Quality',
  },
  facility: {
    bgClass: 'bg-[#F7F8F5]',
    badgeColor: 'text-[#0B2B63] border-[#0B2B63]/25 bg-white',
    ringColor: '#15952F',
    secondaryColor: '#C99A19',
    tag: 'Export Dispatch',
  },
};

function MotifArtwork({
  motif,
  primary,
  secondary,
}: {
  motif: VisualMotif;
  primary: string;
  secondary: string;
}) {
  switch (motif) {
    case 'spices':
      return (
        <svg viewBox="0 0 120 120" className="h-24 w-24" aria-hidden="true">
          <circle cx="60" cy="60" r="44" fill="none" stroke={primary} strokeWidth="1.5" strokeDasharray="4 4" />
          <polygon points="60,22 72,48 98,60 72,72 60,98 48,72 22,60 48,48" fill="none" stroke={primary} strokeWidth="1.8" />
          <circle cx="60" cy="60" r="10" fill={secondary} fillOpacity="0.14" stroke={secondary} strokeWidth="1.5" />
        </svg>
      );
    case 'groundnuts':
      return (
        <svg viewBox="0 0 120 120" className="h-24 w-24" aria-hidden="true">
          <rect x="20" y="20" width="80" height="80" rx="16" fill="none" stroke={primary} strokeWidth="1.5" />
          <ellipse cx="48" cy="60" rx="16" ry="24" fill={secondary} fillOpacity="0.12" stroke={primary} strokeWidth="1.8" />
          <ellipse cx="72" cy="60" rx="16" ry="24" fill="none" stroke={secondary} strokeWidth="1.8" />
        </svg>
      );
    case 'coconut':
      return (
        <svg viewBox="0 0 120 120" className="h-24 w-24" aria-hidden="true">
          <circle cx="60" cy="62" r="34" fill="none" stroke={primary} strokeWidth="1.8" />
          <circle cx="60" cy="62" r="22" fill={primary} fillOpacity="0.08" stroke={secondary} strokeWidth="1.5" />
          <path d="M60 28 C60 18, 76 16, 82 24" fill="none" stroke={primary} strokeWidth="1.8" strokeLinecap="round" />
          <path d="M60 28 C60 18, 44 16, 38 24" fill="none" stroke={primary} strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'herbs':
      return (
        <svg viewBox="0 0 120 120" className="h-24 w-24" aria-hidden="true">
          <path d="M60 96 V30" stroke={primary} strokeWidth="1.8" strokeLinecap="round" />
          <path d="M60 66 C40 62, 30 46, 36 32 C50 34, 60 48, 60 66 Z" fill={primary} fillOpacity="0.1" stroke={primary} strokeWidth="1.6" />
          <path d="M60 54 C80 50, 90 34, 84 20 C70 22, 60 36, 60 54 Z" fill={secondary} fillOpacity="0.12" stroke={secondary} strokeWidth="1.6" />
          <circle cx="60" cy="96" r="4" fill={secondary} />
        </svg>
      );
    case 'pulses':
      return (
        <svg viewBox="0 0 120 120" className="h-24 w-24" aria-hidden="true">
          <circle cx="44" cy="48" r="14" fill={primary} fillOpacity="0.08" stroke={primary} strokeWidth="1.7" />
          <circle cx="76" cy="48" r="14" fill="none" stroke={secondary} strokeWidth="1.7" />
          <circle cx="60" cy="76" r="14" fill={secondary} fillOpacity="0.12" stroke={primary} strokeWidth="1.7" />
          <rect x="18" y="18" width="84" height="84" rx="42" fill="none" stroke={primary} strokeOpacity="0.3" strokeWidth="1.2" />
        </svg>
      );
    case 'millets':
      return (
        <svg viewBox="0 0 120 120" className="h-24 w-24" aria-hidden="true">
          <line x1="60" y1="20" x2="60" y2="100" stroke={primary} strokeWidth="1.8" />
          <ellipse cx="48" cy="36" rx="7" ry="10" transform="rotate(-25 48 36)" fill={primary} fillOpacity="0.15" stroke={primary} strokeWidth="1.5" />
          <ellipse cx="72" cy="36" rx="7" ry="10" transform="rotate(25 72 36)" fill={primary} fillOpacity="0.15" stroke={primary} strokeWidth="1.5" />
          <ellipse cx="46" cy="58" rx="7" ry="10" transform="rotate(-25 46 58)" fill="none" stroke={secondary} strokeWidth="1.5" />
          <ellipse cx="74" cy="58" rx="7" ry="10" transform="rotate(25 74 58)" fill="none" stroke={secondary} strokeWidth="1.5" />
          <ellipse cx="48" cy="80" rx="7" ry="10" transform="rotate(-25 48 80)" fill={primary} fillOpacity="0.15" stroke={primary} strokeWidth="1.5" />
          <ellipse cx="72" cy="80" rx="7" ry="10" transform="rotate(25 72 80)" fill={primary} fillOpacity="0.15" stroke={primary} strokeWidth="1.5" />
        </svg>
      );
    case 'oilseeds':
      return (
        <svg viewBox="0 0 120 120" className="h-24 w-24" aria-hidden="true">
          <path d="M60 22 C76 44, 86 60, 86 74 A26 26 0 1 1 34 74 C34 60, 44 44, 60 22 Z" fill={secondary} fillOpacity="0.12" stroke={primary} strokeWidth="1.8" />
          <circle cx="60" cy="72" r="10" fill="none" stroke={secondary} strokeWidth="1.6" />
        </svg>
      );
    case 'general':
    case 'about':
    case 'facility':
    case 'hero':
    default:
      return (
        <svg viewBox="0 0 120 120" className="h-24 w-24" aria-hidden="true">
          <circle cx="60" cy="60" r="38" fill="none" stroke={primary} strokeWidth="1.6" />
          <ellipse cx="60" cy="60" rx="18" ry="38" fill="none" stroke={primary} strokeWidth="1.4" />
          <line x1="22" y1="60" x2="98" y2="60" stroke={secondary} strokeWidth="1.4" />
          <line x1="28" y1="42" x2="92" y2="42" stroke={primary} strokeOpacity="0.45" strokeWidth="1.2" />
          <line x1="28" y1="78" x2="92" y2="78" stroke={primary} strokeOpacity="0.45" strokeWidth="1.2" />
        </svg>
      );
  }
}

export function PlaceholderVisual({
  motif,
  label,
  assetSlot,
  imageSrc,
  alt,
  aspectClass = 'aspect-[4/3]',
  compact = false,
  fit = 'cover',
}: PlaceholderVisualProps) {
  const [imgError, setImgError] = useState(false);
  const style = MOTIF_STYLES[motif];
  const showImage = Boolean(imageSrc) && !imgError;

  if (showImage && imageSrc) {
    return (
      <div
        className={`relative overflow-hidden ${
          fit === 'contain' ? 'bg-white p-4' : 'bg-[#F7F8F5]'
        } ${aspectClass}`}
      >
        <img
          src={imageSrc}
          alt={alt}
          onError={() => setImgError(true)}
          className={`h-full w-full transition-transform duration-500 group-hover:scale-105 ${
            fit === 'contain' ? 'object-contain' : 'object-cover'
          }`}
          loading="lazy"
        />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={alt}
      className={`relative flex flex-col items-center justify-center overflow-hidden border border-[#E5E7EB]/80 ${style.bgClass} ${
        motif === 'hero' ? 'bg-trade-grid-light' : 'bg-trade-grid'
      } ${aspectClass}`}
    >
      {/* Corner Framing Marks */}
      <span
        className="pointer-events-none absolute top-3 left-3 h-4 w-4 border-t-2 border-l-2 opacity-40"
        style={{ borderColor: style.ringColor }}
      />
      <span
        className="pointer-events-none absolute right-3 bottom-3 h-4 w-4 border-r-2 border-b-2 opacity-40"
        style={{ borderColor: style.secondaryColor }}
      />

      {/* Top Tag */}
      {!compact && (
        <div
          className={`absolute top-3.5 right-3.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold tracking-wide uppercase ${style.badgeColor}`}
        >
          {style.tag}
        </div>
      )}

      {/* Architectural SVG Motif */}
      <div className="flex flex-col items-center justify-center px-4 text-center">
        <div className={compact ? 'scale-75' : ''}>
          <MotifArtwork motif={motif} primary={style.ringColor} secondary={style.secondaryColor} />
        </div>
        <p
          className={`mt-2 font-display font-semibold ${compact ? 'text-xs' : 'text-sm'} ${
            motif === 'hero' ? 'text-white/95' : 'text-[#0B2B63]'
          }`}
        >
          {label}
        </p>
        {!compact && assetSlot && (
          <p
            className={`mt-1 max-w-[240px] truncate text-[11px] ${
              motif === 'hero' ? 'text-white/60' : 'text-[#6B7280]'
            }`}
            title={`Replaceable image slot: ${assetSlot}`}
          >
            HD Photo Placeholder
          </p>
        )}
      </div>
    </div>
  );
}
