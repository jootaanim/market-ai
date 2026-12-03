// 시황 현황판 숫자 파일 (GitHub Actions가 5분마다 자동 생성)
// - 시세: CNBC 시세 데이터(지연 시세일 수 있음), 뉴스: Google 뉴스 RSS
// - 가져오지 못한 지표는 이전 값을 그대로 두며, 그 값의 asOf·collectedAt이 함께 남는다.
window.MARKET_DATA = {
  "generatedAt": "2026-12-04T01:42:36+09:00",
  "metrics": [
    {
      "id": "kospi",
      "group": "주식",
      "name": "코스피",
      "unit": "pt",
      "value": 5518.27,
      "change": 169.41,
      "changePct": 3.17,
      "open": 5355.54,
      "high": 5548.02,
      "low": 5351.82,
      "asOf": "2026-12-03 종가 (한국 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "collectedAt": "2026-12-04T01:42:36+09:00",
      "note": ""
    },
    {
      "id": "kosdaq",
      "group": "주식",
      "name": "코스닥",
      "unit": "pt",
      "value": 756.13,
      "change": 23.93,
      "changePct": 3.27,
      "open": 735.07,
      "high": 756.19,
      "low": 734.28,
      "asOf": "2026-12-03 종가 (한국 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "collectedAt": "2026-12-04T01:42:36+09:00",
      "note": ""
    },
    {
      "id": "sp500",
      "group": "주식",
      "name": "S&P 500",
      "unit": "pt",
      "value": 7406.56,
      "change": 5.3,
      "changePct": 0.07,
      "open": 7356.76,
      "high": 7409.8,
      "low": 7345.47,
      "asOf": "2026-12-03 11:42 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "collectedAt": "2026-12-04T01:42:36+09:00",
      "note": ""
    },
    {
      "id": "nasdaq",
      "group": "주식",
      "name": "나스닥 종합",
      "unit": "pt",
      "value": 24807.66,
      "change": 118.65,
      "changePct": 0.48,
      "open": 24566.87,
      "high": 24850.74,
      "low": 24506.61,
      "asOf": "2026-12-03 11:42 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "collectedAt": "2026-12-04T01:42:36+09:00",
      "note": ""
    },
    {
      "id": "dow",
      "group": "주식",
      "name": "다우 존스",
      "unit": "pt",
      "value": 51102.67,
      "change": -154.65,
      "changePct": -0.3,
      "open": 50853.1,
      "high": 51114.11,
      "low": 50736.04,
      "asOf": "2026-12-03 11:42 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "collectedAt": "2026-12-04T01:42:36+09:00",
      "note": ""
    },
    {
      "id": "ndx",
      "group": "주식",
      "name": "나스닥 100",
      "unit": "pt",
      "value": 27676.24,
      "change": 308.69,
      "changePct": 1.13,
      "open": 27307.98,
      "high": 27719.81,
      "low": 27260.34,
      "asOf": "2026-12-03 11:42 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "collectedAt": "2026-12-04T01:42:36+09:00",
      "note": ""
    },
    {
      "id": "usdkrw",
      "group": "환율",
      "name": "원/달러 (USD)",
      "unit": "원",
      "value": 1319.72,
      "change": -5.54,
      "changePct": -0.42,
      "open": 1326.69,
      "high": 1327.42,
      "low": 1317.52,
      "asOf": "2026-12-03 11:42 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "collectedAt": "2026-12-04T01:42:36+09:00",
      "note": ""
    },
    {
      "id": "jpykrw",
      "group": "환율",
      "name": "원/엔 (100엔)",
      "unit": "원",
      "value": 819.96,
      "change": -4,
      "changePct": -0.49,
      "open": 824.85,
      "high": 826.16,
      "low": 819.46,
      "asOf": "2026-12-03 11:42 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "collectedAt": "2026-12-04T01:42:36+09:00",
      "note": ""
    },
    {
      "id": "eurkrw",
      "group": "환율",
      "name": "원/유로 (EUR)",
      "unit": "원",
      "value": 1427.01,
      "change": -9.17,
      "changePct": -0.64,
      "open": 1436.05,
      "high": 1439.03,
      "low": 1425.56,
      "asOf": "2026-12-03 11:42 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "collectedAt": "2026-12-04T01:42:36+09:00",
      "note": ""
    },
    {
      "id": "us10y",
      "group": "채권금리",
      "name": "미국 국채 10년",
      "unit": "%",
      "value": 5.093,
      "change": 0.017,
      "changePct": "확인 필요",
      "open": 5.048,
      "high": 5.095,
      "low": 5.008,
      "asOf": "2026-12-03 11:42 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "collectedAt": "2026-12-04T01:42:36+09:00",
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
      "collectedAt": "2026-12-04T01:42:36+09:00",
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
      "collectedAt": "2026-12-04T01:42:36+09:00",
      "note": "일별 확정 금리 · 시가·고가·저가 없음"
    },
    {
      "id": "gold",
      "group": "원자재",
      "name": "금",
      "unit": "달러/oz",
      "value": 3772.9,
      "change": 93.4,
      "changePct": 2.54,
      "open": 3687.1,
      "high": 3803.6,
      "low": 3662.9,
      "asOf": "2026-12-03 11:32 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "collectedAt": "2026-12-04T01:42:36+09:00",
      "note": ""
    },
    {
      "id": "silver",
      "group": "원자재",
      "name": "은",
      "unit": "달러/oz",
      "value": 46.48,
      "change": 1.76,
      "changePct": 3.94,
      "open": 44.73,
      "high": 47.01,
      "low": 44.32,
      "asOf": "2026-12-03 11:32 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "collectedAt": "2026-12-04T01:42:36+09:00",
      "note": ""
    },
    {
      "id": "wti",
      "group": "원자재",
      "name": "WTI 유가",
      "unit": "달러/배럴",
      "value": 85.41,
      "change": -1.58,
      "changePct": -1.82,
      "open": 87.44,
      "high": 87.54,
      "low": 84.54,
      "asOf": "2026-12-03 11:32 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "collectedAt": "2026-12-04T01:42:36+09:00",
      "note": ""
    },
    {
      "id": "btc",
      "group": "암호화폐",
      "name": "비트코인",
      "unit": "달러",
      "value": 54405.6,
      "change": -5163.5,
      "changePct": -8.67,
      "open": 59588.75,
      "high": 59588.75,
      "low": 50748.5,
      "asOf": "2026-12-03 11:42 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "collectedAt": "2026-12-04T01:42:36+09:00",
      "note": ""
    },
    {
      "id": "eth",
      "group": "암호화폐",
      "name": "이더리움",
      "unit": "달러",
      "value": 1619.74,
      "change": -51.72,
      "changePct": -3.09,
      "open": 1671.86,
      "high": 1671.86,
      "low": 1480.95,
      "asOf": "2026-12-03 11:42 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "collectedAt": "2026-12-04T01:42:36+09:00",
      "note": ""
    },
    {
      "id": "bnb",
      "group": "암호화폐",
      "name": "BNB",
      "unit": "달러",
      "value": 526.69,
      "change": -36.58,
      "changePct": -6.49,
      "open": 563.27,
      "high": 567.17,
      "low": 500.01,
      "asOf": "2026-12-04 01:42 시세 (한국 시간, 24시간 기준)",
      "source": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "ohlcSource": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "collectedAt": "2026-12-04T01:42:36+09:00",
      "note": "USDT 기준 시세"
    },
    {
      "id": "us-aapl",
      "group": "미국 시총 TOP 10",
      "name": "1. 애플 · AAPL",
      "unit": "달러",
      "value": 345.55,
      "change": -5.4,
      "changePct": -1.54,
      "open": 349.49,
      "high": 349.49,
      "low": 343.72,
      "asOf": "2026-12-03 11:42 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "collectedAt": "2026-12-04T01:42:36+09:00",
      "note": "",
      "marketCap": "5.02조 달러"
    },
    {
      "id": "us-nvda",
      "group": "미국 시총 TOP 10",
      "name": "2. 엔비디아 · NVDA",
      "unit": "달러",
      "value": 150.71,
      "change": -1.01,
      "changePct": -0.67,
      "open": 146.17,
      "high": 152.16,
      "low": 146.1,
      "asOf": "2026-12-03 11:42 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "collectedAt": "2026-12-04T01:42:36+09:00",
      "note": "",
      "marketCap": "3.63조 달러"
    },
    {
      "id": "us-googl",
      "group": "미국 시총 TOP 10",
      "name": "3. 알파벳 · GOOGL",
      "unit": "달러",
      "value": 291.22,
      "change": -0.41,
      "changePct": -0.14,
      "open": 289.91,
      "high": 292.15,
      "low": 288.77,
      "asOf": "2026-12-03 11:42 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "collectedAt": "2026-12-04T01:42:36+09:00",
      "note": "",
      "marketCap": "3.50조 달러"
    },
    {
      "id": "us-msft",
      "group": "미국 시총 TOP 10",
      "name": "4. 마이크로소프트 · MSFT",
      "unit": "달러",
      "value": 467.17,
      "change": -9.37,
      "changePct": -1.97,
      "open": 470.31,
      "high": 470.31,
      "low": 465.51,
      "asOf": "2026-12-03 11:42 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "collectedAt": "2026-12-04T01:42:36+09:00",
      "note": "",
      "marketCap": "3.47조 달러"
    },
    {
      "id": "us-amzn",
      "group": "미국 시총 TOP 10",
      "name": "5. 아마존 · AMZN",
      "unit": "달러",
      "value": 259.12,
      "change": -3.35,
      "changePct": -1.28,
      "open": 258.13,
      "high": 260.22,
      "low": 255.18,
      "asOf": "2026-12-03 11:42 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "collectedAt": "2026-12-04T01:42:36+09:00",
      "note": "",
      "marketCap": "2.80조 달러"
    },
    {
      "id": "us-tsla",
      "group": "미국 시총 TOP 10",
      "name": "6. 테슬라 · TSLA",
      "unit": "달러",
      "value": 425.58,
      "change": 0.99,
      "changePct": 0.23,
      "open": 420.07,
      "high": 427.11,
      "low": 418.08,
      "asOf": "2026-12-03 11:42 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "collectedAt": "2026-12-04T01:42:36+09:00",
      "note": "",
      "marketCap": "1.68조 달러"
    },
    {
      "id": "us-meta",
      "group": "미국 시총 TOP 10",
      "name": "7. 메타 · META",
      "unit": "달러",
      "value": 634.5,
      "change": -11.8,
      "changePct": -1.83,
      "open": 636.37,
      "high": 636.97,
      "low": 625,
      "asOf": "2026-12-03 11:42 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "collectedAt": "2026-12-04T01:42:36+09:00",
      "note": "",
      "marketCap": "1.65조 달러"
    },
    {
      "id": "us-avgo",
      "group": "미국 시총 TOP 10",
      "name": "8. 브로드컴 · AVGO",
      "unit": "달러",
      "value": 343.99,
      "change": 3.63,
      "changePct": 1.07,
      "open": 343.57,
      "high": 345.48,
      "low": 337.81,
      "asOf": "2026-12-03 11:42 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "collectedAt": "2026-12-04T01:42:36+09:00",
      "note": "",
      "marketCap": "1.64조 달러"
    },
    {
      "id": "us-lly",
      "group": "미국 시총 TOP 10",
      "name": "9. 일라이 릴리 · LLY",
      "unit": "달러",
      "value": 1381.65,
      "change": -28.9,
      "changePct": -2.05,
      "open": 1413,
      "high": 1415.85,
      "low": 1374.18,
      "asOf": "2026-12-03 11:42 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "collectedAt": "2026-12-04T01:42:36+09:00",
      "note": "",
      "marketCap": "1.30조 달러"
    },
    {
      "id": "us-brkb",
      "group": "미국 시총 TOP 10",
      "name": "10. 버크셔 해서웨이 · BRK.B",
      "unit": "달러",
      "value": 571.07,
      "change": -4.89,
      "changePct": -0.85,
      "open": 571.4,
      "high": 573.3,
      "low": 568.43,
      "asOf": "2026-12-03 11:42 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "collectedAt": "2026-12-04T01:42:36+09:00",
      "note": "",
      "marketCap": "1.23조 달러"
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
      "collectedAt": "2026-12-04T01:42:36+09:00",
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
      "collectedAt": "2026-12-04T01:42:36+09:00",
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
      "collectedAt": "2026-12-04T01:42:36+09:00",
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
      "collectedAt": "2026-12-04T01:42:36+09:00",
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
      "collectedAt": "2026-12-04T01:42:36+09:00",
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
      "collectedAt": "2026-12-04T01:42:36+09:00",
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
      "collectedAt": "2026-12-04T01:42:36+09:00",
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
      "collectedAt": "2026-12-04T01:42:36+09:00",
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
      "collectedAt": "2026-12-04T01:42:36+09:00",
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
      "collectedAt": "2026-12-04T01:42:36+09:00",
      "note": "",
      "marketCap": "50조 6,042억원"
    }
  ],
  "news": [
    {
      "title": "[외환-마감] 쏟아진 매도 물량에 연저점 경신…한때 1,320원 하회",
      "press": "연합인포맥스",
      "url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE5HanBNZGo3WHQwejF3b0tudDF5NXpQSjdaVGJnZFRLM3pNd1lldEFCT09MTGttQ2tjT3hWVGhpak9zQUlvbk80TWVUckpCVTc0MWd5ZVBvZzlEaUFNX1VNZG9YOFpaSzZ0M1BFaVVwUUw?oc=5",
      "publishedAt": "2026-12-03",
      "collectedAt": "2026-12-04T01:42:36+09:00"
    },
    {
      "title": "‘원화 강세’…달러 대비 26개월만에 최고, 원·엔 환율 19년만에 최저",
      "press": "재외동포신문",
      "url": "https://news.google.com/rss/articles/CBMibEFVX3lxTFBCblNDRTY3MG1CRlhSWG5adlJET1NDbDRweVpwbkRtNDlRLXJtZU1CZGtmM2pfTlhabVMxNFZOVXpqSHpxTTQyVl9zLWFtVXJ4Tk9PRmxxbkdmYWhtdkFDNU9iVjdaVlNHVzhoVg?oc=5",
      "publishedAt": "2026-12-03",
      "collectedAt": "2026-12-04T01:42:36+09:00"
    },
    {
      "title": "[KDF 시황] 외국인·기관 매수에 코스피 5500선 회복… 반도체·기계·건설 동반 강세",
      "press": "한국면세뉴스",
      "url": "https://news.google.com/rss/articles/CBMiakFVX3lxTE0tQ3ZENnFIcGN5OGNLT05vWjdqMzZEdEZ2WGotUmUxVTRaVi1PaVR5cjhUbDk4aTBtbVdBZmZuUF9xd3hRb1d4bTUxV0hiSWV4XzRFNEJ2UDdkMDNLSDF2eFpJQ29mdDdtZHc?oc=5",
      "publishedAt": "2026-12-03",
      "collectedAt": "2026-12-04T01:42:36+09:00"
    },
    {
      "title": "[마감시황] 코스피 3.17% 급등, 한 달 만에 5500선 회복…6거래일간 17.47% 상승",
      "press": "폴리뉴스 Polinews",
      "url": "https://news.google.com/rss/articles/CBMibkFVX3lxTE14VDdsdDVEQnh0MUZWcl9USG9nY3RwTm0ySldQNm1UZVF5UVdfakcxc3BnbUp3dnpuVUxvdm93Nm9hb2Rpem5taXVLOEt0TUpWM1J3d0UzOHEzc1JGU21nbVVzd3dnNUVTQmdCREZB?oc=5",
      "publishedAt": "2026-12-03",
      "collectedAt": "2026-12-04T01:42:36+09:00"
    },
    {
      "title": "[마감시황] 코스피 3.17% 급등…방산·전력기기주 강세",
      "press": "자본시장뉴스",
      "url": "https://news.google.com/rss/articles/CBMiZ0FVX3lxTFBFdkpEWXRuLWNaVU1ZSk9PTFhKX250MEZtWDRkZDROODk5RnRPaDVtUW5jQ25yN2UzN004SW40NmdiRnpVSUVWbEpMaGNDRGJIRlZhWEZldXY2am13czhwb0ROUFdkQmc?oc=5",
      "publishedAt": "2026-12-03",
      "collectedAt": "2026-12-04T01:42:36+09:00"
    },
    {
      "title": "원·달러 환율, '2년 2개월' 만에 장중 1310원대로 내려와...원·엔도 연일 바닥",
      "press": "베타뉴스",
      "url": "https://news.google.com/rss/articles/CBMiZEFVX3lxTE9UUXFXdVo1YUx6c3JmbWxkSU52SXk4R1c1bXd1dDRueFc0TmdZNG5hTWc4RUVzOW1JQXUzRTdIbDdCcVlaa1lJS1RHY2U1SlhCYUpLQ1FWWFI1dVhEZWhOUi0tNEw?oc=5",
      "publishedAt": "2026-12-03",
      "collectedAt": "2026-12-04T01:42:36+09:00"
    },
    {
      "title": "[1203마감체크] 코스피, 외국인·기관 쌍끌이 매수에 5500선 탈환...6거래일 연속 상승",
      "press": "인포스탁데일리",
      "url": "https://news.google.com/rss/articles/CBMidkFVX3lxTE9sUERoTktnSHhVdTdxa3hPbFozRXdKOWozR2wwM0hVN21DWDN5b0JUOW8yTlZrV3dsVFQtN21lMmlnTloxdHk1NEZORmRRcEtZRTY0U085WWczY01HX3UtOFFHWEdqRUZjOWJqd0RoRGhoaEs1aXc?oc=5",
      "publishedAt": "2026-12-03",
      "collectedAt": "2026-12-04T01:42:36+09:00"
    },
    {
      "title": "원·달러 환율, 2년 2개월 만에 최저…1321.3원 마감",
      "press": "인더스트리뉴스",
      "url": "https://news.google.com/rss/articles/CBMickFVX3lxTE5CenIzcTZ6R2gzQW1uck91NjZwem1UM0hFXzBBV1BOUXdXbjB5YmNidTB1SW9nRGI3My14d3A0MjRGVGVpd3pwdUI2a3lZV19ISXRFdy1CdHY3dEtidW5ZU2MxV1RjMjk4eHA2Z0NOMG8xZw?oc=5",
      "publishedAt": "2026-12-03",
      "collectedAt": "2026-12-04T01:42:36+09:00"
    },
    {
      "title": "[마감시황] 외인·기관 쌍끌이 '사자'…코스피 엿새째 상승에 5500선 탈환",
      "press": "신아일보",
      "url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE83U2NCU3lybWNjSkc2TkdJdWdaelFLRTQxT09qQllueXl1dzlVYzBmRVlVZFVSTTlIUDRFUE1FclhlQ2F1NF9IQXdBVFBIaXJtekRzWURpLU5LZnZYekZkQVFMMFdvMU1BWVFZN1llUEs?oc=5",
      "publishedAt": "2026-12-03",
      "collectedAt": "2026-12-04T01:42:36+09:00"
    },
    {
      "title": "[마감시황] 코스피, 외국인·기관 동반 매수에 5500선 탈환... 6거래일째 상승",
      "press": "시장경제신문",
      "url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE9LXzBnSUJFYmlBUkUzdm80ZDU0d295Vnd5ZHRIM2IwcDVmV2pqSU82dlNRaV9zLU9pZS1uRUxGM21GUkdJdEZPTmFZV0Eyc1FlYzZCbFhXcmNmbW1TTVFGNXhCT1ZQaHJtZVN0M2pGdHY?oc=5",
      "publishedAt": "2026-12-03",
      "collectedAt": "2026-12-04T01:42:36+09:00"
    },
    {
      "title": "[마감시황] 코스피, 외국인·기관 쌍끌이 매수에 3.17% 상승...5500선 회복",
      "press": "한양경제",
      "url": "https://news.google.com/rss/articles/CBMickFVX3lxTE52R0dmSTctSFNpbUY3V001bHRDQmd2amNVekpLVjh0bWJhZ1BVYk1mQU5uVGt6NFpGdFQyMUs0YlJGLXpnMlZveXVRamJULVFiVDlqTmluWC1hRFZ6NmtRWjM3R3JBcEdhc1U5YTM1YkZMQQ?oc=5",
      "publishedAt": "2026-12-03",
      "collectedAt": "2026-12-04T01:42:36+09:00"
    },
    {
      "title": "[외환+] 네고에 눌린 강달러···환율, 2년 2개월 만에 1310원대로",
      "press": "서울파이낸스",
      "url": "https://news.google.com/rss/articles/CBMiakFVX3lxTE8xcE9VbVdGQkFaZmt5a2RkZ0RtcHFFd0pQRmRDai1ianZnTVNqVjhwTkJmWXRQSkdGWWlfa2VjVVFaMHZLVmV5cEQzbHNqaGFLZnh6elFodkZKODhSQnNKVXJhT2RXNjFTWlE?oc=5",
      "publishedAt": "2026-12-03",
      "collectedAt": "2026-12-04T01:42:36+09:00"
    },
    {
      "title": "THE CLOSING BELL: Much of Wall Street rises, but Nvidia’s drop keeps the US stock market in check",
      "press": "WPTF",
      "url": "https://news.google.com/rss/articles/CBMixgFBVV95cUxQbWRxN05rMTFyWTRFbkJJMFNvbFFySHMyVFZWTTZka3JEdWpLb29wWE4tN2NBb19TbnFQamV0VGVsNjZMcXhMenFtQ1hiUExpRFZtcDJtM0xIOHk1anB5VDQtWHRzcDJGT0t5cHpVREtteXI5X0xiZVZVSjVCeFhFV1ozVVlkbWpHbmt1ZUV1aXE4bXVReE9oNUxURmN6VTJKcXZEcGtRTUhxbjZOX0FueHZ0RHVpbVI5SUlzRGdRQloxcW9HMnc?oc=5",
      "publishedAt": "2026-12-03",
      "collectedAt": "2026-12-04T01:42:36+09:00"
    },
    {
      "title": "Wall Street ends mixed; Nvidia weighs on Nasdaq",
      "press": "Reuters",
      "url": "https://news.google.com/rss/articles/CBMilAFBVV95cUxOZVBkREQyVjMwa0N1eVlydkVsQ0Vla3lYYjRoMWs2UWluQWsxTWhya2ZteVEyRFNRbVBfQUthbE50ekJsa3dHNUR4VVJ2ZERnX3QtRFljTERIOVkyMUk2TS1PN1dBS3gxTUptYzB4WmVXVGRMVGJxdldDMEt4WWdVTjB1MWpCTkdlSmtZZDhXc0dOWmRw?oc=5",
      "publishedAt": "2026-12-02",
      "collectedAt": "2026-12-04T01:42:36+09:00"
    },
    {
      "title": "Nvidia and other AI stocks recover more of their losses as Wall Street's winning streak hits 3 days",
      "press": "AP News",
      "url": "https://news.google.com/rss/articles/CBMikwFBVV95cUxOVkxoYnVCckxrU25XWW1GUnFTZC1ER1ZhY3M5OEVrX1FwRmJfRXN6Ql9fdktwdk1kZzcwZ011YXZfckFUaDk5eElPUGNFRmI3bC0tVjdNejdadl8xc1ZYeWpTTjgyUkx4RDF3aEs3N2RlcGxrMG1KUlBrOU5wZ042SnRQaXV0dUhyejFaY3ZGOFozUEU?oc=5",
      "publishedAt": "2026-12-02",
      "collectedAt": "2026-12-04T01:42:36+09:00"
    }
  ]
};
