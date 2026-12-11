// 시황 현황판 숫자 파일 (GitHub Actions가 5분마다 자동 생성)
// - 시세: CNBC 시세 데이터(지연 시세일 수 있음), 뉴스: Google 뉴스 RSS
// - 가져오지 못한 지표는 이전 값을 그대로 두며, 그 값의 asOf·collectedAt이 함께 남는다.
window.MARKET_DATA = {
  "generatedAt": "2026-12-12T05:31:33+09:00",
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
      "collectedAt": "2026-12-12T05:31:33+09:00",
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
      "collectedAt": "2026-12-12T05:31:33+09:00",
      "note": ""
    },
    {
      "id": "sp500",
      "group": "주식",
      "name": "S&P 500",
      "unit": "pt",
      "value": 7071.06,
      "change": 24.49,
      "changePct": 0.35,
      "open": 7035.73,
      "high": 7124.74,
      "low": 7029.13,
      "asOf": "2026-12-11 15:31 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "collectedAt": "2026-12-12T05:31:33+09:00",
      "note": ""
    },
    {
      "id": "nasdaq",
      "group": "주식",
      "name": "나스닥 종합",
      "unit": "pt",
      "value": 23546.89,
      "change": 212.56,
      "changePct": 0.91,
      "open": 23358.51,
      "high": 23717.38,
      "low": 23278.07,
      "asOf": "2026-12-11 15:31 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "collectedAt": "2026-12-12T05:31:33+09:00",
      "note": ""
    },
    {
      "id": "dow",
      "group": "주식",
      "name": "다우 존스",
      "unit": "pt",
      "value": 49084.29,
      "change": -64.3,
      "changePct": -0.13,
      "open": 48968.95,
      "high": 49501.76,
      "low": 48968.95,
      "asOf": "2026-12-11 15:31 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "collectedAt": "2026-12-12T05:31:33+09:00",
      "note": ""
    },
    {
      "id": "ndx",
      "group": "주식",
      "name": "나스닥 100",
      "unit": "pt",
      "value": 26273.83,
      "change": 293.72,
      "changePct": 1.13,
      "open": 26015.51,
      "high": 26496.6,
      "low": 25946.83,
      "asOf": "2026-12-11 15:31 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "collectedAt": "2026-12-12T05:31:33+09:00",
      "note": ""
    },
    {
      "id": "usdkrw",
      "group": "환율",
      "name": "원/달러 (USD)",
      "unit": "원",
      "value": 1325.36,
      "change": -3.29,
      "changePct": -0.25,
      "open": 1329.78,
      "high": 1335.2,
      "low": 1322.74,
      "asOf": "2026-12-11 15:31 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "collectedAt": "2026-12-12T05:31:33+09:00",
      "note": ""
    },
    {
      "id": "jpykrw",
      "group": "환율",
      "name": "원/엔 (100엔)",
      "unit": "원",
      "value": 821.22,
      "change": -0.81,
      "changePct": -0.1,
      "open": 821.83,
      "high": 826.46,
      "low": 820.82,
      "asOf": "2026-12-11 15:31 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "collectedAt": "2026-12-12T05:31:33+09:00",
      "note": ""
    },
    {
      "id": "eurkrw",
      "group": "환율",
      "name": "원/유로 (EUR)",
      "unit": "원",
      "value": 1429.4,
      "change": -0.36,
      "changePct": -0.03,
      "open": 1429.76,
      "high": 1438.44,
      "low": 1427.9,
      "asOf": "2026-12-11 15:31 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "collectedAt": "2026-12-12T05:31:33+09:00",
      "note": ""
    },
    {
      "id": "us10y",
      "group": "채권금리",
      "name": "미국 국채 10년",
      "unit": "%",
      "value": 4.885,
      "change": -0.044,
      "changePct": "확인 필요",
      "open": 4.899,
      "high": 4.917,
      "low": 4.853,
      "asOf": "2026-12-11 15:31 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "collectedAt": "2026-12-12T05:31:33+09:00",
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
      "collectedAt": "2026-12-12T05:31:33+09:00",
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
      "collectedAt": "2026-12-12T05:31:33+09:00",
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
      "collectedAt": "2026-12-12T05:31:33+09:00",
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
      "collectedAt": "2026-12-12T05:31:33+09:00",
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
      "value": 3741.1,
      "change": -4.7,
      "changePct": -0.13,
      "open": 3704.9,
      "high": 3763.1,
      "low": 3662.3,
      "asOf": "2026-12-11 15:21 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "collectedAt": "2026-12-12T05:31:33+09:00",
      "note": ""
    },
    {
      "id": "silver",
      "group": "원자재",
      "name": "은",
      "unit": "달러/oz",
      "value": 43.67,
      "change": -0.65,
      "changePct": -1.47,
      "open": 43.17,
      "high": 44.55,
      "low": 42.51,
      "asOf": "2026-12-11 15:20 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "collectedAt": "2026-12-12T05:31:33+09:00",
      "note": ""
    },
    {
      "id": "wti",
      "group": "원자재",
      "name": "WTI 유가",
      "unit": "달러/배럴",
      "value": 76.86,
      "change": -5.05,
      "changePct": -6.17,
      "open": 81.37,
      "high": 81.39,
      "low": 75.68,
      "asOf": "2026-12-11 15:21 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "collectedAt": "2026-12-12T05:31:33+09:00",
      "note": ""
    },
    {
      "id": "btc",
      "group": "암호화폐",
      "name": "비트코인",
      "unit": "달러",
      "value": 46525.75,
      "change": -765.5,
      "changePct": -1.62,
      "open": 47309.25,
      "high": 47519.75,
      "low": 45624.5,
      "asOf": "2026-12-11 15:31 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "collectedAt": "2026-12-12T05:31:33+09:00",
      "note": ""
    },
    {
      "id": "eth",
      "group": "암호화폐",
      "name": "이더리움",
      "unit": "달러",
      "value": 1438.28,
      "change": -23.8,
      "changePct": -1.63,
      "open": 1463.8,
      "high": 1465.74,
      "low": 1411.24,
      "asOf": "2026-12-11 15:31 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "collectedAt": "2026-12-12T05:31:33+09:00",
      "note": ""
    },
    {
      "id": "bnb",
      "group": "암호화폐",
      "name": "BNB",
      "unit": "달러",
      "value": 443.1,
      "change": -1.18,
      "changePct": -0.27,
      "open": 444.28,
      "high": 445.99,
      "low": 433.1,
      "asOf": "2026-12-12 05:31 시세 (한국 시간, 24시간 기준)",
      "source": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "ohlcSource": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "collectedAt": "2026-12-12T05:31:33+09:00",
      "note": "USDT 기준 시세"
    },
    {
      "id": "us-aapl",
      "group": "미국 시총 TOP 10",
      "name": "1. 애플 · AAPL",
      "unit": "달러",
      "value": 339.78,
      "change": -1.65,
      "changePct": -0.48,
      "open": 341.42,
      "high": 342.35,
      "low": 338.22,
      "asOf": "2026-12-11 15:31 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "collectedAt": "2026-12-12T05:31:33+09:00",
      "note": "",
      "marketCap": "4.94조 달러"
    },
    {
      "id": "us-msft",
      "group": "미국 시총 TOP 10",
      "name": "2. 마이크로소프트 · MSFT",
      "unit": "달러",
      "value": 440.68,
      "change": -0.93,
      "changePct": -0.21,
      "open": 436.99,
      "high": 443.25,
      "low": 435.7,
      "asOf": "2026-12-11 15:31 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "collectedAt": "2026-12-12T05:31:33+09:00",
      "note": "",
      "marketCap": "3.27조 달러"
    },
    {
      "id": "us-googl",
      "group": "미국 시총 TOP 10",
      "name": "3. 알파벳 · GOOGL",
      "unit": "달러",
      "value": 268.43,
      "change": -3.55,
      "changePct": -1.31,
      "open": 266.22,
      "high": 269.72,
      "low": 262.07,
      "asOf": "2026-12-11 15:31 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "collectedAt": "2026-12-12T05:31:33+09:00",
      "note": "",
      "marketCap": "3.22조 달러"
    },
    {
      "id": "us-nvda",
      "group": "미국 시총 TOP 10",
      "name": "4. 엔비디아 · NVDA",
      "unit": "달러",
      "value": 127.81,
      "change": 2.24,
      "changePct": 1.78,
      "open": 125.35,
      "high": 128.92,
      "low": 123.88,
      "asOf": "2026-12-11 15:31 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "collectedAt": "2026-12-12T05:31:33+09:00",
      "note": "",
      "marketCap": "3.07조 달러"
    },
    {
      "id": "us-amzn",
      "group": "미국 시총 TOP 10",
      "name": "5. 아마존 · AMZN",
      "unit": "달러",
      "value": 252.26,
      "change": 2.37,
      "changePct": 0.95,
      "open": 251.09,
      "high": 255.9,
      "low": 250.6,
      "asOf": "2026-12-11 15:31 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "collectedAt": "2026-12-12T05:31:33+09:00",
      "note": "",
      "marketCap": "2.73조 달러"
    },
    {
      "id": "us-meta",
      "group": "미국 시총 TOP 10",
      "name": "6. 메타 · META",
      "unit": "달러",
      "value": 682.03,
      "change": 32.69,
      "changePct": 5.03,
      "open": 668.05,
      "high": 687.4,
      "low": 660.53,
      "asOf": "2026-12-11 15:31 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "collectedAt": "2026-12-12T05:31:33+09:00",
      "note": "",
      "marketCap": "1.77조 달러"
    },
    {
      "id": "us-avgo",
      "group": "미국 시총 TOP 10",
      "name": "7. 브로드컴 · AVGO",
      "unit": "달러",
      "value": 346.1,
      "change": 23.44,
      "changePct": 7.26,
      "open": 330.02,
      "high": 353.22,
      "low": 329.5,
      "asOf": "2026-12-11 15:31 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "collectedAt": "2026-12-12T05:31:33+09:00",
      "note": "",
      "marketCap": "1.65조 달러"
    },
    {
      "id": "us-tsla",
      "group": "미국 시총 TOP 10",
      "name": "8. 테슬라 · TSLA",
      "unit": "달러",
      "value": 349.05,
      "change": 1.18,
      "changePct": 0.34,
      "open": 345.82,
      "high": 352.95,
      "low": 343.6,
      "asOf": "2026-12-11 15:31 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "collectedAt": "2026-12-12T05:31:33+09:00",
      "note": "",
      "marketCap": "1.38조 달러"
    },
    {
      "id": "us-lly",
      "group": "미국 시총 TOP 10",
      "name": "9. 일라이 릴리 · LLY",
      "unit": "달러",
      "value": 1373.63,
      "change": 3.65,
      "changePct": 0.27,
      "open": 1368,
      "high": 1389.33,
      "low": 1361,
      "asOf": "2026-12-11 15:31 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "collectedAt": "2026-12-12T05:31:33+09:00",
      "note": "",
      "marketCap": "1.29조 달러"
    },
    {
      "id": "us-brkb",
      "group": "미국 시총 TOP 10",
      "name": "10. 버크셔 해서웨이 · BRK.B",
      "unit": "달러",
      "value": 561.47,
      "change": -2.08,
      "changePct": -0.37,
      "open": 562.67,
      "high": 565.14,
      "low": 560.66,
      "asOf": "2026-12-11 15:31 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "collectedAt": "2026-12-12T05:31:33+09:00",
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
      "collectedAt": "2026-12-12T05:31:33+09:00",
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
      "collectedAt": "2026-12-12T05:31:33+09:00",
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
      "collectedAt": "2026-12-12T05:31:33+09:00",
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
      "collectedAt": "2026-12-12T05:31:33+09:00",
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
      "collectedAt": "2026-12-12T05:31:33+09:00",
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
      "collectedAt": "2026-12-12T05:31:33+09:00",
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
      "collectedAt": "2026-12-12T05:31:33+09:00",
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
      "collectedAt": "2026-12-12T05:31:33+09:00",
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
      "collectedAt": "2026-12-12T05:31:33+09:00",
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
      "collectedAt": "2026-12-12T05:31:33+09:00",
      "note": "",
      "marketCap": "50조 7,202억원"
    }
  ],
  "news": [
    {
      "title": "'엔스케일 쇼크' 나스닥 3%↓, 엔비디아 5%대 급락[뉴욕마감]",
      "press": "머니투데이",
      "url": "https://news.google.com/rss/articles/CBMiaEFVX3lxTE9vLXNpVzFaa2lJVWQ2V3RnWElwU2F1WEhxc1VxRUxNb2ZXdGxkUzNubEtaZjRqU2M3alltUTNqdzZHNTV6bFhPbGdMQ1pQZ2RPSlh0TTJqUkZWeXVHMFU4NnNLYTNET3Ny0gFuQVVfeXFMTVBmQ1QySzRiZDVoZjhDTDJYN0hKSXhXLWFpTkZTcGhJM0xUckxCd0FyT2UzdUdHa1JNdjJuY2ltNV9PeHJWSE56Sk5ucUE4ZDlNZTlYQTc0WlRoY0V3dVdWblozRXZlLXNxS2I1eHc?oc=5",
      "publishedAt": "2026-12-12",
      "collectedAt": "2026-12-12T05:27:35+09:00"
    },
    {
      "title": "코스피, AI 자금난 우려에 5.36% 급락한 5064.32 마감",
      "press": "이슈밸리",
      "url": "https://news.google.com/rss/articles/CBMibkFVX3lxTE0xZzNYUHhyRHhlRE9jLWdic2U0c2pLR2t0M0RaOVhZc3RVcWRiUkk3U0tYTWFzWFFRMDJxWjNvMHozVTRMdTdBVWcxTTlmM0ZxeGJNTTJyVDNmeUN2S2JwZTdYTWxpVDdCejBaOFpB?oc=5",
      "publishedAt": "2026-12-11",
      "collectedAt": "2026-12-12T05:27:35+09:00"
    },
    {
      "title": "코스피 5% 급락 '검은 금요일'…원·달러 환율 1327.7원으로 상승",
      "press": "베타뉴스",
      "url": "https://news.google.com/rss/articles/CBMiZEFVX3lxTFBFekNwbzJ0QU1TSUgtbU1NOThQVVNWUmw1cUhiWERzci1kazBHcGo1ell4MlBubFhuVjllSGlCaFdOMVQ2THA2cmpWZF8tVjRnZmoycVJFLU90U3diZlhSODJzTFA?oc=5",
      "publishedAt": "2026-12-11",
      "collectedAt": "2026-12-12T05:27:35+09:00"
    },
    {
      "title": "[올댓차이나] 홍콩 증시, 뉴욕 증시 급락 여파로 하락 마감…H주 0.11%↓",
      "press": "뉴시스",
      "url": "https://news.google.com/rss/articles/CBMiYEFVX3lxTE5jeThwT2VKaC1kQ2hwVF9pOVFybkw2Rk5zZUgxMU5uQW5nbWRyVDBHdDFsbTR5cGlpQWhnLUctN2lkN2ljT3RIM21XT1BTSkdWVUpmcklfVFFZMnJkMm5UUNIBeEFVX3lxTE5BeVB1YzloaG1UNzFwZzNBR2cwS0lTa21neEdWaDJzdDdGWnRLNkw1WE4wQWtMVDJjdkpNR0FCeFBtT01wc19MWUN2cWlkbXRjMjFDaWJndng2cEdwcm0ybzRLX0QxSjBzUEhCTF9aRldyTWVIdl85dg?oc=5",
      "publishedAt": "2026-12-11",
      "collectedAt": "2026-12-12T05:27:35+09:00"
    },
    {
      "title": "[마감시황] 코스피, AI 투자 우려·美 긴축 충격에 5.36% 급락…외국인 2.7조원 순매도",
      "press": "폴리뉴스 Polinews",
      "url": "https://news.google.com/rss/articles/CBMibkFVX3lxTE5neDVwSi13SGZubkoydmpTWEJ2enpLWTBWbHFsUGpTMGFWdzI1Vk12cWhJT0xtNUJsMTdMOFF2WDVtdVFoXzVldmtSSGNRS3dIOWVrU1VZUWtJeVY4aDcwcWxubGtMQzhCMkJqaGhB?oc=5",
      "publishedAt": "2026-12-11",
      "collectedAt": "2026-12-12T05:27:35+09:00"
    },
    {
      "title": "[1211마감체크] 코스피, AI 투자 불안 ·美 긴축 우려에 급락...5100선 붕괴",
      "press": "인포스탁데일리",
      "url": "https://news.google.com/rss/articles/CBMidkFVX3lxTFBsbUdaSnBMaHptOTRIbFR5Wm0wNkYwWjFiWlJpTkxRUUVNTlhQR3IxY3hLYUZrV1NxS21oYjYwR0M1WlpzTFFFcG03Ym80eWlqVXowLVdKNDRGZXlobUM3VUpZazY5N0p0MXZyRUpoS3F1SXIzM0E?oc=5",
      "publishedAt": "2026-12-11",
      "collectedAt": "2026-12-12T05:27:35+09:00"
    },
    {
      "title": "[마감시황] AI 자금난에 사이드카…코스피 5.36% 급락",
      "press": "자본시장뉴스",
      "url": "https://news.google.com/rss/articles/CBMiZ0FVX3lxTE5pV0pzNzNoTTNsNkE2algxbzJtM2RXZmNHVUNOQXhNbVpIay1EYmFmempUQkVFNzZWd0FUVzdJOVJhV1Z5RWZneWprTkhYQWpGVWpUOTdJZUNCdHZtRlBhbmphZFdremc?oc=5",
      "publishedAt": "2026-12-11",
      "collectedAt": "2026-12-12T05:27:35+09:00"
    },
    {
      "title": "[KDF 시황] 코스피 5%대 급락 5064.32 마감, 외국인 2조6909억원 순매도... '검은 금요일' 2주째",
      "press": "한국면세뉴스",
      "url": "https://news.google.com/rss/articles/CBMiakFVX3lxTE85SXVJZXBnTXprYkctNnFsS2o3SV9HRklMUXg3WlprTDBad000bDZRdDFmUzhzY1R0UDI0RHNfLURZSEtYMHZGOWwzUHJnOFM0TnBQZUxGQ205TW80cm83d3FHMy15V1BObmc?oc=5",
      "publishedAt": "2026-12-11",
      "collectedAt": "2026-12-12T05:27:35+09:00"
    },
    {
      "title": "[마감시황] 코스피, AI 투자 우려에 5.36% 급락...5100선 내줘",
      "press": "한양경제",
      "url": "https://news.google.com/rss/articles/CBMickFVX3lxTE9aNzVNUV8zYWtkTEtndzR2Uk92RGRlV3JzUkVzZTdqa2NwQm41STlSRkVmaGhDaWlNS1F6dTA2akNTODhDYTFuOGVlbjlkZ1oyUm5meXFrTWRkZm5BSnBuZWFBVlRVbmNaeEdVdlE0bmdWUQ?oc=5",
      "publishedAt": "2026-12-11",
      "collectedAt": "2026-12-12T05:27:35+09:00"
    },
    {
      "title": "(마감시황) 코스피, 5%대 급락에 5,060선 후퇴…반도체 투톱 '급락'",
      "press": "뉴스투데이",
      "url": "https://news.google.com/rss/articles/CBMiXkFVX3lxTE9SZm9YOURmUmxGMWxsamM4VS1OR2VDNk5PN25FckkzYmlQcXVKbVhPa0VfY2NwZ0x2RU9nM1FLeVgzTzJKRXU5aTFWN29JM3pnNl8za0l6REUwUElsRGc?oc=5",
      "publishedAt": "2026-12-11",
      "collectedAt": "2026-12-12T05:27:35+09:00"
    },
    {
      "title": "[마감시황] 코스피 5% 하락한 '검은 금요일'...보안 새내기주는 3배 폭등",
      "press": "한국경제",
      "url": "https://news.google.com/rss/articles/CBMiWkFVX3lxTFBrYnl4c25NVGtHcFdqbEpvak9NMkNQZmZGYjJocjc5ODZwUVlPLW5uaGM3QzVkbG9OTnFhRmNQSENWNkJwYm9EaFFNYnFqd3hBUHd6Vlo4dWxoQQ?oc=5",
      "publishedAt": "2026-12-11",
      "collectedAt": "2026-12-12T05:27:35+09:00"
    },
    {
      "title": "AI 자금조달 불안에 코스피 다시 ‘검은 금요일’…5000선 가까스로 사수 [마감시황]",
      "press": "에너지경제신문",
      "url": "https://news.google.com/rss/articles/CBMiW0FVX3lxTFBEZV83eFNwSjg2TW5rNFpqV3RjZWRmM2VFZU9MWjlIREg2YnFVNmRTYzgtakZlUmh5cmtuQml0MmlnNWxwWGFIajlEbHRQYXY4bkN6a25ETlZQT0E?oc=5",
      "publishedAt": "2026-12-11",
      "collectedAt": "2026-12-12T05:27:35+09:00"
    },
    {
      "title": "Stock Market Today, December 11 : Wall Street Rebounds After the Year’s Broadest Selloff, Gold at $ 3,726",
      "press": "Eurasia Business News",
      "url": "https://news.google.com/rss/articles/CBMi2AFBVV95cUxPUFd3N1h6WENmQ0UtcWh6OTBHMWlWdHY4dkNBU2hreDJEeDZwd2hJeUpkSlpYamFhQlFMOWxfUkhYblF3N2FvS3VBT1NTdnZ5c01aN21Xak1qZ2QxUmZzODdSTW1KTzFqVU44UFFJVHlzZ20xOHB6elFzbFVkdTdOY1RFSi1lTTdjU1BfYV9CZUMwZjlBWHh2aUw5X1l1TkViaUlHMk5jTng3ZkRhQkRfa0FjS05rSFowaGRyYXI2VkxERnc5M29RVjVnMXZ5NUQzeG5lYzNiWHQ?oc=5",
      "publishedAt": "2026-12-12",
      "collectedAt": "2026-12-12T05:27:35+09:00"
    },
    {
      "title": "Costco’s Profit Just Jumped 26% and the Stock Barely Moved. Here’s Why",
      "press": "24/7 Wall St.",
      "url": "https://news.google.com/rss/articles/CBMirwFBVV95cUxPaWdEdllwX0xiY0lvS1gwVGk2cUh4X2lzMjU4WHlqVkVpanJibkJpUVJRcHFSU0FiSFlmVm10WkliTUxSR081MkZfZk83MjN1RzJ1TkVmSFhqSU9Tclplb0RieUcwTlpCcEdfLVYwVTR1Ymw0bDlCdDhLaEhUdHJVcUN5R3ViaGpMNzRlbDk5ajcwRnl1OW9FWXExOWFUQXFIcTk4dzVqaElnRlVDVzAw?oc=5",
      "publishedAt": "2026-12-11",
      "collectedAt": "2026-12-12T05:27:35+09:00"
    },
    {
      "title": "Wall St tumbles around 3% as AI fears jolt tech, more rate hikes seen",
      "press": "Reuters",
      "url": "https://news.google.com/rss/articles/CBMiqgFBVV95cUxNWDdDZ2hodmNZQ3dVQmVNajJUalNUekI1anpPUUJhZDg2aENDRUl6dXVZVjAwemhDT0pBVUhiU0JZQ1VTVGdyeTV3bThRbk1ZLVBPMndZM3JTUWtzUllOZWVzb091V3Vwem5sSFN0LU5oSkJFME83TGQwUElITmlWcHgyUE1DSFROZllqd1d5OFJMVnJERmtQczkwWFp5VVVqUjVYVGV3Y29yQQ?oc=5",
      "publishedAt": "2026-12-11",
      "collectedAt": "2026-12-12T05:27:35+09:00"
    }
  ]
};
