// 시황 현황판 숫자 파일 (GitHub Actions가 5분마다 자동 생성)
// - 시세: CNBC 시세 데이터(지연 시세일 수 있음), 뉴스: Google 뉴스 RSS
// - 가져오지 못한 지표는 이전 값을 그대로 두며, 그 값의 asOf·collectedAt이 함께 남는다.
window.MARKET_DATA = {
  "generatedAt": "2026-12-28T16:35:41+09:00",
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
      "collectedAt": "2026-12-28T16:35:41+09:00",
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
      "collectedAt": "2026-12-28T16:35:41+09:00",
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
      "collectedAt": "2026-12-28T16:35:41+09:00",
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
      "collectedAt": "2026-12-28T16:35:41+09:00",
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
      "collectedAt": "2026-12-28T16:35:41+09:00",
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
      "collectedAt": "2026-12-28T16:35:41+09:00",
      "note": ""
    },
    {
      "id": "usdkrw",
      "group": "환율",
      "name": "원/달러 (USD)",
      "unit": "원",
      "value": 1337.32,
      "change": 4.52,
      "changePct": 0.34,
      "open": 1332.8,
      "high": 1339.42,
      "low": 1333.28,
      "asOf": "2026-12-28 02:35 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "collectedAt": "2026-12-28T16:35:41+09:00",
      "note": ""
    },
    {
      "id": "jpykrw",
      "group": "환율",
      "name": "원/엔 (100엔)",
      "unit": "원",
      "value": 822.66,
      "change": -0.41,
      "changePct": -0.05,
      "open": 823.22,
      "high": 826.39,
      "low": 821.15,
      "asOf": "2026-12-28 02:35 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "collectedAt": "2026-12-28T16:35:41+09:00",
      "note": ""
    },
    {
      "id": "eurkrw",
      "group": "환율",
      "name": "원/유로 (EUR)",
      "unit": "원",
      "value": 1429.06,
      "change": 3.5,
      "changePct": 0.25,
      "open": 1425.16,
      "high": 1432.78,
      "low": 1425.37,
      "asOf": "2026-12-28 02:35 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "collectedAt": "2026-12-28T16:35:41+09:00",
      "note": ""
    },
    {
      "id": "us10y",
      "group": "채권금리",
      "name": "미국 국채 10년",
      "unit": "%",
      "value": 5.017,
      "change": -0.015,
      "changePct": "확인 필요",
      "open": 5.02,
      "high": 5.028,
      "low": 4.995,
      "asOf": "2026-12-28 01:29 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "collectedAt": "2026-12-28T16:35:41+09:00",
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
      "collectedAt": "2026-12-28T16:35:41+09:00",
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
      "collectedAt": "2026-12-28T16:35:41+09:00",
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
      "collectedAt": "2026-12-28T16:35:41+09:00",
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
      "collectedAt": "2026-12-28T16:35:41+09:00",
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
      "value": 3612.7,
      "change": -34,
      "changePct": -0.93,
      "open": 3659.7,
      "high": 3659.9,
      "low": 3597.5,
      "asOf": "2026-12-28 02:25 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "collectedAt": "2026-12-28T16:35:41+09:00",
      "note": ""
    },
    {
      "id": "silver",
      "group": "원자재",
      "name": "은",
      "unit": "달러/oz",
      "value": 41.9,
      "change": -0.86,
      "changePct": -2.01,
      "open": 43.23,
      "high": 43.24,
      "low": 41.83,
      "asOf": "2026-12-28 02:25 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "collectedAt": "2026-12-28T16:35:41+09:00",
      "note": ""
    },
    {
      "id": "wti",
      "group": "원자재",
      "name": "WTI 유가",
      "unit": "달러/배럴",
      "value": 80.86,
      "change": -0.07,
      "changePct": -0.09,
      "open": 80.93,
      "high": 81.49,
      "low": 79.89,
      "asOf": "2026-12-28 02:25 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "collectedAt": "2026-12-28T16:35:41+09:00",
      "note": ""
    },
    {
      "id": "btc",
      "group": "암호화폐",
      "name": "비트코인",
      "unit": "달러",
      "value": 48065.75,
      "change": -1669.11,
      "changePct": -3.36,
      "open": 49734.86,
      "high": 49881,
      "low": 47700.5,
      "asOf": "2026-12-28 02:35 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "collectedAt": "2026-12-28T16:35:41+09:00",
      "note": ""
    },
    {
      "id": "eth",
      "group": "암호화폐",
      "name": "이더리움",
      "unit": "달러",
      "value": 1537.23,
      "change": -51.73,
      "changePct": -3.26,
      "open": 1588.48,
      "high": 1594.09,
      "low": 1525.51,
      "asOf": "2026-12-28 02:35 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "collectedAt": "2026-12-28T16:35:41+09:00",
      "note": ""
    },
    {
      "id": "bnb",
      "group": "암호화폐",
      "name": "BNB",
      "unit": "달러",
      "value": 455.4,
      "change": -15.5,
      "changePct": -3.29,
      "open": 470.9,
      "high": 473,
      "low": 452.2,
      "asOf": "2026-12-28 16:35 시세 (한국 시간, 24시간 기준)",
      "source": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "ohlcSource": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "collectedAt": "2026-12-28T16:35:41+09:00",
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
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-24 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "collectedAt": "2026-12-28T16:35:41+09:00",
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
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-24 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "collectedAt": "2026-12-28T16:35:41+09:00",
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
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-24 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "collectedAt": "2026-12-28T16:35:41+09:00",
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
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-24 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "collectedAt": "2026-12-28T16:35:41+09:00",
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
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-24 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "collectedAt": "2026-12-28T16:35:41+09:00",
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
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-24 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "collectedAt": "2026-12-28T16:35:41+09:00",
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
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-24 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "collectedAt": "2026-12-28T16:35:41+09:00",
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
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-24 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "collectedAt": "2026-12-28T16:35:41+09:00",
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
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-24 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "collectedAt": "2026-12-28T16:35:41+09:00",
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
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-24 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "collectedAt": "2026-12-28T16:35:41+09:00",
      "note": "",
      "marketCap": "1.27조 달러"
    },
    {
      "id": "kr-005930",
      "group": "한국 시총 TOP 10",
      "name": "1. 삼성전자",
      "unit": "원",
      "value": 179000,
      "change": -4700,
      "changePct": -2.56,
      "open": 183700,
      "high": 184100,
      "low": 178500,
      "decimals": 0,
      "asOf": "2026-12-28 16:35 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "collectedAt": "2026-12-28T16:35:41+09:00",
      "note": "",
      "marketCap": "1,046조 4,839억원"
    },
    {
      "id": "kr-000660",
      "group": "한국 시총 TOP 10",
      "name": "2. SK하이닉스",
      "unit": "원",
      "value": 1124000,
      "change": -54000,
      "changePct": -4.58,
      "open": 1178000,
      "high": 1178000,
      "low": 1120000,
      "decimals": 0,
      "asOf": "2026-12-28 16:35 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "collectedAt": "2026-12-28T16:35:41+09:00",
      "note": "",
      "marketCap": "794조 4,422억원"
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
      "asOf": "2026-12-28 16:35 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "collectedAt": "2026-12-28T16:35:41+09:00",
      "note": "",
      "marketCap": "90조 2,360억원"
    },
    {
      "id": "kr-373220",
      "group": "한국 시총 TOP 10",
      "name": "4. LG에너지솔루션",
      "unit": "원",
      "value": 339500,
      "change": 1000,
      "changePct": 0.3,
      "open": 336500,
      "high": 349000,
      "low": 332000,
      "decimals": 0,
      "asOf": "2026-12-28 16:35 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "collectedAt": "2026-12-28T16:35:41+09:00",
      "note": "",
      "marketCap": "79조 4,430억원"
    },
    {
      "id": "kr-207940",
      "group": "한국 시총 TOP 10",
      "name": "5. 삼성바이오로직스",
      "unit": "원",
      "value": 1453000,
      "change": 27000,
      "changePct": 1.89,
      "open": 1435000,
      "high": 1489000,
      "low": 1418000,
      "decimals": 0,
      "asOf": "2026-12-28 16:35 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "collectedAt": "2026-12-28T16:35:41+09:00",
      "note": "",
      "marketCap": "70조 5,591억원"
    },
    {
      "id": "kr-009150",
      "group": "한국 시총 TOP 10",
      "name": "6. 삼성전기",
      "unit": "원",
      "value": 906000,
      "change": -34000,
      "changePct": -3.62,
      "open": 935000,
      "high": 940000,
      "low": 902000,
      "decimals": 0,
      "asOf": "2026-12-28 16:35 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "collectedAt": "2026-12-28T16:35:41+09:00",
      "note": "",
      "marketCap": "67조 6,725억원"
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
      "asOf": "2026-12-28 16:35 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "collectedAt": "2026-12-28T16:35:41+09:00",
      "note": "",
      "marketCap": "62조 5,659억원"
    },
    {
      "id": "kr-032830",
      "group": "한국 시총 TOP 10",
      "name": "8. 삼성생명",
      "unit": "원",
      "value": 272500,
      "change": -5500,
      "changePct": -1.98,
      "open": 278000,
      "high": 281000,
      "low": 270000,
      "decimals": 0,
      "asOf": "2026-12-28 16:35 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "collectedAt": "2026-12-28T16:35:41+09:00",
      "note": "",
      "marketCap": "54조 5,000억원"
    },
    {
      "id": "kr-068270",
      "group": "한국 시총 TOP 10",
      "name": "9. 셀트리온",
      "unit": "원",
      "value": 220000,
      "change": 8000,
      "changePct": 3.77,
      "open": 213500,
      "high": 224000,
      "low": 210000,
      "decimals": 0,
      "asOf": "2026-12-28 16:35 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/068270"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/068270"
      },
      "collectedAt": "2026-12-28T16:35:41+09:00",
      "note": "",
      "marketCap": "51조 684억원"
    },
    {
      "id": "kr-105560",
      "group": "한국 시총 TOP 10",
      "name": "10. KB금융",
      "unit": "원",
      "value": 143100,
      "change": -400,
      "changePct": -0.28,
      "open": 143800,
      "high": 146000,
      "low": 142600,
      "decimals": 0,
      "asOf": "2026-12-28 16:35 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "collectedAt": "2026-12-28T16:35:41+09:00",
      "note": "",
      "marketCap": "50조 7,558억원"
    }
  ],
  "news": [
    {
      "title": "미·중 휴전에도 반도체 규제에 발목...코스피 2% 하락 [마감시황]",
      "press": "매일일보",
      "url": "https://news.google.com/rss/articles/CBMiZEFVX3lxTE41dHNZdVgyMm9KaGdnMXNhNV90UXdPc0F3V2FkZlRVX0NHNzdVM25WajFrRnhDVTJCUlZPbmF4Z3k0MW9USFJzRnlJd1dJbWpVbXE1Q2JiSWNxR3FjMEU5Z3RyMC0?oc=5",
      "publishedAt": "2026-12-28",
      "collectedAt": "2026-12-28T16:35:41+09:00"
    },
    {
      "title": "원·달러 환율, 1.7원 오른 1335.8원 마감",
      "press": "미디어데일",
      "url": "https://news.google.com/rss/articles/CBMia0FVX3lxTE5pTE9lUGpINXdkRUdyTTljLUJrNGVSRDZINmhzSmNZdVNYNVNGNTI2NEFXS3RvTkcwLVhoR21nYUc5OGVJTE9VUzB5clhqR3R3MThScFFxd1J5X3VtTXhSOU9oLTJ1S3BXRk5z?oc=5",
      "publishedAt": "2026-12-28",
      "collectedAt": "2026-12-28T16:35:41+09:00"
    },
    {
      "title": "(마감시황) 코스피, 美 반도체 규제 예고에 2% 하락…코스닥은 강보합",
      "press": "뉴스투데이",
      "url": "https://news.google.com/rss/articles/CBMiXkFVX3lxTE05d1VEVXQ5M0NvY0NSbVN6ZjlLNFNvVnZpT1Z1bndVR1ctT2hTNGhLY21zUzN2WmExM1BTc2toMzlBem1Ud2VPNUtRa0d1ODV3WUZUZGpPdzNEd0JwS1E?oc=5",
      "publishedAt": "2026-12-28",
      "collectedAt": "2026-12-28T16:35:41+09:00"
    },
    {
      "title": "코스피, 반도체 하락에 5140선 아래로…2%대 하락 마감[fn마감시황]",
      "press": "파이낸셜뉴스",
      "url": "https://news.google.com/rss/articles/CBMiWkFVX3lxTE84QUwyN3RCM0MzYzVNenE2NmtNbFFPdERibmZHdkxvRk5XT0RWeldTbEVqVnRuOHNnVUp6R0FjQ3I3NVFFdWxpaEhXMUVuQnNyNEx6Y041eW54UQ?oc=5",
      "publishedAt": "2026-12-28",
      "collectedAt": "2026-12-28T16:35:41+09:00"
    },
    {
      "title": "[시황]반도체 투톱 흔들…코스피 2% 급락·5139 마감",
      "press": "경제타임스",
      "url": "https://news.google.com/rss/articles/CBMiU0FVX3lxTE5mU005djJZZ090TUUxaUNWRF9MRVJuVkRhTkd3R0RvZFJQS3hqQmZGMnJTM3M3eGpmMWNoVHA5UC1Qb2JYSzBVNk1TNVc4SjNtWnU4?oc=5",
      "publishedAt": "2026-12-28",
      "collectedAt": "2026-12-28T16:35:41+09:00"
    },
    {
      "title": "[마감시황] 코스피, 삼성전자·SK하이닉스 약세에 2% 하락…코스닥 강보합",
      "press": "뉴스핌",
      "url": "https://news.google.com/rss/articles/CBMiXEFVX3lxTFBFS1N4bENFak94eFBDR1J6S3pCSk5xSm43ai1kTUlfNXhoem5GaW9VTFR6M0xfbVRucy1RRUN0dlpXUDY4U0w3QmZGeUpkTkdJRHRLZ2pDTHlqNTd6?oc=5",
      "publishedAt": "2026-12-28",
      "collectedAt": "2026-12-28T16:35:41+09:00"
    },
    {
      "title": "美반도체 규제·배당락 등에 코스피 2%↓ [MTN 마감시황]",
      "press": "MTN 머니투데이방송",
      "url": "https://news.google.com/rss/articles/CBMiX0FVX3lxTE9HQWFNLWNDMWtOZzZGdERQVFVvTXRhZ2tPUHRsbU82WjdBYnhWdzI3U2dRWGk1UkR4anFpM05LdXNNMWpCQUx0UnRuM3VPem5PYnhaSnRFcmI4TXpUS3NR?oc=5",
      "publishedAt": "2026-12-28",
      "collectedAt": "2026-12-28T16:35:41+09:00"
    },
    {
      "title": "[마감시황] 美 반도체 수출통제 우려에 코스피 2% 하락…코스닥은 강보합",
      "press": "아주경제",
      "url": "https://news.google.com/rss/articles/CBMiWkFVX3lxTE9kZUw3UGlSQnFDa05EeWt4SnpCbHZXSV9wMXZqZGNHMkd6NC1obEx4RV81UmwyaG4xOU0zNmdLVWpUbWNPdXJscENKUGVGLUtNZUY0bVF4MGdFUQ?oc=5",
      "publishedAt": "2026-12-28",
      "collectedAt": "2026-12-28T16:35:41+09:00"
    },
    {
      "title": "[마감시황] 美 반도체 수출통제 우려에 코스피 2%대 하락…5130선 마감",
      "press": "메트로신문",
      "url": "https://news.google.com/rss/articles/CBMiYEFVX3lxTE9DR05ydU12b3c2cGM4QW9sbXgzcy1WWWRoalFSaEJwSkNiRnZOSWEwMzNwODN0NXo3Z3dzMVlURnhTb1M3WVFvSHJkNXZnWmh2aktIZFZXb1J6NWVHQkl6Uw?oc=5",
      "publishedAt": "2026-12-28",
      "collectedAt": "2026-12-28T16:35:41+09:00"
    },
    {
      "title": "[마감시황] 코스피, 2.05% 하락 마감…코스닥 0.06%↑",
      "press": "라이센스뉴스",
      "url": "https://news.google.com/rss/articles/CBMia0FVX3lxTE50MFFkLWhIY1dJSHluOXE1MHplNFBqZzRydi1IajllenFfS2FKZk9DQWJGV0VleFFITFZwcGdiOUhOaUNfWFN1Y1YxREt5cG9qQ0dXSWlLcmQzdW9mQkl0dUtMTnU1ckx3aXpj?oc=5",
      "publishedAt": "2026-12-28",
      "collectedAt": "2026-12-28T16:35:41+09:00"
    },
    {
      "title": "[마감 시황] 코스피, 2.05% 내린 5,139.09 마감…2거래일 연속 상승 뒤 하락 전환",
      "press": "데이터투자",
      "url": "https://news.google.com/rss/articles/CBMic0FVX3lxTE15aVV4Q0tKM1N1S0VtTU1RSUU5QTVzQjA1UWRVTlAyM2hHeUVBNFBLRGd4MkhkM1phQlk1S1NjQWxRSl9qWVpmekpfT25DaGRQSFNoTVlCN1A4WlFvSWFCaktxTUdkUDRyeEx4NjVMeHZLa1E?oc=5",
      "publishedAt": "2026-12-28",
      "collectedAt": "2026-12-28T16:35:41+09:00"
    },
    {
      "title": "[속보]원·달러 환율, 1.7원 오른 1335.8원 마감",
      "press": "뉴시스",
      "url": "https://news.google.com/rss/articles/CBMiYEFVX3lxTE1WQXRfY2ZwUGhnSWhkOGgyTFZsMDd4a3BmbVVrSUdtRDd4WlRWZkdrQzh5SVluNlowSjdMVFdZS0htSjZVZlUwZmplZ3FKYmZlaThDNnJFMDNWRzhxVS00QdIBeEFVX3lxTE5heE4yZ3dnUE4wY21NbFl0LVRKTHdJaUhoOGdaWUxyQ2RPWjlGTW5xSUJWd0JqVG1ZQlFQRkJMZjJ2c1BSUGd2OU9jT3pCclBtTUU4LXR2eThCdEhYa2pqRmJrb1ZDd21NQ1hrZDlJZXhUcDdDeGlVdQ?oc=5",
      "publishedAt": "2026-12-28",
      "collectedAt": "2026-12-28T16:35:41+09:00"
    },
    {
      "title": "Wall St Week Ahead Investors eye Fed minutes to close out volatile US stocks year",
      "press": "Reuters",
      "url": "https://news.google.com/rss/articles/CBMiwAFBVV95cUxQaEVOMlNKclRQcGxOSU1fTkhrQmRvc2FiQ2FiQ2c1TTNUUy1JcUR5QndOMHZhSFFjQ2JUNXFJMUhRQjdSVG50WjJySFVQcy1sUzZXRTU1NUJqQ0ZXazhSN0p1NXRTLV9VS2ZiLXBEMTdUbF90cTlXWEFfc0RXaXFBdGJIX2FqZ3BUcFc1emlKd0E1MEtVbnpaVTZpTEJqR1d1clZWaXBIUmZhNGJDS2N3QUJxMFg4SmNlWnBTSnpkOHY?oc=5",
      "publishedAt": "2026-12-28",
      "collectedAt": "2026-12-28T16:35:41+09:00"
    },
    {
      "title": "Wall St Week Ahead-Investors eye Fed minutes to close out volatile US stocks year",
      "press": "marketscreener.com",
      "url": "https://news.google.com/rss/articles/CBMizwFBVV95cUxPVUEybWRZcF91cVBlUXRmR194bXFFUDFjMS11c0ZNaW0zaF84RDZFVlBzNHZtYjJIVmwzZGtLN1FTd3daRUNnaWVKY0dJRzV4dGdOOUc0RHRJUWhFeXkxdWVCYklEZXlBczF6WXVSbGtvODNEM2ZuN05YQ0F5R0RPUktFUDRrWm1PODVWTnllZE5kUUtGdHMyMUlNdDYwcG00akh2dXhpOVBQREx0U2JQNHU1aGJCdFBWalRjTk80OUJOM1duelhjemhUM0JMMVU?oc=5",
      "publishedAt": "2026-12-27",
      "collectedAt": "2026-12-28T16:35:41+09:00"
    }
  ]
};
