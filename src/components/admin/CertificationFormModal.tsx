import React, { useState } from 'react';
import { X } from 'lucide-react';
import type { CertificationItem } from '../../data/certifications';
import type { CertificationInput } from '../../context/catalogStore';
import { ImageField } from './ImageField';

interface CertificationFormModalProps {
  initialCertification: CertificationItem | null;
  onClose: () => void;
  onSave: (input: CertificationInput) => void;
}

export function CertificationFormModal({
  initialCertification,
  onClose,
  onSave,
}: CertificationFormModalProps) {
  const [name, setName] = useState(initialCertification?.name ?? '');
  const [subtitle, setSubtitle] = useState(initialCertification?.subtitle ?? '');
  const [logoSrc, setLogoSrc] = useState(initialCertification?.logoSrc ?? '');
  const [alt, setAlt] = useState(initialCertification?.alt ?? '');
  const [darkBg, setDarkBg] = useState(Boolean(initialCertification?.darkBg));
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Certificate name is required.');
      return;
    }
    if (!subtitle.trim()) {
      setError('Subtitle / issuing authority is required.');
      return;
    }
    if (!logoSrc.trim()) {
      setError('Certificate logo image is required (upload or paste a URL/path).');
      return;
    }
    onSave({
      id: initialCertification?.id,
      name: name.trim(),
      subtitle: subtitle.trim(),
      logoSrc: logoSrc.trim(),
      alt: alt.trim() || `${name.trim()} Logo`,
      darkBg,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-0 backdrop-blur-xs sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cert-modal-title"
    >
      <div className="flex max-h-[92dvh] w-full max-w-xl flex-col overflow-hidden rounded-t-2xl border border-[#E5E7EB] bg-white shadow-2xl sm:max-h-[90vh] sm:rounded-2xl">
        {/* Header */}
        <div className="flex shrink-0 items-center justify-between border-b border-[#E5E7EB] bg-[#F7F8F5] px-4 py-3.5 sm:px-6 sm:py-4">
          <div>
            <h2
              id="cert-modal-title"
              className="font-display text-base font-bold text-[#0B2B63] sm:text-lg"
            >
              {initialCertification ? 'Edit Certificate' : 'Add New Certificate'}
            </h2>
            <p className="text-[11px] text-[#6B7280] sm:text-xs">
              Updates the Certifications section on Home &amp; About pages.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-[#6B7280] transition-colors hover:bg-white hover:text-[#0B2B63]"
            aria-label="Close modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-1 flex-col overflow-hidden">
          <div className="flex-1 space-y-4 overflow-y-auto p-4 sm:space-y-5 sm:p-6">
          {error && (
            <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
              {error}
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold tracking-wide text-[#0B2B63] uppercase">
                Certificate Name *
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. ISO 22000"
                className="w-full rounded-md border border-[#E5E7EB] px-3 py-2.5 text-sm text-[#111827] focus:border-[#0B2B63] focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold tracking-wide text-[#0B2B63] uppercase">
                Subtitle / Authority *
              </label>
              <input
                type="text"
                value={subtitle}
                onChange={(e) => setSubtitle(e.target.value)}
                placeholder="e.g. Food Safety Standard"
                className="w-full rounded-md border border-[#E5E7EB] px-3 py-2.5 text-sm text-[#111827] focus:border-[#0B2B63] focus:outline-none"
                required
              />
            </div>
          </div>

          <ImageField
            label="Certificate Logo *"
            value={logoSrc}
            onChange={setLogoSrc}
            darkPreview={darkBg}
            storageFolder="certifications"
            placeholder="/assets/images/certifications/fssai.png"
          />

          <div>
            <label className="mb-1.5 block text-xs font-semibold tracking-wide text-[#0B2B63] uppercase">
              Image Alt Text
            </label>
            <input
              type="text"
              value={alt}
              onChange={(e) => setAlt(e.target.value)}
              placeholder="Accessible description of the certificate logo"
              className="w-full rounded-md border border-[#E5E7EB] px-3 py-2.5 text-sm text-[#111827] focus:border-[#0B2B63] focus:outline-none"
            />
          </div>

          <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-[#E5E7EB] bg-[#F7F8F5] px-4 py-3">
            <input
              type="checkbox"
              checked={darkBg}
              onChange={(e) => setDarkBg(e.target.checked)}
              className="h-4 w-4 rounded border-[#D1D5DB] text-[#0B2B63] focus:ring-[#0B2B63]"
            />
            <div>
              <span className="block text-sm font-semibold text-[#0B2B63]">
                Use dark background behind logo
              </span>
              <span className="block text-xs text-[#6B7280]">
                Helpful for white or transparent light logos (like DGFT IEC).
              </span>
            </div>
          </label>

          </div>

          <div className="grid shrink-0 grid-cols-2 gap-2.5 border-t border-[#E5E7EB] bg-[#F7F8F5] px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:flex sm:items-center sm:justify-end sm:gap-3 sm:px-6 sm:py-4">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[44px] rounded-md border border-[#E5E7EB] bg-white px-5 py-2.5 text-sm font-semibold text-[#374151] transition-colors hover:bg-[#F7F8F5]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="min-h-[44px] rounded-md bg-[#0B2B63] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#071E47]"
            >
              {initialCertification ? 'Save Changes' : 'Add Certificate'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
