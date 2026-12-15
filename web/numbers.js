// 시황 현황판 숫자 파일 (GitHub Actions가 5분마다 자동 생성)
// - 시세: CNBC 시세 데이터(지연 시세일 수 있음), 뉴스: Google 뉴스 RSS
// - 가져오지 못한 지표는 이전 값을 그대로 두며, 그 값의 asOf·collectedAt이 함께 남는다.
window.MARKET_DATA = {
  "generatedAt": "2026-12-15T17:47:41+09:00",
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
      "collectedAt": "2026-12-15T17:47:41+09:00",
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
      "collectedAt": "2026-12-15T17:47:41+09:00",
      "note": ""
    },
    {
      "id": "sp500",
      "group": "주식",
      "name": "S&P 500",
      "unit": "pt",
      "value": 6984.58,
      "change": -81.59,
      "changePct": -1.15,
      "open": 7081.46,
      "high": 7126.6,
      "low": 6983.69,
      "asOf": "2026-12-14 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "collectedAt": "2026-12-15T17:47:41+09:00",
      "note": ""
    },
    {
      "id": "nasdaq",
      "group": "주식",
      "name": "나스닥 종합",
      "unit": "pt",
      "value": 23308.75,
      "change": -279.21,
      "changePct": -1.18,
      "open": 23623.2,
      "high": 23914.22,
      "low": 23305.5,
      "asOf": "2026-12-14 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "collectedAt": "2026-12-15T17:47:41+09:00",
      "note": ""
    },
    {
      "id": "dow",
      "group": "주식",
      "name": "다우 존스",
      "unit": "pt",
      "value": 48499.55,
      "change": -494.33,
      "changePct": -1.01,
      "open": 49018.96,
      "high": 49144.18,
      "low": 48495.06,
      "asOf": "2026-12-14 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "collectedAt": "2026-12-15T17:47:41+09:00",
      "note": ""
    },
    {
      "id": "ndx",
      "group": "주식",
      "name": "나스닥 100",
      "unit": "pt",
      "value": 25951.63,
      "change": -361.22,
      "changePct": -1.37,
      "open": 26348.99,
      "high": 26700.72,
      "low": 25947.61,
      "asOf": "2026-12-14 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "collectedAt": "2026-12-15T17:47:41+09:00",
      "note": ""
    },
    {
      "id": "usdkrw",
      "group": "환율",
      "name": "원/달러 (USD)",
      "unit": "원",
      "value": 1338.1,
      "change": 13.88,
      "changePct": 1.05,
      "open": 1324.53,
      "high": 1345.01,
      "low": 1323.31,
      "asOf": "2026-12-15 03:47 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "collectedAt": "2026-12-15T17:47:41+09:00",
      "note": ""
    },
    {
      "id": "jpykrw",
      "group": "환율",
      "name": "원/엔 (100엔)",
      "unit": "원",
      "value": 826.86,
      "change": 8.73,
      "changePct": 1.07,
      "open": 818.13,
      "high": 830.82,
      "low": 817.67,
      "asOf": "2026-12-15 03:47 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "collectedAt": "2026-12-15T17:47:41+09:00",
      "note": ""
    },
    {
      "id": "eurkrw",
      "group": "환율",
      "name": "원/유로 (EUR)",
      "unit": "원",
      "value": 1437.39,
      "change": 15.05,
      "changePct": 1.06,
      "open": 1422.34,
      "high": 1443.06,
      "low": 1421.76,
      "asOf": "2026-12-15 03:47 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "collectedAt": "2026-12-15T17:47:41+09:00",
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
      "high": 4.871,
      "low": 4.837,
      "asOf": "2026-12-15 03:47 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "collectedAt": "2026-12-15T17:47:41+09:00",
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
      "collectedAt": "2026-12-15T17:47:41+09:00",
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
      "collectedAt": "2026-12-15T17:47:41+09:00",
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
      "collectedAt": "2026-12-15T17:47:41+09:00",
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
      "collectedAt": "2026-12-15T17:47:41+09:00",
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
      "value": 3726.4,
      "change": 36.8,
      "changePct": 1,
      "open": 3686.1,
      "high": 3733.4,
      "low": 3673.3,
      "asOf": "2026-12-15 03:37 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "collectedAt": "2026-12-15T17:47:41+09:00",
      "note": ""
    },
    {
      "id": "silver",
      "group": "원자재",
      "name": "은",
      "unit": "달러/oz",
      "value": 42.96,
      "change": 0.84,
      "changePct": 2,
      "open": 42.03,
      "high": 43.09,
      "low": 41.9,
      "asOf": "2026-12-15 03:36 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "collectedAt": "2026-12-15T17:47:41+09:00",
      "note": ""
    },
    {
      "id": "wti",
      "group": "원자재",
      "name": "WTI 유가",
      "unit": "달러/배럴",
      "value": 77.28,
      "change": -0.24,
      "changePct": -0.31,
      "open": 77.4,
      "high": 78.05,
      "low": 76.91,
      "asOf": "2026-12-15 03:37 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "collectedAt": "2026-12-15T17:47:41+09:00",
      "note": ""
    },
    {
      "id": "btc",
      "group": "암호화폐",
      "name": "비트코인",
      "unit": "달러",
      "value": 44613.5,
      "change": -1884.25,
      "changePct": -4.05,
      "open": 46476.75,
      "high": 46500,
      "low": 43641.75,
      "asOf": "2026-12-15 03:47 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "collectedAt": "2026-12-15T17:47:41+09:00",
      "note": ""
    },
    {
      "id": "eth",
      "group": "암호화폐",
      "name": "이더리움",
      "unit": "달러",
      "value": 1369.49,
      "change": -62.63,
      "changePct": -4.37,
      "open": 1431.14,
      "high": 1431.14,
      "low": 1350.84,
      "asOf": "2026-12-15 03:47 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "collectedAt": "2026-12-15T17:47:41+09:00",
      "note": ""
    },
    {
      "id": "bnb",
      "group": "암호화폐",
      "name": "BNB",
      "unit": "달러",
      "value": 424.16,
      "change": -20.81,
      "changePct": -4.68,
      "open": 444.97,
      "high": 450.49,
      "low": 417.57,
      "asOf": "2026-12-15 17:47 시세 (한국 시간, 24시간 기준)",
      "source": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "ohlcSource": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "collectedAt": "2026-12-15T17:47:41+09:00",
      "note": "USDT 기준 시세"
    },
    {
      "id": "us-aapl",
      "group": "미국 시총 TOP 10",
      "name": "1. 애플 · AAPL",
      "unit": "달러",
      "value": 332.67,
      "change": -5.98,
      "changePct": -1.77,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-14 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "collectedAt": "2026-12-15T17:47:41+09:00",
      "note": "",
      "marketCap": "4.83조 달러"
    },
    {
      "id": "us-googl",
      "group": "미국 시총 TOP 10",
      "name": "2. 알파벳 · GOOGL",
      "unit": "달러",
      "value": 266.59,
      "change": -2.26,
      "changePct": -0.84,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-14 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "collectedAt": "2026-12-15T17:47:41+09:00",
      "note": "",
      "marketCap": "3.20조 달러"
    },
    {
      "id": "us-msft",
      "group": "미국 시총 TOP 10",
      "name": "3. 마이크로소프트 · MSFT",
      "unit": "달러",
      "value": 428.19,
      "change": -11.72,
      "changePct": -2.66,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-14 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "collectedAt": "2026-12-15T17:47:41+09:00",
      "note": "",
      "marketCap": "3.18조 달러"
    },
    {
      "id": "us-nvda",
      "group": "미국 시총 TOP 10",
      "name": "4. 엔비디아 · NVDA",
      "unit": "달러",
      "value": 123.62,
      "change": -3.91,
      "changePct": -3.07,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-14 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "collectedAt": "2026-12-15T17:47:41+09:00",
      "note": "",
      "marketCap": "2.97조 달러"
    },
    {
      "id": "us-amzn",
      "group": "미국 시총 TOP 10",
      "name": "5. 아마존 · AMZN",
      "unit": "달러",
      "value": 253.28,
      "change": 0.89,
      "changePct": 0.35,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-14 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "collectedAt": "2026-12-15T17:47:41+09:00",
      "note": "",
      "marketCap": "2.74조 달러"
    },
    {
      "id": "us-meta",
      "group": "미국 시총 TOP 10",
      "name": "6. 메타 · META",
      "unit": "달러",
      "value": 659.14,
      "change": -27.68,
      "changePct": -4.03,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-14 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "collectedAt": "2026-12-15T17:47:41+09:00",
      "note": "",
      "marketCap": "1.71조 달러"
    },
    {
      "id": "us-avgo",
      "group": "미국 시총 TOP 10",
      "name": "7. 브로드컴 · AVGO",
      "unit": "달러",
      "value": 348.12,
      "change": -2.68,
      "changePct": -0.76,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-14 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "collectedAt": "2026-12-15T17:47:41+09:00",
      "note": "",
      "marketCap": "1.66조 달러"
    },
    {
      "id": "us-tsla",
      "group": "미국 시총 TOP 10",
      "name": "8. 테슬라 · TSLA",
      "unit": "달러",
      "value": 362.57,
      "change": 13.4,
      "changePct": 3.84,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-14 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "collectedAt": "2026-12-15T17:47:41+09:00",
      "note": "",
      "marketCap": "1.43조 달러"
    },
    {
      "id": "us-lly",
      "group": "미국 시총 TOP 10",
      "name": "9. 일라이 릴리 · LLY",
      "unit": "달러",
      "value": 1363.35,
      "change": -11.51,
      "changePct": -0.84,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-14 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "collectedAt": "2026-12-15T17:47:41+09:00",
      "note": "",
      "marketCap": "1.28조 달러"
    },
    {
      "id": "us-brkb",
      "group": "미국 시총 TOP 10",
      "name": "10. 버크셔 해서웨이 · BRK.B",
      "unit": "달러",
      "value": 561.38,
      "change": 0.66,
      "changePct": 0.12,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-14 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "collectedAt": "2026-12-15T17:47:41+09:00",
      "note": "",
      "marketCap": "1.21조 달러"
    },
    {
      "id": "kr-005930",
      "group": "한국 시총 TOP 10",
      "name": "1. 삼성전자",
      "unit": "원",
      "value": 172900,
      "change": -2600,
      "changePct": -1.48,
      "open": 175500,
      "high": 176400,
      "low": 169400,
      "decimals": 0,
      "asOf": "2026-12-15 17:47 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "collectedAt": "2026-12-15T17:47:41+09:00",
      "note": "",
      "marketCap": "1,010조 8,216억원"
    },
    {
      "id": "kr-000660",
      "group": "한국 시총 TOP 10",
      "name": "2. SK하이닉스",
      "unit": "원",
      "value": 1158000,
      "change": -33000,
      "changePct": -2.77,
      "open": 1191000,
      "high": 1192000,
      "low": 1115000,
      "decimals": 0,
      "asOf": "2026-12-15 17:47 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "collectedAt": "2026-12-15T17:47:41+09:00",
      "note": "",
      "marketCap": "818조 4,733억원"
    },
    {
      "id": "kr-402340",
      "group": "한국 시총 TOP 10",
      "name": "3. SK스퀘어",
      "unit": "원",
      "value": 677000,
      "change": -10000,
      "changePct": -1.46,
      "open": 682000,
      "high": 692000,
      "low": 648000,
      "decimals": 0,
      "asOf": "2026-12-15 17:47 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "collectedAt": "2026-12-15T17:47:41+09:00",
      "note": "",
      "marketCap": "89조 3,125억원"
    },
    {
      "id": "kr-373220",
      "group": "한국 시총 TOP 10",
      "name": "4. LG에너지솔루션",
      "unit": "원",
      "value": 347500,
      "change": 1500,
      "changePct": 0.43,
      "open": 340500,
      "high": 349000,
      "low": 340000,
      "decimals": 0,
      "asOf": "2026-12-15 17:47 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "collectedAt": "2026-12-15T17:47:41+09:00",
      "note": "",
      "marketCap": "81조 3,150억원"
    },
    {
      "id": "kr-207940",
      "group": "한국 시총 TOP 10",
      "name": "5. 삼성바이오로직스",
      "unit": "원",
      "value": 1426000,
      "change": -94000,
      "changePct": -6.18,
      "open": 1525000,
      "high": 1525000,
      "low": 1390000,
      "decimals": 0,
      "asOf": "2026-12-15 17:47 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "collectedAt": "2026-12-15T17:47:41+09:00",
      "note": "",
      "marketCap": "69조 2,479억원"
    },
    {
      "id": "kr-009150",
      "group": "한국 시총 TOP 10",
      "name": "6. 삼성전기",
      "unit": "원",
      "value": 910000,
      "change": -4000,
      "changePct": -0.44,
      "open": 914000,
      "high": 925000,
      "low": 873000,
      "decimals": 0,
      "asOf": "2026-12-15 17:47 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "collectedAt": "2026-12-15T17:47:41+09:00",
      "note": "",
      "marketCap": "67조 9,713억원"
    },
    {
      "id": "kr-005380",
      "group": "한국 시총 TOP 10",
      "name": "7. 현대차",
      "unit": "원",
      "value": 269000,
      "change": -2000,
      "changePct": -0.74,
      "open": 271000,
      "high": 271000,
      "low": 263500,
      "decimals": 0,
      "asOf": "2026-12-15 17:47 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "collectedAt": "2026-12-15T17:47:41+09:00",
      "note": "",
      "marketCap": "54조 7,325억원"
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
      "asOf": "2026-12-15 17:47 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/068270"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/068270"
      },
      "collectedAt": "2026-12-15T17:47:41+09:00",
      "note": "",
      "marketCap": "49조 7,917억원"
    },
    {
      "id": "kr-032830",
      "group": "한국 시총 TOP 10",
      "name": "9. 삼성생명",
      "unit": "원",
      "value": 244500,
      "change": -12500,
      "changePct": -4.86,
      "open": 255500,
      "high": 255500,
      "low": 237500,
      "decimals": 0,
      "asOf": "2026-12-15 17:47 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "collectedAt": "2026-12-15T17:47:41+09:00",
      "note": "",
      "marketCap": "48조 9,000억원"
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
      "asOf": "2026-12-15 17:47 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "collectedAt": "2026-12-15T17:47:41+09:00",
      "note": "",
      "marketCap": "47조 6,346억원"
    }
  ],
  "news": [
    {
      "title": "[마감시황] 코스피 2.36% 급락, 5010.04 마감…간신히 5000선 사수",
      "press": "폴리뉴스 Polinews",
      "url": "https://news.google.com/rss/articles/CBMibkFVX3lxTE03ZjZ3bVZiOXI1ODFXelJlbXNNYTFBSTQyWjFvak1aNDlSUlRmSnFtSUlQWURXUWdfR0NvSzBPemx2X0psNG1UZllyd2hOTFB4NDRqOEJIMHlMa3Ywb2hySmlkdW15N1NhMEFKYlN3?oc=5",
      "publishedAt": "2026-12-15",
      "collectedAt": "2026-12-15T17:47:41+09:00"
    },
    {
      "title": "[마감시황] 코스피, 외국인 매도에 2.36% 하락...코스닥은 0.86% 상승",
      "press": "한양경제",
      "url": "https://news.google.com/rss/articles/CBMickFVX3lxTE50MlZZQkxDMkFrQ2lCc2E5T1MzbDczdm9iU3hGaS1PemRtejlaWnphLUcyUmIwWWlDM1BkaENzcmNxNktKcjVVLWkzWGtRc1NxZi1rX1NlZGFBZkN4Um41cWdBUUJZU2pOUXdvMUh2N2FHQQ?oc=5",
      "publishedAt": "2026-12-15",
      "collectedAt": "2026-12-15T17:47:41+09:00"
    },
    {
      "title": "[마감시황] 외국인 8거래일째 매도…코스피 5010선 마감",
      "press": "자본시장뉴스",
      "url": "https://news.google.com/rss/articles/CBMiaEFVX3lxTE9Db3hsUWVoSnU3NEN0MktzMk5vQm9FMUZzX1pLUzNyTHBBOHU1OFplVTBoakJQZHV3RjdLX0ZERGdVaUU3ZVB3d1NzQ05ubHdYdWpZcmIyU2habkF3SkcwdVI4YTR3a3Ux?oc=5",
      "publishedAt": "2026-12-15",
      "collectedAt": "2026-12-15T17:47:41+09:00"
    },
    {
      "title": "원·달러 환율 1344.4원 마감…외국인 주식 매도 영향",
      "press": "이데일리",
      "url": "https://news.google.com/rss/articles/CBMigAFBVV95cUxNZzFLVGN6UG9BeFg5NkVmaEJyeGZrbXZRUWNrNjJDLU1tb0hPQXNzMDJCbkU2cm9qcnJ1MGh2M2lWbEd2VW1lQWhZUTlVX25XSW95UFZaRk5NYS13X09rR1JvMDUtdlVTN05wS3UxcWRUT1FFcHFsaHZjdy1OWHhNOA?oc=5",
      "publishedAt": "2026-12-15",
      "collectedAt": "2026-12-15T17:47:41+09:00"
    },
    {
      "title": "현지시간 14일 뉴욕증시 3대지수 일제히 하락 마감 [투자 노하우]",
      "press": "SBS Biz",
      "url": "https://news.google.com/rss/articles/CBMiU0FVX3lxTE5CbTJmQ2dNOXhCRVFPb3htcVY4SlVDWWV3bjVCRDlLRkRwUFpHUVNqeTdhbzQxSzJ5MmozUk1qQW9pVDk0OE1zMDhpekRDa3ZUVUIw0gFYQVVfeXFMTXY4TzNGY0lqT3hSa0JuMmtaeE1HaG1NQUJ4dGZmbkUweno2Mm5hZW5CQXhxejIxd1dJRXRsaDN2b3FPYk9iRVY0R214blN5NmdfenNXRWkzTg?oc=5",
      "publishedAt": "2026-12-15",
      "collectedAt": "2026-12-15T17:47:41+09:00"
    },
    {
      "title": "원·달러 환율 22.1원 올라…11거래일 만에 장중 1340원대",
      "press": "강원도민일보",
      "url": "https://news.google.com/rss/articles/CBMiaEFVX3lxTE9ERzEwU2FJVEg1QlFkZWNvRDM1SEJOUTZOTmhxWWxtblNhLS1aNmw0eS1XOTJDR3ZqcTljSjRxcFhHTzRBX2NBaFBPRmh2WTVTdGI0aUlvNXZVaHplTjY1QnlEVDJiN0I5?oc=5",
      "publishedAt": "2026-12-15",
      "collectedAt": "2026-12-15T17:47:41+09:00"
    },
    {
      "title": "[마감시황]코스피, 장중 4%대 급락 뒤 낙폭 줄여 2.36% 하락…5,010.04 마감",
      "press": "남도일보",
      "url": "https://news.google.com/rss/articles/CBMibEFVX3lxTFBpTjVuVEdKamFnMDBsWG1qZTVyUmN4MzlQc0RhcVFsTm5JY0xhbTB5eVpDSlMxT1ZpZDZhR0hGWEVDNlZLbi1OczNKZHJpS1lTWGh0LUhkVEFwU1BfWnAzd1V1TUhTRC03eFdfNtIBcEFVX3lxTE9DTkh5N3FGcEhOVEQ5VGZUTy1EX2RCZm9Ra0xla1hxd0JXNFp4SmF5ZHBWUjA5WktRT0FpR2pDTGZET1ZOck9ReThNSjBsYzBveEFhbGZFaTlvcHdZa2owMXJGVkxZQXBLc1hDRXJpakQ?oc=5",
      "publishedAt": "2026-12-15",
      "collectedAt": "2026-12-15T17:47:41+09:00"
    },
    {
      "title": "[외환+] 강달러에 악재 투성이, 원화 '휘청'···환율, 22.1원 급등",
      "press": "서울파이낸스",
      "url": "https://news.google.com/rss/articles/CBMiakFVX3lxTE8wNWo5ZmRsR3dIREpHWnBMeURlR2lfT2FsRmM4dXduZTh4MmpGRmVBdXlyYzZKNkhTMzlHMlA0M3J1VU5mY3VTTGZoek1vQ1FrZDhmc0RacFhhUmhrcWlKWjMzdlVtQ1ZySXc?oc=5",
      "publishedAt": "2026-12-15",
      "collectedAt": "2026-12-15T17:47:41+09:00"
    },
    {
      "title": "[마감시황]코스피 2.36% 급락해 5010.04 마감…장중 4899.99까지 밀려",
      "press": "서울신문",
      "url": "https://news.google.com/rss/articles/CBMifkFVX3lxTFBpRkplX3RrQnROYjlFQmVRRnhjTEwteS00Mm9NMGdLeWdIVHJVMFVmV0NaWTN2eGNUd19DNldCSTlYTU41dDhaYWpYdmM2MjFhRjEtUXBGZy1STTdheTExSmlpU0VlT2xhaVVmNjZQQ3haWkFRelM1cmxUUHZEZw?oc=5",
      "publishedAt": "2026-12-15",
      "collectedAt": "2026-12-15T17:47:41+09:00"
    },
    {
      "title": "[마감시황] 환율 1344원·외국인 8일 연속 매도… 코스피 5000선 위태",
      "press": "중앙이코노미뉴스",
      "url": "https://news.google.com/rss/articles/CBMickFVX3lxTE9GeXcxZ3F1Ym56M2wxNF9YWDBrbWNPd3hLUERsMVAwWXltb2cwNEswTC04TFVnaENKTDFFWFBOeXFGVUJ3TkRKSHctMXFRZ0s1YTE1dHBFOGVxUE1WTU9jM0dSdEQ5aDA0OUk2Q2hfbDR3dw?oc=5",
      "publishedAt": "2026-12-15",
      "collectedAt": "2026-12-15T17:47:41+09:00"
    },
    {
      "title": "(마감시황) 코스피, 외국인 2.8조원 매도에 2%대 급락…삼전닉스 동반 약세",
      "press": "뉴스투데이",
      "url": "https://news.google.com/rss/articles/CBMiXkFVX3lxTFBnUGhzX0NMazZxXzFuRThQbTBUU0h1bWhRRmJ6bTNlWC16bGREb2tVY3NfY1lfcGZXQmQwSzNzQnBkbzdfYm9ab01JaW9fVWVEX200MFdXU2tWZkdqOWc?oc=5",
      "publishedAt": "2026-12-15",
      "collectedAt": "2026-12-15T17:47:41+09:00"
    },
    {
      "title": "미국 증시 하락·달러 강세에 환율 22.1원 급등…1,340원대로",
      "press": "연합뉴스",
      "url": "https://news.google.com/rss/articles/CBMiYEFVX3lxTE9heHFoVU1pTjVNQ21KcmVtS2dpVEJfUTlZb1JjbUxxNDk5Y2c4ZGJ3QnEzcmxHczY0ZVhOUWIwNDd3ZjVnLVNuOEF5MjY4bzMtWExpZ3lwMWxTRndyQUc5StIBYEFVX3lxTE9heHFoVU1pTjVNQ21KcmVtS2dpVEJfUTlZb1JjbUxxNDk5Y2c4ZGJ3QnEzcmxHczY0ZVhOUWIwNDd3ZjVnLVNuOEF5MjY4bzMtWExpZ3lwMWxTRndyQUc5Sg?oc=5",
      "publishedAt": "2026-12-15",
      "collectedAt": "2026-12-15T17:47:41+09:00"
    },
    {
      "title": "Wall Street indexes fall 1% as AI concerns persist",
      "press": "Reuters",
      "url": "https://news.google.com/rss/articles/CBMinwFBVV95cUxQQW1jTUFXdkxfTFRHUm4zR3B0SU1rQ2FyQnBBMmI3ZmRmUFBYSnhrZ1ZHSTQwR1Eyc3hlTXdQRVlxMjdyMHU1VmY5TmswZy1mRHdNMTZpWExpNW5BeGtERHpXWldxQ2UyTUZjZ1dHWUx5Nm50QmFjSEdiUW90X3JXbGtBT1hOZHg5d3dnVmxMUEhjV1VOMVhCR0NsaW5kOUU?oc=5",
      "publishedAt": "2026-12-15",
      "collectedAt": "2026-12-15T17:47:41+09:00"
    },
    {
      "title": "Steve Ballmer Borrowed to Buy $46 Million of Microsoft Stock at 33 After a 27% Fall in 1989. Those Shares Would Be Worth About $60 Billion Today, and Microsoft Just Fell 21% From Its Record",
      "press": "24/7 Wall St.",
      "url": "https://news.google.com/rss/articles/CBMiywJBVV95cUxOeGtGN2lpcHhRQ0N2ZEl3MzYzbXNsQnJRLVJrRVRtQ1hoUmJZYzVNVEdLSUxMY3VCNjhvWWhvUTYwa29XQXJuWWxnZ0ZSN3dLWUNFMTFTaGFjZXpsTV80UGUwUk5WOHdIQS15ZjA5QVRmSUtoSDF0NVhMUkZ1NmZMQklTenhMbUVYVDRKdHpWckR5SER0MXVWSy02TEdiTVJXOFNoVGNCUFE4WlpGcUJuSk43SVl2QkRzaldyQ3RTUEF1MXNkcVVhSi1BOUhTOHhKNUtCd0FmcE1yNGtESnlrWHY5NXd5RlNfN0hqUlNaWHgxZ2xTSHMtcUkySWhoTFNqS0YtVDZwYmFIVmhkSk01aE1xZUNLWHFHb2pYbHZqSGVaLTQ3RGhiVE1GQ2VuUGYwaUp0Q1M4NmJpLUV1anRUYjUyTHZBWmxrN2dN?oc=5",
      "publishedAt": "2026-12-14",
      "collectedAt": "2026-12-15T17:47:41+09:00"
    }
  ]
};
