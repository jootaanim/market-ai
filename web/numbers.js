// 시황 현황판 숫자 파일 (GitHub Actions가 5분마다 자동 생성)
// - 시세: CNBC 시세 데이터(지연 시세일 수 있음), 뉴스: Google 뉴스 RSS
// - 가져오지 못한 지표는 이전 값을 그대로 두며, 그 값의 asOf·collectedAt이 함께 남는다.
window.MARKET_DATA = {
  "generatedAt": "2026-12-25T06:16:13+09:00",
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
      "asOf": "2026-12-24 종가 (한국 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "collectedAt": "2026-12-25T06:16:13+09:00",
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
      "asOf": "2026-12-24 종가 (한국 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "collectedAt": "2026-12-25T06:16:13+09:00",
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
      "asOf": "2026-12-24 13:41 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "collectedAt": "2026-12-25T06:16:13+09:00",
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
      "asOf": "2026-12-24 14:15 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "collectedAt": "2026-12-25T06:16:13+09:00",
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
      "asOf": "2026-12-24 13:50 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "collectedAt": "2026-12-25T06:16:13+09:00",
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
      "asOf": "2026-12-24 14:15 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "collectedAt": "2026-12-25T06:16:13+09:00",
      "note": ""
    },
    {
      "id": "usdkrw",
      "group": "환율",
      "name": "원/달러 (USD)",
      "unit": "원",
      "value": 1333.26,
      "change": -4.29,
      "changePct": -0.32,
      "open": 1337.33,
      "high": 1337.88,
      "low": 1332.19,
      "asOf": "2026-12-24 16:15 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "collectedAt": "2026-12-25T06:16:13+09:00",
      "note": ""
    },
    {
      "id": "jpykrw",
      "group": "환율",
      "name": "원/엔 (100엔)",
      "unit": "원",
      "value": 823.3,
      "change": -3.11,
      "changePct": -0.38,
      "open": 826.28,
      "high": 826.72,
      "low": 822.39,
      "asOf": "2026-12-24 16:16 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "collectedAt": "2026-12-25T06:16:13+09:00",
      "note": ""
    },
    {
      "id": "eurkrw",
      "group": "환율",
      "name": "원/유로 (EUR)",
      "unit": "원",
      "value": 1426.99,
      "change": -0.71,
      "changePct": -0.05,
      "open": 1427.47,
      "high": 1431.67,
      "low": 1423.56,
      "asOf": "2026-12-24 16:16 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "collectedAt": "2026-12-25T06:16:13+09:00",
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
      "collectedAt": "2026-12-25T06:16:13+09:00",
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
      "collectedAt": "2026-12-25T06:16:13+09:00",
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
      "collectedAt": "2026-12-25T06:16:13+09:00",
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
      "asOf": "2026-12-22 일별 금리 (한국은행)",
      "source": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "ohlcSource": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "collectedAt": "2026-12-25T06:16:13+09:00",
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
      "collectedAt": "2026-12-25T06:16:13+09:00",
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
      "asOf": "2026-12-24 13:44 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "collectedAt": "2026-12-25T06:16:13+09:00",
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
      "asOf": "2026-12-24 13:44 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "collectedAt": "2026-12-25T06:16:13+09:00",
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
      "asOf": "2026-12-24 13:44 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "collectedAt": "2026-12-25T06:16:13+09:00",
      "note": ""
    },
    {
      "id": "btc",
      "group": "암호화폐",
      "name": "비트코인",
      "unit": "달러",
      "value": 48478.5,
      "change": 1337.39,
      "changePct": 2.84,
      "open": 47141.75,
      "high": 49915.25,
      "low": 46802.6,
      "asOf": "2026-12-24 16:16 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "collectedAt": "2026-12-25T06:16:13+09:00",
      "note": ""
    },
    {
      "id": "eth",
      "group": "암호화폐",
      "name": "이더리움",
      "unit": "달러",
      "value": 1545.45,
      "change": 24.47,
      "changePct": 1.61,
      "open": 1521.01,
      "high": 1600.99,
      "low": 1510.27,
      "asOf": "2026-12-24 16:16 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "collectedAt": "2026-12-25T06:16:13+09:00",
      "note": ""
    },
    {
      "id": "bnb",
      "group": "암호화폐",
      "name": "BNB",
      "unit": "달러",
      "value": 459.6,
      "change": 6.1,
      "changePct": 1.34,
      "open": 453.5,
      "high": 471.9,
      "low": 452,
      "asOf": "2026-12-25 06:16 시세 (한국 시간, 24시간 기준)",
      "source": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "ohlcSource": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "collectedAt": "2026-12-25T06:16:13+09:00",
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
      "asOf": "2026-12-24 13:00 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "collectedAt": "2026-12-25T06:16:13+09:00",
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
      "asOf": "2026-12-24 13:00 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "collectedAt": "2026-12-25T06:16:13+09:00",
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
      "asOf": "2026-12-24 13:00 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "collectedAt": "2026-12-25T06:16:13+09:00",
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
      "asOf": "2026-12-24 13:00 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "collectedAt": "2026-12-25T06:16:13+09:00",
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
      "asOf": "2026-12-24 13:00 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "collectedAt": "2026-12-25T06:16:13+09:00",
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
      "asOf": "2026-12-24 13:00 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "collectedAt": "2026-12-25T06:16:13+09:00",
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
      "asOf": "2026-12-24 13:00 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "collectedAt": "2026-12-25T06:16:13+09:00",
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
      "asOf": "2026-12-24 13:00 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "collectedAt": "2026-12-25T06:16:13+09:00",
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
      "asOf": "2026-12-24 13:10 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "collectedAt": "2026-12-25T06:16:13+09:00",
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
      "asOf": "2026-12-24 13:10 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "collectedAt": "2026-12-25T06:16:13+09:00",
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
      "collectedAt": "2026-12-25T06:16:13+09:00",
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
      "collectedAt": "2026-12-25T06:16:13+09:00",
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
      "collectedAt": "2026-12-25T06:16:13+09:00",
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
      "collectedAt": "2026-12-25T06:16:13+09:00",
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
      "collectedAt": "2026-12-25T06:16:13+09:00",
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
      "collectedAt": "2026-12-25T06:16:13+09:00",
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
      "collectedAt": "2026-12-25T06:16:13+09:00",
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
      "collectedAt": "2026-12-25T06:16:13+09:00",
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
      "collectedAt": "2026-12-25T06:16:13+09:00",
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
      "collectedAt": "2026-12-25T06:16:13+09:00",
      "note": "",
      "marketCap": "50조 9,686억원"
    }
  ],
  "news": [
    {
      "title": "뉴욕증시, 산타랠리 기대감에 일제히 상승 마감",
      "press": "스페셜타임스",
      "url": "https://news.google.com/rss/articles/CBMic0FVX3lxTFBNTlU5eGVqREx5Z2o3aTdkRW1VMFpkOU4tZ3BTY3p5N3hfNlY1ZTNGRXM1TGI2Z3h5ZjZNU3lHdTRJNUpnbFBIb3N4LTZMNnM4VGpKWm9aTDF4VGFSV0tDVWFGR185THJJendhMmlMSHhXNzA?oc=5",
      "publishedAt": "2026-12-25",
      "collectedAt": "2026-12-25T06:12:08+09:00"
    },
    {
      "title": "뉴욕증시, ‘산타랠리’ 기대감 속 일제히 상승 마감",
      "press": "KBS 뉴스",
      "url": "https://news.google.com/rss/articles/CBMiW0FVX3lxTFA1WTBxb3BqbTZrNHlOeE1IeS1rbHlXbnItT05BWkpzQ1NGNkxvVUQ3LUxGaElWVGpVb2hxdng5eWtXaTNVTGlMOTNfT211Y1JDM3FMWTY3SFNUQ1k?oc=5",
      "publishedAt": "2026-12-25",
      "collectedAt": "2026-12-25T06:12:08+09:00"
    },
    {
      "title": "뉴욕증시, 일제히 상승 마감…'산타랠리' 기대감(종합)",
      "press": "연합뉴스",
      "url": "https://news.google.com/rss/articles/CBMiW0FVX3lxTFBUMlF3MjJiZUxqc2JDMmZoRnJkejJqRVEtNmRzX3BkQWF5ZW5IRGxFbzNod1M3RG5sWlliMDFPN21CMUJkamNEenVxcW40UXQybkl4eFR1NkFsekXSAWBBVV95cUxNeEY0aE5LcXc5RGpDck4wREhlSnFGb3Axdk9ENEd3cFRST1RzUnpRQjFkZHN2alhhTEVDVURDZC1kT1FiRldoMG5HX3h3RnJ6c0htRm9DcWNLd3pwbGlRYm4?oc=5",
      "publishedAt": "2026-12-25",
      "collectedAt": "2026-12-25T06:12:08+09:00"
    },
    {
      "title": "뉴욕증시, 크리스마스이브 상승 마감…3대 지수 주간 강세",
      "press": "블루밍비트",
      "url": "https://news.google.com/rss/articles/CBMiUEFVX3lxTFBkSFNGejN4bHRqOXNHWUwtVkMzSUJqaEFGRTRMWmFQb21lbzZlZEt0Q19IRGl2LUNobDJCWU13Z2FzNlJHZmNSUFB4WVdSbTA2?oc=5",
      "publishedAt": "2026-12-25",
      "collectedAt": "2026-12-25T06:12:08+09:00"
    },
    {
      "title": "뉴욕증시, 미중 무역 휴전 연장에 상승 마감…‘산타랠리’ 기대감",
      "press": "동아일보",
      "url": "https://news.google.com/rss/articles/CBMic0FVX3lxTE9zT3BXZTFqMHFOelBYdHhLY09Lakl3LWtsQVU3bUNCQk8tY01BMFNiYXVqSjZsa216a0h5djRwZGRsTGFiak1vWVljVTYzNTQ0Tkt5WFB1bW5SLTV5eFVVTjh4MktYN0dLNXR5N245Y3pHdXfSAWZBVV95cUxOdV9EUFBnSm1BbGJDazVfUmVPbm0zakVTczlWN3l4WnBhSm9xNF9hakxTTDk2WWRUTVZiY0hPWk9ESER6SXhjam44RGU0Z09Od19IME45MmFFbEdMMnBabzNaTm4tRXc?oc=5",
      "publishedAt": "2026-12-25",
      "collectedAt": "2026-12-25T06:12:08+09:00"
    },
    {
      "title": "뉴욕증시, '산타 랠리' 기대감 속 일제히 상승 마감",
      "press": "news.sbs.co.kr",
      "url": "https://news.google.com/rss/articles/CBMihgFBVV95cUxPY2RxQkZPYWFjcnduc1ctcUJ0U21ScUtEeURoTkE3V0FweVZMVjNrSUNKYUQybU41U0psa2JtVEhIalZuODVSZWVPQXNlU0ppaTBjWXppNHpwZUhvT0xSeGpVRU90cE9MMXNlOGQ1ZWpIb2RUbWJvWjdxazAxQ2ROUkcxUUdwZw?oc=5",
      "publishedAt": "2026-12-25",
      "collectedAt": "2026-12-25T06:12:08+09:00"
    },
    {
      "title": "미중 무역휴전 연장에 산타랠리 탄력…반도체만 울상[뉴욕마감]",
      "press": "머니투데이",
      "url": "https://news.google.com/rss/articles/CBMiaEFVX3lxTFBWV0phWXBrTFNwMGx2V01GTUhreFpWZnVOQ3FzVnFDa3QzcEdkcEdDNmota3VNRWhkZWZ0M2dVNnBBcVlYc0dEdTR6d0xQNmRKUGRvcDdOOUE4ci00OVI5OXo0VXY3R2050gFuQVVfeXFMTUM1WEwxdmoyajNPVmloS3hOR2FpZ1JySHdhWnRUcGFFQWJOY1dzZW55b21NR0txRTNkNFJ6Z0xrcWhFM0V5Q3ZBUXJHUG9WVU5UVVFMXy1abzllRXFNTy1mc3J4WjM5aTd5VnAzZkE?oc=5",
      "publishedAt": "2026-12-25",
      "collectedAt": "2026-12-25T06:12:08+09:00"
    },
    {
      "title": "[뉴욕증시] 미·중 무역휴전 6개월 연장 상승 마감…2주 연속 상승",
      "press": "더페어",
      "url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE1TZmZtT0prY0JkWUE4MjVvc0p2X1BRczdUM2p4MTR3dWxJT0NSX1h5Q3ktelNnQTdVVVVyLWRrU0tocE5LcHBlaS1NMmNDWElaZ1c4R0VOdTlRNmJhR0doZ18yYnJONkgxMzA5MFFLNknSAXRBVV95cUxQYTBwR20takRQMV81OVB1eEVPWjBnc3BJSU5ybHlSU1RPRzlpNGVXRlRwejFFZDVBZ3otYVg4TFBHNi02QVlhZlBhclN0RnBJYmwwMFg5WDBWNmE4YlJJdm9DVTFLWV9HZ3RBc3U4SXRCeUVQdA?oc=5",
      "publishedAt": "2026-12-25",
      "collectedAt": "2026-12-25T06:12:08+09:00"
    },
    {
      "title": "외환｜달러-원 뉴욕장 1,330원 중반…4.2원 하락",
      "press": "OBC 뉴스",
      "url": "https://news.google.com/rss/articles/CBMiakFVX3lxTE1ubGVKcTlGZDk1Y2NydHljNURWaFFpck9LaGVjbGNraW9ScEFIazQtZEpnX2dNeXVBb1I3RWs4T252aHVaVHdldTNDOW1fZDVIZUZXbFdjYV9haTBueWx1LVVHNl9BSTNFc2c?oc=5",
      "publishedAt": "2026-12-24",
      "collectedAt": "2026-12-25T06:12:08+09:00"
    },
    {
      "title": "수출기업 달러 매도에 환율 1335원…외환 거래량 연중 최저권",
      "press": "OBC 뉴스",
      "url": "https://news.google.com/rss/articles/CBMiakFVX3lxTE5ROVAtNnFOOS00SU9MdktaeVRidUp5RTlJMU9CNGFJakZEWkhtdllKSGRNcmR1aWszLXBKSnNTUk9VNzQxdEdSZFZrUVhyZWUwUnZwVGVmTlhzMTBITkpoV3RQMHVSSW1IZHc?oc=5",
      "publishedAt": "2026-12-24",
      "collectedAt": "2026-12-25T06:12:08+09:00"
    },
    {
      "title": "원·달러 환율, 위험선호 심리 회복에 1,330원대 중반 하락...3.5원↓",
      "press": "베타뉴스",
      "url": "https://news.google.com/rss/articles/CBMiZEFVX3lxTFB1eHJWY0x1Ym1NVkNBTzRGd1NaTjlZdUplTHNad1pKaEVZMXFta0QzVjRiRUNUU2daR1cwQnhjclRWTkV4NlpZU0tCVjc0OWZWWUJpUC1zdzI5OXU0TEJ5NmNYdDU?oc=5",
      "publishedAt": "2026-12-24",
      "collectedAt": "2026-12-25T06:12:08+09:00"
    },
    {
      "title": "[외환-마감] 산타 대신 네고…성탄절 앞두고 1,330원대서 하락",
      "press": "연합인포맥스",
      "url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE4yRzJuUGlCb0xFUm5aMjFKWG5VMnJUMm1IM2IzYmwtS20yandnbEtGVW92Z2QyejVJVDZNdWxmR2tOdmRKTVM4ck1Mdl9SX2w5T0lMcFVNMWtFV0dZa1FPVVdHeWd2WGk5dUtHQmlqVzc?oc=5",
      "publishedAt": "2026-12-24",
      "collectedAt": "2026-12-25T06:12:08+09:00"
    },
    {
      "title": "Wall Street ends higher on Christmas Eve on trade optimism, megacap gains",
      "press": "Reuters",
      "url": "https://news.google.com/rss/articles/CBMiswFBVV95cUxOR3ZJV0FWVFd5VzAtN3EtRV8tTllKZkNSTmF5OHFMbkp4eVc5bUJLNGhLTWlzNVh1UXNXbUZsM0R3VEd2NTZ1SlNtMlZZN0FsNi11M2JyZjJoT21sZ1F0OXJTSVJ3MDE3MFd6S09fczFXa0c3dGxVeEN0bjhhYTQ2dUItczU3a0FvTUlJckFSR09GRUFIZ3J3Q2dhRk9xU1VKZnJWRjlETENIbzBCYXZlR2JPbw?oc=5",
      "publishedAt": "2026-12-25",
      "collectedAt": "2026-12-25T06:12:08+09:00"
    },
    {
      "title": "Santa Rally Lands on Wall Street, Bitcoin Jumps 6%: Stock Market Today",
      "press": "Benzinga",
      "url": "https://news.google.com/rss/articles/CBMi0wFBVV95cUxNTmxtV0dXOFA5UWwxN05PaWNBczk2VmNJN3ZiSEhHbkUyUHZkeGlGVThVWFo0cldEVWhrSmFsaXZPNlVDY0RQZHM4NHJHUzJVM3RoVHRTRWhpbDVpaEhzQmZVZ2puU3QyNW1Ud1pranVoZEkxdVVCdXA2TzJNQnZlTV9uR3doV3l6RVo1eVZVeWFNTU9HbzIwSFU3YjlwME5FUGpSMU5sc2huY3JXbTVBMl85VzIyTGljdWZCN0NuU2FLLWN5V2V3RGFQY2F1Z2tNMGF3?oc=5",
      "publishedAt": "2026-12-25",
      "collectedAt": "2026-12-25T06:12:08+09:00"
    },
    {
      "title": "Broadcom CEO Hock Tan Sells $17 Million of AVGO Stock Near $400",
      "press": "24/7 Wall St.",
      "url": "https://news.google.com/rss/articles/CBMiqAFBVV95cUxOWHdwamxSUHJHMWVBSWFTWGtUeUFKREJSeWpMOTRxQlJsaTcwRVNfSjQ1LXFpajc1YldlcEdmZ3kwc0RvSUt4WXVJRExVVUl0YW9wVUFvYjYwVkRXclc5dk9menpDbDFBOTdBZmJwaGZabGF2RjlvVHZlMU5MRWRXQ1J5MEUxc1loNXFZZlRpM2tCTUV0ajNBOTJwSWJOUEQySjRJSEFoWFI?oc=5",
      "publishedAt": "2026-12-24",
      "collectedAt": "2026-12-25T06:12:08+09:00"
    }
  ]
};
