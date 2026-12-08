import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, ArrowRight, Check } from 'lucide-react';
import { FAQ_ITEMS } from '../data/productContent';
import { EASE_OUT_EXEC, RevealSection, SlideIn } from './MotionPrimitives';

interface FaqAndFooterProps {
  onOpenCheckout: () => void;
}

export function FaqAndFooter({ onOpenCheckout }: FaqAndFooterProps) {
  const [openFaqId, setOpenFaqId] = useState<string>('legal-advice');

  return (
    <>
      {/* Section 11A: Objection-Crushing FAQ Accordion */}
      <section id="faq" className="py-16 sm:py-22 bg-white scroll-mt-20 overflow-x-clip">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <SlideIn direction="up" distance={16} className="mb-10">
            <p className="text-[12px] font-semibold tracking-[0.06em] uppercase text-[#D9822B] mb-2.5">
              Common Questions
            </p>
            <h2 className="font-serif text-[30px] sm:text-[38px] font-semibold tracking-[-0.015em] leading-[1.15] text-[#0F1D36]">
              Straight answers before you download.
            </h2>
          </SlideIn>

          <SlideIn direction="up" distance={14} delay={0.06}>
            <div className="border-t border-[#E2E8F0] divide-y divide-[#E2E8F0]">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? '' : item.id)}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left group cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9822B]"
                  >
                    <span className="text-[16px] sm:text-[17px] font-semibold text-[#0F1D36] group-hover:text-[#D9822B] transition-colors">
                      {item.question}
                    </span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`w-5 h-5 text-[#64748B] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#0F1D36]' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2, ease: EASE_OUT_EXEC }}
                        className="overflow-hidden"
                      >
                        <div className="pb-6 space-y-3">
                          <div className="bg-[#FAFBFD] border border-[#E2E8F0] rounded-md px-4 py-3">
                            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.05em] text-[#D9822B] mb-1">
                              Short Answer
                            </p>
                            <p className="text-[14.5px] font-semibold text-[#0F1D36] leading-snug">
                              {item.shortAnswer}
                            </p>
                          </div>

                          <ul className="space-y-2 pl-1">
                            {item.details.map((detail) => (
                              <li
                                key={detail}
                                className="flex items-start gap-2.5 text-[14px] leading-relaxed text-[#334155]"
                              >
                                <Check
                                  aria-hidden="true"
                                  className="w-4 h-4 text-[#D9822B] shrink-0 mt-1"
                                  strokeWidth={2.5}
                                />
                                <span>{detail}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
          </SlideIn>

          {/* Quiet closing prompt */}
          <SlideIn direction="up" distance={16} delay={0.08}>
            <div className="mt-12 bg-[#FAFBFD] border border-[#E2E8F0] rounded-lg p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div>
                <h3 className="font-serif text-[22px] font-semibold text-[#0F1D36]">
                  Build your calm Plan B before the clock dictates your choices.
                </h3>
                <p className="text-[14px] text-[#64748B] mt-1">
                  Instant download · $49 Launch Price ($199 regular) · Strict 7-day policy (verified
                  download failures only)
                </p>
              </div>
              <button
                type="button"
                onClick={onOpenCheckout}
                className="btn-sheen group inline-flex items-center justify-center gap-2 bg-[#0F1D36] hover:bg-[#182C4E] text-white text-[14.5px] font-semibold px-5 py-3 rounded-md whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9822B]"
              >
                <span>Get Instant Access — $49</span>
                <ArrowRight
                  aria-hidden="true"
                  className="w-4 h-4 text-[#F5B062] transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </button>
            </div>
          </SlideIn>
        </div>
      </section>

      {/* Section 11B: Transparent Legal Disclaimer Footer (extra bottom padding for sticky conversion bar) */}
      <footer className="bg-[#0F1D36] text-slate-300 border-t border-white/10 pt-12 pb-24">
        <RevealSection className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-white/10">
            <div>
              <p className="font-serif text-[20px] font-semibold text-white">
                The Work-Visa Layoff Plan B System
              </p>
              <p className="text-[13px] text-slate-400 mt-1">
                December 2026 Edition · Rule Watch Verified December 7, 2026 (DHS Docket
                USCIS-2026-0364)
              </p>
            </div>

            <nav
              aria-label="Footer navigation"
              className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] text-slate-300"
            >
              <a href="#live-clock-demo" className="hover:text-white transition-colors">
                2-Scenario Clock
              </a>
              <a href="#command-center" className="hover:text-white transition-colors">
                Command Center
              </a>
              <a href="#inside-the-system" className="hover:text-white transition-colors">
                What&rsquo;s Included
              </a>
              <a href="#pricing" className="hover:text-white transition-colors">
                Pricing
              </a>
              <a href="#faq" className="hover:text-white transition-colors">
                FAQ
              </a>
            </nav>
          </div>

          <div className="space-y-3 text-[12.5px] leading-relaxed text-slate-400 max-w-4xl">
            <p className="text-slate-200 font-medium">
              Educational information and personal organizer only. Not legal, immigration, tax, or
              financial advice. Creates no attorney-client relationship. Not affiliated with USCIS,
              DHS, or the Department of Labor. Rule facts verified December 7, 2026.
            </p>
            <p>
              Immigration regulations, filing fees, and agency guidance change without notice.
              Always verify your specific status, I-94 expiration date, grace-period eligibility,
              dependent authorization, and filing deadlines with a licensed US immigration attorney.
            </p>
          </div>

          <div className="pt-2 text-[12px] text-slate-500">
            © 2026 Plan B System Publishing. All rights reserved.
          </div>
        </RevealSection>
      </footer>
    </>
  );
}
