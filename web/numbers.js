// 시황 현황판 숫자 파일 (GitHub Actions가 5분마다 자동 생성)
// - 시세: CNBC 시세 데이터(지연 시세일 수 있음), 뉴스: Google 뉴스 RSS
// - 가져오지 못한 지표는 이전 값을 그대로 두며, 그 값의 asOf·collectedAt이 함께 남는다.
window.MARKET_DATA = {
  "generatedAt": "2026-12-09T03:26:23+09:00",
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
      "collectedAt": "2026-12-09T03:26:23+09:00",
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
      "collectedAt": "2026-12-09T03:26:23+09:00",
      "note": ""
    },
    {
      "id": "sp500",
      "group": "주식",
      "name": "S&P 500",
      "unit": "pt",
      "value": 7243.09,
      "change": 20.55,
      "changePct": 0.28,
      "open": 7235.29,
      "high": 7270.1,
      "low": 7204.89,
      "asOf": "2026-12-08 13:26 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "collectedAt": "2026-12-09T03:26:23+09:00",
      "note": ""
    },
    {
      "id": "nasdaq",
      "group": "주식",
      "name": "나스닥 종합",
      "unit": "pt",
      "value": 23968.94,
      "change": 142.91,
      "changePct": 0.6,
      "open": 23899.27,
      "high": 24086.85,
      "low": 23804.6,
      "asOf": "2026-12-08 13:26 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "collectedAt": "2026-12-09T03:26:23+09:00",
      "note": ""
    },
    {
      "id": "dow",
      "group": "주식",
      "name": "다우 존스",
      "unit": "pt",
      "value": 50578.56,
      "change": 157.95,
      "changePct": 0.31,
      "open": 50448.94,
      "high": 50646.79,
      "low": 50262.12,
      "asOf": "2026-12-08 13:26 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "collectedAt": "2026-12-09T03:26:23+09:00",
      "note": ""
    },
    {
      "id": "ndx",
      "group": "주식",
      "name": "나스닥 100",
      "unit": "pt",
      "value": 26628.96,
      "change": 174.78,
      "changePct": 0.66,
      "open": 26560.38,
      "high": 26785.72,
      "low": 26456.17,
      "asOf": "2026-12-08 13:26 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "collectedAt": "2026-12-09T03:26:23+09:00",
      "note": ""
    },
    {
      "id": "usdkrw",
      "group": "환율",
      "name": "원/달러 (USD)",
      "unit": "원",
      "value": 1318.3,
      "change": 6.17,
      "changePct": 0.47,
      "open": 1312.36,
      "high": 1324.49,
      "low": 1312,
      "asOf": "2026-12-08 13:26 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "collectedAt": "2026-12-09T03:26:23+09:00",
      "note": ""
    },
    {
      "id": "jpykrw",
      "group": "환율",
      "name": "원/엔 (100엔)",
      "unit": "원",
      "value": 820.04,
      "change": 1.85,
      "changePct": 0.23,
      "open": 818.33,
      "high": 825.07,
      "low": 818.47,
      "asOf": "2026-12-08 13:26 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "collectedAt": "2026-12-09T03:26:23+09:00",
      "note": ""
    },
    {
      "id": "eurkrw",
      "group": "환율",
      "name": "원/유로 (EUR)",
      "unit": "원",
      "value": 1432.2,
      "change": 5.78,
      "changePct": 0.41,
      "open": 1425.63,
      "high": 1438.53,
      "low": 1426.25,
      "asOf": "2026-12-08 13:26 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "collectedAt": "2026-12-09T03:26:23+09:00",
      "note": ""
    },
    {
      "id": "us10y",
      "group": "채권금리",
      "name": "미국 국채 10년",
      "unit": "%",
      "value": 4.983,
      "change": -0.021,
      "changePct": "확인 필요",
      "open": 4.985,
      "high": 5.022,
      "low": 4.965,
      "asOf": "2026-12-08 13:26 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "collectedAt": "2026-12-09T03:26:23+09:00",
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
      "collectedAt": "2026-12-09T03:26:23+09:00",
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
      "collectedAt": "2026-12-09T03:26:23+09:00",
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
      "collectedAt": "2026-12-09T03:26:23+09:00",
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
      "collectedAt": "2026-12-09T03:26:23+09:00",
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
      "value": 3796.7,
      "change": 11.9,
      "changePct": 0.31,
      "open": 3805.2,
      "high": 3826.3,
      "low": 3781.5,
      "asOf": "2026-12-08 13:16 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "collectedAt": "2026-12-09T03:26:23+09:00",
      "note": ""
    },
    {
      "id": "silver",
      "group": "원자재",
      "name": "은",
      "unit": "달러/oz",
      "value": 45.34,
      "change": 0.27,
      "changePct": 0.61,
      "open": 45.38,
      "high": 46.23,
      "low": 45.08,
      "asOf": "2026-12-08 13:16 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "collectedAt": "2026-12-09T03:26:23+09:00",
      "note": ""
    },
    {
      "id": "wti",
      "group": "원자재",
      "name": "WTI 유가",
      "unit": "달러/배럴",
      "value": 81.83,
      "change": 0.24,
      "changePct": 0.29,
      "open": 81.32,
      "high": 82.65,
      "low": 80.8,
      "asOf": "2026-12-08 13:16 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "collectedAt": "2026-12-09T03:26:23+09:00",
      "note": ""
    },
    {
      "id": "btc",
      "group": "암호화폐",
      "name": "비트코인",
      "unit": "달러",
      "value": 47291.5,
      "change": -375.86,
      "changePct": -0.79,
      "open": 47660.87,
      "high": 48120.39,
      "low": 46164.5,
      "asOf": "2026-12-08 13:26 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "collectedAt": "2026-12-09T03:26:23+09:00",
      "note": ""
    },
    {
      "id": "eth",
      "group": "암호화폐",
      "name": "이더리움",
      "unit": "달러",
      "value": 1432.39,
      "change": -24.03,
      "changePct": -1.65,
      "open": 1456.34,
      "high": 1464.7,
      "low": 1406.09,
      "asOf": "2026-12-08 13:26 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "collectedAt": "2026-12-09T03:26:23+09:00",
      "note": ""
    },
    {
      "id": "bnb",
      "group": "암호화폐",
      "name": "BNB",
      "unit": "달러",
      "value": 446.12,
      "change": -10.44,
      "changePct": -2.29,
      "open": 456.56,
      "high": 456.64,
      "low": 436.75,
      "asOf": "2026-12-09 03:26 시세 (한국 시간, 24시간 기준)",
      "source": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "ohlcSource": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "collectedAt": "2026-12-09T03:26:23+09:00",
      "note": "USDT 기준 시세"
    },
    {
      "id": "us-aapl",
      "group": "미국 시총 TOP 10",
      "name": "1. 애플 · AAPL",
      "unit": "달러",
      "value": 352.15,
      "change": 2.69,
      "changePct": 0.77,
      "open": 350.63,
      "high": 353.38,
      "low": 348.16,
      "asOf": "2026-12-08 13:26 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "collectedAt": "2026-12-09T03:26:23+09:00",
      "note": "",
      "marketCap": "5.12조 달러"
    },
    {
      "id": "us-msft",
      "group": "미국 시총 TOP 10",
      "name": "2. 마이크로소프트 · MSFT",
      "unit": "달러",
      "value": 473.15,
      "change": 14.58,
      "changePct": 3.18,
      "open": 461.89,
      "high": 475.08,
      "low": 460.69,
      "asOf": "2026-12-08 13:26 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "collectedAt": "2026-12-09T03:26:23+09:00",
      "note": "",
      "marketCap": "3.51조 달러"
    },
    {
      "id": "us-googl",
      "group": "미국 시총 TOP 10",
      "name": "3. 알파벳 · GOOGL",
      "unit": "달러",
      "value": 286.33,
      "change": -1.42,
      "changePct": -0.49,
      "open": 289.62,
      "high": 290.39,
      "low": 283.87,
      "asOf": "2026-12-08 13:26 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "collectedAt": "2026-12-09T03:26:23+09:00",
      "note": "",
      "marketCap": "3.43조 달러"
    },
    {
      "id": "us-nvda",
      "group": "미국 시총 TOP 10",
      "name": "4. 엔비디아 · NVDA",
      "unit": "달러",
      "value": 130.47,
      "change": -0.4,
      "changePct": -0.31,
      "open": 130.77,
      "high": 132.93,
      "low": 128.75,
      "asOf": "2026-12-08 13:26 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "collectedAt": "2026-12-09T03:26:23+09:00",
      "note": "",
      "marketCap": "3.14조 달러"
    },
    {
      "id": "us-amzn",
      "group": "미국 시총 TOP 10",
      "name": "5. 아마존 · AMZN",
      "unit": "달러",
      "value": 260.33,
      "change": 5.06,
      "changePct": 1.98,
      "open": 256.85,
      "high": 261.56,
      "low": 255.66,
      "asOf": "2026-12-08 13:26 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "collectedAt": "2026-12-09T03:26:23+09:00",
      "note": "",
      "marketCap": "2.81조 달러"
    },
    {
      "id": "us-meta",
      "group": "미국 시총 TOP 10",
      "name": "6. 메타 · META",
      "unit": "달러",
      "value": 666.56,
      "change": 15.96,
      "changePct": 2.45,
      "open": 659.97,
      "high": 669.3,
      "low": 655.2,
      "asOf": "2026-12-08 13:26 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "collectedAt": "2026-12-09T03:26:23+09:00",
      "note": "",
      "marketCap": "1.73조 달러"
    },
    {
      "id": "us-avgo",
      "group": "미국 시총 TOP 10",
      "name": "7. 브로드컴 · AVGO",
      "unit": "달러",
      "value": 307.28,
      "change": -2.94,
      "changePct": -0.95,
      "open": 311.91,
      "high": 315.1,
      "low": 305.55,
      "asOf": "2026-12-08 13:26 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "collectedAt": "2026-12-09T03:26:23+09:00",
      "note": "",
      "marketCap": "1.47조 달러"
    },
    {
      "id": "us-tsla",
      "group": "미국 시총 TOP 10",
      "name": "8. 테슬라 · TSLA",
      "unit": "달러",
      "value": 357.89,
      "change": -10.23,
      "changePct": -2.78,
      "open": 360.03,
      "high": 362.4,
      "low": 351.93,
      "asOf": "2026-12-08 13:26 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "collectedAt": "2026-12-09T03:26:23+09:00",
      "note": "",
      "marketCap": "1.42조 달러"
    },
    {
      "id": "us-lly",
      "group": "미국 시총 TOP 10",
      "name": "9. 일라이 릴리 · LLY",
      "unit": "달러",
      "value": 1431.15,
      "change": 2.61,
      "changePct": 0.18,
      "open": 1429.95,
      "high": 1451.26,
      "low": 1427.06,
      "asOf": "2026-12-08 13:26 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "collectedAt": "2026-12-09T03:26:23+09:00",
      "note": "",
      "marketCap": "1.35조 달러"
    },
    {
      "id": "us-brkb",
      "group": "미국 시총 TOP 10",
      "name": "10. 버크셔 해서웨이 · BRK.B",
      "unit": "달러",
      "value": 574.85,
      "change": -1.43,
      "changePct": -0.25,
      "open": 576.5,
      "high": 578.5,
      "low": 573.8,
      "asOf": "2026-12-08 13:26 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "collectedAt": "2026-12-09T03:26:23+09:00",
      "note": "",
      "marketCap": "1.24조 달러"
    },
    {
      "id": "kr-005930",
      "group": "한국 시총 TOP 10",
      "name": "1. 삼성전자",
      "unit": "원",
      "value": 186200,
      "change": 700,
      "changePct": 0.38,
      "open": 181500,
      "high": 187600,
      "low": 180300,
      "decimals": 0,
      "asOf": "2026-12-08 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "collectedAt": "2026-12-09T03:26:23+09:00",
      "note": "",
      "marketCap": "1,088조 5,771억원"
    },
    {
      "id": "kr-000660",
      "group": "한국 시총 TOP 10",
      "name": "2. SK하이닉스",
      "unit": "원",
      "value": 1261000,
      "change": 27000,
      "changePct": 2.19,
      "open": 1206000,
      "high": 1273000,
      "low": 1185000,
      "decimals": 0,
      "asOf": "2026-12-08 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "collectedAt": "2026-12-09T03:26:23+09:00",
      "note": "",
      "marketCap": "891조 2,737억원"
    },
    {
      "id": "kr-402340",
      "group": "한국 시총 TOP 10",
      "name": "3. SK스퀘어",
      "unit": "원",
      "value": 766000,
      "change": -1000,
      "changePct": -0.13,
      "open": 754000,
      "high": 778000,
      "low": 736000,
      "decimals": 0,
      "asOf": "2026-12-08 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "collectedAt": "2026-12-09T03:26:23+09:00",
      "note": "",
      "marketCap": "101조 538억원"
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
      "asOf": "2026-12-08 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "collectedAt": "2026-12-09T03:26:23+09:00",
      "note": "",
      "marketCap": "75조 9,330억원"
    },
    {
      "id": "kr-009150",
      "group": "한국 시총 TOP 10",
      "name": "5. 삼성전기",
      "unit": "원",
      "value": 964000,
      "change": 5000,
      "changePct": 0.52,
      "open": 931000,
      "high": 971000,
      "low": 915000,
      "decimals": 0,
      "asOf": "2026-12-08 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "collectedAt": "2026-12-09T03:26:23+09:00",
      "note": "",
      "marketCap": "72조 47억원"
    },
    {
      "id": "kr-207940",
      "group": "한국 시총 TOP 10",
      "name": "6. 삼성바이오로직스",
      "unit": "원",
      "value": 1357000,
      "change": 19000,
      "changePct": 1.42,
      "open": 1336000,
      "high": 1366500,
      "low": 1317000,
      "decimals": 0,
      "asOf": "2026-12-08 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "collectedAt": "2026-12-09T03:26:23+09:00",
      "note": "",
      "marketCap": "65조 8,972억원"
    },
    {
      "id": "kr-005380",
      "group": "한국 시총 TOP 10",
      "name": "7. 현대차",
      "unit": "원",
      "value": 270000,
      "change": 2000,
      "changePct": 0.75,
      "open": 268000,
      "high": 271000,
      "low": 260000,
      "decimals": 0,
      "asOf": "2026-12-08 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "collectedAt": "2026-12-09T03:26:23+09:00",
      "note": "",
      "marketCap": "54조 9,360억원"
    },
    {
      "id": "kr-032830",
      "group": "한국 시총 TOP 10",
      "name": "8. 삼성생명",
      "unit": "원",
      "value": 274500,
      "change": 4000,
      "changePct": 1.48,
      "open": 268500,
      "high": 278000,
      "low": 265500,
      "decimals": 0,
      "asOf": "2026-12-08 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "collectedAt": "2026-12-09T03:26:23+09:00",
      "note": "",
      "marketCap": "54조 9,000억원"
    },
    {
      "id": "kr-105560",
      "group": "한국 시총 TOP 10",
      "name": "9. KB금융",
      "unit": "원",
      "value": 154400,
      "change": 5100,
      "changePct": 3.42,
      "open": 149300,
      "high": 157500,
      "low": 149100,
      "decimals": 0,
      "asOf": "2026-12-08 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "collectedAt": "2026-12-09T03:26:23+09:00",
      "note": "",
      "marketCap": "54조 7,638억원"
    },
    {
      "id": "kr-068270",
      "group": "한국 시총 TOP 10",
      "name": "10. 셀트리온",
      "unit": "원",
      "value": 219500,
      "change": 2000,
      "changePct": 0.92,
      "open": 217500,
      "high": 220000,
      "low": 213000,
      "decimals": 0,
      "asOf": "2026-12-08 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/068270"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/068270"
      },
      "collectedAt": "2026-12-09T03:26:23+09:00",
      "note": "",
      "marketCap": "50조 9,524억원"
    }
  ],
  "news": [
    {
      "title": "코스피, 뉴욕증시 급락 딛고 3거래일 만에 5,300선 회복…지주·이차전지 강세",
      "press": "데일리매거진",
      "url": "https://news.google.com/rss/articles/CBMie0FVX3lxTE1ibXQtczREcXZfS19XME5EUnREbHN5STJ5UmZpN1ZvS1JnWG53MUZiWXY2alVqemlBZHM2YnVCc1FJdW54enhheDZKUDJIYy1zZHBJMV9qV0FOWmUxa2dac1VhUGVpVV85enZmaVJwckVOSTJjNzZjd0FDWQ?oc=5",
      "publishedAt": "2026-12-09",
      "collectedAt": "2026-12-09T03:26:23+09:00"
    },
    {
      "title": "[마감시황] 비반도체 순환매…코스피 5320선 2% 반등",
      "press": "자본시장뉴스",
      "url": "https://news.google.com/rss/articles/CBMiZ0FVX3lxTFBSbXN1M2Y3M0lwM1VsUGk4THRQbVhVcnVPeVdJZ1k4dEFwR19LeWlMVzB2RUdYckZidTBZWHVLNUJidXhubWRSSm5qYVhCZ0ZvR3EzRjBiNFhIUUQ2RnktVTBBZDRGaTQ?oc=5",
      "publishedAt": "2026-12-08",
      "collectedAt": "2026-12-09T03:26:23+09:00"
    },
    {
      "title": "원·달러 환율, 美 FOMC 경계감에 5.8원 오른 1,320.2원 주간 거래 마감",
      "press": "뉴스21 통신",
      "url": "https://news.google.com/rss/articles/CBMiVkFVX3lxTE9CVXNxTmdqUV80aUMwRm1mOGdHdWpTWFB2d1RfN0hfS2JiVFpSdEdEN2hKNnRzVU9EV0JJSXdKUWhucUh3blR3cGI0NHF0djZJdkkwbkFR?oc=5",
      "publishedAt": "2026-12-08",
      "collectedAt": "2026-12-09T03:26:23+09:00"
    },
    {
      "title": "'美 FOMC 경계감' 원·달러 환율, 5.8원 오른 1320.2원...외인 코스피 1조 순매도",
      "press": "베타뉴스",
      "url": "https://news.google.com/rss/articles/CBMiZEFVX3lxTFA1blFuRnZuQXN4Z201SThFWGF4aUJvdUlzQTZnTFlTS2V3dGhYdHZNTFJBTHBQSGh0T2Z6bHduT0swZ3B1LWx0aGZyODgzYjBsa3FNZlVZMG9RNVBld1BZWUxXSDc?oc=5",
      "publishedAt": "2026-12-08",
      "collectedAt": "2026-12-09T03:26:23+09:00"
    },
    {
      "title": "[외환-마감] FOMC 경계·外人 달러선물 대규모 매수에 1,320원대…5.80원↑ |",
      "press": "연합인포맥스",
      "url": "https://news.google.com/rss/articles/CBMidEFVX3lxTE4xT2ZqbmxqVVBrZTNYcnN6Nkw5LXFPSHhMNjgzbWZGdnY1Tm1idDZ4dEQzeEhkam5UZXotZFpXUExoZ0hUd0Y5VU80dEhqSExtcVJDc2FENFBjR2dGeU5hSEVOczNCNjBpcFVGMGthZHdRTEoz?oc=5",
      "publishedAt": "2026-12-08",
      "collectedAt": "2026-12-09T03:26:23+09:00"
    },
    {
      "title": "[마감시황] 코스피·코스닥 동반 상승...코스피 5300선 회복",
      "press": "한양경제",
      "url": "https://news.google.com/rss/articles/CBMickFVX3lxTE9GNU9vOFFoQUxmbHFhUWxJSW01N1BMUEhUQ0Q5Nm1sbjRBcE1KcTR4REpqYWVmTFRBNmtEUi1sSmNvdG5UV3A3NnJUek1VLXBVTVNwLXhhSlBLc3FvaHJVMVFfQ21QVm10LVhjdVlNOVNmZw?oc=5",
      "publishedAt": "2026-12-08",
      "collectedAt": "2026-12-09T03:26:23+09:00"
    },
    {
      "title": "[마감시황] 코스피, 장중 200p 넘게 반등... 철강·이차전지 강세에 5300선 회복",
      "press": "시장경제신문",
      "url": "https://news.google.com/rss/articles/CBMicEFVX3lxTFAxTzg1R0ZyeE5vRWRsQm5QTHR1b1RPeDlzTF9ycEN4VlYtUWJHS09VTGZSYnREcktTQnVtbGQ5d296SEptaHoxS0V2ek5HWG0xeTZDakJGSHQ2UHhJX1FZbHhybzRIZkRqdTRZZEtTdzA?oc=5",
      "publishedAt": "2026-12-08",
      "collectedAt": "2026-12-09T03:26:23+09:00"
    },
    {
      "title": "[1208마감체크] 코스피, 외국인 1조 매도에도 2% 상승... 5300선 회복",
      "press": "인포스탁데일리",
      "url": "https://news.google.com/rss/articles/CBMidkFVX3lxTE5GaXFrM1M1YUtQNk9ZV0JaREtiN1RjRzdOcnpTeTZZTGxjalNsckt6M2M0WGZIMjhnZ0RfbEc2STFRT20xSVV3UzVWMFltdFZPY3lkc3NnUWZkZWJBUC1Ud2J5SHNUYmFrVWhUNVBsQjNvX28tMGc?oc=5",
      "publishedAt": "2026-12-08",
      "collectedAt": "2026-12-09T03:26:23+09:00"
    },
    {
      "title": "[마감 시황] 코스피, 美 기술주 급락에도 2% 상승…외국인 1조원 순매도에 반등 지속성은 '미지수'",
      "press": "폴리뉴스 Polinews",
      "url": "https://news.google.com/rss/articles/CBMibkFVX3lxTE55X1cwMWV6R3hqaTdPSkV6bmR4U3BRUTNnYkN4bUhFb2ZWLUhUWmRqWENza0RhdDdCT1ozcUFSTDFCQ01QdUJyamJNS0wwVGRyZzlSMUphR2NzYWkwczhiT0Vqd3RZQWZYV1Z3blpR?oc=5",
      "publishedAt": "2026-12-08",
      "collectedAt": "2026-12-09T03:26:23+09:00"
    },
    {
      "title": "[마감시황] \"번스타인 쇼크도 이겼다\"...기타법인 순매수에 코스피 2% 반등",
      "press": "한국경제",
      "url": "https://news.google.com/rss/articles/CBMiWkFVX3lxTE5wNHFRbG5jd195bTIzUHd4MzVoOUtMYzZEVVVINllQUGxKZFV6VmUwZi1heXd0aUt2NkduRWNRM3VJZEdBUVpVb2Mya2l5OGFydWd6dEVmM2VBUQ?oc=5",
      "publishedAt": "2026-12-08",
      "collectedAt": "2026-12-09T03:26:23+09:00"
    },
    {
      "title": "[마감시황]기관 매수에 코스피 5300선 탈환…반도체 숨고르기, 이차전지 급등",
      "press": "아주경제",
      "url": "https://news.google.com/rss/articles/CBMiWkFVX3lxTE5uLXAyaHVWcE80djYzTVdOYmlxRjZrVlRpNXhZTXI5NkNfeWNhNXI2X2xpWGxkc2ItOEh6QXNQekpqM2FaeXZLY2syYXpDVktEU2tlb3lWcFpHd9IBWEFVX3lxTFBkVTU2T3dQajM3RWJRdllrUGstY05DdTcyR1B5ZW8wOXJaVTJFNEk4SmdtSGt3QzZFN2x4NkdyUzVGT1FsVU1SNmN2UWFzRFRDamdqSTVRYzM?oc=5",
      "publishedAt": "2026-12-08",
      "collectedAt": "2026-12-09T03:26:23+09:00"
    },
    {
      "title": "외국인 1조원 매도에도 코스피 5328 마감…반도체·이차전지주 반등",
      "press": "https://www.theconnectmoney.com/",
      "url": "https://news.google.com/rss/articles/CBMiYEFVX3lxTFBLdTNXYnJlVXhVbFZvSW9nTjI3RVVZQlpIRnZqSHRrNzhvMnhEYnQ2SFRCM0F2Sm1vRmMzNEdzc25HQlBqVE0yYks3WU9DYlBTVDlDS044V0VFU2E4dnBDOQ?oc=5",
      "publishedAt": "2026-12-08",
      "collectedAt": "2026-12-09T03:26:23+09:00"
    },
    {
      "title": "Forget NVIDIA. 3 Reasons This Storage Giant Could Surprise Wall Street",
      "press": "24/7 Wall St.",
      "url": "https://news.google.com/rss/articles/CBMiswFBVV95cUxObTBDZU5LLXZfS1BvcnVCUnJSSW9qUXh5YktlQjBpdEFGWk5sQm1yR1BUNWNuOVlkcEtXYXoyemd4RVVxdHhHc1hmR2ZYWU1PUmtvQ2VfZjNuLXFQMTZLRndldjdaU24ySWVkYzgxOGh4NjQ1SFpWTnZnLWZYdVE3MUZYYW03SG5jZ1o2RUU0MnJOOHJRSncwX1BfN2FuQVNwZ1lIX1VaSkFpclBDaHFKQWtnMA?oc=5",
      "publishedAt": "2026-12-08",
      "collectedAt": "2026-12-09T03:26:23+09:00"
    },
    {
      "title": "Wall Street's Most Secretive Trading Firm Triples Down on CoreWeave Stock After Failed First Bet",
      "press": "24/7 Wall St.",
      "url": "https://news.google.com/rss/articles/CBMi1gFBVV95cUxQQnoxT0VoblRrcEc1VkFZTVVOeFlQMllad0hMQzZCQmZSbkhFUkd2d1NQYldYQTV3QnZZUWNZZHVlN3ZIU0hGQm1qQVBEQzlvTC1CdEFGZzZsSmZURTFuR0FOVjQySE1qeTlrQVU4eWFPUDRMNmRJblNxNjZqMWwzM0RqQ1FRdUgwWU43OWVMU0ZmdGh2V3N2cHhXc05BLTBVTmFlb3ZDd0RaaDJkdFpVbnNoVEZmcnZBNG5Yb3NlcndFdmU4Y0h1S1NzRVpzaFYweHRoNlB3?oc=5",
      "publishedAt": "2026-12-08",
      "collectedAt": "2026-12-09T03:26:23+09:00"
    },
    {
      "title": "Wall Street extends the trading day, faces test of overnight liquidity",
      "press": "Reuters",
      "url": "https://news.google.com/rss/articles/CBMioAFBVV95cUxOYmNoYVFYNUZLNExjdkptakF3ZG56TTdFN0Rkck8wY2JqVENNZF9GSnZvdEw4UmtKQmc0NDlVWkNwN1Z6X01wb2h2MmJMdGx5bXh3WFVUbmVEN2M4empIQkNFSi1fSG51U053eHdfOGlzT0NGMFpJWWdaZFVqcFdmalAtRHVKOTE2azJFMzBFU1VLTGJoeDlaSWpOckxWOU1G?oc=5",
      "publishedAt": "2026-12-08",
      "collectedAt": "2026-12-09T03:26:23+09:00"
    }
  ]
};
