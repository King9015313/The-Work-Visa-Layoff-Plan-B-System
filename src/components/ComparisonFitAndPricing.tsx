import { Check, ShieldCheck, X } from 'lucide-react';
import { COMPARISON_ROWS } from '../data/productContent';
import { GlobalTalentPerspectives } from './GlobalTalentPerspectives';
import { SlideIn, StaggerGroup, StaggerItem } from './MotionPrimitives';
import { PayPalHostedButton } from './PayPalHostedButton';

export function ComparisonFitAndPricing() {
  return (
    <>
      {/* Section 8: ROI & Value Anchor Comparison Table */}
      <section className="py-16 sm:py-22 bg-[#FAFBFD] border-b border-[#E2E8F0] overflow-x-clip">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <SlideIn direction="up" distance={16} className="max-w-3xl mb-8">
            <p className="text-[12px] font-semibold tracking-[0.06em] uppercase text-[#D9822B] mb-2.5">
              Concrete Math
            </p>
            <h2 className="font-serif text-[30px] sm:text-[38px] font-semibold tracking-[-0.015em] leading-[1.15] text-[#0F1D36]">
              One disorganized attorney call costs 10x more than this entire system.
            </h2>
          </SlideIn>

          {/* 3-Metric Concrete Math Anchor Row */}
          <StaggerGroup staggerDelay={0.07} className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5">
            <StaggerItem distance={14}>
              <div className="h-full bg-white border border-[#E2E8F0] rounded-lg p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#CBD5E1]">
                <p className="text-[12px] font-mono font-semibold uppercase tracking-[0.04em] text-[#64748B]">
                  1 Unprepared Attorney Hour
                </p>
                <p className="font-mono tabular-nums text-[28px] font-semibold text-[#0F1D36] mt-1">
                  $300–$500
                </p>
                <p className="text-[13px] text-[#334155] mt-1.5">
                  Common consult rate spent reading dates aloud instead of mapping transfer paths.
                </p>
              </div>
            </StaggerItem>

            <StaggerItem distance={14}>
              <div className="h-full bg-[#FEF2F2]/60 border border-[#FECACA] rounded-lg p-5 transition-all duration-200 hover:-translate-y-0.5">
                <p className="text-[12px] font-mono font-semibold uppercase tracking-[0.04em] text-[#B91C1C]">
                  1 Missed COBRA / Severance Trap
                </p>
                <p className="font-mono tabular-nums text-[28px] font-semibold text-[#B91C1C] mt-1">
                  $5,000+
                </p>
                <p className="text-[13px] text-[#334155] mt-1.5">
                  Typical cost of rushed severance signatures, healthcare gaps, or broken leases.
                </p>
              </div>
            </StaggerItem>

            <StaggerItem distance={14}>
              <div className="h-full bg-[#0F1D36] text-white border border-[#0F1D36] rounded-lg p-5 transition-all duration-200 hover:-translate-y-0.5">
                <p className="text-[12px] font-mono font-semibold uppercase tracking-[0.04em] text-[#F5B062]">
                  The Complete Plan B System
                </p>
                <p className="font-mono tabular-nums text-[28px] font-semibold text-white mt-1">
                  $49{' '}
                  <span className="text-[15px] font-normal text-slate-400 line-through">$199</span>{' '}
                  <span className="text-[13px] font-sans font-medium text-[#F5B062]">launch</span>
                </p>
                <p className="text-[13px] text-slate-300 mt-1.5">
                  30-page guide + 8-tab automated workbook + scripts + free Docket revision update.
                </p>
              </div>
            </StaggerItem>
          </StaggerGroup>

          {/* Value Math Takeaway Callout */}
          <SlideIn direction="up" distance={14} delay={0.08}>
            <div className="bg-[#FEF7ED] border border-[#F3D2B3] rounded-lg px-5 py-4 mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="text-[14px] leading-relaxed text-[#334155]">
                <strong className="font-semibold text-[#9A5311]">Bottom line:</strong> Walking into
                your paid immigration consultation with verified dates, extracted documents, and 25
                prioritized questions pays for this{' '}
                <strong className="font-semibold text-[#0F1D36]">$49 organizer</strong> in the first
                10 minutes of that call.
              </p>
            </div>
          </SlideIn>

          {/* 2-Column Comparison Table */}
          <SlideIn direction="up" distance={16} delay={0.08}>
            <div className="bg-white border border-[#CBD5E1] rounded-lg overflow-hidden">
            <div className="overflow-x-auto sheet-scroll">
              <table className="w-full min-w-[680px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-[#CBD5E1]">
                    <th className="py-4 px-5 text-[12px] font-mono font-semibold uppercase tracking-[0.04em] text-[#64748B] w-48 bg-[#F8FAFC]">
                      Critical Moment
                    </th>
                    <th className="py-4 px-5 text-[13.5px] font-semibold text-[#64748B] bg-[#F8FAFC]">
                      Figuring It Out in Panic Mode (Reddit + Blind Consults)
                    </th>
                    <th className="py-4 px-5 text-[13.5px] font-semibold text-white bg-[#0F1D36]">
                      The Work-Visa Layoff Plan B System ($49 Launch · $199 Reg.)
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0] text-[13.5px] leading-relaxed">
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row.dimension}>
                      <td className="py-4 px-5 font-semibold text-[#0F1D36] bg-[#FAFBFD] align-top">
                        {row.dimension}
                      </td>
                      <td className="py-4 px-5 text-[#64748B] align-top">
                        <div className="flex items-start gap-2.5">
                          <X
                            aria-hidden="true"
                            className="w-4 h-4 text-[#B91C1C] shrink-0 mt-0.5"
                          />
                          <div>
                            <p className="font-semibold text-[#334155]">{row.panicLead}</p>
                            <p className="text-[13px] mt-0.5">{row.panic}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-5 text-[#0F1D36] bg-[#FFFDF9] align-top">
                        <div className="flex items-start gap-2.5">
                          <Check
                            aria-hidden="true"
                            className="w-4 h-4 text-[#D9822B] shrink-0 mt-0.5"
                            strokeWidth={2.5}
                          />
                          <div>
                            <p className="font-semibold text-[#0F1D36]">{row.systemLead}</p>
                            <p className="text-[13px] text-[#334155] mt-0.5">{row.system}</p>
                          </div>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          </SlideIn>
        </div>
      </section>

      {/* Section 9: Who This Is For / Who This Is NOT For */}
      <section className="py-16 sm:py-22 bg-white border-b border-[#E2E8F0] overflow-x-clip">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <SlideIn direction="up" distance={16} className="max-w-3xl mb-10">
            <p className="text-[12px] font-semibold tracking-[0.06em] uppercase text-[#D9822B] mb-2.5">
              Straight Scope Disclosure
            </p>
            <h2 className="font-serif text-[30px] sm:text-[38px] font-semibold tracking-[-0.015em] leading-[1.15] text-[#0F1D36]">
              Who this system is built for—and who should skip it.
            </h2>
          </SlideIn>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Built For */}
            <SlideIn direction="left" distance={14} delay={0.04} className="h-full">
              <div className="h-full bg-[#FAFBFD] border border-[#CBD5E1] rounded-lg overflow-hidden">
                <div className="bg-[#F0FDF4] border-b border-[#BBF7D0] px-6 py-4 flex items-center justify-between gap-3">
                  <h3 className="font-serif text-[22px] font-semibold text-[#0F1D36]">
                    Built Specifically For
                  </h3>
                  <span className="font-mono text-[11.5px] font-semibold text-emerald-800">
                    STRONG FIT
                  </span>
                </div>
                <ul className="p-6 space-y-3.5 text-[14px] leading-relaxed text-[#334155]">
                  {[
                    {
                      lead: 'Just laid off on H-1B, H-1B1, L-1, O-1, TN, or E-1/E-2/E-3:',
                      body: 'Need an immediate Day-0-to-60 execution plan without doomscrolling.',
                    },
                    {
                      lead: 'Sense reorgs, PIPs, or freezes coming:',
                      body: 'Want a confidential Plan B ready before corporate laptop access is ever cut.',
                    },
                    {
                      lead: 'Spouses & households (H-4, L-2, O-3, TD):',
                      body: 'Coordinating dependent timelines, EAD stop-work triggers, and 60-day cash runway.',
                    },
                    {
                      lead: 'Booking a licensed US immigration attorney:',
                      body: 'Want to arrive organized enough to get 3x value from every billable minute.',
                    },
                  ].map((item) => (
                    <li key={item.lead} className="flex items-start gap-3">
                      <Check
                        aria-hidden="true"
                        className="w-4 h-4 text-[#D9822B] shrink-0 mt-1"
                        strokeWidth={2.5}
                      />
                      <span>
                        <strong className="font-semibold text-[#0F1D36]">{item.lead}</strong>{' '}
                        {item.body}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </SlideIn>

            {/* Not Built For */}
            <SlideIn direction="right" distance={14} delay={0.08} className="h-full">
              <div className="h-full bg-white border border-[#E2E8F0] rounded-lg overflow-hidden">
                <div className="bg-[#FEF2F2] border-b border-[#FECACA] px-6 py-4 flex items-center justify-between gap-3">
                  <h3 className="font-serif text-[22px] font-semibold text-[#0F1D36]">
                    Not Built For (Save Your $49)
                  </h3>
                  <span className="font-mono text-[11.5px] font-semibold text-[#B91C1C]">
                    OUT OF SCOPE
                  </span>
                </div>
                <ul className="p-6 space-y-3.5 text-[14px] leading-relaxed text-[#334155]">
                  {[
                    {
                      lead: 'F-1 OPT or STEM OPT students:',
                      body: 'OPT follows separate 90/150 unemployment-day accumulation and SEVIS/DSO rules outside 8 CFR 214.1(l)(2).',
                    },
                    {
                      lead: 'Looking for legal representation or guaranteed outcomes:',
                      body: 'This is an educational execution organizer built to pair with licensed counsel—not a law firm.',
                    },
                    {
                      lead: 'Already past your grace period or out of status:',
                      body: 'Do not buy a workbook first—call an independent immigration attorney today.',
                    },
                  ].map((item) => (
                    <li key={item.lead} className="flex items-start gap-3">
                      <X aria-hidden="true" className="w-4 h-4 text-[#B91C1C] shrink-0 mt-1" />
                      <span>
                        <strong className="font-semibold text-[#0F1D36]">{item.lead}</strong>{' '}
                        {item.body}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </SlideIn>
          </div>
        </div>
      </section>

      {/* Global Talent Perspectives */}
      <GlobalTalentPerspectives />

      {/* Section 10: Pricing & Irresistible Risk-Reversal Offer Card */}
      <section
        id="pricing"
        className="py-16 sm:py-24 bg-[#FAFBFD] border-b border-[#E2E8F0] scroll-mt-20 overflow-x-clip"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <SlideIn direction="up" distance={16} className="text-center max-w-2xl mx-auto mb-10">
            <p className="text-[12px] font-semibold tracking-[0.06em] uppercase text-[#D9822B] mb-2.5">
              Single Complete Edition · No Subscriptions
            </p>
            <h2 className="font-serif text-[32px] sm:text-[42px] font-semibold tracking-[-0.02em] leading-[1.12] text-[#0F1D36]">
              Get the complete Plan B System in the next 2 minutes.
            </h2>
          </SlideIn>

          <SlideIn direction="up" distance={18} delay={0.06}>
            <div className="bg-white border-2 border-[#0F1D36] rounded-lg shadow-[0_20px_50px_-24px_rgba(15,29,54,0.22)] overflow-hidden">
            {/* Top Navy Header Strip */}
            <div className="bg-[#0F1D36] px-6 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-3 text-white">
              <span className="font-mono text-[12px] font-semibold tracking-[0.05em] text-[#F5B062]">
                DECEMBER 2026 EDITION · INSTANT DOWNLOAD
              </span>
              <span className="font-mono text-[12px] text-slate-300">
                Rule facts verified Dec 7, 2026
              </span>
            </div>

            <div className="p-6 sm:p-10">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-7 border-b border-[#E2E8F0]">
                <div>
                  <h3 className="font-serif text-[26px] sm:text-[30px] font-semibold text-[#0F1D36]">
                    The Work-Visa Layoff Plan B System
                  </h3>
                  <p className="text-[14.5px] text-[#64748B] mt-1">
                    One-time payment. No subscription. 100% private local files.
                  </p>
                </div>

                <div className="flex items-baseline gap-2.5 shrink-0 font-mono tabular-nums">
                  <span className="text-[44px] sm:text-[48px] font-semibold leading-none text-[#0F1D36]">
                    $49
                  </span>
                  <div className="flex flex-col">
                    <span className="text-[16px] text-[#94A3B8] line-through">$199</span>
                    <span className="text-[11px] font-sans font-semibold text-[#D9822B]">
                      Launch Price
                    </span>
                  </div>
                </div>
              </div>

              {/* Complete Deliverables Checklist */}
              <div className="py-7 space-y-3.5">
                <p className="text-[12px] font-mono font-semibold uppercase tracking-[0.05em] text-[#64748B]">
                  Included in Your Instant Download Bundle
                </p>
                <ul className="space-y-3 text-[14.5px] text-[#334155]">
                  {[
                    {
                      lead: 'File 01 · The 30-Page Layoff Plan B Guide (PDF):',
                      body: 'Quick Start, Chapters 1–9, 4 Verified Appendices & Amber VERIFY boxes.',
                    },
                    {
                      lead: 'File 02 · The 60-Day Command Center (.xlsx & Google Sheets):',
                      body: 'All 8 automated tabs (Start Here, Clock, Tasks, Doc Vault, Sponsor Hunt, Runway, Attorney Prep, Rule Watch).',
                    },
                    {
                      lead: 'File 03 · The Bonus Pack (PDF):',
                      body: 'Copy-paste HR, Recruiter, Referral & Landlord Scripts + 30-Minute Readiness Audit (30-point diagnostic + 7-day prep plan).',
                    },
                    {
                      lead: 'Free Rule Watch Revision Update:',
                      body: 'Automatic email notification & updated edition download if DHS publishes a final rule on Docket USCIS-2026-0364.',
                    },
                  ].map((item) => (
                    <li key={item.lead} className="flex items-start gap-3 leading-snug">
                      <Check
                        aria-hidden="true"
                        className="w-4 h-4 text-[#D9822B] shrink-0 mt-1"
                        strokeWidth={2.5}
                      />
                      <span>
                        <strong className="font-semibold text-[#0F1D36]">{item.lead}</strong>{' '}
                        {item.body}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Strict 7-Day Download-Failure Refund Policy */}
              <div className="bg-[#FEF7ED] border border-[#F3D2B3] rounded-md p-5 mb-7 flex items-start gap-3.5">
                <ShieldCheck
                  aria-hidden="true"
                  className="w-5 h-5 text-[#9A5311] shrink-0 mt-0.5"
                />
                <div className="space-y-1">
                  <p className="text-[14px] font-semibold text-[#0F1D36]">
                    Strict 7-Day Refund Policy (Verified Download Failures Only)
                  </p>
                  <p className="text-[13.5px] leading-relaxed text-[#334155]">
                    Because all three digital files are delivered instantaneously upon purchase, all
                    sales are final. Refunds will{' '}
                    <strong className="font-semibold text-[#0F1D36]">ONLY</strong> be issued within
                    7 days of purchase in the case of a verified download or file-delivery failure
                    that cannot be resolved.
                  </p>
                </div>
              </div>

              {/* Primary PayPal Hosted Checkout Button */}
              <div className="bg-[#FAFBFD] border border-[#E2E8F0] rounded-lg p-5 sm:p-7">
                <div className="max-w-[460px] mx-auto">
                  <PayPalHostedButton containerId="paypal-container-VAFXKYK73HAA2" />
                </div>
              </div>

              <p className="mt-4 text-center text-[12.5px] text-[#64748B]">
                Instant ZIP / PDF + .xlsx Download · Works in Excel, Google Sheets &amp; Apple
                Numbers · Secure PayPal Checkout
              </p>
            </div>
          </div>
          </SlideIn>
        </div>
      </section>
    </>
  );
}
