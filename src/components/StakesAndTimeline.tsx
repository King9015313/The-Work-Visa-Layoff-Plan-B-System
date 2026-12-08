import { motion } from 'motion/react';
import { AlertCircle, ArrowRight, Clock, FileWarning, Scale, Zap } from 'lucide-react';
import { EASE_OUT_EXEC, SCROLL_VIEWPORT, SlideIn, StaggerGroup, StaggerItem } from './MotionPrimitives';

const PAIN_POINTS = [
  {
    window: 'Hour 1–4 · Access Cut',
    title: 'Your corporate laptop locks before you save your records.',
    bullets: [
      { lead: 'What happens:', text: 'IT disables Okta and MDM locks your machine within hours of notice.' },
      { lead: 'What you lose:', text: 'I-797 approvals, certified LCA, pay stubs, and written separation dates.' },
    ],
    calloutBg: 'bg-[#FEF2F2] border-[#FECACA]',
    calloutText: 'text-[#B91C1C]',
    metric: '5–12 days lost',
    metricNote: 'chasing ex-HR for basic immigration copies',
    icon: FileWarning,
  },
  {
    window: 'Day 1–14 · The $400/hr Blind Consult',
    title: 'Company immigration counsel represents your employer—not you.',
    bullets: [
      { lead: 'What happens:', text: 'Unprepared calls burn 35 minutes reciting dates and hunting receipts.' },
      { lead: 'What gets missed:', text: 'H-4 EAD stop-work triggers, I-140 retention, and B-2 bridge risks.' },
    ],
    calloutBg: 'bg-[#FEF7ED] border-[#F3D2B3]',
    calloutText: 'text-[#9A5311]',
    metric: '$300–$500/hr',
    metricNote: 'wasted on intake instead of legal strategy',
    icon: Scale,
  },
  {
    window: 'December 2026 · Regulatory Overhang',
    title: 'Waiting until Day 20 is already too late to file cleanly.',
    bullets: [
      { lead: 'Filing reality:', text: 'DOL LCA takes 7–10 business days plus petition prep before USCIS receipt.' },
      { lead: '2026 rule watch:', text: 'DHS Docket USCIS-2026-0364 proposes removing the 60-day grace period.' },
    ],
    calloutBg: 'bg-[#F1F5F9] border-[#CBD5E1]',
    calloutText: 'text-[#0F1D36]',
    metric: '30-day buffer',
    metricNote: 'needed for LCA + clean transfer receipt',
    icon: Clock,
  },
];

const QUICK_START_STEPS = [
  { num: '01', verb: 'Save', text: 'the 19-doc vault to personal storage before IT offboarding' },
  { num: '02', verb: 'Verify', text: 'written last day of employment vs. final payroll date' },
  { num: '03', verb: 'Pull', text: 'live CBP I-94 record and check for early truncation' },
  { num: '04', verb: 'Enter', text: '2 dates in Command Center to auto-date all 55+ tasks' },
  { num: '05', verb: 'Pause', text: 'signing severance until counsel confirms status impact' },
  { num: '06', verb: 'Book', text: 'independent counsel with your 1-page fact sheet ready' },
  { num: '07', verb: 'Launch', text: 'all three execution tracks simultaneously on Day 1' },
];

const PARALLEL_TRACKS = [
  {
    track: 'Track 01',
    name: 'Sponsor Hunt Sprint',
    timing: 'Days 1–30',
    goal: 'Signed offer by Day 30 so LCA + petition file inside your safety buffer',
    items: [
      { lead: 'Tier A focus:', text: 'Target employers with active recent visa transfer approvals.' },
      { lead: 'Weekly quotas:', text: 'Run outreach sprints using copy-paste recruiter & referral scripts.' },
      { lead: 'Call 1 filter:', text: 'Verify sponsorship & counsel speed on the very first screen.' },
    ],
  },
  {
    track: 'Track 02',
    name: '60-Day Money Runway',
    timing: 'Days 1–10 Setup',
    goal: 'Exact cash horizon after attorney retainers, moving reserves, and healthcare',
    items: [
      { lead: 'True cash pool:', text: 'Subtract fixed legal & moving shocks from cash + net severance.' },
      { lead: 'Health bridge:', text: 'Compare COBRA 60-day retroactive window vs. ACA Special Enrollment.' },
      { lead: 'Fixed bills:', text: 'Prep lease-break or lender hardship letters before rent cycle hits.' },
    ],
  },
  {
    track: 'Track 03',
    name: 'Status & Attorney Prep',
    timing: 'Days 1–7 Priority',
    goal: 'Clear primary path + legal backup bridge validated by licensed counsel',
    items: [
      { lead: 'Top 10 prompts:', text: 'Bring prioritized questions from the 25-question Attorney Toolkit.' },
      { lead: '4-Path backup:', text: 'Map Transfer alongside Dependent bridge, COS bridge, or clean exit.' },
      { lead: 'Rule Watch:', text: 'Monitor DHS Docket USCIS-2026-0364 in case Scenario B triggers.' },
    ],
  },
];

export function StakesAndTimeline() {
  return (
    <>
      {/* Section 3: The Stakes & Psychological Mirror */}
      <section className="py-16 sm:py-22 bg-white border-b border-[#E2E8F0] overflow-x-clip">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <SlideIn direction="up" distance={16} className="max-w-3xl mb-10">
            <p className="text-[12px] font-semibold tracking-[0.06em] uppercase text-[#D9822B] mb-2.5">
              The Reality on a Work Visa
            </p>
            <h2 className="font-serif text-[30px] sm:text-[38px] font-semibold tracking-[-0.015em] leading-[1.15] text-[#0F1D36]">
              Why normal US layoff advice breaks down for visa holders.
            </h2>
            <p className="mt-3 text-[16px] leading-[1.6] text-[#334155]">
              Standard career advice says &ldquo;take two weeks to decompress.&rdquo; On an H-1B,
              L-1, O-1, TN, or E-visa, three time traps punish delay immediately:
            </p>
          </SlideIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PAIN_POINTS.map((point, index) => {
              const Icon = point.icon;
              return (
                <motion.article
                  key={point.window}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={SCROLL_VIEWPORT}
                  transition={{ duration: 0.48, delay: index * 0.07, ease: EASE_OUT_EXEC }}
                  className="group bg-[#FAFBFD] border border-[#E2E8F0] hover:border-[#0F1D36] rounded-lg p-6 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_-16px_rgba(15,29,54,0.22)]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3.5">
                      <span className="font-mono text-[11.5px] font-semibold text-[#64748B]">
                        {point.window}
                      </span>
                      <Icon
                        aria-hidden="true"
                        className="w-4 h-4 text-[#D9822B] shrink-0"
                      />
                    </div>
                    <h3 className="text-[18px] font-semibold leading-[1.3] text-[#0F1D36] mb-4">
                      {point.title}
                    </h3>

                    <ul className="space-y-2.5 text-[14px] leading-snug text-[#334155]">
                      {point.bullets.map((b) => (
                        <li key={b.lead} className="flex items-start gap-2">
                          <span
                            aria-hidden="true"
                            className="w-1.5 h-1.5 rounded-full bg-[#D9822B] shrink-0 mt-2"
                          />
                          <span>
                            <strong className="font-semibold text-[#0F1D36]">{b.lead}</strong>{' '}
                            {b.text}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Colored Key Impact Callout inside card */}
                  <div
                    className={`mt-5 rounded-md border px-3.5 py-2.5 flex items-baseline justify-between gap-2 ${point.calloutBg}`}
                  >
                    <span
                      className={`font-mono tabular-nums text-[14px] font-semibold whitespace-nowrap ${point.calloutText}`}
                    >
                      {point.metric}
                    </span>
                    <span className="text-[12px] text-[#334155] text-right leading-tight">
                      {point.metricNote}
                    </span>
                  </div>
                </motion.article>
              );
            })}
          </div>

          {/* Section 3 Key Takeaway Callout Banner */}
          <SlideIn direction="up" distance={16} delay={0.1}>
            <div className="mt-8 bg-[#FEF2F2] border border-[#FECACA] rounded-lg p-5 flex flex-col sm:flex-row sm:items-center gap-3.5">
              <div className="flex items-center gap-2 shrink-0 text-[#B91C1C]">
                <AlertCircle aria-hidden="true" className="w-5 h-5 shrink-0" />
                <span className="font-mono text-[12px] font-semibold uppercase tracking-[0.04em]">
                  Core Takeaway
                </span>
              </div>
              <p className="text-[14.5px] leading-snug text-[#0F1D36]">
                <strong className="font-semibold">You do not have 60 days to find a job.</strong>{' '}
                Once you account for a 30-day LCA + petition filing buffer—or an earlier I-94
                date—your real offer cutoff arrives fast. Structure beats panic on Day 0.
              </p>
            </div>
          </SlideIn>
        </div>
      </section>

      {/* Section 4: The "First 10 Minutes" Visual Timeline & Parallel-Track Methodology */}
      <section className="py-16 sm:py-22 bg-[#FAFBFD] border-b border-[#E2E8F0] overflow-x-clip">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left: 7-Step Quick Start ("Your First 10 Minutes") */}
            <div className="lg:col-span-5 space-y-5">
              <SlideIn direction="up" distance={16}>
                <p className="text-[12px] font-semibold tracking-[0.06em] uppercase text-[#D9822B] mb-2.5">
                  Cognitive Load Relief
                </p>
                <h2 className="font-serif text-[30px] sm:text-[36px] font-semibold tracking-[-0.015em] leading-[1.15] text-[#0F1D36]">
                  Your First 10 Minutes—then three parallel tracks.
                </h2>
                <p className="mt-3 text-[15px] leading-[1.6] text-[#334155]">
                  Instead of reading 50 forum threads, follow one ordered triage sheet in your first
                  10 minutes.
                </p>
              </SlideIn>

              <SlideIn direction="left" distance={14} delay={0.06}>
                <div className="bg-white border border-[#E2E8F0] rounded-lg p-5 sm:p-6">
                  <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-[#E2E8F0]">
                    <span className="text-[13.5px] font-semibold text-[#0F1D36]">
                      Quick Start Sequence (Pages 2–3)
                    </span>
                    <span className="font-mono text-[11.5px] text-[#D9822B] font-semibold">
                      7 Steps · 10 Min
                    </span>
                  </div>

                  <ol className="space-y-3">
                    {QUICK_START_STEPS.map((step) => (
                      <li key={step.num} className="flex items-start gap-3 text-[13.5px] leading-snug">
                        <span className="font-mono tabular-nums text-[12px] font-semibold text-[#D9822B] pt-0.5 shrink-0">
                          {step.num}
                        </span>
                        <span className="text-[#334155]">
                          <strong className="font-semibold text-[#0F1D36]">{step.verb}</strong>{' '}
                          {step.text}
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>
              </SlideIn>

              {/* Amber Key Takeaway Callout */}
              <SlideIn direction="up" distance={14} delay={0.12}>
                <div className="bg-[#FEF7ED] border border-[#F3D2B3] rounded-lg p-4 flex items-start gap-3">
                  <Zap aria-hidden="true" className="w-4 h-4 text-[#D9822B] shrink-0 mt-0.5" />
                  <p className="text-[13px] leading-snug text-[#334155]">
                    <strong className="font-semibold text-[#9A5311]">Why Parallel Tracks Matter:</strong>{' '}
                    Handling status first, finances second, and job search third wastes 20+ days.
                    Running all three tracks simultaneously protects your Day-30 offer window.
                  </p>
                </div>
              </SlideIn>
            </div>

            {/* Right: Day 0 to Day 60 Parallel-Track Visual */}
            <div className="lg:col-span-7 space-y-5">
              {/* Timeline Axis Header */}
              <SlideIn direction="right" distance={14} delay={0.05}>
                <div className="bg-[#0F1D36] text-white rounded-lg p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="text-[13px] font-semibold">
                      Day 0 → Day 60 Parallel Execution Window
                    </span>
                    <span className="font-mono text-[11.5px] text-[#F5B062]">
                      Saves 20+ critical calendar days
                    </span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center font-mono tabular-nums text-[11px]">
                    <div className="bg-white/10 rounded py-2 px-1.5">
                      <div className="text-[#F5B062] font-semibold">Day 0</div>
                      <div className="text-slate-300 mt-0.5">Vault &amp; Clock</div>
                    </div>
                    <div className="bg-white/10 rounded py-2 px-1.5">
                      <div className="text-[#F5B062] font-semibold">Day 7</div>
                      <div className="text-slate-300 mt-0.5">Attorney Strategy</div>
                    </div>
                    <div className="bg-[#D9822B]/25 border border-[#D9822B]/50 rounded py-2 px-1.5">
                      <div className="text-[#F5B062] font-semibold">Day 30</div>
                      <div className="text-white mt-0.5">Offer &amp; LCA Start</div>
                    </div>
                    <div className="bg-white/10 rounded py-2 px-1.5">
                      <div className="text-[#F5B062] font-semibold">Day 50–60</div>
                      <div className="text-slate-300 mt-0.5">Petition Receipt</div>
                    </div>
                  </div>
                </div>
              </SlideIn>

              {/* 3 Parallel Tracks */}
              <StaggerGroup staggerDelay={0.08} className="space-y-4">
                {PARALLEL_TRACKS.map((t) => (
                  <StaggerItem key={t.track} direction="right" distance={14}>
                    <div className="bg-white border border-[#E2E8F0] hover:border-[#0F1D36]/40 rounded-lg p-5 transition-all duration-200 hover:-translate-y-0.5">
                      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1.5">
                        <div className="flex items-baseline gap-2.5">
                          <span className="font-mono text-[12px] font-semibold text-[#D9822B]">
                            {t.track}
                          </span>
                          <h3 className="text-[16px] font-semibold text-[#0F1D36]">{t.name}</h3>
                        </div>
                        <span className="font-mono text-[12px] font-medium text-[#64748B]">
                          {t.timing}
                        </span>
                      </div>

                      <p className="text-[13px] font-medium text-[#0F1D36] bg-[#FAFBFD] border border-[#E2E8F0] rounded px-3 py-2 mb-3">
                        <span className="text-[#64748B] font-normal">Target:</span> {t.goal}
                      </p>

                      <ul className="space-y-2">
                        {t.items.map((item) => (
                          <li
                            key={item.lead}
                            className="flex items-start gap-2 text-[13.5px] text-[#334155] leading-snug"
                          >
                            <ArrowRight
                              aria-hidden="true"
                              className="w-3.5 h-3.5 text-[#D9822B] shrink-0 mt-1"
                            />
                            <span>
                              <strong className="font-semibold text-[#0F1D36]">{item.lead}</strong>{' '}
                              {item.text}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerGroup>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
