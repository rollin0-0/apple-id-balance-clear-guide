# Apple ID 残高ゼロ化ガイド・北米消費税オープンデータ＆計算アルゴリズム（2026）

[English](../README.md) · [简体中文](./README.zh-CN.md) · [Русский](./README.ru.md) · **日本語**

> **結論：** Apple Account（Apple ID）の国または地域を変更するには、ストアクレジット残高を厳密に **`0.00`** にする必要があります。日本ストアは税込 `¥50–¥170` の全 13 段階（`¥10` 刻み）、米国は非課税 5 州（`$0.29–$1.19`、`$2.31+` は 1 セント単位で完全ゼロ化）、ロシアは税込 `₽15–₽55`（`₽82+` は 1 ルーブル単位で完全ゼロ化）に対応しています。

- **無料 Web 残高ゼロ化シミュレーター（ログイン不要）：** https://balanceclear.net/ja?utm_source=github&utm_medium=readme
- **日本 Apple ID 残高ゼロ化ガイド：** https://balanceclear.net/ja/clear-japan-apple-id-balance?utm_source=github&utm_medium=readme
- **米国 51 州 App Store 消費税早見表：** https://balanceclear.net/ja/us-sales-tax?utm_source=github&utm_medium=readme
- **Balance Clear iOS アプリ（StoreKit 2 実価格決済）：** [App Store で入手](https://apps.apple.com/app/apple-store/id6841493717?pt=119076084&ct=github_readme&mt=8)

---

## 1. 主要 11 ストアの実在 13 段階価格帯＆完全ゼロ化開始額

更新日：**2026-12-16** · JSON データセット：[`data/region-tiers.json`](../data/region-tiers.json)

| ストア地域 | 通貨 | 実在13段階価格帯 | 税制 | 100%ゼロ化開始額 | 計算実例 | ガイド |
| :--- | :---: | :---: | :--- | :---: | :--- | :---: |
| **United States (US)** (`USA`) | `USD` | `$0.29` – `$1.19` | 税抜（非課税5州あり） | **`$2.31+`** | `$2.37 = $1.19 + $0.89 + $0.29 (3 steps)` | [詳細を見る](https://balanceclear.net/ja/clear-us-apple-id-balance?utm_source=github&utm_medium=readme) |
| **Canada (CA)** (`CAN`) | `CAD` | `CA$0.29` – `CA$1.19` | 税抜（5%〜15%州税） | **`CA$1.90+`** | `CA$3.45 = 2× CA$1.25 + CA$0.95 (3 steps)` | [詳細を見る](https://balanceclear.net/ja/clear-canada-apple-id-balance?utm_source=github&utm_medium=readme) |
| **China Mainland (CN)** (`CHN`) | `CNY` | `¥1.00` – `¥5.00` | 税込表示（税差0%） | **`¥7.80+`** | `¥7.80 = ¥5.00 + ¥2.80 (2 steps)` | [詳細を見る](https://balanceclear.net/ja/clear-china-apple-id-balance?utm_source=github&utm_medium=readme) |
| **Japan (JP)** (`JPN`) | `JPY` | `¥50` – `¥170` | 税込表示（税差0%） | **`¥50+`** | `¥230 = ¥170 + ¥60 (2 steps)` | [詳細を見る](https://balanceclear.net/ja/clear-japan-apple-id-balance?utm_source=github&utm_medium=readme) |
| **Hong Kong (HK)** (`HKG`) | `HKD` | `HK$2.00` – `HK$14.00` | 税込表示（税差0%） | **`HK$2.00+`** | `HK$17.00 = HK$14.00 + HK$3.00 (2 steps)` | [詳細を見る](https://balanceclear.net/ja/clear-hong-kong-apple-id-balance?utm_source=github&utm_medium=readme) |
| **Taiwan (TW)** (`TWN`) | `TWD` | `NT$10` – `NT$49` | 税込表示（税差0%） | **`NT$62+`** | `NT$88 = NT$49 + NT$39 (2 steps)` | [詳細を見る](https://balanceclear.net/ja/clear-taiwan-apple-id-balance?utm_source=github&utm_medium=readme) |
| **Eurozone (EU)** (`DEU`) | `EUR` | `€0.29` – `€1.19` | 税込表示（税差0%） | **`€2.31+`** | `€3.37 = 2× €1.19 + €0.99 (3 steps)` | [詳細を見る](https://balanceclear.net/ja/clear-euro-apple-id-balance?utm_source=github&utm_medium=readme) |
| **United Kingdom (UK)** (`GBR`) | `GBP` | `£0.29` – `£1.19` | 税込表示（税差0%） | **`£2.31+`** | `£2.37 = £1.19 + £0.89 + £0.29 (3 steps)` | [詳細を見る](https://balanceclear.net/ja/clear-uk-apple-id-balance?utm_source=github&utm_medium=readme) |
| **Türkiye (TR)** (`TUR`) | `TRY` | `₺2.99` – `₺10.00` | 税込表示（税差0%） | **`₺70.02+`** | `₺73.45 = 4× ₺9.99 + ₺9.90 + 4× ₺4.90 + ₺3.99 (10 steps)` | [詳細を見る](https://balanceclear.net/ja/clear-turkey-apple-id-balance?utm_source=github&utm_medium=readme) |
| **India (IN)** (`IND`) | `INR` | `₹9.00` – `₹49.00` | 税込表示（税差0%） | **`₹42.00+`** | `₹85.00 = ₹45.00 + ₹40.00 (2 steps)` | [詳細を見る](https://balanceclear.net/ja/clear-india-apple-id-balance?utm_source=github&utm_medium=readme) |
| **Russia (RU)** (`RUS`) | `RUB` | `₽15.00` – `₽55.00` | 税込表示（税差0%） | **`₽82.00+`** | `₽203.00 = ₽55.00 + ₽50.00 + 2× ₽49.00 (4 steps)` | [詳細を見る](https://balanceclear.net/ja/clear-russia-apple-id-balance?utm_source=github&utm_medium=readme) |

---

## 2. ローカル CLI 計算ツール（依存関係ゼロ・Node 18+）

```bash
# 日本ストア ¥230（2 ステップ：¥170 + ¥60）
node cli/plan.mjs --region JPN --balance 230

# 米国非課税州 $2.37（3 ステップ：$1.19 + $0.89 + $0.29）
node cli/plan.mjs --region USA --balance 2.37 --tax 0

# ロシアストア ₽203（4 ステップ：₽55 + ₽50 + 2× ₽49）
node cli/plan.mjs --region RUS --balance 203
```

---

## 3. 最低価格未満の残高を Apple サポートで無料放棄するテンプレート

[getsupport.apple.com](https://getsupport.apple.com)（請求とサブスクリプション → Apple Account 残高 → チャット）で以下を送信してください：

> こんにちは。Apple Accountの国または地域を変更したいのですが、アカウントに少額の残高が残っているため変更できません。残高を放棄することに同意しますので、残高をゼロにクリアしていただけますでしょうか？よろしくお願いいたします。
