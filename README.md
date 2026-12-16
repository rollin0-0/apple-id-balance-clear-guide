# Apple ID Balance Clearing Guide, Open Tax Datasets & Exact DP Planner (2026)

[![Web Calculator](https://img.shields.io/badge/Web_Calculator-balanceclear.net-0A84FF?style=flat-square)](https://balanceclear.net/?utm_source=github&utm_medium=badge)
[![iOS App](https://img.shields.io/badge/App_Store-Balance_Clear-000000?style=flat-square&logo=apple)](https://apps.apple.com/app/apple-store/id6841493717?pt=119076084&ct=github_readme&mt=8)
[![Storefronts](https://img.shields.io/badge/Storefronts-11_Regions_%C3%97_13_Tiers-10B981?style=flat-square)](#1-global-11-app-store-regions--13-lowest-tiers--exact-zero-thresholds)
[![Datasets](https://img.shields.io/badge/Open_Datasets-CC_BY_4.0-F59E0B?style=flat-square)](./data)
[![Code License](https://img.shields.io/badge/Code_License-MIT-64748B?style=flat-square)](./LICENSE)

> **Quick Answer:** To change your Apple Account (Apple ID) country or region, your store credit balance must be **exactly `0.00`** — Apple blocks switching even with `$0.01` or `₽10` left. Because App Store Connect has no 1-cent item (the lowest official consumable tiers start at `$0.29`, `¥1.00`, `¥50`, `€0.29`, `£0.29`, `₺2.99`, `₹9`, and `₽15`), clearing arbitrary leftover gift-card or carrier-billing balances requires **exact integer dynamic programming (Frobenius coin combinations)** across real low price tiers — or free forfeiture via Apple Support for sub-minimum remainders.

**Languages:** **English** · [简体中文](./docs/README.zh-CN.md) · [Русский](./docs/README.ru.md) · [日本語](./docs/README.ja.md)

This open repository is maintained by [**Balance Clear**](https://balanceclear.net/?utm_source=github&utm_medium=readme) and publishes:
1. **Verified Open JSON Datasets (`CC BY 4.0`)**: 11 major App Store storefronts × 13 lowest consumable price tiers, all **51 US jurisdictions** (50 states + DC) digital sales tax rules, and all **13 Canadian provinces & territories** (GST / HST / PST / QST, updated for Nova Scotia's 14% HST).
2. **Auditable Exact Clearing Algorithm (`MIT`)**: The exact 1:1 integer dynamic programming engine (`algorithm/planner.js`) used by Balance Clear (zero floating-point drift, largest-tier-first tie-breaking, ±0.01 tax rounding-boundary detection, zero Apple ID login).
3. **Zero-Dependency Node CLI (`cli/plan.mjs`)**: Run exact clearing plans locally in your terminal.
4. **4-Language Official Apple Support Templates**: Copy-paste scripts (EN / ZH / JA / RU) to forfeit tiny balances below the lowest tier for free.

---

## Interactive Web Tools & iOS App

- **Free Web Balance Calculator (20 Languages, Zero Login):** https://balanceclear.net/?utm_source=github&utm_medium=readme
- **US 51-Jurisdiction App Store Sales Tax Directory:** https://balanceclear.net/us-sales-tax?utm_source=github&utm_medium=readme
- **Canada 13-Province App Store Sales Tax Directory:** https://balanceclear.net/canada-sales-tax?utm_source=github&utm_medium=readme
- **Balance Clear for iOS (Live StoreKit 2 Checkout):** [Download on the App Store](https://apps.apple.com/app/apple-store/id6841493717?pt=119076084&ct=github_readme&mt=8)

---

## 1. Global 11 App Store Regions — 13 Lowest Tiers & Exact-Zero Thresholds

All thresholds below are mathematically verified from real App Store Connect 13-tier pricing (updated **2026-12-16**; full machine-readable data in [`data/region-tiers.json`](./data/region-tiers.json)):

| Region | Currency | 13 Tiers Range | Tax Rule | 100% Exact Zero From | Verified Example (Live DP) | Guide |
| :--- | :---: | :---: | :--- | :---: | :--- | :---: |
| **United States (US)** (`USA`) | `USD` | `$0.29` – `$1.19` | 0% sales tax (tax-free US states) | **`$2.31+`** | `$2.37 = $1.19 + $0.89 + $0.29 (3 steps)` | [Guide](https://balanceclear.net/clear-us-apple-id-balance?utm_source=github&utm_medium=readme) |
| **Canada (CA)** (`CAN`) | `CAD` | `CA$0.29` – `CA$1.19` | 5% federal GST (minimum in Canada) | **`CA$1.90+`** | `CA$3.45 = 2× CA$1.25 + CA$0.95 (3 steps)` | [Guide](https://balanceclear.net/clear-canada-apple-id-balance?utm_source=github&utm_medium=readme) |
| **China Mainland (CN)** (`CHN`) | `CNY` | `¥1.00` – `¥5.00` | Tax-inclusive | **`¥7.80+`** | `¥7.80 = ¥5.00 + ¥2.80 (2 steps)` | [Guide](https://balanceclear.net/clear-china-apple-id-balance?utm_source=github&utm_medium=readme) |
| **Japan (JP)** (`JPN`) | `JPY` | `¥50` – `¥170` | Tax-inclusive | **`¥50+`** | `¥230 = ¥170 + ¥60 (2 steps)` | [Guide](https://balanceclear.net/clear-japan-apple-id-balance?utm_source=github&utm_medium=readme) |
| **Hong Kong (HK)** (`HKG`) | `HKD` | `HK$2.00` – `HK$14.00` | Tax-inclusive | **`HK$2.00+`** | `HK$17.00 = HK$14.00 + HK$3.00 (2 steps)` | [Guide](https://balanceclear.net/clear-hong-kong-apple-id-balance?utm_source=github&utm_medium=readme) |
| **Taiwan (TW)** (`TWN`) | `TWD` | `NT$10` – `NT$49` | Tax-inclusive | **`NT$62+`** | `NT$88 = NT$49 + NT$39 (2 steps)` | [Guide](https://balanceclear.net/clear-taiwan-apple-id-balance?utm_source=github&utm_medium=readme) |
| **Eurozone (EU)** (`DEU`) | `EUR` | `€0.29` – `€1.19` | Tax-inclusive | **`€2.31+`** | `€3.37 = 2× €1.19 + €0.99 (3 steps)` | [Guide](https://balanceclear.net/clear-euro-apple-id-balance?utm_source=github&utm_medium=readme) |
| **United Kingdom (UK)** (`GBR`) | `GBP` | `£0.29` – `£1.19` | Tax-inclusive | **`£2.31+`** | `£2.37 = £1.19 + £0.89 + £0.29 (3 steps)` | [Guide](https://balanceclear.net/clear-uk-apple-id-balance?utm_source=github&utm_medium=readme) |
| **Türkiye (TR)** (`TUR`) | `TRY` | `₺2.99` – `₺10.00` | Tax-inclusive | **`₺70.02+`** | `₺73.45 = 4× ₺9.99 + ₺9.90 + 4× ₺4.90 + ₺3.99 (10 steps)` | [Guide](https://balanceclear.net/clear-turkey-apple-id-balance?utm_source=github&utm_medium=readme) |
| **India (IN)** (`IND`) | `INR` | `₹9.00` – `₹49.00` | Tax-inclusive | **`₹42.00+`** | `₹85.00 = ₹45.00 + ₹40.00 (2 steps)` | [Guide](https://balanceclear.net/clear-india-apple-id-balance?utm_source=github&utm_medium=readme) |
| **Russia (RU)** (`RUS`) | `RUB` | `₽15.00` – `₽55.00` | Tax-inclusive | **`₽82.00+`** | `₽203.00 = ₽55.00 + ₽50.00 + 2× ₽49.00 (4 steps)` | [Guide](https://balanceclear.net/clear-russia-apple-id-balance?utm_source=github&utm_medium=readme) |

> **Why "100% Exact Zero From" matters:** For any balance at or above the Frobenius threshold (e.g., `$2.31` in US 0% states, `€2.31` in the Eurozone, `₽82` in Russia, `¥7.80` in China), **every single unit** is guaranteed mathematically to have an exact zero-out combination across the 13 official tiers.

---

## 2. US App Store Digital Sales Tax Cheat Sheet (51 Jurisdictions)

US App Store prices are **tax-exclusive** — Apple adds state and local digital sales tax at checkout based on your billing ZIP code. Using one of the **5 tax-free states (0% sales tax)** eliminates `±$0.01` multi-step tax rounding drift.

Full 51-jurisdiction structured dataset: [`data/us-appstore-tax.json`](./data/us-appstore-tax.json) · Interactive searchable directory: [https://balanceclear.net/us-sales-tax](https://balanceclear.net/us-sales-tax?utm_source=github&utm_medium=readme)

| State | Code | Digital App Store Sales Tax | Reference Rate | Example Cities |
| :--- | :---: | :--- | :---: | :--- |
| **Oregon** | `OR` | 0% Tax-Free (0% drift) | **`0%`** | Portland, Eugene, Salem |
| **Delaware** | `DE` | 0% Tax-Free (0% drift) | **`0%`** | Wilmington, Dover, Newark |
| **Montana** | `MT` | 0% Tax-Free (0% drift) | **`0%`** | Billings, Missoula, Bozeman |
| **New Hampshire** | `NH` | 0% Tax-Free (0% drift) | **`0%`** | Manchester, Nashua, Concord |
| **Alaska** | `AK` | 0% Tax-Free (0% drift) | **`0%`** | Anchorage, Fairbanks, Juneau |
| California | `CA` | Taxable (state + local ZIP tax) | `0% / 7.25%+` | LA, Los Angeles, San Francisco |
| Washington | `WA` | Taxable (state + local ZIP tax) | `6.5% ~ 10.5%` | Seattle, Bellevue, Tacoma |
| New York | `NY` | Taxable (state + local ZIP tax) | `4.0% ~ 8.875%` | NYC, Manhattan, Brooklyn |
| Texas | `TX` | Taxable (state + local ZIP tax) | `6.25% ~ 8.25%` | Houston, Dallas, Austin |
| Illinois | `IL` | Taxable (state + local ZIP tax) | `6.25% ~ 10.25%` | Chicago |
| Florida | `FL` | Taxable (state + local ZIP tax) | `6.0% ~ 7.5%` | Miami, Orlando, Tampa |
| New Jersey | `NJ` | Taxable (state + local ZIP tax) | `6.625%` | Jersey City, Princeton |
| Pennsylvania | `PA` | Taxable (state + local ZIP tax) | `6.0% ~ 8.0%` | Philadelphia, Pittsburgh |
| Massachusetts | `MA` | Taxable (state + local ZIP tax) | `6.25%` | Boston, Cambridge |

---

## 3. Canada App Store Digital Sales Tax Cheat Sheet (All 13 Provinces)

Canada has **no 0% tax-free province** — the 5% federal GST applies nationwide, and total App Store checkout tax ranges from **5% to 15%**. Nova Scotia (NS) reduced HST from 15% to **14%** effective April 1, 2025.

Full 13-province structured dataset: [`data/ca-appstore-tax.json`](./data/ca-appstore-tax.json) · Interactive directory: [https://balanceclear.net/canada-sales-tax](https://balanceclear.net/canada-sales-tax?utm_source=github&utm_medium=readme)

| Provinces / Territories | Tax Breakdown | Total Rate | Min. Tier (Taxed) | 100% Exact Zero From |
| :--- | :--- | :---: | :---: | :---: |
| Alberta (`AB`), Northwest Territories (`NT`), Nunavut (`NU`), Yukon (`YT`) | 5% Federal GST only | **`5%`** | `CA$0.30` | **`CA$1.90+`** |
| Saskatchewan (`SK`) | 5% GST + 6% PST | **`11%`** | `CA$0.32` | **`CA$2.24+`** |
| British Columbia (`BC`), Manitoba (`MB`) | 5% GST + 7% PST/RST | **`12%`** | `CA$0.32` | **`CA$1.94+`** |
| Ontario (`ON`) | 13% HST | **`13%`** | `CA$0.33` | **`CA$2.14+`** |
| Nova Scotia (`NS`) | 14% HST (lowered from 15% on Apr 1, 2025) | **`14%`** | `CA$0.33` | **`CA$1.86+`** |
| Quebec (`QC`) | 5% GST + 9.975% QST | **`14.975%`** | `CA$0.33` | **`CA$1.79+`** |
| New Brunswick (`NB`), Newfoundland and Labrador (`NL`), Prince Edward Island (`PE`) | 15% HST | **`15%`** | `CA$0.33` | **`CA$1.77+`** |

---

## 4. Run the Open-Source Exact Clearing Planner Locally (CLI)

The algorithm in [`algorithm/planner.js`](./algorithm/planner.js) is synced directly from Balance Clear's production planner (ported 1:1 from Swift `BalancePlanner.swift`). It requires **Node.js 18+** and **zero npm dependencies**:

```bash
# US tax-free state ($2.37 -> 3 steps: $1.19 + $0.89 + $0.29)
node cli/plan.mjs --region USA --balance 2.37 --tax 0

# Eurozone (€3.37 -> 3 steps: €1.19 + €1.19 + €0.99)
node cli/plan.mjs --region DEU --balance 3.37

# Russia (₽203 -> 4 steps: ₽55 + ₽50 + 2× ₽49)
node cli/plan.mjs --region RUS --balance 203

# Canada Alberta 5% GST (CA$3.45 -> 3 steps exact)
node cli/plan.mjs --region CAN --balance 3.45 --tax 5

# List all 11 supported regions & run built-in unit tests
node cli/plan.mjs --list-regions
npm test
```

### Algorithm Design Highlights
1. **Exact Integer Arithmetic (`BigInt` / Minor Units):** Zero IEEE-754 floating-point drift when applying tax rates like `8.875%` or `14.975%`.
2. **Tax Rounding-Boundary Warning:** Flags any SKU whose taxed fractional value lands inside `[.35, .65]` where Apple's per-transaction rounding could deviate by `±$0.01`.
3. **3-Tier Optimization Objective:** Minimizes (1) total purchase steps, then (2) rounding-risk steps, and finally (3) breaks ties by **deducting larger tiers first** (e.g., preferring `$1.19 + $0.89 + $0.29` over fragmented equal tiers).
4. **Honest Fallback:** Immediately detects sub-minimum remainders (e.g., `$0.01–$0.28`, `₽1–₽14`) and mathematical Frobenius gaps, offering either a 1-step payment top-up delta or free Apple Support forfeiture.

---

## 5. Free Apple Support Balance Forfeiture Templates (4 Languages)

If your remaining balance is **below the lowest tier** (e.g., `$0.01–$0.28`, `€0.01–€0.28`, `₽1–₽14`, or has kopecks/decimals) and you do not have a working local card/carrier billing method, visit [getsupport.apple.com](https://getsupport.apple.com) (**Billing & Subscriptions → Apple Account Balance → Chat**) and send one of these templates (also available in [`data/support-templates.json`](./data/support-templates.json)):

#### English (`en`)

> Hello! I would like to change the country/region of my Apple Account, but I have a small remaining store balance that prevents me from switching. Could you please zero out my remaining Apple Account balance? I confirm that I agree to forfeit the remaining balance. Thank you!

#### 简体中文 (`zh`)

> 你好，我计划更改我的 Apple 账户（Apple ID）所在的国家或地区，但账户里还有一笔无法完全消费掉的小额剩余余额。麻烦帮我将当前账户中的剩余余额清零（我确认自愿放弃该笔余额），非常感谢！

#### 日本語 (`ja`)

> こんにちは。Apple Accountの国または地域を変更したいのですが、アカウントに少額の残高が残っているため変更できません。残高を放棄することに同意しますので、残高をゼロにクリアしていただけますでしょうか？よろしくお願いいたします。

#### Русский (`ru`)

> Здравствуйте! Я хочу изменить страну/регион моего аккаунта Apple, но на счёте остался небольшой остаток, который не позволяет сменить регион. Пожалуйста, обнулите остаток на моём Apple ID — я подтверждаю согласие на списание остатка. Спасибо!

---

## 6. Apple ID Region-Switch 6-Item Pre-Check

Even after reaching `0.00`, Apple still blocks switching countries if any of these 5 other conditions remain active:

1. **Account Balance = `0.00`** (clear via exact plan, 1-step top-up, or Apple Support forfeiture).
2. **No Active Subscriptions** (must be canceled **and fully expired** — turning off auto-renew is not enough until the billing period ends).
3. **No Pending Refunds, Pre-Orders, Movie Rentals, or Unpaid Orders**.
4. **Not in a Family Sharing Group** (leave Family Sharing temporarily before changing storefronts).
5. **Valid Billing Address for Target Country** (and Screen Time → Content & Privacy Restrictions → Account Changes must be set to **Allow**).
6. **Refresh Cached Error:** If balance already shows `0.00` but Settings still shows an error, sign out of *Media & Purchases* only (not iCloud) and sign back in, or switch via [account.apple.com](https://account.apple.com).

---

## Open Datasets & License

| File | Description | License |
| :--- | :--- | :---: |
| [`data/region-tiers.json`](./data/region-tiers.json) | 11 storefronts × 13 official low tiers + GCD & Frobenius exact-zero thresholds | CC BY 4.0 |
| [`data/us-appstore-tax.json`](./data/us-appstore-tax.json) | 50 US states + DC App Store digital sales tax reference rates & cities | CC BY 4.0 |
| [`data/ca-appstore-tax.json`](./data/ca-appstore-tax.json) | All 13 Canadian provinces/territories GST/HST/PST/QST rates & thresholds | CC BY 4.0 |
| [`data/support-templates.json`](./data/support-templates.json) | 4-language Apple Support free balance forfeiture scripts | CC BY 4.0 |
| [`algorithm/planner.js`](./algorithm/planner.js) & [`cli/plan.mjs`](./cli/plan.mjs) | Exact integer DP clearing engine & zero-dependency Node CLI | MIT |

*Apple, Apple ID, Apple Account, and App Store are trademarks of Apple Inc. Balance Clear is an independent utility not affiliated with Apple Inc. Always verify live checkout prices in StoreKit / App Store.*
