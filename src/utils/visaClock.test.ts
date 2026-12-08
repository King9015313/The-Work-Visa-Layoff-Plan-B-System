import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateTwoScenarioClock,
  DEFAULT_LAST_DAY_ISO,
  VERIFIED_REFERENCE_DATE_ISO,
  formatShortDate,
} from './visaClock';

test('calculates standard 60-day Scenario A and Day-0 Scenario B from default date', () => {
  const result = calculateTwoScenarioClock(
    DEFAULT_LAST_DAY_ISO,
    '',
    VERIFIED_REFERENCE_DATE_ISO,
  );

  assert.equal(result.isValid, true);
  assert.equal(result.isI94Capped, false);
  assert.equal(result.scenarioADeadlineIso, '2027-02-15');
  assert.equal(result.scenarioADaysFromLastDay, 60);
  assert.equal(result.scenarioADaysFromReference, 70);
  assert.equal(result.offerNeededByIso, '2027-01-16');
  assert.equal(result.safetyBufferDateIso, '2027-02-05');
  assert.equal(result.scenarioBDeadlineIso, '2026-12-17');
  assert.equal(result.scenarioBDaysFromReference, 10);
  assert.equal(result.statusLevel, 'pre-layoff');
});

test('caps Scenario A deadline when I-94 expiry is earlier than +60 days', () => {
  const result = calculateTwoScenarioClock(
    '2026-12-17',
    '2027-01-25',
    '2026-12-07',
  );

  assert.equal(result.isValid, true);
  assert.equal(result.isI94Capped, true);
  assert.equal(result.scenarioADeadlineIso, '2027-01-25');
  assert.equal(result.scenarioADaysFromLastDay, 39);
  assert.equal(result.offerNeededByIso, '2026-12-26');
  assert.equal(result.safetyBufferDateIso, '2027-01-15');
  assert.equal(result.statusLevel, 'critical');
});

test('does not cap Scenario A when I-94 expiry is after +60 days', () => {
  const result = calculateTwoScenarioClock(
    '2026-12-17',
    '2027-11-30',
    '2026-12-07',
  );

  assert.equal(result.isValid, true);
  assert.equal(result.isI94Capped, false);
  assert.equal(result.scenarioADeadlineIso, '2027-02-15');
});

test('detects active post-layoff window and urgent offer cutoff', () => {
  // Laid off 22 days ago (Nov 15, 2026) relative to Dec 7, 2026
  const result = calculateTwoScenarioClock('2026-11-15', '', '2026-12-07');

  assert.equal(result.isValid, true);
  assert.equal(result.scenarioADeadlineIso, '2027-01-14');
  assert.equal(result.scenarioADaysFromReference, 38);
  assert.equal(result.offerNeededByIso, '2026-12-15');
  assert.equal(result.offerDaysFromReference, 8);
  assert.equal(result.statusLevel, 'urgent');
  assert.equal(result.scenarioBDaysFromReference, -22);
});

test('handles invalid dates safely without crashing', () => {
  const result = calculateTwoScenarioClock('not-a-date', '', '2026-12-07');
  assert.equal(result.isValid, false);
  assert.equal(formatShortDate('invalid'), '—');
  assert.equal(formatShortDate('2027-02-15'), 'Feb 15, 2027');
});
