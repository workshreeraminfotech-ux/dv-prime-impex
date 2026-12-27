import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { Category } from '../../data/categories';
import { PlaceholderVisual } from '../ui/PlaceholderVisual';

interface CategoryCardProps {
  category: Category;
}

export function CategoryCard({ category }: CategoryCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-[#E5E7EB] bg-white transition-all duration-300 hover:-translate-y-0.5 hover:border-[#0B2B63]/30 hover:shadow-md">
      <Link to={`/products?category=${category.slug}`} className="block overflow-hidden">
        <PlaceholderVisual
          motif={category.motif}
          label={category.name}
          imageSrc={category.imageSrc || category.assetSlot}
          assetSlot={category.assetSlot}
          alt={`${category.name} — DV PRIME IMPEX Export Category`}
          aspectClass="aspect-[4/3]"
        />
      </Link>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="font-display text-lg font-bold text-[#0B2B63] transition-colors group-hover:text-[#15952F]">
          <Link to={`/products?category=${category.slug}`}>{category.name}</Link>
        </h3>
        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#4B5563]">
          {category.shortDescription}
        </p>

        <div className="mt-5 border-t border-[#E5E7EB] pt-4">
          <Link
            to={`/products?category=${category.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B2B63] transition-colors group-hover:text-[#15952F]"
          >
            <span>Explore Products</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </article>
  );
}
