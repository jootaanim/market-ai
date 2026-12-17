// 시황 현황판 숫자 파일 (GitHub Actions가 5분마다 자동 생성)
// - 시세: CNBC 시세 데이터(지연 시세일 수 있음), 뉴스: Google 뉴스 RSS
// - 가져오지 못한 지표는 이전 값을 그대로 두며, 그 값의 asOf·collectedAt이 함께 남는다.
window.MARKET_DATA = {
  "generatedAt": "2026-12-17T13:28:16+09:00",
  "metrics": [
    {
      "id": "kospi",
      "group": "주식",
      "name": "코스피",
      "unit": "pt",
      "value": 5131.42,
      "change": 91.73,
      "changePct": 1.82,
      "open": 5192.3,
      "high": 5192.3,
      "low": 5103.24,
      "asOf": "2026-12-17 13:08 장중 (한국 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "collectedAt": "2026-12-17T13:28:16+09:00",
      "note": ""
    },
    {
      "id": "kosdaq",
      "group": "주식",
      "name": "코스닥",
      "unit": "pt",
      "value": 737.87,
      "change": 5.35,
      "changePct": 0.73,
      "open": 741.91,
      "high": 745.21,
      "low": 735.24,
      "asOf": "2026-12-17 13:08 장중 (한국 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "collectedAt": "2026-12-17T13:28:16+09:00",
      "note": ""
    },
    {
      "id": "sp500",
      "group": "주식",
      "name": "S&P 500",
      "unit": "pt",
      "value": 6974.08,
      "change": 80.62,
      "changePct": 1.17,
      "open": 6929.51,
      "high": 6993.77,
      "low": 6885.91,
      "asOf": "2026-12-16 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "collectedAt": "2026-12-17T13:28:16+09:00",
      "note": ""
    },
    {
      "id": "nasdaq",
      "group": "주식",
      "name": "나스닥 종합",
      "unit": "pt",
      "value": 23448.5,
      "change": 342.07,
      "changePct": 1.48,
      "open": 23349.53,
      "high": 23543.52,
      "low": 23045.12,
      "asOf": "2026-12-16 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "collectedAt": "2026-12-17T13:28:16+09:00",
      "note": ""
    },
    {
      "id": "dow",
      "group": "주식",
      "name": "다우 존스",
      "unit": "pt",
      "value": 47916.42,
      "change": 202.91,
      "changePct": 0.43,
      "open": 47767.64,
      "high": 48094.78,
      "low": 47513.97,
      "asOf": "2026-12-16 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "collectedAt": "2026-12-17T13:28:16+09:00",
      "note": ""
    },
    {
      "id": "ndx",
      "group": "주식",
      "name": "나스닥 100",
      "unit": "pt",
      "value": 26252.68,
      "change": 524.2,
      "changePct": 2.04,
      "open": 26119.1,
      "high": 26359.29,
      "low": 25786.48,
      "asOf": "2026-12-16 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "collectedAt": "2026-12-17T13:28:16+09:00",
      "note": ""
    },
    {
      "id": "usdkrw",
      "group": "환율",
      "name": "원/달러 (USD)",
      "unit": "원",
      "value": 1349.55,
      "change": -5.14,
      "changePct": -0.38,
      "open": 1355.12,
      "high": 1356.1,
      "low": 1346.72,
      "asOf": "2026-12-16 23:28 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "collectedAt": "2026-12-17T13:28:16+09:00",
      "note": ""
    },
    {
      "id": "jpykrw",
      "group": "환율",
      "name": "원/엔 (100엔)",
      "unit": "원",
      "value": 832.23,
      "change": -2.81,
      "changePct": -0.34,
      "open": 835.31,
      "high": 835.93,
      "low": 830.81,
      "asOf": "2026-12-16 23:28 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "collectedAt": "2026-12-17T13:28:16+09:00",
      "note": ""
    },
    {
      "id": "eurkrw",
      "group": "환율",
      "name": "원/유로 (EUR)",
      "unit": "원",
      "value": 1440.91,
      "change": -4,
      "changePct": -0.28,
      "open": 1444.78,
      "high": 1446.69,
      "low": 1438.62,
      "asOf": "2026-12-16 23:28 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "collectedAt": "2026-12-17T13:28:16+09:00",
      "note": ""
    },
    {
      "id": "us10y",
      "group": "채권금리",
      "name": "미국 국채 10년",
      "unit": "%",
      "value": 4.933,
      "change": 0.038,
      "changePct": "확인 필요",
      "open": 4.911,
      "high": 4.935,
      "low": 4.903,
      "asOf": "2026-12-16 23:26 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "collectedAt": "2026-12-17T13:28:16+09:00",
      "note": "금리는 등락률 미사용"
    },
    {
      "id": "kr3y",
      "group": "채권금리",
      "name": "한국 국고채 3년",
      "unit": "%",
      "value": 3.504,
      "change": 0.026,
      "changePct": "확인 필요",
      "open": 3.49,
      "high": 3.504,
      "low": 3.485,
      "asOf": "2026-12-17 13:27 시세 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "collectedAt": "2026-12-17T13:28:16+09:00",
      "note": "금리는 등락률 미사용"
    },
    {
      "id": "krcorp3y",
      "group": "채권금리",
      "name": "한국 회사채 3년 (AA-)",
      "unit": "%",
      "value": 4.171,
      "change": -0.047,
      "changePct": "확인 필요",
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-16 일별 금리 (한국은행)",
      "source": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "ohlcSource": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "collectedAt": "2026-12-17T13:28:16+09:00",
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
      "asOf": "2026-12-14 일별 금리 (한국은행)",
      "source": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "ohlcSource": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "collectedAt": "2026-12-17T13:28:16+09:00",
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
      "collectedAt": "2026-12-17T13:28:16+09:00",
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
      "value": 3700.4,
      "change": 61.6,
      "changePct": 1.69,
      "open": 3675.7,
      "high": 3704,
      "low": 3671,
      "asOf": "2026-12-16 23:17 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "collectedAt": "2026-12-17T13:28:16+09:00",
      "note": ""
    },
    {
      "id": "silver",
      "group": "원자재",
      "name": "은",
      "unit": "달러/oz",
      "value": 43.09,
      "change": 1.33,
      "changePct": 3.18,
      "open": 42.55,
      "high": 43.14,
      "low": 42.48,
      "asOf": "2026-12-16 23:18 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "collectedAt": "2026-12-17T13:28:16+09:00",
      "note": ""
    },
    {
      "id": "wti",
      "group": "원자재",
      "name": "WTI 유가",
      "unit": "달러/배럴",
      "value": 79.97,
      "change": 1.63,
      "changePct": 2.08,
      "open": 78.69,
      "high": 79.98,
      "low": 78.59,
      "asOf": "2026-12-16 23:16 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "collectedAt": "2026-12-17T13:28:16+09:00",
      "note": ""
    },
    {
      "id": "btc",
      "group": "암호화폐",
      "name": "비트코인",
      "unit": "달러",
      "value": 44966.25,
      "change": 1193.25,
      "changePct": 2.73,
      "open": 43759.38,
      "high": 45308.5,
      "low": 43684.1,
      "asOf": "2026-12-16 23:28 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "collectedAt": "2026-12-17T13:28:16+09:00",
      "note": ""
    },
    {
      "id": "eth",
      "group": "암호화폐",
      "name": "이더리움",
      "unit": "달러",
      "value": 1395.16,
      "change": 42.26,
      "changePct": 3.12,
      "open": 1351.6,
      "high": 1398.64,
      "low": 1345.85,
      "asOf": "2026-12-16 23:28 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "collectedAt": "2026-12-17T13:28:16+09:00",
      "note": ""
    },
    {
      "id": "bnb",
      "group": "암호화폐",
      "name": "BNB",
      "unit": "달러",
      "value": 434.01,
      "change": -0.81,
      "changePct": -0.19,
      "open": 434.82,
      "high": 437,
      "low": 416.11,
      "asOf": "2026-12-17 13:28 시세 (한국 시간, 24시간 기준)",
      "source": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "ohlcSource": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "collectedAt": "2026-12-17T13:28:16+09:00",
      "note": "USDT 기준 시세"
    },
    {
      "id": "us-aapl",
      "group": "미국 시총 TOP 10",
      "name": "1. 애플 · AAPL",
      "unit": "달러",
      "value": 326.57,
      "change": -1.11,
      "changePct": -0.34,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-16 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "collectedAt": "2026-12-17T13:28:16+09:00",
      "note": "",
      "marketCap": "4.75조 달러"
    },
    {
      "id": "us-googl",
      "group": "미국 시총 TOP 10",
      "name": "2. 알파벳 · GOOGL",
      "unit": "달러",
      "value": 266,
      "change": 3.43,
      "changePct": 1.31,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-16 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "collectedAt": "2026-12-17T13:28:16+09:00",
      "note": "",
      "marketCap": "3.19조 달러"
    },
    {
      "id": "us-msft",
      "group": "미국 시총 TOP 10",
      "name": "3. 마이크로소프트 · MSFT",
      "unit": "달러",
      "value": 422.29,
      "change": 0.01,
      "changePct": 0,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-16 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "collectedAt": "2026-12-17T13:28:16+09:00",
      "note": "",
      "marketCap": "3.14조 달러"
    },
    {
      "id": "us-nvda",
      "group": "미국 시총 TOP 10",
      "name": "4. 엔비디아 · NVDA",
      "unit": "달러",
      "value": 123.28,
      "change": 4.06,
      "changePct": 3.41,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-16 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "collectedAt": "2026-12-17T13:28:16+09:00",
      "note": "",
      "marketCap": "2.96조 달러"
    },
    {
      "id": "us-amzn",
      "group": "미국 시총 TOP 10",
      "name": "5. 아마존 · AMZN",
      "unit": "달러",
      "value": 250.29,
      "change": -0.58,
      "changePct": -0.23,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-16 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "collectedAt": "2026-12-17T13:28:16+09:00",
      "note": "",
      "marketCap": "2.71조 달러"
    },
    {
      "id": "us-meta",
      "group": "미국 시총 TOP 10",
      "name": "6. 메타 · META",
      "unit": "달러",
      "value": 677.91,
      "change": 20.19,
      "changePct": 3.07,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-16 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "collectedAt": "2026-12-17T13:28:16+09:00",
      "note": "",
      "marketCap": "1.76조 달러"
    },
    {
      "id": "us-avgo",
      "group": "미국 시총 TOP 10",
      "name": "7. 브로드컴 · AVGO",
      "unit": "달러",
      "value": 360.68,
      "change": 10.73,
      "changePct": 3.07,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-16 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "collectedAt": "2026-12-17T13:28:16+09:00",
      "note": "",
      "marketCap": "1.72조 달러"
    },
    {
      "id": "us-tsla",
      "group": "미국 시총 TOP 10",
      "name": "8. 테슬라 · TSLA",
      "unit": "달러",
      "value": 363.56,
      "change": -2.62,
      "changePct": -0.72,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-16 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "collectedAt": "2026-12-17T13:28:16+09:00",
      "note": "",
      "marketCap": "1.44조 달러"
    },
    {
      "id": "us-lly",
      "group": "미국 시총 TOP 10",
      "name": "9. 일라이 릴리 · LLY",
      "unit": "달러",
      "value": 1331.11,
      "change": -16.37,
      "changePct": -1.21,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-16 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "collectedAt": "2026-12-17T13:28:16+09:00",
      "note": "",
      "marketCap": "1.25조 달러"
    },
    {
      "id": "us-brkb",
      "group": "미국 시총 TOP 10",
      "name": "10. 버크셔 해서웨이 · BRK.B",
      "unit": "달러",
      "value": 558.17,
      "change": 3.92,
      "changePct": 0.71,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-16 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "collectedAt": "2026-12-17T13:28:16+09:00",
      "note": "",
      "marketCap": "1.21조 달러"
    },
    {
      "id": "kr-005930",
      "group": "한국 시총 TOP 10",
      "name": "1. 삼성전자",
      "unit": "원",
      "value": 177400,
      "change": 3400,
      "changePct": 1.95,
      "open": 179600,
      "high": 181600,
      "low": 176200,
      "decimals": 0,
      "asOf": "2026-12-17 13:28 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "collectedAt": "2026-12-17T13:28:16+09:00",
      "note": "",
      "marketCap": "1,037조 1,298억원"
    },
    {
      "id": "kr-000660",
      "group": "한국 시총 TOP 10",
      "name": "2. SK하이닉스",
      "unit": "원",
      "value": 1223500,
      "change": 47500,
      "changePct": 4.04,
      "open": 1233000,
      "high": 1248000,
      "low": 1208000,
      "decimals": 0,
      "asOf": "2026-12-17 13:28 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "collectedAt": "2026-12-17T13:28:16+09:00",
      "note": "",
      "marketCap": "864조 7,687억원"
    },
    {
      "id": "kr-402340",
      "group": "한국 시총 TOP 10",
      "name": "3. SK스퀘어",
      "unit": "원",
      "value": 719000,
      "change": 16000,
      "changePct": 2.28,
      "open": 743000,
      "high": 745000,
      "low": 715000,
      "decimals": 0,
      "asOf": "2026-12-17 13:28 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "collectedAt": "2026-12-17T13:28:16+09:00",
      "note": "",
      "marketCap": "94조 8,534억원"
    },
    {
      "id": "kr-373220",
      "group": "한국 시총 TOP 10",
      "name": "4. LG에너지솔루션",
      "unit": "원",
      "value": 356500,
      "change": -3000,
      "changePct": -0.83,
      "open": 355500,
      "high": 364500,
      "low": 355500,
      "decimals": 0,
      "asOf": "2026-12-17 13:28 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "collectedAt": "2026-12-17T13:28:16+09:00",
      "note": "",
      "marketCap": "83조 4,210억원"
    },
    {
      "id": "kr-009150",
      "group": "한국 시총 TOP 10",
      "name": "5. 삼성전기",
      "unit": "원",
      "value": 976000,
      "change": 30000,
      "changePct": 3.17,
      "open": 997000,
      "high": 1000000,
      "low": 964000,
      "decimals": 0,
      "asOf": "2026-12-17 13:28 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "collectedAt": "2026-12-17T13:28:16+09:00",
      "note": "",
      "marketCap": "72조 9,010억원"
    },
    {
      "id": "kr-207940",
      "group": "한국 시총 TOP 10",
      "name": "6. 삼성바이오로직스",
      "unit": "원",
      "value": 1397000,
      "change": -3000,
      "changePct": -0.21,
      "open": 1400000,
      "high": 1420000,
      "low": 1384000,
      "decimals": 0,
      "asOf": "2026-12-17 13:28 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "collectedAt": "2026-12-17T13:28:16+09:00",
      "note": "",
      "marketCap": "67조 8,396억원"
    },
    {
      "id": "kr-005380",
      "group": "한국 시총 TOP 10",
      "name": "7. 현대차",
      "unit": "원",
      "value": 261250,
      "change": -4750,
      "changePct": -1.79,
      "open": 267500,
      "high": 271000,
      "low": 261000,
      "decimals": 0,
      "asOf": "2026-12-17 13:28 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "collectedAt": "2026-12-17T13:28:16+09:00",
      "note": "",
      "marketCap": "53조 1,556억원"
    },
    {
      "id": "kr-032830",
      "group": "한국 시총 TOP 10",
      "name": "8. 삼성생명",
      "unit": "원",
      "value": 261500,
      "change": 16000,
      "changePct": 6.52,
      "open": 252000,
      "high": 266000,
      "low": 249000,
      "decimals": 0,
      "asOf": "2026-12-17 13:28 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "collectedAt": "2026-12-17T13:28:16+09:00",
      "note": "",
      "marketCap": "52조 3,000억원"
    },
    {
      "id": "kr-068270",
      "group": "한국 시총 TOP 10",
      "name": "9. 셀트리온",
      "unit": "원",
      "value": 213000,
      "change": 500,
      "changePct": 0.24,
      "open": 212500,
      "high": 214500,
      "low": 210500,
      "decimals": 0,
      "asOf": "2026-12-17 13:28 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/068270"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/068270"
      },
      "collectedAt": "2026-12-17T13:28:16+09:00",
      "note": "",
      "marketCap": "49조 4,435억원"
    },
    {
      "id": "kr-105560",
      "group": "한국 시총 TOP 10",
      "name": "10. KB금융",
      "unit": "원",
      "value": 137000,
      "change": 1300,
      "changePct": 0.96,
      "open": 137800,
      "high": 138400,
      "low": 135200,
      "decimals": 0,
      "asOf": "2026-12-17 13:28 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "collectedAt": "2026-12-17T13:28:16+09:00",
      "note": "",
      "marketCap": "48조 5,922억원"
    }
  ],
  "news": [
    {
      "title": "[뉴욕 증시] 美 반도체주 강세에 3대 지수 상승 마감…필리 6% ↑",
      "press": "한양경제",
      "url": "https://news.google.com/rss/articles/CBMickFVX3lxTE5PaUx5aWNTcWpUaEZQeUxFWC1MeDAxY0FxS09Vb2JaTU5ma2o4UmtpWGtQQmljdHVuU0llWGVPd1pLbm9lclZQY2gwZXliWWJoczZNQ3lEWUtWek9ZRExEa2dRSWJzQzE3cFV3NXI0c3Budw?oc=5",
      "publishedAt": "2026-12-17",
      "collectedAt": "2026-12-17T13:28:16+09:00"
    },
    {
      "title": "[외환] 강달러에 1,360원 터치…1,350원 중반대 마감",
      "press": "연합인포맥스",
      "url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE5WUTdFcUYtUnNRZGFnN09tZnppTWpXZDN5SzJvMjZqRHhvMUpMUlFkUm0wbG1vVkNxMF9kUjYzNm03WU12YVFFb2RYemNqZEZTeEtEYWJ3V1VJZXltSExNMnBDTXdEN3RZVHl3RVJWUzU?oc=5",
      "publishedAt": "2026-12-17",
      "collectedAt": "2026-12-17T13:28:16+09:00"
    },
    {
      "title": "[오늘의 원화] 달러-원 1,357.0원 출발…전 거래일 마감보다 7.0원 높게",
      "press": "토큰포스트",
      "url": "https://news.google.com/rss/articles/CBMiWEFVX3lxTE5HSFZ6UVN0TXdKUHV6Z09RUU1jRUNzRUZCNV91dE9fUkRDRkRRWkJJWWlkTUE4bkJSTFlUeDV2SE1oc2QwdFNtdkpEMktzSGlwRG02dWVIRkPSAV5BVV95cUxQSzN1WElNc3E5VEVDVkkzWm9CTk5wTTVkM2JUS0h6ZmZKbmRyN0dUazNYalhSQnZCWlNTZ1VZM2ZTWnZqeDBBLTJQVUVabElZVTFpMTdwdUo4MTN4V1V3?oc=5",
      "publishedAt": "2026-12-17",
      "collectedAt": "2026-12-17T13:28:16+09:00"
    },
    {
      "title": "[개장시황] 코스피, 152.61포인트(+3.03%) 오른 5192.30 출발",
      "press": "라이센스뉴스",
      "url": "https://news.google.com/rss/articles/CBMia0FVX3lxTE9abkJJa0FFemstS2oyV0doVGlzRDNYamgxOUd4bnZabGliam12N2VleWo5WXZKVkRrTEFMc3oyYzlRWkRuWVktNVlOa1ExSHhEZXNNbndaRk1wYVVfX3YyYndlbnRZUmxzeU1v?oc=5",
      "publishedAt": "2026-12-17",
      "collectedAt": "2026-12-17T13:28:16+09:00"
    },
    {
      "title": "반도체주 강세 뉴욕 증시 상승 마감...한국 증시는?",
      "press": "YTN",
      "url": "https://news.google.com/rss/articles/CBMidkFVX3lxTE1ZTFFiYXhQLVZVbWs0ckF6R2ZYTmlINGQybThEaVREQl9ZVE9fdjdxN2haTWhsNDl3Q1dWTzhlX0xCeWp3VDJqbHgzeHFRMmNBNG5ZbmVKQm15THB5UUM0T3J6WnZlbWtqYWRyWUhsNEN6cHhhUmc?oc=5",
      "publishedAt": "2026-12-17",
      "collectedAt": "2026-12-17T13:28:16+09:00"
    },
    {
      "title": "물가 쇼크에 증시 휘청…엔비디아 올 최저 추락[뉴욕마감]",
      "press": "머니투데이",
      "url": "https://news.google.com/rss/articles/CBMiaEFVX3lxTFBkczJIbjF0bXJkMXRhM2tzNk5SelBSeXhnUWMyT2lMOHVMR01EbXpYaXhUYVMxOVZDWWJsRmhMX3FZcjBnQXptSFJCRHR6a0hwcjF6YUZiMkZWcWllbk1Wb3dNU0luSl9J0gFuQVVfeXFMTjR4cWZxYU9sRTF2blZiY0dDTllvbVo0V1BzMjM5NTNoXzBQcGNKYTFiMVFnOEhIbzFVaFJoRnhmbHZLZy1qS1JtZ1FaYjU1QVdBMWI0cEFfUjhMUU1wbTZkZ1dPelpLVG45YzhNU2c?oc=5",
      "publishedAt": "2026-12-17",
      "collectedAt": "2026-12-17T13:28:16+09:00"
    },
    {
      "title": "반도체주 강세에 뉴욕증시 반등…나스닥 1.48% 상승 마감 By EBN",
      "press": "Investing.com 한국어",
      "url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE9kdi15MnR5Y3hMaHJrQ0xqWUJTZ2RRNWVlOTFFX0l6MERtdFZtTGxEV09BcjJLYkZXSWVLYnNzcjZZRE82UGJUM2REcUZRNFBfeml0Z1Y1Q0J2MVJtVlBxWFRwLUxXMnlSTXk1Z1YwQ00?oc=5",
      "publishedAt": "2026-12-17",
      "collectedAt": "2026-12-17T13:28:16+09:00"
    },
    {
      "title": "뉴욕증시, AI 반도체주 강세에 일제히 상승…마이크론, '애플 계약 훈풍' 7.87%↑",
      "press": "조세일보",
      "url": "https://news.google.com/rss/articles/CBMiX0FVX3lxTE9oMUZ4MHBscDBBZHhxQVFIZ00xSEJMUExlWm1pc3B5Umd4M21HX1hkMXgweUVxUzJGZS0yMFRmU0FaRmdWYktYSVZ5cEZLRVhyVG1qUHhWazVvYXhjNDk0?oc=5",
      "publishedAt": "2026-12-17",
      "collectedAt": "2026-12-17T13:28:16+09:00"
    },
    {
      "title": "[오늘의 글로벌마켓] 뉴욕증시, AI 및 반도체 강세 속 3대지수 일제히 상승",
      "press": "오피니언뉴스",
      "url": "https://news.google.com/rss/articles/CBMicEFVX3lxTFA2cjROeWlvVUpzZU9pNGp1azFTWFEwNlNQa25pVFFWY0Nyc1FGd1NQV0dna3VnZkpwdUxHdE1PU3hIbV9zMklHc0NWVmxvRXJONnRFbkV5QU1DRkNsV1loaDJnSnp6bEJsaVV4OE1OUWk?oc=5",
      "publishedAt": "2026-12-17",
      "collectedAt": "2026-12-17T13:28:16+09:00"
    },
    {
      "title": "뉴욕증시, AI 반도체주 반등에 일제히 상승 마감 [굿모닝 마켓]",
      "press": "SBS Biz",
      "url": "https://news.google.com/rss/articles/CBMiU0FVX3lxTE40aUMxNlVkLTNxaXZEQWN3R0xpbmktV1pod3dQQ3R0blZ2cENVYzJVS3JMQl9QM29ybVJCUnRHaHhDR3BFaG9SQ0x5ZVhodGl5SkMw0gFYQVVfeXFMUGJIZzFybUg5dXRxcmRLT2kwRTVvaGZhTmFCQ0U2S0Q5N1I2OVZnN0pKeXM4RF9SZjlXMjc5V01CQnloeDhPRlJVcm14dUstNWhQblFDcEU2Zw?oc=5",
      "publishedAt": "2026-12-17",
      "collectedAt": "2026-12-17T13:28:16+09:00"
    },
    {
      "title": "애플·마이크론 85억달러 계약에 반도체주 들썩…뉴욕증시 일제히 반등",
      "press": "https://www.theconnectmoney.com/",
      "url": "https://news.google.com/rss/articles/CBMiYEFVX3lxTE5GLUdzTWpkZWRkSnhFSHd6LTVtejN3UnNraGZJTmVORmViQmphOVhRTElncjJ3ODZLcHgteG1CaEl3SlJBSmV4RFgtTTh4NXBtczNPZUdVWUlDelNsVHZoSQ?oc=5",
      "publishedAt": "2026-12-17",
      "collectedAt": "2026-12-17T13:28:16+09:00"
    },
    {
      "title": "모닝 숫자 12월 17일, 미국 반도체 6.0% 뛴 밤 원/달러는 1,356원을 넘겼습니다",
      "press": "네이버 프리미엄콘텐츠",
      "url": "https://news.google.com/rss/articles/CBMihwFBVV95cUxOVHF2dFhkRWY2bDhjVGlwZExMZ2haa3N1OF9Cd1RKUHpkbFlyeVpKdmp1bk43NlpHdXRENlNndWJnLTNGSHJnMjZHMm1pNy00ZE1jMzUyVGxtaUp0TkR5QktrTVJwM3Nuc1FCMXBJR0tzRGhUWDNHTE1jTy1GSEpTX2RURjNVS0k?oc=5",
      "publishedAt": "2026-12-17",
      "collectedAt": "2026-12-17T13:28:16+09:00"
    },
    {
      "title": "US stocks rally, powered by tech shares",
      "press": "Reuters",
      "url": "https://news.google.com/rss/articles/CBMimAFBVV95cUxObWJZSE1KUmZuVF9nclFsaDZkZHFESThiVjg5VXBseHIyVmVSTlFUd1ZSRHZ1V0RZaTYzRzFyYldxMEJiX1NjZE9RRXk3SFY3YmE4MUwtSGZfdVk5TmYxaG1qQ0VFNEJ4Y3FjMDlNNnRGNExFT1pFQWRqYkR1dGJZVVBMUl9ja3NyOVBvTy1IYVUzdVlFLVd0aA?oc=5",
      "publishedAt": "2026-12-17",
      "collectedAt": "2026-12-17T13:28:16+09:00"
    },
    {
      "title": "BofA Sees 50% Upside in Disney Stock With a Street-High $195 Target",
      "press": "24/7 Wall St.",
      "url": "https://news.google.com/rss/articles/CBMirgFBVV95cUxOUzVSYWtHQlBuNlJVcHRFUkc0dGx0dElHaFBjNDVaZHhndGhveU5UVjVOQmJwdUtxeU11ei1JOWNrUHNHV2lUNW9NaGphdnVUYTc4bFRIUzVVQXNodFVMVnZlb1h2WUx5UURSWlYwbFZLUWZseldZZFluM2dzQnNuX2xjS3BDMjBOS3VPVzMzVGxMX09oS1N4SHJ5dmcycWtHOElLTHBFNnBkdVJMWFE?oc=5",
      "publishedAt": "2026-12-17",
      "collectedAt": "2026-12-17T13:28:16+09:00"
    },
    {
      "title": "Wall Street stocks tread water, fall elsewhere",
      "press": "KMVU FOX 26 Medford",
      "url": "https://news.google.com/rss/articles/CBMi1AFBVV95cUxOMGFZOVc5ZU5YWEV1UXlpWUFLbmtfR1RCVll2X0x6Rzl2Rkk5aFd4VHJ5NVJ0NFd2YUxEYnNFdE1ybkRCT1BNWXRFTHA5aEg5OG1WUWRLMlhRY3BXbkx3aVYyUEJIRlpud0EzQWxkNDBvcktLaFZIQ1dsMHJ0OTFHZ1dLMnczZFVENUg5aGR1MTl0UWg0bjRPWXRuaHhyNU8xVi1sR043eG5vdTRXblNmbmkzTzZJdFFsSXdRck8yRGhjQ0NTcl9FeTlDSzNEdU4za2FVQg?oc=5",
      "publishedAt": "2026-12-17",
      "collectedAt": "2026-12-17T13:28:16+09:00"
    }
  ]
};
