// 시황 현황판 숫자 파일 (GitHub Actions가 5분마다 자동 생성)
// - 시세: CNBC 시세 데이터(지연 시세일 수 있음), 뉴스: Google 뉴스 RSS
// - 가져오지 못한 지표는 이전 값을 그대로 두며, 그 값의 asOf·collectedAt이 함께 남는다.
window.MARKET_DATA = {
  "generatedAt": "2026-12-28T16:02:47+09:00",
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
      "collectedAt": "2026-12-28T16:02:47+09:00",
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
      "collectedAt": "2026-12-28T16:02:47+09:00",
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
      "collectedAt": "2026-12-28T16:02:47+09:00",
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
      "collectedAt": "2026-12-28T16:02:47+09:00",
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
      "collectedAt": "2026-12-28T16:02:47+09:00",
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
      "collectedAt": "2026-12-28T16:02:47+09:00",
      "note": ""
    },
    {
      "id": "usdkrw",
      "group": "환율",
      "name": "원/달러 (USD)",
      "unit": "원",
      "value": 1335.42,
      "change": 2.62,
      "changePct": 0.2,
      "open": 1332.8,
      "high": 1338.84,
      "low": 1333.28,
      "asOf": "2026-12-28 02:02 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "collectedAt": "2026-12-28T16:02:47+09:00",
      "note": ""
    },
    {
      "id": "jpykrw",
      "group": "환율",
      "name": "원/엔 (100엔)",
      "unit": "원",
      "value": 821.49,
      "change": -1.58,
      "changePct": -0.19,
      "open": 823.22,
      "high": 826.39,
      "low": 821.15,
      "asOf": "2026-12-28 02:02 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "collectedAt": "2026-12-28T16:02:47+09:00",
      "note": ""
    },
    {
      "id": "eurkrw",
      "group": "환율",
      "name": "원/유로 (EUR)",
      "unit": "원",
      "value": 1427.43,
      "change": 1.87,
      "changePct": 0.13,
      "open": 1425.16,
      "high": 1432.78,
      "low": 1425.37,
      "asOf": "2026-12-28 02:02 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "collectedAt": "2026-12-28T16:02:47+09:00",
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
      "collectedAt": "2026-12-28T16:02:47+09:00",
      "note": "금리는 등락률 미사용"
    },
    {
      "id": "kr3y",
      "group": "채권금리",
      "name": "한국 국고채 3년",
      "unit": "%",
      "value": 3.474,
      "change": 0.018,
      "changePct": "확인 필요",
      "open": 3.465,
      "high": 3.476,
      "low": 3.454,
      "asOf": "2026-12-28 15:58 시세 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "collectedAt": "2026-12-28T16:02:47+09:00",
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
      "collectedAt": "2026-12-28T16:02:47+09:00",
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
      "collectedAt": "2026-12-28T16:02:47+09:00",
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
      "collectedAt": "2026-12-28T16:02:47+09:00",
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
      "value": 3619.8,
      "change": -26.9,
      "changePct": -0.74,
      "open": 3659.7,
      "high": 3659.9,
      "low": 3597.5,
      "asOf": "2026-12-28 01:52 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "collectedAt": "2026-12-28T16:02:47+09:00",
      "note": ""
    },
    {
      "id": "silver",
      "group": "원자재",
      "name": "은",
      "unit": "달러/oz",
      "value": 42.23,
      "change": -0.53,
      "changePct": -1.24,
      "open": 43.23,
      "high": 43.24,
      "low": 41.83,
      "asOf": "2026-12-28 01:52 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "collectedAt": "2026-12-28T16:02:47+09:00",
      "note": ""
    },
    {
      "id": "wti",
      "group": "원자재",
      "name": "WTI 유가",
      "unit": "달러/배럴",
      "value": 81.09,
      "change": 0.16,
      "changePct": 0.2,
      "open": 80.93,
      "high": 81.38,
      "low": 79.89,
      "asOf": "2026-12-28 01:52 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "collectedAt": "2026-12-28T16:02:47+09:00",
      "note": ""
    },
    {
      "id": "btc",
      "group": "암호화폐",
      "name": "비트코인",
      "unit": "달러",
      "value": 48381.25,
      "change": -1353.61,
      "changePct": -2.72,
      "open": 49734.86,
      "high": 49881,
      "low": 48160,
      "asOf": "2026-12-28 02:02 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "collectedAt": "2026-12-28T16:02:47+09:00",
      "note": ""
    },
    {
      "id": "eth",
      "group": "암호화폐",
      "name": "이더리움",
      "unit": "달러",
      "value": 1547.83,
      "change": -41.13,
      "changePct": -2.59,
      "open": 1588.48,
      "high": 1594.09,
      "low": 1543.39,
      "asOf": "2026-12-28 02:02 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "collectedAt": "2026-12-28T16:02:47+09:00",
      "note": ""
    },
    {
      "id": "bnb",
      "group": "암호화폐",
      "name": "BNB",
      "unit": "달러",
      "value": 458.4,
      "change": -11.9,
      "changePct": -2.53,
      "open": 470.3,
      "high": 473,
      "low": 456.5,
      "asOf": "2026-12-28 16:02 시세 (한국 시간, 24시간 기준)",
      "source": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "ohlcSource": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "collectedAt": "2026-12-28T16:02:47+09:00",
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
      "collectedAt": "2026-12-28T16:02:47+09:00",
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
      "collectedAt": "2026-12-28T16:02:47+09:00",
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
      "collectedAt": "2026-12-28T16:02:47+09:00",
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
      "collectedAt": "2026-12-28T16:02:47+09:00",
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
      "collectedAt": "2026-12-28T16:02:47+09:00",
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
      "collectedAt": "2026-12-28T16:02:47+09:00",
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
      "collectedAt": "2026-12-28T16:02:47+09:00",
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
      "collectedAt": "2026-12-28T16:02:47+09:00",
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
      "collectedAt": "2026-12-28T16:02:47+09:00",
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
      "collectedAt": "2026-12-28T16:02:47+09:00",
      "note": "",
      "marketCap": "1.27조 달러"
    },
    {
      "id": "kr-005930",
      "group": "한국 시총 TOP 10",
      "name": "1. 삼성전자",
      "unit": "원",
      "value": 179200,
      "change": -4500,
      "changePct": -2.45,
      "open": 183700,
      "high": 184100,
      "low": 178700,
      "decimals": 0,
      "asOf": "2026-12-28 16:02 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "collectedAt": "2026-12-28T16:02:47+09:00",
      "note": "",
      "marketCap": "1,047조 6,531억원"
    },
    {
      "id": "kr-000660",
      "group": "한국 시총 TOP 10",
      "name": "2. SK하이닉스",
      "unit": "원",
      "value": 1130000,
      "change": -48000,
      "changePct": -4.07,
      "open": 1178000,
      "high": 1178000,
      "low": 1125000,
      "decimals": 0,
      "asOf": "2026-12-28 16:02 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "collectedAt": "2026-12-28T16:02:47+09:00",
      "note": "",
      "marketCap": "798조 6,830억원"
    },
    {
      "id": "kr-402340",
      "group": "한국 시총 TOP 10",
      "name": "3. SK스퀘어",
      "unit": "원",
      "value": 687000,
      "change": -27000,
      "changePct": -3.78,
      "open": 712000,
      "high": 714000,
      "low": 685000,
      "decimals": 0,
      "asOf": "2026-12-28 16:02 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "collectedAt": "2026-12-28T16:02:47+09:00",
      "note": "",
      "marketCap": "90조 6,318억원"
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
      "asOf": "2026-12-28 16:02 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "collectedAt": "2026-12-28T16:02:47+09:00",
      "note": "",
      "marketCap": "79조 5,600억원"
    },
    {
      "id": "kr-207940",
      "group": "한국 시총 TOP 10",
      "name": "5. 삼성바이오로직스",
      "unit": "원",
      "value": 1464000,
      "change": 38000,
      "changePct": 2.66,
      "open": 1435000,
      "high": 1489000,
      "low": 1418000,
      "decimals": 0,
      "asOf": "2026-12-28 16:02 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "collectedAt": "2026-12-28T16:02:47+09:00",
      "note": "",
      "marketCap": "71조 932억원"
    },
    {
      "id": "kr-009150",
      "group": "한국 시총 TOP 10",
      "name": "6. 삼성전기",
      "unit": "원",
      "value": 914000,
      "change": -26000,
      "changePct": -2.77,
      "open": 935000,
      "high": 940000,
      "low": 902000,
      "decimals": 0,
      "asOf": "2026-12-28 16:02 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "collectedAt": "2026-12-28T16:02:47+09:00",
      "note": "",
      "marketCap": "68조 2,700억원"
    },
    {
      "id": "kr-005380",
      "group": "한국 시총 TOP 10",
      "name": "7. 현대차",
      "unit": "원",
      "value": 310500,
      "change": -16000,
      "changePct": -4.9,
      "open": 329000,
      "high": 331000,
      "low": 303500,
      "decimals": 0,
      "asOf": "2026-12-28 16:02 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "collectedAt": "2026-12-28T16:02:47+09:00",
      "note": "",
      "marketCap": "63조 1,763억원"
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
      "asOf": "2026-12-28 16:02 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "collectedAt": "2026-12-28T16:02:47+09:00",
      "note": "",
      "marketCap": "54조 9,000억원"
    },
    {
      "id": "kr-068270",
      "group": "한국 시총 TOP 10",
      "name": "9. 셀트리온",
      "unit": "원",
      "value": 221500,
      "change": 9500,
      "changePct": 4.48,
      "open": 213500,
      "high": 224000,
      "low": 210000,
      "decimals": 0,
      "asOf": "2026-12-28 16:02 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/068270"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/068270"
      },
      "collectedAt": "2026-12-28T16:02:47+09:00",
      "note": "",
      "marketCap": "51조 4,166억원"
    },
    {
      "id": "kr-028260",
      "group": "한국 시총 TOP 10",
      "name": "10. 삼성물산",
      "unit": "원",
      "value": 314500,
      "change": -6500,
      "changePct": -2.02,
      "open": 321500,
      "high": 322000,
      "low": 311500,
      "decimals": 0,
      "asOf": "2026-12-28 16:02 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/028260"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/028260"
      },
      "collectedAt": "2026-12-28T16:02:47+09:00",
      "note": "",
      "marketCap": "51조 17억원"
    }
  ],
  "news": [
    {
      "title": "[마감시황] 美 반도체 수출통제 우려에 코스피 2% 하락…코스닥은 강보합",
      "press": "아주경제",
      "url": "https://news.google.com/rss/articles/CBMiWkFVX3lxTE9kZUw3UGlSQnFDa05EeWt4SnpCbHZXSV9wMXZqZGNHMkd6NC1obEx4RV81UmwyaG4xOU0zNmdLVWpUbWNPdXJscENKUGVGLUtNZUY0bVF4MGdFUQ?oc=5",
      "publishedAt": "2026-12-28",
      "collectedAt": "2026-12-28T16:02:47+09:00"
    },
    {
      "title": "[마감시황] 코스피, 2.05% 하락 마감…코스닥 0.06%↑",
      "press": "라이센스뉴스",
      "url": "https://news.google.com/rss/articles/CBMia0FVX3lxTE50MFFkLWhIY1dJSHluOXE1MHplNFBqZzRydi1IajllenFfS2FKZk9DQWJGV0VleFFITFZwcGdiOUhOaUNfWFN1Y1YxREt5cG9qQ0dXSWlLcmQzdW9mQkl0dUtMTnU1ckx3aXpj?oc=5",
      "publishedAt": "2026-12-28",
      "collectedAt": "2026-12-28T16:02:47+09:00"
    },
    {
      "title": "[마감 시황] 코스피, 2.05% 내린 5,139.09 마감…2거래일 연속 상승 뒤 하락 전환",
      "press": "데이터투자",
      "url": "https://news.google.com/rss/articles/CBMic0FVX3lxTE15aVV4Q0tKM1N1S0VtTU1RSUU5QTVzQjA1UWRVTlAyM2hHeUVBNFBLRGd4MkhkM1phQlk1S1NjQWxRSl9qWVpmekpfT25DaGRQSFNoTVlCN1A4WlFvSWFCaktxTUdkUDRyeEx4NjVMeHZLa1E?oc=5",
      "publishedAt": "2026-12-28",
      "collectedAt": "2026-12-28T16:02:47+09:00"
    },
    {
      "title": "[마감시황] 전운 감도는 미중...코스피, 5100선 턱걸이 마감",
      "press": "한국경제",
      "url": "https://news.google.com/rss/articles/CBMiWkFVX3lxTE44ajBZNFByc0hXS1Y3NDB2YTBvWVVxRFVQc0xEVlZ0Y3hjdGVsQmx1M2tJR3pRdV82UnoyYUdORGs3aFRpUGhYbVFCdlIzSVdFSkRaRXB2QmxIUQ?oc=5",
      "publishedAt": "2026-12-28",
      "collectedAt": "2026-12-28T16:02:47+09:00"
    },
    {
      "title": "트럼프발 반도체 규제 '찬물'…코스피 5130선 마감 [시황]",
      "press": "데일리안",
      "url": "https://news.google.com/rss/articles/CBMijgJBVV95cUxPd3pmd28wUUx0R1JTX0pZSlFFTlkwUTNZM3p1aThCX0tiYTlwTFpzNU50TjR3MEtFMTY5TS1TbjRTOFM2OFRUdDlqQlVWQld0X2J4Ylk4b2phUGtBT1FWb3BHckV5dVdKeFYzWlhwZC15MUNBeE5lNVowaFhpbEk2UUh2TU9MejhQQU9EZVlfdnNYcFZmU3hnUkF4N0l4alJpb0tXMFBIcEtQWHpKeUdtQm5MWkZNakhkODhRYkRjcEkxTXBGQW5WTkhRTUl2WWpZekJwU0VMVjAzMWJPa3FDV3JOVGdUaXV1ZTBnVC04akNHU1hDMmp0MUpYT1JLSXNETXFsdktlWGlXMWlPYmc?oc=5",
      "publishedAt": "2026-12-28",
      "collectedAt": "2026-12-28T16:02:47+09:00"
    },
    {
      "title": "개인 2.2조 매도에 코스피 2% 급락…5130선 마감",
      "press": "www.ebn.co.kr",
      "url": "https://news.google.com/rss/articles/CBMiaEFVX3lxTFBNNjQwQUFBdmFhVTBYZkx1QUJLV0E2aVFDMThDd3UtU2MwbE9JbnpDajkzM2ZZMVVoeFlPdjRGTXdUQXhpYmRJb1JFUHY4TV9qQ0hhdUJPOHVhQWMxX1EtNUh4V25wektI?oc=5",
      "publishedAt": "2026-12-28",
      "collectedAt": "2026-12-28T16:02:47+09:00"
    },
    {
      "title": "[마감 시황] 코스피, 하락 마감…SK하이닉스·SK스퀘어 약세",
      "press": "필드뉴스",
      "url": "https://news.google.com/rss/articles/CBMiaEFVX3lxTE13V3pXU0Rkc3g0aHI0eUtodUFjN295dmF6V1BMUzdfVmdLaWU2YXVWcS15SGJpQzN4NWh3clBpZ3BvTi1HZG1MVXpaMldOZVBYUVNsRktscFprX1BiUUlCdHB4bjZfbWs20gFsQVVfeXFMUEs2UUlldngxcnRJZTlsSS1kRkZ0NzNzOFMtMEhKLUJhT1F2bEF3ZDM2Ql8tZVhDY2VwMkx1TlVyakoxR2pDOFk5UWkzSDBlc2tlMTdsT19oRzRPVXZlaWlDeThmUXpSNmhHWGFh?oc=5",
      "publishedAt": "2026-12-28",
      "collectedAt": "2026-12-28T16:02:47+09:00"
    },
    {
      "title": "[속보]원·달러 환율, 1.7원 오른 1335.8원 마감",
      "press": "뉴시스",
      "url": "https://news.google.com/rss/articles/CBMiYEFVX3lxTE1WQXRfY2ZwUGhnSWhkOGgyTFZsMDd4a3BmbVVrSUdtRDd4WlRWZkdrQzh5SVluNlowSjdMVFdZS0htSjZVZlUwZmplZ3FKYmZlaThDNnJFMDNWRzhxVS00QdIBeEFVX3lxTE5heE4yZ3dnUE4wY21NbFl0LVRKTHdJaUhoOGdaWUxyQ2RPWjlGTW5xSUJWd0JqVG1ZQlFQRkJMZjJ2c1BSUGd2OU9jT3pCclBtTUU4LXR2eThCdEhYa2pqRmJrb1ZDd21NQ1hrZDlJZXhUcDdDeGlVdQ?oc=5",
      "publishedAt": "2026-12-28",
      "collectedAt": "2026-12-28T16:02:47+09:00"
    },
    {
      "title": "[국내 증시 브리핑] 코스피, 1.20% 내린 5,183.67 마감…반도체 수출통제·대주주 매도 부담",
      "press": "센머니",
      "url": "https://news.google.com/rss/articles/CBMiT0FVX3lxTFBaLWdsYnhzZjd0b21BYmFkZkpZRHpYZlBMd3NTYVdBaVdfSTNLNDd1Wm0teW4zblJ2b2R5WDg5S2FVOHlIR1BnR2JsWGpYZkk?oc=5",
      "publishedAt": "2026-12-28",
      "collectedAt": "2026-12-28T16:02:47+09:00"
    },
    {
      "title": "[개장시황] 외국인·기관 '팔자'에 코스피 1.4%↓…코스닥도 약세",
      "press": "뉴스핌",
      "url": "https://news.google.com/rss/articles/CBMiXEFVX3lxTE5qcFd3U3hvREhmSDJ3R3ZucGpTMHlaWC1DeDdsaEhKT3JkNjJUbm9JVmxneHJsZVZZNnpFQ295Y255Vy1Nb2ozVFh6cERJdk93c29PYWZTZEFCRUE1?oc=5",
      "publishedAt": "2026-12-28",
      "collectedAt": "2026-12-28T16:02:47+09:00"
    },
    {
      "title": "[개장] 뉴욕증시, 미·중 휴전 연장에 '산타랠리' 출발..마이크론 1%↓",
      "press": "알파경제",
      "url": "https://news.google.com/rss/articles/CBMibkFVX3lxTFBfNGR3aFpWY3M4S3hMMFBBcHp6ekVXdGxFQVktWWRWOWdKY1pLU00xdmg4NHcxTHJrNTEtenRTakhfY3hvWnR6NWFpa3JraFg4RTBvU184SHZuZXhKcDJPeG1KTnVWYzQ3Mk5KN1Fn?oc=5",
      "publishedAt": "2026-12-28",
      "collectedAt": "2026-12-28T16:02:47+09:00"
    },
    {
      "title": "[3분증시] 뉴욕증시, 우량주 강세 속 혼조 마감",
      "press": "연합뉴스TV",
      "url": "https://news.google.com/rss/articles/CBMiVEFVX3lxTFBUY1FhT3ZPUV82azVzWEh2bzZxRUxQSW5uMTBZZUVnWEVoTTVxeW90cmJVcVVQUUVYRE5COU5id0tfaWdBZVc2TEI0WUVCQmtOcVVJLQ?oc=5",
      "publishedAt": "2026-12-27",
      "collectedAt": "2026-12-28T16:02:47+09:00"
    },
    {
      "title": "Wall St Week Ahead Investors eye Fed minutes to close out volatile US stocks year",
      "press": "Reuters",
      "url": "https://news.google.com/rss/articles/CBMiwAFBVV95cUxQaEVOMlNKclRQcGxOSU1fTkhrQmRvc2FiQ2FiQ2c1TTNUUy1JcUR5QndOMHZhSFFjQ2JUNXFJMUhRQjdSVG50WjJySFVQcy1sUzZXRTU1NUJqQ0ZXazhSN0p1NXRTLV9VS2ZiLXBEMTdUbF90cTlXWEFfc0RXaXFBdGJIX2FqZ3BUcFc1emlKd0E1MEtVbnpaVTZpTEJqR1d1clZWaXBIUmZhNGJDS2N3QUJxMFg4SmNlWnBTSnpkOHY?oc=5",
      "publishedAt": "2026-12-28",
      "collectedAt": "2026-12-28T16:02:47+09:00"
    },
    {
      "title": "Wall St Week Ahead-Investors eye Fed minutes to close out volatile US stocks year",
      "press": "marketscreener.com",
      "url": "https://news.google.com/rss/articles/CBMizwFBVV95cUxPVUEybWRZcF91cVBlUXRmR194bXFFUDFjMS11c0ZNaW0zaF84RDZFVlBzNHZtYjJIVmwzZGtLN1FTd3daRUNnaWVKY0dJRzV4dGdOOUc0RHRJUWhFeXkxdWVCYklEZXlBczF6WXVSbGtvODNEM2ZuN05YQ0F5R0RPUktFUDRrWm1PODVWTnllZE5kUUtGdHMyMUlNdDYwcG00akh2dXhpOVBQREx0U2JQNHU1aGJCdFBWalRjTk80OUJOM1duelhjemhUM0JMMVU?oc=5",
      "publishedAt": "2026-12-27",
      "collectedAt": "2026-12-28T16:02:47+09:00"
    }
  ]
};
