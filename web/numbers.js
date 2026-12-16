// 시황 현황판 숫자 파일 (GitHub Actions가 5분마다 자동 생성)
// - 시세: CNBC 시세 데이터(지연 시세일 수 있음), 뉴스: Google 뉴스 RSS
// - 가져오지 못한 지표는 이전 값을 그대로 두며, 그 값의 asOf·collectedAt이 함께 남는다.
window.MARKET_DATA = {
  "generatedAt": "2026-12-17T04:46:33+09:00",
  "metrics": [
    {
      "id": "kospi",
      "group": "주식",
      "name": "코스피",
      "unit": "pt",
      "value": 5039.69,
      "change": 29.65,
      "changePct": 0.59,
      "open": 4883.31,
      "high": 5079.62,
      "low": 4862.12,
      "asOf": "2026-12-16 종가 (한국 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "collectedAt": "2026-12-17T04:46:33+09:00",
      "note": ""
    },
    {
      "id": "kosdaq",
      "group": "주식",
      "name": "코스닥",
      "unit": "pt",
      "value": 732.52,
      "change": -8,
      "changePct": -1.08,
      "open": 731.76,
      "high": 736.87,
      "low": 723.65,
      "asOf": "2026-12-16 종가 (한국 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "collectedAt": "2026-12-17T04:46:33+09:00",
      "note": ""
    },
    {
      "id": "sp500",
      "group": "주식",
      "name": "S&P 500",
      "unit": "pt",
      "value": 6970.21,
      "change": 76.75,
      "changePct": 1.11,
      "open": 6929.51,
      "high": 6993.77,
      "low": 6885.91,
      "asOf": "2026-12-16 14:46 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "collectedAt": "2026-12-17T04:46:33+09:00",
      "note": ""
    },
    {
      "id": "nasdaq",
      "group": "주식",
      "name": "나스닥 종합",
      "unit": "pt",
      "value": 23444.14,
      "change": 337.72,
      "changePct": 1.46,
      "open": 23349.53,
      "high": 23527.01,
      "low": 23045.12,
      "asOf": "2026-12-16 14:46 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "collectedAt": "2026-12-17T04:46:33+09:00",
      "note": ""
    },
    {
      "id": "dow",
      "group": "주식",
      "name": "다우 존스",
      "unit": "pt",
      "value": 47945.52,
      "change": 232.01,
      "changePct": 0.49,
      "open": 47767.64,
      "high": 48094.78,
      "low": 47513.97,
      "asOf": "2026-12-16 14:46 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "collectedAt": "2026-12-17T04:46:33+09:00",
      "note": ""
    },
    {
      "id": "ndx",
      "group": "주식",
      "name": "나스닥 100",
      "unit": "pt",
      "value": 26226.81,
      "change": 498.33,
      "changePct": 1.94,
      "open": 26119.1,
      "high": 26320.36,
      "low": 25786.48,
      "asOf": "2026-12-16 14:46 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "collectedAt": "2026-12-17T04:46:33+09:00",
      "note": ""
    },
    {
      "id": "usdkrw",
      "group": "환율",
      "name": "원/달러 (USD)",
      "unit": "원",
      "value": 1355.47,
      "change": 15.77,
      "changePct": 1.18,
      "open": 1339.14,
      "high": 1359.43,
      "low": 1339.29,
      "asOf": "2026-12-16 14:46 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "collectedAt": "2026-12-17T04:46:33+09:00",
      "note": ""
    },
    {
      "id": "jpykrw",
      "group": "환율",
      "name": "원/엔 (100엔)",
      "unit": "원",
      "value": 835.47,
      "change": 7.52,
      "changePct": 0.91,
      "open": 827.6,
      "high": 838.64,
      "low": 827.47,
      "asOf": "2026-12-16 14:46 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "collectedAt": "2026-12-17T04:46:33+09:00",
      "note": ""
    },
    {
      "id": "eurkrw",
      "group": "환율",
      "name": "원/유로 (EUR)",
      "unit": "원",
      "value": 1445.47,
      "change": 3.68,
      "changePct": 0.26,
      "open": 1441.52,
      "high": 1458.72,
      "low": 1441.46,
      "asOf": "2026-12-16 14:46 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "collectedAt": "2026-12-17T04:46:33+09:00",
      "note": ""
    },
    {
      "id": "us10y",
      "group": "채권금리",
      "name": "미국 국채 10년",
      "unit": "%",
      "value": 4.893,
      "change": 0.054,
      "changePct": "확인 필요",
      "open": 4.823,
      "high": 4.913,
      "low": 4.819,
      "asOf": "2026-12-16 14:46 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "collectedAt": "2026-12-17T04:46:33+09:00",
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
      "collectedAt": "2026-12-17T04:46:33+09:00",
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
      "collectedAt": "2026-12-17T04:46:33+09:00",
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
      "collectedAt": "2026-12-17T04:46:33+09:00",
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
      "collectedAt": "2026-12-17T04:46:33+09:00",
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
      "value": 3659.2,
      "change": -78.9,
      "changePct": -2.11,
      "open": 3725,
      "high": 3727.2,
      "low": 3632.7,
      "asOf": "2026-12-16 14:36 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "collectedAt": "2026-12-17T04:46:33+09:00",
      "note": ""
    },
    {
      "id": "silver",
      "group": "원자재",
      "name": "은",
      "unit": "달러/oz",
      "value": 42.3,
      "change": -1.03,
      "changePct": -2.37,
      "open": 42.98,
      "high": 43.02,
      "low": 41.54,
      "asOf": "2026-12-16 14:35 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "collectedAt": "2026-12-17T04:46:33+09:00",
      "note": ""
    },
    {
      "id": "wti",
      "group": "원자재",
      "name": "WTI 유가",
      "unit": "달러/배럴",
      "value": 78.39,
      "change": 2.31,
      "changePct": 3.04,
      "open": 76.1,
      "high": 78.68,
      "low": 75.81,
      "asOf": "2026-12-16 14:36 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "collectedAt": "2026-12-17T04:46:33+09:00",
      "note": ""
    },
    {
      "id": "btc",
      "group": "암호화폐",
      "name": "비트코인",
      "unit": "달러",
      "value": 43597.36,
      "change": -1753.89,
      "changePct": -3.87,
      "open": 45366.75,
      "high": 45399,
      "low": 42487,
      "asOf": "2026-12-16 14:46 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "collectedAt": "2026-12-17T04:46:33+09:00",
      "note": ""
    },
    {
      "id": "eth",
      "group": "암호화폐",
      "name": "이더리움",
      "unit": "달러",
      "value": 1345.46,
      "change": -56.39,
      "changePct": -4.02,
      "open": 1401.5,
      "high": 1412.6,
      "low": 1303.08,
      "asOf": "2026-12-16 14:46 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "collectedAt": "2026-12-17T04:46:33+09:00",
      "note": ""
    },
    {
      "id": "bnb",
      "group": "암호화폐",
      "name": "BNB",
      "unit": "달러",
      "value": 425.15,
      "change": -13.65,
      "changePct": -3.11,
      "open": 438.8,
      "high": 439.95,
      "low": 416.11,
      "asOf": "2026-12-17 04:46 시세 (한국 시간, 24시간 기준)",
      "source": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "ohlcSource": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "collectedAt": "2026-12-17T04:46:33+09:00",
      "note": "USDT 기준 시세"
    },
    {
      "id": "us-aapl",
      "group": "미국 시총 TOP 10",
      "name": "1. 애플 · AAPL",
      "unit": "달러",
      "value": 327.26,
      "change": -0.42,
      "changePct": -0.13,
      "open": 326.58,
      "high": 328.5,
      "low": 323.2,
      "asOf": "2026-12-16 14:46 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "collectedAt": "2026-12-17T04:46:33+09:00",
      "note": "",
      "marketCap": "4.76조 달러"
    },
    {
      "id": "us-googl",
      "group": "미국 시총 TOP 10",
      "name": "2. 알파벳 · GOOGL",
      "unit": "달러",
      "value": 265.53,
      "change": 2.95,
      "changePct": 1.13,
      "open": 263.29,
      "high": 266.76,
      "low": 259,
      "asOf": "2026-12-16 14:46 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "collectedAt": "2026-12-17T04:46:33+09:00",
      "note": "",
      "marketCap": "3.18조 달러"
    },
    {
      "id": "us-msft",
      "group": "미국 시총 TOP 10",
      "name": "3. 마이크로소프트 · MSFT",
      "unit": "달러",
      "value": 424.31,
      "change": 2.03,
      "changePct": 0.48,
      "open": 423.4,
      "high": 426.3,
      "low": 418.67,
      "asOf": "2026-12-16 14:46 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "collectedAt": "2026-12-17T04:46:33+09:00",
      "note": "",
      "marketCap": "3.15조 달러"
    },
    {
      "id": "us-nvda",
      "group": "미국 시총 TOP 10",
      "name": "4. 엔비디아 · NVDA",
      "unit": "달러",
      "value": 122.4,
      "change": 3.18,
      "changePct": 2.67,
      "open": 121.57,
      "high": 123.83,
      "low": 118.25,
      "asOf": "2026-12-16 14:46 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "collectedAt": "2026-12-17T04:46:33+09:00",
      "note": "",
      "marketCap": "2.94조 달러"
    },
    {
      "id": "us-amzn",
      "group": "미국 시총 TOP 10",
      "name": "5. 아마존 · AMZN",
      "unit": "달러",
      "value": 249.34,
      "change": -1.53,
      "changePct": -0.61,
      "open": 249.81,
      "high": 250.64,
      "low": 245.56,
      "asOf": "2026-12-16 14:46 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "collectedAt": "2026-12-17T04:46:33+09:00",
      "note": "",
      "marketCap": "2.70조 달러"
    },
    {
      "id": "us-meta",
      "group": "미국 시총 TOP 10",
      "name": "6. 메타 · META",
      "unit": "달러",
      "value": 676.16,
      "change": 18.44,
      "changePct": 2.8,
      "open": 668.9,
      "high": 679.49,
      "low": 661.55,
      "asOf": "2026-12-16 14:46 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "collectedAt": "2026-12-17T04:46:33+09:00",
      "note": "",
      "marketCap": "1.75조 달러"
    },
    {
      "id": "us-avgo",
      "group": "미국 시총 TOP 10",
      "name": "7. 브로드컴 · AVGO",
      "unit": "달러",
      "value": 361.24,
      "change": 11.29,
      "changePct": 3.23,
      "open": 362.94,
      "high": 365.45,
      "low": 352.07,
      "asOf": "2026-12-16 14:46 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "collectedAt": "2026-12-17T04:46:33+09:00",
      "note": "",
      "marketCap": "1.72조 달러"
    },
    {
      "id": "us-tsla",
      "group": "미국 시총 TOP 10",
      "name": "8. 테슬라 · TSLA",
      "unit": "달러",
      "value": 366.46,
      "change": 0.27,
      "changePct": 0.08,
      "open": 371.49,
      "high": 371.63,
      "low": 358.93,
      "asOf": "2026-12-16 14:46 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "collectedAt": "2026-12-17T04:46:33+09:00",
      "note": "",
      "marketCap": "1.45조 달러"
    },
    {
      "id": "us-lly",
      "group": "미국 시총 TOP 10",
      "name": "9. 일라이 릴리 · LLY",
      "unit": "달러",
      "value": 1332.55,
      "change": -14.93,
      "changePct": -1.11,
      "open": 1332.13,
      "high": 1341.06,
      "low": 1320,
      "asOf": "2026-12-16 14:46 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "collectedAt": "2026-12-17T04:46:33+09:00",
      "note": "",
      "marketCap": "1.25조 달러"
    },
    {
      "id": "us-brkb",
      "group": "미국 시총 TOP 10",
      "name": "10. 버크셔 해서웨이 · BRK.B",
      "unit": "달러",
      "value": 554.87,
      "change": 0.62,
      "changePct": 0.11,
      "open": 550,
      "high": 558.77,
      "low": 549.59,
      "asOf": "2026-12-16 14:46 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "collectedAt": "2026-12-17T04:46:33+09:00",
      "note": "",
      "marketCap": "1.20조 달러"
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
      "collectedAt": "2026-12-17T04:46:33+09:00",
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
      "collectedAt": "2026-12-17T04:46:33+09:00",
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
      "collectedAt": "2026-12-17T04:46:33+09:00",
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
      "collectedAt": "2026-12-17T04:46:33+09:00",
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
      "collectedAt": "2026-12-17T04:46:33+09:00",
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
      "collectedAt": "2026-12-17T04:46:33+09:00",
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
      "collectedAt": "2026-12-17T04:46:33+09:00",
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
      "collectedAt": "2026-12-17T04:46:33+09:00",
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
      "collectedAt": "2026-12-17T04:46:33+09:00",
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
      "collectedAt": "2026-12-17T04:46:33+09:00",
      "note": "",
      "marketCap": "48조 2,375억원"
    }
  ],
  "news": [
    {
      "title": "코스피, 장중 '5천선' 이탈…5040으로 반등",
      "press": "코리아리포트",
      "url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE9sOXZPZjVldXU0M08zNXpEUzZfOG5GYzZRQkUyd1BqdTdEMlA5Qm1CRjZNVHB4N3BMTW4yYTFham8tRWtDNmJ1cHZCVzc3OWNSb1NYZ2l2cnphOU04YkpXamlfMDJGWktzclUtc2lpWTY?oc=5",
      "publishedAt": "2026-12-16",
      "collectedAt": "2026-12-17T04:46:33+09:00"
    },
    {
      "title": "[마감시황] 12/16 美中 반도체 협력에 코스피 5,039.69 반등",
      "press": "네이버 프리미엄콘텐츠",
      "url": "https://news.google.com/rss/articles/CBMikAFBVV95cUxPMENKalJ2NzZZRXpEWVAtalNvMTNaODJmTEl4cXY0QXlqSXlHUTd1NXgzSmYtYWpQcFFZa25hLVlHWVJKRlltODF5NEFVVW1JSnhFWUFPczRaWV9KVThrSURhMk5JbklwUU53SzFiQ1dwMVliV3llQnB0R25iZzMwaUFFTFQ3WE1JZTAxbElKNm8?oc=5",
      "publishedAt": "2026-12-16",
      "collectedAt": "2026-12-17T04:46:33+09:00"
    },
    {
      "title": "원·달러 환율, '강달러·외국인 매도'에 1350원 마감…한 달여 만에 최고치",
      "press": "베타뉴스",
      "url": "https://news.google.com/rss/articles/CBMiZEFVX3lxTE9vLTMzemw0TzJLQ3RNX3E0TmtiVDhIZFBwZ2VjUHVUVXY2eUNTdEhubThCUFVaUUVnLWR5N251dFJNNXZmdjhoU3pENDNUZmgyOVNybVNNcC05amxmU3hEa2VhZXE?oc=5",
      "publishedAt": "2026-12-16",
      "collectedAt": "2026-12-17T04:46:33+09:00"
    },
    {
      "title": "[1216마감체크] 코스피, 장중 2%대 하락 딛고 5000선 회복... 코스닥은 하락",
      "press": "인포스탁데일리",
      "url": "https://news.google.com/rss/articles/CBMidkFVX3lxTFAtZEd6TllPZExTV0w2bnd0c2lRbjQzZnRfSEpQd2VPUHBvWE56ZkQ5bG9ldGtKQUFCRFBxdU9rS2RaRGlNS1AwQjZ2N29HZlE2NDlBR0c0dV80bU1xbVNONEhaZ21uUzdfZUpSUEVwaHpTRkhhVHc?oc=5",
      "publishedAt": "2026-12-16",
      "collectedAt": "2026-12-17T04:46:33+09:00"
    },
    {
      "title": "[마감시황] 코스피 0.59% 반등해 5000선 지켜···코스닥은 1.08% 하락",
      "press": "폴리뉴스 Polinews",
      "url": "https://news.google.com/rss/articles/CBMibkFVX3lxTFBWZkRCMmNIYjl3d2V5ejZaLTY4bllVMTFYWUdLV2I3S053YVJjQXRMekVJOXVFMHNQMzZ3MzRWc3F5Vk1qVkphbk5DVzR5b3VKTTN5cnk2aEFYTzBZX3NxRVFPV3BKUTlFMUlBTy1R?oc=5",
      "publishedAt": "2026-12-16",
      "collectedAt": "2026-12-17T04:46:33+09:00"
    },
    {
      "title": "[마감시황] 장중 급락 딛고…코스피 5000선 지켰다",
      "press": "자본시장뉴스",
      "url": "https://news.google.com/rss/articles/CBMiaEFVX3lxTE1xbGQ5OTZBX3IzUmVjRkluQ0ZXcjlPc3R3RzFXUXg0cHhmaGRjNnNpd0hvWmMyaGFIWk50enF6QWFrQXUyMTJkN0FkZVZubnE2Z3EzdFJ4YThzSzhFOWgxNlFMbnlEWDYt?oc=5",
      "publishedAt": "2026-12-16",
      "collectedAt": "2026-12-17T04:46:33+09:00"
    },
    {
      "title": "뉴욕 하락·미중 반도체 갈등 우려…닛케이 0.28%↓[Asia마감]",
      "press": "머니투데이",
      "url": "https://news.google.com/rss/articles/CBMiaEFVX3lxTFB1MnQ3ODdHcjJnSG1hQkdaTU5vdWNpLUpoVHh4OEdXWjN1enZmX05Xd21fN0tsWU5NSk1YMGtCODBnbTJoMFpBLXZaQ2FFa3NIZWpKbW9vM1RmRHhDU3RRVnZ4bXFld09X0gFuQVVfeXFMTUhHSG5Bbk1EMVk3VFpBWDRMbGZZRC03czZPQVc0bmkxRXBLcFpMUkRvaUVyUDlVR1ZOQVB2ZWhVNzNUQ0kzeEt0UVgwdWtPcTFyXzJrSUtZc1JRM05GTXZGRC1ZNjhUVkRKc2RnQ2c?oc=5",
      "publishedAt": "2026-12-16",
      "collectedAt": "2026-12-17T04:46:33+09:00"
    },
    {
      "title": "[마감시황]코스피 0.59% 반등해 5,039.69 마감…코스닥은 1.08% 하락",
      "press": "남도일보",
      "url": "https://news.google.com/rss/articles/CBMibEFVX3lxTE5TczFlTHZndDk0NlRKdW81dUd0TmRoM3FsQUtMelNGMzZ5OVBOVHFzdTNGMFA5WXMxWV9GWjhSejc4aDV4d3V5Q3pKeGdqajk0YnF1dktfbjcxclJfcF82MzRTaVozdnQtNXQ2R9IBcEFVX3lxTE9WZ2pqQ2cxV0hJdnc0LXhrUHpxY09wRi1DRWNLdzhxSmVPZFlpS21BeXNYLTFCRFVTUDNJNThmWnVXN3llWFlHdXA1V0RVa25FZXlTTjJCUG5qM3Fabi1ONEVRZ1FPckVTNDBwUUxqRmE?oc=5",
      "publishedAt": "2026-12-16",
      "collectedAt": "2026-12-17T04:46:33+09:00"
    },
    {
      "title": "달러·원 환율 1350원 마감…외인 9거래일 연속 '팔자'(종합)",
      "press": "뉴스1",
      "url": "https://news.google.com/rss/articles/CBMiW0FVX3lxTE5IdnFRV1NKOU1ubFFIVENsajcwNUJ1eFN1ZVhrbERFaG1rXzdyT0dZOWsxaVVoaXRQNEFxemE3eDFYeG9NanlqT2tNVlJWeW5QSkRKa3g0dnhWdEU?oc=5",
      "publishedAt": "2026-12-16",
      "collectedAt": "2026-12-17T04:46:33+09:00"
    },
    {
      "title": "코스피, 반도체 반등에 5000선 회복…외국인 9일째 '팔자' [fn마감시황]",
      "press": "파이낸셜뉴스",
      "url": "https://news.google.com/rss/articles/CBMiWkFVX3lxTFA2a1EtXzBqa1RxaUFOWEJGODFPT05TMG1seE1lSUpzWk82Wll0U2N3WFJJNE82MC1kZzRkMk81U3lPTmpKVE13ZGplQWJScXd4ZV9lUWo1Nk9jUQ?oc=5",
      "publishedAt": "2026-12-16",
      "collectedAt": "2026-12-17T04:46:33+09:00"
    },
    {
      "title": "코스피, 장중 급락 딛고 5000선 사수…환율 한 달 만에 '최고'",
      "press": "뉴스웍스",
      "url": "https://news.google.com/rss/articles/CBMib0FVX3lxTE1BT3lJRUZ2dG9wZ3F3MkRDZ0VjT1h4azhQLVZ0UUZZaExBV1RudDFrc1JNZW5RNzFvR09PbzRtaHBCdzlRVjJQRWl1TWd2NXpMQ3pWbDltcEpwZ3ZlNGhkY0d6MkpKWXpQcnNUX2MzZ9IBc0FVX3lxTFAwVGFDTWVib2VsUkVWcElqQi1DWk1hUHM2VkMyMWh2ZXdXMkFYVmxVM3oyTi1McFdVVmdSNkd6aGRGdDNJNlFvdDdYdXJKQ0E2MEVyRllZRVNHSDRhUnFYdng5RERYX3I4cjAtUHBwaDUwRG8?oc=5",
      "publishedAt": "2026-12-16",
      "collectedAt": "2026-12-17T04:46:33+09:00"
    },
    {
      "title": "[마감시황] 코스피, 2%대 급락 딛고 5000선 사수…반도체주 반등에 상승 마감",
      "press": "아주경제",
      "url": "https://news.google.com/rss/articles/CBMiWkFVX3lxTE84bHZqbGYwSjQ2OTYyUV92Nll3M1V0UzdkTVh2OHdLOGI3eUFNOW1EeHlhUTJIWi15VUVPeHY0SmZFcUZYTXdSVUZreXV5MW5hbTVNYk1PTGZjZ9IBWEFVX3lxTE5qaWppS3c0OUVnSzB3NWVzbGJHSVZVT3lHQmF4dzNQZXZEUWxFTWtEdnRhVWt2c3IwenJ3ZUlHYThvWndMMjBLa3ZfYzV6bi1OZGExWGZwbHA?oc=5",
      "publishedAt": "2026-12-16",
      "collectedAt": "2026-12-17T04:46:33+09:00"
    },
    {
      "title": "BofA Sees 50% Upside in Disney Stock With a Street-High $195 Target",
      "press": "24/7 Wall St.",
      "url": "https://news.google.com/rss/articles/CBMirgFBVV95cUxOUzVSYWtHQlBuNlJVcHRFUkc0dGx0dElHaFBjNDVaZHhndGhveU5UVjVOQmJwdUtxeU11ei1JOWNrUHNHV2lUNW9NaGphdnVUYTc4bFRIUzVVQXNodFVMVnZlb1h2WUx5UURSWlYwbFZLUWZseldZZFluM2dzQnNuX2xjS3BDMjBOS3VPVzMzVGxMX09oS1N4SHJ5dmcycWtHOElLTHBFNnBkdVJMWFE?oc=5",
      "publishedAt": "2026-12-17",
      "collectedAt": "2026-12-17T04:46:33+09:00"
    },
    {
      "title": "Wall Street stocks tread water, fall elsewhere",
      "press": "KMVU FOX 26 Medford",
      "url": "https://news.google.com/rss/articles/CBMi1AFBVV95cUxOMGFZOVc5ZU5YWEV1UXlpWUFLbmtfR1RCVll2X0x6Rzl2Rkk5aFd4VHJ5NVJ0NFd2YUxEYnNFdE1ybkRCT1BNWXRFTHA5aEg5OG1WUWRLMlhRY3BXbkx3aVYyUEJIRlpud0EzQWxkNDBvcktLaFZIQ1dsMHJ0OTFHZ1dLMnczZFVENUg5aGR1MTl0UWg0bjRPWXRuaHhyNU8xVi1sR043eG5vdTRXblNmbmkzTzZJdFFsSXdRck8yRGhjQ0NTcl9FeTlDSzNEdU4za2FVQg?oc=5",
      "publishedAt": "2026-12-17",
      "collectedAt": "2026-12-17T04:46:33+09:00"
    },
    {
      "title": "Wall Street stocks make rebound effort, fall elsewhere - Markets & Companies - Business",
      "press": "Ahram Online",
      "url": "https://news.google.com/rss/articles/CBMi0gFBVV95cUxOVzBxeU1iLTVnaWlQdmJZckE3UXJFRm5VdjNoTm5PR2R4YmJqNmVnQlkycWhNY0FPc2hRRzBTS1FqdEZyM2doNVlRdk9JZmM4Z0Vrekg4WTFtYTVQbHRYR3FubnB3QjFZWU5CQzNIczNPZGoyeEgxODJVbFBxTUwxRUM1Tm5qX0JrOV95NkNlWFBadVJoRjN4YnNyeWdJeG5aaWZ1NlNOSlFUQzhNNUZlVWw0TEl4S2xfQVplcHhjUG9jN2xWWElibHNrVENZclpNMXc?oc=5",
      "publishedAt": "2026-12-17",
      "collectedAt": "2026-12-17T04:46:33+09:00"
    }
  ]
};
