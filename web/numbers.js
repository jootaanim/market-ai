// 시황 현황판 숫자 파일 (GitHub Actions가 5분마다 자동 생성)
// - 시세: CNBC 시세 데이터(지연 시세일 수 있음), 뉴스: Google 뉴스 RSS
// - 가져오지 못한 지표는 이전 값을 그대로 두며, 그 값의 asOf·collectedAt이 함께 남는다.
window.MARKET_DATA = {
  "generatedAt": "2026-12-09T09:43:23+09:00",
  "metrics": [
    {
      "id": "kospi",
      "group": "주식",
      "name": "코스피",
      "unit": "pt",
      "value": 5299.84,
      "change": -28.57,
      "changePct": -0.54,
      "open": 5241.31,
      "high": 5299.98,
      "low": 5227.81,
      "asOf": "2026-12-09 09:23 장중 (한국 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "collectedAt": "2026-12-09T09:43:23+09:00",
      "note": ""
    },
    {
      "id": "kosdaq",
      "group": "주식",
      "name": "코스닥",
      "unit": "pt",
      "value": 719.96,
      "change": -9.57,
      "changePct": -1.31,
      "open": 721.78,
      "high": 721.78,
      "low": 715.51,
      "asOf": "2026-12-09 09:23 장중 (한국 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "collectedAt": "2026-12-09T09:43:23+09:00",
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
      "collectedAt": "2026-12-09T09:43:23+09:00",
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
      "collectedAt": "2026-12-09T09:43:23+09:00",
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
      "collectedAt": "2026-12-09T09:43:23+09:00",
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
      "collectedAt": "2026-12-09T09:43:23+09:00",
      "note": ""
    },
    {
      "id": "usdkrw",
      "group": "환율",
      "name": "원/달러 (USD)",
      "unit": "원",
      "value": 1324.6,
      "change": 6.3,
      "changePct": 0.48,
      "open": 1318.85,
      "high": 1325.5,
      "low": 1317.97,
      "asOf": "2026-12-08 19:43 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "collectedAt": "2026-12-09T09:43:23+09:00",
      "note": ""
    },
    {
      "id": "jpykrw",
      "group": "환율",
      "name": "원/엔 (100엔)",
      "unit": "원",
      "value": 823.24,
      "change": 3.25,
      "changePct": 0.4,
      "open": 820.33,
      "high": 823.94,
      "low": 819.95,
      "asOf": "2026-12-08 19:43 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "collectedAt": "2026-12-09T09:43:23+09:00",
      "note": ""
    },
    {
      "id": "eurkrw",
      "group": "환율",
      "name": "원/유로 (EUR)",
      "unit": "원",
      "value": 1438.25,
      "change": 6.18,
      "changePct": 0.43,
      "open": 1432.07,
      "high": 1439.36,
      "low": 1432.17,
      "asOf": "2026-12-08 19:43 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "collectedAt": "2026-12-09T09:43:23+09:00",
      "note": ""
    },
    {
      "id": "us10y",
      "group": "채권금리",
      "name": "미국 국채 10년",
      "unit": "%",
      "value": 5.008,
      "change": "확인 필요",
      "changePct": "확인 필요",
      "open": 5.014,
      "high": 5.018,
      "low": 5.006,
      "asOf": "2026-12-08 19:43 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "collectedAt": "2026-12-09T09:43:23+09:00",
      "note": "금리는 등락률 미사용"
    },
    {
      "id": "kr3y",
      "group": "채권금리",
      "name": "한국 국고채 3년",
      "unit": "%",
      "value": 3.696,
      "change": 0.013,
      "changePct": "확인 필요",
      "open": 3.685,
      "high": 3.696,
      "low": 3.681,
      "asOf": "2026-12-09 09:43 시세 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "collectedAt": "2026-12-09T09:43:23+09:00",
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
      "collectedAt": "2026-12-09T09:43:23+09:00",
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
      "collectedAt": "2026-12-09T09:43:23+09:00",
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
      "collectedAt": "2026-12-09T09:43:23+09:00",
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
      "value": 3791.8,
      "change": -5.3,
      "changePct": -0.14,
      "open": 3784.1,
      "high": 3793.9,
      "low": 3774.2,
      "asOf": "2026-12-08 19:33 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "collectedAt": "2026-12-09T09:43:23+09:00",
      "note": ""
    },
    {
      "id": "silver",
      "group": "원자재",
      "name": "은",
      "unit": "달러/oz",
      "value": 45.25,
      "change": -0.1,
      "changePct": -0.22,
      "open": 45.26,
      "high": 45.34,
      "low": 44.91,
      "asOf": "2026-12-08 19:33 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "collectedAt": "2026-12-09T09:43:23+09:00",
      "note": ""
    },
    {
      "id": "wti",
      "group": "원자재",
      "name": "WTI 유가",
      "unit": "달러/배럴",
      "value": 82.09,
      "change": -0.2,
      "changePct": -0.24,
      "open": 82.27,
      "high": 82.28,
      "low": 82.08,
      "asOf": "2026-12-08 19:33 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "collectedAt": "2026-12-09T09:43:23+09:00",
      "note": ""
    },
    {
      "id": "btc",
      "group": "암호화폐",
      "name": "비트코인",
      "unit": "달러",
      "value": 47501,
      "change": -166.36,
      "changePct": -0.35,
      "open": 47660.87,
      "high": 48120.39,
      "low": 46164.5,
      "asOf": "2026-12-08 19:43 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "collectedAt": "2026-12-09T09:43:23+09:00",
      "note": ""
    },
    {
      "id": "eth",
      "group": "암호화폐",
      "name": "이더리움",
      "unit": "달러",
      "value": 1434.05,
      "change": -22.37,
      "changePct": -1.54,
      "open": 1456.34,
      "high": 1464.7,
      "low": 1406.09,
      "asOf": "2026-12-08 19:43 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "collectedAt": "2026-12-09T09:43:23+09:00",
      "note": ""
    },
    {
      "id": "bnb",
      "group": "암호화폐",
      "name": "BNB",
      "unit": "달러",
      "value": 448.04,
      "change": -0.6,
      "changePct": -0.13,
      "open": 448.64,
      "high": 454.88,
      "low": 436.75,
      "asOf": "2026-12-09 09:43 시세 (한국 시간, 24시간 기준)",
      "source": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "ohlcSource": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "collectedAt": "2026-12-09T09:43:23+09:00",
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
      "collectedAt": "2026-12-09T09:43:23+09:00",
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
      "collectedAt": "2026-12-09T09:43:23+09:00",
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
      "collectedAt": "2026-12-09T09:43:23+09:00",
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
      "collectedAt": "2026-12-09T09:43:23+09:00",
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
      "collectedAt": "2026-12-09T09:43:23+09:00",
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
      "collectedAt": "2026-12-09T09:43:23+09:00",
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
      "collectedAt": "2026-12-09T09:43:23+09:00",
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
      "collectedAt": "2026-12-09T09:43:23+09:00",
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
      "collectedAt": "2026-12-09T09:43:23+09:00",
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
      "collectedAt": "2026-12-09T09:43:23+09:00",
      "note": "",
      "marketCap": "1.25조 달러"
    },
    {
      "id": "kr-005930",
      "group": "한국 시총 TOP 10",
      "name": "1. 삼성전자",
      "unit": "원",
      "value": 183500,
      "change": -3500,
      "changePct": -1.87,
      "open": 185400,
      "high": 186300,
      "low": 181300,
      "decimals": 0,
      "asOf": "2026-12-09 09:43 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "collectedAt": "2026-12-09T09:43:23+09:00",
      "note": "",
      "marketCap": "1,072조 7,921억원"
    },
    {
      "id": "kr-000660",
      "group": "한국 시총 TOP 10",
      "name": "2. SK하이닉스",
      "unit": "원",
      "value": 1250000,
      "change": -20000,
      "changePct": -1.57,
      "open": 1257000,
      "high": 1260000,
      "low": 1232000,
      "decimals": 0,
      "asOf": "2026-12-09 09:43 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "collectedAt": "2026-12-09T09:43:23+09:00",
      "note": "",
      "marketCap": "883조 4,989억원"
    },
    {
      "id": "kr-402340",
      "group": "한국 시총 TOP 10",
      "name": "3. SK스퀘어",
      "unit": "원",
      "value": 750000,
      "change": -20000,
      "changePct": -2.6,
      "open": 770000,
      "high": 770000,
      "low": 734000,
      "decimals": 0,
      "asOf": "2026-12-09 09:43 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "collectedAt": "2026-12-09T09:43:23+09:00",
      "note": "",
      "marketCap": "98조 9,430억원"
    },
    {
      "id": "kr-373220",
      "group": "한국 시총 TOP 10",
      "name": "4. LG에너지솔루션",
      "unit": "원",
      "value": 329000,
      "change": 3000,
      "changePct": 0.92,
      "open": 324500,
      "high": 331000,
      "low": 318000,
      "decimals": 0,
      "asOf": "2026-12-09 09:43 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "collectedAt": "2026-12-09T09:43:23+09:00",
      "note": "",
      "marketCap": "76조 9,860억원"
    },
    {
      "id": "kr-009150",
      "group": "한국 시총 TOP 10",
      "name": "5. 삼성전기",
      "unit": "원",
      "value": 966000,
      "change": -2000,
      "changePct": -0.21,
      "open": 968000,
      "high": 969000,
      "low": 930000,
      "decimals": 0,
      "asOf": "2026-12-09 09:43 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "collectedAt": "2026-12-09T09:43:23+09:00",
      "note": "",
      "marketCap": "72조 1,541억원"
    },
    {
      "id": "kr-207940",
      "group": "한국 시총 TOP 10",
      "name": "6. 삼성바이오로직스",
      "unit": "원",
      "value": 1383000,
      "change": 19000,
      "changePct": 1.39,
      "open": 1364000,
      "high": 1393000,
      "low": 1340000,
      "decimals": 0,
      "asOf": "2026-12-09 09:43 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "collectedAt": "2026-12-09T09:43:23+09:00",
      "note": "",
      "marketCap": "67조 1,598억원"
    },
    {
      "id": "kr-005380",
      "group": "한국 시총 TOP 10",
      "name": "7. 현대차",
      "unit": "원",
      "value": 278000,
      "change": 7500,
      "changePct": 2.77,
      "open": 269500,
      "high": 283000,
      "low": 265500,
      "decimals": 0,
      "asOf": "2026-12-09 09:43 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "collectedAt": "2026-12-09T09:43:23+09:00",
      "note": "",
      "marketCap": "56조 5,637억원"
    },
    {
      "id": "kr-032830",
      "group": "한국 시총 TOP 10",
      "name": "8. 삼성생명",
      "unit": "원",
      "value": 281500,
      "change": 5500,
      "changePct": 1.99,
      "open": 276000,
      "high": 285500,
      "low": 272500,
      "decimals": 0,
      "asOf": "2026-12-09 09:43 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "collectedAt": "2026-12-09T09:43:23+09:00",
      "note": "",
      "marketCap": "56조 3,000억원"
    },
    {
      "id": "kr-105560",
      "group": "한국 시총 TOP 10",
      "name": "9. KB금융",
      "unit": "원",
      "value": 155000,
      "change": 300,
      "changePct": 0.19,
      "open": 154700,
      "high": 155800,
      "low": 152600,
      "decimals": 0,
      "asOf": "2026-12-09 09:43 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "collectedAt": "2026-12-09T09:43:23+09:00",
      "note": "",
      "marketCap": "54조 9,766억원"
    },
    {
      "id": "kr-068270",
      "group": "한국 시총 TOP 10",
      "name": "10. 셀트리온",
      "unit": "원",
      "value": 219000,
      "change": -500,
      "changePct": -0.23,
      "open": 219000,
      "high": 220500,
      "low": 216000,
      "decimals": 0,
      "asOf": "2026-12-09 09:43 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/068270"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/068270"
      },
      "collectedAt": "2026-12-09T09:43:23+09:00",
      "note": "",
      "marketCap": "50조 8,363억원"
    }
  ],
  "news": [
    {
      "title": "[개장시황] 코스피, 87.10포인트(-1.63%) 내린 5241.31 출발",
      "press": "라이센스뉴스",
      "url": "https://news.google.com/rss/articles/CBMia0FVX3lxTE9QcFNsVVQ0d2pFS3VPV21IUjBpbW1qVE1GNGJnb0RVNTNnUGtqcHllYzhONDV5RlRHUGZLZDVlQ3BBemN5dDcyWnR0c1VEUmZzN3R2a3dSQUxqVHNEOEQ1cnh6SFMyR0x4V0Nj?oc=5",
      "publishedAt": "2026-12-09",
      "collectedAt": "2026-12-09T09:43:23+09:00"
    },
    {
      "title": "[뉴욕증시]금리 인상 전망 속 소프트웨어株 강세에 상승 마감",
      "press": "아시아경제",
      "url": "https://news.google.com/rss/articles/CBMiYEFVX3lxTE9JYlZrZjBSTWxENTlzcVpQWHdRWkNUdC1GX3hQUVZJWFBoWHRyVndBTVRPN1BMN2dOVU9xdUhLQmN3cWdhNDBqdy1hUjByWjBIR0hBRG0xalA1eDAwcVNDMw?oc=5",
      "publishedAt": "2026-12-09",
      "collectedAt": "2026-12-09T09:43:23+09:00"
    },
    {
      "title": "[3분증시] 뉴욕증시, 기술주 강세에 사흘만에 반등 마감",
      "press": "연합뉴스 한민족센터",
      "url": "https://news.google.com/rss/articles/CBMidEFVX3lxTE5EUzJnb1ZWa0hlcXNmbmZDcmU1S0ltQndHbElZc3dpVnZiSEt6a3Y0UUF2OXZmQjA3eHRJdnVSM0tyRTAzaGtIV09ZR3JTVUFTeFlNcGVRdGxhRGs1NHJRVDJZNUZ4M2x5VHplMTVxMUdFTFps?oc=5",
      "publishedAt": "2026-12-09",
      "collectedAt": "2026-12-09T09:43:23+09:00"
    },
    {
      "title": "[오늘의 글로벌마켓] 뉴욕증시, FOMC 대기심리 속 AI 보안주 중심 상승",
      "press": "오피니언뉴스",
      "url": "https://news.google.com/rss/articles/CBMickFVX3lxTE9WNzg2OTlDdjl3SGdZWmdCOHkzemVwX0pLM2hBTXlKbW1aLWE3WnpuT3ZwSm5nanVhTXd6bjdJZkxUc3l6WnhyZGljOWxTbDFCNHRhemM5VzR5R3NVZjM5d3ZLcVV4YWdvYmdQQ01tYlB6Zw?oc=5",
      "publishedAt": "2026-12-09",
      "collectedAt": "2026-12-09T09:43:23+09:00"
    },
    {
      "title": "뉴욕증시, 기술주 반등에 3대 지수 상승…FOMC 주목",
      "press": "전남일보|진일보",
      "url": "https://news.google.com/rss/articles/CBMib0FVX3lxTE9FUVJrSFd4RHZMUjI0SGFza05wMW9iQ0dLdlBBcXBPaFNlVmdNekxPeHBHbW9PREZFRnVXckpKbWVUTlNaMlhaRXU2c09DbHNHSjY3LUdQd0RDQjB4VHdzX2h6NTJUby02SGxzVE8xYw?oc=5",
      "publishedAt": "2026-12-09",
      "collectedAt": "2026-12-09T09:43:23+09:00"
    },
    {
      "title": "뉴욕증시, 기술주 강세에 일제히 상승 마감...나스닥 0.8% 올라",
      "press": "조세일보",
      "url": "https://news.google.com/rss/articles/CBMiX0FVX3lxTE9yYktoTkVOUlpySlVuN3RKMjdBX3A5Ny1IRlZybnhkeEExb0U4TFQtbjM3NUNiZzdSbkVTcFlMXzBSZmw4VnU3Y3RtOU40NHZIa25kUjk3Y0NISDlBbG93?oc=5",
      "publishedAt": "2026-12-09",
      "collectedAt": "2026-12-09T09:43:23+09:00"
    },
    {
      "title": "뉴욕증시, 반도체 지고 소프트웨어 뜨고…3대 지수 상승 마감",
      "press": "https://www.theconnectmoney.com/",
      "url": "https://news.google.com/rss/articles/CBMiYEFVX3lxTFB4U1hzV3d0QURrU1pyeWZhMlA0MDFVZTkwVF9OYzl6MFJOWExMLWs3NTBMdGxucWhmZnZFbExXcVpNWjEwQ09nQzZkREl1T0FUUUNtZkhBTGExeWdOYzI1TQ?oc=5",
      "publishedAt": "2026-12-09",
      "collectedAt": "2026-12-09T09:43:23+09:00"
    },
    {
      "title": "\"악재 또 터졌다\"...'합병 무산' 테슬라 10% 급락, 엔비디아도 6%↓[뉴욕마감]",
      "press": "머니투데이",
      "url": "https://news.google.com/rss/articles/CBMiaEFVX3lxTE0zeDR5V014cFBvR2NVdmIzMnpXNUk3S08wbmNDRkhSbGlGNWo1Y2lmeG52MmloMmNLR21wWkVLNVBtYWs5R1Q0ODlEQUZfbWVmRFBUT1BTb0VlZWFMMG52bzJKUGFoNnhk0gFuQVVfeXFMTVYwNHRMeXFWMzBCZGtYYkNDa3l6V0xPTzJudDNpcHItdHg3ZXZKaEM3Zm4yMkNYb0Y2Sy0wYjIybDlrc2hSTko5Um9OZ3RaNmd3UWx3TlNIQ0lVWnNuN1ZuM1RnU3BKaFR3OEgzM2c?oc=5",
      "publishedAt": "2026-12-09",
      "collectedAt": "2026-12-09T09:43:23+09:00"
    },
    {
      "title": "[뉴욕증시 마감] 美 금리 결정 앞두고 일제히 상승…소프트웨어주 강세",
      "press": "아주경제",
      "url": "https://news.google.com/rss/articles/CBMiWkFVX3lxTE5YUng3b1NUWVc5OGRHR2VZeUVVSVU4SU84MTRrakswNkNYQXU1T29QcENSZWdONE9NVEduVFNNWnExVHJpdU9JajRmS1V0Mzd6Z3BJT2s2aFQxZ9IBWEFVX3lxTFA1c2U0aHJXdWN5dVRNeTJFVG9BX0VDdll0OTBVMnJrQmRESmczZTE2V1l3TkcyOXAwU0kzNUx2WFhSMjlwN2pEcnd0Mjk4d2drVDAzNEV0UzU?oc=5",
      "publishedAt": "2026-12-09",
      "collectedAt": "2026-12-09T09:43:23+09:00"
    },
    {
      "title": "원·달러 환율, 美 FOMC 경계감에 5.8원 오른 1,320.2원 주간 거래 마감",
      "press": "뉴스21 통신",
      "url": "https://news.google.com/rss/articles/CBMiVkFVX3lxTE9CVXNxTmdqUV80aUMwRm1mOGdHdWpTWFB2d1RfN0hfS2JiVFpSdEdEN2hKNnRzVU9EV0JJSXdKUWhucUh3blR3cGI0NHF0djZJdkkwbkFR?oc=5",
      "publishedAt": "2026-12-08",
      "collectedAt": "2026-12-09T09:43:23+09:00"
    },
    {
      "title": "'美 FOMC 경계감' 원·달러 환율, 5.8원 오른 1320.2원...외인 코스피 1조 순매도",
      "press": "베타뉴스",
      "url": "https://news.google.com/rss/articles/CBMiZEFVX3lxTFA1blFuRnZuQXN4Z201SThFWGF4aUJvdUlzQTZnTFlTS2V3dGhYdHZNTFJBTHBQSGh0T2Z6bHduT0swZ3B1LWx0aGZyODgzYjBsa3FNZlVZMG9RNVBld1BZWUxXSDc?oc=5",
      "publishedAt": "2026-12-08",
      "collectedAt": "2026-12-09T09:43:23+09:00"
    },
    {
      "title": "[외환-마감] FOMC 경계·外人 달러선물 대규모 매수에 1,320원대…5.80원↑ |",
      "press": "연합인포맥스",
      "url": "https://news.google.com/rss/articles/CBMidEFVX3lxTE4xT2ZqbmxqVVBrZTNYcnN6Nkw5LXFPSHhMNjgzbWZGdnY1Tm1idDZ4dEQzeEhkam5UZXotZFpXUExoZ0hUd0Y5VU80dEhqSExtcVJDc2FENFBjR2dGeU5hSEVOczNCNjBpcFVGMGthZHdRTEoz?oc=5",
      "publishedAt": "2026-12-08",
      "collectedAt": "2026-12-09T09:43:23+09:00"
    },
    {
      "title": "Chip Stocks Fall, Software Rises as Wall Street’s Three Major Indexes Close Higher",
      "press": "www.theconnectmoney.com",
      "url": "https://news.google.com/rss/articles/CBMiYEFVX3lxTE5OR1Y1NUFpUmh5ZW1iZWZ2QjlMM1pYVzJNOF9hcGRLUUcwWC1pd0pLSnlwbTlGY25hQ1Z6SWlKTm9lUjZEYkhHNVVvMGpCOXYzd3R5R21ZOExwb0xjWHZoRQ?oc=5",
      "publishedAt": "2026-12-09",
      "collectedAt": "2026-12-09T09:43:23+09:00"
    },
    {
      "title": "Uber Stock Looks Cheap. One Wall Street Firm Still Hit the Brakes.",
      "press": "Barron's",
      "url": "https://news.google.com/rss/articles/CBMijAFBVV95cUxNQmk5ZHljTGZPM1RpZ3lPRkZINThRbFNpYTdOTnhubWY2YVVrdHdDZDF4UzlfSjBGbzVrTWdhNzVBZEZ3M2RkVWs2OVpzSXZwYUQ4UThuMlNlNGM0cllid1FiZllyLVAtVGtneVQyYUNvMnVnemlVVlFKcWxFVWYtbFdGVHJFdFNsVURScg?oc=5",
      "publishedAt": "2026-12-09",
      "collectedAt": "2026-12-09T09:43:23+09:00"
    },
    {
      "title": "Anthropic Has Jumped 20% Since Its First Close in November, Giving It a Market Value Near $905 Billion. Can ANT Stock Reach $150 by 2027?",
      "press": "24/7 Wall St.",
      "url": "https://news.google.com/rss/articles/CBMihgJBVV95cUxNR056MHZfdHhFbHJZQTdCeURVRzhvanJadFRkRXg3akdDakhFRlhyalZJQmtaN0REVHB2Y1dIWDZyR3VvbjJ4UDlVUDFMUU5sTU43bFRoOFlQYnVqLVZ1YTZXQ2xEYnRQRUpyeERZRWhqVTlNdWFtbzhxTDZHcURETnRsRzdzaTVzX1VVOGkyRUZNSnF5S1g4cnFzTWVGZHljMHBDVmpsUEpFY09IMmFBUWVMU0hnWUtxN3NiVE9NRUVYQnFEOW8yN0pYMG9BYXJ5VFU5eURyNUd2eWtXd2EwdUlQRUxIRFpzU2lBVzhxbm5iZ2xNRFFWOEhVdjczUUNPdmEwQkln?oc=5",
      "publishedAt": "2026-12-09",
      "collectedAt": "2026-12-09T09:43:23+09:00"
    }
  ]
};
