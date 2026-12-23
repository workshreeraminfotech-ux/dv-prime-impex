import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ClipboardList, Search, X } from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { COMPANY } from '../data/company';
import { useSEO } from '../hooks/useSEO';
import { useInquiry } from '../hooks/useInquiry';
import { useCatalog } from '../hooks/useCatalog';
import { ProductCard } from '../components/products/ProductCard';
import { CatalogueButton } from '../components/catalogue/CatalogueButton';

export function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategory = searchParams.get('category') || 'all';
  const [searchQuery, setSearchQuery] = useState('');
  const { items, openDrawer } = useInquiry();
  const { products } = useCatalog();

  useSEO({
    title: `Products Catalogue | ${COMPANY.name} — Agricultural Export Products`,
    description:
      'Browse Indian Spices, Indian Rice (1121 Basmati, IR64, Sona Masoori), Groundnuts & Peanuts, Herbs & Food Commodities, Pulses & Grains, Millets, Oil Seeds, and General Agricultural Commodities for export.',
    keywords:
      'Indian export products catalogue, cumin coriander turmeric exporter, 1121 Basmati rice, IR64 parboiled rice, Bold Java peanuts, sesame seeds, pulses millets exporter India',
  });

  const handleCategoryChange = (slug: string) => {
    if (slug === 'all') {
      searchParams.delete('category');
      setSearchParams(searchParams);
    } else {
      setSearchParams({ category: slug });
    }
  };

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return products.filter((product) => {
      const matchesCategory =
        activeCategory === 'all' || product.categorySlug === activeCategory;
      if (!matchesCategory) {
        return false;
      }
      if (!query) {
        return true;
      }
      return (
        product.name.toLowerCase().includes(query) ||
        product.categoryName.toLowerCase().includes(query) ||
        product.shortSummary.toLowerCase().includes(query)
      );
    });
  }, [products, activeCategory, searchQuery]);

  const activeCategoryObj = CATEGORIES.find((c) => c.slug === activeCategory);

  return (
    <>
      {/* Page Banner */}
      <section className="border-b border-[#E5E7EB] bg-[#0B2B63] py-14 text-white sm:py-16">
        <div className="section-container flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-widest text-[#C99A19] uppercase">
              Export Product Catalogue
            </p>
            <h1 className="mt-3 font-display text-3xl font-extrabold sm:text-4xl">
              {activeCategoryObj ? activeCategoryObj.name : 'Agricultural Export Products'}
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-white/85 sm:text-base">
              {activeCategoryObj
                ? activeCategoryObj.shortDescription
                : 'Explore our eight Indian agricultural commodity categories. Select multiple items to submit a combined B2B export inquiry.'}
            </p>
          </div>

          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center">
            <CatalogueButton variant="light" className="w-full sm:w-auto" />
            {items.length > 0 && (
              <button
                type="button"
                onClick={openDrawer}
                className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#15952F] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#107825] sm:w-auto"
              >
                <ClipboardList className="h-4 w-4" />
                <span>View Inquiry List ({items.length})</span>
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Filter & Search Bar */}
      <section className="border-b border-[#E5E7EB] bg-[#F7F8F5] py-5 sm:py-6">
        <div className="section-container space-y-4 sm:space-y-5">
          {/* Search Input */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative w-full max-w-md flex-1">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#6B7280]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search spices, groundnuts, millets, grains..."
                aria-label="Search agricultural products"
                className="w-full rounded-md border border-[#E5E7EB] bg-white py-2.5 pr-9 pl-10 text-base text-[#111827] placeholder:text-[#9CA3AF] focus:border-[#0B2B63] focus:outline-none sm:text-sm"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-1 text-[#6B7280] hover:text-[#0B2B63]"
                  aria-label="Clear search"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <p className="text-xs font-medium text-[#4B5563]">
              Showing <span className="font-bold text-[#0B2B63]">{filteredProducts.length}</span>{' '}
              {filteredProducts.length === 1 ? 'product' : 'products'}
            </p>
          </div>

          {/* Category Filter Pills — Horizontal swipeable on mobile, wrapped on tablet/desktop */}
          <div
            className="no-scrollbar -mx-5 flex flex-nowrap gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0"
            role="tablist"
            aria-label="Filter products by category"
          >
            <button
              type="button"
              onClick={() => handleCategoryChange('all')}
              className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                activeCategory === 'all'
                  ? 'bg-[#0B2B63] text-white'
                  : 'border border-[#E5E7EB] bg-white text-[#374151] hover:border-[#0B2B63]/40 hover:text-[#0B2B63]'
              }`}
            >
              All Categories
            </button>

            {CATEGORIES.map((category) => (
              <button
                key={category.slug}
                type="button"
                onClick={() => handleCategoryChange(category.slug)}
                className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                  activeCategory === category.slug
                    ? 'bg-[#0B2B63] text-white'
                    : 'border border-[#E5E7EB] bg-white text-[#374151] hover:border-[#0B2B63]/40 hover:text-[#0B2B63]'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="bg-white py-12 sm:py-16">
        <div className="section-container">
          {filteredProducts.length === 0 ? (
            <div className="rounded-xl border border-dashed border-[#E5E7EB] bg-[#F7F8F5] p-12 text-center">
              <h2 className="font-display text-lg font-bold text-[#0B2B63]">
                {activeCategoryObj && !searchQuery
                  ? `${activeCategoryObj.name} — Available on Direct Inquiry`
                  : 'No matching products found'}
              </h2>
              <p className="mx-auto mt-2 max-w-lg text-sm text-[#4B5563]">
                {activeCategoryObj && !searchQuery
                  ? `Specific ${activeCategoryObj.name.toLowerCase()} product listings are being updated. Contact our export desk directly for pricing and availability.`
                  : 'Try clearing your search filter or selecting another agricultural category.'}
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-3">
                {activeCategoryObj && !searchQuery && (
                  <Link
                    to={`/contact?product=${encodeURIComponent(activeCategoryObj.name)}`}
                    className="rounded-md bg-[#15952F] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#107825]"
                  >
                    Enquire for {activeCategoryObj.name}
                  </Link>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    handleCategoryChange('all');
                  }}
                  className="rounded-md bg-[#0B2B63] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#071E47]"
                >
                  View All Products
                </button>
              </div>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
