// 시황 현황판 숫자 파일 (GitHub Actions가 5분마다 자동 생성)
// - 시세: CNBC 시세 데이터(지연 시세일 수 있음), 뉴스: Google 뉴스 RSS
// - 가져오지 못한 지표는 이전 값을 그대로 두며, 그 값의 asOf·collectedAt이 함께 남는다.
window.MARKET_DATA = {
  "generatedAt": "2026-12-07T11:42:15+09:00",
  "metrics": [
    {
      "id": "kospi",
      "group": "주식",
      "name": "코스피",
      "unit": "pt",
      "value": 5284.98,
      "change": 43.43,
      "changePct": 0.83,
      "open": 5341.38,
      "high": 5341.44,
      "low": 5128.12,
      "asOf": "2026-12-07 11:22 장중 (한국 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "collectedAt": "2026-12-07T11:42:15+09:00",
      "note": ""
    },
    {
      "id": "kosdaq",
      "group": "주식",
      "name": "코스닥",
      "unit": "pt",
      "value": 713.99,
      "change": 2.6,
      "changePct": 0.37,
      "open": 723.38,
      "high": 728.71,
      "low": 699.57,
      "asOf": "2026-12-07 11:22 장중 (한국 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "collectedAt": "2026-12-07T11:42:15+09:00",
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
      "collectedAt": "2026-12-07T11:42:15+09:00",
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
      "collectedAt": "2026-12-07T11:42:15+09:00",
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
      "collectedAt": "2026-12-07T11:42:15+09:00",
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
      "collectedAt": "2026-12-07T11:42:15+09:00",
      "note": ""
    },
    {
      "id": "usdkrw",
      "group": "환율",
      "name": "원/달러 (USD)",
      "unit": "원",
      "value": 1316.4,
      "change": -1.7,
      "changePct": -0.13,
      "open": 1317.32,
      "high": 1320.04,
      "low": 1313.51,
      "asOf": "2026-12-06 21:42 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "collectedAt": "2026-12-07T11:42:15+09:00",
      "note": ""
    },
    {
      "id": "jpykrw",
      "group": "환율",
      "name": "원/엔 (100엔)",
      "unit": "원",
      "value": 818,
      "change": -2.38,
      "changePct": -0.29,
      "open": 820.28,
      "high": 821.38,
      "low": 816.71,
      "asOf": "2026-12-06 21:42 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "collectedAt": "2026-12-07T11:42:15+09:00",
      "note": ""
    },
    {
      "id": "eurkrw",
      "group": "환율",
      "name": "원/유로 (EUR)",
      "unit": "원",
      "value": 1424.08,
      "change": -2.9,
      "changePct": -0.2,
      "open": 1425.53,
      "high": 1428.28,
      "low": 1421.69,
      "asOf": "2026-12-06 21:42 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "collectedAt": "2026-12-07T11:42:15+09:00",
      "note": ""
    },
    {
      "id": "us10y",
      "group": "채권금리",
      "name": "미국 국채 10년",
      "unit": "%",
      "value": 5.036,
      "change": 0.014,
      "changePct": "확인 필요",
      "open": 5.032,
      "high": 5.04,
      "low": 4.998,
      "asOf": "2026-12-06 21:40 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "collectedAt": "2026-12-07T11:42:15+09:00",
      "note": "금리는 등락률 미사용"
    },
    {
      "id": "kr3y",
      "group": "채권금리",
      "name": "한국 국고채 3년",
      "unit": "%",
      "value": 3.74,
      "change": 0,
      "changePct": "확인 필요",
      "open": 3.736,
      "high": 3.74,
      "low": 3.721,
      "asOf": "2026-12-07 11:33 시세 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "collectedAt": "2026-12-07T11:42:15+09:00",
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
      "collectedAt": "2026-12-07T11:42:15+09:00",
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
      "asOf": "2026-12-04 일별 금리 (한국은행)",
      "source": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "ohlcSource": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "collectedAt": "2026-12-07T11:42:15+09:00",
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
      "collectedAt": "2026-12-07T11:42:15+09:00",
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
      "value": 3794.8,
      "change": 11.5,
      "changePct": 0.3,
      "open": 3825.6,
      "high": 3847.8,
      "low": 3779.1,
      "asOf": "2026-12-06 21:32 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "collectedAt": "2026-12-07T11:42:15+09:00",
      "note": ""
    },
    {
      "id": "silver",
      "group": "원자재",
      "name": "은",
      "unit": "달러/oz",
      "value": 46.13,
      "change": 0.01,
      "changePct": 0.03,
      "open": 46.62,
      "high": 47.41,
      "low": 45.98,
      "asOf": "2026-12-06 21:32 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "collectedAt": "2026-12-07T11:42:15+09:00",
      "note": ""
    },
    {
      "id": "wti",
      "group": "원자재",
      "name": "WTI 유가",
      "unit": "달러/배럴",
      "value": 84.18,
      "change": 1.03,
      "changePct": 1.24,
      "open": 83.37,
      "high": 84.23,
      "low": 82.83,
      "asOf": "2026-12-06 21:32 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "collectedAt": "2026-12-07T11:42:15+09:00",
      "note": ""
    },
    {
      "id": "btc",
      "group": "암호화폐",
      "name": "비트코인",
      "unit": "달러",
      "value": 46957,
      "change": 3786.25,
      "changePct": 8.77,
      "open": 43171.75,
      "high": 47248.6,
      "low": 42500.5,
      "asOf": "2026-12-06 21:42 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "collectedAt": "2026-12-07T11:42:15+09:00",
      "note": ""
    },
    {
      "id": "eth",
      "group": "암호화폐",
      "name": "이더리움",
      "unit": "달러",
      "value": 1455.71,
      "change": 137.49,
      "changePct": 10.43,
      "open": 1317.51,
      "high": 1462.04,
      "low": 1311.39,
      "asOf": "2026-12-06 21:42 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "collectedAt": "2026-12-07T11:42:15+09:00",
      "note": ""
    },
    {
      "id": "bnb",
      "group": "암호화폐",
      "name": "BNB",
      "unit": "달러",
      "value": 461.27,
      "change": 25.49,
      "changePct": 5.85,
      "open": 435.78,
      "high": 465.71,
      "low": 434.2,
      "asOf": "2026-12-07 11:42 시세 (한국 시간, 24시간 기준)",
      "source": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "ohlcSource": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "collectedAt": "2026-12-07T11:42:15+09:00",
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
      "collectedAt": "2026-12-07T11:42:15+09:00",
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
      "collectedAt": "2026-12-07T11:42:15+09:00",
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
      "collectedAt": "2026-12-07T11:42:15+09:00",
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
      "collectedAt": "2026-12-07T11:42:15+09:00",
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
      "collectedAt": "2026-12-07T11:42:15+09:00",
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
      "collectedAt": "2026-12-07T11:42:15+09:00",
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
      "collectedAt": "2026-12-07T11:42:15+09:00",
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
      "collectedAt": "2026-12-07T11:42:15+09:00",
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
      "collectedAt": "2026-12-07T11:42:15+09:00",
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
      "collectedAt": "2026-12-07T11:42:15+09:00",
      "note": "",
      "marketCap": "1.26조 달러"
    },
    {
      "id": "kr-005930",
      "group": "한국 시총 TOP 10",
      "name": "1. 삼성전자",
      "unit": "원",
      "value": 186600,
      "change": -2200,
      "changePct": -1.17,
      "open": 191000,
      "high": 193900,
      "low": 183100,
      "decimals": 0,
      "asOf": "2026-12-07 11:42 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "collectedAt": "2026-12-07T11:42:15+09:00",
      "note": "",
      "marketCap": "1,090조 9,156억원"
    },
    {
      "id": "kr-000660",
      "group": "한국 시총 TOP 10",
      "name": "2. SK하이닉스",
      "unit": "원",
      "value": 1238000,
      "change": -15000,
      "changePct": -1.2,
      "open": 1285000,
      "high": 1290000,
      "low": 1207000,
      "decimals": 0,
      "asOf": "2026-12-07 11:42 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "collectedAt": "2026-12-07T11:42:15+09:00",
      "note": "",
      "marketCap": "875조 173억원"
    },
    {
      "id": "kr-402340",
      "group": "한국 시총 TOP 10",
      "name": "3. SK스퀘어",
      "unit": "원",
      "value": 777000,
      "change": -16000,
      "changePct": -2.02,
      "open": 807000,
      "high": 815000,
      "low": 749000,
      "decimals": 0,
      "asOf": "2026-12-07 11:42 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "collectedAt": "2026-12-07T11:42:15+09:00",
      "note": "",
      "marketCap": "102조 5,049억원"
    },
    {
      "id": "kr-009150",
      "group": "한국 시총 TOP 10",
      "name": "4. 삼성전기",
      "unit": "원",
      "value": 965000,
      "change": 0,
      "changePct": 0,
      "open": 980000,
      "high": 1015000,
      "low": 938000,
      "decimals": 0,
      "asOf": "2026-12-07 11:42 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "collectedAt": "2026-12-07T11:42:15+09:00",
      "note": "",
      "marketCap": "72조 794억원"
    },
    {
      "id": "kr-373220",
      "group": "한국 시총 TOP 10",
      "name": "5. LG에너지솔루션",
      "unit": "원",
      "value": 301500,
      "change": -9000,
      "changePct": -2.9,
      "open": 313000,
      "high": 317000,
      "low": 293500,
      "decimals": 0,
      "asOf": "2026-12-07 11:42 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "collectedAt": "2026-12-07T11:42:15+09:00",
      "note": "",
      "marketCap": "70조 5,510억원"
    },
    {
      "id": "kr-207940",
      "group": "한국 시총 TOP 10",
      "name": "6. 삼성바이오로직스",
      "unit": "원",
      "value": 1330000,
      "change": 16000,
      "changePct": 1.22,
      "open": 1321000,
      "high": 1339000,
      "low": 1303000,
      "decimals": 0,
      "asOf": "2026-12-07 11:42 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "collectedAt": "2026-12-07T11:42:15+09:00",
      "note": "",
      "marketCap": "64조 5,861억원"
    },
    {
      "id": "kr-005380",
      "group": "한국 시총 TOP 10",
      "name": "7. 현대차",
      "unit": "원",
      "value": 269000,
      "change": -500,
      "changePct": -0.19,
      "open": 269500,
      "high": 272500,
      "low": 261000,
      "decimals": 0,
      "asOf": "2026-12-07 11:42 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "collectedAt": "2026-12-07T11:42:15+09:00",
      "note": "",
      "marketCap": "54조 7,325억원"
    },
    {
      "id": "kr-032830",
      "group": "한국 시총 TOP 10",
      "name": "8. 삼성생명",
      "unit": "원",
      "value": 271500,
      "change": 500,
      "changePct": 0.18,
      "open": 275000,
      "high": 280000,
      "low": 263500,
      "decimals": 0,
      "asOf": "2026-12-07 11:42 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "collectedAt": "2026-12-07T11:42:15+09:00",
      "note": "",
      "marketCap": "54조 3,000억원"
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
      "asOf": "2026-12-07 11:42 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "collectedAt": "2026-12-07T11:42:15+09:00",
      "note": "",
      "marketCap": "53조 613억원"
    },
    {
      "id": "kr-068270",
      "group": "한국 시총 TOP 10",
      "name": "10. 셀트리온",
      "unit": "원",
      "value": 217250,
      "change": -750,
      "changePct": -0.34,
      "open": 218000,
      "high": 221500,
      "low": 215500,
      "decimals": 0,
      "asOf": "2026-12-07 11:42 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/068270"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/068270"
      },
      "collectedAt": "2026-12-07T11:42:15+09:00",
      "note": "",
      "marketCap": "50조 4,301억원"
    }
  ],
  "news": [
    {
      "title": "[오늘의 원화] 달러-원 1,320.5원 출발…전 거래일 마감보다 2.2원 낮게",
      "press": "토큰포스트",
      "url": "https://news.google.com/rss/articles/CBMiWEFVX3lxTE81N2hjVjVMQ0dWMDRycnV2NUdSekw3d0tEc3dmQTNBX1UyLVFlOEtYUy1QS2w5Y1dPbk1pMlJmNk5ZZjQ2c3dMUE9JRHhRMWNfSDd4Umtud0rSAV5BVV95cUxPT3ByaWlxV2xRNGNweXpHRUhyWjFwc18xbUtQYWtBekhuZVhMZEJqZGhkVTVPZXR3eTZWZ0VGeWxRY2ZCS2xtWm45Y09meXdDV0l4N200WG42SFVlcTFR?oc=5",
      "publishedAt": "2026-12-07",
      "collectedAt": "2026-12-07T11:42:15+09:00"
    },
    {
      "title": "[개장시황] 코스피, 99.83포인트(+1.90%) 오른 5341.38 출발",
      "press": "라이센스뉴스",
      "url": "https://news.google.com/rss/articles/CBMia0FVX3lxTE5TUkZTUTIzM0ZsWHJ0VF9FOTRRelZNaUFXenlJelpRSmhzZEUyUm1XUi1XUVlfNnctQW41bTNIc3E4RkltR2FBRzdBaC1qZFJHUGpUTGZRYjZwcHlhVEpzekR6Q0JwOVJPMVVJ?oc=5",
      "publishedAt": "2026-12-07",
      "collectedAt": "2026-12-07T11:42:15+09:00"
    },
    {
      "title": "[개장] 뉴욕증시, 오픈AI와 엔비디아 악재에 하락..나스닥 2%↓",
      "press": "알파경제",
      "url": "https://news.google.com/rss/articles/CBMibkFVX3lxTE15bnk4dzhXa3cxQ1BZbUpzQ2xjUDhOQlp1THN2RXlnd1lyYjk1bVhUclV6bWM0SXFTWHJyeDI2LXl1Q0lBQzF3WkxTLVBTbkpQTUh0YWlTSGV5aGIya3lVWFl0UEI2bmxjTW9ucFFB?oc=5",
      "publishedAt": "2026-12-07",
      "collectedAt": "2026-12-07T11:42:15+09:00"
    },
    {
      "title": "엔비디아·오픈AI 겹악재에 뉴욕증시 일제히 하락-[글로벌 마감 시황]",
      "press": "한국경제TV",
      "url": "https://news.google.com/rss/articles/CBMid0FVX3lxTE8tRzBGVGFnRXlKdmdNUXFBSHBCMXFPNm9kVmFYejFhYTFmOXpkNmpiZlcxQ3ZHMWs3c2ZlUFQyb3dMZ2JMR1FfUTEzbGx0OUYxck94dndaTUh3Uy1nUTduX1JER19nci13QkJvSUUxV2ktTHNpd0Jn?oc=5",
      "publishedAt": "2026-12-07",
      "collectedAt": "2026-12-07T11:42:15+09:00"
    },
    {
      "title": "[환율마감] 원·달러 1460원대 안착 ‘",
      "press": "이투데이",
      "url": "https://news.google.com/rss/articles/CBMiaEFVX3lxTFBHWGY4d1U3bmFnS2FGQTRDRjFidWE4blJpUXRnWHg2SkpWSWwtU3JvNG1CZ3NGWFRCbk4zMlcySERRWjBsTFpRUzBoXzVTdlQ0Vkt4cjJHYXJlWFRUNjRFWUhvR2o0MnN0?oc=5",
      "publishedAt": "2026-12-06",
      "collectedAt": "2026-12-07T11:42:15+09:00"
    },
    {
      "title": "[환율마감] 원·달러 전날 상승분 이",
      "press": "이투데이",
      "url": "https://news.google.com/rss/articles/CBMiaEFVX3lxTE9TSThMUlBxRHpmVFM3eGFwUzhualZiVGNUZWpNYVQ1TmQ4N01CSFV5QVB4NVNobWNYVlktWWY0bFJNZG1hdjB1dm4zWi00UGlTWGQtbkM2bGpmck42Z3hfUTFqb3VZYmc0?oc=5",
      "publishedAt": "2026-12-06",
      "collectedAt": "2026-12-07T11:42:15+09:00"
    },
    {
      "title": "[환율마감] 원·달러 사흘만 상승, 트",
      "press": "이투데이",
      "url": "https://news.google.com/rss/articles/CBMiaEFVX3lxTE5QX3lxd3hwVjNVMzBsSGJzdXo0RTN4N04ta19EZWdDT0plMlpDUWJWWHhEQTViczA0QjZ6M3RKaWpIdWE1UHJSb1JJQ01SYjFSRXU3UEV2SkRFalBUdWZpOGJnNC1XaWht?oc=5",
      "publishedAt": "2026-12-06",
      "collectedAt": "2026-12-07T11:42:15+09:00"
    },
    {
      "title": "[환율마감] 원·달러 급락 1470원 하",
      "press": "이투데이",
      "url": "https://news.google.com/rss/articles/CBMiaEFVX3lxTFBkQTUyQnJ5MF9hRW11cDd4dXZ4Q19ER2hvbWpmbllEOGd6VnNISFFsSjNRcHZPcTBvTjVqZUZ5UzRabWtIN0twRUdrTWRXelRnRGRGc1RoZGNMYVlPQURlRUJwaF91aDZo?oc=5",
      "publishedAt": "2026-12-06",
      "collectedAt": "2026-12-07T11:42:15+09:00"
    },
    {
      "title": "[환율마감] 원·달러 6거래일째 하락",
      "press": "이투데이",
      "url": "https://news.google.com/rss/articles/CBMiaEFVX3lxTE0waFJRZFdkd0hZbTlySFlDWkRHWEtBVzJzMU9xQjFtV2dMa2J1dl9oLV8zYWl6elM5NWdIODJwcVdTeU1mN3A1OXhwd1V5bVZhRXZqdEhacjlsbHZZV2ZORXRGNXdHTlRq?oc=5",
      "publishedAt": "2026-12-06",
      "collectedAt": "2026-12-07T11:42:15+09:00"
    },
    {
      "title": "뉴욕증시 혼조 마감…반도체·사이버보안주 강세",
      "press": "센머니",
      "url": "https://news.google.com/rss/articles/CBMibEFVX3lxTFBtRGtNSWtEMFBKUXJZRng5SjVjeG93UEVVZEJ4OUdLd3NmVzJDencyVmpPaWRDcDJkbWdpTXRaVHlGWUU4Mi13UFpVQWlDUVREMnJxVXByV2xLSUZYeEtZWjI3SkVMS190enllMg?oc=5",
      "publishedAt": "2026-12-05",
      "collectedAt": "2026-12-07T11:42:15+09:00"
    },
    {
      "title": "젠슨 황 리스크·AI 투자 우려에 뉴욕증시 출렁…S&P 500은 보합 마감",
      "press": "포인트경제",
      "url": "https://news.google.com/rss/articles/CBMiakFVX3lxTE5CVTNheEpmLW1NYnRJb0EydldFWE95LWpyd1FtYTljV3lzSlhmc2Z0OGNtM0tXR25TOVgtT0dYNUROUkhocGRoSno0OHdCbi1yMUVzZXZpWnRMMWV0bmxBbnJnSDFaMHFxekE?oc=5",
      "publishedAt": "2026-12-05",
      "collectedAt": "2026-12-07T11:42:15+09:00"
    },
    {
      "title": "Wall Street goes 23/5: What US stock market's new trading hours mean for investors",
      "press": "The Times of India",
      "url": "https://news.google.com/rss/articles/CBMihAJBVV95cUxPXzRZU3VGbktHa2Q1N0V0QzhGblNHSE0xT0hHdmpMelU1QWRjbzRRcXlCTlFpUW5xUHRYYUZITzBvNVNScDFhM0FvVWtzUkVaZ2xSZG9pVm9BVUpjQ2J3U3ZkdU5xZFNoRmJaT0lVSjZZNnFiRDY3Y1pHRnlmLWlYaEpDcDVTOTY4c2F6N3dkMy0wZTVwOVBhVHRwT1FGOXBBa1g2M3hxZU50UFAzRjZUeUc3NVFmN3VPN2hVdllVRWhtXzk0NUJDbG5TSnVmeXJnX051RUkzd3ZuQzFWZUZjOU1QR1doZ3N0cTVvV2F1S0pNSlNHTk9jcnRjQ1BaWGxIY19JTNIBigJBVV95cUxQZm5HOXBUR0Y4VUpZWnlEWF9JWDd4LVh1UlFOakZnb3JIRkpab3dXcWJaWGtWaXlLMEFESHQ4QzdMS21Ka1UyMXMtUENadDBTRWtPOHhLRnJvbFExMHljeEw2VUFCZ0xnaDZnTTlGTVJPcFhMSUdUY0hMYWlKaWJka0VrcFk4RG1HUndNN3NQalROWHVqZ1VERWZqQ1dTem16OGRodW1vVHZCcHlhNGV6eEpQSWl0c291Ni1WQ2I2MlUzUXRwRVUzRmNDc2tZeUFmNE4tUDlzOE9lR2lVOXUzQndtalJ1ak9MVFRqY1BCREJwb01HWG41cWNPNl8xRXFCcDBzdVBKZ2tGdw?oc=5",
      "publishedAt": "2026-12-07",
      "collectedAt": "2026-12-07T11:42:15+09:00"
    },
    {
      "title": "Wall Street’s opening bell sounds a different tune as 23 hours-a-day trading begins",
      "press": "The Guardian",
      "url": "https://news.google.com/rss/articles/CBMiiwFBVV95cUxNZ21DdHhLTi0wQWp3ajU0OWZPSlMyQ2tZVjQwbERzQU5XYmJaRk9vU2hjMjhqOFhYYXlBX1VxQk1BZTRubTMwempwcjF5eHR2aEhTREJOZkhRSlRFamc1bEx0cjVmVXdGZk5la3dvcTYxRG1mNHpUenNsQXZqMHZoZUJnSmgzQkY0bjg0?oc=5",
      "publishedAt": "2026-12-07",
      "collectedAt": "2026-12-07T11:42:15+09:00"
    },
    {
      "title": "BNY (BNY) Stock Looks Close To Fair Value Today",
      "press": "Simply Wall St",
      "url": "https://news.google.com/rss/articles/CBMi2gFBVV95cUxQZkRrUnRiNW15NTJWSU56X00yX3dNYTFLd2pfckliam5TeTloLTd2U1VvRGhBeF9CUHYyRTd1UDE1ejF4bzdIcjk3WTlQSE1Yc2pubHBsU3JmR1pWczJNU2ZtanJRczZKcnF6OTdETmdsZGM1UVprSUgwYkhMR2ZpZUVPMFJwNGpGcGVhS2VkLUhBRXNuSDRjdnF4RV9jMTltUGh6LXVHRTJEdnVBVjUwVGhTYWFOOGdxaEV6QkxzSlZtZG04OUJ1THd5TjFfaUF3cE96UEtJQzB5UdIB2gFBVV95cUxQZkRrUnRiNW15NTJWSU56X00yX3dNYTFLd2pfckliam5TeTloLTd2U1VvRGhBeF9CUHYyRTd1UDE1ejF4bzdIcjk3WTlQSE1Yc2pubHBsU3JmR1pWczJNU2ZtanJRczZKcnF6OTdETmdsZGM1UVprSUgwYkhMR2ZpZUVPMFJwNGpGcGVhS2VkLUhBRXNuSDRjdnF4RV9jMTltUGh6LXVHRTJEdnVBVjUwVGhTYWFOOGdxaEV6QkxzSlZtZG04OUJ1THd5TjFfaUF3cE96UEtJQzB5UQ?oc=5",
      "publishedAt": "2026-12-05",
      "collectedAt": "2026-12-07T11:42:15+09:00"
    }
  ]
};
