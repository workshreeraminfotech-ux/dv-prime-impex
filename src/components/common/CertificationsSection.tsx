import { ShieldCheck } from 'lucide-react';
import { useCatalog } from '../../hooks/useCatalog';

export function CertificationsSection() {
  const { certifications } = useCatalog();

  if (certifications.length === 0) {
    return null;
  }

  return (
    <section className="border-t border-[#E5E7EB] bg-[#FAF9F5] py-12 sm:py-16">
      <div className="section-container">
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-[#C99A19]/40 bg-[#F7F1DF]/70 px-3.5 py-1 text-[11px] font-bold tracking-wider text-[#9A740D] uppercase">
            <ShieldCheck className="h-3.5 w-3.5 text-[#C99A19]" />
            <span>Trusted &amp; Govt. Registered</span>
          </div>

          <h2 className="mt-4 font-display text-2xl font-extrabold text-[#0B2B63] sm:text-3xl lg:text-[2.15rem]">
            Official Registrations &amp;{' '}
            <span className="text-[#C99A19]">Export Approvals</span>
          </h2>

          <p className="mt-2.5 text-sm leading-relaxed text-[#4B5563] sm:text-base">
            Registered with India&apos;s key trade authorities and regulatory bodies to support compliant international exports.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-3.5 sm:mt-10 sm:grid-cols-3 sm:gap-5 lg:grid-cols-6">
          {certifications.map((item) => (
            <div
              key={item.id}
              className="flex flex-col items-center justify-between rounded-xl border border-[#E5E7EB] bg-white p-3.5 text-center shadow-2xs transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C99A19]/50 hover:shadow-md sm:p-4"
            >
              <div
                className={`flex h-20 w-full items-center justify-center overflow-hidden rounded-lg px-2 py-1.5 ${
                  item.darkBg ? 'bg-[#221E5A]' : 'bg-white'
                }`}
              >
                <img
                  src={item.logoSrc}
                  alt={item.alt}
                  className="max-h-full max-w-full object-contain"
                  loading="lazy"
                />
              </div>
              <div className="mt-3">
                <p className="font-display text-xs font-bold text-[#0B2B63] sm:text-sm">
                  {item.name}
                </p>
                <p className="mt-0.5 text-[11px] text-[#6B7280]">{item.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
