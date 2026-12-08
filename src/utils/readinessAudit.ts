export interface AuditEvaluation {
  score: number;
  total: number;
  tier: 'high-exposure' | 'partial-coverage' | 'solid-start';
  headline: string;
  diagnosis: string;
  ctaLabel: string;
}

export function evaluateReadinessAudit(checkedIds: string[], total: number = 5): AuditEvaluation {
  const uniqueChecked = new Set(checkedIds);
  const score = Math.min(total, Math.max(0, uniqueChecked.size));

  if (score <= 1) {
    return {
      score,
      total,
      tier: 'high-exposure',
      headline: 'High Day-1 Exposure — A sudden laptop lock would cost you 10–15 days.',
      diagnosis:
        'Without off-laptop immigration copies, verified I-94 dates, and an independent attorney quote, the first two weeks after notice get swallowed by document recovery and reactive calls. The full 30-point audit and 7-day prep sprint inside the Bonus Pack closes these gaps before anything happens.',
      ctaLabel: 'Close These Gaps Today — $49',
    };
  }

  if (score <= 3) {
    return {
      score,
      total,
      tier: 'partial-coverage',
      headline: 'Partial Coverage — Missing pieces will slow down a transfer filing.',
      diagnosis:
        'You have handled the basics, but transfer timelines break on the missing links: unvetted sponsor lists, unknown COBRA/severance runway math, or walking into a $400/hr consult without structured questions. Run the full 30-point diagnostic and load your real dates into the Command Center.',
      ctaLabel: 'Complete Your 30-Point Plan B — $49',
    };
  }

  if (score === 4) {
    return {
      score,
      total,
      tier: 'solid-start',
      headline: 'Strong Foundation — One blind spot still left to lock down.',
      diagnosis:
        'You are ahead of most work-visa holders, yet one missing document, outdated I-94 assumption, or Scenario B contingency gap can still derail a 30-day filing buffer. Use the 8-tab Command Center and 25-question Attorney Toolkit to make your plan airtight.',
      ctaLabel: 'Lock In Your Complete System — $49',
    };
  }

  return {
    score,
    total,
    tier: 'solid-start',
    headline: '5/5 on the Quick Check — Now Stress-Test All 6 Pillars & Scenario B.',
    diagnosis:
      'Strong baseline discipline. The full 30-Minute Readiness Audit inside the Bonus Pack tests 25 additional failure points across dependent status (H-4/L-2), green card continuity (PERM/I-140/I-485), equity/severance negotiation traps, and zero-grace-period Scenario B triggers.',
    ctaLabel: 'Get the Full 30-Point System — $49',
  };
}

export interface CheckoutValidation {
  isValid: boolean;
  errors: {
    fullName?: string;
    email?: string;
  };
}

export function validateCheckoutForm(fullName: string, email: string): CheckoutValidation {
  const errors: CheckoutValidation['errors'] = {};
  const trimmedName = fullName.trim();
  const trimmedEmail = email.trim();

  if (trimmedName.length < 2) {
    errors.fullName = 'Please enter your name for the receipt and update notice.';
  }

  if (!trimmedEmail) {
    errors.email = 'Please enter the email address where your download link should be sent.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmedEmail)) {
    errors.email = 'Please enter a valid personal email address (avoid corporate work email).';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
