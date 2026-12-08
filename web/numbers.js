// 시황 현황판 숫자 파일 (GitHub Actions가 5분마다 자동 생성)
// - 시세: CNBC 시세 데이터(지연 시세일 수 있음), 뉴스: Google 뉴스 RSS
// - 가져오지 못한 지표는 이전 값을 그대로 두며, 그 값의 asOf·collectedAt이 함께 남는다.
window.MARKET_DATA = {
  "generatedAt": "2026-12-08T18:33:10+09:00",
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
      "collectedAt": "2026-12-08T18:33:10+09:00",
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
      "collectedAt": "2026-12-08T18:33:10+09:00",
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
      "collectedAt": "2026-12-08T18:33:10+09:00",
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
      "collectedAt": "2026-12-08T18:33:10+09:00",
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
      "collectedAt": "2026-12-08T18:33:10+09:00",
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
      "collectedAt": "2026-12-08T18:33:10+09:00",
      "note": ""
    },
    {
      "id": "usdkrw",
      "group": "환율",
      "name": "원/달러 (USD)",
      "unit": "원",
      "value": 1320.56,
      "change": 8.43,
      "changePct": 0.64,
      "open": 1312.36,
      "high": 1324.49,
      "low": 1312,
      "asOf": "2026-12-08 04:33 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "collectedAt": "2026-12-08T18:33:10+09:00",
      "note": ""
    },
    {
      "id": "jpykrw",
      "group": "환율",
      "name": "원/엔 (100엔)",
      "unit": "원",
      "value": 822.16,
      "change": 3.97,
      "changePct": 0.49,
      "open": 818.33,
      "high": 825.07,
      "low": 818.47,
      "asOf": "2026-12-08 04:33 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "collectedAt": "2026-12-08T18:33:10+09:00",
      "note": ""
    },
    {
      "id": "eurkrw",
      "group": "환율",
      "name": "원/유로 (EUR)",
      "unit": "원",
      "value": 1432.94,
      "change": 6.52,
      "changePct": 0.46,
      "open": 1425.63,
      "high": 1438.53,
      "low": 1426.25,
      "asOf": "2026-12-08 04:33 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "collectedAt": "2026-12-08T18:33:10+09:00",
      "note": ""
    },
    {
      "id": "us10y",
      "group": "채권금리",
      "name": "미국 국채 10년",
      "unit": "%",
      "value": 5.022,
      "change": 0.018,
      "changePct": "확인 필요",
      "open": 4.985,
      "high": 5.022,
      "low": 4.975,
      "asOf": "2026-12-08 04:33 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "collectedAt": "2026-12-08T18:33:10+09:00",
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
      "collectedAt": "2026-12-08T18:33:10+09:00",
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
      "collectedAt": "2026-12-08T18:33:10+09:00",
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
      "collectedAt": "2026-12-08T18:33:10+09:00",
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
      "collectedAt": "2026-12-08T18:33:10+09:00",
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
      "value": 3806.3,
      "change": 21.5,
      "changePct": 0.57,
      "open": 3805.2,
      "high": 3820.9,
      "low": 3786.6,
      "asOf": "2026-12-08 04:23 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "collectedAt": "2026-12-08T18:33:10+09:00",
      "note": ""
    },
    {
      "id": "silver",
      "group": "원자재",
      "name": "은",
      "unit": "달러/oz",
      "value": 45.95,
      "change": 0.88,
      "changePct": 1.96,
      "open": 45.38,
      "high": 46.23,
      "low": 45.21,
      "asOf": "2026-12-08 04:22 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "collectedAt": "2026-12-08T18:33:10+09:00",
      "note": ""
    },
    {
      "id": "wti",
      "group": "원자재",
      "name": "WTI 유가",
      "unit": "달러/배럴",
      "value": 81.76,
      "change": 0.17,
      "changePct": 0.21,
      "open": 81.32,
      "high": 82.39,
      "low": 80.8,
      "asOf": "2026-12-08 04:23 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "collectedAt": "2026-12-08T18:33:10+09:00",
      "note": ""
    },
    {
      "id": "btc",
      "group": "암호화폐",
      "name": "비트코인",
      "unit": "달러",
      "value": 47933.75,
      "change": 266.39,
      "changePct": 0.56,
      "open": 47660.87,
      "high": 48038.75,
      "low": 46519.37,
      "asOf": "2026-12-08 04:33 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "collectedAt": "2026-12-08T18:33:10+09:00",
      "note": ""
    },
    {
      "id": "eth",
      "group": "암호화폐",
      "name": "이더리움",
      "unit": "달러",
      "value": 1454.2,
      "change": -2.22,
      "changePct": -0.15,
      "open": 1456.34,
      "high": 1461.2,
      "low": 1422.97,
      "asOf": "2026-12-08 04:33 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "collectedAt": "2026-12-08T18:33:10+09:00",
      "note": ""
    },
    {
      "id": "bnb",
      "group": "암호화폐",
      "name": "BNB",
      "unit": "달러",
      "value": 451.02,
      "change": -15.32,
      "changePct": -3.29,
      "open": 466.34,
      "high": 466.39,
      "low": 444.18,
      "asOf": "2026-12-08 18:33 시세 (한국 시간, 24시간 기준)",
      "source": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "ohlcSource": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "collectedAt": "2026-12-08T18:33:10+09:00",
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
      "collectedAt": "2026-12-08T18:33:10+09:00",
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
      "collectedAt": "2026-12-08T18:33:10+09:00",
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
      "collectedAt": "2026-12-08T18:33:10+09:00",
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
      "collectedAt": "2026-12-08T18:33:10+09:00",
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
      "collectedAt": "2026-12-08T18:33:10+09:00",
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
      "collectedAt": "2026-12-08T18:33:10+09:00",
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
      "collectedAt": "2026-12-08T18:33:10+09:00",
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
      "collectedAt": "2026-12-08T18:33:10+09:00",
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
      "collectedAt": "2026-12-08T18:33:10+09:00",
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
      "collectedAt": "2026-12-08T18:33:10+09:00",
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
      "high": 187600,
      "low": 180300,
      "decimals": 0,
      "asOf": "2026-12-08 18:32 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "collectedAt": "2026-12-08T18:33:10+09:00",
      "note": "",
      "marketCap": "1,093조 8,387억원"
    },
    {
      "id": "kr-000660",
      "group": "한국 시총 TOP 10",
      "name": "2. SK하이닉스",
      "unit": "원",
      "value": 1267000,
      "change": 33000,
      "changePct": 2.67,
      "open": 1206000,
      "high": 1273000,
      "low": 1185000,
      "decimals": 0,
      "asOf": "2026-12-08 18:32 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "collectedAt": "2026-12-08T18:33:10+09:00",
      "note": "",
      "marketCap": "895조 5,145억원"
    },
    {
      "id": "kr-402340",
      "group": "한국 시총 TOP 10",
      "name": "3. SK스퀘어",
      "unit": "원",
      "value": 771000,
      "change": 4000,
      "changePct": 0.52,
      "open": 754000,
      "high": 778000,
      "low": 736000,
      "decimals": 0,
      "asOf": "2026-12-08 18:32 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "collectedAt": "2026-12-08T18:33:10+09:00",
      "note": "",
      "marketCap": "101조 7,134억원"
    },
    {
      "id": "kr-373220",
      "group": "한국 시총 TOP 10",
      "name": "4. LG에너지솔루션",
      "unit": "원",
      "value": 325500,
      "change": 23500,
      "changePct": 7.78,
      "open": 302000,
      "high": 328000,
      "low": 294500,
      "decimals": 0,
      "asOf": "2026-12-08 18:32 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "collectedAt": "2026-12-08T18:33:10+09:00",
      "note": "",
      "marketCap": "76조 1,670억원"
    },
    {
      "id": "kr-009150",
      "group": "한국 시총 TOP 10",
      "name": "5. 삼성전기",
      "unit": "원",
      "value": 968000,
      "change": 9000,
      "changePct": 0.94,
      "open": 931000,
      "high": 971000,
      "low": 915000,
      "decimals": 0,
      "asOf": "2026-12-08 18:32 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "collectedAt": "2026-12-08T18:33:10+09:00",
      "note": "",
      "marketCap": "72조 3,035억원"
    },
    {
      "id": "kr-207940",
      "group": "한국 시총 TOP 10",
      "name": "6. 삼성바이오로직스",
      "unit": "원",
      "value": 1358000,
      "change": 20000,
      "changePct": 1.49,
      "open": 1336000,
      "high": 1366500,
      "low": 1317000,
      "decimals": 0,
      "asOf": "2026-12-08 18:32 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "collectedAt": "2026-12-08T18:33:10+09:00",
      "note": "",
      "marketCap": "65조 9,458억원"
    },
    {
      "id": "kr-032830",
      "group": "한국 시총 TOP 10",
      "name": "7. 삼성생명",
      "unit": "원",
      "value": 276000,
      "change": 5500,
      "changePct": 2.03,
      "open": 268500,
      "high": 278000,
      "low": 265500,
      "decimals": 0,
      "asOf": "2026-12-08 18:32 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "collectedAt": "2026-12-08T18:33:10+09:00",
      "note": "",
      "marketCap": "55조 2,000억원"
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
      "asOf": "2026-12-08 18:32 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "collectedAt": "2026-12-08T18:33:10+09:00",
      "note": "",
      "marketCap": "55조 377억원"
    },
    {
      "id": "kr-105560",
      "group": "한국 시총 TOP 10",
      "name": "9. KB금융",
      "unit": "원",
      "value": 154500,
      "change": 5200,
      "changePct": 3.48,
      "open": 149300,
      "high": 157500,
      "low": 149100,
      "decimals": 0,
      "asOf": "2026-12-08 18:32 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "collectedAt": "2026-12-08T18:33:10+09:00",
      "note": "",
      "marketCap": "54조 7,993억원"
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
      "asOf": "2026-12-08 18:32 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/028260"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/028260"
      },
      "collectedAt": "2026-12-08T18:33:10+09:00",
      "note": "",
      "marketCap": "50조 9,206억원"
    }
  ],
  "news": [
    {
      "title": "'美 FOMC 경계감' 원·달러 환율, 5.8원 오른 1320.2원...외인 코스피 1조 순매도",
      "press": "베타뉴스",
      "url": "https://news.google.com/rss/articles/CBMiZEFVX3lxTFA1blFuRnZuQXN4Z201SThFWGF4aUJvdUlzQTZnTFlTS2V3dGhYdHZNTFJBTHBQSGh0T2Z6bHduT0swZ3B1LWx0aGZyODgzYjBsa3FNZlVZMG9RNVBld1BZWUxXSDc?oc=5",
      "publishedAt": "2026-12-08",
      "collectedAt": "2026-12-08T18:33:10+09:00"
    },
    {
      "title": "[외환-마감] FOMC 경계·外人 달러선물 대규모 매수에 1,320원대…5.80원↑",
      "press": "연합인포맥스",
      "url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE42WXB5aXZOV3ZOcTUxSXRkV1pGSGFIZTZsOWp5YXNic1JGenhyb2hOaURTOUIwTlZWdjYwMFN0NWwzQ1A0ZHh3dHdSOGlkZzlMY0ZtREw0UXhVc09Dek5NSHVsd1dka05lNUl0LXg5QXQ?oc=5",
      "publishedAt": "2026-12-08",
      "collectedAt": "2026-12-08T18:33:10+09:00"
    },
    {
      "title": "[마감시황] 코스피, 장중 200p 넘게 반등... 철강·이차전지 강세에 5300선 회복",
      "press": "시장경제신문",
      "url": "https://news.google.com/rss/articles/CBMicEFVX3lxTFAxTzg1R0ZyeE5vRWRsQm5QTHR1b1RPeDlzTF9ycEN4VlYtUWJHS09VTGZSYnREcktTQnVtbGQ5d296SEptaHoxS0V2ek5HWG0xeTZDakJGSHQ2UHhJX1FZbHhybzRIZkRqdTRZZEtTdzA?oc=5",
      "publishedAt": "2026-12-08",
      "collectedAt": "2026-12-08T18:33:10+09:00"
    },
    {
      "title": "[마감 시황] 코스피, 美 기술주 급락에도 2% 상승…외국인 1조원 순매도에 반등 지속성은 '미지수'",
      "press": "폴리뉴스 Polinews",
      "url": "https://news.google.com/rss/articles/CBMibkFVX3lxTE55X1cwMWV6R3hqaTdPSkV6bmR4U3BRUTNnYkN4bUhFb2ZWLUhUWmRqWENza0RhdDdCT1ozcUFSTDFCQ01QdUJyamJNS0wwVGRyZzlSMUphR2NzYWkwczhiT0Vqd3RZQWZYV1Z3blpR?oc=5",
      "publishedAt": "2026-12-08",
      "collectedAt": "2026-12-08T18:33:10+09:00"
    },
    {
      "title": "[마감시황] \"번스타인 쇼크도 이겼다\"...기타법인 순매수에 코스피 2% 반등",
      "press": "한국경제",
      "url": "https://news.google.com/rss/articles/CBMiWkFVX3lxTE5wNHFRbG5jd195bTIzUHd4MzVoOUtMYzZEVVVINllQUGxKZFV6VmUwZi1heXd0aUt2NkduRWNRM3VJZEdBUVpVb2Mya2l5OGFydWd6dEVmM2VBUQ?oc=5",
      "publishedAt": "2026-12-08",
      "collectedAt": "2026-12-08T18:33:10+09:00"
    },
    {
      "title": "[마감시황]기관 매수에 코스피 5300선 탈환…반도체 숨고르기, 이차전지 급등",
      "press": "아주경제",
      "url": "https://news.google.com/rss/articles/CBMiWkFVX3lxTE5uLXAyaHVWcE80djYzTVdOYmlxRjZrVlRpNXhZTXI5NkNfeWNhNXI2X2xpWGxkc2ItOEh6QXNQekpqM2FaeXZLY2syYXpDVktEU2tlb3lWcFpHd9IBWEFVX3lxTFBkVTU2T3dQajM3RWJRdllrUGstY05DdTcyR1B5ZW8wOXJaVTJFNEk4SmdtSGt3QzZFN2x4NkdyUzVGT1FsVU1SNmN2UWFzRFRDamdqSTVRYzM?oc=5",
      "publishedAt": "2026-12-08",
      "collectedAt": "2026-12-08T18:33:10+09:00"
    },
    {
      "title": "[마감시황] 코스피 2% 반등…기관 매수에 비반도체 순환매",
      "press": "자본시장뉴스",
      "url": "https://news.google.com/rss/articles/CBMiZ0FVX3lxTFBSbXN1M2Y3M0lwM1VsUGk4THRQbVhVcnVPeVdJZ1k4dEFwR19LeWlMVzB2RUdYckZidTBZWHVLNUJidXhubWRSSm5qYVhCZ0ZvR3EzRjBiNFhIUUQ2RnktVTBBZDRGaTQ?oc=5",
      "publishedAt": "2026-12-08",
      "collectedAt": "2026-12-08T18:33:10+09:00"
    },
    {
      "title": "외국인 1조원 매도에도 코스피 5328 마감…반도체·이차전지주 반등",
      "press": "https://www.theconnectmoney.com/",
      "url": "https://news.google.com/rss/articles/CBMiYEFVX3lxTFBLdTNXYnJlVXhVbFZvSW9nTjI3RVVZQlpIRnZqSHRrNzhvMnhEYnQ2SFRCM0F2Sm1vRmMzNEdzc25HQlBqVE0yYks3WU9DYlBTVDlDS044V0VFU2E4dnBDOQ?oc=5",
      "publishedAt": "2026-12-08",
      "collectedAt": "2026-12-08T18:33:10+09:00"
    },
    {
      "title": "[외환] FOMC 앞 달러 매수…원·달러 1320원대 복귀",
      "press": "자본시장뉴스",
      "url": "https://news.google.com/rss/articles/CBMiZ0FVX3lxTFAtc0t5QzljVFh6LVdBSXBBaEhHMERITl9XX2hwVjFsMmM0cXA1OVJSOGYxSzNIcDJwMDRkQlh1azF2eVU4ZjN4cWJlY1BTMWhWa3R5TTRiWjZJMTdFcEJBdVdBakJKSkk?oc=5",
      "publishedAt": "2026-12-08",
      "collectedAt": "2026-12-08T18:33:10+09:00"
    },
    {
      "title": "달러·원 환율, 장 초반 1313원대 하락 후 반등…1320.2원 마감",
      "press": "www.2news.co.kr",
      "url": "https://news.google.com/rss/articles/CBMiaEFVX3lxTE45Y19DZ2dyUTBoVDk0aVVFV3FxNF85Z2ZaUE9KeXM1d2tyY09nSUh0N0JaVUZOMmZleHg1RGJ0cFgzRzh0R1dObnZHS0QwVnh2WnI1R3VlRng0YXhpdF9hZ29wTVdGUkRU?oc=5",
      "publishedAt": "2026-12-08",
      "collectedAt": "2026-12-08T18:33:10+09:00"
    },
    {
      "title": "원/달러 환율 5.8원 오른 1,320.2원…미국 FOMC 경계감",
      "press": "연합뉴스",
      "url": "https://news.google.com/rss/articles/CBMiW0FVX3lxTE1mTW1xMDZVdHhFcS1kR09fdmNwMGNoX3BuYmt6MUlaU0pwZjUxYXVfbkkwNjRfLVUtV2NJcWFJSXN4Z1FHZjhRbHJ4X3lJZndZZjhSZ0NFYktxcXPSAWBBVV95cUxNNHhpQ0VhQzN6Um1XTEY0TElqNHZ0QnVKN01GeEtkM3NvQ1BYMnowa2JqVkhWeG1rZFBrLVVXNjdROFFITXpHXzAyUjNzdGllendFT2wzcklpenNLbklGMTQ?oc=5",
      "publishedAt": "2026-12-08",
      "collectedAt": "2026-12-08T18:33:10+09:00"
    },
    {
      "title": "SK하닉 자사주 매입이 구원투수?…코스피 2% 상승 마감 [시황]",
      "press": "데일리안",
      "url": "https://news.google.com/rss/articles/CBMijAJBVV95cUxPLTA3NnZzSFA0QzduRUhabmp6d28yZ3BrTVF0dm1xNjFJUUE1SXBnYTdmYzBwbklSN3dwYl9QeDU5c3pNMXhIbDhfS1VrOFpaVXRna2UtTExCWEZWOG5CZGxTa1BySXNtX0dWcWNkdGlmUHVJWi1nYllBMy03ejY1c3ZIQzFTS3ZQNU9SLUhGOE1QSmIzeXF6dW11eVVfZ2JCd0hrakRvY1QybGRhT3N5R1VwWEdhQVFiM2l1QmxhUlNrQWQ3OXR4YTR2T1hMVEU3MDdDLTQ2VlVzTnJkaDVSU1BIazNrMjV1aEJtUVlER0otcm1uR0Rwb0dJS0N5RkN5ZmdBRHJWd3lROU5u?oc=5",
      "publishedAt": "2026-12-08",
      "collectedAt": "2026-12-08T18:33:10+09:00"
    },
    {
      "title": "Wall Street extends the trading day, faces test of overnight liquidity",
      "press": "Reuters",
      "url": "https://news.google.com/rss/articles/CBMioAFBVV95cUxOYmNoYVFYNUZLNExjdkptakF3ZG56TTdFN0Rkck8wY2JqVENNZF9GSnZvdEw4UmtKQmc0NDlVWkNwN1Z6X01wb2h2MmJMdGx5bXh3WFVUbmVEN2M4empIQkNFSi1fSG51U053eHdfOGlzT0NGMFpJWWdaZFVqcFdmalAtRHVKOTE2azJFMzBFU1VLTGJoeDlaSWpOckxWOU1G?oc=5",
      "publishedAt": "2026-12-08",
      "collectedAt": "2026-12-08T18:33:10+09:00"
    },
    {
      "title": "Wall Street drops as AI growth worries mount, Tesla tumbles",
      "press": "Yahoo Finance",
      "url": "https://news.google.com/rss/articles/CBMimgFBVV95cUxNQjB4NjVCSXFTQ3pTd0VQajVSN0dBVERLZm1WTDZXRHQ1UHpGXzZIVWdSek13NFJ6OUw3ek03RU84dkFYWVhXX094S2xDakh5Z0RVNE84NV9hTFBSb1ZlOHNSTUxKb2tJVGVETzMtYzJhb0ZJOUdjTEtFZEhQek0wQnVldTBoYlFWSklnSGRVZUc5MzBiMWxjNHBB?oc=5",
      "publishedAt": "2026-12-08",
      "collectedAt": "2026-12-08T18:33:10+09:00"
    },
    {
      "title": "THE CLOSING BELL: Nvidia and other tech stocks drag Wall Street lower as Tesla tumbles 10%",
      "press": "WPTF",
      "url": "https://news.google.com/rss/articles/CBMiT0FVX3lxTE93VTFnNkczdXBMazBRbmVHTUtadXRHS0lTZHRVUFRKRWFkWDdhYTJ2aVo4WDVRUUJJX2Y0aC1xMV83NnA0ZEpSY0VfUXFESWs?oc=5",
      "publishedAt": "2026-12-08",
      "collectedAt": "2026-12-08T18:33:10+09:00"
    }
  ]
};
