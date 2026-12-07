// 시황 현황판 숫자 파일 (GitHub Actions가 5분마다 자동 생성)
// - 시세: CNBC 시세 데이터(지연 시세일 수 있음), 뉴스: Google 뉴스 RSS
// - 가져오지 못한 지표는 이전 값을 그대로 두며, 그 값의 asOf·collectedAt이 함께 남는다.
window.MARKET_DATA = {
  "generatedAt": "2026-12-07T16:03:06+09:00",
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
      "collectedAt": "2026-12-07T16:03:06+09:00",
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
      "collectedAt": "2026-12-07T16:03:06+09:00",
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
      "collectedAt": "2026-12-07T16:03:06+09:00",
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
      "collectedAt": "2026-12-07T16:03:06+09:00",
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
      "collectedAt": "2026-12-07T16:03:06+09:00",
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
      "collectedAt": "2026-12-07T16:03:06+09:00",
      "note": ""
    },
    {
      "id": "usdkrw",
      "group": "환율",
      "name": "원/달러 (USD)",
      "unit": "원",
      "value": 1313.9,
      "change": -4.2,
      "changePct": -0.32,
      "open": 1317.32,
      "high": 1320.04,
      "low": 1312.27,
      "asOf": "2026-12-07 02:03 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "collectedAt": "2026-12-07T16:03:06+09:00",
      "note": ""
    },
    {
      "id": "jpykrw",
      "group": "환율",
      "name": "원/엔 (100엔)",
      "unit": "원",
      "value": 817.51,
      "change": -2.87,
      "changePct": -0.35,
      "open": 820.28,
      "high": 821.38,
      "low": 816.09,
      "asOf": "2026-12-07 02:03 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "collectedAt": "2026-12-07T16:03:06+09:00",
      "note": ""
    },
    {
      "id": "eurkrw",
      "group": "환율",
      "name": "원/유로 (EUR)",
      "unit": "원",
      "value": 1422.56,
      "change": -4.42,
      "changePct": -0.31,
      "open": 1425.53,
      "high": 1428.28,
      "low": 1420.27,
      "asOf": "2026-12-07 02:03 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "collectedAt": "2026-12-07T16:03:06+09:00",
      "note": ""
    },
    {
      "id": "us10y",
      "group": "채권금리",
      "name": "미국 국채 10년",
      "unit": "%",
      "value": 5.032,
      "change": 0.01,
      "changePct": "확인 필요",
      "open": 5.032,
      "high": 5.04,
      "low": 4.998,
      "asOf": "2026-12-07 02:03 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "collectedAt": "2026-12-07T16:03:06+09:00",
      "note": "금리는 등락률 미사용"
    },
    {
      "id": "kr3y",
      "group": "채권금리",
      "name": "한국 국고채 3년",
      "unit": "%",
      "value": 3.704,
      "change": -0.036,
      "changePct": "확인 필요",
      "open": 3.736,
      "high": 3.742,
      "low": 3.704,
      "asOf": "2026-12-07 15:49 시세 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "collectedAt": "2026-12-07T16:03:06+09:00",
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
      "collectedAt": "2026-12-07T16:03:06+09:00",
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
      "collectedAt": "2026-12-07T16:03:06+09:00",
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
      "collectedAt": "2026-12-07T16:03:06+09:00",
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
      "value": 3791.2,
      "change": 7.9,
      "changePct": 0.21,
      "open": 3825.6,
      "high": 3847.8,
      "low": 3778,
      "asOf": "2026-12-07 01:53 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "collectedAt": "2026-12-07T16:03:06+09:00",
      "note": ""
    },
    {
      "id": "silver",
      "group": "원자재",
      "name": "은",
      "unit": "달러/oz",
      "value": 45.98,
      "change": -0.14,
      "changePct": -0.31,
      "open": 46.62,
      "high": 47.41,
      "low": 45.66,
      "asOf": "2026-12-07 01:52 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "collectedAt": "2026-12-07T16:03:06+09:00",
      "note": ""
    },
    {
      "id": "wti",
      "group": "원자재",
      "name": "WTI 유가",
      "unit": "달러/배럴",
      "value": 84.29,
      "change": 1.14,
      "changePct": 1.37,
      "open": 83.37,
      "high": 84.49,
      "low": 82.83,
      "asOf": "2026-12-07 01:53 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "collectedAt": "2026-12-07T16:03:06+09:00",
      "note": ""
    },
    {
      "id": "btc",
      "group": "암호화폐",
      "name": "비트코인",
      "unit": "달러",
      "value": 48229.75,
      "change": 1475.85,
      "changePct": 3.16,
      "open": 46751.25,
      "high": 48424.5,
      "low": 45577.39,
      "asOf": "2026-12-07 02:02 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "collectedAt": "2026-12-07T16:03:06+09:00",
      "note": ""
    },
    {
      "id": "eth",
      "group": "암호화폐",
      "name": "이더리움",
      "unit": "달러",
      "value": 1493.79,
      "change": 42.81,
      "changePct": 2.95,
      "open": 1450.98,
      "high": 1498.47,
      "low": 1415.87,
      "asOf": "2026-12-07 02:02 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "collectedAt": "2026-12-07T16:03:06+09:00",
      "note": ""
    },
    {
      "id": "bnb",
      "group": "암호화폐",
      "name": "BNB",
      "unit": "달러",
      "value": 465.22,
      "change": 29.78,
      "changePct": 6.84,
      "open": 435.44,
      "high": 466.24,
      "low": 434.27,
      "asOf": "2026-12-07 16:03 시세 (한국 시간, 24시간 기준)",
      "source": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "ohlcSource": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "collectedAt": "2026-12-07T16:03:06+09:00",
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
      "collectedAt": "2026-12-07T16:03:06+09:00",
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
      "collectedAt": "2026-12-07T16:03:06+09:00",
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
      "collectedAt": "2026-12-07T16:03:06+09:00",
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
      "collectedAt": "2026-12-07T16:03:06+09:00",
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
      "collectedAt": "2026-12-07T16:03:06+09:00",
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
      "collectedAt": "2026-12-07T16:03:06+09:00",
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
      "collectedAt": "2026-12-07T16:03:06+09:00",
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
      "collectedAt": "2026-12-07T16:03:06+09:00",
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
      "collectedAt": "2026-12-07T16:03:06+09:00",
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
      "collectedAt": "2026-12-07T16:03:06+09:00",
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
      "asOf": "2026-12-07 16:02 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "collectedAt": "2026-12-07T16:03:06+09:00",
      "note": "",
      "marketCap": "1,089조 1,617억원"
    },
    {
      "id": "kr-000660",
      "group": "한국 시총 TOP 10",
      "name": "2. SK하이닉스",
      "unit": "원",
      "value": 1235000,
      "change": -18000,
      "changePct": -1.44,
      "open": 1285000,
      "high": 1290000,
      "low": 1207000,
      "decimals": 0,
      "asOf": "2026-12-07 16:02 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "collectedAt": "2026-12-07T16:03:06+09:00",
      "note": "",
      "marketCap": "872조 8,969억원"
    },
    {
      "id": "kr-402340",
      "group": "한국 시총 TOP 10",
      "name": "3. SK스퀘어",
      "unit": "원",
      "value": 770000,
      "change": -23000,
      "changePct": -2.9,
      "open": 807000,
      "high": 815000,
      "low": 749000,
      "decimals": 0,
      "asOf": "2026-12-07 16:02 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "collectedAt": "2026-12-07T16:03:06+09:00",
      "note": "",
      "marketCap": "101조 5,815억원"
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
      "asOf": "2026-12-07 16:02 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "collectedAt": "2026-12-07T16:03:06+09:00",
      "note": "",
      "marketCap": "72조 794억원"
    },
    {
      "id": "kr-373220",
      "group": "한국 시총 TOP 10",
      "name": "5. LG에너지솔루션",
      "unit": "원",
      "value": 302000,
      "change": -8500,
      "changePct": -2.74,
      "open": 313000,
      "high": 317000,
      "low": 293500,
      "decimals": 0,
      "asOf": "2026-12-07 16:03 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "collectedAt": "2026-12-07T16:03:06+09:00",
      "note": "",
      "marketCap": "70조 6,680억원"
    },
    {
      "id": "kr-207940",
      "group": "한국 시총 TOP 10",
      "name": "6. 삼성바이오로직스",
      "unit": "원",
      "value": 1343000,
      "change": 29000,
      "changePct": 2.21,
      "open": 1321000,
      "high": 1343000,
      "low": 1303000,
      "decimals": 0,
      "asOf": "2026-12-07 16:02 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "collectedAt": "2026-12-07T16:03:06+09:00",
      "note": "",
      "marketCap": "65조 2,174억원"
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
      "asOf": "2026-12-07 16:02 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "collectedAt": "2026-12-07T16:03:06+09:00",
      "note": "",
      "marketCap": "54조 7,325억원"
    },
    {
      "id": "kr-032830",
      "group": "한국 시총 TOP 10",
      "name": "8. 삼성생명",
      "unit": "원",
      "value": 270000,
      "change": -1000,
      "changePct": -0.37,
      "open": 275000,
      "high": 280000,
      "low": 263500,
      "decimals": 0,
      "asOf": "2026-12-07 16:02 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "collectedAt": "2026-12-07T16:03:06+09:00",
      "note": "",
      "marketCap": "54조원"
    },
    {
      "id": "kr-105560",
      "group": "한국 시총 TOP 10",
      "name": "9. KB금융",
      "unit": "원",
      "value": 149300,
      "change": 0,
      "changePct": 0,
      "open": 149900,
      "high": 151400,
      "low": 147000,
      "decimals": 0,
      "asOf": "2026-12-07 16:02 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "collectedAt": "2026-12-07T16:03:06+09:00",
      "note": "",
      "marketCap": "52조 9,549억원"
    },
    {
      "id": "kr-068270",
      "group": "한국 시총 TOP 10",
      "name": "10. 셀트리온",
      "unit": "원",
      "value": 217500,
      "change": -500,
      "changePct": -0.23,
      "open": 218000,
      "high": 221500,
      "low": 215500,
      "decimals": 0,
      "asOf": "2026-12-07 16:03 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/068270"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/068270"
      },
      "collectedAt": "2026-12-07T16:03:06+09:00",
      "note": "",
      "marketCap": "50조 4,881억원"
    }
  ],
  "news": [
    {
      "title": "[환율마감] 넌펌 부진에 원·달러 1310원대 안착 ‘2년3개월만 최저’",
      "press": "이투데이",
      "url": "https://news.google.com/rss/articles/CBMidEFVX3lxTFBKc1FpLVA3cHdDSTdvckhGNGZPQU5QZm1IZlJoZkw3WjdjWXFFcTF0dTF3ZTREdUlXQTIzMlVpRGpWaWFmd3ZrbUVaS0p0SWdFbFQ0ckNlOEZDRnR2NkV2WFJfY3paNXp5VjRJRUhzT204QzF3?oc=5",
      "publishedAt": "2026-12-07",
      "collectedAt": "2026-12-07T16:03:06+09:00"
    },
    {
      "title": "[마감 시황] 엔비디아 악재에 외국인 '팔자'…코스피 0.34% 내려 2거래일 연속 하락",
      "press": "데이터투자",
      "url": "https://news.google.com/rss/articles/CBMic0FVX3lxTE5lak8zRGQ0S0hrNTB3bGlsMDE2bmwtdlVNNmo1RjhfUHh5U2FkMzRCRjVrUG0xZ0RPbk1tMkdYNVFUVnBxUmJmWkoyemdSU3BhekVjSk1xdUJibVVYSjNuWmNyZ1Ywdmdxel9QMjFQdUZQTEU?oc=5",
      "publishedAt": "2026-12-07",
      "collectedAt": "2026-12-07T16:03:06+09:00"
    },
    {
      "title": "[마감시황] 코스피, AI 불확실성에 반도체株 약세…코스피 5200선 후퇴",
      "press": "아주경제",
      "url": "https://news.google.com/rss/articles/CBMiWkFVX3lxTE84bTZFZnItMUM3R2QyWENWTEUySjMwM3pSSzJGOFlzVU9jTUpHc0F6TFhsTmRaTlkxS0FnT2pYbFp0ZFBhOXVsd1cwWTE5Rm1TY2tvMTFYX2pvUdIBWEFVX3lxTFB1Mm9GT1V1TnBnNWpuMEZHVU1Jd1FjWWIzdUhLYUNPbVRaak5xdkQyZUNza1U2NXROU1oyVEJzV09COF80S25oNkhRX1RxVUVvVF8zdHp3Mkw?oc=5",
      "publishedAt": "2026-12-07",
      "collectedAt": "2026-12-07T16:03:06+09:00"
    },
    {
      "title": "[증시 레이더] 코스피↓ 5,223.94 마감⋯외국인 매도세 부담",
      "press": "포커스온경제",
      "url": "https://news.google.com/rss/articles/CBMiX0FVX3lxTE0xYXNoTmZOMDMyekV3ZExlVmEwak9QX0I3S2NNZW9HTFUydXI0WmZ0RXZqYzZ4VDhyeTREOGlfbXFWSHQ5Q3JqcjJZdDctckNJeDhEbVhWYmtaREVQNVdB?oc=5",
      "publishedAt": "2026-12-07",
      "collectedAt": "2026-12-07T16:03:06+09:00"
    },
    {
      "title": "[마감시황] 코스피, 장중 등락 끝 0.34% 하락…5200선은 지켜",
      "press": "블록미디어",
      "url": "https://news.google.com/rss/articles/CBMiWEFVX3lxTE51TUQyNkp0UEFUYVM1aEdySWtnSkxCRjdubHc2UFlOeVUxNV9ST2twTTFIR05ieEdrd2pFRHo0YnVleHVYR01rOEdoeUtUa2xhQVJCeXljUjQ?oc=5",
      "publishedAt": "2026-12-07",
      "collectedAt": "2026-12-07T16:03:06+09:00"
    },
    {
      "title": "[마감시황] AI발 악재에 외인·기관 '팔자'…코스피 5223.94 하락 마감",
      "press": "뉴스핌",
      "url": "https://news.google.com/rss/articles/CBMiXEFVX3lxTE02VzdqbHlkbklMUmhpcGlsU09SV1NxTkpCRkw4c3AwekVCdnNqb1A0R1dIYl9rbWVnbExFNGJrOW95NDlTS0dfQXpuaW9xNUJrTFNMOHo2VWM4VGVr?oc=5",
      "publishedAt": "2026-12-07",
      "collectedAt": "2026-12-07T16:03:06+09:00"
    },
    {
      "title": "원·달러, 1314.4원 마감…약 2년 3개월만 최저",
      "press": "뉴시스",
      "url": "https://news.google.com/rss/articles/CBMiYEFVX3lxTE54U3Y1UWFEek54b2NRaHBEWUFVWnpQX1BJamlwaU9KdFFjZTNVczdCY2QwQnJQekU2amFtUm1VNU0zZUxOMEJrYnhMZWp1bFdUc3ZnWTlMbkpVSm41WGNVcNIBeEFVX3lxTE1QTndsVWp4WWpxUmNzOTI1aHhhdWFXbDJfbVFXU0stSzlhcmc4VHRPTUw2cXh2QWZDT2tNVVYtSFhycXdqSDBxT0huRWh4ckF3dUY4b3VwaDdZMDRzOWlQMU5ydVFmcFNaMFFDUEVJamgtVDVrS25MZw?oc=5",
      "publishedAt": "2026-12-07",
      "collectedAt": "2026-12-07T16:03:06+09:00"
    },
    {
      "title": "코스피, 반등 출발에도 0.34%↓...보안·철강주로 순환매 [마감시황]",
      "press": "매일일보",
      "url": "https://news.google.com/rss/articles/CBMiZEFVX3lxTE1vQWdGRDc5MXd5M0IyeUdPWjJRWmZOWUhHVTAyMTJkRG1wOGgybVhUQ3BRNmM5dUdWRXFUSi1ldy1zYXo0Q0s4ZUhzOC1ELV83Um9wVU5GZTlwejgxcHJKMHFGS1c?oc=5",
      "publishedAt": "2026-12-07",
      "collectedAt": "2026-12-07T16:03:06+09:00"
    },
    {
      "title": "[속보]원·달러 환율, 8.3원 내린 1314.4원 마감",
      "press": "뉴시스",
      "url": "https://news.google.com/rss/articles/CBMiYEFVX3lxTE1zQzF4TTdWT0oyT0RGTGtKWS1OZzZEb2FueHYzY01nQW0zcXJwdmRESF9KWTBHUmp4elk4U0pJc1lXYk84ZnRFdVBITWc0NU92Q3BCdi0zcUk2VXF4ZDhYdNIBeEFVX3lxTFBwS1o3dTJzRTlzMDdtWUJETW1RV3lFNHVIWGxKNjhzVDVDQlFaQ1hocnNrNVA5OXBJUHczZTFoX1pwUzJGaUVGc3E1M1dwa3pwRjBjUGNGV05VNEhoSTZDdjBXODdaYTV0QUs5ZWh6UEJobHhLSHFtMA?oc=5",
      "publishedAt": "2026-12-07",
      "collectedAt": "2026-12-07T16:03:06+09:00"
    },
    {
      "title": "[외환] 원·달러 환율 1314.4원 마감···8.3원↓",
      "press": "서울파이낸스",
      "url": "https://news.google.com/rss/articles/CBMiakFVX3lxTE0yN3pMMWNUcWZrTE5kaXUwbmJTU2JBa0pvVi1IdUkxMXZMS3JTZmMwY20zQWRMSzZaNGlmV3BjSjlJQTVINGtoQTVaYkFhMG82Umt4Y00tY2J6N2JaNWc3T0xsV0JHeDVyeVE?oc=5",
      "publishedAt": "2026-12-07",
      "collectedAt": "2026-12-07T16:03:06+09:00"
    },
    {
      "title": "[주간환율] 원·달러 환율 1310원대... 하향 마감",
      "press": "센머니",
      "url": "https://news.google.com/rss/articles/CBMibEFVX3lxTE9FbG16RHpsOUhXNk1uTE40bkMzM0RyOWV5eWN3T1FPeTBzYWNPaFExbGVCYkxwVkdaTkFuVG50M0I0b21TLWljelllSHpvbDlpVjNya1ZnQlExbnIxcFhKX3ZCUVU2OFk2c0dyZw?oc=5",
      "publishedAt": "2026-12-07",
      "collectedAt": "2026-12-07T16:03:06+09:00"
    },
    {
      "title": "[개장시황] 코스피, 99.83포인트(+1.90%) 오른 5341.38 출발",
      "press": "라이센스뉴스",
      "url": "https://news.google.com/rss/articles/CBMia0FVX3lxTE5TUkZTUTIzM0ZsWHJ0VF9FOTRRelZNaUFXenlJelpRSmhzZEUyUm1XUi1XUVlfNnctQW41bTNIc3E4RkltR2FBRzdBaC1qZFJHUGpUTGZRYjZwcHlhVEpzekR6Q0JwOVJPMVVJ?oc=5",
      "publishedAt": "2026-12-07",
      "collectedAt": "2026-12-07T16:03:06+09:00"
    },
    {
      "title": "Wall Street’s opening bell sounds a different tune as 23 hours-a-day trading begins",
      "press": "The Guardian",
      "url": "https://news.google.com/rss/articles/CBMiiwFBVV95cUxNZ21DdHhLTi0wQWp3ajU0OWZPSlMyQ2tZVjQwbERzQU5XYmJaRk9vU2hjMjhqOFhYYXlBX1VxQk1BZTRubTMwempwcjF5eHR2aEhTREJOZkhRSlRFamc1bEx0cjVmVXdGZk5la3dvcTYxRG1mNHpUenNsQXZqMHZoZUJnSmgzQkY0bjg0?oc=5",
      "publishedAt": "2026-12-07",
      "collectedAt": "2026-12-07T16:03:06+09:00"
    },
    {
      "title": "Wall Street’s Biggest Stock Markets Introduce Round-the-Clock Trading",
      "press": "The New York Times",
      "url": "https://news.google.com/rss/articles/CBMijwFBVV95cUxON1RGWjlYa18zV05Jcllha1VmM2hqYmtqWVZ0TnFWUWVSQXlMb05Fd1lQTWtqQWN1WGZNRkMwV1k5TUdDYW9iVS1uNXlmdXROUTV0SWZqSkFtend4bXQzU0M1UlJjRVJEYk1KWUlYS0RvVGx2dXdpcW1GdjhIekZpWUZpaE9hcmVDaTYtYWM4TQ?oc=5",
      "publishedAt": "2026-12-06",
      "collectedAt": "2026-12-07T16:03:06+09:00"
    }
  ]
};
