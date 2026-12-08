// 시황 현황판 숫자 파일 (GitHub Actions가 5분마다 자동 생성)
// - 시세: CNBC 시세 데이터(지연 시세일 수 있음), 뉴스: Google 뉴스 RSS
// - 가져오지 못한 지표는 이전 값을 그대로 두며, 그 값의 asOf·collectedAt이 함께 남는다.
window.MARKET_DATA = {
  "generatedAt": "2026-12-08T16:43:06+09:00",
  "metrics": [
    {
      "id": "kospi",
      "group": "주식",
      "name": "코스피",
      "unit": "pt",
      "value": 5328.41,
      "change": 104.47,
      "changePct": 2,
      "open": 5113.64,
      "high": 5328.41,
      "low": 5105.98,
      "asOf": "2026-12-08 종가 (한국 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "collectedAt": "2026-12-08T16:43:06+09:00",
      "note": ""
    },
    {
      "id": "kosdaq",
      "group": "주식",
      "name": "코스닥",
      "unit": "pt",
      "value": 729.53,
      "change": 22.26,
      "changePct": 3.15,
      "open": 695.84,
      "high": 729.55,
      "low": 690.22,
      "asOf": "2026-12-08 종가 (한국 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "collectedAt": "2026-12-08T16:43:06+09:00",
      "note": ""
    },
    {
      "id": "sp500",
      "group": "주식",
      "name": "S&P 500",
      "unit": "pt",
      "value": 7222.54,
      "change": -74.53,
      "changePct": -1.02,
      "open": 7259.1,
      "high": 7265.63,
      "low": 7200.67,
      "asOf": "2026-12-07 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "collectedAt": "2026-12-08T16:43:06+09:00",
      "note": ""
    },
    {
      "id": "nasdaq",
      "group": "주식",
      "name": "나스닥 종합",
      "unit": "pt",
      "value": 23826.04,
      "change": -360.74,
      "changePct": -1.49,
      "open": 23920.16,
      "high": 23971.64,
      "low": 23720.29,
      "asOf": "2026-12-07 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "collectedAt": "2026-12-08T16:43:06+09:00",
      "note": ""
    },
    {
      "id": "dow",
      "group": "주식",
      "name": "다우 존스",
      "unit": "pt",
      "value": 50420.61,
      "change": -340.18,
      "changePct": -0.67,
      "open": 50808.52,
      "high": 50905.92,
      "low": 50322.21,
      "asOf": "2026-12-07 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "collectedAt": "2026-12-08T16:43:06+09:00",
      "note": ""
    },
    {
      "id": "ndx",
      "group": "주식",
      "name": "나스닥 100",
      "unit": "pt",
      "value": 26454.18,
      "change": -441.2,
      "changePct": -1.64,
      "open": 26565.42,
      "high": 26635.73,
      "low": 26342.65,
      "asOf": "2026-12-07 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "collectedAt": "2026-12-08T16:43:06+09:00",
      "note": ""
    },
    {
      "id": "usdkrw",
      "group": "환율",
      "name": "원/달러 (USD)",
      "unit": "원",
      "value": 1320.95,
      "change": 8.82,
      "changePct": 0.67,
      "open": 1312.36,
      "high": 1322.24,
      "low": 1312,
      "asOf": "2026-12-08 02:43 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "collectedAt": "2026-12-08T16:43:06+09:00",
      "note": ""
    },
    {
      "id": "jpykrw",
      "group": "환율",
      "name": "원/엔 (100엔)",
      "unit": "원",
      "value": 823.02,
      "change": 4.83,
      "changePct": 0.59,
      "open": 818.33,
      "high": 823.98,
      "low": 818.47,
      "asOf": "2026-12-08 02:43 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "collectedAt": "2026-12-08T16:43:06+09:00",
      "note": ""
    },
    {
      "id": "eurkrw",
      "group": "환율",
      "name": "원/유로 (EUR)",
      "unit": "원",
      "value": 1435.34,
      "change": 8.92,
      "changePct": 0.63,
      "open": 1425.63,
      "high": 1437.36,
      "low": 1426.25,
      "asOf": "2026-12-08 02:43 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "collectedAt": "2026-12-08T16:43:06+09:00",
      "note": ""
    },
    {
      "id": "us10y",
      "group": "채권금리",
      "name": "미국 국채 10년",
      "unit": "%",
      "value": 5.006,
      "change": 0.002,
      "changePct": "확인 필요",
      "open": 4.985,
      "high": 5.006,
      "low": 4.975,
      "asOf": "2026-12-08 02:42 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "collectedAt": "2026-12-08T16:43:06+09:00",
      "note": "금리는 등락률 미사용"
    },
    {
      "id": "kr3y",
      "group": "채권금리",
      "name": "한국 국고채 3년",
      "unit": "%",
      "value": 3.683,
      "change": -0.019,
      "changePct": "확인 필요",
      "open": 3.685,
      "high": 3.692,
      "low": 3.656,
      "asOf": "2026-12-08 16:18 시세 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "collectedAt": "2026-12-08T16:43:06+09:00",
      "note": "금리는 등락률 미사용"
    },
    {
      "id": "krcorp3y",
      "group": "채권금리",
      "name": "한국 회사채 3년 (AA-)",
      "unit": "%",
      "value": 4.355,
      "change": -0.024,
      "changePct": "확인 필요",
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-08 일별 금리 (한국은행)",
      "source": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "ohlcSource": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "collectedAt": "2026-12-08T16:43:06+09:00",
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
      "asOf": "2026-12-06 일별 금리 (한국은행)",
      "source": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "ohlcSource": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "collectedAt": "2026-12-08T16:43:06+09:00",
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
      "value": 3.875,
      "change": 0,
      "changePct": "확인 필요",
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-10 월별 정책금리 (한국은행 ECOS)",
      "source": {
        "name": "한국은행 ECOS (국제 주요국 정책금리)",
        "url": "https://ecos.bok.or.kr/"
      },
      "ohlcSource": {
        "name": "한국은행 ECOS (국제 주요국 정책금리)",
        "url": "https://ecos.bok.or.kr/"
      },
      "collectedAt": "2026-12-08T16:43:06+09:00",
      "note": "연준(FOMC) 결정 시에만 변경 · 월별 자료 · 시가·고가·저가 없음",
      "history": [
        {
          "value": 3.875,
          "ym": "2026-09"
        },
        {
          "value": 3.625,
          "ym": "2025-12"
        },
        {
          "value": 3.875,
          "ym": "2025-10"
        }
      ]
    },
    {
      "id": "gold",
      "group": "원자재",
      "name": "금",
      "unit": "달러/oz",
      "value": 3807.2,
      "change": 22.4,
      "changePct": 0.59,
      "open": 3805.2,
      "high": 3820.9,
      "low": 3786.6,
      "asOf": "2026-12-08 02:32 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "collectedAt": "2026-12-08T16:43:06+09:00",
      "note": ""
    },
    {
      "id": "silver",
      "group": "원자재",
      "name": "은",
      "unit": "달러/oz",
      "value": 45.91,
      "change": 0.85,
      "changePct": 1.88,
      "open": 45.38,
      "high": 46.23,
      "low": 45.21,
      "asOf": "2026-12-08 02:33 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "collectedAt": "2026-12-08T16:43:06+09:00",
      "note": ""
    },
    {
      "id": "wti",
      "group": "원자재",
      "name": "WTI 유가",
      "unit": "달러/배럴",
      "value": 81.42,
      "change": -0.17,
      "changePct": -0.21,
      "open": 81.32,
      "high": 81.55,
      "low": 80.8,
      "asOf": "2026-12-08 02:33 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "collectedAt": "2026-12-08T16:43:06+09:00",
      "note": ""
    },
    {
      "id": "btc",
      "group": "암호화폐",
      "name": "비트코인",
      "unit": "달러",
      "value": 47514.25,
      "change": -153.11,
      "changePct": -0.32,
      "open": 47660.87,
      "high": 48038.75,
      "low": 46519.37,
      "asOf": "2026-12-08 02:42 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "collectedAt": "2026-12-08T16:43:06+09:00",
      "note": ""
    },
    {
      "id": "eth",
      "group": "암호화폐",
      "name": "이더리움",
      "unit": "달러",
      "value": 1438.1,
      "change": -18.32,
      "changePct": -1.26,
      "open": 1456.34,
      "high": 1461.2,
      "low": 1422.97,
      "asOf": "2026-12-08 02:43 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "collectedAt": "2026-12-08T16:43:06+09:00",
      "note": ""
    },
    {
      "id": "bnb",
      "group": "암호화폐",
      "name": "BNB",
      "unit": "달러",
      "value": 449.8,
      "change": -11.81,
      "changePct": -2.56,
      "open": 461.61,
      "high": 468.8,
      "low": 444.18,
      "asOf": "2026-12-08 16:43 시세 (한국 시간, 24시간 기준)",
      "source": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "ohlcSource": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "collectedAt": "2026-12-08T16:43:06+09:00",
      "note": "USDT 기준 시세"
    },
    {
      "id": "us-aapl",
      "group": "미국 시총 TOP 10",
      "name": "1. 애플 · AAPL",
      "unit": "달러",
      "value": 349.46,
      "change": 3.59,
      "changePct": 1.04,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-07 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "collectedAt": "2026-12-08T16:43:06+09:00",
      "note": "",
      "marketCap": "5.08조 달러"
    },
    {
      "id": "us-googl",
      "group": "미국 시총 TOP 10",
      "name": "2. 알파벳 · GOOGL",
      "unit": "달러",
      "value": 287.75,
      "change": 2.58,
      "changePct": 0.9,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-07 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "collectedAt": "2026-12-08T16:43:06+09:00",
      "note": "",
      "marketCap": "3.45조 달러"
    },
    {
      "id": "us-msft",
      "group": "미국 시총 TOP 10",
      "name": "3. 마이크로소프트 · MSFT",
      "unit": "달러",
      "value": 458.57,
      "change": 8.57,
      "changePct": 1.9,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-07 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "collectedAt": "2026-12-08T16:43:06+09:00",
      "note": "",
      "marketCap": "3.40조 달러"
    },
    {
      "id": "us-nvda",
      "group": "미국 시총 TOP 10",
      "name": "4. 엔비디아 · NVDA",
      "unit": "달러",
      "value": 130.87,
      "change": -7.94,
      "changePct": -5.72,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-07 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "collectedAt": "2026-12-08T16:43:06+09:00",
      "note": "",
      "marketCap": "3.15조 달러"
    },
    {
      "id": "us-amzn",
      "group": "미국 시총 TOP 10",
      "name": "5. 아마존 · AMZN",
      "unit": "달러",
      "value": 255.26,
      "change": 0.74,
      "changePct": 0.29,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-07 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "collectedAt": "2026-12-08T16:43:06+09:00",
      "note": "",
      "marketCap": "2.76조 달러"
    },
    {
      "id": "us-meta",
      "group": "미국 시총 TOP 10",
      "name": "6. 메타 · META",
      "unit": "달러",
      "value": 650.6,
      "change": 24.9,
      "changePct": 3.98,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-07 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "collectedAt": "2026-12-08T16:43:06+09:00",
      "note": "",
      "marketCap": "1.69조 달러"
    },
    {
      "id": "us-avgo",
      "group": "미국 시총 TOP 10",
      "name": "7. 브로드컴 · AVGO",
      "unit": "달러",
      "value": 310.22,
      "change": -6.96,
      "changePct": -2.19,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-07 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "collectedAt": "2026-12-08T16:43:06+09:00",
      "note": "",
      "marketCap": "1.48조 달러"
    },
    {
      "id": "us-tsla",
      "group": "미국 시총 TOP 10",
      "name": "8. 테슬라 · TSLA",
      "unit": "달러",
      "value": 368.12,
      "change": -42.53,
      "changePct": -10.36,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-07 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "collectedAt": "2026-12-08T16:43:06+09:00",
      "note": "",
      "marketCap": "1.46조 달러"
    },
    {
      "id": "us-lly",
      "group": "미국 시총 TOP 10",
      "name": "9. 일라이 릴리 · LLY",
      "unit": "달러",
      "value": 1428.54,
      "change": 4.47,
      "changePct": 0.31,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-07 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "collectedAt": "2026-12-08T16:43:06+09:00",
      "note": "",
      "marketCap": "1.34조 달러"
    },
    {
      "id": "us-brkb",
      "group": "미국 시총 TOP 10",
      "name": "10. 버크셔 해서웨이 · BRK.B",
      "unit": "달러",
      "value": 576.28,
      "change": -5.67,
      "changePct": -0.97,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-07 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "collectedAt": "2026-12-08T16:43:06+09:00",
      "note": "",
      "marketCap": "1.24조 달러"
    },
    {
      "id": "kr-005930",
      "group": "한국 시총 TOP 10",
      "name": "1. 삼성전자",
      "unit": "원",
      "value": 187100,
      "change": 1600,
      "changePct": 0.86,
      "open": 181500,
      "high": 187500,
      "low": 180300,
      "decimals": 0,
      "asOf": "2026-12-08 16:42 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "collectedAt": "2026-12-08T16:43:06+09:00",
      "note": "",
      "marketCap": "1,093조 8,387억원"
    },
    {
      "id": "kr-000660",
      "group": "한국 시총 TOP 10",
      "name": "2. SK하이닉스",
      "unit": "원",
      "value": 1270000,
      "change": 36000,
      "changePct": 2.92,
      "open": 1206000,
      "high": 1273000,
      "low": 1185000,
      "decimals": 0,
      "asOf": "2026-12-08 16:42 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "collectedAt": "2026-12-08T16:43:06+09:00",
      "note": "",
      "marketCap": "897조 6,348억원"
    },
    {
      "id": "kr-402340",
      "group": "한국 시총 TOP 10",
      "name": "3. SK스퀘어",
      "unit": "원",
      "value": 772000,
      "change": 5000,
      "changePct": 0.65,
      "open": 754000,
      "high": 778000,
      "low": 736000,
      "decimals": 0,
      "asOf": "2026-12-08 16:42 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "collectedAt": "2026-12-08T16:43:06+09:00",
      "note": "",
      "marketCap": "101조 8,453억원"
    },
    {
      "id": "kr-373220",
      "group": "한국 시총 TOP 10",
      "name": "4. LG에너지솔루션",
      "unit": "원",
      "value": 324500,
      "change": 22500,
      "changePct": 7.45,
      "open": 302000,
      "high": 328000,
      "low": 294500,
      "decimals": 0,
      "asOf": "2026-12-08 16:42 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "collectedAt": "2026-12-08T16:43:06+09:00",
      "note": "",
      "marketCap": "75조 9,330억원"
    },
    {
      "id": "kr-009150",
      "group": "한국 시총 TOP 10",
      "name": "5. 삼성전기",
      "unit": "원",
      "value": 970000,
      "change": 11000,
      "changePct": 1.15,
      "open": 931000,
      "high": 971000,
      "low": 915000,
      "decimals": 0,
      "asOf": "2026-12-08 16:42 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "collectedAt": "2026-12-08T16:43:06+09:00",
      "note": "",
      "marketCap": "72조 4,529억원"
    },
    {
      "id": "kr-207940",
      "group": "한국 시총 TOP 10",
      "name": "6. 삼성바이오로직스",
      "unit": "원",
      "value": 1360000,
      "change": 22000,
      "changePct": 1.64,
      "open": 1336000,
      "high": 1366500,
      "low": 1317000,
      "decimals": 0,
      "asOf": "2026-12-08 16:42 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "collectedAt": "2026-12-08T16:43:06+09:00",
      "note": "",
      "marketCap": "66조 429억원"
    },
    {
      "id": "kr-032830",
      "group": "한국 시총 TOP 10",
      "name": "7. 삼성생명",
      "unit": "원",
      "value": 276500,
      "change": 6000,
      "changePct": 2.22,
      "open": 268500,
      "high": 278000,
      "low": 265500,
      "decimals": 0,
      "asOf": "2026-12-08 16:42 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "collectedAt": "2026-12-08T16:43:06+09:00",
      "note": "",
      "marketCap": "55조 3,000억원"
    },
    {
      "id": "kr-005380",
      "group": "한국 시총 TOP 10",
      "name": "8. 현대차",
      "unit": "원",
      "value": 270500,
      "change": 2500,
      "changePct": 0.93,
      "open": 268000,
      "high": 271000,
      "low": 260000,
      "decimals": 0,
      "asOf": "2026-12-08 16:42 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "collectedAt": "2026-12-08T16:43:06+09:00",
      "note": "",
      "marketCap": "55조 377억원"
    },
    {
      "id": "kr-105560",
      "group": "한국 시총 TOP 10",
      "name": "9. KB금융",
      "unit": "원",
      "value": 154700,
      "change": 5400,
      "changePct": 3.62,
      "open": 149300,
      "high": 157500,
      "low": 149100,
      "decimals": 0,
      "asOf": "2026-12-08 16:42 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "collectedAt": "2026-12-08T16:43:06+09:00",
      "note": "",
      "marketCap": "54조 8,702억원"
    },
    {
      "id": "kr-028260",
      "group": "한국 시총 TOP 10",
      "name": "10. 삼성물산",
      "unit": "원",
      "value": 314000,
      "change": 18000,
      "changePct": 6.08,
      "open": 299000,
      "high": 315000,
      "low": 288000,
      "decimals": 0,
      "asOf": "2026-12-08 16:42 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/028260"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/028260"
      },
      "collectedAt": "2026-12-08T16:43:06+09:00",
      "note": "",
      "marketCap": "50조 9,206억원"
    }
  ],
  "news": [
    {
      "title": "달러·원 환율, 장 초반 1313원대 하락 후 반등…1320.2원 마감",
      "press": "www.2news.co.kr",
      "url": "https://news.google.com/rss/articles/CBMiaEFVX3lxTE45Y19DZ2dyUTBoVDk0aVVFV3FxNF85Z2ZaUE9KeXM1d2tyY09nSUh0N0JaVUZOMmZleHg1RGJ0cFgzRzh0R1dObnZHS0QwVnh2WnI1R3VlRng0YXhpdF9hZ29wTVdGUkRU?oc=5",
      "publishedAt": "2026-12-08",
      "collectedAt": "2026-12-08T16:43:06+09:00"
    },
    {
      "title": "SK하닉 자사주 매입이 구원투수?…코스피 2% 상승 마감 [시황]",
      "press": "데일리안",
      "url": "https://news.google.com/rss/articles/CBMijAJBVV95cUxPLTA3NnZzSFA0QzduRUhabmp6d28yZ3BrTVF0dm1xNjFJUUE1SXBnYTdmYzBwbklSN3dwYl9QeDU5c3pNMXhIbDhfS1VrOFpaVXRna2UtTExCWEZWOG5CZGxTa1BySXNtX0dWcWNkdGlmUHVJWi1nYllBMy03ejY1c3ZIQzFTS3ZQNU9SLUhGOE1QSmIzeXF6dW11eVVfZ2JCd0hrakRvY1QybGRhT3N5R1VwWEdhQVFiM2l1QmxhUlNrQWQ3OXR4YTR2T1hMVEU3MDdDLTQ2VlVzTnJkaDVSU1BIazNrMjV1aEJtUVlER0otcm1uR0Rwb0dJS0N5RkN5ZmdBRHJWd3lROU5u?oc=5",
      "publishedAt": "2026-12-08",
      "collectedAt": "2026-12-08T16:43:06+09:00"
    },
    {
      "title": "코스피, 외인 1조 매도에도 2% 반등...5300선 회복 [마감시황]",
      "press": "매일일보",
      "url": "https://news.google.com/rss/articles/CBMiZEFVX3lxTFBQM0RNY0JsdlFzVmE5bVJlNFFMNUdhUi1UY3oweE9LaWxXd2FNeEs5WWdRazhIQWktblNCa3pkRGE2d0Jia3djVGpUZmhDS092NkpDQ3o4SUhLenhzejNKT2ZvTlQ?oc=5",
      "publishedAt": "2026-12-08",
      "collectedAt": "2026-12-08T16:43:06+09:00"
    },
    {
      "title": "외인 코스피 1조 순매도에…달러·원 환율 1320.2원 마감(종합)",
      "press": "뉴스1",
      "url": "https://news.google.com/rss/articles/CBMiW0FVX3lxTE9lVFVya0xnVzEtUXJYTXczQjFac2ZqZWZHeDZVMmxCR2FlODgxMWVOUFhqTjM2RmNGX3ZwWkRSai1PRzYtUV9aYzZoZTRkY01hNGV3cFRzT1REbzQ?oc=5",
      "publishedAt": "2026-12-08",
      "collectedAt": "2026-12-08T16:43:06+09:00"
    },
    {
      "title": "(마감시황) 코스피, 장 초 하락 딛고 2% 반등…코스닥도 3%대 강세",
      "press": "뉴스투데이",
      "url": "https://news.google.com/rss/articles/CBMiXkFVX3lxTE1WY2VGamlLU1VteXpiMkJ0eXotcEhOZGozVWVlNVF4STA1bDhKdHVmVHBIMVVyLTA5V09tYWF0aWNzRU9JY2RQb18zdE90d3VGaVJvT01XLVUyZ09JaWc?oc=5",
      "publishedAt": "2026-12-08",
      "collectedAt": "2026-12-08T16:43:06+09:00"
    },
    {
      "title": "[마감시황] 외국인 매도에도 기관 매수세에 코스피 2% 반등…5300선 회복",
      "press": "신아일보",
      "url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE50Vkktdm1EMEhyWVl1YmZDNm5GN2RDZDhWaXdCVDRQRnJzaUxhNGRnMi1lM19JMmdFZzZkck1lT0ZsejNQUGN4eVR5SG1uZE1NUGJHSWtnWHZBOUdjN3N4LUVpNzdYaW55VktsZU5qMkQ?oc=5",
      "publishedAt": "2026-12-08",
      "collectedAt": "2026-12-08T16:43:06+09:00"
    },
    {
      "title": "[외환-마감] FOMC 경계·外人 달러선물 대규모 매수에 1,320원대…5.80원↑",
      "press": "KB Think",
      "url": "https://news.google.com/rss/articles/CBMickFVX3lxTE42LVBMX090SDFuVFkwOXdScElyV2s1b0huTDF0cmZlVGUtVzlKZW01emRjN0dQbXZ2MFlCNjBpdDlHQUJaTjBMRXp3aUpDOHNDNEtvNFVKQWFiV0hWNjR5Q2R4Q19KQlR3eGZyT1FYSFpldw?oc=5",
      "publishedAt": "2026-12-08",
      "collectedAt": "2026-12-08T16:43:06+09:00"
    },
    {
      "title": "코스피, '전약후강' 속 2% 급등 마감…5320선 돌파 [시황종합]",
      "press": "https://www.2news.co.kr/",
      "url": "https://news.google.com/rss/articles/CBMiaEFVX3lxTE9oSm5palBRbTYyOGF3OXZzZjFxcG9zQ1k0d2d0QzZRWGkzb1BtWi1DVHg1bzJhX25MbjlsOFJYbWVZN0V4aUdiQjFKZC1jaGRodVBqV3FSSVNMZ1BoQldjakFNSXdTeFow?oc=5",
      "publishedAt": "2026-12-08",
      "collectedAt": "2026-12-08T16:43:06+09:00"
    },
    {
      "title": "원·달러 환율, 5.8원 오른 1320.2원 마감",
      "press": "뉴시스",
      "url": "https://news.google.com/rss/articles/CBMiYEFVX3lxTFA3dzRkZkE1N1J1TlpNTFhaSWQxZHZfWlEzRTlwbGNkTjNZd0FUQjYzb0FpVGhxWTk1UkxJWVVxRFpfRXJscWhsTzNSY1FKeFdSMHFMOFQwQm5kOGFfSGFoatIBeEFVX3lxTE51dFByd2xobFRhcjN6SF9zQmVqaHJPb0hSR2ZOQWhQUmdOZ283dVBjb2l6aWFjcEkxUDdTcXZvUS1vOVhic3RHYzhxMWxUcU1PR2FFZUhDMjNqeGFXd2pNYzNkNEhxSzF2aWhUejEzNHVaUHIxUTBRSg?oc=5",
      "publishedAt": "2026-12-08",
      "collectedAt": "2026-12-08T16:43:06+09:00"
    },
    {
      "title": "[마감시황]코스피, 2% 올라 5328.41 마감…외국인·개인 매도에도 기관 순매수",
      "press": "서울신문",
      "url": "https://news.google.com/rss/articles/CBMifkFVX3lxTE5NMWNINGw3M0dtd0RUSUQ5M0wtMlY4M2l2SGxNQk1hb0t4UGp0TDhHQTBIMnZqN3BXYkQ3a2x1WEdUMVpLUkY5TUsxN2RQei1ST0VzWVVRSGpuMDN3emMyVXAxcTBlRENPMzc2UWd5Vi15c2tMRGNISVJsaE0wZw?oc=5",
      "publishedAt": "2026-12-08",
      "collectedAt": "2026-12-08T16:43:06+09:00"
    },
    {
      "title": "[마감 시황] 코스피, 2% 급락 출발→2% 급등 마감…5,328.41로 5,300선 탈환",
      "press": "데이터투자",
      "url": "https://news.google.com/rss/articles/CBMic0FVX3lxTE1NVEppVHl2RWdsSjVrUUt1ZkJ5WEFlXzNlWGxDYk9ZZ1ZSYXN1STAtQXFzUUJqTkRGWDJvWGlCNlhWcXRrQ0E0RjVGU0tlTGNxOTVnS25tVjk0RTZJMDNuYkhHU1NXT1VMcHlzcWx1UkdRUHM?oc=5",
      "publishedAt": "2026-12-08",
      "collectedAt": "2026-12-08T16:43:06+09:00"
    },
    {
      "title": "[마감] 코스피, 상승반전 5300선 회복… 비반도체 순환매",
      "press": "IT조선",
      "url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE1sZlV1c2VOdi1ueDJiekZBSDZHcEpBZjdoaXMwRGlGaWtacmFSLVhyWXZoQnFCdjJFTEhCbTdnZVhjZ0wxcS00c28yOVM3YWJSc1l4QU5fQ0hLY1FCaUJBN21DYklDZkpJZ0xBQ3FfdjLSAXRBVV95cUxOQzBNbUVKX3VSNkF6TlN2NWpaR3hhaFJqY3I0RjkyYU1pN1k1bkpCNnZ3UWxtVUpYUzdPZ0tsTUplSXdLRUZoZjJXSlVKSDZNR3FtS1BhMHI1Q3pwZ2kwNTZTOXN3LVFfWkNYS1lFcGpZMXg2dw?oc=5",
      "publishedAt": "2026-12-08",
      "collectedAt": "2026-12-08T16:43:06+09:00"
    },
    {
      "title": "Wall Street extends the trading day, faces test of overnight liquidity",
      "press": "Reuters",
      "url": "https://news.google.com/rss/articles/CBMioAFBVV95cUxOYmNoYVFYNUZLNExjdkptakF3ZG56TTdFN0Rkck8wY2JqVENNZF9GSnZvdEw4UmtKQmc0NDlVWkNwN1Z6X01wb2h2MmJMdGx5bXh3WFVUbmVEN2M4empIQkNFSi1fSG51U053eHdfOGlzT0NGMFpJWWdaZFVqcFdmalAtRHVKOTE2azJFMzBFU1VLTGJoeDlaSWpOckxWOU1G?oc=5",
      "publishedAt": "2026-12-08",
      "collectedAt": "2026-12-08T16:43:06+09:00"
    },
    {
      "title": "Wall Street drops as AI growth worries mount, Tesla tumbles",
      "press": "Yahoo Finance",
      "url": "https://news.google.com/rss/articles/CBMimgFBVV95cUxNQjB4NjVCSXFTQ3pTd0VQajVSN0dBVERLZm1WTDZXRHQ1UHpGXzZIVWdSek13NFJ6OUw3ek03RU84dkFYWVhXX094S2xDakh5Z0RVNE84NV9hTFBSb1ZlOHNSTUxKb2tJVGVETzMtYzJhb0ZJOUdjTEtFZEhQek0wQnVldTBoYlFWSklnSGRVZUc5MzBiMWxjNHBB?oc=5",
      "publishedAt": "2026-12-08",
      "collectedAt": "2026-12-08T16:43:06+09:00"
    },
    {
      "title": "THE CLOSING BELL: Nvidia and other tech stocks drag Wall Street lower as Tesla tumbles 10%",
      "press": "WPTF",
      "url": "https://news.google.com/rss/articles/CBMiT0FVX3lxTE93VTFnNkczdXBMazBRbmVHTUtadXRHS0lTZHRVUFRKRWFkWDdhYTJ2aVo4WDVRUUJJX2Y0aC1xMV83NnA0ZEpSY0VfUXFESWs?oc=5",
      "publishedAt": "2026-12-08",
      "collectedAt": "2026-12-08T16:43:06+09:00"
    }
  ]
};
