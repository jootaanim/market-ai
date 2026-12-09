// 시황 현황판 숫자 파일 (GitHub Actions가 5분마다 자동 생성)
// - 시세: CNBC 시세 데이터(지연 시세일 수 있음), 뉴스: Google 뉴스 RSS
// - 가져오지 못한 지표는 이전 값을 그대로 두며, 그 값의 asOf·collectedAt이 함께 남는다.
window.MARKET_DATA = {
  "generatedAt": "2026-12-10T06:44:51+09:00",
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
      "collectedAt": "2026-12-10T06:40:57+09:00",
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
      "collectedAt": "2026-12-10T06:44:51+09:00",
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
      "collectedAt": "2026-12-10T06:44:51+09:00",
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
      "collectedAt": "2026-12-10T06:44:51+09:00",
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
      "collectedAt": "2026-12-10T06:44:51+09:00",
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
      "collectedAt": "2026-12-10T06:44:51+09:00",
      "note": ""
    },
    {
      "id": "usdkrw",
      "group": "환율",
      "name": "원/달러 (USD)",
      "unit": "원",
      "value": 1318.13,
      "change": -0.17,
      "changePct": -0.01,
      "open": 1318.85,
      "high": 1325.5,
      "low": 1317.25,
      "asOf": "2026-12-09 16:44 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "collectedAt": "2026-12-10T06:44:51+09:00",
      "note": ""
    },
    {
      "id": "jpykrw",
      "group": "환율",
      "name": "원/엔 (100엔)",
      "unit": "원",
      "value": 818.26,
      "change": -1.73,
      "changePct": -0.21,
      "open": 820.33,
      "high": 823.94,
      "low": 817.46,
      "asOf": "2026-12-09 16:44 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "collectedAt": "2026-12-10T06:44:51+09:00",
      "note": ""
    },
    {
      "id": "eurkrw",
      "group": "환율",
      "name": "원/유로 (EUR)",
      "unit": "원",
      "value": 1435.58,
      "change": 3.51,
      "changePct": 0.25,
      "open": 1432.07,
      "high": 1439.36,
      "low": 1429.12,
      "asOf": "2026-12-09 16:44 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "collectedAt": "2026-12-10T06:44:51+09:00",
      "note": ""
    },
    {
      "id": "us10y",
      "group": "채권금리",
      "name": "미국 국채 10년",
      "unit": "%",
      "value": 4.963,
      "change": -0.045,
      "changePct": "확인 필요",
      "open": 5.014,
      "high": 5.018,
      "low": 4.923,
      "asOf": "2026-12-09 16:44 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "collectedAt": "2026-12-10T06:44:51+09:00",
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
      "collectedAt": "2026-12-10T06:44:51+09:00",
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
      "collectedAt": "2026-12-10T06:44:51+09:00",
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
      "collectedAt": "2026-12-10T06:44:51+09:00",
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
      "collectedAt": "2026-12-10T06:44:51+09:00",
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
      "value": 3862.5,
      "change": 65.4,
      "changePct": 1.72,
      "open": 3784.1,
      "high": 3881.2,
      "low": 3740,
      "asOf": "2026-12-09 16:34 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "collectedAt": "2026-12-10T06:44:51+09:00",
      "note": ""
    },
    {
      "id": "silver",
      "group": "원자재",
      "name": "은",
      "unit": "달러/oz",
      "value": 47.2,
      "change": 1.84,
      "changePct": 4.06,
      "open": 45.26,
      "high": 47.44,
      "low": 44.39,
      "asOf": "2026-12-09 16:34 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "collectedAt": "2026-12-10T06:44:51+09:00",
      "note": ""
    },
    {
      "id": "wti",
      "group": "원자재",
      "name": "WTI 유가",
      "unit": "달러/배럴",
      "value": 82.29,
      "change": "확인 필요",
      "changePct": "확인 필요",
      "open": 82.27,
      "high": 83.34,
      "low": 81.56,
      "asOf": "2026-12-09 16:34 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "collectedAt": "2026-12-10T06:44:51+09:00",
      "note": ""
    },
    {
      "id": "btc",
      "group": "암호화폐",
      "name": "비트코인",
      "unit": "달러",
      "value": 50093.25,
      "change": 2648.25,
      "changePct": 5.58,
      "open": 47457.5,
      "high": 51022.86,
      "low": 46807.14,
      "asOf": "2026-12-09 16:44 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "collectedAt": "2026-12-10T06:44:51+09:00",
      "note": ""
    },
    {
      "id": "eth",
      "group": "암호화폐",
      "name": "이더리움",
      "unit": "달러",
      "value": 1506.39,
      "change": 73.52,
      "changePct": 5.13,
      "open": 1432.53,
      "high": 1539.8,
      "low": 1402.1,
      "asOf": "2026-12-09 16:44 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "collectedAt": "2026-12-10T06:44:51+09:00",
      "note": ""
    },
    {
      "id": "bnb",
      "group": "암호화폐",
      "name": "BNB",
      "unit": "달러",
      "value": 455.73,
      "change": 7.99,
      "changePct": 1.78,
      "open": 447.74,
      "high": 467,
      "low": 440.17,
      "asOf": "2026-12-10 06:44 시세 (한국 시간, 24시간 기준)",
      "source": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "ohlcSource": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "collectedAt": "2026-12-10T06:44:51+09:00",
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
      "collectedAt": "2026-12-10T06:44:51+09:00",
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
      "collectedAt": "2026-12-10T06:44:51+09:00",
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
      "collectedAt": "2026-12-10T06:44:51+09:00",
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
      "collectedAt": "2026-12-10T06:44:51+09:00",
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
      "collectedAt": "2026-12-10T06:44:51+09:00",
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
      "collectedAt": "2026-12-10T06:44:51+09:00",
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
      "collectedAt": "2026-12-10T06:44:51+09:00",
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
      "collectedAt": "2026-12-10T06:44:51+09:00",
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
      "collectedAt": "2026-12-10T06:44:51+09:00",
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
      "collectedAt": "2026-12-10T06:44:51+09:00",
      "note": "",
      "marketCap": "1.23조 달러"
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
      "collectedAt": "2026-12-10T06:44:51+09:00",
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
      "collectedAt": "2026-12-10T06:44:51+09:00",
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
      "collectedAt": "2026-12-10T06:44:51+09:00",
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
      "collectedAt": "2026-12-10T06:44:51+09:00",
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
      "collectedAt": "2026-12-10T06:44:51+09:00",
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
      "collectedAt": "2026-12-10T06:44:51+09:00",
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
      "collectedAt": "2026-12-10T06:44:51+09:00",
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
      "collectedAt": "2026-12-10T06:44:51+09:00",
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
      "collectedAt": "2026-12-10T06:44:51+09:00",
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
      "collectedAt": "2026-12-10T06:44:51+09:00",
      "note": "",
      "marketCap": "51조 5,327억원"
    }
  ],
  "news": [
    {
      "title": "[속보] 뉴욕증시, 美 연준 금리 인상에 보합권 마감…다우 0.01%↓",
      "press": "데일리안",
      "url": "https://news.google.com/rss/articles/CBMijgJBVV95cUxQb3Z5bV9sc1doT0RSR0ZRNzZTQ2wxdkE4enYyRF9FY0Vma0x3NFJmcHRCNnVObk11SjFVSjB0TF9UaWVaM1FDbkNYb21oWXR2WTlEdHkxNzB3eGhaeE15b3BPdzBudmhNUHJiZExTUDM0STFfTlJWYTUtT0VWWGZWblA4bFNLdlo0VzRoaTVmUWZVN0QwX244N1RFUTZJZHFJWkFWSWFsZ25yN0JMWXlXbHpXSnRvSHV1UjNyZE1aaEpmRVEyU09wQll6Yzk5YUNQYThNSmdMZ2ZucU8wcnZ0NkVjNWxHalUxVXBtMjBlU0tqNlN4amwwbjJBVWI4eDdQNTQ0RmllVkVWSWVUTlE?oc=5",
      "publishedAt": "2026-12-10",
      "collectedAt": "2026-12-10T06:44:51+09:00"
    },
    {
      "title": "금리 인상에도...뉴욕증시, 반도체주 반등에 상승 마감",
      "press": "블루밍비트",
      "url": "https://news.google.com/rss/articles/CBMiUEFVX3lxTE03SUd0TTc1U1c5OV9KNzlxR0NCeWR2Mk1tOGFXaEw0aWNqaUYzbUFuVnVXQ1lhZW0wd0V4eVVYQndqbFlHY1d2aWFMX3pQSkFa?oc=5",
      "publishedAt": "2026-12-10",
      "collectedAt": "2026-12-10T06:44:51+09:00"
    },
    {
      "title": "뉴욕증시 매파 연준 충격에도 반등…삼성전자·SK하이닉스에 미칠 영향은",
      "press": "핀포인트뉴스",
      "url": "https://news.google.com/rss/articles/CBMic0FVX3lxTE9DOHh6Y1BHOUJyenJEVFNQVFhBUWRScVhIelpXazNLdlhheHpWbUJSSUY2bnRmQTlzM1JGZlo0MFJINjhoOTdCWlo4TE1DREZDUmV1dnpzMmRsaFdMdlRRbGRtaWpNTnhObWlqc2tpaTlTS1nSAXdBVV95cUxOQ1N6VFV6RWtzV1czWmxzSlVZRkNRNkc2WGZ0WVJwX0s4XzRUTU54UnpsNUgyOFVaeGZRZ3NjVzM4eVQya0U4N1F2ZVJ2WE44X0xtdmtabURuZlNKeUhxbG9qMjBmSEJwa3JCTmg0eEYxT0hvcnRLTQ?oc=5",
      "publishedAt": "2026-12-10",
      "collectedAt": "2026-12-10T06:44:51+09:00"
    },
    {
      "title": "뉴욕증시, ‘매파 연준’에도 보합세 마감⋯나스닥 0.16%↑[상보]",
      "press": "이투데이",
      "url": "https://news.google.com/rss/articles/CBMidEFVX3lxTE5kdVo2clFCSUhfVVR5QXJvaGsxQTRfbE1aSHBSTkpoZEpzUXh1aDJBYmRIaDN5MmdkX3V3bHRRSW9vbTZmbzBLdUdmdFVMbFJnUWtJcWZQbXpBcGZaRWxEVzRPYWlpZUJRMHFLZS1FVkNQOEI3?oc=5",
      "publishedAt": "2026-12-10",
      "collectedAt": "2026-12-10T06:44:51+09:00"
    },
    {
      "title": "뉴욕증시, 연준 금리 인상에 보합권 마감…다우 0.01%↓",
      "press": "뉴시스",
      "url": "https://news.google.com/rss/articles/CBMiYEFVX3lxTFA3M3ZOVTNON3JwWDEwNjFiai1RUzNNZ2VxZXMwOGhsV0dsYWV5NnFDeXBINktCSjdId3BQWV9CTlpObHpmM3hsSXF1TnRoYTF5REdxVW5STkR4TUN6Ni1oRg?oc=5",
      "publishedAt": "2026-12-10",
      "collectedAt": "2026-12-10T06:44:51+09:00"
    },
    {
      "title": "뉴욕증시, 매파 연준에 출렁…낙폭 만회하며 보합권 마감",
      "press": "연합뉴스",
      "url": "https://news.google.com/rss/articles/CBMiW0FVX3lxTE5IUVJsNTRnelV3YlhJRzJ0Snhydl9velpSeml5cGdSblB2VUJCQUxCR0VYSXp0YzJqTVJ5LWNVRmFaSDZoUFRJQld5d24yNVBOZVU3YjFtLVVSd03SAWBBVV95cUxQb0t0TmwtY3NtVWVIU3BnMnBmVm1odVY3djZRclRtUFBhZ2NmZnZDMDRVRjZXTkRpaTJQZTRRWWt3VUtUclA5SHhkQjZVYnNETHZ0ZDRmUTVDQXFTYWljZUw?oc=5",
      "publishedAt": "2026-12-10",
      "collectedAt": "2026-12-10T06:44:51+09:00"
    },
    {
      "title": "뉴욕증시, 연준 추가 인상 시사에 출렁...장 막판 낙폭 되돌려 보합 마감",
      "press": "뉴스핌",
      "url": "https://news.google.com/rss/articles/CBMiXEFVX3lxTFA3Ym5oOFlGTDktclgtM2tnZGJSZk5zcU43MjZfMnZNUVhDUFhlQmg2WjNkSVp5TkdCVWREal9MTlU0c0RDTmZQTzBtdnhHTmFFczZkVXltVk9oN1BJ?oc=5",
      "publishedAt": "2026-12-10",
      "collectedAt": "2026-12-10T06:44:51+09:00"
    },
    {
      "title": "Fed 매파적 전망에 출렁인 뉴욕증시…장기금리 하락에 보합 마감 [월가 업&다운]",
      "press": "한국경제",
      "url": "https://news.google.com/rss/articles/CBMiWkFVX3lxTFBiZi04azkwazdMQ2xYNTFJenBzZGl2LThVQXliMTBjaFFPem5kWmF4WDJ1S3FtdFNQdFFNdXRGSW5NX242OGp0QjJEX201b25HYkRUM2JhbkFjUQ?oc=5",
      "publishedAt": "2026-12-10",
      "collectedAt": "2026-12-10T06:44:51+09:00"
    },
    {
      "title": "[마감 시황] 코스피, FOMC 경계감에 5223.94 마감…외국인·기관 동반 매도",
      "press": "폴리뉴스 Polinews",
      "url": "https://news.google.com/rss/articles/CBMibkFVX3lxTFB2QU83enYyUklIRFlFcWVKMmhWb1JjT0FWQ05ISzZtbVdEN2dST0JuTUFMS0hzYzJaUTAtYkZ5elBQNFlFdm82c0VQX2NKcVBtN1VaZXZyRm4xNDBfeVJCd1NQQzJOb0V1eVJTQml3?oc=5",
      "publishedAt": "2026-12-09",
      "collectedAt": "2026-12-10T06:44:51+09:00"
    },
    {
      "title": "[외환-마감] FOMC 보고 가자…1,310원 후반대 제자리걸음",
      "press": "연합인포맥스",
      "url": "https://news.google.com/rss/articles/CBMicEFVX3lxTFBjUUNLSElMQXZWU1FDdDFDLTZBcVZqRlVFYVdja1F6U2pZV0FHTFJMbjBlczdqWnFCWGYta0ZZaThqaE5wcXFoem5iLThPVkxSamk5WTRSbGhuNjcxZGVCVk5KWng1QldtQmZ0WWVWR0U?oc=5",
      "publishedAt": "2026-12-09",
      "collectedAt": "2026-12-10T06:44:51+09:00"
    },
    {
      "title": "[마감시황] 12/09 FOMC 경계·반도체 약세, 코스피 -1.27%",
      "press": "네이버 프리미엄콘텐츠",
      "url": "https://news.google.com/rss/articles/CBMikAFBVV95cUxOVnBmWWx1eExfYm8wRmNjSEVZYV9jQ1NobHJDaDFHdW5JdTI4U2t1SkhTamJpQy13a1BrTDFNSUtZdEN6V2l0eTRKY3lQUk9MUjg2d3VsZjdFUC1Dci1lbGFONWZwNEl4Q1c0bDFBVTJuYjlIVzdjTk11V0R1a3RwWkw1N0J1ZVZDOF85NlFwUEw?oc=5",
      "publishedAt": "2026-12-09",
      "collectedAt": "2026-12-10T06:44:51+09:00"
    },
    {
      "title": "원·달러 환율, 美연준 금리 결정 앞두고 소폭 하락...1319.9원 마감",
      "press": "베타뉴스",
      "url": "https://news.google.com/rss/articles/CBMiZEFVX3lxTE9DNDJCVk45WWpyakY4UkdLRlJfejFGOTg2TkNtZkV2U19VOFFzRzl3WEVmY3hORnVxLVhuZms0ZlpoclJBd1lkZ1ZDVVFlYjJSUU5kZkdaXzBuanhjT01ldVlXQmw?oc=5",
      "publishedAt": "2026-12-09",
      "collectedAt": "2026-12-10T06:44:51+09:00"
    },
    {
      "title": "Wall Street Shrugs Off Short Seller Report on AppLovin as Stock Surges 11%",
      "press": "24/7 Wall St.",
      "url": "https://news.google.com/rss/articles/CBMiuAFBVV95cUxQOHpScmcwMWdjMTNwM3pXUHYyUFhTTUFQcTFsZDhTZEhtd0dvOTFfekhyWmhJRkg1LVlfbEVpMGdUUFByZnp4VlVQZFlxTU5yYlEyNERJcjVYRmdMOEJKLThyM1lZWUtEUHNMQ05BV0dkZDNDdU1KUjdCeDVaQVB6NmUyOEktemw5UlkwR2xHV1VpN3dhYlBKZUhCVTV3clMxVEg0RFE0QVkzY3hIQjNfY2hEbi03QTg2?oc=5",
      "publishedAt": "2026-12-09",
      "collectedAt": "2026-12-10T06:44:51+09:00"
    },
    {
      "title": "Wall Street indexes advance as tech rebounds, investors await Fed decision",
      "press": "Reuters",
      "url": "https://news.google.com/rss/articles/CBMimwFBVV95cUxOX1FneVpBMk4tTDlmeVlqeWFZRkZfMFBlMnBmUFZlQkZ6cXFpQzRldDBweGVrWVlkYnF6UDA1bHJFbGdWSENkZTFyeDNrVFlqVUlfQXNYMmZwY0ZlVWtFNTYzWHpYUFo3Yy1BYkNJQ1ZpeVNXVVFuVTZXdEc3eWZ3WjV5X0xqRlZuM0FLMlNZMTZqSzVHRGFZR0Ywaw?oc=5",
      "publishedAt": "2026-12-08",
      "collectedAt": "2026-12-10T06:44:51+09:00"
    },
    {
      "title": "Wall Street drops as AI growth worries mount, Tesla tumbles",
      "press": "Yahoo Finance",
      "url": "https://news.google.com/rss/articles/CBMimgFBVV95cUxNQjB4NjVCSXFTQ3pTd0VQajVSN0dBVERLZm1WTDZXRHQ1UHpGXzZIVWdSek13NFJ6OUw3ek03RU84dkFYWVhXX094S2xDakh5Z0RVNE84NV9hTFBSb1ZlOHNSTUxKb2tJVGVETzMtYzJhb0ZJOUdjTEtFZEhQek0wQnVldTBoYlFWSklnSGRVZUc5MzBiMWxjNHBB?oc=5",
      "publishedAt": "2026-12-08",
      "collectedAt": "2026-12-10T06:44:51+09:00"
    }
  ]
};
