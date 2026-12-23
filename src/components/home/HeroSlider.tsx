import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { COMPANY } from '../../data/company';

interface HeroSlide {
  id: number;
  src: string;
  alt: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 1,
    src: '/assets/images/hero/hero-slide-1.jpg',
    alt: 'Global maritime container freight carrying agricultural exports across international waters',
  },
  {
    id: 2,
    src: '/assets/images/hero/hero-slide-2.jpg',
    alt: 'Bulk export sacks of Indian peanuts, pulses, rice, and grains prepared at export warehouse',
  },
  {
    id: 3,
    src: '/assets/images/hero/hero-slide-3.jpg',
    alt: 'Whole Indian spices including red chillies, cumin, cinnamon, and coriander ready for container loading',
  },
];

const SLIDE_INTERVAL_MS = 4000;

export function HeroSlider() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, []);

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  return (
    <section
      className="relative overflow-hidden bg-neutral-950 text-white sm:flex sm:min-h-[580px] sm:items-center lg:min-h-[640px]"
      aria-roledescription="carousel"
      aria-label="DV PRIME IMPEX Global Agricultural Trade Highlights"
    >
      {/* Mobile Uncropped 3-Slide Visual */}
      <div className="relative aspect-[16/10] w-full overflow-hidden sm:hidden">
        {HERO_SLIDES.map((slide, idx) => (
          <img
            key={slide.id}
            src={slide.src}
            alt={slide.alt}
            className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-700 ${
              idx === activeIndex ? 'opacity-100' : 'pointer-events-none opacity-0'
            }`}
          />
        ))}
        <div
          className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-neutral-950 to-transparent"
          aria-hidden="true"
        />

        {/* Mobile Slide Dots */}
        <div className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2">
          {HERO_SLIDES.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`h-2 rounded-full transition-all ${
                idx === activeIndex ? 'w-6 bg-[#C99A19]' : 'w-2 bg-white/60'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Tablet & Desktop Full-HD 3-Slide Background (Natural Colors) */}
      <div className="hidden sm:block">
        {HERO_SLIDES.map((slide, idx) => (
          <img
            key={slide.id}
            src={slide.src}
            alt={slide.alt}
            className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-1000 ${
              idx === activeIndex ? 'opacity-100' : 'pointer-events-none opacity-0'
            }`}
          />
        ))}
      </div>

      {/* Dark Neutral Left-to-Right Scrim (Preserves HD Photo Vividness) */}
      <div
        className="hidden sm:absolute sm:inset-0 sm:block sm:bg-gradient-to-r sm:from-black/85 sm:via-black/50 sm:to-black/10"
        aria-hidden="true"
      />

      {/* Left-Aligned Text Content (w-full prevents flex centering so text stays flush left) */}
      <div className="section-container relative z-10 w-full py-8 text-left sm:py-24 sm:pl-16 xl:pl-8">
        <div className="max-w-xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/45 px-3.5 py-1 text-[11px] font-semibold tracking-wider text-[#DFB743] uppercase backdrop-blur-xs">
            <span className="h-2 w-2 rounded-full bg-[#15952F]" />
            <span>{COMPANY.tagline}</span>
          </div>

          <h1 className="mt-4 font-display text-[1.75rem] leading-[1.15] font-extrabold tracking-tight text-white sm:text-4xl lg:text-[3.1rem]">
            Bringing India&apos;s Finest Agricultural Products to the World.
          </h1>

          <p className="mt-3 text-sm font-normal text-white/85 sm:mt-4 sm:text-base lg:text-lg">
            Your Trusted Partner in Global Agricultural Trade.
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:mt-7 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
            <Link
              to="/products"
              className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#15952F] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#107825] sm:w-auto"
            >
              <span>Explore Our Products</span>
              <ArrowRight className="h-4 w-4" />
            </Link>

            <Link
              to="/contact"
              className="inline-flex w-full items-center justify-center rounded-md border border-white/35 bg-black/45 px-6 py-3 text-sm font-semibold text-white backdrop-blur-xs transition-colors hover:border-white hover:bg-white hover:text-[#0B2B63] sm:w-auto"
            >
              Get a Business Inquiry
            </Link>
          </div>
        </div>
      </div>

      {/* Left & Right Edge Arrow Controls */}
      <button
        type="button"
        onClick={goPrev}
        aria-label="Previous slide"
        className="hidden sm:inline-flex sm:absolute sm:top-1/2 sm:left-4 sm:z-20 sm:h-10 sm:w-10 sm:-translate-y-1/2 sm:items-center sm:justify-center sm:rounded-full sm:border sm:border-white/25 sm:bg-black/45 sm:text-white sm:backdrop-blur-xs sm:transition-colors sm:hover:border-white sm:hover:bg-black/75"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>

      <button
        type="button"
        onClick={goNext}
        aria-label="Next slide"
        className="hidden sm:inline-flex sm:absolute sm:top-1/2 sm:right-4 sm:z-20 sm:h-10 sm:w-10 sm:-translate-y-1/2 sm:items-center sm:justify-center sm:rounded-full sm:border sm:border-white/25 sm:bg-black/45 sm:text-white sm:backdrop-blur-xs sm:transition-colors sm:hover:border-white sm:hover:bg-black/75"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      {/* Bottom-Centered Slide Dots */}
      <div className="hidden sm:flex sm:items-center sm:gap-2 sm:absolute sm:bottom-6 sm:left-1/2 sm:z-20 sm:-translate-x-1/2">
        {HERO_SLIDES.map((slide, idx) => (
          <button
            key={slide.id}
            type="button"
            onClick={() => setActiveIndex(idx)}
            aria-label={`Select slide ${idx + 1}`}
            className={`h-2 rounded-full transition-all ${
              idx === activeIndex ? 'w-6 bg-[#C99A19]' : 'w-2 bg-white/55 hover:bg-white/85'
            }`}
          />
        ))}
      </div>
    </section>
  );
}
