export interface PlaybookChapter {
  id: string;
  label: string;
  title: string;
  pages: string;
  summary: string;
  highlights: string[];
}

export interface AuditQuestion {
  id: string;
  pillar: string;
  statement: string;
  whyItMatters: string;
}

export interface FaqItem {
  id: string;
  question: string;
  shortAnswer: string;
  details: string[];
}

export const COMPARISON_ROWS = [
  {
    dimension: 'First 24 Hours After Notice',
    panicLead: 'Laptop locks before you export files:',
    panic: 'Scrambling on Reddit & Blind while I-797s, LCA, and written separation dates disappear behind IT offboarding.',
    systemLead: '10-Minute Quick Start + 19-Doc Vault:',
    system: 'Pull every critical immigration, payroll, and HR record before signing anything or losing corporate access.',
  },
  {
    dimension: 'Calculating Your Real Deadline',
    panicLead: 'Assuming "60 days" means 60 days to search:',
    panic: 'Missing silent I-94 caps, 7–10 business day LCA timelines, and DHS proposal risk.',
    systemLead: 'Enter 2 dates once in the Clock tab:',
    system: 'Auto-calculates Scenario A (+60d or I-94 cap), Offer-Needed-By (-30d buffer), and Scenario B (Day 0).',
  },
  {
    dimension: 'Paid Immigration Attorney Call',
    panicLead: 'Burning 35 minutes on basic intake:',
    panic: 'Spending a $400/hr consult reciting dates, hunting receipts, and forgetting key questions.',
    systemLead: '1-page fact sheet + 25 prioritized questions:',
    system: 'Top 10 priority prompts highlighted so your entire paid hour goes straight to legal strategy.',
  },
  {
    dimension: 'Job Search & Employer Triage',
    panicLead: 'Applying blindly to non-sponsors:',
    panic: 'Wasting 3 weeks in interview loops with employers who quietly paused visa transfers.',
    systemLead: 'Tier A/B/C Sponsor Hunt CRM + scripts:',
    system: 'Focus immediately on proven fast sponsors and confirm transfer policy on Call 1.',
  },
  {
    dimension: 'Cost of One Avoidable Mistake',
    panicLead: '$300–$500/hr wasted + $5,000+ traps:',
    panic: 'Unprepared consults, missed COBRA/ACA windows, rushed severance signatures, or emergency relocation.',
    systemLead: '$49 Launch Price ($199 regular):',
    system: 'One-time payment. Private local files + free Rule Watch revision if DHS publishes a final rule.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'legal-advice',
    question: 'Is this legal advice or a replacement for an immigration attorney?',
    shortAnswer: 'No—this is an educational execution organizer built to make your paid attorney consult 3x more effective.',
    details: [
      'Not a law firm and not legal advice; creates no attorney-client relationship.',
      'Organizes your exact dates, 19-document vault, and 25 prioritized questions before you speak with counsel.',
      'Helps you spend a $300–$500/hr consultation on legal strategy instead of basic fact gathering.',
    ],
  },
  {
    id: 'not-laid-off-yet',
    question: 'I haven’t been laid off yet—should I still buy this now?',
    shortAnswer: 'Yes—pre-layoff is when this system gives you the highest leverage and protection.',
    details: [
      'Most costly errors happen in the first 4 hours when IT locks your corporate laptop.',
      'If DHS finalizes Scenario B (removing the 60-day grace period), advance preparation becomes critical.',
      'Includes the 30-Minute Readiness Audit (30 points across 6 pillars) + a quiet 7-day prep sprint.',
    ],
  },
  {
    id: 'dhs-rule-change',
    question: 'What happens if DHS finalizes the rule removing the 60-day grace period?',
    shortAnswer: 'Your Clock tab already plans for both scenarios—and buyers get the revised edition free if a final rule publishes.',
    details: [
      'Verified Dec 7, 2026: DHS Docket USCIS-2026-0364 (proposed Sept. 11, 2026) had no final rule published yet.',
      'The current discretionary up-to-60-day grace period remains in effect, subject to I-94 limits.',
      'Every buyer receives automatic email notification and free access to the updated edition if a final rule is published.',
    ],
  },
  {
    id: 'google-sheets',
    question: 'Does the Command Center work in Google Sheets as well as Excel?',
    shortAnswer: 'Yes—it works seamlessly in Microsoft Excel, Google Sheets, and Apple Numbers.',
    details: [
      'Delivered as a clean, macro-free .xlsx file built with universal spreadsheet formulas.',
      'Import directly into private Google Drive via File → Import in under 30 seconds.',
      'Zero scripts, zero plugins, and zero compatibility lock-in.',
    ],
  },
  {
    id: 'privacy',
    question: 'Is my immigration data private? Do I have to create an account?',
    shortAnswer: '100% private local files—no cloud dashboard, no account, and zero data tracking.',
    details: [
      'Download all 3 files directly to your personal device or private personal Google Drive.',
      'Your I-94 dates, pay stubs, severance numbers, and attorney notes never touch our servers.',
    ],
  },
  {
    id: 'h4-greencard-severance',
    question: 'Does this cover H-4 dependents, green card (PERM/I-140/I-485), and severance?',
    shortAnswer: 'Yes—all three are covered with dedicated checklists and attorney consultation prompts.',
    details: [
      'Family & Dependents (Ch. 6): H-4 / L-2 status linkage, EAD stop-work triggers, and pending-filing travel traps.',
      'Green Card Continuity (Ch. 7): PERM stage, approved I-140 (180-day rule / priority date), and pending I-485 (AC21).',
      'Money & HR (Ch. 1 & 5): Written termination dates, garden leave, severance review timing, and COBRA vs. ACA windows.',
    ],
  },
  {
    id: 'f1-opt',
    question: 'Does this work for F-1 OPT or STEM OPT?',
    shortAnswer: 'No—save your $49 if you are on F-1 OPT or STEM OPT.',
    details: [
      'OPT follows separate 90/150 unemployment-day accumulation and SEVIS/DSO reporting rules outside 8 CFR 214.1(l)(2).',
      'This edition is built specifically for H-1B, H-1B1, L-1, O-1, TN, and E-1/E-2/E-3 work-visa holders and dependents.',
    ],
  },
];

export const PLAYBOOK_CHAPTERS: PlaybookChapter[] = [
  {
    id: 'quick-start',
    label: 'Quick Start',
    title: 'Your First 10 Minutes',
    pages: 'pp. 2–3',
    summary:
      'Immediate triage sequence to stabilize your clock, lock down personal copies before IT offboarding, and open your Command Center without doomscrolling.',
    highlights: [
      '7-step stabilization checklist ordered by time sensitivity',
      'What NOT to sign, post, or agree to on Day 0',
      'How to enter your two baseline dates once to auto-date all 55+ tasks',
    ],
  },
  {
    id: 'ch-1',
    label: 'Chapter 1',
    title: 'The First 24 Hours',
    pages: 'pp. 4–6',
    summary:
      'Protect your immigration record, written termination date, and severance review window before corporate access shuts off.',
    highlights: [
      'The 19-document personal vault extraction list (I-797s, LCA, pay stubs, W-2s)',
      'Clarifying payroll end date vs. bona fide termination date with HR',
      'Severance, garden leave, and non-disparagement questions for counsel',
    ],
  },
  {
    id: 'ch-2',
    label: 'Chapter 2',
    title: 'Understanding Your Clock & The Rule Watch',
    pages: 'pp. 7–9',
    summary:
      'Plain-English breakdown of 8 CFR 214.1(l)(2), I-94 truncation traps, and dual-scenario planning under DHS Docket USCIS-2026-0364.',
    highlights: [
      'Scenario A (current discretionary up-to-60-day grace period) vs. Scenario B (zero grace period)',
      'Why your actual transfer deadline is Day 30, not Day 60 (LCA + filing buffer)',
      'How I-94 expiry dates silently override your 60-day calculation',
    ],
  },
  {
    id: 'ch-3',
    label: 'Chapter 3',
    title: 'The Plan B Map (4 Paths)',
    pages: 'pp. 10–12',
    summary:
      'Decision matrix comparing the four practical legal-status pathways to discuss with your licensed immigration attorney.',
    highlights: [
      'Path 1: New employer petition / H-1B transfer or TN/E/O-1 filing',
      'Path 2: Dependent status bridge (H-4, L-2, O-3, TD) & work authorization rules',
      'Path 3: Change-of-status bridge (B-1/B-2 or F-1) & Path 4: Planned US exit / remote consular return',
    ],
  },
  {
    id: 'ch-4',
    label: 'Chapter 4',
    title: 'Sponsor Hunt Sprint',
    pages: 'pp. 13–15',
    summary:
      'A high-velocity, tier-based job search architecture built specifically for candidates who need an LCA and petition filed inside 30 days.',
    highlights: [
      'Sorting employers into Tier A (fast proven sponsors), Tier B (case-by-case), and Tier C (avoid during clock)',
      'Weekly outreach quotas, recruiter qualification phrasing, and timeline framing',
      'Handling start-date negotiation and premium processing requests without losing leverage',
    ],
  },
  {
    id: 'ch-5',
    label: 'Chapter 5',
    title: 'Money Runway for 60 Days',
    pages: 'pp. 16–18',
    summary:
      'Cash-flow triage covering severance timing, COBRA vs. ACA Marketplace deadlines, relocation costs, and attorney retainers.',
    highlights: [
      'Calculating true burn rate after subtracting fixed one-time legal and moving costs',
      'COBRA 60-day retroactive election window vs. Special Enrollment Period rules',
      '401(k) rollover, RSU vesting cutoff, and tax-withholding checklist',
    ],
  },
  {
    id: 'ch-6',
    label: 'Chapter 6',
    title: 'Family & Household',
    pages: 'pp. 19–21',
    summary:
      'Coordinating dependent status, EAD expirations, lease break clauses, school continuity, and international travel restrictions.',
    highlights: [
      'H-4 / L-2 dependent status linkage and EAD stop-work triggers to confirm with counsel',
      'Why international travel during a pending filing can abandon a change of status',
      'Lease negotiation, auto-loan, and emergency power-of-attorney prep',
    ],
  },
  {
    id: 'ch-7',
    label: 'Chapter 7',
    title: 'The Attorney Toolkit (25 Questions)',
    pages: 'pp. 22–24',
    summary:
      'Walk into a $300–$500 paid consultation with a 1-page fact sheet and 25 prioritized questions so you spend the hour on strategy, not intake.',
    highlights: [
      'Top 10 priority questions highlighted for a 30- or 60-minute consult',
      'Green card continuity prompts (PERM, approved I-140, pending I-485 & AC21 portability)',
      'Flat-fee vs. hourly engagement checklist and red flags when hiring independent counsel',
    ],
  },
  {
    id: 'ch-8',
    label: 'Chapter 8',
    title: '12 Core HR, Recruiter & Landlord Scripts',
    pages: 'pp. 25–26',
    summary:
      'Calm, concise, non-desperate wording for the hardest emails and calls during a work-visa transition.',
    highlights: [
      'HR separation date verification & personal immigration file request',
      'Recruiter sponsorship verification & expedited interview loop framing',
      'Landlord lease flexibility and lender hardship notification templates',
    ],
  },
  {
    id: 'ch-9',
    label: 'Chapter 9 & Appendices A–D',
    title: 'After You Land + Rule Watch Log, Glossary & Official Links',
    pages: 'pp. 27–30',
    summary:
      'Receipt-notice onboarding checks plus four structured reference appendices verified December 7, 2026.',
    highlights: [
      'Chapter 9: I-797 receipt verification, I-94 reconciliation, and porting start-date checklist',
      'Appendix A: Rule Watch Log (Docket USCIS-2026-0364 / RIN 1615-AD22 & H-1B fee litigation)',
      'Appendices B–D: Plain-English Glossary, Official USCIS/DOL/CBP Links, Disclaimer & Change Log',
    ],
  },
];

export const COMMAND_CENTER_TABS = [
  { id: 'start-here', label: 'Start Here', shortLabel: 'Start Here', badge: '5 steps' },
  { id: 'clock', label: 'Clock', shortLabel: 'Clock', badge: 'Auto' },
  { id: 'tasks', label: 'Tasks', shortLabel: 'Tasks', badge: '55+' },
  { id: 'doc-vault', label: 'Doc Vault', shortLabel: 'Doc Vault', badge: '19+' },
  { id: 'sponsor-hunt', label: 'Sponsor Hunt', shortLabel: 'Sponsor Hunt', badge: 'CRM' },
  { id: 'runway', label: 'Runway', shortLabel: 'Runway', badge: 'Cash' },
  { id: 'attorney-prep', label: 'Attorney Prep', shortLabel: 'Attorney Prep', badge: '25 Qs' },
  { id: 'rule-watch', label: 'Rule Watch', shortLabel: 'Rule Watch', badge: 'Dec ’26' },
] as const;

export type CommandCenterTabId = (typeof COMMAND_CENTER_TABS)[number]['id'];

export const MINI_AUDIT_QUESTIONS: AuditQuestion[] = [
  {
    id: 'docs',
    pillar: 'Document Vault',
    statement: 'Every I-797 approval notice, I-94, LCA, and last 6 pay stubs is saved outside my work laptop.',
    whyItMatters: 'Corporate MDM wipes or locks laptops within 1–4 hours of notice.',
  },
  {
    id: 'i94',
    pillar: 'Status Clock',
    statement: 'I know my exact CBP I-94 "Admit Until" date—and verified whether it expires before my I-797 end date.',
    whyItMatters: 'An earlier I-94 date legally truncates a 60-day grace period with zero warning.',
  },
  {
    id: 'sponsors',
    pillar: 'Sponsor Pipeline',
    statement: 'I maintain a vetted Tier-A list of at least 25 US employers with active recent visa transfer filings.',
    whyItMatters: 'Filtering out non-sponsors after Day 0 burns 10–14 irreplaceable days.',
  },
  {
    id: 'attorney',
    pillar: 'Independent Counsel',
    statement: 'I have an independent immigration attorney identified (not company counsel) with their consult fee on file.',
    whyItMatters: 'Employer counsel represents the company; booking top independent counsel takes 3–7 days.',
  },
  {
    id: 'runway',
    pillar: 'Cash Runway',
    statement: 'I know my exact 60-day cash runway after COBRA or Marketplace healthcare and $3K–$5K legal reserves.',
    whyItMatters: 'Financial fog forces rushed severance signatures and sub-optimal job choices.',
  },
];

export interface GlobalTalentReview {
  id: string;
  name: string;
  role: string;
  country: string;
  visaType: string;
  focusArea: string;
  quote: string;
}

export const GLOBAL_TALENT_REVIEWS: GlobalTalentReview[] = [
  {
    id: 'elena',
    name: 'Elena',
    role: 'Software Engineer',
    country: 'India',
    visaType: 'H-1B',
    focusArea: '60-Day Clock & Roadmap',
    quote:
      'The layoff clock was terrifying. This system provided a clear roadmap that gave me absolute peace of mind.',
  },
  {
    id: 'mateo',
    name: 'Mateo',
    role: 'Product Manager',
    country: 'Brazil',
    visaType: 'L-1',
    focusArea: 'Command Center Deadlines',
    quote:
      'Without the Commander Center, I would have missed critical deadlines. It was a lifesaver for staying compliant.',
  },
  {
    id: 'kenji',
    name: 'Kenji',
    role: 'Data Analyst',
    country: 'Japan',
    visaType: 'O-1',
    focusArea: 'Attorney Prep Toolkit',
    quote:
      'The attorney prep tools made my consultation so much more effective and saved me significant stress.',
  },
  {
    id: 'amira',
    name: 'Amira',
    role: 'Financial Analyst',
    country: 'Egypt',
    visaType: 'TN',
    focusArea: '60-Day Money Runway',
    quote:
      'Navigating the US financial system after a layoff seemed impossible. This tool provided clarity and structure.',
  },
  {
    id: 'liam',
    name: 'Liam',
    role: 'Mechanical Engineer',
    country: 'Ireland',
    visaType: 'O-1',
    focusArea: 'Household & Plan B Clarity',
    quote:
      'The peace of mind this system brought to my living situation and career path is unmatched.',
  },
];

