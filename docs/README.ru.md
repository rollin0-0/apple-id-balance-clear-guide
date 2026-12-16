# Как обнулить баланс Apple ID (₽ / USD / EUR / TRY) и сменить регион (2026)

[English](../README.md) · [简体中文](./README.zh-CN.md) · **Русский** · [日本語](./README.ja.md)

> **Краткий ответ:** Если при смене страны Apple ID появляется ошибка **«На вашем счёте есть остаток средств. Перед сменой страны или региона необходимо потратить остаток»**, баланс должен стать ровно **`0.00`**. В российском App Store действуют 13 реальных минимальных пакетов с НДС 20% (`₽15–₽55`): **любая целая сумма от `₽82`** точно сводится к `₽0.00` без банковской карты Visa/Mastercard (например, `₽203 = ₽55 + ₽50 + ₽49 + ₽49` за 4 шага).

- **Специальный гид по российскому Apple ID (₽15–₽55, МТС/Билайн):** https://balanceclear.net/ru/clear-russia-apple-id-balance?utm_source=github&utm_medium=readme
- **Бесплатный онлайн-калькулятор остатка (без входа в Apple ID):** https://balanceclear.net/ru?utm_source=github&utm_medium=readme
- **Balance Clear для iOS (StoreKit 2):** [Скачать в App Store](https://apps.apple.com/app/apple-store/id6841493717?pt=119076084&ct=github_readme&mt=8)

---

## 1. 11 регионов App Store — 13 минимальных тарифов и точные пороги обнуления

Обновлено: **2026-12-16** · Открытые данные JSON: [`data/region-tiers.json`](../data/region-tiers.json)

| Регион | Валюта | 13 пакетов (мин–макс) | Налоги | Точно 0.00 от | Проверенный пример | Гид |
| :--- | :---: | :---: | :--- | :---: | :--- | :---: |
| **United States (US)** (`USA`) | `USD` | `$0.29` – `$1.19` | До налога (5 штатов 0%) | **`$2.31+`** | `$2.37 = $1.19 + $0.89 + $0.29 (3 steps)` | [Открыть гид](https://balanceclear.net/ru/clear-us-apple-id-balance?utm_source=github&utm_medium=readme) |
| **Canada (CA)** (`CAN`) | `CAD` | `CA$0.29` – `CA$1.19` | До налога (5%–15%) | **`CA$1.90+`** | `CA$3.45 = 2× CA$1.25 + CA$0.95 (3 steps)` | [Открыть гид](https://balanceclear.net/ru/clear-canada-apple-id-balance?utm_source=github&utm_medium=readme) |
| **China Mainland (CN)** (`CHN`) | `CNY` | `¥1.00` – `¥5.00` | Налог включён (0% разницы) | **`¥7.80+`** | `¥7.80 = ¥5.00 + ¥2.80 (2 steps)` | [Открыть гид](https://balanceclear.net/ru/clear-china-apple-id-balance?utm_source=github&utm_medium=readme) |
| **Japan (JP)** (`JPN`) | `JPY` | `¥50` – `¥170` | Налог включён (0% разницы) | **`¥50+`** | `¥230 = ¥170 + ¥60 (2 steps)` | [Открыть гид](https://balanceclear.net/ru/clear-japan-apple-id-balance?utm_source=github&utm_medium=readme) |
| **Hong Kong (HK)** (`HKG`) | `HKD` | `HK$2.00` – `HK$14.00` | Налог включён (0% разницы) | **`HK$2.00+`** | `HK$17.00 = HK$14.00 + HK$3.00 (2 steps)` | [Открыть гид](https://balanceclear.net/ru/clear-hong-kong-apple-id-balance?utm_source=github&utm_medium=readme) |
| **Taiwan (TW)** (`TWN`) | `TWD` | `NT$10` – `NT$49` | Налог включён (0% разницы) | **`NT$62+`** | `NT$88 = NT$49 + NT$39 (2 steps)` | [Открыть гид](https://balanceclear.net/ru/clear-taiwan-apple-id-balance?utm_source=github&utm_medium=readme) |
| **Eurozone (EU)** (`DEU`) | `EUR` | `€0.29` – `€1.19` | Налог включён (0% разницы) | **`€2.31+`** | `€3.37 = 2× €1.19 + €0.99 (3 steps)` | [Открыть гид](https://balanceclear.net/ru/clear-euro-apple-id-balance?utm_source=github&utm_medium=readme) |
| **United Kingdom (UK)** (`GBR`) | `GBP` | `£0.29` – `£1.19` | Налог включён (0% разницы) | **`£2.31+`** | `£2.37 = £1.19 + £0.89 + £0.29 (3 steps)` | [Открыть гид](https://balanceclear.net/ru/clear-uk-apple-id-balance?utm_source=github&utm_medium=readme) |
| **Türkiye (TR)** (`TUR`) | `TRY` | `₺2.99` – `₺10.00` | Налог включён (0% разницы) | **`₺70.02+`** | `₺73.45 = 4× ₺9.99 + ₺9.90 + 4× ₺4.90 + ₺3.99 (10 steps)` | [Открыть гид](https://balanceclear.net/ru/clear-turkey-apple-id-balance?utm_source=github&utm_medium=readme) |
| **India (IN)** (`IND`) | `INR` | `₹9.00` – `₹49.00` | Налог включён (0% разницы) | **`₹42.00+`** | `₹85.00 = ₹45.00 + ₹40.00 (2 steps)` | [Открыть гид](https://balanceclear.net/ru/clear-india-apple-id-balance?utm_source=github&utm_medium=readme) |
| **Russia (RU)** (`RUS`) | `RUB` | `₽15.00` – `₽55.00` | Налог включён (0% разницы) | **`₽82.00+`** | `₽203.00 = ₽55.00 + ₽50.00 + 2× ₽49.00 (4 steps)` | [Открыть гид](https://balanceclear.net/ru/clear-russia-apple-id-balance?utm_source=github&utm_medium=readme) |

---

## 2. Особенности обнуления российского Apple ID (RUB / ₽)

1. **НДС 20% уже включён в цену** — никаких налоговых расхождений, сумма списания всегда равна ценнику до рубля.
2. **Карта Visa/Mastercard не нужна** — если остаток от МТС/Билайн или подарочной карты складывается точно (любая целая сумма от `₽82`), App Store списывает 100% средств прямо с баланса аккаунта.
3. **Если остаток меньше `₽15`, попал в пробел `₽16–₽81` или содержит копейки** — либо докупите 1 пакет `₽15` с доплатой пары рублей со счёта МТС/Билайн, либо бесплатно обнулите остаток через чат поддержки Apple (шаблон ниже).

---

## 3. Проверка плана локально через CLI (Node.js 18+, без зависимостей)

```bash
# Россия: ₽203 -> 4 шага (₽55 + ₽50 + 2× ₽49)
node cli/plan.mjs --region RUS --balance 203

# Турция: ₺100
node cli/plan.mjs --region TUR --balance 100

# США (безналоговый штат 0%): $2.37
node cli/plan.mjs --region USA --balance 2.37 --tax 0
```

---

## 4. Шаблон для бесплатного списания остатка в поддержке Apple

Откройте [getsupport.apple.com](https://getsupport.apple.com) (**Выставление счетов и подписки → Остаток на счёте Apple Account → Чат**) и отправьте сообщение:

> Здравствуйте! Я хочу изменить страну/регион моего аккаунта Apple, но на счёте остался небольшой остаток, который не позволяет сменить регион. Пожалуйста, обнулите остаток на моём Apple ID — я подтверждаю согласие на списание остатка. Спасибо!
