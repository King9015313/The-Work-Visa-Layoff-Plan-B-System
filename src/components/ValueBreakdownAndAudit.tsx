import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight,
  BookOpen,
  Check,
  ChevronDown,
  ClipboardCheck,
  FileSpreadsheet,
  FileText,
  ShieldAlert,
} from 'lucide-react';
import {
  COMMAND_CENTER_TABS,
  MINI_AUDIT_QUESTIONS,
  PLAYBOOK_CHAPTERS,
} from '../data/productContent';
import { evaluateReadinessAudit } from '../utils/readinessAudit';
import { EASE_OUT_EXEC, SlideIn, StaggerGroup, StaggerItem } from './MotionPrimitives';

interface ValueBreakdownAndAuditProps {
  onOpenCheckout: () => void;
}

export function ValueBreakdownAndAudit({ onOpenCheckout }: ValueBreakdownAndAuditProps) {
  const [openChapterId, setOpenChapterId] = useState<string>('quick-start');
  const [checkedAuditIds, setCheckedAuditIds] = useState<string[]>([]);
  const [showcaseImgError, setShowcaseImgError] = useState(false);

  const auditResult = evaluateReadinessAudit(checkedAuditIds, MINI_AUDIT_QUESTIONS.length);

  const toggleAuditItem = (id: string) => {
    setCheckedAuditIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  return (
    <>
      {/* Section 6: Complete 3-Part Value Breakdown */}
      <section
        id="inside-the-system"
        className="py-16 sm:py-22 bg-[#FAFBFD] border-b border-[#E2E8F0] scroll-mt-20 overflow-x-clip"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <SlideIn direction="up" distance={16} className="max-w-3xl mb-8">
            <p className="text-[12px] font-semibold tracking-[0.06em] uppercase text-[#D9822B] mb-2.5">
              Three Instant-Download Files
            </p>
            <h2 className="font-serif text-[30px] sm:text-[38px] font-semibold tracking-[-0.015em] leading-[1.15] text-[#0F1D36]">
              Everything you receive the moment you download.
            </h2>
            <p className="mt-3 text-[16px] leading-[1.6] text-[#334155]">
              Zero fluff, zero drip courses, zero accounts. Three private files built for a
              high-stress evening.
            </p>
          </SlideIn>

          {/* Product Bundle Visual Showcase */}
          <SlideIn direction="up" distance={16} delay={0.04} className="mb-8">
            <figure className="bg-white border border-[#CBD5E1] rounded-lg shadow-[0_18px_44px_-22px_rgba(15,29,54,0.22)] overflow-hidden">
              <div className="relative w-full aspect-video bg-[#0F1D36] overflow-hidden">
                {!showcaseImgError ? (
                  <img
                    src="/assets/aistudio/IMG_20261208_071050_463fe67b.png"
                    alt="The Work-Visa Layoff Plan B System — December 2026 Edition showing the 30-Page Action Guide PDF, 60-Day Command Center in Excel and Google Sheets, and Bonus Pack with 30 Scripts and Readiness Audit"
                    referrerPolicy="no-referrer"
                    decoding="async"
                    onError={() => setShowcaseImgError(true)}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out hover:scale-[1.012]"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center text-white bg-gradient-to-br from-[#0F1D36] to-[#182C4E]">
                    <p className="font-mono text-[12px] tracking-[0.06em] uppercase text-[#F5B062]">
                      December 2026 Edition
                    </p>
                    <p className="font-serif text-[28px] sm:text-[34px] font-semibold mt-2">
                      The Work-Visa Layoff Plan B System
                    </p>
                    <p className="text-[14px] text-slate-300 mt-2 max-w-lg">
                      30-Page Action Guide (PDF) · 60-Day Command Center (Excel &amp; Google Sheets)
                      · Bonus Pack Scripts &amp; Readiness Audit
                    </p>
                  </div>
                )}
              </div>

              <figcaption className="px-5 sm:px-6 py-3.5 bg-white border-t border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[12.5px] text-[#334155]">
                  <span className="font-semibold text-[#0F1D36]">
                    Complete 3-File Digital Bundle
                  </span>
                  <span aria-hidden="true" className="text-slate-300">
                    ·
                  </span>
                  <span className="text-[#64748B]">
                    Instant PDF + .xlsx / Google Sheets Download
                  </span>
                  <span aria-hidden="true" className="hidden md:inline text-slate-300">
                    ·
                  </span>
                  <span className="hidden md:inline font-mono text-[12px] text-[#64748B]">
                    100% Private Local Files
                  </span>
                </div>

                <button
                  type="button"
                  onClick={onOpenCheckout}
                  className="btn-tactile group inline-flex items-center justify-center gap-1.5 text-[13px] font-semibold text-[#0F1D36] hover:text-[#D9822B] hover:bg-[#0F1D36]/[0.04] rounded-md px-3 py-1.5 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9822B]"
                >
                  <span>Get Instant Access — $49</span>
                  <ArrowRight
                    aria-hidden="true"
                    className="w-3.5 h-3.5 text-[#D9822B] transition-transform duration-200 group-hover:translate-x-0.5"
                  />
                </button>
              </figcaption>
            </figure>
          </SlideIn>

          {/* At-a-Glance 3-File Summary Strip */}
          <StaggerGroup staggerDelay={0.07} className="grid grid-cols-1 md:grid-cols-3 gap-3.5 mb-8">
            <StaggerItem distance={12}>
              <div className="bg-white border border-[#CBD5E1] rounded-lg px-4 py-3.5 flex items-start gap-3 h-full">
                <span className="font-mono text-[12px] font-semibold text-[#D9822B] shrink-0 mt-0.5">
                  01
                </span>
                <div>
                  <p className="text-[13.5px] font-semibold text-[#0F1D36]">
                    30-Page Plan B Guide (PDF)
                  </p>
                  <p className="text-[12.5px] text-[#64748B]">
                    10-Min Quick Start · 9 Chapters · 4 Appendices
                  </p>
                </div>
              </div>
            </StaggerItem>
            <StaggerItem distance={12}>
              <div className="bg-white border border-[#CBD5E1] rounded-lg px-4 py-3.5 flex items-start gap-3 h-full">
                <span className="font-mono text-[12px] font-semibold text-[#D9822B] shrink-0 mt-0.5">
                  02
                </span>
                <div>
                  <p className="text-[13.5px] font-semibold text-[#0F1D36]">
                    60-Day Command Center (.xlsx)
                  </p>
                  <p className="text-[12.5px] text-[#64748B]">
                    8 auto-calculated tabs · Excel &amp; Google Sheets
                  </p>
                </div>
              </div>
            </StaggerItem>
            <StaggerItem distance={12}>
              <div className="bg-white border border-[#CBD5E1] rounded-lg px-4 py-3.5 flex items-start gap-3 h-full">
                <span className="font-mono text-[12px] font-semibold text-[#D9822B] shrink-0 mt-0.5">
                  03
                </span>
                <div>
                  <p className="text-[13.5px] font-semibold text-[#0F1D36]">
                    Scripts + Readiness Audit (PDF)
                  </p>
                  <p className="text-[12.5px] text-[#64748B]">
                    Copy-paste scripts · 30-point audit &amp; 7-day prep
                  </p>
                </div>
              </div>
            </StaggerItem>
          </StaggerGroup>

          {/* 01. The 30-Page Plan B Playbook (Full-Width Architectural Feature + Accordion) */}
          <SlideIn direction="up" distance={16} delay={0.04}>
            <div className="bg-white border border-[#E2E8F0] rounded-lg p-6 sm:p-8 mb-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5 space-y-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[12px] font-semibold text-[#D9822B]">
                    FILE 01 · PDF PLAYBOOK
                  </span>
                  <BookOpen aria-hidden="true" className="w-4 h-4 text-[#0F1D36]" />
                </div>

                <h3 className="font-serif text-[26px] font-semibold leading-[1.2] text-[#0F1D36]">
                  01. The 30-Page Layoff Plan B Guide (PDF)
                </h3>

                <ul className="space-y-2.5 text-[14px] leading-snug text-[#334155]">
                  <li className="flex items-start gap-2.5">
                    <Check
                      aria-hidden="true"
                      className="w-4 h-4 text-[#D9822B] shrink-0 mt-0.5"
                      strokeWidth={2.5}
                    />
                    <span>
                      <strong className="font-semibold text-[#0F1D36]">Rapid Day-0 Triage:</strong>{' '}
                      Opens with &ldquo;Your First 10 Minutes&rdquo; before corporate IT locks your
                      laptop.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check
                      aria-hidden="true"
                      className="w-4 h-4 text-[#D9822B] shrink-0 mt-0.5"
                      strokeWidth={2.5}
                    />
                    <span>
                      <strong className="font-semibold text-[#0F1D36]">9 Actionable Chapters:</strong>{' '}
                      Clock rules, 4 Plan B paths, sponsor sprint, money runway, family &amp; 25
                      attorney questions.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check
                      aria-hidden="true"
                      className="w-4 h-4 text-[#D9822B] shrink-0 mt-0.5"
                      strokeWidth={2.5}
                    />
                    <span>
                      <strong className="font-semibold text-[#0F1D36]">4 Verified Appendices:</strong>{' '}
                      Rule Watch Log, Glossary, Official USCIS/DOL/CBP links &amp; Change Log.
                    </span>
                  </li>
                </ul>

                {/* Authentic PDF Amber VERIFY Box Sample */}
                <div className="bg-[#FEF7ED] border border-[#F3D2B3] rounded-md p-4 space-y-1.5">
                  <div className="flex items-center gap-2 text-[11.5px] font-mono font-semibold text-[#9A5311]">
                    <ShieldAlert aria-hidden="true" className="w-3.5 h-3.5 text-[#D9822B]" />
                    <span>BUILT-IN AMBER &ldquo;VERIFY&rdquo; CALLOUTS</span>
                  </div>
                  <p className="text-[12.5px] leading-relaxed text-[#334155]">
                    Every rule-sensitive page highlights an amber{' '}
                    <span className="font-mono font-semibold text-[#9A5311]">VERIFY</span> box
                    flagging exactly what to confirm with your licensed immigration attorney—I-94
                    caps, termination dates, and Docket USCIS-2026-0364.
                  </p>
                </div>

                <div className="pt-1 text-[12px] font-mono text-[#64748B]">
                  30 pages · Print-ready PDF · Hyperlinked bookmarks · Dec 7, 2026 verified
                </div>
              </div>

              {/* Interactive Chapter Accordion */}
              <div className="lg:col-span-7 border border-[#E2E8F0] rounded-md divide-y divide-[#E2E8F0] bg-[#FAFBFD]">
                <div className="px-4 py-2.5 bg-[#F8FAFC] flex items-center justify-between text-[11.5px] font-mono font-semibold text-[#64748B]">
                  <span>CLICK ANY CHAPTER TO INSPECT CONTENTS</span>
                  <span>30 PAGES</span>
                </div>
                {PLAYBOOK_CHAPTERS.map((ch) => {
                  const isOpen = openChapterId === ch.id;
                  return (
                    <div key={ch.id} className="bg-white">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenChapterId(isOpen ? '' : ch.id)}
                        className="w-full px-4 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-[#FAFBFD] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#D9822B]"
                      >
                        <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5 min-w-0">
                          <span className="font-mono text-[11.5px] font-semibold text-[#D9822B] shrink-0">
                            {ch.label}
                          </span>
                          <span className="text-[14px] font-semibold text-[#0F1D36]">
                            {ch.title}
                          </span>
                        </div>
                        <div className="flex items-center gap-3 shrink-0">
                          <span className="hidden sm:inline font-mono text-[11px] text-[#64748B]">
                            {ch.pages}
                          </span>
                          <ChevronDown
                            aria-hidden="true"
                            className={`w-4 h-4 text-[#64748B] transition-transform duration-200 ${
                              isOpen ? 'rotate-180 text-[#0F1D36]' : ''
                            }`}
                          />
                        </div>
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
                            <div className="px-4 pb-4 pt-2 bg-[#FAFBFD] border-t border-[#E2E8F0]/70 space-y-2.5">
                              <p className="text-[13.5px] font-medium leading-relaxed text-[#0F1D36]">
                                {ch.summary}
                              </p>
                              <ul className="space-y-1.5">
                                {ch.highlights.map((h) => (
                                  <li
                                    key={h}
                                    className="flex items-start gap-2 text-[12.5px] text-[#334155]"
                                  >
                                    <Check
                                      aria-hidden="true"
                                      className="w-3.5 h-3.5 text-[#D9822B] shrink-0 mt-0.5"
                                    />
                                    <span>{h}</span>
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
            </div>
          </div>
          </SlideIn>

          {/* Files 02 and 03 Side-by-Side */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* 02. The 60-Day Command Center */}
            <SlideIn direction="left" distance={14} delay={0.04} className="h-full">
              <div className="h-full bg-white border border-[#E2E8F0] hover:border-[#0F1D36] rounded-lg p-6 sm:p-7 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_-16px_rgba(15,29,54,0.2)]">
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[12px] font-semibold text-[#D9822B]">
                    FILE 02 · EXCEL (.XLSX) &amp; GOOGLE SHEETS
                  </span>
                  <FileSpreadsheet aria-hidden="true" className="w-4 h-4 text-[#0F1D36]" />
                </div>

                <h3 className="font-serif text-[24px] font-semibold leading-[1.2] text-[#0F1D36]">
                  02. The 60-Day Command Center
                </h3>

                <ul className="space-y-2 text-[14px] leading-snug text-[#334155]">
                  <li className="flex items-start gap-2.5">
                    <Check
                      aria-hidden="true"
                      className="w-4 h-4 text-[#D9822B] shrink-0 mt-0.5"
                      strokeWidth={2.5}
                    />
                    <span>
                      <strong className="font-semibold text-[#0F1D36]">Enter 2 dates once:</strong>{' '}
                      Auto-populates all 55+ deadlines, I-94 override alerts, and Scenario A/B
                      targets.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check
                      aria-hidden="true"
                      className="w-4 h-4 text-[#D9822B] shrink-0 mt-0.5"
                      strokeWidth={2.5}
                    />
                    <span>
                      <strong className="font-semibold text-[#0F1D36]">Macro-free &amp; private:</strong>{' '}
                      Standard formulas work locally in Excel, Google Sheets, and Apple Numbers.
                    </span>
                  </li>
                </ul>

                <div className="grid grid-cols-2 gap-2 pt-1">
                  {COMMAND_CENTER_TABS.map((tab, i) => (
                    <div
                      key={tab.id}
                      className="flex items-center justify-between gap-2 bg-[#FAFBFD] border border-[#E2E8F0] rounded px-3 py-2 text-[12.5px]"
                    >
                      <span className="font-medium text-[#0F1D36] truncate">
                        <span className="font-mono text-[#64748B] mr-1.5">0{i + 1}</span>
                        {tab.label}
                      </span>
                      <span className="font-mono text-[10.5px] text-[#64748B] shrink-0">
                        {tab.badge}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#E2E8F0] flex items-center justify-between gap-3 text-[12.5px]">
                <span className="text-[#64748B]">Compatible with Excel, Sheets &amp; Numbers</span>
                <a
                  href="#command-center"
                  className="font-semibold text-[#0F1D36] hover:text-[#D9822B] transition-colors whitespace-nowrap"
                >
                  Explore tabs ↑
                </a>
              </div>
            </div>
            </SlideIn>

            {/* 03. The Bonus Pack */}
            <SlideIn direction="right" distance={14} delay={0.08} className="h-full">
              <div className="h-full bg-white border border-[#E2E8F0] hover:border-[#0F1D36] rounded-lg p-6 sm:p-7 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_-16px_rgba(15,29,54,0.2)]">
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[12px] font-semibold text-[#D9822B]">
                    FILE 03 · BONUS PACK (PDF)
                  </span>
                  <FileText aria-hidden="true" className="w-4 h-4 text-[#0F1D36]" />
                </div>

                <h3 className="font-serif text-[24px] font-semibold leading-[1.2] text-[#0F1D36]">
                  03. Outreach Scripts + 30-Minute Readiness Audit
                </h3>

                <p className="text-[14px] leading-snug text-[#334155]">
                  Two high-leverage companion assets built for both <strong className="font-semibold text-[#0F1D36]">Day-0 execution</strong> and{' '}
                  <strong className="font-semibold text-[#0F1D36]">quiet pre-layoff prep</strong>:
                </p>

                <div className="space-y-3 pt-1">
                  <div className="bg-[#FEF7ED] border border-[#F3D2B3] rounded-md p-3.5 space-y-1.5">
                    <p className="text-[13px] font-semibold text-[#0F1D36]">
                      Part A · Copy-Paste Outreach &amp; Negotiation Scripts
                    </p>
                    <ul className="space-y-1 text-[12.5px] text-[#334155]">
                      <li className="flex items-start gap-2">
                        <Check aria-hidden="true" className="w-3.5 h-3.5 text-[#D9822B] shrink-0 mt-0.5" />
                        <span>Recruiters, warm referrals &amp; hiring managers (sponsor check on Call 1)</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Check aria-hidden="true" className="w-3.5 h-3.5 text-[#D9822B] shrink-0 mt-0.5" />
                        <span>Employer HR, immigration counsel, LinkedIn &amp; landlord/lender letters</span>
                      </li>
                    </ul>
                  </div>

                  <div className="bg-[#F1F5F9] border border-[#CBD5E1] rounded-md p-3.5 space-y-1.5">
                    <p className="text-[13px] font-semibold text-[#0F1D36]">
                      Part B · 30-Minute Layoff Readiness Audit (Not Laid Off Yet?)
                    </p>
                    <ul className="space-y-1 text-[12.5px] text-[#334155]">
                      <li className="flex items-start gap-2">
                        <Check aria-hidden="true" className="w-3.5 h-3.5 text-[#0F1D36] shrink-0 mt-0.5" />
                        <span>30-point self-scoring diagnostic across 6 core vulnerability pillars</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Check aria-hidden="true" className="w-3.5 h-3.5 text-[#0F1D36] shrink-0 mt-0.5" />
                        <span>Confidential 7-day prep sprint to neutralize Day-0 laptop locks</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#E2E8F0] flex items-center justify-between gap-3 text-[12.5px]">
                <span className="text-[#64748B]">Included free with December 2026 Edition</span>
                <a
                  href="#readiness-check"
                  className="font-semibold text-[#0F1D36] hover:text-[#D9822B] transition-colors whitespace-nowrap"
                >
                  Try 5-point teaser ↓
                </a>
              </div>
            </div>
            </SlideIn>
          </div>
        </div>
      </section>

      {/* Section 7: Mini Interactive Teaser — "Are You Actually Ready? (5-Question Quick Check)" */}
      <section
        id="readiness-check"
        className="py-16 sm:py-22 bg-white border-b border-[#E2E8F0] scroll-mt-20 overflow-x-clip"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left: Interactive 5-Checkbox Diagnostic */}
            <div className="lg:col-span-7 space-y-5">
              <SlideIn direction="up" distance={16}>
                <p className="text-[12px] font-semibold tracking-[0.06em] uppercase text-[#D9822B] mb-2.5">
                  Excerpt from the 30-Minute Readiness Audit
                </p>
                <h2 className="font-serif text-[30px] sm:text-[36px] font-semibold tracking-[-0.015em] leading-[1.15] text-[#0F1D36]">
                  Are you actually ready if notice lands tomorrow?
                </h2>
              </SlideIn>

              {/* Scannable Instruction Callout */}
              <SlideIn direction="left" distance={14} delay={0.05}>
                <div className="bg-[#FEF7ED] border border-[#F3D2B3] rounded-md px-4 py-3 text-[13.5px] text-[#334155]">
                  <strong className="font-semibold text-[#9A5311]">Quick 30-second test:</strong>{' '}
                  Check only what is 100% done today—not what you plan to organize next weekend.
                </div>
              </SlideIn>

              <StaggerGroup staggerDelay={0.05} className="space-y-3">
                <div className="space-y-3" role="group" aria-label="5-Question Layoff Readiness Check">
                  {MINI_AUDIT_QUESTIONS.map((q) => {
                    const checked = checkedAuditIds.includes(q.id);
                    return (
                      <StaggerItem key={q.id} distance={10}>
                        <label
                          className={`flex items-start gap-3.5 p-4 rounded-lg border cursor-pointer transition-all duration-150 ${
                            checked
                              ? 'bg-[#FAFBFD] border-[#0F1D36] shadow-xs'
                              : 'bg-white border-[#E2E8F0] hover:border-[#0F1D36]/45 hover:bg-[#FAFBFD]/60'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleAuditItem(q.id)}
                            className="mt-1 w-4 h-4 accent-[#0F1D36] shrink-0 cursor-pointer"
                          />
                          <div className="space-y-1">
                            <div className="flex flex-wrap items-center gap-x-2 text-[11.5px] font-mono text-[#64748B]">
                              <span className="font-semibold text-[#D9822B]">{q.pillar}</span>
                              <span aria-hidden="true">·</span>
                              <span className={checked ? 'text-emerald-700 font-semibold' : ''}>
                                {checked ? 'Verified' : 'Unchecked'}
                              </span>
                            </div>
                            <p className="text-[14.5px] font-semibold text-[#0F1D36] leading-snug">
                              {q.statement}
                            </p>
                            <p className="text-[12.5px] text-[#64748B]">
                              <strong className="font-semibold text-[#334155]">Why it matters:</strong>{' '}
                              {q.whyItMatters}
                            </p>
                          </div>
                        </label>
                      </StaggerItem>
                    );
                  })}
                </div>
              </StaggerGroup>
            </div>

            {/* Right: Live Dynamic Score & Diagnosis */}
            <SlideIn direction="right" distance={16} delay={0.08} className="lg:col-span-5 lg:sticky lg:top-24">
              <div className="bg-[#0F1D36] text-white rounded-lg p-6 sm:p-7 space-y-5">
                <div className="flex items-center justify-between gap-3 pb-4 border-b border-white/15">
                  <div className="flex items-center gap-2">
                    <ClipboardCheck aria-hidden="true" className="w-5 h-5 text-[#D9822B]" />
                    <span className="text-[13px] font-semibold tracking-wide text-slate-200">
                      Quick Check Score
                    </span>
                  </div>
                  <span
                    data-testid="audit-score"
                    className="font-mono tabular-nums text-[28px] font-semibold text-white"
                  >
                    {auditResult.score} / {auditResult.total}
                  </span>
                </div>

                {/* Clean horizontal score bar */}
                <div className="space-y-2">
                  <div className="h-2 bg-white/15 rounded-full overflow-hidden">
                    <motion.div
                      initial={false}
                      animate={{ width: `${(auditResult.score / auditResult.total) * 100}%` }}
                      transition={{ duration: 0.28, ease: EASE_OUT_EXEC }}
                      className={`h-full rounded-full ${
                        auditResult.tier === 'high-exposure'
                          ? 'bg-[#EF4444]'
                          : auditResult.tier === 'partial-coverage'
                            ? 'bg-[#D9822B]'
                            : 'bg-emerald-400'
                      }`}
                    />
                  </div>
                  <div className="flex justify-between font-mono text-[11px] text-slate-400">
                    <span>0–1 High Exposure</span>
                    <span>2–3 Partial</span>
                    <span>4–5 Solid Base</span>
                  </div>
                </div>

                <div
                  className="bg-white/[0.06] border border-white/15 rounded-md p-4 space-y-2"
                  data-testid="audit-diagnosis"
                >
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.05em] text-[#F5B062]">
                    Instant Diagnosis
                  </p>
                  <h3 className="font-serif text-[20px] font-semibold leading-snug text-white">
                    {auditResult.headline}
                  </h3>
                  <p className="text-[13.5px] leading-[1.6] text-slate-300">
                    {auditResult.diagnosis}
                  </p>
                </div>

                <div className="pt-1 space-y-2.5">
                  <button
                    type="button"
                    onClick={onOpenCheckout}
                    className="btn-sheen group w-full inline-flex items-center justify-center gap-2 bg-[#D9822B] hover:bg-[#C17120] text-white text-[14.5px] font-semibold px-5 py-3.5 rounded-md cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <span>{auditResult.ctaLabel}</span>
                    <ArrowRight
                      aria-hidden="true"
                      className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    />
                  </button>
                  <p className="text-center text-[12px] text-slate-400">
                    Includes the full 30-point audit across all 6 pillars + 7-day prep sprint.
                  </p>
                </div>
              </div>
            </SlideIn>
          </div>
        </div>
      </section>
    </>
  );
}
