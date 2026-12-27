import { Link } from 'react-router-dom';
import { Mail, MapPin, MessageCircle } from 'lucide-react';
import { useCatalog } from '../../hooks/useCatalog';
import { COMPANY, buildWhatsAppUrl } from '../../data/company';
import { SocialLinks } from '../common/SocialLinks';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  const { categories } = useCatalog();
  const whatsappHref = buildWhatsAppUrl(
    `Hello ${COMPANY.name}, I would like to discuss an agricultural export inquiry.`
  );

  return (
    <footer className="border-t-4 border-[#0B2B63] bg-[#F7F8F5] text-[#111827]">
      <div className="section-container py-10 sm:py-14 lg:py-16">
        <div className="grid gap-8 sm:grid-cols-2 sm:gap-10 lg:grid-cols-12">
          {/* Column 1: Brand & Introduction (No box around transparent logo) */}
          <div className="lg:col-span-4">
            <Link
              to="/"
              className="inline-block focus:outline-none"
              aria-label={`${COMPANY.name} Home`}
            >
              <img
                src={COMPANY.logoPath}
                alt={`${COMPANY.name} Official Logo`}
                className="h-24 w-auto object-contain sm:h-28"
              />
            </Link>
            <p className="mt-5 text-sm leading-relaxed text-[#4B5563]">
              {COMPANY.aboutSummary}
            </p>
            <p className="mt-4 text-xs font-semibold tracking-widest text-[#15952F] uppercase">
              {COMPANY.tagline}
            </p>
          </div>

          {/* Column 2: Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-bold tracking-wider text-[#0B2B63] uppercase">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#374151]">
              <li>
                <Link to="/" className="transition-colors hover:text-[#15952F]">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition-colors hover:text-[#15952F]">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/products" className="transition-colors hover:text-[#15952F]">
                  Products
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition-colors hover:text-[#15952F]">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Product Categories */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold tracking-wider text-[#0B2B63] uppercase">
              Product Categories
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-[#374151]">
              {categories.map((category) => (
                <li key={category.slug}>
                  <Link
                    to={`/products?category=${category.slug}`}
                    className="transition-colors hover:text-[#15952F]"
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Details */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold tracking-wider text-[#0B2B63] uppercase">
              Contact Details
            </h3>
            <ul className="mt-4 space-y-4 text-sm text-[#374151]">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C99A19]" />
                <span>
                  <strong className="block font-semibold text-[#0B2B63]">{COMPANY.name}</strong>
                  {COMPANY.location}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-[#0B2B63]" />
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="transition-colors hover:text-[#15952F]"
                >
                  {COMPANY.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <MessageCircle className="h-4 w-4 shrink-0 text-[#15952F]" />
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#15952F]"
                >
                  {COMPANY.phoneDisplay} (WhatsApp)
                </a>
              </li>
            </ul>

            <div className="mt-6">
              <p className="mb-2.5 text-xs font-semibold tracking-wider text-[#0B2B63] uppercase">
                Social Media
              </p>
              <SocialLinks variant="compact" />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="bg-[#0B2B63] text-white">
        <div className="section-container flex flex-col items-center justify-between gap-2 py-5 text-center text-xs text-white/80 sm:flex-row sm:text-left">
          <p>
            &copy; {CURRENT_YEAR} {COMPANY.name}. All Rights Reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <p>{COMPANY.businessType} &bull; {COMPANY.location}</p>
            <span className="text-white/40">|</span>
            <Link
              to="/admin"
              className="text-white/70 underline-offset-2 transition-colors hover:text-[#C99A19] hover:underline"
            >
              Admin Panel
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
