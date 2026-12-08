import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, Lock, FileSpreadsheet, AlertCircle } from 'lucide-react';
import { COMMAND_CENTER_TABS, CommandCenterTabId } from '../data/productContent';
import { EASE_OUT_EXEC, SlideIn } from './MotionPrimitives';

const TAB_FORMULAS: Record<CommandCenterTabId, { cell: string; formula: string; note: string }> = {
  'start-here': {
    cell: 'B4',
    formula: '="Local File Ready · Last Rule Check: Dec 7, 2026 (USCIS-2026-0364)"',
    note: 'Zero macros · Standard formulas for Excel, Google Sheets & Apple Numbers',
  },
  clock: {
    cell: 'C9',
    formula: '=IF(C6<>"", MIN(C5+60, C6), C5+60)',
    note: 'Enter 2 yellow input dates once; every deadline across all 8 tabs updates automatically',
  },
  tasks: {
    cell: 'E4',
    formula: '=IF(AND(F4<>"Done", D4<TODAY()), "OVERDUE", IF(F4="Done", "Complete", "Scheduled"))',
    note: '55+ tasks auto-dated from Clock!C5 across Docs, Status, Money, Job, and Family tracks',
  },
  'doc-vault': {
    cell: 'E2',
    formula: '=COUNTIF(D5:D23, "Saved Off-Laptop") & " / " & COUNTA(B5:B23) & " Secured"',
    note: '19+ critical immigration, HR, payroll, tax, and dependent records to pull before IT lock',
  },
  'sponsor-hunt': {
    cell: 'D3',
    formula: '=COUNTIFS(C7:C60, "Tier A", E7:E60, "Active Loop")',
    note: 'Tier A/B/C sponsor CRM with stage counters and weekly sprint quotas',
  },
  runway: {
    cell: 'C14',
    formula: '=ROUND((C5+C6-C8-C9-C10)/C12, 1) & " Months (" & ROUND((C5+C6-C8-C9-C10)/(C12/30),0) & " Days)"',
    note: 'Separates fixed one-time legal/moving shocks from monthly burn including COBRA/ACA',
  },
  'attorney-prep': {
    cell: 'A4',
    formula: '=COUNTIF(B5:B29, "Top 10") & " Priority Questions Ready for Paid Consult"',
    note: '25 attorney-vetted prep questions (Top 10 highlighted) + counsel decision log',
  },
  'rule-watch': {
    cell: 'D5',
    formula: '="Verified Dec 7, 2026 — Current 60-Day Grace Rule Active; Monitor Final Rule"',
    note: 'Tracks DHS Docket USCIS-2026-0364 / RIN 1615-AD22 and H-1B fee litigation milestones',
  },
};

interface SampleTask {
  id: string;
  track: 'Docs' | 'Status' | 'Money' | 'Job' | 'Family';
  task: string;
  offset: string;
  dueDate: string;
  defaultStatus: 'Overdue' | 'In Progress' | 'Done' | 'Scheduled';
}

const SAMPLE_TASKS: SampleTask[] = [
  {
    id: 't1',
    track: 'Docs',
    task: 'Export all I-797A/B notices, LCA, and last 6 pay stubs to personal drive',
    offset: 'Day 0',
    dueDate: 'Dec 17, 2026',
    defaultStatus: 'Overdue',
  },
  {
    id: 't2',
    track: 'Status',
    task: 'Pull live CBP I-94 record & verify no early passport-expiry truncation',
    offset: 'Day 1',
    dueDate: 'Dec 18, 2026',
    defaultStatus: 'Done',
  },
  {
    id: 't3',
    track: 'Status',
    task: 'Book independent immigration attorney (send 1-page fact sheet + Top 10 Qs)',
    offset: 'Day 3',
    dueDate: 'Dec 20, 2026',
    defaultStatus: 'In Progress',
  },
  {
    id: 't4',
    track: 'Money',
    task: 'Compare COBRA 60-day retroactive bridge vs. ACA Special Enrollment plan',
    offset: 'Day 7',
    dueDate: 'Dec 24, 2026',
    defaultStatus: 'Scheduled',
  },
  {
    id: 't5',
    track: 'Job',
    task: 'Reach 15 Tier-A direct hiring-manager & referral outreach touches (Week 1)',
    offset: 'Day 10',
    dueDate: 'Dec 27, 2026',
    defaultStatus: 'In Progress',
  },
  {
    id: 't6',
    track: 'Family',
    task: 'Confirm H-4 / L-2 dependent I-94 expiration & EAD stop-work trigger with counsel',
    offset: 'Day 12',
    dueDate: 'Dec 29, 2026',
    defaultStatus: 'Scheduled',
  },
  {
    id: 't7',
    track: 'Job',
    task: 'Target signed offer & initiate new employer LCA (30-day filing buffer)',
    offset: 'Day 30',
    dueDate: 'Jan 16, 2027',
    defaultStatus: 'Scheduled',
  },
];

export function CommandCenterExplorer() {
  const [activeTab, setActiveTab] = useState<CommandCenterTabId>('clock');
  const [taskTrackFilter, setTaskTrackFilter] = useState<'All' | SampleTask['track']>('All');
  const [completedTaskIds, setCompletedTaskIds] = useState<string[]>(['t2']);

  const toggleSampleTask = (id: string) => {
    setCompletedTaskIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const formulaInfo = TAB_FORMULAS[activeTab];

  return (
    <section
      id="command-center"
      className="py-16 sm:py-22 bg-white border-b border-[#E2E8F0] scroll-mt-20 overflow-x-clip"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <SlideIn direction="up" distance={16} className="max-w-2xl">
            <p className="text-[12px] font-semibold tracking-[0.06em] uppercase text-[#D9822B] mb-2.5">
              Interactive Workbook Preview
            </p>
            <h2 className="font-serif text-[30px] sm:text-[38px] font-semibold tracking-[-0.015em] leading-[1.15] text-[#0F1D36]">
              Inside the 60-Day Command Center (Excel &amp; Google Sheets)
            </h2>
            <p className="mt-3.5 text-[15.5px] leading-[1.65] text-[#334155]">
              Click through all 8 live tabs below. Enter your last day of employment and I-94 date
              once in the yellow cells—every task deadline, filing buffer, and cash runway figure
              calculates automatically.
            </p>
          </SlideIn>

          {/* Privacy Callout (clean unboxed border treatment) */}
          <SlideIn direction="right" distance={14} delay={0.08}>
            <div className="flex items-start gap-2.5 bg-[#FAFBFD] border border-[#E2E8F0] rounded-md px-4 py-3 max-w-sm">
              <Lock aria-hidden="true" className="w-4 h-4 text-[#0F1D36] shrink-0 mt-0.5" />
              <p className="text-[12.5px] leading-snug text-[#334155]">
                <span className="font-semibold text-[#0F1D36]">Zero cloud accounts.</span> Zero data
                tracking. Lives strictly on your own device or private Google Drive.
              </p>
            </div>
          </SlideIn>
        </div>

        {/* Workbook Shell */}
        <SlideIn direction="up" distance={18} delay={0.08}>
          <div className="border border-[#CBD5E1] rounded-lg bg-white shadow-[0_14px_36px_-18px_rgba(15,29,54,0.16)] overflow-hidden">
          {/* Top Workbook Title Bar */}
          <div className="bg-[#0F1D36] text-white px-4 sm:px-5 py-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <FileSpreadsheet aria-hidden="true" className="w-4 h-4 text-[#D9822B] shrink-0" />
              <span className="font-mono text-[13px] font-medium truncate">
                60-Day-Command-Center.xlsx
              </span>
              <span className="hidden sm:inline text-slate-500" aria-hidden="true">
                ·
              </span>
              <span className="hidden sm:inline text-[12px] text-slate-300">
                December 2026 Edition
              </span>
            </div>
            <div className="flex items-center gap-3 text-[11.5px] text-slate-300 font-mono">
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block w-2.5 h-2.5 bg-[#FEF9C3] border border-[#EAB308] rounded-[2px]" />
                Yellow = Your Input
              </span>
              <span className="hidden sm:inline text-slate-500" aria-hidden="true">
                ·
              </span>
              <span className="hidden sm:inline">8 Automated Tabs</span>
            </div>
          </div>

          {/* 8-Tab Interactive Selector Strip */}
          <div
            role="tablist"
            aria-label="60-Day Command Center Workbook Tabs"
            className="bg-[#F1F5F9] border-b border-[#CBD5E1] px-2 pt-2 flex items-center gap-1 overflow-x-auto sheet-scroll"
          >
            {COMMAND_CENTER_TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  id={`sheet-tab-${tab.id}`}
                  aria-selected={isActive}
                  aria-controls={`sheet-panel-${tab.id}`}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative px-3 py-2.5 text-[12.5px] font-semibold rounded-t-md transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#D9822B] ${
                    isActive
                      ? 'text-[#0F1D36]'
                      : 'text-[#64748B] hover:text-[#0F1D36] hover:bg-white/60'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeCommandCenterTab"
                      transition={{ duration: 0.22, ease: EASE_OUT_EXEC }}
                      className="absolute inset-0 bg-white border-t-2 border-x border-t-[#D9822B] border-x-[#CBD5E1] rounded-t-md -mb-[1px]"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1.5">
                    <span>{tab.label}</span>
                    <span className="font-mono text-[10.5px] font-normal text-[#64748B]">
                      {tab.badge}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Spreadsheet Formula Bar */}
          <div className="bg-[#FAFBFD] border-b border-[#E2E8F0] px-4 py-2 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 text-[12px]">
            <div className="flex items-center gap-2 shrink-0">
              <span className="font-mono font-semibold text-[#0F1D36] bg-white border border-[#CBD5E1] px-2 py-0.5 rounded text-[11px]">
                {formulaInfo.cell}
              </span>
              <span className="font-serif italic font-semibold text-[#64748B]">fx</span>
            </div>
            <code className="font-mono text-[11.5px] text-[#0F1D36] bg-white border border-[#E2E8F0] px-2.5 py-1 rounded overflow-x-auto whitespace-nowrap flex-1">
              {formulaInfo.formula}
            </code>
          </div>

          {/* Spreadsheet Active Panel */}
          <div
            role="tabpanel"
            id={`sheet-panel-${activeTab}`}
            aria-labelledby={`sheet-tab-${activeTab}`}
            className="p-4 sm:p-6 bg-white min-h-[380px]"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.18, ease: EASE_OUT_EXEC }}
              >
                {activeTab === 'start-here' && <StartHereTabView />}
                {activeTab === 'clock' && <ClockTabView />}
                {activeTab === 'tasks' && (
                  <TasksTabView
                    trackFilter={taskTrackFilter}
                    onTrackFilterChange={setTaskTrackFilter}
                    completedTaskIds={completedTaskIds}
                    onToggleTask={toggleSampleTask}
                  />
                )}
                {activeTab === 'doc-vault' && <DocVaultTabView />}
                {activeTab === 'sponsor-hunt' && <SponsorHuntTabView />}
                {activeTab === 'runway' && <RunwayTabView />}
                {activeTab === 'attorney-prep' && <AttorneyPrepTabView />}
                {activeTab === 'rule-watch' && <RuleWatchTabView />}
              </motion.div>
            </AnimatePresence>

            {/* Bottom contextual caption inside workbook */}
            <div className="mt-5 pt-3.5 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-2 text-[12px] text-[#64748B]">
              <span>{formulaInfo.note}</span>
              <span className="font-mono text-[11px] text-[#0F1D36]">
                Sample data shown · Editable in full download
              </span>
            </div>
          </div>
        </div>
        </SlideIn>
      </div>
    </section>
  );
}

function StartHereTabView() {
  const steps = [
    ['Step 1', 'Save a private local copy', 'Rename with your initials (e.g., PlanB-2026-Private.xlsx) on personal storage or private Google Drive.', '1 min'],
    ['Step 2', 'Enter 2 baseline dates in Clock', 'Fill yellow cells C5 (Last Day of Employment) and C6 (CBP I-94 Expiry). All formulas ripple automatically.', '2 min'],
    ['Step 3', 'Complete Doc Vault before IT lock', 'Check off all 19 critical immigration, payroll, and dependent documents while you still have portal access.', '4 min'],
    ['Step 4', 'Load cash + severance in Runway', 'Enter liquid savings, severance, and COBRA/attorney reserves to verify your true 60-day financial floor.', '2 min'],
    ['Step 5', 'Print Attorney Prep Top 10 Qs', 'Bring your 1-page timeline + Top 10 priority questions to your paid independent immigration consult.', '1 min'],
  ];

  return (
    <div className="overflow-x-auto sheet-scroll">
      <table className="w-full min-w-[680px] border-collapse text-left text-[13px]">
        <thead>
          <tr className="bg-[#F8FAFC] text-[#64748B] font-mono text-[11px]">
            <th className="border border-[#E2E8F0] px-2.5 py-2 w-10 text-center">#</th>
            <th className="border border-[#E2E8F0] px-3 py-2 w-24">A · Step</th>
            <th className="border border-[#E2E8F0] px-3 py-2 w-56">B · Action</th>
            <th className="border border-[#E2E8F0] px-3 py-2">C · Privacy-First Execution Detail</th>
            <th className="border border-[#E2E8F0] px-3 py-2 w-24 text-right">D · Time</th>
          </tr>
        </thead>
        <tbody>
          {steps.map(([step, action, detail, time], idx) => (
            <tr key={step} className="hover:bg-[#FAFBFD]">
              <td className="border border-[#E2E8F0] px-2.5 py-2.5 text-center font-mono text-[11px] text-[#94A3B8] bg-[#F8FAFC]">
                {idx + 2}
              </td>
              <td className="border border-[#E2E8F0] px-3 py-2.5 font-mono font-semibold text-[#D9822B]">
                {step}
              </td>
              <td className="border border-[#E2E8F0] px-3 py-2.5 font-semibold text-[#0F1D36]">
                {action}
              </td>
              <td className="border border-[#E2E8F0] px-3 py-2.5 text-[#334155]">{detail}</td>
              <td className="border border-[#E2E8F0] px-3 py-2.5 font-mono tabular-nums text-right text-[#0F1D36]">
                {time}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ClockTabView() {
  const rows = [
    {
      row: 5,
      field: 'Official Last Day of Employment (Day 0)',
      value: '2026-12-17',
      formula: 'User Input',
      note: 'Verify bona fide termination date vs. payroll date with counsel',
      isInput: true,
      highlight: 'neutral',
    },
    {
      row: 6,
      field: 'Current CBP I-94 "Admit Until" Date',
      value: '2027-08-15',
      formula: 'User Input',
      note: 'Pull directly from i94.cbp.dhs.gov (never rely solely on I-797)',
      isInput: true,
      highlight: 'neutral',
    },
    {
      row: 8,
      field: 'I-94 Override Check',
      value: 'OK — Full 60-Day Window',
      formula: '=IF(C6<C5+60,"CAPPED BY I-94","OK")',
      note: 'Automatically turns crimson if I-94 expires earlier than Day 60',
      isInput: false,
      highlight: 'ok',
    },
    {
      row: 9,
      field: 'Scenario A · Current Grace Deadline (+60d)',
      value: 'Feb 15, 2027',
      formula: '=MIN(C5+60, C6)',
      note: 'Current 8 CFR 214.1(l)(2) discretionary up-to-60-day rule',
      isInput: false,
      highlight: 'navy',
    },
    {
      row: 10,
      field: 'Offer-Needed-By Date (-30d Filing Buffer)',
      value: 'Jan 16, 2027',
      formula: '=C9-30',
      note: 'Allows 7–10 business days for DOL LCA + petition prep & delivery',
      isInput: false,
      highlight: 'amber',
    },
    {
      row: 11,
      field: 'Filing Safety Buffer (-10d Receipt Cushion)',
      value: 'Feb 05, 2027',
      formula: '=C9-10',
      note: 'Target USCIS receipt date to avoid overnight courier or rejection risk',
      isInput: false,
      highlight: 'neutral',
    },
    {
      row: 12,
      field: 'Scenario B · If DHS Proposal Removes Grace',
      value: 'Dec 17, 2026 (Day 0)',
      formula: '=C5',
      note: 'Zero post-separation grace under Docket USCIS-2026-0364 if finalized',
      isInput: false,
      highlight: 'crimson',
    },
  ];

  return (
    <div className="overflow-x-auto sheet-scroll">
      <table className="w-full min-w-[700px] border-collapse text-left text-[13px]">
        <thead>
          <tr className="bg-[#F8FAFC] text-[#64748B] font-mono text-[11px]">
            <th className="border border-[#E2E8F0] px-2.5 py-2 w-10 text-center">#</th>
            <th className="border border-[#E2E8F0] px-3 py-2">B · Planning Parameter</th>
            <th className="border border-[#E2E8F0] px-3 py-2 w-52">C · Calculated Value</th>
            <th className="border border-[#E2E8F0] px-3 py-2 w-52">D · Formula / Type</th>
            <th className="border border-[#E2E8F0] px-3 py-2">E · Verification Note</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.row} className="hover:bg-[#FAFBFD]">
              <td className="border border-[#E2E8F0] px-2.5 py-2.5 text-center font-mono text-[11px] text-[#94A3B8] bg-[#F8FAFC]">
                {r.row}
              </td>
              <td className="border border-[#E2E8F0] px-3 py-2.5 font-medium text-[#0F1D36]">
                {r.field}
              </td>
              <td
                className={`border border-[#E2E8F0] px-3 py-2.5 font-mono tabular-nums font-semibold ${
                  r.isInput
                    ? 'bg-[#FEF9C3] text-[#0F1D36]'
                    : r.highlight === 'crimson'
                      ? 'bg-[#FEF2F2] text-[#B91C1C]'
                      : r.highlight === 'amber'
                        ? 'bg-[#FEF7ED] text-[#9A5311]'
                        : 'text-[#0F1D36]'
                }`}
              >
                {r.value}
              </td>
              <td className="border border-[#E2E8F0] px-3 py-2.5 font-mono text-[11.5px] text-[#64748B]">
                {r.formula}
              </td>
              <td className="border border-[#E2E8F0] px-3 py-2.5 text-[12.5px] text-[#334155]">
                {r.note}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function TasksTabView({
  trackFilter,
  onTrackFilterChange,
  completedTaskIds,
  onToggleTask,
}: {
  trackFilter: 'All' | SampleTask['track'];
  onTrackFilterChange: (t: 'All' | SampleTask['track']) => void;
  completedTaskIds: string[];
  onToggleTask: (id: string) => void;
}) {
  const tracks: Array<'All' | SampleTask['track']> = [
    'All',
    'Docs',
    'Status',
    'Money',
    'Job',
    'Family',
  ];

  const visibleTasks =
    trackFilter === 'All'
      ? SAMPLE_TASKS
      : SAMPLE_TASKS.filter((t) => t.track === trackFilter);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[12px] font-medium text-[#64748B] mr-1">Filter track:</span>
          {tracks.map((track) => (
            <button
              key={track}
              type="button"
              onClick={() => onTrackFilterChange(track)}
              className={`btn-tactile px-2.5 py-1 text-[12px] font-medium rounded border cursor-pointer whitespace-nowrap ${
                trackFilter === track
                  ? 'bg-[#0F1D36] text-white border-[#0F1D36] shadow-xs'
                  : 'bg-[#FAFBFD] text-[#334155] border-[#CBD5E1] hover:border-[#0F1D36] hover:bg-white hover:text-[#0F1D36]'
              }`}
            >
              {track}
            </button>
          ))}
        </div>
        <span className="font-mono text-[11.5px] text-[#64748B]">
          Showing {visibleTasks.length} of 55+ auto-dated tasks · Click checkboxes to test status
        </span>
      </div>

      <div className="overflow-x-auto sheet-scroll">
        <table className="w-full min-w-[700px] border-collapse text-left text-[13px]">
          <thead>
            <tr className="bg-[#F8FAFC] text-[#64748B] font-mono text-[11px]">
              <th className="border border-[#E2E8F0] px-2.5 py-2 w-10 text-center">Done</th>
              <th className="border border-[#E2E8F0] px-3 py-2 w-24">A · Track</th>
              <th className="border border-[#E2E8F0] px-3 py-2">B · Action Item</th>
              <th className="border border-[#E2E8F0] px-3 py-2 w-24">C · Offset</th>
              <th className="border border-[#E2E8F0] px-3 py-2 w-32">D · Auto Date</th>
              <th className="border border-[#E2E8F0] px-3 py-2 w-28">E · Status</th>
            </tr>
          </thead>
          <tbody>
            {visibleTasks.map((t) => {
              const isDone = completedTaskIds.includes(t.id);
              const effectiveStatus = isDone ? 'Complete' : t.defaultStatus;
              const isOverdue = effectiveStatus === 'Overdue';

              return (
                <tr
                  key={t.id}
                  className={isOverdue ? 'bg-[#FEF2F2]' : 'hover:bg-[#FAFBFD]'}
                >
                  <td className="border border-[#E2E8F0] px-2.5 py-2.5 text-center">
                    <input
                      type="checkbox"
                      checked={isDone}
                      onChange={() => onToggleTask(t.id)}
                      aria-label={`Mark task complete: ${t.task}`}
                      className="w-4 h-4 accent-[#0F1D36] cursor-pointer"
                    />
                  </td>
                  <td className="border border-[#E2E8F0] px-3 py-2.5 font-mono text-[11.5px] font-semibold text-[#0F1D36]">
                    {t.track}
                  </td>
                  <td
                    className={`border border-[#E2E8F0] px-3 py-2.5 ${
                      isDone ? 'line-through text-[#64748B]' : 'text-[#0F1D36]'
                    }`}
                  >
                    {t.task}
                  </td>
                  <td className="border border-[#E2E8F0] px-3 py-2.5 font-mono text-[12px] text-[#64748B]">
                    {t.offset}
                  </td>
                  <td className="border border-[#E2E8F0] px-3 py-2.5 font-mono tabular-nums text-[12px] text-[#0F1D36]">
                    {t.dueDate}
                  </td>
                  <td
                    className={`border border-[#E2E8F0] px-3 py-2.5 font-mono text-[11.5px] font-semibold ${
                      isOverdue
                        ? 'text-[#B91C1C]'
                        : isDone
                          ? 'text-emerald-800'
                          : 'text-[#334155]'
                    }`}
                  >
                    {effectiveStatus}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function DocVaultTabView() {
  const docs = [
    ['Immigration', 'All I-797A / I-797B Approval Notices (current + prior)', 'Employer Portal / Attorney', 'Saved Off-Laptop', 'Critical'],
    ['Immigration', 'Most recent CBP I-94 + 5-year Travel History PDF', 'i94.cbp.dhs.gov', 'Saved Off-Laptop', 'Critical'],
    ['Immigration', 'Certified LCA (ETA-9035) & I-129 Petition Copy', 'Employer Counsel', 'Request Sent', 'Critical'],
    ['Payroll / Tax', 'Last 6 consecutive pay stubs + last 3 years W-2s', 'Workday / ADP', 'Missing — Pull Today', 'Critical'],
    ['HR / Legal', 'Written Termination Letter with Exact Last Day + Severance Draft', 'HR Email', 'Pending Day 0', 'High'],
    ['Green Card', 'Approved I-140 Notice + PERM ETA-9089 Copy (if applicable)', 'Attorney Portal', 'Saved Off-Laptop', 'High'],
    ['Dependents', 'Spouse / Child I-94s, H-4/L-2 I-797s, and Current EAD Cards', 'Personal Folder', 'Saved Off-Laptop', 'High'],
  ];

  return (
    <div className="overflow-x-auto sheet-scroll">
      <table className="w-full min-w-[700px] border-collapse text-left text-[13px]">
        <thead>
          <tr className="bg-[#F8FAFC] text-[#64748B] font-mono text-[11px]">
            <th className="border border-[#E2E8F0] px-2.5 py-2 w-10 text-center">#</th>
            <th className="border border-[#E2E8F0] px-3 py-2 w-28">A · Category</th>
            <th className="border border-[#E2E8F0] px-3 py-2">B · Required Document (19+ Total)</th>
            <th className="border border-[#E2E8F0] px-3 py-2 w-40">C · Source</th>
            <th className="border border-[#E2E8F0] px-3 py-2 w-40">D · Vault Status</th>
            <th className="border border-[#E2E8F0] px-3 py-2 w-24">E · Priority</th>
          </tr>
        </thead>
        <tbody>
          {docs.map(([cat, doc, source, status, priority], idx) => {
            const isMissing = status.startsWith('Missing');
            return (
              <tr key={doc} className={isMissing ? 'bg-[#FEF2F2]' : 'hover:bg-[#FAFBFD]'}>
                <td className="border border-[#E2E8F0] px-2.5 py-2.5 text-center font-mono text-[11px] text-[#94A3B8] bg-[#F8FAFC]">
                  {idx + 5}
                </td>
                <td className="border border-[#E2E8F0] px-3 py-2.5 font-mono text-[11.5px] text-[#334155]">
                  {cat}
                </td>
                <td className="border border-[#E2E8F0] px-3 py-2.5 font-medium text-[#0F1D36]">
                  {doc}
                </td>
                <td className="border border-[#E2E8F0] px-3 py-2.5 text-[12.5px] text-[#64748B]">
                  {source}
                </td>
                <td
                  className={`border border-[#E2E8F0] px-3 py-2.5 font-mono text-[11.5px] font-semibold ${
                    isMissing
                      ? 'text-[#B91C1C]'
                      : status === 'Saved Off-Laptop'
                        ? 'text-emerald-800'
                        : 'text-[#9A5311]'
                  }`}
                >
                  {status}
                </td>
                <td className="border border-[#E2E8F0] px-3 py-2.5 font-mono text-[11.5px] text-[#0F1D36]">
                  {priority}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function SponsorHuntTabView() {
  const pipeline = [
    ['Stripe', 'Staff Backend Eng', 'Tier A', 'Confirmed (Fast Transfer)', 'Final Loop', 'Dec 19, 2026'],
    ['Databricks', 'Sr. Platform Eng', 'Tier A', 'Confirmed (Fragomen)', 'Tech Screen', 'Dec 16, 2026'],
    ['Capital One', 'Lead Cloud Eng', 'Tier A', 'Confirmed (In-House)', 'Recruiter Call', 'Dec 15, 2026'],
    ['Series B AI Co', 'Founding Infra', 'Tier B', 'Verify Outside Counsel', 'Referral Sent', 'Dec 18, 2026'],
    ['Mid-Market Corp', 'Principal Eng', 'Tier C', 'No Transfer Policy — Skip', 'Disqualified', '—'],
  ];

  return (
    <div className="space-y-4">
      {/* Live CRM Stage Counters */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: 'Tier A Targets', val: '24' },
          { label: 'Weekly Touches', val: '15 / 15' },
          { label: 'Active Loops', val: '6' },
          { label: 'Target Offer Date', val: 'Jan 16' },
        ].map((kpi) => (
          <div
            key={kpi.label}
            className="bg-[#FAFBFD] border border-[#E2E8F0] rounded px-3.5 py-2.5"
          >
            <p className="text-[11px] font-medium text-[#64748B]">{kpi.label}</p>
            <p className="font-mono tabular-nums text-[17px] font-semibold text-[#0F1D36] mt-0.5">
              {kpi.val}
            </p>
          </div>
        ))}
      </div>

      <div className="overflow-x-auto sheet-scroll">
        <table className="w-full min-w-[700px] border-collapse text-left text-[13px]">
          <thead>
            <tr className="bg-[#F8FAFC] text-[#64748B] font-mono text-[11px]">
              <th className="border border-[#E2E8F0] px-3 py-2">A · Employer</th>
              <th className="border border-[#E2E8F0] px-3 py-2">B · Role</th>
              <th className="border border-[#E2E8F0] px-3 py-2 w-24">C · Tier</th>
              <th className="border border-[#E2E8F0] px-3 py-2">D · Sponsorship Verified?</th>
              <th className="border border-[#E2E8F0] px-3 py-2 w-32">E · Stage</th>
              <th className="border border-[#E2E8F0] px-3 py-2 w-32">F · Next Step</th>
            </tr>
          </thead>
          <tbody>
            {pipeline.map(([co, role, tier, sponsor, stage, next]) => (
              <tr key={co} className="hover:bg-[#FAFBFD]">
                <td className="border border-[#E2E8F0] px-3 py-2.5 font-semibold text-[#0F1D36]">
                  {co}
                </td>
                <td className="border border-[#E2E8F0] px-3 py-2.5 text-[#334155]">{role}</td>
                <td
                  className={`border border-[#E2E8F0] px-3 py-2.5 font-mono font-semibold ${
                    tier === 'Tier A'
                      ? 'text-emerald-800 bg-emerald-50/50'
                      : tier === 'Tier B'
                        ? 'text-[#9A5311] bg-[#FEF7ED]'
                        : 'text-[#64748B]'
                  }`}
                >
                  {tier}
                </td>
                <td className="border border-[#E2E8F0] px-3 py-2.5 text-[12.5px] text-[#334155]">
                  {sponsor}
                </td>
                <td className="border border-[#E2E8F0] px-3 py-2.5 font-mono text-[12px] text-[#0F1D36]">
                  {stage}
                </td>
                <td className="border border-[#E2E8F0] px-3 py-2.5 font-mono tabular-nums text-[12px] text-[#64748B]">
                  {next}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function RunwayTabView() {
  const rows = [
    ['Liquid Cash & Emergency Savings', '$28,500', 'Yellow Input', true, false],
    ['Estimated Net Severance Payout (after tax)', '$16,200', 'Yellow Input', true, false],
    ['Less: Independent Immigration Counsel & Filing Reserve', '-$4,500', 'One-Time Shock', true, false],
    ['Less: Lease Break / Relocation / Travel Reserve', '-$3,500', 'One-Time Shock', true, false],
    ['Net Available Cash Runway Pool', '$36,700', '=C5+C6-C7-C8', false, true],
    ['Monthly Essential Burn (Housing + Living + COBRA/ACA)', '$6,850 / mo', 'Auto-Summed', false, false],
    ['Calculated True Financial Runway', '5.4 Months (161 Days)', '=ROUND(C9/C10, 1)', false, true],
  ] as const;

  return (
    <div className="overflow-x-auto sheet-scroll">
      <table className="w-full min-w-[660px] border-collapse text-left text-[13px]">
        <thead>
          <tr className="bg-[#F8FAFC] text-[#64748B] font-mono text-[11px]">
            <th className="border border-[#E2E8F0] px-2.5 py-2 w-10 text-center">#</th>
            <th className="border border-[#E2E8F0] px-3 py-2">B · Cash &amp; Burn Line Item</th>
            <th className="border border-[#E2E8F0] px-3 py-2 w-48 text-right">C · Amount</th>
            <th className="border border-[#E2E8F0] px-3 py-2 w-44">D · Source / Formula</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([label, amount, formula, isInput, isTotal], idx) => (
            <tr key={label} className={isTotal ? 'bg-[#FAFBFD]' : 'hover:bg-[#FAFBFD]'}>
              <td className="border border-[#E2E8F0] px-2.5 py-2.5 text-center font-mono text-[11px] text-[#94A3B8] bg-[#F8FAFC]">
                {idx + 5}
              </td>
              <td
                className={`border border-[#E2E8F0] px-3 py-2.5 ${
                  isTotal ? 'font-semibold text-[#0F1D36]' : 'text-[#334155]'
                }`}
              >
                {label}
              </td>
              <td
                className={`border border-[#E2E8F0] px-3 py-2.5 text-right font-mono tabular-nums font-semibold ${
                  isInput
                    ? 'bg-[#FEF9C3] text-[#0F1D36]'
                    : isTotal
                      ? 'text-[#0F1D36] bg-[#FEF7ED]'
                      : 'text-[#0F1D36]'
                }`}
              >
                {amount}
              </td>
              <td className="border border-[#E2E8F0] px-3 py-2.5 font-mono text-[11.5px] text-[#64748B]">
                {formula}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function AttorneyPrepTabView() {
  const questions = [
    ['Q01', 'Top 10', 'What exact date starts my grace clock—notice date, garden-leave end, or final paycheck?'],
    ['Q02', 'Top 10', 'Does my current CBP I-94 or passport expiry truncate my 60-day grace window?'],
    ['Q03', 'Top 10', 'If DHS finalizes Docket USCIS-2026-0364 while I am searching, what is my immediate filing trigger?'],
    ['Q04', 'Top 10', 'Can I start work on H-1B transfer receipt notice, or should I wait for premium approval?'],
    ['Q05', 'Top 10', 'How does this layoff affect my spouse’s H-4/L-2 status and EAD work authorization?'],
    ['Q06', 'Top 10', 'If I file a B-2 change-of-status bridge on Day 50, how does that affect a later employer transfer?'],
    ['Q14', 'Green Card', 'Is my approved I-140 past 180 days, and how do I preserve my priority date on transfer?'],
  ];

  return (
    <div className="overflow-x-auto sheet-scroll">
      <table className="w-full min-w-[680px] border-collapse text-left text-[13px]">
        <thead>
          <tr className="bg-[#F8FAFC] text-[#64748B] font-mono text-[11px]">
            <th className="border border-[#E2E8F0] px-3 py-2 w-16">A · ID</th>
            <th className="border border-[#E2E8F0] px-3 py-2 w-28">B · Priority</th>
            <th className="border border-[#E2E8F0] px-3 py-2">C · Consultation Question (25 Total in Sheet)</th>
            <th className="border border-[#E2E8F0] px-3 py-2 w-44">D · Counsel Decision Log</th>
          </tr>
        </thead>
        <tbody>
          {questions.map(([id, priority, q]) => {
            const isTop = priority === 'Top 10';
            return (
              <tr key={id} className="hover:bg-[#FAFBFD]">
                <td className="border border-[#E2E8F0] px-3 py-2.5 font-mono font-semibold text-[#0F1D36]">
                  {id}
                </td>
                <td
                  className={`border border-[#E2E8F0] px-3 py-2.5 font-mono text-[11.5px] font-semibold ${
                    isTop ? 'bg-[#FEF7ED] text-[#9A5311]' : 'text-[#64748B]'
                  }`}
                >
                  {priority}
                </td>
                <td className="border border-[#E2E8F0] px-3 py-2.5 text-[#0F1D36]">{q}</td>
                <td className="border border-[#E2E8F0] px-3 py-2.5 bg-[#FEF9C3]/60 font-mono text-[11.5px] text-[#64748B]">
                  [Record attorney answer]
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function RuleWatchTabView() {
  const items = [
    [
      'DHS Docket USCIS-2026-0364 (RIN 1615-AD22)',
      'Proposed Rule: Eliminating the Discretionary 60-Day Grace Period',
      'Published Sept. 11, 2026 · No Final Rule as of Dec 7, 2026',
      'Plan under BOTH Scenario A & Scenario B',
    ],
    [
      '8 CFR 214.1(l)(2) Current Baseline',
      'Discretionary up-to-60-day post-cessation grace period',
      'Active as of Dec 7, 2026 (subject to I-94 cap)',
      'Confirm eligibility with counsel on Day 1',
    ],
    [
      'H-1B Petition Fee Litigation Watch',
      'Employer filing fee structure & injunction / court updates',
      'Monitored in Appendix A & Rule Watch Log',
      'Verify employer transfer budget on Call 1',
    ],
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-start gap-2.5 bg-[#FEF7ED] border border-[#F3D2B3] rounded-md p-3.5 text-[12.5px] text-[#9A5311]">
        <AlertCircle aria-hidden="true" className="w-4 h-4 shrink-0 mt-0.5 text-[#D9822B]" />
        <p>
          <span className="font-semibold">VERIFY Box (Dec 7, 2026):</span> No final rule had been
          published on Docket USCIS-2026-0364 as of Dec 7, 2026. Buyers receive free notification and
          access to the updated edition if a final rule is published.
        </p>
      </div>

      <div className="overflow-x-auto sheet-scroll">
        <table className="w-full min-w-[680px] border-collapse text-left text-[13px]">
          <thead>
            <tr className="bg-[#F8FAFC] text-[#64748B] font-mono text-[11px]">
              <th className="border border-[#E2E8F0] px-3 py-2 w-56">A · Docket / Authority</th>
              <th className="border border-[#E2E8F0] px-3 py-2">B · Subject</th>
              <th className="border border-[#E2E8F0] px-3 py-2 w-56">C · Status (Dec 7, 2026)</th>
              <th className="border border-[#E2E8F0] px-3 py-2 w-52">D · Action Trigger</th>
            </tr>
          </thead>
          <tbody>
            {items.map(([docket, subject, status, action]) => (
              <tr key={docket} className="hover:bg-[#FAFBFD]">
                <td className="border border-[#E2E8F0] px-3 py-2.5 font-mono text-[12px] font-semibold text-[#0F1D36]">
                  {docket}
                </td>
                <td className="border border-[#E2E8F0] px-3 py-2.5 text-[#334155]">{subject}</td>
                <td className="border border-[#E2E8F0] px-3 py-2.5 text-[12.5px] font-medium text-[#0F1D36]">
                  {status}
                </td>
                <td className="border border-[#E2E8F0] px-3 py-2.5 text-[12.5px] text-[#9A5311] font-medium">
                  <span className="inline-flex items-center gap-1.5">
                    <Check aria-hidden="true" className="w-3.5 h-3.5 text-[#D9822B] shrink-0" />
                    {action}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
