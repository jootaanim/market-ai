// 시황 현황판 숫자 파일 (GitHub Actions가 5분마다 자동 생성)
// - 시세: CNBC 시세 데이터(지연 시세일 수 있음), 뉴스: Google 뉴스 RSS
// - 가져오지 못한 지표는 이전 값을 그대로 두며, 그 값의 asOf·collectedAt이 함께 남는다.
window.MARKET_DATA = {
  "generatedAt": "2026-12-11T04:01:15+09:00",
  "metrics": [
    {
      "id": "kospi",
      "group": "주식",
      "name": "코스피",
      "unit": "pt",
      "value": 5351.09,
      "change": 90.21,
      "changePct": 1.71,
      "open": 5424.23,
      "high": 5445.97,
      "low": 5292.49,
      "asOf": "2026-12-10 종가 (한국 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "collectedAt": "2026-12-11T04:01:15+09:00",
      "note": ""
    },
    {
      "id": "kosdaq",
      "group": "주식",
      "name": "코스닥",
      "unit": "pt",
      "value": 733.78,
      "change": 9.15,
      "changePct": 1.26,
      "open": 740.9,
      "high": 746.43,
      "low": 721.36,
      "asOf": "2026-12-10 종가 (한국 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "collectedAt": "2026-12-11T04:01:15+09:00",
      "note": ""
    },
    {
      "id": "sp500",
      "group": "주식",
      "name": "S&P 500",
      "unit": "pt",
      "value": 7073.31,
      "change": -184.76,
      "changePct": -2.55,
      "open": 7206.08,
      "high": 7266.13,
      "low": 7059.77,
      "asOf": "2026-12-10 14:01 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "collectedAt": "2026-12-11T04:01:15+09:00",
      "note": ""
    },
    {
      "id": "nasdaq",
      "group": "주식",
      "name": "나스닥 종합",
      "unit": "pt",
      "value": 23417.33,
      "change": -646.05,
      "changePct": -2.69,
      "open": 23872.02,
      "high": 24194.92,
      "low": 23369.08,
      "asOf": "2026-12-10 14:01 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "collectedAt": "2026-12-11T04:01:15+09:00",
      "note": ""
    },
    {
      "id": "dow",
      "group": "주식",
      "name": "다우 존스",
      "unit": "pt",
      "value": 49352.85,
      "change": -1382.32,
      "changePct": -2.72,
      "open": 50310.74,
      "high": 50480.35,
      "low": 49276.47,
      "asOf": "2026-12-10 14:01 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "collectedAt": "2026-12-11T04:01:15+09:00",
      "note": ""
    },
    {
      "id": "ndx",
      "group": "주식",
      "name": "나스닥 100",
      "unit": "pt",
      "value": 26087.36,
      "change": -765.08,
      "changePct": -2.85,
      "open": 26588.46,
      "high": 26995,
      "low": 26034,
      "asOf": "2026-12-10 14:01 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "collectedAt": "2026-12-11T04:01:15+09:00",
      "note": ""
    },
    {
      "id": "usdkrw",
      "group": "환율",
      "name": "원/달러 (USD)",
      "unit": "원",
      "value": 1330.83,
      "change": 12.76,
      "changePct": 0.97,
      "open": 1317.31,
      "high": 1332.6,
      "low": 1315.86,
      "asOf": "2026-12-10 14:01 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "collectedAt": "2026-12-11T04:01:15+09:00",
      "note": ""
    },
    {
      "id": "jpykrw",
      "group": "환율",
      "name": "원/엔 (100엔)",
      "unit": "원",
      "value": 823.79,
      "change": 5.32,
      "changePct": 0.65,
      "open": 818.22,
      "high": 824.98,
      "low": 816.97,
      "asOf": "2026-12-10 14:01 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "collectedAt": "2026-12-11T04:01:15+09:00",
      "note": ""
    },
    {
      "id": "eurkrw",
      "group": "환율",
      "name": "원/유로 (EUR)",
      "unit": "원",
      "value": 1435.17,
      "change": 0.06,
      "changePct": 0,
      "open": 1435.25,
      "high": 1439.31,
      "low": 1429.45,
      "asOf": "2026-12-10 14:01 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "collectedAt": "2026-12-11T04:01:15+09:00",
      "note": ""
    },
    {
      "id": "us10y",
      "group": "채권금리",
      "name": "미국 국채 10년",
      "unit": "%",
      "value": 4.919,
      "change": -0.018,
      "changePct": "확인 필요",
      "open": 4.963,
      "high": 4.993,
      "low": 4.907,
      "asOf": "2026-12-10 14:01 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "collectedAt": "2026-12-11T04:01:15+09:00",
      "note": "금리는 등락률 미사용"
    },
    {
      "id": "kr3y",
      "group": "채권금리",
      "name": "한국 국고채 3년",
      "unit": "%",
      "value": 3.626,
      "change": 0.031,
      "changePct": "확인 필요",
      "open": 3.617,
      "high": 3.63,
      "low": 3.601,
      "asOf": "2026-12-10 15:45 시세 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "collectedAt": "2026-12-11T04:01:15+09:00",
      "note": "금리는 등락률 미사용"
    },
    {
      "id": "krcorp3y",
      "group": "채권금리",
      "name": "한국 회사채 3년 (AA-)",
      "unit": "%",
      "value": 4.313,
      "change": -0.001,
      "changePct": "확인 필요",
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-10 일별 금리 (한국은행)",
      "source": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "ohlcSource": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "collectedAt": "2026-12-11T04:01:15+09:00",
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
      "asOf": "2026-12-08 일별 금리 (한국은행)",
      "source": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "ohlcSource": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "collectedAt": "2026-12-11T04:01:15+09:00",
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
      "collectedAt": "2026-12-11T04:01:15+09:00",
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
      "value": 3744.4,
      "change": -57.4,
      "changePct": -1.51,
      "open": 3857.7,
      "high": 3867.1,
      "low": 3736.7,
      "asOf": "2026-12-10 13:51 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "collectedAt": "2026-12-11T04:01:15+09:00",
      "note": ""
    },
    {
      "id": "silver",
      "group": "원자재",
      "name": "은",
      "unit": "달러/oz",
      "value": 44.26,
      "change": -1.64,
      "changePct": -3.57,
      "open": 47.05,
      "high": 47.27,
      "low": 44.15,
      "asOf": "2026-12-10 13:51 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "collectedAt": "2026-12-11T04:01:15+09:00",
      "note": ""
    },
    {
      "id": "wti",
      "group": "원자재",
      "name": "WTI 유가",
      "unit": "달러/배럴",
      "value": 82,
      "change": -0.01,
      "changePct": -0.01,
      "open": 82.36,
      "high": 83.11,
      "low": 81.21,
      "asOf": "2026-12-10 13:51 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "collectedAt": "2026-12-11T04:01:15+09:00",
      "note": ""
    },
    {
      "id": "btc",
      "group": "암호화폐",
      "name": "비트코인",
      "unit": "달러",
      "value": 47387.25,
      "change": -2768.5,
      "changePct": -5.52,
      "open": 50140,
      "high": 50631.75,
      "low": 47153.85,
      "asOf": "2026-12-10 14:01 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "collectedAt": "2026-12-11T04:01:15+09:00",
      "note": ""
    },
    {
      "id": "eth",
      "group": "암호화폐",
      "name": "이더리움",
      "unit": "달러",
      "value": 1462.33,
      "change": -41.81,
      "changePct": -2.78,
      "open": 1502.73,
      "high": 1515.92,
      "low": 1446.47,
      "asOf": "2026-12-10 14:01 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "collectedAt": "2026-12-11T04:01:15+09:00",
      "note": ""
    },
    {
      "id": "bnb",
      "group": "암호화폐",
      "name": "BNB",
      "unit": "달러",
      "value": 443.12,
      "change": -14.29,
      "changePct": -3.12,
      "open": 457.41,
      "high": 459.62,
      "low": 441.28,
      "asOf": "2026-12-11 04:01 시세 (한국 시간, 24시간 기준)",
      "source": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "ohlcSource": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "collectedAt": "2026-12-11T04:01:15+09:00",
      "note": "USDT 기준 시세"
    },
    {
      "id": "us-aapl",
      "group": "미국 시총 TOP 10",
      "name": "1. 애플 · AAPL",
      "unit": "달러",
      "value": 343.1,
      "change": -9.17,
      "changePct": -2.6,
      "open": 348.2,
      "high": 351.78,
      "low": 342.15,
      "asOf": "2026-12-10 14:01 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "collectedAt": "2026-12-11T04:01:15+09:00",
      "note": "",
      "marketCap": "4.99조 달러"
    },
    {
      "id": "us-msft",
      "group": "미국 시총 TOP 10",
      "name": "2. 마이크로소프트 · MSFT",
      "unit": "달러",
      "value": 443.72,
      "change": -14.17,
      "changePct": -3.09,
      "open": 452.72,
      "high": 463.36,
      "low": 442.78,
      "asOf": "2026-12-10 14:01 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "collectedAt": "2026-12-11T04:01:15+09:00",
      "note": "",
      "marketCap": "3.29조 달러"
    },
    {
      "id": "us-googl",
      "group": "미국 시총 TOP 10",
      "name": "3. 알파벳 · GOOGL",
      "unit": "달러",
      "value": 272.31,
      "change": -10.23,
      "changePct": -3.62,
      "open": 279.37,
      "high": 282.29,
      "low": 271.5,
      "asOf": "2026-12-10 14:01 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "collectedAt": "2026-12-11T04:01:15+09:00",
      "note": "",
      "marketCap": "3.27조 달러"
    },
    {
      "id": "us-nvda",
      "group": "미국 시총 TOP 10",
      "name": "4. 엔비디아 · NVDA",
      "unit": "달러",
      "value": 126.43,
      "change": -6.39,
      "changePct": -4.81,
      "open": 130.74,
      "high": 132.89,
      "low": 125.41,
      "asOf": "2026-12-10 14:01 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "collectedAt": "2026-12-11T04:01:15+09:00",
      "note": "",
      "marketCap": "3.05조 달러"
    },
    {
      "id": "us-amzn",
      "group": "미국 시총 TOP 10",
      "name": "5. 아마존 · AMZN",
      "unit": "달러",
      "value": 250.13,
      "change": -7.42,
      "changePct": -2.88,
      "open": 254.77,
      "high": 258.53,
      "low": 249.28,
      "asOf": "2026-12-10 14:01 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "collectedAt": "2026-12-11T04:01:15+09:00",
      "note": "",
      "marketCap": "2.71조 달러"
    },
    {
      "id": "us-meta",
      "group": "미국 시총 TOP 10",
      "name": "6. 메타 · META",
      "unit": "달러",
      "value": 645.42,
      "change": -5.75,
      "changePct": -0.88,
      "open": 656.61,
      "high": 673.42,
      "low": 642.8,
      "asOf": "2026-12-10 14:01 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "collectedAt": "2026-12-11T04:01:15+09:00",
      "note": "",
      "marketCap": "1.68조 달러"
    },
    {
      "id": "us-avgo",
      "group": "미국 시총 TOP 10",
      "name": "7. 브로드컴 · AVGO",
      "unit": "달러",
      "value": 325.44,
      "change": 9.06,
      "changePct": 2.87,
      "open": 323.92,
      "high": 345.7,
      "low": 322.8,
      "asOf": "2026-12-10 14:01 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "collectedAt": "2026-12-11T04:01:15+09:00",
      "note": "",
      "marketCap": "1.55조 달러"
    },
    {
      "id": "us-tsla",
      "group": "미국 시총 TOP 10",
      "name": "8. 테슬라 · TSLA",
      "unit": "달러",
      "value": 346.69,
      "change": -2.33,
      "changePct": -0.67,
      "open": 349.3,
      "high": 362.45,
      "low": 346.51,
      "asOf": "2026-12-10 14:01 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "collectedAt": "2026-12-11T04:01:15+09:00",
      "note": "",
      "marketCap": "1.37조 달러"
    },
    {
      "id": "us-lly",
      "group": "미국 시총 TOP 10",
      "name": "9. 일라이 릴리 · LLY",
      "unit": "달러",
      "value": 1373.35,
      "change": -34.34,
      "changePct": -2.44,
      "open": 1396.5,
      "high": 1413.88,
      "low": 1370.91,
      "asOf": "2026-12-10 14:01 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "collectedAt": "2026-12-11T04:01:15+09:00",
      "note": "",
      "marketCap": "1.29조 달러"
    },
    {
      "id": "us-brkb",
      "group": "미국 시총 TOP 10",
      "name": "10. 버크셔 해서웨이 · BRK.B",
      "unit": "달러",
      "value": 564.59,
      "change": -6.9,
      "changePct": -1.21,
      "open": 568.62,
      "high": 572.55,
      "low": 561.71,
      "asOf": "2026-12-10 14:01 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "collectedAt": "2026-12-11T04:01:15+09:00",
      "note": "",
      "marketCap": "1.22조 달러"
    },
    {
      "id": "kr-005930",
      "group": "한국 시총 TOP 10",
      "name": "1. 삼성전자",
      "unit": "원",
      "value": 186700,
      "change": 4300,
      "changePct": 2.36,
      "open": 188900,
      "high": 191800,
      "low": 184100,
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
      "collectedAt": "2026-12-11T04:01:15+09:00",
      "note": "",
      "marketCap": "1,091조 5,002억원"
    },
    {
      "id": "kr-000660",
      "group": "한국 시총 TOP 10",
      "name": "2. SK하이닉스",
      "unit": "원",
      "value": 1253000,
      "change": 24000,
      "changePct": 1.95,
      "open": 1305000,
      "high": 1315000,
      "low": 1250000,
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
      "collectedAt": "2026-12-11T04:01:15+09:00",
      "note": "",
      "marketCap": "885조 6,193억원"
    },
    {
      "id": "kr-402340",
      "group": "한국 시총 TOP 10",
      "name": "3. SK스퀘어",
      "unit": "원",
      "value": 740000,
      "change": 3000,
      "changePct": 0.41,
      "open": 774000,
      "high": 779000,
      "low": 730000,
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
      "collectedAt": "2026-12-11T04:01:15+09:00",
      "note": "",
      "marketCap": "97조 6,238억원"
    },
    {
      "id": "kr-373220",
      "group": "한국 시총 TOP 10",
      "name": "4. LG에너지솔루션",
      "unit": "원",
      "value": 338000,
      "change": 5500,
      "changePct": 1.65,
      "open": 333000,
      "high": 345000,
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
      "collectedAt": "2026-12-11T04:01:15+09:00",
      "note": "",
      "marketCap": "79조 920억원"
    },
    {
      "id": "kr-009150",
      "group": "한국 시총 TOP 10",
      "name": "5. 삼성전기",
      "unit": "원",
      "value": 965000,
      "change": 18000,
      "changePct": 1.9,
      "open": 994000,
      "high": 1011000,
      "low": 950000,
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
      "collectedAt": "2026-12-11T04:01:15+09:00",
      "note": "",
      "marketCap": "72조 794억원"
    },
    {
      "id": "kr-207940",
      "group": "한국 시총 TOP 10",
      "name": "6. 삼성바이오로직스",
      "unit": "원",
      "value": 1451000,
      "change": 21000,
      "changePct": 1.47,
      "open": 1444000,
      "high": 1478000,
      "low": 1391000,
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
      "collectedAt": "2026-12-11T04:01:15+09:00",
      "note": "",
      "marketCap": "70조 4,619억원"
    },
    {
      "id": "kr-005380",
      "group": "한국 시총 TOP 10",
      "name": "7. 현대차",
      "unit": "원",
      "value": 276500,
      "change": 2000,
      "changePct": 0.73,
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
      "collectedAt": "2026-12-11T04:01:15+09:00",
      "note": "",
      "marketCap": "56조 2,585억원"
    },
    {
      "id": "kr-032830",
      "group": "한국 시총 TOP 10",
      "name": "8. 삼성생명",
      "unit": "원",
      "value": 280500,
      "change": 2500,
      "changePct": 0.9,
      "open": 283000,
      "high": 288500,
      "low": 276000,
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
      "collectedAt": "2026-12-11T04:01:15+09:00",
      "note": "",
      "marketCap": "56조 1,000억원"
    },
    {
      "id": "kr-105560",
      "group": "한국 시총 TOP 10",
      "name": "9. KB금융",
      "unit": "원",
      "value": 153600,
      "change": -500,
      "changePct": -0.32,
      "open": 157100,
      "high": 157500,
      "low": 152200,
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
      "collectedAt": "2026-12-11T04:01:15+09:00",
      "note": "",
      "marketCap": "54조 4,800억원"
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
      "low": 218500,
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
      "collectedAt": "2026-12-11T04:01:15+09:00",
      "note": "",
      "marketCap": "51조 5,327억원"
    }
  ],
  "news": [
    {
      "title": "원·달러 환율, 美 금리 인상에도 소폭 상승…1321.2원 마감",
      "press": "센머니",
      "url": "https://news.google.com/rss/articles/CBMibEFVX3lxTE9rOXNFZlVNZ1h2eld4UGZhM2hfX0xiajNELXJpcnhPamN1dWpia3d1M3RaeUNYZGRCNkl0VnhXZjZfU3hJNDVnbnNZdkxCd2RidWRhNTY3eFlPZzBSbFFJMkFkbUVISWVfTmhRLQ?oc=5",
      "publishedAt": "2026-12-10",
      "collectedAt": "2026-12-11T03:57:24+09:00"
    },
    {
      "title": "[마감시황] 코스피, 美 반도체주 강세에 5351.09 마감…외국인 5거래일 연속 순매도",
      "press": "폴리뉴스 Polinews",
      "url": "https://news.google.com/rss/articles/CBMibkFVX3lxTE5qaVB5VXFyZ0NNdDV5ZnpEQXRFUGpxS2ttelYtVC1nRFcwMnBWaUNoMndqRzBVaFBfYkZibEJYWXY3OGFzVmluRWpWd1VzUUNMZ29fUlc3ZVNYSDdpc0FOcWRYdldWRDVpRE5pVGd3?oc=5",
      "publishedAt": "2026-12-10",
      "collectedAt": "2026-12-11T03:57:24+09:00"
    },
    {
      "title": "[외환-마감] FOMC 불확실성 해소 후 양방향 수급…1,320원대 초반 |",
      "press": "연합인포맥스",
      "url": "https://news.google.com/rss/articles/CBMidEFVX3lxTE1aam9IN3o5RjNRUGJSbDVZWXJqTUlVamEyR25LYnk3TWtmcjNOWjNORUtKYURoamY5OHgtNm9vRFd5UmducV9jS3MyNlF2SEJPX2dNT3RBNkVNRVRZWEV2aS1ZOXdWRGN3clJzRjRqWTN3Q3Nj?oc=5",
      "publishedAt": "2026-12-10",
      "collectedAt": "2026-12-11T03:57:24+09:00"
    },
    {
      "title": "코스피, 반도체株 강세에 5,350선 '회복'…원·달러 환율은 소폭 상승",
      "press": "청년일보",
      "url": "https://news.google.com/rss/articles/CBMiZ0FVX3lxTE55YXFkcXVYZ0hweTluZDJYXzZXNVNmZ3FIcDZNRkRVUVl6SEY4amItSVltcm1MdkVpM2VUYVhVY21aR1phaml3TjE1YkpudmV2TjdLZ3I4VzctVVJaUkV2V1dxYnZjSW8?oc=5",
      "publishedAt": "2026-12-10",
      "collectedAt": "2026-12-11T03:57:24+09:00"
    },
    {
      "title": "[1210마감체크]코스피, 美 반도체주 강세에 1%대 상승... 5300선 회복",
      "press": "인포스탁데일리",
      "url": "https://news.google.com/rss/articles/CBMidkFVX3lxTE1HeW5ibWxRUTZXY3FzZ1B0SEdBaV9mcFhyRzN0aWMyNEtnRkljWXhuS1VRc0RyejJKR095Ti1uTGI5dW1YY2xuR2plSEEyOEdIU24zY1hlQmt0SHpqTTNrZHNULXAyQU5EY0pzT09BQTJMWkVwZFE?oc=5",
      "publishedAt": "2026-12-10",
      "collectedAt": "2026-12-11T03:57:24+09:00"
    },
    {
      "title": "코스피, 반도체주 반등에 5350선 상승 마감",
      "press": "한국금융경제신문",
      "url": "https://news.google.com/rss/articles/CBMibEFVX3lxTE55WGU5cEZTZTFRRUFPQmxTZm56MXJrOUEyc01LU3NTRzY0Wl83eG9vSUUtY2lkN0VSM19iVnZGUHdIMWlFLUZSNG1ZdGt5OWlUTU1ZRndBQkVmcXUyTGFOdHh6QkFvazFLTEkxRw?oc=5",
      "publishedAt": "2026-12-10",
      "collectedAt": "2026-12-11T03:57:24+09:00"
    },
    {
      "title": "[마감시황] 코스피, AI 투자심리 개선에 1.71% 상승...5350선 회복",
      "press": "한양경제",
      "url": "https://news.google.com/rss/articles/CBMickFVX3lxTFBTX2RGSklxQktGQ1BhaHUwM3BSU3lNRVNEa05oVTMtYzh1WVJDU1lkb0hqZFpmVUYwa2dmR0JLV0pNLWtrNGdTRm92Qjlpd2d6ZmFKalFpdm9oZnZNX1VWd0x6Y090Z2NueUJZUUdCVU5PQQ?oc=5",
      "publishedAt": "2026-12-10",
      "collectedAt": "2026-12-11T03:57:24+09:00"
    },
    {
      "title": "[마감시황] 코스피 5351.09…LG이노텍 8.13%↑",
      "press": "자본시장뉴스",
      "url": "https://news.google.com/rss/articles/CBMiZ0FVX3lxTE9KajZ2ODB0WXdvSVJqTjBWdHZodzY3YzcydWpXdm96ZmdjYjBVdHdKaUtiV1JaMTI2MmlYZDBneGJKeFNMdkpsSUh4ckZhWHlVWnpmSTFDNWUzb0ZpOFBLVkpKUHhUV3c?oc=5",
      "publishedAt": "2026-12-10",
      "collectedAt": "2026-12-11T03:57:24+09:00"
    },
    {
      "title": "개미·외인 '팔자'에도…코스피 5350선 상승 마감 [시황]",
      "press": "데일리안",
      "url": "https://news.google.com/rss/articles/CBMigwJBVV95cUxQWlI0VWVlVzJ6RjVBc0NlZm5LNmdNWkFuWHJmcHk0SXdybTlya3pESGt0R05TNXd5WEt1UmpBdG5KaDh2MldjZXJFMUZvNmtFYnlIOG95MkJNUzRBdjY5UzNHN3dqTWprRmgwNVFmdlI0SHhLMllfYTlXd0FESVpyQnFsajlqQnFBQVRTdlFJeWRXOHR2ZVNVX3JVUk5waExCWW83MWI5ZllweWtsVnR0ejZDYlFTUVFsN3RBeXo0X0FxWTBnYldvWG41UzlnZWtCY3ZBeERhSXBxeVNESTFVSVBnWFNJWTF5VWhwQ1BIb2NZNHg1X1Y2VlpLbjh5U1RYeV9B?oc=5",
      "publishedAt": "2026-12-10",
      "collectedAt": "2026-12-11T03:57:24+09:00"
    },
    {
      "title": "[마감시황]코스피, 5,300선 웃돌며 1.71% 상승…5,351.09 마감",
      "press": "남도일보",
      "url": "https://news.google.com/rss/articles/CBMibEFVX3lxTE40T3JFZk1ZOHBVdU5QXzlfekFxWVJ3cXlYeG9Wek5QUWRneHpTNUM3cnZOajNkZ2RURXVRU1M4aDlrRzJVQjhBQkRVYmhUeTFjUktpWjE0NDk4OGJuOTJYM2R2QWs1MFJFbmtNOdIBcEFVX3lxTFBWY3NWa0EyWnBSa2RERXJFYkt1UHlzcG1uMkFmYlYzZmJiLXRUMGRFbWI0akx4SUZJMk1xN1o3Q2lCNjZQd3lPVkRuWm0xVXQwbzhncXVWaTBkbTI1ZWNfYWtkMnVVVjNsWjM0bWZJVTM?oc=5",
      "publishedAt": "2026-12-10",
      "collectedAt": "2026-12-11T03:57:24+09:00"
    },
    {
      "title": "[KDF 시황] 코스피, 미 반도체주 강세에 1.71% 올라 5351.09 마감… 외국인 5일째 순매도",
      "press": "한국면세뉴스",
      "url": "https://news.google.com/rss/articles/CBMiakFVX3lxTFA3d1FyLWYwZHF5TDA4UkxXT1dfY2tuR3dIZXJpLXJuTGptazdhMzlyT2UzN0lMNEdLZHl6dFljdFRQd0kwT0F3LTQ2c1RoNU5KUDNrQ19SNDNvZTZTS1otY2dJYXU3MFdSQmc?oc=5",
      "publishedAt": "2026-12-10",
      "collectedAt": "2026-12-11T03:57:24+09:00"
    },
    {
      "title": "[마감시황] 美 반도체 훈풍에 코스피 하루 만에 반등…5300선 회복",
      "press": "신아일보",
      "url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE5tMmh4MkFkdFNUYk9GU3U2X210VGZjcnp4SEhWa2gwUHdaNHhKTURFUTgtQ3E4T3JBTGtmQ3hQY3BlTTVhNk03eVJ4QlQ4eVZjWnl4ZkV2ajVFQ1h5a05aQzhYYnpUYmROeWdyeUhQbkQ?oc=5",
      "publishedAt": "2026-12-10",
      "collectedAt": "2026-12-11T03:57:24+09:00"
    },
    {
      "title": "Chipotle Stock Just Hit Its Highest Close Since January. Time to Take Profits?",
      "press": "24/7 Wall St.",
      "url": "https://news.google.com/rss/articles/CBMivAFBVV95cUxOU0tqWnFwZWI2UXlyNmFWc1lUdHdGdW1vT0xaR3VoalliQ2sta2FvTjhVa2hkM2dpeGpvOUhVd0FHRVA5RnVIdGM0R3FqYWNqVEhmbHRWcWtIN3pPSHprbEsyODJucy01Z3ZzRjVzVGdPMG1wbFk3dlBuMlVoY3VPRFBpOHlBWmZUeHZCaktfbl9DUk5JUms2YTZsV0JwcEdsUWVuZGNvNXdwX295UGNlbjBXNFNvVmdzZnhyaA?oc=5",
      "publishedAt": "2026-12-11",
      "collectedAt": "2026-12-11T03:57:24+09:00"
    },
    {
      "title": "The S&P 500 tumbles 2%, Dow drops 1,200 points in near wipeout on Wall Street",
      "press": "The Korea Times",
      "url": "https://news.google.com/rss/articles/CBMiuAFBVV95cUxNQTEyVm0ycC11V1A1M3lZNlhQeDVPVGJRa1Z1XzZzZEJ0WTI1cUswSDV0WnVxUXVRbGNZaDdZTHFzeFVqRmRPREJ5b0tpRW9LSlNtd25lMUlraFVZVVdtOG5yVjlvcEVPVXJ1a1p1OWt3WDJ6Snk2a2hrUzdaS292cGd6eU5ITkstdzFWZmQwanAyc21jdGx5YW5pWkJHNHJUdHpDRHNkSlZiUGNGellMNW1naU04NDF20gG-AUFVX3lxTFBKZlhxd0VEVEk5aGtBNF9paTVHZ3did0ZFTkZzelJReEZJZHJ3RHhSejVzS1o0WTVOUms2Q2UtamFJYmdqNzJEUkxYSzU2QnJBcnlsdnkwNHJBYUZqUTBlVEFWUnduMHducHBTckZWSXBIcmx3Szl3RF8tazM0MW5WMlkzbVBnWnNUcHBIRkhNQkU2d3hEQUR5NUl1VmxnNFVIMDJ6RDY3WEpQVUxKUWVoZ1M2b29lcFdLdmlGYmc?oc=5",
      "publishedAt": "2026-12-11",
      "collectedAt": "2026-12-11T03:57:24+09:00"
    },
    {
      "title": "US stocks end near flat after rollercoaster sparked by latest Fed rate hike",
      "press": "AFP.com",
      "url": "https://news.google.com/rss/articles/CBMimwFBVV95cUxNR1BKcDktNU5UZExiWmJPM3Axbi1UOFduMjRURG10TXY4MXVSeTdTQ1QtRUVYSkJzTEhmMlBZeFhyLUN5OXROUGF6WUZhMENSOGszY0JjOTl5TzVhNDZrNFJkZDRlZVJfbk1HYlRhNjNaMG5VSGdIcnpNMlN0aEppdVA4SXJtR3FmVTZMZk1DRk45Vmd5dklzSllCcw?oc=5",
      "publishedAt": "2026-12-10",
      "collectedAt": "2026-12-11T03:57:24+09:00"
    }
  ]
};
