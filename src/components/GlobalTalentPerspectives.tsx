import { motion } from 'motion/react';
import { GLOBAL_TALENT_REVIEWS } from '../data/productContent';
import { EASE_OUT_EXEC, SCROLL_VIEWPORT, SlideIn } from './MotionPrimitives';

export function GlobalTalentPerspectives() {
  return (
    <section
      id="perspectives"
      aria-labelledby="perspectives-heading"
      className="py-16 sm:py-22 bg-[#0F1D36] text-white border-b border-white/10 scroll-mt-20 overflow-x-clip"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Editorial Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <SlideIn direction="up" distance={16} className="max-w-2xl">
            <p className="text-[12px] font-semibold tracking-[0.06em] uppercase text-[#F5B062] mb-2.5">
              Global Talent Perspectives
            </p>
            <h2
              id="perspectives-heading"
              className="font-serif text-[30px] sm:text-[38px] font-semibold tracking-[-0.015em] leading-[1.15] text-white"
            >
              Built for international professionals navigating high-stakes US transitions.
            </h2>
          </SlideIn>

          <SlideIn direction="right" distance={14} delay={0.08}>
            <p className="text-[14px] leading-relaxed text-slate-300 max-w-sm">
              Perspectives from H-1B, L-1, O-1, and TN visa holders who replaced deadline panic with a
              structured Day-0-to-60 operating plan.
            </p>
          </SlideIn>
        </div>

        {/* 5-Card Balanced 6-Column Grid (Top row: 2 x 3 cols, Bottom row: 3 x 2 cols) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5">
          {GLOBAL_TALENT_REVIEWS.map((review, index) => {
            const isTopRow = index < 2;
            const colSpanClass = isTopRow
              ? 'lg:col-span-3'
              : index === 4
                ? 'md:col-span-2 lg:col-span-2'
                : 'lg:col-span-2';

            return (
              <motion.figure
                key={review.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={SCROLL_VIEWPORT}
                transition={{ duration: 0.48, delay: index * 0.06, ease: EASE_OUT_EXEC }}
                className={`${colSpanClass} bg-[#162745] border border-white/12 hover:border-[#D9822B]/70 rounded-lg p-6 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_-14px_rgba(0,0,0,0.45)]`}
              >
                <div className="space-y-4">
                  {/* Quiet top metadata line: Visa + Focus Area (unboxed, zero pills) */}
                  <div className="flex items-center justify-between gap-3 text-[12px] font-mono">
                    <span className="font-semibold text-[#F5B062]">{review.visaType} Visa</span>
                    <span className="text-slate-400 truncate">{review.focusArea}</span>
                  </div>

                  {/* Verbatim Quote */}
                  <blockquote
                    className={`${
                      isTopRow ? 'text-[17px] sm:text-[18px]' : 'text-[15.5px]'
                    } font-serif leading-[1.55] text-slate-100 tracking-[0.005em]`}
                  >
                    &ldquo;{review.quote}&rdquo;
                  </blockquote>
                </div>

                {/* Attribution Footer */}
                <figcaption className="mt-6 pt-4 border-t border-white/10 flex items-center gap-3.5">
                  <div
                    aria-hidden="true"
                    className="w-9 h-9 rounded-full bg-[#0F1D36] border border-white/20 flex items-center justify-center font-serif text-[15px] font-semibold text-[#F5B062] shrink-0"
                  >
                    {review.name.charAt(0)}
                  </div>

                  <div className="min-w-0">
                    <p className="text-[14px] font-semibold text-white leading-snug">
                      {review.name}
                    </p>
                    <p className="text-[12.5px] text-slate-300 leading-snug">
                      <span>{review.role}</span>
                      <span className="mx-1.5 text-slate-500" aria-hidden="true">
                        ·
                      </span>
                      <span>{review.country}</span>
                      <span className="mx-1.5 text-slate-500" aria-hidden="true">
                        ·
                      </span>
                      <span className="font-mono text-[#F5B062]">{review.visaType}</span>
                    </p>
                  </div>
                </figcaption>
              </motion.figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}
