import { test } from 'node:test';
import assert from 'node:assert/strict';
import risks from '../src/register.json' with { type: 'json' };
import { rating } from '../src/rating.js';

test('the ten original NexaCloud records match the displayed scores and ratings', () => {
  assert.equal(new Set(risks.map(r => r.id)).size, 10);
  assert.equal(risks.length, 10);
  for (const risk of risks) {
    assert.equal(risk.score, risk.likelihood * risk.impact);
    assert.equal(risk.rating, rating(risk.score).toUpperCase());
  }
});

test('risk bands change at the Python scorer thresholds', () => {
  assert.deepEqual([1, 5, 6, 9, 10, 19, 20, 25].map(rating),
    ['Low', 'Low', 'Medium', 'Medium', 'High', 'High', 'Critical', 'Critical']);
});