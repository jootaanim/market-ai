// 시황 현황판 숫자 파일 (GitHub Actions가 5분마다 자동 생성)
// - 시세: CNBC 시세 데이터(지연 시세일 수 있음), 뉴스: Google 뉴스 RSS
// - 가져오지 못한 지표는 이전 값을 그대로 두며, 그 값의 asOf·collectedAt이 함께 남는다.
window.MARKET_DATA = {
  "generatedAt": "2026-12-30T07:17:20+09:00",
  "metrics": [
    {
      "id": "kospi",
      "group": "주식",
      "name": "코스피",
      "unit": "pt",
      "value": 5238.44,
      "change": "확인 필요",
      "changePct": "확인 필요",
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-29 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "collectedAt": "2026-12-30T07:17:20+09:00",
      "note": ""
    },
    {
      "id": "kosdaq",
      "group": "주식",
      "name": "코스닥",
      "unit": "pt",
      "value": 761.8,
      "change": "확인 필요",
      "changePct": "확인 필요",
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-29 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "collectedAt": "2026-12-30T07:17:20+09:00",
      "note": ""
    },
    {
      "id": "sp500",
      "group": "주식",
      "name": "S&P 500",
      "unit": "pt",
      "value": 7393.4,
      "change": -25.57,
      "changePct": -0.34,
      "open": 7406.85,
      "high": 7418.03,
      "low": 7376.74,
      "asOf": "2026-12-29 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "collectedAt": "2026-12-30T07:17:20+09:00",
      "note": ""
    },
    {
      "id": "nasdaq",
      "group": "주식",
      "name": "나스닥 종합",
      "unit": "pt",
      "value": 24936.33,
      "change": -154.3,
      "changePct": -0.62,
      "open": 25056.54,
      "high": 25114.65,
      "low": 24882.17,
      "asOf": "2026-12-29 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "collectedAt": "2026-12-30T07:17:20+09:00",
      "note": ""
    },
    {
      "id": "dow",
      "group": "주식",
      "name": "다우 존스",
      "unit": "pt",
      "value": 50455.94,
      "change": -25.98,
      "changePct": -0.05,
      "open": 50456.11,
      "high": 50584.99,
      "low": 50344.04,
      "asOf": "2026-12-29 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "collectedAt": "2026-12-30T07:17:20+09:00",
      "note": ""
    },
    {
      "id": "ndx",
      "group": "주식",
      "name": "나스닥 100",
      "unit": "pt",
      "value": 27755.77,
      "change": -168.87,
      "changePct": -0.61,
      "open": 27864.54,
      "high": 27943.5,
      "low": 27697.76,
      "asOf": "2026-12-29 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "collectedAt": "2026-12-30T07:17:20+09:00",
      "note": ""
    },
    {
      "id": "usdkrw",
      "group": "환율",
      "name": "원/달러 (USD)",
      "unit": "원",
      "value": 1331.93,
      "change": 0.42,
      "changePct": 0.03,
      "open": 1331.59,
      "high": 1332.12,
      "low": 1331.75,
      "asOf": "2026-12-29 17:17 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "collectedAt": "2026-12-30T07:17:20+09:00",
      "note": ""
    },
    {
      "id": "jpykrw",
      "group": "환율",
      "name": "원/엔 (100엔)",
      "unit": "원",
      "value": 818.54,
      "change": 0.51,
      "changePct": 0.06,
      "open": 817.88,
      "high": 818.63,
      "low": 818.13,
      "asOf": "2026-12-29 17:17 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "collectedAt": "2026-12-30T07:17:20+09:00",
      "note": ""
    },
    {
      "id": "eurkrw",
      "group": "환율",
      "name": "원/유로 (EUR)",
      "unit": "원",
      "value": 1415.04,
      "change": 0.44,
      "changePct": 0.03,
      "open": 1414.68,
      "high": 1415.36,
      "low": 1415.26,
      "asOf": "2026-12-29 17:17 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "collectedAt": "2026-12-30T07:17:20+09:00",
      "note": ""
    },
    {
      "id": "us10y",
      "group": "채권금리",
      "name": "미국 국채 10년",
      "unit": "%",
      "value": 5.064,
      "change": 0.028,
      "changePct": "확인 필요",
      "open": 5.028,
      "high": 5.105,
      "low": 5.024,
      "asOf": "2026-12-29 17:05 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "collectedAt": "2026-12-30T07:17:20+09:00",
      "note": "금리는 등락률 미사용"
    },
    {
      "id": "kr3y",
      "group": "채권금리",
      "name": "한국 국고채 3년",
      "unit": "%",
      "value": 3.519,
      "change": 0.063,
      "changePct": "확인 필요",
      "open": 3.472,
      "high": 3.52,
      "low": 3.472,
      "asOf": "2026-12-29 16:16 시세 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "collectedAt": "2026-12-30T07:17:20+09:00",
      "note": "금리는 등락률 미사용"
    },
    {
      "id": "krcorp3y",
      "group": "채권금리",
      "name": "한국 회사채 3년 (AA-)",
      "unit": "%",
      "value": 4.169,
      "change": 0.03,
      "changePct": "확인 필요",
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-29 일별 금리 (한국은행)",
      "source": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "ohlcSource": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "collectedAt": "2026-12-30T07:17:20+09:00",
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
      "asOf": "2026-12-27 일별 금리 (한국은행)",
      "source": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "ohlcSource": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "collectedAt": "2026-12-30T07:17:20+09:00",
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
      "collectedAt": "2026-12-30T07:17:20+09:00",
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
      "value": 3556.2,
      "change": -46.9,
      "changePct": -1.3,
      "open": 3609.2,
      "high": 3637.7,
      "low": 3550.2,
      "asOf": "2026-12-29 16:59 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "collectedAt": "2026-12-30T07:17:20+09:00",
      "note": ""
    },
    {
      "id": "silver",
      "group": "원자재",
      "name": "은",
      "unit": "달러/oz",
      "value": 41.4,
      "change": -0.5,
      "changePct": -1.19,
      "open": 42.12,
      "high": 43.16,
      "low": 41.17,
      "asOf": "2026-12-29 16:59 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "collectedAt": "2026-12-30T07:17:20+09:00",
      "note": ""
    },
    {
      "id": "wti",
      "group": "원자재",
      "name": "WTI 유가",
      "unit": "달러/배럴",
      "value": 78.75,
      "change": -1.14,
      "changePct": -1.43,
      "open": 80.12,
      "high": 81.18,
      "low": 78.66,
      "asOf": "2026-12-29 16:59 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "collectedAt": "2026-12-30T07:17:20+09:00",
      "note": ""
    },
    {
      "id": "btc",
      "group": "암호화폐",
      "name": "비트코인",
      "unit": "달러",
      "value": 48125.5,
      "change": -488.25,
      "changePct": -1,
      "open": 48621.62,
      "high": 49238.5,
      "low": 47688.75,
      "asOf": "2026-12-29 17:17 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "collectedAt": "2026-12-30T07:17:20+09:00",
      "note": ""
    },
    {
      "id": "eth",
      "group": "암호화폐",
      "name": "이더리움",
      "unit": "달러",
      "value": 1539.3,
      "change": -13.98,
      "changePct": -0.9,
      "open": 1553.74,
      "high": 1584.88,
      "low": 1522.53,
      "asOf": "2026-12-29 17:17 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "collectedAt": "2026-12-30T07:17:20+09:00",
      "note": ""
    },
    {
      "id": "bnb",
      "group": "암호화폐",
      "name": "BNB",
      "unit": "달러",
      "value": 458.6,
      "change": -1.7,
      "changePct": -0.37,
      "open": 460.3,
      "high": 464.8,
      "low": 455.7,
      "asOf": "2026-12-30 07:17 시세 (한국 시간, 24시간 기준)",
      "source": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "ohlcSource": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "collectedAt": "2026-12-30T07:17:20+09:00",
      "note": "USDT 기준 시세"
    },
    {
      "id": "us-aapl",
      "group": "미국 시총 TOP 10",
      "name": "1. 애플 · AAPL",
      "unit": "달러",
      "value": 343.4,
      "change": -0.36,
      "changePct": -0.1,
      "open": 344.31,
      "high": 345.18,
      "low": 341.63,
      "asOf": "2026-12-29 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "collectedAt": "2026-12-30T07:17:20+09:00",
      "note": "",
      "marketCap": "4.99조 달러"
    },
    {
      "id": "us-msft",
      "group": "미국 시총 TOP 10",
      "name": "2. 마이크로소프트 · MSFT",
      "unit": "달러",
      "value": 461.84,
      "change": -1.89,
      "changePct": -0.41,
      "open": 465.3,
      "high": 465.3,
      "low": 459.31,
      "asOf": "2026-12-29 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "collectedAt": "2026-12-30T07:17:20+09:00",
      "note": "",
      "marketCap": "3.43조 달러"
    },
    {
      "id": "us-googl",
      "group": "미국 시총 TOP 10",
      "name": "3. 알파벳 · GOOGL",
      "unit": "달러",
      "value": 285.55,
      "change": -4.61,
      "changePct": -1.59,
      "open": 289.37,
      "high": 290.4,
      "low": 284.55,
      "asOf": "2026-12-29 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "collectedAt": "2026-12-30T07:17:20+09:00",
      "note": "",
      "marketCap": "3.42조 달러"
    },
    {
      "id": "us-nvda",
      "group": "미국 시총 TOP 10",
      "name": "4. 엔비디아 · NVDA",
      "unit": "달러",
      "value": 140.11,
      "change": -1.74,
      "changePct": -1.23,
      "open": 141.86,
      "high": 143.15,
      "low": 139.33,
      "asOf": "2026-12-29 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "collectedAt": "2026-12-30T07:17:20+09:00",
      "note": "",
      "marketCap": "3.36조 달러"
    },
    {
      "id": "us-amzn",
      "group": "미국 시총 TOP 10",
      "name": "5. 아마존 · AMZN",
      "unit": "달러",
      "value": 273.99,
      "change": -0.05,
      "changePct": -0.02,
      "open": 273.29,
      "high": 274.63,
      "low": 272.37,
      "asOf": "2026-12-29 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "collectedAt": "2026-12-30T07:17:20+09:00",
      "note": "",
      "marketCap": "2.96조 달러"
    },
    {
      "id": "us-avgo",
      "group": "미국 시총 TOP 10",
      "name": "6. 브로드컴 · AVGO",
      "unit": "달러",
      "value": 397.98,
      "change": -6.14,
      "changePct": -1.52,
      "open": 400,
      "high": 405.65,
      "low": 397.5,
      "asOf": "2026-12-29 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "collectedAt": "2026-12-30T07:17:20+09:00",
      "note": "",
      "marketCap": "1.90조 달러"
    },
    {
      "id": "us-meta",
      "group": "미국 시총 TOP 10",
      "name": "7. 메타 · META",
      "unit": "달러",
      "value": 722.07,
      "change": -7.04,
      "changePct": -0.97,
      "open": 726.44,
      "high": 728.45,
      "low": 719.61,
      "asOf": "2026-12-29 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "collectedAt": "2026-12-30T07:17:20+09:00",
      "note": "",
      "marketCap": "1.88조 달러"
    },
    {
      "id": "us-tsla",
      "group": "미국 시총 TOP 10",
      "name": "8. 테슬라 · TSLA",
      "unit": "달러",
      "value": 384.24,
      "change": -1.59,
      "changePct": -0.41,
      "open": 385.59,
      "high": 389.6,
      "low": 382.97,
      "asOf": "2026-12-29 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "collectedAt": "2026-12-30T07:17:20+09:00",
      "note": "",
      "marketCap": "1.52조 달러"
    },
    {
      "id": "us-brkb",
      "group": "미국 시총 TOP 10",
      "name": "9. 버크셔 해서웨이 · BRK.B",
      "unit": "달러",
      "value": 590.88,
      "change": 1.69,
      "changePct": 0.29,
      "open": 589.52,
      "high": 591.21,
      "low": 587.53,
      "asOf": "2026-12-29 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "collectedAt": "2026-12-30T07:17:20+09:00",
      "note": "",
      "marketCap": "1.27조 달러"
    },
    {
      "id": "us-lly",
      "group": "미국 시총 TOP 10",
      "name": "10. 일라이 릴리 · LLY",
      "unit": "달러",
      "value": 1350.39,
      "change": 4.15,
      "changePct": 0.31,
      "open": 1342,
      "high": 1354,
      "low": 1338.61,
      "asOf": "2026-12-29 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "collectedAt": "2026-12-30T07:17:20+09:00",
      "note": "",
      "marketCap": "1.27조 달러"
    },
    {
      "id": "kr-005930",
      "group": "한국 시총 TOP 10",
      "name": "1. 삼성전자",
      "unit": "원",
      "value": 180400,
      "change": 1700,
      "changePct": 0.95,
      "open": 178700,
      "high": 181800,
      "low": 176400,
      "decimals": 0,
      "asOf": "2026-12-29 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "collectedAt": "2026-12-30T07:17:20+09:00",
      "note": "",
      "marketCap": "1,054조 6,687억원"
    },
    {
      "id": "kr-000660",
      "group": "한국 시총 TOP 10",
      "name": "2. SK하이닉스",
      "unit": "원",
      "value": 1156000,
      "change": 22000,
      "changePct": 1.94,
      "open": 1141000,
      "high": 1183000,
      "low": 1125000,
      "decimals": 0,
      "asOf": "2026-12-29 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "collectedAt": "2026-12-30T07:17:20+09:00",
      "note": "",
      "marketCap": "817조 598억원"
    },
    {
      "id": "kr-402340",
      "group": "한국 시총 TOP 10",
      "name": "3. SK스퀘어",
      "unit": "원",
      "value": 708000,
      "change": 18000,
      "changePct": 2.61,
      "open": 696000,
      "high": 722000,
      "low": 690000,
      "decimals": 0,
      "asOf": "2026-12-29 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "collectedAt": "2026-12-30T07:17:20+09:00",
      "note": "",
      "marketCap": "93조 4,022억원"
    },
    {
      "id": "kr-373220",
      "group": "한국 시총 TOP 10",
      "name": "4. LG에너지솔루션",
      "unit": "원",
      "value": 352500,
      "change": 10500,
      "changePct": 3.07,
      "open": 344000,
      "high": 354500,
      "low": 340000,
      "decimals": 0,
      "asOf": "2026-12-29 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "collectedAt": "2026-12-30T07:17:20+09:00",
      "note": "",
      "marketCap": "82조 4,850억원"
    },
    {
      "id": "kr-207940",
      "group": "한국 시총 TOP 10",
      "name": "5. 삼성바이오로직스",
      "unit": "원",
      "value": 1465000,
      "change": 1000,
      "changePct": 0.07,
      "open": 1468000,
      "high": 1479000,
      "low": 1437000,
      "decimals": 0,
      "asOf": "2026-12-29 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "collectedAt": "2026-12-30T07:17:20+09:00",
      "note": "",
      "marketCap": "71조 1,418억원"
    },
    {
      "id": "kr-009150",
      "group": "한국 시총 TOP 10",
      "name": "6. 삼성전기",
      "unit": "원",
      "value": 919000,
      "change": 2000,
      "changePct": 0.22,
      "open": 919000,
      "high": 940000,
      "low": 904000,
      "decimals": 0,
      "asOf": "2026-12-29 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "collectedAt": "2026-12-30T07:17:20+09:00",
      "note": "",
      "marketCap": "68조 6,435억원"
    },
    {
      "id": "kr-005380",
      "group": "한국 시총 TOP 10",
      "name": "7. 현대차",
      "unit": "원",
      "value": 315500,
      "change": 4500,
      "changePct": 1.45,
      "open": 313000,
      "high": 323500,
      "low": 308500,
      "decimals": 0,
      "asOf": "2026-12-29 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "collectedAt": "2026-12-30T07:17:20+09:00",
      "note": "",
      "marketCap": "64조 1,937억원"
    },
    {
      "id": "kr-032830",
      "group": "한국 시총 TOP 10",
      "name": "8. 삼성생명",
      "unit": "원",
      "value": 273500,
      "change": -1000,
      "changePct": -0.36,
      "open": 272000,
      "high": 280500,
      "low": 269500,
      "decimals": 0,
      "asOf": "2026-12-29 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "collectedAt": "2026-12-30T07:17:20+09:00",
      "note": "",
      "marketCap": "54조 7,000억원"
    },
    {
      "id": "kr-068270",
      "group": "한국 시총 TOP 10",
      "name": "9. 셀트리온",
      "unit": "원",
      "value": 224000,
      "change": 2000,
      "changePct": 0.9,
      "open": 221000,
      "high": 224500,
      "low": 219000,
      "decimals": 0,
      "asOf": "2026-12-29 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/068270"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/068270"
      },
      "collectedAt": "2026-12-30T07:17:20+09:00",
      "note": "",
      "marketCap": "51조 9,969억원"
    },
    {
      "id": "kr-105560",
      "group": "한국 시총 TOP 10",
      "name": "10. KB금융",
      "unit": "원",
      "value": 144700,
      "change": 1200,
      "changePct": 0.84,
      "open": 143800,
      "high": 145100,
      "low": 141700,
      "decimals": 0,
      "asOf": "2026-12-29 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "collectedAt": "2026-12-30T07:17:20+09:00",
      "note": "",
      "marketCap": "51조 3,233억원"
    }
  ],
  "news": [
    {
      "title": "뉴욕증시, 국채금리 상승·구글 해킹에 하락 마감...나스닥 0.6%↓",
      "press": "증권일보",
      "url": "https://news.google.com/rss/articles/CBMiYEFVX3lxTE1USXFaajhHYmtRSWFlcHkwbi1pVzlkemdrWjNnSDIxNEFSMlBCUjVpSFRZc1dxOTU2UVlTMm41bjJxNEJuSms1Vjg1MVRfSUZGaDNjSzZKRWpESjJRc3dxTw?oc=5",
      "publishedAt": "2026-12-30",
      "collectedAt": "2026-12-30T07:17:20+09:00"
    },
    {
      "title": "태피스트리 뉴욕 증시서 2%대 상승 마감하며 133달러선 안착",
      "press": "재경일보",
      "url": "https://news.google.com/rss/articles/CBMiS0FVX3lxTFBYcld3NG5RSW1VTzRDa2lXM0hzNDc5ZVYyZGtpZUk4Q3dhVHJDWEpydGhpWmZST2JMamc3bldRcjZfWHNBbUh0bDlXVQ?oc=5",
      "publishedAt": "2026-12-30",
      "collectedAt": "2026-12-30T07:17:20+09:00"
    },
    {
      "title": "[뉴욕증시] 3대 지수 하락 마감…국채금리 상승·구글 해킹에 기술주 약세",
      "press": "아시아경제",
      "url": "https://news.google.com/rss/articles/CBMiYEFVX3lxTE91d1NUbDlBZU55WnJsd1ZWWm44bDBUX19vSmZDWmgzQUtraW1xVFlWUThnWi0tc2pzdTdFWnZ3TGdROXROYTlSZzRNX2kxbEtHdXp3a19UNjFiUVZ0MnBkcw?oc=5",
      "publishedAt": "2026-12-30",
      "collectedAt": "2026-12-30T07:17:20+09:00"
    },
    {
      "title": "[뉴욕증시 마감] 기술주 부진에 나스닥 0.61%↓…산타랠리 기대 약화",
      "press": "블록미디어",
      "url": "https://news.google.com/rss/articles/CBMiWEFVX3lxTE9sLXdNcUhpTU5ybVdpZjZpUWs0RWhJQW5ISHh4cWg3VUZheTMtUmJrWWI4NFgwYUxIVC1PcWlZOG5JbDFJMVNDNkFvVXBGaFRyNWtvRHlZVU8?oc=5",
      "publishedAt": "2026-12-30",
      "collectedAt": "2026-12-30T07:17:20+09:00"
    },
    {
      "title": "뉴욕증시, 이틀 연속 하락 마감…美 국채금리 급등·AI 불안에 나스닥 2만5000선 붕괴",
      "press": "블루밍비트",
      "url": "https://news.google.com/rss/articles/CBMiUEFVX3lxTE9URW9OLWY1OEI0REFlXy04WEwySmtWMlRrbGh5Rmc0R2JGQUhxdFZiRlRBYVg3c3FVcjUyanVVYVYwbW1qUHBleXd5R0V0MzFI?oc=5",
      "publishedAt": "2026-12-30",
      "collectedAt": "2026-12-30T07:17:20+09:00"
    },
    {
      "title": "[속보] 뉴욕증시, 반도체주 약세에 하락 마감…나스닥 -0.62%",
      "press": "SBS Biz",
      "url": "https://news.google.com/rss/articles/CBMiZ0FVX3lxTE1ZTHZpNi1ZY3V2YnhmczVWaF9hQWY4clVIZUdXaEF5M2VGd01GRzJ4eXdJdzdXNmFmd1Atejh0X2Rpc0tscE9oSWcwQjJKd2tQM2x1UFpBdmx6NjF4U2JoSHY5b2tkVknSAVhBVV95cUxOQ2lveWE1bVljNTBfbjR5em82U3E0ekdwUzAwaElRSC1td3VzS0I2aWxVVExjUWV6dmpLdWV3alRhUWY2T1RxY2dCU2hBYkFWSE90dFVTaGdK?oc=5",
      "publishedAt": "2026-12-30",
      "collectedAt": "2026-12-30T07:17:20+09:00"
    },
    {
      "title": "[증시마감] 코스피, 개인 매수세에 5,200선 탈환…코스닥 3.27% 급등",
      "press": "https://www.ppss.kr/",
      "url": "https://news.google.com/rss/articles/CBMiZEFVX3lxTE9UZUxGZU9sSGEtVWNzZUpnb0NFQ3FHcUxjYVZkdzgzZElfSFNVZHdTYlZsMGw4bUdVQWNpMmh6SXpmUFZRWHprMEtCOUJRNUVQNlhGZTdOd2NiQTQyOU9iVEh1ZzQ?oc=5",
      "publishedAt": "2026-12-29",
      "collectedAt": "2026-12-30T07:17:20+09:00"
    },
    {
      "title": "[마감시황] 코스피 1.93% 오른 5238.44 마감···배당락일 개인 5245억 순매수",
      "press": "위클리오늘",
      "url": "https://news.google.com/rss/articles/CBMib0FVX3lxTE9NWUNZdUdJX3lKNzJUQ0VGUkpWUUZNTG13QjJKd3Z4akRXNUVDcFVNSTNCb1YzYUJqUHJ2VGNfeUFaam1wVGtnQngxVFpDeFJvSEhVSU1RMnVZOGM5WmRNOGRCeE9QM1Y3YVFVYUtlMA?oc=5",
      "publishedAt": "2026-12-29",
      "collectedAt": "2026-12-30T07:17:20+09:00"
    },
    {
      "title": "코스피 1.93% 반등해 5,238선 회복…원·달러 환율 5.5원 내린 1,330.3원 마감",
      "press": "AI경기방송",
      "url": "https://news.google.com/rss/articles/CBMiUkFVX3lxTE5hbUo5cHVGaTdCVEt2N3ZJVzk2RU9nZm5rTlhLZ0pZcjRLQjlyTHJtNUtrTXFIYmVNaFZXSHFwWnNkTEc4X21mR0E2TXFib0hzZ3c?oc=5",
      "publishedAt": "2026-12-29",
      "collectedAt": "2026-12-30T07:17:20+09:00"
    },
    {
      "title": "[마감시황] 코스피, 급락 하루 만에 1.93% 반등···배당락일에도 5238선 회복",
      "press": "폴리뉴스 Polinews",
      "url": "https://news.google.com/rss/articles/CBMibkFVX3lxTE1kV3RGV3ZqY0J2c3dqaURXT2FwSHctZnBTcUpITWtiSjk1UGdKMFc2WmFfMW04R2VnWnJrVlVId2kwYlRfX3ZJSjEwTU5DdWVSRFUzb1hOVUlwVXB2OEx2Q1JFQ0lHc3lUdG5YZGhn?oc=5",
      "publishedAt": "2026-12-29",
      "collectedAt": "2026-12-30T07:17:20+09:00"
    },
    {
      "title": "[외환-마감] 쿠바 이기는 네고…장중 1,330원선 하회",
      "press": "연합인포맥스",
      "url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE1kTV9pVzRxNDBWYXhwUlFaVHhweEF0bllaWVJhNHI5RHBXRjRFZDRBdG51WnNpQlJpUDU3RW1ycmdZblNQT3ZSS3g0M3JmRU1QSW9QVlQxb0dldTNVQmMwVE5SQ20wWjEwTmRVLWctSEvSAXRBVV95cUxORXpGRkY5S2hhTHh0LVpZQjBrMGhGV3BFYVJiTWpyS2xUX0c4aVE5aVBPU0R0Q0NaZzRSaVFfZ29vZXFQUVhtOThrNWRuTXd6YWszelNYWm1qYXp2dTAwTWF4bGpxOHZ0Y3Q2eWpMQjQzLUQzSA?oc=5",
      "publishedAt": "2026-12-29",
      "collectedAt": "2026-12-30T07:17:20+09:00"
    },
    {
      "title": "[마감시황]코스피, 하루 만에 5,200선 회복…1.93% 오른 5,238.44",
      "press": "남도일보",
      "url": "https://news.google.com/rss/articles/CBMibEFVX3lxTE54Z1d3TVc1aTd4VDNqY0ZrTGsxV1AxYlgtVERIVThIckZtX0NXU1N2a0Y2M29PWDU3cE1fZUo5SlZUWVBOMkw4R19ZYUlxWlpDcWRMc3NrZzVFb0lwUDMwSG9oSHJ5ZkZ5alJvSNIBcEFVX3lxTE9oSTdSZWw2clRXU0lUbzNqRkNGUERLRUV5THg2RWZjeEdCQWs2bFNZOUk2VmlKVzdIOWFTZHpvUWdxb3ZNNU9MSGg0cXJDNHg3cTNxRGM1X1o1Q0FRbUpBU19uNXFMZTI1bVVBa2ZQcVY?oc=5",
      "publishedAt": "2026-12-29",
      "collectedAt": "2026-12-30T07:17:20+09:00"
    },
    {
      "title": "Equities end lower as AI worries, rising yields stir caution",
      "press": "Reuters",
      "url": "https://news.google.com/rss/articles/CBMirAFBVV95cUxNVzVIY2VFOGlvR29YLS1CTVRMMjhWNEFZS0dmQmU2OWZidGZEcTB3TDVLdUdJZUZnYnpRSE5sX01QRlVZWmM2SGoxMXBEZDd4VGhyeVJZYTF1bER0TmpBNnpLSzhHUUxCbFhqU05HWFdBWkdQV2pBa0lfTzN6aUR2RFkxbnFycGpORFh2RkNZZEc0elZJeWd5X3VkQkhfTzBMQndmUl9lLWlmOWF2?oc=5",
      "publishedAt": "2026-12-30",
      "collectedAt": "2026-12-30T07:17:20+09:00"
    },
    {
      "title": "Stocks close lower on Wall Street as another pullback in big tech shares weighs on market",
      "press": "Jacksonville Daily Progress",
      "url": "https://news.google.com/rss/articles/CBMiigJBVV95cUxQVVRJODFWNjhFVUFRSC1JM3ZFclN1V052dUtpOTh4YlROTXN5TGNHakJrRGU3ZGhTaDEyTVFpcVF4U1k0QktUa1Nnc052V1ctbzZIZDJUNi0xdEtDd0hyT0JMWUwwWkpQVy1RNl9iMFNCTktUd0FGZHF1TWQ5VktRNlc3aEpQV1dBNUR3cU95X1pvZWpTaUNWRG5ZLVhpN0lpcGs4VEFwMW1ERU1LSnhKU0RvZnZ2S2I1ZlJQdkx1VHU0cHNmZ0hDdTZKeXpnWllIdFgzczRnMzNDbk1BOWFpZlJHdkFaVUpaazRDbTZsbEhjTF9qa293UjV2T3JUODI1a0VjcWpWX3dudw?oc=5",
      "publishedAt": "2026-12-30",
      "collectedAt": "2026-12-30T07:17:20+09:00"
    },
    {
      "title": "Wall Street ends lower as Cuba attack dampens risk appetite",
      "press": "Reuters",
      "url": "https://news.google.com/rss/articles/CBMitwFBVV95cUxNSnB6SzNjajdYZS1iR2hxaEt6bktJenVidkRrQ3BKVU5xeTJROWJNTlVkMnhPdnFlYjNrSlBFaFpORE1sMEU4ZTdtMzRIY2pxZ3RuU2FVSTktQ0pYa1FrREZ6XzNGclFUS01nd3RXbkhEbS1QZ2c0SFlTN1VxQnhUYXdNRF82WV9ZMndwR01rYnN4RzJSQ2pzVXZMMnQzdUZIcDhxazluTUhkUzJKcEQ2Qzg1clp6Y00?oc=5",
      "publishedAt": "2026-12-29",
      "collectedAt": "2026-12-30T07:17:20+09:00"
    }
  ]
};
