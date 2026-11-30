// Regression: ISSUE-002 — questionnaire accepted and saved an invalid alerts email
// Found by /qa on 2026-11-30
// Report: .gstack/qa-reports/run-20261130T141037Z/qa-report-montaigue.github.io-2026-11-30.md
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { isOptionalEmailValid } from '../js/logic.js';

test('optional email: empty or blank is fine, it is optional', () => {
  assert.equal(isOptionalEmailValid(''), true);
  assert.equal(isOptionalEmailValid('   '), true);
  assert.equal(isOptionalEmailValid(undefined), true);
});

test('optional email: a real-looking address passes', () => {
  assert.equal(isOptionalEmailValid('mo@example.de'), true);
  assert.equal(isOptionalEmailValid(' mo@example.de '), true);
});

test('optional email: typos that would lose event alerts are rejected', () => {
  for (const bad of ['not-an-email', 'mo@', '@example.de', 'mo@example', 'mo example@x.de']) {
    assert.equal(isOptionalEmailValid(bad), false, bad);
  }
});
