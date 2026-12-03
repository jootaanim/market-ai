// 시황 현황판 숫자 파일 (GitHub Actions가 5분마다 자동 생성)
// - 시세: CNBC 시세 데이터(지연 시세일 수 있음), 뉴스: Google 뉴스 RSS
// - 가져오지 못한 지표는 이전 값을 그대로 두며, 그 값의 asOf·collectedAt이 함께 남는다.
window.MARKET_DATA = {
  "generatedAt": "2026-12-04T06:40:48+09:00",
  "metrics": [
    {
      "id": "kospi",
      "group": "주식",
      "name": "코스피",
      "unit": "pt",
      "value": 5518.27,
      "change": "확인 필요",
      "changePct": "확인 필요",
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-03 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "collectedAt": "2026-12-04T06:40:48+09:00",
      "note": ""
    },
    {
      "id": "kosdaq",
      "group": "주식",
      "name": "코스닥",
      "unit": "pt",
      "value": 756.13,
      "change": "확인 필요",
      "changePct": "확인 필요",
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-03 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "collectedAt": "2026-12-04T06:40:48+09:00",
      "note": ""
    },
    {
      "id": "sp500",
      "group": "주식",
      "name": "S&P 500",
      "unit": "pt",
      "value": 7405.98,
      "change": 4.72,
      "changePct": 0.06,
      "open": 7356.76,
      "high": 7421.78,
      "low": 7345.47,
      "asOf": "2026-12-03 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "collectedAt": "2026-12-04T06:40:48+09:00",
      "note": ""
    },
    {
      "id": "nasdaq",
      "group": "주식",
      "name": "나스닥 종합",
      "unit": "pt",
      "value": 24773.02,
      "change": 84.01,
      "changePct": 0.34,
      "open": 24566.87,
      "high": 24865.43,
      "low": 24506.61,
      "asOf": "2026-12-03 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "collectedAt": "2026-12-04T06:40:48+09:00",
      "note": ""
    },
    {
      "id": "dow",
      "group": "주식",
      "name": "다우 존스",
      "unit": "pt",
      "value": 51156.87,
      "change": -100.45,
      "changePct": -0.2,
      "open": 50853.1,
      "high": 51245.97,
      "low": 50736.04,
      "asOf": "2026-12-03 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "collectedAt": "2026-12-04T06:40:48+09:00",
      "note": ""
    },
    {
      "id": "ndx",
      "group": "주식",
      "name": "나스닥 100",
      "unit": "pt",
      "value": 27610.99,
      "change": 243.44,
      "changePct": 0.89,
      "open": 27307.98,
      "high": 27747.08,
      "low": 27260.34,
      "asOf": "2026-12-03 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "collectedAt": "2026-12-04T06:40:48+09:00",
      "note": ""
    },
    {
      "id": "usdkrw",
      "group": "환율",
      "name": "원/달러 (USD)",
      "unit": "원",
      "value": 1318.3,
      "change": -6.96,
      "changePct": -0.53,
      "open": 1326.69,
      "high": 1327.42,
      "low": 1317.52,
      "asOf": "2026-12-03 16:40 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "collectedAt": "2026-12-04T06:40:48+09:00",
      "note": ""
    },
    {
      "id": "jpykrw",
      "group": "환율",
      "name": "원/엔 (100엔)",
      "unit": "원",
      "value": 819.43,
      "change": -4.53,
      "changePct": -0.55,
      "open": 824.85,
      "high": 826.16,
      "low": 819.37,
      "asOf": "2026-12-03 16:40 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "collectedAt": "2026-12-04T06:40:48+09:00",
      "note": ""
    },
    {
      "id": "eurkrw",
      "group": "환율",
      "name": "원/유로 (EUR)",
      "unit": "원",
      "value": 1426.14,
      "change": -10.04,
      "changePct": -0.7,
      "open": 1436.05,
      "high": 1439.03,
      "low": 1425.56,
      "asOf": "2026-12-03 16:40 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "collectedAt": "2026-12-04T06:40:48+09:00",
      "note": ""
    },
    {
      "id": "us10y",
      "group": "채권금리",
      "name": "미국 국채 10년",
      "unit": "%",
      "value": 5.091,
      "change": 0.015,
      "changePct": "확인 필요",
      "open": 5.048,
      "high": 5.097,
      "low": 5.008,
      "asOf": "2026-12-03 16:40 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "collectedAt": "2026-12-04T06:40:48+09:00",
      "note": "금리는 등락률 미사용"
    },
    {
      "id": "kr3y",
      "group": "채권금리",
      "name": "한국 국고채 3년",
      "unit": "%",
      "value": 3.767,
      "change": 0.034,
      "changePct": "확인 필요",
      "open": 3.746,
      "high": 3.786,
      "low": 3.737,
      "asOf": "2026-12-03 16:18 시세 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "collectedAt": "2026-12-04T06:40:48+09:00",
      "note": "금리는 등락률 미사용"
    },
    {
      "id": "krcorp3y",
      "group": "채권금리",
      "name": "한국 회사채 3년 (AA-)",
      "unit": "%",
      "value": 4.431,
      "change": 0.028,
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
      "collectedAt": "2026-12-04T06:40:48+09:00",
      "note": "일별 확정 금리 · 시가·고가·저가 없음"
    },
    {
      "id": "gold",
      "group": "원자재",
      "name": "금",
      "unit": "달러/oz",
      "value": 3763.5,
      "change": 84,
      "changePct": 2.28,
      "open": 3687.1,
      "high": 3803.6,
      "low": 3662.9,
      "asOf": "2026-12-03 16:30 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "collectedAt": "2026-12-04T06:40:48+09:00",
      "note": ""
    },
    {
      "id": "silver",
      "group": "원자재",
      "name": "은",
      "unit": "달러/oz",
      "value": 46.22,
      "change": 1.49,
      "changePct": 3.33,
      "open": 44.73,
      "high": 47.01,
      "low": 44.32,
      "asOf": "2026-12-03 16:30 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "collectedAt": "2026-12-04T06:40:48+09:00",
      "note": ""
    },
    {
      "id": "wti",
      "group": "원자재",
      "name": "WTI 유가",
      "unit": "달러/배럴",
      "value": 84.27,
      "change": -2.72,
      "changePct": -3.13,
      "open": 87.44,
      "high": 87.54,
      "low": 84.14,
      "asOf": "2026-12-03 16:30 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "collectedAt": "2026-12-04T06:40:48+09:00",
      "note": ""
    },
    {
      "id": "btc",
      "group": "암호화폐",
      "name": "비트코인",
      "unit": "달러",
      "value": 53563.75,
      "change": -6005.35,
      "changePct": -10.08,
      "open": 59588.75,
      "high": 59588.75,
      "low": 50748.5,
      "asOf": "2026-12-03 16:40 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "collectedAt": "2026-12-04T06:40:48+09:00",
      "note": ""
    },
    {
      "id": "eth",
      "group": "암호화폐",
      "name": "이더리움",
      "unit": "달러",
      "value": 1633.28,
      "change": -38.18,
      "changePct": -2.28,
      "open": 1671.86,
      "high": 1671.86,
      "low": 1480.95,
      "asOf": "2026-12-03 16:40 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "collectedAt": "2026-12-04T06:40:48+09:00",
      "note": ""
    },
    {
      "id": "bnb",
      "group": "암호화폐",
      "name": "BNB",
      "unit": "달러",
      "value": 521.1,
      "change": -41.16,
      "changePct": -7.32,
      "open": 562.26,
      "high": 564.36,
      "low": 500.01,
      "asOf": "2026-12-04 06:40 시세 (한국 시간, 24시간 기준)",
      "source": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "ohlcSource": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "collectedAt": "2026-12-04T06:40:48+09:00",
      "note": "USDT 기준 시세"
    },
    {
      "id": "us-aapl",
      "group": "미국 시총 TOP 10",
      "name": "1. 애플 · AAPL",
      "unit": "달러",
      "value": 346.85,
      "change": -4.1,
      "changePct": -1.17,
      "open": 349.49,
      "high": 349.49,
      "low": 343.72,
      "asOf": "2026-12-03 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "collectedAt": "2026-12-04T06:40:48+09:00",
      "note": "",
      "marketCap": "5.04조 달러"
    },
    {
      "id": "us-nvda",
      "group": "미국 시총 TOP 10",
      "name": "2. 엔비디아 · NVDA",
      "unit": "달러",
      "value": 150.57,
      "change": -1.15,
      "changePct": -0.76,
      "open": 146.17,
      "high": 152.33,
      "low": 146.1,
      "asOf": "2026-12-03 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "collectedAt": "2026-12-04T06:40:48+09:00",
      "note": "",
      "marketCap": "3.63조 달러"
    },
    {
      "id": "us-googl",
      "group": "미국 시총 TOP 10",
      "name": "3. 알파벳 · GOOGL",
      "unit": "달러",
      "value": 291.71,
      "change": 0.08,
      "changePct": 0.03,
      "open": 289.91,
      "high": 292.15,
      "low": 288.77,
      "asOf": "2026-12-03 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "collectedAt": "2026-12-04T06:40:48+09:00",
      "note": "",
      "marketCap": "3.50조 달러"
    },
    {
      "id": "us-msft",
      "group": "미국 시총 TOP 10",
      "name": "4. 마이크로소프트 · MSFT",
      "unit": "달러",
      "value": 467.11,
      "change": -9.43,
      "changePct": -1.98,
      "open": 470.31,
      "high": 470.31,
      "low": 465.51,
      "asOf": "2026-12-03 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "collectedAt": "2026-12-04T06:40:48+09:00",
      "note": "",
      "marketCap": "3.47조 달러"
    },
    {
      "id": "us-amzn",
      "group": "미국 시총 TOP 10",
      "name": "5. 아마존 · AMZN",
      "unit": "달러",
      "value": 258.78,
      "change": -3.69,
      "changePct": -1.41,
      "open": 258.13,
      "high": 260.96,
      "low": 255.18,
      "asOf": "2026-12-03 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "collectedAt": "2026-12-04T06:40:48+09:00",
      "note": "",
      "marketCap": "2.80조 달러"
    },
    {
      "id": "us-tsla",
      "group": "미국 시총 TOP 10",
      "name": "6. 테슬라 · TSLA",
      "unit": "달러",
      "value": 424.76,
      "change": 0.17,
      "changePct": 0.04,
      "open": 420.07,
      "high": 430.5,
      "low": 418.08,
      "asOf": "2026-12-03 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "collectedAt": "2026-12-04T06:40:48+09:00",
      "note": "",
      "marketCap": "1.68조 달러"
    },
    {
      "id": "us-avgo",
      "group": "미국 시총 TOP 10",
      "name": "7. 브로드컴 · AVGO",
      "unit": "달러",
      "value": 344.08,
      "change": 3.72,
      "changePct": 1.09,
      "open": 343.57,
      "high": 345.67,
      "low": 337.81,
      "asOf": "2026-12-03 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "collectedAt": "2026-12-04T06:40:48+09:00",
      "note": "",
      "marketCap": "1.64조 달러"
    },
    {
      "id": "us-meta",
      "group": "미국 시총 TOP 10",
      "name": "8. 메타 · META",
      "unit": "달러",
      "value": 627.51,
      "change": -18.79,
      "changePct": -2.91,
      "open": 636.37,
      "high": 636.97,
      "low": 625,
      "asOf": "2026-12-03 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "collectedAt": "2026-12-04T06:40:48+09:00",
      "note": "",
      "marketCap": "1.63조 달러"
    },
    {
      "id": "us-lly",
      "group": "미국 시총 TOP 10",
      "name": "9. 일라이 릴리 · LLY",
      "unit": "달러",
      "value": 1390.95,
      "change": -19.6,
      "changePct": -1.39,
      "open": 1413,
      "high": 1415.85,
      "low": 1374.18,
      "asOf": "2026-12-03 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "collectedAt": "2026-12-04T06:40:48+09:00",
      "note": "",
      "marketCap": "1.31조 달러"
    },
    {
      "id": "us-brkb",
      "group": "미국 시총 TOP 10",
      "name": "10. 버크셔 해서웨이 · BRK.B",
      "unit": "달러",
      "value": 574.46,
      "change": -1.5,
      "changePct": -0.26,
      "open": 571.4,
      "high": 575,
      "low": 568.43,
      "asOf": "2026-12-03 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "collectedAt": "2026-12-04T06:40:48+09:00",
      "note": "",
      "marketCap": "1.24조 달러"
    },
    {
      "id": "kr-005930",
      "group": "한국 시총 TOP 10",
      "name": "1. 삼성전자",
      "unit": "원",
      "value": 200000,
      "change": 4500,
      "changePct": 2.3,
      "open": 193100,
      "high": 202000,
      "low": 192500,
      "decimals": 0,
      "asOf": "2026-12-03 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "collectedAt": "2026-12-04T06:40:48+09:00",
      "note": "",
      "marketCap": "1,169조 2,557억원"
    },
    {
      "id": "kr-000660",
      "group": "한국 시총 TOP 10",
      "name": "2. SK하이닉스",
      "unit": "원",
      "value": 1332000,
      "change": 41000,
      "changePct": 3.18,
      "open": 1276000,
      "high": 1364000,
      "low": 1272000,
      "decimals": 0,
      "asOf": "2026-12-03 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "collectedAt": "2026-12-04T06:40:48+09:00",
      "note": "",
      "marketCap": "941조 4,564억원"
    },
    {
      "id": "kr-402340",
      "group": "한국 시총 TOP 10",
      "name": "3. SK스퀘어",
      "unit": "원",
      "value": 854000,
      "change": 18000,
      "changePct": 2.15,
      "open": 826000,
      "high": 868000,
      "low": 819000,
      "decimals": 0,
      "asOf": "2026-12-03 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "collectedAt": "2026-12-04T06:40:48+09:00",
      "note": "",
      "marketCap": "112조 6,631억원"
    },
    {
      "id": "kr-009150",
      "group": "한국 시총 TOP 10",
      "name": "4. 삼성전기",
      "unit": "원",
      "value": 1069000,
      "change": 74000,
      "changePct": 7.44,
      "open": 985000,
      "high": 1096000,
      "low": 973000,
      "decimals": 0,
      "asOf": "2026-12-03 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "collectedAt": "2026-12-04T06:40:48+09:00",
      "note": "",
      "marketCap": "79조 8,476억원"
    },
    {
      "id": "kr-373220",
      "group": "한국 시총 TOP 10",
      "name": "5. LG에너지솔루션",
      "unit": "원",
      "value": 325500,
      "change": 6000,
      "changePct": 1.88,
      "open": 319500,
      "high": 328500,
      "low": 319000,
      "decimals": 0,
      "asOf": "2026-12-03 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "collectedAt": "2026-12-04T06:40:48+09:00",
      "note": "",
      "marketCap": "76조 1,670억원"
    },
    {
      "id": "kr-207940",
      "group": "한국 시총 TOP 10",
      "name": "6. 삼성바이오로직스",
      "unit": "원",
      "value": 1306000,
      "change": 1000,
      "changePct": 0.08,
      "open": 1317000,
      "high": 1328000,
      "low": 1291000,
      "decimals": 0,
      "asOf": "2026-12-03 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "collectedAt": "2026-12-04T06:40:48+09:00",
      "note": "",
      "marketCap": "63조 4,206억원"
    },
    {
      "id": "kr-005380",
      "group": "한국 시총 TOP 10",
      "name": "7. 현대차",
      "unit": "원",
      "value": 279000,
      "change": 5500,
      "changePct": 2.01,
      "open": 272000,
      "high": 282500,
      "low": 271000,
      "decimals": 0,
      "asOf": "2026-12-03 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "collectedAt": "2026-12-04T06:40:48+09:00",
      "note": "",
      "marketCap": "56조 7,672억원"
    },
    {
      "id": "kr-032830",
      "group": "한국 시총 TOP 10",
      "name": "8. 삼성생명",
      "unit": "원",
      "value": 278500,
      "change": -1500,
      "changePct": -0.54,
      "open": 278500,
      "high": 285000,
      "low": 276000,
      "decimals": 0,
      "asOf": "2026-12-03 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "collectedAt": "2026-12-04T06:40:48+09:00",
      "note": "",
      "marketCap": "55조 7,000억원"
    },
    {
      "id": "kr-105560",
      "group": "한국 시총 TOP 10",
      "name": "9. KB금융",
      "unit": "원",
      "value": 149900,
      "change": 1600,
      "changePct": 1.08,
      "open": 149200,
      "high": 152900,
      "low": 148300,
      "decimals": 0,
      "asOf": "2026-12-03 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "collectedAt": "2026-12-04T06:40:48+09:00",
      "note": "",
      "marketCap": "53조 1,677억원"
    },
    {
      "id": "kr-068270",
      "group": "한국 시총 TOP 10",
      "name": "10. 셀트리온",
      "unit": "원",
      "value": 218000,
      "change": -4500,
      "changePct": -2.02,
      "open": 226000,
      "high": 227500,
      "low": 215500,
      "decimals": 0,
      "asOf": "2026-12-03 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/068270"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/068270"
      },
      "collectedAt": "2026-12-04T06:40:48+09:00",
      "note": "",
      "marketCap": "50조 6,042억원"
    }
  ],
  "news": [
    {
      "title": "시스코시스템즈 뉴욕 증시서 7.53% 급등 마감",
      "press": "شبكة تواصل الإخبارية",
      "url": "https://news.google.com/rss/articles/CBMiU0FVX3lxTE9fOUkwdjZNLXVoaTM3cFdTbkVvcUphelA5Y3BOQW1mWEZPMEluRWlwM0JWcTFjVUlPQlJOT2xOMUoxNml1NTRUc3ZkaXFEVGktWlBR?oc=5",
      "publishedAt": "2026-12-04",
      "collectedAt": "2026-12-04T06:40:48+09:00"
    },
    {
      "title": "[속보] 뉴욕증시, '젠슨 황 청문회·AI發 보안 우려' 혼조 마감…나스닥 0.34%↑",
      "press": "데일리안",
      "url": "https://news.google.com/rss/articles/CBMiggJBVV95cUxQZXhGWnQ0VHlZdER6V3hQTlo5dlIzSHR1bzVESFNfbWZQQ0dJRHRGalZDX2staUd3Yi1PYV9XdDFENFRpOEZfaWoxSVdVVFlzci11MlF5c2g3MEdXdXNNWlVqRUpoUDY0LWFtYVhDTE5CYmh3ZUN4U3ZTZFRoM05SZ3ZIWFhlWms3dTcxLWtSZ0VJRER5TVZpckxTZHpyU1Z6M2NLWFdySEFIX3ljY2wzOTZQcjZRa1phMEl3RXFTMW9tYkE3YmZISVE0VGxFZmdCSnJUNmdaZXN6YUQ4Z3ZrbHVmalZHcFIxMWxOb0hBNGE1MHhWR3JtT0lVTmFYY2p2N1E?oc=5",
      "publishedAt": "2026-12-04",
      "collectedAt": "2026-12-04T06:40:48+09:00"
    },
    {
      "title": "[뉴욕마감]젠슨 황 공개 청문회·AI 암호 해독 공포에도 나스닥 0.34% 상승",
      "press": "뉴스1",
      "url": "https://news.google.com/rss/articles/CBMiZ0FVX3lxTE53X0hnS2s2djBRN2ROeTdub3J4d0hDVkMtOVhPVUp1NWlHdXp5ODQwbVl1bm1zWUQwUndQbmFvTWVEVC1oT3JILVZvdTNEbXpRd2VPMldUWmhhUjdGWFpGXzk3NEZISGc?oc=5",
      "publishedAt": "2026-12-04",
      "collectedAt": "2026-12-04T06:40:48+09:00"
    },
    {
      "title": "[속보]뉴욕증시, 혼조 마감…S&P500·나스닥 ↑",
      "press": "아시아경제",
      "url": "https://news.google.com/rss/articles/CBMiYEFVX3lxTE00NXM0RnhnRjdCanVhNUhuemJUX1VYSFpDQXFyZEhWaVFScHJNQnU0WERmcXJ3TEx2S29vTEx1YlJ3US1acDJhQjg1YlR2blctNlRUWnd3M1RZa1lqRTZnTg?oc=5",
      "publishedAt": "2026-12-04",
      "collectedAt": "2026-12-04T06:40:48+09:00"
    },
    {
      "title": "[속보] 뉴욕증시, 혼조 마감…나스닥 0.34% 상승",
      "press": "SBS Biz",
      "url": "https://news.google.com/rss/articles/CBMiZ0FVX3lxTE9GZDBaVS1FUjZxSFlqd1RiZk5qMlhFbUxZaFctbTZCb0RQbi15eEF3b0JTbjNEZ2xtcktFVFppMkNkNTN3VFNjVk9CeHpMWEZyR3hxWkZVcmJTYkdqVER3b0c0ZzA5RjDSAVhBVV95cUxOUHpQcFRETGJsZjlySm53RXRwMXZrUnVyMV8zNk5sZDhjcFIteC1WN0N2djlsZU9mZlp4Q3FZdV9ZN2J6YXlfLWtoLVhQSXJ6MTZLOU5ySll4?oc=5",
      "publishedAt": "2026-12-04",
      "collectedAt": "2026-12-04T06:40:48+09:00"
    },
    {
      "title": "[속보] 뉴욕증시, 혼조로 마감⋯나스닥 0.34%↑ㆍ반도체 3.90%↑",
      "press": "이투데이",
      "url": "https://news.google.com/rss/articles/CBMiVEFVX3lxTE1ucXdQS3JiWjQ3d0JjWEVqXzNsZ3hITHR4NG04aFQtelN5WWw2QWJMZjZ6YktYN2Z6NURRN2R1YjJma3hXV3AtRTRXRTZ2S21tVEd3aQ?oc=5",
      "publishedAt": "2026-12-04",
      "collectedAt": "2026-12-04T06:40:48+09:00"
    },
    {
      "title": "[속보]뉴욕증시, '젠슨 황 청문회·AI發 보안 우려' 혼조 마감…나스닥 0.3%↑",
      "press": "뉴시스",
      "url": "https://news.google.com/rss/articles/CBMiYEFVX3lxTE9YMUE3c3ROTU11UWxnNjhKWENZVzdpcmFWTmNzUzZ3Z1hIdHVublg1R3ZYRFdoSmJYaHZPZzA2WE1SYVU3cEM2LWE1QlFGS0liX2o1d3N4M1dybFdCaFNZZtIBeEFVX3lxTE1vbUx1WldtUGd2bmpHRWJLNEp3ejJRQnprdDJmZWRnYWJLaHJIN0tOalFzRG5GLXZNM0hZaXBJUm5GcVU5MXR2NWozaUZLSmcwMG40cEpRZzkwQ2EyUGlNYm1ONGRCSHo3LTkwMi01Nl9NeVBlNXpyVQ?oc=5",
      "publishedAt": "2026-12-04",
      "collectedAt": "2026-12-04T06:40:48+09:00"
    },
    {
      "title": "뉴욕증시, 혼조세로 마감…나스닥 0.34%↑",
      "press": "블루밍비트",
      "url": "https://news.google.com/rss/articles/CBMiUEFVX3lxTFBVOEtMdzdPVkdsYmxfdUE1ZnVQNDYzNHBEcGNSQnNyMXF3dENpM3JVc3JHWFpqZUlXZklfaTZucWFmUVNqT0tSLVNmQWN0VEJk?oc=5",
      "publishedAt": "2026-12-04",
      "collectedAt": "2026-12-04T06:40:48+09:00"
    },
    {
      "title": "[외환-마감] 쏟아진 매도 물량에 연저점 경신…한때 1,320원 하회",
      "press": "연합인포맥스",
      "url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE5HanBNZGo3WHQwejF3b0tudDF5NXpQSjdaVGJnZFRLM3pNd1lldEFCT09MTGttQ2tjT3hWVGhpak9zQUlvbk80TWVUckpCVTc0MWd5ZVBvZzlEaUFNX1VNZG9YOFpaSzZ0M1BFaVVwUUw?oc=5",
      "publishedAt": "2026-12-03",
      "collectedAt": "2026-12-04T06:40:48+09:00"
    },
    {
      "title": "‘원화 강세’…달러 대비 26개월만에 최고, 원·엔 환율 19년만에 최저",
      "press": "재외동포신문",
      "url": "https://news.google.com/rss/articles/CBMibEFVX3lxTFBCblNDRTY3MG1CRlhSWG5adlJET1NDbDRweVpwbkRtNDlRLXJtZU1CZGtmM2pfTlhabVMxNFZOVXpqSHpxTTQyVl9zLWFtVXJ4Tk9PRmxxbkdmYWhtdkFDNU9iVjdaVlNHVzhoVg?oc=5",
      "publishedAt": "2026-12-03",
      "collectedAt": "2026-12-04T06:40:48+09:00"
    },
    {
      "title": "[KDF 시황] 외국인·기관 매수에 코스피 5500선 회복… 반도체·기계·건설 동반 강세",
      "press": "한국면세뉴스",
      "url": "https://news.google.com/rss/articles/CBMiakFVX3lxTE0tQ3ZENnFIcGN5OGNLT05vWjdqMzZEdEZ2WGotUmUxVTRaVi1PaVR5cjhUbDk4aTBtbVdBZmZuUF9xd3hRb1d4bTUxV0hiSWV4XzRFNEJ2UDdkMDNLSDF2eFpJQ29mdDdtZHc?oc=5",
      "publishedAt": "2026-12-03",
      "collectedAt": "2026-12-04T06:40:48+09:00"
    },
    {
      "title": "[마감시황] 코스피 3.17% 급등, 한 달 만에 5500선 회복…6거래일간 17.47% 상승",
      "press": "폴리뉴스 Polinews",
      "url": "https://news.google.com/rss/articles/CBMibkFVX3lxTE14VDdsdDVEQnh0MUZWcl9USG9nY3RwTm0ySldQNm1UZVF5UVdfakcxc3BnbUp3dnpuVUxvdm93Nm9hb2Rpem5taXVLOEt0TUpWM1J3d0UzOHEzc1JGU21nbVVzd3dnNUVTQmdCREZB?oc=5",
      "publishedAt": "2026-12-03",
      "collectedAt": "2026-12-04T06:40:48+09:00"
    },
    {
      "title": "Wall Street struggles as stocks close divided Thursday",
      "press": "India's News.Net",
      "url": "https://news.google.com/rss/articles/CBMinAFBVV95cUxNQmFkZXdUTFl4M2FaM3ZDLUhTVktsc21mLWREQ3Rkd2Y4T2prdFJfX0JGZVBLakU4ckMxRjVkRUNpWXNLQ3IxYXhPcTFBQUJfTW1aNDc4Y0VTY2EwVHFlM0xKdWhkMXVpRUtyV3RuQjIyalI0WU5rNTg3ZC1fV19pVENrRVVHa2M2U1hRZllOaGpwWXNRR0dLdHViUXU?oc=5",
      "publishedAt": "2026-12-04",
      "collectedAt": "2026-12-04T06:40:48+09:00"
    },
    {
      "title": "4 High-Yield Dividend Stocks Wall Street Gave Up On That Kept Raising Their Payouts",
      "press": "24/7 Wall St.",
      "url": "https://news.google.com/rss/articles/CBMixgFBVV95cUxNczQzSGNvTUhuT29DV2o5WEFuWWRua1NuYjBOd0RUWHd5SmZ3VXBsWWVyNThXLThuRllLUTg0Wlo0OGRCY3FFeUR6X1E0ZGR2WGw5RGNBTWc1VnFhR1pDNTVhdElmMnVFVjd1NDFLaU5LSm11eE9rOTdDQlVCODJ1WURrbnlvNGl2cTJlcUVqd0pVbG1MOEZlRDlBazFJakxXd25YQlpQTlpMLTY4Y3plZXZSZGRac3BIWjJFcTFhWmhIUUxEaUE?oc=5",
      "publishedAt": "2026-12-04",
      "collectedAt": "2026-12-04T06:40:48+09:00"
    },
    {
      "title": "THE CLOSING BELL: Much of Wall Street rises, but Nvidia’s drop keeps the US stock market in check",
      "press": "WPTF",
      "url": "https://news.google.com/rss/articles/CBMixgFBVV95cUxQbWRxN05rMTFyWTRFbkJJMFNvbFFySHMyVFZWTTZka3JEdWpLb29wWE4tN2NBb19TbnFQamV0VGVsNjZMcXhMenFtQ1hiUExpRFZtcDJtM0xIOHk1anB5VDQtWHRzcDJGT0t5cHpVREtteXI5X0xiZVZVSjVCeFhFV1ozVVlkbWpHbmt1ZUV1aXE4bXVReE9oNUxURmN6VTJKcXZEcGtRTUhxbjZOX0FueHZ0RHVpbVI5SUlzRGdRQloxcW9HMnc?oc=5",
      "publishedAt": "2026-12-03",
      "collectedAt": "2026-12-04T06:40:48+09:00"
    }
  ]
};
