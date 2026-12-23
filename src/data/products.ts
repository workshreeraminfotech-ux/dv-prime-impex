import type { Category } from './categories';

export interface ProductSpecifications {
  productName: string;
  variety: string;
  origin: string;
  colour: string;
  sizeGrade: string;
  moisture: string;
  purity: string;
  packaging: string;
  moq: string;
  availability: string;
}

export interface ProductGallerySlot {
  id: string;
  label: string;
  assetSlot: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  categorySlug: Category['slug'];
  categoryName: string;
  motif: Category['motif'];
  accentTone: Category['accentTone'];
  shortSummary: string;
  overview: string;
  description: string;
  imageSrc?: string;
  assetSlot: string;
  gallery: ProductGallerySlot[];
  packagingSummary: string;
  specifications: ProductSpecifications;
}

function buildPlaceholderSpecs(productName: string): ProductSpecifications {
  return {
    productName,
    variety: '[Editable Placeholder] — Specify variety per buyer requirement',
    origin: 'India (Placeholder — specify region / state upon final sheet)',
    colour: '[Editable Placeholder] — Natural / grade-dependent',
    sizeGrade: '[Editable Placeholder] — Standard export grade / custom sizing',
    moisture: '[Editable Placeholder] — Max % to be updated per product lot',
    purity: '[Editable Placeholder] — % purity to be updated per product lot',
    packaging: '[Editable Placeholder] — Customizable export bags / cartons',
    moq: '[Editable Placeholder] — To be confirmed per shipment / container',
    availability: '[Editable Placeholder] — Seasonal & year-round supply inquiry',
  };
}

function buildGallerySlots(slug: string, name: string): ProductGallerySlot[] {
  return [
    {
      id: `${slug}-primary`,
      label: `${name} — Primary Commodity View`,
      assetSlot: `/assets/images/products/${slug}-1.jpg`,
    },
    {
      id: `${slug}-grade`,
      label: `${name} — Graded Lot Inspection View`,
      assetSlot: `/assets/images/products/${slug}-2.jpg`,
    },
    {
      id: `${slug}-packaging`,
      label: `${name} — Export Packaging View`,
      assetSlot: `/assets/images/products/${slug}-3.jpg`,
    },
  ];
}

interface ProductSeed {
  id: string;
  slug: string;
  name: string;
  categorySlug: Category['slug'];
  categoryName: string;
  motif: Category['motif'];
  accentTone: Category['accentTone'];
  shortSummary: string;
  overview: string;
  description: string;
  packagingSummary: string;
  imageSrc?: string;
}

function makeProduct(seed: ProductSeed): Product {
  return {
    ...seed,
    assetSlot: seed.imageSrc ?? `/assets/images/products/${seed.slug}.jpg`,
    gallery: buildGallerySlots(seed.slug, seed.name),
    specifications: buildPlaceholderSpecs(seed.name),
  };
}

export const PRODUCTS: Product[] = [
  // 1. Indian Spices (11 mapped + Turmeric)
  makeProduct({
    id: 'cumin-seeds',
    slug: 'cumin-seeds',
    name: 'Cumin Seeds (Jeera)',
    categorySlug: 'indian-spices',
    categoryName: 'Indian Spices',
    motif: 'spices',
    accentTone: 'gold',
    shortSummary: 'Aromatic whole Indian cumin seeds prepared for international culinary and food processing trade.',
    overview:
      'Sourced from key Indian spice-producing belts, Cumin Seeds (Jeera) are handled for international wholesale buyers seeking consistent aroma, clean grading, and dependable export logistics.',
    description:
      'Cumin Seeds are among India’s flagship agricultural spice exports. DV PRIME IMPEX coordinates sourcing, cleaning, and export-ready dispatch tailored to importer specifications.',
    packagingSummary:
      'Available in customizable bulk export packaging (PP bags, paper bags, or buyer-branded packs). Final weight and packing specifications are confirmed at quotation.',
    imageSrc: '/assets/images/products/cumin-seeds.jpg',
  }),
  makeProduct({
    id: 'coriander-seeds',
    slug: 'coriander-seeds',
    name: 'Coriander Seeds (Whole)',
    categorySlug: 'indian-spices',
    categoryName: 'Indian Spices',
    motif: 'spices',
    accentTone: 'gold',
    shortSummary: 'Whole aromatic Indian coriander seeds suited for spice packers and food manufacturers.',
    overview:
      'Clean, aromatic whole coriander seeds sourced from Indian farming hubs for food ingredient distributors, spice millers, and wholesale importers.',
    description:
      'Prepared for international container shipments, whole coriander seeds are supplied with clear communication on grade selection and cleaning standards.',
    packagingSummary:
      'Standard export bulk bags or customized packaging options finalized during buyer order confirmation.',
    imageSrc: '/assets/images/products/coriander-seeds.jpg',
  }),
  makeProduct({
    id: 'coriander-seeds-eagle',
    slug: 'coriander-seeds-eagle',
    name: 'Coriander Seeds (Eagle Grade)',
    categorySlug: 'indian-spices',
    categoryName: 'Indian Spices',
    motif: 'spices',
    accentTone: 'gold',
    shortSummary: 'Clean golden-tan Eagle grade Indian coriander seeds graded for international spice trade.',
    overview:
      'Eagle grade coriander seeds recognized for clean color, minimal splits, and steady aroma for export milling and whole-spice packing.',
    description:
      'Supplied in machine-cleaned export lots prepared for container shipping from India.',
    packagingSummary:
      'Packed in 25 kg / 50 kg PP woven or jute export bags.',
    imageSrc: '/assets/images/products/coriander-seeds-eagle.jpg',
  }),
  makeProduct({
    id: 'coriander-seeds-parrot',
    slug: 'coriander-seeds-parrot',
    name: 'Coriander Seeds (Parrot Grade)',
    categorySlug: 'indian-spices',
    categoryName: 'Indian Spices',
    motif: 'spices',
    accentTone: 'gold',
    shortSummary: 'Natural greenish-gold Parrot grade Indian coriander seeds for aromatic spice buyers.',
    overview:
      'Parrot grade whole coriander seeds appreciated for bright natural appearance and rich essential-oil fragrance.',
    description:
      'Selected and sorted for consistent sizing and export-compliant bulk packaging.',
    packagingSummary:
      'Available in PP, paper, or customized export sacks.',
    imageSrc: '/assets/images/products/coriander-seeds-parrot.webp',
  }),
  makeProduct({
    id: 'coriander-seeds-green',
    slug: 'coriander-seeds-green',
    name: 'Coriander Seeds (Green / Scooter Grade)',
    categorySlug: 'indian-spices',
    categoryName: 'Indian Spices',
    motif: 'spices',
    accentTone: 'gold',
    shortSummary: 'Bright green Indian coriander seeds suited for premium whole-spice retail and foodservice.',
    overview:
      'High-aroma green coriander seeds sourced from Indian growing regions for specialty spice packers and wholesale buyers.',
    description:
      'Carefully cleaned and packed to preserve natural green hue and volatile oil freshness.',
    packagingSummary:
      'Moisture-protective multi-wall bags or PP export sacks.',
    imageSrc: '/assets/images/products/coriander-seeds-green.webp',
  }),
  makeProduct({
    id: 'coriander-seeds-split',
    slug: 'coriander-seeds-split',
    name: 'Coriander Seeds Split (Dhania Dal)',
    categorySlug: 'indian-spices',
    categoryName: 'Indian Spices',
    motif: 'spices',
    accentTone: 'gold',
    shortSummary: 'Uniformly split Indian coriander kernels (Dhania Dal) for spice blending and roasting.',
    overview:
      'Cleanly split coriander seeds widely used in curry powders, snack seasoning, and mouth freshener manufacturing.',
    description:
      'Processed for clean separation and consistent export lot quality.',
    packagingSummary:
      'Bulk export PP bags or food-grade lined cartons.',
    imageSrc: '/assets/images/products/coriander-seeds-split.webp',
  }),
  makeProduct({
    id: 'fenugreek-seeds',
    slug: 'fenugreek-seeds',
    name: 'Fenugreek Seeds (Methi)',
    categorySlug: 'indian-spices',
    categoryName: 'Indian Spices',
    motif: 'spices',
    accentTone: 'gold',
    shortSummary: 'Golden-yellow Indian fenugreek seeds supplied for seasoning, spice blends, and food trade.',
    overview:
      'Sourced from established Indian spice regions, Fenugreek Seeds are cleaned and graded for international culinary, pickling, and spice-milling applications.',
    description:
      'DV PRIME IMPEX supports bulk international supply of fenugreek seeds with transparent lot selection and export-compliant packaging.',
    packagingSummary:
      'Packed in clean woven PP or kraft paper export bags configured for international freight.',
    imageSrc: '/assets/images/products/fenugreek-seeds.jpg',
  }),
  makeProduct({
    id: 'fennel-seeds',
    slug: 'fennel-seeds',
    name: 'Fennel Seeds (Saunf)',
    categorySlug: 'indian-spices',
    categoryName: 'Indian Spices',
    motif: 'spices',
    accentTone: 'gold',
    shortSummary: 'Sweet, aromatic Indian fennel seeds suited for culinary, confectionery, and spice trade.',
    overview:
      'Cultivated across Gujarat and western India, Fennel Seeds are sorted and cleaned for food wholesalers, spice importers, and tea blenders.',
    description:
      'Supplied in natural green export grades tailored to international importer quality benchmarks.',
    packagingSummary:
      'Available in bulk PP, jute, or paper export bags per buyer specification.',
    imageSrc: '/assets/images/products/fennel-seeds.jpg',
  }),
  makeProduct({
    id: 'red-chilli',
    slug: 'red-chilli',
    name: 'Red Chilli (Whole & Powder)',
    categorySlug: 'indian-spices',
    categoryName: 'Indian Spices',
    motif: 'spices',
    accentTone: 'gold',
    shortSummary: 'Indian dried red chillies and chilli powder for global food processors and spice packers.',
    overview:
      'Sourced from leading Indian chilli-growing belts for international spice packers, sauce manufacturers, and wholesale food distributors.',
    description:
      'DV PRIME IMPEX coordinates grade selection and protective export packing to maintain color and pungency across ocean transit.',
    packagingSummary:
      'Packed in compressed export cartons, jute bags, or customized bulk sacks.',
    imageSrc: '/assets/images/products/red-chilli.jpg',
  }),
  makeProduct({
    id: 'bay-leaves',
    slug: 'bay-leaves',
    name: 'Bay Leaves (Tej Patta)',
    categorySlug: 'indian-spices',
    categoryName: 'Indian Spices',
    motif: 'spices',
    accentTone: 'gold',
    shortSummary: 'Aromatic whole dried Indian bay leaves prepared for international spice and seasoning buyers.',
    overview:
      'Cleanly dried whole bay leaves prized for culinary depth in curries, soups, rice dishes, and commercial spice mixes.',
    description:
      'Sorted for intact leaves and natural olive-green color with careful carton packing to prevent breakage.',
    packagingSummary:
      'Packed in lined corrugated export cartons or compressed bale packs.',
    imageSrc: '/assets/images/products/bay-leaves.jpg',
  }),
  makeProduct({
    id: 'cloves',
    slug: 'cloves',
    name: 'Whole Cloves (Laung)',
    categorySlug: 'indian-spices',
    categoryName: 'Indian Spices',
    motif: 'spices',
    accentTone: 'gold',
    shortSummary: 'Richly aromatic whole cloves selected for international spice, food, and beverage trade.',
    overview:
      'Hand-selected whole dried cloves known for bold aroma and essential oil richness across culinary and industrial blending markets.',
    description:
      'Prepared in moisture-resistant export packaging to retain fragrance and oil content throughout international shipping.',
    packagingSummary:
      'Packed in poly-lined jute bags, kraft bags, or export cartons.',
    imageSrc: '/assets/images/products/cloves.jpg',
  }),
  makeProduct({
    id: 'cinnamon-sticks',
    slug: 'cinnamon-sticks',
    name: 'Cinnamon Sticks (Dalchini)',
    categorySlug: 'indian-spices',
    categoryName: 'Indian Spices',
    motif: 'spices',
    accentTone: 'gold',
    shortSummary: 'Aromatic rolled cinnamon quills and sticks suited for spice importers and food manufacturers.',
    overview:
      'Sweet, warm-spiced cinnamon sticks supplied for bakery, beverage, seasoning, and whole-spice retail packing.',
    description:
      'Cleanly graded by quill length and packed in protective export cartons.',
    packagingSummary:
      'Export-grade corrugated cartons or lined bulk bags.',
    imageSrc: '/assets/images/products/cinnamon-sticks.webp',
  }),
  makeProduct({
    id: 'mace',
    slug: 'mace',
    name: 'Mace (Javitri)',
    categorySlug: 'indian-spices',
    categoryName: 'Indian Spices',
    motif: 'spices',
    accentTone: 'gold',
    shortSummary: 'Fragrant dried mace blades sourced for specialty spice blenders and global food buyers.',
    overview:
      'Golden-amber aromatic mace arils carefully dried and graded for premium culinary blends, bakery, and meat seasoning.',
    description:
      'Supplied with careful protective packing to keep delicate mace blades intact.',
    packagingSummary:
      'Food-grade poly-lined export cartons or bags.',
    imageSrc: '/assets/images/products/mace.webp',
  }),
  makeProduct({
    id: 'turmeric-fingers-powder',
    slug: 'turmeric-fingers-powder',
    name: 'Turmeric Fingers & Powder',
    categorySlug: 'indian-spices',
    categoryName: 'Indian Spices',
    motif: 'spices',
    accentTone: 'gold',
    shortSummary: 'Whole dried turmeric fingers and milled turmeric powder for global spice and ingredient buyers.',
    overview:
      'Selected Indian turmeric offered in whole finger forms as well as finely milled powder for international food, spice blending, and commercial trade.',
    description:
      'DV PRIME IMPEX supplies turmeric sourced from established Indian agricultural markets with specifications aligned directly with buyer requirements.',
    packagingSummary:
      'Packed in export-suitable moisture-resistant bags or multi-wall craft sacks.',
    imageSrc: '/assets/images/products/turmeric-fingers-powder.jpg',
  }),

  // 2. Groundnuts & Peanuts
  makeProduct({
    id: 'bold-groundnut-kernels',
    slug: 'bold-groundnut-kernels',
    name: 'Bold Groundnut Kernels',
    categorySlug: 'groundnuts-peanuts',
    categoryName: 'Groundnuts & Peanuts',
    motif: 'groundnuts',
    accentTone: 'navy',
    shortSummary: 'Export-grade Bold peanut kernels sourced from Gujarat and major Indian groundnut regions.',
    overview:
      'Located in Junagadh, Gujarat — at the heart of India’s premier groundnut belt — DV PRIME IMPEX supplies Bold groundnut kernels prepared for international food, roasting, and oil extraction markets.',
    description:
      'Bold Groundnut Kernels are sourced with careful attention to lot selection, grading consistency, and export-compliant packing.',
    packagingSummary:
      'Export-grade jute, PP, or vacuum packaging configurations arranged to meet destination port requirements.',
    imageSrc: '/assets/images/products/bold-groundnut-kernels.jpg',
  }),
  makeProduct({
    id: 'java-peanuts',
    slug: 'java-peanuts',
    name: 'Java Peanuts',
    categorySlug: 'groundnuts-peanuts',
    categoryName: 'Groundnuts & Peanuts',
    motif: 'groundnuts',
    accentTone: 'navy',
    shortSummary: 'Round-kernel Java peanuts favored for confectionery, snacking, and international food trade.',
    overview:
      'Indian Java variety peanuts supplied for global food processors, roasters, and commodity importers looking for dependable sourcing from Gujarat.',
    description:
      'DV PRIME IMPEX coordinates direct sourcing and export preparation for Java Peanuts with transparent commercial terms.',
    packagingSummary:
      'Supplied in standard export sacks or vacuum-sealed bulk packs per buyer preference.',
    imageSrc: '/assets/images/products/java-peanuts.jpg',
  }),
  makeProduct({
    id: 'blanched-peanuts',
    slug: 'blanched-peanuts',
    name: 'Blanched Peanuts (Whole & Split)',
    categorySlug: 'groundnuts-peanuts',
    categoryName: 'Groundnuts & Peanuts',
    motif: 'groundnuts',
    accentTone: 'navy',
    shortSummary: 'Skinless whole and split blanched peanuts prepared for peanut butter, bakery, and confectionery.',
    overview:
      'Cleanly blanched Indian peanut kernels in whole and split formats tailored for industrial food manufacturing and snack brands.',
    description:
      'Prepared under clean processing conditions and packed in moisture-protective vacuum packs to preserve freshness.',
    packagingSummary:
      'Typically vacuum-packed in poly-lined cartons or bulk food-grade pouches.',
    imageSrc: '/assets/images/products/blanched-peanuts.jpg',
  }),
  makeProduct({
    id: 'roasted-split-peanuts',
    slug: 'roasted-split-peanuts',
    name: 'Roasted & Blanched Whole Peanuts',
    categorySlug: 'groundnuts-peanuts',
    categoryName: 'Groundnuts & Peanuts',
    motif: 'groundnuts',
    accentTone: 'navy',
    shortSummary: 'Crisp roasted whole and split peanuts suited for snacking, foodservice, and ingredient supply.',
    overview:
      'Uniformly roasted Indian peanuts and split kernels prepared for international food distributors and value-added food manufacturers.',
    description:
      'Sourced and processed to match buyer roast profiles and packed to protect crunch and flavor during transit.',
    packagingSummary:
      'Supplied in vacuum-sealed bulk pouches inside export-grade corrugated cartons.',
    imageSrc: '/assets/images/products/roasted-split-peanuts.jpg',
  }),
  makeProduct({
    id: 'raw-groundnuts-inshell',
    slug: 'raw-groundnuts-inshell',
    name: 'Raw Groundnuts (In-Shell)',
    categorySlug: 'groundnuts-peanuts',
    categoryName: 'Groundnuts & Peanuts',
    motif: 'groundnuts',
    accentTone: 'navy',
    shortSummary: 'Clean raw in-shell Indian groundnuts sourced directly from Gujarat harvest belts.',
    overview:
      'Whole in-shell groundnuts selected for clean pods and uniform sizing for international nut traders and roasting facilities.',
    description:
      'Supplied straight from Gujarat sourcing networks with clear export coordination and documentation.',
    packagingSummary:
      'Packed in breathable jute or woven PP export sacks.',
    imageSrc: '/assets/images/products/raw-groundnuts-inshell.webp',
  }),

  // 3. Herbs & Food Commodities
  makeProduct({
    id: 'dehydrated-garlic',
    slug: 'dehydrated-garlic',
    name: 'Dehydrated Garlic (Granules & Powder)',
    categorySlug: 'herbs-food-commodities',
    categoryName: 'Herbs & Food Commodities',
    motif: 'herbs',
    accentTone: 'green',
    shortSummary: 'Dehydrated garlic flakes, minced, granules, and powder sourced from Gujarat processing hubs.',
    overview:
      'Export-ready dehydrated garlic products sourced from Gujarat’s established dehydration sector for seasoning blenders and packaged food producers.',
    description:
      'Available across standard dehydrated cuts (flakes, mince, granules, powder) with moisture-protected export packaging.',
    packagingSummary:
      'Poly-lined cartons or multi-wall bags engineered to protect dehydrated commodities from humidity.',
    imageSrc: '/assets/images/products/dehydrated-garlic.jpg',
  }),
  makeProduct({
    id: 'dehydrated-onion',
    slug: 'dehydrated-onion',
    name: 'Dehydrated Red Onion (Powder & Flakes)',
    categorySlug: 'herbs-food-commodities',
    categoryName: 'Herbs & Food Commodities',
    motif: 'herbs',
    accentTone: 'green',
    shortSummary: 'Dehydrated red and white onion powder, flakes, chopped, and minced for global food buyers.',
    overview:
      'Export-grade dehydrated onion produced in Gujarat for international soup, sauce, snack, and spice-blend manufacturers.',
    description:
      'Prepared with clean dehydration and moisture-barrier export packing for reliable sea transit.',
    packagingSummary:
      'Poly-lined 20 kg / 25 kg export cartons or kraft paper bags.',
    imageSrc: '/assets/images/products/dehydrated-onion.jpg',
  }),
  makeProduct({
    id: 'kasuri-methi',
    slug: 'kasuri-methi',
    name: 'Dried Fenugreek Leaves (Kasuri Methi)',
    categorySlug: 'herbs-food-commodities',
    categoryName: 'Herbs & Food Commodities',
    motif: 'herbs',
    accentTone: 'green',
    shortSummary: 'Aromatic sun-dried Indian fenugreek leaves for culinary seasoning and food manufacturing.',
    overview:
      'Fragrant dried fenugreek leaves (Kasuri Methi) prepared for international spice packers, ethnic food brands, and seasoning blenders.',
    description:
      'Cleaned to remove stems and foreign matter, packed cleanly to preserve natural green color and aroma.',
    packagingSummary:
      'Food-grade poly-lined export cartons or bulk bags.',
    imageSrc: '/assets/images/products/kasuri-methi.jpg',
  }),

  // 5. Pulses & Grains
  makeProduct({
    id: 'black-eye-beans',
    slug: 'black-eye-beans',
    name: 'Black Eye Beans (Cowpeas)',
    categorySlug: 'pulses-grains',
    categoryName: 'Pulses & Grains',
    motif: 'pulses',
    accentTone: 'navy',
    shortSummary: 'Clean, uniform Indian black eye beans (Lobia) for wholesale pulse and retail packing markets.',
    overview:
      'Protein-rich Indian black eye beans sourced from established producing regions for international food importers and wholesale distributors.',
    description:
      'Sorted and machine-cleaned for uniform appearance and smooth international port clearance.',
    packagingSummary:
      'Available in 25 kg / 50 kg PP woven or jute export bags.',
    imageSrc: '/assets/images/products/black-eye-beans.jpg',
  }),
  makeProduct({
    id: 'red-lentils-masoor',
    slug: 'red-lentils-masoor',
    name: 'Red Lentils Split (Masoor Dal)',
    categorySlug: 'pulses-grains',
    categoryName: 'Pulses & Grains',
    motif: 'pulses',
    accentTone: 'navy',
    shortSummary: 'Split red lentils suited for global pulse importers and foodservice trade.',
    overview:
      'Quick-cooking Indian split red lentils supplied in clean export grades for international soup, curry, and staple food distributors.',
    description:
      'Prepared for container shipments with clear grade alignment and bulk export packing.',
    packagingSummary:
      'Bulk PP bags or customized importer packaging upon request.',
    imageSrc: '/assets/images/products/red-lentils-masoor.jpg',
  }),
  makeProduct({
    id: 'red-lentils-whole',
    slug: 'red-lentils-whole',
    name: 'Red Lentils Whole (Masoor)',
    categorySlug: 'pulses-grains',
    categoryName: 'Pulses & Grains',
    motif: 'pulses',
    accentTone: 'navy',
    shortSummary: 'Whole polished and unpolished red lentils prepared for international food distribution.',
    overview:
      'Machine-cleaned whole red lentils (Masoor) supplied for global pulse wholesalers and retail packers.',
    description:
      'Sourced and graded for clean lot uniformity and dependable container loading.',
    packagingSummary:
      '25 kg / 50 kg PP woven or jute bags.',
    imageSrc: '/assets/images/products/red-lentils-whole.webp',
  }),
  makeProduct({
    id: 'green-moong-beans',
    slug: 'green-moong-beans',
    name: 'Green Moong Beans (Whole Mung)',
    categorySlug: 'pulses-grains',
    categoryName: 'Pulses & Grains',
    motif: 'pulses',
    accentTone: 'navy',
    shortSummary: 'Whole green moong beans prepared for sprouting, milling, and international pulse trade.',
    overview:
      'Cleanly graded whole green mung beans sourced for global food processors, sprout producers, and grocery importers.',
    description:
      'DV PRIME IMPEX coordinates lot grading and export-ready bulk bagging tailored to buyer requirements.',
    packagingSummary:
      'Standard 25 kg / 50 kg PP or jute bags for FCL container loading.',
    imageSrc: '/assets/images/products/green-moong-beans.jpg',
  }),
  makeProduct({
    id: 'yellow-moong-dal',
    slug: 'yellow-moong-dal',
    name: 'Yellow Moong Dal (Split Mung)',
    categorySlug: 'pulses-grains',
    categoryName: 'Pulses & Grains',
    motif: 'pulses',
    accentTone: 'navy',
    shortSummary: 'Split dehusked yellow moong dal widely used in global South Asian and health-food trade.',
    overview:
      'Light, easily digestible split yellow moong beans processed cleanly for international pulse importers and food packagers.',
    description:
      'Sorted for bright natural yellow color and minimal broken content.',
    packagingSummary:
      'Bulk PP bags or buyer-labeled retail/wholesale packs.',
    imageSrc: '/assets/images/products/yellow-moong-dal.jpg',
  }),
  makeProduct({
    id: 'toor-dal',
    slug: 'toor-dal',
    name: 'Toor Dal (Yellow Split Pigeon Peas)',
    categorySlug: 'pulses-grains',
    categoryName: 'Pulses & Grains',
    motif: 'pulses',
    accentTone: 'navy',
    shortSummary: 'Clean Indian split pigeon peas (Toor / Arhar Dal) for global food distributors.',
    overview:
      'Staple Indian yellow split pigeon peas prepared in oiled and un-oiled export options per destination market norms.',
    description:
      'Supplied with careful cleaning and moisture control for international container freight.',
    packagingSummary:
      '25 kg / 50 kg PP woven export bags.',
    imageSrc: '/assets/images/products/toor-dal.jpg',
  }),
  makeProduct({
    id: 'urad-dal',
    slug: 'urad-dal',
    name: 'Urad Dal (Split White Black Gram)',
    categorySlug: 'pulses-grains',
    categoryName: 'Pulses & Grains',
    motif: 'pulses',
    accentTone: 'navy',
    shortSummary: 'Dehusked split white Urad Dal prepared for food manufacturers and pulse importers.',
    overview:
      'Cleanly milled split white urad dal essential for batter, papad, flour, and traditional food processing worldwide.',
    description:
      'Graded for bright white appearance and consistent cooking quality.',
    packagingSummary:
      '25 kg / 50 kg PP export sacks.',
    imageSrc: '/assets/images/products/urad-dal.jpg',
  }),
  makeProduct({
    id: 'kidney-beans',
    slug: 'kidney-beans',
    name: 'Red Kidney Beans (Rajma)',
    categorySlug: 'pulses-grains',
    categoryName: 'Pulses & Grains',
    motif: 'pulses',
    accentTone: 'navy',
    shortSummary: 'Deep red Indian kidney beans (Rajma) selected for global grocery and canning buyers.',
    overview:
      'Cleanly sorted red kidney beans supplied for international pulse wholesalers, canned food makers, and retail packers.',
    description:
      'Selected for uniform bean size and rich natural color.',
    packagingSummary:
      '25 kg / 50 kg PP or jute bags.',
    imageSrc: '/assets/images/products/kidney-beans.jpg',
  }),
  makeProduct({
    id: 'green-peas',
    slug: 'green-peas',
    name: 'Green Peas (Matar)',
    categorySlug: 'pulses-grains',
    categoryName: 'Pulses & Grains',
    motif: 'pulses',
    accentTone: 'navy',
    shortSummary: 'Selected Indian green peas prepared for food processing, snacks, and pulse distribution.',
    overview:
      'Graded green peas supplied for international food manufacturers, snack fryers, and commodity importers.',
    description:
      'Prepared and packed according to buyer size and moisture requirements.',
    packagingSummary:
      'Bulk PP woven sacks or customized export packaging.',
    imageSrc: '/assets/images/products/green-peas.jpg',
  }),
  makeProduct({
    id: 'soyabeans',
    slug: 'soyabeans',
    name: 'Indian Soyabeans',
    categorySlug: 'pulses-grains',
    categoryName: 'Pulses & Grains',
    motif: 'pulses',
    accentTone: 'navy',
    shortSummary: 'Clean commercial-grade Indian soyabeans for food, protein processing, and oil extraction.',
    overview:
      'Sourced from major Indian soyabean belts for international food-grade buyers, soy processors, and agri-commodity importers.',
    description:
      'Cleaned and bulk-packed for full-container export shipments.',
    packagingSummary:
      '50 kg PP woven sacks or jumbo FIBC bags.',
    imageSrc: '/assets/images/products/soyabeans.jpg',
  }),
  makeProduct({
    id: 'whole-wheat',
    slug: 'whole-wheat',
    name: 'Indian Whole Wheat',
    categorySlug: 'pulses-grains',
    categoryName: 'Pulses & Grains',
    motif: 'pulses',
    accentTone: 'navy',
    shortSummary: 'Export-grade Indian whole wheat grains suited for flour milling and international grain supply.',
    overview:
      'Selected Indian wheat grains supplied for commercial flour millers, bakeries, and international grain distributors.',
    description:
      'Cleaned and inspected for uniform grain quality with flexible bulk export packing.',
    packagingSummary:
      '50 kg PP woven sacks or bulk container liners.',
    imageSrc: '/assets/images/products/whole-wheat.jpg',
  }),
  makeProduct({
    id: 'yellow-maize',
    slug: 'yellow-maize',
    name: 'Yellow Maize (Corn)',
    categorySlug: 'pulses-grains',
    categoryName: 'Pulses & Grains',
    motif: 'pulses',
    accentTone: 'navy',
    shortSummary: 'Commercial Indian yellow maize grains for food, starch, cereal, and feed applications.',
    overview:
      'Cleanly sorted Indian yellow maize supplied for international cereal processors, food manufacturers, and bulk grain buyers.',
    description:
      'Supplied in clean export lots with lot specifications aligned prior to dispatch.',
    packagingSummary:
      'Bulk PP woven export bags or jumbo FIBC bags.',
    imageSrc: '/assets/images/products/yellow-maize.jpg',
  }),
  makeProduct({
    id: 'barley',
    slug: 'barley',
    name: 'Indian Barley (Jau)',
    categorySlug: 'pulses-grains',
    categoryName: 'Pulses & Grains',
    motif: 'pulses',
    accentTone: 'navy',
    shortSummary: 'Cleaned pearl and whole barley grains suited for food, malting, and soup manufacturing.',
    overview:
      'Selected Indian barley prepared for international grain distributors, food processors, and cereal blenders.',
    description:
      'Cleaned and packed to maintain low moisture and clean appearance across transit.',
    packagingSummary:
      '25 kg / 50 kg PP woven sacks.',
    imageSrc: '/assets/images/products/barley.jpg',
  }),

  // 6. Indian Rice
  makeProduct({
    id: '1121-basmati-rice',
    slug: '1121-basmati-rice',
    name: '1121 Basmati Rice (Raw & Steam)',
    categorySlug: 'indian-rice',
    categoryName: 'Indian Rice',
    motif: 'pulses',
    accentTone: 'gold',
    shortSummary: 'Extra-long slender Indian 1121 Basmati rice prized for aroma, elongation, and fluffy texture.',
    overview:
      'Flagship Indian 1121 Basmati rice offered in Raw and Steam varieties for international wholesale importers, restaurants, and private-label grocery brands.',
    description:
      'Sortex-cleaned and aged for superior cooking elongation and delicate natural fragrance, packed to preserve grain integrity in ocean freight.',
    packagingSummary:
      'Available in 5 kg, 10 kg, 25 kg, and 50 kg PP, non-woven, or jute export bags.',
    imageSrc: '/assets/images/products/1121-basmati-rice.jpg',
  }),
  makeProduct({
    id: '1121-golden-sella-basmati-rice',
    slug: '1121-golden-sella-basmati-rice',
    name: '1121 Golden Sella Basmati Rice',
    categorySlug: 'indian-rice',
    categoryName: 'Indian Rice',
    motif: 'pulses',
    accentTone: 'gold',
    shortSummary: 'Parboiled golden 1121 Sella Basmati rice favored across Middle Eastern and global catering trade.',
    overview:
      'Golden Sella (parboiled) 1121 Basmati rice known for non-sticky separation, firm grain strength, and high yield in bulk catering.',
    description:
      'Cleanly parboiled and milled to export standards with consistent golden amber color and uniform grain length.',
    packagingSummary:
      'Supplied in 25 kg / 50 kg PP or jute bags for FCL container loading.',
    imageSrc: '/assets/images/products/1121-golden-sella-basmati-rice.jpg',
  }),
  makeProduct({
    id: 'ir64-parboiled-rice',
    slug: 'ir64-parboiled-rice',
    name: 'IR64 Parboiled Non-Basmati Rice',
    categorySlug: 'indian-rice',
    categoryName: 'Indian Rice',
    motif: 'pulses',
    accentTone: 'gold',
    shortSummary: 'High-volume Indian IR64 parboiled long-grain non-Basmati rice for international staple food supply.',
    overview:
      'Widely exported Indian IR64 parboiled rice valued by global wholesalers and food importers for consistent cooking quality and competitive pricing.',
    description:
      'Sortex-cleaned and graded across standard broken percentages (such as 5% or 25% broken per importer specification).',
    packagingSummary:
      '25 kg / 50 kg PP woven sacks arranged for full-container ocean dispatch.',
    imageSrc: '/assets/images/products/ir64-parboiled-rice.jpg',
  }),
  makeProduct({
    id: 'sona-masoori-rice',
    slug: 'sona-masoori-rice',
    name: 'Sona Masoori Non-Basmati Rice',
    categorySlug: 'indian-rice',
    categoryName: 'Indian Rice',
    motif: 'pulses',
    accentTone: 'gold',
    shortSummary: 'Lightweight aromatic medium-grain Sona Masoori rice for everyday international food markets.',
    overview:
      'Popular Indian medium-grain Sona Masoori rice supplied in raw and steam varieties for retail packers and international grocery distributors.',
    description:
      'Carefully milled and sortexed for bright pearl-white appearance and soft, fluffy daily cooking.',
    packagingSummary:
      '10 kg / 20 kg / 25 kg PP or BOPP export bags.',
    imageSrc: '/assets/images/products/sona-masoori-rice.jpg',
  }),

  // 7. Millets
  makeProduct({
    id: 'pearl-millet-bajra',
    slug: 'pearl-millet-bajra',
    name: 'Pearl / Green Millet (Bajra)',
    categorySlug: 'millets',
    categoryName: 'Millets',
    motif: 'millets',
    accentTone: 'gold',
    shortSummary: 'Clean, export-grade Indian Pearl / Green Millet (Bajra) for global grain, food, and feed buyers.',
    overview:
      'Sourced from western and northern Indian millet-growing regions, Pearl Millet (Bajra) serves global nutrition brands, flour millers, and bulk agricultural importers.',
    description:
      'DV PRIME IMPEX delivers cleaned and sorted Pearl Millet prepared for container shipping with clear commercial terms.',
    packagingSummary:
      'Standard PP or paper export sacks tailored to buyer container weight limits.',
    imageSrc: '/assets/images/products/pearl-millet-bajra.webp',
  }),
  makeProduct({
    id: 'sorghum-jowar',
    slug: 'sorghum-jowar',
    name: 'Sorghum (Jowar)',
    categorySlug: 'millets',
    categoryName: 'Millets',
    motif: 'millets',
    accentTone: 'gold',
    shortSummary: 'Traditional white and yellow Indian Sorghum (Jowar) grains for health-food and grain markets.',
    overview:
      'Nutritious Indian Sorghum (Jowar) prepared for international wholesalers, specialty gluten-free grain importers, and food processors.',
    description:
      'Cleaned and graded to match international import expectations, with flexible inquiry quantities.',
    packagingSummary:
      'Bulk export bags or customized food-grade packaging finalized on order confirmation.',
    imageSrc: '/assets/images/products/sorghum-jowar.jpg',
  }),

  // 7. Oil Seeds
  makeProduct({
    id: 'sesame-seeds',
    slug: 'sesame-seeds',
    name: 'Sesame Seeds (Natural & Hulled)',
    categorySlug: 'oil-seeds',
    categoryName: 'Oil Seeds',
    motif: 'oilseeds',
    accentTone: 'navy',
    shortSummary: 'Natural white, black, and hulled Indian sesame seeds for bakery, tahini, and oil buyers.',
    overview:
      'Sourced from prime Indian sesame-producing regions including Gujarat, Sesame Seeds serve international food processors, bakery suppliers, and oilseed traders.',
    description:
      'DV PRIME IMPEX facilitates export-ready sesame seed supply with lot-level grading transparency and protective export packaging.',
    packagingSummary:
      'Multi-wall kraft paper bags or PP woven export bags as specified by the buyer.',
    imageSrc: '/assets/images/products/sesame-seeds.jpg',
  }),
  makeProduct({
    id: 'chia-seeds',
    slug: 'chia-seeds',
    name: 'Chia Seeds',
    categorySlug: 'oil-seeds',
    categoryName: 'Oil Seeds',
    motif: 'oilseeds',
    accentTone: 'navy',
    shortSummary: 'Clean, nutrient-dense chia seeds prepared for health-food brands, bakeries, and bulk buyers.',
    overview:
      'Cleaned and sortexed chia seeds supplied for international superfood packers, beverage brands, and wholesale ingredient distributors.',
    description:
      'Supplied in clean food-grade bulk export packaging with customizable lot sizing.',
    packagingSummary:
      '25 kg multi-wall paper bags or poly-lined export sacks.',
    imageSrc: '/assets/images/products/chia-seeds.jpg',
  }),

  // 8. General Agricultural Commodities
  makeProduct({
    id: 'cashew-nuts',
    slug: 'cashew-nuts',
    name: 'Cashew Nuts (Kaju)',
    categorySlug: 'general-agricultural-commodities',
    categoryName: 'General Agricultural Commodities',
    motif: 'general',
    accentTone: 'green',
    shortSummary: 'Export-grade Indian cashew kernels (whole & split grades) for snack and food trade.',
    overview:
      'Processed and graded Indian cashew nuts supplied for international nut distributors, confectionery manufacturers, and wholesale buyers.',
    description:
      'Supplied in airtight protective export tins or vacuum-packed pouches to maintain crispness and natural taste.',
    packagingSummary:
      'Vacuum-sealed flexi-pouches or nitrogen-flushed export tins inside master cartons.',
    imageSrc: '/assets/images/products/cashew-nuts.jpg',
  }),
  makeProduct({
    id: 'fox-nuts-makhana',
    slug: 'fox-nuts-makhana',
    name: 'Fox Nuts (Makhana)',
    categorySlug: 'general-agricultural-commodities',
    categoryName: 'General Agricultural Commodities',
    motif: 'general',
    accentTone: 'green',
    shortSummary: 'Light, crisp Indian Makhana (lotus seeds) selected for international healthy snack markets.',
    overview:
      'Hand-sorted Indian Fox Nuts (Makhana) prepared in export-grade sizes for global snack brands, dry-fruit importers, and specialty retail.',
    description:
      'Packed in airtight moisture-barrier export bags to preserve crunch and bright white appearance.',
    packagingSummary:
      'Nitrogen-flushed food-grade pouches inside corrugated export master cartons.',
    imageSrc: '/assets/images/products/fox-nuts-makhana.webp',
  }),
  makeProduct({
    id: 'golden-raisins',
    slug: 'golden-raisins',
    name: 'Golden Raisins (Kishmish)',
    categorySlug: 'general-agricultural-commodities',
    categoryName: 'General Agricultural Commodities',
    motif: 'general',
    accentTone: 'green',
    shortSummary: 'Naturally sweet Indian golden raisins suited for bakery, confectionery, and dry-fruit trade.',
    overview:
      'Cleanly washed and sorted Indian raisins supplied for international dry-fruit wholesalers, bakeries, and food manufacturers.',
    description:
      'Handled hygienically with protective lined export cartons for reliable shelf life.',
    packagingSummary:
      '10 kg / 15 kg poly-lined corrugated export cartons.',
    imageSrc: '/assets/images/products/golden-raisins.png',
  }),
  makeProduct({
    id: 'soya-chunks',
    slug: 'soya-chunks',
    name: 'Soya Chunks (Textured Soy Protein)',
    categorySlug: 'general-agricultural-commodities',
    categoryName: 'General Agricultural Commodities',
    motif: 'general',
    accentTone: 'green',
    shortSummary: 'High-protein textured soy chunks prepared for international foodservice and plant-protein trade.',
    overview:
      'Cleanly processed soya chunks offering rich plant-based protein for global food distributors and institutional buyers.',
    description:
      'Supplied in uniform export chunks with moisture-safe bulk packaging.',
    packagingSummary:
      'Bulk poly-lined woven bags or export cartons.',
    imageSrc: '/assets/images/products/soya-chunks.jpg',
  }),
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getProductsByCategory(categorySlug: string): Product[] {
  return PRODUCTS.filter((p) => p.categorySlug === categorySlug);
}
