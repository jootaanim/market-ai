// 시황 현황판 숫자 파일 (GitHub Actions가 5분마다 자동 생성)
// - 시세: CNBC 시세 데이터(지연 시세일 수 있음), 뉴스: Google 뉴스 RSS
// - 가져오지 못한 지표는 이전 값을 그대로 두며, 그 값의 asOf·collectedAt이 함께 남는다.
window.MARKET_DATA = {
  "generatedAt": "2026-12-12T09:17:16+09:00",
  "metrics": [
    {
      "id": "kospi",
      "group": "주식",
      "name": "코스피",
      "unit": "pt",
      "value": 5064.32,
      "change": -286.77,
      "changePct": -5.36,
      "open": 5139.76,
      "high": 5192.66,
      "low": 5064.08,
      "asOf": "2026-12-11 종가 (한국 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "collectedAt": "2026-12-12T09:17:16+09:00",
      "note": ""
    },
    {
      "id": "kosdaq",
      "group": "주식",
      "name": "코스닥",
      "unit": "pt",
      "value": 707.88,
      "change": -25.9,
      "changePct": -3.53,
      "open": 709.22,
      "high": 721.08,
      "low": 702.59,
      "asOf": "2026-12-11 종가 (한국 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "collectedAt": "2026-12-12T09:17:16+09:00",
      "note": ""
    },
    {
      "id": "sp500",
      "group": "주식",
      "name": "S&P 500",
      "unit": "pt",
      "value": 7066.17,
      "change": 19.6,
      "changePct": 0.28,
      "open": 7035.73,
      "high": 7124.74,
      "low": 7029.13,
      "asOf": "2026-12-11 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "collectedAt": "2026-12-12T09:17:16+09:00",
      "note": ""
    },
    {
      "id": "nasdaq",
      "group": "주식",
      "name": "나스닥 종합",
      "unit": "pt",
      "value": 23587.96,
      "change": 253.62,
      "changePct": 1.09,
      "open": 23358.51,
      "high": 23717.38,
      "low": 23278.07,
      "asOf": "2026-12-11 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "collectedAt": "2026-12-12T09:17:16+09:00",
      "note": ""
    },
    {
      "id": "dow",
      "group": "주식",
      "name": "다우 존스",
      "unit": "pt",
      "value": 48993.88,
      "change": -154.71,
      "changePct": -0.31,
      "open": 48968.95,
      "high": 49501.76,
      "low": 48968.95,
      "asOf": "2026-12-11 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "collectedAt": "2026-12-12T09:17:16+09:00",
      "note": ""
    },
    {
      "id": "ndx",
      "group": "주식",
      "name": "나스닥 100",
      "unit": "pt",
      "value": 26312.85,
      "change": 332.73,
      "changePct": 1.28,
      "open": 26015.51,
      "high": 26496.6,
      "low": 25946.83,
      "asOf": "2026-12-11 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "collectedAt": "2026-12-12T09:17:16+09:00",
      "note": ""
    },
    {
      "id": "usdkrw",
      "group": "환율",
      "name": "원/달러 (USD)",
      "unit": "원",
      "value": 1324.91,
      "change": "확인 필요",
      "changePct": "확인 필요",
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-11 16:59 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "collectedAt": "2026-12-12T09:17:16+09:00",
      "note": ""
    },
    {
      "id": "jpykrw",
      "group": "환율",
      "name": "원/엔 (100엔)",
      "unit": "원",
      "value": 820.94,
      "change": -1.09,
      "changePct": -0.13,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-11 16:59 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "collectedAt": "2026-12-12T09:17:16+09:00",
      "note": ""
    },
    {
      "id": "eurkrw",
      "group": "환율",
      "name": "원/유로 (EUR)",
      "unit": "원",
      "value": 1428.52,
      "change": -1.24,
      "changePct": -0.09,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-11 16:59 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "collectedAt": "2026-12-12T09:17:16+09:00",
      "note": ""
    },
    {
      "id": "us10y",
      "group": "채권금리",
      "name": "미국 국채 10년",
      "unit": "%",
      "value": 4.895,
      "change": -0.034,
      "changePct": "확인 필요",
      "open": 4.899,
      "high": 4.917,
      "low": 4.853,
      "asOf": "2026-12-11 17:05 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "collectedAt": "2026-12-12T09:17:16+09:00",
      "note": "금리는 등락률 미사용"
    },
    {
      "id": "kr3y",
      "group": "채권금리",
      "name": "한국 국고채 3년",
      "unit": "%",
      "value": 3.557,
      "change": -0.069,
      "changePct": "확인 필요",
      "open": 3.592,
      "high": 3.603,
      "low": 3.553,
      "asOf": "2026-12-11 16:06 시세 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "collectedAt": "2026-12-12T09:17:16+09:00",
      "note": "금리는 등락률 미사용"
    },
    {
      "id": "krcorp3y",
      "group": "채권금리",
      "name": "한국 회사채 3년 (AA-)",
      "unit": "%",
      "value": 4.248,
      "change": -0.065,
      "changePct": "확인 필요",
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-11 일별 금리 (한국은행)",
      "source": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "ohlcSource": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "collectedAt": "2026-12-12T09:17:16+09:00",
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
      "asOf": "2026-12-09 일별 금리 (한국은행)",
      "source": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "ohlcSource": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "collectedAt": "2026-12-12T09:17:16+09:00",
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
      "collectedAt": "2026-12-12T09:17:16+09:00",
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
      "value": 3753.4,
      "change": 7.6,
      "changePct": 0.2,
      "open": 3704.9,
      "high": 3763.1,
      "low": 3662.3,
      "asOf": "2026-12-11 18:40 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "collectedAt": "2026-12-12T09:17:16+09:00",
      "note": ""
    },
    {
      "id": "silver",
      "group": "원자재",
      "name": "은",
      "unit": "달러/oz",
      "value": 43.88,
      "change": -0.44,
      "changePct": -0.99,
      "open": 43.17,
      "high": 44.55,
      "low": 42.51,
      "asOf": "2026-12-11 18:40 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "collectedAt": "2026-12-12T09:17:16+09:00",
      "note": ""
    },
    {
      "id": "wti",
      "group": "원자재",
      "name": "WTI 유가",
      "unit": "달러/배럴",
      "value": 76.95,
      "change": -4.96,
      "changePct": -6.06,
      "open": 81.37,
      "high": 81.39,
      "low": 75.68,
      "asOf": "2026-12-11 18:40 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "collectedAt": "2026-12-12T09:17:16+09:00",
      "note": ""
    },
    {
      "id": "btc",
      "group": "암호화폐",
      "name": "비트코인",
      "unit": "달러",
      "value": 47106.25,
      "change": -185,
      "changePct": -0.39,
      "open": 47309.25,
      "high": 47519.75,
      "low": 45624.5,
      "asOf": "2026-12-11 19:17 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "collectedAt": "2026-12-12T09:17:16+09:00",
      "note": ""
    },
    {
      "id": "eth",
      "group": "암호화폐",
      "name": "이더리움",
      "unit": "달러",
      "value": 1451,
      "change": -11.08,
      "changePct": -0.76,
      "open": 1463.8,
      "high": 1465.74,
      "low": 1411.24,
      "asOf": "2026-12-11 19:17 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "collectedAt": "2026-12-12T09:17:16+09:00",
      "note": ""
    },
    {
      "id": "bnb",
      "group": "암호화폐",
      "name": "BNB",
      "unit": "달러",
      "value": 446.7,
      "change": 5.15,
      "changePct": 1.17,
      "open": 441.55,
      "high": 448.34,
      "low": 433.1,
      "asOf": "2026-12-12 09:17 시세 (한국 시간, 24시간 기준)",
      "source": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "ohlcSource": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "collectedAt": "2026-12-12T09:17:16+09:00",
      "note": "USDT 기준 시세"
    },
    {
      "id": "us-aapl",
      "group": "미국 시총 TOP 10",
      "name": "1. 애플 · AAPL",
      "unit": "달러",
      "value": 338.65,
      "change": -2.78,
      "changePct": -0.81,
      "open": 341.42,
      "high": 342.35,
      "low": 338.15,
      "asOf": "2026-12-11 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "collectedAt": "2026-12-12T09:17:16+09:00",
      "note": "",
      "marketCap": "4.92조 달러"
    },
    {
      "id": "us-msft",
      "group": "미국 시총 TOP 10",
      "name": "2. 마이크로소프트 · MSFT",
      "unit": "달러",
      "value": 439.91,
      "change": -1.69,
      "changePct": -0.38,
      "open": 436.99,
      "high": 443.25,
      "low": 435.7,
      "asOf": "2026-12-11 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "collectedAt": "2026-12-12T09:17:16+09:00",
      "note": "",
      "marketCap": "3.27조 달러"
    },
    {
      "id": "us-googl",
      "group": "미국 시총 TOP 10",
      "name": "3. 알파벳 · GOOGL",
      "unit": "달러",
      "value": 268.85,
      "change": -3.13,
      "changePct": -1.15,
      "open": 266.22,
      "high": 269.72,
      "low": 262.07,
      "asOf": "2026-12-11 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "collectedAt": "2026-12-12T09:17:16+09:00",
      "note": "",
      "marketCap": "3.22조 달러"
    },
    {
      "id": "us-nvda",
      "group": "미국 시총 TOP 10",
      "name": "4. 엔비디아 · NVDA",
      "unit": "달러",
      "value": 127.53,
      "change": 1.96,
      "changePct": 1.56,
      "open": 125.35,
      "high": 128.92,
      "low": 123.88,
      "asOf": "2026-12-11 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "collectedAt": "2026-12-12T09:17:16+09:00",
      "note": "",
      "marketCap": "3.06조 달러"
    },
    {
      "id": "us-amzn",
      "group": "미국 시총 TOP 10",
      "name": "5. 아마존 · AMZN",
      "unit": "달러",
      "value": 252.39,
      "change": 2.5,
      "changePct": 1,
      "open": 251.09,
      "high": 255.9,
      "low": 250.6,
      "asOf": "2026-12-11 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "collectedAt": "2026-12-12T09:17:16+09:00",
      "note": "",
      "marketCap": "2.73조 달러"
    },
    {
      "id": "us-meta",
      "group": "미국 시총 TOP 10",
      "name": "6. 메타 · META",
      "unit": "달러",
      "value": 687.34,
      "change": 38,
      "changePct": 5.85,
      "open": 668.05,
      "high": 688,
      "low": 660.53,
      "asOf": "2026-12-11 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "collectedAt": "2026-12-12T09:17:16+09:00",
      "note": "",
      "marketCap": "1.78조 달러"
    },
    {
      "id": "us-avgo",
      "group": "미국 시총 TOP 10",
      "name": "7. 브로드컴 · AVGO",
      "unit": "달러",
      "value": 350.8,
      "change": 28.14,
      "changePct": 8.72,
      "open": 330.02,
      "high": 353.22,
      "low": 329.5,
      "asOf": "2026-12-11 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "collectedAt": "2026-12-12T09:17:16+09:00",
      "note": "",
      "marketCap": "1.68조 달러"
    },
    {
      "id": "us-tsla",
      "group": "미국 시총 TOP 10",
      "name": "8. 테슬라 · TSLA",
      "unit": "달러",
      "value": 349.17,
      "change": 1.3,
      "changePct": 0.37,
      "open": 345.82,
      "high": 352.95,
      "low": 343.6,
      "asOf": "2026-12-11 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "collectedAt": "2026-12-12T09:17:16+09:00",
      "note": "",
      "marketCap": "1.38조 달러"
    },
    {
      "id": "us-lly",
      "group": "미국 시총 TOP 10",
      "name": "9. 일라이 릴리 · LLY",
      "unit": "달러",
      "value": 1374.86,
      "change": 4.88,
      "changePct": 0.36,
      "open": 1368,
      "high": 1389.33,
      "low": 1361,
      "asOf": "2026-12-11 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "collectedAt": "2026-12-12T09:17:16+09:00",
      "note": "",
      "marketCap": "1.29조 달러"
    },
    {
      "id": "us-brkb",
      "group": "미국 시총 TOP 10",
      "name": "10. 버크셔 해서웨이 · BRK.B",
      "unit": "달러",
      "value": 560.72,
      "change": -2.83,
      "changePct": -0.5,
      "open": 562.67,
      "high": 565.14,
      "low": 559.62,
      "asOf": "2026-12-11 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "collectedAt": "2026-12-12T09:17:16+09:00",
      "note": "",
      "marketCap": "1.21조 달러"
    },
    {
      "id": "kr-005930",
      "group": "한국 시총 TOP 10",
      "name": "1. 삼성전자",
      "unit": "원",
      "value": 179500,
      "change": -7400,
      "changePct": -3.96,
      "open": 182000,
      "high": 182000,
      "low": 175900,
      "decimals": 0,
      "asOf": "2026-12-11 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "collectedAt": "2026-12-12T09:17:16+09:00",
      "note": "",
      "marketCap": "1,049조 4,070억원"
    },
    {
      "id": "kr-000660",
      "group": "한국 시총 TOP 10",
      "name": "2. SK하이닉스",
      "unit": "원",
      "value": 1194000,
      "change": -74000,
      "changePct": -5.84,
      "open": 1206000,
      "high": 1219000,
      "low": 1163000,
      "decimals": 0,
      "asOf": "2026-12-11 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "collectedAt": "2026-12-12T09:17:16+09:00",
      "note": "",
      "marketCap": "843조 9,181억원"
    },
    {
      "id": "kr-402340",
      "group": "한국 시총 TOP 10",
      "name": "3. SK스퀘어",
      "unit": "원",
      "value": 697000,
      "change": -47000,
      "changePct": -6.32,
      "open": 720000,
      "high": 720000,
      "low": 678000,
      "decimals": 0,
      "asOf": "2026-12-11 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "collectedAt": "2026-12-12T09:17:16+09:00",
      "note": "",
      "marketCap": "91조 9,510억원"
    },
    {
      "id": "kr-373220",
      "group": "한국 시총 TOP 10",
      "name": "4. LG에너지솔루션",
      "unit": "원",
      "value": 335000,
      "change": -5000,
      "changePct": -1.47,
      "open": 333000,
      "high": 342500,
      "low": 324000,
      "decimals": 0,
      "asOf": "2026-12-11 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "collectedAt": "2026-12-12T09:17:16+09:00",
      "note": "",
      "marketCap": "78조 3,900억원"
    },
    {
      "id": "kr-207940",
      "group": "한국 시총 TOP 10",
      "name": "5. 삼성바이오로직스",
      "unit": "원",
      "value": 1449000,
      "change": -11000,
      "changePct": -0.75,
      "open": 1449000,
      "high": 1478000,
      "low": 1426000,
      "decimals": 0,
      "asOf": "2026-12-11 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "collectedAt": "2026-12-12T09:17:16+09:00",
      "note": "",
      "marketCap": "70조 3,648억원"
    },
    {
      "id": "kr-009150",
      "group": "한국 시총 TOP 10",
      "name": "6. 삼성전기",
      "unit": "원",
      "value": 915000,
      "change": -60000,
      "changePct": -6.15,
      "open": 950000,
      "high": 955000,
      "low": 891000,
      "decimals": 0,
      "asOf": "2026-12-11 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "collectedAt": "2026-12-12T09:17:16+09:00",
      "note": "",
      "marketCap": "68조 3,447억원"
    },
    {
      "id": "kr-005380",
      "group": "한국 시총 TOP 10",
      "name": "7. 현대차",
      "unit": "원",
      "value": 274000,
      "change": -4000,
      "changePct": -1.44,
      "open": 271000,
      "high": 278000,
      "low": 264500,
      "decimals": 0,
      "asOf": "2026-12-11 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "collectedAt": "2026-12-12T09:17:16+09:00",
      "note": "",
      "marketCap": "55조 7,498억원"
    },
    {
      "id": "kr-032830",
      "group": "한국 시총 TOP 10",
      "name": "8. 삼성생명",
      "unit": "원",
      "value": 267000,
      "change": -13500,
      "changePct": -4.81,
      "open": 275000,
      "high": 275000,
      "low": 260500,
      "decimals": 0,
      "asOf": "2026-12-11 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "collectedAt": "2026-12-12T09:17:16+09:00",
      "note": "",
      "marketCap": "53조 4,000억원"
    },
    {
      "id": "kr-105560",
      "group": "한국 시총 TOP 10",
      "name": "9. KB금융",
      "unit": "원",
      "value": 146300,
      "change": -6900,
      "changePct": -4.5,
      "open": 152500,
      "high": 152500,
      "low": 143400,
      "decimals": 0,
      "asOf": "2026-12-11 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "collectedAt": "2026-12-12T09:17:16+09:00",
      "note": "",
      "marketCap": "51조 8,908억원"
    },
    {
      "id": "kr-068270",
      "group": "한국 시총 TOP 10",
      "name": "10. 셀트리온",
      "unit": "원",
      "value": 218500,
      "change": -2000,
      "changePct": -0.91,
      "open": 219500,
      "high": 222000,
      "low": 216000,
      "decimals": 0,
      "asOf": "2026-12-11 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/068270"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/068270"
      },
      "collectedAt": "2026-12-12T09:17:16+09:00",
      "note": "",
      "marketCap": "50조 7,202억원"
    }
  ],
  "news": [
    {
      "title": "AI 쇼크 하루 만에 숨 돌린 뉴욕증시…나스닥 1.09%↑·다우 0.31%↓ 혼조 마감",
      "press": "https://www.theconnectmoney.com/",
      "url": "https://news.google.com/rss/articles/CBMiYEFVX3lxTE1uREVRdVZjb2xhRmRpQUhkOXRpTGJWUXpzWmFTRzlubzc3dkRBcmtlNC1hZFhGTk1iT1RDOUZ4NDNYbkcyZVR2M1BteGI1M1FEdy1SWHlCeFRnSEJjT3dQeA?oc=5",
      "publishedAt": "2026-12-12",
      "collectedAt": "2026-12-12T09:17:16+09:00"
    },
    {
      "title": "반도체 반등에 나스닥 1%↑…기술주 반발매수[뉴욕마감]",
      "press": "머니투데이",
      "url": "https://news.google.com/rss/articles/CBMiaEFVX3lxTE9XOVNJMkZXTEN3dUZiVGdIMm1ITlkxdk11WExwMmlmbjBqX2FrSl8wLU5aRlo0OHNmbXdiYWdQc1RZQkhZMm1wYXRXUXV1eXdwS2RJM2NHY3JKaFFMUy00WmpuUVBVdXoy0gFuQVVfeXFMTU82dy1tTDdtSTN3YjBDSkdJWFZIRkg1aDctUHVad0loOVBneTBNSkE4S256eVI2bThDRXdqaTktUkIyZ3oyUUlDTnVPcVZHSHRqY3N5d0tIUGExejlfd1plRlFoSE1iMUZqSVFlcnc?oc=5",
      "publishedAt": "2026-12-12",
      "collectedAt": "2026-12-12T09:17:16+09:00"
    },
    {
      "title": "뉴욕증시, 유가 급락·기술주 반발 매수에 혼조 마감…나스닥 1.09% 반등",
      "press": "www.gfr.co.kr",
      "url": "https://news.google.com/rss/articles/CBMiZEFVX3lxTFBhWktRNzZzb3lVQ3QySkdnTW9hZFRTTVdaUTM5bVB3NkJkN2FlUE9WZTZ0dk5VS1Y3dWNsWk5WZDZENG1KY254SmFyYTN1WHpzRFlZWUctUFBseHZSdWRtTWg0OHQ?oc=5",
      "publishedAt": "2026-12-12",
      "collectedAt": "2026-12-12T09:17:16+09:00"
    },
    {
      "title": "뉴욕증시, 유가 6%급락 속 혼조 마감...나스닥 1.1%↑",
      "press": "뉴스톱",
      "url": "https://news.google.com/rss/articles/CBMiXkFVX3lxTE1qWkRrT3pqTzk5b0RlWVY2TjBGYngtak11VHlJaWc5d2E2NFhxLWszdEE4UThPZENFc0dtSGg1Wk5UQU1zRFM3a0l4M2p2WDc5VUpRUkdxLWwzdHBhZFE?oc=5",
      "publishedAt": "2026-12-12",
      "collectedAt": "2026-12-12T09:17:16+09:00"
    },
    {
      "title": "기술주 반발 매수 속 혼조 마감…나스닥 1.1%↑ [뉴욕증시 브리핑]",
      "press": "한국경제",
      "url": "https://news.google.com/rss/articles/CBMiWkFVX3lxTFBiYjFfekV0UUliWHNOVFY3UVB3Umc5aGV1N2VNUWRWS3U4Y0VNV1d0d1FqSmQzeGtlb3dzRk9zcFRFR0Jfd19GZGZHdlBJSzBXZDJNcUtSakJmUQ?oc=5",
      "publishedAt": "2026-12-12",
      "collectedAt": "2026-12-12T09:17:16+09:00"
    },
    {
      "title": "[외환] 유가 급락·기술주 반등에 1,320원 중반대 마감",
      "press": "KB Think",
      "url": "https://news.google.com/rss/articles/CBMickFVX3lxTE51S0tBMlREYUptb0ZyNTJqdHpBcGNYVXBlUS11QmpRNVd5TmZ2Y0ZzWkVzNlE1U3JMZFVVZVFZZFRxVDlZUzBEa1BId1RwenZ2cXBGNE1HcUEwcjFrMG9QQUVyVVQxZlg1UE12RXZucjFYdw?oc=5",
      "publishedAt": "2026-12-12",
      "collectedAt": "2026-12-12T09:17:16+09:00"
    },
    {
      "title": "뉴욕 증시, 기술주 중심 매수 유입되며 혼조 마감",
      "press": "YTN",
      "url": "https://news.google.com/rss/articles/CBMiXkFVX3lxTE5IbXpPeFFVUjBoSFNua1MxX3dfNmZSUV82WkRScmdNMXlHaXczdGVycW95M2JheGZ5ZjJBZDJGWndmRzdqQ1l0SWVkNWN1cTVYcTJKVmtaOS16UzJwSFE?oc=5",
      "publishedAt": "2026-12-12",
      "collectedAt": "2026-12-12T09:17:16+09:00"
    },
    {
      "title": "뉴욕증시, 혼조 마감...유가급락 속 기술주 반발매수 나스닥 1.1%↑",
      "press": "SBS Biz",
      "url": "https://news.google.com/rss/articles/CBMiU0FVX3lxTE04WkQwLWM4UGV3LXVkRFZhakpyaWFFdGhGMnUtNTREY2xXbEctMXI4TzlRd1dVWWdsaFF3YjJzbDBsZWtaWnZtUXRNOFZ1ZnBCeGpZ0gFYQVVfeXFMTVFreWs4NEVEdE1rd3V2aUVFZ2dTT09VYUZQb2RzMXpkem5OeHhmZUFCcGJqaW1rR0IxWUpQeGVxREZsNnJwLVlqZzBBQl9uUldrQVNiaGpyOQ?oc=5",
      "publishedAt": "2026-12-12",
      "collectedAt": "2026-12-12T09:17:16+09:00"
    },
    {
      "title": "뉴욕증시, 기술주 반발 매수ㆍ유가급락에 혼조 마감... 나스닥 1.1%↑",
      "press": "글로벌경제신문",
      "url": "https://news.google.com/rss/articles/CBMibEFVX3lxTE9lcnZPakpjU2VUeXV4TE04LWhOakRldEppdkhKNW1pRGtSNG9MRUFEM3FpdTEyc3ZlUTNoM3hPWjNaRGVJRmV1STBpMTZhS2tOVGxlb2t4alVfelp0UUpKRjFGaEdFWlVpU2NqZdIBcEFVX3lxTE9ZbmZEMmJfRy1OdXNBRVh5SWIyOTh2cVBpNzBvTmEyN0tIS0ZwdGdLaktlYWxtM0p4U2JlZk9nd2RzTUJLd2pRcm1Dd0tHUE9LN3gwX0dobjlUSDdacFlGeG80YlRZYUdWaFRuMTJyVTE?oc=5",
      "publishedAt": "2026-12-12",
      "collectedAt": "2026-12-12T09:17:16+09:00"
    },
    {
      "title": "코스피, AI 자금난 우려에 5.36% 급락한 5064.32 마감",
      "press": "이슈밸리",
      "url": "https://news.google.com/rss/articles/CBMibkFVX3lxTE0xZzNYUHhyRHhlRE9jLWdic2U0c2pLR2t0M0RaOVhZc3RVcWRiUkk3U0tYTWFzWFFRMDJxWjNvMHozVTRMdTdBVWcxTTlmM0ZxeGJNTTJyVDNmeUN2S2JwZTdYTWxpVDdCejBaOFpB?oc=5",
      "publishedAt": "2026-12-11",
      "collectedAt": "2026-12-12T09:17:16+09:00"
    },
    {
      "title": "코스피 5% 급락 '검은 금요일'…원·달러 환율 1327.7원으로 상승",
      "press": "베타뉴스",
      "url": "https://news.google.com/rss/articles/CBMiZEFVX3lxTFBFekNwbzJ0QU1TSUgtbU1NOThQVVNWUmw1cUhiWERzci1kazBHcGo1ell4MlBubFhuVjllSGlCaFdOMVQ2THA2cmpWZF8tVjRnZmoycVJFLU90U3diZlhSODJzTFA?oc=5",
      "publishedAt": "2026-12-11",
      "collectedAt": "2026-12-12T09:17:16+09:00"
    },
    {
      "title": "[마감시황] 코스피, AI 투자 우려·美 긴축 충격에 5.36% 급락…외국인 2.7조원 순매도",
      "press": "폴리뉴스 Polinews",
      "url": "https://news.google.com/rss/articles/CBMibkFVX3lxTE5neDVwSi13SGZubkoydmpTWEJ2enpLWTBWbHFsUGpTMGFWdzI1Vk12cWhJT0xtNUJsMTdMOFF2WDVtdVFoXzVldmtSSGNRS3dIOWVrU1VZUWtJeVY4aDcwcWxubGtMQzhCMkJqaGhB?oc=5",
      "publishedAt": "2026-12-11",
      "collectedAt": "2026-12-12T09:17:16+09:00"
    },
    {
      "title": "Wall Street stocks stage partial rebound after AI-led rout",
      "press": "The Australian",
      "url": "https://news.google.com/rss/articles/CBMi3AFBVV95cUxPbFFEXzZhMFlkRDFyRnlEeEdKZDlLdE1FTk9JZTV0emI2QVpnVXlKNE9RSnpqQ0xYR1dmeHFXU3Z3Tk9FUE8wZUI5WS1iaUZxYWZpVVFhbTBZbGwyRFNDeVYwd05CYTNxMGxic0xURWotUXlLb2Vyb3o2b0pzc2M0b0hmeGdWSlAtZkl3ZTNwV0l6OVhVSlE4ODV6SDdrOUlsMzA3VmpvcWNWWlZVQ29jYXEtajkxRXFJLVlVbGk3Nk1XNkZMcXQ2T25kMm0yTXJmYVVmT25tYWRQRFdu?oc=5",
      "publishedAt": "2026-12-12",
      "collectedAt": "2026-12-12T09:17:16+09:00"
    },
    {
      "title": "Stock Market Today, December 11 : Wall Street Rebounds After the Year’s Broadest Selloff, Gold at $ 3,726",
      "press": "Eurasia Business News",
      "url": "https://news.google.com/rss/articles/CBMi2AFBVV95cUxPUFd3N1h6WENmQ0UtcWh6OTBHMWlWdHY4dkNBU2hreDJEeDZwd2hJeUpkSlpYamFhQlFMOWxfUkhYblF3N2FvS3VBT1NTdnZ5c01aN21Xak1qZ2QxUmZzODdSTW1KTzFqVU44UFFJVHlzZ20xOHB6elFzbFVkdTdOY1RFSi1lTTdjU1BfYV9CZUMwZjlBWHh2aUw5X1l1TkViaUlHMk5jTng3ZkRhQkRfa0FjS05rSFowaGRyYXI2VkxERnc5M29RVjVnMXZ5NUQzeG5lYzNiWHQ?oc=5",
      "publishedAt": "2026-12-12",
      "collectedAt": "2026-12-12T09:17:16+09:00"
    },
    {
      "title": "Costco’s Profit Just Jumped 26% and the Stock Barely Moved. Here’s Why",
      "press": "24/7 Wall St.",
      "url": "https://news.google.com/rss/articles/CBMirwFBVV95cUxPaWdEdllwX0xiY0lvS1gwVGk2cUh4X2lzMjU4WHlqVkVpanJibkJpUVJRcHFSU0FiSFlmVm10WkliTUxSR081MkZfZk83MjN1RzJ1TkVmSFhqSU9Tclplb0RieUcwTlpCcEdfLVYwVTR1Ymw0bDlCdDhLaEhUdHJVcUN5R3ViaGpMNzRlbDk5ajcwRnl1OW9FWXExOWFUQXFIcTk4dzVqaElnRlVDVzAw?oc=5",
      "publishedAt": "2026-12-11",
      "collectedAt": "2026-12-12T09:17:16+09:00"
    }
  ]
};
