// 시황 현황판 숫자 파일 (GitHub Actions가 5분마다 자동 생성)
// - 시세: CNBC 시세 데이터(지연 시세일 수 있음), 뉴스: Google 뉴스 RSS
// - 가져오지 못한 지표는 이전 값을 그대로 두며, 그 값의 asOf·collectedAt이 함께 남는다.
window.MARKET_DATA = {
  "generatedAt": "2026-12-10T08:51:26+09:00",
  "metrics": [
    {
      "id": "kospi",
      "group": "주식",
      "name": "코스피",
      "unit": "pt",
      "value": 5260.88,
      "change": "확인 필요",
      "changePct": "확인 필요",
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-09 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "collectedAt": "2026-12-10T08:51:26+09:00",
      "note": ""
    },
    {
      "id": "kosdaq",
      "group": "주식",
      "name": "코스닥",
      "unit": "pt",
      "value": 724.63,
      "change": "확인 필요",
      "changePct": "확인 필요",
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-09 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "collectedAt": "2026-12-10T08:51:26+09:00",
      "note": ""
    },
    {
      "id": "sp500",
      "group": "주식",
      "name": "S&P 500",
      "unit": "pt",
      "value": 7258.07,
      "change": 0.99,
      "changePct": 0.01,
      "open": 7239.39,
      "high": 7287.51,
      "low": 7157.31,
      "asOf": "2026-12-09 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "collectedAt": "2026-12-10T08:51:26+09:00",
      "note": ""
    },
    {
      "id": "nasdaq",
      "group": "주식",
      "name": "나스닥 종합",
      "unit": "pt",
      "value": 24063.38,
      "change": 37.28,
      "changePct": 0.16,
      "open": 23920.44,
      "high": 24159.43,
      "low": 23674.98,
      "asOf": "2026-12-09 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "collectedAt": "2026-12-10T08:51:26+09:00",
      "note": ""
    },
    {
      "id": "dow",
      "group": "주식",
      "name": "다우 존스",
      "unit": "pt",
      "value": 50735.17,
      "change": -3.63,
      "changePct": -0.01,
      "open": 50634.43,
      "high": 50979.72,
      "low": 50151.32,
      "asOf": "2026-12-09 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "collectedAt": "2026-12-10T08:51:26+09:00",
      "note": ""
    },
    {
      "id": "ndx",
      "group": "주식",
      "name": "나스닥 100",
      "unit": "pt",
      "value": 26852.44,
      "change": 161.06,
      "changePct": 0.6,
      "open": 26573.71,
      "high": 26914.26,
      "low": 26352.26,
      "asOf": "2026-12-09 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "collectedAt": "2026-12-10T08:51:26+09:00",
      "note": ""
    },
    {
      "id": "usdkrw",
      "group": "환율",
      "name": "원/달러 (USD)",
      "unit": "원",
      "value": 1317.86,
      "change": -0.21,
      "changePct": -0.02,
      "open": 1317.31,
      "high": 1318.9,
      "low": 1317.76,
      "asOf": "2026-12-09 18:51 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "collectedAt": "2026-12-10T08:51:26+09:00",
      "note": ""
    },
    {
      "id": "jpykrw",
      "group": "환율",
      "name": "원/엔 (100엔)",
      "unit": "원",
      "value": 817.99,
      "change": -0.48,
      "changePct": -0.06,
      "open": 818.22,
      "high": 818.78,
      "low": 817.98,
      "asOf": "2026-12-09 18:51 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "collectedAt": "2026-12-10T08:51:26+09:00",
      "note": ""
    },
    {
      "id": "eurkrw",
      "group": "환율",
      "name": "원/유로 (EUR)",
      "unit": "원",
      "value": 1435.41,
      "change": 0.3,
      "changePct": 0.02,
      "open": 1435.25,
      "high": 1436.77,
      "low": 1434.93,
      "asOf": "2026-12-09 18:51 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "collectedAt": "2026-12-10T08:51:26+09:00",
      "note": ""
    },
    {
      "id": "us10y",
      "group": "채권금리",
      "name": "미국 국채 10년",
      "unit": "%",
      "value": 4.965,
      "change": 0.028,
      "changePct": "확인 필요",
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-09 18:51 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "collectedAt": "2026-12-10T08:51:26+09:00",
      "note": "금리는 등락률 미사용"
    },
    {
      "id": "kr3y",
      "group": "채권금리",
      "name": "한국 국고채 3년",
      "unit": "%",
      "value": 3.595,
      "change": -0.053,
      "changePct": "확인 필요",
      "open": 3.595,
      "high": 3.595,
      "low": 3.595,
      "asOf": "2026-12-09 18:36 시세 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "collectedAt": "2026-12-10T08:51:26+09:00",
      "note": "금리는 등락률 미사용"
    },
    {
      "id": "krcorp3y",
      "group": "채권금리",
      "name": "한국 회사채 3년 (AA-)",
      "unit": "%",
      "value": 4.314,
      "change": -0.041,
      "changePct": "확인 필요",
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-09 일별 금리 (한국은행)",
      "source": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "ohlcSource": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "collectedAt": "2026-12-10T08:51:26+09:00",
      "note": "일별 확정 금리 · 시가·고가·저가 없음"
    },
    {
      "id": "bokrate",
      "group": "채권금리",
      "name": "한국은행 기준금리",
      "unit": "%",
      "value": 3.25,
      "change": 0,
      "changePct": "확인 필요",
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-07 일별 금리 (한국은행)",
      "source": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "ohlcSource": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "collectedAt": "2026-12-10T08:51:26+09:00",
      "note": "금융통화위원회 결정 시에만 변경 · 시가·고가·저가 없음",
      "history": [
        {
          "value": 3.25,
          "ym": "2026-11"
        },
        {
          "value": 3,
          "ym": "2026-08"
        },
        {
          "value": 2.75,
          "ym": "2026-07"
        }
      ]
    },
    {
      "id": "usrate",
      "group": "채권금리",
      "name": "미국 기준금리 (연준)",
      "unit": "%",
      "value": 3.875,
      "change": 0,
      "changePct": "확인 필요",
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-10 월별 정책금리 (한국은행 ECOS)",
      "source": {
        "name": "한국은행 ECOS (국제 주요국 정책금리)",
        "url": "https://ecos.bok.or.kr/"
      },
      "ohlcSource": {
        "name": "한국은행 ECOS (국제 주요국 정책금리)",
        "url": "https://ecos.bok.or.kr/"
      },
      "collectedAt": "2026-12-10T08:51:26+09:00",
      "note": "연준(FOMC) 결정 시에만 변경 · 월별 자료 · 시가·고가·저가 없음",
      "history": [
        {
          "value": 3.875,
          "ym": "2026-09"
        },
        {
          "value": 3.625,
          "ym": "2025-12"
        },
        {
          "value": 3.875,
          "ym": "2025-10"
        }
      ]
    },
    {
      "id": "gold",
      "group": "원자재",
      "name": "금",
      "unit": "달러/oz",
      "value": 3862.3,
      "change": 60.5,
      "changePct": 1.59,
      "open": 3857.7,
      "high": 3867.1,
      "low": 3840.1,
      "asOf": "2026-12-09 18:41 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "collectedAt": "2026-12-10T08:51:26+09:00",
      "note": ""
    },
    {
      "id": "silver",
      "group": "원자재",
      "name": "은",
      "unit": "달러/oz",
      "value": 47.19,
      "change": 1.3,
      "changePct": 2.83,
      "open": 47.05,
      "high": 47.27,
      "low": 46.73,
      "asOf": "2026-12-09 18:41 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "collectedAt": "2026-12-10T08:51:26+09:00",
      "note": ""
    },
    {
      "id": "wti",
      "group": "원자재",
      "name": "WTI 유가",
      "unit": "달러/배럴",
      "value": 82.36,
      "change": 0.35,
      "changePct": 0.43,
      "open": 82.36,
      "high": 82.38,
      "low": 82.23,
      "asOf": "2026-12-09 18:41 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "collectedAt": "2026-12-10T08:51:26+09:00",
      "note": ""
    },
    {
      "id": "btc",
      "group": "암호화폐",
      "name": "비트코인",
      "unit": "달러",
      "value": 50536.5,
      "change": 3091.5,
      "changePct": 6.52,
      "open": 47457.5,
      "high": 51022.86,
      "low": 46807.14,
      "asOf": "2026-12-09 18:51 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "collectedAt": "2026-12-10T08:51:26+09:00",
      "note": ""
    },
    {
      "id": "eth",
      "group": "암호화폐",
      "name": "이더리움",
      "unit": "달러",
      "value": 1511.95,
      "change": 79.08,
      "changePct": 5.52,
      "open": 1432.53,
      "high": 1539.8,
      "low": 1402.1,
      "asOf": "2026-12-09 18:51 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "collectedAt": "2026-12-10T08:51:26+09:00",
      "note": ""
    },
    {
      "id": "bnb",
      "group": "암호화폐",
      "name": "BNB",
      "unit": "달러",
      "value": 458.87,
      "change": 12.47,
      "changePct": 2.79,
      "open": 446.4,
      "high": 467,
      "low": 440.17,
      "asOf": "2026-12-10 08:51 시세 (한국 시간, 24시간 기준)",
      "source": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "ohlcSource": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "collectedAt": "2026-12-10T08:51:26+09:00",
      "note": "USDT 기준 시세"
    },
    {
      "id": "us-aapl",
      "group": "미국 시총 TOP 10",
      "name": "1. 애플 · AAPL",
      "unit": "달러",
      "value": 352.27,
      "change": -1.78,
      "changePct": -0.5,
      "open": 353.56,
      "high": 353.85,
      "low": 348.14,
      "asOf": "2026-12-09 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "collectedAt": "2026-12-10T08:51:26+09:00",
      "note": "",
      "marketCap": "5.12조 달러"
    },
    {
      "id": "us-msft",
      "group": "미국 시총 TOP 10",
      "name": "2. 마이크로소프트 · MSFT",
      "unit": "달러",
      "value": 457.89,
      "change": -18.99,
      "changePct": -3.98,
      "open": 465.75,
      "high": 470.88,
      "low": 453.55,
      "asOf": "2026-12-09 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "collectedAt": "2026-12-10T08:51:26+09:00",
      "note": "",
      "marketCap": "3.40조 달러"
    },
    {
      "id": "us-googl",
      "group": "미국 시총 TOP 10",
      "name": "3. 알파벳 · GOOGL",
      "unit": "달러",
      "value": 282.54,
      "change": -2.01,
      "changePct": -0.71,
      "open": 284.43,
      "high": 285.12,
      "low": 278.36,
      "asOf": "2026-12-09 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "collectedAt": "2026-12-10T08:51:26+09:00",
      "note": "",
      "marketCap": "3.39조 달러"
    },
    {
      "id": "us-nvda",
      "group": "미국 시총 TOP 10",
      "name": "4. 엔비디아 · NVDA",
      "unit": "달러",
      "value": 132.82,
      "change": 2.96,
      "changePct": 2.28,
      "open": 129.96,
      "high": 134.39,
      "low": 128.76,
      "asOf": "2026-12-09 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "collectedAt": "2026-12-10T08:51:26+09:00",
      "note": "",
      "marketCap": "3.20조 달러"
    },
    {
      "id": "us-amzn",
      "group": "미국 시총 TOP 10",
      "name": "5. 아마존 · AMZN",
      "unit": "달러",
      "value": 257.55,
      "change": -1.88,
      "changePct": -0.72,
      "open": 259.67,
      "high": 260.8,
      "low": 254.09,
      "asOf": "2026-12-09 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "collectedAt": "2026-12-10T08:51:26+09:00",
      "note": "",
      "marketCap": "2.79조 달러"
    },
    {
      "id": "us-meta",
      "group": "미국 시총 TOP 10",
      "name": "6. 메타 · META",
      "unit": "달러",
      "value": 651.17,
      "change": -9.45,
      "changePct": -1.43,
      "open": 661.95,
      "high": 662.75,
      "low": 639.75,
      "asOf": "2026-12-09 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "collectedAt": "2026-12-10T08:51:26+09:00",
      "note": "",
      "marketCap": "1.69조 달러"
    },
    {
      "id": "us-avgo",
      "group": "미국 시총 TOP 10",
      "name": "7. 브로드컴 · AVGO",
      "unit": "달러",
      "value": 316.37,
      "change": 4.33,
      "changePct": 1.39,
      "open": 311.56,
      "high": 318.05,
      "low": 306.69,
      "asOf": "2026-12-09 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "collectedAt": "2026-12-10T08:51:26+09:00",
      "note": "",
      "marketCap": "1.51조 달러"
    },
    {
      "id": "us-tsla",
      "group": "미국 시총 TOP 10",
      "name": "8. 테슬라 · TSLA",
      "unit": "달러",
      "value": 349.02,
      "change": -15.68,
      "changePct": -4.3,
      "open": 359.58,
      "high": 361.2,
      "low": 348.17,
      "asOf": "2026-12-09 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "collectedAt": "2026-12-10T08:51:26+09:00",
      "note": "",
      "marketCap": "1.38조 달러"
    },
    {
      "id": "us-lly",
      "group": "미국 시총 TOP 10",
      "name": "9. 일라이 릴리 · LLY",
      "unit": "달러",
      "value": 1407.69,
      "change": -16.41,
      "changePct": -1.15,
      "open": 1415,
      "high": 1429,
      "low": 1405.71,
      "asOf": "2026-12-09 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "collectedAt": "2026-12-10T08:51:26+09:00",
      "note": "",
      "marketCap": "1.32조 달러"
    },
    {
      "id": "us-brkb",
      "group": "미국 시총 TOP 10",
      "name": "10. 버크셔 해서웨이 · BRK.B",
      "unit": "달러",
      "value": 571.49,
      "change": -5.88,
      "changePct": -1.02,
      "open": 576,
      "high": 577.92,
      "low": 568.2,
      "asOf": "2026-12-09 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "collectedAt": "2026-12-10T08:51:26+09:00",
      "note": "",
      "marketCap": "1.23조 달러"
    },
    {
      "id": "kr-005930",
      "group": "한국 시총 TOP 10",
      "name": "1. 삼성전자",
      "unit": "원",
      "value": 182400,
      "change": 0,
      "changePct": 0,
      "open": 188900,
      "high": 191800,
      "low": 182400,
      "decimals": 0,
      "asOf": "2026-12-10 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "collectedAt": "2026-12-10T08:51:26+09:00",
      "note": "",
      "marketCap": "1,066조 3,612억원"
    },
    {
      "id": "kr-000660",
      "group": "한국 시총 TOP 10",
      "name": "2. SK하이닉스",
      "unit": "원",
      "value": 1229000,
      "change": 0,
      "changePct": 0,
      "open": 1305000,
      "high": 1315000,
      "low": 1229000,
      "decimals": 0,
      "asOf": "2026-12-10 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "collectedAt": "2026-12-10T08:51:26+09:00",
      "note": "",
      "marketCap": "868조 6,561억원"
    },
    {
      "id": "kr-402340",
      "group": "한국 시총 TOP 10",
      "name": "3. SK스퀘어",
      "unit": "원",
      "value": 737000,
      "change": 0,
      "changePct": 0,
      "open": 774000,
      "high": 779000,
      "low": 737000,
      "decimals": 0,
      "asOf": "2026-12-10 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "collectedAt": "2026-12-10T08:51:26+09:00",
      "note": "",
      "marketCap": "97조 2,280억원"
    },
    {
      "id": "kr-373220",
      "group": "한국 시총 TOP 10",
      "name": "4. LG에너지솔루션",
      "unit": "원",
      "value": 332500,
      "change": 0,
      "changePct": 0,
      "open": 333000,
      "high": 339000,
      "low": 332500,
      "decimals": 0,
      "asOf": "2026-12-10 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "collectedAt": "2026-12-10T08:51:26+09:00",
      "note": "",
      "marketCap": "77조 8,050억원"
    },
    {
      "id": "kr-009150",
      "group": "한국 시총 TOP 10",
      "name": "5. 삼성전기",
      "unit": "원",
      "value": 947000,
      "change": 0,
      "changePct": 0,
      "open": 994000,
      "high": 1011000,
      "low": 947000,
      "decimals": 0,
      "asOf": "2026-12-10 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "collectedAt": "2026-12-10T08:51:26+09:00",
      "note": "",
      "marketCap": "70조 7,349억원"
    },
    {
      "id": "kr-207940",
      "group": "한국 시총 TOP 10",
      "name": "6. 삼성바이오로직스",
      "unit": "원",
      "value": 1430000,
      "change": 0,
      "changePct": 0,
      "open": 1444000,
      "high": 1444000,
      "low": 1409000,
      "decimals": 0,
      "asOf": "2026-12-10 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "collectedAt": "2026-12-10T08:51:26+09:00",
      "note": "",
      "marketCap": "69조 4,422억원"
    },
    {
      "id": "kr-005380",
      "group": "한국 시총 TOP 10",
      "name": "7. 현대차",
      "unit": "원",
      "value": 274500,
      "change": 0,
      "changePct": 0,
      "open": 279000,
      "high": 283000,
      "low": 274500,
      "decimals": 0,
      "asOf": "2026-12-10 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "collectedAt": "2026-12-10T08:51:26+09:00",
      "note": "",
      "marketCap": "55조 8,516억원"
    },
    {
      "id": "kr-032830",
      "group": "한국 시총 TOP 10",
      "name": "8. 삼성생명",
      "unit": "원",
      "value": 278000,
      "change": 0,
      "changePct": 0,
      "open": 283000,
      "high": 286500,
      "low": 278000,
      "decimals": 0,
      "asOf": "2026-12-10 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "collectedAt": "2026-12-10T08:51:26+09:00",
      "note": "",
      "marketCap": "55조 6,000억원"
    },
    {
      "id": "kr-105560",
      "group": "한국 시총 TOP 10",
      "name": "9. KB금융",
      "unit": "원",
      "value": 154100,
      "change": 0,
      "changePct": 0,
      "open": 157100,
      "high": 157500,
      "low": 153500,
      "decimals": 0,
      "asOf": "2026-12-10 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "collectedAt": "2026-12-10T08:51:26+09:00",
      "note": "",
      "marketCap": "54조 6,574억원"
    },
    {
      "id": "kr-068270",
      "group": "한국 시총 TOP 10",
      "name": "10. 셀트리온",
      "unit": "원",
      "value": 222000,
      "change": 0,
      "changePct": 0,
      "open": 221500,
      "high": 223000,
      "low": 220000,
      "decimals": 0,
      "asOf": "2026-12-10 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/068270"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/068270"
      },
      "collectedAt": "2026-12-10T08:51:26+09:00",
      "note": "",
      "marketCap": "51조 5,327억원"
    }
  ],
  "news": [
    {
      "title": "뉴욕증시, 매파 연준에 출렁…낙폭 만회하며 보합권 마감",
      "press": "OBS경인TV",
      "url": "https://news.google.com/rss/articles/CBMibkFVX3lxTFBMVG9MczFpUW11R19WQnpfZEY1WFFVVXlxVXBGS3NGTTdETExYcGIySjhhRS1MYU1va25POGdpSFJrNzlGS09JN3dHTWdvbVVtUWg4NFg5dGh1VVdFSFhSb3dVbjRoRTBPYmoyS3lR?oc=5",
      "publishedAt": "2026-12-10",
      "collectedAt": "2026-12-10T08:51:26+09:00"
    },
    {
      "title": "뉴욕증시, FOMC 매파적 점도표 소화 혼조 마감···마이크론 11% 급등",
      "press": "글로벌E",
      "url": "https://news.google.com/rss/articles/CBMia0FVX3lxTFB4N0RMelF5ZXpSM1RYOEIyYXV0bGRxd3dfcVZRVlFMRFYySVpXQS1vaFB2TVpTY19hRkZDbkJlcUlGN0dObUgtUTF0UmtFczBjXzA2WHdZVEdPRG9wcXJwRWxTazBOUkxyOFJv0gFvQVVfeXFMTWtEcUp5a3hudUExQjVxbGFvS0VzLTgzQm9sNTRUZTRDZzJtZ1RGZ05XYmh0c1pSdERKSE5rTGUwZ3pmRnlmMjdWNTBJTXdROTRTU3kyYUQ1NVRWbmpEVjB3TlJROGl5M1dpa0IxeVd3?oc=5",
      "publishedAt": "2026-12-10",
      "collectedAt": "2026-12-10T08:51:26+09:00"
    },
    {
      "title": "연준 만장일치 금리 인상에도 뉴욕증시 선방…S&P500 장중 1.4% 낙폭 만회",
      "press": "www.theconnectmoney.com",
      "url": "https://news.google.com/rss/articles/CBMiYEFVX3lxTFBMYS1yek1YM1o2MnN4eEJSN2JxXzgwVWthbGJXMW10WVExSE1xM2Z6bjlxSFNZWWFCUll2aXpNNWh4LTlUVERSSlcwMU0zSG9ILVc0OHpMdG5zWkhxWW5WQg?oc=5",
      "publishedAt": "2026-12-10",
      "collectedAt": "2026-12-10T08:51:26+09:00"
    },
    {
      "title": "[뉴욕증시포커스] 연준 금리 인상에도 혼조 마감…반도체·가상자산株 반등",
      "press": "굿모닝경제",
      "url": "https://news.google.com/rss/articles/CBMibEFVX3lxTE5PYWtIT3JNYVZqY29JMm9xdnB3d0hrMy1vWXhrd2ZwMTFvUldnalhhMmI3Mkh6MVNwOUZIZ2FGaVZabjJaTTB2akdvZU55RFctUm93XzFoWVhISWx0amFvT2ZUbnMyNnpGb1VzUw?oc=5",
      "publishedAt": "2026-12-10",
      "collectedAt": "2026-12-10T08:51:26+09:00"
    },
    {
      "title": "뉴욕증시, 연준 금리 인상에 출렁…반도체 급등에 낙폭 만회하며 혼조 마감",
      "press": "www.gfr.co.kr",
      "url": "https://news.google.com/rss/articles/CBMiZEFVX3lxTE9mVUdvWkNDWmg2Vzc5M05WYzJ1VkpYQkh5NGQ1S0pBbVhhbnFKSDlKaDc3WUpRaVNuelpwT0tjR1U1SWxnNlJQaDZPLVBaZmdNU19PbmVHZjdnSzgyYS1OdmgzQno?oc=5",
      "publishedAt": "2026-12-10",
      "collectedAt": "2026-12-10T08:51:26+09:00"
    },
    {
      "title": "[3분증시] ​​​​미 연준 금리 인상 여파…뉴욕증시 혼조 마감",
      "press": "연합뉴스 한민족센터",
      "url": "https://news.google.com/rss/articles/CBMidEFVX3lxTFBvdGh1QVVnMnJkWVRIOF9Ya0lUREIzUFNIT25KNmNPMk03RXpUSnh0b1pBQlNvRW9mNThkMFlkU3BHeUNXNUVLQTVCUlV2cDB4eVA2SVlJbVRWdXFCR2FRenJJd0dqRmxBZFNudGQ3T016UDFM?oc=5",
      "publishedAt": "2026-12-10",
      "collectedAt": "2026-12-10T08:51:26+09:00"
    },
    {
      "title": "뉴욕증시, 연준 '매파 인상'에도 낙폭 만회…반도체주 강세[뉴스새벽배송]",
      "press": "이데일리",
      "url": "https://news.google.com/rss/articles/CBMigAFBVV95cUxQWnJWS1BvVnF3SnVFWnVZZTBZa1FZWTdiVUZudmFWUElrYmFYalA1Y2dQRVlXNXhhYktvQzc2RlZVWVdJVm1CRUJlUm1wOXY3bmJLcDlnZzRGbHNuR1lxRHBxdHB2c2hjQmJFaGhPUlUxYjRiWllUTUNxVnM0UjY5Qg?oc=5",
      "publishedAt": "2026-12-10",
      "collectedAt": "2026-12-10T08:51:26+09:00"
    },
    {
      "title": "금리 인상 버틴 뉴욕증시‥혼조세 마감",
      "press": "MBC 뉴스",
      "url": "https://news.google.com/rss/articles/CBMiekFVX3lxTFBqRHJ1NHBGMjlhd2xxbkdIRGphdExHYXlrWFZ0MldEMk42NjFvNTA0Z3ZISi1DSDdvQ0tGdUxfUnVXbW9hNEhIRDZLc0ptckhrMHFfSllzeGZyajR4YnVlbFBlX3A3TGJMTVNsY1RWUFdad1NiRU10alVR0gF6QVVfeXFMTXJBM2N6RXJuaFk4UUwwZVVMbEN4bDNGNnd2TW9BWjRTakd6S0twSkdQZU9tNUVWckdWeXhDTFR3MVAxM281c0kzYnAzdHQxT3kzd1hDRG53VDNicGMtREc4OFV1angtZTJ0Y3dzdm4xNGlQX1N6TjV5M1E?oc=5",
      "publishedAt": "2026-12-10",
      "collectedAt": "2026-12-10T08:51:26+09:00"
    },
    {
      "title": "[마감 시황] 코스피, FOMC 경계감에 5223.94 마감…외국인·기관 동반 매도",
      "press": "폴리뉴스 Polinews",
      "url": "https://news.google.com/rss/articles/CBMibkFVX3lxTFB2QU83enYyUklIRFlFcWVKMmhWb1JjT0FWQ05ISzZtbVdEN2dST0JuTUFMS0hzYzJaUTAtYkZ5elBQNFlFdm82c0VQX2NKcVBtN1VaZXZyRm4xNDBfeVJCd1NQQzJOb0V1eVJTQml3?oc=5",
      "publishedAt": "2026-12-09",
      "collectedAt": "2026-12-10T08:51:26+09:00"
    },
    {
      "title": "[외환-마감] FOMC 보고 가자…1,310원 후반대 제자리걸음",
      "press": "연합인포맥스",
      "url": "https://news.google.com/rss/articles/CBMicEFVX3lxTFBjUUNLSElMQXZWU1FDdDFDLTZBcVZqRlVFYVdja1F6U2pZV0FHTFJMbjBlczdqWnFCWGYta0ZZaThqaE5wcXFoem5iLThPVkxSamk5WTRSbGhuNjcxZGVCVk5KWng1QldtQmZ0WWVWR0U?oc=5",
      "publishedAt": "2026-12-09",
      "collectedAt": "2026-12-10T08:51:26+09:00"
    },
    {
      "title": "[마감시황] 12/09 FOMC 경계·반도체 약세, 코스피 -1.27%",
      "press": "네이버 프리미엄콘텐츠",
      "url": "https://news.google.com/rss/articles/CBMikAFBVV95cUxOVnBmWWx1eExfYm8wRmNjSEVZYV9jQ1NobHJDaDFHdW5JdTI4U2t1SkhTamJpQy13a1BrTDFNSUtZdEN6V2l0eTRKY3lQUk9MUjg2d3VsZjdFUC1Dci1lbGFONWZwNEl4Q1c0bDFBVTJuYjlIVzdjTk11V0R1a3RwWkw1N0J1ZVZDOF85NlFwUEw?oc=5",
      "publishedAt": "2026-12-09",
      "collectedAt": "2026-12-10T08:51:26+09:00"
    },
    {
      "title": "원·달러 환율, 美연준 금리 결정 앞두고 소폭 하락...1319.9원 마감",
      "press": "베타뉴스",
      "url": "https://news.google.com/rss/articles/CBMiZEFVX3lxTE9DNDJCVk45WWpyakY4UkdLRlJfejFGOTg2TkNtZkV2U19VOFFzRzl3WEVmY3hORnVxLVhuZms0ZlpoclJBd1lkZ1ZDVVFlYjJSUU5kZkdaXzBuanhjT01ldVlXQmw?oc=5",
      "publishedAt": "2026-12-09",
      "collectedAt": "2026-12-10T08:51:26+09:00"
    },
    {
      "title": "Wall Street Shrugs Off Short Seller Report on AppLovin as Stock Surges 11%",
      "press": "24/7 Wall St.",
      "url": "https://news.google.com/rss/articles/CBMiuAFBVV95cUxQOHpScmcwMWdjMTNwM3pXUHYyUFhTTUFQcTFsZDhTZEhtd0dvOTFfekhyWmhJRkg1LVlfbEVpMGdUUFByZnp4VlVQZFlxTU5yYlEyNERJcjVYRmdMOEJKLThyM1lZWUtEUHNMQ05BV0dkZDNDdU1KUjdCeDVaQVB6NmUyOEktemw5UlkwR2xHV1VpN3dhYlBKZUhCVTV3clMxVEg0RFE0QVkzY3hIQjNfY2hEbi03QTg2?oc=5",
      "publishedAt": "2026-12-09",
      "collectedAt": "2026-12-10T08:51:26+09:00"
    },
    {
      "title": "Wall Street indexes advance as tech rebounds, investors await Fed decision",
      "press": "Reuters",
      "url": "https://news.google.com/rss/articles/CBMimwFBVV95cUxOX1FneVpBMk4tTDlmeVlqeWFZRkZfMFBlMnBmUFZlQkZ6cXFpQzRldDBweGVrWVlkYnF6UDA1bHJFbGdWSENkZTFyeDNrVFlqVUlfQXNYMmZwY0ZlVWtFNTYzWHpYUFo3Yy1BYkNJQ1ZpeVNXVVFuVTZXdEc3eWZ3WjV5X0xqRlZuM0FLMlNZMTZqSzVHRGFZR0Ywaw?oc=5",
      "publishedAt": "2026-12-09",
      "collectedAt": "2026-12-10T08:51:26+09:00"
    }
  ]
};
