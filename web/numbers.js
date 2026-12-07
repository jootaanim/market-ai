// 시황 현황판 숫자 파일 (GitHub Actions가 5분마다 자동 생성)
// - 시세: CNBC 시세 데이터(지연 시세일 수 있음), 뉴스: Google 뉴스 RSS
// - 가져오지 못한 지표는 이전 값을 그대로 두며, 그 값의 asOf·collectedAt이 함께 남는다.
window.MARKET_DATA = {
  "generatedAt": "2026-12-07T19:04:42+09:00",
  "metrics": [
    {
      "id": "kospi",
      "group": "주식",
      "name": "코스피",
      "unit": "pt",
      "value": 5223.94,
      "change": -17.61,
      "changePct": -0.34,
      "open": 5341.38,
      "high": 5341.44,
      "low": 5128.12,
      "asOf": "2026-12-07 종가 (한국 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "collectedAt": "2026-12-07T19:04:42+09:00",
      "note": ""
    },
    {
      "id": "kosdaq",
      "group": "주식",
      "name": "코스닥",
      "unit": "pt",
      "value": 707.27,
      "change": -4.12,
      "changePct": -0.58,
      "open": 723.38,
      "high": 728.71,
      "low": 699.57,
      "asOf": "2026-12-07 종가 (한국 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "collectedAt": "2026-12-07T19:04:42+09:00",
      "note": ""
    },
    {
      "id": "sp500",
      "group": "주식",
      "name": "S&P 500",
      "unit": "pt",
      "value": 7297.07,
      "change": -108.91,
      "changePct": -1.47,
      "open": 7351.69,
      "high": 7372.14,
      "low": 7269.2,
      "asOf": "2026-12-05 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "collectedAt": "2026-12-07T19:04:42+09:00",
      "note": ""
    },
    {
      "id": "nasdaq",
      "group": "주식",
      "name": "나스닥 종합",
      "unit": "pt",
      "value": 24186.78,
      "change": -586.24,
      "changePct": -2.37,
      "open": 24379.66,
      "high": 24531.22,
      "low": 24063.13,
      "asOf": "2026-12-04 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "collectedAt": "2026-12-07T19:04:42+09:00",
      "note": ""
    },
    {
      "id": "dow",
      "group": "주식",
      "name": "다우 존스",
      "unit": "pt",
      "value": 50760.79,
      "change": -396.08,
      "changePct": -0.77,
      "open": 51143.43,
      "high": 51372.54,
      "low": 50641.45,
      "asOf": "2026-12-04 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "collectedAt": "2026-12-07T19:04:42+09:00",
      "note": ""
    },
    {
      "id": "ndx",
      "group": "주식",
      "name": "나스닥 100",
      "unit": "pt",
      "value": 26895.39,
      "change": -715.61,
      "changePct": -2.59,
      "open": 27119.58,
      "high": 27274.09,
      "low": 26791.53,
      "asOf": "2026-12-04 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "collectedAt": "2026-12-07T19:04:42+09:00",
      "note": ""
    },
    {
      "id": "usdkrw",
      "group": "환율",
      "name": "원/달러 (USD)",
      "unit": "원",
      "value": 1311.59,
      "change": -6.51,
      "changePct": -0.49,
      "open": 1317.32,
      "high": 1320.04,
      "low": 1310.3,
      "asOf": "2026-12-07 05:04 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "collectedAt": "2026-12-07T19:04:42+09:00",
      "note": ""
    },
    {
      "id": "jpykrw",
      "group": "환율",
      "name": "원/엔 (100엔)",
      "unit": "원",
      "value": 817.34,
      "change": -3.04,
      "changePct": -0.37,
      "open": 820.28,
      "high": 821.38,
      "low": 815.95,
      "asOf": "2026-12-07 05:04 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "collectedAt": "2026-12-07T19:04:42+09:00",
      "note": ""
    },
    {
      "id": "eurkrw",
      "group": "환율",
      "name": "원/유로 (EUR)",
      "unit": "원",
      "value": 1423.86,
      "change": -3.12,
      "changePct": -0.22,
      "open": 1425.53,
      "high": 1428.28,
      "low": 1420.27,
      "asOf": "2026-12-07 05:04 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "collectedAt": "2026-12-07T19:04:42+09:00",
      "note": ""
    },
    {
      "id": "us10y",
      "group": "채권금리",
      "name": "미국 국채 10년",
      "unit": "%",
      "value": 5.028,
      "change": 0.006,
      "changePct": "확인 필요",
      "open": 5.032,
      "high": 5.04,
      "low": 4.998,
      "asOf": "2026-12-07 05:04 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "collectedAt": "2026-12-07T19:04:42+09:00",
      "note": "금리는 등락률 미사용"
    },
    {
      "id": "kr3y",
      "group": "채권금리",
      "name": "한국 국고채 3년",
      "unit": "%",
      "value": 3.702,
      "change": -0.038,
      "changePct": "확인 필요",
      "open": 3.736,
      "high": 3.742,
      "low": 3.702,
      "asOf": "2026-12-07 16:18 시세 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "collectedAt": "2026-12-07T19:04:42+09:00",
      "note": "금리는 등락률 미사용"
    },
    {
      "id": "krcorp3y",
      "group": "채권금리",
      "name": "한국 회사채 3년 (AA-)",
      "unit": "%",
      "value": 4.379,
      "change": -0.026,
      "changePct": "확인 필요",
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-07 일별 금리 (한국은행)",
      "source": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "ohlcSource": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "collectedAt": "2026-12-07T19:04:42+09:00",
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
      "asOf": "2026-12-05 일별 금리 (한국은행)",
      "source": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "ohlcSource": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "collectedAt": "2026-12-07T19:04:42+09:00",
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
      "collectedAt": "2026-12-07T19:04:42+09:00",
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
      "value": 3797,
      "change": 13.7,
      "changePct": 0.36,
      "open": 3825.6,
      "high": 3847.8,
      "low": 3778,
      "asOf": "2026-12-07 04:54 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "collectedAt": "2026-12-07T19:04:42+09:00",
      "note": ""
    },
    {
      "id": "silver",
      "group": "원자재",
      "name": "은",
      "unit": "달러/oz",
      "value": 45.98,
      "change": -0.14,
      "changePct": -0.3,
      "open": 46.62,
      "high": 47.41,
      "low": 45.66,
      "asOf": "2026-12-07 04:54 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "collectedAt": "2026-12-07T19:04:42+09:00",
      "note": ""
    },
    {
      "id": "wti",
      "group": "원자재",
      "name": "WTI 유가",
      "unit": "달러/배럴",
      "value": 83.87,
      "change": 0.72,
      "changePct": 0.87,
      "open": 83.37,
      "high": 84.86,
      "low": 82.83,
      "asOf": "2026-12-07 04:54 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "collectedAt": "2026-12-07T19:04:42+09:00",
      "note": ""
    },
    {
      "id": "btc",
      "group": "암호화폐",
      "name": "비트코인",
      "unit": "달러",
      "value": 47965.65,
      "change": 1211.75,
      "changePct": 2.59,
      "open": 46751.25,
      "high": 48715.1,
      "low": 45577.39,
      "asOf": "2026-12-07 05:04 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "collectedAt": "2026-12-07T19:04:42+09:00",
      "note": ""
    },
    {
      "id": "eth",
      "group": "암호화폐",
      "name": "이더리움",
      "unit": "달러",
      "value": 1498.03,
      "change": 47.05,
      "changePct": 3.24,
      "open": 1450.98,
      "high": 1516.85,
      "low": 1415.87,
      "asOf": "2026-12-07 05:04 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "collectedAt": "2026-12-07T19:04:42+09:00",
      "note": ""
    },
    {
      "id": "bnb",
      "group": "암호화폐",
      "name": "BNB",
      "unit": "달러",
      "value": 462.46,
      "change": 18.76,
      "changePct": 4.23,
      "open": 443.7,
      "high": 468.8,
      "low": 441.66,
      "asOf": "2026-12-07 19:04 시세 (한국 시간, 24시간 기준)",
      "source": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "ohlcSource": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "collectedAt": "2026-12-07T19:04:42+09:00",
      "note": "USDT 기준 시세"
    },
    {
      "id": "us-aapl",
      "group": "미국 시총 TOP 10",
      "name": "1. 애플 · AAPL",
      "unit": "달러",
      "value": 345.87,
      "change": -0.98,
      "changePct": -0.28,
      "open": 349.76,
      "high": 350.92,
      "low": 344.27,
      "asOf": "2026-12-04 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "collectedAt": "2026-12-07T19:04:42+09:00",
      "note": "",
      "marketCap": "5.03조 달러"
    },
    {
      "id": "us-googl",
      "group": "미국 시총 TOP 10",
      "name": "2. 알파벳 · GOOGL",
      "unit": "달러",
      "value": 285.17,
      "change": -6.54,
      "changePct": -2.24,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-04 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "collectedAt": "2026-12-07T19:04:42+09:00",
      "note": "",
      "marketCap": "3.42조 달러"
    },
    {
      "id": "us-nvda",
      "group": "미국 시총 TOP 10",
      "name": "3. 엔비디아 · NVDA",
      "unit": "달러",
      "value": 138.81,
      "change": -11.76,
      "changePct": -7.81,
      "open": 140.05,
      "high": 141.18,
      "low": 136.51,
      "asOf": "2026-12-04 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "collectedAt": "2026-12-07T19:04:42+09:00",
      "note": "",
      "marketCap": "3.35조 달러"
    },
    {
      "id": "us-msft",
      "group": "미국 시총 TOP 10",
      "name": "4. 마이크로소프트 · MSFT",
      "unit": "달러",
      "value": 450,
      "change": -17.11,
      "changePct": -3.66,
      "open": 457.95,
      "high": 459.16,
      "low": 446.13,
      "asOf": "2026-12-04 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "collectedAt": "2026-12-07T19:04:42+09:00",
      "note": "",
      "marketCap": "3.34조 달러"
    },
    {
      "id": "us-amzn",
      "group": "미국 시총 TOP 10",
      "name": "5. 아마존 · AMZN",
      "unit": "달러",
      "value": 254.52,
      "change": -4.26,
      "changePct": -1.65,
      "open": 255.93,
      "high": 259.43,
      "low": 252.33,
      "asOf": "2026-12-04 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "collectedAt": "2026-12-07T19:04:42+09:00",
      "note": "",
      "marketCap": "2.75조 달러"
    },
    {
      "id": "us-meta",
      "group": "미국 시총 TOP 10",
      "name": "6. 메타 · META",
      "unit": "달러",
      "value": 625.7,
      "change": -1.81,
      "changePct": -0.29,
      "open": 631.17,
      "high": 651.29,
      "low": 622.45,
      "asOf": "2026-12-04 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "collectedAt": "2026-12-07T19:04:42+09:00",
      "note": "",
      "marketCap": "1.62조 달러"
    },
    {
      "id": "us-tsla",
      "group": "미국 시총 TOP 10",
      "name": "7. 테슬라 · TSLA",
      "unit": "달러",
      "value": 410.65,
      "change": -14.11,
      "changePct": -3.32,
      "open": 420.31,
      "high": 424.57,
      "low": 408.35,
      "asOf": "2026-12-04 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "collectedAt": "2026-12-07T19:04:42+09:00",
      "note": "",
      "marketCap": "1.62조 달러"
    },
    {
      "id": "us-avgo",
      "group": "미국 시총 TOP 10",
      "name": "8. 브로드컴 · AVGO",
      "unit": "달러",
      "value": 317.18,
      "change": -26.9,
      "changePct": -7.82,
      "open": 328.03,
      "high": 328.92,
      "low": 312.8,
      "asOf": "2026-12-04 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "collectedAt": "2026-12-07T19:04:42+09:00",
      "note": "",
      "marketCap": "1.51조 달러"
    },
    {
      "id": "us-lly",
      "group": "미국 시총 TOP 10",
      "name": "9. 일라이 릴리 · LLY",
      "unit": "달러",
      "value": 1424.07,
      "change": 33.12,
      "changePct": 2.38,
      "open": 1416.07,
      "high": 1436.99,
      "low": 1397,
      "asOf": "2026-12-04 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "collectedAt": "2026-12-07T19:04:42+09:00",
      "note": "",
      "marketCap": "1.34조 달러"
    },
    {
      "id": "us-brkb",
      "group": "미국 시총 TOP 10",
      "name": "10. 버크셔 해서웨이 · BRK.B",
      "unit": "달러",
      "value": 581.95,
      "change": 7.49,
      "changePct": 1.3,
      "open": 581.25,
      "high": 585,
      "low": 578.37,
      "asOf": "2026-12-04 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "collectedAt": "2026-12-07T19:04:42+09:00",
      "note": "",
      "marketCap": "1.26조 달러"
    },
    {
      "id": "kr-005930",
      "group": "한국 시총 TOP 10",
      "name": "1. 삼성전자",
      "unit": "원",
      "value": 186300,
      "change": -2500,
      "changePct": -1.32,
      "open": 191000,
      "high": 193900,
      "low": 183100,
      "decimals": 0,
      "asOf": "2026-12-07 19:04 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "collectedAt": "2026-12-07T19:04:42+09:00",
      "note": "",
      "marketCap": "1,089조 1,617억원"
    },
    {
      "id": "kr-000660",
      "group": "한국 시총 TOP 10",
      "name": "2. SK하이닉스",
      "unit": "원",
      "value": 1233000,
      "change": -20000,
      "changePct": -1.6,
      "open": 1285000,
      "high": 1290000,
      "low": 1207000,
      "decimals": 0,
      "asOf": "2026-12-07 19:04 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "collectedAt": "2026-12-07T19:04:42+09:00",
      "note": "",
      "marketCap": "871조 4,833억원"
    },
    {
      "id": "kr-402340",
      "group": "한국 시총 TOP 10",
      "name": "3. SK스퀘어",
      "unit": "원",
      "value": 769000,
      "change": -24000,
      "changePct": -3.03,
      "open": 807000,
      "high": 815000,
      "low": 749000,
      "decimals": 0,
      "asOf": "2026-12-07 19:04 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "collectedAt": "2026-12-07T19:04:42+09:00",
      "note": "",
      "marketCap": "101조 4,496억원"
    },
    {
      "id": "kr-009150",
      "group": "한국 시총 TOP 10",
      "name": "4. 삼성전기",
      "unit": "원",
      "value": 964000,
      "change": -1000,
      "changePct": -0.1,
      "open": 980000,
      "high": 1015000,
      "low": 938000,
      "decimals": 0,
      "asOf": "2026-12-07 19:04 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "collectedAt": "2026-12-07T19:04:42+09:00",
      "note": "",
      "marketCap": "72조 47억원"
    },
    {
      "id": "kr-373220",
      "group": "한국 시총 TOP 10",
      "name": "5. LG에너지솔루션",
      "unit": "원",
      "value": 304000,
      "change": -6500,
      "changePct": -2.09,
      "open": 313000,
      "high": 317000,
      "low": 293500,
      "decimals": 0,
      "asOf": "2026-12-07 19:04 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "collectedAt": "2026-12-07T19:04:42+09:00",
      "note": "",
      "marketCap": "71조 1,360억원"
    },
    {
      "id": "kr-207940",
      "group": "한국 시총 TOP 10",
      "name": "6. 삼성바이오로직스",
      "unit": "원",
      "value": 1335000,
      "change": 21000,
      "changePct": 1.6,
      "open": 1321000,
      "high": 1343000,
      "low": 1303000,
      "decimals": 0,
      "asOf": "2026-12-07 19:04 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "collectedAt": "2026-12-07T19:04:42+09:00",
      "note": "",
      "marketCap": "64조 8,289억원"
    },
    {
      "id": "kr-005380",
      "group": "한국 시총 TOP 10",
      "name": "7. 현대차",
      "unit": "원",
      "value": 268500,
      "change": -1000,
      "changePct": -0.37,
      "open": 269500,
      "high": 272500,
      "low": 261000,
      "decimals": 0,
      "asOf": "2026-12-07 19:04 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "collectedAt": "2026-12-07T19:04:42+09:00",
      "note": "",
      "marketCap": "54조 6,308억원"
    },
    {
      "id": "kr-032830",
      "group": "한국 시총 TOP 10",
      "name": "8. 삼성생명",
      "unit": "원",
      "value": 272500,
      "change": 1500,
      "changePct": 0.55,
      "open": 275000,
      "high": 280000,
      "low": 263500,
      "decimals": 0,
      "asOf": "2026-12-07 19:04 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "collectedAt": "2026-12-07T19:04:42+09:00",
      "note": "",
      "marketCap": "54조 5,000억원"
    },
    {
      "id": "kr-105560",
      "group": "한국 시총 TOP 10",
      "name": "9. KB금융",
      "unit": "원",
      "value": 149600,
      "change": 300,
      "changePct": 0.2,
      "open": 149900,
      "high": 151400,
      "low": 147000,
      "decimals": 0,
      "asOf": "2026-12-07 19:04 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "collectedAt": "2026-12-07T19:04:42+09:00",
      "note": "",
      "marketCap": "53조 613억원"
    },
    {
      "id": "kr-068270",
      "group": "한국 시총 TOP 10",
      "name": "10. 셀트리온",
      "unit": "원",
      "value": 217000,
      "change": -1000,
      "changePct": -0.46,
      "open": 218000,
      "high": 221500,
      "low": 215500,
      "decimals": 0,
      "asOf": "2026-12-07 19:04 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/068270"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/068270"
      },
      "collectedAt": "2026-12-07T19:04:42+09:00",
      "note": "",
      "marketCap": "50조 3,720억원"
    }
  ],
  "news": [
    {
      "title": "[외환-마감] 네고 파워로 1,310원 초반대…2년 2개월 만에 최저",
      "press": "연합인포맥스",
      "url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE5wVU0zcnB3NE0xWFJkN1NFOEJnb1RiQUFtanBTUVdhQUZ1bXdycC1CTWMweWVwYm5wUGh2cnFmVHJGTEJHNlFhR2dCdEVqbkdLQTZaTDlqSXVkbjNEMlI1elMwYTRxTVgyOGVBcU9UUjE?oc=5",
      "publishedAt": "2026-12-07",
      "collectedAt": "2026-12-07T19:04:42+09:00"
    },
    {
      "title": "반도체發 달러 매도에 환율 1314원 마감…2년 2개월만 ‘최저’",
      "press": "이데일리",
      "url": "https://news.google.com/rss/articles/CBMigAFBVV95cUxNdEVJNmliZFdWRGNRU2Y0Q0lvSlI1ZF9xVDFrazdjTjZuS3V5NW0td0NVYmhpLUxSUkROSmpQQk95Uk5QQWVnOE5MLXQtVmNKQTAzUy1yTGh2RXJWQTJVeGJCZkJlc0l4bVM4aWZkTEVsY0prWFlwVkp1SG1tU0JlRQ?oc=5",
      "publishedAt": "2026-12-07",
      "collectedAt": "2026-12-07T19:04:42+09:00"
    },
    {
      "title": "코스피, 외인·기관 순매도에 5220선 하락 마감",
      "press": "한국금융경제신문",
      "url": "https://news.google.com/rss/articles/CBMibEFVX3lxTE1QdkRNWEJwN2RhaFZKVklVT2NCa2V6blYwVzllWC1ON0dsZHZjME9jYzRqZnlUS1VLb0hfRDUtWmRyazBITnN0R0hzSm9HQ3hOdjk4SU1FblgxR0hoTFVLMjFkRlJPY2tMOFk3btIBcEFVX3lxTFA5Q3oybmducXZ6bDNUWURFQmFNUGY1QUcydXE2dDlwWGVkNlpERkhPbmtod3k3V0lMNDVoZ1l4NE5lcWFmQldsSFBIWTdVa0ZwMHE1dXBPLTI4X0dTc0o1anJiOTh2Rm52NXh2WE1uY2k?oc=5",
      "publishedAt": "2026-12-07",
      "collectedAt": "2026-12-07T19:04:42+09:00"
    },
    {
      "title": "코스피, FOMC 앞두고 5,223.94 '약보합'…원·달러 환율은 8.3원↓",
      "press": "청년일보",
      "url": "https://news.google.com/rss/articles/CBMiZ0FVX3lxTE45cjJ3ajg1Y1E2eEM5T0hEei1RclNBTmNwMDNwN180NEc4WkROMTFzNVhzTG1Za3QwMU11dEVqOHlCZERWWkp0VGdvOWJuYVZZY1dwdDdhNzlZa0p3QTlEZ2UzeEJ4X0E?oc=5",
      "publishedAt": "2026-12-07",
      "collectedAt": "2026-12-07T19:04:42+09:00"
    },
    {
      "title": "[KDF 시황] 코스피, 등락 끝 0.34% 내린 5223.94 마감… 기타법인 순매수가 하방 지지",
      "press": "한국면세뉴스",
      "url": "https://news.google.com/rss/articles/CBMiakFVX3lxTFBvWUtyRHMzS0hIYTNzS3BuMm5EZkwwcWRiY1NzbndLMmZXa04xdTA5MTZFb0dIQmpYbUJUYkt4Vmlqc2xhM1NvVm9vekhnOWpWbEE2VUd2X2dkamFvU052X2I4a0otNWMwbHc?oc=5",
      "publishedAt": "2026-12-07",
      "collectedAt": "2026-12-07T19:04:42+09:00"
    },
    {
      "title": "[마감시황] 외국인·기관 매도에 반등 꺾인 코스피…2거래일 연속 하락",
      "press": "신아일보",
      "url": "https://news.google.com/rss/articles/CBMicEFVX3lxTFBWSHRvRHVndlZTQWI2VEVva05XbldjejV3cVd4SVc4eHVocDFkcmFoWUlVUUVCTmZ6aDgyXzFBX1V4N1FPV3REanl3anJKaUdzbGhEZFV3bnV0WElMOUl5OUtSUF81RXVUZ2tIekxtZGE?oc=5",
      "publishedAt": "2026-12-07",
      "collectedAt": "2026-12-07T19:04:42+09:00"
    },
    {
      "title": "달러·원 환율 1314.4원 마감…2년 2개월 만에 연중 최저치 경신",
      "press": "https://www.2news.co.kr/",
      "url": "https://news.google.com/rss/articles/CBMiaEFVX3lxTE9QakhuLU5QRzlNMkdyQUZFd1hhWktDLWlTWnM1c0FvMjZtcjBlRWcxVEdROXBmZkNjZHZRUGV5VlNJSXQyUHVhNFRISGh6S1g2dS12QmRhcEpzN1VfZVpoUVFOWlRocnBu?oc=5",
      "publishedAt": "2026-12-07",
      "collectedAt": "2026-12-07T19:04:42+09:00"
    },
    {
      "title": "[마감시황] 코스피·코스닥, 상승 출발 후 동반 하락...반도체주 약세",
      "press": "한양경제",
      "url": "https://news.google.com/rss/articles/CBMickFVX3lxTFBsaU1yVGVpTW02LWVrcGFpT1VIaE5LbHQ1c2RaTGlnVWtHWF9VQ1ptbkZwZW5BSmdYTXV4UW5vcnE2NldLVzJSTlhfOWVxT05LQ2RibHMtSGg2UElKN00zSjQ3LVdRY2JERmpRNU1tYUduZw?oc=5",
      "publishedAt": "2026-12-07",
      "collectedAt": "2026-12-07T19:04:42+09:00"
    },
    {
      "title": "코스피, AI 정체 우려·FOMC 경계감에 5220선 소폭 하락 마감 [시황종합]",
      "press": "https://www.2news.co.kr/",
      "url": "https://news.google.com/rss/articles/CBMiaEFVX3lxTE94YTdrMTNWbVMzeEdrTmJVb1NDOVZTX1Nxc044UnUxMHdEanFnc1BROGF0amNRV0NPVXlobURZYm02SUhITHFncWNSS1lYZ1NSRm5XYTI3UnYxbXlJb01pbU9qdkliaVZf?oc=5",
      "publishedAt": "2026-12-07",
      "collectedAt": "2026-12-07T19:04:42+09:00"
    },
    {
      "title": "(마감시황) 코스피, 힘겨루기 끝 5,220선 후퇴…外人 5800억 순매도",
      "press": "뉴스투데이",
      "url": "https://news.google.com/rss/articles/CBMiXkFVX3lxTFBRbko3NC1wc1dMUzdwN2p5T1dzTGZOV2RVWHNuc3pSVGNSclg2akd6NThqY2ZmRHZUUVRnSjAzQWpabzU5dGM0Q2JtdXdGY2hNNV94VHpHUHduUHlsZVE?oc=5",
      "publishedAt": "2026-12-07",
      "collectedAt": "2026-12-07T19:04:42+09:00"
    },
    {
      "title": "\"FOMC 앞두고 몸 사리는 외인\"…코스피 5220선 약보합 마감 [시황]",
      "press": "데일리안",
      "url": "https://news.google.com/rss/articles/CBMi-AFBVV95cUxQQzJzbW42dWgySVVucXlHRExfWUxQSGdMMmtPQzhWbzZVYUVuYW8yVjcwUGg3YkF2eHhqRTlWcTNJOXU4bkY2WUhrdmZYZ1BhSG5rN0wxa2dsMlFYdW50ZGZVclF1WFF2TEd1YUVoLUpNNVVRZUpydmVyOWRMTktNNFlzTWliLVFleXB1US10ZlI3Z3V6ZzZoZkIzZVg1WWlaaDZUOWhwNzdiQlpMZm8ybnhUSEFxanpmc3lsb3RaWlFKUldXTXhDZ3JFeVI1QWhEdzVwSG9EcjhKY2JNVEYxNlBhSDRheURDUGp1UTlTMnUwcHJrRWtOSw?oc=5",
      "publishedAt": "2026-12-07",
      "collectedAt": "2026-12-07T19:04:42+09:00"
    },
    {
      "title": "[마감시황] AI 우려에 출렁인 증시, 코스피·코스닥 동반 하락 마감",
      "press": "중앙이코노미뉴스",
      "url": "https://news.google.com/rss/articles/CBMickFVX3lxTE1tWkMyblF6Si1ET0Nod25WYWhMWkVoaFc3ZjBvODh3NFZGak93eUtCZUNraHdqVVlqZ21jaTlNaW1FUXhPaUNDd1E4NHZlNFVMVHUtNGgxR3FjSlhGNnVpOHdEZEdyRmNVZlV6MDVvVFhOZw?oc=5",
      "publishedAt": "2026-12-07",
      "collectedAt": "2026-12-07T19:04:42+09:00"
    },
    {
      "title": "Wall Street Moves to 23-Hour Trading Tonight",
      "press": "STL.News",
      "url": "https://news.google.com/rss/articles/CBMidEFVX3lxTFBweFFhenJHQnJkUXRQeUgtNDhUYm9DVE1KcHhNYkY2RUNzLVo4M0RtMmw5dXJYVGxLRDlCRXBvb1FqOUxyNG1Bd05WY2JzRk80UkVEX3NiSGxlc1Z3VnpBVGtna0ZpbEFvZTQtOXc5NHNfdzlC?oc=5",
      "publishedAt": "2026-12-07",
      "collectedAt": "2026-12-07T19:04:42+09:00"
    },
    {
      "title": "Wall Street’s opening bell sounds a different tune as 23 hours-a-day trading begins",
      "press": "The Guardian",
      "url": "https://news.google.com/rss/articles/CBMiiwFBVV95cUxNZ21DdHhLTi0wQWp3ajU0OWZPSlMyQ2tZVjQwbERzQU5XYmJaRk9vU2hjMjhqOFhYYXlBX1VxQk1BZTRubTMwempwcjF5eHR2aEhTREJOZkhRSlRFamc1bEx0cjVmVXdGZk5la3dvcTYxRG1mNHpUenNsQXZqMHZoZUJnSmgzQkY0bjg0?oc=5",
      "publishedAt": "2026-12-06",
      "collectedAt": "2026-12-07T19:04:42+09:00"
    },
    {
      "title": "Wall Street’s Biggest Stock Markets Introduce Round-the-Clock Trading",
      "press": "The New York Times",
      "url": "https://news.google.com/rss/articles/CBMijwFBVV95cUxON1RGWjlYa18zV05Jcllha1VmM2hqYmtqWVZ0TnFWUWVSQXlMb05Fd1lQTWtqQWN1WGZNRkMwV1k5TUdDYW9iVS1uNXlmdXROUTV0SWZqSkFtend4bXQzU0M1UlJjRVJEYk1KWUlYS0RvVGx2dXdpcW1GdjhIekZpWUZpaE9hcmVDaTYtYWM4TQ?oc=5",
      "publishedAt": "2026-12-06",
      "collectedAt": "2026-12-07T19:04:42+09:00"
    }
  ]
};
