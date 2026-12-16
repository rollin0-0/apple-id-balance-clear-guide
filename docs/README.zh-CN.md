# Apple ID 余额清零速查指南、美加消费税开放数据集与开源算法（2026）

[English](../README.md) · **简体中文** · [Русский](./README.ru.md) · [日本語](./README.ja.md)

> **核心结论：** 更改 Apple 账户（Apple ID）国家或地区前，商店余额必须严格归零至 **`0.00`**。App Store 官方不存在 1 分钱内购（美区最低 `$0.29`、国区最低 `¥1.00`、日区最低 `¥50`、俄区最低 `₽15`），精准清空礼品卡或话费零头依赖基于真实低价档位的**整数动态规划（弗罗贝尼乌斯硬币组合算法）**，低于最低档时则可直接申请 Apple 官方客服免费清零。

- **免费在线余额归零计算器（无需登录 Apple ID）：** https://balanceclear.net/zh?utm_source=github&utm_medium=readme
- **全美 51 州 App Store 消费税速查表：** https://balanceclear.net/zh/us-sales-tax?utm_source=github&utm_medium=readme
- **加拿大 13 省 App Store 销售税速查表：** https://balanceclear.net/zh/canada-sales-tax?utm_source=github&utm_medium=readme
- **下载 Balance Clear iOS 版（StoreKit 2 实时价格逐层归零）：** [App Store 官方下载](https://apps.apple.com/app/apple-store/id6841493717?pt=119076084&ct=github_readme&mt=8)

---

## 1. 全球 11 大 App Store 商店区 13 档真实低价与精准归零门槛

数据更新日期：**2026-12-16** · 结构化 JSON：[`data/region-tiers.json`](../data/region-tiers.json)

| 商店区 | 币种 | 13 档真实价格区间 | 税制规则 | 100% 精准归零门槛 | 实算示例（同步数大额优先） | 专题攻略 |
| :--- | :---: | :---: | :--- | :---: | :--- | :---: |
| **美国 (美区)** (`USA`) | `USD` | `$0.29` – `$1.19` | 税前标价（5 州 0% 免税） | **`$2.31+`** | `$2.37 = $1.19 + $0.89 + $0.29 (3 steps)` | [查看攻略](https://balanceclear.net/zh/clear-us-apple-id-balance?utm_source=github&utm_medium=readme) |
| **加拿大 (加区)** (`CAN`) | `CAD` | `CA$0.29` – `CA$1.19` | 税前标价（5%–15% 省税） | **`CA$1.90+`** | `CA$3.45 = 2× CA$1.25 + CA$0.95 (3 steps)` | [查看攻略](https://balanceclear.net/zh/clear-canada-apple-id-balance?utm_source=github&utm_medium=readme) |
| **中国大陆 (国区)** (`CHN`) | `CNY` | `¥1.00` – `¥5.00` | 标价含税（零税差） | **`¥7.80+`** | `¥7.80 = ¥5.00 + ¥2.80 (2 steps)` | [查看攻略](https://balanceclear.net/zh/clear-china-apple-id-balance?utm_source=github&utm_medium=readme) |
| **日本 (日区)** (`JPN`) | `JPY` | `¥50` – `¥170` | 标价含税（零税差） | **`¥50+`** | `¥230 = ¥170 + ¥60 (2 steps)` | [查看攻略](https://balanceclear.net/zh/clear-japan-apple-id-balance?utm_source=github&utm_medium=readme) |
| **中国香港 (港区)** (`HKG`) | `HKD` | `HK$2.00` – `HK$14.00` | 标价含税（零税差） | **`HK$2.00+`** | `HK$17.00 = HK$14.00 + HK$3.00 (2 steps)` | [查看攻略](https://balanceclear.net/zh/clear-hong-kong-apple-id-balance?utm_source=github&utm_medium=readme) |
| **中国台湾 (台区)** (`TWN`) | `TWD` | `NT$10` – `NT$49` | 标价含税（零税差） | **`NT$62+`** | `NT$88 = NT$49 + NT$39 (2 steps)` | [查看攻略](https://balanceclear.net/zh/clear-taiwan-apple-id-balance?utm_source=github&utm_medium=readme) |
| **欧元区 (德/法等)** (`DEU`) | `EUR` | `€0.29` – `€1.19` | 标价含税（零税差） | **`€2.31+`** | `€3.37 = 2× €1.19 + €0.99 (3 steps)` | [查看攻略](https://balanceclear.net/zh/clear-euro-apple-id-balance?utm_source=github&utm_medium=readme) |
| **英国 (英区)** (`GBR`) | `GBP` | `£0.29` – `£1.19` | 标价含税（零税差） | **`£2.31+`** | `£2.37 = £1.19 + £0.89 + £0.29 (3 steps)` | [查看攻略](https://balanceclear.net/zh/clear-uk-apple-id-balance?utm_source=github&utm_medium=readme) |
| **土耳其 (土区)** (`TUR`) | `TRY` | `₺2.99` – `₺10.00` | 标价含税（零税差） | **`₺70.02+`** | `₺73.45 = 4× ₺9.99 + ₺9.90 + 4× ₺4.90 + ₺3.99 (10 steps)` | [查看攻略](https://balanceclear.net/zh/clear-turkey-apple-id-balance?utm_source=github&utm_medium=readme) |
| **印度 (印区)** (`IND`) | `INR` | `₹9.00` – `₹49.00` | 标价含税（零税差） | **`₹42.00+`** | `₹85.00 = ₹45.00 + ₹40.00 (2 steps)` | [查看攻略](https://balanceclear.net/zh/clear-india-apple-id-balance?utm_source=github&utm_medium=readme) |
| **俄罗斯 (俄区)** (`RUS`) | `RUB` | `₽15.00` – `₽55.00` | 标价含税（零税差） | **`₽82.00+`** | `₽203.00 = ₽55.00 + ₽50.00 + 2× ₽49.00 (4 steps)` | [查看攻略](https://balanceclear.net/zh/clear-russia-apple-id-balance?utm_source=github&utm_medium=readme) |

---

## 2. 美区与加拿大 App Store 销售税核心要点

- **美国 5 大 0% 免税州**：俄勒冈（`OR`）、特拉华（`DE`）、蒙大拿（`MT`）、新罕布什尔（`NH`）、阿拉斯加（`AK`）。免税州标价即实扣，绝不出现 `±$0.01` 四舍五入税差。完整 51 州数据见 [`data/us-appstore-tax.json`](../data/us-appstore-tax.json)。
- **加拿大全部 13 省（5%–15%）**：加拿大没有 0% 免税省，最低为 5% 联邦 GST（`AB / NT / NU / YT`，`CA$1.90+` 精确全解）；新斯科舍省（`NS`）已于 2025 年 4 月起降为 14% HST。完整 13 省数据见 [`data/ca-appstore-tax.json`](../data/ca-appstore-tax.json)。

---

## 3. 本地命令行直接测算（零依赖 Node CLI）

本仓库开源了与 Balance Clear iOS 端/官网 1:1 对齐的整数动态规划核心 [`algorithm/planner.js`](../algorithm/planner.js)：

```bash
# 美区免税州 $2.37（3 步：$1.19 + $0.89 + $0.29）
node cli/plan.mjs --region USA --balance 2.37 --tax 0

# 欧元区 €3.37（3 步：€1.19 + €1.19 + €0.99）
node cli/plan.mjs --region DEU --balance 3.37

# 俄罗斯区 ₽203（4 步：₽55 + ₽50 + 2× ₽49）
node cli/plan.mjs --region RUS --balance 203

# 加拿大 5% GST CA$3.45
node cli/plan.mjs --region CAN --balance 3.45 --tax 5
```

---

## 4. 低于最低档位：Apple 官方客服免费清零话术

当余额低于该区最低档（如美区 `$0.01–$0.28`、国区 `¥0.01–¥0.99`、俄区 `₽1–₽14` 或含戈比小数）时，打开 [getsupport.apple.com](https://getsupport.apple.com) 进入「账单与订阅 → 账户余额 → 在线聊天」，发送下方对应语言模板即可免费放弃清零：

#### English (`en`)

> Hello! I would like to change the country/region of my Apple Account, but I have a small remaining store balance that prevents me from switching. Could you please zero out my remaining Apple Account balance? I confirm that I agree to forfeit the remaining balance. Thank you!

#### 简体中文 (`zh`)

> 你好，我计划更改我的 Apple 账户（Apple ID）所在的国家或地区，但账户里还有一笔无法完全消费掉的小额剩余余额。麻烦帮我将当前账户中的剩余余额清零（我确认自愿放弃该笔余额），非常感谢！

#### 日本語 (`ja`)

> こんにちは。Apple Accountの国または地域を変更したいのですが、アカウントに少額の残高が残っているため変更できません。残高を放棄することに同意しますので、残高をゼロにクリアしていただけますでしょうか？よろしくお願いいたします。

#### Русский (`ru`)

> Здравствуйте! Я хочу изменить страну/регион моего аккаунта Apple, но на счёте остался небольшой остаток, который не позволяет сменить регион. Пожалуйста, обнулите остаток на моём Apple ID — я подтверждаю согласие на списание остатка. Спасибо!
