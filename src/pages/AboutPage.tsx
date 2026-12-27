import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BadgeCheck,
  Compass,
  Handshake,
  Headset,
  MapPin,
  Scale,
  ShieldCheck,
  Target,
} from 'lucide-react';
import { COMPANY } from '../data/company';
import { useSEO } from '../hooks/useSEO';
import { PlaceholderVisual } from '../components/ui/PlaceholderVisual';
import { CertificationsSection } from '../components/common/CertificationsSection';

const PILLARS = [
  {
    title: 'Quality-Focused Products',
    description:
      'Committed to sourcing and supplying Indian agricultural products aligned with buyer grade expectations and clean export preparation.',
    icon: BadgeCheck,
  },
  {
    title: 'Competitive Global Pricing',
    description:
      'Sourcing proximity to key agricultural regions enables commercially sound, transparent pricing structures for international trade.',
    icon: Scale,
  },
  {
    title: 'Reliable Export Partnership',
    description:
      'Focused on building steady, long-term relationships with global importers built on clarity, accountability, and dependable service.',
    icon: Handshake,
  },
  {
    title: 'Customer-Centric Service',
    description:
      'Responsive inquiry handling, flexible product combinations, and dedicated support from quotation to shipment coordination.',
    icon: Headset,
  },
];

export function AboutPage() {
  useSEO({
    title: `About Us | ${COMPANY.name} — Agricultural Products Exporter`,
    description: `Learn about ${COMPANY.name}, an agricultural export company in ${COMPANY.location} registered with GST, IEC, APEDA, Spices Board, FSSAI, and PLEXCONCIL.`,
    keywords:
      'About DV PRIME IMPEX, Indian agricultural exporter Junagadh, APEDA registered exporter, Spices Board exporter India, FSSAI registered exporter',
  });

  return (
    <>
      {/* Hero Banner */}
      <section className="relative overflow-hidden border-b border-[#E5E7EB] bg-[#0B2B63] py-12 text-white sm:py-20">
        <img
          src="/assets/images/about/export-operations.jpg"
          alt="DV PRIME IMPEX agricultural export warehouse and bulk packaging operations"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-25"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#0B2B63]/95 via-[#0B2B63]/85 to-[#0B2B63]/75"
          aria-hidden="true"
        />
        <div className="section-container relative">
          <div className="max-w-3xl">
            <p className="text-xs font-bold tracking-widest text-[#C99A19] uppercase">
              About Us &bull; {COMPANY.tagline}
            </p>
            <h1 className="mt-3 font-display text-2xl font-extrabold sm:text-4xl lg:text-5xl">
              Connecting India&apos;s Agricultural Excellence with Global Buyers
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-white/85 sm:mt-4 sm:text-lg">
              {COMPANY.businessType} based in {COMPANY.location}.
            </p>
          </div>
        </div>
      </section>

      {/* Company Introduction (Side-by-side image left, Who We Are right on both mobile & desktop) */}
      <section className="bg-white py-10 sm:py-20">
        <div className="section-container">
          <div className="grid grid-cols-12 items-center gap-3.5 sm:gap-8 lg:gap-12">
            <div className="col-span-5">
              <div className="overflow-hidden rounded-xl border border-[#E5E7EB] bg-white p-1 shadow-sm sm:rounded-2xl sm:p-2">
                <div className="overflow-hidden rounded-lg sm:rounded-xl">
                  <PlaceholderVisual
                    motif="facility"
                    label="DV PRIME IMPEX Global Trade Operations"
                    imageSrc="/assets/images/about/dv-prime-about-brand.jpg"
                    assetSlot="/assets/images/about/dv-prime-about-brand.jpg"
                    alt="DV PRIME IMPEX import and export global logistics — air, sea, and road freight"
                    aspectClass="aspect-square"
                  />
                </div>
              </div>
            </div>

            <div className="col-span-7">
              <p className="text-[10px] font-bold tracking-widest text-[#15952F] uppercase sm:text-xs">
                Company Overview
              </p>
              <h2 className="mt-1 font-display text-base font-bold text-[#0B2B63] sm:mt-3 sm:text-3xl">
                Who We Are
              </h2>
              <p className="mt-2 text-[11.5px] leading-relaxed text-[#374151] sm:mt-4 sm:text-base">
                {COMPANY.aboutSummary}
              </p>
              <p className="mt-2 text-[11.5px] leading-relaxed text-[#4B5563] sm:mt-4 sm:text-base">
                Operating from {COMPANY.location}, we work across major Indian agricultural product categories — including Indian spices, Indian rice, groundnuts &amp; peanuts, coconut products, herbs &amp; food commodities, pulses &amp; grains, millets, oil seeds, and general agricultural commodities.
              </p>

              <div className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-[#F7F8F5] px-2.5 py-1.5 text-[10.5px] font-medium text-[#0B2B63] sm:mt-6 sm:gap-2.5 sm:px-4 sm:py-3 sm:text-sm">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-[#15952F] sm:h-4 sm:w-4" />
                <span>Headquartered in {COMPANY.location}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Official Registrations & Export Approvals */}
      <CertificationsSection />

      {/* Vision, Mission & Commitment */}
      <section className="border-y border-[#E5E7EB] bg-[#F7F8F5] py-16 sm:py-20">
        <div className="section-container">
          <div className="grid gap-6 lg:grid-cols-3">
            {/* Vision */}
            <div className="rounded-xl border border-[#E5E7EB] bg-white p-8">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-[#0B2B63]/10 text-[#0B2B63]">
                <Compass className="h-6 w-6" />
              </div>
              <h2 className="mt-5 font-display text-xl font-bold text-[#0B2B63]">
                Our Vision
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#4B5563]">
                To establish {COMPANY.name} as a trusted international agricultural export partner recognized for product integrity, transparent trade practices, and consistent service across global markets.
              </p>
            </div>

            {/* Mission */}
            <div className="rounded-xl border border-[#E5E7EB] bg-white p-8">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-[#15952F]/10 text-[#15952F]">
                <Target className="h-6 w-6" />
              </div>
              <h2 className="mt-5 font-display text-xl font-bold text-[#0B2B63]">
                Our Mission
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#4B5563]">
                {COMPANY.mission}
              </p>
            </div>

            {/* Commitment */}
            <div className="rounded-xl border border-[#E5E7EB] bg-white p-8">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-[#C99A19]/15 text-[#C99A19]">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <h2 className="mt-5 font-display text-xl font-bold text-[#0B2B63]">
                Our Commitment
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#4B5563]">
                We are committed to honest communication, careful product preparation, competitive pricing, and building enduring relationships with importers, wholesalers, and food trade buyers worldwide.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose DV PRIME IMPEX */}
      <section className="bg-white py-16 sm:py-20">
        <div className="section-container">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-widest text-[#15952F] uppercase">
              Trade Principles
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold text-[#0B2B63]">
              Why Choose {COMPANY.name}
            </h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="flex gap-4 rounded-xl border border-[#E5E7EB] bg-[#F7F8F5] p-6"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white text-[#0B2B63] shadow-xs">
                    <Icon className="h-5 w-5 text-[#15952F]" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#0B2B63]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-10 flex flex-col gap-3 sm:mt-12 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <Link
              to="/products"
              className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#0B2B63] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#071E47] sm:w-auto"
            >
              <span>Browse Export Catalogue</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-[#0B2B63] px-6 py-3 text-sm font-semibold text-[#0B2B63] transition-colors hover:bg-[#F7F8F5] sm:w-auto"
            >
              <span>Contact Our Team</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
