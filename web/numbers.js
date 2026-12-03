// 시황 현황판 숫자 파일 (GitHub Actions가 5분마다 자동 생성)
// - 시세: CNBC 시세 데이터(지연 시세일 수 있음), 뉴스: Google 뉴스 RSS
// - 가져오지 못한 지표는 이전 값을 그대로 두며, 그 값의 asOf·collectedAt이 함께 남는다.
window.MARKET_DATA = {
  "generatedAt": "2026-12-03T12:16:10+09:00",
  "metrics": [
    {
      "id": "kospi",
      "group": "주식",
      "name": "코스피",
      "unit": "pt",
      "value": 5477.15,
      "change": 128.29,
      "changePct": 2.4,
      "open": 5355.54,
      "high": 5497.88,
      "low": 5351.82,
      "asOf": "2026-12-03 11:56 장중 (한국 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "collectedAt": "2026-12-03T12:16:10+09:00",
      "note": ""
    },
    {
      "id": "kosdaq",
      "group": "주식",
      "name": "코스닥",
      "unit": "pt",
      "value": 748.6,
      "change": 16.4,
      "changePct": 2.24,
      "open": 735.07,
      "high": 750.82,
      "low": 734.28,
      "asOf": "2026-12-03 11:56 장중 (한국 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "collectedAt": "2026-12-03T12:16:10+09:00",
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
      "collectedAt": "2026-12-03T12:16:10+09:00",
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
      "collectedAt": "2026-12-03T12:16:10+09:00",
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
      "collectedAt": "2026-12-03T12:16:10+09:00",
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
      "collectedAt": "2026-12-03T12:16:10+09:00",
      "note": ""
    },
    {
      "id": "usdkrw",
      "group": "환율",
      "name": "원/달러 (USD)",
      "unit": "원",
      "value": 1319.09,
      "change": -6.17,
      "changePct": -0.47,
      "open": 1326.69,
      "high": 1327.42,
      "low": 1317.52,
      "asOf": "2026-12-02 22:16 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "collectedAt": "2026-12-03T12:16:10+09:00",
      "note": ""
    },
    {
      "id": "jpykrw",
      "group": "환율",
      "name": "원/엔 (100엔)",
      "unit": "원",
      "value": 820.28,
      "change": -3.68,
      "changePct": -0.45,
      "open": 824.85,
      "high": 825.86,
      "low": 819.46,
      "asOf": "2026-12-02 22:16 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "collectedAt": "2026-12-03T12:16:10+09:00",
      "note": ""
    },
    {
      "id": "eurkrw",
      "group": "환율",
      "name": "원/유로 (EUR)",
      "unit": "원",
      "value": 1427.91,
      "change": -8.27,
      "changePct": -0.58,
      "open": 1436.05,
      "high": 1439.03,
      "low": 1426.87,
      "asOf": "2026-12-02 22:16 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "collectedAt": "2026-12-03T12:16:10+09:00",
      "note": ""
    },
    {
      "id": "us10y",
      "group": "채권금리",
      "name": "미국 국채 10년",
      "unit": "%",
      "value": 5.078,
      "change": 0.002,
      "changePct": "확인 필요",
      "open": 5.048,
      "high": 5.08,
      "low": 5.046,
      "asOf": "2026-12-02 22:13 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "collectedAt": "2026-12-03T12:16:10+09:00",
      "note": "금리는 등락률 미사용"
    },
    {
      "id": "kr3y",
      "group": "채권금리",
      "name": "한국 국고채 3년",
      "unit": "%",
      "value": 3.773,
      "change": 0.04,
      "changePct": "확인 필요",
      "open": 3.746,
      "high": 3.773,
      "low": 3.737,
      "asOf": "2026-12-03 11:57 시세 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "collectedAt": "2026-12-03T12:16:10+09:00",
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
      "collectedAt": "2026-12-03T12:16:10+09:00",
      "note": "자동 수집 출처 준비 중"
    },
    {
      "id": "gold",
      "group": "원자재",
      "name": "금",
      "unit": "달러/oz",
      "value": 3692.4,
      "change": 12.9,
      "changePct": 0.35,
      "open": 3687.1,
      "high": 3704.5,
      "low": 3662.9,
      "asOf": "2026-12-02 22:06 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "collectedAt": "2026-12-03T12:16:10+09:00",
      "note": ""
    },
    {
      "id": "wti",
      "group": "원자재",
      "name": "WTI 유가",
      "unit": "달러/배럴",
      "value": 86.85,
      "change": -0.14,
      "changePct": -0.16,
      "open": 87.44,
      "high": 87.54,
      "low": 86.74,
      "asOf": "2026-12-02 22:05 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "collectedAt": "2026-12-03T12:16:10+09:00",
      "note": ""
    },
    {
      "id": "btc",
      "group": "암호화폐",
      "name": "비트코인",
      "unit": "달러",
      "value": 59345.75,
      "change": -1060.25,
      "changePct": -1.76,
      "open": 60413.4,
      "high": 60640.64,
      "low": 58733.25,
      "asOf": "2026-12-02 22:16 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "collectedAt": "2026-12-03T12:16:10+09:00",
      "note": ""
    },
    {
      "id": "eth",
      "group": "암호화폐",
      "name": "이더리움",
      "unit": "달러",
      "value": 1660.62,
      "change": -23.52,
      "changePct": -1.4,
      "open": 1683.92,
      "high": 1696.2,
      "low": 1637.53,
      "asOf": "2026-12-02 22:16 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "collectedAt": "2026-12-03T12:16:10+09:00",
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
      "collectedAt": "2026-12-03T12:16:10+09:00",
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
      "collectedAt": "2026-12-03T12:16:10+09:00",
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
      "collectedAt": "2026-12-03T12:16:10+09:00",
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
      "collectedAt": "2026-12-03T12:16:10+09:00",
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
      "collectedAt": "2026-12-03T12:16:10+09:00",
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
      "collectedAt": "2026-12-03T12:16:10+09:00",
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
      "collectedAt": "2026-12-03T12:16:10+09:00",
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
      "collectedAt": "2026-12-03T12:16:10+09:00",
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
      "collectedAt": "2026-12-03T12:16:10+09:00",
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
      "collectedAt": "2026-12-03T12:16:10+09:00",
      "note": "",
      "marketCap": "1.24조 달러"
    },
    {
      "id": "kr-005930",
      "group": "한국 시총 TOP 10",
      "name": "1. 삼성전자",
      "unit": "원",
      "value": 200500,
      "change": 5000,
      "changePct": 2.56,
      "open": 193100,
      "high": 201000,
      "low": 192500,
      "decimals": 0,
      "asOf": "2026-12-03 12:16 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "collectedAt": "2026-12-03T12:16:10+09:00",
      "note": "",
      "marketCap": "1,172조 1,789억원"
    },
    {
      "id": "kr-000660",
      "group": "한국 시총 TOP 10",
      "name": "2. SK하이닉스",
      "unit": "원",
      "value": 1327500,
      "change": 36500,
      "changePct": 2.83,
      "open": 1276000,
      "high": 1333000,
      "low": 1272000,
      "decimals": 0,
      "asOf": "2026-12-03 12:16 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "collectedAt": "2026-12-03T12:16:10+09:00",
      "note": "",
      "marketCap": "938조 2,758억원"
    },
    {
      "id": "kr-402340",
      "group": "한국 시총 TOP 10",
      "name": "3. SK스퀘어",
      "unit": "원",
      "value": 859000,
      "change": 23000,
      "changePct": 2.75,
      "open": 826000,
      "high": 861000,
      "low": 819000,
      "decimals": 0,
      "asOf": "2026-12-03 12:15 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "collectedAt": "2026-12-03T12:16:10+09:00",
      "note": "",
      "marketCap": "113조 3,227억원"
    },
    {
      "id": "kr-009150",
      "group": "한국 시총 TOP 10",
      "name": "4. 삼성전기",
      "unit": "원",
      "value": 1067000,
      "change": 72000,
      "changePct": 7.24,
      "open": 985000,
      "high": 1068000,
      "low": 973000,
      "decimals": 0,
      "asOf": "2026-12-03 12:15 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "collectedAt": "2026-12-03T12:16:10+09:00",
      "note": "",
      "marketCap": "79조 6,982억원"
    },
    {
      "id": "kr-373220",
      "group": "한국 시총 TOP 10",
      "name": "5. LG에너지솔루션",
      "unit": "원",
      "value": 325000,
      "change": 5500,
      "changePct": 1.72,
      "open": 319500,
      "high": 328500,
      "low": 319000,
      "decimals": 0,
      "asOf": "2026-12-03 12:16 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "collectedAt": "2026-12-03T12:16:10+09:00",
      "note": "",
      "marketCap": "76조 500억원"
    },
    {
      "id": "kr-207940",
      "group": "한국 시총 TOP 10",
      "name": "6. 삼성바이오로직스",
      "unit": "원",
      "value": 1304000,
      "change": -1000,
      "changePct": -0.08,
      "open": 1317000,
      "high": 1328000,
      "low": 1291000,
      "decimals": 0,
      "asOf": "2026-12-03 12:15 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "collectedAt": "2026-12-03T12:16:10+09:00",
      "note": "",
      "marketCap": "63조 3,235억원"
    },
    {
      "id": "kr-005380",
      "group": "한국 시총 TOP 10",
      "name": "7. 현대차",
      "unit": "원",
      "value": 281000,
      "change": 7500,
      "changePct": 2.74,
      "open": 272000,
      "high": 282000,
      "low": 271000,
      "decimals": 0,
      "asOf": "2026-12-03 12:16 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "collectedAt": "2026-12-03T12:16:10+09:00",
      "note": "",
      "marketCap": "57조 1,741억원"
    },
    {
      "id": "kr-032830",
      "group": "한국 시총 TOP 10",
      "name": "8. 삼성생명",
      "unit": "원",
      "value": 284000,
      "change": 4000,
      "changePct": 1.43,
      "open": 278500,
      "high": 284500,
      "low": 276000,
      "decimals": 0,
      "asOf": "2026-12-03 12:15 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "collectedAt": "2026-12-03T12:16:10+09:00",
      "note": "",
      "marketCap": "56조 8,000억원"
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
      "asOf": "2026-12-03 12:15 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "collectedAt": "2026-12-03T12:16:10+09:00",
      "note": "",
      "marketCap": "53조 1,677억원"
    },
    {
      "id": "kr-068270",
      "group": "한국 시총 TOP 10",
      "name": "10. 셀트리온",
      "unit": "원",
      "value": 216000,
      "change": -6500,
      "changePct": -2.92,
      "open": 226000,
      "high": 227500,
      "low": 215500,
      "decimals": 0,
      "asOf": "2026-12-03 12:16 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/068270"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/068270"
      },
      "collectedAt": "2026-12-03T12:16:10+09:00",
      "note": "",
      "marketCap": "50조 1,399억원"
    }
  ],
  "news": [
    {
      "title": "[뉴욕 증시] 다우 7거래일째 오름세...S&P500·나스닥·필리 지수 4거래일 만 하락",
      "press": "한양경제",
      "url": "https://news.google.com/rss/articles/CBMickFVX3lxTE9LNkZEaTA1OElJSDhBOEloLThGX240SFZzc0E5TDFkQ3R6MVhva0IwVURla0NzblY2VGpfcjQ3b24zT1N5MkZXVGFPTEh1SVozb0xVSHFXZXBoVXg5Z1l4eW5BV05RT3FEa0sxZkM0eXRZZw?oc=5",
      "publishedAt": "2026-12-03",
      "collectedAt": "2026-12-03T12:16:10+09:00"
    },
    {
      "title": "[뉴욕증시포커스] 엔비디아 3% 하락에 혼조…다우 7거래일 연속 상승",
      "press": "굿모닝경제",
      "url": "https://news.google.com/rss/articles/CBMibEFVX3lxTFByZWFwRk5sY25uWFAtRHJ4UlVTTzNnTjR0cUQwSkRJdF9mR29TSmZhLURpY3FIWFQ1VURUaEJjTnhnU3IyWm1IZlF5alZEN25LaFQxSUczek40b2xZRnFueTNfU1lweVlnQWNlWg?oc=5",
      "publishedAt": "2026-12-03",
      "collectedAt": "2026-12-03T12:16:10+09:00"
    },
    {
      "title": "[오늘의 원화] 달러-원 1,326.5원 출발…전 거래일 마감보다 0.3원 높게",
      "press": "토큰포스트",
      "url": "https://news.google.com/rss/articles/CBMiWEFVX3lxTE9qd01HSHhRaVFyM0R3Ul8xTnNUR2VfVTFIVUlFaUh4bFhldXdSQUdLVERBMm56UTBKeHVEcldna1lGb2dzZzZGS2FteGhkeHZIbUlMLWQwYVLSAV5BVV95cUxOVUdaREZwdGw2dkRVOHMtSXF4V2hOaHVNQlQ3SzZtc3VlNWZpUEdFUVZuQmdWcFdXUEFURGxQSENOeHdLT1hTbXJzUmVoQ2RHU2VNM0NGYk5qNDJxRWdR?oc=5",
      "publishedAt": "2026-12-03",
      "collectedAt": "2026-12-03T12:16:10+09:00"
    },
    {
      "title": "뉴욕증시 혼조 마감…국내 양대 지수는?",
      "press": "CBC뉴스",
      "url": "https://news.google.com/rss/articles/CBMiaEFVX3lxTE5mWllfYktabThUY1pTZEZ2b042SzZEMUNySXVJM2V1dnlGbVcyVkZJbW1aTV8xWmlhQW1YSlE5ZERpakNiOVd3MHBYQ1QtTjZJeUJreElEWF9TUFBzejVkcmlsdzN6OE1H?oc=5",
      "publishedAt": "2026-12-03",
      "collectedAt": "2026-12-03T12:16:10+09:00"
    },
    {
      "title": "[개장] 뉴욕증시, AI 매도세에 혼조 마감..다우 7일째↑ By 알파경제 alphabiz",
      "press": "Investing.com 한국어",
      "url": "https://news.google.com/rss/articles/CBMicEFVX3lxTFByM1ZpQUhfMlMyZzVfQUw0aGQ0VkVkNjRLdkdJZ1A4cFZ3MzhrV2djN2tWUlBUMWQwdWktbld2bGFVY1I4R2pmZTdORE14aWd5bmVuS0NtN0RNRXhQazZfUWFocUczUWFVMXl3alBvdWE?oc=5",
      "publishedAt": "2026-12-03",
      "collectedAt": "2026-12-03T12:16:10+09:00"
    },
    {
      "title": "[개장시황] 코스피·코스닥 동반 상승 출발…단기 급등에 변동성 경계",
      "press": "뉴스핌",
      "url": "https://news.google.com/rss/articles/CBMiXEFVX3lxTE1iRU9kQ0VJcDBxd184cDJ3M0c3RWNNb0tjQXE5bU9UcXBidkJ3N0ZBWkgwZklyN3VEVVIxem41aUNVS3FoSUI2SXpyQ0k5Rk84Y2preGNzei12MVRu?oc=5",
      "publishedAt": "2026-12-03",
      "collectedAt": "2026-12-03T12:16:10+09:00"
    },
    {
      "title": "뉴욕증시, AI주 약세에 혼조 마감…엔비디아 3%↓·다우 0.63%↑",
      "press": "우리경제신문",
      "url": "https://news.google.com/rss/articles/CBMiWEFVX3lxTFBlQjZQdFIyRUJBNEk1TWp0ZjVIaTZJZG5GckVSOWpOaW1RMGVtT3pVX3JuVWtUMUtYYWphMDdsenR5bGNyNGRLd3lpeHExaGdXOEphV1N5ejg?oc=5",
      "publishedAt": "2026-12-03",
      "collectedAt": "2026-12-03T12:16:10+09:00"
    },
    {
      "title": "[개장시황] 코스피, 6.68포인트(+0.12%) 오른 5355.54 출발",
      "press": "라이센스뉴스",
      "url": "https://news.google.com/rss/articles/CBMia0FVX3lxTE96czM1bU42UXhPS1NncDY2V0NPcnFLV01ZYndfRFFFOUoyU0xtSk1Fb2JqSGVfV2hnNTVpSEtnb0JJcHp1OEpNOUtSbEdwaWR5TUVjMkE3RVh5UkJzQkdIOGNmVDhLeFAweUlr?oc=5",
      "publishedAt": "2026-12-03",
      "collectedAt": "2026-12-03T12:16:10+09:00"
    },
    {
      "title": "[굿모닝 美 증시] 뉴욕증시 혼조 마감…엔비디아 3% 급락에 나스닥 하락",
      "press": "아시아투데이",
      "url": "https://news.google.com/rss/articles/CBMibkFVX3lxTFBVZ3FkSHhfTUhLb0x3b1pFYmFfNXB5VkxZbHVzV2g5T1A2NlhHeG1ERGwxRmdET1FHYzdFS2tkTUtwUktjb1ZpWWpqdV9pNXk5YkZFamZBR0htS0Zkc2VpS2dfM3phTklMSkpmcXR3?oc=5",
      "publishedAt": "2026-12-03",
      "collectedAt": "2026-12-03T12:16:10+09:00"
    },
    {
      "title": "뉴욕증시 3대 지수 혼조 마감…엔비디아 등 반도체주 일제히 하락",
      "press": "국제뉴스",
      "url": "https://news.google.com/rss/articles/CBMibkFVX3lxTE91Sk9WMmI1X1NteEpyQzkwVzgxdXQzUkQzLUdzbXhveUZSblVWSXNNWVhKUEJ3RkZFQ0tHYU13MXVzWHFsV1o5NmtwWHl6ME04Q21RZDVtclZjUG1pY3ZoWUpLR3dURjY4QzBMQVZn?oc=5",
      "publishedAt": "2026-12-03",
      "collectedAt": "2026-12-03T12:16:10+09:00"
    },
    {
      "title": "[오늘의 글로벌마켓] 뉴욕증시, AI 약세 속 혼조 양상 마감",
      "press": "오피니언뉴스",
      "url": "https://news.google.com/rss/articles/CBMickFVX3lxTE5TVndOZFV4TkRhR2tVNDdNTGFfcngwZEZobUg2WFJQeUxvUVprUzdmSUd3UzhDNjcwWk80NUxhdUVlelMwQ0ZIdVM3ajQwM0dwX3N1b1l6TTRhNVVLU3JKdXg3bXJXbWMyU2EzNjJZOF9PZw?oc=5",
      "publishedAt": "2026-12-03",
      "collectedAt": "2026-12-03T12:16:10+09:00"
    },
    {
      "title": "[외환-마감] 강달러 상쇄하는 네고·외인 주식 매수…1,320원대 유지",
      "press": "연합인포맥스",
      "url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE94amp4dFBhWl9XNS04X1F2M29hZXV2OU51NDYwU2lsSjJISjlWRGtWOVdYNlBoQmVWMFdpakx4R0c4WW5DX2ZNM1NieTlQVlN1TUZwMkplekE0S2NhOWZ6cGREQ21MdndwVlVUdzZWTzc?oc=5",
      "publishedAt": "2026-12-02",
      "collectedAt": "2026-12-03T12:16:10+09:00"
    },
    {
      "title": "THE CLOSING BELL: Much of Wall Street rises, but Nvidia’s drop keeps the US stock market in check",
      "press": "WPTF",
      "url": "https://news.google.com/rss/articles/CBMixgFBVV95cUxQbWRxN05rMTFyWTRFbkJJMFNvbFFySHMyVFZWTTZka3JEdWpLb29wWE4tN2NBb19TbnFQamV0VGVsNjZMcXhMenFtQ1hiUExpRFZtcDJtM0xIOHk1anB5VDQtWHRzcDJGT0t5cHpVREtteXI5X0xiZVZVSjVCeFhFV1ozVVlkbWpHbmt1ZUV1aXE4bXVReE9oNUxURmN6VTJKcXZEcGtRTUhxbjZOX0FueHZ0RHVpbVI5SUlzRGdRQloxcW9HMnc?oc=5",
      "publishedAt": "2026-12-03",
      "collectedAt": "2026-12-03T12:16:10+09:00"
    },
    {
      "title": "Fear Is Draining Out of the Stock Market at a Pace Rarely Seen in 36 Years",
      "press": "24/7 Wall St.",
      "url": "https://news.google.com/rss/articles/CBMiugFBVV95cUxOVFgzd1dPMmVqRWEyT3VzbktFNkdNczh1dXRyUTFuck40Y2tsaVItX2dvSnRWWmFuSFBjRHdWQVNOZFQ0aVRtLVVOWkdMQ1NWUW13cUZJTnRDNXNra2xXTGNITk43RDdIN1hFWlZvbWVzQUxJQUJsN2J3RFREZHFkYnpMZUhQZ3hMc2ZJcFJpZUg3dXlkRUNyWHFjcVBvWkVlS1AwaWZXNS00R2ZndXd6b2JEYkFWR25xMXc?oc=5",
      "publishedAt": "2026-12-03",
      "collectedAt": "2026-12-03T12:16:10+09:00"
    },
    {
      "title": "Joby Aviation Slides 5% as Air Taxi Stocks Retreat; EHang Drops 5%, Archer Aviation Declines 2% Despite Closing Boeing's Wisk Deal",
      "press": "24/7 Wall St.",
      "url": "https://news.google.com/rss/articles/CBMi_AFBVV95cUxOcnBXVlByVDhwNHA4S3lRdWxzaEJZZS1uVWI1bFJNRnRWTzRxWTlrMk5PZDZSYlRZQmlqdFBKVUZmVUo3cGpPcEdnUy1CRkM2WkJWZmlRbF9tT2dsUGdaMTJoWEczTmx2Q0tpcTM3alpHeng2REVZRmh1SWktOFQ5UWFqZXJPUmVESS0xMlNiTWNGTmQzWGFxa0NrdF9ubHhpTi1Pem1pNmFqOWZ5Um1SR2RSblhRRFRtR3FPR2xuS3M4bk1Wdk9COXdQWFZGOEJPcHFJYlRRTkJEVkNmYmFPbk5odUZlQnVIV2ZZYTE4eVp2WjVWc3AwMUVFalc?oc=5",
      "publishedAt": "2026-12-03",
      "collectedAt": "2026-12-03T12:16:10+09:00"
    }
  ]
};
