// 시황 현황판 숫자 파일 (GitHub Actions가 5분마다 자동 생성)
// - 시세: CNBC 시세 데이터(지연 시세일 수 있음), 뉴스: Google 뉴스 RSS
// - 가져오지 못한 지표는 이전 값을 그대로 두며, 그 값의 asOf·collectedAt이 함께 남는다.
window.MARKET_DATA = {
  "generatedAt": "2026-12-09T22:41:33+09:00",
  "metrics": [
    {
      "id": "kospi",
      "group": "주식",
      "name": "코스피",
      "unit": "pt",
      "value": 5260.88,
      "change": -67.53,
      "changePct": -1.27,
      "open": 5241.31,
      "high": 5309.76,
      "low": 5227.81,
      "asOf": "2026-12-09 종가 (한국 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "collectedAt": "2026-12-09T22:41:33+09:00",
      "note": ""
    },
    {
      "id": "kosdaq",
      "group": "주식",
      "name": "코스닥",
      "unit": "pt",
      "value": 724.63,
      "change": -4.9,
      "changePct": -0.67,
      "open": 721.78,
      "high": 735.4,
      "low": 715.51,
      "asOf": "2026-12-09 종가 (한국 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "collectedAt": "2026-12-09T22:41:33+09:00",
      "note": ""
    },
    {
      "id": "sp500",
      "group": "주식",
      "name": "S&P 500",
      "unit": "pt",
      "value": 7257.08,
      "change": 34.54,
      "changePct": 0.48,
      "open": 7235.29,
      "high": 7270.1,
      "low": 7204.89,
      "asOf": "2026-12-08 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "collectedAt": "2026-12-09T22:41:33+09:00",
      "note": ""
    },
    {
      "id": "nasdaq",
      "group": "주식",
      "name": "나스닥 종합",
      "unit": "pt",
      "value": 24026.1,
      "change": 200.07,
      "changePct": 0.84,
      "open": 23899.27,
      "high": 24086.85,
      "low": 23804.6,
      "asOf": "2026-12-08 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "collectedAt": "2026-12-09T22:41:33+09:00",
      "note": ""
    },
    {
      "id": "dow",
      "group": "주식",
      "name": "다우 존스",
      "unit": "pt",
      "value": 50738.8,
      "change": 318.19,
      "changePct": 0.63,
      "open": 50448.94,
      "high": 50771.34,
      "low": 50262.12,
      "asOf": "2026-12-08 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "collectedAt": "2026-12-09T22:41:33+09:00",
      "note": ""
    },
    {
      "id": "ndx",
      "group": "주식",
      "name": "나스닥 100",
      "unit": "pt",
      "value": 26691.38,
      "change": 237.19,
      "changePct": 0.9,
      "open": 26560.38,
      "high": 26785.72,
      "low": 26456.17,
      "asOf": "2026-12-08 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "collectedAt": "2026-12-09T22:41:33+09:00",
      "note": ""
    },
    {
      "id": "usdkrw",
      "group": "환율",
      "name": "원/달러 (USD)",
      "unit": "원",
      "value": 1319.32,
      "change": 1.02,
      "changePct": 0.08,
      "open": 1318.85,
      "high": 1325.5,
      "low": 1317.25,
      "asOf": "2026-12-09 08:41 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "collectedAt": "2026-12-09T22:41:33+09:00",
      "note": ""
    },
    {
      "id": "jpykrw",
      "group": "환율",
      "name": "원/엔 (100엔)",
      "unit": "원",
      "value": 818.25,
      "change": -1.74,
      "changePct": -0.21,
      "open": 820.33,
      "high": 823.94,
      "low": 818.33,
      "asOf": "2026-12-09 08:37 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "collectedAt": "2026-12-09T22:37:35+09:00",
      "note": ""
    },
    {
      "id": "eurkrw",
      "group": "환율",
      "name": "원/유로 (EUR)",
      "unit": "원",
      "value": 1436.21,
      "change": 4.14,
      "changePct": 0.29,
      "open": 1432.07,
      "high": 1439.36,
      "low": 1431.07,
      "asOf": "2026-12-09 08:41 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "collectedAt": "2026-12-09T22:41:33+09:00",
      "note": ""
    },
    {
      "id": "us10y",
      "group": "채권금리",
      "name": "미국 국채 10년",
      "unit": "%",
      "value": 4.973,
      "change": -0.035,
      "changePct": "확인 필요",
      "open": 5.014,
      "high": 5.018,
      "low": 4.971,
      "asOf": "2026-12-09 08:41 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "collectedAt": "2026-12-09T22:41:33+09:00",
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
      "collectedAt": "2026-12-09T22:41:33+09:00",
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
      "collectedAt": "2026-12-09T22:41:33+09:00",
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
      "collectedAt": "2026-12-09T22:41:33+09:00",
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
      "collectedAt": "2026-12-09T22:41:33+09:00",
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
      "value": 3800.2,
      "change": 3.1,
      "changePct": 0.08,
      "open": 3784.1,
      "high": 3812.6,
      "low": 3760.5,
      "asOf": "2026-12-09 08:31 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "collectedAt": "2026-12-09T22:41:33+09:00",
      "note": ""
    },
    {
      "id": "silver",
      "group": "원자재",
      "name": "은",
      "unit": "달러/oz",
      "value": 45.67,
      "change": 0.32,
      "changePct": 0.71,
      "open": 45.26,
      "high": 45.82,
      "low": 44.39,
      "asOf": "2026-12-09 08:31 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "collectedAt": "2026-12-09T22:41:33+09:00",
      "note": ""
    },
    {
      "id": "wti",
      "group": "원자재",
      "name": "WTI 유가",
      "unit": "달러/배럴",
      "value": 82.55,
      "change": 0.26,
      "changePct": 0.32,
      "open": 82.27,
      "high": 82.94,
      "low": 81.87,
      "asOf": "2026-12-09 08:31 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "collectedAt": "2026-12-09T22:41:33+09:00",
      "note": ""
    },
    {
      "id": "btc",
      "group": "암호화폐",
      "name": "비트코인",
      "unit": "달러",
      "value": 49777.64,
      "change": 2332.64,
      "changePct": 4.92,
      "open": 47457.5,
      "high": 49860.75,
      "low": 46807.14,
      "asOf": "2026-12-09 08:41 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "collectedAt": "2026-12-09T22:41:33+09:00",
      "note": ""
    },
    {
      "id": "eth",
      "group": "암호화폐",
      "name": "이더리움",
      "unit": "달러",
      "value": 1478.52,
      "change": 45.65,
      "changePct": 3.19,
      "open": 1432.53,
      "high": 1481.45,
      "low": 1402.1,
      "asOf": "2026-12-09 08:41 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "collectedAt": "2026-12-09T22:41:33+09:00",
      "note": ""
    },
    {
      "id": "bnb",
      "group": "암호화폐",
      "name": "BNB",
      "unit": "달러",
      "value": 458.1,
      "change": 11.32,
      "changePct": 2.53,
      "open": 446.78,
      "high": 458.97,
      "low": 436.75,
      "asOf": "2026-12-09 22:41 시세 (한국 시간, 24시간 기준)",
      "source": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "ohlcSource": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "collectedAt": "2026-12-09T22:41:33+09:00",
      "note": "USDT 기준 시세"
    },
    {
      "id": "us-aapl",
      "group": "미국 시총 TOP 10",
      "name": "1. 애플 · AAPL",
      "unit": "달러",
      "value": 354.05,
      "change": 4.59,
      "changePct": 1.31,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-08 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "collectedAt": "2026-12-09T22:41:33+09:00",
      "note": "",
      "marketCap": "5.14조 달러"
    },
    {
      "id": "us-msft",
      "group": "미국 시총 TOP 10",
      "name": "2. 마이크로소프트 · MSFT",
      "unit": "달러",
      "value": 476.88,
      "change": 18.31,
      "changePct": 3.99,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-08 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "collectedAt": "2026-12-09T22:41:33+09:00",
      "note": "",
      "marketCap": "3.54조 달러"
    },
    {
      "id": "us-googl",
      "group": "미국 시총 TOP 10",
      "name": "3. 알파벳 · GOOGL",
      "unit": "달러",
      "value": 284.55,
      "change": -3.2,
      "changePct": -1.11,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-08 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "collectedAt": "2026-12-09T22:41:33+09:00",
      "note": "",
      "marketCap": "3.41조 달러"
    },
    {
      "id": "us-nvda",
      "group": "미국 시총 TOP 10",
      "name": "4. 엔비디아 · NVDA",
      "unit": "달러",
      "value": 129.86,
      "change": -1.01,
      "changePct": -0.77,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-08 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "collectedAt": "2026-12-09T22:41:33+09:00",
      "note": "",
      "marketCap": "3.13조 달러"
    },
    {
      "id": "us-amzn",
      "group": "미국 시총 TOP 10",
      "name": "5. 아마존 · AMZN",
      "unit": "달러",
      "value": 259.43,
      "change": 4.17,
      "changePct": 1.63,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-08 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "collectedAt": "2026-12-09T22:41:33+09:00",
      "note": "",
      "marketCap": "2.81조 달러"
    },
    {
      "id": "us-meta",
      "group": "미국 시총 TOP 10",
      "name": "6. 메타 · META",
      "unit": "달러",
      "value": 660.62,
      "change": 10.02,
      "changePct": 1.54,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-08 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "collectedAt": "2026-12-09T22:41:33+09:00",
      "note": "",
      "marketCap": "1.72조 달러"
    },
    {
      "id": "us-avgo",
      "group": "미국 시총 TOP 10",
      "name": "7. 브로드컴 · AVGO",
      "unit": "달러",
      "value": 312.04,
      "change": 1.82,
      "changePct": 0.59,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-08 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "collectedAt": "2026-12-09T22:41:33+09:00",
      "note": "",
      "marketCap": "1.49조 달러"
    },
    {
      "id": "us-tsla",
      "group": "미국 시총 TOP 10",
      "name": "8. 테슬라 · TSLA",
      "unit": "달러",
      "value": 364.7,
      "change": -3.42,
      "changePct": -0.93,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-08 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "collectedAt": "2026-12-09T22:41:33+09:00",
      "note": "",
      "marketCap": "1.44조 달러"
    },
    {
      "id": "us-lly",
      "group": "미국 시총 TOP 10",
      "name": "9. 일라이 릴리 · LLY",
      "unit": "달러",
      "value": 1424.1,
      "change": -4.44,
      "changePct": -0.31,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-08 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "collectedAt": "2026-12-09T22:41:33+09:00",
      "note": "",
      "marketCap": "1.34조 달러"
    },
    {
      "id": "us-brkb",
      "group": "미국 시총 TOP 10",
      "name": "10. 버크셔 해서웨이 · BRK.B",
      "unit": "달러",
      "value": 577.37,
      "change": 1.09,
      "changePct": 0.19,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-08 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "collectedAt": "2026-12-09T22:41:33+09:00",
      "note": "",
      "marketCap": "1.25조 달러"
    },
    {
      "id": "kr-005930",
      "group": "한국 시총 TOP 10",
      "name": "1. 삼성전자",
      "unit": "원",
      "value": 182400,
      "change": -4600,
      "changePct": -2.46,
      "open": 185400,
      "high": 186300,
      "low": 181200,
      "decimals": 0,
      "asOf": "2026-12-09 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "collectedAt": "2026-12-09T22:41:33+09:00",
      "note": "",
      "marketCap": "1,066조 3,612억원"
    },
    {
      "id": "kr-000660",
      "group": "한국 시총 TOP 10",
      "name": "2. SK하이닉스",
      "unit": "원",
      "value": 1232000,
      "change": -38000,
      "changePct": -2.99,
      "open": 1257000,
      "high": 1260000,
      "low": 1226000,
      "decimals": 0,
      "asOf": "2026-12-09 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "collectedAt": "2026-12-09T22:41:33+09:00",
      "note": "",
      "marketCap": "870조 7,765억원"
    },
    {
      "id": "kr-402340",
      "group": "한국 시총 TOP 10",
      "name": "3. SK스퀘어",
      "unit": "원",
      "value": 735000,
      "change": -35000,
      "changePct": -4.55,
      "open": 770000,
      "high": 770000,
      "low": 732000,
      "decimals": 0,
      "asOf": "2026-12-09 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "collectedAt": "2026-12-09T22:41:33+09:00",
      "note": "",
      "marketCap": "96조 9,641억원"
    },
    {
      "id": "kr-373220",
      "group": "한국 시총 TOP 10",
      "name": "4. LG에너지솔루션",
      "unit": "원",
      "value": 331500,
      "change": 5500,
      "changePct": 1.69,
      "open": 324500,
      "high": 339000,
      "low": 318000,
      "decimals": 0,
      "asOf": "2026-12-09 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "collectedAt": "2026-12-09T22:41:33+09:00",
      "note": "",
      "marketCap": "77조 5,710억원"
    },
    {
      "id": "kr-009150",
      "group": "한국 시총 TOP 10",
      "name": "5. 삼성전기",
      "unit": "원",
      "value": 945000,
      "change": -23000,
      "changePct": -2.38,
      "open": 968000,
      "high": 974000,
      "low": 930000,
      "decimals": 0,
      "asOf": "2026-12-09 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "collectedAt": "2026-12-09T22:41:33+09:00",
      "note": "",
      "marketCap": "70조 5,855억원"
    },
    {
      "id": "kr-207940",
      "group": "한국 시총 TOP 10",
      "name": "6. 삼성바이오로직스",
      "unit": "원",
      "value": 1425000,
      "change": 61000,
      "changePct": 4.47,
      "open": 1364000,
      "high": 1442000,
      "low": 1340000,
      "decimals": 0,
      "asOf": "2026-12-09 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "collectedAt": "2026-12-09T22:41:33+09:00",
      "note": "",
      "marketCap": "69조 1,994억원"
    },
    {
      "id": "kr-032830",
      "group": "한국 시총 TOP 10",
      "name": "7. 삼성생명",
      "unit": "원",
      "value": 278500,
      "change": 2500,
      "changePct": 0.91,
      "open": 276000,
      "high": 285500,
      "low": 272500,
      "decimals": 0,
      "asOf": "2026-12-09 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "collectedAt": "2026-12-09T22:41:33+09:00",
      "note": "",
      "marketCap": "55조 7,000억원"
    },
    {
      "id": "kr-005380",
      "group": "한국 시총 TOP 10",
      "name": "8. 현대차",
      "unit": "원",
      "value": 273500,
      "change": 3000,
      "changePct": 1.11,
      "open": 269500,
      "high": 283000,
      "low": 265500,
      "decimals": 0,
      "asOf": "2026-12-09 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "collectedAt": "2026-12-09T22:41:33+09:00",
      "note": "",
      "marketCap": "55조 6,481억원"
    },
    {
      "id": "kr-105560",
      "group": "한국 시총 TOP 10",
      "name": "9. KB금융",
      "unit": "원",
      "value": 154800,
      "change": 100,
      "changePct": 0.06,
      "open": 154700,
      "high": 155800,
      "low": 152000,
      "decimals": 0,
      "asOf": "2026-12-09 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "collectedAt": "2026-12-09T22:41:33+09:00",
      "note": "",
      "marketCap": "54조 9,057억원"
    },
    {
      "id": "kr-068270",
      "group": "한국 시총 TOP 10",
      "name": "10. 셀트리온",
      "unit": "원",
      "value": 222000,
      "change": 2500,
      "changePct": 1.14,
      "open": 219000,
      "high": 223000,
      "low": 216000,
      "decimals": 0,
      "asOf": "2026-12-09 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/068270"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/068270"
      },
      "collectedAt": "2026-12-09T22:41:33+09:00",
      "note": "",
      "marketCap": "51조 5,327억원"
    }
  ],
  "news": [
    {
      "title": "[마감시황] 코스피, FOMC 경계감에 5223.94 마감…외국인·기관 동반 매도",
      "press": "폴리뉴스 Polinews",
      "url": "https://news.google.com/rss/articles/CBMibkFVX3lxTFB2QU83enYyUklIRFlFcWVKMmhWb1JjT0FWQ05ISzZtbVdEN2dST0JuTUFMS0hzYzJaUTAtYkZ5elBQNFlFdm82c0VQX2NKcVBtN1VaZXZyRm4xNDBfeVJCd1NQQzJOb0V1eVJTQml3?oc=5",
      "publishedAt": "2026-12-09",
      "collectedAt": "2026-12-09T22:41:33+09:00"
    },
    {
      "title": "[외환-마감] FOMC 보고 가자…1,310원 후반대 제자리걸음",
      "press": "연합인포맥스",
      "url": "https://news.google.com/rss/articles/CBMicEFVX3lxTFBjUUNLSElMQXZWU1FDdDFDLTZBcVZqRlVFYVdja1F6U2pZV0FHTFJMbjBlczdqWnFCWGYta0ZZaThqaE5wcXFoem5iLThPVkxSamk5WTRSbGhuNjcxZGVCVk5KWng1QldtQmZ0WWVWR0U?oc=5",
      "publishedAt": "2026-12-09",
      "collectedAt": "2026-12-09T22:41:33+09:00"
    },
    {
      "title": "[마감시황] 12/09 FOMC 경계·반도체 약세, 코스피 -1.27%",
      "press": "네이버 프리미엄콘텐츠",
      "url": "https://news.google.com/rss/articles/CBMikAFBVV95cUxOVnBmWWx1eExfYm8wRmNjSEVZYV9jQ1NobHJDaDFHdW5JdTI4U2t1SkhTamJpQy13a1BrTDFNSUtZdEN6V2l0eTRKY3lQUk9MUjg2d3VsZjdFUC1Dci1lbGFONWZwNEl4Q1c0bDFBVTJuYjlIVzdjTk11V0R1a3RwWkw1N0J1ZVZDOF85NlFwUEw?oc=5",
      "publishedAt": "2026-12-09",
      "collectedAt": "2026-12-09T22:41:33+09:00"
    },
    {
      "title": "원·달러 환율, 美연준 금리 결정 앞두고 소폭 하락...1319.9원 마감",
      "press": "베타뉴스",
      "url": "https://news.google.com/rss/articles/CBMiZEFVX3lxTE9DNDJCVk45WWpyakY4UkdLRlJfejFGOTg2TkNtZkV2U19VOFFzRzl3WEVmY3hORnVxLVhuZms0ZlpoclJBd1lkZ1ZDVVFlYjJSUU5kZkdaXzBuanhjT01ldVlXQmw?oc=5",
      "publishedAt": "2026-12-09",
      "collectedAt": "2026-12-09T22:41:33+09:00"
    },
    {
      "title": "[마감시황] 코스피, AI우려·FOMC 경계에 1.27% 하락...5260선 후퇴",
      "press": "한양경제",
      "url": "https://news.google.com/rss/articles/CBMickFVX3lxTFBrNWVmZHMwc004OGE4T1JCQ3hVQmNNNHU4dWxSbl8wTXU2U003Rl9iMnBMOXFCcmZqbnlEZXJDaV9xNkxlUS1iY3lsTDhOcDUwaHY1eVJQM0RHNHBLT2l3NFl3eXJuNWlES1pfMUVlYWFUQQ?oc=5",
      "publishedAt": "2026-12-09",
      "collectedAt": "2026-12-09T22:41:33+09:00"
    },
    {
      "title": "[KDF 시황] 코스피, 1.27% 내린 5260.88 마감… 외국인 4거래일 연속 순매도",
      "press": "한국면세뉴스",
      "url": "https://news.google.com/rss/articles/CBMiakFVX3lxTE1Fb0thODA2SUYtTmo5TGsxMVZfSG50UnNyRk02M05URlg0S1k4YXV6aFA5aEJ0QWVxcVA4dUo4R1JhSUVWZTMyV0diTzQ0aFN5SkE1cUZxVWEyeEpFSU9VVW9kUnpILXlNX1E?oc=5",
      "publishedAt": "2026-12-09",
      "collectedAt": "2026-12-09T22:41:33+09:00"
    },
    {
      "title": "[1209마감체크] 코스피, 美 FOMC 앞두고 1%대 하락... 외국인 4거래일 연속 순매도",
      "press": "인포스탁데일리",
      "url": "https://news.google.com/rss/articles/CBMidkFVX3lxTE9sMWdpN3l0RmJoREpRakROWVdIbk5EemFTWHVvUXZENUtHYWNNVm5NRzY1R1NaZlA2WkQzV0RNeVlYMGpKU0tIMXo5N0MtSDJYbEZ6blVCa0xMUjVUbkd1ZU03RGFiTVhRaWZraURCc3NtdFFTVkE?oc=5",
      "publishedAt": "2026-12-09",
      "collectedAt": "2026-12-09T22:41:33+09:00"
    },
    {
      "title": "(마감시황) 코스피, 외인·기관 동반 ‘팔자’에 1%대 하락…하루 만에 5,300선 내줘",
      "press": "뉴스투데이",
      "url": "https://news.google.com/rss/articles/CBMiXkFVX3lxTE9Bd0UtSGwzR21GWUN5NG5OUTNMZzQ5U3M5M25aYk1CNDBiVGV5N0ZxaVF3X3NUQ084ckhPN0hXbFAxdV9PX1hNWXhvTDFqb2lyT0JjdTlaWnZ4c2VkRXc?oc=5",
      "publishedAt": "2026-12-09",
      "collectedAt": "2026-12-09T22:41:33+09:00"
    },
    {
      "title": "[마감시황] 반도체 약세에 코스피·코스닥 하락 마감…바이오는 강세",
      "press": "한국경제",
      "url": "https://news.google.com/rss/articles/CBMiWkFVX3lxTE5SczVHZXYyLVJYWVNDNmQ3ekpKWVoxcE54aEpQWTlONG4zT0tRQnhiQjJuWjlybWNLTU8tdDlmbVY0SDVuVnRtUnJjamlPbXFYZFRmaUxGdjBsQQ?oc=5",
      "publishedAt": "2026-12-09",
      "collectedAt": "2026-12-09T22:41:33+09:00"
    },
    {
      "title": "[마감시황] 외인·기관 매도에 코스피 5300선 반납…5200선 후퇴",
      "press": "신아일보",
      "url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE9ISDZndDFZWUx2Ujl1X1VpQ0VlYU5zUks1QUJ0dWhQdzdVYklXSllMZWtmcFZiX1I1WVNPUWZBYWQzSjFvSlhvMnAyUVNvbGFjNHRvYlBFSDVLeksyckVHUVJRclh1N0dibjd4QlRqTVQ?oc=5",
      "publishedAt": "2026-12-09",
      "collectedAt": "2026-12-09T22:41:33+09:00"
    },
    {
      "title": "美금리 결정 앞두고 외인 1조원 팔았다…코스피 5260선 후퇴 [fn마감시황]",
      "press": "파이낸셜뉴스",
      "url": "https://news.google.com/rss/articles/CBMiWkFVX3lxTE8tSnFPZ3NCMjNSeFVXbTMyblN0anhReTBLOWFPR2F3YU44WTh2alJPQXRmenYtdzFSTGxEdGVRT21yR180Sl9OeXN1V1kweUVLYWFBSDVoZFNIQQ?oc=5",
      "publishedAt": "2026-12-09",
      "collectedAt": "2026-12-09T22:41:33+09:00"
    },
    {
      "title": "외국인 팔자에 코스피 1%대 하락",
      "press": "뉴스클레임",
      "url": "https://news.google.com/rss/articles/CBMicEFVX3lxTFBXTll3TXl3ZmpfVU12RkthRTVNN1p2S3J3WWs0bmlQNk16WUVlSzA2bHBkVHFKVWZTa1lLejJQMFRUQTh4bzA3Y0gzMG8wTmNrM2twVkVSU0V1YWk0U0dwXzJzZ1F3Q0xPdVlnNXB0dGnSAXRBVV95cUxQbFZubjMyQUducWN1UGg4TFEtdk1vTy1HNUJ2ZGlQQmVKSmxzSDMyeU5mUDVVMEtyRjltSmZTYzdMSmxCOV84SVJacEx1dS1lbUV0eEtCWmI3UThJMUlHaEIxQWhsZXp3OVl3eUJrYnplcjRFcw?oc=5",
      "publishedAt": "2026-12-09",
      "collectedAt": "2026-12-09T22:41:33+09:00"
    },
    {
      "title": "Dow Jones Index",
      "press": "Business Insider",
      "url": "https://news.google.com/rss/articles/CBMiaEFVX3lxTE13bXMzQ3B2T1d2YVMtbGdSQ1VLdGhCcHg5RjJCLWRrUjBibFlUdWJJXzc4NG41Zm9DaEpyMHVQVl9uclp5Zk15X29FNy1rX2pHODZkaWhBVzlkZktBV0ZXenFYMFR1bzFR?oc=5",
      "publishedAt": "2026-12-09",
      "collectedAt": "2026-12-09T22:41:33+09:00"
    },
    {
      "title": "Wall Street indexes advance as tech rebounds, investors await Fed decision",
      "press": "Reuters",
      "url": "https://news.google.com/rss/articles/CBMimwFBVV95cUxOX1FneVpBMk4tTDlmeVlqeWFZRkZfMFBlMnBmUFZlQkZ6cXFpQzRldDBweGVrWVlkYnF6UDA1bHJFbGdWSENkZTFyeDNrVFlqVUlfQXNYMmZwY0ZlVWtFNTYzWHpYUFo3Yy1BYkNJQ1ZpeVNXVVFuVTZXdEc3eWZ3WjV5X0xqRlZuM0FLMlNZMTZqSzVHRGFZR0Ywaw?oc=5",
      "publishedAt": "2026-12-08",
      "collectedAt": "2026-12-09T22:41:33+09:00"
    },
    {
      "title": "Wall Street extends the trading day, faces test of overnight liquidity",
      "press": "Reuters",
      "url": "https://news.google.com/rss/articles/CBMioAFBVV95cUxOYmNoYVFYNUZLNExjdkptakF3ZG56TTdFN0Rkck8wY2JqVENNZF9GSnZvdEw4UmtKQmc0NDlVWkNwN1Z6X01wb2h2MmJMdGx5bXh3WFVUbmVEN2M4empIQkNFSi1fSG51U053eHdfOGlzT0NGMFpJWWdaZFVqcFdmalAtRHVKOTE2azJFMzBFU1VLTGJoeDlaSWpOckxWOU1G?oc=5",
      "publishedAt": "2026-12-08",
      "collectedAt": "2026-12-09T22:41:33+09:00"
    }
  ]
};
