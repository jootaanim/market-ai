// 시황 현황판 숫자 파일 (GitHub Actions가 5분마다 자동 생성)
// - 시세: CNBC 시세 데이터(지연 시세일 수 있음), 뉴스: Google 뉴스 RSS
// - 가져오지 못한 지표는 이전 값을 그대로 두며, 그 값의 asOf·collectedAt이 함께 남는다.
window.MARKET_DATA = {
  "generatedAt": "2026-12-08T09:17:56+09:00",
  "metrics": [
    {
      "id": "kospi",
      "group": "주식",
      "name": "코스피",
      "unit": "pt",
      "value": 5223.94,
      "change": "확인 필요",
      "changePct": "확인 필요",
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-07 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "collectedAt": "2026-12-08T09:17:56+09:00",
      "note": ""
    },
    {
      "id": "kosdaq",
      "group": "주식",
      "name": "코스닥",
      "unit": "pt",
      "value": 707.27,
      "change": "확인 필요",
      "changePct": "확인 필요",
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-07 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "collectedAt": "2026-12-08T09:17:56+09:00",
      "note": ""
    },
    {
      "id": "sp500",
      "group": "주식",
      "name": "S&P 500",
      "unit": "pt",
      "value": 7222.54,
      "change": -74.53,
      "changePct": -1.02,
      "open": 7259.1,
      "high": 7265.63,
      "low": 7200.67,
      "asOf": "2026-12-07 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "collectedAt": "2026-12-08T09:17:56+09:00",
      "note": ""
    },
    {
      "id": "nasdaq",
      "group": "주식",
      "name": "나스닥 종합",
      "unit": "pt",
      "value": 23826.04,
      "change": -360.74,
      "changePct": -1.49,
      "open": 23920.16,
      "high": 23971.64,
      "low": 23720.29,
      "asOf": "2026-12-07 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "collectedAt": "2026-12-08T09:17:56+09:00",
      "note": ""
    },
    {
      "id": "dow",
      "group": "주식",
      "name": "다우 존스",
      "unit": "pt",
      "value": 50420.61,
      "change": -340.18,
      "changePct": -0.67,
      "open": 50808.52,
      "high": 50905.92,
      "low": 50322.21,
      "asOf": "2026-12-07 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "collectedAt": "2026-12-08T09:17:56+09:00",
      "note": ""
    },
    {
      "id": "ndx",
      "group": "주식",
      "name": "나스닥 100",
      "unit": "pt",
      "value": 26454.18,
      "change": -441.2,
      "changePct": -1.64,
      "open": 26565.42,
      "high": 26635.73,
      "low": 26342.65,
      "asOf": "2026-12-07 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "collectedAt": "2026-12-08T09:17:56+09:00",
      "note": ""
    },
    {
      "id": "usdkrw",
      "group": "환율",
      "name": "원/달러 (USD)",
      "unit": "원",
      "value": 1312.67,
      "change": 0.54,
      "changePct": 0.04,
      "open": 1312.36,
      "high": 1313.7,
      "low": 1312,
      "asOf": "2026-12-07 19:17 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "collectedAt": "2026-12-08T09:17:56+09:00",
      "note": ""
    },
    {
      "id": "jpykrw",
      "group": "환율",
      "name": "원/엔 (100엔)",
      "unit": "원",
      "value": 819.24,
      "change": 1.05,
      "changePct": 0.13,
      "open": 818.33,
      "high": 819.83,
      "low": 818.47,
      "asOf": "2026-12-07 19:17 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "collectedAt": "2026-12-08T09:17:56+09:00",
      "note": ""
    },
    {
      "id": "eurkrw",
      "group": "환율",
      "name": "원/유로 (EUR)",
      "unit": "원",
      "value": 1427.53,
      "change": 1.11,
      "changePct": 0.08,
      "open": 1425.63,
      "high": 1431.88,
      "low": 1426.25,
      "asOf": "2026-12-07 19:17 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "collectedAt": "2026-12-08T09:17:56+09:00",
      "note": ""
    },
    {
      "id": "us10y",
      "group": "채권금리",
      "name": "미국 국채 10년",
      "unit": "%",
      "value": 4.987,
      "change": -0.017,
      "changePct": "확인 필요",
      "open": 4.985,
      "high": 4.989,
      "low": 4.979,
      "asOf": "2026-12-07 19:17 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "collectedAt": "2026-12-08T09:17:56+09:00",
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
      "collectedAt": "2026-12-08T09:17:56+09:00",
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
      "collectedAt": "2026-12-08T09:17:56+09:00",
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
      "collectedAt": "2026-12-08T09:17:56+09:00",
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
      "collectedAt": "2026-12-08T09:17:56+09:00",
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
      "value": 3805.9,
      "change": 21.1,
      "changePct": 0.56,
      "open": 3805.2,
      "high": 3820.9,
      "low": 3799.1,
      "asOf": "2026-12-07 19:07 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "collectedAt": "2026-12-08T09:17:56+09:00",
      "note": ""
    },
    {
      "id": "silver",
      "group": "원자재",
      "name": "은",
      "unit": "달러/oz",
      "value": 45.56,
      "change": 0.5,
      "changePct": 1.11,
      "open": 45.38,
      "high": 45.76,
      "low": 45.22,
      "asOf": "2026-12-07 19:07 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "collectedAt": "2026-12-08T09:17:56+09:00",
      "note": ""
    },
    {
      "id": "wti",
      "group": "원자재",
      "name": "WTI 유가",
      "unit": "달러/배럴",
      "value": 81.07,
      "change": -0.52,
      "changePct": -0.64,
      "open": 81.32,
      "high": 81.33,
      "low": 80.8,
      "asOf": "2026-12-07 19:07 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "collectedAt": "2026-12-08T09:17:56+09:00",
      "note": ""
    },
    {
      "id": "btc",
      "group": "암호화폐",
      "name": "비트코인",
      "unit": "달러",
      "value": 47405.85,
      "change": 651.95,
      "changePct": 1.39,
      "open": 46751.25,
      "high": 48715.1,
      "low": 45577.39,
      "asOf": "2026-12-07 19:17 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "collectedAt": "2026-12-08T09:17:56+09:00",
      "note": ""
    },
    {
      "id": "eth",
      "group": "암호화폐",
      "name": "이더리움",
      "unit": "달러",
      "value": 1442.4,
      "change": -8.58,
      "changePct": -0.59,
      "open": 1450.98,
      "high": 1516.85,
      "low": 1415.87,
      "asOf": "2026-12-07 19:17 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "collectedAt": "2026-12-08T09:17:56+09:00",
      "note": ""
    },
    {
      "id": "bnb",
      "group": "암호화폐",
      "name": "BNB",
      "unit": "달러",
      "value": 450.71,
      "change": -8.3,
      "changePct": -1.81,
      "open": 459.01,
      "high": 468.8,
      "low": 444.29,
      "asOf": "2026-12-08 09:17 시세 (한국 시간, 24시간 기준)",
      "source": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "ohlcSource": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "collectedAt": "2026-12-08T09:17:56+09:00",
      "note": "USDT 기준 시세"
    },
    {
      "id": "us-aapl",
      "group": "미국 시총 TOP 10",
      "name": "1. 애플 · AAPL",
      "unit": "달러",
      "value": 349.46,
      "change": 3.59,
      "changePct": 1.04,
      "open": 348.84,
      "high": 352.16,
      "low": 345.33,
      "asOf": "2026-12-07 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "collectedAt": "2026-12-08T09:17:56+09:00",
      "note": "",
      "marketCap": "5.08조 달러"
    },
    {
      "id": "us-googl",
      "group": "미국 시총 TOP 10",
      "name": "2. 알파벳 · GOOGL",
      "unit": "달러",
      "value": 287.75,
      "change": 2.58,
      "changePct": 0.9,
      "open": 290.52,
      "high": 291.76,
      "low": 286.74,
      "asOf": "2026-12-07 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "collectedAt": "2026-12-08T09:17:56+09:00",
      "note": "",
      "marketCap": "3.45조 달러"
    },
    {
      "id": "us-msft",
      "group": "미국 시총 TOP 10",
      "name": "3. 마이크로소프트 · MSFT",
      "unit": "달러",
      "value": 458.57,
      "change": 8.57,
      "changePct": 1.9,
      "open": 457.3,
      "high": 460.17,
      "low": 450.52,
      "asOf": "2026-12-07 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "collectedAt": "2026-12-08T09:17:56+09:00",
      "note": "",
      "marketCap": "3.40조 달러"
    },
    {
      "id": "us-nvda",
      "group": "미국 시총 TOP 10",
      "name": "4. 엔비디아 · NVDA",
      "unit": "달러",
      "value": 130.87,
      "change": -7.94,
      "changePct": -5.72,
      "open": 129.68,
      "high": 132.46,
      "low": 126.54,
      "asOf": "2026-12-07 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "collectedAt": "2026-12-08T09:17:56+09:00",
      "note": "",
      "marketCap": "3.15조 달러"
    },
    {
      "id": "us-amzn",
      "group": "미국 시총 TOP 10",
      "name": "5. 아마존 · AMZN",
      "unit": "달러",
      "value": 255.26,
      "change": 0.74,
      "changePct": 0.29,
      "open": 255.83,
      "high": 257.85,
      "low": 254.15,
      "asOf": "2026-12-07 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "collectedAt": "2026-12-08T09:17:56+09:00",
      "note": "",
      "marketCap": "2.76조 달러"
    },
    {
      "id": "us-meta",
      "group": "미국 시총 TOP 10",
      "name": "6. 메타 · META",
      "unit": "달러",
      "value": 650.6,
      "change": 24.9,
      "changePct": 3.98,
      "open": 638.06,
      "high": 659.18,
      "low": 637.32,
      "asOf": "2026-12-07 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "collectedAt": "2026-12-08T09:17:56+09:00",
      "note": "",
      "marketCap": "1.69조 달러"
    },
    {
      "id": "us-avgo",
      "group": "미국 시총 TOP 10",
      "name": "7. 브로드컴 · AVGO",
      "unit": "달러",
      "value": 310.22,
      "change": -6.96,
      "changePct": -2.19,
      "open": 306.63,
      "high": 311.5,
      "low": 300.75,
      "asOf": "2026-12-07 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "collectedAt": "2026-12-08T09:17:56+09:00",
      "note": "",
      "marketCap": "1.48조 달러"
    },
    {
      "id": "us-tsla",
      "group": "미국 시총 TOP 10",
      "name": "8. 테슬라 · TSLA",
      "unit": "달러",
      "value": 368.12,
      "change": -42.53,
      "changePct": -10.36,
      "open": 370.81,
      "high": 371.6,
      "low": 357.7,
      "asOf": "2026-12-07 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "collectedAt": "2026-12-08T09:17:56+09:00",
      "note": "",
      "marketCap": "1.46조 달러"
    },
    {
      "id": "us-lly",
      "group": "미국 시총 TOP 10",
      "name": "9. 일라이 릴리 · LLY",
      "unit": "달러",
      "value": 1428.54,
      "change": 4.47,
      "changePct": 0.31,
      "open": 1437,
      "high": 1438.34,
      "low": 1408.27,
      "asOf": "2026-12-07 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "collectedAt": "2026-12-08T09:17:56+09:00",
      "note": "",
      "marketCap": "1.34조 달러"
    },
    {
      "id": "us-brkb",
      "group": "미국 시총 TOP 10",
      "name": "10. 버크셔 해서웨이 · BRK.B",
      "unit": "달러",
      "value": 576.28,
      "change": -5.67,
      "changePct": -0.97,
      "open": 585.79,
      "high": 587.87,
      "low": 575.1,
      "asOf": "2026-12-07 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "collectedAt": "2026-12-08T09:17:56+09:00",
      "note": "",
      "marketCap": "1.24조 달러"
    },
    {
      "id": "kr-005930",
      "group": "한국 시총 TOP 10",
      "name": "1. 삼성전자",
      "unit": "원",
      "value": 184200,
      "change": -1300,
      "changePct": -0.7,
      "open": 181500,
      "high": 184300,
      "low": 180300,
      "decimals": 0,
      "asOf": "2026-12-08 09:17 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "collectedAt": "2026-12-08T09:17:56+09:00",
      "note": "",
      "marketCap": "1,076조 8,845억원"
    },
    {
      "id": "kr-000660",
      "group": "한국 시총 TOP 10",
      "name": "2. SK하이닉스",
      "unit": "원",
      "value": 1228000,
      "change": -6000,
      "changePct": -0.49,
      "open": 1206000,
      "high": 1229000,
      "low": 1185000,
      "decimals": 0,
      "asOf": "2026-12-08 09:17 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "collectedAt": "2026-12-08T09:17:56+09:00",
      "note": "",
      "marketCap": "867조 9,493억원"
    },
    {
      "id": "kr-402340",
      "group": "한국 시총 TOP 10",
      "name": "3. SK스퀘어",
      "unit": "원",
      "value": 765000,
      "change": -2000,
      "changePct": -0.26,
      "open": 754000,
      "high": 767000,
      "low": 736000,
      "decimals": 0,
      "asOf": "2026-12-08 09:17 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "collectedAt": "2026-12-08T09:17:56+09:00",
      "note": "",
      "marketCap": "100조 9,219억원"
    },
    {
      "id": "kr-373220",
      "group": "한국 시총 TOP 10",
      "name": "4. LG에너지솔루션",
      "unit": "원",
      "value": 308500,
      "change": 6500,
      "changePct": 2.15,
      "open": 302000,
      "high": 310500,
      "low": 294500,
      "decimals": 0,
      "asOf": "2026-12-08 09:17 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "collectedAt": "2026-12-08T09:17:56+09:00",
      "note": "",
      "marketCap": "72조 1,890억원"
    },
    {
      "id": "kr-009150",
      "group": "한국 시총 TOP 10",
      "name": "5. 삼성전기",
      "unit": "원",
      "value": 964000,
      "change": 5000,
      "changePct": 0.52,
      "open": 931000,
      "high": 966000,
      "low": 915000,
      "decimals": 0,
      "asOf": "2026-12-08 09:17 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "collectedAt": "2026-12-08T09:17:56+09:00",
      "note": "",
      "marketCap": "72조 47억원"
    },
    {
      "id": "kr-207940",
      "group": "한국 시총 TOP 10",
      "name": "6. 삼성바이오로직스",
      "unit": "원",
      "value": 1320000,
      "change": -18000,
      "changePct": -1.35,
      "open": 1336000,
      "high": 1338000,
      "low": 1317000,
      "decimals": 0,
      "asOf": "2026-12-08 09:17 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "collectedAt": "2026-12-08T09:17:56+09:00",
      "note": "",
      "marketCap": "64조 1,005억원"
    },
    {
      "id": "kr-005380",
      "group": "한국 시총 TOP 10",
      "name": "7. 현대차",
      "unit": "원",
      "value": 265500,
      "change": -2500,
      "changePct": -0.93,
      "open": 268000,
      "high": 268000,
      "low": 260000,
      "decimals": 0,
      "asOf": "2026-12-08 09:17 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "collectedAt": "2026-12-08T09:17:56+09:00",
      "note": "",
      "marketCap": "54조 204억원"
    },
    {
      "id": "kr-105560",
      "group": "한국 시총 TOP 10",
      "name": "8. KB금융",
      "unit": "원",
      "value": 151900,
      "change": 2600,
      "changePct": 1.74,
      "open": 149300,
      "high": 152900,
      "low": 149100,
      "decimals": 0,
      "asOf": "2026-12-08 09:17 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "collectedAt": "2026-12-08T09:17:56+09:00",
      "note": "",
      "marketCap": "53조 8,771억원"
    },
    {
      "id": "kr-032830",
      "group": "한국 시총 TOP 10",
      "name": "9. 삼성생명",
      "unit": "원",
      "value": 268000,
      "change": -2500,
      "changePct": -0.92,
      "open": 268500,
      "high": 273500,
      "low": 265500,
      "decimals": 0,
      "asOf": "2026-12-08 09:17 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "collectedAt": "2026-12-08T09:17:56+09:00",
      "note": "",
      "marketCap": "53조 6,000억원"
    },
    {
      "id": "kr-068270",
      "group": "한국 시총 TOP 10",
      "name": "10. 셀트리온",
      "unit": "원",
      "value": 213500,
      "change": -4000,
      "changePct": -1.84,
      "open": 217500,
      "high": 218500,
      "low": 213000,
      "decimals": 0,
      "asOf": "2026-12-08 09:17 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/068270"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/068270"
      },
      "collectedAt": "2026-12-08T09:17:56+09:00",
      "note": "",
      "marketCap": "49조 5,596억원"
    }
  ],
  "news": [
    {
      "title": "[개장시황] 코스피, 110.30포인트(-2.11%) 내린 5113.64 출발",
      "press": "라이센스뉴스",
      "url": "https://news.google.com/rss/articles/CBMia0FVX3lxTE5VbGtjQVJiRmZyQkNOQ0VETktfRDE0aXhYSDdSVDk2ZUlxenkyUnQ5VVNRR054amRBY0ZjUkhWM292eFBrcFNvTnl4VzNUbTVMeU1JWmRQQ2ZJNkNTZGtvS29ScTVGUEd0Ukhn?oc=5",
      "publishedAt": "2026-12-08",
      "collectedAt": "2026-12-08T09:17:56+09:00"
    },
    {
      "title": "뉴욕증시, 테슬라·엔비디아 급락에 3대 지수 모두 하락 마감…나스닥 1.49%↓",
      "press": "동아일보",
      "url": "https://news.google.com/rss/articles/CBMidkFVX3lxTE1MVDh1c3l4azN6SmxyLWtsSGtVVTJkdnZDR2pDWEdEM2ljSmFuX3BLNDI2UVNwWW9XOWpMVFhEbWxfMmlXUVRqaldqcVhkdC0yc3F3X0JwcExvYXl5TmxJMldNc1M1UVJYdlc1VVg4Y3U0VVZuMWfSAWZBVV95cUxOME1wNWQ3dTJjXzM0ZmRmQmZqalZMNV9JUTJjekZiOVJ4bHNsWXBNOEVYUm5WdE1rNWJWT01HOXl3OTRKck1FZ3hNcmliZlgwY3ExSGNxcjlJcUc4XzdUS01CS3RGcFE?oc=5",
      "publishedAt": "2026-12-08",
      "collectedAt": "2026-12-08T09:17:56+09:00"
    },
    {
      "title": "[굿모닝! 글로벌 뉴욕증시] 엔비디아, 오픈AI, 테슬라-스페이스X 등 악재가 줄줄이 나오며 약세 마감",
      "press": "뉴스퀘스트",
      "url": "https://news.google.com/rss/articles/CBMib0FVX3lxTE9MZm5VV3BfbE4zN1dEZmpPNzBSSy1SM095dnNDRTFCZ2RsYnpDS3Z2dXg0dlc5VUhqbnNVNDh5OEZNR2dnUktwMG85bUpwbGI5STlTdUgzZG1XbS16b2poRlpyT2pXU2tOQU9xWlQ3OA?oc=5",
      "publishedAt": "2026-12-08",
      "collectedAt": "2026-12-08T09:17:56+09:00"
    },
    {
      "title": "뉴욕증시, 테슬라ㆍ스페이스X 합병 무산에 하락 [글로벌마켓 모닝 브리핑]",
      "press": "이투데이",
      "url": "https://news.google.com/rss/articles/CBMiVEFVX3lxTE1udmRyY1QwMXZBczU2ZlY3N3NHeU9Oc0xNZS1zUFI2cFVoZmVRRHB1NzE1NUY5Z0pVcHVVa2E1NC1oZk05UVd5anBSV2ZQajctOWl5QQ?oc=5",
      "publishedAt": "2026-12-08",
      "collectedAt": "2026-12-08T09:17:56+09:00"
    },
    {
      "title": "뉴욕증시, 테슬라-스페이스X 합병 무산에 하락 마감",
      "press": "MBC 뉴스",
      "url": "https://news.google.com/rss/articles/CBMiekFVX3lxTE1zbEg5a1g1MkotdU16X01RaGUzaHJTdlY4cW92S0JIZ3NiQ2JNMjJmQ2pDb01JN29Td2xtczBGaG1PM1REOFdoaGtEWTItZnZYRF9MdFl2WHluZEstRXdmVDFJbHRrZEVjN1VPS05TajVOT1lxdl9ibG5B0gF6QVVfeXFMTVhuZExqckFkUC1ZNGd5akZHcC1aSXpxcTNXci1CaTlWQ0xMWEVqTlNXcEFSc1REMFM5aldRbmpoRXlsTVFGcnYzc2F1eUF0bFVMdGdJUnAzVHljUWIzSlJ2NHdjd0dBY3ZiQkYxaXN6MjFvVXdCME12cEE?oc=5",
      "publishedAt": "2026-12-08",
      "collectedAt": "2026-12-08T09:17:56+09:00"
    },
    {
      "title": "[오늘의 글로벌마켓] 뉴욕증시, 대형 기술주 급락...3대지수 하락세",
      "press": "오피니언뉴스",
      "url": "https://news.google.com/rss/articles/CBMickFVX3lxTE9RMTNBRVdyNHBqQWVORWNjMzFxSUZxQkpBdkxFV0k2czRTN3JwWC1iT0l0a2J3c2xGcUsxNkYzMlVUaXBPYUVhSFQ1dUJJNmM4bTNGQmpEWi1yMU0tdmRCcGV4RTNLeWlCTzRnY3dod3g1QQ?oc=5",
      "publishedAt": "2026-12-08",
      "collectedAt": "2026-12-08T09:17:56+09:00"
    },
    {
      "title": "[뉴욕증시 마감] 테슬라·엔비디아 급락에 일제히 하락…나스닥 1.49%↓",
      "press": "아주경제",
      "url": "https://news.google.com/rss/articles/CBMiWkFVX3lxTE14Ul9mRmgweENQcjV1bmJDZWtTOE5ZMEc2X0hrZ2VJNmRhYzcxOC1wS1JMaEtxTU0tQ3JfdnZXMXhEdDZWX1BUSmdwSjVackN1eUc2THpiR2pUd9IBWEFVX3lxTE9Sa1N1c0ZpUnZOU3lIQk1KWFMteklBeXpOa0lMc0NwUDlxN0FsaUhtcmd5dDNpNUx0TTRCa1RTdjNsWWRIbHhfX0xUOFNFY003WlRDT0dmblc?oc=5",
      "publishedAt": "2026-12-08",
      "collectedAt": "2026-12-08T09:17:56+09:00"
    },
    {
      "title": "엔비디아 내부통제, 테슬라 합병 무산에 뉴욕증시 AI·반도체 중심 하락",
      "press": "글로벌E",
      "url": "https://news.google.com/rss/articles/CBMia0FVX3lxTE1fcUU4UUN3VWM4Slp4bm1YbGdzdlBMQWZ1VnVZZzdGR2xhVG9zaFU0TTFrSHlkVmszUXg2LUM1d3FlX3AyeGRkRDFBMS1jUmhBdUJ6dFhSWkc1YW1YdVNMek9sZnh5NzZoM09V0gFvQVVfeXFMTWxpdktMZGFENDRYOVdiQ2hNWEMwUm1zbkUxQUJ1RnFJMzFTZm9BWEhLenRvamlrM1ItQV9uSU9YcjBqQXRRUWpSTEtmMVliUDZ1c2pVajRVRGNNVWV4aGdhQ3JwdkwycHB2bThMRjJB?oc=5",
      "publishedAt": "2026-12-08",
      "collectedAt": "2026-12-08T09:17:56+09:00"
    },
    {
      "title": "뉴욕증시, 엔비디아發 불안·테슬라 쇼크 속 일제히 하락 마감",
      "press": "Chosunbiz",
      "url": "https://news.google.com/rss/articles/CBMingFBVV95cUxNR1RxT1F5eHFPQU9TR2FFTkZnVWM5Sng2Q3lmRjVaZVN6REpQV1BuVG5DY21VSTFfN1hHSVF3djE2MFNHSjJXQ1NnZkFjQkZFaDFXM1NmbnNJRy1mTERYSUE3TmxqbHA3TDNRR244YXZwYi1jU2w5Zm5xaEVFT3A0UUFHMmVuMGlXb2c3dVc5NXdGOG5iTnpkR3IzQ0k5UdIBsgFBVV95cUxOYmZhSi1vV2FWZktyQ1dXV3Ewa2JLV25yOEt2SGpLSzA4cmxDS0RJM3hDQXhuTTBlYXl5OFBLdndFcUpWLXZQZTg4QWpCcVJnVk1mNWRheGM5dnNEMVFLcUZ2TnVSN3ljWnNvZW1yZUJwMFF0NzZ3eU4xelhjTTJwZDI5TVNvWXk2UEJTVV9IbmQtTkVCRzdhNTFVTkQzSDhOeVFKUmRFT1dTNk8za3g4ZUNR?oc=5",
      "publishedAt": "2026-12-08",
      "collectedAt": "2026-12-08T09:17:56+09:00"
    },
    {
      "title": "[외환-마감] 네고 파워로 1,310원 초반대…2년 2개월 만에 최저 |",
      "press": "연합인포맥스",
      "url": "https://news.google.com/rss/articles/CBMidEFVX3lxTE9kV2tsZVFSR1ViVTduZ0VEX0QycVVfbDJUN2dTUmIxWklub2NGV0JOY0tJZy11aUxYT1h5WmlKTkV3OHNhSnlfRlQ3bEMxV2xoR00yeE5jSjNJaTdkQU14RXhFQzh6QkYzQ0Rodl9wdDEwQ2g0?oc=5",
      "publishedAt": "2026-12-07",
      "collectedAt": "2026-12-08T09:17:56+09:00"
    },
    {
      "title": "반도체發 달러 매도에 환율 1314원 마감…2년 2개월만 ‘최저’",
      "press": "이데일리",
      "url": "https://news.google.com/rss/articles/CBMigAFBVV95cUxNdEVJNmliZFdWRGNRU2Y0Q0lvSlI1ZF9xVDFrazdjTjZuS3V5NW0td0NVYmhpLUxSUkROSmpQQk95Uk5QQWVnOE5MLXQtVmNKQTAzUy1yTGh2RXJWQTJVeGJCZkJlc0l4bVM4aWZkTEVsY0prWFlwVkp1SG1tU0JlRQ?oc=5",
      "publishedAt": "2026-12-07",
      "collectedAt": "2026-12-08T09:17:56+09:00"
    },
    {
      "title": "코스피, 외인·기관 순매도에 5220선 하락 마감",
      "press": "한국금융경제신문",
      "url": "https://news.google.com/rss/articles/CBMibEFVX3lxTE1QdkRNWEJwN2RhaFZKVklVT2NCa2V6blYwVzllWC1ON0dsZHZjME9jYzRqZnlUS1VLb0hfRDUtWmRyazBITnN0R0hzSm9HQ3hOdjk4SU1FblgxR0hoTFVLMjFkRlJPY2tMOFk3btIBcEFVX3lxTFA5Q3oybmducXZ6bDNUWURFQmFNUGY1QUcydXE2dDlwWGVkNlpERkhPbmtod3k3V0lMNDVoZ1l4NE5lcWFmQldsSFBIWTdVa0ZwMHE1dXBPLTI4X0dTc0o1anJiOTh2Rm52NXh2WE1uY2k?oc=5",
      "publishedAt": "2026-12-07",
      "collectedAt": "2026-12-08T09:17:56+09:00"
    },
    {
      "title": "Wall Street drops as AI growth worries mount, Tesla tumbles",
      "press": "Yahoo Finance",
      "url": "https://news.google.com/rss/articles/CBMimgFBVV95cUxNQjB4NjVCSXFTQ3pTd0VQajVSN0dBVERLZm1WTDZXRHQ1UHpGXzZIVWdSek13NFJ6OUw3ek03RU84dkFYWVhXX094S2xDakh5Z0RVNE84NV9hTFBSb1ZlOHNSTUxKb2tJVGVETzMtYzJhb0ZJOUdjTEtFZEhQek0wQnVldTBoYlFWSklnSGRVZUc5MzBiMWxjNHBB?oc=5",
      "publishedAt": "2026-12-08",
      "collectedAt": "2026-12-08T09:17:56+09:00"
    },
    {
      "title": "THE CLOSING BELL: Nvidia and other tech stocks drag Wall Street lower as Tesla tumbles 10%",
      "press": "WPTF",
      "url": "https://news.google.com/rss/articles/CBMiT0FVX3lxTE93VTFnNkczdXBMazBRbmVHTUtadXRHS0lTZHRVUFRKRWFkWDdhYTJ2aVo4WDVRUUJJX2Y0aC1xMV83NnA0ZEpSY0VfUXFESWs?oc=5",
      "publishedAt": "2026-12-08",
      "collectedAt": "2026-12-08T09:17:56+09:00"
    },
    {
      "title": "Ouster (OUST) Stock Just Fell With AI Stocks. Here's What 1,000 Shares Would Be Worth at Five Wall Street Price Targets, and What Needs to Happen to Get There",
      "press": "24/7 Wall St.",
      "url": "https://news.google.com/rss/articles/CBMiogJBVV95cUxNbEFuNnFiRWJZWTI3eVZ5WUdERTV6M2QteGZUZmVJNXJRV3FPVFdGY0o5NUpWckpjNjRldkJxZ0ViZFBvM1E2cF9UMEZRVEtuSGxUa19Rb1RGbjVfNHdEd1pPT2RhWmw3SlpaeGNBRkxjVGZtaUo5UWNqc2ZLV21XUVY2M0w3N01Lc1F6TXNJU0ZObWMxaTNiVWVSUWNCNFV1dGxyQXpqWWRXcmxBQ0E3dnFkcDNESFVscnY0emJVUUpLa252MndWLWZyb0t1ck0ycWkxbUF5TDBWSzJ4NV80aFNJQmFLOG15LUNuTHJpSUE5cVNwdG9HQUtVQzdVV1phaTZ2Ukotems4dkkyVUpLdWVvcjJZdnV6UXF5aVFCMzNhdw?oc=5",
      "publishedAt": "2026-12-08",
      "collectedAt": "2026-12-08T09:17:56+09:00"
    }
  ]
};
