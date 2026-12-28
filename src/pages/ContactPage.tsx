import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  CheckCircle2,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Send,
  Trash2,
} from 'lucide-react';
import { COMPANY, buildMailtoUrl, buildWhatsAppUrl } from '../data/company';
import { useSEO } from '../hooks/useSEO';
import { useInquiry } from '../hooks/useInquiry';
import { SocialLinks } from '../components/common/SocialLinks';

interface FormValues {
  fullName: string;
  companyName: string;
  businessEmail: string;
  country: string;
  phone: string;
  productInterested: string;
  quantity: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const { items, removeItem, clearItems } = useInquiry();
  const initialProductParam = searchParams.get('product') || '';

  useSEO({
    title: `Contact Us | ${COMPANY.name} — Global Export Inquiry`,
    description: `Contact ${COMPANY.name} in ${COMPANY.location} for agricultural product export quotes via inquiry form, WhatsApp (${COMPANY.phoneDisplay}), or email (${COMPANY.email}).`,
    keywords:
      'Contact DV PRIME IMPEX, agricultural export inquiry India, Junagadh agro exporter contact, WhatsApp agricultural export quote',
  });

  const [form, setForm] = useState<FormValues>({
    fullName: '',
    companyName: '',
    businessEmail: '',
    country: '',
    phone: '',
    productInterested: initialProductParam,
    quantity: '',
    message: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [previewPrepared, setPreviewPrepared] = useState(false);
  const [copied, setCopied] = useState(false);

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};

    if (!form.fullName.trim()) {
      nextErrors.fullName = 'Full Name is required.';
    }
    if (!form.companyName.trim()) {
      nextErrors.companyName = 'Company Name is required.';
    }
    if (!form.businessEmail.trim()) {
      nextErrors.businessEmail = 'Business Email is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.businessEmail.trim())) {
      nextErrors.businessEmail = 'Please enter a valid email address.';
    }
    if (!form.country.trim()) {
      nextErrors.country = 'Country is required.';
    }
    if (!form.phone.trim()) {
      nextErrors.phone = 'Phone / WhatsApp number is required.';
    }
    if (!form.productInterested.trim() && items.length === 0) {
      nextErrors.productInterested =
        'Please enter a product or select products from the catalogue.';
    }
    if (!form.quantity.trim()) {
      nextErrors.quantity = 'Estimated quantity is required.';
    }
    if (!form.message.trim()) {
      nextErrors.message = 'Please include your inquiry details or message.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const selectedProductsSummary =
    items.length > 0
      ? items.map((i, idx) => `${idx + 1}. ${i.name} (${i.categoryName})`).join('\n')
      : '';

  const buildCombinedInquiryText = () => {
    const lines = [
      `Export Business Inquiry — ${COMPANY.name}`,
      '----------------------------------------',
      `Full Name: ${form.fullName.trim() || '-'}`,
      `Company Name: ${form.companyName.trim() || '-'}`,
      `Business Email: ${form.businessEmail.trim() || '-'}`,
      `Country: ${form.country.trim() || '-'}`,
      `Phone / WhatsApp: ${form.phone.trim() || '-'}`,
      `Product Interested In: ${form.productInterested.trim() || (items.length > 0 ? 'See Selected Products List' : '-')}`,
      `Quantity: ${form.quantity.trim() || '-'}`,
    ];

    if (selectedProductsSummary) {
      lines.push('', 'Selected Products from Inquiry List:', selectedProductsSummary);
    }

    lines.push('', 'Message:', form.message.trim() || '-');
    return lines.join('\n');
  };

  const handleFieldChange = (field: keyof FormValues, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (previewPrepared) {
      setPreviewPrepared(false);
    }
  };

  const handleEmailPreviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      return;
    }
    setPreviewPrepared(true);
  };

  const handleWhatsAppSubmit = () => {
    if (!validate()) {
      return;
    }
    const url = buildWhatsAppUrl(buildCombinedInquiryText());
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(buildCombinedInquiryText());
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Ignore clipboard API failure
    }
  };

  const directWhatsappUrl = buildWhatsAppUrl(
    `Hello ${COMPANY.name}, I would like to discuss an agricultural product export inquiry.`
  );

  const emailSubject = `Export Inquiry from ${form.companyName || form.fullName || 'Prospective Buyer'}`;
  const mailtoPreparedUrl = buildMailtoUrl(emailSubject, buildCombinedInquiryText());

  return (
    <>
      {/* Page Banner */}
      <section className="border-b border-[#E5E7EB] bg-[#0B2B63] py-14 text-white sm:py-16">
        <div className="section-container">
          <p className="text-xs font-bold tracking-widest text-[#C99A19] uppercase">
            Get in Touch
          </p>
          <h1 className="mt-3 font-display text-3xl font-extrabold sm:text-4xl">
            Contact {COMPANY.name}
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base">
            Send a single or multi-product agricultural export inquiry. Our trade desk in {COMPANY.location} responds promptly via WhatsApp and email.
          </p>
        </div>
      </section>

      <section className="bg-[#F7F8F5] py-8 sm:py-16">
        <div className="section-container">
          <div className="grid gap-7 lg:grid-cols-12 lg:gap-10">
            {/* Left Column: Company Contact Information & Location Placeholder */}
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-xl border border-[#E5E7EB] bg-white p-5 shadow-xs sm:p-7">
                <h2 className="font-display text-xl font-bold text-[#0B2B63]">
                  Direct Trade Contact
                </h2>
                <p className="mt-2 text-sm text-[#4B5563]">
                  Reach us directly for quotations, specification inquiries, or export collaboration.
                </p>

                <div className="mt-6 space-y-5">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#F7F8F5] text-[#0B2B63]">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-display text-sm font-bold text-[#0B2B63]">
                        {COMPANY.name}
                      </p>
                      <p className="text-sm text-[#4B5563]">{COMPANY.location}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#F7F8F5] text-[#0B2B63]">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold tracking-wider text-[#6B7280] uppercase">
                        Business Email
                      </p>
                      <a
                        href={`mailto:${COMPANY.email}`}
                        className="break-all text-sm font-semibold text-[#0B2B63] hover:text-[#15952F]"
                      >
                        {COMPANY.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#15952F]/10 text-[#15952F]">
                      <MessageCircle className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold tracking-wider text-[#6B7280] uppercase">
                        Phone / WhatsApp
                      </p>
                      <a
                        href={directWhatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-semibold text-[#0B2B63] hover:text-[#15952F]"
                      >
                        {COMPANY.phoneDisplay}
                      </a>
                    </div>
                  </div>
                </div>

                {/* Quick Contact Buttons */}
                <div className="mt-7 grid gap-3 sm:grid-cols-2">
                  <a
                    href={directWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-md bg-[#15952F] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#107825]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>WhatsApp Us</span>
                  </a>

                  <a
                    href={`mailto:${COMPANY.email}`}
                    className="inline-flex items-center justify-center gap-2 rounded-md border border-[#0B2B63] bg-white px-4 py-3 text-sm font-semibold text-[#0B2B63] transition-colors hover:bg-[#0B2B63] hover:text-white"
                  >
                    <Mail className="h-4 w-4" />
                    <span>Email Us</span>
                  </a>
                </div>

                {/* Social Media Links */}
                <div className="mt-7 border-t border-[#E5E7EB] pt-6">
                  <p className="mb-3 text-xs font-semibold tracking-wider text-[#0B2B63] uppercase">
                    Follow &amp; Connect With Us
                  </p>
                  <SocialLinks variant="card" />
                </div>
              </div>

              {/* Location / Interactive Map */}
              <div className="rounded-xl border border-[#E5E7EB] bg-white p-6 shadow-xs">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-sm font-bold text-[#0B2B63]">
                    Location &amp; Export Origin
                  </h3>
                  <span className="rounded bg-[#F7F8F5] px-2.5 py-1 text-[11px] font-semibold text-[#15952F]">
                    Gujarat, India
                  </span>
                </div>

                <div className="mt-4 overflow-hidden rounded-lg border border-[#E5E7EB] bg-[#F7F8F5]">
                  <iframe
                    title={`${COMPANY.name} Location — ${COMPANY.location}`}
                    src={`https://maps.google.com/maps?q=${encodeURIComponent(COMPANY.location)}&t=&z=12&ie=UTF8&iwloc=&output=embed`}
                    className="aspect-[16/10] w-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                  />
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="inline-flex items-center gap-1.5 font-medium text-[#4B5563]">
                    <MapPin className="h-3.5 w-3.5 text-[#15952F]" />
                    {COMPANY.location}
                  </span>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(COMPANY.location)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-[#0B2B63] hover:text-[#15952F]"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column: Multi-Product Selection + Inquiry Form */}
            <div className="lg:col-span-7">
              <div className="rounded-xl border border-[#E5E7EB] bg-white p-5 shadow-xs sm:p-9">
                <h2 className="font-display text-2xl font-bold text-[#0B2B63]">
                  Business Inquiry Form
                </h2>
                <p className="mt-1.5 text-sm text-[#4B5563]">
                  Complete the fields below to submit via WhatsApp or prepare an email inquiry.
                </p>

                {/* Attached Multi-Product Inquiry Cart Items */}
                <div className="mt-6 rounded-lg border border-[#E5E7EB] bg-[#F7F8F5] p-4">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-xs font-bold tracking-wider text-[#0B2B63] uppercase">
                      Selected Products in Inquiry List ({items.length})
                    </h3>
                    <div className="flex items-center gap-3">
                      <Link
                        to="/products"
                        className="text-xs font-semibold text-[#15952F] hover:underline"
                      >
                        + Add Products
                      </Link>
                      {items.length > 0 && (
                        <button
                          type="button"
                          onClick={clearItems}
                          className="text-xs text-[#4B5563] underline hover:text-[#0B2B63]"
                        >
                          Clear
                        </button>
                      )}
                    </div>
                  </div>

                  {items.length === 0 ? (
                    <p className="mt-2 text-xs text-[#4B5563]">
                      No products attached from the catalogue yet. You can specify a product below or browse our{' '}
                      <Link to="/products" className="font-semibold text-[#0B2B63] underline">
                        Products page
                      </Link>{' '}
                      to combine multiple items.
                    </p>
                  ) : (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {items.map((item) => (
                        <span
                          key={item.id}
                          className="inline-flex items-center gap-2 rounded-md border border-[#E5E7EB] bg-white px-3 py-1.5 text-xs font-medium text-[#0B2B63]"
                        >
                          <span>{item.name}</span>
                          <button
                            type="button"
                            onClick={() => removeItem(item.id)}
                            className="text-[#6B7280] hover:text-red-600"
                            aria-label={`Remove ${item.name}`}
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <form onSubmit={handleEmailPreviewSubmit} noValidate className="mt-6 space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    {/* Full Name */}
                    <div>
                      <label htmlFor="fullName" className="block text-xs font-semibold text-[#0B2B63] uppercase">
                        Full Name <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="fullName"
                        type="text"
                        value={form.fullName}
                        onChange={(e) => handleFieldChange('fullName', e.target.value)}
                        placeholder="Your full name"
                        className="mt-1.5 w-full rounded-md border border-[#E5E7EB] px-3.5 py-2.5 text-base text-[#111827] focus:border-[#0B2B63] focus:outline-none sm:text-sm"
                      />
                      {errors.fullName && (
                        <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>
                      )}
                    </div>

                    {/* Company Name */}
                    <div>
                      <label htmlFor="companyName" className="block text-xs font-semibold text-[#0B2B63] uppercase">
                        Company Name <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="companyName"
                        type="text"
                        value={form.companyName}
                        onChange={(e) => handleFieldChange('companyName', e.target.value)}
                        placeholder="Your business / import company"
                        className="mt-1.5 w-full rounded-md border border-[#E5E7EB] px-3.5 py-2.5 text-base text-[#111827] focus:border-[#0B2B63] focus:outline-none sm:text-sm"
                      />
                      {errors.companyName && (
                        <p className="mt-1 text-xs text-red-600">{errors.companyName}</p>
                      )}
                    </div>

                    {/* Business Email */}
                    <div>
                      <label htmlFor="businessEmail" className="block text-xs font-semibold text-[#0B2B63] uppercase">
                        Business Email <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="businessEmail"
                        type="email"
                        value={form.businessEmail}
                        onChange={(e) => handleFieldChange('businessEmail', e.target.value)}
                        placeholder="name@company.com"
                        className="mt-1.5 w-full rounded-md border border-[#E5E7EB] px-3.5 py-2.5 text-base text-[#111827] focus:border-[#0B2B63] focus:outline-none sm:text-sm"
                      />
                      {errors.businessEmail && (
                        <p className="mt-1 text-xs text-red-600">{errors.businessEmail}</p>
                      )}
                    </div>

                    {/* Country */}
                    <div>
                      <label htmlFor="country" className="block text-xs font-semibold text-[#0B2B63] uppercase">
                        Country <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="country"
                        type="text"
                        value={form.country}
                        onChange={(e) => handleFieldChange('country', e.target.value)}
                        placeholder="Destination country"
                        className="mt-1.5 w-full rounded-md border border-[#E5E7EB] px-3.5 py-2.5 text-base text-[#111827] focus:border-[#0B2B63] focus:outline-none sm:text-sm"
                      />
                      {errors.country && (
                        <p className="mt-1 text-xs text-red-600">{errors.country}</p>
                      )}
                    </div>

                    {/* Phone / WhatsApp */}
                    <div>
                      <label htmlFor="phone" className="block text-xs font-semibold text-[#0B2B63] uppercase">
                        Phone / WhatsApp <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => handleFieldChange('phone', e.target.value)}
                        placeholder="+Country Code & Number"
                        className="mt-1.5 w-full rounded-md border border-[#E5E7EB] px-3.5 py-2.5 text-base text-[#111827] focus:border-[#0B2B63] focus:outline-none sm:text-sm"
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs text-red-600">{errors.phone}</p>
                      )}
                    </div>

                    {/* Quantity */}
                    <div>
                      <label htmlFor="quantity" className="block text-xs font-semibold text-[#0B2B63] uppercase">
                        Quantity <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="quantity"
                        type="text"
                        value={form.quantity}
                        onChange={(e) => handleFieldChange('quantity', e.target.value)}
                        placeholder="e.g., 1 x 20ft FCL or 10 MT"
                        className="mt-1.5 w-full rounded-md border border-[#E5E7EB] px-3.5 py-2.5 text-base text-[#111827] focus:border-[#0B2B63] focus:outline-none sm:text-sm"
                      />
                      {errors.quantity && (
                        <p className="mt-1 text-xs text-red-600">{errors.quantity}</p>
                      )}
                    </div>
                  </div>

                  {/* Product Interested In */}
                  <div>
                    <label htmlFor="productInterested" className="block text-xs font-semibold text-[#0B2B63] uppercase">
                      Product Interested In {items.length === 0 && <span className="text-red-600">*</span>}
                    </label>
                    <input
                      id="productInterested"
                      type="text"
                      value={form.productInterested}
                      onChange={(e) => handleFieldChange('productInterested', e.target.value)}
                      placeholder={
                        items.length > 0
                          ? 'Optional — additional product notes (cart items included automatically)'
                          : 'e.g., Cumin Seeds, Bold Groundnut Kernels, Desiccated Coconut'
                      }
                      className="mt-1.5 w-full rounded-md border border-[#E5E7EB] px-3.5 py-2.5 text-base text-[#111827] focus:border-[#0B2B63] focus:outline-none sm:text-sm"
                    />
                    {errors.productInterested && (
                      <p className="mt-1 text-xs text-red-600">{errors.productInterested}</p>
                    )}
                  </div>

                  {/* Message */}
                  <div>
                    <label htmlFor="message" className="block text-xs font-semibold text-[#0B2B63] uppercase">
                      Message <span className="text-red-600">*</span>
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      value={form.message}
                      onChange={(e) => handleFieldChange('message', e.target.value)}
                      placeholder="Specify packaging preferences, destination port, delivery terms (FOB/CIF), or specification requests..."
                      className="mt-1.5 w-full rounded-md border border-[#E5E7EB] px-3.5 py-2.5 text-base text-[#111827] focus:border-[#0B2B63] focus:outline-none sm:text-sm"
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs text-red-600">{errors.message}</p>
                    )}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                    <button
                      type="button"
                      onClick={handleWhatsAppSubmit}
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-md bg-[#15952F] px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#107825]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>Send Inquiry via WhatsApp</span>
                    </button>

                    <button
                      type="submit"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-md bg-[#0B2B63] px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#071E47]"
                    >
                      <Send className="h-4 w-4" />
                      <span>Prepare Email Inquiry</span>
                    </button>
                  </div>
                </form>

                {/* Honest Frontend Email Placeholder Notice */}
                {previewPrepared && (
                  <div className="mt-6 rounded-xl border border-[#C99A19]/50 bg-[#F7F1DF]/50 p-5">
                    <div className="flex items-start gap-3">
                      <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#C99A19]" />
                      <div className="flex-1">
                        <h3 className="font-display text-sm font-bold text-[#0B2B63]">
                          Inquiry Prepared (Frontend Placeholder Mode)
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-[#374151]">
                          No automated email backend is configured on this static site yet, so your message has <strong>not</strong> been sent automatically. Use the button below to open your email app addressed to{' '}
                          <span className="font-semibold">{COMPANY.email}</span>, or submit directly via WhatsApp.
                        </p>

                        <div className="mt-4 flex flex-wrap gap-2.5">
                          <a
                            href={mailtoPreparedUrl}
                            className="inline-flex items-center gap-2 rounded-md bg-[#0B2B63] px-4 py-2 text-xs font-semibold text-white hover:bg-[#071E47]"
                          >
                            <Mail className="h-3.5 w-3.5" />
                            <span>Open in Email Client</span>
                          </a>

                          <button
                            type="button"
                            onClick={handleCopySummary}
                            className="inline-flex items-center gap-2 rounded-md border border-[#E5E7EB] bg-white px-4 py-2 text-xs font-semibold text-[#0B2B63] hover:bg-[#F7F8F5]"
                          >
                            {copied ? (
                              <>
                                <CheckCircle2 className="h-3.5 w-3.5 text-[#15952F]" />
                                <span>Copied Summary</span>
                              </>
                            ) : (
                              <>
                                <Copy className="h-3.5 w-3.5" />
                                <span>Copy Inquiry Text</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
