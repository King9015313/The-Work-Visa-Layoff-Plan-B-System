import { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldCheck, X } from 'lucide-react';
import { PayPalHostedButton } from './PayPalHostedButton';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const EASE_OUT_EXEC = [0.22, 1, 0.36, 1] as const;

export function CheckoutModal({ isOpen, onClose }: CheckoutModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5"
          role="dialog"
          aria-modal="true"
          aria-labelledby="checkout-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0F1D36]/65 backdrop-blur-[2px]"
          />

          {/* Modal Surface — Bounded height with internal scroll so PayPal buttons never clip */}
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.985 }}
            transition={{ duration: 0.22, ease: EASE_OUT_EXEC }}
            className="relative z-10 w-full max-w-lg max-h-[92vh] flex flex-col bg-white border border-[#CBD5E1] rounded-lg shadow-2xl overflow-hidden"
          >
            {/* Sticky Header */}
            <div className="bg-[#0F1D36] text-white px-5 py-3.5 flex items-center justify-between gap-4 shrink-0">
              <div>
                <p className="font-mono text-[10.5px] text-[#F5B062] tracking-[0.05em]">
                  INSTANT DIGITAL DOWNLOAD · DECEMBER 2026 EDITION
                </p>
                <h2
                  id="checkout-modal-title"
                  className="font-serif text-[19px] font-semibold text-white mt-0.5"
                >
                  Complete Your Instant Access Order
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close checkout modal"
                className="btn-tactile p-2 rounded text-slate-300 hover:text-white hover:bg-white/15 cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
              >
                <X aria-hidden="true" className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="p-5 space-y-4 overflow-y-auto sheet-scroll">
              {/* Compact Launch Price & Update Strip (avoids duplicating PayPal hosted description) */}
              <div className="bg-[#FAFBFD] border border-[#E2E8F0] rounded-md px-4 py-2.5 flex flex-wrap items-center justify-between gap-2">
                <span className="text-[12.5px] font-medium text-[#334155]">
                  One-time launch price · Free{' '}
                  <span className="font-mono text-[#0F1D36]">USCIS-2026-0364</span> update included
                </span>
                <div className="flex items-baseline gap-1.5 font-mono tabular-nums shrink-0">
                  <span className="text-[15px] font-semibold text-[#0F1D36]">$49.00</span>
                  <span className="text-[12px] text-[#94A3B8] line-through">$199</span>
                </div>
              </div>

              {/* PayPal Hosted Button Checkout Container */}
              <div className="rounded-md border border-[#E2E8F0] bg-white p-4">
                <PayPalHostedButton containerId="paypal-container-VAFXKYK73HAA2-modal" />
              </div>

              {/* Strict 7-Day Policy Disclosure */}
              <div className="flex items-start gap-2.5 bg-[#FEF7ED] border border-[#F3D2B3] rounded-md px-3.5 py-2.5 text-[11.5px] leading-snug text-[#334155]">
                <ShieldCheck
                  aria-hidden="true"
                  className="w-4 h-4 text-[#9A5311] shrink-0 mt-0.5"
                />
                <span>
                  <strong className="font-semibold text-[#0F1D36]">
                    Strict 7-Day Refund Policy:
                  </strong>{' '}
                  Refunds are <strong className="font-semibold text-[#0F1D36]">ONLY</strong> issued
                  within 7 days in the case of a verified download or file-delivery failure.
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
