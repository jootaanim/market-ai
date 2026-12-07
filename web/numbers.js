// 시황 현황판 숫자 파일 (GitHub Actions가 5분마다 자동 생성)
// - 시세: CNBC 시세 데이터(지연 시세일 수 있음), 뉴스: Google 뉴스 RSS
// - 가져오지 못한 지표는 이전 값을 그대로 두며, 그 값의 asOf·collectedAt이 함께 남는다.
window.MARKET_DATA = {
  "generatedAt": "2026-12-08T04:09:40+09:00",
  "metrics": [
    {
      "id": "kospi",
      "group": "주식",
      "name": "코스피",
      "unit": "pt",
      "value": 5223.94,
      "change": -17.61,
      "changePct": -0.34,
      "open": 5341.38,
      "high": 5341.44,
      "low": 5128.12,
      "asOf": "2026-12-07 종가 (한국 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "collectedAt": "2026-12-08T04:09:40+09:00",
      "note": ""
    },
    {
      "id": "kosdaq",
      "group": "주식",
      "name": "코스닥",
      "unit": "pt",
      "value": 707.27,
      "change": -4.12,
      "changePct": -0.58,
      "open": 723.38,
      "high": 728.71,
      "low": 699.57,
      "asOf": "2026-12-07 종가 (한국 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "collectedAt": "2026-12-08T04:09:40+09:00",
      "note": ""
    },
    {
      "id": "sp500",
      "group": "주식",
      "name": "S&P 500",
      "unit": "pt",
      "value": 7218.72,
      "change": -78.35,
      "changePct": -1.07,
      "open": 7259.1,
      "high": 7265.63,
      "low": 7201.24,
      "asOf": "2026-12-07 14:09 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "collectedAt": "2026-12-08T04:09:40+09:00",
      "note": ""
    },
    {
      "id": "nasdaq",
      "group": "주식",
      "name": "나스닥 종합",
      "unit": "pt",
      "value": 23803.83,
      "change": -382.94,
      "changePct": -1.58,
      "open": 23920.16,
      "high": 23971.64,
      "low": 23720.29,
      "asOf": "2026-12-07 14:09 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "collectedAt": "2026-12-08T04:09:40+09:00",
      "note": ""
    },
    {
      "id": "dow",
      "group": "주식",
      "name": "다우 존스",
      "unit": "pt",
      "value": 50400.98,
      "change": -359.81,
      "changePct": -0.71,
      "open": 50808.52,
      "high": 50905.92,
      "low": 50345.87,
      "asOf": "2026-12-07 14:09 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "collectedAt": "2026-12-08T04:09:40+09:00",
      "note": ""
    },
    {
      "id": "ndx",
      "group": "주식",
      "name": "나스닥 100",
      "unit": "pt",
      "value": 26442.96,
      "change": -452.43,
      "changePct": -1.68,
      "open": 26565.42,
      "high": 26635.73,
      "low": 26342.65,
      "asOf": "2026-12-07 14:09 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "collectedAt": "2026-12-08T04:09:40+09:00",
      "note": ""
    },
    {
      "id": "usdkrw",
      "group": "환율",
      "name": "원/달러 (USD)",
      "unit": "원",
      "value": 1313.09,
      "change": -5.01,
      "changePct": -0.38,
      "open": 1317.32,
      "high": 1320.04,
      "low": 1310.3,
      "asOf": "2026-12-07 14:09 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "collectedAt": "2026-12-08T04:09:40+09:00",
      "note": ""
    },
    {
      "id": "jpykrw",
      "group": "환율",
      "name": "원/엔 (100엔)",
      "unit": "원",
      "value": 818.58,
      "change": -1.8,
      "changePct": -0.22,
      "open": 820.28,
      "high": 821.38,
      "low": 815.95,
      "asOf": "2026-12-07 14:09 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "collectedAt": "2026-12-08T04:09:40+09:00",
      "note": ""
    },
    {
      "id": "eurkrw",
      "group": "환율",
      "name": "원/유로 (EUR)",
      "unit": "원",
      "value": 1427.46,
      "change": 0.48,
      "changePct": 0.03,
      "open": 1425.53,
      "high": 1428.28,
      "low": 1420.27,
      "asOf": "2026-12-07 14:09 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "collectedAt": "2026-12-08T04:09:40+09:00",
      "note": ""
    },
    {
      "id": "us10y",
      "group": "채권금리",
      "name": "미국 국채 10년",
      "unit": "%",
      "value": 5.022,
      "change": "확인 필요",
      "changePct": "확인 필요",
      "open": 5.032,
      "high": 5.04,
      "low": 4.996,
      "asOf": "2026-12-07 14:09 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "collectedAt": "2026-12-08T04:09:40+09:00",
      "note": "금리는 등락률 미사용"
    },
    {
      "id": "kr3y",
      "group": "채권금리",
      "name": "한국 국고채 3년",
      "unit": "%",
      "value": 3.702,
      "change": -0.038,
      "changePct": "확인 필요",
      "open": 3.736,
      "high": 3.742,
      "low": 3.702,
      "asOf": "2026-12-07 16:18 시세 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "collectedAt": "2026-12-08T04:09:40+09:00",
      "note": "금리는 등락률 미사용"
    },
    {
      "id": "krcorp3y",
      "group": "채권금리",
      "name": "한국 회사채 3년 (AA-)",
      "unit": "%",
      "value": 4.379,
      "change": -0.026,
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
      "collectedAt": "2026-12-08T04:09:40+09:00",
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
      "asOf": "2026-12-05 일별 금리 (한국은행)",
      "source": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "ohlcSource": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "collectedAt": "2026-12-08T04:09:40+09:00",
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
      "collectedAt": "2026-12-08T04:09:40+09:00",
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
      "value": 3783.6,
      "change": 0.3,
      "changePct": 0.01,
      "open": 3825.6,
      "high": 3847.8,
      "low": 3771.6,
      "asOf": "2026-12-07 13:59 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "collectedAt": "2026-12-08T04:09:40+09:00",
      "note": ""
    },
    {
      "id": "silver",
      "group": "원자재",
      "name": "은",
      "unit": "달러/oz",
      "value": 45.02,
      "change": -1.11,
      "changePct": -2.4,
      "open": 46.62,
      "high": 47.41,
      "low": 44.74,
      "asOf": "2026-12-07 13:59 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "collectedAt": "2026-12-08T04:09:40+09:00",
      "note": ""
    },
    {
      "id": "wti",
      "group": "원자재",
      "name": "WTI 유가",
      "unit": "달러/배럴",
      "value": 82,
      "change": -1.15,
      "changePct": -1.38,
      "open": 83.37,
      "high": 84.86,
      "low": 81.91,
      "asOf": "2026-12-07 13:59 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "collectedAt": "2026-12-08T04:09:40+09:00",
      "note": ""
    },
    {
      "id": "btc",
      "group": "암호화폐",
      "name": "비트코인",
      "unit": "달러",
      "value": 47585.75,
      "change": 831.85,
      "changePct": 1.78,
      "open": 46751.25,
      "high": 48715.1,
      "low": 45577.39,
      "asOf": "2026-12-07 14:09 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "collectedAt": "2026-12-08T04:09:40+09:00",
      "note": ""
    },
    {
      "id": "eth",
      "group": "암호화폐",
      "name": "이더리움",
      "unit": "달러",
      "value": 1458.37,
      "change": 7.39,
      "changePct": 0.51,
      "open": 1450.98,
      "high": 1516.85,
      "low": 1415.87,
      "asOf": "2026-12-07 14:09 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "collectedAt": "2026-12-08T04:09:40+09:00",
      "note": ""
    },
    {
      "id": "bnb",
      "group": "암호화폐",
      "name": "BNB",
      "unit": "달러",
      "value": 451.14,
      "change": -7.25,
      "changePct": -1.58,
      "open": 458.39,
      "high": 468.8,
      "low": 444.29,
      "asOf": "2026-12-08 04:09 시세 (한국 시간, 24시간 기준)",
      "source": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "ohlcSource": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "collectedAt": "2026-12-08T04:09:40+09:00",
      "note": "USDT 기준 시세"
    },
    {
      "id": "us-aapl",
      "group": "미국 시총 TOP 10",
      "name": "1. 애플 · AAPL",
      "unit": "달러",
      "value": 347.8,
      "change": 1.93,
      "changePct": 0.56,
      "open": 348.84,
      "high": 352.16,
      "low": 345.33,
      "asOf": "2026-12-07 14:09 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "collectedAt": "2026-12-08T04:09:40+09:00",
      "note": "",
      "marketCap": "5.05조 달러"
    },
    {
      "id": "us-googl",
      "group": "미국 시총 TOP 10",
      "name": "2. 알파벳 · GOOGL",
      "unit": "달러",
      "value": 289.3,
      "change": 4.13,
      "changePct": 1.45,
      "open": 290.52,
      "high": 291.76,
      "low": 287.37,
      "asOf": "2026-12-07 14:09 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "collectedAt": "2026-12-08T04:09:40+09:00",
      "note": "",
      "marketCap": "3.47조 달러"
    },
    {
      "id": "us-msft",
      "group": "미국 시총 TOP 10",
      "name": "3. 마이크로소프트 · MSFT",
      "unit": "달러",
      "value": 452.66,
      "change": 2.65,
      "changePct": 0.59,
      "open": 457.3,
      "high": 460.17,
      "low": 450.52,
      "asOf": "2026-12-07 14:09 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "collectedAt": "2026-12-08T04:09:40+09:00",
      "note": "",
      "marketCap": "3.36조 달러"
    },
    {
      "id": "us-nvda",
      "group": "미국 시총 TOP 10",
      "name": "4. 엔비디아 · NVDA",
      "unit": "달러",
      "value": 129.94,
      "change": -8.87,
      "changePct": -6.39,
      "open": 129.68,
      "high": 132.46,
      "low": 126.54,
      "asOf": "2026-12-07 14:09 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "collectedAt": "2026-12-08T04:09:40+09:00",
      "note": "",
      "marketCap": "3.13조 달러"
    },
    {
      "id": "us-amzn",
      "group": "미국 시총 TOP 10",
      "name": "5. 아마존 · AMZN",
      "unit": "달러",
      "value": 255.24,
      "change": 0.72,
      "changePct": 0.28,
      "open": 255.83,
      "high": 257.85,
      "low": 254.63,
      "asOf": "2026-12-07 14:09 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "collectedAt": "2026-12-08T04:09:40+09:00",
      "note": "",
      "marketCap": "2.76조 달러"
    },
    {
      "id": "us-meta",
      "group": "미국 시총 TOP 10",
      "name": "6. 메타 · META",
      "unit": "달러",
      "value": 653.25,
      "change": 27.55,
      "changePct": 4.4,
      "open": 638.06,
      "high": 659.18,
      "low": 637.32,
      "asOf": "2026-12-07 14:09 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "collectedAt": "2026-12-08T04:09:40+09:00",
      "note": "",
      "marketCap": "1.70조 달러"
    },
    {
      "id": "us-avgo",
      "group": "미국 시총 TOP 10",
      "name": "7. 브로드컴 · AVGO",
      "unit": "달러",
      "value": 310.07,
      "change": -7.11,
      "changePct": -2.24,
      "open": 306.63,
      "high": 311.5,
      "low": 300.75,
      "asOf": "2026-12-07 14:09 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "collectedAt": "2026-12-08T04:09:40+09:00",
      "note": "",
      "marketCap": "1.48조 달러"
    },
    {
      "id": "us-tsla",
      "group": "미국 시총 TOP 10",
      "name": "8. 테슬라 · TSLA",
      "unit": "달러",
      "value": 366.78,
      "change": -43.87,
      "changePct": -10.68,
      "open": 370.81,
      "high": 371.6,
      "low": 357.7,
      "asOf": "2026-12-07 14:09 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "collectedAt": "2026-12-08T04:09:40+09:00",
      "note": "",
      "marketCap": "1.45조 달러"
    },
    {
      "id": "us-lly",
      "group": "미국 시총 TOP 10",
      "name": "9. 일라이 릴리 · LLY",
      "unit": "달러",
      "value": 1420.9,
      "change": -3.17,
      "changePct": -0.22,
      "open": 1437,
      "high": 1438.34,
      "low": 1408.27,
      "asOf": "2026-12-07 14:09 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "collectedAt": "2026-12-08T04:09:40+09:00",
      "note": "",
      "marketCap": "1.34조 달러"
    },
    {
      "id": "us-brkb",
      "group": "미국 시총 TOP 10",
      "name": "10. 버크셔 해서웨이 · BRK.B",
      "unit": "달러",
      "value": 577.39,
      "change": -4.56,
      "changePct": -0.78,
      "open": 585.79,
      "high": 587.87,
      "low": 575.1,
      "asOf": "2026-12-07 14:09 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "collectedAt": "2026-12-08T04:09:40+09:00",
      "note": "",
      "marketCap": "1.25조 달러"
    },
    {
      "id": "kr-005930",
      "group": "한국 시총 TOP 10",
      "name": "1. 삼성전자",
      "unit": "원",
      "value": 186100,
      "change": -2700,
      "changePct": -1.43,
      "open": 191000,
      "high": 193900,
      "low": 183100,
      "decimals": 0,
      "asOf": "2026-12-07 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "collectedAt": "2026-12-08T04:09:40+09:00",
      "note": "",
      "marketCap": "1,087조 9,924억원"
    },
    {
      "id": "kr-000660",
      "group": "한국 시총 TOP 10",
      "name": "2. SK하이닉스",
      "unit": "원",
      "value": 1227000,
      "change": -26000,
      "changePct": -2.08,
      "open": 1285000,
      "high": 1290000,
      "low": 1207000,
      "decimals": 0,
      "asOf": "2026-12-07 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "collectedAt": "2026-12-08T04:09:40+09:00",
      "note": "",
      "marketCap": "867조 2,425억원"
    },
    {
      "id": "kr-402340",
      "group": "한국 시총 TOP 10",
      "name": "3. SK스퀘어",
      "unit": "원",
      "value": 767000,
      "change": -26000,
      "changePct": -3.28,
      "open": 807000,
      "high": 815000,
      "low": 749000,
      "decimals": 0,
      "asOf": "2026-12-07 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "collectedAt": "2026-12-08T04:09:40+09:00",
      "note": "",
      "marketCap": "101조 1,857억원"
    },
    {
      "id": "kr-009150",
      "group": "한국 시총 TOP 10",
      "name": "4. 삼성전기",
      "unit": "원",
      "value": 958000,
      "change": -7000,
      "changePct": -0.73,
      "open": 980000,
      "high": 1015000,
      "low": 938000,
      "decimals": 0,
      "asOf": "2026-12-07 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "collectedAt": "2026-12-08T04:09:40+09:00",
      "note": "",
      "marketCap": "71조 5,566억원"
    },
    {
      "id": "kr-373220",
      "group": "한국 시총 TOP 10",
      "name": "5. LG에너지솔루션",
      "unit": "원",
      "value": 304500,
      "change": -6000,
      "changePct": -1.93,
      "open": 313000,
      "high": 317000,
      "low": 293500,
      "decimals": 0,
      "asOf": "2026-12-07 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "collectedAt": "2026-12-08T04:09:40+09:00",
      "note": "",
      "marketCap": "71조 2,530억원"
    },
    {
      "id": "kr-207940",
      "group": "한국 시총 TOP 10",
      "name": "6. 삼성바이오로직스",
      "unit": "원",
      "value": 1336000,
      "change": 22000,
      "changePct": 1.67,
      "open": 1321000,
      "high": 1343000,
      "low": 1303000,
      "decimals": 0,
      "asOf": "2026-12-07 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "collectedAt": "2026-12-08T04:09:40+09:00",
      "note": "",
      "marketCap": "64조 8,774억원"
    },
    {
      "id": "kr-005380",
      "group": "한국 시총 TOP 10",
      "name": "7. 현대차",
      "unit": "원",
      "value": 268000,
      "change": -1500,
      "changePct": -0.56,
      "open": 269500,
      "high": 272500,
      "low": 261000,
      "decimals": 0,
      "asOf": "2026-12-07 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "collectedAt": "2026-12-08T04:09:40+09:00",
      "note": "",
      "marketCap": "54조 5,290억원"
    },
    {
      "id": "kr-032830",
      "group": "한국 시총 TOP 10",
      "name": "8. 삼성생명",
      "unit": "원",
      "value": 272000,
      "change": 1000,
      "changePct": 0.37,
      "open": 275000,
      "high": 280000,
      "low": 263500,
      "decimals": 0,
      "asOf": "2026-12-07 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "collectedAt": "2026-12-08T04:09:40+09:00",
      "note": "",
      "marketCap": "54조 4,000억원"
    },
    {
      "id": "kr-105560",
      "group": "한국 시총 TOP 10",
      "name": "9. KB금융",
      "unit": "원",
      "value": 149700,
      "change": 400,
      "changePct": 0.27,
      "open": 149900,
      "high": 151400,
      "low": 147000,
      "decimals": 0,
      "asOf": "2026-12-07 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "collectedAt": "2026-12-08T04:09:40+09:00",
      "note": "",
      "marketCap": "53조 968억원"
    },
    {
      "id": "kr-068270",
      "group": "한국 시총 TOP 10",
      "name": "10. 셀트리온",
      "unit": "원",
      "value": 217500,
      "change": -500,
      "changePct": -0.23,
      "open": 218000,
      "high": 221500,
      "low": 215500,
      "decimals": 0,
      "asOf": "2026-12-07 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/068270"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/068270"
      },
      "collectedAt": "2026-12-08T04:09:40+09:00",
      "note": "",
      "marketCap": "50조 4,881억원"
    }
  ],
  "news": [
    {
      "title": "[외환-마감] 네고 파워로 1,310원 초반대…2년 2개월 만에 최저 |",
      "press": "연합인포맥스",
      "url": "https://news.google.com/rss/articles/CBMidEFVX3lxTE9kV2tsZVFSR1ViVTduZ0VEX0QycVVfbDJUN2dTUmIxWklub2NGV0JOY0tJZy11aUxYT1h5WmlKTkV3OHNhSnlfRlQ3bEMxV2xoR00yeE5jSjNJaTdkQU14RXhFQzh6QkYzQ0Rodl9wdDEwQ2g0?oc=5",
      "publishedAt": "2026-12-07",
      "collectedAt": "2026-12-08T04:09:40+09:00"
    },
    {
      "title": "[1207마감체크] 코스피, 외인·기관·개인 모두 매도... 5220선 약보합 마감",
      "press": "인포스탁데일리",
      "url": "https://news.google.com/rss/articles/CBMidkFVX3lxTE5xSERkcWxKS2pNWlJYOU5yeVNUa2FETm1nMVpEZ3d6RTk4ZjNja05wWjgzdFBobUdIRWk2bkkwUFNKY2RiWkl2dkRCOW1kOXdGeTNvZlkyY1VsUnpCY0p3RVA4T0NxU1cxaHJMWDFONWlIUDdLaVE?oc=5",
      "publishedAt": "2026-12-07",
      "collectedAt": "2026-12-08T04:09:40+09:00"
    },
    {
      "title": "반도체發 달러 매도에 환율 1314원 마감…2년 2개월만 ‘최저’",
      "press": "이데일리",
      "url": "https://news.google.com/rss/articles/CBMigAFBVV95cUxNdEVJNmliZFdWRGNRU2Y0Q0lvSlI1ZF9xVDFrazdjTjZuS3V5NW0td0NVYmhpLUxSUkROSmpQQk95Uk5QQWVnOE5MLXQtVmNKQTAzUy1yTGh2RXJWQTJVeGJCZkJlc0l4bVM4aWZkTEVsY0prWFlwVkp1SG1tU0JlRQ?oc=5",
      "publishedAt": "2026-12-07",
      "collectedAt": "2026-12-08T04:09:40+09:00"
    },
    {
      "title": "코스피, 외인·기관 순매도에 5220선 하락 마감",
      "press": "한국금융경제신문",
      "url": "https://news.google.com/rss/articles/CBMibEFVX3lxTE1QdkRNWEJwN2RhaFZKVklVT2NCa2V6blYwVzllWC1ON0dsZHZjME9jYzRqZnlUS1VLb0hfRDUtWmRyazBITnN0R0hzSm9HQ3hOdjk4SU1FblgxR0hoTFVLMjFkRlJPY2tMOFk3btIBcEFVX3lxTFA5Q3oybmducXZ6bDNUWURFQmFNUGY1QUcydXE2dDlwWGVkNlpERkhPbmtod3k3V0lMNDVoZ1l4NE5lcWFmQldsSFBIWTdVa0ZwMHE1dXBPLTI4X0dTc0o1anJiOTh2Rm52NXh2WE1uY2k?oc=5",
      "publishedAt": "2026-12-07",
      "collectedAt": "2026-12-08T04:09:40+09:00"
    },
    {
      "title": "[마감시황] 반도체 대신 순환매…코스피 5220선 약보합",
      "press": "자본시장뉴스",
      "url": "https://news.google.com/rss/articles/CBMiZ0FVX3lxTE1PbmhGbldWeElRblQzNW5vT3dxRWtVX0F0TDZWVGlzMFIxLVdXSEVjdFNFLUpBaDRueTFWbUtWaEpfV2ZkWnJkaXB6cHFLLTlGdmV4S1JlN2dPVDRRb1BPTHduVlQ5R1E?oc=5",
      "publishedAt": "2026-12-07",
      "collectedAt": "2026-12-08T04:09:40+09:00"
    },
    {
      "title": "코스피, FOMC 앞두고 5,223.94 '약보합'…원·달러 환율은 8.3원↓",
      "press": "청년일보",
      "url": "https://news.google.com/rss/articles/CBMiZ0FVX3lxTE45cjJ3ajg1Y1E2eEM5T0hEei1RclNBTmNwMDNwN180NEc4WkROMTFzNVhzTG1Za3QwMU11dEVqOHlCZERWWkp0VGdvOWJuYVZZY1dwdDdhNzlZa0p3QTlEZ2UzeEJ4X0E?oc=5",
      "publishedAt": "2026-12-07",
      "collectedAt": "2026-12-08T04:09:40+09:00"
    },
    {
      "title": "[KDF 시황] 코스피, 등락 끝 0.34% 내린 5223.94 마감… 기타법인 순매수가 하방 지지",
      "press": "한국면세뉴스",
      "url": "https://news.google.com/rss/articles/CBMiakFVX3lxTFBvWUtyRHMzS0hIYTNzS3BuMm5EZkwwcWRiY1NzbndLMmZXa04xdTA5MTZFb0dIQmpYbUJUYkt4Vmlqc2xhM1NvVm9vekhnOWpWbEE2VUd2X2dkamFvU052X2I4a0otNWMwbHc?oc=5",
      "publishedAt": "2026-12-07",
      "collectedAt": "2026-12-08T04:09:40+09:00"
    },
    {
      "title": "[마감시황] 외국인·기관 매도에 반등 꺾인 코스피…2거래일 연속 하락",
      "press": "신아일보",
      "url": "https://news.google.com/rss/articles/CBMicEFVX3lxTFBWSHRvRHVndlZTQWI2VEVva05XbldjejV3cVd4SVc4eHVocDFkcmFoWUlVUUVCTmZ6aDgyXzFBX1V4N1FPV3REanl3anJKaUdzbGhEZFV3bnV0WElMOUl5OUtSUF81RXVUZ2tIekxtZGE?oc=5",
      "publishedAt": "2026-12-07",
      "collectedAt": "2026-12-08T04:09:40+09:00"
    },
    {
      "title": "달러·원 환율 1314.4원 마감…2년 2개월 만에 연중 최저치 경신",
      "press": "https://www.2news.co.kr/",
      "url": "https://news.google.com/rss/articles/CBMiaEFVX3lxTE9QakhuLU5QRzlNMkdyQUZFd1hhWktDLWlTWnM1c0FvMjZtcjBlRWcxVEdROXBmZkNjZHZRUGV5VlNJSXQyUHVhNFRISGh6S1g2dS12QmRhcEpzN1VfZVpoUVFOWlRocnBu?oc=5",
      "publishedAt": "2026-12-07",
      "collectedAt": "2026-12-08T04:09:40+09:00"
    },
    {
      "title": "[마감시황] 코스피·코스닥, 상승 출발 후 동반 하락...반도체주 약세",
      "press": "한양경제",
      "url": "https://news.google.com/rss/articles/CBMickFVX3lxTFBsaU1yVGVpTW02LWVrcGFpT1VIaE5LbHQ1c2RaTGlnVWtHWF9VQ1ptbkZwZW5BSmdYTXV4UW5vcnE2NldLVzJSTlhfOWVxT05LQ2RibHMtSGg2UElKN00zSjQ3LVdRY2JERmpRNU1tYUduZw?oc=5",
      "publishedAt": "2026-12-07",
      "collectedAt": "2026-12-08T04:09:40+09:00"
    },
    {
      "title": "코스피, AI 정체 우려·FOMC 경계감에 5220선 소폭 하락 마감 [시황종합]",
      "press": "https://www.2news.co.kr/",
      "url": "https://news.google.com/rss/articles/CBMiaEFVX3lxTE94YTdrMTNWbVMzeEdrTmJVb1NDOVZTX1Nxc044UnUxMHdEanFnc1BROGF0amNRV0NPVXlobURZYm02SUhITHFncWNSS1lYZ1NSRm5XYTI3UnYxbXlJb01pbU9qdkliaVZf?oc=5",
      "publishedAt": "2026-12-07",
      "collectedAt": "2026-12-08T04:09:40+09:00"
    },
    {
      "title": "(마감시황) 코스피, 힘겨루기 끝 5,220선 후퇴…外人 5800억 순매도",
      "press": "뉴스투데이",
      "url": "https://news.google.com/rss/articles/CBMiXkFVX3lxTFBRbko3NC1wc1dMUzdwN2p5T1dzTGZOV2RVWHNuc3pSVGNSclg2akd6NThqY2ZmRHZUUVRnSjAzQWpabzU5dGM0Q2JtdXdGY2hNNV94VHpHUHduUHlsZVE?oc=5",
      "publishedAt": "2026-12-07",
      "collectedAt": "2026-12-08T04:09:40+09:00"
    },
    {
      "title": "Dow Jones Index",
      "press": "Business Insider",
      "url": "https://news.google.com/rss/articles/CBMiaEFVX3lxTE13bXMzQ3B2T1d2YVMtbGdSQ1VLdGhCcHg5RjJCLWRrUjBibFlUdWJJXzc4NG41Zm9DaEpyMHVQVl9uclp5Zk15X29FNy1rX2pHODZkaWhBVzlkZktBV0ZXenFYMFR1bzFR?oc=5",
      "publishedAt": "2026-12-07",
      "collectedAt": "2026-12-08T04:09:40+09:00"
    },
    {
      "title": "Wall Street Goes 23/5; U.S. Stock Markets Closer To Round-the-Clock Trading",
      "press": "RTTNews",
      "url": "https://news.google.com/rss/articles/CBMirwFBVV95cUxNbzd3Mzk3UXR4S1l3aG1GZzB6djlWVzVhcWVXUGlVUy01aWQ0aXR1Z2pqQWo5V1lUTXA5cnVwSlByWWdLWGF0RU1TRXd3djF3cGk3eUFCWXBKWW1adTlvbTZsVGpOUjROOWhueTJMYnV2cFdDUUZJOTRWNU1QVU9BOTRTU0ZlclVDcnJsdkUtYVNGMk1JWVVmQjRfY21PUi0zVFk5MGlpNnhjNnZiMlZn?oc=5",
      "publishedAt": "2026-12-07",
      "collectedAt": "2026-12-08T04:09:40+09:00"
    },
    {
      "title": "Wall Street was up all night as 1st day of 23-hour trading kicks off",
      "press": "ABC News - Breaking News, Latest News and Videos",
      "url": "https://news.google.com/rss/articles/CBMipAFBVV95cUxOMXgxSmtaaVZCbXVCd0REX0hlbGdfbVNWRTdqR1BMV1FHeVRlU0VBSG5ibFlRZUVJNFJMWjN6RzByaEZPcDJsZU9kSDhwX00tWGY4V2tQcVBtMFlXMEVUMU5LVDdIeU5teU5TeWdwbGhmNjFNSEdtX3IxUWFnbkJZMUxDaGtpZHVsMXZlUlpLUm5LRG1nWXM5R0hram9NaW9ONVd6RdIBqgFBVV95cUxPSzVaWXlsZU1KcERabkFReG1HZDhtVWt4MVFXRHluTjgzaVhXMjJqdlNRdlhXXy1ZUnBqODFlcmNVSUlTUU95b2V3N2d6M1RYX1N3bWdGZUdXaUQxOU4wdTlxcGo3dnd4NWFxZXg0UkFhbEwzcTJpVnFQUlpzTlZQb0hVTE1oenJUd21xcGlESGpCbkZzZEtmV09zY0JSeFBsLWY2aVNpd0JwQQ?oc=5",
      "publishedAt": "2026-12-07",
      "collectedAt": "2026-12-08T04:09:40+09:00"
    }
  ]
};
