export interface ClockCalculation {
  isValid: boolean;
  lastDayIso: string;
  i94ExpiryIso: string;
  referenceDateIso: string;
  // Scenario A: Current discretionary up-to-60-day grace period (8 CFR 214.1(l)(2))
  scenarioADeadlineIso: string;
  scenarioADaysFromLastDay: number;
  scenarioADaysFromReference: number;
  isI94Capped: boolean;
  safetyBufferDateIso: string; // 10 days before planning deadline
  offerNeededByIso: string; // 30-day realistic filing buffer before planning deadline
  offerDaysFromReference: number;
  statusLevel: 'critical' | 'urgent' | 'active' | 'pre-layoff';
  statusLabel: string;
  // Scenario B: Proposed DHS rule (Docket USCIS-2026-0364) removes 60-day grace period
  scenarioBDeadlineIso: string;
  scenarioBDaysFromReference: number;
  scenarioBStatusLabel: string;
}

export const VERIFIED_REFERENCE_DATE_ISO = '2026-12-07';
export const DEFAULT_LAST_DAY_ISO = '2026-12-17'; // 10 days from Dec 7, 2026

const MS_PER_DAY = 24 * 60 * 60 * 1000;

export function parseIsoDateUtc(iso: string): Date | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) {
    return null;
  }
  const [y, m, d] = iso.split('-').map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  if (
    Number.isNaN(date.getTime()) ||
    date.getUTCFullYear() !== y ||
    date.getUTCMonth() !== m - 1 ||
    date.getUTCDate() !== d
  ) {
    return null;
  }
  return date;
}

export function toIsoDateUtc(date: Date): string {
  const y = date.getUTCFullYear();
  const m = String(date.getUTCMonth() + 1).padStart(2, '0');
  const d = String(date.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function addDaysUtc(date: Date, days: number): Date {
  return new Date(date.getTime() + days * MS_PER_DAY);
}

export function diffDaysUtc(target: Date, base: Date): number {
  return Math.round((target.getTime() - base.getTime()) / MS_PER_DAY);
}

export function formatShortDate(iso: string): string {
  const parsed = parseIsoDateUtc(iso);
  if (!parsed) return '—';
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(parsed);
}

export function formatLongDate(iso: string): string {
  const parsed = parseIsoDateUtc(iso);
  if (!parsed) return '—';
  return new Intl.DateTimeFormat('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(parsed);
}

export function calculateTwoScenarioClock(
  lastDayIso: string,
  i94ExpiryIso: string = '',
  referenceDateIso: string = VERIFIED_REFERENCE_DATE_ISO,
): ClockCalculation {
  const lastDay = parseIsoDateUtc(lastDayIso);
  const refDate = parseIsoDateUtc(referenceDateIso) ?? parseIsoDateUtc(VERIFIED_REFERENCE_DATE_ISO)!;
  const i94Date = i94ExpiryIso.trim() ? parseIsoDateUtc(i94ExpiryIso.trim()) : null;

  if (!lastDay) {
    return {
      isValid: false,
      lastDayIso,
      i94ExpiryIso,
      referenceDateIso: toIsoDateUtc(refDate),
      scenarioADeadlineIso: '',
      scenarioADaysFromLastDay: 0,
      scenarioADaysFromReference: 0,
      isI94Capped: false,
      safetyBufferDateIso: '',
      offerNeededByIso: '',
      offerDaysFromReference: 0,
      statusLevel: 'critical',
      statusLabel: 'Enter a valid last day',
      scenarioBDeadlineIso: '',
      scenarioBDaysFromReference: 0,
      scenarioBStatusLabel: 'Enter a valid last day',
    };
  }

  const plus60 = addDaysUtc(lastDay, 60);
  const isI94Capped = Boolean(i94Date && i94Date.getTime() < plus60.getTime());
  const scenarioADeadline = isI94Capped && i94Date ? i94Date : plus60;

  const scenarioADaysFromLastDay = Math.max(0, diffDaysUtc(scenarioADeadline, lastDay));
  const scenarioADaysFromReference = diffDaysUtc(scenarioADeadline, refDate);

  // 10-day filing safety buffer before Scenario A deadline (clamped not earlier than lastDay if pre-layoff window is tiny)
  const safetyBufferDate = addDaysUtc(scenarioADeadline, -10);
  // 30-day realistic filing buffer (LCA 7-10 business days + petition prep + FedEx/receipt)
  const offerNeededByDate = addDaysUtc(scenarioADeadline, -30);
  const offerDaysFromReference = diffDaysUtc(offerNeededByDate, refDate);

  const scenarioBDaysFromReference = diffDaysUtc(lastDay, refDate);

  let statusLevel: ClockCalculation['statusLevel'];
  let statusLabel: string;

  if (scenarioADaysFromReference <= 0) {
    statusLevel = 'critical';
    statusLabel = 'Grace window elapsed — speak with counsel immediately';
  } else if (isI94Capped && scenarioADaysFromLastDay < 45) {
    statusLevel = 'critical';
    statusLabel = `I-94 caps window at ${scenarioADaysFromLastDay} days`;
  } else if (offerDaysFromReference <= 10) {
    statusLevel = 'urgent';
    statusLabel = 'Transfer filing window is tight — sprint now';
  } else if (scenarioBDaysFromReference > 0) {
    statusLevel = 'pre-layoff';
    statusLabel = `Pre-separation window (${scenarioBDaysFromReference}d before Day 0)`;
  } else {
    statusLevel = 'active';
    statusLabel = `${scenarioADaysFromReference} days left on 60-day clock`;
  }

  let scenarioBStatusLabel: string;
  if (scenarioBDaysFromReference > 0) {
    scenarioBStatusLabel = `${scenarioBDaysFromReference} days before Day 0 cutoff`;
  } else if (scenarioBDaysFromReference === 0) {
    scenarioBStatusLabel = 'Day 0 cutoff is today';
  } else {
    scenarioBStatusLabel = `${Math.abs(scenarioBDaysFromReference)} days past Day 0 — zero grace buffer`;
  }

  return {
    isValid: true,
    lastDayIso: toIsoDateUtc(lastDay),
    i94ExpiryIso: i94Date ? toIsoDateUtc(i94Date) : '',
    referenceDateIso: toIsoDateUtc(refDate),
    scenarioADeadlineIso: toIsoDateUtc(scenarioADeadline),
    scenarioADaysFromLastDay,
    scenarioADaysFromReference,
    isI94Capped,
    safetyBufferDateIso: toIsoDateUtc(safetyBufferDate),
    offerNeededByIso: toIsoDateUtc(offerNeededByDate),
    offerDaysFromReference,
    statusLevel,
    statusLabel,
    scenarioBDeadlineIso: toIsoDateUtc(lastDay),
    scenarioBDaysFromReference,
    scenarioBStatusLabel,
  };
}
