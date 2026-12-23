import { ExternalLink } from 'lucide-react';
import { COMPANY } from '../../data/company';

interface SocialItem {
  id: 'instagram' | 'linkedin' | 'facebook';
  label: string;
  handle: string;
  href: string;
  icon: () => React.ReactNode;
}

const SOCIAL_ITEMS: SocialItem[] = [
  {
    id: 'instagram',
    label: 'Instagram',
    handle: '@dvprimeimpex',
    href: COMPANY.social.instagram,
    icon: () => (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'Connect on LinkedIn',
    href: COMPANY.social.linkedin,
    icon: () => (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
        <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.35 8.22 13.48 9.22 13.02 9.95V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
      </svg>
    ),
  },
  {
    id: 'facebook',
    label: 'Facebook',
    handle: 'DV PRIME IMPEX',
    href: COMPANY.social.facebook,
    icon: () => (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
        <path d="M13.5 21V13.2H16.1L16.5 10.1H13.5V8.15C13.5 7.25 13.75 6.64 15.03 6.64H16.6V3.86C16.33 3.82 15.39 3.74 14.3 3.74C12.02 3.74 10.45 5.13 10.45 7.69V10.1H7.88V13.2H10.45V21H13.5Z" />
      </svg>
    ),
  },
];

interface SocialLinksProps {
  variant?: 'card' | 'compact';
}

export function SocialLinks({ variant = 'card' }: SocialLinksProps) {
  if (variant === 'compact') {
    return (
      <div className="flex items-center gap-2.5">
        {SOCIAL_ITEMS.map((item) => (
          <a
            key={item.id}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${COMPANY.name} on ${item.label}`}
            title={item.label}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E5E7EB] bg-white text-[#0B2B63] transition-all hover:-translate-y-0.5 hover:border-[#0B2B63] hover:bg-[#0B2B63] hover:text-white"
          >
            {item.icon()}
          </a>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
      {SOCIAL_ITEMS.map((item) => (
        <a
          key={item.id}
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Visit ${COMPANY.name} on ${item.label}`}
          className="group flex flex-col items-center justify-center rounded-lg border border-[#E5E7EB] bg-[#F7F8F5] px-2.5 py-3.5 text-center transition-all hover:-translate-y-0.5 hover:border-[#0B2B63] hover:bg-[#0B2B63] hover:text-white"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#0B2B63] shadow-2xs transition-colors group-hover:bg-[#15952F] group-hover:text-white">
            {item.icon()}
          </span>
          <span className="mt-2.5 flex items-center gap-1 font-display text-xs font-bold text-[#0B2B63] group-hover:text-white">
            <span>{item.label}</span>
            <ExternalLink className="h-3 w-3 opacity-70" />
          </span>
          <span className="mt-0.5 max-w-full truncate text-[10px] text-[#6B7280] group-hover:text-white/80">
            {item.handle}
          </span>
        </a>
      ))}
    </div>
  );
}
