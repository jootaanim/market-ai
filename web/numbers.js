// 시황 현황판 숫자 파일 (GitHub Actions가 5분마다 자동 생성)
// - 시세: CNBC 시세 데이터(지연 시세일 수 있음), 뉴스: Google 뉴스 RSS
// - 가져오지 못한 지표는 이전 값을 그대로 두며, 그 값의 asOf·collectedAt이 함께 남는다.
window.MARKET_DATA = {
  "generatedAt": "2026-12-11T09:55:40+09:00",
  "metrics": [
    {
      "id": "kospi",
      "group": "주식",
      "name": "코스피",
      "unit": "pt",
      "value": 5139.61,
      "change": -211.48,
      "changePct": -3.95,
      "open": 5139.76,
      "high": 5152.92,
      "low": 5109.02,
      "asOf": "2026-12-11 09:35 장중 (한국 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "collectedAt": "2026-12-11T09:55:40+09:00",
      "note": ""
    },
    {
      "id": "kosdaq",
      "group": "주식",
      "name": "코스닥",
      "unit": "pt",
      "value": 712.94,
      "change": -20.84,
      "changePct": -2.84,
      "open": 709.22,
      "high": 713.53,
      "low": 702.59,
      "asOf": "2026-12-11 09:35 장중 (한국 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "collectedAt": "2026-12-11T09:55:40+09:00",
      "note": ""
    },
    {
      "id": "sp500",
      "group": "주식",
      "name": "S&P 500",
      "unit": "pt",
      "value": 7046.57,
      "change": -211.5,
      "changePct": -2.91,
      "open": 7206.08,
      "high": 7266.13,
      "low": 7038.67,
      "asOf": "2026-12-10 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "collectedAt": "2026-12-11T09:55:40+09:00",
      "note": ""
    },
    {
      "id": "nasdaq",
      "group": "주식",
      "name": "나스닥 종합",
      "unit": "pt",
      "value": 23334.34,
      "change": -729.04,
      "changePct": -3.03,
      "open": 23872.02,
      "high": 24194.92,
      "low": 23303.29,
      "asOf": "2026-12-10 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "collectedAt": "2026-12-11T09:55:40+09:00",
      "note": ""
    },
    {
      "id": "dow",
      "group": "주식",
      "name": "다우 존스",
      "unit": "pt",
      "value": 49148.59,
      "change": -1586.58,
      "changePct": -3.13,
      "open": 50310.74,
      "high": 50480.35,
      "low": 49106.27,
      "asOf": "2026-12-10 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "collectedAt": "2026-12-11T09:55:40+09:00",
      "note": ""
    },
    {
      "id": "ndx",
      "group": "주식",
      "name": "나스닥 100",
      "unit": "pt",
      "value": 25980.12,
      "change": -872.32,
      "changePct": -3.25,
      "open": 26588.46,
      "high": 26995,
      "low": 25946.64,
      "asOf": "2026-12-10 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "collectedAt": "2026-12-11T09:55:40+09:00",
      "note": ""
    },
    {
      "id": "usdkrw",
      "group": "환율",
      "name": "원/달러 (USD)",
      "unit": "원",
      "value": 1331.4,
      "change": 2.75,
      "changePct": 0.21,
      "open": 1329.78,
      "high": 1333.5,
      "low": 1327.52,
      "asOf": "2026-12-10 19:55 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "collectedAt": "2026-12-11T09:55:40+09:00",
      "note": ""
    },
    {
      "id": "jpykrw",
      "group": "환율",
      "name": "원/엔 (100엔)",
      "unit": "원",
      "value": 824.24,
      "change": 2.21,
      "changePct": 0.27,
      "open": 821.83,
      "high": 825.9,
      "low": 821.49,
      "asOf": "2026-12-10 19:55 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "collectedAt": "2026-12-11T09:55:40+09:00",
      "note": ""
    },
    {
      "id": "eurkrw",
      "group": "환율",
      "name": "원/유로 (EUR)",
      "unit": "원",
      "value": 1433.65,
      "change": 3.89,
      "changePct": 0.27,
      "open": 1429.76,
      "high": 1436.05,
      "low": 1429.09,
      "asOf": "2026-12-10 19:55 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "collectedAt": "2026-12-11T09:55:40+09:00",
      "note": ""
    },
    {
      "id": "us10y",
      "group": "채권금리",
      "name": "미국 국채 10년",
      "unit": "%",
      "value": 4.907,
      "change": -0.022,
      "changePct": "확인 필요",
      "open": 4.899,
      "high": 4.911,
      "low": 4.891,
      "asOf": "2026-12-10 19:55 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "collectedAt": "2026-12-11T09:55:40+09:00",
      "note": "금리는 등락률 미사용"
    },
    {
      "id": "kr3y",
      "group": "채권금리",
      "name": "한국 국고채 3년",
      "unit": "%",
      "value": 3.582,
      "change": -0.044,
      "changePct": "확인 필요",
      "open": 3.592,
      "high": 3.594,
      "low": 3.582,
      "asOf": "2026-12-11 09:55 시세 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "collectedAt": "2026-12-11T09:55:40+09:00",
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
      "collectedAt": "2026-12-11T09:55:40+09:00",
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
      "collectedAt": "2026-12-11T09:55:40+09:00",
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
      "asOf": "2026-11 월별 정책금리 (한국은행 ECOS)",
      "source": {
        "name": "한국은행 ECOS (국제 주요국 정책금리)",
        "url": "https://ecos.bok.or.kr/"
      },
      "ohlcSource": {
        "name": "한국은행 ECOS (국제 주요국 정책금리)",
        "url": "https://ecos.bok.or.kr/"
      },
      "collectedAt": "2026-12-11T09:55:40+09:00",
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
      "value": 3684.2,
      "change": -61.6,
      "changePct": -1.64,
      "open": 3704.9,
      "high": 3712.6,
      "low": 3676.4,
      "asOf": "2026-12-10 19:45 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "collectedAt": "2026-12-11T09:55:40+09:00",
      "note": ""
    },
    {
      "id": "silver",
      "group": "원자재",
      "name": "은",
      "unit": "달러/oz",
      "value": 42.92,
      "change": -1.4,
      "changePct": -3.17,
      "open": 43.17,
      "high": 43.45,
      "low": 42.77,
      "asOf": "2026-12-10 19:45 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "collectedAt": "2026-12-11T09:55:40+09:00",
      "note": ""
    },
    {
      "id": "wti",
      "group": "원자재",
      "name": "WTI 유가",
      "unit": "달러/배럴",
      "value": 80.93,
      "change": -0.98,
      "changePct": -1.2,
      "open": 81.37,
      "high": 81.39,
      "low": 80.84,
      "asOf": "2026-12-10 19:45 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "collectedAt": "2026-12-11T09:55:40+09:00",
      "note": ""
    },
    {
      "id": "btc",
      "group": "암호화폐",
      "name": "비트코인",
      "unit": "달러",
      "value": 47320.62,
      "change": -2835.13,
      "changePct": -5.65,
      "open": 50140,
      "high": 50631.75,
      "low": 46676,
      "asOf": "2026-12-10 19:55 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "collectedAt": "2026-12-11T09:55:40+09:00",
      "note": ""
    },
    {
      "id": "eth",
      "group": "암호화폐",
      "name": "이더리움",
      "unit": "달러",
      "value": 1463.86,
      "change": -40.28,
      "changePct": -2.68,
      "open": 1502.73,
      "high": 1515.92,
      "low": 1436.88,
      "asOf": "2026-12-10 19:55 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "collectedAt": "2026-12-11T09:55:40+09:00",
      "note": ""
    },
    {
      "id": "bnb",
      "group": "암호화폐",
      "name": "BNB",
      "unit": "달러",
      "value": 444.81,
      "change": -7.42,
      "changePct": -1.64,
      "open": 452.23,
      "high": 453.33,
      "low": 437.41,
      "asOf": "2026-12-11 09:55 시세 (한국 시간, 24시간 기준)",
      "source": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "ohlcSource": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "collectedAt": "2026-12-11T09:55:40+09:00",
      "note": "USDT 기준 시세"
    },
    {
      "id": "us-aapl",
      "group": "미국 시총 TOP 10",
      "name": "1. 애플 · AAPL",
      "unit": "달러",
      "value": 341.43,
      "change": -10.84,
      "changePct": -3.08,
      "open": 348.2,
      "high": 351.78,
      "low": 340.87,
      "asOf": "2026-12-10 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "collectedAt": "2026-12-11T09:55:40+09:00",
      "note": "",
      "marketCap": "4.96조 달러"
    },
    {
      "id": "us-msft",
      "group": "미국 시총 TOP 10",
      "name": "2. 마이크로소프트 · MSFT",
      "unit": "달러",
      "value": 441.6,
      "change": -16.29,
      "changePct": -3.56,
      "open": 452.72,
      "high": 463.36,
      "low": 440.65,
      "asOf": "2026-12-10 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "collectedAt": "2026-12-11T09:55:40+09:00",
      "note": "",
      "marketCap": "3.28조 달러"
    },
    {
      "id": "us-googl",
      "group": "미국 시총 TOP 10",
      "name": "3. 알파벳 · GOOGL",
      "unit": "달러",
      "value": 271.98,
      "change": -10.56,
      "changePct": -3.74,
      "open": 279.37,
      "high": 282.29,
      "low": 270.56,
      "asOf": "2026-12-10 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "collectedAt": "2026-12-11T09:55:40+09:00",
      "note": "",
      "marketCap": "3.26조 달러"
    },
    {
      "id": "us-nvda",
      "group": "미국 시총 TOP 10",
      "name": "4. 엔비디아 · NVDA",
      "unit": "달러",
      "value": 125.57,
      "change": -7.25,
      "changePct": -5.46,
      "open": 130.74,
      "high": 132.89,
      "low": 125.08,
      "asOf": "2026-12-10 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "collectedAt": "2026-12-11T09:55:40+09:00",
      "note": "",
      "marketCap": "3.03조 달러"
    },
    {
      "id": "us-amzn",
      "group": "미국 시총 TOP 10",
      "name": "5. 아마존 · AMZN",
      "unit": "달러",
      "value": 249.89,
      "change": -7.66,
      "changePct": -2.97,
      "open": 254.77,
      "high": 258.53,
      "low": 249.19,
      "asOf": "2026-12-10 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "collectedAt": "2026-12-11T09:55:40+09:00",
      "note": "",
      "marketCap": "2.70조 달러"
    },
    {
      "id": "us-meta",
      "group": "미국 시총 TOP 10",
      "name": "6. 메타 · META",
      "unit": "달러",
      "value": 649.34,
      "change": -1.83,
      "changePct": -0.28,
      "open": 656.61,
      "high": 673.42,
      "low": 642.8,
      "asOf": "2026-12-10 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "collectedAt": "2026-12-11T09:55:40+09:00",
      "note": "",
      "marketCap": "1.69조 달러"
    },
    {
      "id": "us-avgo",
      "group": "미국 시총 TOP 10",
      "name": "7. 브로드컴 · AVGO",
      "unit": "달러",
      "value": 322.66,
      "change": 6.29,
      "changePct": 1.99,
      "open": 323.92,
      "high": 345.7,
      "low": 322.03,
      "asOf": "2026-12-10 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "collectedAt": "2026-12-11T09:55:40+09:00",
      "note": "",
      "marketCap": "1.54조 달러"
    },
    {
      "id": "us-tsla",
      "group": "미국 시총 TOP 10",
      "name": "8. 테슬라 · TSLA",
      "unit": "달러",
      "value": 347.87,
      "change": -1.15,
      "changePct": -0.33,
      "open": 349.3,
      "high": 362.45,
      "low": 345.75,
      "asOf": "2026-12-10 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "collectedAt": "2026-12-11T09:55:40+09:00",
      "note": "",
      "marketCap": "1.38조 달러"
    },
    {
      "id": "us-lly",
      "group": "미국 시총 TOP 10",
      "name": "9. 일라이 릴리 · LLY",
      "unit": "달러",
      "value": 1369.98,
      "change": -37.71,
      "changePct": -2.68,
      "open": 1396.5,
      "high": 1413.88,
      "low": 1363.87,
      "asOf": "2026-12-10 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "collectedAt": "2026-12-11T09:55:40+09:00",
      "note": "",
      "marketCap": "1.29조 달러"
    },
    {
      "id": "us-brkb",
      "group": "미국 시총 TOP 10",
      "name": "10. 버크셔 해서웨이 · BRK.B",
      "unit": "달러",
      "value": 563.55,
      "change": -7.94,
      "changePct": -1.39,
      "open": 568.62,
      "high": 572.55,
      "low": 561.71,
      "asOf": "2026-12-10 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "collectedAt": "2026-12-11T09:55:40+09:00",
      "note": "",
      "marketCap": "1.22조 달러"
    },
    {
      "id": "kr-005930",
      "group": "한국 시총 TOP 10",
      "name": "1. 삼성전자",
      "unit": "원",
      "value": 179100,
      "change": -7800,
      "changePct": -4.17,
      "open": 182000,
      "high": 182000,
      "low": 177000,
      "decimals": 0,
      "asOf": "2026-12-11 09:55 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "collectedAt": "2026-12-11T09:55:40+09:00",
      "note": "",
      "marketCap": "1,047조 685억원"
    },
    {
      "id": "kr-000660",
      "group": "한국 시총 TOP 10",
      "name": "2. SK하이닉스",
      "unit": "원",
      "value": 1195000,
      "change": -73000,
      "changePct": -5.76,
      "open": 1206000,
      "high": 1219000,
      "low": 1175000,
      "decimals": 0,
      "asOf": "2026-12-11 09:55 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "collectedAt": "2026-12-11T09:55:40+09:00",
      "note": "",
      "marketCap": "844조 6,249억원"
    },
    {
      "id": "kr-402340",
      "group": "한국 시총 TOP 10",
      "name": "3. SK스퀘어",
      "unit": "원",
      "value": 702000,
      "change": -42000,
      "changePct": -5.65,
      "open": 720000,
      "high": 720000,
      "low": 687000,
      "decimals": 0,
      "asOf": "2026-12-11 09:55 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "collectedAt": "2026-12-11T09:55:40+09:00",
      "note": "",
      "marketCap": "92조 6,106억원"
    },
    {
      "id": "kr-373220",
      "group": "한국 시총 TOP 10",
      "name": "4. LG에너지솔루션",
      "unit": "원",
      "value": 340000,
      "change": 0,
      "changePct": 0,
      "open": 333000,
      "high": 340000,
      "low": 324000,
      "decimals": 0,
      "asOf": "2026-12-11 09:55 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "collectedAt": "2026-12-11T09:55:40+09:00",
      "note": "",
      "marketCap": "79조 5,600억원"
    },
    {
      "id": "kr-207940",
      "group": "한국 시총 TOP 10",
      "name": "5. 삼성바이오로직스",
      "unit": "원",
      "value": 1465000,
      "change": 5000,
      "changePct": 0.34,
      "open": 1449000,
      "high": 1478000,
      "low": 1426000,
      "decimals": 0,
      "asOf": "2026-12-11 09:55 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "collectedAt": "2026-12-11T09:55:40+09:00",
      "note": "",
      "marketCap": "71조 1,418억원"
    },
    {
      "id": "kr-009150",
      "group": "한국 시총 TOP 10",
      "name": "6. 삼성전기",
      "unit": "원",
      "value": 914000,
      "change": -61000,
      "changePct": -6.26,
      "open": 950000,
      "high": 955000,
      "low": 891000,
      "decimals": 0,
      "asOf": "2026-12-11 09:55 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "collectedAt": "2026-12-11T09:55:40+09:00",
      "note": "",
      "marketCap": "68조 2,700억원"
    },
    {
      "id": "kr-005380",
      "group": "한국 시총 TOP 10",
      "name": "7. 현대차",
      "unit": "원",
      "value": 275500,
      "change": -2500,
      "changePct": -0.9,
      "open": 271000,
      "high": 276500,
      "low": 264500,
      "decimals": 0,
      "asOf": "2026-12-11 09:55 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "collectedAt": "2026-12-11T09:55:40+09:00",
      "note": "",
      "marketCap": "56조 550억원"
    },
    {
      "id": "kr-032830",
      "group": "한국 시총 TOP 10",
      "name": "8. 삼성생명",
      "unit": "원",
      "value": 273500,
      "change": -7000,
      "changePct": -2.5,
      "open": 275000,
      "high": 275000,
      "low": 265000,
      "decimals": 0,
      "asOf": "2026-12-11 09:55 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "collectedAt": "2026-12-11T09:55:40+09:00",
      "note": "",
      "marketCap": "54조 7,000억원"
    },
    {
      "id": "kr-105560",
      "group": "한국 시총 TOP 10",
      "name": "9. KB금융",
      "unit": "원",
      "value": 149300,
      "change": -3900,
      "changePct": -2.55,
      "open": 152500,
      "high": 152500,
      "low": 148000,
      "decimals": 0,
      "asOf": "2026-12-11 09:55 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "collectedAt": "2026-12-11T09:55:40+09:00",
      "note": "",
      "marketCap": "52조 9,549억원"
    },
    {
      "id": "kr-068270",
      "group": "한국 시총 TOP 10",
      "name": "10. 셀트리온",
      "unit": "원",
      "value": 220500,
      "change": 0,
      "changePct": 0,
      "open": 219500,
      "high": 222000,
      "low": 216000,
      "decimals": 0,
      "asOf": "2026-12-11 09:55 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/068270"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/068270"
      },
      "collectedAt": "2026-12-11T09:55:40+09:00",
      "note": "",
      "marketCap": "51조 1,845억원"
    }
  ],
  "news": [
    {
      "title": "원/달러 환율, 미 금리 인상에도 1,321.2원 소폭 상승 마감",
      "press": "nbn 시사경제",
      "url": "https://news.google.com/rss/articles/CBMiakFVX3lxTE9jMEt1U1M5QTAtNmluNlh6TUdiSHV5bFNZRjhlRl8wM0tzQ2dpWWZ4ckxTUWxCTzFoSHo2aGRjQ1pxTko4UWM0eWdLRnkwdDIzWVp6bGhDVVIta1QzZlJGTTg2bWYwTFd2X3c?oc=5",
      "publishedAt": "2026-12-11",
      "collectedAt": "2026-12-11T09:55:40+09:00"
    },
    {
      "title": "스트라이커, 뉴욕 증시서 3.53% 하락하며 거래 마감",
      "press": "재경일보",
      "url": "https://news.google.com/rss/articles/CBMiS0FVX3lxTFB0TXp0RjA1VWg1Q2dfOVQ1Tl9ZanBPQlhjQll5aXdTbWx3SzRaWGo0Y1VkbEwtTkRORXprclJaZXc5WXQ4cS1fRUpvWQ?oc=5",
      "publishedAt": "2026-12-11",
      "collectedAt": "2026-12-11T09:55:40+09:00"
    },
    {
      "title": "존슨앤드존슨 뉴욕 증시서 3%대 하락 마감",
      "press": "재경일보",
      "url": "https://news.google.com/rss/articles/CBMiS0FVX3lxTE9mVlhaWl9sd0Z6MFBmOWhKbmZBaHF0QWQ2SDQ4X1VDYkc2cW1uUlhIOGpFalBqTHF1anNLbEpIZ25ZUVhWVVczTDRkZw?oc=5",
      "publishedAt": "2026-12-11",
      "collectedAt": "2026-12-11T09:55:40+09:00"
    },
    {
      "title": "모건스탠리, 뉴욕 증시서 3.56% 하락하며 거래 마감",
      "press": "재경일보",
      "url": "https://news.google.com/rss/articles/CBMiS0FVX3lxTE53SGwyTF9yUGZFbkdoZXRkSVd3NDZUNV94Q0prLVkwc0tEalZLT0xITlU4dGRfOXEzNE4zQWRpTjQ1Tjl5ZXFOSmxZbw?oc=5",
      "publishedAt": "2026-12-11",
      "collectedAt": "2026-12-11T09:55:40+09:00"
    },
    {
      "title": "스타벅스 뉴욕 증시서 3%대 하락 마감 104달러선 후퇴",
      "press": "재경일보",
      "url": "https://news.google.com/rss/articles/CBMiS0FVX3lxTE00VmVaUVFqdzAtaEpPNXYxVFBITVFhY0tTVjQxaDRmV08zZzgwN2xrR3R2a1Jtb3ZKdF9kdEExNHpDZnF3c2dQSkVwVQ?oc=5",
      "publishedAt": "2026-12-11",
      "collectedAt": "2026-12-11T09:55:40+09:00"
    },
    {
      "title": "허니웰, 뉴욕 증시서 3.68% 하락 마감",
      "press": "재경일보",
      "url": "https://news.google.com/rss/articles/CBMiS0FVX3lxTE9nMFJ0OEFOOWVMVFNsbFdRMEVXN1d5R1F6a0diRHhSd0RSZU0zOWNFTmEwTHZ5dHcwQ25sdGVxNEFEMG9EQlEwMEJpQQ?oc=5",
      "publishedAt": "2026-12-11",
      "collectedAt": "2026-12-11T09:55:40+09:00"
    },
    {
      "title": "3M Company 뉴욕 증시서 4%대 하락 마감",
      "press": "재경일보",
      "url": "https://news.google.com/rss/articles/CBMiS0FVX3lxTE96VDdtb0Zqdk02THJNaFd1aldPVmZDSkVqYW0xaU12M0QwRFo4T3Q3ajJDUlBtT3J1TDIxUVRXTWlabk9nTTBiOEhuTQ?oc=5",
      "publishedAt": "2026-12-11",
      "collectedAt": "2026-12-11T09:55:40+09:00"
    },
    {
      "title": "익스피디아 그룹, 뉴욕 증시서 4%대 하락 마감",
      "press": "재경일보",
      "url": "https://news.google.com/rss/articles/CBMiS0FVX3lxTE0xdjhsb3ZJUE9KWjJDcjljY2tVaE9KM1BUaWhWd0JGdFRUQkFFbFVQODJuVDBMRUlsc2F0YjZySGd5MFZkRS0tLXRJRQ?oc=5",
      "publishedAt": "2026-12-11",
      "collectedAt": "2026-12-11T09:55:40+09:00"
    },
    {
      "title": "[오늘의 글로벌마켓] 뉴욕증시, 물가 부담에 AI 자금조달 우려까지...3대지수 3%↓",
      "press": "오피니언뉴스",
      "url": "https://news.google.com/rss/articles/CBMickFVX3lxTFBJd3FOX3JZYXVMbDVhZGhiemZPNEZ6LXRzZkhzcUhMUERsSkdqek44VDdUSFFpOGNLS0F6Y0hzTHpIMVhoSmJYMHdvamNnT1ZNaDU0SmVWckNnQ0pmc1JobTRUakI5WWRaa0NwSFhzZWZ2QQ?oc=5",
      "publishedAt": "2026-12-11",
      "collectedAt": "2026-12-11T09:55:40+09:00"
    },
    {
      "title": "원·달러 환율, 美 금리 인상에도 소폭 상승…1321.2원 마감",
      "press": "센머니",
      "url": "https://news.google.com/rss/articles/CBMibEFVX3lxTE9rOXNFZlVNZ1h2eld4UGZhM2hfX0xiajNELXJpcnhPamN1dWpia3d1M3RaeUNYZGRCNkl0VnhXZjZfU3hJNDVnbnNZdkxCd2RidWRhNTY3eFlPZzBSbFFJMkFkbUVISWVfTmhRLQ?oc=5",
      "publishedAt": "2026-12-10",
      "collectedAt": "2026-12-11T09:55:40+09:00"
    },
    {
      "title": "[마감시황] 코스피, 美 반도체주 강세에 5351.09 마감…외국인 5거래일 연속 순매도",
      "press": "폴리뉴스 Polinews",
      "url": "https://news.google.com/rss/articles/CBMibkFVX3lxTE5qaVB5VXFyZ0NNdDV5ZnpEQXRFUGpxS2ttelYtVC1nRFcwMnBWaUNoMndqRzBVaFBfYkZibEJYWXY3OGFzVmluRWpWd1VzUUNMZ29fUlc3ZVNYSDdpc0FOcWRYdldWRDVpRE5pVGd3?oc=5",
      "publishedAt": "2026-12-10",
      "collectedAt": "2026-12-11T09:55:40+09:00"
    },
    {
      "title": "[환율마감] 연준보단 증시…원·달러",
      "press": "이투데이",
      "url": "https://news.google.com/rss/articles/CBMiaEFVX3lxTE4takJ5bmlVRXJ4bWVteXdSSl9TMDAwQkVNbDViXzdUU1RVSWRiTHExZ0VaVDhrc3pBeDAxVDZWTGs5Nzc5WU1WQ1VJNkZZa2dabmtEbDM4Mk5Eb3B4cVJsYWh6SnZ0eUM3?oc=5",
      "publishedAt": "2026-12-10",
      "collectedAt": "2026-12-11T09:55:40+09:00"
    },
    {
      "title": "Wall St tumbles around 3% as AI fears jolt tech, more rate hikes seen",
      "press": "Reuters",
      "url": "https://news.google.com/rss/articles/CBMiqgFBVV95cUxNWDdDZ2hodmNZQ3dVQmVNajJUalNUekI1anpPUUJhZDg2aENDRUl6dXVZVjAwemhDT0pBVUhiU0JZQ1VTVGdyeTV3bThRbk1ZLVBPMndZM3JTUWtzUllOZWVzb091V3Vwem5sSFN0LU5oSkJFME83TGQwUElITmlWcHgyUE1DSFROZllqd1d5OFJMVnJERmtQczkwWFp5VVVqUjVYVGV3Y29yQQ?oc=5",
      "publishedAt": "2026-12-11",
      "collectedAt": "2026-12-11T09:55:40+09:00"
    },
    {
      "title": "The S&P 500 sinks 2.9%, and the Dow drops 1,500 in a wipeout on Wall Street as inflation stays high",
      "press": "Boston Herald",
      "url": "https://news.google.com/rss/articles/CBMic0FVX3lxTE1fRTA4dmtWdHRxT0gyV2FZUWs2RERJbWlmZTBGbG8wMDYyMzBxY05NanRVeHNHLXZCbmd4UjBDbWsybTN3QnVjdGVoM21PWmVZcjFGQnlvUU1qMFdRM3djdTBWZjEwS1RPdGxpZzdXN1VfZ0k?oc=5",
      "publishedAt": "2026-12-11",
      "collectedAt": "2026-12-11T09:55:40+09:00"
    },
    {
      "title": "Nvidia leads stock market sell-off, wiping $1.9 trillion off Wall Street",
      "press": "Yahoo Finance Singapore",
      "url": "https://news.google.com/rss/articles/CBMi1wFBVV95cUxNNTItN1BtMm1XdDlZUkpkd2lvSEFjUmYxeEp1SDU0UjY4bzE0QjZMUmR4cWJLcUlPaU00SnIwdmpqY2pwTFlESnV0c244UjVvNEVyUlZsU3hYX3ZzeUpfV1FHSWRXNmcxNHBpSDBWZ2pEMkZmd3NKYnhSVGtsYVpFeXZZZHIzWVpLYUdWVUtSMnFnWTJ5VUJTdzRybnAwTTdqc1pvMkpQSExqeXBRZlVJSlM2Y3N3QjlSZ3JlbFd0LWViZXh1eC1GWkx0ZnJydWJlN2lTTUJkaw?oc=5",
      "publishedAt": "2026-12-11",
      "collectedAt": "2026-12-11T09:55:40+09:00"
    }
  ]
};
