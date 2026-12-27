import React, { useState } from 'react';
import { X } from 'lucide-react';
import type { Category } from '../../data/categories';
import type { Product } from '../../data/products';
import { slugify, type ProductInput } from '../../context/catalogStore';
import { useCatalog } from '../../hooks/useCatalog';
import { ImageField } from './ImageField';

interface ProductFormModalProps {
  initialProduct: Product | null;
  onClose: () => void;
  onSave: (input: ProductInput) => void;
}

const DEFAULT_PACKAGING =
  'Available in customizable bulk export packaging (PP bags, paper bags, or buyer-branded packs). Final weight and packing specifications are confirmed at quotation.';

export function ProductFormModal({
  initialProduct,
  onClose,
  onSave,
}: ProductFormModalProps) {
  const { categories } = useCatalog();
  const [name, setName] = useState(initialProduct?.name ?? '');
  const [slug, setSlug] = useState(initialProduct?.slug ?? '');
  const [slugTouched, setSlugTouched] = useState(Boolean(initialProduct));
  const [categorySlug, setCategorySlug] = useState<Category['slug']>(
    initialProduct?.categorySlug ?? categories[0]?.slug ?? ''
  );
  const [shortSummary, setShortSummary] = useState(initialProduct?.shortSummary ?? '');
  const [overview, setOverview] = useState(initialProduct?.overview ?? '');
  const [description, setDescription] = useState(initialProduct?.description ?? '');
  const [packagingSummary, setPackagingSummary] = useState(
    initialProduct?.packagingSummary ?? DEFAULT_PACKAGING
  );
  const [imageSrc, setImageSrc] = useState(
    initialProduct?.imageSrc ?? initialProduct?.assetSlot ?? ''
  );
  const [error, setError] = useState('');

  const handleNameChange = (value: string) => {
    setName(value);
    if (!slugTouched) {
      setSlug(slugify(value));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Product name is required.');
      return;
    }
    if (!shortSummary.trim()) {
      setError('Short summary is required.');
      return;
    }
    onSave({
      id: initialProduct?.id,
      name: name.trim(),
      slug: slugify(slug || name),
      categorySlug,
      shortSummary: shortSummary.trim(),
      overview: overview.trim(),
      description: description.trim(),
      packagingSummary: packagingSummary.trim(),
      imageSrc: imageSrc.trim() || undefined,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-0 backdrop-blur-xs sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
    >
      <div className="flex max-h-[92dvh] w-full max-w-2xl flex-col overflow-hidden rounded-t-2xl border border-[#E5E7EB] bg-white shadow-2xl sm:max-h-[90vh] sm:rounded-2xl">
        {/* Header */}
        <div className="flex shrink-0 items-center justify-between border-b border-[#E5E7EB] bg-[#F7F8F5] px-4 py-3.5 sm:px-6 sm:py-4">
          <div>
            <h2
              id="product-modal-title"
              className="font-display text-base font-bold text-[#0B2B63] sm:text-lg"
            >
              {initialProduct ? 'Edit Product' : 'Add New Product'}
            </h2>
            <p className="text-[11px] text-[#6B7280] sm:text-xs">
              Changes appear immediately on the Products catalogue page.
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

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold tracking-wide text-[#0B2B63] uppercase">
                Product Name *
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => handleNameChange(e.target.value)}
                placeholder="e.g. Black Pepper (Kali Mirch)"
                className="w-full rounded-md border border-[#E5E7EB] px-3 py-2.5 text-sm text-[#111827] focus:border-[#0B2B63] focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold tracking-wide text-[#0B2B63] uppercase">
                Category *
              </label>
              <select
                value={categorySlug}
                onChange={(e) => setCategorySlug(e.target.value)}
                className="w-full rounded-md border border-[#E5E7EB] bg-white px-3 py-2.5 text-sm text-[#111827] focus:border-[#0B2B63] focus:outline-none"
              >
                {categories.map((category) => (
                  <option key={category.slug} value={category.slug}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>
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
              placeholder="black-pepper"
              className="w-full rounded-md border border-[#E5E7EB] px-3 py-2 text-sm text-[#374151] focus:border-[#0B2B63] focus:outline-none"
            />
            <p className="mt-1 text-[11px] text-[#6B7280]">
              Product link: /products/{slugify(slug || name) || 'product-slug'}
            </p>
          </div>

          <ImageField
            label="Product Image"
            value={imageSrc}
            onChange={setImageSrc}
            storageFolder="products"
            placeholder="/assets/images/products/cumin-seeds.jpg"
          />

          <div>
            <label className="mb-1.5 block text-xs font-semibold tracking-wide text-[#0B2B63] uppercase">
              Short Summary *
            </label>
            <textarea
              rows={2}
              value={shortSummary}
              onChange={(e) => setShortSummary(e.target.value)}
              placeholder="Brief 1-2 line description shown on product cards."
              className="w-full rounded-md border border-[#E5E7EB] px-3 py-2 text-sm text-[#111827] focus:border-[#0B2B63] focus:outline-none"
              required
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold tracking-wide text-[#0B2B63] uppercase">
              Product Overview
            </label>
            <textarea
              rows={3}
              value={overview}
              onChange={(e) => setOverview(e.target.value)}
              placeholder="Shown on the product detail page under Product Overview."
              className="w-full rounded-md border border-[#E5E7EB] px-3 py-2 text-sm text-[#111827] focus:border-[#0B2B63] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold tracking-wide text-[#0B2B63] uppercase">
              Detailed Description
            </label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Optional detailed export description."
              className="w-full rounded-md border border-[#E5E7EB] px-3 py-2 text-sm text-[#111827] focus:border-[#0B2B63] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold tracking-wide text-[#0B2B63] uppercase">
              Packaging Information
            </label>
            <textarea
              rows={2}
              value={packagingSummary}
              onChange={(e) => setPackagingSummary(e.target.value)}
              placeholder="e.g. 25 kg / 50 kg PP bags, jute bags, or custom buyer branding."
              className="w-full rounded-md border border-[#E5E7EB] px-3 py-2 text-sm text-[#111827] focus:border-[#0B2B63] focus:outline-none"
            />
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
              className="min-h-[44px] rounded-md bg-[#0B2B63] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#071E47]"
            >
              {initialProduct ? 'Save Changes' : 'Add Product'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
