// 시황 현황판 숫자 파일 (GitHub Actions가 5분마다 자동 생성)
// - 시세: CNBC 시세 데이터(지연 시세일 수 있음), 뉴스: Google 뉴스 RSS
// - 가져오지 못한 지표는 이전 값을 그대로 두며, 그 값의 asOf·collectedAt이 함께 남는다.
window.MARKET_DATA = {
  "generatedAt": "2026-12-03T07:33:19+09:00",
  "metrics": [
    {
      "id": "kospi",
      "group": "주식",
      "name": "코스피",
      "unit": "pt",
      "value": 5348.86,
      "change": "확인 필요",
      "changePct": "확인 필요",
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-02 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "collectedAt": "2026-12-03T07:33:19+09:00",
      "note": ""
    },
    {
      "id": "kosdaq",
      "group": "주식",
      "name": "코스닥",
      "unit": "pt",
      "value": 732.2,
      "change": "확인 필요",
      "changePct": "확인 필요",
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-02 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "collectedAt": "2026-12-03T07:33:19+09:00",
      "note": ""
    },
    {
      "id": "sp500",
      "group": "주식",
      "name": "S&P 500",
      "unit": "pt",
      "value": 7401.26,
      "change": -2.94,
      "changePct": -0.04,
      "open": 7390.68,
      "high": 7427.36,
      "low": 7381.75,
      "asOf": "2026-12-02 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "collectedAt": "2026-12-03T07:33:19+09:00",
      "note": ""
    },
    {
      "id": "nasdaq",
      "group": "주식",
      "name": "나스닥 종합",
      "unit": "pt",
      "value": 24689.01,
      "change": -111.03,
      "changePct": -0.45,
      "open": 24681.47,
      "high": 24782.67,
      "low": 24551.68,
      "asOf": "2026-12-02 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "collectedAt": "2026-12-03T07:33:19+09:00",
      "note": ""
    },
    {
      "id": "dow",
      "group": "주식",
      "name": "다우 존스",
      "unit": "pt",
      "value": 51257.32,
      "change": 321.99,
      "changePct": 0.63,
      "open": 50952.09,
      "high": 51429.33,
      "low": 50952.09,
      "asOf": "2026-12-02 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "collectedAt": "2026-12-03T07:33:19+09:00",
      "note": ""
    },
    {
      "id": "ndx",
      "group": "주식",
      "name": "나스닥 100",
      "unit": "pt",
      "value": 27367.56,
      "change": -156.21,
      "changePct": -0.57,
      "open": 27374.31,
      "high": 27511.24,
      "low": 27202.12,
      "asOf": "2026-12-02 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "collectedAt": "2026-12-03T07:33:19+09:00",
      "note": ""
    },
    {
      "id": "usdkrw",
      "group": "환율",
      "name": "원/달러 (USD)",
      "unit": "원",
      "value": 1327.27,
      "change": 2.01,
      "changePct": 0.15,
      "open": 1326.69,
      "high": 1327.27,
      "low": 1326.39,
      "asOf": "2026-12-02 17:32 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "collectedAt": "2026-12-03T07:33:19+09:00",
      "note": ""
    },
    {
      "id": "jpykrw",
      "group": "환율",
      "name": "원/엔 (100엔)",
      "unit": "원",
      "value": 825.26,
      "change": 1.3,
      "changePct": 0.16,
      "open": 824.85,
      "high": 825.31,
      "low": 824.53,
      "asOf": "2026-12-02 17:32 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "collectedAt": "2026-12-03T07:33:19+09:00",
      "note": ""
    },
    {
      "id": "eurkrw",
      "group": "환율",
      "name": "원/유로 (EUR)",
      "unit": "원",
      "value": 1438.89,
      "change": 2.71,
      "changePct": 0.19,
      "open": 1436.05,
      "high": 1439.03,
      "low": 1437.21,
      "asOf": "2026-12-02 17:33 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "collectedAt": "2026-12-03T07:33:19+09:00",
      "note": ""
    },
    {
      "id": "us10y",
      "group": "채권금리",
      "name": "미국 국채 10년",
      "unit": "%",
      "value": 5.068,
      "change": 0.014,
      "changePct": "확인 필요",
      "open": 5.066,
      "high": 5.091,
      "low": 5.04,
      "asOf": "2026-12-02 17:05 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "collectedAt": "2026-12-03T07:33:19+09:00",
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
      "collectedAt": "2026-12-03T07:33:19+09:00",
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
      "collectedAt": "2026-12-03T07:33:19+09:00",
      "note": "자동 수집 출처 준비 중"
    },
    {
      "id": "gold",
      "group": "원자재",
      "name": "금",
      "unit": "달러/oz",
      "value": 3686.1,
      "change": 58.4,
      "changePct": 1.61,
      "open": 3633,
      "high": 3706,
      "low": 3594.8,
      "asOf": "2026-12-02 16:59 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "collectedAt": "2026-12-03T07:33:19+09:00",
      "note": ""
    },
    {
      "id": "wti",
      "group": "원자재",
      "name": "WTI 유가",
      "unit": "달러/배럴",
      "value": 87.44,
      "change": 1.03,
      "changePct": 1.19,
      "open": 86.35,
      "high": 88.09,
      "low": 86.03,
      "asOf": "2026-12-02 16:59 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "collectedAt": "2026-12-03T07:33:19+09:00",
      "note": ""
    },
    {
      "id": "btc",
      "group": "암호화폐",
      "name": "비트코인",
      "unit": "달러",
      "value": 59265.75,
      "change": -1140.25,
      "changePct": -1.89,
      "open": 60413.4,
      "high": 60640.64,
      "low": 58904.64,
      "asOf": "2026-12-02 17:33 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "collectedAt": "2026-12-03T07:33:19+09:00",
      "note": ""
    },
    {
      "id": "eth",
      "group": "암호화폐",
      "name": "이더리움",
      "unit": "달러",
      "value": 1660.25,
      "change": -23.89,
      "changePct": -1.42,
      "open": 1683.92,
      "high": 1696.2,
      "low": 1649.08,
      "asOf": "2026-12-02 17:33 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "collectedAt": "2026-12-03T07:33:19+09:00",
      "note": ""
    },
    {
      "id": "us-aapl",
      "group": "미국 시총 TOP 10",
      "name": "1. 애플 · AAPL",
      "unit": "달러",
      "value": 350.95,
      "change": -0.24,
      "changePct": -0.07,
      "open": 352.07,
      "high": 352.31,
      "low": 349.46,
      "asOf": "2026-12-02 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "collectedAt": "2026-12-03T07:33:19+09:00",
      "note": "",
      "marketCap": "5.10조 달러"
    },
    {
      "id": "us-nvda",
      "group": "미국 시총 TOP 10",
      "name": "2. 엔비디아 · NVDA",
      "unit": "달러",
      "value": 151.72,
      "change": -4.7,
      "changePct": -3,
      "open": 153.1,
      "high": 153.43,
      "low": 149.22,
      "asOf": "2026-12-02 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "collectedAt": "2026-12-03T07:33:19+09:00",
      "note": "",
      "marketCap": "3.66조 달러"
    },
    {
      "id": "us-msft",
      "group": "미국 시총 TOP 10",
      "name": "3. 마이크로소프트 · MSFT",
      "unit": "달러",
      "value": 476.54,
      "change": 1.08,
      "changePct": 0.23,
      "open": 475.95,
      "high": 478.22,
      "low": 468.07,
      "asOf": "2026-12-02 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "collectedAt": "2026-12-03T07:33:19+09:00",
      "note": "",
      "marketCap": "3.54조 달러"
    },
    {
      "id": "us-googl",
      "group": "미국 시총 TOP 10",
      "name": "4. 알파벳 · GOOGL",
      "unit": "달러",
      "value": 291.63,
      "change": -8.35,
      "changePct": -2.78,
      "open": 298.42,
      "high": 299.94,
      "low": 290.8,
      "asOf": "2026-12-02 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "collectedAt": "2026-12-03T07:33:19+09:00",
      "note": "",
      "marketCap": "3.50조 달러"
    },
    {
      "id": "us-amzn",
      "group": "미국 시총 TOP 10",
      "name": "5. 아마존 · AMZN",
      "unit": "달러",
      "value": 262.47,
      "change": -0.01,
      "changePct": 0,
      "open": 264.95,
      "high": 267,
      "low": 260.89,
      "asOf": "2026-12-02 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "collectedAt": "2026-12-03T07:33:19+09:00",
      "note": "",
      "marketCap": "2.84조 달러"
    },
    {
      "id": "us-meta",
      "group": "미국 시총 TOP 10",
      "name": "6. 메타 · META",
      "unit": "달러",
      "value": 646.3,
      "change": -1.67,
      "changePct": -0.26,
      "open": 651.24,
      "high": 655.75,
      "low": 637.71,
      "asOf": "2026-12-02 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "collectedAt": "2026-12-03T07:33:19+09:00",
      "note": "",
      "marketCap": "1.68조 달러"
    },
    {
      "id": "us-tsla",
      "group": "미국 시총 TOP 10",
      "name": "7. 테슬라 · TSLA",
      "unit": "달러",
      "value": 424.59,
      "change": 0.13,
      "changePct": 0.03,
      "open": 419.93,
      "high": 427.86,
      "low": 415.43,
      "asOf": "2026-12-02 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "collectedAt": "2026-12-03T07:33:19+09:00",
      "note": "",
      "marketCap": "1.68조 달러"
    },
    {
      "id": "us-avgo",
      "group": "미국 시총 TOP 10",
      "name": "8. 브로드컴 · AVGO",
      "unit": "달러",
      "value": 340.36,
      "change": -1.5,
      "changePct": -0.44,
      "open": 340.04,
      "high": 343.88,
      "low": 334.93,
      "asOf": "2026-12-02 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "collectedAt": "2026-12-03T07:33:19+09:00",
      "note": "",
      "marketCap": "1.63조 달러"
    },
    {
      "id": "us-lly",
      "group": "미국 시총 TOP 10",
      "name": "9. 일라이 릴리 · LLY",
      "unit": "달러",
      "value": 1410.55,
      "change": 33.61,
      "changePct": 2.44,
      "open": 1390.8,
      "high": 1423.5,
      "low": 1390.55,
      "asOf": "2026-12-02 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "collectedAt": "2026-12-03T07:33:19+09:00",
      "note": "",
      "marketCap": "1.33조 달러"
    },
    {
      "id": "us-brkb",
      "group": "미국 시총 TOP 10",
      "name": "10. 버크셔 해서웨이 · BRK.B",
      "unit": "달러",
      "value": 575.96,
      "change": 2.24,
      "changePct": 0.39,
      "open": 569.74,
      "high": 578.52,
      "low": 567.13,
      "asOf": "2026-12-02 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "collectedAt": "2026-12-03T07:33:19+09:00",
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
      "collectedAt": "2026-12-03T07:33:19+09:00",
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
      "collectedAt": "2026-12-03T07:33:19+09:00",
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
      "collectedAt": "2026-12-03T07:33:19+09:00",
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
      "collectedAt": "2026-12-03T07:33:19+09:00",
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
      "collectedAt": "2026-12-03T07:33:19+09:00",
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
      "collectedAt": "2026-12-03T07:33:19+09:00",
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
      "collectedAt": "2026-12-03T07:33:19+09:00",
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
      "collectedAt": "2026-12-03T07:33:19+09:00",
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
      "collectedAt": "2026-12-03T07:33:19+09:00",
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
      "collectedAt": "2026-12-03T07:33:19+09:00",
      "note": "",
      "marketCap": "51조 5,327억원"
    }
  ],
  "news": [
    {
      "title": "뉴욕증시, AI주 약세 속 혼조 마감…엔비디아 3%↓",
      "press": "더팩트",
      "url": "https://news.google.com/rss/articles/CBMiV0FVX3lxTFB2WDRsQkpIZ0Q3UW1MbmxBQ0Q3WWFDTDVITnZYbk5jSTB4UlhfakJIWldieEMyMWJPUkVtS3VGc2IzX0ViVHAyYWxzRjJGUHlKdjFESXBZZ9IBUkFVX3lxTE1nUGJ4QnY2RkFMODNhc3plX3pVYjhEOE5hdmFrZVViRzdTX3FzZy1jRkxta1lUOU9IQ01yTDFoeHJzemNaT2VrUXRGRkVSSEJGRHc?oc=5",
      "publishedAt": "2026-12-03",
      "collectedAt": "2026-12-03T07:33:19+09:00"
    },
    {
      "title": "램리서치, 뉴욕 증시서 3.67% 하락 마감",
      "press": "شبكة تواصل الإخبارية",
      "url": "https://news.google.com/rss/articles/CBMiU0FVX3lxTE1adWpkZXdzT3JKQ2lvRUhDMERYZjRIVzctcm9scWxTaEJ4WmNaRlQyV0o3ZXRYdFNybmZMVndKdjVIRENBZS0zc2FGVVo2dTY0NHRn?oc=5",
      "publishedAt": "2026-12-03",
      "collectedAt": "2026-12-03T07:33:19+09:00"
    },
    {
      "title": "뉴욕증시, 반도체 약세에 혼조 마감…다우 7거래일째 상승",
      "press": "증권일보",
      "url": "https://news.google.com/rss/articles/CBMiYEFVX3lxTFB1Y1cwYVNYdlpsaGxSVU50T05LMkJhZ1VMMVJrVUlxYkpYVkZSV1hzeDB5UUtMblU4ZTZMNlhrdUwyTjFLcnJ2c19nNzZGUFV2TFlEUkI2ajUzXzR0WnVIVw?oc=5",
      "publishedAt": "2026-12-03",
      "collectedAt": "2026-12-03T07:33:19+09:00"
    },
    {
      "title": "모놀리식 파워 시스템즈 뉴욕 증시서 3.83% 하락 마감",
      "press": "شبكة تواصل الإخبارية",
      "url": "https://news.google.com/rss/articles/CBMiU0FVX3lxTE5veS1OeTdGU29QYnB2RExoNGpYTmpqRF90R1JfM3VsbGpXVVBBRzBVN1RNbFQycFphcDFybGN6TnVKYmZkUExkdnpINzZqbGVzOVRJ?oc=5",
      "publishedAt": "2026-12-03",
      "collectedAt": "2026-12-03T07:33:19+09:00"
    },
    {
      "title": "[뉴욕증시 마감] AI주 약세 속 혼조세…다우 7거래일 연속 상승",
      "press": "아주경제",
      "url": "https://news.google.com/rss/articles/CBMiWkFVX3lxTE84YWtSS3gtZHNxNEV5cDBrZ09ScWRGa3J3TzRsMlBVWHFVWjFGY2g2WU0tMGROajVPWDFCNVprTkM4NkxveUpNX3A0aHpBTEF1VzdVNHAtdkZvZ9IBWEFVX3lxTE1WR3VqaWtqTTVKclJuYVJ2STRVVG04bjk5Ylh5VEpaTTV2b0l1LVRCdE9Vb25xWlduSXVydDBvVEZDTzdGc0dnNHEtZHd5azhia1NMZFEyU0s?oc=5",
      "publishedAt": "2026-12-03",
      "collectedAt": "2026-12-03T07:33:19+09:00"
    },
    {
      "title": "모놀리식 파워 시스템즈 뉴욕 증시서 3.83% 하락 마감 : 기업주식정보",
      "press": "재경일보",
      "url": "https://news.google.com/rss/articles/CBMiS0FVX3lxTE9TeG9KM0xidEE4ZFhZQURadE9TdDU0QXhYeklBU3BXakhQTnFWQk51eWtZZV95NjlNUmtlWHF6bUtBa2JjSXJiclplUQ?oc=5",
      "publishedAt": "2026-12-03",
      "collectedAt": "2026-12-03T07:33:19+09:00"
    },
    {
      "title": "뉴욕증시 혼조 마감…다우 7일째 상승, AI주 약세에 나스닥 하락",
      "press": "스페셜타임스",
      "url": "https://news.google.com/rss/articles/CBMic0FVX3lxTE1UT1R0SzhwbFQ0U3pGNlBVYnVnbU9hNXNsTGhFcXgydnJmT3JJSzRudzdBeGFhcDU3YmdZYlo4d1dCWFhqUXg4SG9Eczhzam1FYWZoZDJ2anRBQ0E0NkVWRDZFVUNCZnR2YlVqWTVlcXowS28?oc=5",
      "publishedAt": "2026-12-03",
      "collectedAt": "2026-12-03T07:33:19+09:00"
    },
    {
      "title": "버텍스 파마슈티컬스 뉴욕 증시서 3.88% 상승 마감",
      "press": "شبكة تواصل الإخبارية",
      "url": "https://news.google.com/rss/articles/CBMiU0FVX3lxTE9hWnlUdWJiVGFDX01EV2tKUklEakhOU2dDY0FFTUhqODAySHdOMnl2azNPdUFMMGVGdmxhVUtzcXIzWUVta3cwdmhEM2pqLWUyODlZ?oc=5",
      "publishedAt": "2026-12-03",
      "collectedAt": "2026-12-03T07:33:19+09:00"
    },
    {
      "title": "[외환-마감] 강달러 상쇄하는 네고·외인 주식 매수…1,320원대 유지 |",
      "press": "연합인포맥스",
      "url": "https://news.google.com/rss/articles/CBMidEFVX3lxTE1NYVozazhCT3YyRDFIaGZQMkdWbmVCT2F5VE1PeHFRN0NETy14UkxXUFRuYXBxMXJuZUNGeklsaVpaa3lreHhZODJrZDhHU0hCNUE5LTk3UzN4VmE1ZFZqM1IwcXE3WWZLTnUyZ3l2OFVJNURx?oc=5",
      "publishedAt": "2026-12-02",
      "collectedAt": "2026-12-03T07:33:19+09:00"
    },
    {
      "title": "[KDF 시황] 코스피 1.22% 상승 마감… 5거래일 연속 올라 5300선 회복",
      "press": "한국면세뉴스",
      "url": "https://news.google.com/rss/articles/CBMiakFVX3lxTE5LX3VTNEhySW9yaVRHalVsR2FqUFZXaG1nLWdYeXhDSThfRllQX09IZko4UTczV3o5MVQ0bWNOcWNsajBCWS1ycHhqdzV0WDlGMENxVkFlRzhzeXVROFBtbTA0d3ljMDVaTUE?oc=5",
      "publishedAt": "2026-12-02",
      "collectedAt": "2026-12-03T07:33:19+09:00"
    },
    {
      "title": "[마감시황] 12/02 AI 투심·전력설비 강세에 코스피 +1.22%",
      "press": "네이버 프리미엄콘텐츠",
      "url": "https://news.google.com/rss/articles/CBMikAFBVV95cUxNckt3bFNLOEhQa2hVbWVDRm0yN2syNWNoNndOdzRoWFhUQVRmUWlmRVVqVW1QTFdnUkUzR1dvdF9zS3FpUTlIaGNzM1drYlUyVGJHUWZtc1RsTk1RZ2xHNkZNN3Fldi1aNF9qMU9ZZXV1X1VFV1Nrcnlsb2J6X3pwRDJFSWdSMFNsZVc2Q3JQWEc?oc=5",
      "publishedAt": "2026-12-02",
      "collectedAt": "2026-12-03T07:33:19+09:00"
    },
    {
      "title": "[마감시황] 코스피, 외국인 매수에 5거래일 연속 상승…5340선 회복",
      "press": "뉴스핌",
      "url": "https://news.google.com/rss/articles/CBMiXEFVX3lxTFB6ckZLRVE0OUphTVphUF9XUFV0LWRyejF4T0tydEdCd1FiQ1JZT3FaQWZMaVNKZlMwLUI1THdRel8zcGRhZnp5ZUI0LW9ld0RnZmwwMDVPVk55ZHha?oc=5",
      "publishedAt": "2026-12-02",
      "collectedAt": "2026-12-03T07:33:19+09:00"
    },
    {
      "title": "Salesforce (CRM) Stock: What Wall Street Expects from Earnings Wednesday",
      "press": "Blockonomi",
      "url": "https://news.google.com/rss/articles/CBMimAFBVV95cUxObGRfOFBYM0g5MElfblhpNng1REdtT3pfYXlma3FkVzhURnhyS3AxSTcyQ1ZzZndOMC1VM0FWWnE3eE5Va215S1VhWDRIVTYxTmVEN1lpekJKcFNxOFdCcWN6d1pRekVxajJBbHZvOUdGV3pWckhnbTY5UkxVa2l1VU1ON0hmRzQ4VnpXWC1xbzNpbk55TDhqVQ?oc=5",
      "publishedAt": "2026-12-02",
      "collectedAt": "2026-12-03T07:33:19+09:00"
    },
    {
      "title": "Nvidia and other AI stocks recover more of their losses as Wall Street's winning streak hits 3 days",
      "press": "AP News",
      "url": "https://news.google.com/rss/articles/CBMikwFBVV95cUxOVkxoYnVCckxrU25XWW1GUnFTZC1ER1ZhY3M5OEVrX1FwRmJfRXN6Ql9fdktwdk1kZzcwZ011YXZfckFUaDk5eElPUGNFRmI3bC0tVjdNejdadl8xc1ZYeWpTTjgyUkx4RDF3aEs3N2RlcGxrMG1KUlBrOU5wZ042SnRQaXV0dUhyejFaY3ZGOFozUEU?oc=5",
      "publishedAt": "2026-12-02",
      "collectedAt": "2026-12-03T07:33:19+09:00"
    },
    {
      "title": "Wall St ends higher as bruised AI trade steadies",
      "press": "Yahoo Finance",
      "url": "https://news.google.com/rss/articles/CBMikgFBVV95cUxQQy1HNEt6VVlpNVMtZ3J0TnItWV9NMngzVzhBUkQ0cktmMWNfSnZZVDRoRjdoQ2ZLTW94djdvd1ZxNzVsbWZ5ZDk5VzVOd2pGaVJHbXBkXzdxaU9fcG1IR1A0N0Z2MDdaeTZ0Nk1fQWtkaEtoLXFhMFJHLTRBNzNZVUtmcmJjeVhLWG15ejBzN3Iwdw?oc=5",
      "publishedAt": "2026-12-02",
      "collectedAt": "2026-12-03T07:33:19+09:00"
    }
  ]
};
