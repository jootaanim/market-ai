// 시황 현황판 숫자 파일 (GitHub Actions가 5분마다 자동 생성)
// - 시세: CNBC 시세 데이터(지연 시세일 수 있음), 뉴스: Google 뉴스 RSS
// - 가져오지 못한 지표는 이전 값을 그대로 두며, 그 값의 asOf·collectedAt이 함께 남는다.
window.MARKET_DATA = {
  "generatedAt": "2026-12-09T10:31:20+09:00",
  "metrics": [
    {
      "id": "kospi",
      "group": "주식",
      "name": "코스피",
      "unit": "pt",
      "value": 5266.32,
      "change": -62.09,
      "changePct": -1.17,
      "open": 5241.31,
      "high": 5309.76,
      "low": 5227.81,
      "asOf": "2026-12-09 10:11 장중 (한국 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "collectedAt": "2026-12-09T10:31:20+09:00",
      "note": ""
    },
    {
      "id": "kosdaq",
      "group": "주식",
      "name": "코스닥",
      "unit": "pt",
      "value": 723.37,
      "change": -6.16,
      "changePct": -0.84,
      "open": 721.78,
      "high": 726.43,
      "low": 715.51,
      "asOf": "2026-12-09 10:11 장중 (한국 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "collectedAt": "2026-12-09T10:31:20+09:00",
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
      "asOf": "2026-12-08 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "collectedAt": "2026-12-09T10:31:20+09:00",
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
      "asOf": "2026-12-08 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "collectedAt": "2026-12-09T10:31:20+09:00",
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
      "asOf": "2026-12-08 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "collectedAt": "2026-12-09T10:31:20+09:00",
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
      "asOf": "2026-12-08 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "collectedAt": "2026-12-09T10:31:20+09:00",
      "note": ""
    },
    {
      "id": "usdkrw",
      "group": "환율",
      "name": "원/달러 (USD)",
      "unit": "원",
      "value": 1319.31,
      "change": 1.01,
      "changePct": 0.08,
      "open": 1318.85,
      "high": 1325.5,
      "low": 1317.97,
      "asOf": "2026-12-08 20:31 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "collectedAt": "2026-12-09T10:31:20+09:00",
      "note": ""
    },
    {
      "id": "jpykrw",
      "group": "환율",
      "name": "원/엔 (100엔)",
      "unit": "원",
      "value": 820.01,
      "change": 0.02,
      "changePct": 0,
      "open": 820.33,
      "high": 823.94,
      "low": 819.85,
      "asOf": "2026-12-08 20:31 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "collectedAt": "2026-12-09T10:31:20+09:00",
      "note": ""
    },
    {
      "id": "eurkrw",
      "group": "환율",
      "name": "원/유로 (EUR)",
      "unit": "원",
      "value": 1432.9,
      "change": 0.83,
      "changePct": 0.06,
      "open": 1432.07,
      "high": 1439.36,
      "low": 1432.17,
      "asOf": "2026-12-08 20:31 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "collectedAt": "2026-12-09T10:31:20+09:00",
      "note": ""
    },
    {
      "id": "us10y",
      "group": "채권금리",
      "name": "미국 국채 10년",
      "unit": "%",
      "value": 5.01,
      "change": 0.002,
      "changePct": "확인 필요",
      "open": 5.014,
      "high": 5.018,
      "low": 5.006,
      "asOf": "2026-12-08 20:30 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "collectedAt": "2026-12-09T10:31:20+09:00",
      "note": "금리는 등락률 미사용"
    },
    {
      "id": "kr3y",
      "group": "채권금리",
      "name": "한국 국고채 3년",
      "unit": "%",
      "value": 3.685,
      "change": 0.002,
      "changePct": "확인 필요",
      "open": 3.685,
      "high": 3.696,
      "low": 3.679,
      "asOf": "2026-12-09 10:31 시세 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "collectedAt": "2026-12-09T10:31:20+09:00",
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
      "collectedAt": "2026-12-09T10:31:20+09:00",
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
      "asOf": "2026-12-06 일별 금리 (한국은행)",
      "source": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "ohlcSource": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "collectedAt": "2026-12-09T10:31:20+09:00",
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
      "collectedAt": "2026-12-09T10:31:20+09:00",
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
      "value": 3780.7,
      "change": -16.4,
      "changePct": -0.43,
      "open": 3784.1,
      "high": 3796.1,
      "low": 3767.7,
      "asOf": "2026-12-08 20:21 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "collectedAt": "2026-12-09T10:31:20+09:00",
      "note": ""
    },
    {
      "id": "silver",
      "group": "원자재",
      "name": "은",
      "unit": "달러/oz",
      "value": 44.72,
      "change": -0.64,
      "changePct": -1.4,
      "open": 45.26,
      "high": 45.38,
      "low": 44.39,
      "asOf": "2026-12-08 20:21 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "collectedAt": "2026-12-09T10:31:20+09:00",
      "note": ""
    },
    {
      "id": "wti",
      "group": "원자재",
      "name": "WTI 유가",
      "unit": "달러/배럴",
      "value": 82.14,
      "change": -0.15,
      "changePct": -0.18,
      "open": 82.27,
      "high": 82.28,
      "low": 81.98,
      "asOf": "2026-12-08 20:21 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "collectedAt": "2026-12-09T10:31:20+09:00",
      "note": ""
    },
    {
      "id": "btc",
      "group": "암호화폐",
      "name": "비트코인",
      "unit": "달러",
      "value": 47334,
      "change": -333.36,
      "changePct": -0.7,
      "open": 47660.87,
      "high": 48120.39,
      "low": 46164.5,
      "asOf": "2026-12-08 20:31 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "collectedAt": "2026-12-09T10:31:20+09:00",
      "note": ""
    },
    {
      "id": "eth",
      "group": "암호화폐",
      "name": "이더리움",
      "unit": "달러",
      "value": 1423.54,
      "change": -32.88,
      "changePct": -2.26,
      "open": 1456.34,
      "high": 1464.7,
      "low": 1406.09,
      "asOf": "2026-12-08 20:31 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "collectedAt": "2026-12-09T10:31:20+09:00",
      "note": ""
    },
    {
      "id": "bnb",
      "group": "암호화폐",
      "name": "BNB",
      "unit": "달러",
      "value": 445.09,
      "change": -0.33,
      "changePct": -0.07,
      "open": 445.42,
      "high": 454.88,
      "low": 436.75,
      "asOf": "2026-12-09 10:31 시세 (한국 시간, 24시간 기준)",
      "source": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "ohlcSource": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "collectedAt": "2026-12-09T10:31:20+09:00",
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
      "open": 350.63,
      "high": 354.7,
      "low": 348.16,
      "asOf": "2026-12-08 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "collectedAt": "2026-12-09T10:31:20+09:00",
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
      "open": 461.89,
      "high": 477.83,
      "low": 460.69,
      "asOf": "2026-12-08 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "collectedAt": "2026-12-09T10:31:20+09:00",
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
      "open": 289.62,
      "high": 290.39,
      "low": 283.87,
      "asOf": "2026-12-08 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "collectedAt": "2026-12-09T10:31:20+09:00",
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
      "open": 130.77,
      "high": 132.93,
      "low": 128.75,
      "asOf": "2026-12-08 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "collectedAt": "2026-12-09T10:31:20+09:00",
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
      "open": 256.85,
      "high": 261.56,
      "low": 255.66,
      "asOf": "2026-12-08 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "collectedAt": "2026-12-09T10:31:20+09:00",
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
      "open": 659.97,
      "high": 669.3,
      "low": 655.2,
      "asOf": "2026-12-08 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "collectedAt": "2026-12-09T10:31:20+09:00",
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
      "open": 311.91,
      "high": 315.1,
      "low": 305.55,
      "asOf": "2026-12-08 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "collectedAt": "2026-12-09T10:31:20+09:00",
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
      "open": 360.03,
      "high": 366.54,
      "low": 351.93,
      "asOf": "2026-12-08 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "collectedAt": "2026-12-09T10:31:20+09:00",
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
      "open": 1429.95,
      "high": 1451.26,
      "low": 1421.76,
      "asOf": "2026-12-08 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "collectedAt": "2026-12-09T10:31:20+09:00",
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
      "open": 576.5,
      "high": 578.5,
      "low": 573.8,
      "asOf": "2026-12-08 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "collectedAt": "2026-12-09T10:31:20+09:00",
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
      "low": 181300,
      "decimals": 0,
      "asOf": "2026-12-09 10:31 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "collectedAt": "2026-12-09T10:31:20+09:00",
      "note": "",
      "marketCap": "1,065조 7,766억원"
    },
    {
      "id": "kr-000660",
      "group": "한국 시총 TOP 10",
      "name": "2. SK하이닉스",
      "unit": "원",
      "value": 1236000,
      "change": -34000,
      "changePct": -2.68,
      "open": 1257000,
      "high": 1260000,
      "low": 1232000,
      "decimals": 0,
      "asOf": "2026-12-09 10:31 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "collectedAt": "2026-12-09T10:31:20+09:00",
      "note": "",
      "marketCap": "873조 6,037억원"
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
      "low": 733000,
      "decimals": 0,
      "asOf": "2026-12-09 10:31 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "collectedAt": "2026-12-09T10:31:20+09:00",
      "note": "",
      "marketCap": "96조 9,641억원"
    },
    {
      "id": "kr-373220",
      "group": "한국 시총 TOP 10",
      "name": "4. LG에너지솔루션",
      "unit": "원",
      "value": 338000,
      "change": 12000,
      "changePct": 3.68,
      "open": 324500,
      "high": 338000,
      "low": 318000,
      "decimals": 0,
      "asOf": "2026-12-09 10:31 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "collectedAt": "2026-12-09T10:31:20+09:00",
      "note": "",
      "marketCap": "79조 920억원"
    },
    {
      "id": "kr-009150",
      "group": "한국 시총 TOP 10",
      "name": "5. 삼성전기",
      "unit": "원",
      "value": 957000,
      "change": -11000,
      "changePct": -1.14,
      "open": 968000,
      "high": 974000,
      "low": 930000,
      "decimals": 0,
      "asOf": "2026-12-09 10:31 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "collectedAt": "2026-12-09T10:31:20+09:00",
      "note": "",
      "marketCap": "71조 4,819억원"
    },
    {
      "id": "kr-207940",
      "group": "한국 시총 TOP 10",
      "name": "6. 삼성바이오로직스",
      "unit": "원",
      "value": 1392000,
      "change": 28000,
      "changePct": 2.05,
      "open": 1364000,
      "high": 1400000,
      "low": 1340000,
      "decimals": 0,
      "asOf": "2026-12-09 10:31 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "collectedAt": "2026-12-09T10:31:20+09:00",
      "note": "",
      "marketCap": "67조 5,968억원"
    },
    {
      "id": "kr-005380",
      "group": "한국 시총 TOP 10",
      "name": "7. 현대차",
      "unit": "원",
      "value": 274500,
      "change": 4000,
      "changePct": 1.48,
      "open": 269500,
      "high": 283000,
      "low": 265500,
      "decimals": 0,
      "asOf": "2026-12-09 10:31 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "collectedAt": "2026-12-09T10:31:20+09:00",
      "note": "",
      "marketCap": "55조 8,516억원"
    },
    {
      "id": "kr-032830",
      "group": "한국 시총 TOP 10",
      "name": "8. 삼성생명",
      "unit": "원",
      "value": 277000,
      "change": 1000,
      "changePct": 0.36,
      "open": 276000,
      "high": 285500,
      "low": 272500,
      "decimals": 0,
      "asOf": "2026-12-09 10:31 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "collectedAt": "2026-12-09T10:31:20+09:00",
      "note": "",
      "marketCap": "55조 4,000억원"
    },
    {
      "id": "kr-105560",
      "group": "한국 시총 TOP 10",
      "name": "9. KB금융",
      "unit": "원",
      "value": 152500,
      "change": -2200,
      "changePct": -1.42,
      "open": 154700,
      "high": 155800,
      "low": 152100,
      "decimals": 0,
      "asOf": "2026-12-09 10:31 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "collectedAt": "2026-12-09T10:31:20+09:00",
      "note": "",
      "marketCap": "54조 899억원"
    },
    {
      "id": "kr-068270",
      "group": "한국 시총 TOP 10",
      "name": "10. 셀트리온",
      "unit": "원",
      "value": 220000,
      "change": 500,
      "changePct": 0.23,
      "open": 219000,
      "high": 221000,
      "low": 216000,
      "decimals": 0,
      "asOf": "2026-12-09 10:31 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/068270"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/068270"
      },
      "collectedAt": "2026-12-09T10:31:20+09:00",
      "note": "",
      "marketCap": "51조 684억원"
    }
  ],
  "news": [
    {
      "title": "원·달러 환율, 연말 1200원대 진입 가능성도",
      "press": "헬스케어N",
      "url": "https://news.google.com/rss/articles/CBMidEFVX3lxTE1UcDFhdDJvNENZM3JscE1QTlNta3ZxcmNRdFdLX0ZxRUxiRjJ6b0RMbTJnT0xtci1zWHJQdmhkY3JlMFUyeVM5cUszdzVfNE9JNVlvMHE2S2tjWjZlOTJ6VzFTdEd1M0NFU196bHpGODFMYk1R?oc=5",
      "publishedAt": "2026-12-09",
      "collectedAt": "2026-12-09T10:31:20+09:00"
    },
    {
      "title": "[뉴욕 증시] 美 금리 결정 앞두고 보안·기술株 강세 … 3대 지수 상승 마감",
      "press": "한양경제",
      "url": "https://news.google.com/rss/articles/CBMickFVX3lxTFBwUnpoNEJUdW10eHVYTVZQOG9WQVpkSnNZUjhZNExRSG5KeE92OVh5TjA0ckNJOE9iR194aXdTRG1FaTRFNWlDQm5aa0xkSTFQZVRSandsNko3WDBhN0VYYUJBS2lMRmtEcGNaeUY5Vl9lUQ?oc=5",
      "publishedAt": "2026-12-09",
      "collectedAt": "2026-12-09T10:31:20+09:00"
    },
    {
      "title": "[개장시황] 코스피, 87.10포인트(-1.63%) 내린 5241.31 출발",
      "press": "라이센스뉴스",
      "url": "https://news.google.com/rss/articles/CBMia0FVX3lxTE9QcFNsVVQ0d2pFS3VPV21IUjBpbW1qVE1GNGJnb0RVNTNnUGtqcHllYzhONDV5RlRHUGZLZDVlQ3BBemN5dDcyWnR0c1VEUmZzN3R2a3dSQUxqVHNEOEQ1cnh6SFMyR0x4V0Nj?oc=5",
      "publishedAt": "2026-12-09",
      "collectedAt": "2026-12-09T10:31:20+09:00"
    },
    {
      "title": "뉴욕증시, 기술주 강세에 일제히 상승 마감...연말 강세 지속될까",
      "press": "메디컬투데이",
      "url": "https://news.google.com/rss/articles/CBMibEFVX3lxTFBoQkc2dXphaG9VWkJkcVJpTkZjUGlGdE5NOW90UmNGQlRDVGtDWEJjdXhKVjlmZ0FFb1JUeWFRUGJUQUExQkdfcjV0TTVCZ2I2Z2RuSTlPSDhWUXdnb2V4NW91OFVQU1dKUmxUSg?oc=5",
      "publishedAt": "2026-12-09",
      "collectedAt": "2026-12-09T10:31:20+09:00"
    },
    {
      "title": "뉴욕증시, 기술주 반등에 상승...AI 소프트웨어·보안주 상승",
      "press": "SBS Biz",
      "url": "https://news.google.com/rss/articles/CBMiU0FVX3lxTFB3N1U5cjZUMHBJQjRYbUh2N195X0dHMWctMUFXS3NXTTF4ZFE2MFhvdWZKVHA5dG54T0JqMzcwc3dIbmN3aE5ocV9UdkZrRXVmczBB0gFYQVVfeXFMUE5uVUNiT24xWExRb3Q5UVJFd1lPZm5LeTI5VDRWbldITDBleVIzZXo0X2ZLMXlIMlN1Q3NvcGlzY0ZhM3pFWGNHa1ZhTndZd1AxQmtDTEpBbg?oc=5",
      "publishedAt": "2026-12-09",
      "collectedAt": "2026-12-09T10:31:20+09:00"
    },
    {
      "title": "[모닝 경제 브리핑] 뉴욕 증시, FOMC 경계감 속 SW·빅테크 강세로 상승 마감… 반도체는 중국 규제 리스크에 '주춤'",
      "press": "프리진경제",
      "url": "https://news.google.com/rss/articles/CBMibEFVX3lxTE1aclFHa1FFRGh1R21tdlZTNjFidlE5QlBVRGxmRUljQUJNNkFsZk9uSWFMZWExc0VhU19Kd21adUtpbEw5N3pKSHJMUURzQnRMYkFfWXFmZ2NxUERwcWtuZGRkYUFmWmFxMlhrcQ?oc=5",
      "publishedAt": "2026-12-09",
      "collectedAt": "2026-12-09T10:31:20+09:00"
    },
    {
      "title": "[3분증시] 뉴욕증시, 기술주 강세에 사흘만에 반등 마감",
      "press": "연합뉴스 한민족센터",
      "url": "https://news.google.com/rss/articles/CBMidEFVX3lxTE5EUzJnb1ZWa0hlcXNmbmZDcmU1S0ltQndHbElZc3dpVnZiSEt6a3Y0UUF2OXZmQjA3eHRJdnVSM0tyRTAzaGtIV09ZR3JTVUFTeFlNcGVRdGxhRGs1NHJRVDJZNUZ4M2x5VHplMTVxMUdFTFps?oc=5",
      "publishedAt": "2026-12-09",
      "collectedAt": "2026-12-09T10:31:20+09:00"
    },
    {
      "title": "[오늘의 글로벌마켓] 뉴욕증시, FOMC 대기심리 속 AI 보안주 중심 상승",
      "press": "오피니언뉴스",
      "url": "https://news.google.com/rss/articles/CBMickFVX3lxTE9WNzg2OTlDdjl3SGdZWmdCOHkzemVwX0pLM2hBTXlKbW1aLWE3WnpuT3ZwSm5nanVhTXd6bjdJZkxUc3l6WnhyZGljOWxTbDFCNHRhemM5VzR5R3NVZjM5d3ZLcVV4YWdvYmdQQ01tYlB6Zw?oc=5",
      "publishedAt": "2026-12-09",
      "collectedAt": "2026-12-09T10:31:20+09:00"
    },
    {
      "title": "뉴욕증시, 기술주 반등에 3대 지수 상승…FOMC 주목",
      "press": "전남일보|진일보",
      "url": "https://news.google.com/rss/articles/CBMib0FVX3lxTE9FUVJrSFd4RHZMUjI0SGFza05wMW9iQ0dLdlBBcXBPaFNlVmdNekxPeHBHbW9PREZFRnVXckpKbWVUTlNaMlhaRXU2c09DbHNHSjY3LUdQd0RDQjB4VHdzX2h6NTJUby02SGxzVE8xYw?oc=5",
      "publishedAt": "2026-12-09",
      "collectedAt": "2026-12-09T10:31:20+09:00"
    },
    {
      "title": "뉴욕증시, 기술주 강세에 일제히 상승 마감...나스닥 0.8% 올라",
      "press": "조세일보",
      "url": "https://news.google.com/rss/articles/CBMiX0FVX3lxTE9yYktoTkVOUlpySlVuN3RKMjdBX3A5Ny1IRlZybnhkeEExb0U4TFQtbjM3NUNiZzdSbkVTcFlMXzBSZmw4VnU3Y3RtOU40NHZIa25kUjk3Y0NISDlBbG93?oc=5",
      "publishedAt": "2026-12-09",
      "collectedAt": "2026-12-09T10:31:20+09:00"
    },
    {
      "title": "원·달러 환율, 美 FOMC 경계감에 5.8원 오른 1,320.2원 주간 거래 마감",
      "press": "뉴스21 통신",
      "url": "https://news.google.com/rss/articles/CBMiVkFVX3lxTE9CVXNxTmdqUV80aUMwRm1mOGdHdWpTWFB2d1RfN0hfS2JiVFpSdEdEN2hKNnRzVU9EV0JJSXdKUWhucUh3blR3cGI0NHF0djZJdkkwbkFR?oc=5",
      "publishedAt": "2026-12-08",
      "collectedAt": "2026-12-09T10:31:20+09:00"
    },
    {
      "title": "'美 FOMC 경계감' 원·달러 환율, 5.8원 오른 1320.2원...외인 코스피 1조 순매도",
      "press": "베타뉴스",
      "url": "https://news.google.com/rss/articles/CBMiZEFVX3lxTFA1blFuRnZuQXN4Z201SThFWGF4aUJvdUlzQTZnTFlTS2V3dGhYdHZNTFJBTHBQSGh0T2Z6bHduT0swZ3B1LWx0aGZyODgzYjBsa3FNZlVZMG9RNVBld1BZWUxXSDc?oc=5",
      "publishedAt": "2026-12-08",
      "collectedAt": "2026-12-09T10:31:20+09:00"
    },
    {
      "title": "Wall Street indexes advance as tech rebounds, investors await Fed decision",
      "press": "Reuters",
      "url": "https://news.google.com/rss/articles/CBMimwFBVV95cUxOX1FneVpBMk4tTDlmeVlqeWFZRkZfMFBlMnBmUFZlQkZ6cXFpQzRldDBweGVrWVlkYnF6UDA1bHJFbGdWSENkZTFyeDNrVFlqVUlfQXNYMmZwY0ZlVWtFNTYzWHpYUFo3Yy1BYkNJQ1ZpeVNXVVFuVTZXdEc3eWZ3WjV5X0xqRlZuM0FLMlNZMTZqSzVHRGFZR0Ywaw?oc=5",
      "publishedAt": "2026-12-09",
      "collectedAt": "2026-12-09T10:31:20+09:00"
    },
    {
      "title": "Chip Stocks Fall, Software Rises as Wall Street’s Three Major Indexes Close Higher",
      "press": "www.theconnectmoney.com",
      "url": "https://news.google.com/rss/articles/CBMiYEFVX3lxTE5OR1Y1NUFpUmh5ZW1iZWZ2QjlMM1pYVzJNOF9hcGRLUUcwWC1pd0pLSnlwbTlGY25hQ1Z6SWlKTm9lUjZEYkhHNVVvMGpCOXYzd3R5R21ZOExwb0xjWHZoRQ?oc=5",
      "publishedAt": "2026-12-09",
      "collectedAt": "2026-12-09T10:31:20+09:00"
    },
    {
      "title": "Uber Stock Looks Cheap. One Wall Street Firm Still Hit the Brakes.",
      "press": "Barron's",
      "url": "https://news.google.com/rss/articles/CBMijAFBVV95cUxNQmk5ZHljTGZPM1RpZ3lPRkZINThRbFNpYTdOTnhubWY2YVVrdHdDZDF4UzlfSjBGbzVrTWdhNzVBZEZ3M2RkVWs2OVpzSXZwYUQ4UThuMlNlNGM0cllid1FiZllyLVAtVGtneVQyYUNvMnVnemlVVlFKcWxFVWYtbFdGVHJFdFNsVURScg?oc=5",
      "publishedAt": "2026-12-09",
      "collectedAt": "2026-12-09T10:31:20+09:00"
    }
  ]
};
