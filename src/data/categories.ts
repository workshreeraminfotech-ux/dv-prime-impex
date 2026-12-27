export interface Category {
  id?: string;
  slug: string;
  name: string;
  shortDescription: string;
  assetSlot: string;
  imageSrc?: string;
  accentTone: 'navy' | 'green' | 'gold';
  motif:
    | 'spices'
    | 'groundnuts'
    | 'coconut'
    | 'herbs'
    | 'pulses'
    | 'millets'
    | 'oilseeds'
    | 'general';
}

export const CATEGORIES: Category[] = [
  {
    slug: 'indian-spices',
    name: 'Indian Spices',
    shortDescription:
      'Whole and ground aromatic Indian spices sourced from established growing regions for global food and ingredient buyers.',
    assetSlot: '/assets/images/categories/indian-spices.jpg',
    accentTone: 'gold',
    motif: 'spices',
  },
  {
    slug: 'groundnuts-peanuts',
    name: 'Groundnuts & Peanuts',
    shortDescription:
      'Export-grade groundnut kernels and peanuts sourced from Gujarat and major Indian producing belts.',
    assetSlot: '/assets/images/categories/groundnuts-peanuts.jpg',
    accentTone: 'navy',
    motif: 'groundnuts',
  },
  {
    slug: 'coconut-products',
    name: 'Coconut Products',
    shortDescription:
      'Desiccated coconut, copra, and allied coconut derivatives prepared for international food and commercial supply.',
    assetSlot: '/assets/images/categories/coconut-products.jpg',
    accentTone: 'green',
    motif: 'coconut',
  },
  {
    slug: 'herbs-food-commodities',
    name: 'Herbs & Food Commodities',
    shortDescription:
      'Botanical herbs and essential food commodities carefully handled to align with international buyer requirements.',
    assetSlot: '/assets/images/categories/herbs-food-commodities.jpg',
    accentTone: 'green',
    motif: 'herbs',
  },
  {
    slug: 'pulses-grains',
    name: 'Pulses & Grains',
    shortDescription:
      'Cleaned and graded Indian pulses, lentils, and staple food grains for wholesale and import distribution.',
    assetSlot: '/assets/images/categories/pulses-grains.jpg',
    accentTone: 'navy',
    motif: 'pulses',
  },
  {
    slug: 'indian-rice',
    name: 'Indian Rice',
    shortDescription:
      'Export-grade 1121 Basmati, Golden Sella, IR64 Parboiled, and Sona Masoori rice varieties for global food markets.',
    assetSlot: '/assets/images/categories/indian-rice.jpg',
    accentTone: 'gold',
    motif: 'pulses',
  },
  {
    slug: 'millets',
    name: 'Millets',
    shortDescription:
      'Traditional Indian millets selected for global nutrition, food manufacturing, and grain trade markets.',
    assetSlot: '/assets/images/categories/millets.jpg',
    accentTone: 'gold',
    motif: 'millets',
  },
  {
    slug: 'oil-seeds',
    name: 'Oil Seeds',
    shortDescription:
      'Commercial-grade Indian oil seeds prepared for food processing, oil extraction, and wholesale export.',
    assetSlot: '/assets/images/categories/oil-seeds.jpg',
    accentTone: 'navy',
    motif: 'oilseeds',
  },
  {
    slug: 'general-agricultural-commodities',
    name: 'General Agricultural Commodities',
    shortDescription:
      'Diverse Indian farm produce and bulk agricultural commodities sourced to match specific importer needs.',
    assetSlot: '/assets/images/categories/general-agricultural-commodities.jpg',
    accentTone: 'green',
    motif: 'general',
  },
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}
