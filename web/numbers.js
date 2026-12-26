// 시황 현황판 숫자 파일 (GitHub Actions가 5분마다 자동 생성)
// - 시세: CNBC 시세 데이터(지연 시세일 수 있음), 뉴스: Google 뉴스 RSS
// - 가져오지 못한 지표는 이전 값을 그대로 두며, 그 값의 asOf·collectedAt이 함께 남는다.
window.MARKET_DATA = {
  "generatedAt": "2026-12-26T15:48:26+09:00",
  "metrics": [
    {
      "id": "kospi",
      "group": "주식",
      "name": "코스피",
      "unit": "pt",
      "value": 5246.43,
      "change": 22.99,
      "changePct": 0.44,
      "open": 5293.32,
      "high": 5297.6,
      "low": 5230.48,
      "asOf": "2026-12-24 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "collectedAt": "2026-12-26T15:48:26+09:00",
      "note": ""
    },
    {
      "id": "kosdaq",
      "group": "주식",
      "name": "코스닥",
      "unit": "pt",
      "value": 737.23,
      "change": -3.3,
      "changePct": -0.45,
      "open": 746.56,
      "high": 748.84,
      "low": 733.91,
      "asOf": "2026-12-24 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "collectedAt": "2026-12-26T15:48:26+09:00",
      "note": ""
    },
    {
      "id": "sp500",
      "group": "주식",
      "name": "S&P 500",
      "unit": "pt",
      "value": 7430.93,
      "change": 52.49,
      "changePct": 0.71,
      "open": 7396.35,
      "high": 7436.59,
      "low": 7393.87,
      "asOf": "2026-12-24 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "collectedAt": "2026-12-26T15:48:26+09:00",
      "note": ""
    },
    {
      "id": "nasdaq",
      "group": "주식",
      "name": "나스닥 종합",
      "unit": "pt",
      "value": 25187.15,
      "change": 158.19,
      "changePct": 0.63,
      "open": 25111.05,
      "high": 25258.41,
      "low": 25108.72,
      "asOf": "2026-12-24 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "collectedAt": "2026-12-26T15:48:26+09:00",
      "note": ""
    },
    {
      "id": "dow",
      "group": "주식",
      "name": "다우 존스",
      "unit": "pt",
      "value": 50539.15,
      "change": 432.69,
      "changePct": 0.86,
      "open": 50234.93,
      "high": 50554.51,
      "low": 50223.47,
      "asOf": "2026-12-24 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "collectedAt": "2026-12-26T15:48:26+09:00",
      "note": ""
    },
    {
      "id": "ndx",
      "group": "주식",
      "name": "나스닥 100",
      "unit": "pt",
      "value": 28003.51,
      "change": 138.47,
      "changePct": 0.5,
      "open": 27945.75,
      "high": 28118.45,
      "low": 27938.34,
      "asOf": "2026-12-24 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "collectedAt": "2026-12-26T15:48:26+09:00",
      "note": ""
    },
    {
      "id": "usdkrw",
      "group": "환율",
      "name": "원/달러 (USD)",
      "unit": "원",
      "value": 1332.8,
      "change": "확인 필요",
      "changePct": "확인 필요",
      "open": 1333.52,
      "high": 1342.32,
      "low": 1333.47,
      "asOf": "2026-12-25 16:55 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "collectedAt": "2026-12-26T15:48:26+09:00",
      "note": ""
    },
    {
      "id": "jpykrw",
      "group": "환율",
      "name": "원/엔 (100엔)",
      "unit": "원",
      "value": 823.07,
      "change": -0.2,
      "changePct": -0.02,
      "open": 823.42,
      "high": 829.13,
      "low": 823.21,
      "asOf": "2026-12-25 16:55 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "collectedAt": "2026-12-26T15:48:26+09:00",
      "note": ""
    },
    {
      "id": "eurkrw",
      "group": "환율",
      "name": "원/유로 (EUR)",
      "unit": "원",
      "value": 1425.56,
      "change": -1.63,
      "changePct": -0.11,
      "open": 1427.19,
      "high": 1435.75,
      "low": 1426.5,
      "asOf": "2026-12-25 16:55 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "collectedAt": "2026-12-26T15:48:26+09:00",
      "note": ""
    },
    {
      "id": "us10y",
      "group": "채권금리",
      "name": "미국 국채 10년",
      "unit": "%",
      "value": 5.028,
      "change": "확인 필요",
      "changePct": "확인 필요",
      "open": 5.017,
      "high": 5.044,
      "low": 5.009,
      "asOf": "2026-12-24 14:30 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "collectedAt": "2026-12-26T15:48:26+09:00",
      "note": "금리는 등락률 미사용"
    },
    {
      "id": "kr3y",
      "group": "채권금리",
      "name": "한국 국고채 3년",
      "unit": "%",
      "value": 3.456,
      "change": -0.01,
      "changePct": "확인 필요",
      "open": 3.479,
      "high": 3.481,
      "low": 3.451,
      "asOf": "2026-12-24 15:49 시세 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "collectedAt": "2026-12-26T15:48:26+09:00",
      "note": "금리는 등락률 미사용"
    },
    {
      "id": "krcorp3y",
      "group": "채권금리",
      "name": "한국 회사채 3년 (AA-)",
      "unit": "%",
      "value": 4.143,
      "change": -0.007,
      "changePct": "확인 필요",
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-24 일별 금리 (한국은행)",
      "source": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "ohlcSource": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "collectedAt": "2026-12-26T15:44:22+09:00",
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
      "asOf": "2026-12-24 일별 금리 (한국은행)",
      "source": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "ohlcSource": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "collectedAt": "2026-12-26T15:44:22+09:00",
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
      "collectedAt": "2026-12-26T15:48:26+09:00",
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
      "value": 3651.5,
      "change": 32.9,
      "changePct": 0.91,
      "open": 3641.6,
      "high": 3677.6,
      "low": 3621.4,
      "asOf": "2026-12-25 시세",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "collectedAt": "2026-12-26T15:48:26+09:00",
      "note": ""
    },
    {
      "id": "silver",
      "group": "원자재",
      "name": "은",
      "unit": "달러/oz",
      "value": 42.81,
      "change": 1,
      "changePct": 2.4,
      "open": 42.3,
      "high": 43.06,
      "low": 41.85,
      "asOf": "2026-12-25 시세",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "collectedAt": "2026-12-26T15:48:26+09:00",
      "note": ""
    },
    {
      "id": "wti",
      "group": "원자재",
      "name": "WTI 유가",
      "unit": "달러/배럴",
      "value": 80.63,
      "change": -0.66,
      "changePct": -0.81,
      "open": 81.18,
      "high": 81.43,
      "low": 80.24,
      "asOf": "2026-12-25 시세",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "collectedAt": "2026-12-26T15:48:26+09:00",
      "note": ""
    },
    {
      "id": "btc",
      "group": "암호화폐",
      "name": "비트코인",
      "unit": "달러",
      "value": 48896.75,
      "change": -468.75,
      "changePct": -0.95,
      "open": 49365.5,
      "high": 50177.89,
      "low": 48719.25,
      "asOf": "2026-12-26 01:48 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "collectedAt": "2026-12-26T15:48:26+09:00",
      "note": ""
    },
    {
      "id": "eth",
      "group": "암호화폐",
      "name": "이더리움",
      "unit": "달러",
      "value": 1556.51,
      "change": -16.07,
      "changePct": -1.02,
      "open": 1572.7,
      "high": 1601.89,
      "low": 1551.83,
      "asOf": "2026-12-26 01:48 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "collectedAt": "2026-12-26T15:48:26+09:00",
      "note": ""
    },
    {
      "id": "bnb",
      "group": "암호화폐",
      "name": "BNB",
      "unit": "달러",
      "value": 462.5,
      "change": -5.8,
      "changePct": -1.24,
      "open": 468.3,
      "high": 476,
      "low": 458.6,
      "asOf": "2026-12-26 15:48 시세 (한국 시간, 24시간 기준)",
      "source": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "ohlcSource": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "collectedAt": "2026-12-26T15:48:26+09:00",
      "note": "USDT 기준 시세"
    },
    {
      "id": "us-aapl",
      "group": "미국 시총 TOP 10",
      "name": "1. 애플 · AAPL",
      "unit": "달러",
      "value": 345.67,
      "change": 3.24,
      "changePct": 0.95,
      "open": 343.58,
      "high": 345.83,
      "low": 342.6,
      "asOf": "2026-12-24 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "collectedAt": "2026-12-26T15:48:26+09:00",
      "note": "",
      "marketCap": "5.02조 달러"
    },
    {
      "id": "us-googl",
      "group": "미국 시총 TOP 10",
      "name": "2. 알파벳 · GOOGL",
      "unit": "달러",
      "value": 292.91,
      "change": 3.49,
      "changePct": 1.21,
      "open": 291.5,
      "high": 293.52,
      "low": 290.9,
      "asOf": "2026-12-24 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "collectedAt": "2026-12-26T15:48:26+09:00",
      "note": "",
      "marketCap": "3.51조 달러"
    },
    {
      "id": "us-msft",
      "group": "미국 시총 TOP 10",
      "name": "3. 마이크로소프트 · MSFT",
      "unit": "달러",
      "value": 466.63,
      "change": 6.42,
      "changePct": 1.4,
      "open": 465.28,
      "high": 466.88,
      "low": 462.58,
      "asOf": "2026-12-24 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "collectedAt": "2026-12-26T15:48:26+09:00",
      "note": "",
      "marketCap": "3.46조 달러"
    },
    {
      "id": "us-nvda",
      "group": "미국 시총 TOP 10",
      "name": "4. 엔비디아 · NVDA",
      "unit": "달러",
      "value": 141.83,
      "change": 1.02,
      "changePct": 0.72,
      "open": 140.02,
      "high": 143.57,
      "low": 139.88,
      "asOf": "2026-12-24 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "collectedAt": "2026-12-26T15:48:26+09:00",
      "note": "",
      "marketCap": "3.40조 달러"
    },
    {
      "id": "us-amzn",
      "group": "미국 시총 TOP 10",
      "name": "5. 아마존 · AMZN",
      "unit": "달러",
      "value": 274.21,
      "change": 0.97,
      "changePct": 0.35,
      "open": 274.66,
      "high": 275.6,
      "low": 273.15,
      "asOf": "2026-12-24 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "collectedAt": "2026-12-26T15:48:26+09:00",
      "note": "",
      "marketCap": "2.96조 달러"
    },
    {
      "id": "us-meta",
      "group": "미국 시총 TOP 10",
      "name": "6. 메타 · META",
      "unit": "달러",
      "value": 736.89,
      "change": 6.67,
      "changePct": 0.91,
      "open": 731.77,
      "high": 744.64,
      "low": 729.51,
      "asOf": "2026-12-24 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "collectedAt": "2026-12-26T15:48:26+09:00",
      "note": "",
      "marketCap": "1.91조 달러"
    },
    {
      "id": "us-avgo",
      "group": "미국 시총 TOP 10",
      "name": "7. 브로드컴 · AVGO",
      "unit": "달러",
      "value": 398.38,
      "change": -1.27,
      "changePct": -0.32,
      "open": 400.01,
      "high": 401.18,
      "low": 396.32,
      "asOf": "2026-12-24 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "collectedAt": "2026-12-26T15:48:26+09:00",
      "note": "",
      "marketCap": "1.91조 달러"
    },
    {
      "id": "us-tsla",
      "group": "미국 시총 TOP 10",
      "name": "8. 테슬라 · TSLA",
      "unit": "달러",
      "value": 393.52,
      "change": -0.5,
      "changePct": -0.13,
      "open": 399.25,
      "high": 399.5,
      "low": 393,
      "asOf": "2026-12-24 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "collectedAt": "2026-12-26T15:48:26+09:00",
      "note": "",
      "marketCap": "1.55조 달러"
    },
    {
      "id": "us-lly",
      "group": "미국 시총 TOP 10",
      "name": "9. 일라이 릴리 · LLY",
      "unit": "달러",
      "value": 1349.81,
      "change": 20.58,
      "changePct": 1.55,
      "open": 1334,
      "high": 1351.11,
      "low": 1332.5,
      "asOf": "2026-12-24 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "collectedAt": "2026-12-26T15:48:26+09:00",
      "note": "",
      "marketCap": "1.27조 달러"
    },
    {
      "id": "us-brkb",
      "group": "미국 시총 TOP 10",
      "name": "10. 버크셔 해서웨이 · BRK.B",
      "unit": "달러",
      "value": 587.84,
      "change": 2.42,
      "changePct": 0.41,
      "open": 586.8,
      "high": 588.5,
      "low": 585.76,
      "asOf": "2026-12-24 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "collectedAt": "2026-12-26T15:48:26+09:00",
      "note": "",
      "marketCap": "1.27조 달러"
    },
    {
      "id": "kr-005930",
      "group": "한국 시총 TOP 10",
      "name": "1. 삼성전자",
      "unit": "원",
      "value": 183900,
      "change": 3100,
      "changePct": 1.71,
      "open": 184100,
      "high": 185000,
      "low": 181600,
      "decimals": 0,
      "asOf": "2026-12-24 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "collectedAt": "2026-12-26T15:48:26+09:00",
      "note": "",
      "marketCap": "1,075조 1,306억원"
    },
    {
      "id": "kr-000660",
      "group": "한국 시총 TOP 10",
      "name": "2. SK하이닉스",
      "unit": "원",
      "value": 1175000,
      "change": -2000,
      "changePct": -0.17,
      "open": 1198000,
      "high": 1208000,
      "low": 1171000,
      "decimals": 0,
      "asOf": "2026-12-24 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "collectedAt": "2026-12-26T15:48:26+09:00",
      "note": "",
      "marketCap": "830조 4,889억원"
    },
    {
      "id": "kr-402340",
      "group": "한국 시총 TOP 10",
      "name": "3. SK스퀘어",
      "unit": "원",
      "value": 712000,
      "change": 18000,
      "changePct": 2.59,
      "open": 708000,
      "high": 727000,
      "low": 698000,
      "decimals": 0,
      "asOf": "2026-12-24 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "collectedAt": "2026-12-26T15:48:26+09:00",
      "note": "",
      "marketCap": "93조 9,299억원"
    },
    {
      "id": "kr-373220",
      "group": "한국 시총 TOP 10",
      "name": "4. LG에너지솔루션",
      "unit": "원",
      "value": 338000,
      "change": -11500,
      "changePct": -3.29,
      "open": 352500,
      "high": 352500,
      "low": 336000,
      "decimals": 0,
      "asOf": "2026-12-24 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "collectedAt": "2026-12-26T15:48:26+09:00",
      "note": "",
      "marketCap": "79조 920억원"
    },
    {
      "id": "kr-009150",
      "group": "한국 시총 TOP 10",
      "name": "5. 삼성전기",
      "unit": "원",
      "value": 932000,
      "change": 3000,
      "changePct": 0.32,
      "open": 945000,
      "high": 953000,
      "low": 927000,
      "decimals": 0,
      "asOf": "2026-12-24 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "collectedAt": "2026-12-26T15:48:26+09:00",
      "note": "",
      "marketCap": "69조 6,145억원"
    },
    {
      "id": "kr-207940",
      "group": "한국 시총 TOP 10",
      "name": "6. 삼성바이오로직스",
      "unit": "원",
      "value": 1426000,
      "change": -14000,
      "changePct": -0.97,
      "open": 1440000,
      "high": 1449000,
      "low": 1425000,
      "decimals": 0,
      "asOf": "2026-12-24 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "collectedAt": "2026-12-26T15:48:26+09:00",
      "note": "",
      "marketCap": "69조 2,479억원"
    },
    {
      "id": "kr-005380",
      "group": "한국 시총 TOP 10",
      "name": "7. 현대차",
      "unit": "원",
      "value": 326000,
      "change": 9500,
      "changePct": 3,
      "open": 320000,
      "high": 338000,
      "low": 314500,
      "decimals": 0,
      "asOf": "2026-12-24 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "collectedAt": "2026-12-26T15:48:26+09:00",
      "note": "",
      "marketCap": "66조 3,301억원"
    },
    {
      "id": "kr-032830",
      "group": "한국 시총 TOP 10",
      "name": "8. 삼성생명",
      "unit": "원",
      "value": 278500,
      "change": -2000,
      "changePct": -0.71,
      "open": 283000,
      "high": 285500,
      "low": 275500,
      "decimals": 0,
      "asOf": "2026-12-24 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "collectedAt": "2026-12-26T15:48:26+09:00",
      "note": "",
      "marketCap": "55조 7,000억원"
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
      "low": 318000,
      "decimals": 0,
      "asOf": "2026-12-24 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/028260"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/028260"
      },
      "collectedAt": "2026-12-26T15:48:26+09:00",
      "note": "",
      "marketCap": "52조 558억원"
    },
    {
      "id": "kr-105560",
      "group": "한국 시총 TOP 10",
      "name": "10. KB금융",
      "unit": "원",
      "value": 143700,
      "change": 1000,
      "changePct": 0.7,
      "open": 143400,
      "high": 144700,
      "low": 142800,
      "decimals": 0,
      "asOf": "2026-12-24 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "collectedAt": "2026-12-26T15:48:26+09:00",
      "note": "",
      "marketCap": "50조 9,686억원"
    }
  ],
  "news": [
    {
      "title": "원/달러 환율 1334.1원…보합 마감",
      "press": "재경일보",
      "url": "https://news.google.com/rss/articles/CBMiS0FVX3lxTFB4WUFSSmIyMVdiUjYwaWVvLU8tSXlaY1hvMWo3RUpsRU9uS3pXekJvTk04NTdWUGltNFE2MHg2WmE1dXhSdDBFbG9NMA?oc=5",
      "publishedAt": "2026-12-25",
      "collectedAt": "2026-12-26T15:48:26+09:00"
    },
    {
      "title": "[환율마감] 원·달러 5거래일째 상승,",
      "press": "이투데이",
      "url": "https://news.google.com/rss/articles/CBMiaEFVX3lxTE85ZzhNRUs3X0hVSE1US056bWQtQW5CRXRNZEJGaUlia2RzUk02WU53QVdrZWh0akF1emFySHFGa01RZGNwRThPQ2d3TmJmbFJ2X24zbzhRWEFLTjNCYXd0ODF6WjR4M3NX?oc=5",
      "publishedAt": "2026-12-25",
      "collectedAt": "2026-12-26T15:48:26+09:00"
    },
    {
      "title": "미중 '관세 휴전' 6개월 연장에 뉴욕증시 상승…다우 5만500선 마감",
      "press": "콕스뉴스",
      "url": "https://news.google.com/rss/articles/CBMiakFVX3lxTE5VRVFFVW9wTmplSUpiNHdlb0NELXNleGR1am9HbHo5NFEzaGYzTlotc3JGcjJzeklCWlZqR01wLUpENjBBaUt3R3BxZV9TeTE0UVR1TFFOWC1jYlh6dmZ1Rnpnd1dCRE9rR0E?oc=5",
      "publishedAt": "2026-12-25",
      "collectedAt": "2026-12-26T15:48:26+09:00"
    },
    {
      "title": "[뉴욕 증시] 美中 무역 휴전 연장, 투자심리 개선...뉴욕 3대 지수 동반 상승 마감",
      "press": "한양경제",
      "url": "https://news.google.com/rss/articles/CBMickFVX3lxTE9ranhTbmV4X25JUVJ3cWJlV3AyV2dQQXM0RDYzbGRDQVdnQWw0UURJVnV1NGhBRDdsb0JBUjdtRGRCZWY4X3Q1SHd0YXRBLXNBTlozSVM0Qm9RZUlmWndfMHBLemRYbEVGQkJoakRjRVdIUQ?oc=5",
      "publishedAt": "2026-12-25",
      "collectedAt": "2026-12-26T15:48:26+09:00"
    },
    {
      "title": "뉴욕증시 3대 지수 상승 마감…’산타랠리’ 기대감",
      "press": "연합뉴스TV",
      "url": "https://news.google.com/rss/articles/CBMiZ0FVX3lxTE1yNnlxSUp2SmdpRktfQjRUUHJjRkdJaTVTNU1RUi1wTHpCSDh3M09lVmZCbUF4N1VQUHdPRXdadFY4dzdrOG1fN2R2b2RCMEZnbVJUbWdaclJ6ZEJHVUgxN1AydjRjWjg?oc=5",
      "publishedAt": "2026-12-25",
      "collectedAt": "2026-12-26T15:48:26+09:00"
    },
    {
      "title": "美 24일(현지) 다우·S&P·나스닥 동반 상승 마감…크리스마스이브에도 오른 이유",
      "press": "네이버 프리미엄콘텐츠",
      "url": "https://news.google.com/rss/articles/CBMigAFBVV95cUxQbmNVOHZzZ1hkRUdWVG5NX1FzSUpFYnRBeUFlWkNUNFdXWDlMSDN4dkhqeWNsUXQ0czBrU1FJSnltT3dRbUkyd05IaktQUlRPWTkwaExOVTM2X0llSDA0cTZWVVkzSEJfRno3OFZjaWlHTWpUQV9xUm1tVGlCTXNMeA?oc=5",
      "publishedAt": "2026-12-25",
      "collectedAt": "2026-12-26T15:48:26+09:00"
    },
    {
      "title": "트럼프, 반도체 수출 통제법 서명하겠다.",
      "press": "네이버 프리미엄콘텐츠",
      "url": "https://news.google.com/rss/articles/CBMigwFBVV95cUxORVljczlpUlVCcGx3TmQtSF9rMm9NNXdwWlc4d1ZwU1poalA5TnVBczZPU2pYWTZpRGc0ZXBYMnJ0dzZhY1RaQW4xR0tTVU9PNElDc1BFM1RqYUtPb0gyeEhPNjE0VlpfVndHQmhrR19vU2t0ZnJrdEwycXBIeFJGdk1BMA?oc=5",
      "publishedAt": "2026-12-25",
      "collectedAt": "2026-12-26T15:48:26+09:00"
    },
    {
      "title": "뉴욕증시, 일제히 상승 마감…‘산타랠리’ 기대에 다우 0.86%↑",
      "press": "공감신문",
      "url": "https://news.google.com/rss/articles/CBMiaEFVX3lxTE9uZVVCaVVtSDVWWkdhZkZXRjBLN0RjQ3NoekY3ZEhqMnFIVWFGaVhqVnRFZHl5bnFRMW1zSF9ueWxzWXRMZm4tc0xJdlRwR21zaVdwQTA5dXF1RWpJN1E5RE1nd3pQSVFh?oc=5",
      "publishedAt": "2026-12-25",
      "collectedAt": "2026-12-26T15:48:26+09:00"
    },
    {
      "title": "뉴욕증시, 일제히 상승 마감‥반도체주 상승폭 반납",
      "press": "MBC 뉴스",
      "url": "https://news.google.com/rss/articles/CBMidkFVX3lxTE9Qekl3MDd4cnZvZ0ctVnE5SlVRa01wNmk3Q2NreXJiTEFYcHEtZ0pSeHhndVRpTEN3SUdvOXQ5RTlENVlGeEZwcXdaeXFyMkpQTVpTQl9ySFhHZ1NUR2VZT0hiWWUtVk0zdnVsTnNvblZIQzJ3c2fSAXZBVV95cUxNZ2stSEpRa2RSQld5ZFp4UlZPN1BJOU03WDRBd3c2YWc1VUN3d3pndXhOQ3gxeU93WkdNYjBQMkV1OHpERjhISmdtYlJJN1lOSjAyTGxqVGxlb2VXQlV1MXlJM2w3NkhwM0pmRFpWS1NxQ3A2blFR?oc=5",
      "publishedAt": "2026-12-25",
      "collectedAt": "2026-12-26T15:48:26+09:00"
    },
    {
      "title": "뉴욕증시, ‘산타 랠리’ 첫날 일제히 상승… 반도체주는 약세",
      "press": "Chosunbiz",
      "url": "https://news.google.com/rss/articles/CBMingFBVV95cUxPSWljQVpHUWd2bFlHZkF3R1J5TXM4aFN2d1JvZXFDMGJXdzJ0OVpxbDNGZjQ0dVJDYkMtNWV6OTlOTUJEdHB5UnU5d29pM0RZcngydnRGbWd6bG1DUU1SRGo0bXNobl9WanlOMGc0SnkzbHQxS2RKa1JyaGRWaEFZMktQTFI4NndwRFVBcmtSNDNDWHAxUDNMd2RpUk4tUdIBsgFBVV95cUxQbFBWa3hvS0ZDaTJXWFc3anVjdE1PNGtXQ0xCVlFVM01TN2dGNUU4T2VyREpVbnFQWmxtUGswYWdCV19sQUJCQllFZ3N0UmZaWE9fSGFXSHdCLVlPYU5GUVBNVXdyaUJBWjRHSGlSQktVZlozLUtQdTloOUQyV2pySlJ2RlV4dTR3Z0RVRVlZSURmNHRHZ0Z4VkplSThJMkhqcGcwNnFsWHB3NXU1NEF4d1Bn?oc=5",
      "publishedAt": "2026-12-25",
      "collectedAt": "2026-12-26T15:48:26+09:00"
    },
    {
      "title": "외환｜달러-원 뉴욕장 1,330원 중반…4.2원 하락",
      "press": "OBC 뉴스",
      "url": "https://news.google.com/rss/articles/CBMiakFVX3lxTE1ubGVKcTlGZDk1Y2NydHljNURWaFFpck9LaGVjbGNraW9ScEFIazQtZEpnX2dNeXVBb1I3RWs4T252aHVaVHdldTNDOW1fZDVIZUZXbFdjYV9haTBueWx1LVVHNl9BSTNFc2c?oc=5",
      "publishedAt": "2026-12-24",
      "collectedAt": "2026-12-26T15:48:26+09:00"
    },
    {
      "title": "수출기업 달러 매도에 환율 1335원…외환 거래량 연중 최저권",
      "press": "OBC 뉴스",
      "url": "https://news.google.com/rss/articles/CBMiakFVX3lxTE5ROVAtNnFOOS00SU9MdktaeVRidUp5RTlJMU9CNGFJakZEWkhtdllKSGRNcmR1aWszLXBKSnNTUk9VNzQxdEdSZFZrUVhyZWUwUnZwVGVmTlhzMTBITkpoV3RQMHVSSW1IZHc?oc=5",
      "publishedAt": "2026-12-24",
      "collectedAt": "2026-12-26T15:48:26+09:00"
    },
    {
      "title": "SanDisk Is Down 9% in a Week Even After a 195% Run This Year as Wall Street Splits on Memory. Can SNDK Stock Hit $100 in 2027?",
      "press": "24/7 Wall St.",
      "url": "https://news.google.com/rss/articles/CBMi-AFBVV95cUxNak1MMXd6SmJIaVBjMUFGaktHcVFoQmRaS2JvN0dqblBHakVGR2EwRktEQW5ETTcwY0hFYjR0T19SZWxJcEs5N2lZczZHVWlTbVc4M0VXcWhjQkljdWZrTW41dFBrSzJXdEUzMW5FMUZpWFZZMW8tTkp4UmlkeERDdFBETTRrSFVuMC1HdVBTaFJZX0ZUdUNBNk5sWDhMNDNkUnpQYUc4akl0VFVPNHBxV3BwYWVfajFyUG9EZm9NaWtDWDZrcEo4RW9KSW13ZUk4QXpMdkkzMDg0dC1BTU41aVBYdkRCRjQ2TU15UVZ2STZNTFVsQkxVZQ?oc=5",
      "publishedAt": "2026-12-26",
      "collectedAt": "2026-12-26T15:48:26+09:00"
    },
    {
      "title": "Nvidia’s Worst Quarter Since 2022 Could End in a Bull Market",
      "press": "24/7 Wall St.",
      "url": "https://news.google.com/rss/articles/CBMipgFBVV95cUxOdU9SaWs4bEQwc2VmejNMZGtsWkxfTXE5NFB0aEhpS3FOc3R0OE5aZjRPV2ZtNDR0b0tLQ04tQlRoSXA3MWlmbjFKWlFuQXNSYTdwQUdsU01SaWVCMlRyVFF3dFQwVG5hLW5IZVg3cVlocTJDT2kyVFhyNFRiQm91Szc5a2NDcnBqQWx3ZzU2UVJZUWktRFZBSXVfTk0ya1RaV2xBc3l3?oc=5",
      "publishedAt": "2026-12-25",
      "collectedAt": "2026-12-26T15:48:26+09:00"
    },
    {
      "title": "Wall St Week Ahead Investors eye Fed minutes to close out volatile US stocks year",
      "press": "Reuters",
      "url": "https://news.google.com/rss/articles/CBMiwAFBVV95cUxQRWphYURCLU93bWx4YWhhN1Vib1JmSy1ZSmRBTExEdnFDcFA4U2VjSmJNNVd6bkNncWptbXBvN0lGUHIwWEl5ZF94U0JJYVJmTmdscFB3RTlrOWdrOXVWWDdvM3VmQkdCejFGTTRObHo4WENsMHVydEtmUFo0US1qY21OV0J6OVVad1JicUxBNk5sLWtmQ3dUOHZyRmh2QW1ORVg3X1MyeTZyMWhER05EYmNYTldrWDNYOFZpOUxWaTI?oc=5",
      "publishedAt": "2026-12-25",
      "collectedAt": "2026-12-26T15:48:26+09:00"
    }
  ]
};
