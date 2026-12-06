// 시황 현황판 숫자 파일 (GitHub Actions가 5분마다 자동 생성)
// - 시세: CNBC 시세 데이터(지연 시세일 수 있음), 뉴스: Google 뉴스 RSS
// - 가져오지 못한 지표는 이전 값을 그대로 두며, 그 값의 asOf·collectedAt이 함께 남는다.
window.MARKET_DATA = {
  "generatedAt": "2026-12-06T09:57:05+09:00",
  "metrics": [
    {
      "id": "kospi",
      "group": "주식",
      "name": "코스피",
      "unit": "pt",
      "value": 5241.55,
      "change": -276.72,
      "changePct": -5.01,
      "open": 5619.51,
      "high": 5682.55,
      "low": 5226.87,
      "asOf": "2026-12-04 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "collectedAt": "2026-12-06T09:57:05+09:00",
      "note": ""
    },
    {
      "id": "kosdaq",
      "group": "주식",
      "name": "코스닥",
      "unit": "pt",
      "value": 711.39,
      "change": -44.74,
      "changePct": -5.92,
      "open": 758.77,
      "high": 759.68,
      "low": 708.47,
      "asOf": "2026-12-04 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "collectedAt": "2026-12-06T09:57:05+09:00",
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
      "asOf": "2026-12-04 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "collectedAt": "2026-12-06T09:57:05+09:00",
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
      "collectedAt": "2026-12-06T09:57:05+09:00",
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
      "collectedAt": "2026-12-06T09:57:05+09:00",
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
      "collectedAt": "2026-12-06T09:57:05+09:00",
      "note": ""
    },
    {
      "id": "usdkrw",
      "group": "환율",
      "name": "원/달러 (USD)",
      "unit": "원",
      "value": 1318.1,
      "change": "확인 필요",
      "changePct": "확인 필요",
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-04 17:00 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "collectedAt": "2026-12-06T09:57:05+09:00",
      "note": ""
    },
    {
      "id": "jpykrw",
      "group": "환율",
      "name": "원/엔 (100엔)",
      "unit": "원",
      "value": 820.17,
      "change": 1.17,
      "changePct": 0.14,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-04 17:00 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "collectedAt": "2026-12-06T09:57:05+09:00",
      "note": ""
    },
    {
      "id": "eurkrw",
      "group": "환율",
      "name": "원/유로 (EUR)",
      "unit": "원",
      "value": 1426.98,
      "change": 1.73,
      "changePct": 0.12,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-04 17:00 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "collectedAt": "2026-12-06T09:57:05+09:00",
      "note": ""
    },
    {
      "id": "us10y",
      "group": "채권금리",
      "name": "미국 국채 10년",
      "unit": "%",
      "value": 5.016,
      "change": -0.06,
      "changePct": "확인 필요",
      "open": 5.097,
      "high": 5.109,
      "low": 4.994,
      "asOf": "2026-12-04 17:05 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "collectedAt": "2026-12-06T09:57:05+09:00",
      "note": "금리는 등락률 미사용"
    },
    {
      "id": "kr3y",
      "group": "채권금리",
      "name": "한국 국고채 3년",
      "unit": "%",
      "value": 3.74,
      "change": -0.027,
      "changePct": "확인 필요",
      "open": 3.774,
      "high": 3.804,
      "low": 3.734,
      "asOf": "2026-12-04 16:19 시세 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "collectedAt": "2026-12-06T09:57:05+09:00",
      "note": "금리는 등락률 미사용"
    },
    {
      "id": "krcorp3y",
      "group": "채권금리",
      "name": "한국 회사채 3년 (AA-)",
      "unit": "%",
      "value": 4.405,
      "change": -0.026,
      "changePct": "확인 필요",
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-04 일별 금리 (한국은행)",
      "source": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "ohlcSource": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "collectedAt": "2026-12-06T09:57:05+09:00",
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
      "asOf": "2026-12-03 일별 금리 (한국은행)",
      "source": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "ohlcSource": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "collectedAt": "2026-12-06T09:57:05+09:00",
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
      "collectedAt": "2026-12-06T09:57:05+09:00",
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
      "value": 3820.1,
      "change": 49.2,
      "changePct": 1.3,
      "open": 3759.1,
      "high": 3821.8,
      "low": 3653.6,
      "asOf": "2026-12-05 18:49 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "collectedAt": "2026-12-06T09:57:05+09:00",
      "note": ""
    },
    {
      "id": "silver",
      "group": "원자재",
      "name": "은",
      "unit": "달러/oz",
      "value": 46.5,
      "change": 0.12,
      "changePct": 0.25,
      "open": 46.16,
      "high": 46.6,
      "low": 43.2,
      "asOf": "2026-12-05 18:49 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "collectedAt": "2026-12-06T09:57:05+09:00",
      "note": ""
    },
    {
      "id": "wti",
      "group": "원자재",
      "name": "WTI 유가",
      "unit": "달러/배럴",
      "value": 83.07,
      "change": -1.29,
      "changePct": -1.53,
      "open": 84.39,
      "high": 84.58,
      "low": 81.65,
      "asOf": "2026-12-05 18:49 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "collectedAt": "2026-12-06T09:57:05+09:00",
      "note": ""
    },
    {
      "id": "btc",
      "group": "암호화폐",
      "name": "비트코인",
      "unit": "달러",
      "value": 43111.75,
      "change": -5579.65,
      "changePct": -11.46,
      "open": 48711.5,
      "high": 48759.25,
      "low": 40893.25,
      "asOf": "2026-12-05 19:56 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "collectedAt": "2026-12-06T09:57:05+09:00",
      "note": ""
    },
    {
      "id": "eth",
      "group": "암호화폐",
      "name": "이더리움",
      "unit": "달러",
      "value": 1333.08,
      "change": -201.62,
      "changePct": -13.14,
      "open": 1533.87,
      "high": 1539.28,
      "low": 1246.23,
      "asOf": "2026-12-05 19:57 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "collectedAt": "2026-12-06T09:57:05+09:00",
      "note": ""
    },
    {
      "id": "bnb",
      "group": "암호화폐",
      "name": "BNB",
      "unit": "달러",
      "value": 428.06,
      "change": 0.91,
      "changePct": 0.21,
      "open": 427.15,
      "high": 447.72,
      "low": 403.96,
      "asOf": "2026-12-06 09:57 시세 (한국 시간, 24시간 기준)",
      "source": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "ohlcSource": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "collectedAt": "2026-12-06T09:57:05+09:00",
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
      "collectedAt": "2026-12-06T09:57:05+09:00",
      "note": "",
      "marketCap": "5.03조 달러"
    },
    {
      "id": "us-googl",
      "group": "미국 시총 TOP 10",
      "name": "2. 알파벳 · GOOGL",
      "unit": "달러",
      "value": 285.39,
      "change": -6.32,
      "changePct": -2.17,
      "open": 289.53,
      "high": 294.42,
      "low": 283.34,
      "asOf": "2026-12-04 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "collectedAt": "2026-12-06T09:57:05+09:00",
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
      "collectedAt": "2026-12-06T09:57:05+09:00",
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
      "collectedAt": "2026-12-06T09:57:05+09:00",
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
      "collectedAt": "2026-12-06T09:57:05+09:00",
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
      "collectedAt": "2026-12-06T09:57:05+09:00",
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
      "collectedAt": "2026-12-06T09:57:05+09:00",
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
      "collectedAt": "2026-12-06T09:57:05+09:00",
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
      "collectedAt": "2026-12-06T09:57:05+09:00",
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
      "collectedAt": "2026-12-06T09:57:05+09:00",
      "note": "",
      "marketCap": "1.26조 달러"
    },
    {
      "id": "kr-005930",
      "group": "한국 시총 TOP 10",
      "name": "1. 삼성전자",
      "unit": "원",
      "value": 190900,
      "change": -10100,
      "changePct": -5.02,
      "open": 206000,
      "high": 212000,
      "low": 188400,
      "decimals": 0,
      "asOf": "2026-12-04 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "collectedAt": "2026-12-06T09:57:05+09:00",
      "note": "",
      "marketCap": "1,116조 546억원"
    },
    {
      "id": "kr-000660",
      "group": "한국 시총 TOP 10",
      "name": "2. SK하이닉스",
      "unit": "원",
      "value": 1268000,
      "change": -69000,
      "changePct": -5.16,
      "open": 1395000,
      "high": 1431000,
      "low": 1245000,
      "decimals": 0,
      "asOf": "2026-12-04 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "collectedAt": "2026-12-06T09:57:05+09:00",
      "note": "",
      "marketCap": "896조 2,212억원"
    },
    {
      "id": "kr-402340",
      "group": "한국 시총 TOP 10",
      "name": "3. SK스퀘어",
      "unit": "원",
      "value": 802000,
      "change": -49000,
      "changePct": -5.76,
      "open": 881000,
      "high": 902000,
      "low": 787000,
      "decimals": 0,
      "asOf": "2026-12-04 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "collectedAt": "2026-12-06T09:57:05+09:00",
      "note": "",
      "marketCap": "105조 8,030억원"
    },
    {
      "id": "kr-009150",
      "group": "한국 시총 TOP 10",
      "name": "4. 삼성전기",
      "unit": "원",
      "value": 981000,
      "change": -79000,
      "changePct": -7.45,
      "open": 1090000,
      "high": 1138000,
      "low": 958000,
      "decimals": 0,
      "asOf": "2026-12-04 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "collectedAt": "2026-12-06T09:57:05+09:00",
      "note": "",
      "marketCap": "73조 2,745억원"
    },
    {
      "id": "kr-373220",
      "group": "한국 시총 TOP 10",
      "name": "5. LG에너지솔루션",
      "unit": "원",
      "value": 313000,
      "change": -13500,
      "changePct": -4.13,
      "open": 326500,
      "high": 331000,
      "low": 308500,
      "decimals": 0,
      "asOf": "2026-12-04 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "collectedAt": "2026-12-06T09:57:05+09:00",
      "note": "",
      "marketCap": "73조 2,420억원"
    },
    {
      "id": "kr-207940",
      "group": "한국 시총 TOP 10",
      "name": "6. 삼성바이오로직스",
      "unit": "원",
      "value": 1310000,
      "change": 2000,
      "changePct": 0.15,
      "open": 1314000,
      "high": 1327000,
      "low": 1293000,
      "decimals": 0,
      "asOf": "2026-12-04 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "collectedAt": "2026-12-06T09:57:05+09:00",
      "note": "",
      "marketCap": "63조 6,148억원"
    },
    {
      "id": "kr-005380",
      "group": "한국 시총 TOP 10",
      "name": "7. 현대차",
      "unit": "원",
      "value": 271000,
      "change": -9000,
      "changePct": -3.21,
      "open": 283000,
      "high": 298500,
      "low": 267000,
      "decimals": 0,
      "asOf": "2026-12-04 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "collectedAt": "2026-12-06T09:57:05+09:00",
      "note": "",
      "marketCap": "55조 1,394억원"
    },
    {
      "id": "kr-032830",
      "group": "한국 시총 TOP 10",
      "name": "8. 삼성생명",
      "unit": "원",
      "value": 272000,
      "change": -8000,
      "changePct": -2.86,
      "open": 282000,
      "high": 287000,
      "low": 268500,
      "decimals": 0,
      "asOf": "2026-12-04 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "collectedAt": "2026-12-06T09:57:05+09:00",
      "note": "",
      "marketCap": "54조 4,000억원"
    },
    {
      "id": "kr-105560",
      "group": "한국 시총 TOP 10",
      "name": "9. KB금융",
      "unit": "원",
      "value": 149900,
      "change": -600,
      "changePct": -0.4,
      "open": 149700,
      "high": 152000,
      "low": 147800,
      "decimals": 0,
      "asOf": "2026-12-04 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "collectedAt": "2026-12-06T09:57:05+09:00",
      "note": "",
      "marketCap": "53조 1,677억원"
    },
    {
      "id": "kr-068270",
      "group": "한국 시총 TOP 10",
      "name": "10. 셀트리온",
      "unit": "원",
      "value": 217500,
      "change": -1500,
      "changePct": -0.68,
      "open": 217500,
      "high": 220000,
      "low": 215500,
      "decimals": 0,
      "asOf": "2026-12-04 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/068270"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/068270"
      },
      "collectedAt": "2026-12-06T09:57:05+09:00",
      "note": "",
      "marketCap": "50조 4,881억원"
    }
  ],
  "news": [
    {
      "title": "엔비디아·오픈AI 발 ‘AI 쇼크’에 뉴욕증시 하락… 나스닥 2.4% 급락",
      "press": "데일리스포츠한국",
      "url": "https://news.google.com/rss/articles/CBMie0FVX3lxTE1oUGpoZ1A5T1ZZcjI1bm4yaDRTWjBDeFEzejBCYWFBd0tQUTNrMXpKZWtDMU9DSXVUNFE5eXVmaWdHdzNILUpmUTFKTnVmelYyVDVkVnBfOHdxY0ZOUUUzQkY5RFZTbGQ2QmZNdHBfaXlVSTF4d2h3bHpBb9IBf0FVX3lxTE1WQk5hWGgxaEZrckpkd0FmS1JGV3dZZXNlLTQyTEpfckZBMDNmTDdSM2VnWXB5VHNFa2RJUmdka2c0NWJvN2VCSlYwMWVxLWhBZGRxMGJPU0dOUnFHN3ZTQXJRSk9xQWpBUVBTWVB2eEZfNEs1UUZ2QXFkNEpkOVU?oc=5",
      "publishedAt": "2026-12-05",
      "collectedAt": "2026-12-06T09:57:05+09:00"
    },
    {
      "title": "뉴욕증시, AI 악재에 일제히 하락...나스닥 2.37% 급락",
      "press": "M이코노미뉴스",
      "url": "https://news.google.com/rss/articles/CBMiZ0FVX3lxTE5YMkVjT2NGOVJ3OHNkY0hqVGpXU0wtd2VGRTNfSzRlaVFYNGNPT29fdlo2QzI2S2hSdER1UFB5Yk1xa2p6SHI4S0VZWTVETm1va3ZDdVBySnE1UG9ZYURfYUtSUmpaeW8?oc=5",
      "publishedAt": "2026-12-05",
      "collectedAt": "2026-12-06T09:57:05+09:00"
    },
    {
      "title": "뉴욕증시 일제히 하락…엔비디아·오픈AI '겹악재'",
      "press": "SBS 뉴스",
      "url": "https://news.google.com/rss/articles/CBMiakFVX3lxTE14bk01dnpPdUhYQWlsaXowUWNHTVJXOEl6U0JaSVVVRVJTOTBDTVVienp1RmR6c05yRTgxQ1Y5anZiXzkzRmRvNW9XVDZTX3JmSnppdmxBQkw1UlRMTTNMMXEzOGF1dm1XeHc?oc=5",
      "publishedAt": "2026-12-05",
      "collectedAt": "2026-12-06T09:57:05+09:00"
    },
    {
      "title": "원·달러 환율, 장중 1314원대까지 하락… 2년2개월 만에 최저",
      "press": "여성신문",
      "url": "https://news.google.com/rss/articles/CBMic0FVX3lxTFBHWU81N3RndE5EVWF0ZEZFcTk5VnQwWWVHdDRWZFdZbE5TOTU1UWJLYlpwc3l4SlVPTDZlbHdYOWx6bDF3X29uZmNsNnBwSjRfOU9WMjRLYXFLZUtFSXc1S0tpbzBvNnQxZUpSYWxNbmhFT0nSAXNBVV95cUxQR1lPNTd0Z3RORFVhdGRGRXE5OVZ0MFllR3Q0VmRXWWxOUzk1NVFiS2JacHN5eEpVT0w2ZWx3WDlsemwxd19vbmZjbDZwcEo0XzlPVjI0S2FxS2VLRUl3NUtLaW8wbzZ0MWVKUmFsTW5oRU9J?oc=5",
      "publishedAt": "2026-12-05",
      "collectedAt": "2026-12-06T09:57:05+09:00"
    },
    {
      "title": "뉴욕증시, 엔비디아·오픈AI 겹악재에 하락 마감…나스닥 2.4%↓",
      "press": "글로벌경제신문",
      "url": "https://news.google.com/rss/articles/CBMibEFVX3lxTE1XQjRHLVc1aWp4TGFvd3p6UThGcHpHT0hJVnZ2X3R5YUNjY2FWOHdKWmNkSE9lUk5TZy01WnZTeDEzQWQ1Ymc0NUt0eUktTzFFcjhJQjg4UDQ2Q2Y1VFNJeGhCa2FKQVRKVGE2TdIBcEFVX3lxTE5pWThuaHJhWUl0WmM1QjRHVnRpWXRqbGgtcUtTUjB5anh2WGI1c2E4dWZvZnltaTF2aDV4bHlWalJ4QjRsbVE1TGFobWJpMXNUendiN2IyWXZkZ3JyelJPUW05RWszb25UOGJBN0lOQkI?oc=5",
      "publishedAt": "2026-12-05",
      "collectedAt": "2026-12-06T09:57:05+09:00"
    },
    {
      "title": "뉴욕증시, 엔비디아·오픈AI 겹악재에 하락…나스닥 2.4%↓(종합)",
      "press": "연합뉴스",
      "url": "https://news.google.com/rss/articles/CBMiW0FVX3lxTFBYQ24wZl9qZkFCNjVWSkZhMzFxbE9UQkpaQll0MDV6cmtGWS1JcTNNNDgxVWUwVjRuRUNjWGFJRnpaaThJVlFXSFg4T19veUxzUS11TVNVQkdYWVnSAWBBVV95cUxPRVRWeDAzdE5JVml2WExTVU8yNkNNWi10eGFraGE1aWtVYjlSZzd0MTJtRjZ1cUlZbHpsSWx2ckdRYjhYcXVzQUxVME1QeWhUbldZWWZqMDRWazVQTURaY0M?oc=5",
      "publishedAt": "2026-12-05",
      "collectedAt": "2026-12-06T09:57:05+09:00"
    },
    {
      "title": "[오늘의 글로벌마켓] 뉴욕증시, 엔비디아·오픈AI 악재 속 3대지수 일제히 하락",
      "press": "오피니언뉴스",
      "url": "https://news.google.com/rss/articles/CBMickFVX3lxTE5QTExVQkZaZHZORG42M3hRc3AwQWJmOHdNS0g2OE15d3ByaGZqQ29aS2taRFEwNFZ3anYyUklDaGRRUlJUaGlXSTVOTnY4UzktNjZlVnBJNFVueGk2Y0lfWDVXVmdtNXplLTVXaTNENUdqQQ?oc=5",
      "publishedAt": "2026-12-05",
      "collectedAt": "2026-12-06T09:57:05+09:00"
    },
    {
      "title": "뉴욕증시, 엔비디아 등 반도체 약세에 하락 마감…나스닥 2.4%↓",
      "press": "뉴스핌",
      "url": "https://news.google.com/rss/articles/CBMiXEFVX3lxTE1lM0FSYkVuV2JIbE1zeURZcjJzSjBucUNGWFd3U3ZOQnRzb25PN014di1GTlQ3c2pnTVE1VXFMUUIyOVpwSnNqSXVpc3IzOVllTzM4aWpUWXZMV3Ff?oc=5",
      "publishedAt": "2026-12-05",
      "collectedAt": "2026-12-06T09:57:05+09:00"
    },
    {
      "title": "뉴욕 증시, 엔비디아·오픈AI 겹악재에 동반 하락 마감",
      "press": "YTN",
      "url": "https://news.google.com/rss/articles/CBMiXkFVX3lxTE1idTVQcFFiNFVKQ0U1eXlxeEc4b3oxcDJabFZoWHZnU3BITmh3ODN4MHZLd2JOTHhhZ2h3WU9XU1VSVFllY2swdzVqaEVJQmtEa2t5bXZBZzEyZHJ2VXc?oc=5",
      "publishedAt": "2026-12-05",
      "collectedAt": "2026-12-06T09:57:05+09:00"
    },
    {
      "title": "코스피·코스닥 하락 마감 [오늘의 한 컷]",
      "press": "뉴시스",
      "url": "https://news.google.com/rss/articles/CBMiYEFVX3lxTFByQkNiQ0w3dmNlNzZvRDgza0RlZkplaVZzU1B4VGZBZnBzdmd5RFJ0SUlaTWJFc2RYM05Jbk9WYU5GZm9KNGVBVmdZZmNGXzllWVhQdURsWmdRMXRUR05zZ9IBeEFVX3lxTE5ldy1ZU0RPNS1yYk5vS3hqQW4zNVl0TmYyWEl4OVRsejJ6ckNIU1BES01TWDJCRHJ5UC1YeHppMjFKY2ZOcjdqXzRyclp0Mk9sQTJ6dGExN3ZjZzVhem0xMUxVM1NRWV8yRXBKbV9GYWpHRlpJTTdqdA?oc=5",
      "publishedAt": "2026-12-04",
      "collectedAt": "2026-12-06T09:57:05+09:00"
    },
    {
      "title": "원·달러 환율, 2년 2개월 만에 최저치 경신…증시 급락에 반등",
      "press": "산경투데이",
      "url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE55ams0RWVYQlBLb2RFcGZ0WE5CSmxORUlCWlZHOE05R1BEUEJMbFJtMTdBSHJyb2RBOER4VEJrNi1hcWNhclk4M0h6NTZBRVc1TnNrVHliVHhfMVRaOVQ0dVFKb1hkZEZ2dE9qd2hOanTSAXRBVV95cUxPRlhFQlEwZEVfbnhydEYwQzhSOUhnOUs3X3FDcUdkUTkyaFRFcjFtN3k3SXk0aGM0YVJjSzJzYVcxeGpJZDBKWFBSS3E0bTNHdzhpVEEzbk5WY2FrQ3paME81OFp4VUFjXzdzV3lObXRWRVpMTw?oc=5",
      "publishedAt": "2026-12-04",
      "collectedAt": "2026-12-06T09:57:05+09:00"
    },
    {
      "title": "[마감시황] 코스피, 오픈AI 성장 우려에 5% 급락…코스닥도 5.92% 하락",
      "press": "폴리뉴스 Polinews",
      "url": "https://news.google.com/rss/articles/CBMibkFVX3lxTE92empod1dnXzg2Y2EwOEl0aTFETzdzbWNZemVDT0tBa2EyU1REMEctOHIwS2NZX0VtaVBJQVVmYV94QURmckViRVFQLTM1ZGQxOEpTMlJ3RVQzTEZLRUpTY2FacXRLUE5TeUdoRHRn?oc=5",
      "publishedAt": "2026-12-04",
      "collectedAt": "2026-12-06T09:57:05+09:00"
    },
    {
      "title": "Akamai Stock Is Up 20% This Week. HSBC Says It Can Go 50% Higher",
      "press": "24/7 Wall St.",
      "url": "https://news.google.com/rss/articles/CBMiqAFBVV95cUxQRUJyRWFVd0FiSnduOTJycDYyS0RLYzh4OFM4eTBzbkpJYUVjSllURy1CVVRuRUhmaWs2SVYyQmhHeVdzVEc5bmFQOGNRNFBLb2RUU1YyY0s2QzhVTHFHc1E4Ml8zd1VHNzJvbE0yRGQ5RlJ4aUJCdFVJY25hTWVQUkktZjNLQzBBNjNDSU01WGJBcTBLMlFucEhqTGhqdmxJbXFQRS1aM3I?oc=5",
      "publishedAt": "2026-12-05",
      "collectedAt": "2026-12-06T09:57:05+09:00"
    },
    {
      "title": "BNY (BNY) Stock Looks Close To Fair Value Today",
      "press": "Simply Wall St",
      "url": "https://news.google.com/rss/articles/CBMi2gFBVV95cUxQZkRrUnRiNW15NTJWSU56X00yX3dNYTFLd2pfckliam5TeTloLTd2U1VvRGhBeF9CUHYyRTd1UDE1ejF4bzdIcjk3WTlQSE1Yc2pubHBsU3JmR1pWczJNU2ZtanJRczZKcnF6OTdETmdsZGM1UVprSUgwYkhMR2ZpZUVPMFJwNGpGcGVhS2VkLUhBRXNuSDRjdnF4RV9jMTltUGh6LXVHRTJEdnVBVjUwVGhTYWFOOGdxaEV6QkxzSlZtZG04OUJ1THd5TjFfaUF3cE96UEtJQzB5UdIB2gFBVV95cUxQZkRrUnRiNW15NTJWSU56X00yX3dNYTFLd2pfckliam5TeTloLTd2U1VvRGhBeF9CUHYyRTd1UDE1ejF4bzdIcjk3WTlQSE1Yc2pubHBsU3JmR1pWczJNU2ZtanJRczZKcnF6OTdETmdsZGM1UVprSUgwYkhMR2ZpZUVPMFJwNGpGcGVhS2VkLUhBRXNuSDRjdnF4RV9jMTltUGh6LXVHRTJEdnVBVjUwVGhTYWFOOGdxaEV6QkxzSlZtZG04OUJ1THd5TjFfaUF3cE96UEtJQzB5UQ?oc=5",
      "publishedAt": "2026-12-05",
      "collectedAt": "2026-12-06T09:57:05+09:00"
    },
    {
      "title": "THE CLOSING BELL: Sharp drops for Nvidia and other AI stocks wipe out Wall Street’s gain for the week",
      "press": "WPTF",
      "url": "https://news.google.com/rss/articles/CBMizAFBVV95cUxQUUJkVEZKWDNSV1lJdTMyNkNGYTFST19NTnFoakcwdHFacVVFZHgzNTlUZVR6QkRkM2pWLVFhVENUUGxVMkdBeDYtcUYyc3FGYmpMdkx1QkpmSVp0YnhzN2doOE12dXFRWVFkVkFHUXM4NE5pbDlmR0hGSWZyWU1zWTFqdUpTczgxbzMtMXl6eXFBZ2hqSVR2aXdHMDI5WUFOQkxqb1FWWl9ySjVXZkNOemFBaEhBczRKdDhxN09zd1ZfYmV6eHdiWWJoSW8?oc=5",
      "publishedAt": "2026-12-05",
      "collectedAt": "2026-12-06T09:57:05+09:00"
    }
  ]
};
