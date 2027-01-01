// 시황 현황판 숫자 파일 (GitHub Actions가 5분마다 자동 생성)
// - 시세: CNBC 시세 데이터(지연 시세일 수 있음), 뉴스: Google 뉴스 RSS
// - 가져오지 못한 지표는 이전 값을 그대로 두며, 그 값의 asOf·collectedAt이 함께 남는다.
window.MARKET_DATA = {
  "generatedAt": "2027-01-01T10:10:18+09:00",
  "metrics": [
    {
      "id": "kospi",
      "group": "주식",
      "name": "코스피",
      "unit": "pt",
      "value": 5177.8,
      "change": -60.64,
      "changePct": -1.16,
      "open": 5160.62,
      "high": 5188.46,
      "low": 5137.86,
      "asOf": "2026-12-30 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "collectedAt": "2027-01-01T10:10:18+09:00",
      "note": ""
    },
    {
      "id": "kosdaq",
      "group": "주식",
      "name": "코스닥",
      "unit": "pt",
      "value": 779.11,
      "change": 17.31,
      "changePct": 2.27,
      "open": 758.84,
      "high": 779.21,
      "low": 758.66,
      "asOf": "2026-12-30 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "collectedAt": "2027-01-01T10:10:18+09:00",
      "note": ""
    },
    {
      "id": "sp500",
      "group": "주식",
      "name": "S&P 500",
      "unit": "pt",
      "value": 7265.61,
      "change": -65.83,
      "changePct": -0.9,
      "open": 7314.37,
      "high": 7322.6,
      "low": 7217.92,
      "asOf": "2026-12-31 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "collectedAt": "2027-01-01T10:10:18+09:00",
      "note": ""
    },
    {
      "id": "nasdaq",
      "group": "주식",
      "name": "나스닥 종합",
      "unit": "pt",
      "value": 24493.17,
      "change": -236.65,
      "changePct": -0.96,
      "open": 24691.88,
      "high": 24704.32,
      "low": 24283.2,
      "asOf": "2026-12-31 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "collectedAt": "2027-01-01T10:10:18+09:00",
      "note": ""
    },
    {
      "id": "dow",
      "group": "주식",
      "name": "다우 존스",
      "unit": "pt",
      "value": 49520.78,
      "change": -441.73,
      "changePct": -0.88,
      "open": 49843.87,
      "high": 49843.87,
      "low": 49236.86,
      "asOf": "2026-12-31 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "collectedAt": "2027-01-01T10:10:18+09:00",
      "note": ""
    },
    {
      "id": "ndx",
      "group": "주식",
      "name": "나스닥 100",
      "unit": "pt",
      "value": 27264.36,
      "change": -290.82,
      "changePct": -1.06,
      "open": 27521.29,
      "high": 27536.72,
      "low": 27027.94,
      "asOf": "2026-12-31 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "collectedAt": "2027-01-01T10:10:18+09:00",
      "note": ""
    },
    {
      "id": "usdkrw",
      "group": "환율",
      "name": "원/달러 (USD)",
      "unit": "원",
      "value": 1330.37,
      "change": -0.28,
      "changePct": -0.02,
      "open": 1330.64,
      "high": 1331.74,
      "low": 1330.88,
      "asOf": "2026-12-31 20:06 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "collectedAt": "2027-01-01T10:10:18+09:00",
      "note": ""
    },
    {
      "id": "jpykrw",
      "group": "환율",
      "name": "원/엔 (100엔)",
      "unit": "원",
      "value": 816.23,
      "change": -0.17,
      "changePct": -0.02,
      "open": 816.39,
      "high": 817.07,
      "low": 816.64,
      "asOf": "2026-12-31 20:06 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "collectedAt": "2027-01-01T10:10:18+09:00",
      "note": ""
    },
    {
      "id": "eurkrw",
      "group": "환율",
      "name": "원/유로 (EUR)",
      "unit": "원",
      "value": 1402.21,
      "change": -0.3,
      "changePct": -0.02,
      "open": 1402.51,
      "high": 1403.88,
      "low": 1402.66,
      "asOf": "2026-12-31 20:06 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "collectedAt": "2027-01-01T10:10:18+09:00",
      "note": ""
    },
    {
      "id": "us10y",
      "group": "채권금리",
      "name": "미국 국채 10년",
      "unit": "%",
      "value": 5.2,
      "change": 0.144,
      "changePct": "확인 필요",
      "open": 5.083,
      "high": 5.208,
      "low": 5.074,
      "asOf": "2026-12-31 14:30 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "collectedAt": "2027-01-01T10:10:18+09:00",
      "note": "금리는 등락률 미사용"
    },
    {
      "id": "kr3y",
      "group": "채권금리",
      "name": "한국 국고채 3년",
      "unit": "%",
      "value": 3.51,
      "change": -0.001,
      "changePct": "확인 필요",
      "open": 3.51,
      "high": 3.51,
      "low": 3.51,
      "asOf": "2026-12-31 18:41 시세 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "collectedAt": "2027-01-01T10:10:18+09:00",
      "note": "금리는 등락률 미사용"
    },
    {
      "id": "krcorp3y",
      "group": "채권금리",
      "name": "한국 회사채 3년 (AA-)",
      "unit": "%",
      "value": 4.162,
      "change": 0,
      "changePct": "확인 필요",
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-31 일별 금리 (한국은행)",
      "source": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "ohlcSource": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "collectedAt": "2027-01-01T10:10:18+09:00",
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
      "asOf": "2026-12-29 일별 금리 (한국은행)",
      "source": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "ohlcSource": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "collectedAt": "2027-01-01T10:10:18+09:00",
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
      "collectedAt": "2027-01-01T10:10:18+09:00",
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
      "value": 3588.9,
      "change": 55.3,
      "changePct": 1.56,
      "open": 3537.4,
      "high": 3606,
      "low": 3519.4,
      "asOf": "2026-12-31 19:16 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "collectedAt": "2027-01-01T10:10:18+09:00",
      "note": ""
    },
    {
      "id": "silver",
      "group": "원자재",
      "name": "은",
      "unit": "달러/oz",
      "value": 42.54,
      "change": 1.97,
      "changePct": 4.86,
      "open": 40.67,
      "high": 43.48,
      "low": 40.29,
      "asOf": "2026-12-31 19:16 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "collectedAt": "2027-01-01T10:10:18+09:00",
      "note": ""
    },
    {
      "id": "wti",
      "group": "원자재",
      "name": "WTI 유가",
      "unit": "달러/배럴",
      "value": 80.64,
      "change": 4.28,
      "changePct": 5.61,
      "open": 77.43,
      "high": 81.64,
      "low": 77.19,
      "asOf": "2026-12-31 19:15 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "collectedAt": "2027-01-01T10:10:18+09:00",
      "note": ""
    },
    {
      "id": "btc",
      "group": "암호화폐",
      "name": "비트코인",
      "unit": "달러",
      "value": 49183.75,
      "change": 940.5,
      "changePct": 1.95,
      "open": 48240,
      "high": 51642.75,
      "low": 48171.4,
      "asOf": "2026-12-31 20:10 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "collectedAt": "2027-01-01T10:10:18+09:00",
      "note": ""
    },
    {
      "id": "eth",
      "group": "암호화폐",
      "name": "이더리움",
      "unit": "달러",
      "value": 1592.37,
      "change": 35.21,
      "changePct": 2.26,
      "open": 1556.73,
      "high": 1655.35,
      "low": 1554.11,
      "asOf": "2026-12-31 20:10 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "collectedAt": "2027-01-01T10:10:18+09:00",
      "note": ""
    },
    {
      "id": "bnb",
      "group": "암호화폐",
      "name": "BNB",
      "unit": "달러",
      "value": 463.9,
      "change": -10.6,
      "changePct": -2.23,
      "open": 474.5,
      "high": 478.8,
      "low": 459,
      "asOf": "2027-01-01 10:10 시세 (한국 시간, 24시간 기준)",
      "source": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "ohlcSource": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "collectedAt": "2027-01-01T10:10:18+09:00",
      "note": "USDT 기준 시세"
    },
    {
      "id": "us-aapl",
      "group": "미국 시총 TOP 10",
      "name": "1. 애플 · AAPL",
      "unit": "달러",
      "value": 337.33,
      "change": -2.65,
      "changePct": -0.78,
      "open": 339.94,
      "high": 340.23,
      "low": 335.1,
      "asOf": "2026-12-31 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "collectedAt": "2027-01-01T10:10:18+09:00",
      "note": "",
      "marketCap": "4.90조 달러"
    },
    {
      "id": "us-msft",
      "group": "미국 시총 TOP 10",
      "name": "2. 마이크로소프트 · MSFT",
      "unit": "달러",
      "value": 457.31,
      "change": -4.86,
      "changePct": -1.05,
      "open": 461.39,
      "high": 462.6,
      "low": 452.97,
      "asOf": "2026-12-31 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "collectedAt": "2027-01-01T10:10:18+09:00",
      "note": "",
      "marketCap": "3.40조 달러"
    },
    {
      "id": "us-googl",
      "group": "미국 시총 TOP 10",
      "name": "3. 알파벳 · GOOGL",
      "unit": "달러",
      "value": 281.25,
      "change": -0.8,
      "changePct": -0.28,
      "open": 280.5,
      "high": 281.88,
      "low": 277.95,
      "asOf": "2026-12-31 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "collectedAt": "2027-01-01T10:10:18+09:00",
      "note": "",
      "marketCap": "3.38조 달러"
    },
    {
      "id": "us-nvda",
      "group": "미국 시총 TOP 10",
      "name": "4. 엔비디아 · NVDA",
      "unit": "달러",
      "value": 134.85,
      "change": -1.82,
      "changePct": -1.33,
      "open": 135.45,
      "high": 136.64,
      "low": 133.91,
      "asOf": "2026-12-31 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "collectedAt": "2027-01-01T10:10:18+09:00",
      "note": "",
      "marketCap": "3.24조 달러"
    },
    {
      "id": "us-amzn",
      "group": "미국 시총 TOP 10",
      "name": "5. 아마존 · AMZN",
      "unit": "달러",
      "value": 270.02,
      "change": -1.82,
      "changePct": -0.67,
      "open": 271.66,
      "high": 271.97,
      "low": 267.47,
      "asOf": "2026-12-31 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "collectedAt": "2027-01-01T10:10:18+09:00",
      "note": "",
      "marketCap": "2.92조 달러"
    },
    {
      "id": "us-avgo",
      "group": "미국 시총 TOP 10",
      "name": "6. 브로드컴 · AVGO",
      "unit": "달러",
      "value": 386.85,
      "change": -6.84,
      "changePct": -1.74,
      "open": 390.65,
      "high": 391.85,
      "low": 385.25,
      "asOf": "2026-12-31 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "collectedAt": "2027-01-01T10:10:18+09:00",
      "note": "",
      "marketCap": "1.85조 달러"
    },
    {
      "id": "us-meta",
      "group": "미국 시총 TOP 10",
      "name": "7. 메타 · META",
      "unit": "달러",
      "value": 703.13,
      "change": -2.06,
      "changePct": -0.29,
      "open": 704.09,
      "high": 705.05,
      "low": 693.25,
      "asOf": "2026-12-31 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "collectedAt": "2027-01-01T10:10:18+09:00",
      "note": "",
      "marketCap": "1.82조 달러"
    },
    {
      "id": "us-tsla",
      "group": "미국 시총 TOP 10",
      "name": "8. 테슬라 · TSLA",
      "unit": "달러",
      "value": 389.99,
      "change": 2.45,
      "changePct": 0.63,
      "open": 387.48,
      "high": 393.19,
      "low": 383.6,
      "asOf": "2026-12-31 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "collectedAt": "2027-01-01T10:10:18+09:00",
      "note": "",
      "marketCap": "1.54조 달러"
    },
    {
      "id": "us-brkb",
      "group": "미국 시총 TOP 10",
      "name": "9. 버크셔 해서웨이 · BRK.B",
      "unit": "달러",
      "value": 587.01,
      "change": -4.35,
      "changePct": -0.74,
      "open": 590.93,
      "high": 591.41,
      "low": 584.51,
      "asOf": "2026-12-31 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "collectedAt": "2027-01-01T10:10:18+09:00",
      "note": "",
      "marketCap": "1.27조 달러"
    },
    {
      "id": "us-lly",
      "group": "미국 시총 TOP 10",
      "name": "10. 일라이 릴리 · LLY",
      "unit": "달러",
      "value": 1326.73,
      "change": -12.52,
      "changePct": -0.93,
      "open": 1336.93,
      "high": 1345.26,
      "low": 1322.5,
      "asOf": "2026-12-31 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "collectedAt": "2027-01-01T10:10:18+09:00",
      "note": "",
      "marketCap": "1.25조 달러"
    },
    {
      "id": "kr-005930",
      "group": "한국 시총 TOP 10",
      "name": "1. 삼성전자",
      "unit": "원",
      "value": 176500,
      "change": -4600,
      "changePct": -2.54,
      "open": 177400,
      "high": 177700,
      "low": 175100,
      "decimals": 0,
      "asOf": "2026-12-30 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "collectedAt": "2027-01-01T10:10:18+09:00",
      "note": "",
      "marketCap": "1,031조 8,682억원"
    },
    {
      "id": "kr-000660",
      "group": "한국 시총 TOP 10",
      "name": "2. SK하이닉스",
      "unit": "원",
      "value": 1129000,
      "change": -28000,
      "changePct": -2.42,
      "open": 1130000,
      "high": 1133000,
      "low": 1109000,
      "decimals": 0,
      "asOf": "2026-12-30 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "collectedAt": "2027-01-01T10:10:18+09:00",
      "note": "",
      "marketCap": "797조 9,762억원"
    },
    {
      "id": "kr-402340",
      "group": "한국 시총 TOP 10",
      "name": "3. SK스퀘어",
      "unit": "원",
      "value": 685000,
      "change": -22000,
      "changePct": -3.11,
      "open": 691000,
      "high": 692000,
      "low": 669000,
      "decimals": 0,
      "asOf": "2026-12-30 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "collectedAt": "2027-01-01T10:10:18+09:00",
      "note": "",
      "marketCap": "90조 3,679억원"
    },
    {
      "id": "kr-373220",
      "group": "한국 시총 TOP 10",
      "name": "4. LG에너지솔루션",
      "unit": "원",
      "value": 365000,
      "change": 10500,
      "changePct": 2.96,
      "open": 350000,
      "high": 372000,
      "low": 348000,
      "decimals": 0,
      "asOf": "2026-12-30 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "collectedAt": "2027-01-01T10:10:18+09:00",
      "note": "",
      "marketCap": "85조 4,100억원"
    },
    {
      "id": "kr-207940",
      "group": "한국 시총 TOP 10",
      "name": "5. 삼성바이오로직스",
      "unit": "원",
      "value": 1588000,
      "change": 121000,
      "changePct": 8.25,
      "open": 1473000,
      "high": 1612000,
      "low": 1471000,
      "decimals": 0,
      "asOf": "2026-12-30 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "collectedAt": "2027-01-01T10:10:18+09:00",
      "note": "",
      "marketCap": "77조 1,148억원"
    },
    {
      "id": "kr-005380",
      "group": "한국 시총 TOP 10",
      "name": "6. 현대차",
      "unit": "원",
      "value": 318500,
      "change": 500,
      "changePct": 0.16,
      "open": 314500,
      "high": 322000,
      "low": 310500,
      "decimals": 0,
      "asOf": "2026-12-30 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "collectedAt": "2027-01-01T10:10:18+09:00",
      "note": "",
      "marketCap": "64조 8,041억원"
    },
    {
      "id": "kr-009150",
      "group": "한국 시총 TOP 10",
      "name": "7. 삼성전기",
      "unit": "원",
      "value": 887000,
      "change": -34000,
      "changePct": -3.69,
      "open": 902000,
      "high": 904000,
      "low": 871000,
      "decimals": 0,
      "asOf": "2026-12-30 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "collectedAt": "2027-01-01T10:10:18+09:00",
      "note": "",
      "marketCap": "64조 4,793억원"
    },
    {
      "id": "kr-068270",
      "group": "한국 시총 TOP 10",
      "name": "8. 셀트리온",
      "unit": "원",
      "value": 232000,
      "change": 7500,
      "changePct": 3.34,
      "open": 224000,
      "high": 234000,
      "low": 222500,
      "decimals": 0,
      "asOf": "2026-12-30 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/068270"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/068270"
      },
      "collectedAt": "2027-01-01T10:10:18+09:00",
      "note": "",
      "marketCap": "53조 8,540억원"
    },
    {
      "id": "kr-032830",
      "group": "한국 시총 TOP 10",
      "name": "9. 삼성생명",
      "unit": "원",
      "value": 269000,
      "change": -5500,
      "changePct": -2,
      "open": 273500,
      "high": 273500,
      "low": 258500,
      "decimals": 0,
      "asOf": "2026-12-30 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "collectedAt": "2027-01-01T10:10:18+09:00",
      "note": "",
      "marketCap": "53조 8,000억원"
    },
    {
      "id": "kr-105560",
      "group": "한국 시총 TOP 10",
      "name": "10. KB금융",
      "unit": "원",
      "value": 142400,
      "change": -2400,
      "changePct": -1.66,
      "open": 144500,
      "high": 144900,
      "low": 141700,
      "decimals": 0,
      "asOf": "2026-12-30 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "collectedAt": "2027-01-01T10:10:18+09:00",
      "note": "",
      "marketCap": "50조 5,075억원"
    }
  ],
  "news": [
    {
      "title": "뉴욕｜뉴욕증시 4일째 하락 마감…S&P 연간 6.1% 그쳐",
      "press": "OBC 뉴스",
      "url": "https://news.google.com/rss/articles/CBMiakFVX3lxTE5RZmRHMzZIdnJyNU1zbmkzb3o3OVBLMUdIQjNMTGlEWUw1X3ltb2gtNUlnQ0VwZ0lDUzNvYWNSSWt3NGp3NDhnZUkzNl9LWWJBVlVwNXNxeE5NMS1yVFlLem1la2tVNVVKa2c?oc=5",
      "publishedAt": "2027-01-01",
      "collectedAt": "2027-01-01T10:10:18+09:00"
    },
    {
      "title": "[뉴욕증시 주간결산] 연말 나흘 연속 하락…S&P500 주간 2.2%↓, 올해 6.1% 상승으로 마감",
      "press": "더페어",
      "url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE9La04wVWRkZHl6TUNfNWE0TGp3NjVncE1idUEtcWw4bnlvRUZucXBiS2ZmaGZjTUJqSDExaDg0Zmo3V2VnS20tczB3eXhXS1lGa2hDb0FhUkZmT2wwZzZlSVhOdEVfRE0zQTNCazdNWVfSAXRBVV95cUxPb0FDX2xHZzBCZG1lRDBIMlEwc0thcHAwMlpWUC1jZEd2RjdLalhoa3hfN1JubUtZZ2R5ZGx3dVdHdlF0RzNndHJUUlFPZ1czNFpBN2NOcVNrZWpTb3RlczRuNTdOa1RkUk5LblVIMnQzOVRfbA?oc=5",
      "publishedAt": "2027-01-01",
      "collectedAt": "2027-01-01T10:10:18+09:00"
    },
    {
      "title": "[뉴욕증시] 다우지수 4거래일째 약세…유가·금리 급등 탓",
      "press": "자본시장뉴스",
      "url": "https://news.google.com/rss/articles/CBMiaEFVX3lxTFBDV3RES0hRakc1YW9hWkxwY2FUNlpXMm41UGNreHNlVUpBODBSSHVLeHVneUFrZS1abzVSU3JQUTZPUUZ1MlFmdzA2aXhJWTZLZkFlSHJVMDdlUlEwLUhIS1Y0MmFNNno1?oc=5",
      "publishedAt": "2027-01-01",
      "collectedAt": "2027-01-01T10:10:18+09:00"
    },
    {
      "title": "뉴욕증시, 중동·관세·고금리 악재에 30년 만에 최악 연말 마감",
      "press": "산경투데이",
      "url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE4wcUFBNFJDZERyVEQzNjFXai1jZUQwWmtraDAxanpfc0p2OU9nZzJMbkloWE5YNk1JVmRma3NCaDUwZldRSnlHeU5TbG4yQUFlSnpHbjRTY2pSTjlCM0NIbGVFSkQzUUY0WENRUnVRdlrSAXRBVV95cUxQMVM3TDdfdEZEZXZFZ3U5SVIyYm1HMmtucExnbnA2TU03bnRrM3F2N0N3WWFuNDc5UWUxMENXbjBVN1hKaDEweGp3RWpiN2hXdEpPUDk3ZktoUFVoVExiVGhpTmZiVDI0RzlERlpyUHpOb3AyVA?oc=5",
      "publishedAt": "2027-01-01",
      "collectedAt": "2027-01-01T10:10:18+09:00"
    },
    {
      "title": "산타 없이 끝난 2026년 뉴욕 증시, 연말 최종 거래일 기준 30년 만에 최저로 하락 마감",
      "press": "YTN",
      "url": "https://news.google.com/rss/articles/CBMiXkFVX3lxTE9DVmRNOVdNdW5VbkluOWJYdmI5MThLOTM2R19WYUNXWmdlU2t6YVlwQWlrWl9DNENOam9Yb2JublJkemRZMFg3cmVRUUdNTC1FOFRkY0NaR25OcGozYUE?oc=5",
      "publishedAt": "2027-01-01",
      "collectedAt": "2027-01-01T10:10:18+09:00"
    },
    {
      "title": "뉴욕증시 3대 지수 주가 4일 연속 하락 마감",
      "press": "재경일보",
      "url": "https://news.google.com/rss/articles/CBMiS0FVX3lxTFBtbkVPOW1ZRXdfZEV4cWIwQzNET0p1NnA2bEE5WS1hckgzZFZCSEVCRWtJb2VRZlUyY0tEWmQ1c3dhRTF0dDQzbkJ5SQ?oc=5",
      "publishedAt": "2027-01-01",
      "collectedAt": "2027-01-01T10:10:18+09:00"
    },
    {
      "title": "이란·관세·금리 삼중고에 산타 없는 뉴욕증시…4거래일 연속 하락 마감",
      "press": "전남일보|진일보",
      "url": "https://news.google.com/rss/articles/CBMib0FVX3lxTFA0SmlLNWJ2UnA4OEppeGhaS1ctS29HNWNLY0xCQ29zcUNIZVQtTi1rYjNob05KQnYxNF84NzhEQ3Bjd0d3TVR5OUdMMmxBcWhLbVNYcDRxeER1emdMYWNGSUFaZC00NTJJTXdibFJZUQ?oc=5",
      "publishedAt": "2027-01-01",
      "collectedAt": "2027-01-01T10:10:18+09:00"
    },
    {
      "title": "나흘째 미끄러진 뉴욕증시…연말 장마저 ‘불안의 그림자’",
      "press": "뉴스로드",
      "url": "https://news.google.com/rss/articles/CBMia0FVX3lxTFBPUDBRVDduY2xvcl9uUFNXRjFFQ0VOLXlLY2pLVlRzRnM0VFdvUklYTkE1OEdheHpGTUxYT3dFSWpNUkFVdUdVeDBhQkxuU0NfeE1FOHZ3aEFZaUFpYUdiTTctWE9SVlIteGVr0gFvQVVfeXFMTmF4X1M1eGtteWhxWS03V216bnBtdk8taVdSNFlRX2NhODE5elU2UTc2SlF1ZVhaa2VzRXV3MzlZM3QxZDFWVVIxWkltT0JjZEFCbGs5d19CMXhfWDZGZ1dCYWtrVVk5WEIyeVl1b0k0?oc=5",
      "publishedAt": "2027-01-01",
      "collectedAt": "2027-01-01T10:10:18+09:00"
    },
    {
      "title": "달러-원 환율, 1,327.40원으로 야간거래 마감",
      "press": "연합인포맥스",
      "url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE9oc1gxZDd1XzNJMFlrdWxXOVVXSXBnVzlNVnNoYlFtTWZudG00cjdkWXAwenlYMWg2X19LMmQ0dVVLMWhEMDFxUTFwbU5IZ2ZVcmNEQVcxV0xQRkd5UnJMWGpfNlhMSGlwOUVEd0V3WkI?oc=5",
      "publishedAt": "2027-01-01",
      "collectedAt": "2027-01-01T10:10:18+09:00"
    },
    {
      "title": "2026년 마지막날 원/달러 환율 1,325.9원 마감",
      "press": "재경일보",
      "url": "https://news.google.com/rss/articles/CBMiS0FVX3lxTE9yNDAzQnhWeGMxTTJHc3hfZVNjVzB3TXQxSnBQQ3lVS2toa2VkcHpzSHF1ZEQ5YTFZR294RHR0YkYzM3gwckYtRE1nTQ?oc=5",
      "publishedAt": "2026-12-31",
      "collectedAt": "2027-01-01T10:10:18+09:00"
    },
    {
      "title": "원/달러 환율, 1,325.9원으로 한 해 마감...상반기 1,560원대서 하락",
      "press": "https://www.ppss.kr/",
      "url": "https://news.google.com/rss/articles/CBMiZEFVX3lxTFBzS0I4d0E2WGVMeXJBM0ZKS2kwbXR1SkQwM0QzOFhZT1M3em1OcGNzMHl6Nm5EVk11eDJnMGRKN0ZNSlJKS2t4bnEteVFaSG9DSS12RGU5ZmZxUTlJS0RQRzI4MkQ?oc=5",
      "publishedAt": "2026-12-31",
      "collectedAt": "2027-01-01T10:10:18+09:00"
    },
    {
      "title": "2026년 마지막날 원·달러 환율 1,325.9원 마감",
      "press": "KBS 뉴스",
      "url": "https://news.google.com/rss/articles/CBMibkFVX3lxTE1yTjh3ZldkOTVVc0dmc3BZSUtjNFQxNjhJNnVCbi00a0h3S2tkOW9BSU1YUE5vVWJHSUR2aFc1WS1OWXNQYTlPSElkdmg4SEpfaUtwMUl6MnNoVGlJNGRZaWpBcEJ4dEJ0NW92Yzd3?oc=5",
      "publishedAt": "2026-12-31",
      "collectedAt": "2027-01-01T10:10:18+09:00"
    },
    {
      "title": "Thursday’s Biggest Dividend Stock Calls From Wall Street: NRG, Truist, PNC and More",
      "press": "24/7 Wall St.",
      "url": "https://news.google.com/rss/articles/CBMiwAFBVV95cUxPWVNzZEVtUFBZUzVCUDBJQThybGkyNkhiZ05vUDJoM2o1UWhjVmxPLUlGalRnaU1MbnNDYW56bDJkd1lLM19MM1o5NlN6NmVpb3dacnNMSVNRLTd3R19OeURhWnIyeUpfdDNsYnBYYTd5U0RaeWdnQlRheUlIUm9pemJ1WFFPNDJBMlEwaUUwQVpZd24wbEh0X1pDZXByaE9VakFzQ3QtQnM2cFRfRnhVOGxoM0lSODV3enNyb242YTQ?oc=5",
      "publishedAt": "2026-12-31",
      "collectedAt": "2027-01-01T10:10:18+09:00"
    },
    {
      "title": "'The Oxygen Though Is Getting Thin,' Michael Burry Wrote After Shorting Palo Alto Networks. The Stock Just Closed at a Record, Up 32% Since He Said He'd Short It",
      "press": "24/7 Wall St.",
      "url": "https://news.google.com/rss/articles/CBMipAJBVV95cUxPUDJJZEVqTjhPYlBuV3ZKdXJQRktfMWpTZ1JCN1Z4cTZpUUczREgteHp2SDdfVHEzSEw3TEVkUHdqUXZjZ1h6Q0NLS0NydnBVRGZFVE9PcjRONGk3NUxSZGl5YXJVMFA5UUQwM1pqVHAwZTBjVkxralZfVmpZZTdZY0dhVFdvWkp0ZHZZb3FpYi1VdUVKem9wd1RJUDl2Nl9NejRuemN5cDVmQlZXNTlQdmxESHF4cmcybC1IVEMyS2ZtczA5NVREdl9keDQ0X3VZdmJOTGtVaUcwdFYtWmp4d0lnRlpMTnlMTXU1R0UtS29Jc01HYTNnNXhSZGpHT0RTTjh2VG9xWmtZbGdhYmx2Ml9kNmdGSzJRbTRLRFIwVk9ScHFM?oc=5",
      "publishedAt": "2026-12-31",
      "collectedAt": "2027-01-01T10:10:18+09:00"
    },
    {
      "title": "Stock Market Today, DIA Falls 0.99% as Stocks Close Lower",
      "press": "Gotrade",
      "url": "https://news.google.com/rss/articles/CBMifEFVX3lxTE9xWHNqM3lqRGdvNkFEV1djZms0bVFDbW1UaDRYUlVoVlBrVnk1cDlFQUdqdjh2emZnZkxDN1Y4Zmc0SXNIZnJ3c09sYU9XSkYycHZfMUxmZ0FKa3pxZXJnVVNORGY0LXlycG0tSzRQVzFaZDFqbnFQajUzV1I?oc=5",
      "publishedAt": "2026-12-31",
      "collectedAt": "2027-01-01T10:10:18+09:00"
    }
  ]
};
