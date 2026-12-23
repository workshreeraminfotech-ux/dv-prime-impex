import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Check, Plus } from 'lucide-react';
import type { Product } from '../../data/products';
import { useInquiry } from '../../hooks/useInquiry';
import { PlaceholderVisual } from '../ui/PlaceholderVisual';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem, toggleItem, isInInquiry } = useInquiry();
  const navigate = useNavigate();
  const selected = isInInquiry(product.id);

  const handleToggleInquiry = () => {
    toggleItem({
      id: product.id,
      slug: product.slug,
      name: product.name,
      categoryName: product.categoryName,
    });
  };

  const handleEnquireNow = () => {
    addItem({
      id: product.id,
      slug: product.slug,
      name: product.name,
      categoryName: product.categoryName,
    });
    navigate(`/contact?product=${encodeURIComponent(product.name)}`);
  };

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-[#E5E7EB] bg-white transition-all duration-300 hover:-translate-y-0.5 hover:border-[#0B2B63]/30 hover:shadow-md">
      <Link to={`/products/${product.slug}`} className="block overflow-hidden">
        <PlaceholderVisual
          motif={product.motif}
          label={product.name}
          assetSlot={product.assetSlot}
          imageSrc={product.imageSrc}
          alt={`${product.name} — ${product.categoryName} Export Product`}
          aspectClass="aspect-[4/3]"
          fit="contain"
        />
      </Link>

      <div className="flex flex-1 flex-col p-4 sm:p-6">
        <span className="inline-block w-fit rounded-full bg-[#F7F8F5] px-2.5 py-1 text-[11px] font-semibold tracking-wide text-[#15952F] uppercase">
          {product.categoryName}
        </span>

        <h3 className="mt-3 font-display text-lg font-bold text-[#0B2B63] transition-colors group-hover:text-[#15952F]">
          <Link to={`/products/${product.slug}`}>{product.name}</Link>
        </h3>

        <p className="mt-2 flex-1 text-sm leading-relaxed text-[#4B5563]">
          {product.shortSummary}
        </p>

        <div className="mt-5 flex flex-col gap-2.5 border-t border-[#E5E7EB] pt-4">
          <div className="flex items-center justify-between gap-2">
            <Link
              to={`/products/${product.slug}`}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B2B63] hover:text-[#15952F]"
            >
              <span>View Details</span>
              <ArrowRight className="h-4 w-4" />
            </Link>

            <button
              type="button"
              onClick={handleToggleInquiry}
              className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors ${
                selected
                  ? 'border-[#15952F] bg-[#15952F]/10 text-[#15952F]'
                  : 'border-[#E5E7EB] bg-[#F7F8F5] text-[#0B2B63] hover:border-[#0B2B63]'
              }`}
            >
              {selected ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  <span>Added</span>
                </>
              ) : (
                <>
                  <Plus className="h-3.5 w-3.5" />
                  <span>Add to Inquiry</span>
                </>
              )}
            </button>
          </div>

          <button
            type="button"
            onClick={handleEnquireNow}
            className="w-full rounded-md bg-[#0B2B63] px-4 py-2.5 text-center text-xs font-semibold tracking-wide text-white uppercase transition-colors hover:bg-[#071E47]"
          >
            Enquire Now
          </button>
        </div>
      </div>
    </article>
  );
}
