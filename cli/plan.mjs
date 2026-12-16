#!/usr/bin/env node
/**
 * Balance Clear — Zero-Dependency CLI Exact Clearing Planner
 *
 * Computes the minimum-step exact-zero App Store tier combination for a leftover
 * Apple Account (Apple ID) balance using exact integer dynamic programming.
 * Runs 100% locally with zero network requests and zero Apple ID login.
 *
 * Examples:
 *   node cli/plan.mjs --region USA --balance 2.37 --tax 0
 *   node cli/plan.mjs --region CAN --balance 3.45 --tax 5
 *   node cli/plan.mjs --region DEU --balance 3.37
 *   node cli/plan.mjs --region RUS --balance 203
 *   node cli/plan.mjs --list-regions
 */

import { STORE_REGIONS, getRegionByCode } from '../algorithm/tiers-data.js';
import {
  computeClearingPlan,
  formatMinor,
  parseBalanceToMinor,
  parseTaxRateScaled4
} from '../algorithm/planner.js';

function parseArgs(argv) {
  const out = {};
  for (let i = 0; i < argv.length; i++) {
    const token = argv[i];
    if (token === '--list-regions' || token === '-l') {
      out.listRegions = true;
    } else if (token === '--help' || token === '-h') {
      out.help = true;
    } else if (token === '--json') {
      out.json = true;
    } else if (token === '--region' || token === '-r') {
      out.region = argv[++i];
    } else if (token === '--balance' || token === '-b') {
      out.balance = argv[++i];
    } else if (token === '--tax' || token === '-t') {
      out.tax = argv[++i];
    }
  }
  return out;
}

function printHelp() {
  console.log(`
Balance Clear CLI — Exact Apple ID Balance Clearing Planner (11 Storefronts × 13 Tiers)

Usage:
  node cli/plan.mjs --region <CODE> --balance <AMOUNT> [--tax <PERCENT>] [--json]
  node cli/plan.mjs --list-regions

Options:
  -r, --region <CODE>     Storefront code (USA, CAN, CHN, JPN, HKG, TWN, GBR, DEU, TUR, IND, RUS)
  -b, --balance <AMOUNT>  Remaining Apple Account balance (e.g. 2.37, 203, 7.80)
  -t, --tax <PERCENT>     Sales tax rate for tax-exclusive storefronts USA/CAN (default: 0 for USA, 5 for CAN)
      --json              Output structured JSON result
  -l, --list-regions      List supported storefronts and currency codes
  -h, --help              Show this help message

Examples:
  node cli/plan.mjs --region USA --balance 2.37 --tax 0
  node cli/plan.mjs --region CAN --balance 3.45 --tax 5
  node cli/plan.mjs --region DEU --balance 3.37
  node cli/plan.mjs --region RUS --balance 203

Web calculator: https://balanceclear.net/?utm_source=github&utm_medium=cli
iOS App:        https://apps.apple.com/app/apple-store/id6841493717?pt=119076084&ct=github_readme&mt=8
`.trim());
}

const args = parseArgs(process.argv.slice(2));

if (args.help || (!args.listRegions && (!args.region || !args.balance))) {
  printHelp();
  process.exit(args.help ? 0 : 1);
}

if (args.listRegions) {
  for (const r of STORE_REGIONS) {
    const taxMode = r.isTaxExclusive ? 'tax-exclusive' : 'tax-inclusive';
    console.log(`${r.code}  ${r.currencyCode}  ${r.name.padEnd(26)}  (${taxMode})`);
  }
  process.exit(0);
}

const region = getRegionByCode(args.region);
if (!region) {
  console.error(`Unknown region "${args.region}". Run with --list-regions to see supported codes.`);
  process.exit(1);
}

const balanceMinor = parseBalanceToMinor(args.balance, region.minorUnitScale);
if (balanceMinor === null || balanceMinor <= 0) {
  console.error(`Invalid balance "${args.balance}". Provide a positive decimal number.`);
  process.exit(1);
}

const defaultTax = region.code === 'CAN' ? '5' : '0';
const taxInput = args.tax ?? defaultTax;
const taxScaled4 = region.isTaxExclusive ? parseTaxRateScaled4(taxInput) : 0n;
if (region.isTaxExclusive && taxScaled4 === null) {
  console.error(`Invalid tax rate "${taxInput}". Provide a percentage between 0 and 35.`);
  process.exit(1);
}

const plan = computeClearingPlan({
  targetMinor: balanceMinor,
  region,
  taxRatePercent: region.isTaxExclusive ? taxInput : '0'
});

if (args.json) {
  console.log(
    JSON.stringify(
      {
        region: region.code,
        currency: region.currencyCode,
        balance: formatMinor(balanceMinor, region),
        taxPercent: region.isTaxExclusive ? Number(taxInput) : 0,
        status: plan.status,
        stepCount: plan.steps.length,
        totalCraftCoins: plan.totalCraftCoins,
        roundingRiskSteps: plan.riskyStepCount,
        steps: plan.steps.map((s, idx) => ({
          step: idx + 1,
          tier: `T${String(s.sku.tier).padStart(2, '0')}`,
          preTax: formatMinor(s.baseMinor, region),
          expectedDeduction: formatMinor(s.expectedDeductionMinor, region),
          coins: s.sku.coins,
          hasRoundingRisk: s.isNearBoundary
        })),
        overpayOption: plan.overpayOption
          ? {
              tier: `T${String(plan.overpayOption.sku.tier).padStart(2, '0')}`,
              tierPrice: formatMinor(plan.overpayOption.effectiveMinor, region),
              extraCharge: formatMinor(plan.overpayOption.extraCardChargeMinor, region)
            }
          : null
      },
      null,
      2
    )
  );
  process.exit(0);
}

console.log(`Storefront: ${region.name} (${region.code} / ${region.currencyCode})`);
console.log(`Balance:    ${formatMinor(balanceMinor, region)}${region.isTaxExclusive ? `  (Tax: ${taxInput}%)` : '  (Tax-inclusive)'}`);
console.log(`Status:     ${plan.status}`);

if (plan.status === 'exactZero') {
  console.log(`Steps:      ${plan.steps.length} (ordered largest-first)`);
  console.log('');
  plan.steps.forEach((s, i) => {
    const riskFlag = s.isNearBoundary ? '  [!] ±0.01 rounding boundary' : '';
    console.log(
      `  ${i + 1}. T${String(s.sku.tier).padStart(2, '0')}  ${formatMinor(s.expectedDeductionMinor, region)}  (+${s.sku.coins} Craft Coins)${riskFlag}`
    );
  });
  console.log(`
Remaining after plan: ${formatMinor(0, region)} (Total Craft Coins: ${plan.totalCraftCoins})`);
} else {
  console.log('');
  console.log('No exact zero-out combination exists with account credit alone.');
  if (plan.overpayOption) {
    const ov = plan.overpayOption;
    console.log(
      `Option A (1-tap payment top-up): Buy T${String(ov.sku.tier).padStart(2, '0')} (${formatMinor(ov.effectiveMinor, region)}) -> drains all balance + charges ${formatMinor(ov.extraCardChargeMinor, region)} to linked card/carrier.`
    );
  }
  console.log('Option B (Free forfeiture): Contact Apple Support (getsupport.apple.com) using a template in data/support-templates.json.');
}
