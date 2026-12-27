import React, { useState } from 'react';
import { X } from 'lucide-react';
import type { Category } from '../../data/categories';
import { slugify, type CategoryInput } from '../../context/catalogStore';
import { ImageField } from './ImageField';

interface CategoryFormModalProps {
  initialCategory: Category | null;
  onClose: () => void;
  onSave: (input: CategoryInput) => Promise<void> | void;
}

const ACCENT_TONE_OPTIONS: Array<{ value: Category['accentTone']; label: string }> = [
  { value: 'navy', label: 'Navy Blue' },
  { value: 'green', label: 'Forest Green' },
  { value: 'gold', label: 'Export Gold' },
];

const MOTIF_OPTIONS: Array<{ value: Category['motif']; label: string }> = [
  { value: 'spices', label: 'Spices' },
  { value: 'groundnuts', label: 'Groundnuts / Peanuts' },
  { value: 'coconut', label: 'Coconut' },
  { value: 'herbs', label: 'Herbs & Botanicals' },
  { value: 'pulses', label: 'Pulses & Grains / Rice' },
  { value: 'millets', label: 'Millets' },
  { value: 'oilseeds', label: 'Oil Seeds' },
  { value: 'general', label: 'General Agricultural' },
];

export function CategoryFormModal({
  initialCategory,
  onClose,
  onSave,
}: CategoryFormModalProps) {
  const [name, setName] = useState(initialCategory?.name ?? '');
  const [slug, setSlug] = useState(initialCategory?.slug ?? '');
  const [slugTouched, setSlugTouched] = useState(Boolean(initialCategory));
  const [shortDescription, setShortDescription] = useState(
    initialCategory?.shortDescription ?? ''
  );
  const [imageSrc, setImageSrc] = useState(
    initialCategory?.imageSrc ?? initialCategory?.assetSlot ?? ''
  );
  const [accentTone, setAccentTone] = useState<Category['accentTone']>(
    initialCategory?.accentTone ?? 'navy'
  );
  const [motif, setMotif] = useState<Category['motif']>(
    initialCategory?.motif ?? 'general'
  );
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const handleNameChange = (value: string) => {
    setName(value);
    if (!slugTouched) {
      setSlug(slugify(value));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name.trim()) {
      setError('Category name is required.');
      return;
    }
    if (!shortDescription.trim()) {
      setError('Short description is required.');
      return;
    }
    const cleanSlug = slugify(slug || name);
    if (!cleanSlug) {
      setError('Please enter a valid category slug.');
      return;
    }

    setSaving(true);
    try {
      await onSave({
        id: initialCategory?.id,
        name: name.trim(),
        slug: cleanSlug,
        shortDescription: shortDescription.trim(),
        imageSrc: imageSrc.trim() || undefined,
        accentTone,
        motif,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save category.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-0 backdrop-blur-xs sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="category-modal-title"
    >
      <div className="flex max-h-[92dvh] w-full max-w-xl flex-col overflow-hidden rounded-t-2xl border border-[#E5E7EB] bg-white shadow-2xl sm:max-h-[90vh] sm:rounded-2xl">
        {/* Header */}
        <div className="flex shrink-0 items-center justify-between border-b border-[#E5E7EB] bg-[#F7F8F5] px-4 py-3.5 sm:px-6 sm:py-4">
          <div>
            <h2
              id="category-modal-title"
              className="font-display text-base font-bold text-[#0B2B63] sm:text-lg"
            >
              {initialCategory ? 'Edit Category' : 'Add New Category'}
            </h2>
            <p className="text-[11px] text-[#6B7280] sm:text-xs">
              Updates Home page, Footer links, and Products filter tabs immediately.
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

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex flex-1 flex-col overflow-hidden">
          <div className="flex-1 space-y-4 overflow-y-auto p-4 sm:space-y-5 sm:p-6">
            {error && (
              <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
                {error}
              </div>
            )}

            <div>
              <label className="mb-1.5 block text-xs font-semibold tracking-wide text-[#0B2B63] uppercase">
                Category Name *
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => handleNameChange(e.target.value)}
                placeholder="e.g. Dry Fruits & Nuts"
                className="w-full rounded-md border border-[#E5E7EB] px-3 py-2.5 text-sm text-[#111827] focus:border-[#0B2B63] focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold tracking-wide text-[#0B2B63] uppercase">
                URL Slug
              </label>
              <input
                type="text"
                value={slug}
                onChange={(e) => {
                  setSlugTouched(true);
                  setSlug(e.target.value);
                }}
                placeholder="dry-fruits-nuts"
                className="w-full rounded-md border border-[#E5E7EB] px-3 py-2 text-sm text-[#374151] focus:border-[#0B2B63] focus:outline-none"
              />
              <p className="mt-1 text-[11px] text-[#6B7280]">
                Filter link: /products?category={slugify(slug || name) || 'category-slug'}
              </p>
            </div>

            <ImageField
              label="Category Image"
              value={imageSrc}
              onChange={setImageSrc}
              storageFolder="categories"
              placeholder="/assets/images/categories/indian-spices.jpg"
            />

            <div>
              <label className="mb-1.5 block text-xs font-semibold tracking-wide text-[#0B2B63] uppercase">
                Short Description *
              </label>
              <textarea
                rows={3}
                value={shortDescription}
                onChange={(e) => setShortDescription(e.target.value)}
                placeholder="Brief summary displayed on the category card and Products banner."
                className="w-full rounded-md border border-[#E5E7EB] px-3 py-2 text-sm text-[#111827] focus:border-[#0B2B63] focus:outline-none"
                required
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-semibold tracking-wide text-[#0B2B63] uppercase">
                  Accent Tone
                </label>
                <select
                  value={accentTone}
                  onChange={(e) => setAccentTone(e.target.value as Category['accentTone'])}
                  className="w-full rounded-md border border-[#E5E7EB] bg-white px-3 py-2.5 text-sm text-[#111827] focus:border-[#0B2B63] focus:outline-none"
                >
                  {ACCENT_TONE_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold tracking-wide text-[#0B2B63] uppercase">
                  Visual Motif
                </label>
                <select
                  value={motif}
                  onChange={(e) => setMotif(e.target.value as Category['motif'])}
                  className="w-full rounded-md border border-[#E5E7EB] bg-white px-3 py-2.5 text-sm text-[#111827] focus:border-[#0B2B63] focus:outline-none"
                >
                  {MOTIF_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Sticky Footer Buttons */}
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
              disabled={saving}
              className="min-h-[44px] rounded-md bg-[#0B2B63] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#071E47] disabled:opacity-60"
            >
              {saving
                ? 'Saving...'
                : initialCategory
                ? 'Save Changes'
                : 'Add Category'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
