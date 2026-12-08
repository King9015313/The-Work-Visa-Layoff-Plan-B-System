import { motion, useScroll, useSpring } from 'motion/react';
import { ArrowRight, ShieldCheck } from 'lucide-react';

interface NavbarAndProgressProps {
  onOpenCheckout: () => void;
  showStickyBar: boolean;
}

export function NavbarAndProgress({
  onOpenCheckout,
  showStickyBar,
}: NavbarAndProgressProps) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <>
      {/* 2px Scroll-Linked Amber Progress Bar */}
      <motion.div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 z-50 h-[2px] origin-left bg-[#D9822B]"
        style={{ scaleX }}
      />

      {/* Section 1A: Top Regulatory Status Bar (scrolls naturally so mobile sticky stays compact) */}
      <motion.div
        initial={{ opacity: 0, y: -6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="bg-[#0F1D36] text-slate-200 border-b border-white/10"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-2.5 flex items-center justify-center gap-2.5 text-center text-[12px] sm:text-[13px] leading-snug">
          <span
            aria-hidden="true"
            className="inline-block w-2 h-2 rounded-full bg-[#D9822B] shrink-0"
          />
          <p className="font-normal tracking-[0.01em]">
            <span className="font-mono text-[#F5B062] font-medium">
              Rule Watch Verified Dec 7, 2026
            </span>
            <span className="mx-2 text-slate-500" aria-hidden="true">
              ·
            </span>
            <span>
              DHS Docket{' '}
              <span className="font-mono text-white">USCIS-2026-0364</span>{' '}
              (60-Day Grace Period Proposal)
            </span>
            <span className="hidden md:inline mx-2 text-slate-500" aria-hidden="true">
              ·
            </span>
            <span className="hidden md:inline text-slate-300">
              Includes Free Revision Update if Final Rule Publishes
            </span>
          </p>
        </div>
      </motion.div>

      {/* Section 1B: Minimal Sticky 3-Zone Navbar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#E2E8F0]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-6 sm:gap-8">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#top"
            className="font-serif text-[20px] font-semibold tracking-tight text-[#0F1D36] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9822B]"
          >
            Plan B System
          </a>

          {/* Zone 2: 4 concise single-line nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-[14px] font-medium text-[#334155]"
          >
            <a
              href="#inside-the-system"
              className="hover:text-[#0F1D36] hover:underline underline-offset-4 decoration-[#D9822B] transition-colors whitespace-nowrap shrink-0"
            >
              Inside the System
            </a>
            <a
              href="#live-clock-demo"
              className="hover:text-[#0F1D36] hover:underline underline-offset-4 decoration-[#D9822B] transition-colors whitespace-nowrap shrink-0"
            >
              Live Clock Demo
            </a>
            <a
              href="#command-center"
              className="hover:text-[#0F1D36] hover:underline underline-offset-4 decoration-[#D9822B] transition-colors whitespace-nowrap shrink-0"
            >
              Command Center
            </a>
            <a
              href="#faq"
              className="hover:text-[#0F1D36] hover:underline underline-offset-4 decoration-[#D9822B] transition-colors whitespace-nowrap shrink-0"
            >
              FAQ
            </a>
          </nav>

          {/* Zone 3: Single primary CTA */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={onOpenCheckout}
              className="btn-sheen group inline-flex items-center gap-2 bg-[#0F1D36] hover:bg-[#182C4E] text-white text-[13px] sm:text-[14px] font-semibold px-4 py-2.5 rounded-md whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9822B]"
            >
              <span>Get Instant Access — $49</span>
              <ArrowRight
                aria-hidden="true"
                className="w-3.5 h-3.5 text-[#F5B062] transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </button>
          </div>
        </div>
      </header>

      {/* Smart Sticky Bottom Conversion Bar (Desktop + compact Mobile, strictly after scrolling past hero) */}
      <motion.div
        initial={false}
        animate={
          showStickyBar
            ? { y: 0, opacity: 1, pointerEvents: 'auto' as const }
            : { y: 80, opacity: 0, pointerEvents: 'none' as const }
        }
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        aria-hidden={!showStickyBar}
        className="fixed bottom-0 inset-x-0 z-40 bg-[#0F1D36] text-white border-t border-white/15 shadow-[0_-8px_24px_rgba(15,29,54,0.18)]"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-2.5 sm:py-3 flex items-center justify-between gap-4">
          <div className="min-w-0 flex items-center gap-3">
            <ShieldCheck
              aria-hidden="true"
              className="hidden sm:block w-5 h-5 text-[#D9822B] shrink-0"
            />
            <div className="min-w-0">
              <p className="text-[13px] sm:text-[14px] font-semibold text-white truncate">
                The Work-Visa Layoff Plan B System
              </p>
              <p className="hidden sm:block text-[12px] text-slate-300 truncate">
                30-Page Guide · 8-Tab Command Center · Scripts &amp; Readiness Audit · 7-Day Download-Failure Policy
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-4 shrink-0">
            <div className="flex items-baseline gap-1.5 font-mono tabular-nums">
              <span className="text-[16px] sm:text-[18px] font-semibold text-white">$49</span>
              <span className="text-[12px] text-slate-400 line-through">$199</span>
            </div>
            <button
              type="button"
              tabIndex={showStickyBar ? 0 : -1}
              onClick={onOpenCheckout}
              className="btn-sheen group inline-flex items-center gap-1.5 bg-[#D9822B] hover:bg-[#C17120] text-white text-[13px] font-semibold px-4 py-2 rounded-md whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>Download Now</span>
              <ArrowRight
                aria-hidden="true"
                className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </button>
          </div>
        </div>
      </motion.div>
    </>
  );
}
