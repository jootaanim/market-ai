// 시황 현황판 숫자 파일 (GitHub Actions가 5분마다 자동 생성)
// - 시세: CNBC 시세 데이터(지연 시세일 수 있음), 뉴스: Google 뉴스 RSS
// - 가져오지 못한 지표는 이전 값을 그대로 두며, 그 값의 asOf·collectedAt이 함께 남는다.
window.MARKET_DATA = {
  "generatedAt": "2026-12-24T10:04:36+09:00",
  "metrics": [
    {
      "id": "kospi",
      "group": "주식",
      "name": "코스피",
      "unit": "pt",
      "value": 5266.61,
      "change": 43.17,
      "changePct": 0.83,
      "open": 5293.32,
      "high": 5297.6,
      "low": 5252.24,
      "asOf": "2026-12-24 09:44 장중 (한국 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "collectedAt": "2026-12-24T10:04:36+09:00",
      "note": ""
    },
    {
      "id": "kosdaq",
      "group": "주식",
      "name": "코스닥",
      "unit": "pt",
      "value": 741.71,
      "change": 1.18,
      "changePct": 0.16,
      "open": 746.56,
      "high": 748.84,
      "low": 740.41,
      "asOf": "2026-12-24 09:44 장중 (한국 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "collectedAt": "2026-12-24T10:04:36+09:00",
      "note": ""
    },
    {
      "id": "sp500",
      "group": "주식",
      "name": "S&P 500",
      "unit": "pt",
      "value": 7378.44,
      "change": 60.37,
      "changePct": 0.82,
      "open": 7316.93,
      "high": 7380.31,
      "low": 7301.82,
      "asOf": "2026-12-23 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "collectedAt": "2026-12-24T10:04:36+09:00",
      "note": ""
    },
    {
      "id": "nasdaq",
      "group": "주식",
      "name": "나스닥 종합",
      "unit": "pt",
      "value": 25028.96,
      "change": 282.98,
      "changePct": 1.14,
      "open": 24721.83,
      "high": 25039.29,
      "low": 24659.3,
      "asOf": "2026-12-23 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "collectedAt": "2026-12-24T10:04:36+09:00",
      "note": ""
    },
    {
      "id": "dow",
      "group": "주식",
      "name": "다우 존스",
      "unit": "pt",
      "value": 50106.46,
      "change": 325.23,
      "changePct": 0.65,
      "open": 49840.13,
      "high": 50118.84,
      "low": 49794.08,
      "asOf": "2026-12-23 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "collectedAt": "2026-12-24T10:04:36+09:00",
      "note": ""
    },
    {
      "id": "ndx",
      "group": "주식",
      "name": "나스닥 100",
      "unit": "pt",
      "value": 27865.04,
      "change": 336.79,
      "changePct": 1.22,
      "open": 27488.59,
      "high": 27879.91,
      "low": 27413.83,
      "asOf": "2026-12-23 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "collectedAt": "2026-12-24T10:04:36+09:00",
      "note": ""
    },
    {
      "id": "usdkrw",
      "group": "환율",
      "name": "원/달러 (USD)",
      "unit": "원",
      "value": 1336.4,
      "change": -1.15,
      "changePct": -0.09,
      "open": 1337.33,
      "high": 1337.88,
      "low": 1333.42,
      "asOf": "2026-12-23 20:04 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "collectedAt": "2026-12-24T10:04:36+09:00",
      "note": ""
    },
    {
      "id": "jpykrw",
      "group": "환율",
      "name": "원/엔 (100엔)",
      "unit": "원",
      "value": 825.8,
      "change": -0.61,
      "changePct": -0.07,
      "open": 826.28,
      "high": 826.72,
      "low": 824.17,
      "asOf": "2026-12-23 20:04 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "collectedAt": "2026-12-24T10:04:36+09:00",
      "note": ""
    },
    {
      "id": "eurkrw",
      "group": "환율",
      "name": "원/유로 (EUR)",
      "unit": "원",
      "value": 1426.61,
      "change": -1.09,
      "changePct": -0.08,
      "open": 1427.47,
      "high": 1431.67,
      "low": 1423.56,
      "asOf": "2026-12-23 20:04 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "collectedAt": "2026-12-24T10:04:36+09:00",
      "note": ""
    },
    {
      "id": "us10y",
      "group": "채권금리",
      "name": "미국 국채 10년",
      "unit": "%",
      "value": 5.015,
      "change": -0.013,
      "changePct": "확인 필요",
      "open": 5.017,
      "high": 5.02,
      "low": 5.015,
      "asOf": "2026-12-23 20:04 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "collectedAt": "2026-12-24T10:04:36+09:00",
      "note": "금리는 등락률 미사용"
    },
    {
      "id": "kr3y",
      "group": "채권금리",
      "name": "한국 국고채 3년",
      "unit": "%",
      "value": 3.466,
      "change": -0.009,
      "changePct": "확인 필요",
      "open": 3.477,
      "high": 3.487,
      "low": 3.462,
      "asOf": "2026-12-23 16:17 시세 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "collectedAt": "2026-12-24T10:04:36+09:00",
      "note": "금리는 등락률 미사용"
    },
    {
      "id": "krcorp3y",
      "group": "채권금리",
      "name": "한국 회사채 3년 (AA-)",
      "unit": "%",
      "value": 4.15,
      "change": -0.012,
      "changePct": "확인 필요",
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-23 일별 금리 (한국은행)",
      "source": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "ohlcSource": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "collectedAt": "2026-12-24T10:04:36+09:00",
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
      "asOf": "2026-12-21 일별 금리 (한국은행)",
      "source": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "ohlcSource": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "collectedAt": "2026-12-24T10:04:36+09:00",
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
      "collectedAt": "2026-12-24T10:04:36+09:00",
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
      "value": 3629.2,
      "change": 10.6,
      "changePct": 0.29,
      "open": 3641.6,
      "high": 3644.3,
      "low": 3628.3,
      "asOf": "2026-12-23 19:54 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "collectedAt": "2026-12-24T10:04:36+09:00",
      "note": ""
    },
    {
      "id": "silver",
      "group": "원자재",
      "name": "은",
      "unit": "달러/oz",
      "value": 42.08,
      "change": 0.27,
      "changePct": 0.65,
      "open": 42.3,
      "high": 42.41,
      "low": 42.06,
      "asOf": "2026-12-23 19:54 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "collectedAt": "2026-12-24T10:04:36+09:00",
      "note": ""
    },
    {
      "id": "wti",
      "group": "원자재",
      "name": "WTI 유가",
      "unit": "달러/배럴",
      "value": 81.12,
      "change": -0.17,
      "changePct": -0.21,
      "open": 81.18,
      "high": 81.29,
      "low": 81.12,
      "asOf": "2026-12-23 19:54 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "collectedAt": "2026-12-24T10:04:36+09:00",
      "note": ""
    },
    {
      "id": "btc",
      "group": "암호화폐",
      "name": "비트코인",
      "unit": "달러",
      "value": 46900.75,
      "change": -101.37,
      "changePct": -0.22,
      "open": 46991.5,
      "high": 49477,
      "low": 46079.75,
      "asOf": "2026-12-23 20:04 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "collectedAt": "2026-12-24T10:04:36+09:00",
      "note": ""
    },
    {
      "id": "eth",
      "group": "암호화폐",
      "name": "이더리움",
      "unit": "달러",
      "value": 1520.03,
      "change": -3.8,
      "changePct": -0.25,
      "open": 1522.27,
      "high": 1582.28,
      "low": 1482.2,
      "asOf": "2026-12-23 20:04 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "collectedAt": "2026-12-24T10:04:36+09:00",
      "note": ""
    },
    {
      "id": "bnb",
      "group": "암호화폐",
      "name": "BNB",
      "unit": "달러",
      "value": 452.2,
      "change": -4.9,
      "changePct": -1.07,
      "open": 457.1,
      "high": 457.2,
      "low": 445,
      "asOf": "2026-12-24 10:04 시세 (한국 시간, 24시간 기준)",
      "source": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "ohlcSource": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "collectedAt": "2026-12-24T10:04:36+09:00",
      "note": "USDT 기준 시세"
    },
    {
      "id": "us-aapl",
      "group": "미국 시총 TOP 10",
      "name": "1. 애플 · AAPL",
      "unit": "달러",
      "value": 342.43,
      "change": 0.89,
      "changePct": 0.26,
      "open": 342.47,
      "high": 343.11,
      "low": 340.38,
      "asOf": "2026-12-23 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "collectedAt": "2026-12-24T10:04:36+09:00",
      "note": "",
      "marketCap": "4.98조 달러"
    },
    {
      "id": "us-googl",
      "group": "미국 시총 TOP 10",
      "name": "2. 알파벳 · GOOGL",
      "unit": "달러",
      "value": 289.42,
      "change": -0.5,
      "changePct": -0.17,
      "open": 289.69,
      "high": 290.25,
      "low": 286.89,
      "asOf": "2026-12-23 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "collectedAt": "2026-12-24T10:04:36+09:00",
      "note": "",
      "marketCap": "3.47조 달러"
    },
    {
      "id": "us-msft",
      "group": "미국 시총 TOP 10",
      "name": "3. 마이크로소프트 · MSFT",
      "unit": "달러",
      "value": 460.21,
      "change": 1.3,
      "changePct": 0.28,
      "open": 458.58,
      "high": 460.32,
      "low": 454.6,
      "asOf": "2026-12-23 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "collectedAt": "2026-12-24T10:04:36+09:00",
      "note": "",
      "marketCap": "3.42조 달러"
    },
    {
      "id": "us-nvda",
      "group": "미국 시총 TOP 10",
      "name": "4. 엔비디아 · NVDA",
      "unit": "달러",
      "value": 140.81,
      "change": 5.88,
      "changePct": 4.36,
      "open": 133.91,
      "high": 141.33,
      "low": 133.61,
      "asOf": "2026-12-23 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "collectedAt": "2026-12-24T10:04:36+09:00",
      "note": "",
      "marketCap": "3.38조 달러"
    },
    {
      "id": "us-amzn",
      "group": "미국 시총 TOP 10",
      "name": "5. 아마존 · AMZN",
      "unit": "달러",
      "value": 273.24,
      "change": 0.41,
      "changePct": 0.15,
      "open": 273.1,
      "high": 273.5,
      "low": 270.01,
      "asOf": "2026-12-23 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "collectedAt": "2026-12-24T10:04:36+09:00",
      "note": "",
      "marketCap": "2.96조 달러"
    },
    {
      "id": "us-avgo",
      "group": "미국 시총 TOP 10",
      "name": "6. 브로드컴 · AVGO",
      "unit": "달러",
      "value": 399.65,
      "change": 10.71,
      "changePct": 2.75,
      "open": 385.31,
      "high": 400.68,
      "low": 384,
      "asOf": "2026-12-23 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "collectedAt": "2026-12-24T10:04:36+09:00",
      "note": "",
      "marketCap": "1.91조 달러"
    },
    {
      "id": "us-meta",
      "group": "미국 시총 TOP 10",
      "name": "7. 메타 · META",
      "unit": "달러",
      "value": 730.22,
      "change": -1.82,
      "changePct": -0.25,
      "open": 735.03,
      "high": 737,
      "low": 722.76,
      "asOf": "2026-12-23 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "collectedAt": "2026-12-24T10:04:36+09:00",
      "note": "",
      "marketCap": "1.90조 달러"
    },
    {
      "id": "us-tsla",
      "group": "미국 시총 TOP 10",
      "name": "8. 테슬라 · TSLA",
      "unit": "달러",
      "value": 394.02,
      "change": 1.86,
      "changePct": 0.47,
      "open": 391.64,
      "high": 394.99,
      "low": 385.16,
      "asOf": "2026-12-23 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "collectedAt": "2026-12-24T10:04:36+09:00",
      "note": "",
      "marketCap": "1.56조 달러"
    },
    {
      "id": "us-brkb",
      "group": "미국 시총 TOP 10",
      "name": "9. 버크셔 해서웨이 · BRK.B",
      "unit": "달러",
      "value": 585.42,
      "change": 1.25,
      "changePct": 0.21,
      "open": 587.39,
      "high": 588.49,
      "low": 584.87,
      "asOf": "2026-12-23 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "collectedAt": "2026-12-24T10:04:36+09:00",
      "note": "",
      "marketCap": "1.26조 달러"
    },
    {
      "id": "us-lly",
      "group": "미국 시총 TOP 10",
      "name": "10. 일라이 릴리 · LLY",
      "unit": "달러",
      "value": 1329.23,
      "change": 7.51,
      "changePct": 0.57,
      "open": 1329.41,
      "high": 1334.18,
      "low": 1320.55,
      "asOf": "2026-12-23 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "collectedAt": "2026-12-24T10:04:36+09:00",
      "note": "",
      "marketCap": "1.25조 달러"
    },
    {
      "id": "kr-005930",
      "group": "한국 시총 TOP 10",
      "name": "1. 삼성전자",
      "unit": "원",
      "value": 182100,
      "change": 1300,
      "changePct": 0.72,
      "open": 184100,
      "high": 184800,
      "low": 181600,
      "decimals": 0,
      "asOf": "2026-12-24 10:04 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "collectedAt": "2026-12-24T10:04:36+09:00",
      "note": "",
      "marketCap": "1,064조 6,073억원"
    },
    {
      "id": "kr-000660",
      "group": "한국 시총 TOP 10",
      "name": "2. SK하이닉스",
      "unit": "원",
      "value": 1176000,
      "change": -1000,
      "changePct": -0.08,
      "open": 1198000,
      "high": 1208000,
      "low": 1175000,
      "decimals": 0,
      "asOf": "2026-12-24 10:04 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "collectedAt": "2026-12-24T10:04:36+09:00",
      "note": "",
      "marketCap": "831조 1,957억원"
    },
    {
      "id": "kr-402340",
      "group": "한국 시총 TOP 10",
      "name": "3. SK스퀘어",
      "unit": "원",
      "value": 702000,
      "change": 8000,
      "changePct": 1.15,
      "open": 708000,
      "high": 716000,
      "low": 701000,
      "decimals": 0,
      "asOf": "2026-12-24 10:04 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "collectedAt": "2026-12-24T10:04:36+09:00",
      "note": "",
      "marketCap": "92조 6,106억원"
    },
    {
      "id": "kr-373220",
      "group": "한국 시총 TOP 10",
      "name": "4. LG에너지솔루션",
      "unit": "원",
      "value": 344000,
      "change": -5500,
      "changePct": -1.57,
      "open": 352500,
      "high": 352500,
      "low": 342500,
      "decimals": 0,
      "asOf": "2026-12-24 10:04 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "collectedAt": "2026-12-24T10:04:36+09:00",
      "note": "",
      "marketCap": "80조 4,960억원"
    },
    {
      "id": "kr-207940",
      "group": "한국 시총 TOP 10",
      "name": "5. 삼성바이오로직스",
      "unit": "원",
      "value": 1442000,
      "change": 2000,
      "changePct": 0.14,
      "open": 1440000,
      "high": 1448000,
      "low": 1429000,
      "decimals": 0,
      "asOf": "2026-12-24 10:04 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "collectedAt": "2026-12-24T10:04:36+09:00",
      "note": "",
      "marketCap": "70조 249억원"
    },
    {
      "id": "kr-009150",
      "group": "한국 시총 TOP 10",
      "name": "6. 삼성전기",
      "unit": "원",
      "value": 931000,
      "change": 2000,
      "changePct": 0.22,
      "open": 945000,
      "high": 953000,
      "low": 927000,
      "decimals": 0,
      "asOf": "2026-12-24 10:04 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "collectedAt": "2026-12-24T10:04:36+09:00",
      "note": "",
      "marketCap": "69조 5,398억원"
    },
    {
      "id": "kr-005380",
      "group": "한국 시총 TOP 10",
      "name": "7. 현대차",
      "unit": "원",
      "value": 327000,
      "change": 10500,
      "changePct": 3.32,
      "open": 320000,
      "high": 338000,
      "low": 314500,
      "decimals": 0,
      "asOf": "2026-12-24 10:04 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "collectedAt": "2026-12-24T10:04:36+09:00",
      "note": "",
      "marketCap": "66조 5,335억원"
    },
    {
      "id": "kr-032830",
      "group": "한국 시총 TOP 10",
      "name": "8. 삼성생명",
      "unit": "원",
      "value": 276500,
      "change": -4000,
      "changePct": -1.43,
      "open": 283000,
      "high": 285500,
      "low": 276000,
      "decimals": 0,
      "asOf": "2026-12-24 10:04 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "collectedAt": "2026-12-24T10:04:36+09:00",
      "note": "",
      "marketCap": "55조 3,000억원"
    },
    {
      "id": "kr-028260",
      "group": "한국 시총 TOP 10",
      "name": "9. 삼성물산",
      "unit": "원",
      "value": 321000,
      "change": 2500,
      "changePct": 0.78,
      "open": 322500,
      "high": 325000,
      "low": 318500,
      "decimals": 0,
      "asOf": "2026-12-24 10:04 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/028260"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/028260"
      },
      "collectedAt": "2026-12-24T10:04:36+09:00",
      "note": "",
      "marketCap": "52조 558억원"
    },
    {
      "id": "kr-105560",
      "group": "한국 시총 TOP 10",
      "name": "10. KB금융",
      "unit": "원",
      "value": 143600,
      "change": 900,
      "changePct": 0.63,
      "open": 143400,
      "high": 144700,
      "low": 142800,
      "decimals": 0,
      "asOf": "2026-12-24 10:04 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "collectedAt": "2026-12-24T10:04:36+09:00",
      "note": "",
      "marketCap": "50조 9,332억원"
    }
  ],
  "news": [
    {
      "title": "뉴욕증시, 트럼프 반도체 수출통제법 반대에 기술주 매수세 유입",
      "press": "세이프머니",
      "url": "https://news.google.com/rss/articles/CBMibkFVX3lxTE1IVVZOMHRyYXk0RlJaNGxraHRydEhNMHRrcnRrcUdvUVlUMTRlS1YtektBV0t6TXhMY1hSQ3N1VTZhbjNDRk00c2ExU1pqdm9UamdMUEhIX2U4a3NDYmoxX0d1bHFLNU5jazFIa3ln?oc=5",
      "publishedAt": "2026-12-24",
      "collectedAt": "2026-12-24T10:04:36+09:00"
    },
    {
      "title": "[오늘의 원화] 달러-원 1,338.3원 출발…전 거래일 마감보다 0.6원 낮게",
      "press": "토큰포스트",
      "url": "https://news.google.com/rss/articles/CBMiWEFVX3lxTE9NangtYTVjQVhleS1RLU1YdlF2OTdEWjV4eEppQ3NoLVpNd19JYjJTT0FGNkF6emRTWG1IMFBzRWprSlQzVm9DdUNQQWgtXy1pVDRlNWktUGnSAV5BVV95cUxPeF9MNnhBbU5iVU1WWEdxdDNfZ1ljR1NXY21KRXU2Y1RGaTd1b1QzN1ZCZmJTNy1KQ3ViT1lKX1ZEbVUxZUFxUlVXZExlN3BkeFpZVjl5M09BZXVXaE9R?oc=5",
      "publishedAt": "2026-12-24",
      "collectedAt": "2026-12-24T10:04:36+09:00"
    },
    {
      "title": "뉴욕증시, 기술주 강세에 상승 마감",
      "press": "컨슈머타임스",
      "url": "https://news.google.com/rss/articles/CBMiakFVX3lxTE43NGtrWjk2SWZLM3VseEpIalE3WnpJY29JamdaQlRTVExORk02UHNMMGI4QmVVb19PYXVsYjBIUzNuMDRIMkc2MjI0dUFVYTBlelRMWjJKWklwajR4cVBfSlk4Vm5GTFJfMFE?oc=5",
      "publishedAt": "2026-12-24",
      "collectedAt": "2026-12-24T10:04:36+09:00"
    },
    {
      "title": "[3분증시] 뉴욕증시, 동반 상승 마감…다우 5만선 회복",
      "press": "연합뉴스TV",
      "url": "https://news.google.com/rss/articles/CBMiZ0FVX3lxTE5BRnlVZDRicmozcUMzc0dHZ09GcEo2eWZPNk50VGRPb0sxREFsMWg5QUcxSU5GYVJlb29pbE9ndjQ5QmlUbGFYTFF2anFHVXhrVlJQaVQ3WTQyblVvNnNwc25OQUxKOEE?oc=5",
      "publishedAt": "2026-12-24",
      "collectedAt": "2026-12-24T10:04:36+09:00"
    },
    {
      "title": "물가는 뜨겁고 유가는 내렸다…뉴욕증시, 성탄절 앞두고 일제히 상승",
      "press": "https://www.theconnectmoney.com/",
      "url": "https://news.google.com/rss/articles/CBMiYEFVX3lxTE5qaHlZeUZFdGF5RmNPdk5jR09WV2RlRVFjRXpaYlV4Um5VVnJ3am85M3k1UTJGTEIybGxHUzNuNjRQMmRQNXRvN25QeV90MU52bWVUQmt5aU5UUDdCX1l2Yw?oc=5",
      "publishedAt": "2026-12-24",
      "collectedAt": "2026-12-24T10:04:36+09:00"
    },
    {
      "title": "[오늘의 글로벌마켓] 뉴욕증시, 기술주 중심 강세...3대지수 상승세",
      "press": "오피니언뉴스",
      "url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE1PNnRIVGVuVkYxWGRpMEtkUzMzcWhYVHJxRG02WmpTdWtQUFF0Q19tZE95cTNMN3pudUVlbWpwVmNtWi1oclNFWTIyUllYRnpYSEVJSVNFZXdKRUVfa3FIOHhjcDNQNkxlTmRIMFR0R28?oc=5",
      "publishedAt": "2026-12-24",
      "collectedAt": "2026-12-24T10:04:36+09:00"
    },
    {
      "title": "뉴욕증시, 기술주 강세에 3대 지수 상승 마감",
      "press": "MBC 뉴스",
      "url": "https://news.google.com/rss/articles/CBMie0FVX3lxTE8yVVd3Wi1vU1l3TzE0Tl9HR3I3R18tT3JaZ2plMEs1akY1MkQ4LWxTckptbmc5Y1p1THBRaF9ESTJJX3VSckJCTVJqN09KcjdxRE1nOVluU2VjeWF6ekxyU09MUHl6UGpqT0VDWXpQVTRGNWFyeFpnbFVuUdIBe0FVX3lxTE9LMlFMcGJBT1g5aGlQSUdGSUk5VzV6WG9xelJuR2VrVGtERXRkd2NYOUlEa2lzUXhjTzhIY1pmRm42MENHUTRnWXRkTUJBQ09oRXdHT2JlcVA0dzJOQjJNS2ZmQzM3UTlqbXJDYlN6bFZkS0I1THZZa3Uzbw?oc=5",
      "publishedAt": "2026-12-24",
      "collectedAt": "2026-12-24T10:04:36+09:00"
    },
    {
      "title": "[개장] 뉴욕증시, 미·중 무역 휴전 연장에 반도체 반등..다우 5만 회복",
      "press": "알파경제",
      "url": "https://news.google.com/rss/articles/CBMibkFVX3lxTE9FWmd3ejN1MWNDblhxa2JaRjVaeEhCd2JqVXVIRjhCZHNzUU85c3R5YWo0VmpJSm5GeGo4cW56RFh4MXBxM2tUT3pBNXFCYkgtaHp3NzAzYzRsQm1DQVdhbllGREgwanlHMkd3MzdR?oc=5",
      "publishedAt": "2026-12-24",
      "collectedAt": "2026-12-24T10:04:36+09:00"
    },
    {
      "title": "뉴욕증시, PCE 부담 딛고 반등···미·중 휴전 연장에 상승폭 확대",
      "press": "글로벌E",
      "url": "https://news.google.com/rss/articles/CBMia0FVX3lxTE11elE5NndwaTl2blNkRUNfR19JUy0xWHRFVmx5Wk0zZWF1bkZWZ29oMDlaazVaMk9ZakNWSnNLT1I3VDBKSTFyVTg4cTUwYmV6Rl9jWXlTajNtZl9mdndoalZQdmpVWF9PNExr0gFvQVVfeXFMTXBqV3dPdlNxOEJwZERfOWJMVS1kR2Y2V2hSS0N1OFl5Umd6WjJjNGE0cE5OaktvWTBNazdxM0lBQ2M3aUZPWGpJbGZfckVQZGhRcFNjUldzdkd0TldKdVVqRURDYmhYTUhlTFBwMXhR?oc=5",
      "publishedAt": "2026-12-24",
      "collectedAt": "2026-12-24T10:04:36+09:00"
    },
    {
      "title": "[마감시황]코스피, 기관 매수세에 1% 반등…5,223.44 마감",
      "press": "남도일보",
      "url": "https://news.google.com/rss/articles/CBMibEFVX3lxTE5DM0pkWVg2N0tMeUptRHlJMFVtVDRiTGwwWHprNDhHMklrZklERnUtczZTVXZXNDN0UjdqUnZueHA4cWs0dExBN1RFampELWFmVjlBR295Ry0zc3J0RTRQQ3lZd1htbF84U2dGa9IBcEFVX3lxTE9KZjREQ3ZjMDh6T1Z2SDBIZUJtRGdCdFA2ZUp3aFktOUhxVHNZcm16emFOX053TnBDN2VIQ3o5T2Z4Tm9ZXzl3akNDbTRMemg4YU1hUkxISEduN0hZVTU4NV9TaVhQYkVZcm5iaUk3bXU?oc=5",
      "publishedAt": "2026-12-23",
      "collectedAt": "2026-12-24T10:04:36+09:00"
    },
    {
      "title": "[외환-마감] 연말 거래량 감소에 약보합…1,330원 후반",
      "press": "연합인포맥스",
      "url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE5HbzBKcUFwXzVMM0pNc0tXRkR6LUNjVkJaSEVFT01LQnpSREFIaUVGcEs3dG1qcnJlLWFCMEFYNVFKTnQwa3RTVk5xYnk4NEhRV0FNejdjUThwb3R6WTc3b2hiYmtfMWlGN3RldWI3VV8?oc=5",
      "publishedAt": "2026-12-23",
      "collectedAt": "2026-12-24T10:04:36+09:00"
    },
    {
      "title": "[외환] 강달러에 묶인 환율…1338.9원으로 소폭 하락",
      "press": "자본시장뉴스",
      "url": "https://news.google.com/rss/articles/CBMiaEFVX3lxTFBuOFRmVjdhcldhOVhaNlp0RmV3TVRFay0yaGU1UUN1YkVUMkFRWWdiZXlxUUZ5VXNlYjlmeEFsWk5zeklTNXdlTl80Sm5DQ2wzTU1Ia2djMVJMU3k1RjhEWEd4SzdjVXhq?oc=5",
      "publishedAt": "2026-12-23",
      "collectedAt": "2026-12-24T10:04:36+09:00"
    },
    {
      "title": "All 6 Big Bank Stocks Are Losing in a Winning Year for the S&P 500",
      "press": "24/7 Wall St.",
      "url": "https://news.google.com/rss/articles/CBMirgFBVV95cUxPRzZ1cHpFOFBFSzJBLWZKbWVCeTNzMllwdGR6bmY4d1BxZ1ZzaDBtRW1MRnFSdV9lUklOOTJRcE5WQnRyc25WMlJPMmNkNzV0Y0ttSk1kd0FzaWZ1XzF4MC1OWVZkRmh1OVoxUGU4elQ1c1UzdTg1Y2JBVFk0dUpMMUFXVjhBRVhST0E4RGN1STcydko0MHdvR3lhNTNKclNNc0tKUVlUbzEyNXdhNGc?oc=5",
      "publishedAt": "2026-12-24",
      "collectedAt": "2026-12-24T10:04:36+09:00"
    },
    {
      "title": "“Buy, Buy, Buy”: Jim Cramer Backs Josh Brown’s Bet on IBM Stock",
      "press": "24/7 Wall St.",
      "url": "https://news.google.com/rss/articles/CBMiowFBVV95cUxNbFE1MWVVZTVwSFVyQmNXcDRfWTNJZ0NsalhROVI5MUxwVzB2VXAyUXI0QklrUjA2aWdmcGx2dmJzTFkyYmtnVjhjeUN6WkVBUjVSakFqbkF4bTNGdTBTSzNtbXREaFVBaGRfNjRRMncxNVBqdDNNOXpkaHp1dU03OEtZZl9vUWUyWEx3QW9tVzdEM3JGYzJaeFpsYjZ0VHp3dy1J?oc=5",
      "publishedAt": "2026-12-24",
      "collectedAt": "2026-12-24T10:04:36+09:00"
    },
    {
      "title": "THE CLOSING BELL: Tech stocks fall and help break Wall Street’s 4-day winning streak",
      "press": "WPTF",
      "url": "https://news.google.com/rss/articles/CBMitgFBVV95cUxOblBUTC15eGRDcTZqTnh4VmZwdjdnWFJBVVFkYjFuNmx2WWNSNmNtOEo3MjY0NDRuTmQ1SUdFSVhUTWlhbTdYRnIzem8yRTVMSHliOUVtRDF3bEhNRHNPby15bHVYb0tMQVRjYjV1TTlNSmdsTE9sR1RUbGtVRnZlcjBWb3JfcHVVeGktdFBFX1RqeHdhTmhwbzFna2ZRalNGVHNOUVFQcjFTeHRZenVGc0J4Yjh0dw?oc=5",
      "publishedAt": "2026-12-23",
      "collectedAt": "2026-12-24T10:04:36+09:00"
    }
  ]
};
