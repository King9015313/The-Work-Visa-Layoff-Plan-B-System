import test from 'node:test';
import assert from 'node:assert/strict';
import { evaluateReadinessAudit, validateCheckoutForm } from './readinessAudit';

test('evaluates 0-5 readiness audit scores into accurate tiers', () => {
  assert.equal(evaluateReadinessAudit([]).tier, 'high-exposure');
  assert.equal(evaluateReadinessAudit(['docs']).score, 1);
  assert.equal(evaluateReadinessAudit(['docs', 'i94']).tier, 'partial-coverage');
  assert.equal(evaluateReadinessAudit(['docs', 'i94', 'sponsors']).score, 3);
  assert.equal(evaluateReadinessAudit(['docs', 'i94', 'sponsors', 'attorney']).tier, 'solid-start');
  assert.equal(
    evaluateReadinessAudit(['docs', 'i94', 'sponsors', 'attorney', 'runway']).score,
    5,
  );
});

test('deduplicates repeated audit IDs', () => {
  const result = evaluateReadinessAudit(['docs', 'docs', 'i94']);
  assert.equal(result.score, 2);
});

test('validates checkout form strictly', () => {
  const empty = validateCheckoutForm('', '');
  assert.equal(empty.isValid, false);
  assert.ok(empty.errors.fullName);
  assert.ok(empty.errors.email);

  const badEmail = validateCheckoutForm('Priya Sharma', 'not-an-email');
  assert.equal(badEmail.isValid, false);
  assert.equal(badEmail.errors.fullName, undefined);
  assert.ok(badEmail.errors.email);

  const valid = validateCheckoutForm('Priya Sharma', 'priya.personal@gmail.com');
  assert.equal(valid.isValid, true);
  assert.deepEqual(valid.errors, {});
});
