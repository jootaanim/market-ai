// 시황 현황판 숫자 파일 (GitHub Actions가 5분마다 자동 생성)
// - 시세: CNBC 시세 데이터(지연 시세일 수 있음), 뉴스: Google 뉴스 RSS
// - 가져오지 못한 지표는 이전 값을 그대로 두며, 그 값의 asOf·collectedAt이 함께 남는다.
window.MARKET_DATA = {
  "generatedAt": "2026-12-04T13:53:25+09:00",
  "metrics": [
    {
      "id": "kospi",
      "group": "주식",
      "name": "코스피",
      "unit": "pt",
      "value": 5381.03,
      "change": -137.24,
      "changePct": -2.49,
      "open": 5619.51,
      "high": 5682.55,
      "low": 5326.7,
      "asOf": "2026-12-04 13:33 장중 (한국 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "collectedAt": "2026-12-04T13:53:25+09:00",
      "note": ""
    },
    {
      "id": "kosdaq",
      "group": "주식",
      "name": "코스닥",
      "unit": "pt",
      "value": 727.79,
      "change": -28.34,
      "changePct": -3.75,
      "open": 758.77,
      "high": 759.68,
      "low": 723.15,
      "asOf": "2026-12-04 13:33 장중 (한국 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "collectedAt": "2026-12-04T13:53:25+09:00",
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
      "collectedAt": "2026-12-04T13:53:25+09:00",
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
      "collectedAt": "2026-12-04T13:53:25+09:00",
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
      "collectedAt": "2026-12-04T13:53:25+09:00",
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
      "collectedAt": "2026-12-04T13:53:25+09:00",
      "note": ""
    },
    {
      "id": "usdkrw",
      "group": "환율",
      "name": "원/달러 (USD)",
      "unit": "원",
      "value": 1315.74,
      "change": -1.86,
      "changePct": -0.14,
      "open": 1317.62,
      "high": 1319.83,
      "low": 1313.88,
      "asOf": "2026-12-03 23:53 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "collectedAt": "2026-12-04T13:53:25+09:00",
      "note": ""
    },
    {
      "id": "jpykrw",
      "group": "환율",
      "name": "원/엔 (100엔)",
      "unit": "원",
      "value": 818.04,
      "change": -0.96,
      "changePct": -0.12,
      "open": 819.01,
      "high": 820.51,
      "low": 816.33,
      "asOf": "2026-12-03 23:53 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "collectedAt": "2026-12-04T13:53:25+09:00",
      "note": ""
    },
    {
      "id": "eurkrw",
      "group": "환율",
      "name": "원/유로 (EUR)",
      "unit": "원",
      "value": 1422.71,
      "change": -2.54,
      "changePct": -0.18,
      "open": 1425.27,
      "high": 1427.82,
      "low": 1419.91,
      "asOf": "2026-12-03 23:53 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "collectedAt": "2026-12-04T13:53:25+09:00",
      "note": ""
    },
    {
      "id": "us10y",
      "group": "채권금리",
      "name": "미국 국채 10년",
      "unit": "%",
      "value": 5.07,
      "change": -0.006,
      "changePct": "확인 필요",
      "open": 5.097,
      "high": 5.109,
      "low": 5.064,
      "asOf": "2026-12-03 23:49 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "collectedAt": "2026-12-04T13:53:25+09:00",
      "note": "금리는 등락률 미사용"
    },
    {
      "id": "kr3y",
      "group": "채권금리",
      "name": "한국 국고채 3년",
      "unit": "%",
      "value": 3.751,
      "change": -0.016,
      "changePct": "확인 필요",
      "open": 3.774,
      "high": 3.804,
      "low": 3.744,
      "asOf": "2026-12-04 13:52 시세 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "collectedAt": "2026-12-04T13:53:25+09:00",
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
      "collectedAt": "2026-12-04T13:53:25+09:00",
      "note": "일별 확정 금리 · 시가·고가·저가 없음"
    },
    {
      "id": "gold",
      "group": "원자재",
      "name": "금",
      "unit": "달러/oz",
      "value": 3706.8,
      "change": -64.1,
      "changePct": -1.7,
      "open": 3759.1,
      "high": 3778.7,
      "low": 3705.5,
      "asOf": "2026-12-03 23:43 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "collectedAt": "2026-12-04T13:53:25+09:00",
      "note": ""
    },
    {
      "id": "silver",
      "group": "원자재",
      "name": "은",
      "unit": "달러/oz",
      "value": 44.57,
      "change": -1.81,
      "changePct": -3.91,
      "open": 46.16,
      "high": 46.28,
      "low": 44.54,
      "asOf": "2026-12-03 23:43 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "collectedAt": "2026-12-04T13:53:25+09:00",
      "note": ""
    },
    {
      "id": "wti",
      "group": "원자재",
      "name": "WTI 유가",
      "unit": "달러/배럴",
      "value": 83.54,
      "change": -0.82,
      "changePct": -0.97,
      "open": 84.39,
      "high": 84.58,
      "low": 83.51,
      "asOf": "2026-12-03 23:43 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "collectedAt": "2026-12-04T13:53:25+09:00",
      "note": ""
    },
    {
      "id": "btc",
      "group": "암호화폐",
      "name": "비트코인",
      "unit": "달러",
      "value": 51684.5,
      "change": -763.75,
      "changePct": -1.46,
      "open": 52448.5,
      "high": 54427,
      "low": 51585.75,
      "asOf": "2026-12-03 23:53 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "collectedAt": "2026-12-04T13:53:25+09:00",
      "note": ""
    },
    {
      "id": "eth",
      "group": "암호화폐",
      "name": "이더리움",
      "unit": "달러",
      "value": 1574.33,
      "change": -37.89,
      "changePct": -2.35,
      "open": 1612.6,
      "high": 1657.77,
      "low": 1571.41,
      "asOf": "2026-12-03 23:53 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "collectedAt": "2026-12-04T13:53:25+09:00",
      "note": ""
    },
    {
      "id": "bnb",
      "group": "암호화폐",
      "name": "BNB",
      "unit": "달러",
      "value": 507.87,
      "change": -50.06,
      "changePct": -8.97,
      "open": 557.93,
      "high": 558.56,
      "low": 500.01,
      "asOf": "2026-12-04 13:53 시세 (한국 시간, 24시간 기준)",
      "source": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "ohlcSource": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "collectedAt": "2026-12-04T13:53:25+09:00",
      "note": "USDT 기준 시세"
    },
    {
      "id": "us-aapl",
      "group": "미국 시총 TOP 10",
      "name": "1. 애플 · AAPL",
      "unit": "달러",
      "value": 346.85,
      "change": "확인 필요",
      "changePct": "확인 필요",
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
      "collectedAt": "2026-12-04T13:53:25+09:00",
      "note": "",
      "marketCap": "5.04조 달러"
    },
    {
      "id": "us-nvda",
      "group": "미국 시총 TOP 10",
      "name": "2. 엔비디아 · NVDA",
      "unit": "달러",
      "value": 150.57,
      "change": "확인 필요",
      "changePct": "확인 필요",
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
      "collectedAt": "2026-12-04T13:53:25+09:00",
      "note": "",
      "marketCap": "3.63조 달러"
    },
    {
      "id": "us-googl",
      "group": "미국 시총 TOP 10",
      "name": "3. 알파벳 · GOOGL",
      "unit": "달러",
      "value": 291.71,
      "change": "확인 필요",
      "changePct": "확인 필요",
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
      "collectedAt": "2026-12-04T13:53:25+09:00",
      "note": "",
      "marketCap": "3.50조 달러"
    },
    {
      "id": "us-msft",
      "group": "미국 시총 TOP 10",
      "name": "4. 마이크로소프트 · MSFT",
      "unit": "달러",
      "value": 467.11,
      "change": "확인 필요",
      "changePct": "확인 필요",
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
      "collectedAt": "2026-12-04T13:53:25+09:00",
      "note": "",
      "marketCap": "3.47조 달러"
    },
    {
      "id": "us-amzn",
      "group": "미국 시총 TOP 10",
      "name": "5. 아마존 · AMZN",
      "unit": "달러",
      "value": 258.78,
      "change": "확인 필요",
      "changePct": "확인 필요",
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
      "collectedAt": "2026-12-04T13:53:25+09:00",
      "note": "",
      "marketCap": "2.80조 달러"
    },
    {
      "id": "us-tsla",
      "group": "미국 시총 TOP 10",
      "name": "6. 테슬라 · TSLA",
      "unit": "달러",
      "value": 424.76,
      "change": "확인 필요",
      "changePct": "확인 필요",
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
      "collectedAt": "2026-12-04T13:53:25+09:00",
      "note": "",
      "marketCap": "1.68조 달러"
    },
    {
      "id": "us-avgo",
      "group": "미국 시총 TOP 10",
      "name": "7. 브로드컴 · AVGO",
      "unit": "달러",
      "value": 344.08,
      "change": "확인 필요",
      "changePct": "확인 필요",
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
      "collectedAt": "2026-12-04T13:53:25+09:00",
      "note": "",
      "marketCap": "1.64조 달러"
    },
    {
      "id": "us-meta",
      "group": "미국 시총 TOP 10",
      "name": "8. 메타 · META",
      "unit": "달러",
      "value": 627.51,
      "change": "확인 필요",
      "changePct": "확인 필요",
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
      "collectedAt": "2026-12-04T13:53:25+09:00",
      "note": "",
      "marketCap": "1.63조 달러"
    },
    {
      "id": "us-lly",
      "group": "미국 시총 TOP 10",
      "name": "9. 일라이 릴리 · LLY",
      "unit": "달러",
      "value": 1390.95,
      "change": "확인 필요",
      "changePct": "확인 필요",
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
      "collectedAt": "2026-12-04T13:53:25+09:00",
      "note": "",
      "marketCap": "1.31조 달러"
    },
    {
      "id": "us-brkb",
      "group": "미국 시총 TOP 10",
      "name": "10. 버크셔 해서웨이 · BRK.B",
      "unit": "달러",
      "value": 574.46,
      "change": "확인 필요",
      "changePct": "확인 필요",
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
      "collectedAt": "2026-12-04T13:53:25+09:00",
      "note": "",
      "marketCap": "1.24조 달러"
    },
    {
      "id": "kr-005930",
      "group": "한국 시총 TOP 10",
      "name": "1. 삼성전자",
      "unit": "원",
      "value": 194800,
      "change": -6200,
      "changePct": -3.08,
      "open": 206000,
      "high": 212000,
      "low": 192200,
      "decimals": 0,
      "asOf": "2026-12-04 13:53 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "collectedAt": "2026-12-04T13:53:25+09:00",
      "note": "",
      "marketCap": "1,138조 8,551억원"
    },
    {
      "id": "kr-000660",
      "group": "한국 시총 TOP 10",
      "name": "2. SK하이닉스",
      "unit": "원",
      "value": 1285000,
      "change": -52000,
      "changePct": -3.89,
      "open": 1395000,
      "high": 1431000,
      "low": 1274000,
      "decimals": 0,
      "asOf": "2026-12-04 13:53 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "collectedAt": "2026-12-04T13:53:25+09:00",
      "note": "",
      "marketCap": "908조 2,368억원"
    },
    {
      "id": "kr-402340",
      "group": "한국 시총 TOP 10",
      "name": "3. SK스퀘어",
      "unit": "원",
      "value": 818000,
      "change": -33000,
      "changePct": -3.88,
      "open": 881000,
      "high": 902000,
      "low": 812000,
      "decimals": 0,
      "asOf": "2026-12-04 13:53 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "collectedAt": "2026-12-04T13:53:25+09:00",
      "note": "",
      "marketCap": "107조 9,138억원"
    },
    {
      "id": "kr-009150",
      "group": "한국 시총 TOP 10",
      "name": "4. 삼성전기",
      "unit": "원",
      "value": 1000000,
      "change": -60000,
      "changePct": -5.66,
      "open": 1090000,
      "high": 1138000,
      "low": 992000,
      "decimals": 0,
      "asOf": "2026-12-04 13:53 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "collectedAt": "2026-12-04T13:53:25+09:00",
      "note": "",
      "marketCap": "74조 6,937억원"
    },
    {
      "id": "kr-373220",
      "group": "한국 시총 TOP 10",
      "name": "5. LG에너지솔루션",
      "unit": "원",
      "value": 317500,
      "change": -9000,
      "changePct": -2.76,
      "open": 326500,
      "high": 331000,
      "low": 316500,
      "decimals": 0,
      "asOf": "2026-12-04 13:53 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "collectedAt": "2026-12-04T13:53:25+09:00",
      "note": "",
      "marketCap": "74조 2,950억원"
    },
    {
      "id": "kr-207940",
      "group": "한국 시총 TOP 10",
      "name": "6. 삼성바이오로직스",
      "unit": "원",
      "value": 1322000,
      "change": 14000,
      "changePct": 1.07,
      "open": 1314000,
      "high": 1322000,
      "low": 1293000,
      "decimals": 0,
      "asOf": "2026-12-04 13:53 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "collectedAt": "2026-12-04T13:53:25+09:00",
      "note": "",
      "marketCap": "64조 1,976억원"
    },
    {
      "id": "kr-005380",
      "group": "한국 시총 TOP 10",
      "name": "7. 현대차",
      "unit": "원",
      "value": 273000,
      "change": -7000,
      "changePct": -2.5,
      "open": 283000,
      "high": 298500,
      "low": 272500,
      "decimals": 0,
      "asOf": "2026-12-04 13:53 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "collectedAt": "2026-12-04T13:53:25+09:00",
      "note": "",
      "marketCap": "55조 5,464억원"
    },
    {
      "id": "kr-032830",
      "group": "한국 시총 TOP 10",
      "name": "8. 삼성생명",
      "unit": "원",
      "value": 274500,
      "change": -5500,
      "changePct": -1.96,
      "open": 282000,
      "high": 287000,
      "low": 271000,
      "decimals": 0,
      "asOf": "2026-12-04 13:53 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "collectedAt": "2026-12-04T13:53:25+09:00",
      "note": "",
      "marketCap": "54조 9,000억원"
    },
    {
      "id": "kr-105560",
      "group": "한국 시총 TOP 10",
      "name": "9. KB금융",
      "unit": "원",
      "value": 150800,
      "change": 300,
      "changePct": 0.2,
      "open": 149700,
      "high": 152000,
      "low": 147800,
      "decimals": 0,
      "asOf": "2026-12-04 13:53 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "collectedAt": "2026-12-04T13:53:25+09:00",
      "note": "",
      "marketCap": "53조 4,869억원"
    },
    {
      "id": "kr-068270",
      "group": "한국 시총 TOP 10",
      "name": "10. 셀트리온",
      "unit": "원",
      "value": 218500,
      "change": -500,
      "changePct": -0.23,
      "open": 217500,
      "high": 220000,
      "low": 215500,
      "decimals": 0,
      "asOf": "2026-12-04 13:53 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/068270"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/068270"
      },
      "collectedAt": "2026-12-04T13:53:25+09:00",
      "note": "",
      "marketCap": "50조 7,202억원"
    }
  ],
  "news": [
    {
      "title": "[뉴욕 증시] AI發 보안 위협·엔비디아 약세 … 3대 지수 혼조 마감",
      "press": "한양경제",
      "url": "https://news.google.com/rss/articles/CBMickFVX3lxTE5wU1N2OGNPQ1RVeHU1cGlSbWtLTGlyYm1CLTVRNE1UZmItMTI4d21PTUNjR1BWX0E2SGxnTnllX2Z3OXgyOXBmOHBnNUZrNTlETll6cXVQWkRianJaZ2lvYjZ5MjdSa2EzeWlwSTlZYkF3QQ?oc=5",
      "publishedAt": "2026-12-04",
      "collectedAt": "2026-12-04T13:53:25+09:00"
    },
    {
      "title": "[외환] 强달러에도 '킹원화' 유지…1,320원 하회 마감",
      "press": "연합인포맥스",
      "url": "https://news.google.com/rss/articles/CBMicEFVX3lxTFA2WFR6T2l4RFhLOXZKVGlIeVhaUjRlaDFYeWQteUFyWGNqTnR0VHp6NVRHYzE2WHZROTNYMUZ5N2ZVZXd0LVF2aS1ERjVlb3ZzbnltNExDbXd0ZGhoTTJEQ3FzLVRCeWNDamZram1sbWjSAXRBVV95cUxOS19jMFB1TkJsVExWeWtiVHh4RzlmREt2RE5MU1BNeFV0N2lSMWhzazZQYzZoSUUwdGczYXlycUp3cnBkQzE4RFR1Ym16MDBmdVYyNzNXbUVCbmhuRG9EeENwTjNYa1ZLbmxxMU4tSFhJTkdaRg?oc=5",
      "publishedAt": "2026-12-04",
      "collectedAt": "2026-12-04T13:53:25+09:00"
    },
    {
      "title": "뉴욕증시, AI 보안 위협 경계감 속 혼조 마감…보안주·필라델피아반도체 급등",
      "press": "nbn 시사경제",
      "url": "https://news.google.com/rss/articles/CBMiakFVX3lxTFBCTDlSSWN5Y1o4YmNnVHJ6TDJYRU5pbXdwZnlyamxUOE5YWktQbWdCM1ZBdHRHeXBlUkpVNko5b2RYSi1oT2tkMnYxcnRQck5XOVh3aGgyQ09pVG5Dc2JLbEZMM1BMemMxeXc?oc=5",
      "publishedAt": "2026-12-04",
      "collectedAt": "2026-12-04T13:53:25+09:00"
    },
    {
      "title": "[오늘의 원화] 달러-원 1,320.0원 출발…전 거래일 마감보다 1.3원 낮게",
      "press": "토큰포스트",
      "url": "https://news.google.com/rss/articles/CBMiWEFVX3lxTFBCUlJ3QTNMU1RqRVRUZ3Z1NllBY044elNXQmJiWFlTYWMyLVNhZm1MSUlrWkR5ejhSZVFDZzJxeXFKU3N1dTF0NkJLc3oxeW9wYkstX2g3WjLSAV5BVV95cUxOVkwtMG80TGRZZWhwOU5odXJWRGoxeGdUR280YmJHMEJkQUprb1Jhd2ctU1dGS0FCQlZxUUNCR2NmQW1PMFlEY19UOVJpand6UGdoVkF5eVVRUWJYNFJ3?oc=5",
      "publishedAt": "2026-12-04",
      "collectedAt": "2026-12-04T13:53:25+09:00"
    },
    {
      "title": "[뉴욕 인사이트] 미 증시 혼조 마감…반도체·사이버보안주 급등 속 비트코인 9% 급락 (영상)",
      "press": "Investing.com 한국어",
      "url": "https://news.google.com/rss/articles/CBMiYEFVX3lxTFBDc2dTYzA4ZmJHYnMybURlTXlzQXJxV1NNYzdMbExsNGVBWlJnVDc2bU9xaWMyYnBfbXlRbTJjUlpLUDBaTTRlNGR4V2x1UUtmQ01wUVZPZDBob3hPcWZuWA?oc=5",
      "publishedAt": "2026-12-04",
      "collectedAt": "2026-12-04T13:53:25+09:00"
    },
    {
      "title": "뉴욕증시, AI 보안 위협 우려에 혼조…다우 8거래일 만에 하락",
      "press": "서울경제TV",
      "url": "https://news.google.com/rss/articles/CBMiZEFVX3lxTE8xeWlGbHFwcEJUc1RVOWdIZjctUTEwSXl3TVlWSUU0TG1fR0dPc2o2cHNITmhUZHhFWW9ieEdramY1TC1hWXNhcFJDMFBlWFB3WS0tMEcxRXJzMkxnV2Z3V0l2bFI?oc=5",
      "publishedAt": "2026-12-04",
      "collectedAt": "2026-12-04T13:53:25+09:00"
    },
    {
      "title": "반도체지수 3.9% 급등·비트코인 장중 14% 폭락…뉴욕증시 혼조",
      "press": "https://www.theconnectmoney.com/",
      "url": "https://news.google.com/rss/articles/CBMiYEFVX3lxTFBfbDAyam52bkktWkpzWWhQVGtObDU4Yi11U0p0SC1XemdBdXBDYVUxc0pmYUQ0OTZnQzFaYTVRYXQwTDZlcVpfcUZYbVVLVWd2QVkzRWRlb1hoUlpqbmJEOA?oc=5",
      "publishedAt": "2026-12-04",
      "collectedAt": "2026-12-04T13:53:25+09:00"
    },
    {
      "title": "뉴욕증시 혼조 마감…마이크론·AMD 급등에도 엔비디아 약세 지속",
      "press": "제민일보",
      "url": "https://news.google.com/rss/articles/CBMiZ0FVX3lxTE5FR1pnNkNOT1NtSWh5VVM0YlJqaUZqa1BnZzlTeHpFUURaTllYbXdkYVlFd0hNZklPRnRSbFFrYldaN0RWVEdpUEhLeUR1U3cyMGEwZUVCdlJXVzB0VXUzemFnVnhNQ2M?oc=5",
      "publishedAt": "2026-12-04",
      "collectedAt": "2026-12-04T13:53:25+09:00"
    },
    {
      "title": "[뉴욕증시] 엔비디아 약세 속 반도체·보안주 강세…혼조 마감",
      "press": "신아일보",
      "url": "https://news.google.com/rss/articles/CBMicEFVX3lxTFBxVWdzcndMRzNDSG00b2hnZEhEcWlyWFlJbkFtSWgzV3lGTzAxQ2VxQUNZdlZFNG4wNERzbHlyTlBNQ3RFeUR2OEZfS0VCRVpJd3B2cGhGMzFWOVlHQkNsUzlqVlgtNkpNUmgxNGQxSUY?oc=5",
      "publishedAt": "2026-12-04",
      "collectedAt": "2026-12-04T13:53:25+09:00"
    },
    {
      "title": "뉴욕증시, 젠슨 황 청문회 여파 속 혼조 마감",
      "press": "MBC 뉴스",
      "url": "https://news.google.com/rss/articles/CBMiekFVX3lxTE5Venlva0hwOEJKakQyRTNNamIweU9kN3pPQTFoOFNsb0xNTXlhM3J1Vnc1QXlJM2pIbTFCMW1hRlotSGlicFA1QWdyampQSS1FREFEazZKYTRub2JrNXA3YW5tMEtCbXRveEtEOWRvYnVUSk1IcVF2VlR30gF6QVVfeXFMTVZQendCczgtN1ZEMHFxa3dEVHFIQ0w2UFRLQml1dDIxT1Y5elFYazZLekF5bjhOUzhNVzNMRkljdEd5UjJhLVJpeTJQTHpDS1U3dmVlZ3NFaWhuOU50SFZxc3hzTlVXNUZNZzl3UlZMajI1NVA0SWQzTWc?oc=5",
      "publishedAt": "2026-12-04",
      "collectedAt": "2026-12-04T13:53:25+09:00"
    },
    {
      "title": "[외환-마감] 쏟아진 매도 물량에 연저점 경신…한때 1,320원 하회",
      "press": "연합인포맥스",
      "url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE5HanBNZGo3WHQwejF3b0tudDF5NXpQSjdaVGJnZFRLM3pNd1lldEFCT09MTGttQ2tjT3hWVGhpak9zQUlvbk80TWVUckpCVTc0MWd5ZVBvZzlEaUFNX1VNZG9YOFpaSzZ0M1BFaVVwUUw?oc=5",
      "publishedAt": "2026-12-03",
      "collectedAt": "2026-12-04T13:53:25+09:00"
    },
    {
      "title": "‘원화 강세’…달러 대비 26개월만에 최고, 원·엔 환율 19년만에 최저",
      "press": "재외동포신문",
      "url": "https://news.google.com/rss/articles/CBMibEFVX3lxTFBCblNDRTY3MG1CRlhSWG5adlJET1NDbDRweVpwbkRtNDlRLXJtZU1CZGtmM2pfTlhabVMxNFZOVXpqSHpxTTQyVl9zLWFtVXJ4Tk9PRmxxbkdmYWhtdkFDNU9iVjdaVlNHVzhoVg?oc=5",
      "publishedAt": "2026-12-03",
      "collectedAt": "2026-12-04T13:53:25+09:00"
    },
    {
      "title": "Wall Street struggles as stocks close divided Thursday",
      "press": "India's News.Net",
      "url": "https://news.google.com/rss/articles/CBMinAFBVV95cUxNQmFkZXdUTFl4M2FaM3ZDLUhTVktsc21mLWREQ3Rkd2Y4T2prdFJfX0JGZVBLakU4ckMxRjVkRUNpWXNLQ3IxYXhPcTFBQUJfTW1aNDc4Y0VTY2EwVHFlM0xKdWhkMXVpRUtyV3RuQjIyalI0WU5rNTg3ZC1fV19pVENrRVVHa2M2U1hRZllOaGpwWXNRR0dLdHViUXU?oc=5",
      "publishedAt": "2026-12-04",
      "collectedAt": "2026-12-04T13:53:25+09:00"
    },
    {
      "title": "Wall Street ends mixed after US senators grill Nvidia CEO",
      "press": "Reuters",
      "url": "https://news.google.com/rss/articles/CBMipgFBVV95cUxPMUdXMmhMdklhMnpqbnM2X0JpRnhmZlVSSmNaczZzUy1Kb1A0Q0FWTFNsbGxaSFMxWk9PcXROV2dyWFQ3Y1NKaEk2akFlWFZXZmN6dTZ0MWw5V19vaEVrSkYwNkFiQnY2LVk4RmNyZE9Od2J2R3ZsZk9MdHA2cDlkcUFWQWd5a2FwS2hJRlU3RHFkVVJfQWN2NDZqYm1fZ0FFOURJVXFB?oc=5",
      "publishedAt": "2026-12-04",
      "collectedAt": "2026-12-04T13:53:25+09:00"
    },
    {
      "title": "4 High-Yield Dividend Stocks Wall Street Gave Up On That Kept Raising Their Payouts",
      "press": "24/7 Wall St.",
      "url": "https://news.google.com/rss/articles/CBMixgFBVV95cUxNczQzSGNvTUhuT29DV2o5WEFuWWRua1NuYjBOd0RUWHd5SmZ3VXBsWWVyNThXLThuRllLUTg0Wlo0OGRCY3FFeUR6X1E0ZGR2WGw5RGNBTWc1VnFhR1pDNTVhdElmMnVFVjd1NDFLaU5LSm11eE9rOTdDQlVCODJ1WURrbnlvNGl2cTJlcUVqd0pVbG1MOEZlRDlBazFJakxXd25YQlpQTlpMLTY4Y3plZXZSZGRac3BIWjJFcTFhWmhIUUxEaUE?oc=5",
      "publishedAt": "2026-12-04",
      "collectedAt": "2026-12-04T13:53:25+09:00"
    }
  ]
};
