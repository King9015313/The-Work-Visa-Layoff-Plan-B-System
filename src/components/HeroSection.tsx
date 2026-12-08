import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  AlertTriangle,
  ArrowDown,
  ArrowRight,
  Check,
  Clock,
  Info,
  RotateCcw,
} from 'lucide-react';
import {
  calculateTwoScenarioClock,
  DEFAULT_LAST_DAY_ISO,
  formatShortDate,
  VERIFIED_REFERENCE_DATE_ISO,
} from '../utils/visaClock';
import { EASE_OUT_EXEC, StaggerGroup, StaggerItem } from './MotionPrimitives';

interface HeroSectionProps {
  onOpenCheckout: () => void;
}

export function HeroSection({ onOpenCheckout }: HeroSectionProps) {
  const [lastDayIso, setLastDayIso] = useState<string>(DEFAULT_LAST_DAY_ISO);
  const [i94ExpiryIso, setI94ExpiryIso] = useState<string>('');

  const calc = calculateTwoScenarioClock(
    lastDayIso,
    i94ExpiryIso,
    VERIFIED_REFERENCE_DATE_ISO,
  );

  const applyPreset = (newLastDay: string, newI94: string = '') => {
    setLastDayIso(newLastDay);
    setI94ExpiryIso(newI94);
  };

  return (
    <section
      id="top"
      className="relative architectural-grid border-b border-[#E2E8F0] overflow-x-clip"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 pb-14 lg:pt-10 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: High-Scannability Clarity for Stressed Visitors */}
          <StaggerGroup
            immediate
            staggerDelay={0.07}
            className="lg:col-span-6 xl:col-span-6 space-y-4"
          >
            {/* Clean editorial kicker */}
            <StaggerItem distance={10}>
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[12px] font-semibold tracking-[0.05em] text-[#D9822B]">
                <span>FOR H-1B, H-1B1, L-1, O-1, TN &amp; E-1/E-2/E-3 VISA HOLDERS</span>
                <span className="hidden sm:inline text-slate-300" aria-hidden="true">
                  ·
                </span>
                <span className="font-mono text-[#64748B] font-medium tracking-normal">
                  Dec 2026 Edition
                </span>
              </div>
            </StaggerItem>

            <StaggerItem distance={12}>
              <h1 className="font-serif text-[34px] sm:text-[40px] lg:text-[44px] xl:text-[46px] font-semibold tracking-[-0.02em] leading-[1.08] text-[#0F1D36]">
                Turn a 60-day visa clock into a calm, day-by-day plan—in 10 minutes.
              </h1>
            </StaggerItem>

            <StaggerItem distance={12}>
              <p className="text-[15.5px] sm:text-[16.5px] leading-[1.55] text-[#334155] max-w-[56ch]">
                When a layoff hits on a work visa, laptop access vanishes in hours and panic makes
                people sign bad agreements or waste $400/hr attorney calls.
              </p>
            </StaggerItem>

            {/* Prominent Scannable Value Bullets (3-second grasp of system value) */}
            <StaggerItem distance={12}>
              <ul className="space-y-2 text-[14px] leading-snug text-[#0F1D36]">
                {[
                  {
                    lead: '30-Page Plan B Playbook (PDF):',
                    detail: 'Step-by-step Day 0–60 plan for both the 60-day rule and the DHS proposal.',
                  },
                  {
                    lead: '8-Tab Automated Command Center:',
                    detail: 'Enter 2 dates once to auto-date 55+ tasks, filing buffers, and cash runway.',
                  },
                  {
                    lead: 'Copy-Paste Scripts + 30-Min Audit:',
                    detail: 'Word-for-word HR, recruiter, and landlord templates + pre-layoff diagnostic.',
                  },
                ].map((item) => (
                  <li key={item.lead} className="flex items-start gap-2.5">
                    <Check
                      aria-hidden="true"
                      className="w-4 h-4 text-[#D9822B] shrink-0 mt-0.5"
                      strokeWidth={2.75}
                    />
                    <span>
                      <strong className="font-semibold text-[#0F1D36]">{item.lead}</strong>{' '}
                      <span className="text-[#334155]">{item.detail}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </StaggerItem>

            {/* Primary CTA + Secondary Ghost Link */}
            <StaggerItem distance={12}>
              <div className="pt-0.5 space-y-2">
                <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                  <button
                    type="button"
                    onClick={onOpenCheckout}
                    className="btn-sheen group inline-flex items-center justify-center gap-2.5 bg-[#0F1D36] hover:bg-[#182C4E] text-white text-[15px] font-semibold px-6 py-3.5 rounded-md whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9822B]"
                  >
                    <span>Get the Complete System — $49</span>
                    <ArrowRight
                      aria-hidden="true"
                      className="w-4 h-4 text-[#F5B062] transition-transform duration-200 group-hover:translate-x-0.5"
                    />
                  </button>

                  <a
                    href="#live-clock-demo"
                    className="btn-tactile group inline-flex items-center justify-center gap-1.5 text-[14px] font-semibold text-[#0F1D36] hover:text-[#D9822B] hover:bg-[#0F1D36]/[0.04] rounded-md px-3.5 py-3 whitespace-nowrap"
                  >
                    <span>Test the 2-Scenario Clock</span>
                    <ArrowDown
                      aria-hidden="true"
                      className="w-4 h-4 transition-transform duration-200 group-hover:translate-y-0.5"
                    />
                  </a>
                </div>

                <p className="text-[12.5px] text-[#64748B]">
                  Launch price ($199 regular) · One-time payment · Instant Excel/Sheets &amp; PDF
                  download · 100% private local files
                </p>
              </div>
            </StaggerItem>

            {/* Key Takeaway Callout Box (Regulatory Truth + Educational Positioning) */}
            <StaggerItem distance={12}>
              <div className="bg-[#FEF7ED] border border-[#F3D2B3] rounded-md p-3.5 flex items-start gap-3">
                <Info aria-hidden="true" className="w-4 h-4 text-[#D9822B] shrink-0 mt-0.5" />
                <div className="text-[13px] leading-snug text-[#334155] space-y-1">
                  <p className="font-semibold text-[#9A5311]">
                    Key Rule Takeaway (Verified Dec 7, 2026)
                  </p>
                  <p>
                    The 60-day discretionary grace period remains active today, while{' '}
                    <span className="font-mono text-[#0F1D36] font-medium">USCIS-2026-0364</span>{' '}
                    proposes eliminating it. Educational organizer (not legal advice) built for both
                    scenarios.
                  </p>
                </div>
              </div>
            </StaggerItem>
          </StaggerGroup>

          {/* Right Column: Live Interactive Two-Scenario Clock Widget */}
          <motion.div
            id="live-clock-demo"
            initial={{ opacity: 0, x: 16, y: 8 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14, ease: EASE_OUT_EXEC }}
            className="lg:col-span-6 xl:col-span-6 scroll-mt-24"
          >
            <div className="bg-white border border-[#CBD5E1] rounded-lg shadow-[0_14px_38px_-14px_rgba(15,29,54,0.14)] overflow-hidden">
              {/* Spreadsheet-style Header Chrome */}
              <div className="bg-[#0F1D36] px-5 py-3.5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 min-w-0">
                  <Clock aria-hidden="true" className="w-4 h-4 text-[#D9822B] shrink-0" />
                  <h2 className="font-sans text-[14px] font-semibold text-white truncate">
                    Preview Your Two-Scenario Clock
                  </h2>
                </div>
                <span className="font-mono text-[11px] text-slate-300 whitespace-nowrap shrink-0">
                  Tab 2: Clock
                </span>
              </div>

              <div className="p-5 sm:p-6 space-y-5">
                {/* Quick Sample Presets */}
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#E2E8F0]">
                  <span className="text-[12px] font-medium text-[#64748B]">
                    Try a scenario (as of Dec 7, 2026):
                  </span>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => applyPreset('2026-12-17', '')}
                      className={`btn-tactile px-2.5 py-1 text-[11.5px] font-medium rounded border cursor-pointer whitespace-nowrap ${
                        lastDayIso === '2026-12-17' && !i94ExpiryIso
                          ? 'bg-[#0F1D36] text-white border-[#0F1D36] shadow-xs'
                          : 'bg-[#FAFBFD] text-[#334155] border-[#CBD5E1] hover:border-[#0F1D36] hover:bg-white hover:text-[#0F1D36]'
                      }`}
                    >
                      10d Notice
                    </button>
                    <button
                      type="button"
                      onClick={() => applyPreset('2026-11-17', '')}
                      className={`btn-tactile px-2.5 py-1 text-[11.5px] font-medium rounded border cursor-pointer whitespace-nowrap ${
                        lastDayIso === '2026-11-17' && !i94ExpiryIso
                          ? 'bg-[#0F1D36] text-white border-[#0F1D36] shadow-xs'
                          : 'bg-[#FAFBFD] text-[#334155] border-[#CBD5E1] hover:border-[#0F1D36] hover:bg-white hover:text-[#0F1D36]'
                      }`}
                    >
                      Laid Off 20d Ago
                    </button>
                    <button
                      type="button"
                      onClick={() => applyPreset('2026-12-17', '2027-01-25')}
                      className={`btn-tactile px-2.5 py-1 text-[11.5px] font-medium rounded border cursor-pointer whitespace-nowrap ${
                        i94ExpiryIso === '2027-01-25'
                          ? 'bg-[#B91C1C] text-white border-[#B91C1C] shadow-xs'
                          : 'bg-[#FEF2F2] text-[#B91C1C] border-[#FECACA] hover:border-[#B91C1C] hover:bg-[#FEE2E2]'
                      }`}
                    >
                      Test I-94 Cap
                    </button>
                  </div>
                </div>

                {/* Yellow Input Cells (Directly mirroring Excel Command Center) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="clock-last-day"
                      className="block text-[12px] font-semibold text-[#0F1D36] mb-1.5"
                    >
                      Official Last Day of Employment
                    </label>
                    <input
                      id="clock-last-day"
                      type="date"
                      value={lastDayIso}
                      onChange={(e) => setLastDayIso(e.target.value)}
                      className="w-full font-mono tabular-nums text-[13.5px] font-medium bg-[#FEF9C3] border border-[#EAB308]/60 focus:border-[#0F1D36] focus:outline-none rounded-md px-3 py-2.5 text-[#0F1D36]"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label
                        htmlFor="clock-i94-expiry"
                        className="block text-[12px] font-semibold text-[#0F1D36]"
                      >
                        I-94 Expiry Date <span className="font-normal text-[#64748B]">(Optional)</span>
                      </label>
                      {i94ExpiryIso && (
                        <button
                          type="button"
                          onClick={() => setI94ExpiryIso('')}
                          className="btn-tactile inline-flex items-center gap-1 text-[11px] font-medium text-[#64748B] hover:text-[#0F1D36] rounded px-1 py-0.5 cursor-pointer"
                        >
                          <RotateCcw aria-hidden="true" className="w-3 h-3" />
                          <span>Clear</span>
                        </button>
                      )}
                    </div>
                    <input
                      id="clock-i94-expiry"
                      type="date"
                      value={i94ExpiryIso}
                      onChange={(e) => setI94ExpiryIso(e.target.value)}
                      aria-label="Optional I-94 Expiry Date"
                      className="w-full font-mono tabular-nums text-[13.5px] font-medium bg-[#FEF9C3]/65 border border-[#CBD5E1] focus:border-[#0F1D36] focus:outline-none rounded-md px-3 py-2.5 text-[#0F1D36]"
                    />
                  </div>
                </div>

                {/* Live Two-Scenario Calculated Output */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${calc.scenarioADeadlineIso}-${calc.scenarioBDeadlineIso}-${calc.isI94Capped}`}
                    initial={{ opacity: 0.65, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0.65, y: -4 }}
                    transition={{ duration: 0.18, ease: EASE_OUT_EXEC }}
                    className="grid grid-cols-1 sm:grid-cols-2 gap-3.5"
                    data-testid="clock-results"
                  >
                    {/* Scenario A Card */}
                    <div
                      className={`rounded-md border p-4 space-y-3 ${
                        calc.isI94Capped || calc.statusLevel === 'critical'
                          ? 'bg-[#FEF2F2] border-[#FCA5A5]'
                          : 'bg-[#FAFBFD] border-[#CBD5E1]'
                      }`}
                    >
                      <div>
                        <p className="text-[11px] font-mono font-semibold uppercase tracking-[0.04em] text-[#0F1D36]">
                          Scenario A · Current Rule
                        </p>
                        <p className="text-[11.5px] text-[#64748B]">
                          Up-to-60-day discretionary grace
                        </p>
                      </div>

                      <div>
                        <p className="text-[11px] font-medium text-[#64748B]">
                          Planning Deadline {calc.isI94Capped ? '(I-94 Capped)' : '(+60 Days)'}
                        </p>
                        <p
                          data-testid="scenario-a-deadline"
                          className={`font-mono tabular-nums text-[22px] font-semibold tracking-tight whitespace-nowrap ${
                            calc.isI94Capped ? 'text-[#B91C1C]' : 'text-[#0F1D36]'
                          }`}
                        >
                          {calc.isValid ? formatShortDate(calc.scenarioADeadlineIso) : '—'}
                        </p>
                      </div>

                      <div className="pt-2.5 border-t border-[#E2E8F0] space-y-1.5 text-[12px]">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[#334155] font-medium whitespace-nowrap">
                            Offer Needed (-30d):
                          </span>
                          <span
                            data-testid="offer-needed-by"
                            className="font-mono tabular-nums font-semibold text-[#D9822B] whitespace-nowrap shrink-0"
                          >
                            {calc.isValid ? formatShortDate(calc.offerNeededByIso) : '—'}
                          </span>
                        </div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[#64748B] whitespace-nowrap">Safety Buffer (-10d):</span>
                          <span className="font-mono tabular-nums text-[#334155] whitespace-nowrap shrink-0">
                            {calc.isValid ? formatShortDate(calc.safetyBufferDateIso) : '—'}
                          </span>
                        </div>
                      </div>

                      <div className="pt-1 flex items-start gap-1.5 text-[11.5px] font-medium">
                        {calc.isI94Capped ? (
                          <>
                            <AlertTriangle
                              aria-hidden="true"
                              className="w-3.5 h-3.5 text-[#B91C1C] shrink-0 mt-0.5"
                            />
                            <span className="text-[#B91C1C]">
                              I-94 Override Active: {calc.scenarioADaysFromLastDay}d max window
                            </span>
                          </>
                        ) : (
                          <span
                            className={
                              calc.statusLevel === 'urgent' || calc.statusLevel === 'critical'
                                ? 'text-[#B91C1C]'
                                : 'text-[#0F1D36]'
                            }
                          >
                            Status: {calc.statusLabel}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Scenario B Card */}
                    <div className="rounded-md border border-[#F3D2B3] bg-[#FFFBF5] p-4 space-y-3">
                      <div>
                        <p className="text-[11px] font-mono font-semibold uppercase tracking-[0.04em] text-[#9A5311]">
                          Scenario B · DHS Proposal
                        </p>
                        <p className="text-[11.5px] text-[#64748B]">
                          If Docket USCIS-2026-0364 takes effect
                        </p>
                      </div>

                      <div>
                        <p className="text-[11px] font-medium text-[#64748B]">
                          Planning Deadline (Day 0 Cutoff)
                        </p>
                        <p
                          data-testid="scenario-b-deadline"
                          className="font-mono tabular-nums text-[22px] font-semibold tracking-tight text-[#0F1D36]"
                        >
                          {calc.isValid ? formatShortDate(calc.scenarioBDeadlineIso) : '—'}
                        </p>
                      </div>

                      <div className="pt-2.5 border-t border-[#F3D2B3]/70 space-y-1.5 text-[12px]">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[#334155]">Grace Period Buffer:</span>
                          <span className="font-mono tabular-nums font-semibold text-[#B91C1C]">
                            0 days
                          </span>
                        </div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[#64748B]">Relative to Dec 7:</span>
                          <span className="font-mono tabular-nums text-[#334155]">
                            {calc.isValid
                              ? calc.scenarioBDaysFromReference >= 0
                                ? `+${calc.scenarioBDaysFromReference}d`
                                : `${calc.scenarioBDaysFromReference}d`
                              : '—'}
                          </span>
                        </div>
                      </div>

                      <p className="pt-1 text-[11.5px] font-medium text-[#9A5311]">
                        {calc.scenarioBStatusLabel}. Pre-layoff prep is essential.
                      </p>
                    </div>
                  </motion.div>
                </AnimatePresence>

                <p className="text-[11.5px] leading-relaxed text-[#64748B]">
                  Educational estimate only. Always verify your exact termination date, I-94
                  expiration, and filing cutoff with a licensed US immigration attorney.
                </p>
              </div>

              {/* Amber Footer inside Widget */}
              <div className="bg-[#FEF7ED] border-t border-[#F3D2B3] px-5 py-3 flex items-center justify-between gap-3">
                <p className="text-[12.5px] font-medium text-[#9A5311]">
                  This is 1 of 8 automated tabs inside the 60-Day Command Center.
                </p>
                <a
                  href="#command-center"
                  className="text-[12px] font-semibold text-[#0F1D36] hover:text-[#D9822B] whitespace-nowrap shrink-0 underline underline-offset-4"
                >
                  Inspect all 8 tabs →
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
