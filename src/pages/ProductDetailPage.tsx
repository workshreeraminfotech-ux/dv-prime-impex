import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Check,
  ChevronRight,
  MessageCircle,
  Package,
  Plus,
} from 'lucide-react';
import { COMPANY, buildWhatsAppUrl } from '../data/company';
import { useSEO } from '../hooks/useSEO';
import { useInquiry } from '../hooks/useInquiry';
import { useCatalog } from '../hooks/useCatalog';
import { PlaceholderVisual } from '../components/ui/PlaceholderVisual';
import { ProductCard } from '../components/products/ProductCard';

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { products, getProductBySlug } = useCatalog();
  const product = slug ? getProductBySlug(slug) : undefined;
  const navigate = useNavigate();
  const { addItem, toggleItem, isInInquiry } = useInquiry();

  useSEO({
    title: product
      ? `${product.name} | ${product.categoryName} | ${COMPANY.name}`
      : `Product Not Found | ${COMPANY.name}`,
    description: product
      ? `${product.name} supplied for international export by ${COMPANY.name} from Junagadh, Gujarat, India. ${product.shortSummary}`
      : `Explore agricultural export products from ${COMPANY.name}.`,
    keywords: product
      ? `${product.name}, ${product.categoryName}, ${product.name} exporter India, DV PRIME IMPEX`
      : undefined,
    ogType: product ? 'product' : 'website',
    image: product?.imageSrc,
    structuredData: product
      ? {
          '@context': 'https://schema.org',
          '@type': 'Product',
          name: product.name,
          category: product.categoryName,
          description: product.overview,
          image: product.imageSrc
            ? product.imageSrc.startsWith('http://') || product.imageSrc.startsWith('https://')
              ? product.imageSrc
              : `${window.location.origin}${product.imageSrc}`
            : undefined,
          brand: {
            '@type': 'Brand',
            name: COMPANY.name,
          },
          manufacturer: {
            '@type': 'Organization',
            name: COMPANY.name,
          },
        }
      : undefined,
  });

  if (!product) {
    return (
      <section className="section-container py-20 text-center">
        <h1 className="font-display text-3xl font-bold text-[#0B2B63]">
          Product Not Found
        </h1>
        <p className="mt-3 text-sm text-[#4B5563]">
          The requested product could not be located in our current catalogue.
        </p>
        <Link
          to="/products"
          className="mt-6 inline-flex items-center gap-2 rounded-md bg-[#0B2B63] px-5 py-3 text-sm font-semibold text-white hover:bg-[#071E47]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Products</span>
        </Link>
      </section>
    );
  }

  const inInquiry = isInInquiry(product.id);

  const whatsappUrl = buildWhatsAppUrl(
    `Hello ${COMPANY.name}, I would like to inquire about exporting "${product.name}" (${product.categoryName}). Please share quotation details.`
  );

  const handleRequestQuote = () => {
    addItem({
      id: product.id,
      slug: product.slug,
      name: product.name,
      categoryName: product.categoryName,
    });
    navigate(`/contact?product=${encodeURIComponent(product.name)}`);
  };

  const relatedProducts = products.filter(
    (p) => p.categorySlug === product.categorySlug && p.id !== product.id
  ).slice(0, 3);

  return (
    <>
      {/* Breadcrumb Bar */}
      <div className="border-b border-[#E5E7EB] bg-[#F7F8F5] py-4">
        <div className="section-container flex flex-wrap items-center gap-2 text-xs font-medium text-[#4B5563]">
          <Link to="/" className="hover:text-[#0B2B63]">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link to="/products" className="hover:text-[#0B2B63]">
            Products
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link
            to={`/products?category=${product.categorySlug}`}
            className="hover:text-[#0B2B63]"
          >
            {product.categoryName}
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="font-semibold text-[#0B2B63]">{product.name}</span>
        </div>
      </div>

      {/* Main Product Section */}
      <section className="bg-white py-8 sm:py-16">
        <div className="section-container">
          <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Single Clean Product Image (No extra multi-view thumbnails) */}
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-xl border border-[#E5E7EB] bg-[#F7F8F5] p-2 shadow-xs">
                <div className="overflow-hidden rounded-lg">
                  <PlaceholderVisual
                    motif={product.motif}
                    label={product.name}
                    assetSlot={product.assetSlot}
                    imageSrc={product.imageSrc}
                    alt={`${product.name} — ${product.categoryName}`}
                    aspectClass="aspect-[4/3]"
                    fit="contain"
                  />
                </div>
              </div>
            </div>

            {/* Product Overview & Actions */}
            <div className="lg:col-span-7">
              <span className="inline-block rounded-full bg-[#F7F8F5] px-3 py-1 text-xs font-semibold tracking-wide text-[#15952F] uppercase">
                {product.categoryName}
              </span>

              <h1 className="mt-3 font-display text-3xl font-extrabold text-[#0B2B63] sm:text-4xl">
                {product.name}
              </h1>

              <div className="mt-5 space-y-4">
                <div>
                  <h2 className="font-display text-sm font-bold tracking-wider text-[#0B2B63] uppercase">
                    Product Overview
                  </h2>
                  <p className="mt-2 text-base leading-relaxed text-[#374151]">
                    {product.overview}
                  </p>
                </div>

                <div>
                  <h2 className="font-display text-sm font-bold tracking-wider text-[#0B2B63] uppercase">
                    Description
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#4B5563] sm:text-base">
                    {product.description}
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap">
                <button
                  type="button"
                  onClick={handleRequestQuote}
                  className="inline-flex w-full items-center justify-center rounded-md bg-[#0B2B63] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#071E47] sm:w-auto"
                >
                  Request a Quote
                </button>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#15952F] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#107825] sm:w-auto"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp Inquiry</span>
                </a>

                <button
                  type="button"
                  onClick={() =>
                    toggleItem({
                      id: product.id,
                      slug: product.slug,
                      name: product.name,
                      categoryName: product.categoryName,
                    })
                  }
                  className={`inline-flex w-full items-center justify-center gap-2 rounded-md border px-5 py-3.5 text-sm font-semibold transition-colors sm:w-auto ${
                    inInquiry
                      ? 'border-[#15952F] bg-[#15952F]/10 text-[#15952F]'
                      : 'border-[#E5E7EB] bg-[#F7F8F5] text-[#0B2B63] hover:border-[#0B2B63]'
                  }`}
                >
                  {inInquiry ? (
                    <>
                      <Check className="h-4 w-4" />
                      <span>Added to Inquiry List</span>
                    </>
                  ) : (
                    <>
                      <Plus className="h-4 w-4" />
                      <span>Add to Inquiry List</span>
                    </>
                  )}
                </button>
              </div>

              {/* Packaging Information Card */}
              <div className="mt-8 rounded-xl border border-[#E5E7EB] bg-[#F7F8F5] p-5">
                <div className="flex items-center gap-2.5">
                  <Package className="h-5 w-5 text-[#0B2B63]" />
                  <h2 className="font-display text-base font-bold text-[#0B2B63]">
                    Packaging Information
                  </h2>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                  {product.packagingSummary}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="border-t border-[#E5E7EB] bg-[#F7F8F5] py-14">
          <div className="section-container">
            <div className="flex items-center justify-between gap-4">
              <h2 className="font-display text-2xl font-bold text-[#0B2B63]">
                More in {product.categoryName}
              </h2>
              <Link
                to={`/products?category=${product.categorySlug}`}
                className="text-sm font-semibold text-[#0B2B63] hover:text-[#15952F]"
              >
                View All &rarr;
              </Link>
            </div>

            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedProducts.map((related) => (
                <ProductCard key={related.id} product={related} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
