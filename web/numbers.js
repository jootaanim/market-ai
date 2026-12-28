// 시황 현황판 숫자 파일 (GitHub Actions가 5분마다 자동 생성)
// - 시세: CNBC 시세 데이터(지연 시세일 수 있음), 뉴스: Google 뉴스 RSS
// - 가져오지 못한 지표는 이전 값을 그대로 두며, 그 값의 asOf·collectedAt이 함께 남는다.
window.MARKET_DATA = {
  "generatedAt": "2026-12-29T02:50:59+09:00",
  "metrics": [
    {
      "id": "kospi",
      "group": "주식",
      "name": "코스피",
      "unit": "pt",
      "value": 5139.09,
      "change": -107.34,
      "changePct": -2.05,
      "open": 5173.2,
      "high": 5234.55,
      "low": 5125.49,
      "asOf": "2026-12-28 종가 (한국 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "collectedAt": "2026-12-29T02:50:59+09:00",
      "note": ""
    },
    {
      "id": "kosdaq",
      "group": "주식",
      "name": "코스닥",
      "unit": "pt",
      "value": 737.7,
      "change": 0.47,
      "changePct": 0.06,
      "open": 730.41,
      "high": 745.32,
      "low": 725.46,
      "asOf": "2026-12-28 종가 (한국 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "collectedAt": "2026-12-29T02:50:59+09:00",
      "note": ""
    },
    {
      "id": "sp500",
      "group": "주식",
      "name": "S&P 500",
      "unit": "pt",
      "value": 7403.99,
      "change": -26.94,
      "changePct": -0.36,
      "open": 7395,
      "high": 7408.61,
      "low": 7379.1,
      "asOf": "2026-12-28 12:50 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "collectedAt": "2026-12-29T02:50:59+09:00",
      "note": ""
    },
    {
      "id": "nasdaq",
      "group": "주식",
      "name": "나스닥 종합",
      "unit": "pt",
      "value": 24998.37,
      "change": -188.78,
      "changePct": -0.75,
      "open": 25031.82,
      "high": 25048.32,
      "low": 24879.4,
      "asOf": "2026-12-28 12:50 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "collectedAt": "2026-12-29T02:50:59+09:00",
      "note": ""
    },
    {
      "id": "dow",
      "group": "주식",
      "name": "다우 존스",
      "unit": "pt",
      "value": 50513.29,
      "change": -25.86,
      "changePct": -0.05,
      "open": 50455.94,
      "high": 50520.13,
      "low": 50309.73,
      "asOf": "2026-12-28 12:50 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "collectedAt": "2026-12-29T02:50:59+09:00",
      "note": ""
    },
    {
      "id": "ndx",
      "group": "주식",
      "name": "나스닥 100",
      "unit": "pt",
      "value": 27790.53,
      "change": -212.98,
      "changePct": -0.76,
      "open": 27814.03,
      "high": 27859.72,
      "low": 27651.71,
      "asOf": "2026-12-28 12:50 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "collectedAt": "2026-12-29T02:50:59+09:00",
      "note": ""
    },
    {
      "id": "usdkrw",
      "group": "환율",
      "name": "원/달러 (USD)",
      "unit": "원",
      "value": 1338.73,
      "change": 5.93,
      "changePct": 0.44,
      "open": 1332.8,
      "high": 1341.5,
      "low": 1333.28,
      "asOf": "2026-12-28 12:50 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "collectedAt": "2026-12-29T02:50:59+09:00",
      "note": ""
    },
    {
      "id": "jpykrw",
      "group": "환율",
      "name": "원/엔 (100엔)",
      "unit": "원",
      "value": 822.87,
      "change": -0.2,
      "changePct": -0.02,
      "open": 823.22,
      "high": 826.39,
      "low": 821.15,
      "asOf": "2026-12-28 12:50 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "collectedAt": "2026-12-29T02:50:59+09:00",
      "note": ""
    },
    {
      "id": "eurkrw",
      "group": "환율",
      "name": "원/유로 (EUR)",
      "unit": "원",
      "value": 1427.76,
      "change": 2.2,
      "changePct": 0.15,
      "open": 1425.16,
      "high": 1433.11,
      "low": 1425.37,
      "asOf": "2026-12-28 12:50 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "collectedAt": "2026-12-29T02:50:59+09:00",
      "note": ""
    },
    {
      "id": "us10y",
      "group": "채권금리",
      "name": "미국 국채 10년",
      "unit": "%",
      "value": 5.038,
      "change": 0.006,
      "changePct": "확인 필요",
      "open": 5.02,
      "high": 5.042,
      "low": 4.995,
      "asOf": "2026-12-28 12:50 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "collectedAt": "2026-12-29T02:50:59+09:00",
      "note": "금리는 등락률 미사용"
    },
    {
      "id": "kr3y",
      "group": "채권금리",
      "name": "한국 국고채 3년",
      "unit": "%",
      "value": 3.456,
      "change": 0,
      "changePct": "확인 필요",
      "open": 3.465,
      "high": 3.476,
      "low": 3.454,
      "asOf": "2026-12-28 16:15 시세 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "collectedAt": "2026-12-29T02:50:59+09:00",
      "note": "금리는 등락률 미사용"
    },
    {
      "id": "krcorp3y",
      "group": "채권금리",
      "name": "한국 회사채 3년 (AA-)",
      "unit": "%",
      "value": 4.139,
      "change": -0.004,
      "changePct": "확인 필요",
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-28 일별 금리 (한국은행)",
      "source": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "ohlcSource": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "collectedAt": "2026-12-29T02:50:59+09:00",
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
      "asOf": "2026-12-26 일별 금리 (한국은행)",
      "source": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "ohlcSource": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "collectedAt": "2026-12-29T02:50:59+09:00",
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
      "collectedAt": "2026-12-29T02:50:59+09:00",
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
      "value": 3600.2,
      "change": -46.5,
      "changePct": -1.28,
      "open": 3659.7,
      "high": 3659.9,
      "low": 3594.1,
      "asOf": "2026-12-28 12:40 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "collectedAt": "2026-12-29T02:50:59+09:00",
      "note": ""
    },
    {
      "id": "silver",
      "group": "원자재",
      "name": "은",
      "unit": "달러/oz",
      "value": 41.86,
      "change": -0.89,
      "changePct": -2.09,
      "open": 43.23,
      "high": 43.24,
      "low": 41.67,
      "asOf": "2026-12-28 12:40 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "collectedAt": "2026-12-29T02:50:59+09:00",
      "note": ""
    },
    {
      "id": "wti",
      "group": "원자재",
      "name": "WTI 유가",
      "unit": "달러/배럴",
      "value": 79.52,
      "change": -1.41,
      "changePct": -1.74,
      "open": 80.93,
      "high": 82.18,
      "low": 79.35,
      "asOf": "2026-12-28 12:40 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "collectedAt": "2026-12-29T02:50:59+09:00",
      "note": ""
    },
    {
      "id": "btc",
      "group": "암호화폐",
      "name": "비트코인",
      "unit": "달러",
      "value": 48518.64,
      "change": -1216.22,
      "changePct": -2.45,
      "open": 49734.86,
      "high": 49881,
      "low": 47670,
      "asOf": "2026-12-28 12:50 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "collectedAt": "2026-12-29T02:50:59+09:00",
      "note": ""
    },
    {
      "id": "eth",
      "group": "암호화폐",
      "name": "이더리움",
      "unit": "달러",
      "value": 1540.7,
      "change": -48.26,
      "changePct": -3.04,
      "open": 1588.48,
      "high": 1594.09,
      "low": 1521.96,
      "asOf": "2026-12-28 12:50 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "collectedAt": "2026-12-29T02:50:59+09:00",
      "note": ""
    },
    {
      "id": "bnb",
      "group": "암호화폐",
      "name": "BNB",
      "unit": "달러",
      "value": 458.5,
      "change": -11.4,
      "changePct": -2.43,
      "open": 469.9,
      "high": 473,
      "low": 451.6,
      "asOf": "2026-12-29 02:51 시세 (한국 시간, 24시간 기준)",
      "source": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "ohlcSource": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "collectedAt": "2026-12-29T02:50:59+09:00",
      "note": "USDT 기준 시세"
    },
    {
      "id": "us-aapl",
      "group": "미국 시총 TOP 10",
      "name": "1. 애플 · AAPL",
      "unit": "달러",
      "value": 344.66,
      "change": -1.02,
      "changePct": -0.29,
      "open": 346.92,
      "high": 347.99,
      "low": 342.7,
      "asOf": "2026-12-28 12:50 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "collectedAt": "2026-12-29T02:50:59+09:00",
      "note": "",
      "marketCap": "5.01조 달러"
    },
    {
      "id": "us-googl",
      "group": "미국 시총 TOP 10",
      "name": "2. 알파벳 · GOOGL",
      "unit": "달러",
      "value": 289.5,
      "change": -3.41,
      "changePct": -1.16,
      "open": 289.3,
      "high": 289.82,
      "low": 287.11,
      "asOf": "2026-12-28 12:51 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "collectedAt": "2026-12-29T02:50:59+09:00",
      "note": "",
      "marketCap": "3.47조 달러"
    },
    {
      "id": "us-msft",
      "group": "미국 시총 TOP 10",
      "name": "3. 마이크로소프트 · MSFT",
      "unit": "달러",
      "value": 464.97,
      "change": -1.67,
      "changePct": -0.36,
      "open": 465.92,
      "high": 467.08,
      "low": 461.62,
      "asOf": "2026-12-28 12:51 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "collectedAt": "2026-12-29T02:50:59+09:00",
      "note": "",
      "marketCap": "3.45조 달러"
    },
    {
      "id": "us-nvda",
      "group": "미국 시총 TOP 10",
      "name": "4. 엔비디아 · NVDA",
      "unit": "달러",
      "value": 139.97,
      "change": -1.87,
      "changePct": -1.31,
      "open": 138.66,
      "high": 140.93,
      "low": 137.71,
      "asOf": "2026-12-28 12:51 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "collectedAt": "2026-12-29T02:50:59+09:00",
      "note": "",
      "marketCap": "3.36조 달러"
    },
    {
      "id": "us-amzn",
      "group": "미국 시총 TOP 10",
      "name": "5. 아마존 · AMZN",
      "unit": "달러",
      "value": 273.49,
      "change": -0.72,
      "changePct": -0.26,
      "open": 272.14,
      "high": 274.95,
      "low": 271.9,
      "asOf": "2026-12-28 12:51 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "collectedAt": "2026-12-29T02:50:59+09:00",
      "note": "",
      "marketCap": "2.96조 달러"
    },
    {
      "id": "us-avgo",
      "group": "미국 시총 TOP 10",
      "name": "6. 브로드컴 · AVGO",
      "unit": "달러",
      "value": 397.74,
      "change": -0.64,
      "changePct": -0.16,
      "open": 398.72,
      "high": 400.5,
      "low": 393.62,
      "asOf": "2026-12-28 12:50 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "collectedAt": "2026-12-29T02:50:59+09:00",
      "note": "",
      "marketCap": "1.90조 달러"
    },
    {
      "id": "us-meta",
      "group": "미국 시총 TOP 10",
      "name": "7. 메타 · META",
      "unit": "달러",
      "value": 727.94,
      "change": -8.95,
      "changePct": -1.21,
      "open": 726.4,
      "high": 730.7,
      "low": 722,
      "asOf": "2026-12-28 12:51 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "collectedAt": "2026-12-29T02:50:59+09:00",
      "note": "",
      "marketCap": "1.89조 달러"
    },
    {
      "id": "us-tsla",
      "group": "미국 시총 TOP 10",
      "name": "8. 테슬라 · TSLA",
      "unit": "달러",
      "value": 382.81,
      "change": -10.71,
      "changePct": -2.72,
      "open": 389.03,
      "high": 391.25,
      "low": 379.78,
      "asOf": "2026-12-28 12:51 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "collectedAt": "2026-12-29T02:50:59+09:00",
      "note": "",
      "marketCap": "1.51조 달러"
    },
    {
      "id": "us-brkb",
      "group": "미국 시총 TOP 10",
      "name": "9. 버크셔 해서웨이 · BRK.B",
      "unit": "달러",
      "value": 590.87,
      "change": 3.03,
      "changePct": 0.52,
      "open": 588.33,
      "high": 591.53,
      "low": 588.33,
      "asOf": "2026-12-28 12:50 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "collectedAt": "2026-12-29T02:50:59+09:00",
      "note": "",
      "marketCap": "1.27조 달러"
    },
    {
      "id": "us-lly",
      "group": "미국 시총 TOP 10",
      "name": "10. 일라이 릴리 · LLY",
      "unit": "달러",
      "value": 1352.62,
      "change": 2.81,
      "changePct": 0.21,
      "open": 1347.48,
      "high": 1353.02,
      "low": 1340.07,
      "asOf": "2026-12-28 12:51 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "collectedAt": "2026-12-29T02:50:59+09:00",
      "note": "",
      "marketCap": "1.27조 달러"
    },
    {
      "id": "kr-005930",
      "group": "한국 시총 TOP 10",
      "name": "1. 삼성전자",
      "unit": "원",
      "value": 179100,
      "change": -4600,
      "changePct": -2.5,
      "open": 183700,
      "high": 184100,
      "low": 178500,
      "decimals": 0,
      "asOf": "2026-12-28 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "collectedAt": "2026-12-29T02:50:59+09:00",
      "note": "",
      "marketCap": "1,047조 685억원"
    },
    {
      "id": "kr-000660",
      "group": "한국 시총 TOP 10",
      "name": "2. SK하이닉스",
      "unit": "원",
      "value": 1119000,
      "change": -59000,
      "changePct": -5.01,
      "open": 1178000,
      "high": 1178000,
      "low": 1113000,
      "decimals": 0,
      "asOf": "2026-12-28 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "collectedAt": "2026-12-29T02:50:59+09:00",
      "note": "",
      "marketCap": "790조 9,082억원"
    },
    {
      "id": "kr-402340",
      "group": "한국 시총 TOP 10",
      "name": "3. SK스퀘어",
      "unit": "원",
      "value": 684000,
      "change": -30000,
      "changePct": -4.2,
      "open": 712000,
      "high": 714000,
      "low": 680000,
      "decimals": 0,
      "asOf": "2026-12-28 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "collectedAt": "2026-12-29T02:50:59+09:00",
      "note": "",
      "marketCap": "90조 2,360억원"
    },
    {
      "id": "kr-373220",
      "group": "한국 시총 TOP 10",
      "name": "4. LG에너지솔루션",
      "unit": "원",
      "value": 340000,
      "change": 1500,
      "changePct": 0.44,
      "open": 336500,
      "high": 349000,
      "low": 332000,
      "decimals": 0,
      "asOf": "2026-12-28 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "collectedAt": "2026-12-29T02:50:59+09:00",
      "note": "",
      "marketCap": "79조 5,600억원"
    },
    {
      "id": "kr-207940",
      "group": "한국 시총 TOP 10",
      "name": "5. 삼성바이오로직스",
      "unit": "원",
      "value": 1462000,
      "change": 36000,
      "changePct": 2.52,
      "open": 1435000,
      "high": 1489000,
      "low": 1418000,
      "decimals": 0,
      "asOf": "2026-12-28 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "collectedAt": "2026-12-29T02:50:59+09:00",
      "note": "",
      "marketCap": "70조 9,961억원"
    },
    {
      "id": "kr-009150",
      "group": "한국 시총 TOP 10",
      "name": "6. 삼성전기",
      "unit": "원",
      "value": 899000,
      "change": -41000,
      "changePct": -4.36,
      "open": 935000,
      "high": 940000,
      "low": 897000,
      "decimals": 0,
      "asOf": "2026-12-28 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "collectedAt": "2026-12-29T02:50:59+09:00",
      "note": "",
      "marketCap": "67조 1,496억원"
    },
    {
      "id": "kr-005380",
      "group": "한국 시총 TOP 10",
      "name": "7. 현대차",
      "unit": "원",
      "value": 307500,
      "change": -19000,
      "changePct": -5.82,
      "open": 329000,
      "high": 331000,
      "low": 303500,
      "decimals": 0,
      "asOf": "2026-12-28 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "collectedAt": "2026-12-29T02:50:59+09:00",
      "note": "",
      "marketCap": "62조 5,659억원"
    },
    {
      "id": "kr-032830",
      "group": "한국 시총 TOP 10",
      "name": "8. 삼성생명",
      "unit": "원",
      "value": 274500,
      "change": -3500,
      "changePct": -1.26,
      "open": 278000,
      "high": 281000,
      "low": 270000,
      "decimals": 0,
      "asOf": "2026-12-28 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "collectedAt": "2026-12-29T02:50:59+09:00",
      "note": "",
      "marketCap": "54조 9,000억원"
    },
    {
      "id": "kr-105560",
      "group": "한국 시총 TOP 10",
      "name": "9. KB금융",
      "unit": "원",
      "value": 143800,
      "change": 300,
      "changePct": 0.21,
      "open": 143800,
      "high": 146000,
      "low": 142600,
      "decimals": 0,
      "asOf": "2026-12-28 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "collectedAt": "2026-12-29T02:50:59+09:00",
      "note": "",
      "marketCap": "51조 41억원"
    },
    {
      "id": "kr-068270",
      "group": "한국 시총 TOP 10",
      "name": "10. 셀트리온",
      "unit": "원",
      "value": 219500,
      "change": 7500,
      "changePct": 3.54,
      "open": 213500,
      "high": 224000,
      "low": 210000,
      "decimals": 0,
      "asOf": "2026-12-28 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/068270"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/068270"
      },
      "collectedAt": "2026-12-29T02:50:59+09:00",
      "note": "",
      "marketCap": "50조 9,524억원"
    }
  ],
  "news": [
    {
      "title": "뉴욕증시 31일에도 정상 거래...폐장 시간은?",
      "press": "국제뉴스",
      "url": "https://news.google.com/rss/articles/CBMibkFVX3lxTFBqMXRXdXpDb290aEl3UmFORmxGTXNaNnpxTGd0TFF4a3NnVUMzZXBRUWg0Z0tWX0ozbFFvcVlldEMwUEZpZ3dHWjgwSEctVmt1TkF3dVdTRlVpM2VSUmRCSXNDOXRBeC1oTFU0Szdn?oc=5",
      "publishedAt": "2026-12-28",
      "collectedAt": "2026-12-29T02:50:59+09:00"
    },
    {
      "title": "[마감시황] 코스피 2.05% 하락 5139···SK하이닉스 4.16%·삼성전자 2.45% 하락",
      "press": "위클리오늘",
      "url": "https://news.google.com/rss/articles/CBMib0FVX3lxTE1fN0MzYWZFRW14NVFiRjN4WW5pNkh6Z2U5SGl0RnRKRVVJenIycVVqRUtIZGxOUi11UDN1RmtadDZ3eVFiTGpVM2dkMG1UbzI1R3piVVNaOWI0ZmVIVEpGdEN2eW9zdlBwQ05EcmdFZw?oc=5",
      "publishedAt": "2026-12-28",
      "collectedAt": "2026-12-29T02:50:59+09:00"
    },
    {
      "title": "코스피, 개인 매도세에 5140선 코앞 하락 마감...희토류株 ‘강세’도",
      "press": "www.ksdaily.co.kr",
      "url": "https://news.google.com/rss/articles/CBMia0FVX3lxTE5zaTdoMldGSDc4dlRucTNyYkJGTGVDa3Nfa0tRUFFuQmdXS01hUnBqdkNSMW10MHVlMTRIbmxBUWVOVHF2aXhNckswZ2JRWEZLOFh6UFRYTEM2WDVEQzdhMHl2Y01WQ2U2cW5V?oc=5",
      "publishedAt": "2026-12-28",
      "collectedAt": "2026-12-29T02:50:59+09:00"
    },
    {
      "title": "[외환-마감] 연말 모드 돌입…수급 소화하며 1,330원 중후반대",
      "press": "연합인포맥스",
      "url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE9jeVpYQjRYSEtGOF9EZEg1aUZSejRpbEdHMnJ3a1p0X2tjY2RSTV9kajAzdzVsb05XZUM0WDZFLWJ0a0o0bWlSQW9UTjdzR1NnOFh1eTBUbFNWMzc0VGlWemNzbkV1d0N2MGE1aVZtc0TSAXRBVV95cUxQXzNBT2lsaG1qRHhveG9ueTFwRndEaHFVMGxYQ0lyQm94MjVVLXJ3ZmxWVHM2SWpsVkhoQXZ0LUxIMWF3TGMxaGoyRGlYRzVIbXJRdEFsdXNJbnZFT2hXQ2F0SWxDbnZlN1dMNUg0UGdTUnlicg?oc=5",
      "publishedAt": "2026-12-28",
      "collectedAt": "2026-12-29T02:50:59+09:00"
    },
    {
      "title": "국제 금값, 이틀 상승세 마감…온스당 3619달러로 하락",
      "press": "현대경제",
      "url": "https://news.google.com/rss/articles/CBMia0FVX3lxTE9LY0ZLQTVva2E4NjdFMGdsYU54X2Z5bm5vRlhpR0ItYU5xaGNLQ2xpZTBoOVF1YzlxVVp0eFNydm9xc0pFYTVFZnYwUjQ3dzN5M0dqWDB5aDZGTUp6dkJ5c0ZqMGc1Y09ETTU0?oc=5",
      "publishedAt": "2026-12-28",
      "collectedAt": "2026-12-29T02:50:59+09:00"
    },
    {
      "title": "[환율마감] 원·달러 소폭 하락, 마감후 쿠바 이슈에 1340원 돌파",
      "press": "이투데이",
      "url": "https://news.google.com/rss/articles/CBMiVEFVX3lxTFBaNXgwMzNxMGVJZDdPOWpSdEdvQXh6TTg4ajFPNUw5UDdSSEJJRFdQYWp6TW41eEU1cDNURjBycWpEbGs4YUlWSnRFOGI4dktwYXlUaw?oc=5",
      "publishedAt": "2026-12-28",
      "collectedAt": "2026-12-29T02:50:59+09:00"
    },
    {
      "title": "코스피 2%대 하락⋯연말 5000선 지킬까",
      "press": "일요시사",
      "url": "https://news.google.com/rss/articles/CBMiZEFVX3lxTFBmZkI1NzV1TVZKYTlRUEMxanRkQXBBTHpVQWtSR2ZaVEN0dkRoenhvOGdzMDN3LXgtQ2s5YnZVdUt1SGpId3FpYUQwZGx3eE5KS1lkU3B5SU8zZnNmR0o5aEp5WHk?oc=5",
      "publishedAt": "2026-12-28",
      "collectedAt": "2026-12-29T02:50:59+09:00"
    },
    {
      "title": "[마감시황] 코스피 2.05% 급락 5139.09···美반도체 수출통제 우려에 반도체주 약세",
      "press": "폴리뉴스 Polinews",
      "url": "https://news.google.com/rss/articles/CBMibkFVX3lxTFBUbFZnajdKTHdHcHpaRUJxQklrcnY3TEJXTGNWOXNOaDZibHg2TVBpbllCZVhIX003TWw3ZTJjNmZJTExlWVhIdHZqRHpTX2hIcDhEbG9xakdMcF9scjdDSjBRYjhUT0pRSW50MV9R?oc=5",
      "publishedAt": "2026-12-28",
      "collectedAt": "2026-12-29T02:50:59+09:00"
    },
    {
      "title": "원·달러 환율 1,335.8원 마감…미중 반도체 갈등 우려에 상승",
      "press": "산경투데이",
      "url": "https://news.google.com/rss/articles/CBMicEFVX3lxTFB4dmN6Y1piTE9yeGE1WDZDbUNSM3JzV0d5MHN5M2h4U0d3cXdVQlhTb3R6YXV6U1BtYkN0ZlJXeXZudThSNE1ZeXNoQWk0THJiMTAwR1ZmalViQTVQazB4Z3dGYnNEbW1FUXBDamRYaTHSAXRBVV95cUxOSXdzU1JWSnh2elV2d2NMYmJ3aV8tb2RIMHhCUXh1SG9TYkJIVUM3WWVnOWtNRnItUzRHcHB1QUpnVWt2RFhYN3Z5UF95ZVFweHRUNFMwYWZ3cUdIMHhDX3oybGhwWFFaNElMTWVKdkE3QVljbQ?oc=5",
      "publishedAt": "2026-12-28",
      "collectedAt": "2026-12-29T02:50:59+09:00"
    },
    {
      "title": "[1228마감체크] 코스피, 美 대중 반도체 수출 규제 우려에 2.05% 급락... 5200선 붕괴",
      "press": "인포스탁데일리",
      "url": "https://news.google.com/rss/articles/CBMidkFVX3lxTE9PN3VaNDNrTzZoOEZkM1Etb0NYczNqd0R1cW1rQlNGVkZWaWl0TVhOSmRxdUhBb09oTTFpYzVPaE93UzR5cDdVYy1aMzExcnpTcURrWUVyVmlKMU9rQXBDV25zNWJpXzFkb0hVRFJYQmt1SUc5V2c?oc=5",
      "publishedAt": "2026-12-28",
      "collectedAt": "2026-12-29T02:50:59+09:00"
    },
    {
      "title": "[마감시황] 코스피 배당 막차에도 급락…개인 2조대 순매도",
      "press": "자본시장뉴스",
      "url": "https://news.google.com/rss/articles/CBMiaEFVX3lxTE9pQnhKbHAtZVF6ZGo4eGh0cmxuWWNGdkl2SEVVWjJuT1JlTjJFLVpBblZ1TGN3cUhRSDFkNGcyRlc2Wkoxcmk4OXdYVXNQVVR4WnNLVEJqT3llbnJBc2UwckJkbzAtelpX?oc=5",
      "publishedAt": "2026-12-28",
      "collectedAt": "2026-12-29T02:50:59+09:00"
    },
    {
      "title": "[외환+] 원·달러 환율, 미군 쿠바 공습에 1340원 돌파",
      "press": "서울파이낸스",
      "url": "https://news.google.com/rss/articles/CBMiakFVX3lxTE43bG5jOFc4MzdIeDYzZl8tbEoxNUR2NDRZa2VBenkzRTJiRWVtMkh4YmJGYm43RWNoN1BGbjRQQ0ptWDZlQXpwRVNFZkVITkpVRGM4TzVwTGk0ZmFiUFZwcFdCNnlRQkFEOVE?oc=5",
      "publishedAt": "2026-12-28",
      "collectedAt": "2026-12-29T02:50:59+09:00"
    },
    {
      "title": "'Right, It Would Be a Short, and It Is Getting Close,' Says Michael Burry About Anthropic. The Stock Has Soared 89% in a Month",
      "press": "24/7 Wall St.",
      "url": "https://news.google.com/rss/articles/CBMi9gFBVV95cUxPQVh5eXpVNUcxYkxENGs1QU9sSnBtWmtkdXY2Mk00UUppdzlMbk5sUTRfVW1xd0M0alVnaXQ5WGktS3d3TEpJWFk4UVotTGM2UzlJU2o3aHlGb3Y1R3BhX095RlR3UjN2U3Nacmg3Y0d5c1ZXdHlZcmtaQzN4dWhZMkF0cEp6ZVM5Ykp6akxIdmJNY1ZtUi00M1U2emVTM2Z1SWJHTzBGTFJqTEFmZGE5YkN2VG1QczM1OXA1S19hN1NsVFpMMGNuSDZmaWxVRXJ1dHZpaWxMakl3Z0xrVGtCanVvSmxwTVN3Q3BaQkhjcjROSW5HcFE?oc=5",
      "publishedAt": "2026-12-29",
      "collectedAt": "2026-12-29T02:50:59+09:00"
    },
    {
      "title": "Wall Street Expects About 479,600 Tesla Deliveries. Here's What It Would Take for a Record Year",
      "press": "24/7 Wall St.",
      "url": "https://news.google.com/rss/articles/CBMi0gFBVV95cUxNRlJ5Z193Y2ZwNktjQUxQVEhwTURKMGVjTkRhejZsSGYyTmtPQTN2bzVlUFNlNXNLdWVlOEN5TWNuUFFuWnFFVnU2MHhlelQxX25zNGVCSWFZV3JiWUlHOTRXQXVtZWU5M3A4ZWxkLWtIWkJmVGtISkpiVEJPODZKMDJ1R2RnMl91bUUxV05nRDNLY3c4cVZGczRvUXpYOHdxOFdqUldlSWNNbVdfMWg3R05RMzFpYUxYSFkwZDFmQUdFcHdMZHBwLWZJRWs2bXdZZ2c?oc=5",
      "publishedAt": "2026-12-28",
      "collectedAt": "2026-12-29T02:50:59+09:00"
    },
    {
      "title": "Is the stock market open on New Year's Eve and New Year's Day?",
      "press": "Yahoo Finance",
      "url": "https://news.google.com/rss/articles/CBMi0AFBVV95cUxQdVktbll0R3JKOC1jVnVJelUwTDRHR3ctRlpDMHc3QlBmcWJweWUwZWRwOHd5emdKak5VeTNaUTR5Um9uU0VmeDJmcDU1QWtJd3VMemdGT2FPMm1fZFJTNGU3RnpJSk9Yb0tUV255SFpaYjhrckl5T1UwMF9WY2hHVVBwVDlDd2NTZkxmeEZvWkRkWnJSbVcyUTZnSTA5SGNidFAtcDB4Z3l0VldtRjdKblJzckxMb3BncFVNMWRXbno1QmZlbzNlM3Vhbm5VZGNX?oc=5",
      "publishedAt": "2026-12-28",
      "collectedAt": "2026-12-29T02:50:59+09:00"
    }
  ]
};
