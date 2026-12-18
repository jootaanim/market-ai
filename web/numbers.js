// 시황 현황판 숫자 파일 (GitHub Actions가 5분마다 자동 생성)
// - 시세: CNBC 시세 데이터(지연 시세일 수 있음), 뉴스: Google 뉴스 RSS
// - 가져오지 못한 지표는 이전 값을 그대로 두며, 그 값의 asOf·collectedAt이 함께 남는다.
window.MARKET_DATA = {
  "generatedAt": "2026-12-18T16:48:13+09:00",
  "metrics": [
    {
      "id": "kospi",
      "group": "주식",
      "name": "코스피",
      "unit": "pt",
      "value": 5150.48,
      "change": -3.18,
      "changePct": -0.06,
      "open": 5145.57,
      "high": 5236.44,
      "low": 5113.76,
      "asOf": "2026-12-18 종가 (한국 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "collectedAt": "2026-12-18T16:48:13+09:00",
      "note": ""
    },
    {
      "id": "kosdaq",
      "group": "주식",
      "name": "코스닥",
      "unit": "pt",
      "value": 746.92,
      "change": 3.46,
      "changePct": 0.47,
      "open": 747.56,
      "high": 756.89,
      "low": 742.03,
      "asOf": "2026-12-18 종가 (한국 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "collectedAt": "2026-12-18T16:48:13+09:00",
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
      "asOf": "2026-12-17 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "collectedAt": "2026-12-18T16:48:13+09:00",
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
      "asOf": "2026-12-17 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "collectedAt": "2026-12-18T16:48:13+09:00",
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
      "asOf": "2026-12-17 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "collectedAt": "2026-12-18T16:48:13+09:00",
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
      "asOf": "2026-12-17 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "collectedAt": "2026-12-18T16:48:13+09:00",
      "note": ""
    },
    {
      "id": "usdkrw",
      "group": "환율",
      "name": "원/달러 (USD)",
      "unit": "원",
      "value": 1343.91,
      "change": 4.06,
      "changePct": 0.3,
      "open": 1340.12,
      "high": 1345,
      "low": 1335.56,
      "asOf": "2026-12-18 02:48 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "collectedAt": "2026-12-18T16:48:13+09:00",
      "note": ""
    },
    {
      "id": "jpykrw",
      "group": "환율",
      "name": "원/엔 (100엔)",
      "unit": "원",
      "value": 833.33,
      "change": 3.96,
      "changePct": 0.48,
      "open": 829.17,
      "high": 835.3,
      "low": 826.46,
      "asOf": "2026-12-18 02:48 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "collectedAt": "2026-12-18T16:48:13+09:00",
      "note": ""
    },
    {
      "id": "eurkrw",
      "group": "환율",
      "name": "원/유로 (EUR)",
      "unit": "원",
      "value": 1440,
      "change": 3.28,
      "changePct": 0.23,
      "open": 1436.19,
      "high": 1443.19,
      "low": 1432.61,
      "asOf": "2026-12-18 02:48 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "collectedAt": "2026-12-18T16:48:13+09:00",
      "note": ""
    },
    {
      "id": "us10y",
      "group": "채권금리",
      "name": "미국 국채 10년",
      "unit": "%",
      "value": 4.977,
      "change": 0.006,
      "changePct": "확인 필요",
      "open": 4.983,
      "high": 4.991,
      "low": 4.971,
      "asOf": "2026-12-18 02:47 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "collectedAt": "2026-12-18T16:48:13+09:00",
      "note": "금리는 등락률 미사용"
    },
    {
      "id": "kr3y",
      "group": "채권금리",
      "name": "한국 국고채 3년",
      "unit": "%",
      "value": 3.556,
      "change": 0.053,
      "changePct": "확인 필요",
      "open": 3.538,
      "high": 3.559,
      "low": 3.531,
      "asOf": "2026-12-18 16:08 시세 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "collectedAt": "2026-12-18T16:48:13+09:00",
      "note": "금리는 등락률 미사용"
    },
    {
      "id": "krcorp3y",
      "group": "채권금리",
      "name": "한국 회사채 3년 (AA-)",
      "unit": "%",
      "value": 4.229,
      "change": 0.03,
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
      "collectedAt": "2026-12-18T16:48:13+09:00",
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
      "collectedAt": "2026-12-18T16:48:13+09:00",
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
      "collectedAt": "2026-12-18T16:48:13+09:00",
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
      "value": 3687.7,
      "change": -46.9,
      "changePct": -1.26,
      "open": 3717.5,
      "high": 3731.8,
      "low": 3686.4,
      "asOf": "2026-12-18 02:38 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "collectedAt": "2026-12-18T16:48:13+09:00",
      "note": ""
    },
    {
      "id": "silver",
      "group": "원자재",
      "name": "은",
      "unit": "달러/oz",
      "value": 42.84,
      "change": -0.88,
      "changePct": -2.02,
      "open": 43.59,
      "high": 43.66,
      "low": 42.79,
      "asOf": "2026-12-18 02:38 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "collectedAt": "2026-12-18T16:48:13+09:00",
      "note": ""
    },
    {
      "id": "wti",
      "group": "원자재",
      "name": "WTI 유가",
      "unit": "달러/배럴",
      "value": 81.24,
      "change": -0.27,
      "changePct": -0.33,
      "open": 81.15,
      "high": 81.5,
      "low": 80.92,
      "asOf": "2026-12-18 02:37 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "collectedAt": "2026-12-18T16:48:13+09:00",
      "note": ""
    },
    {
      "id": "btc",
      "group": "암호화폐",
      "name": "비트코인",
      "unit": "달러",
      "value": 44829.25,
      "change": -1229.25,
      "changePct": -2.67,
      "open": 46057,
      "high": 46180.11,
      "low": 44270.5,
      "asOf": "2026-12-18 02:48 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "collectedAt": "2026-12-18T16:48:13+09:00",
      "note": ""
    },
    {
      "id": "eth",
      "group": "암호화폐",
      "name": "이더리움",
      "unit": "달러",
      "value": 1430.37,
      "change": -58.49,
      "changePct": -3.93,
      "open": 1489.49,
      "high": 1493.34,
      "low": 1413.55,
      "asOf": "2026-12-18 02:48 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "collectedAt": "2026-12-18T16:48:13+09:00",
      "note": ""
    },
    {
      "id": "bnb",
      "group": "암호화폐",
      "name": "BNB",
      "unit": "달러",
      "value": 432.9,
      "change": -2.1,
      "changePct": -0.48,
      "open": 435,
      "high": 447.8,
      "low": 430.5,
      "asOf": "2026-12-18 16:48 시세 (한국 시간, 24시간 기준)",
      "source": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "ohlcSource": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "collectedAt": "2026-12-18T16:48:13+09:00",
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
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-17 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "collectedAt": "2026-12-18T16:48:13+09:00",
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
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-17 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "collectedAt": "2026-12-18T16:48:13+09:00",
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
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-17 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "collectedAt": "2026-12-18T16:48:13+09:00",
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
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-17 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "collectedAt": "2026-12-18T16:48:13+09:00",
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
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-17 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "collectedAt": "2026-12-18T16:48:13+09:00",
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
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-17 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "collectedAt": "2026-12-18T16:48:13+09:00",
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
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-17 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "collectedAt": "2026-12-18T16:48:13+09:00",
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
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-17 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "collectedAt": "2026-12-18T16:48:13+09:00",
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
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-17 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "collectedAt": "2026-12-18T16:48:13+09:00",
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
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-17 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "collectedAt": "2026-12-18T16:48:13+09:00",
      "note": "",
      "marketCap": "1.22조 달러"
    },
    {
      "id": "kr-005930",
      "group": "한국 시총 TOP 10",
      "name": "1. 삼성전자",
      "unit": "원",
      "value": 177400,
      "change": -1600,
      "changePct": -0.89,
      "open": 181600,
      "high": 182600,
      "low": 175900,
      "decimals": 0,
      "asOf": "2026-12-18 16:47 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "collectedAt": "2026-12-18T16:48:13+09:00",
      "note": "",
      "marketCap": "1,037조 1,298억원"
    },
    {
      "id": "kr-000660",
      "group": "한국 시총 TOP 10",
      "name": "2. SK하이닉스",
      "unit": "원",
      "value": 1219000,
      "change": -5000,
      "changePct": -0.41,
      "open": 1250000,
      "high": 1267000,
      "low": 1194000,
      "decimals": 0,
      "asOf": "2026-12-18 16:47 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "collectedAt": "2026-12-18T16:48:13+09:00",
      "note": "",
      "marketCap": "861조 5,881억원"
    },
    {
      "id": "kr-402340",
      "group": "한국 시총 TOP 10",
      "name": "3. SK스퀘어",
      "unit": "원",
      "value": 714000,
      "change": -8000,
      "changePct": -1.11,
      "open": 739000,
      "high": 745000,
      "low": 707000,
      "decimals": 0,
      "asOf": "2026-12-18 16:47 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "collectedAt": "2026-12-18T16:48:13+09:00",
      "note": "",
      "marketCap": "94조 1,937억원"
    },
    {
      "id": "kr-373220",
      "group": "한국 시총 TOP 10",
      "name": "4. LG에너지솔루션",
      "unit": "원",
      "value": 352000,
      "change": -6500,
      "changePct": -1.81,
      "open": 359500,
      "high": 364000,
      "low": 349500,
      "decimals": 0,
      "asOf": "2026-12-18 16:48 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "collectedAt": "2026-12-18T16:48:13+09:00",
      "note": "",
      "marketCap": "82조 3,680억원"
    },
    {
      "id": "kr-009150",
      "group": "한국 시총 TOP 10",
      "name": "5. 삼성전기",
      "unit": "원",
      "value": 975000,
      "change": -1000,
      "changePct": -0.1,
      "open": 1036000,
      "high": 1036000,
      "low": 963000,
      "decimals": 0,
      "asOf": "2026-12-18 16:47 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "collectedAt": "2026-12-18T16:48:13+09:00",
      "note": "",
      "marketCap": "72조 8,264억원"
    },
    {
      "id": "kr-207940",
      "group": "한국 시총 TOP 10",
      "name": "6. 삼성바이오로직스",
      "unit": "원",
      "value": 1374000,
      "change": -31000,
      "changePct": -2.21,
      "open": 1406000,
      "high": 1429000,
      "low": 1362000,
      "decimals": 0,
      "asOf": "2026-12-18 16:47 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "collectedAt": "2026-12-18T16:48:13+09:00",
      "note": "",
      "marketCap": "66조 7,227억원"
    },
    {
      "id": "kr-005380",
      "group": "한국 시총 TOP 10",
      "name": "7. 현대차",
      "unit": "원",
      "value": 273000,
      "change": 8000,
      "changePct": 3.02,
      "open": 270000,
      "high": 278500,
      "low": 263500,
      "decimals": 0,
      "asOf": "2026-12-18 16:47 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "collectedAt": "2026-12-18T16:48:13+09:00",
      "note": "",
      "marketCap": "55조 5,464억원"
    },
    {
      "id": "kr-032830",
      "group": "한국 시총 TOP 10",
      "name": "8. 삼성생명",
      "unit": "원",
      "value": 264000,
      "change": 2000,
      "changePct": 0.76,
      "open": 266500,
      "high": 267000,
      "low": 259500,
      "decimals": 0,
      "asOf": "2026-12-18 16:47 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "collectedAt": "2026-12-18T16:48:13+09:00",
      "note": "",
      "marketCap": "52조 8,000억원"
    },
    {
      "id": "kr-068270",
      "group": "한국 시총 TOP 10",
      "name": "9. 셀트리온",
      "unit": "원",
      "value": 211500,
      "change": -2000,
      "changePct": -0.94,
      "open": 215000,
      "high": 217000,
      "low": 207500,
      "decimals": 0,
      "asOf": "2026-12-18 16:48 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/068270"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/068270"
      },
      "collectedAt": "2026-12-18T16:48:13+09:00",
      "note": "",
      "marketCap": "49조 953억원"
    },
    {
      "id": "kr-105560",
      "group": "한국 시총 TOP 10",
      "name": "10. KB금융",
      "unit": "원",
      "value": 137700,
      "change": 400,
      "changePct": 0.29,
      "open": 139300,
      "high": 140800,
      "low": 137100,
      "decimals": 0,
      "asOf": "2026-12-18 16:47 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "collectedAt": "2026-12-18T16:48:13+09:00",
      "note": "",
      "marketCap": "48조 8,405억원"
    }
  ],
  "news": [
    {
      "title": "[마감시황] 힘빠진 반도체에 코스피 약보합...조선·건설·바이오 강세 마감",
      "press": "한국경제",
      "url": "https://news.google.com/rss/articles/CBMiWkFVX3lxTFAzZHFyRE1JQm81UnpCYlZlVEpzZ2pFVnpXd09yOURCME1zTmVucTNPLVJ3S1pxNFhQa2J0dGhpUmxUSjJrSVI0Y1VwNmlURVk5N0ZsSldMRGNpUQ?oc=5",
      "publishedAt": "2026-12-18",
      "collectedAt": "2026-12-18T16:48:13+09:00"
    },
    {
      "title": "[마감시황] 외인 매도세 지속에 코스피 소폭 하락…삼전·닉스 '숨고르기'",
      "press": "신아일보",
      "url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE1qZTV5VjJUUDZpbW44ekVLeDlhYWk3N005djZWcGloOWpWTlk0Sk1LV3Vnd1g5eVE2RGw2ZWZaeEdKenlIakxUd1U2dFlfNTUwUGtITWZ1Z1BfWmZBV0pkMzZnVGFRdnRtZ24xdkZkQlI?oc=5",
      "publishedAt": "2026-12-18",
      "collectedAt": "2026-12-18T16:48:13+09:00"
    },
    {
      "title": "[마감시황] 코스피, 외인 11거래일 연속 매도에 약보합…5150선 마감",
      "press": "한양경제",
      "url": "https://news.google.com/rss/articles/CBMickFVX3lxTE9zYTdmRHo3TnNmY2E0aWtiWnVyN3hwRXV3M3R6S01IWXFoZzZwOWRDQXQ1UFNHLWxRSXBsVVpHN3JmUkUtSGlSeWJXaXZ3WFdBVk9aNlBSSTAtYVJqb0l2WnpYVkJZZXdVck16cmZzQkVVdw?oc=5",
      "publishedAt": "2026-12-18",
      "collectedAt": "2026-12-18T16:48:13+09:00"
    },
    {
      "title": "코스피, 반도체 관망세에 5150선 약보합 마감",
      "press": "한국금융경제신문",
      "url": "https://news.google.com/rss/articles/CBMibEFVX3lxTE1VdloyZ2JLbGJ6LVdOSkQ0NkdvaG84c0gtYzI4M0JWb3I0NGROZHRZUHdoZS1JTTdWRWw1YXFVdzN6YXNKcm5RVG1uZzBTVXhFVmh3ZGhTYzg2eE5UaHJZbWlfWnpUMEF2RXZ3RtIBcEFVX3lxTE5hQ0FvLVhwUGM4MUFhM3poVVV3UVRkdzhiNXlBRGxmZzd0cUJjcUQ0Q2dCZk5IVkFWbnVLUnZJbld1cXp3S2ZaZ2h5bTJPd3ZQaEpVekV2Yld4SndhNnNqM2JjaTNwU3JNU3F4UGV2b1M?oc=5",
      "publishedAt": "2026-12-18",
      "collectedAt": "2026-12-18T16:48:13+09:00"
    },
    {
      "title": "'힘 없는' 코스피 5150선 하락 마감…美 AI주 강세에도 삼전닉스 보합[시황종합]",
      "press": "뉴스1",
      "url": "https://news.google.com/rss/articles/CBMiW0FVX3lxTE13VnNud2JXek1ZcHFuX244cGwtWlZ3cWxCWlZ5czA5cS1YZDYzU2ZqVVJQOGNrSEIxOUhJcFBvMU9yaURlb19PdHg2bDhSdzNvWlpkTThaTXdMaTg?oc=5",
      "publishedAt": "2026-12-18",
      "collectedAt": "2026-12-18T16:48:13+09:00"
    },
    {
      "title": "[마감 시황] 코스피, 마이크론 실적 경계에 '롤러코스터'…0.06% 내린 5,150.48",
      "press": "데이터투자",
      "url": "https://news.google.com/rss/articles/CBMic0FVX3lxTE0tc1hhNV9wVjF2NVpKWjRlYVBxMjlkMFhpeE1WVlcxZVhacFJlaHhWYWVzYW5HN1dhNjlUYktvbEVtYVdKRFhxUVItRXQwb3VkNTctc1RhNFZCWjh3ZGxkZ3VzZThzUmJsR3RaQUxBS1pPa2s?oc=5",
      "publishedAt": "2026-12-18",
      "collectedAt": "2026-12-18T16:48:13+09:00"
    },
    {
      "title": "원/달러 환율 6.7원 하락…1338.1원 마감",
      "press": "재경일보",
      "url": "https://news.google.com/rss/articles/CBMiS0FVX3lxTE9va1Z6VFVBVEw3dmdBc2xQVm1GdF8zUEItTjZleUZYd1ZBcjVmUVFlRDZLalZRWTBmVlhPSk4yekNSRjY1QTliV0xRMA?oc=5",
      "publishedAt": "2026-12-18",
      "collectedAt": "2026-12-18T16:48:13+09:00"
    },
    {
      "title": "(마감시황) 코스피, 외인 매도에 5,150선 약보합…반도체株 혼조",
      "press": "뉴스투데이",
      "url": "https://news.google.com/rss/articles/CBMiXkFVX3lxTE5aRUhLMENyMThjUkVjUUFiN1VsWXNIZ2pNRXFNZUNsMzl2M0hueGV5NTkzUzg1M1VLY3hRN3hiZ29XVmQxUzdUdDdsVGJQTVE1S2JBS2F5Smh4YldZaWc?oc=5",
      "publishedAt": "2026-12-18",
      "collectedAt": "2026-12-18T16:48:13+09:00"
    },
    {
      "title": "[외환-마감] 양방향 수급 소화하며 1,330원대로…6.70원↓",
      "press": "KB Think",
      "url": "https://news.google.com/rss/articles/CBMickFVX3lxTE1oQmFiOVA1VjljMjFmMWdyT05LY2NjMDdrSFJoazNaTVdyUW5jTFNQdVc3d3lhM2FxVmlXSDcxS1h5ejhiaVAyZ0xJNzZpM2M0NjZNSE82dGxXUnphQ01GYlp5bXNkNGxUcnNMMGF2endNZw?oc=5",
      "publishedAt": "2026-12-18",
      "collectedAt": "2026-12-18T16:48:13+09:00"
    },
    {
      "title": "[마감시황] 외인 6000억원 던진 코스피, 반도체 쉬고 조선·자동차 달렸다",
      "press": "뉴스핌",
      "url": "https://news.google.com/rss/articles/CBMiXEFVX3lxTE42TnN2RHpyZ0lMSjBkTUlfbzA0dEJtOG1iNnVSOW8xQ0RJNHNiYlhLb1gzVWNLdktTUmdBTnpJV3kyTmxtUDNvalkxeU5QQzB3N1FMZ0lCUXhIQ3VY?oc=5",
      "publishedAt": "2026-12-18",
      "collectedAt": "2026-12-18T16:48:13+09:00"
    },
    {
      "title": "[환율마감] 원·달러 이틀째 하락, 결제 vs 네고 팽팽",
      "press": "이투데이",
      "url": "https://news.google.com/rss/articles/CBMiVEFVX3lxTFB0M0ZYMEl3WmJMRkc1cTRxU1dlZ1FTSExPWkhKZmZZQUlWenpHZElCSUJkQ3NnbkE4RzNSMTFTTWg5RGUyWVRxRlZ0blpKSFQxTm44dw?oc=5",
      "publishedAt": "2026-12-18",
      "collectedAt": "2026-12-18T16:48:13+09:00"
    },
    {
      "title": "[마감] 코스피, 美 반도체 훈풍에도 약보합… 삼전닉스 엇갈려",
      "press": "IT조선",
      "url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE5Fd09rZ0JtazI0MFdORjBXSk9Iam9pTGw0WFNUcHVjS1RFLWdyQi1iRWJfMGExU2VsZmdMUkhZZFVFX2I3T2FCUWFtbTIzUXFWdHNKNjRoWVcyOWpndHdqSFA2TnBFNVQ5SXlkRzYwRWbSAXRBVV95cUxQX0F2Ui0zNU9fNG1IMFRDZlNYR3BYc0xMR1o5TXJpWklhdmdvd202UmoxZE1FQTFjWDFFcEFsMUZGVVBZRnZqZUdpS2FTVF8teGJjd2VTRVR4blNjcXliY3NYY2xncTgxOVFDcTY5R1JxOUgyYQ?oc=5",
      "publishedAt": "2026-12-18",
      "collectedAt": "2026-12-18T16:48:13+09:00"
    },
    {
      "title": "Stocks surge, Nasdaq leaps more than 4% as tech powers rally",
      "press": "Reuters",
      "url": "https://news.google.com/rss/articles/CBMiqwFBVV95cUxQRTg2ZmNGOVJIOHk1N1VlZ19kc0FnX2N4d0ozU0JQMUY1eHA3TDgwa2hTRjhLeDA1NE1lcXVaZmp4MGV5Tm5Ya0NoU0dsd3ZOSHZxNFZ6S1Vpc25oeEx3Qm05Z3FWWi0xYUR3Q0F3UU56OFY2azY0WFg1dlBaMHhnZExFSHZYVENMc204YnNLYnBaVHJUdTNSUWdBaW1hd3pibHFwTVYyWVNyTWs?oc=5",
      "publishedAt": "2026-12-18",
      "collectedAt": "2026-12-18T16:48:13+09:00"
    },
    {
      "title": "Opendoor’s CEO Is Buying the Stock at 88 Cents",
      "press": "24/7 Wall St.",
      "url": "https://news.google.com/rss/articles/CBMikwFBVV95cUxOUi05d2s1dm1Kc25LdE51c1JXa0V1V2l1Y19MZjJXZHlHeGtDYzBoWEZOMjM1Zk1sQ0I3QXhaWklyNzd6TEJVWVJnQVpnM1pIZWhiYkRQNEh2em5uc1BpeV9pNnY4ZERuTUxyQ3dqRW1jWVhSZ3hibGdlckhnTlZteExSZDI1eTc0QWROYUFSdHdIMXc?oc=5",
      "publishedAt": "2026-12-18",
      "collectedAt": "2026-12-18T16:48:13+09:00"
    },
    {
      "title": "THE CLOSING BELL: Wall Street rallies to its best day in weeks as AI chip stocks lead the way",
      "press": "WPTF",
      "url": "https://news.google.com/rss/articles/CBMiwwFBVV95cUxQc2JpVUhJenVNVGZVM0JaSHoxOWhyeFJvRXAtajJ6c1M2QlNySzl3cjQzZ2oxRjRTX1VMaTdlVjRnak9qLTVtRVd2TEFJX3FPY29vbnpGRmZOYXJxWlFUNE1JZ2ozQlNQRmZIaXd6S3F0SjFjbHBBbFQ3cWRiQ2JqV3N6c2RQQW15RWJMcmtGY1N4WmN5S3dSTkUwekhqRFpDbEVmWHhzY1k3VG1iTDNidlJneVhmMzJFMlNyRERrSzNRd0E?oc=5",
      "publishedAt": "2026-12-17",
      "collectedAt": "2026-12-18T16:48:13+09:00"
    }
  ]
};
