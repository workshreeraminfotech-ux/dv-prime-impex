import { useState } from 'react';
import { Download, ExternalLink, FileText, X } from 'lucide-react';
import { COMPANY } from '../../data/company';

interface CatalogueButtonProps {
  variant?: 'primary' | 'outline' | 'light';
  className?: string;
}

export function CatalogueButton({ variant = 'outline', className = '' }: CatalogueButtonProps) {
  const [open, setOpen] = useState(false);

  const variantClasses =
    variant === 'primary'
      ? 'bg-[#0B2B63] text-white hover:bg-[#071E47] border border-transparent'
      : variant === 'light'
      ? 'bg-white text-[#0B2B63] hover:bg-[#F7F8F5] border border-white'
      : 'bg-white text-[#0B2B63] border border-[#0B2B63]/30 hover:border-[#0B2B63] hover:bg-[#F7F8F5]';

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={`inline-flex items-center justify-center gap-2 rounded-md px-5 py-3 text-sm font-semibold transition-colors ${variantClasses} ${className}`}
      >
        <Download className="h-4 w-4" />
        <span>Download Product Catalogue</span>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Download Product Catalogue"
        >
          <div
            className="fixed inset-0 bg-[#0B2B63]/45 backdrop-blur-[2px]"
            onClick={() => setOpen(false)}
          />
          <div className="relative z-10 w-full max-w-lg rounded-xl border border-[#E5E7EB] bg-white p-6 shadow-2xl sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#F7F8F5] text-[#0B2B63]">
                  <FileText className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-[#0B2B63]">
                    DV PRIME IMPEX Product Catalogue
                  </h3>
                  <p className="text-xs text-[#4B5563]">
                    Structured Catalogue Overview (Placeholder Edition)
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-md p-1.5 text-[#4B5563] hover:bg-[#F7F8F5] hover:text-[#0B2B63]"
                aria-label="Close catalogue dialog"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 rounded-lg border-l-4 border-[#C99A19] bg-[#F7F8F5] p-4 text-sm leading-relaxed text-[#374151]">
              This downloadable overview summarizes all 8 agricultural export categories and company contact details. You can download it now or open it in a new tab to print/save as PDF; replace the file at{' '}
              <code className="rounded bg-white px-1.5 py-0.5 text-xs text-[#0B2B63]">
                public{COMPANY.catalogueDownloadPath}
              </code>{' '}
              when your final designed PDF catalogue is ready.
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a
                href={COMPANY.catalogueDownloadPath}
                download="DV-PRIME-IMPEX-Product-Catalogue.html"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-md bg-[#0B2B63] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#071E47]"
              >
                <Download className="h-4 w-4" />
                <span>Download Overview</span>
              </a>

              <a
                href={COMPANY.catalogueDownloadPath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-md border border-[#E5E7EB] bg-white px-4 py-3 text-sm font-semibold text-[#0B2B63] transition-colors hover:bg-[#F7F8F5]"
              >
                <ExternalLink className="h-4 w-4" />
                <span>Open / Print PDF</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
