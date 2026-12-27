import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BadgeCheck,
  Handshake,
  Headset,
  MessageCircle,
  Scale,
} from 'lucide-react';
import { useCatalog } from '../hooks/useCatalog';
import { COMPANY, buildWhatsAppUrl } from '../data/company';
import { useSEO } from '../hooks/useSEO';
import { CategoryCard } from '../components/products/CategoryCard';
import { CatalogueButton } from '../components/catalogue/CatalogueButton';
import { PlaceholderVisual } from '../components/ui/PlaceholderVisual';
import { GlobalNetworkVisual } from '../components/home/GlobalNetworkVisual';
import { CertificationsSection } from '../components/common/CertificationsSection';
import { HeroSlider } from '../components/home/HeroSlider';

const WHY_CHOOSE_ITEMS = [
  {
    title: 'Quality-Focused Products',
    description:
      'Carefully sourced agricultural commodities from established Indian growing regions with attention to clean grading and export readiness.',
    icon: BadgeCheck,
    accent: 'text-[#15952F] bg-[#15952F]/10',
  },
  {
    title: 'Competitive Global Pricing',
    description:
      'Direct sourcing coordination in India allows us to offer transparent, commercially competitive quotations for international buyers.',
    icon: Scale,
    accent: 'text-[#0B2B63] bg-[#0B2B63]/10',
  },
  {
    title: 'Reliable Export Partnership',
    description:
      'Built around long-term B2B trade relationships with consistent communication, clear trade terms, and dependable dispatch.',
    icon: Handshake,
    accent: 'text-[#C99A19] bg-[#C99A19]/15',
  },
  {
    title: 'Customer-Centric Service',
    description:
      'Responsive support for custom packaging requests, multi-product inquiries, and buyer-specific commodity specifications.',
    icon: Headset,
    accent: 'text-[#0B2B63] bg-[#0B2B63]/10',
  },
];

export function HomePage() {
  const { categories } = useCatalog();
  useSEO({
    title: 'DV PRIME IMPEX | Bringing India’s Finest Agricultural Products to the World',
    description:
      'DV PRIME IMPEX is an India-based exporter and supplier of quality agricultural products from Junagadh, Gujarat. Explore Indian spices, Basmati & non-Basmati rice, groundnuts, herbs, pulses, millets, and oil seeds.',
    keywords:
      'DV PRIME IMPEX, Indian agricultural exporter, Indian spices exporter, 1121 Basmati rice exporter, groundnuts peanuts India, pulses grains millets oil seeds, Junagadh Gujarat export',
    image: '/assets/images/brand/dv-prime-impex-logo.png',
  });

  const whatsappCtaHref = buildWhatsAppUrl(
    `Hello ${COMPANY.name}, I would like to discuss an agricultural product export inquiry.`
  );

  return (
    <>
      {/* SECTION B – HERO (3-Slide Visual Carousel with Left-Aligned Copy & Dark Left Shade) */}
      <HeroSlider />

      {/* SECTION C – ABOUT INTRODUCTION */}
      <section className="bg-white py-12 sm:py-20 lg:py-24">
        <div className="section-container">
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white p-2 shadow-sm">
                <div className="overflow-hidden rounded-xl">
                  <PlaceholderVisual
                    motif="about"
                    label="DV PRIME IMPEX Corporate Office & Logistics"
                    imageSrc="/assets/images/about/dv-prime-office.jpg"
                    assetSlot="/assets/images/about/dv-prime-office.jpg"
                    alt="DV PRIME IMPEX executive office and export container logistics"
                    aspectClass="aspect-[16/10]"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <p className="text-xs font-bold tracking-widest text-[#15952F] uppercase">
                About {COMPANY.name}
              </p>
              <h2 className="mt-2.5 font-display text-2xl font-bold text-[#0B2B63] sm:mt-3 sm:text-4xl">
                Connecting Indian Agriculture with Global Markets
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#374151] sm:mt-5 sm:text-base">
                {COMPANY.aboutSummary}
              </p>
              <p className="mt-3.5 text-sm leading-relaxed text-[#4B5563] sm:mt-4 sm:text-base">
                {COMPANY.mission}
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                <Link
                  to="/about"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#0B2B63] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#071E47] sm:w-auto"
                >
                  <span>Discover Our Company</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-[#E5E7EB] px-5 py-3 text-sm font-semibold text-[#0B2B63] transition-colors hover:bg-[#F7F8F5] sm:w-auto"
                >
                  <span>Contact Export Desk</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* OFFICIAL REGISTRATIONS & EXPORT APPROVALS */}
      <CertificationsSection />

      {/* SECTION D – PRODUCT CATEGORIES */}
      <section className="border-y border-[#E5E7EB] bg-[#F7F8F5] py-12 sm:py-20 lg:py-24">
        <div className="section-container">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-bold tracking-widest text-[#15952F] uppercase">
                Export Portfolio
              </p>
              <h2 className="mt-2.5 font-display text-2xl font-bold text-[#0B2B63] sm:mt-3 sm:text-4xl">
                Agricultural Product Categories
              </h2>
              <p className="mt-3 text-sm text-[#4B5563] sm:text-base">
                Explore our nine core agricultural export categories sourced from India for international food processors, wholesalers, and commodity importers.
              </p>
            </div>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center">
              <CatalogueButton variant="outline" className="w-full sm:w-auto" />
              <Link
                to="/products"
                className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#0B2B63] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#071E47] sm:w-auto"
              >
                <span>View Full Catalogue</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="mt-8 grid gap-5 sm:mt-10 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
            {categories.map((category) => (
              <CategoryCard key={category.slug} category={category} />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION E – WHY CHOOSE US */}
      <section className="bg-white py-12 sm:py-20 lg:py-24">
        <div className="section-container">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold tracking-widest text-[#15952F] uppercase">
              Why Partner With Us
            </p>
            <h2 className="mt-2.5 font-display text-2xl font-bold text-[#0B2B63] sm:mt-3 sm:text-4xl">
              Built for Dependable International Trade
            </h2>
            <p className="mt-3 text-sm text-[#4B5563] sm:text-base">
              Every shipment is guided by transparent communication, careful sourcing, and commitment to long-term buyer satisfaction.
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
            {WHY_CHOOSE_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-xl border border-[#E5E7EB] bg-white p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#0B2B63]/30 hover:shadow-md sm:p-7"
                >
                  <div
                    className={`inline-flex h-12 w-12 items-center justify-center rounded-lg ${item.accent}`}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-[#0B2B63] sm:mt-5">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4B5563] sm:mt-2.5">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION F – GLOBAL TRADE */}
      <section className="border-t border-[#E5E7EB] bg-[#F7F8F5] py-12 sm:py-20 lg:py-24">
        <div className="section-container">
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <p className="text-xs font-bold tracking-widest text-[#15952F] uppercase">
                Global Trade Outlook
              </p>
              <h2 className="mt-2.5 font-display text-2xl font-bold text-[#0B2B63] sm:mt-3 sm:text-4xl">
                From India&apos;s Farms to the World.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#374151] sm:text-base">
                Operating from {COMPANY.location}, {COMPANY.name} bridges India&apos;s diverse agricultural harvest regions with international buyers seeking consistent commodity supply.
              </p>
              <p className="mt-3.5 text-sm leading-relaxed text-[#4B5563] sm:mt-4 sm:text-base">
                Whether your requirement is a single commodity container or a multi-product inquiry across spices, groundnuts, millets, pulses, and oil seeds, we provide responsive coordination from sourcing and packing through export dispatch.
              </p>

              <div className="mt-6 grid gap-3.5 sm:mt-8 sm:grid-cols-2 sm:gap-4">
                <div className="rounded-lg border border-[#E5E7EB] bg-white p-4">
                  <p className="font-display text-sm font-bold text-[#0B2B63]">
                    Export Coordination
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#4B5563]">
                    Structured documentation, grade alignment, and flexible packing options tailored per buyer inquiry.
                  </p>
                </div>
                <div className="rounded-lg border border-[#E5E7EB] bg-white p-4">
                  <p className="font-display text-sm font-bold text-[#0B2B63]">
                    Direct Communication
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#4B5563]">
                    Fast quotation turnaround via email and WhatsApp for international trade partners.
                  </p>
                </div>
              </div>
            </div>

            {/* Professional Global Export Network & Commodity Graph */}
            <div className="lg:col-span-6">
              <GlobalNetworkVisual />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION G – CTA */}
      <section className="bg-[#0B2B63] py-12 text-white sm:py-20">
        <div className="section-container">
          <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-white/15 bg-[#071E47] p-6 sm:gap-8 sm:p-12 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="text-xs font-bold tracking-widest text-[#C99A19] uppercase">
                Partner With {COMPANY.name}
              </p>
              <h2 className="mt-2.5 font-display text-2xl font-bold text-white sm:mt-3 sm:text-3xl lg:text-4xl">
                Looking for a Reliable Agricultural Export Partner?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-white/80 sm:text-base">
                Share your product requirements, target quantities, and destination port. Our export team in {COMPANY.location} will respond promptly.
              </p>
            </div>

            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:gap-3.5">
              <Link
                to="/contact"
                className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-white px-6 py-3.5 text-sm font-semibold text-[#0B2B63] transition-colors hover:bg-[#F7F8F5] sm:w-auto"
              >
                <span>Send Inquiry</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <a
                href={whatsappCtaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#15952F] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#107825] sm:w-auto"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
