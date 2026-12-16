/**
 * Balance Clear 精确十进制 / 整数最小单位清零规划引擎（Web 版）
 * 1:1 移植自 iOS 端 Engine/BalancePlanner.swift
 * 全程避免二进制浮点数精度漂移，支持：
 *  - 13 档 SKU 含税有效扣款与 [.35, .65] 四舍五入敏感边界检测
 *  - GCD 归一化 + 大额前缀剥离 + 精确动态规划（第一优先最少步数，第二优先最少舍入风险步数，第三优先前面金额最大）
 *  - 事前拦截（低于最低档）+ 不可解诚实预警 + 绑卡补差 1 笔秒清方案
 */

import { SKU_DEFINITIONS } from './tiers-data.js';

/** 将十进制数字字符串按固定精度转换为 BigInt（例：parseScaled("8.875", 5) => 887500n） */
function parseDecimalToScaledBigInt(raw, decimals) {
  const cleaned = String(raw ?? '')
    .trim()
    .replace(/,/g, '.')
    .replace(/[$¥€£₺₹₽₦\s]/g, '')
    .replace(/HK|NT|CA/gi, '');

  if (!cleaned || !/^\d+(\.\d+)?$/.test(cleaned)) {
    return null;
  }

  const [intPart, fracPart = ''] = cleaned.split('.');
  const paddedFrac = (fracPart + '0'.repeat(decimals + 2)).slice(0, decimals + 1);
  const mainFrac = paddedFrac.slice(0, decimals);
  const roundDigit = Number(paddedFrac[decimals] || '0');

  let value = BigInt(intPart) * (10n ** BigInt(decimals)) + (mainFrac ? BigInt(mainFrac) : 0n);
  if (roundDigit >= 5) {
    value += 1n;
  }
  return value;
}

/** 解析用户输入余额字符串 -> 最小货币单位整数（普通安全整数，支持到十亿级别） */
export function parseBalanceToMinor(rawText, scale) {
  const scaled = parseDecimalToScaledBigInt(rawText, scale);
  if (scaled === null || scaled < 0n) return null;
  if (scaled > 2_000_000_000n) return null; // 防止极端输入导致内存溢出
  return Number(scaled);
}

/** 解析税率字符串（百分比，支持最高 4 位小数，如 8.875 -> 返回按 10^4 放大的 BigInt: 88750n） */
export function parseTaxRateScaled4(rawTax) {
  const str = String(rawTax ?? '0').trim();
  if (!str) return 0n;
  const scaled = parseDecimalToScaledBigInt(str, 4);
  if (scaled === null || scaled < 0n) return 0n;
  // 合理上限 50%
  return scaled > 500000n ? 500000n : scaled;
}

/** 格式化最小货币单位整数为当地货币展示字符串 */
export function formatMinor(minor, region) {
  const safeMinor = Math.max(0, Math.round(minor));
  const scale = region.minorUnitScale;
  const divisor = 10 ** scale;
  const num = safeMinor / divisor;
  const formattedNumber = num.toLocaleString('en-US', {
    minimumFractionDigits: scale,
    maximumFractionDigits: scale
  });
  return `${region.currencySymbol}${formattedNumber}`;
}

/** 格式化为纯数字输入框格式（不带千分位与货币符号） */
export function plainMinorString(minor, scale) {
  const safeMinor = Math.max(0, Math.round(minor));
  if (scale === 0) return String(safeMinor);
  const str = String(safeMinor).padStart(scale + 1, '0');
  return `${str.slice(0, -scale)}.${str.slice(-scale)}`;
}

/**
 * 计算单个 SKU 叠加消费税后的预计实际扣款（最小货币单位整数）
 * 并检测小数部分是否落入 [0.35, 0.65] 的敏感四舍五入边界
 */
export function effectiveTaxedPrice(basePriceStr, taxRateScaled4, scale) {
  const baseMinorBig = parseDecimalToScaledBigInt(basePriceStr, scale);
  if (baseMinorBig === null || baseMinorBig <= 0n) {
    return { minor: 0, nearBoundary: false };
  }

  if (taxRateScaled4 <= 0n) {
    return { minor: Number(baseMinorBig), nearBoundary: false };
  }

  // tax multiplier = 1 + (taxPercent / 100) = (1_000_000 + taxRateScaled4) / 1_000_000
  const DENOM = 1_000_000n;
  const numerator = baseMinorBig * (DENOM + taxRateScaled4);
  const floored = numerator / DENOM;
  const remainder = numerator % DENOM;

  // 四舍五入（>= 0.5 进 1）
  const rounded = remainder >= 500_000n ? floored + 1n : floored;
  // 敏感边界 [0.35, 0.65]
  const nearBoundary = remainder >= 350_000n && remainder <= 650_000n;

  return {
    minor: Number(rounded),
    nearBoundary
  };
}

/** 根据某笔原价与实际扣款反推有效税率百分比（字符串，保留最多 3 位小数） */
export function inferTaxRatePercent(baseMinor, actualDeductedMinor) {
  if (!baseMinor || baseMinor <= 0 || actualDeductedMinor < baseMinor) return null;
  const pct = ((actualDeductedMinor - baseMinor) / baseMinor) * 100;
  return Number(pct.toFixed(3));
}

/** 构建当前地区的 13 档 SKU 列表 */
export function getRegionSKUs(region) {
  return SKU_DEFINITIONS.map((def) => {
    const basePriceStr = def.prices[region.code] || def.prices.USA;
    const baseMinor = parseBalanceToMinor(basePriceStr, region.minorUnitScale) || 0;
    return {
      id: def.id,
      tier: def.tier,
      coins: def.coins,
      basePriceStr,
      baseMinor,
      displayBasePrice: formatMinor(baseMinor, region)
    };
  });
}

/** 欧几里得最大公约数 */
function gcd(a, b) {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y !== 0) {
    const r = x % y;
    x = y;
    y = r;
  }
  return x;
}

/**
 * 路径还原（与 iOS 端 BalancePlanner.swift 1:1 对齐）：
 * 在保证「最少步数 + 最少税费边界风险」最优解的前提下，
 * 按面额降序贪心回溯，精确保证选出字典序最大（前面金额尽可能大 / 先扣贵的）的拆娃组合
 */
function reconstruct(unit, priceGCD, prefix, descCandidates, minCount, minRisk) {
  const result = [...prefix];
  let current = unit;
  let remainingCount = minCount[unit];
  let remainingRisk = minRisk[unit];

  while (current > 0 && remainingCount > 0) {
    let matched = false;
    for (let idx = 0; idx < descCandidates.length; idx += 1) {
      const cand = descCandidates[idx];
      const unitCost = Math.floor(cand.effectiveMinor / priceGCD);
      if (unitCost <= 0 || unitCost > current) continue;
      const riskAdd = cand.isNearBoundary ? 1 : 0;
      const nextUnit = current - unitCost;
      if (
        minCount[nextUnit] === remainingCount - 1 &&
        minRisk[nextUnit] + riskAdd === remainingRisk
      ) {
        result.push(cand);
        current = nextUnit;
        remainingCount -= 1;
        remainingRisk -= riskAdd;
        matched = true;
        break;
      }
    }
    if (!matched) break;
  }

  // 按扣款金额降序排列，保证套娃视觉上从“最大外娃”逐层剥到“迷你核心娃”
  result.sort((a, b) => {
    if (b.effectiveMinor !== a.effectiveMinor) {
      return b.effectiveMinor - a.effectiveMinor;
    }
    return b.sku.coins - a.sku.coins;
  });
  return result;
}

/**
 * 核心规划入口
 * @param {Object} params
 * @param {number} params.targetMinor 目标余额（最小货币单位整数）
 * @param {Object} params.region 地区配置对象
 * @param {string|number} params.taxRatePercent 税率百分比（默认 '0'）
 */
export function computeClearingPlan({ targetMinor, region, taxRatePercent = '0' }) {
  const taxScaled4 = region.isTaxExclusive ? parseTaxRateScaled4(taxRatePercent) : 0n;
  const hasTax = taxScaled4 > 0n;
  const skus = getRegionSKUs(region);

  if (!targetMinor || targetMinor <= 0) {
    return {
      status: 'zeroBalance',
      targetMinor: 0,
      steps: [],
      plannedTotalMinor: 0,
      remainderMinor: 0,
      totalCraftCoins: 0,
      hasTaxRoundingRisk: false,
      riskyStepCount: 0,
      lowestAvailableMinor: skus[0]?.baseMinor || 0,
      overpayOption: null,
      region,
      taxRatePercent: hasTax ? String(taxRatePercent) : '0'
    };
  }

  // 1. 计算含税有效扣款并去重（同价优先非舍入敏感边界，其次彩绘币更多）
  const dedupMap = new Map();
  for (const sku of skus) {
    const calc = effectiveTaxedPrice(sku.basePriceStr, taxScaled4, region.minorUnitScale);
    if (calc.minor <= 0) continue;

    const candidate = {
      sku,
      effectiveMinor: calc.minor,
      isNearBoundary: calc.nearBoundary
    };

    const existing = dedupMap.get(calc.minor);
    if (!existing) {
      dedupMap.set(calc.minor, candidate);
    } else {
      const betterSafety = !candidate.isNearBoundary && existing.isNearBoundary;
      const sameSafetyMoreCoins =
        candidate.isNearBoundary === existing.isNearBoundary &&
        candidate.sku.coins > existing.sku.coins;
      if (betterSafety || sameSafetyMoreCoins) {
        dedupMap.set(calc.minor, candidate);
      }
    }
  }

  const candidates = Array.from(dedupMap.values()).sort(
    (a, b) => a.effectiveMinor - b.effectiveMinor
  );
  const lowest = candidates[0];

  // 2. 绑卡补差 1 笔秒清方案（寻找 >= targetMinor 的最小单品）
  const overpayMatch = candidates.find((c) => c.effectiveMinor >= targetMinor) || null;
  const overpayOption = overpayMatch
    ? {
        sku: overpayMatch.sku,
        effectiveMinor: overpayMatch.effectiveMinor,
        extraCardChargeMinor: Math.max(0, overpayMatch.effectiveMinor - targetMinor),
        isNearBoundary: overpayMatch.isNearBoundary
      }
    : null;

  // 3. 事前拦截：严格低于本区最低档位
  if (!lowest || targetMinor < lowest.effectiveMinor) {
    return {
      status: 'belowMinimum',
      targetMinor,
      steps: [],
      plannedTotalMinor: 0,
      remainderMinor: targetMinor,
      totalCraftCoins: 0,
      hasTaxRoundingRisk: false,
      riskyStepCount: 0,
      lowestAvailableMinor: lowest ? lowest.effectiveMinor : 0,
      overpayOption,
      region,
      taxRatePercent: hasTax ? String(taxRatePercent) : '0'
    };
  }

  // 4. 最大公约数归一化 + 大额前缀剥离 + 精确动态规划（与 iOS 端 BalancePlanner.swift 1:1 对齐）
  const largest = candidates[candidates.length - 1];
  const priceGCD = Math.max(
    1,
    candidates.reduce((acc, item) => gcd(acc, item.effectiveMinor), 0)
  );
  const unitLowest = Math.floor(lowest.effectiveMinor / priceGCD);
  const unitLargest = Math.floor(largest.effectiveMinor / priceGCD);
  const remainderModGCD = targetMinor % priceGCD;
  const floorUnit = Math.floor(targetMinor / priceGCD);

  const dpBufferUnit = Math.max(8000, Math.min(Math.max(unitLargest * 8, unitLowest * 2), 25000));
  const prefixCandidates = [];
  let dpFloorUnit = floorUnit;

  if (dpFloorUnit > dpBufferUnit + unitLargest) {
    const peelCount = Math.floor((dpFloorUnit - dpBufferUnit) / unitLargest);
    if (peelCount > 0) {
      for (let i = 0; i < peelCount; i += 1) {
        prefixCandidates.push(largest);
      }
      dpFloorUnit -= peelCount * unitLargest;
    }
  }

  // 5. 运行精确 DP：第一优先级最少步数，第二优先级最少税费四舍五入边界风险
  //    第三优先级（前面金额尽可能大 / 字典序最大）在路径还原阶段通过降序贪心回溯精确保证
  const INF = 1e9;
  const minCount = new Int32Array(dpFloorUnit + 1).fill(INF);
  const minRisk = new Int32Array(dpFloorUnit + 1).fill(INF);

  minCount[0] = 0;
  minRisk[0] = 0;

  const descCandidates = [...candidates].reverse();
  for (let idx = 0; idx < descCandidates.length; idx += 1) {
    const cand = descCandidates[idx];
    const unitCost = Math.floor(cand.effectiveMinor / priceGCD);
    if (unitCost <= 0 || unitCost > dpFloorUnit) continue;
    const riskAdd = cand.isNearBoundary ? 1 : 0;

    for (let unit = unitCost; unit <= dpFloorUnit; unit += 1) {
      const prevCnt = minCount[unit - unitCost];
      if (prevCnt >= INF) continue;

      const newCnt = prevCnt + 1;
      const newRisk = minRisk[unit - unitCost] + riskAdd;

      if (newCnt < minCount[unit] || (newCnt === minCount[unit] && newRisk < minRisk[unit])) {
        minCount[unit] = newCnt;
        minRisk[unit] = newRisk;
      }
    }
  }

  const buildSteps = (chosen) =>
    chosen.map((item, idx) => ({
      stepIndex: idx,
      sku: item.sku,
      expectedDeductionMinor: item.effectiveMinor,
      isNearBoundary: item.isNearBoundary
    }));

  // 6. 精确归零成功
  if (remainderModGCD === 0 && minCount[dpFloorUnit] < INF) {
    const chosen = reconstruct(
      dpFloorUnit,
      priceGCD,
      prefixCandidates,
      descCandidates,
      minCount,
      minRisk
    );
    const steps = buildSteps(chosen);
    const riskyStepCount = steps.filter((s) => s.isNearBoundary).length;
    const totalCraftCoins = steps.reduce((sum, s) => sum + s.sku.coins, 0);
    const hasTaxRoundingRisk = hasTax && (riskyStepCount > 0 || steps.length >= 2);

    return {
      status: 'exactZero',
      targetMinor,
      steps,
      plannedTotalMinor: targetMinor,
      remainderMinor: 0,
      totalCraftCoins,
      hasTaxRoundingRisk,
      riskyStepCount,
      lowestAvailableMinor: lowest.effectiveMinor,
      overpayOption,
      region,
      taxRatePercent: hasTax ? String(taxRatePercent) : '0'
    };
  }

  // 7. 数学上无法精准归零：寻找最接近目标但严格小于目标的最大额清零方案并诚实预警
  const maxUnderUnit = remainderModGCD === 0 ? dpFloorUnit - 1 : dpFloorUnit;
  let bestReachableUnit = 0;
  for (let unit = maxUnderUnit; unit >= 1; unit -= 1) {
    if (minCount[unit] < INF) {
      bestReachableUnit = unit;
      break;
    }
  }

  const chosen = reconstruct(
    bestReachableUnit,
    priceGCD,
    prefixCandidates,
    descCandidates,
    minCount,
    minRisk
  );
  const steps = buildSteps(chosen);
  const plannedTotalMinor = steps.reduce((sum, s) => sum + s.expectedDeductionMinor, 0);
  const remainderMinor = Math.max(0, targetMinor - plannedTotalMinor);
  const totalCraftCoins = steps.reduce((sum, s) => sum + s.sku.coins, 0);
  const riskyStepCount = steps.filter((s) => s.isNearBoundary).length;

  return {
    status: 'partialWithFallback',
    targetMinor,
    steps,
    plannedTotalMinor,
    remainderMinor,
    totalCraftCoins,
    hasTaxRoundingRisk: hasTax && (riskyStepCount > 0 || steps.length >= 2),
    riskyStepCount,
    lowestAvailableMinor: lowest.effectiveMinor,
    overpayOption,
    region,
    taxRatePercent: hasTax ? String(taxRatePercent) : '0'
  };
}
