// 시황 현황판 숫자 파일 (GitHub Actions가 5분마다 자동 생성)
// - 시세: CNBC 시세 데이터(지연 시세일 수 있음), 뉴스: Google 뉴스 RSS
// - 가져오지 못한 지표는 이전 값을 그대로 두며, 그 값의 asOf·collectedAt이 함께 남는다.
window.MARKET_DATA = {
  "generatedAt": "2026-12-18T09:47:17+09:00",
  "metrics": [
    {
      "id": "kospi",
      "group": "주식",
      "name": "코스피",
      "unit": "pt",
      "value": 5158.45,
      "change": 4.79,
      "changePct": 0.09,
      "open": 5145.57,
      "high": 5176.94,
      "low": 5125.33,
      "asOf": "2026-12-18 09:27 장중 (한국 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "collectedAt": "2026-12-18T09:47:17+09:00",
      "note": ""
    },
    {
      "id": "kosdaq",
      "group": "주식",
      "name": "코스닥",
      "unit": "pt",
      "value": 749.36,
      "change": 5.9,
      "changePct": 0.79,
      "open": 747.56,
      "high": 753.15,
      "low": 742.03,
      "asOf": "2026-12-18 09:27 장중 (한국 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "collectedAt": "2026-12-18T09:47:17+09:00",
      "note": ""
    },
    {
      "id": "sp500",
      "group": "주식",
      "name": "S&P 500",
      "unit": "pt",
      "value": 7196.6,
      "change": 222.52,
      "changePct": 3.19,
      "open": 7055.47,
      "high": 7198.5,
      "low": 7055.47,
      "asOf": "2026-12-17 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "collectedAt": "2026-12-18T09:47:17+09:00",
      "note": ""
    },
    {
      "id": "nasdaq",
      "group": "주식",
      "name": "나스닥 종합",
      "unit": "pt",
      "value": 24420.17,
      "change": 971.68,
      "changePct": 4.14,
      "open": 23881.12,
      "high": 24424.71,
      "low": 23860.51,
      "asOf": "2026-12-17 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "collectedAt": "2026-12-18T09:47:17+09:00",
      "note": ""
    },
    {
      "id": "dow",
      "group": "주식",
      "name": "다우 존스",
      "unit": "pt",
      "value": 48973.79,
      "change": 1057.37,
      "changePct": 2.21,
      "open": 48230.27,
      "high": 48985.3,
      "low": 48154.67,
      "asOf": "2026-12-17 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "collectedAt": "2026-12-18T09:47:17+09:00",
      "note": ""
    },
    {
      "id": "ndx",
      "group": "주식",
      "name": "나스닥 100",
      "unit": "pt",
      "value": 27406.29,
      "change": 1153.61,
      "changePct": 4.39,
      "open": 26744.61,
      "high": 27411.28,
      "low": 26715.66,
      "asOf": "2026-12-17 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "collectedAt": "2026-12-18T09:47:17+09:00",
      "note": ""
    },
    {
      "id": "usdkrw",
      "group": "환율",
      "name": "원/달러 (USD)",
      "unit": "원",
      "value": 1338.5,
      "change": -1.35,
      "changePct": -0.1,
      "open": 1340.12,
      "high": 1341.1,
      "low": 1335.56,
      "asOf": "2026-12-17 19:47 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "collectedAt": "2026-12-18T09:47:17+09:00",
      "note": ""
    },
    {
      "id": "jpykrw",
      "group": "환율",
      "name": "원/엔 (100엔)",
      "unit": "원",
      "value": 828.64,
      "change": -0.73,
      "changePct": -0.09,
      "open": 829.17,
      "high": 830.3,
      "low": 826.46,
      "asOf": "2026-12-17 19:47 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "collectedAt": "2026-12-18T09:47:17+09:00",
      "note": ""
    },
    {
      "id": "eurkrw",
      "group": "환율",
      "name": "원/유로 (EUR)",
      "unit": "원",
      "value": 1435.81,
      "change": -0.91,
      "changePct": -0.06,
      "open": 1436.19,
      "high": 1439,
      "low": 1432.61,
      "asOf": "2026-12-17 19:47 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "collectedAt": "2026-12-18T09:47:17+09:00",
      "note": ""
    },
    {
      "id": "us10y",
      "group": "채권금리",
      "name": "미국 국채 10년",
      "unit": "%",
      "value": 4.983,
      "change": 0.012,
      "changePct": "확인 필요",
      "open": 4.983,
      "high": 4.989,
      "low": 4.981,
      "asOf": "2026-12-17 19:47 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "collectedAt": "2026-12-18T09:47:17+09:00",
      "note": "금리는 등락률 미사용"
    },
    {
      "id": "kr3y",
      "group": "채권금리",
      "name": "한국 국고채 3년",
      "unit": "%",
      "value": 3.554,
      "change": 0.051,
      "changePct": "확인 필요",
      "open": 3.538,
      "high": 3.559,
      "low": 3.538,
      "asOf": "2026-12-18 09:43 시세 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "collectedAt": "2026-12-18T09:47:17+09:00",
      "note": "금리는 등락률 미사용"
    },
    {
      "id": "krcorp3y",
      "group": "채권금리",
      "name": "한국 회사채 3년 (AA-)",
      "unit": "%",
      "value": 4.199,
      "change": 0.028,
      "changePct": "확인 필요",
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-17 일별 금리 (한국은행)",
      "source": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "ohlcSource": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "collectedAt": "2026-12-18T09:47:17+09:00",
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
      "asOf": "2026-12-18 일별 금리 (한국은행)",
      "source": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "ohlcSource": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "collectedAt": "2026-12-18T09:47:17+09:00",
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
      "collectedAt": "2026-12-18T09:47:17+09:00",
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
      "value": 3709.4,
      "change": -25.2,
      "changePct": -0.67,
      "open": 3717.5,
      "high": 3718,
      "low": 3704.4,
      "asOf": "2026-12-17 19:36 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "collectedAt": "2026-12-18T09:47:17+09:00",
      "note": ""
    },
    {
      "id": "silver",
      "group": "원자재",
      "name": "은",
      "unit": "달러/oz",
      "value": 43.41,
      "change": -0.31,
      "changePct": -0.7,
      "open": 43.59,
      "high": 43.65,
      "low": 43.37,
      "asOf": "2026-12-17 19:36 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "collectedAt": "2026-12-18T09:47:17+09:00",
      "note": ""
    },
    {
      "id": "wti",
      "group": "원자재",
      "name": "WTI 유가",
      "unit": "달러/배럴",
      "value": 81.15,
      "change": -0.36,
      "changePct": -0.44,
      "open": 81.15,
      "high": 81.2,
      "low": 80.92,
      "asOf": "2026-12-17 19:37 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "collectedAt": "2026-12-18T09:47:17+09:00",
      "note": ""
    },
    {
      "id": "btc",
      "group": "암호화폐",
      "name": "비트코인",
      "unit": "달러",
      "value": 45158.9,
      "change": 1385.9,
      "changePct": 3.17,
      "open": 43759.38,
      "high": 46432.87,
      "low": 43684.1,
      "asOf": "2026-12-17 19:47 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "collectedAt": "2026-12-18T09:47:17+09:00",
      "note": ""
    },
    {
      "id": "eth",
      "group": "암호화폐",
      "name": "이더리움",
      "unit": "달러",
      "value": 1447.63,
      "change": 94.73,
      "changePct": 7,
      "open": 1351.6,
      "high": 1504.59,
      "low": 1345.85,
      "asOf": "2026-12-17 19:47 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "collectedAt": "2026-12-18T09:47:17+09:00",
      "note": ""
    },
    {
      "id": "bnb",
      "group": "암호화폐",
      "name": "BNB",
      "unit": "달러",
      "value": 438.5,
      "change": 6.27,
      "changePct": 1.45,
      "open": 432.23,
      "high": 447.8,
      "low": 430.74,
      "asOf": "2026-12-18 09:47 시세 (한국 시간, 24시간 기준)",
      "source": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "ohlcSource": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "collectedAt": "2026-12-18T09:47:17+09:00",
      "note": "USDT 기준 시세"
    },
    {
      "id": "us-aapl",
      "group": "미국 시총 TOP 10",
      "name": "1. 애플 · AAPL",
      "unit": "달러",
      "value": 328.73,
      "change": 2.16,
      "changePct": 0.66,
      "open": 326.05,
      "high": 329.9,
      "low": 324.96,
      "asOf": "2026-12-17 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "collectedAt": "2026-12-18T09:47:17+09:00",
      "note": "",
      "marketCap": "4.78조 달러"
    },
    {
      "id": "us-googl",
      "group": "미국 시총 TOP 10",
      "name": "2. 알파벳 · GOOGL",
      "unit": "달러",
      "value": 279.92,
      "change": 13.92,
      "changePct": 5.23,
      "open": 271.09,
      "high": 280.85,
      "low": 270.91,
      "asOf": "2026-12-17 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "collectedAt": "2026-12-18T09:47:17+09:00",
      "note": "",
      "marketCap": "3.35조 달러"
    },
    {
      "id": "us-nvda",
      "group": "미국 시총 TOP 10",
      "name": "3. 엔비디아 · NVDA",
      "unit": "달러",
      "value": 137.77,
      "change": 14.49,
      "changePct": 11.75,
      "open": 130.41,
      "high": 138.46,
      "low": 130.35,
      "asOf": "2026-12-17 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "collectedAt": "2026-12-18T09:47:17+09:00",
      "note": "",
      "marketCap": "3.31조 달러"
    },
    {
      "id": "us-msft",
      "group": "미국 시총 TOP 10",
      "name": "4. 마이크로소프트 · MSFT",
      "unit": "달러",
      "value": 439.2,
      "change": 16.91,
      "changePct": 4,
      "open": 431.29,
      "high": 441.96,
      "low": 430.91,
      "asOf": "2026-12-17 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "collectedAt": "2026-12-18T09:47:17+09:00",
      "note": "",
      "marketCap": "3.26조 달러"
    },
    {
      "id": "us-amzn",
      "group": "미국 시총 TOP 10",
      "name": "5. 아마존 · AMZN",
      "unit": "달러",
      "value": 259.43,
      "change": 9.14,
      "changePct": 3.65,
      "open": 254.8,
      "high": 260.3,
      "low": 253.87,
      "asOf": "2026-12-17 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "collectedAt": "2026-12-18T09:47:17+09:00",
      "note": "",
      "marketCap": "2.81조 달러"
    },
    {
      "id": "us-avgo",
      "group": "미국 시총 TOP 10",
      "name": "6. 브로드컴 · AVGO",
      "unit": "달러",
      "value": 389.05,
      "change": 28.37,
      "changePct": 7.87,
      "open": 369.91,
      "high": 389.64,
      "low": 368,
      "asOf": "2026-12-17 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "collectedAt": "2026-12-18T09:47:17+09:00",
      "note": "",
      "marketCap": "1.86조 달러"
    },
    {
      "id": "us-meta",
      "group": "미국 시총 TOP 10",
      "name": "7. 메타 · META",
      "unit": "달러",
      "value": 703.8,
      "change": 25.89,
      "changePct": 3.82,
      "open": 692.03,
      "high": 712.45,
      "low": 687.5,
      "asOf": "2026-12-17 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "collectedAt": "2026-12-18T09:47:17+09:00",
      "note": "",
      "marketCap": "1.83조 달러"
    },
    {
      "id": "us-tsla",
      "group": "미국 시총 TOP 10",
      "name": "8. 테슬라 · TSLA",
      "unit": "달러",
      "value": 376.03,
      "change": 12.47,
      "changePct": 3.43,
      "open": 373.05,
      "high": 381.13,
      "low": 371.08,
      "asOf": "2026-12-17 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "collectedAt": "2026-12-18T09:47:17+09:00",
      "note": "",
      "marketCap": "1.49조 달러"
    },
    {
      "id": "us-lly",
      "group": "미국 시총 TOP 10",
      "name": "9. 일라이 릴리 · LLY",
      "unit": "달러",
      "value": 1325,
      "change": -6.11,
      "changePct": -0.46,
      "open": 1320,
      "high": 1331.5,
      "low": 1315.25,
      "asOf": "2026-12-17 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "collectedAt": "2026-12-18T09:47:17+09:00",
      "note": "",
      "marketCap": "1.25조 달러"
    },
    {
      "id": "us-brkb",
      "group": "미국 시총 TOP 10",
      "name": "10. 버크셔 해서웨이 · BRK.B",
      "unit": "달러",
      "value": 566.62,
      "change": 8.45,
      "changePct": 1.51,
      "open": 556.23,
      "high": 567.21,
      "low": 555.01,
      "asOf": "2026-12-17 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "collectedAt": "2026-12-18T09:47:17+09:00",
      "note": "",
      "marketCap": "1.22조 달러"
    },
    {
      "id": "kr-005930",
      "group": "한국 시총 TOP 10",
      "name": "1. 삼성전자",
      "unit": "원",
      "value": 179550,
      "change": 550,
      "changePct": 0.31,
      "open": 181600,
      "high": 182600,
      "low": 176600,
      "decimals": 0,
      "asOf": "2026-12-18 09:47 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "collectedAt": "2026-12-18T09:47:17+09:00",
      "note": "",
      "marketCap": "1,049조 6,993억원"
    },
    {
      "id": "kr-000660",
      "group": "한국 시총 TOP 10",
      "name": "2. SK하이닉스",
      "unit": "원",
      "value": 1239000,
      "change": 15000,
      "changePct": 1.23,
      "open": 1250000,
      "high": 1250000,
      "low": 1194000,
      "decimals": 0,
      "asOf": "2026-12-18 09:47 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "collectedAt": "2026-12-18T09:47:17+09:00",
      "note": "",
      "marketCap": "875조 7,241억원"
    },
    {
      "id": "kr-402340",
      "group": "한국 시총 TOP 10",
      "name": "3. SK스퀘어",
      "unit": "원",
      "value": 732000,
      "change": 10000,
      "changePct": 1.39,
      "open": 739000,
      "high": 745000,
      "low": 712000,
      "decimals": 0,
      "asOf": "2026-12-18 09:47 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "collectedAt": "2026-12-18T09:47:17+09:00",
      "note": "",
      "marketCap": "96조 5,684억원"
    },
    {
      "id": "kr-373220",
      "group": "한국 시총 TOP 10",
      "name": "4. LG에너지솔루션",
      "unit": "원",
      "value": 354000,
      "change": -4500,
      "changePct": -1.26,
      "open": 359500,
      "high": 364000,
      "low": 351000,
      "decimals": 0,
      "asOf": "2026-12-18 09:47 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "collectedAt": "2026-12-18T09:47:17+09:00",
      "note": "",
      "marketCap": "82조 8,360억원"
    },
    {
      "id": "kr-009150",
      "group": "한국 시총 TOP 10",
      "name": "5. 삼성전기",
      "unit": "원",
      "value": 1014000,
      "change": 38000,
      "changePct": 3.89,
      "open": 1036000,
      "high": 1036000,
      "low": 963000,
      "decimals": 0,
      "asOf": "2026-12-18 09:47 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "collectedAt": "2026-12-18T09:47:17+09:00",
      "note": "",
      "marketCap": "75조 7,394억원"
    },
    {
      "id": "kr-207940",
      "group": "한국 시총 TOP 10",
      "name": "6. 삼성바이오로직스",
      "unit": "원",
      "value": 1386000,
      "change": -19000,
      "changePct": -1.35,
      "open": 1406000,
      "high": 1429000,
      "low": 1382000,
      "decimals": 0,
      "asOf": "2026-12-18 09:47 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "collectedAt": "2026-12-18T09:47:17+09:00",
      "note": "",
      "marketCap": "67조 3,055억원"
    },
    {
      "id": "kr-005380",
      "group": "한국 시총 TOP 10",
      "name": "7. 현대차",
      "unit": "원",
      "value": 271500,
      "change": 6500,
      "changePct": 2.45,
      "open": 270000,
      "high": 272500,
      "low": 263500,
      "decimals": 0,
      "asOf": "2026-12-18 09:47 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "collectedAt": "2026-12-18T09:47:17+09:00",
      "note": "",
      "marketCap": "55조 2,412억원"
    },
    {
      "id": "kr-032830",
      "group": "한국 시총 TOP 10",
      "name": "8. 삼성생명",
      "unit": "원",
      "value": 265000,
      "change": 3000,
      "changePct": 1.15,
      "open": 266500,
      "high": 267000,
      "low": 259500,
      "decimals": 0,
      "asOf": "2026-12-18 09:47 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "collectedAt": "2026-12-18T09:47:17+09:00",
      "note": "",
      "marketCap": "53조원"
    },
    {
      "id": "kr-068270",
      "group": "한국 시총 TOP 10",
      "name": "9. 셀트리온",
      "unit": "원",
      "value": 211750,
      "change": -1750,
      "changePct": -0.82,
      "open": 215000,
      "high": 217000,
      "low": 211000,
      "decimals": 0,
      "asOf": "2026-12-18 09:47 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/068270"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/068270"
      },
      "collectedAt": "2026-12-18T09:47:17+09:00",
      "note": "",
      "marketCap": "49조 1,534억원"
    },
    {
      "id": "kr-105560",
      "group": "한국 시총 TOP 10",
      "name": "10. KB금융",
      "unit": "원",
      "value": 137400,
      "change": 100,
      "changePct": 0.07,
      "open": 139300,
      "high": 140800,
      "low": 137100,
      "decimals": 0,
      "asOf": "2026-12-18 09:47 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "collectedAt": "2026-12-18T09:47:17+09:00",
      "note": "",
      "marketCap": "48조 7,341억원"
    }
  ],
  "news": [
    {
      "title": "[오늘의 원화] 달러-원 1,342.5원 출발…전 거래일 마감보다 2.3원 낮게",
      "press": "토큰포스트",
      "url": "https://news.google.com/rss/articles/CBMiWEFVX3lxTE5yR3NJMURHd3IyMGZuR2VHSXJTajZzNkRfNERWSnRpSWNVbS12RWtPdEdjZkRwMXJtb1QydXBwVzdoSmdObm8xSGZTbFBjbGRvemlwcmNrVjfSAV5BVV95cUxPNnQ0cHpxaGZsazN5Z0xKOExVVU9JamJ1NTJObnBqVjE3ZkxqRmdhZlN5aEhSX3Z4djBTZm05cTNVcURFOVMydG5xQVpsMmVOSm9ETUx1WEJHRFJBYlJn?oc=5",
      "publishedAt": "2026-12-18",
      "collectedAt": "2026-12-18T09:47:17+09:00"
    },
    {
      "title": "뉴욕증시, 반도체 랠리에 급등 마감…나스닥 4.1% ↑",
      "press": "SBS Biz",
      "url": "https://news.google.com/rss/articles/CBMiU0FVX3lxTE1rOUVmM2tfTE5seEZFYzZhcTRZanZ5UW5MYnl0TVo5a2tTYnhkSTBQMmV0UjZQZllJa0hYV3M0MW9NOTk0a05KaE5SVzBpX3RUTTBR0gFYQVVfeXFMT09ZU3BEbC1aUWl0dDJvdGFMYm9IdFZzdUZHZng1X19WYlYzdGk4N1FGNFhsemlHaUhpSFBwSmpVODVMb2drYVhUWHZHVG14UlpHd2VNVGtxUg?oc=5",
      "publishedAt": "2026-12-18",
      "collectedAt": "2026-12-18T09:47:17+09:00"
    },
    {
      "title": "[개장] 뉴욕증시, AI 투심 회복에 상승..나스닥 4%↑",
      "press": "알파경제",
      "url": "https://news.google.com/rss/articles/CBMibkFVX3lxTE84aU05M3NJeDZRVmxuMGhEZGdMZDJZcmZZT2RXeFFxbm5Gcjk2Tnp6QmZsWVpja0EtZVZkNlhwT2xGYmxneWJDaUlzaWdONXh5UlI0b2dZWE5lRzV6ejhveTN4UWgyaG8tM1ZQQ0JR?oc=5",
      "publishedAt": "2026-12-18",
      "collectedAt": "2026-12-18T09:47:17+09:00"
    },
    {
      "title": "뉴욕증시, 기술주 반등에 급등 마감…나스닥 4.1% ↑ [굿모닝 마켓]",
      "press": "SBS Biz",
      "url": "https://news.google.com/rss/articles/CBMiU0FVX3lxTE15Y2wtai15WEkxcDlyR2pvN3BQQ1pGeEpsRHplMEgwcWI3NkNMeDZEaTRSbExrX1pjNndaTnhWM0Q5QTBDNmQ2YjVZWEYtSk5WMm1j0gFYQVVfeXFMUFFQamZBcGpSZHgtT2dxVEptOGo0OV9MTjBnRkNMT1Q0YUtpQk9iTVRQa0Y4eFVvcDVqZ1ZmckVhUkczRWhKUExFZjJHa0d2eVR0d0R0LThRQw?oc=5",
      "publishedAt": "2026-12-18",
      "collectedAt": "2026-12-18T09:47:17+09:00"
    },
    {
      "title": "뉴욕증시, 기술주 반등에 급등 마감…나스닥 4.1% 올라",
      "press": "조세일보",
      "url": "https://news.google.com/rss/articles/CBMiX0FVX3lxTE4zRnJ6cDFNZHdIWl83bU1aS1RNTlMxRklRbVBzZ01kM3dNWFdEZWhTZVU2X2pEeFZYOElhSG1WWXZYVGFFcFFlLWMxT19Ca2dwbFZnU2haUFQtQmNxYjJz?oc=5",
      "publishedAt": "2026-12-18",
      "collectedAt": "2026-12-18T09:47:17+09:00"
    },
    {
      "title": "[오늘의 글로벌마켓] 뉴욕증시, AI 및 반도체주, 이틀째 강세...3대지수 급등",
      "press": "오피니언뉴스",
      "url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE5tQjROOE9fcUR5SXFleERhaHJ4MVhEUTdMb2xXMjRzM2ZDX3FEbWV3YktCOTRaanQwMGdRdkVjNUFEQXpNMjNvZmM3d19KejlpTmVGY3BVYk43enBZdVZWUkRQXzJENE9xWlFTeGhQaXE?oc=5",
      "publishedAt": "2026-12-18",
      "collectedAt": "2026-12-18T09:47:17+09:00"
    },
    {
      "title": "뉴욕증시, AI 반도체주 급등에 상승 마감…나스닥 4.1%↑",
      "press": "쿠키뉴스",
      "url": "https://news.google.com/rss/articles/CBMiY0FVX3lxTE9Oalp1V3NQLU9OaDdIWEVTT3ZtMzhUUjlMUkdFVm4xTmFjYzgtdFNFTHMwamxmZTVNS2U0cHZjNmpOTEFWVzNrUEEzRVhSSU5EcFdoYktFMnY2RDVPSElvQi0xNA?oc=5",
      "publishedAt": "2026-12-18",
      "collectedAt": "2026-12-18T09:47:17+09:00"
    },
    {
      "title": "[외환] 美 반도체주 급등에 弱달러…1,340원대 초반 마감",
      "press": "KB Think",
      "url": "https://news.google.com/rss/articles/CBMickFVX3lxTE1QQnlhR1BoYktxRUNicE1wZ1paVkFsV1p4THVHbzFnSU5UQ0t1TmhSVUFKNkhGRXcxWDVnTXVGN04wUU82akRMUXBsZjJoMEgzR3pHdG8zTTlQelhMYlE5d2NnbVhwNU1UdDlTSk9keE9Sdw?oc=5",
      "publishedAt": "2026-12-18",
      "collectedAt": "2026-12-18T09:47:17+09:00"
    },
    {
      "title": "[뉴욕증시 마감] AI 투자심리 회복에 일제히 상승…나스닥 4.14%↑",
      "press": "아주경제",
      "url": "https://news.google.com/rss/articles/CBMiWkFVX3lxTE5JTk8tc05TaWtCeU54VHZ4VjJTTUN2YlFGN3NNM3l4SkJIdUpaZ2JVVkRqeml5QktyQmFOdUFEd3ZBLVJsWFdtcmNVOU5WQUJXR2RXbWlVMER2UdIBWEFVX3lxTE1ZUDl5ZTZWeGJ0b1I1c0JsZXR3VFY4cm5sd21wU09ITUNqb19yeUN6UWVRWF9LbG50bTVmWkNnd3B2dGlfV013SWRUZWJCY0I1enE0S3ZEZGk?oc=5",
      "publishedAt": "2026-12-18",
      "collectedAt": "2026-12-18T09:47:17+09:00"
    },
    {
      "title": "엔비디아 11.7% 급등...반도체주 상승에 뉴욕증시 상승 마감",
      "press": "한국일보",
      "url": "https://news.google.com/rss/articles/CBMic0FVX3lxTE52blBXTHpnM1QtekFxeFZZZUVlcEpYNGVBYzFYSTZ0M3pYVTJtVjgtbDZLcmFHMWlic1JPUmVGYUJWYlkyUzMxNUtjQ3BDX0MyYUlHNExvTG4tMUk0UXhpUG5KT202bXZrVEg2TTI1R0lmNzTSAXNBVV95cUxOdm5QV0x6ZzNULXpBcXhWWWVFZXBKWDRlQWMxWEk2dDN6WFUybVY4LWw2S3JhRzFpYnNST1JlRmFCVmJZMlMzMTVLY0NwQ19DMmFJRzRMb0xuLTFJNFF4aVBuSk9tNm12a1RINk0yNUdJZjc0?oc=5",
      "publishedAt": "2026-12-18",
      "collectedAt": "2026-12-18T09:47:17+09:00"
    },
    {
      "title": "강달러에도 환율 사흘 만에 하락…1344.8원 마감",
      "press": "이데일리",
      "url": "https://news.google.com/rss/articles/CBMigAFBVV95cUxNYTRGamVLM21ocEJhc0ZMSEpoVW1WaXlGWG5nNnlzWUlIbUQ4TTlJYTFhZjJvU1dQdzA0UmNncEczN2JxNnJ6OElWMGhYbHBraDl4WnVldlZoNENabTNYR3VOTjZUWkc0ZFRSSjZwMWlSR1JZUXJ3TnpmVEZ4RENQbA?oc=5",
      "publishedAt": "2026-12-17",
      "collectedAt": "2026-12-18T09:47:17+09:00"
    },
    {
      "title": "[외환] 수출업체 달러 매도에…환율 1344.8원으로 하락",
      "press": "자본시장뉴스",
      "url": "https://news.google.com/rss/articles/CBMiaEFVX3lxTE5LR0hWdmV4QXZyc1JxYVlPNXlQUmlPenZQNklpcG1DMWFZZWpzOHFvQ3lQaGM2VUhabW5aZm4wTU05bHZpbWNQcm1CenpfTTRwdm1YMU0tbmY5ekt5TFAwdFlwMVUwUXNn?oc=5",
      "publishedAt": "2026-12-17",
      "collectedAt": "2026-12-18T09:47:17+09:00"
    },
    {
      "title": "Stocks surge, Nasdaq leaps more than 4% as tech powers rally",
      "press": "Reuters",
      "url": "https://news.google.com/rss/articles/CBMiqwFBVV95cUxQRTg2ZmNGOVJIOHk1N1VlZ19kc0FnX2N4d0ozU0JQMUY1eHA3TDgwa2hTRjhLeDA1NE1lcXVaZmp4MGV5Tm5Ya0NoU0dsd3ZOSHZxNFZ6S1Vpc25oeEx3Qm05Z3FWWi0xYUR3Q0F3UU56OFY2azY0WFg1dlBaMHhnZExFSHZYVENMc204YnNLYnBaVHJUdTNSUWdBaW1hd3pibHFwTVYyWVNyTWs?oc=5",
      "publishedAt": "2026-12-18",
      "collectedAt": "2026-12-18T09:47:17+09:00"
    },
    {
      "title": "Opendoor’s CEO Is Buying the Stock at 88 Cents",
      "press": "24/7 Wall St.",
      "url": "https://news.google.com/rss/articles/CBMikwFBVV95cUxOUi05d2s1dm1Kc25LdE51c1JXa0V1V2l1Y19MZjJXZHlHeGtDYzBoWEZOMjM1Zk1sQ0I3QXhaWklyNzd6TEJVWVJnQVpnM1pIZWhiYkRQNEh2em5uc1BpeV9pNnY4ZERuTUxyQ3dqRW1jWVhSZ3hibGdlckhnTlZteExSZDI1eTc0QWROYUFSdHdIMXc?oc=5",
      "publishedAt": "2026-12-18",
      "collectedAt": "2026-12-18T09:47:17+09:00"
    },
    {
      "title": "Cantor Says “Don’t Sleep On” Nvidia, But This Firm Sees NVDA Stock At Just $100",
      "press": "24/7 Wall St.",
      "url": "https://news.google.com/rss/articles/CBMiugFBVV95cUxPVVpVT2RmVTRfLWdaOTlmVkJ2eWloUUZoZ0c5ZGtTeFFMVWdxOEVCMmNFeVE2ZF9NNjhoVHpKWHpqNmhXNzBSN3Y3b09UX0lKMGlZOHlkV1N3Y3hJWm9yUV8zdlBQSDJRTEZpajZOX3RZUjl4LVhxRVhOVTVuYm1HVDZYVXJIX2g4TWVFTWNWZlc4emhCNmIwRzBOYmhHNF9vQ3JhUWhkWUpYQnJnQU1xdzRqbmxVTS0zSHc?oc=5",
      "publishedAt": "2026-12-17",
      "collectedAt": "2026-12-18T09:47:17+09:00"
    }
  ]
};
