#!/usr/bin/env node
/**
 * Automated verification suite for Balance Clear's integer DP planner.
 * Ensures 100% exact clearing, minimum step counts, largest-first ordering,
 * tax-inclusive/exclusive handling, and honest below-minimum / gap detection.
 */

import assert from 'node:assert/strict';
import { getRegionByCode } from '../algorithm/tiers-data.js';
import {
  computeClearingPlan,
  parseBalanceToMinor,
  parseTaxRateScaled4
} from '../algorithm/planner.js';

const cases = [
  { region: 'USA', balance: '2.37', tax: '0', expectStatus: 'exactZero', expectSteps: 3, expectPrices: [119, 89, 29] },
  { region: 'DEU', balance: '3.37', tax: '0', expectStatus: 'exactZero', expectSteps: 3, expectPrices: [119, 119, 99] },
  { region: 'RUS', balance: '203', tax: '0', expectStatus: 'exactZero', expectSteps: 4, expectPrices: [5500, 5000, 4900, 4900] },
  { region: 'RUS', balance: '95', tax: '0', expectStatus: 'exactZero', expectSteps: 2, expectPrices: [5500, 4000] },
  { region: 'RUS', balance: '81', tax: '0', expectStatus: 'partialWithFallback' },
  { region: 'RUS', balance: '10', tax: '0', expectStatus: 'belowMinimum' },
  { region: 'CAN', balance: '3.45', tax: '5', expectStatus: 'exactZero', expectSteps: 3 },
  { region: 'CHN', balance: '7.80', tax: '0', expectStatus: 'exactZero' },
  { region: 'JPN', balance: '230', tax: '0', expectStatus: 'exactZero', expectSteps: 2, expectPrices: [170, 60] },
  { region: 'USA', balance: '0.18', tax: '0', expectStatus: 'belowMinimum' }
];

for (const tc of cases) {
  const region = getRegionByCode(tc.region);
  assert.ok(region, `Missing region ${tc.region}`);
  const bal = parseBalanceToMinor(tc.balance, region.minorUnitScale);
  const plan = computeClearingPlan({
    targetMinor: bal,
    region,
    taxRatePercent: region.isTaxExclusive ? tc.tax : '0'
  });

  assert.equal(plan.status, tc.expectStatus, `${tc.region} ${tc.balance}: expected ${tc.expectStatus}, got ${plan.status}`);

  if (tc.expectStatus === 'exactZero') {
    const sum = plan.steps.reduce((acc, s) => acc + s.expectedDeductionMinor, 0);
    assert.equal(sum, bal, `${tc.region} ${tc.balance}: step sum ${sum} !== balance ${bal}`);

    // 验证同步数下前面金额大优先（非递增顺序）
    for (let i = 1; i < plan.steps.length; i++) {
      assert.ok(
        plan.steps[i - 1].expectedDeductionMinor >= plan.steps[i].expectedDeductionMinor,
        `${tc.region} ${tc.balance}: steps must be ordered largest-first`
      );
    }

    if (tc.expectSteps !== undefined) {
      assert.equal(plan.steps.length, tc.expectSteps, `${tc.region} ${tc.balance}: expected ${tc.expectSteps} steps, got ${plan.steps.length}`);
    }
    if (tc.expectPrices) {
      assert.deepEqual(
        plan.steps.map((s) => s.expectedDeductionMinor),
        tc.expectPrices,
        `${tc.region} ${tc.balance}: unexpected tier sequence`
      );
    }
  }
}

console.log(`PASS: All ${cases.length} exact-zero planner test cases verified.`);
