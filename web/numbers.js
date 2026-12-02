// 시황 현황판 숫자 파일 (GitHub Actions가 5분마다 자동 생성)
// - 시세: CNBC 시세 데이터(지연 시세일 수 있음), 뉴스: Google 뉴스 RSS
// - 가져오지 못한 지표는 이전 값을 그대로 두며, 그 값의 asOf·collectedAt이 함께 남는다.
window.MARKET_DATA = {
  "generatedAt": "2026-12-02T23:28:22+09:00",
  "metrics": [
    {
      "id": "kospi",
      "group": "주식",
      "name": "코스피",
      "unit": "pt",
      "value": 5348.86,
      "change": 64.28,
      "changePct": 1.22,
      "open": 5383.17,
      "high": 5461.1,
      "low": 5307.91,
      "asOf": "2026-12-02 종가 (한국 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "collectedAt": "2026-12-02T23:28:22+09:00",
      "note": ""
    },
    {
      "id": "kosdaq",
      "group": "주식",
      "name": "코스닥",
      "unit": "pt",
      "value": 732.2,
      "change": 0.48,
      "changePct": 0.07,
      "open": 740.56,
      "high": 749.84,
      "low": 729.75,
      "asOf": "2026-12-02 종가 (한국 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "collectedAt": "2026-12-02T23:28:22+09:00",
      "note": ""
    },
    {
      "id": "sp500",
      "group": "주식",
      "name": "S&P 500",
      "unit": "pt",
      "value": 7404.2,
      "change": "확인 필요",
      "changePct": "확인 필요",
      "open": 7368.47,
      "high": 7417.36,
      "low": 7350.23,
      "asOf": "2026-12-01 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "collectedAt": "2026-12-02T23:28:22+09:00",
      "note": ""
    },
    {
      "id": "nasdaq",
      "group": "주식",
      "name": "나스닥 종합",
      "unit": "pt",
      "value": 24800.05,
      "change": "확인 필요",
      "changePct": "확인 필요",
      "open": 24566.44,
      "high": 24841.78,
      "low": 24491.31,
      "asOf": "2026-12-01 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "collectedAt": "2026-12-02T23:28:22+09:00",
      "note": ""
    },
    {
      "id": "dow",
      "group": "주식",
      "name": "다우 존스",
      "unit": "pt",
      "value": 50935.33,
      "change": "확인 필요",
      "changePct": "확인 필요",
      "open": 50771.17,
      "high": 51070.89,
      "low": 50703.33,
      "asOf": "2026-12-01 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "collectedAt": "2026-12-02T23:28:22+09:00",
      "note": ""
    },
    {
      "id": "ndx",
      "group": "주식",
      "name": "나스닥 100",
      "unit": "pt",
      "value": 27523.77,
      "change": "확인 필요",
      "changePct": "확인 필요",
      "open": 27203.94,
      "high": 27570.93,
      "low": 27103.38,
      "asOf": "2026-12-01 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "collectedAt": "2026-12-02T23:28:22+09:00",
      "note": ""
    },
    {
      "id": "usdkrw",
      "group": "환율",
      "name": "원/달러 (USD)",
      "unit": "원",
      "value": 1327.49,
      "change": 0.16,
      "changePct": 0.01,
      "open": 1327.21,
      "high": 1328.9,
      "low": 1323.65,
      "asOf": "2026-12-02 09:28 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "collectedAt": "2026-12-02T23:28:22+09:00",
      "note": ""
    },
    {
      "id": "jpykrw",
      "group": "환율",
      "name": "원/엔 (100엔)",
      "unit": "원",
      "value": 823.96,
      "change": -1.29,
      "changePct": -0.16,
      "open": 825.17,
      "high": 826.79,
      "low": 821.98,
      "asOf": "2026-12-02 09:28 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "collectedAt": "2026-12-02T23:28:22+09:00",
      "note": ""
    },
    {
      "id": "eurkrw",
      "group": "환율",
      "name": "원/유로 (EUR)",
      "unit": "원",
      "value": 1441.12,
      "change": 0.17,
      "changePct": 0.01,
      "open": 1440.82,
      "high": 1443.95,
      "low": 1437.57,
      "asOf": "2026-12-02 09:28 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "collectedAt": "2026-12-02T23:28:22+09:00",
      "note": ""
    },
    {
      "id": "us10y",
      "group": "채권금리",
      "name": "미국 국채 10년",
      "unit": "%",
      "value": 5.076,
      "change": 0.022,
      "changePct": "확인 필요",
      "open": 5.066,
      "high": 5.084,
      "low": 5.04,
      "asOf": "2026-12-02 09:28 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "collectedAt": "2026-12-02T23:28:22+09:00",
      "note": "금리는 등락률 미사용"
    },
    {
      "id": "kr3y",
      "group": "채권금리",
      "name": "한국 국고채 3년",
      "unit": "%",
      "value": 3.733,
      "change": 0.046,
      "changePct": "확인 필요",
      "open": 3.742,
      "high": 3.765,
      "low": 3.693,
      "asOf": "2026-12-02 16:19 시세 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "collectedAt": "2026-12-02T23:28:22+09:00",
      "note": "금리는 등락률 미사용"
    },
    {
      "id": "krcorp3y",
      "group": "채권금리",
      "name": "한국 회사채 3년 (AA-)",
      "unit": "%",
      "value": "확인 필요",
      "change": "확인 필요",
      "changePct": "확인 필요",
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "확인 필요",
      "source": {
        "name": "확인 필요",
        "url": ""
      },
      "ohlcSource": {
        "name": "확인 필요",
        "url": ""
      },
      "collectedAt": "2026-12-02T23:28:22+09:00",
      "note": "자동 수집 출처 준비 중"
    },
    {
      "id": "gold",
      "group": "원자재",
      "name": "금",
      "unit": "달러/oz",
      "value": 3662.3,
      "change": 47.6,
      "changePct": 1.32,
      "open": 3619.5,
      "high": 3690.4,
      "low": 3583.5,
      "asOf": "2026-12-02 09:17 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "collectedAt": "2026-12-02T23:28:22+09:00",
      "note": ""
    },
    {
      "id": "wti",
      "group": "원자재",
      "name": "WTI 유가",
      "unit": "달러/배럴",
      "value": 87.42,
      "change": 1.01,
      "changePct": 1.17,
      "open": 86.35,
      "high": 87.99,
      "low": 86.03,
      "asOf": "2026-12-02 09:18 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "collectedAt": "2026-12-02T23:28:22+09:00",
      "note": ""
    },
    {
      "id": "btc",
      "group": "암호화폐",
      "name": "비트코인",
      "unit": "달러",
      "value": 59357,
      "change": -1049,
      "changePct": -1.74,
      "open": 60413.4,
      "high": 60640.64,
      "low": 59240.5,
      "asOf": "2026-12-02 09:28 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "collectedAt": "2026-12-02T23:28:22+09:00",
      "note": ""
    },
    {
      "id": "eth",
      "group": "암호화폐",
      "name": "이더리움",
      "unit": "달러",
      "value": 1661.59,
      "change": -22.55,
      "changePct": -1.34,
      "open": 1683.92,
      "high": 1696.2,
      "low": 1649.52,
      "asOf": "2026-12-02 09:28 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "collectedAt": "2026-12-02T23:28:22+09:00",
      "note": ""
    },
    {
      "id": "us-aapl",
      "group": "미국 시총 TOP 10",
      "name": "1. 애플 · AAPL",
      "unit": "달러",
      "value": 351.19,
      "change": "확인 필요",
      "changePct": "확인 필요",
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-01 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "collectedAt": "2026-12-02T23:28:22+09:00",
      "note": "",
      "marketCap": "5.10조 달러"
    },
    {
      "id": "us-nvda",
      "group": "미국 시총 TOP 10",
      "name": "2. 엔비디아 · NVDA",
      "unit": "달러",
      "value": 156.42,
      "change": "확인 필요",
      "changePct": "확인 필요",
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-01 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "collectedAt": "2026-12-02T23:28:22+09:00",
      "note": "",
      "marketCap": "3.77조 달러"
    },
    {
      "id": "us-googl",
      "group": "미국 시총 TOP 10",
      "name": "3. 알파벳 · GOOGL",
      "unit": "달러",
      "value": 299.98,
      "change": "확인 필요",
      "changePct": "확인 필요",
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-01 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "collectedAt": "2026-12-02T23:28:22+09:00",
      "note": "",
      "marketCap": "3.60조 달러"
    },
    {
      "id": "us-msft",
      "group": "미국 시총 TOP 10",
      "name": "4. 마이크로소프트 · MSFT",
      "unit": "달러",
      "value": 475.46,
      "change": "확인 필요",
      "changePct": "확인 필요",
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-01 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "collectedAt": "2026-12-02T23:28:22+09:00",
      "note": "",
      "marketCap": "3.53조 달러"
    },
    {
      "id": "us-amzn",
      "group": "미국 시총 TOP 10",
      "name": "5. 아마존 · AMZN",
      "unit": "달러",
      "value": 262.48,
      "change": "확인 필요",
      "changePct": "확인 필요",
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-01 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "collectedAt": "2026-12-02T23:28:22+09:00",
      "note": "",
      "marketCap": "2.84조 달러"
    },
    {
      "id": "us-meta",
      "group": "미국 시총 TOP 10",
      "name": "6. 메타 · META",
      "unit": "달러",
      "value": 647.97,
      "change": "확인 필요",
      "changePct": "확인 필요",
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-01 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "collectedAt": "2026-12-02T23:28:22+09:00",
      "note": "",
      "marketCap": "1.68조 달러"
    },
    {
      "id": "us-tsla",
      "group": "미국 시총 TOP 10",
      "name": "7. 테슬라 · TSLA",
      "unit": "달러",
      "value": 424.46,
      "change": "확인 필요",
      "changePct": "확인 필요",
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-01 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "collectedAt": "2026-12-02T23:28:22+09:00",
      "note": "",
      "marketCap": "1.68조 달러"
    },
    {
      "id": "us-avgo",
      "group": "미국 시총 TOP 10",
      "name": "8. 브로드컴 · AVGO",
      "unit": "달러",
      "value": 341.86,
      "change": "확인 필요",
      "changePct": "확인 필요",
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-01 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "collectedAt": "2026-12-02T23:28:22+09:00",
      "note": "",
      "marketCap": "1.63조 달러"
    },
    {
      "id": "us-lly",
      "group": "미국 시총 TOP 10",
      "name": "9. 일라이 릴리 · LLY",
      "unit": "달러",
      "value": 1376.94,
      "change": "확인 필요",
      "changePct": "확인 필요",
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-01 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "collectedAt": "2026-12-02T23:28:22+09:00",
      "note": "",
      "marketCap": "1.29조 달러"
    },
    {
      "id": "us-brkb",
      "group": "미국 시총 TOP 10",
      "name": "10. 버크셔 해서웨이 · BRK.B",
      "unit": "달러",
      "value": 573.72,
      "change": "확인 필요",
      "changePct": "확인 필요",
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-01 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "collectedAt": "2026-12-02T23:28:22+09:00",
      "note": "",
      "marketCap": "1.24조 달러"
    },
    {
      "id": "kr-005930",
      "group": "한국 시총 TOP 10",
      "name": "1. 삼성전자",
      "unit": "원",
      "value": 192000,
      "change": -1200,
      "changePct": -0.62,
      "open": 196000,
      "high": 202500,
      "low": 191600,
      "decimals": 0,
      "asOf": "2026-12-02 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "collectedAt": "2026-12-02T23:28:22+09:00",
      "note": "",
      "marketCap": "1,122조 4,855억원"
    },
    {
      "id": "kr-000660",
      "group": "한국 시총 TOP 10",
      "name": "2. SK하이닉스",
      "unit": "원",
      "value": 1265000,
      "change": 5000,
      "changePct": 0.4,
      "open": 1283000,
      "high": 1332000,
      "low": 1260000,
      "decimals": 0,
      "asOf": "2026-12-02 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "collectedAt": "2026-12-02T23:28:22+09:00",
      "note": "",
      "marketCap": "894조 1,009억원"
    },
    {
      "id": "kr-402340",
      "group": "한국 시총 TOP 10",
      "name": "3. SK스퀘어",
      "unit": "원",
      "value": 817000,
      "change": 12000,
      "changePct": 1.49,
      "open": 815000,
      "high": 866000,
      "low": 813000,
      "decimals": 0,
      "asOf": "2026-12-02 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "collectedAt": "2026-12-02T23:28:22+09:00",
      "note": "",
      "marketCap": "107조 7,819억원"
    },
    {
      "id": "kr-373220",
      "group": "한국 시총 TOP 10",
      "name": "4. LG에너지솔루션",
      "unit": "원",
      "value": 318500,
      "change": -4000,
      "changePct": -1.24,
      "open": 324500,
      "high": 330000,
      "low": 316500,
      "decimals": 0,
      "asOf": "2026-12-02 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "collectedAt": "2026-12-02T23:28:22+09:00",
      "note": "",
      "marketCap": "74조 5,290억원"
    },
    {
      "id": "kr-009150",
      "group": "한국 시총 TOP 10",
      "name": "5. 삼성전기",
      "unit": "원",
      "value": 969000,
      "change": 28000,
      "changePct": 2.98,
      "open": 960000,
      "high": 1035500,
      "low": 954000,
      "decimals": 0,
      "asOf": "2026-12-02 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "collectedAt": "2026-12-02T23:28:22+09:00",
      "note": "",
      "marketCap": "72조 3,782억원"
    },
    {
      "id": "kr-207940",
      "group": "한국 시총 TOP 10",
      "name": "6. 삼성바이오로직스",
      "unit": "원",
      "value": 1311000,
      "change": 11000,
      "changePct": 0.85,
      "open": 1307000,
      "high": 1312000,
      "low": 1281000,
      "decimals": 0,
      "asOf": "2026-12-02 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "collectedAt": "2026-12-02T23:28:22+09:00",
      "note": "",
      "marketCap": "63조 6,634억원"
    },
    {
      "id": "kr-032830",
      "group": "한국 시총 TOP 10",
      "name": "7. 삼성생명",
      "unit": "원",
      "value": 277000,
      "change": 2500,
      "changePct": 0.91,
      "open": 276000,
      "high": 286500,
      "low": 275000,
      "decimals": 0,
      "asOf": "2026-12-02 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "collectedAt": "2026-12-02T23:28:22+09:00",
      "note": "",
      "marketCap": "55조 4,000억원"
    },
    {
      "id": "kr-005380",
      "group": "한국 시총 TOP 10",
      "name": "8. 현대차",
      "unit": "원",
      "value": 270500,
      "change": -9500,
      "changePct": -3.39,
      "open": 283000,
      "high": 286000,
      "low": 269000,
      "decimals": 0,
      "asOf": "2026-12-02 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "collectedAt": "2026-12-02T23:28:22+09:00",
      "note": "",
      "marketCap": "55조 377억원"
    },
    {
      "id": "kr-105560",
      "group": "한국 시총 TOP 10",
      "name": "9. KB금융",
      "unit": "원",
      "value": 149200,
      "change": -900,
      "changePct": -0.6,
      "open": 150400,
      "high": 151900,
      "low": 147200,
      "decimals": 0,
      "asOf": "2026-12-02 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "collectedAt": "2026-12-02T23:28:22+09:00",
      "note": "",
      "marketCap": "52조 9,194억원"
    },
    {
      "id": "kr-068270",
      "group": "한국 시총 TOP 10",
      "name": "10. 셀트리온",
      "unit": "원",
      "value": 222000,
      "change": -500,
      "changePct": -0.22,
      "open": 222500,
      "high": 225000,
      "low": 218500,
      "decimals": 0,
      "asOf": "2026-12-02 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/068270"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/068270"
      },
      "collectedAt": "2026-12-02T23:28:22+09:00",
      "note": "",
      "marketCap": "51조 5,327억원"
    }
  ],
  "news": [
    {
      "title": "[마감시황] 전력기기주 급등…코스피 5거래일 연속 상승",
      "press": "자본시장뉴스",
      "url": "https://news.google.com/rss/articles/CBMiZ0FVX3lxTE9TSjhsQmRCZVhXVXRhM3FwUXNWR2hjTGVTUENoY01fVk8yVGVqNS1yQVd0ZHd4WUViNEdXUUM5ekU3OTVfZmF2YlNDTFhLaE9Ta0pDZktGUDBVTUJ1SlM5MUEzUXRSNEk?oc=5",
      "publishedAt": "2026-12-02",
      "collectedAt": "2026-12-02T23:28:22+09:00"
    },
    {
      "title": "[외환-마감] 강달러 상쇄하는 네고·외인 주식 매수…1,320원대 유지 |",
      "press": "연합인포맥스",
      "url": "https://news.google.com/rss/articles/CBMidEFVX3lxTE1NYVozazhCT3YyRDFIaGZQMkdWbmVCT2F5VE1PeHFRN0NETy14UkxXUFRuYXBxMXJuZUNGeklsaVpaa3lreHhZODJrZDhHU0hCNUE5LTk3UzN4VmE1ZFZqM1IwcXE3WWZLTnUyZ3l2OFVJNURx?oc=5",
      "publishedAt": "2026-12-02",
      "collectedAt": "2026-12-02T23:28:22+09:00"
    },
    {
      "title": "[KDF 시황] 코스피 1.22% 상승 마감… 5거래일 연속 올라 5300선 회복",
      "press": "한국면세뉴스",
      "url": "https://news.google.com/rss/articles/CBMiakFVX3lxTE5LX3VTNEhySW9yaVRHalVsR2FqUFZXaG1nLWdYeXhDSThfRllQX09IZko4UTczV3o5MVQ0bWNOcWNsajBCWS1ycHhqdzV0WDlGMENxVkFlRzhzeXVROFBtbTA0d3ljMDVaTUE?oc=5",
      "publishedAt": "2026-12-02",
      "collectedAt": "2026-12-02T23:28:22+09:00"
    },
    {
      "title": "[마감시황] 12/02 AI 투심·전력설비 강세에 코스피 +1.22%",
      "press": "네이버 프리미엄콘텐츠",
      "url": "https://news.google.com/rss/articles/CBMikAFBVV95cUxNckt3bFNLOEhQa2hVbWVDRm0yN2syNWNoNndOdzRoWFhUQVRmUWlmRVVqVW1QTFdnUkUzR1dvdF9zS3FpUTlIaGNzM1drYlUyVGJHUWZtc1RsTk1RZ2xHNkZNN3Fldi1aNF9qMU9ZZXV1X1VFV1Nrcnlsb2J6X3pwRDJFSWdSMFNsZVc2Q3JQWEc?oc=5",
      "publishedAt": "2026-12-02",
      "collectedAt": "2026-12-02T23:28:22+09:00"
    },
    {
      "title": "[마감시황] 코스피, 외국인 매수에 5거래일 연속 상승…5340선 회복",
      "press": "뉴스핌",
      "url": "https://news.google.com/rss/articles/CBMiXEFVX3lxTFB6ckZLRVE0OUphTVphUF9XUFV0LWRyejF4T0tydEdCd1FiQ1JZT3FaQWZMaVNKZlMwLUI1THdRel8zcGRhZnp5ZUI0LW9ld0RnZmwwMDVPVk55ZHha?oc=5",
      "publishedAt": "2026-12-02",
      "collectedAt": "2026-12-02T23:28:22+09:00"
    },
    {
      "title": "원·달러 환율 1326.2원 보합 마감…엔화 약세에 원·엔 환율 19년 만에 최저",
      "press": "베타뉴스",
      "url": "https://news.google.com/rss/articles/CBMiZEFVX3lxTE5leXVxRDlTNm1XaVY0Q2lqZmpRbGNOZXVuS3dac29wcG5HNHowLXVwQ0dRa0hiVWtJRUU5enJ6LXFZRWMtV2tIVG03cTJUNTZGZ3VkVmRyaHREUnpta3NBTWNpY18?oc=5",
      "publishedAt": "2026-12-02",
      "collectedAt": "2026-12-02T23:28:22+09:00"
    },
    {
      "title": "[1202마감체크] 코스피, 외국인 매수에 상승…14거래일 만에 5300선 회복",
      "press": "인포스탁데일리",
      "url": "https://news.google.com/rss/articles/CBMidkFVX3lxTE1OT2VUZHU5ZnJxN0xQWm5XT2poWVBBbkFjdW10S24zYzJRcVJ1RjJlYlFxcElpOXB2MnQ4Yk1iWko1Rm8xNndEZG05NkhFX1hBUEh2dmV2WE9sY0FFY202VlFDenNtX1lCWGtscXItZDhJbEoxWmc?oc=5",
      "publishedAt": "2026-12-02",
      "collectedAt": "2026-12-02T23:28:22+09:00"
    },
    {
      "title": "[마감시황] 코스피 1.22% 오른 5348.86 마감…외국인 8055억원 순매수에 5거래일 연속 상승",
      "press": "폴리뉴스 Polinews",
      "url": "https://news.google.com/rss/articles/CBMibkFVX3lxTFBIVGpGb2VOUEpwMXZmMGhGLUlmZ0UtQk9XZGpkdktIMG1GTi1NeV95Z1A1Qm5HdUxKRTlDTmw1RWllMkNtSHdXNWJfVFVvSjVzT20zSTFIRGVCY29OSXI4U2x1ZVZXOGhwbnVUVVJB?oc=5",
      "publishedAt": "2026-12-02",
      "collectedAt": "2026-12-02T23:28:22+09:00"
    },
    {
      "title": "[마감시황] 코스피, 외국인 매수에 5거래일 연속 상승...5300선 유지",
      "press": "한양경제",
      "url": "https://news.google.com/rss/articles/CBMickFVX3lxTFBiUmVQYjNUVU9PbHRRaWE1STdTb3VCTjZWeDRGekVoY1FZNEdKYnIwaG4yZV9qS2V1VnhaVVhkamRGZVNFUWJYREV1R1NtR1ZfdHhSZm9rb3NXY0xoS3Z0S0JSR0RmYmhwajlKY2FkUVRGQQ?oc=5",
      "publishedAt": "2026-12-02",
      "collectedAt": "2026-12-02T23:28:22+09:00"
    },
    {
      "title": "[마감시황] 코스피 5거래일 연속 상승... 5300선 회복",
      "press": "시장경제신문",
      "url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE0xVXlxeS1BRnlTZUZWZlZxN05rQUQweGVrMHFoY3FGQ05teDIwN0ZRV3phY1YzbnpkV1ZaSHZfamUyUzdYZXFuT0MyZTJudklFMnk0MmpBN01Udnk5N3BJejYwRmdzOVhhbkowTWlobFQ?oc=5",
      "publishedAt": "2026-12-02",
      "collectedAt": "2026-12-02T23:28:22+09:00"
    },
    {
      "title": "원·달러 환율 1326.2원 보합 마감…원·엔 환율 19년 만에 최저",
      "press": "산경투데이",
      "url": "https://news.google.com/rss/articles/CBMidEFVX3lxTFA3ZWpaZzVObmxJeXoyYnlCcDUzeU1OUXNXRUxkOURpZUpyWTlYYWVKN1pYZjZhR09JMFk5UmVGdHJJeS01cWF5dWtQWVFadW94OUxvMFQxblF4d1VBMjMxd3N2TmJkUjI2dzBqbkc5NWVCbkg40gF0QVVfeXFMUDdlalpnNU5ubEl5ejJieUJwNTN5TU5Rc1dFTGQ5RGllSnJZOVhhZUo3WlhmNmFHT0kwWTlSZUZ0ckl5LTVxYXl1a1BZUVp1b3g5TG8wVDFuUXh3VUEyMzF3c3ZOYmRSMjZ3MGpuRzk1ZUJuSDg?oc=5",
      "publishedAt": "2026-12-02",
      "collectedAt": "2026-12-02T23:28:22+09:00"
    },
    {
      "title": "배당·성과급·법인세 줄줄이…환율 더 떨어지나",
      "press": "머니투데이",
      "url": "https://news.google.com/rss/articles/CBMia0FVX3lxTFB4WkdHMzlvbkU3RmcybkpyNF9qaWUyWWpiWkdZTV85aUtUNXNkcG10eDFrSnhacER2d2xXR0taQkRRdHhKT21TenVqbEc2bldWNmNKOV9uVUZ6ckg4VEdRNDBjT0ZEZTVPeWZR0gFwQVVfeXFMT2MxWExCaGRhWDFIb3M2QnVjZ3JrTUQ3OXBISHAwNFF1SUJHS01fZU9sQm1wbENkdFhaa1FIb0tCcXVISkNUOUlKU19nb0hhYXY4WHBTcTcwY2tjVnNlTEJuS2pFeFJmUHJLNWExYlplaw?oc=5",
      "publishedAt": "2026-12-02",
      "collectedAt": "2026-12-02T23:28:22+09:00"
    },
    {
      "title": "Salesforce (CRM) Stock: What Wall Street Expects from Earnings Wednesday",
      "press": "Blockonomi",
      "url": "https://news.google.com/rss/articles/CBMimAFBVV95cUxObGRfOFBYM0g5MElfblhpNng1REdtT3pfYXlma3FkVzhURnhyS3AxSTcyQ1ZzZndOMC1VM0FWWnE3eE5Va215S1VhWDRIVTYxTmVEN1lpekJKcFNxOFdCcWN6d1pRekVxajJBbHZvOUdGV3pWckhnbTY5UkxVa2l1VU1ON0hmRzQ4VnpXWC1xbzNpbk55TDhqVQ?oc=5",
      "publishedAt": "2026-12-02",
      "collectedAt": "2026-12-02T23:28:22+09:00"
    },
    {
      "title": "Wall Street extends gains as AI stocks continue recovery",
      "press": "سانا",
      "url": "https://news.google.com/rss/articles/CBMiTEFVX3lxTFBTSDcxT3FHaEFnUDdVOVZQQnVUaHREaElTN2YyZEpQUEpQTEdDenBSbm5iVGJjeVRMSWcwMzZ1QTVrTzIzbnhpQ2VlYV8?oc=5",
      "publishedAt": "2026-12-02",
      "collectedAt": "2026-12-02T23:28:22+09:00"
    },
    {
      "title": "Wall St ends higher as bruised AI trade steadies",
      "press": "Reuters",
      "url": "https://news.google.com/rss/articles/CBMilgFBVV95cUxON1NSa1RqZS13R240YVRnWWlXQzVtdDVnVmh0dU5IZ3hfWnpNdk1WdThCU0Y5U0JaY3JxS0xLdl9ZX09oY0tqY0dhb0oxNURPd3B5S2N2c3F0bHg4dWVIZTFUZ29ZRVhQb3I2cXVfMXhSTHNPbWFSZXpqRjRuRXNHWm9TaFZiUnh2UjliS3NKSFVlRW04Umc?oc=5",
      "publishedAt": "2026-12-01",
      "collectedAt": "2026-12-02T23:28:22+09:00"
    }
  ]
};
