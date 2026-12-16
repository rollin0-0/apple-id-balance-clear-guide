/**
 * Open dataset of 11 major App Store storefronts and their lowest 13 official
 * consumable App Store Connect price tiers.
 *
 * Synced automatically from Balance Clear (https://balanceclear.net) on 2026-12-16.
 * Data License: CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/)
 */

export const STORE_REGIONS = [
  {
    "code": "USA",
    "currencyCode": "USD",
    "currencySymbol": "$",
    "minorUnitScale": 2,
    "isTaxExclusive": true,
    "name": "United States (US)",
    "nameZh": "美国 (美区)"
  },
  {
    "code": "CAN",
    "currencyCode": "CAD",
    "currencySymbol": "CA$",
    "minorUnitScale": 2,
    "isTaxExclusive": true,
    "name": "Canada (CA)",
    "nameZh": "加拿大 (加区)"
  },
  {
    "code": "CHN",
    "currencyCode": "CNY",
    "currencySymbol": "¥",
    "minorUnitScale": 2,
    "isTaxExclusive": false,
    "name": "China Mainland (CN)",
    "nameZh": "中国大陆 (国区)"
  },
  {
    "code": "JPN",
    "currencyCode": "JPY",
    "currencySymbol": "¥",
    "minorUnitScale": 0,
    "isTaxExclusive": false,
    "name": "Japan (JP)",
    "nameZh": "日本 (日区)"
  },
  {
    "code": "HKG",
    "currencyCode": "HKD",
    "currencySymbol": "HK$",
    "minorUnitScale": 2,
    "isTaxExclusive": false,
    "name": "Hong Kong (HK)",
    "nameZh": "中国香港 (港区)"
  },
  {
    "code": "TWN",
    "currencyCode": "TWD",
    "currencySymbol": "NT$",
    "minorUnitScale": 0,
    "isTaxExclusive": false,
    "name": "Taiwan (TW)",
    "nameZh": "中国台湾 (台区)"
  },
  {
    "code": "DEU",
    "currencyCode": "EUR",
    "currencySymbol": "€",
    "minorUnitScale": 2,
    "isTaxExclusive": false,
    "name": "Eurozone (EU)",
    "nameZh": "欧元区 (德/法等)"
  },
  {
    "code": "GBR",
    "currencyCode": "GBP",
    "currencySymbol": "£",
    "minorUnitScale": 2,
    "isTaxExclusive": false,
    "name": "United Kingdom (UK)",
    "nameZh": "英国 (英区)"
  },
  {
    "code": "TUR",
    "currencyCode": "TRY",
    "currencySymbol": "₺",
    "minorUnitScale": 2,
    "isTaxExclusive": false,
    "name": "Türkiye (TR)",
    "nameZh": "土耳其 (土区)"
  },
  {
    "code": "IND",
    "currencyCode": "INR",
    "currencySymbol": "₹",
    "minorUnitScale": 2,
    "isTaxExclusive": false,
    "name": "India (IN)",
    "nameZh": "印度 (印区)"
  },
  {
    "code": "RUS",
    "currencyCode": "RUB",
    "currencySymbol": "₽",
    "minorUnitScale": 2,
    "isTaxExclusive": false,
    "name": "Russia (RU)",
    "nameZh": "俄罗斯 (俄区)"
  }
];

export const SKU_DEFINITIONS = [
  {
    "id": "com.balance.clear.coins.t01",
    "tier": 1,
    "coins": 10,
    "prices": {
      "USA": "0.29",
      "CAN": "0.29",
      "CHN": "1.00",
      "JPN": "50",
      "HKG": "2.00",
      "TWN": "10",
      "DEU": "0.29",
      "GBR": "0.29",
      "TUR": "2.99",
      "IND": "9.00",
      "RUS": "15.00"
    }
  },
  {
    "id": "com.balance.clear.coins.t02",
    "tier": 2,
    "coins": 15,
    "prices": {
      "USA": "0.39",
      "CAN": "0.39",
      "CHN": "1.50",
      "JPN": "60",
      "HKG": "3.00",
      "TWN": "15",
      "DEU": "0.39",
      "GBR": "0.39",
      "TUR": "3.99",
      "IND": "10.00",
      "RUS": "19.00"
    }
  },
  {
    "id": "com.balance.clear.coins.t03",
    "tier": 3,
    "coins": 20,
    "prices": {
      "USA": "0.49",
      "CAN": "0.49",
      "CHN": "1.80",
      "JPN": "70",
      "HKG": "4.00",
      "TWN": "19",
      "DEU": "0.49",
      "GBR": "0.49",
      "TUR": "4.90",
      "IND": "15.00",
      "RUS": "20.00"
    }
  },
  {
    "id": "com.balance.clear.coins.t04",
    "tier": 4,
    "coins": 25,
    "prices": {
      "USA": "0.59",
      "CAN": "0.59",
      "CHN": "2.00",
      "JPN": "80",
      "HKG": "5.00",
      "TWN": "20",
      "DEU": "0.59",
      "GBR": "0.59",
      "TUR": "4.99",
      "IND": "19.00",
      "RUS": "25.00"
    }
  },
  {
    "id": "com.balance.clear.coins.t05",
    "tier": 5,
    "coins": 30,
    "prices": {
      "USA": "0.69",
      "CAN": "0.69",
      "CHN": "2.50",
      "JPN": "90",
      "HKG": "6.00",
      "TWN": "25",
      "DEU": "0.69",
      "GBR": "0.69",
      "TUR": "5.00",
      "IND": "20.00",
      "RUS": "29.00"
    }
  },
  {
    "id": "com.balance.clear.coins.t06",
    "tier": 6,
    "coins": 35,
    "prices": {
      "USA": "0.79",
      "CAN": "0.79",
      "CHN": "2.80",
      "JPN": "100",
      "HKG": "7.00",
      "TWN": "29",
      "DEU": "0.79",
      "GBR": "0.79",
      "TUR": "5.99",
      "IND": "25.00",
      "RUS": "30.00"
    }
  },
  {
    "id": "com.balance.clear.coins.t07",
    "tier": 7,
    "coins": 40,
    "prices": {
      "USA": "0.89",
      "CAN": "0.89",
      "CHN": "3.00",
      "JPN": "110",
      "HKG": "8.00",
      "TWN": "30",
      "DEU": "0.89",
      "GBR": "0.89",
      "TUR": "6.99",
      "IND": "29.00",
      "RUS": "35.00"
    }
  },
  {
    "id": "com.balance.clear.coins.t08",
    "tier": 8,
    "coins": 42,
    "prices": {
      "USA": "0.90",
      "CAN": "0.90",
      "CHN": "3.50",
      "JPN": "120",
      "HKG": "9.00",
      "TWN": "33",
      "DEU": "0.90",
      "GBR": "0.90",
      "TUR": "7.99",
      "IND": "30.00",
      "RUS": "39.00"
    }
  },
  {
    "id": "com.balance.clear.coins.t09",
    "tier": 9,
    "coins": 45,
    "prices": {
      "USA": "0.95",
      "CAN": "0.95",
      "CHN": "3.80",
      "JPN": "130",
      "HKG": "10.00",
      "TWN": "35",
      "DEU": "0.95",
      "GBR": "0.95",
      "TUR": "8.99",
      "IND": "35.00",
      "RUS": "40.00"
    }
  },
  {
    "id": "com.balance.clear.coins.t10",
    "tier": 10,
    "coins": 48,
    "prices": {
      "USA": "0.99",
      "CAN": "0.99",
      "CHN": "4.00",
      "JPN": "140",
      "HKG": "11.00",
      "TWN": "39",
      "DEU": "0.99",
      "GBR": "0.99",
      "TUR": "9.00",
      "IND": "39.00",
      "RUS": "45.00"
    }
  },
  {
    "id": "com.balance.clear.coins.t11",
    "tier": 11,
    "coins": 50,
    "prices": {
      "USA": "1.00",
      "CAN": "1.00",
      "CHN": "4.50",
      "JPN": "150",
      "HKG": "12.00",
      "TWN": "40",
      "DEU": "1.00",
      "GBR": "1.00",
      "TUR": "9.90",
      "IND": "40.00",
      "RUS": "49.00"
    }
  },
  {
    "id": "com.balance.clear.coins.t12",
    "tier": 12,
    "coins": 60,
    "prices": {
      "USA": "1.09",
      "CAN": "1.09",
      "CHN": "4.80",
      "JPN": "160",
      "HKG": "13.00",
      "TWN": "45",
      "DEU": "1.09",
      "GBR": "1.09",
      "TUR": "9.99",
      "IND": "45.00",
      "RUS": "50.00"
    }
  },
  {
    "id": "com.balance.clear.coins.t13",
    "tier": 13,
    "coins": 65,
    "prices": {
      "USA": "1.19",
      "CAN": "1.19",
      "CHN": "5.00",
      "JPN": "170",
      "HKG": "14.00",
      "TWN": "49",
      "DEU": "1.19",
      "GBR": "1.19",
      "TUR": "10.00",
      "IND": "49.00",
      "RUS": "55.00"
    }
  }
];

export function getRegionByCode(code) {
  const upper = String(code || '').trim().toUpperCase();
  return STORE_REGIONS.find((r) => r.code === upper) || null;
}
