// 시황 현황판 숫자 파일 (GitHub Actions가 5분마다 자동 생성)
// - 시세: CNBC 시세 데이터(지연 시세일 수 있음), 뉴스: Google 뉴스 RSS
// - 가져오지 못한 지표는 이전 값을 그대로 두며, 그 값의 asOf·collectedAt이 함께 남는다.
window.MARKET_DATA = {
  "generatedAt": "2026-12-04T22:29:09+09:00",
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
      "asOf": "2026-12-04 종가 (한국 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "collectedAt": "2026-12-04T22:29:09+09:00",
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
      "asOf": "2026-12-04 종가 (한국 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "collectedAt": "2026-12-04T22:29:09+09:00",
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
      "asOf": "2026-12-03 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "collectedAt": "2026-12-04T22:29:09+09:00",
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
      "asOf": "2026-12-03 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "collectedAt": "2026-12-04T22:29:09+09:00",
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
      "asOf": "2026-12-03 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "collectedAt": "2026-12-04T22:29:09+09:00",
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
      "asOf": "2026-12-03 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "collectedAt": "2026-12-04T22:29:09+09:00",
      "note": ""
    },
    {
      "id": "usdkrw",
      "group": "환율",
      "name": "원/달러 (USD)",
      "unit": "원",
      "value": 1318.71,
      "change": 1.11,
      "changePct": 0.08,
      "open": 1317.62,
      "high": 1325.83,
      "low": 1313.88,
      "asOf": "2026-12-04 08:29 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "collectedAt": "2026-12-04T22:29:09+09:00",
      "note": ""
    },
    {
      "id": "jpykrw",
      "group": "환율",
      "name": "원/엔 (100엔)",
      "unit": "원",
      "value": 818.72,
      "change": -0.28,
      "changePct": -0.03,
      "open": 819.01,
      "high": 824.13,
      "low": 816.33,
      "asOf": "2026-12-04 08:29 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "collectedAt": "2026-12-04T22:29:09+09:00",
      "note": ""
    },
    {
      "id": "eurkrw",
      "group": "환율",
      "name": "원/유로 (EUR)",
      "unit": "원",
      "value": 1425,
      "change": -0.25,
      "changePct": -0.02,
      "open": 1425.27,
      "high": 1432.45,
      "low": 1419.91,
      "asOf": "2026-12-04 08:29 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "collectedAt": "2026-12-04T22:29:09+09:00",
      "note": ""
    },
    {
      "id": "us10y",
      "group": "채권금리",
      "name": "미국 국채 10년",
      "unit": "%",
      "value": 5.072,
      "change": -0.004,
      "changePct": "확인 필요",
      "open": 5.097,
      "high": 5.109,
      "low": 5.056,
      "asOf": "2026-12-04 08:29 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "collectedAt": "2026-12-04T22:29:09+09:00",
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
      "collectedAt": "2026-12-04T22:29:09+09:00",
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
      "collectedAt": "2026-12-04T22:29:09+09:00",
      "note": "일별 확정 금리 · 시가·고가·저가 없음"
    },
    {
      "id": "gold",
      "group": "원자재",
      "name": "금",
      "unit": "달러/oz",
      "value": 3661.5,
      "change": -109.4,
      "changePct": -2.9,
      "open": 3759.1,
      "high": 3778.7,
      "low": 3653.6,
      "asOf": "2026-12-04 08:19 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "collectedAt": "2026-12-04T22:29:09+09:00",
      "note": ""
    },
    {
      "id": "silver",
      "group": "원자재",
      "name": "은",
      "unit": "달러/oz",
      "value": 43.72,
      "change": -2.66,
      "changePct": -5.74,
      "open": 46.16,
      "high": 46.28,
      "low": 43.2,
      "asOf": "2026-12-04 08:19 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "collectedAt": "2026-12-04T22:29:09+09:00",
      "note": ""
    },
    {
      "id": "wti",
      "group": "원자재",
      "name": "WTI 유가",
      "unit": "달러/배럴",
      "value": 82.45,
      "change": -1.91,
      "changePct": -2.26,
      "open": 84.39,
      "high": 84.58,
      "low": 82.02,
      "asOf": "2026-12-04 08:19 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "collectedAt": "2026-12-04T22:29:09+09:00",
      "note": ""
    },
    {
      "id": "btc",
      "group": "암호화폐",
      "name": "비트코인",
      "unit": "달러",
      "value": 51993.14,
      "change": -455.11,
      "changePct": -0.87,
      "open": 52448.5,
      "high": 54427,
      "low": 50021.86,
      "asOf": "2026-12-04 08:28 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "collectedAt": "2026-12-04T22:29:09+09:00",
      "note": ""
    },
    {
      "id": "eth",
      "group": "암호화폐",
      "name": "이더리움",
      "unit": "달러",
      "value": 1577.79,
      "change": -34.43,
      "changePct": -2.14,
      "open": 1612.6,
      "high": 1657.77,
      "low": 1532,
      "asOf": "2026-12-04 08:29 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "collectedAt": "2026-12-04T22:29:09+09:00",
      "note": ""
    },
    {
      "id": "bnb",
      "group": "암호화폐",
      "name": "BNB",
      "unit": "달러",
      "value": 507.79,
      "change": 0.42,
      "changePct": 0.08,
      "open": 507.37,
      "high": 529.18,
      "low": 494.1,
      "asOf": "2026-12-04 22:29 시세 (한국 시간, 24시간 기준)",
      "source": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "ohlcSource": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "collectedAt": "2026-12-04T22:29:09+09:00",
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
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-03 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "collectedAt": "2026-12-04T22:29:09+09:00",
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
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-03 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "collectedAt": "2026-12-04T22:29:09+09:00",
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
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-03 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "collectedAt": "2026-12-04T22:29:09+09:00",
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
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-03 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "collectedAt": "2026-12-04T22:29:09+09:00",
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
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-03 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "collectedAt": "2026-12-04T22:29:09+09:00",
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
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-03 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "collectedAt": "2026-12-04T22:29:09+09:00",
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
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-03 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "collectedAt": "2026-12-04T22:29:09+09:00",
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
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-03 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "collectedAt": "2026-12-04T22:29:09+09:00",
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
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-03 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "collectedAt": "2026-12-04T22:29:09+09:00",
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
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-03 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "collectedAt": "2026-12-04T22:29:09+09:00",
      "note": "",
      "marketCap": "1.24조 달러"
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
      "collectedAt": "2026-12-04T22:29:09+09:00",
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
      "collectedAt": "2026-12-04T22:29:09+09:00",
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
      "collectedAt": "2026-12-04T22:29:09+09:00",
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
      "collectedAt": "2026-12-04T22:29:09+09:00",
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
      "collectedAt": "2026-12-04T22:29:09+09:00",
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
      "collectedAt": "2026-12-04T22:29:09+09:00",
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
      "collectedAt": "2026-12-04T22:29:09+09:00",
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
      "collectedAt": "2026-12-04T22:29:09+09:00",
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
      "collectedAt": "2026-12-04T22:29:09+09:00",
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
      "collectedAt": "2026-12-04T22:29:09+09:00",
      "note": "",
      "marketCap": "50조 4,881억원"
    }
  ],
  "news": [
    {
      "title": "[마감시황] 오픈AI 우려에 급락…코스피 5200선 후퇴",
      "press": "자본시장뉴스",
      "url": "https://news.google.com/rss/articles/CBMiZ0FVX3lxTFBucEZ3Yk1NV1hfWnM1Wlh3Yjh6QkdaOHoyUk9lSUt6aGZyRkxlQzBqUzRfRXR2NXJtb2hlZEtPOVpLSkJPUVdkVFNCalJUVC1NN0hPR3NpOG5EcV9xQnhTTG10V3BHdmc?oc=5",
      "publishedAt": "2026-12-04",
      "collectedAt": "2026-12-04T22:29:09+09:00"
    },
    {
      "title": "원·달러 환율, 2년 2개월 만에 최저치 경신…증시 급락에 반등",
      "press": "산경투데이",
      "url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE55ams0RWVYQlBLb2RFcGZ0WE5CSmxORUlCWlZHOE05R1BEUEJMbFJtMTdBSHJyb2RBOER4VEJrNi1hcWNhclk4M0h6NTZBRVc1TnNrVHliVHhfMVRaOVQ0dVFKb1hkZEZ2dE9qd2hOanTSAXRBVV95cUxPRlhFQlEwZEVfbnhydEYwQzhSOUhnOUs3X3FDcUdkUTkyaFRFcjFtN3k3SXk0aGM0YVJjSzJzYVcxeGpJZDBKWFBSS3E0bTNHdzhpVEEzbk5WY2FrQ3paME81OFp4VUFjXzdzV3lObXRWRVpMTw?oc=5",
      "publishedAt": "2026-12-04",
      "collectedAt": "2026-12-04T22:29:09+09:00"
    },
    {
      "title": "[1204마감체크] 코스피, 오픈AI 쇼크에 5% 급락… 5200선 후퇴",
      "press": "인포스탁데일리",
      "url": "https://news.google.com/rss/articles/CBMidkFVX3lxTE5Fb3VqUWFEdVV0cnhuVVNXbm5ReExDRjYycG5nbFRocEsxQ2tVTF94SU9icVBZYVRTMWMyMDM1Tno1LVZ1NndfZENtUGhyeE9JQV96YlFPaTdjMmdUSUJzcHJnRGFsVkxuTDJxRnhOalJ6VXpHclE?oc=5",
      "publishedAt": "2026-12-04",
      "collectedAt": "2026-12-04T22:29:09+09:00"
    },
    {
      "title": "원·달러 환율 1322.7원 마감…장중 1315원대 찍고 반등",
      "press": "조세일보",
      "url": "https://news.google.com/rss/articles/CBMidEFVX3lxTE9sb1k0c2x2MDVSSmlTNXZqVjk5NWI1RG9hRVptN1dxLVBkN3hETGRQMnZVQmRmR05DMVk5c1dzR1Y2eFppcTNVd1dGSHhLS1JGWmprdlY1MUNnZVFPcG9SSHlHWFVFUzVRN0VzWVd1VDR3elQt?oc=5",
      "publishedAt": "2026-12-04",
      "collectedAt": "2026-12-04T22:29:09+09:00"
    },
    {
      "title": "[외환-마감] 연저점 봤지만…막판 '外銀 매수 공세'에 1,320원대로 상승",
      "press": "KB Think",
      "url": "https://news.google.com/rss/articles/CBMickFVX3lxTE1rQ01za1hWSUM0MHJ2ZFJmSURjSm9nR0dnangwNWV4b3lTbkdEVDRCeVp4LV8zRWR6YURYZ2lnYVd0bmZmTThxQXIyXy1BUFl0YldlVWpKdTBqaWpQcnoySGpfOHdWYWNVelFlSllOMVNFdw?oc=5",
      "publishedAt": "2026-12-04",
      "collectedAt": "2026-12-04T22:29:09+09:00"
    },
    {
      "title": "[장마감시황]오픈AI 쇼크에 코스피·코스닥 5% 급락…사이드카 연쇄 발동",
      "press": "한국경제",
      "url": "https://news.google.com/rss/articles/CBMiWkFVX3lxTE1vR1d5bmVLU3ZrRUU1R3l2bjBhT1BZU0xPellqYlJvNS02QTNvaFVrdHB6Y0xhRVU4TzlwYXMwWTlqZlFmQTQzY3ZzaHVUandhaF96VE9fOXF3UQ?oc=5",
      "publishedAt": "2026-12-04",
      "collectedAt": "2026-12-04T22:29:09+09:00"
    },
    {
      "title": "오픈AI 쇼크에 코스피 급락…넉 달 만에 최대 출렁임 [마감시황]",
      "press": "에너지경제신문",
      "url": "https://news.google.com/rss/articles/CBMiY0FVX3lxTE14MzhmVnBLbTMxYm1rUVN5MGw2WWJ1NXVaVEd4czdnZzZreEtpaUQ4Q0plZC1pSjhBZ1dic0FmR1RoU2tabkpXOEZCdTBZYjJXTTd6cmpwdE1zUnZWU1JydXI1TQ?oc=5",
      "publishedAt": "2026-12-04",
      "collectedAt": "2026-12-04T22:29:09+09:00"
    },
    {
      "title": "(마감시황) 코스피, 7거래일 만에 급락…‘오픈AI 쇼크’에 양시장 매도 사이드카",
      "press": "뉴스투데이",
      "url": "https://news.google.com/rss/articles/CBMiXkFVX3lxTFAyaXotbkxOVnBYam1xb0lwM29nYlppVU02YVBUUjdfdmhUVHZVX2EwMFBvWGpodU5WNnA2UmNBTndZRUdNZFI0MlEyeHJoTGpHYzQxSUw1OXoxTlpRc2c?oc=5",
      "publishedAt": "2026-12-04",
      "collectedAt": "2026-12-04T22:29:09+09:00"
    },
    {
      "title": "[마감시황] 코스피, ‘오픈AI 쇼크’·외국인 매도 폭탄에 5.01% 급락…5240선 후퇴",
      "press": "한양경제",
      "url": "https://news.google.com/rss/articles/CBMickFVX3lxTE1JeHBZRWkzamJUR09fMjZkUEwzUjRRbHRBcGVjUHhvOFZRZll5VTl0VkxkY3JtdlhiU05SRkJXZFRseTFmc0V1V2dlQUdXX2NWMHRCVkY1bXFFdlBwamRORHdjdHlmdUhoeVpOVG1aZmF4dw?oc=5",
      "publishedAt": "2026-12-04",
      "collectedAt": "2026-12-04T22:29:09+09:00"
    },
    {
      "title": "원·달러, 장중 2년3개월 만 최저 후 1322.7원 마감",
      "press": "데일리바이트(DAILY BYTE)",
      "url": "https://news.google.com/rss/articles/CBMimAFBVV95cUxObWVoS2M0QWg1QmlZV0pldHhqajhZZWRHOGFhT1hpRmFZOWNydl9RTlVXLU1tNjFtTjdqQ2UtSExpMWZmRmZ0c1BnR1ctOERuUXNfOVJOWHRjdlo2SG9meVZHcjNSZTlmY2xkdlNhUmFoSEI0bFJfMXozQzVhUXE5WV9sTElyb0tEeUlEMkgwYzRjcHdVX3BwbA?oc=5",
      "publishedAt": "2026-12-04",
      "collectedAt": "2026-12-04T22:29:09+09:00"
    },
    {
      "title": "[환율마감] 원·달러 2년3개월만 최저 찍고 반등, 오픈AI발 주가 급락",
      "press": "이투데이",
      "url": "https://news.google.com/rss/articles/CBMiVEFVX3lxTE13WUVWakZPS0pSTW5HMDN3cG94eFJPMVo2QkxDVUpQemd3eVY5WU5NejNMWUhYWFQ3U2ZDQ1lxMUFlazkwWFFWX1hhNXpQN3dnTVZYNQ?oc=5",
      "publishedAt": "2026-12-04",
      "collectedAt": "2026-12-04T22:29:09+09:00"
    },
    {
      "title": "[마감시황] 오픈AI 매출 둔화 우려에 코스피 5% 급락…7거래일 만에 하락 전환",
      "press": "아주경제",
      "url": "https://news.google.com/rss/articles/CBMiWkFVX3lxTFB3S2NmaU1uaUQwVEdlcWEwRkxpbXJMVVBOTjhBeHpQRWg4MVNCc1UyZXU4NEdCZVFPTUNGbnZEVWFtbVhFNGZqUWJCbkJsNmVIaFVxX2tLYTFZd9IBWEFVX3lxTE5qXzN3SXBhRkdIelE4ejFfUllWM1I4TWlaSVVBZG5rNXFxaTcxV0lrVnVlRFNSMm16VEV0Zk9lbFBLVFRJZ1Y0XzBmMGlObHNLTFJOMDhSeVc?oc=5",
      "publishedAt": "2026-12-04",
      "collectedAt": "2026-12-04T22:29:09+09:00"
    },
    {
      "title": "Wall Street ends mixed after US senators grill Nvidia CEO",
      "press": "Reuters",
      "url": "https://news.google.com/rss/articles/CBMipgFBVV95cUxPMUdXMmhMdklhMnpqbnM2X0JpRnhmZlVSSmNaczZzUy1Kb1A0Q0FWTFNsbGxaSFMxWk9PcXROV2dyWFQ3Y1NKaEk2akFlWFZXZmN6dTZ0MWw5V19vaEVrSkYwNkFiQnY2LVk4RmNyZE9Od2J2R3ZsZk9MdHA2cDlkcUFWQWd5a2FwS2hJRlU3RHFkVVJfQWN2NDZqYm1fZ0FFOURJVXFB?oc=5",
      "publishedAt": "2026-12-04",
      "collectedAt": "2026-12-04T22:29:09+09:00"
    },
    {
      "title": "4 High-Yield Dividend Stocks Wall Street Gave Up On That Kept Raising Their Payouts",
      "press": "24/7 Wall St.",
      "url": "https://news.google.com/rss/articles/CBMixgFBVV95cUxNczQzSGNvTUhuT29DV2o5WEFuWWRua1NuYjBOd0RUWHd5SmZ3VXBsWWVyNThXLThuRllLUTg0Wlo0OGRCY3FFeUR6X1E0ZGR2WGw5RGNBTWc1VnFhR1pDNTVhdElmMnVFVjd1NDFLaU5LSm11eE9rOTdDQlVCODJ1WURrbnlvNGl2cTJlcUVqd0pVbG1MOEZlRDlBazFJakxXd25YQlpQTlpMLTY4Y3plZXZSZGRac3BIWjJFcTFhWmhIUUxEaUE?oc=5",
      "publishedAt": "2026-12-04",
      "collectedAt": "2026-12-04T22:29:09+09:00"
    },
    {
      "title": "THE CLOSING BELL: Much of Wall Street rises, but Nvidia’s drop keeps the US stock market in check",
      "press": "WPTF",
      "url": "https://news.google.com/rss/articles/CBMixgFBVV95cUxQbWRxN05rMTFyWTRFbkJJMFNvbFFySHMyVFZWTTZka3JEdWpLb29wWE4tN2NBb19TbnFQamV0VGVsNjZMcXhMenFtQ1hiUExpRFZtcDJtM0xIOHk1anB5VDQtWHRzcDJGT0t5cHpVREtteXI5X0xiZVZVSjVCeFhFV1ozVVlkbWpHbmt1ZUV1aXE4bXVReE9oNUxURmN6VTJKcXZEcGtRTUhxbjZOX0FueHZ0RHVpbVI5SUlzRGdRQloxcW9HMnc?oc=5",
      "publishedAt": "2026-12-03",
      "collectedAt": "2026-12-04T22:29:09+09:00"
    }
  ]
};
