import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { COMPANY } from '../../data/company';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/products', label: 'Products' },
  { to: '/contact', label: 'Contact Us' },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E5E7EB] bg-white/95 backdrop-blur-md">
      {/* Subtle Top Trade Accent Bar */}
      <div className="h-1 w-full bg-[#0B2B63]" />

      <div className="section-container">
        <div className="flex h-20 items-center justify-between gap-4 sm:h-24">
          {/* Official Uploaded Logo — Exact proportions, colors & quality preserved */}
          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            className="flex shrink-0 items-center py-1 focus:outline-none"
            aria-label={`${COMPANY.name} — Home`}
          >
            <img
              src={COMPANY.logoPath}
              alt={`${COMPANY.name} Official Logo`}
              className="h-16 w-auto object-contain sm:h-20"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-8 md:flex" aria-label="Primary Navigation">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `relative py-2 text-sm font-semibold transition-colors ${
                    isActive
                      ? 'text-[#0B2B63] after:absolute after:right-0 after:bottom-0 after:left-0 after:h-0.5 after:bg-[#15952F]'
                      : 'text-[#374151] hover:text-[#0B2B63]'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden items-center md:flex">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center rounded-md bg-[#0B2B63] px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#071E47]"
            >
              Get a Quote
            </Link>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center md:hidden">
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex items-center justify-center rounded-md border border-[#E5E7EB] p-2.5 text-[#0B2B63] hover:bg-[#F7F8F5]"
              aria-expanded={mobileOpen}
              aria-label="Toggle mobile navigation"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#E5E7EB] bg-white md:hidden">
          <nav className="section-container flex flex-col gap-1 py-4" aria-label="Mobile Navigation">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `flex min-h-[44px] items-center rounded-md px-3 py-2.5 text-base font-semibold transition-colors ${
                    isActive
                      ? 'border-l-2 border-[#15952F] bg-[#F7F8F5] text-[#0B2B63]'
                      : 'text-[#374151] hover:bg-[#F7F8F5] hover:text-[#0B2B63]'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}

            <div className="mt-3 border-t border-[#E5E7EB] pt-3">
              <Link
                to="/contact"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center rounded-md bg-[#0B2B63] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#071E47]"
              >
                Get a Quote
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
