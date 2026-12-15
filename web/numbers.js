// 시황 현황판 숫자 파일 (GitHub Actions가 5분마다 자동 생성)
// - 시세: CNBC 시세 데이터(지연 시세일 수 있음), 뉴스: Google 뉴스 RSS
// - 가져오지 못한 지표는 이전 값을 그대로 두며, 그 값의 asOf·collectedAt이 함께 남는다.
window.MARKET_DATA = {
  "generatedAt": "2026-12-16T01:32:45+09:00",
  "metrics": [
    {
      "id": "kospi",
      "group": "주식",
      "name": "코스피",
      "unit": "pt",
      "value": 5010.04,
      "change": -121.2,
      "changePct": -2.36,
      "open": 5105.12,
      "high": 5105.4,
      "low": 4899.99,
      "asOf": "2026-12-15 종가 (한국 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "collectedAt": "2026-12-16T01:32:45+09:00",
      "note": ""
    },
    {
      "id": "kosdaq",
      "group": "주식",
      "name": "코스닥",
      "unit": "pt",
      "value": 740.52,
      "change": 6.35,
      "changePct": 0.86,
      "open": 735.38,
      "high": 740.66,
      "low": 715.98,
      "asOf": "2026-12-15 종가 (한국 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "collectedAt": "2026-12-16T01:32:45+09:00",
      "note": ""
    },
    {
      "id": "sp500",
      "group": "주식",
      "name": "S&P 500",
      "unit": "pt",
      "value": 6968.6,
      "change": -15.98,
      "changePct": -0.23,
      "open": 7019.08,
      "high": 7025.14,
      "low": 6941.92,
      "asOf": "2026-12-15 11:32 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "collectedAt": "2026-12-16T01:32:45+09:00",
      "note": ""
    },
    {
      "id": "nasdaq",
      "group": "주식",
      "name": "나스닥 종합",
      "unit": "pt",
      "value": 23400.49,
      "change": 91.74,
      "changePct": 0.39,
      "open": 23525.23,
      "high": 23543.52,
      "low": 23268.41,
      "asOf": "2026-12-15 11:32 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "collectedAt": "2026-12-16T01:32:45+09:00",
      "note": ""
    },
    {
      "id": "dow",
      "group": "주식",
      "name": "다우 존스",
      "unit": "pt",
      "value": 48103.49,
      "change": -396.06,
      "changePct": -0.82,
      "open": 48584.2,
      "high": 48714.05,
      "low": 47991.86,
      "asOf": "2026-12-15 11:32 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "collectedAt": "2026-12-16T01:32:45+09:00",
      "note": ""
    },
    {
      "id": "ndx",
      "group": "주식",
      "name": "나스닥 100",
      "unit": "pt",
      "value": 26073.81,
      "change": 122.18,
      "changePct": 0.47,
      "open": 26196.82,
      "high": 26245.02,
      "low": 25902.18,
      "asOf": "2026-12-15 11:32 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "collectedAt": "2026-12-16T01:32:45+09:00",
      "note": ""
    },
    {
      "id": "usdkrw",
      "group": "환율",
      "name": "원/달러 (USD)",
      "unit": "원",
      "value": 1340.54,
      "change": 16.32,
      "changePct": 1.23,
      "open": 1324.53,
      "high": 1345.01,
      "low": 1323.31,
      "asOf": "2026-12-15 11:32 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "collectedAt": "2026-12-16T01:32:45+09:00",
      "note": ""
    },
    {
      "id": "jpykrw",
      "group": "환율",
      "name": "원/엔 (100엔)",
      "unit": "원",
      "value": 827.6,
      "change": 9.47,
      "changePct": 1.16,
      "open": 818.13,
      "high": 830.82,
      "low": 817.67,
      "asOf": "2026-12-15 11:32 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "collectedAt": "2026-12-16T01:32:45+09:00",
      "note": ""
    },
    {
      "id": "eurkrw",
      "group": "환율",
      "name": "원/유로 (EUR)",
      "unit": "원",
      "value": 1441.75,
      "change": 19.41,
      "changePct": 1.36,
      "open": 1422.34,
      "high": 1443.06,
      "low": 1421.76,
      "asOf": "2026-12-15 11:32 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "collectedAt": "2026-12-16T01:32:45+09:00",
      "note": ""
    },
    {
      "id": "us10y",
      "group": "채권금리",
      "name": "미국 국채 10년",
      "unit": "%",
      "value": 4.859,
      "change": "확인 필요",
      "changePct": "확인 필요",
      "open": 4.845,
      "high": 4.879,
      "low": 4.837,
      "asOf": "2026-12-15 11:32 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "collectedAt": "2026-12-16T01:32:45+09:00",
      "note": "금리는 등락률 미사용"
    },
    {
      "id": "kr3y",
      "group": "채권금리",
      "name": "한국 국고채 3년",
      "unit": "%",
      "value": 3.515,
      "change": -0.042,
      "changePct": "확인 필요",
      "open": 3.546,
      "high": 3.58,
      "low": 3.515,
      "asOf": "2026-12-15 16:19 시세 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "collectedAt": "2026-12-16T01:32:45+09:00",
      "note": "금리는 등락률 미사용"
    },
    {
      "id": "krcorp3y",
      "group": "채권금리",
      "name": "한국 회사채 3년 (AA-)",
      "unit": "%",
      "value": 4.218,
      "change": -0.031,
      "changePct": "확인 필요",
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-15 일별 금리 (한국은행)",
      "source": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "ohlcSource": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "collectedAt": "2026-12-16T01:32:45+09:00",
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
      "asOf": "2026-12-13 일별 금리 (한국은행)",
      "source": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "ohlcSource": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "collectedAt": "2026-12-16T01:32:45+09:00",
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
      "collectedAt": "2026-12-16T01:32:45+09:00",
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
      "value": 3723.1,
      "change": 33.5,
      "changePct": 0.91,
      "open": 3686.1,
      "high": 3734.5,
      "low": 3673.3,
      "asOf": "2026-12-15 11:22 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "collectedAt": "2026-12-16T01:32:45+09:00",
      "note": ""
    },
    {
      "id": "silver",
      "group": "원자재",
      "name": "은",
      "unit": "달러/oz",
      "value": 43.26,
      "change": 1.14,
      "changePct": 2.7,
      "open": 42.03,
      "high": 43.49,
      "low": 41.9,
      "asOf": "2026-12-15 11:22 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "collectedAt": "2026-12-16T01:32:45+09:00",
      "note": ""
    },
    {
      "id": "wti",
      "group": "원자재",
      "name": "WTI 유가",
      "unit": "달러/배럴",
      "value": 75.76,
      "change": -1.76,
      "changePct": -2.27,
      "open": 77.4,
      "high": 78.05,
      "low": 75.72,
      "asOf": "2026-12-15 11:22 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "collectedAt": "2026-12-16T01:32:45+09:00",
      "note": ""
    },
    {
      "id": "btc",
      "group": "암호화폐",
      "name": "비트코인",
      "unit": "달러",
      "value": 44771.5,
      "change": -1726.25,
      "changePct": -3.71,
      "open": 46476.75,
      "high": 46500,
      "low": 43641.75,
      "asOf": "2026-12-15 11:32 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "collectedAt": "2026-12-16T01:32:45+09:00",
      "note": ""
    },
    {
      "id": "eth",
      "group": "암호화폐",
      "name": "이더리움",
      "unit": "달러",
      "value": 1381.27,
      "change": -50.85,
      "changePct": -3.55,
      "open": 1431.14,
      "high": 1431.14,
      "low": 1350.84,
      "asOf": "2026-12-15 11:32 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "collectedAt": "2026-12-16T01:32:45+09:00",
      "note": ""
    },
    {
      "id": "bnb",
      "group": "암호화폐",
      "name": "BNB",
      "unit": "달러",
      "value": 430.63,
      "change": -15.35,
      "changePct": -3.44,
      "open": 445.98,
      "high": 446.07,
      "low": 417.57,
      "asOf": "2026-12-16 01:32 시세 (한국 시간, 24시간 기준)",
      "source": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "ohlcSource": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "collectedAt": "2026-12-16T01:32:45+09:00",
      "note": "USDT 기준 시세"
    },
    {
      "id": "us-aapl",
      "group": "미국 시총 TOP 10",
      "name": "1. 애플 · AAPL",
      "unit": "달러",
      "value": 331.28,
      "change": -1.4,
      "changePct": -0.42,
      "open": 332.21,
      "high": 333.38,
      "low": 328.49,
      "asOf": "2026-12-15 11:32 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "collectedAt": "2026-12-16T01:32:45+09:00",
      "note": "",
      "marketCap": "4.81조 달러"
    },
    {
      "id": "us-googl",
      "group": "미국 시총 TOP 10",
      "name": "2. 알파벳 · GOOGL",
      "unit": "달러",
      "value": 266.57,
      "change": -0.02,
      "changePct": -0.01,
      "open": 268.84,
      "high": 270.32,
      "low": 265.14,
      "asOf": "2026-12-15 11:32 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "collectedAt": "2026-12-16T01:32:45+09:00",
      "note": "",
      "marketCap": "3.20조 달러"
    },
    {
      "id": "us-msft",
      "group": "미국 시총 TOP 10",
      "name": "3. 마이크로소프트 · MSFT",
      "unit": "달러",
      "value": 427.28,
      "change": -0.91,
      "changePct": -0.21,
      "open": 434.05,
      "high": 436.3,
      "low": 427.12,
      "asOf": "2026-12-15 11:32 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "collectedAt": "2026-12-16T01:32:45+09:00",
      "note": "",
      "marketCap": "3.17조 달러"
    },
    {
      "id": "us-nvda",
      "group": "미국 시총 TOP 10",
      "name": "4. 엔비디아 · NVDA",
      "unit": "달러",
      "value": 121.45,
      "change": -2.17,
      "changePct": -1.76,
      "open": 123.14,
      "high": 123.57,
      "low": 119.76,
      "asOf": "2026-12-15 11:32 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "collectedAt": "2026-12-16T01:32:45+09:00",
      "note": "",
      "marketCap": "2.92조 달러"
    },
    {
      "id": "us-amzn",
      "group": "미국 시총 TOP 10",
      "name": "5. 아마존 · AMZN",
      "unit": "달러",
      "value": 254.94,
      "change": 1.66,
      "changePct": 0.66,
      "open": 257.91,
      "high": 259.52,
      "low": 253.53,
      "asOf": "2026-12-15 11:32 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "collectedAt": "2026-12-16T01:32:45+09:00",
      "note": "",
      "marketCap": "2.76조 달러"
    },
    {
      "id": "us-meta",
      "group": "미국 시총 TOP 10",
      "name": "6. 메타 · META",
      "unit": "달러",
      "value": 673.15,
      "change": 14.01,
      "changePct": 2.13,
      "open": 674.65,
      "high": 678.41,
      "low": 664.64,
      "asOf": "2026-12-15 11:32 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "collectedAt": "2026-12-16T01:32:45+09:00",
      "note": "",
      "marketCap": "1.75조 달러"
    },
    {
      "id": "us-avgo",
      "group": "미국 시총 TOP 10",
      "name": "7. 브로드컴 · AVGO",
      "unit": "달러",
      "value": 354.21,
      "change": 6.09,
      "changePct": 1.75,
      "open": 352.44,
      "high": 359.22,
      "low": 350.05,
      "asOf": "2026-12-15 11:32 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "collectedAt": "2026-12-16T01:32:45+09:00",
      "note": "",
      "marketCap": "1.69조 달러"
    },
    {
      "id": "us-tsla",
      "group": "미국 시총 TOP 10",
      "name": "8. 테슬라 · TSLA",
      "unit": "달러",
      "value": 369.13,
      "change": 6.56,
      "changePct": 1.81,
      "open": 375.69,
      "high": 379.02,
      "low": 367.17,
      "asOf": "2026-12-15 11:32 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "collectedAt": "2026-12-16T01:32:45+09:00",
      "note": "",
      "marketCap": "1.46조 달러"
    },
    {
      "id": "us-lly",
      "group": "미국 시총 TOP 10",
      "name": "9. 일라이 릴리 · LLY",
      "unit": "달러",
      "value": 1355.86,
      "change": -7.49,
      "changePct": -0.55,
      "open": 1366.59,
      "high": 1371,
      "low": 1347.54,
      "asOf": "2026-12-15 11:32 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "collectedAt": "2026-12-16T01:32:45+09:00",
      "note": "",
      "marketCap": "1.28조 달러"
    },
    {
      "id": "us-brkb",
      "group": "미국 시총 TOP 10",
      "name": "10. 버크셔 해서웨이 · BRK.B",
      "unit": "달러",
      "value": 554.44,
      "change": -6.94,
      "changePct": -1.24,
      "open": 561.39,
      "high": 562.02,
      "low": 553.13,
      "asOf": "2026-12-15 11:32 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "collectedAt": "2026-12-16T01:32:45+09:00",
      "note": "",
      "marketCap": "1.20조 달러"
    },
    {
      "id": "kr-005930",
      "group": "한국 시총 TOP 10",
      "name": "1. 삼성전자",
      "unit": "원",
      "value": 172000,
      "change": -3500,
      "changePct": -1.99,
      "open": 175500,
      "high": 176400,
      "low": 169400,
      "decimals": 0,
      "asOf": "2026-12-15 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "collectedAt": "2026-12-16T01:32:45+09:00",
      "note": "",
      "marketCap": "1,005조 5,599억원"
    },
    {
      "id": "kr-000660",
      "group": "한국 시총 TOP 10",
      "name": "2. SK하이닉스",
      "unit": "원",
      "value": 1150000,
      "change": -41000,
      "changePct": -3.44,
      "open": 1191000,
      "high": 1192000,
      "low": 1115000,
      "decimals": 0,
      "asOf": "2026-12-15 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "collectedAt": "2026-12-16T01:32:45+09:00",
      "note": "",
      "marketCap": "812조 8,190억원"
    },
    {
      "id": "kr-402340",
      "group": "한국 시총 TOP 10",
      "name": "3. SK스퀘어",
      "unit": "원",
      "value": 673000,
      "change": -14000,
      "changePct": -2.04,
      "open": 682000,
      "high": 692000,
      "low": 648000,
      "decimals": 0,
      "asOf": "2026-12-15 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "collectedAt": "2026-12-16T01:32:45+09:00",
      "note": "",
      "marketCap": "88조 7,849억원"
    },
    {
      "id": "kr-373220",
      "group": "한국 시총 TOP 10",
      "name": "4. LG에너지솔루션",
      "unit": "원",
      "value": 346500,
      "change": 500,
      "changePct": 0.14,
      "open": 340500,
      "high": 349000,
      "low": 340000,
      "decimals": 0,
      "asOf": "2026-12-15 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "collectedAt": "2026-12-16T01:32:45+09:00",
      "note": "",
      "marketCap": "81조 810억원"
    },
    {
      "id": "kr-207940",
      "group": "한국 시총 TOP 10",
      "name": "5. 삼성바이오로직스",
      "unit": "원",
      "value": 1425000,
      "change": -95000,
      "changePct": -6.25,
      "open": 1525000,
      "high": 1525000,
      "low": 1390000,
      "decimals": 0,
      "asOf": "2026-12-15 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "collectedAt": "2026-12-16T01:32:45+09:00",
      "note": "",
      "marketCap": "69조 1,994억원"
    },
    {
      "id": "kr-009150",
      "group": "한국 시총 TOP 10",
      "name": "6. 삼성전기",
      "unit": "원",
      "value": 907000,
      "change": -7000,
      "changePct": -0.77,
      "open": 914000,
      "high": 925000,
      "low": 873000,
      "decimals": 0,
      "asOf": "2026-12-15 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "collectedAt": "2026-12-16T01:32:45+09:00",
      "note": "",
      "marketCap": "67조 7,472억원"
    },
    {
      "id": "kr-005380",
      "group": "한국 시총 TOP 10",
      "name": "7. 현대차",
      "unit": "원",
      "value": 268500,
      "change": -2500,
      "changePct": -0.92,
      "open": 271000,
      "high": 271000,
      "low": 263500,
      "decimals": 0,
      "asOf": "2026-12-15 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "collectedAt": "2026-12-16T01:32:45+09:00",
      "note": "",
      "marketCap": "54조 6,308억원"
    },
    {
      "id": "kr-068270",
      "group": "한국 시총 TOP 10",
      "name": "8. 셀트리온",
      "unit": "원",
      "value": 214500,
      "change": -12000,
      "changePct": -5.3,
      "open": 228000,
      "high": 229000,
      "low": 210500,
      "decimals": 0,
      "asOf": "2026-12-15 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/068270"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/068270"
      },
      "collectedAt": "2026-12-16T01:32:45+09:00",
      "note": "",
      "marketCap": "49조 7,917억원"
    },
    {
      "id": "kr-032830",
      "group": "한국 시총 TOP 10",
      "name": "9. 삼성생명",
      "unit": "원",
      "value": 243500,
      "change": -13500,
      "changePct": -5.25,
      "open": 255500,
      "high": 255500,
      "low": 237500,
      "decimals": 0,
      "asOf": "2026-12-15 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "collectedAt": "2026-12-16T01:32:45+09:00",
      "note": "",
      "marketCap": "48조 7,000억원"
    },
    {
      "id": "kr-105560",
      "group": "한국 시총 TOP 10",
      "name": "10. KB금융",
      "unit": "원",
      "value": 134300,
      "change": -10000,
      "changePct": -6.93,
      "open": 146700,
      "high": 146700,
      "low": 131100,
      "decimals": 0,
      "asOf": "2026-12-15 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "collectedAt": "2026-12-16T01:32:45+09:00",
      "note": "",
      "marketCap": "47조 6,346억원"
    }
  ],
  "news": [
    {
      "title": "코스피, 2.4% 내려 5,010 마감…5000선 턱걸이",
      "press": "이슈밸리",
      "url": "https://news.google.com/rss/articles/CBMibkFVX3lxTE00NHhtS1lyNjBQdmlGUzlka1hjRmNpem56T2lNbFVwY0hEemhKWWJUUU1ESVlQZ3UzY0ktcUJZcjNYMXAxSXRXdzU1SDkzSC1CeDFJMTVZQS1NN1V0Nk5yakI4elVSYjZDMVVKNzB3?oc=5",
      "publishedAt": "2026-12-15",
      "collectedAt": "2026-12-16T01:32:45+09:00"
    },
    {
      "title": "[마감시황] 코스피 2.36% 급락, 5010.04 마감…간신히 5000선 사수",
      "press": "폴리뉴스 Polinews",
      "url": "https://news.google.com/rss/articles/CBMibkFVX3lxTE03ZjZ3bVZiOXI1ODFXelJlbXNNYTFBSTQyWjFvak1aNDlSUlRmSnFtSUlQWURXUWdfR0NvSzBPemx2X0psNG1UZllyd2hOTFB4NDRqOEJIMHlMa3Ywb2hySmlkdW15N1NhMEFKYlN3?oc=5",
      "publishedAt": "2026-12-15",
      "collectedAt": "2026-12-16T01:32:45+09:00"
    },
    {
      "title": "[마감시황] 코스피, 외국인 매도에 2.36% 하락...코스닥은 0.86% 상승",
      "press": "한양경제",
      "url": "https://news.google.com/rss/articles/CBMickFVX3lxTE50MlZZQkxDMkFrQ2lCc2E5T1MzbDczdm9iU3hGaS1PemRtejlaWnphLUcyUmIwWWlDM1BkaENzcmNxNktKcjVVLWkzWGtRc1NxZi1rX1NlZGFBZkN4Um41cWdBUUJZU2pOUXdvMUh2N2FHQQ?oc=5",
      "publishedAt": "2026-12-15",
      "collectedAt": "2026-12-16T01:32:45+09:00"
    },
    {
      "title": "[마감시황] 외국인 8거래일째 매도…코스피 5010선 마감",
      "press": "자본시장뉴스",
      "url": "https://news.google.com/rss/articles/CBMiaEFVX3lxTE9Db3hsUWVoSnU3NEN0MktzMk5vQm9FMUZzX1pLUzNyTHBBOHU1OFplVTBoakJQZHV3RjdLX0ZERGdVaUU3ZVB3d1NzQ05ubHdYdWpZcmIyU2habkF3SkcwdVI4YTR3a3Ux?oc=5",
      "publishedAt": "2026-12-15",
      "collectedAt": "2026-12-16T01:32:45+09:00"
    },
    {
      "title": "원·달러 환율 1344.4원 마감…외국인 주식 매도 영향",
      "press": "이데일리",
      "url": "https://news.google.com/rss/articles/CBMigAFBVV95cUxNZzFLVGN6UG9BeFg5NkVmaEJyeGZrbXZRUWNrNjJDLU1tb0hPQXNzMDJCbkU2cm9qcnJ1MGh2M2lWbEd2VW1lQWhZUTlVX25XSW95UFZaRk5NYS13X09rR1JvMDUtdlVTN05wS3UxcWRUT1FFcHFsaHZjdy1OWHhNOA?oc=5",
      "publishedAt": "2026-12-15",
      "collectedAt": "2026-12-16T01:32:45+09:00"
    },
    {
      "title": "현지시간 14일 뉴욕증시 3대지수 일제히 하락 마감 [투자 노하우]",
      "press": "SBS Biz",
      "url": "https://news.google.com/rss/articles/CBMiU0FVX3lxTE5CbTJmQ2dNOXhCRVFPb3htcVY4SlVDWWV3bjVCRDlLRkRwUFpHUVNqeTdhbzQxSzJ5MmozUk1qQW9pVDk0OE1zMDhpekRDa3ZUVUIw0gFYQVVfeXFMTXY4TzNGY0lqT3hSa0JuMmtaeE1HaG1NQUJ4dGZmbkUweno2Mm5hZW5CQXhxejIxd1dJRXRsaDN2b3FPYk9iRVY0R214blN5NmdfenNXRWkzTg?oc=5",
      "publishedAt": "2026-12-15",
      "collectedAt": "2026-12-16T01:32:45+09:00"
    },
    {
      "title": "원·달러 환율 22.1원 올라…11거래일 만에 장중 1340원대",
      "press": "강원도민일보",
      "url": "https://news.google.com/rss/articles/CBMiaEFVX3lxTE9ERzEwU2FJVEg1QlFkZWNvRDM1SEJOUTZOTmhxWWxtblNhLS1aNmw0eS1XOTJDR3ZqcTljSjRxcFhHTzRBX2NBaFBPRmh2WTVTdGI0aUlvNXZVaHplTjY1QnlEVDJiN0I5?oc=5",
      "publishedAt": "2026-12-15",
      "collectedAt": "2026-12-16T01:32:45+09:00"
    },
    {
      "title": "[마감시황]코스피, 장중 4%대 급락 뒤 낙폭 줄여 2.36% 하락…5,010.04 마감",
      "press": "남도일보",
      "url": "https://news.google.com/rss/articles/CBMibEFVX3lxTFBpTjVuVEdKamFnMDBsWG1qZTVyUmN4MzlQc0RhcVFsTm5JY0xhbTB5eVpDSlMxT1ZpZDZhR0hGWEVDNlZLbi1OczNKZHJpS1lTWGh0LUhkVEFwU1BfWnAzd1V1TUhTRC03eFdfNtIBcEFVX3lxTE9DTkh5N3FGcEhOVEQ5VGZUTy1EX2RCZm9Ra0xla1hxd0JXNFp4SmF5ZHBWUjA5WktRT0FpR2pDTGZET1ZOck9ReThNSjBsYzBveEFhbGZFaTlvcHdZa2owMXJGVkxZQXBLc1hDRXJpakQ?oc=5",
      "publishedAt": "2026-12-15",
      "collectedAt": "2026-12-16T01:32:45+09:00"
    },
    {
      "title": "[외환+] 강달러에 악재 겹겹, 원화 '휘청'···환율, 22.1원 급등",
      "press": "서울파이낸스",
      "url": "https://news.google.com/rss/articles/CBMiakFVX3lxTE8wNWo5ZmRsR3dIREpHWnBMeURlR2lfT2FsRmM4dXduZTh4MmpGRmVBdXlyYzZKNkhTMzlHMlA0M3J1VU5mY3VTTGZoek1vQ1FrZDhmc0RacFhhUmhrcWlKWjMzdlVtQ1ZySXc?oc=5",
      "publishedAt": "2026-12-15",
      "collectedAt": "2026-12-16T01:32:45+09:00"
    },
    {
      "title": "[마감시황]코스피 2.36% 급락해 5010.04 마감…장중 4899.99까지 밀려",
      "press": "서울신문",
      "url": "https://news.google.com/rss/articles/CBMifkFVX3lxTFBpRkplX3RrQnROYjlFQmVRRnhjTEwteS00Mm9NMGdLeWdIVHJVMFVmV0NaWTN2eGNUd19DNldCSTlYTU41dDhaYWpYdmM2MjFhRjEtUXBGZy1STTdheTExSmlpU0VlT2xhaVVmNjZQQ3haWkFRelM1cmxUUHZEZw?oc=5",
      "publishedAt": "2026-12-15",
      "collectedAt": "2026-12-16T01:32:45+09:00"
    },
    {
      "title": "환율 하루새 22원 급등…1344원 마감",
      "press": "아시아타임즈",
      "url": "https://news.google.com/rss/articles/CBMiXkFVX3lxTE5KdkFfci1oc2ZpX2lhbHZVRWxlUE9NaWN0REc1VFRDeXdDblFIMUNMQ3BwSUtnWVctVHE0NEhwYzF3WE0tVWU2bTFFX2RJV3NVcHBGX0xVN29wLXZKN1E?oc=5",
      "publishedAt": "2026-12-15",
      "collectedAt": "2026-12-16T01:32:45+09:00"
    },
    {
      "title": "[마감시황] 환율 1344원·외국인 8일 연속 매도… 코스피 5000선 위태",
      "press": "중앙이코노미뉴스",
      "url": "https://news.google.com/rss/articles/CBMickFVX3lxTE9GeXcxZ3F1Ym56M2wxNF9YWDBrbWNPd3hLUERsMVAwWXltb2cwNEswTC04TFVnaENKTDFFWFBOeXFGVUJ3TkRKSHctMXFRZ0s1YTE1dHBFOGVxUE1WTU9jM0dSdEQ5aDA0OUk2Q2hfbDR3dw?oc=5",
      "publishedAt": "2026-12-15",
      "collectedAt": "2026-12-16T01:32:45+09:00"
    },
    {
      "title": "Wall Street Is Comparing Nvidia to Cisco, but What Does Its Own History Tells Us?",
      "press": "24/7 Wall St.",
      "url": "https://news.google.com/rss/articles/CBMiwAFBVV95cUxNdjdMWTJDdVEzQkwwSWtuSDU0U2ZHdHd0aEVhdTh5R1ExYlF2T3NfTlRSdlhEcU1WeHp0bUJfTTZnaEllaURyYWVFTnJsRFF1LWFkRmNQYnJ2VERUbTFXX01maHpBZ0xYZlVKbkJIZFB3NlNoRDAya0ZZYWVXNjFXZGdhbmx6VUhlLVlyZnJOS0k2bnRjWU5PdS1ueHB1UFRZSjVOUktpUmtNOVRyeDZfZmptMG95S3VnNjJwQ2twSy0?oc=5",
      "publishedAt": "2026-12-15",
      "collectedAt": "2026-12-16T01:32:45+09:00"
    },
    {
      "title": "Wall Street indexes fall 1% as AI concerns persist",
      "press": "Reuters",
      "url": "https://news.google.com/rss/articles/CBMinwFBVV95cUxQQW1jTUFXdkxfTFRHUm4zR3B0SU1rQ2FyQnBBMmI3ZmRmUFBYSnhrZ1ZHSTQwR1Eyc3hlTXdQRVlxMjdyMHU1VmY5TmswZy1mRHdNMTZpWExpNW5BeGtERHpXWldxQ2UyTUZjZ1dHWUx5Nm50QmFjSEdiUW90X3JXbGtBT1hOZHg5d3dnVmxMUEhjV1VOMVhCR0NsaW5kOUU?oc=5",
      "publishedAt": "2026-12-15",
      "collectedAt": "2026-12-16T01:32:45+09:00"
    },
    {
      "title": "US stocks finish lower as early rally fizzles amid angst over AI, Fed",
      "press": "Yahoo Finance UK",
      "url": "https://news.google.com/rss/articles/CBMihAFBVV95cUxNaGNIbGhBRmRyWkYzT054RjREQUdySk5RTTdYckF5TWNEbnBVRV9jUnVnVXNlWjJhWFdFV3R1VmEybFdPdUJwNlJGR25TWV9YU0Q4cl93Rnl6em5NNUpKVkJjLWZKMXpsMDVwZ09ZSEpEUDBJTWd2ZmZVWU1la0hMbE0zNjY?oc=5",
      "publishedAt": "2026-12-15",
      "collectedAt": "2026-12-16T01:32:45+09:00"
    }
  ]
};
