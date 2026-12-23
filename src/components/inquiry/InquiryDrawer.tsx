import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, MessageCircle, Trash2, X } from 'lucide-react';
import { useInquiry } from '../../hooks/useInquiry';
import { COMPANY, buildWhatsAppUrl } from '../../data/company';

export function InquiryDrawer() {
  const { items, isDrawerOpen, closeDrawer, removeItem, clearItems } = useInquiry();
  const [buyerMessage, setBuyerMessage] = useState('');
  const navigate = useNavigate();

  if (!isDrawerOpen) {
    return null;
  }

  const productListText =
    items.length > 0
      ? items.map((item, idx) => `${idx + 1}. ${item.name} (${item.categoryName})`).join('\n')
      : 'General Agricultural Export Inquiry';

  const whatsappMessage = [
    `Hello ${COMPANY.name},`,
    '',
    'I would like to request an export quotation for the following product(s):',
    productListText,
    buyerMessage.trim() ? `\nBuyer Message:\n${buyerMessage.trim()}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  const whatsappUrl = buildWhatsAppUrl(whatsappMessage);

  const handleProceedToForm = () => {
    closeDrawer();
    navigate('/contact');
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Multi-Product Inquiry List">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#0B2B63]/40 backdrop-blur-[2px] transition-opacity"
        onClick={closeDrawer}
      />

      {/* Drawer Panel */}
      <div className="relative z-10 flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#E5E7EB] px-6 py-5">
          <div>
            <h2 className="font-display text-lg font-bold text-[#0B2B63]">
              Inquiry List ({items.length})
            </h2>
            <p className="text-xs text-[#4B5563]">
              Combine multiple commodities into one B2B export inquiry.
            </p>
          </div>
          <button
            type="button"
            onClick={closeDrawer}
            className="rounded-md p-2 text-[#4B5563] hover:bg-[#F7F8F5] hover:text-[#0B2B63]"
            aria-label="Close inquiry drawer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {items.length === 0 ? (
            <div className="rounded-lg border border-dashed border-[#E5E7EB] bg-[#F7F8F5] p-8 text-center">
              <p className="font-display text-sm font-semibold text-[#0B2B63]">
                No products selected yet
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#4B5563]">
                Browse our agricultural catalogue and click &ldquo;Add to Inquiry&rdquo; on any product to build a combined export request.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-3 rounded-lg border border-[#E5E7EB] bg-[#F7F8F5] px-4 py-3"
                >
                  <div className="min-w-0">
                    <p className="truncate font-display text-sm font-semibold text-[#0B2B63]">
                      {item.name}
                    </p>
                    <p className="text-xs text-[#4B5563]">{item.categoryName}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeItem(item.id)}
                    className="rounded p-1.5 text-[#6B7280] transition-colors hover:bg-white hover:text-red-600"
                    aria-label={`Remove ${item.name} from inquiry`}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}

              <div className="flex justify-end pt-1">
                <button
                  type="button"
                  onClick={clearItems}
                  className="text-xs font-medium text-[#4B5563] underline hover:text-[#0B2B63]"
                >
                  Clear all items
                </button>
              </div>
            </div>
          )}

          {/* Optional Buyer Note */}
          <div className="mt-6 border-t border-[#E5E7EB] pt-5">
            <label
              htmlFor="drawer-buyer-message"
              className="block text-xs font-semibold tracking-wide text-[#0B2B63] uppercase"
            >
              Quantity / Destination Port / Note (Optional)
            </label>
            <textarea
              id="drawer-buyer-message"
              rows={3}
              value={buyerMessage}
              onChange={(e) => setBuyerMessage(e.target.value)}
              placeholder="e.g., 1x 20ft FCL to Jebel Ali, packing in 25kg PP bags..."
              className="mt-2 w-full rounded-md border border-[#E5E7EB] bg-white px-3 py-2 text-sm text-[#111827] placeholder:text-[#9CA3AF] focus:border-[#0B2B63] focus:outline-none"
            />
          </div>
        </div>

        {/* Footer Actions */}
        <div className="space-y-3 border-t border-[#E5E7EB] bg-[#F7F8F5] p-6">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-center gap-2 rounded-md bg-[#15952F] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#107825]"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Send Combined Inquiry on WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={handleProceedToForm}
            className="flex w-full items-center justify-center gap-2 rounded-md border border-[#0B2B63] bg-white px-5 py-3 text-sm font-semibold text-[#0B2B63] transition-colors hover:bg-[#0B2B63] hover:text-white"
          >
            <span>Submit via Inquiry Form</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
