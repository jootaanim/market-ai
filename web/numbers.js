// 시황 현황판 숫자 파일 (GitHub Actions가 5분마다 자동 생성)
// - 시세: CNBC 시세 데이터(지연 시세일 수 있음), 뉴스: Google 뉴스 RSS
// - 가져오지 못한 지표는 이전 값을 그대로 두며, 그 값의 asOf·collectedAt이 함께 남는다.
window.MARKET_DATA = {
  "generatedAt": "2026-12-17T06:50:46+09:00",
  "metrics": [
    {
      "id": "kospi",
      "group": "주식",
      "name": "코스피",
      "unit": "pt",
      "value": 5039.69,
      "change": "확인 필요",
      "changePct": "확인 필요",
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-16 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "collectedAt": "2026-12-17T06:50:46+09:00",
      "note": ""
    },
    {
      "id": "kosdaq",
      "group": "주식",
      "name": "코스닥",
      "unit": "pt",
      "value": 732.52,
      "change": "확인 필요",
      "changePct": "확인 필요",
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-16 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "collectedAt": "2026-12-17T06:50:46+09:00",
      "note": ""
    },
    {
      "id": "sp500",
      "group": "주식",
      "name": "S&P 500",
      "unit": "pt",
      "value": 6974.08,
      "change": 80.62,
      "changePct": 1.17,
      "open": 6929.51,
      "high": 6993.77,
      "low": 6885.91,
      "asOf": "2026-12-16 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "collectedAt": "2026-12-17T06:50:46+09:00",
      "note": ""
    },
    {
      "id": "nasdaq",
      "group": "주식",
      "name": "나스닥 종합",
      "unit": "pt",
      "value": 23448.5,
      "change": 342.07,
      "changePct": 1.48,
      "open": 23349.53,
      "high": 23543.52,
      "low": 23045.12,
      "asOf": "2026-12-16 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "collectedAt": "2026-12-17T06:50:46+09:00",
      "note": ""
    },
    {
      "id": "dow",
      "group": "주식",
      "name": "다우 존스",
      "unit": "pt",
      "value": 47916.42,
      "change": 202.91,
      "changePct": 0.43,
      "open": 47767.64,
      "high": 48094.78,
      "low": 47513.97,
      "asOf": "2026-12-16 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "collectedAt": "2026-12-17T06:50:46+09:00",
      "note": ""
    },
    {
      "id": "ndx",
      "group": "주식",
      "name": "나스닥 100",
      "unit": "pt",
      "value": 26252.68,
      "change": 524.2,
      "changePct": 2.04,
      "open": 26119.1,
      "high": 26359.29,
      "low": 25786.48,
      "asOf": "2026-12-16 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "collectedAt": "2026-12-17T06:50:46+09:00",
      "note": ""
    },
    {
      "id": "usdkrw",
      "group": "환율",
      "name": "원/달러 (USD)",
      "unit": "원",
      "value": 1355.34,
      "change": 15.64,
      "changePct": 1.17,
      "open": 1339.14,
      "high": 1359.43,
      "low": 1339.29,
      "asOf": "2026-12-16 16:50 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "collectedAt": "2026-12-17T06:50:46+09:00",
      "note": ""
    },
    {
      "id": "jpykrw",
      "group": "환율",
      "name": "원/엔 (100엔)",
      "unit": "원",
      "value": 835.5,
      "change": 7.55,
      "changePct": 0.91,
      "open": 827.6,
      "high": 838.64,
      "low": 827.47,
      "asOf": "2026-12-16 16:50 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "collectedAt": "2026-12-17T06:50:46+09:00",
      "note": ""
    },
    {
      "id": "eurkrw",
      "group": "환율",
      "name": "원/유로 (EUR)",
      "unit": "원",
      "value": 1445.88,
      "change": 4.09,
      "changePct": 0.28,
      "open": 1441.52,
      "high": 1458.72,
      "low": 1441.46,
      "asOf": "2026-12-16 16:50 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "collectedAt": "2026-12-17T06:50:46+09:00",
      "note": ""
    },
    {
      "id": "us10y",
      "group": "채권금리",
      "name": "미국 국채 10년",
      "unit": "%",
      "value": 4.903,
      "change": 0.064,
      "changePct": "확인 필요",
      "open": 4.823,
      "high": 4.913,
      "low": 4.819,
      "asOf": "2026-12-16 16:50 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "collectedAt": "2026-12-17T06:50:46+09:00",
      "note": "금리는 등락률 미사용"
    },
    {
      "id": "kr3y",
      "group": "채권금리",
      "name": "한국 국고채 3년",
      "unit": "%",
      "value": 3.478,
      "change": -0.037,
      "changePct": "확인 필요",
      "open": 3.482,
      "high": 3.521,
      "low": 3.469,
      "asOf": "2026-12-16 15:58 시세 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "collectedAt": "2026-12-17T06:50:46+09:00",
      "note": "금리는 등락률 미사용"
    },
    {
      "id": "krcorp3y",
      "group": "채권금리",
      "name": "한국 회사채 3년 (AA-)",
      "unit": "%",
      "value": 4.171,
      "change": -0.047,
      "changePct": "확인 필요",
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-16 일별 금리 (한국은행)",
      "source": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "ohlcSource": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "collectedAt": "2026-12-17T06:50:46+09:00",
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
      "asOf": "2026-12-14 일별 금리 (한국은행)",
      "source": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "ohlcSource": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "collectedAt": "2026-12-17T06:50:46+09:00",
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
      "value": 4.125,
      "change": 0.25,
      "changePct": "확인 필요",
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-10 기준 (미 연준 공식)",
      "source": {
        "name": "미 연방준비제도 (Fed)",
        "url": "https://www.federalreserve.gov/monetarypolicy/openmarket.htm"
      },
      "ohlcSource": {
        "name": "미 연방준비제도 (Fed)",
        "url": "https://www.federalreserve.gov/monetarypolicy/openmarket.htm"
      },
      "collectedAt": "2026-12-17T06:50:46+09:00",
      "note": "연준(FOMC) 결정 시에만 변경 · 시가·고가·저가 없음 · 목표 범위 4.00~4.25% 중간값",
      "history": [
        {
          "value": 4.125,
          "ym": "2026-12"
        },
        {
          "value": 3.875,
          "ym": "2026-09"
        },
        {
          "value": 3.625,
          "ym": "2025-12"
        }
      ]
    },
    {
      "id": "gold",
      "group": "원자재",
      "name": "금",
      "unit": "달러/oz",
      "value": 3677.8,
      "change": -60.3,
      "changePct": -1.61,
      "open": 3725,
      "high": 3727.2,
      "low": 3632.7,
      "asOf": "2026-12-16 16:40 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "collectedAt": "2026-12-17T06:50:46+09:00",
      "note": ""
    },
    {
      "id": "silver",
      "group": "원자재",
      "name": "은",
      "unit": "달러/oz",
      "value": 42.56,
      "change": -0.77,
      "changePct": -1.77,
      "open": 42.98,
      "high": 43.02,
      "low": 41.54,
      "asOf": "2026-12-16 16:40 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "collectedAt": "2026-12-17T06:50:46+09:00",
      "note": ""
    },
    {
      "id": "wti",
      "group": "원자재",
      "name": "WTI 유가",
      "unit": "달러/배럴",
      "value": 78.71,
      "change": 2.63,
      "changePct": 3.46,
      "open": 76.1,
      "high": 78.92,
      "low": 75.81,
      "asOf": "2026-12-16 16:39 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "collectedAt": "2026-12-17T06:50:46+09:00",
      "note": ""
    },
    {
      "id": "btc",
      "group": "암호화폐",
      "name": "비트코인",
      "unit": "달러",
      "value": 43955.5,
      "change": -1395.75,
      "changePct": -3.08,
      "open": 45366.75,
      "high": 45399,
      "low": 42487,
      "asOf": "2026-12-16 16:50 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "collectedAt": "2026-12-17T06:50:46+09:00",
      "note": ""
    },
    {
      "id": "eth",
      "group": "암호화폐",
      "name": "이더리움",
      "unit": "달러",
      "value": 1348.88,
      "change": -52.97,
      "changePct": -3.78,
      "open": 1401.5,
      "high": 1412.6,
      "low": 1303.08,
      "asOf": "2026-12-16 16:50 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "collectedAt": "2026-12-17T06:50:46+09:00",
      "note": ""
    },
    {
      "id": "bnb",
      "group": "암호화폐",
      "name": "BNB",
      "unit": "달러",
      "value": 427.56,
      "change": -9.21,
      "changePct": -2.11,
      "open": 436.77,
      "high": 438.21,
      "low": 416.11,
      "asOf": "2026-12-17 06:50 시세 (한국 시간, 24시간 기준)",
      "source": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "ohlcSource": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "collectedAt": "2026-12-17T06:50:46+09:00",
      "note": "USDT 기준 시세"
    },
    {
      "id": "us-aapl",
      "group": "미국 시총 TOP 10",
      "name": "1. 애플 · AAPL",
      "unit": "달러",
      "value": 326.57,
      "change": -1.11,
      "changePct": -0.34,
      "open": 326.58,
      "high": 328.5,
      "low": 323.2,
      "asOf": "2026-12-16 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "collectedAt": "2026-12-17T06:50:46+09:00",
      "note": "",
      "marketCap": "4.75조 달러"
    },
    {
      "id": "us-googl",
      "group": "미국 시총 TOP 10",
      "name": "2. 알파벳 · GOOGL",
      "unit": "달러",
      "value": 266,
      "change": 3.43,
      "changePct": 1.31,
      "open": 263.29,
      "high": 266.76,
      "low": 259,
      "asOf": "2026-12-16 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "collectedAt": "2026-12-17T06:50:46+09:00",
      "note": "",
      "marketCap": "3.19조 달러"
    },
    {
      "id": "us-msft",
      "group": "미국 시총 TOP 10",
      "name": "3. 마이크로소프트 · MSFT",
      "unit": "달러",
      "value": 422.29,
      "change": 0.01,
      "changePct": 0,
      "open": 423.4,
      "high": 426.3,
      "low": 418.67,
      "asOf": "2026-12-16 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "collectedAt": "2026-12-17T06:50:46+09:00",
      "note": "",
      "marketCap": "3.14조 달러"
    },
    {
      "id": "us-nvda",
      "group": "미국 시총 TOP 10",
      "name": "4. 엔비디아 · NVDA",
      "unit": "달러",
      "value": 123.28,
      "change": 4.06,
      "changePct": 3.41,
      "open": 121.57,
      "high": 124.44,
      "low": 118.25,
      "asOf": "2026-12-16 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "collectedAt": "2026-12-17T06:50:46+09:00",
      "note": "",
      "marketCap": "2.96조 달러"
    },
    {
      "id": "us-amzn",
      "group": "미국 시총 TOP 10",
      "name": "5. 아마존 · AMZN",
      "unit": "달러",
      "value": 250.29,
      "change": -0.58,
      "changePct": -0.23,
      "open": 249.81,
      "high": 251.8,
      "low": 245.56,
      "asOf": "2026-12-16 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "collectedAt": "2026-12-17T06:50:46+09:00",
      "note": "",
      "marketCap": "2.71조 달러"
    },
    {
      "id": "us-meta",
      "group": "미국 시총 TOP 10",
      "name": "6. 메타 · META",
      "unit": "달러",
      "value": 677.91,
      "change": 20.19,
      "changePct": 3.07,
      "open": 668.9,
      "high": 681.31,
      "low": 661.55,
      "asOf": "2026-12-16 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "collectedAt": "2026-12-17T06:50:46+09:00",
      "note": "",
      "marketCap": "1.76조 달러"
    },
    {
      "id": "us-avgo",
      "group": "미국 시총 TOP 10",
      "name": "7. 브로드컴 · AVGO",
      "unit": "달러",
      "value": 360.68,
      "change": 10.73,
      "changePct": 3.07,
      "open": 362.94,
      "high": 368.52,
      "low": 352.07,
      "asOf": "2026-12-16 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "collectedAt": "2026-12-17T06:50:46+09:00",
      "note": "",
      "marketCap": "1.72조 달러"
    },
    {
      "id": "us-tsla",
      "group": "미국 시총 TOP 10",
      "name": "8. 테슬라 · TSLA",
      "unit": "달러",
      "value": 363.56,
      "change": -2.62,
      "changePct": -0.72,
      "open": 371.49,
      "high": 371.63,
      "low": 358.93,
      "asOf": "2026-12-16 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "collectedAt": "2026-12-17T06:50:46+09:00",
      "note": "",
      "marketCap": "1.44조 달러"
    },
    {
      "id": "us-lly",
      "group": "미국 시총 TOP 10",
      "name": "9. 일라이 릴리 · LLY",
      "unit": "달러",
      "value": 1331.11,
      "change": -16.37,
      "changePct": -1.21,
      "open": 1332.13,
      "high": 1341.06,
      "low": 1320,
      "asOf": "2026-12-16 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "collectedAt": "2026-12-17T06:50:46+09:00",
      "note": "",
      "marketCap": "1.25조 달러"
    },
    {
      "id": "us-brkb",
      "group": "미국 시총 TOP 10",
      "name": "10. 버크셔 해서웨이 · BRK.B",
      "unit": "달러",
      "value": 558.17,
      "change": 3.92,
      "changePct": 0.71,
      "open": 550,
      "high": 558.77,
      "low": 549.59,
      "asOf": "2026-12-16 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "collectedAt": "2026-12-17T06:50:46+09:00",
      "note": "",
      "marketCap": "1.21조 달러"
    },
    {
      "id": "kr-005930",
      "group": "한국 시총 TOP 10",
      "name": "1. 삼성전자",
      "unit": "원",
      "value": 174800,
      "change": 3100,
      "changePct": 1.81,
      "open": 170000,
      "high": 175100,
      "low": 166700,
      "decimals": 0,
      "asOf": "2026-12-16 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "collectedAt": "2026-12-17T06:50:46+09:00",
      "note": "",
      "marketCap": "1,021조 9,295억원"
    },
    {
      "id": "kr-000660",
      "group": "한국 시총 TOP 10",
      "name": "2. SK하이닉스",
      "unit": "원",
      "value": 1179000,
      "change": 24000,
      "changePct": 2.08,
      "open": 1137000,
      "high": 1199000,
      "low": 1101000,
      "decimals": 0,
      "asOf": "2026-12-16 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "collectedAt": "2026-12-17T06:50:46+09:00",
      "note": "",
      "marketCap": "833조 3,161억원"
    },
    {
      "id": "kr-402340",
      "group": "한국 시총 TOP 10",
      "name": "3. SK스퀘어",
      "unit": "원",
      "value": 706000,
      "change": 28000,
      "changePct": 4.13,
      "open": 661000,
      "high": 714000,
      "low": 643000,
      "decimals": 0,
      "asOf": "2026-12-16 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "collectedAt": "2026-12-17T06:50:46+09:00",
      "note": "",
      "marketCap": "93조 1,383억원"
    },
    {
      "id": "kr-373220",
      "group": "한국 시총 TOP 10",
      "name": "4. LG에너지솔루션",
      "unit": "원",
      "value": 357500,
      "change": 9000,
      "changePct": 2.58,
      "open": 346000,
      "high": 362500,
      "low": 339500,
      "decimals": 0,
      "asOf": "2026-12-16 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "collectedAt": "2026-12-17T06:50:46+09:00",
      "note": "",
      "marketCap": "83조 6,550억원"
    },
    {
      "id": "kr-009150",
      "group": "한국 시총 TOP 10",
      "name": "5. 삼성전기",
      "unit": "원",
      "value": 954000,
      "change": 45000,
      "changePct": 4.95,
      "open": 886000,
      "high": 960000,
      "low": 868000,
      "decimals": 0,
      "asOf": "2026-12-16 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "collectedAt": "2026-12-17T06:50:46+09:00",
      "note": "",
      "marketCap": "71조 2,578억원"
    },
    {
      "id": "kr-207940",
      "group": "한국 시총 TOP 10",
      "name": "6. 삼성바이오로직스",
      "unit": "원",
      "value": 1401000,
      "change": -24000,
      "changePct": -1.68,
      "open": 1413000,
      "high": 1422000,
      "low": 1366000,
      "decimals": 0,
      "asOf": "2026-12-16 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "collectedAt": "2026-12-17T06:50:46+09:00",
      "note": "",
      "marketCap": "68조 339억원"
    },
    {
      "id": "kr-005380",
      "group": "한국 시총 TOP 10",
      "name": "7. 현대차",
      "unit": "원",
      "value": 265500,
      "change": -3500,
      "changePct": -1.3,
      "open": 266000,
      "high": 268000,
      "low": 259000,
      "decimals": 0,
      "asOf": "2026-12-16 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "collectedAt": "2026-12-17T06:50:46+09:00",
      "note": "",
      "marketCap": "54조 204억원"
    },
    {
      "id": "kr-032830",
      "group": "한국 시총 TOP 10",
      "name": "8. 삼성생명",
      "unit": "원",
      "value": 247500,
      "change": 3500,
      "changePct": 1.43,
      "open": 240500,
      "high": 249000,
      "low": 233000,
      "decimals": 0,
      "asOf": "2026-12-16 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "collectedAt": "2026-12-17T06:50:46+09:00",
      "note": "",
      "marketCap": "49조 5,000억원"
    },
    {
      "id": "kr-068270",
      "group": "한국 시총 TOP 10",
      "name": "9. 셀트리온",
      "unit": "원",
      "value": 212000,
      "change": -3000,
      "changePct": -1.4,
      "open": 215000,
      "high": 215000,
      "low": 206000,
      "decimals": 0,
      "asOf": "2026-12-16 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/068270"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/068270"
      },
      "collectedAt": "2026-12-17T06:50:46+09:00",
      "note": "",
      "marketCap": "49조 2,114억원"
    },
    {
      "id": "kr-105560",
      "group": "한국 시총 TOP 10",
      "name": "10. KB금융",
      "unit": "원",
      "value": 136000,
      "change": 2000,
      "changePct": 1.49,
      "open": 134400,
      "high": 136800,
      "low": 128100,
      "decimals": 0,
      "asOf": "2026-12-16 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "collectedAt": "2026-12-17T06:50:46+09:00",
      "note": "",
      "marketCap": "48조 2,375억원"
    }
  ],
  "news": [
    {
      "title": "[속보] 뉴욕증시, AI 반도체주 강세에 반등⋯마이크론, 애플 계약 훈풍에 7.87%↑",
      "press": "데일리안",
      "url": "https://news.google.com/rss/articles/CBMigwJBVV95cUxOSnRuSThuR3RpZDN4U01yNzRQTHJJOGIyNHlqLWR6TzZOUHRoNlRWNXFacUN6M25NNkxVbmdyRDdKZWVVRlQyRlBmb2JuMDluRE1vazFDYmFaVXdUd0lfREREcFBTRFdseGJjYzRVQmphbE5FSXM3T2xELVJuWTlwanRXYkFYdkhsa1hRX18yNTM5S2h3T3NoUDh1c3J2NExDaEJfOV9teVRCelZtVUgyTEw0ZDVKa01KaFEteVN5dTBYVDhJdkVfeWJGVHJtNTUxY2tfcXJxMXNGaGtJTmpaOFYyNHhHaDFhLUktWndNSXRUUmpLZFJOYTNrRHRQUEpCOUFr?oc=5",
      "publishedAt": "2026-12-17",
      "collectedAt": "2026-12-17T06:46:47+09:00"
    },
    {
      "title": "업스타트 홀딩스 뉴욕 증시서 5% 넘게 반등 마감",
      "press": "재경일보",
      "url": "https://news.google.com/rss/articles/CBMiS0FVX3lxTE81WFFPbkY2UmtCQm91TlZweTlEbXVvNk5BUi1YNG1nc09UQm15WGRwOUw5NUJjenJYMG9lZXRvM29FeUduamlUeEh2WQ?oc=5",
      "publishedAt": "2026-12-17",
      "collectedAt": "2026-12-17T06:46:47+09:00"
    },
    {
      "title": "뉴욕증시, 美·中 반도체 훈풍에 상승 마감",
      "press": "Chosunbiz",
      "url": "https://news.google.com/rss/articles/CBMingFBVV95cUxQd0Ezck1OMjhKTm5STHlsZi16UVVqa2FMVjNvbnlYakFRTThyckVOWFA3bnRldE55Q3M3M2NGWXJWcndOd1ltX1dMZ3dVQkJyOTBSc2t6ZnVuWGpuVV9LQURtS1ZCQldPQ3Z3WEs3NVJGb0M4T2JYTUlTQ3F6TXctOXVIUGU5MkFTRXYxalNMaXBPWVNaVjhsT2FYTXR0d9IBsgFBVV95cUxPZnpialVyRTQxSTFpTUYwQktqdlctUE4yVGUtZ3E4TUtubXlMTmtqTEdVQWw1ZG1KdmxQeFY1UFE3QlE4ZU5vU2Z1LUdySjhpUEhoVFJubE5iSzRQSkpSMmxxckJQeUZXamtpcXBGMEl5RUVOY1Zkc3pGaER6X0FuWVR4bFJ0NnFwRjY2djU0OEZqT010dEJ6YkQ1VTd3WDI1d2xxY0pfdDd1bUVsOEhiVEJB?oc=5",
      "publishedAt": "2026-12-17",
      "collectedAt": "2026-12-17T06:46:47+09:00"
    },
    {
      "title": "모닝 숫자 12월 17일, 미국 반도체 6.0% 뛴 밤 원/달러는 1,356원을 넘겼습니다",
      "press": "네이버 프리미엄콘텐츠",
      "url": "https://news.google.com/rss/articles/CBMihwFBVV95cUxOVHF2dFhkRWY2bDhjVGlwZExMZ2haa3N1OF9Cd1RKUHpkbFlyeVpKdmp1bk43NlpHdXRENlNndWJnLTNGSHJnMjZHMm1pNy00ZE1jMzUyVGxtaUp0TkR5QktrTVJwM3Nuc1FCMXBJR0tzRGhUWDNHTE1jTy1GSEpTX2RURjNVS0k?oc=5",
      "publishedAt": "2026-12-17",
      "collectedAt": "2026-12-17T06:46:47+09:00"
    },
    {
      "title": "뉴욕증시 일제히 상승 마감…반도체주 강세에 나스닥 1.5%↑",
      "press": "뉴시스",
      "url": "https://news.google.com/rss/articles/CBMiYEFVX3lxTFBqYU1aN2IyMEI0NFVBRUFZRlZwM3lqSktmSmxOMFdjMy1FeUVodzdiU2ZXUkI5akFrWG5Tai02MGJpSWVXcTBhaEZDN1FTbnFDbTNtd0xYM2dhUkp1eGdPZdIBeEFVX3lxTFBJYzBYU1lKNkc4SWU0MjFiYWZOTnVyVTRFcTVDUFJFM3BQeldRclFyRXZBVVVrRGw4Ylp3SDVRbUZDTVg5VDI0QlVzbkdNeFJqcVc1UjBmRkRXdkgxY1JhQzM4TEMtOFR0S2l6NFVncThvS1dOVmV6SA?oc=5",
      "publishedAt": "2026-12-17",
      "collectedAt": "2026-12-17T06:46:47+09:00"
    },
    {
      "title": "[뉴욕증시] 애플이 확인해준 반도체 수요…필리지수 6%↑ 마감",
      "press": "연합인포맥스",
      "url": "https://news.google.com/rss/articles/CBMicEFVX3lxTFA0emJCbHkyQi1VVVAtX3l0NmVWWkdoY1ZmV05fUTZKTWlqZXdZNmJHajZGbjV0V3dsSGwxV1NkQTVPeFhjckhEc3RBMXY1X05aZDFleDc3dUZmYmVpMV83UDJjNmtvWEpkSzBSTGhDYUc?oc=5",
      "publishedAt": "2026-12-17",
      "collectedAt": "2026-12-17T06:46:47+09:00"
    },
    {
      "title": "[속보]뉴욕증시, 기술주 반등에 일제히 상승 마감",
      "press": "아시아경제",
      "url": "https://news.google.com/rss/articles/CBMiYEFVX3lxTE1pYml4MmZBOTdMRlJ2ak9YWjNvWWNuTmc4UG9QSVdFclluMDRfTkQ3TjJCbnBjeGtGMDk5eGx1aW1ieEk3REtmNU85Uy1mc09nelFUbDJuQXk4MGdEQkZyeg?oc=5",
      "publishedAt": "2026-12-17",
      "collectedAt": "2026-12-17T06:46:47+09:00"
    },
    {
      "title": "[뉴욕증시-1보] 애플이 확인해준 반도체 수요…필리지수 6%↑ 마감",
      "press": "연합인포맥스",
      "url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE9McWtaLUttRGxRZkt5U01OX0xVMmJ0RFR1Mk4yMWU2a2otQ0NJZnVDWkp2MmpPaHA0R0s2Zk5QX2tNV1NVQ0NKREFsQmRockxqWldtODVHX3ByeGJuVkZmN05LNXdOXy0yMmQwVDJ5SkY?oc=5",
      "publishedAt": "2026-12-17",
      "collectedAt": "2026-12-17T06:46:47+09:00"
    },
    {
      "title": "[속보] 뉴욕증시 3대 지수 상승 마감…나스닥 +1.48%·S&P +1.17%",
      "press": "SBS Biz",
      "url": "https://news.google.com/rss/articles/CBMiU0FVX3lxTFBQUG5aOWI1aC1hZm95d19FbE15LVZmR3ZCTmpsOHBRRlF6N3VfQ1hHajlNWkF3VFhRX1FRVGZrOC0zeUpkSkRzcklHRkt0RFVtNGo00gFYQVVfeXFMT0YzUWhyRXJCYzR5czl1ZnhvTThBZjJqenN0WFF6RnBudVVYMjYzOEhaTWRmTnNCYkVIQ2kyaHUybFhXc1UyaUhhUGE1MzlLdWk0S0dRaW9nSA?oc=5",
      "publishedAt": "2026-12-17",
      "collectedAt": "2026-12-17T06:46:47+09:00"
    },
    {
      "title": "코스피, 장중 '5천선' 이탈…5040으로 반등",
      "press": "코리아리포트",
      "url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE9sOXZPZjVldXU0M08zNXpEUzZfOG5GYzZRQkUyd1BqdTdEMlA5Qm1CRjZNVHB4N3BMTW4yYTFham8tRWtDNmJ1cHZCVzc3OWNSb1NYZ2l2cnphOU04YkpXamlfMDJGWktzclUtc2lpWTY?oc=5",
      "publishedAt": "2026-12-16",
      "collectedAt": "2026-12-17T06:46:47+09:00"
    },
    {
      "title": "[마감시황] 12/16 美中 반도체 협력에 코스피 5,039.69 반등",
      "press": "네이버 프리미엄콘텐츠",
      "url": "https://news.google.com/rss/articles/CBMikAFBVV95cUxPMENKalJ2NzZZRXpEWVAtalNvMTNaODJmTEl4cXY0QXlqSXlHUTd1NXgzSmYtYWpQcFFZa25hLVlHWVJKRlltODF5NEFVVW1JSnhFWUFPczRaWV9KVThrSURhMk5JbklwUU53SzFiQ1dwMVliV3llQnB0R25iZzMwaUFFTFQ3WE1JZTAxbElKNm8?oc=5",
      "publishedAt": "2026-12-16",
      "collectedAt": "2026-12-17T06:46:47+09:00"
    },
    {
      "title": "원·달러 환율, '강달러·외국인 매도'에 1350원 마감…한 달여 만에 최고치",
      "press": "베타뉴스",
      "url": "https://news.google.com/rss/articles/CBMiZEFVX3lxTE9vLTMzemw0TzJLQ3RNX3E0TmtiVDhIZFBwZ2VjUHVUVXY2eUNTdEhubThCUFVaUUVnLWR5N251dFJNNXZmdjhoU3pENDNUZmgyOVNybVNNcC05amxmU3hEa2VhZXE?oc=5",
      "publishedAt": "2026-12-16",
      "collectedAt": "2026-12-17T06:46:47+09:00"
    },
    {
      "title": "BofA Sees 50% Upside in Disney Stock With a Street-High $195 Target",
      "press": "24/7 Wall St.",
      "url": "https://news.google.com/rss/articles/CBMirgFBVV95cUxOUzVSYWtHQlBuNlJVcHRFUkc0dGx0dElHaFBjNDVaZHhndGhveU5UVjVOQmJwdUtxeU11ei1JOWNrUHNHV2lUNW9NaGphdnVUYTc4bFRIUzVVQXNodFVMVnZlb1h2WUx5UURSWlYwbFZLUWZseldZZFluM2dzQnNuX2xjS3BDMjBOS3VPVzMzVGxMX09oS1N4SHJ5dmcycWtHOElLTHBFNnBkdVJMWFE?oc=5",
      "publishedAt": "2026-12-17",
      "collectedAt": "2026-12-17T06:46:47+09:00"
    },
    {
      "title": "Wall Street stocks tread water, fall elsewhere",
      "press": "KMVU FOX 26 Medford",
      "url": "https://news.google.com/rss/articles/CBMi1AFBVV95cUxOMGFZOVc5ZU5YWEV1UXlpWUFLbmtfR1RCVll2X0x6Rzl2Rkk5aFd4VHJ5NVJ0NFd2YUxEYnNFdE1ybkRCT1BNWXRFTHA5aEg5OG1WUWRLMlhRY3BXbkx3aVYyUEJIRlpud0EzQWxkNDBvcktLaFZIQ1dsMHJ0OTFHZ1dLMnczZFVENUg5aGR1MTl0UWg0bjRPWXRuaHhyNU8xVi1sR043eG5vdTRXblNmbmkzTzZJdFFsSXdRck8yRGhjQ0NTcl9FeTlDSzNEdU4za2FVQg?oc=5",
      "publishedAt": "2026-12-17",
      "collectedAt": "2026-12-17T06:46:47+09:00"
    },
    {
      "title": "Wall Street stocks make rebound effort, fall elsewhere - Markets & Companies - Business",
      "press": "Ahram Online",
      "url": "https://news.google.com/rss/articles/CBMi0gFBVV95cUxOVzBxeU1iLTVnaWlQdmJZckE3UXJFRm5VdjNoTm5PR2R4YmJqNmVnQlkycWhNY0FPc2hRRzBTS1FqdEZyM2doNVlRdk9JZmM4Z0Vrekg4WTFtYTVQbHRYR3FubnB3QjFZWU5CQzNIczNPZGoyeEgxODJVbFBxTUwxRUM1Tm5qX0JrOV95NkNlWFBadVJoRjN4YnNyeWdJeG5aaWZ1NlNOSlFUQzhNNUZlVWw0TEl4S2xfQVplcHhjUG9jN2xWWElibHNrVENZclpNMXc?oc=5",
      "publishedAt": "2026-12-17",
      "collectedAt": "2026-12-17T06:46:47+09:00"
    }
  ]
};
