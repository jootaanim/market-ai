// 시황 현황판 숫자 파일 (GitHub Actions가 5분마다 자동 생성)
// - 시세: CNBC 시세 데이터(지연 시세일 수 있음), 뉴스: Google 뉴스 RSS
// - 가져오지 못한 지표는 이전 값을 그대로 두며, 그 값의 asOf·collectedAt이 함께 남는다.
window.MARKET_DATA = {
  "generatedAt": "2026-12-09T16:04:44+09:00",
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
      "collectedAt": "2026-12-09T16:04:44+09:00",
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
      "collectedAt": "2026-12-09T16:04:44+09:00",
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
      "collectedAt": "2026-12-09T16:04:44+09:00",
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
      "collectedAt": "2026-12-09T16:04:44+09:00",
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
      "collectedAt": "2026-12-09T16:04:44+09:00",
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
      "collectedAt": "2026-12-09T16:04:44+09:00",
      "note": ""
    },
    {
      "id": "usdkrw",
      "group": "환율",
      "name": "원/달러 (USD)",
      "unit": "원",
      "value": 1319.4,
      "change": 1.1,
      "changePct": 0.08,
      "open": 1318.85,
      "high": 1325.5,
      "low": 1317.25,
      "asOf": "2026-12-09 02:04 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "collectedAt": "2026-12-09T16:04:44+09:00",
      "note": ""
    },
    {
      "id": "jpykrw",
      "group": "환율",
      "name": "원/엔 (100엔)",
      "unit": "원",
      "value": 818.18,
      "change": -1.81,
      "changePct": -0.22,
      "open": 820.33,
      "high": 823.94,
      "low": 818.33,
      "asOf": "2026-12-09 02:04 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "collectedAt": "2026-12-09T16:04:44+09:00",
      "note": ""
    },
    {
      "id": "eurkrw",
      "group": "환율",
      "name": "원/유로 (EUR)",
      "unit": "원",
      "value": 1432.21,
      "change": 0.14,
      "changePct": 0.01,
      "open": 1432.07,
      "high": 1439.36,
      "low": 1431.07,
      "asOf": "2026-12-09 02:04 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "collectedAt": "2026-12-09T16:04:44+09:00",
      "note": ""
    },
    {
      "id": "us10y",
      "group": "채권금리",
      "name": "미국 국채 10년",
      "unit": "%",
      "value": 4.987,
      "change": -0.021,
      "changePct": "확인 필요",
      "open": 5.014,
      "high": 5.018,
      "low": 4.985,
      "asOf": "2026-12-09 02:04 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "collectedAt": "2026-12-09T16:04:44+09:00",
      "note": "금리는 등락률 미사용"
    },
    {
      "id": "kr3y",
      "group": "채권금리",
      "name": "한국 국고채 3년",
      "unit": "%",
      "value": 3.647,
      "change": -0.036,
      "changePct": "확인 필요",
      "open": 3.685,
      "high": 3.696,
      "low": 3.643,
      "asOf": "2026-12-09 16:04 시세 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "collectedAt": "2026-12-09T16:04:44+09:00",
      "note": "금리는 등락률 미사용"
    },
    {
      "id": "krcorp3y",
      "group": "채권금리",
      "name": "한국 회사채 3년 (AA-)",
      "unit": "%",
      "value": 4.355,
      "change": -0.024,
      "changePct": "확인 필요",
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-08 일별 금리 (한국은행)",
      "source": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "ohlcSource": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "collectedAt": "2026-12-09T16:04:44+09:00",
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
      "collectedAt": "2026-12-09T16:04:44+09:00",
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
      "collectedAt": "2026-12-09T16:04:44+09:00",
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
      "value": 3777.1,
      "change": -20,
      "changePct": -0.53,
      "open": 3784.1,
      "high": 3809.3,
      "low": 3760.5,
      "asOf": "2026-12-09 01:54 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "collectedAt": "2026-12-09T16:04:44+09:00",
      "note": ""
    },
    {
      "id": "silver",
      "group": "원자재",
      "name": "은",
      "unit": "달러/oz",
      "value": 44.99,
      "change": -0.36,
      "changePct": -0.79,
      "open": 45.26,
      "high": 45.63,
      "low": 44.39,
      "asOf": "2026-12-09 01:54 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "collectedAt": "2026-12-09T16:04:44+09:00",
      "note": ""
    },
    {
      "id": "wti",
      "group": "원자재",
      "name": "WTI 유가",
      "unit": "달러/배럴",
      "value": 81.94,
      "change": -0.35,
      "changePct": -0.43,
      "open": 82.27,
      "high": 82.62,
      "low": 81.89,
      "asOf": "2026-12-09 01:54 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "collectedAt": "2026-12-09T16:04:44+09:00",
      "note": ""
    },
    {
      "id": "btc",
      "group": "암호화폐",
      "name": "비트코인",
      "unit": "달러",
      "value": 47620.5,
      "change": 175.5,
      "changePct": 0.37,
      "open": 47457.5,
      "high": 47794,
      "low": 46807.14,
      "asOf": "2026-12-09 02:04 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "collectedAt": "2026-12-09T16:04:44+09:00",
      "note": ""
    },
    {
      "id": "eth",
      "group": "암호화폐",
      "name": "이더리움",
      "unit": "달러",
      "value": 1416.92,
      "change": -15.95,
      "changePct": -1.11,
      "open": 1432.53,
      "high": 1438,
      "low": 1402.1,
      "asOf": "2026-12-09 02:04 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "collectedAt": "2026-12-09T16:04:44+09:00",
      "note": ""
    },
    {
      "id": "bnb",
      "group": "암호화폐",
      "name": "BNB",
      "unit": "달러",
      "value": 446.13,
      "change": -5.08,
      "changePct": -1.13,
      "open": 451.21,
      "high": 452.6,
      "low": 436.75,
      "asOf": "2026-12-09 16:04 시세 (한국 시간, 24시간 기준)",
      "source": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "ohlcSource": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "collectedAt": "2026-12-09T16:04:44+09:00",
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
      "collectedAt": "2026-12-09T16:04:44+09:00",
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
      "collectedAt": "2026-12-09T16:04:44+09:00",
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
      "collectedAt": "2026-12-09T16:04:44+09:00",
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
      "collectedAt": "2026-12-09T16:04:44+09:00",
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
      "collectedAt": "2026-12-09T16:04:44+09:00",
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
      "collectedAt": "2026-12-09T16:04:44+09:00",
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
      "collectedAt": "2026-12-09T16:04:44+09:00",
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
      "collectedAt": "2026-12-09T16:04:44+09:00",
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
      "collectedAt": "2026-12-09T16:04:44+09:00",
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
      "collectedAt": "2026-12-09T16:04:44+09:00",
      "note": "",
      "marketCap": "1.25조 달러"
    },
    {
      "id": "kr-005930",
      "group": "한국 시총 TOP 10",
      "name": "1. 삼성전자",
      "unit": "원",
      "value": 182300,
      "change": -4700,
      "changePct": -2.51,
      "open": 185400,
      "high": 186300,
      "low": 181200,
      "decimals": 0,
      "asOf": "2026-12-09 16:04 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "collectedAt": "2026-12-09T16:04:44+09:00",
      "note": "",
      "marketCap": "1,065조 7,766억원"
    },
    {
      "id": "kr-000660",
      "group": "한국 시총 TOP 10",
      "name": "2. SK하이닉스",
      "unit": "원",
      "value": 1231000,
      "change": -39000,
      "changePct": -3.07,
      "open": 1257000,
      "high": 1260000,
      "low": 1226000,
      "decimals": 0,
      "asOf": "2026-12-09 16:04 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "collectedAt": "2026-12-09T16:04:44+09:00",
      "note": "",
      "marketCap": "870조 697억원"
    },
    {
      "id": "kr-402340",
      "group": "한국 시총 TOP 10",
      "name": "3. SK스퀘어",
      "unit": "원",
      "value": 737000,
      "change": -33000,
      "changePct": -4.29,
      "open": 770000,
      "high": 770000,
      "low": 732000,
      "decimals": 0,
      "asOf": "2026-12-09 16:04 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "collectedAt": "2026-12-09T16:04:44+09:00",
      "note": "",
      "marketCap": "97조 2,280억원"
    },
    {
      "id": "kr-373220",
      "group": "한국 시총 TOP 10",
      "name": "4. LG에너지솔루션",
      "unit": "원",
      "value": 332500,
      "change": 6500,
      "changePct": 1.99,
      "open": 324500,
      "high": 339000,
      "low": 318000,
      "decimals": 0,
      "asOf": "2026-12-09 16:04 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "collectedAt": "2026-12-09T16:04:44+09:00",
      "note": "",
      "marketCap": "77조 8,050억원"
    },
    {
      "id": "kr-009150",
      "group": "한국 시총 TOP 10",
      "name": "5. 삼성전기",
      "unit": "원",
      "value": 946000,
      "change": -22000,
      "changePct": -2.27,
      "open": 968000,
      "high": 974000,
      "low": 930000,
      "decimals": 0,
      "asOf": "2026-12-09 16:04 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "collectedAt": "2026-12-09T16:04:44+09:00",
      "note": "",
      "marketCap": "70조 6,602억원"
    },
    {
      "id": "kr-207940",
      "group": "한국 시총 TOP 10",
      "name": "6. 삼성바이오로직스",
      "unit": "원",
      "value": 1421000,
      "change": 57000,
      "changePct": 4.18,
      "open": 1364000,
      "high": 1442000,
      "low": 1340000,
      "decimals": 0,
      "asOf": "2026-12-09 16:04 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "collectedAt": "2026-12-09T16:04:44+09:00",
      "note": "",
      "marketCap": "69조 51억원"
    },
    {
      "id": "kr-005380",
      "group": "한국 시총 TOP 10",
      "name": "7. 현대차",
      "unit": "원",
      "value": 274000,
      "change": 3500,
      "changePct": 1.29,
      "open": 269500,
      "high": 283000,
      "low": 265500,
      "decimals": 0,
      "asOf": "2026-12-09 16:04 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "collectedAt": "2026-12-09T16:04:44+09:00",
      "note": "",
      "marketCap": "55조 7,498억원"
    },
    {
      "id": "kr-032830",
      "group": "한국 시총 TOP 10",
      "name": "8. 삼성생명",
      "unit": "원",
      "value": 278000,
      "change": 2000,
      "changePct": 0.72,
      "open": 276000,
      "high": 285500,
      "low": 272500,
      "decimals": 0,
      "asOf": "2026-12-09 16:04 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "collectedAt": "2026-12-09T16:04:44+09:00",
      "note": "",
      "marketCap": "55조 6,000억원"
    },
    {
      "id": "kr-105560",
      "group": "한국 시총 TOP 10",
      "name": "9. KB금융",
      "unit": "원",
      "value": 154300,
      "change": -400,
      "changePct": -0.26,
      "open": 154700,
      "high": 155800,
      "low": 152000,
      "decimals": 0,
      "asOf": "2026-12-09 16:04 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "collectedAt": "2026-12-09T16:04:44+09:00",
      "note": "",
      "marketCap": "54조 7,283억원"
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
      "asOf": "2026-12-09 16:04 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/068270"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/068270"
      },
      "collectedAt": "2026-12-09T16:04:44+09:00",
      "note": "",
      "marketCap": "51조 5,327억원"
    }
  ],
  "news": [
    {
      "title": "美 FOMC 하루 전…원·달러, 0.3원 내린 1319.9원 마감",
      "press": "뉴시스",
      "url": "https://news.google.com/rss/articles/CBMiYEFVX3lxTFBRbnBab1ZSeWZDcVltYnZUODl1VjhKRlp2djduNWlMZ1RaVDMwTGxaRm5DZl9mQWVOdWZ5QWxORVZ3THM3ZDNxdjA1S00wNTRfNm1PMUgwdjdPNnJVOXkxc9IBeEFVX3lxTE5weUwzS2pUWHpHVGFFUXpQc3dGcWlkYnlOaFZDNVAxeGxNSGEzdm5RY3h3dmJEbVVOQlBESUZMS1RuUnIwOXYyVG4zVE8xX2VvYUx6Yy14ZkNiamhhUy1HcEFkWjJ3d3Frb0NVWHB4eWNvMzlQRHRjcA?oc=5",
      "publishedAt": "2026-12-09",
      "collectedAt": "2026-12-09T16:04:44+09:00"
    },
    {
      "title": "[마감시황] 코스피, FOMC 앞두고 1.27% 하락…반도체주 동반 약세",
      "press": "블록미디어",
      "url": "https://news.google.com/rss/articles/CBMiWEFVX3lxTFBUSy1QMXFjS2hpSzUyZjQ0WW1UMG1DME9hQmJEdjdZdVJTUnEtZksxR3JWUElNbUJHUVVfTVdGNnNWMzRybVBPLVZHREhMeUxBanRHX2praDM?oc=5",
      "publishedAt": "2026-12-09",
      "collectedAt": "2026-12-09T16:04:44+09:00"
    },
    {
      "title": "[마감 시황] 코스피, 외국인 1조 매도에 1.27% 하락…FOMC 앞두고 반도체 약세",
      "press": "데이터투자",
      "url": "https://news.google.com/rss/articles/CBMic0FVX3lxTE5yQWpubVJNQldGYzNTMlU0NTlYSzZGVVVXeWVSTnlOeEtyaGtHd295emMtM3V2Nmt5eHE4SW1QamgzV0FTSC1NQTcwaGRkS2Z2c2dCZXlNRGdMb2hfTTEydXY5dVpxMzlVM1A5MVBpSHFjbGs?oc=5",
      "publishedAt": "2026-12-09",
      "collectedAt": "2026-12-09T16:04:44+09:00"
    },
    {
      "title": "[마감시황] AI 악재·美 FOMC 경계감에 코스피 1.27% 내린 5260선 마감",
      "press": "브릿지경제",
      "url": "https://news.google.com/rss/articles/CBMiWkFVX3lxTFBBUFZMZ0s4enJPMEVfR3JGczlsOWpfbmEwZF84dW9NbTBoT3JxS3RUa2w0MjhRVC1SS01PTm1oZEVNMGpLdXl2eEZEU1paSFU1U2ZVbXdKMFpVUQ?oc=5",
      "publishedAt": "2026-12-09",
      "collectedAt": "2026-12-09T16:04:44+09:00"
    },
    {
      "title": "[마감시황] FOMC 경계감에 외국인 1.1조 '팔자'…코스피 5300선 반납",
      "press": "뉴스핌",
      "url": "https://news.google.com/rss/articles/CBMiXEFVX3lxTE1sRXlXa1ZjQzN3Ym9PMXlBUjFsRUw2aWFwUDg2V0hUSFljenltQmZ3aE1EWVhOM2JVcHVqT3phSXJvb05ybjJfSF9RdmFaYi1DSmhYeXpKdDItQ3Q5?oc=5",
      "publishedAt": "2026-12-09",
      "collectedAt": "2026-12-09T16:04:44+09:00"
    },
    {
      "title": "FOMC 앞두고 반도체 약세...코스피 1.27% 하락 [마감시황]",
      "press": "매일일보",
      "url": "https://news.google.com/rss/articles/CBMiZEFVX3lxTE44MWRCZG9XLWRPcFlhd3BGbkNDVGo0RmhmMm13Rmc5Wm5nNHVZMndxdm1RY1hmMVh4dVRhYWw0dmNfbDQ1eGRqbFp3ME5NNWpsWDlEZ3hSLS0tVFl6UWR3NjNzV1M?oc=5",
      "publishedAt": "2026-12-09",
      "collectedAt": "2026-12-09T16:04:44+09:00"
    },
    {
      "title": "[외환] 원·달러 환율 1319.9원 마감···0.3원↓",
      "press": "서울파이낸스",
      "url": "https://news.google.com/rss/articles/CBMiakFVX3lxTE5TMGRVa1ZaOHpDWjBIeTRueW1uX0JaUmxMejcwcUV4cXV3WDVKMHhFVDFCT1R1LUhyYzFnZzdwTTl6NkstdGZQeDJTaGU3T0xac0Nld3YyV0hVd294T2padFVLb0NTWktSdmc?oc=5",
      "publishedAt": "2026-12-09",
      "collectedAt": "2026-12-09T16:04:44+09:00"
    },
    {
      "title": "원/달러 환율, 0.3원 내린 1319.9원 마감",
      "press": "머니투데이",
      "url": "https://news.google.com/rss/articles/CBMia0FVX3lxTE5mOVhXZnI3cFdmMmhOZlAtMUtXcjIxeUhhTFlNUkl0WU5IaTlLem5WSG1xM2V1WXlPWDNUTUs2V1FQVjgtN0s2OENQTm01QXBwVXpQUFY5X2dhRGc4Z29aXzRjWV9kb3VDeW9V0gFwQVVfeXFMTmNRNnNEamdwUkpRZU43dm82bkx0YWR6UWkyZkJ4V19TUHcwLUZLVkZOSUEzc2p4SWRKOGg2NTV3YWNTSG10R0lLUGdsbEhlbHpXX0tyX0F4VUNLMzlBdklQT19pMGlmdXFpLTVNaWdqZA?oc=5",
      "publishedAt": "2026-12-09",
      "collectedAt": "2026-12-09T16:04:44+09:00"
    },
    {
      "title": "[속보]원·달러 환율, 0.3원 내린 1319.9원 마감",
      "press": "뉴시스",
      "url": "https://news.google.com/rss/articles/CBMiYEFVX3lxTE1MWF93cGwtOEZmQUd0ampwbENIWWkxbDVXbUUxbWtPTGJTNUQ1ZW11ZU9MdWVfbEdMeVpsR3I0a0hqbzhQSkx2MlJsa0R0Z2FWZDZMSmRLNmo2ejVnM0NvVNIBeEFVX3lxTE5SXzAtM2t3Smp2amstOFE0aVlZd2FlMlNuWHdGTG1OTk5Ud0xVd0lZSEZrUVVRRDdVOWdrdEFHb3B4dnh5Ql9fck4zaVJDRnFnc3VteHZibEhEOHFwVDBXUjh3VEdZX21VS3cyejZFX3FtMlREX0RUUQ?oc=5",
      "publishedAt": "2026-12-09",
      "collectedAt": "2026-12-09T16:04:44+09:00"
    },
    {
      "title": "[마감시황] 외국인·기관 ‘팔자’에 코스피 1%대 하락…FOMC 앞두고 경계감",
      "press": "메트로신문",
      "url": "https://news.google.com/rss/articles/CBMiYEFVX3lxTE15UWNOUmZTaUhTU1BpaWRvaEV5dFFXN2Y1eEVmM3dxcUtIYm9fQmZ6bW15eHNEbTg3ZnNFUjl3WVFmSDBhdlk1VWdWUDl6ZDRMN2lrZjg3ZTVxSEp4c3p0bg?oc=5",
      "publishedAt": "2026-12-09",
      "collectedAt": "2026-12-09T16:04:44+09:00"
    },
    {
      "title": "원달러 환율 1320.2원 마감…FOMC 앞두고 5.8원↑",
      "press": "중기이코노미",
      "url": "https://news.google.com/rss/articles/CBMiakFVX3lxTE1aNlBwVFowOTZmaUNLYlk0Z0lpd0hGQzlVbXluc2tLbkhRMERqZ2Q4WmR0RmNyUTdXUkJNWnFyX09kMFJDQUxZLXYzMDBudW0tYXF1bjJMUmlVclIzOGtNdm9BaXBTeUZHNFE?oc=5",
      "publishedAt": "2026-12-09",
      "collectedAt": "2026-12-09T16:04:44+09:00"
    },
    {
      "title": "원·달러 환율, 연말 1200원대 진입 가능성도",
      "press": "헬스케어N",
      "url": "https://news.google.com/rss/articles/CBMidEFVX3lxTE1UcDFhdDJvNENZM3JscE1QTlNta3ZxcmNRdFdLX0ZxRUxiRjJ6b0RMbTJnT0xtci1zWHJQdmhkY3JlMFUyeVM5cUszdzVfNE9JNVlvMHE2S2tjWjZlOTJ6VzFTdEd1M0NFU196bHpGODFMYk1R?oc=5",
      "publishedAt": "2026-12-09",
      "collectedAt": "2026-12-09T16:04:44+09:00"
    },
    {
      "title": "Wall Street indexes advance as tech rebounds, investors await Fed decision",
      "press": "Reuters",
      "url": "https://news.google.com/rss/articles/CBMimwFBVV95cUxOX1FneVpBMk4tTDlmeVlqeWFZRkZfMFBlMnBmUFZlQkZ6cXFpQzRldDBweGVrWVlkYnF6UDA1bHJFbGdWSENkZTFyeDNrVFlqVUlfQXNYMmZwY0ZlVWtFNTYzWHpYUFo3Yy1BYkNJQ1ZpeVNXVVFuVTZXdEc3eWZ3WjV5X0xqRlZuM0FLMlNZMTZqSzVHRGFZR0Ywaw?oc=5",
      "publishedAt": "2026-12-09",
      "collectedAt": "2026-12-09T16:04:44+09:00"
    },
    {
      "title": "Chip Stocks Fall, Software Rises as Wall Street’s Three Major Indexes Close Higher",
      "press": "www.theconnectmoney.com",
      "url": "https://news.google.com/rss/articles/CBMiYEFVX3lxTE5OR1Y1NUFpUmh5ZW1iZWZ2QjlMM1pYVzJNOF9hcGRLUUcwWC1pd0pLSnlwbTlGY25hQ1Z6SWlKTm9lUjZEYkhHNVVvMGpCOXYzd3R5R21ZOExwb0xjWHZoRQ?oc=5",
      "publishedAt": "2026-12-09",
      "collectedAt": "2026-12-09T16:04:44+09:00"
    },
    {
      "title": "Uber Stock Looks Cheap. One Wall Street Firm Still Hit the Brakes.",
      "press": "Barron's",
      "url": "https://news.google.com/rss/articles/CBMijAFBVV95cUxNQmk5ZHljTGZPM1RpZ3lPRkZINThRbFNpYTdOTnhubWY2YVVrdHdDZDF4UzlfSjBGbzVrTWdhNzVBZEZ3M2RkVWs2OVpzSXZwYUQ4UThuMlNlNGM0cllid1FiZllyLVAtVGtneVQyYUNvMnVnemlVVlFKcWxFVWYtbFdGVHJFdFNsVURScg?oc=5",
      "publishedAt": "2026-12-09",
      "collectedAt": "2026-12-09T16:04:44+09:00"
    }
  ]
};
