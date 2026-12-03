// 시황 현황판 숫자 파일 (GitHub Actions가 5분마다 자동 생성)
// - 시세: CNBC 시세 데이터(지연 시세일 수 있음), 뉴스: Google 뉴스 RSS
// - 가져오지 못한 지표는 이전 값을 그대로 두며, 그 값의 asOf·collectedAt이 함께 남는다.
window.MARKET_DATA = {
  "generatedAt": "2026-12-03T16:56:19+09:00",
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
      "collectedAt": "2026-12-03T16:56:19+09:00",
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
      "collectedAt": "2026-12-03T16:56:19+09:00",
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
      "asOf": "2026-12-02 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "collectedAt": "2026-12-03T16:56:19+09:00",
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
      "asOf": "2026-12-02 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "collectedAt": "2026-12-03T16:56:19+09:00",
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
      "asOf": "2026-12-02 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "collectedAt": "2026-12-03T16:56:19+09:00",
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
      "asOf": "2026-12-02 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "collectedAt": "2026-12-03T16:56:19+09:00",
      "note": ""
    },
    {
      "id": "usdkrw",
      "group": "환율",
      "name": "원/달러 (USD)",
      "unit": "원",
      "value": 1322,
      "change": -3.26,
      "changePct": -0.25,
      "open": 1326.69,
      "high": 1327.42,
      "low": 1317.52,
      "asOf": "2026-12-03 02:56 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "collectedAt": "2026-12-03T16:56:19+09:00",
      "note": ""
    },
    {
      "id": "jpykrw",
      "group": "환율",
      "name": "원/엔 (100엔)",
      "unit": "원",
      "value": 821.78,
      "change": -2.18,
      "changePct": -0.26,
      "open": 824.85,
      "high": 825.86,
      "low": 819.46,
      "asOf": "2026-12-03 02:56 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "collectedAt": "2026-12-03T16:56:19+09:00",
      "note": ""
    },
    {
      "id": "eurkrw",
      "group": "환율",
      "name": "원/유로 (EUR)",
      "unit": "원",
      "value": 1430.01,
      "change": -6.17,
      "changePct": -0.43,
      "open": 1436.05,
      "high": 1439.03,
      "low": 1425.56,
      "asOf": "2026-12-03 02:56 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "collectedAt": "2026-12-03T16:56:19+09:00",
      "note": ""
    },
    {
      "id": "us10y",
      "group": "채권금리",
      "name": "미국 국채 10년",
      "unit": "%",
      "value": 5.076,
      "change": "확인 필요",
      "changePct": "확인 필요",
      "open": 5.048,
      "high": 5.087,
      "low": 5.046,
      "asOf": "2026-12-03 02:56 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "collectedAt": "2026-12-03T16:56:19+09:00",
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
      "collectedAt": "2026-12-03T16:56:19+09:00",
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
      "collectedAt": "2026-12-03T16:56:19+09:00",
      "note": "자동 수집 출처 준비 중"
    },
    {
      "id": "gold",
      "group": "원자재",
      "name": "금",
      "unit": "달러/oz",
      "value": 3687.8,
      "change": 8.3,
      "changePct": 0.23,
      "open": 3687.1,
      "high": 3716.2,
      "low": 3662.9,
      "asOf": "2026-12-03 02:46 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "collectedAt": "2026-12-03T16:56:19+09:00",
      "note": ""
    },
    {
      "id": "wti",
      "group": "원자재",
      "name": "WTI 유가",
      "unit": "달러/배럴",
      "value": 86.87,
      "change": -0.12,
      "changePct": -0.14,
      "open": 87.44,
      "high": 87.54,
      "low": 86.36,
      "asOf": "2026-12-03 02:46 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "collectedAt": "2026-12-03T16:56:19+09:00",
      "note": ""
    },
    {
      "id": "btc",
      "group": "암호화폐",
      "name": "비트코인",
      "unit": "달러",
      "value": 56024.25,
      "change": -3544.85,
      "changePct": -5.95,
      "open": 59588.75,
      "high": 59588.75,
      "low": 55786.65,
      "asOf": "2026-12-03 02:56 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "collectedAt": "2026-12-03T16:56:19+09:00",
      "note": ""
    },
    {
      "id": "eth",
      "group": "암호화폐",
      "name": "이더리움",
      "unit": "달러",
      "value": 1572.92,
      "change": -98.54,
      "changePct": -5.9,
      "open": 1671.86,
      "high": 1671.86,
      "low": 1568.73,
      "asOf": "2026-12-03 02:56 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "collectedAt": "2026-12-03T16:56:19+09:00",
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
      "asOf": "2026-12-01 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "collectedAt": "2026-12-03T16:56:19+09:00",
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
      "asOf": "2026-12-01 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "collectedAt": "2026-12-03T16:56:19+09:00",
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
      "asOf": "2026-12-01 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "collectedAt": "2026-12-03T16:56:19+09:00",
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
      "asOf": "2026-12-01 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "collectedAt": "2026-12-03T16:56:19+09:00",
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
      "asOf": "2026-12-01 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "collectedAt": "2026-12-03T16:56:19+09:00",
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
      "asOf": "2026-12-01 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "collectedAt": "2026-12-03T16:56:19+09:00",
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
      "asOf": "2026-12-01 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "collectedAt": "2026-12-03T16:56:19+09:00",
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
      "asOf": "2026-12-01 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "collectedAt": "2026-12-03T16:56:19+09:00",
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
      "asOf": "2026-12-01 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "collectedAt": "2026-12-03T16:56:19+09:00",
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
      "asOf": "2026-12-01 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "collectedAt": "2026-12-03T16:56:19+09:00",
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
      "high": 202000,
      "low": 192500,
      "decimals": 0,
      "asOf": "2026-12-03 16:56 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "collectedAt": "2026-12-03T16:56:19+09:00",
      "note": "",
      "marketCap": "1,172조 1,789억원"
    },
    {
      "id": "kr-000660",
      "group": "한국 시총 TOP 10",
      "name": "2. SK하이닉스",
      "unit": "원",
      "value": 1336000,
      "change": 45000,
      "changePct": 3.49,
      "open": 1276000,
      "high": 1364000,
      "low": 1272000,
      "decimals": 0,
      "asOf": "2026-12-03 16:56 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "collectedAt": "2026-12-03T16:56:19+09:00",
      "note": "",
      "marketCap": "944조 2,836억원"
    },
    {
      "id": "kr-402340",
      "group": "한국 시총 TOP 10",
      "name": "3. SK스퀘어",
      "unit": "원",
      "value": 853000,
      "change": 17000,
      "changePct": 2.03,
      "open": 826000,
      "high": 868000,
      "low": 819000,
      "decimals": 0,
      "asOf": "2026-12-03 16:56 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "collectedAt": "2026-12-03T16:56:19+09:00",
      "note": "",
      "marketCap": "112조 5,312억원"
    },
    {
      "id": "kr-009150",
      "group": "한국 시총 TOP 10",
      "name": "4. 삼성전기",
      "unit": "원",
      "value": 1065000,
      "change": 70000,
      "changePct": 7.04,
      "open": 985000,
      "high": 1096000,
      "low": 973000,
      "decimals": 0,
      "asOf": "2026-12-03 16:56 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "collectedAt": "2026-12-03T16:56:19+09:00",
      "note": "",
      "marketCap": "79조 5,488억원"
    },
    {
      "id": "kr-373220",
      "group": "한국 시총 TOP 10",
      "name": "5. LG에너지솔루션",
      "unit": "원",
      "value": 326000,
      "change": 6500,
      "changePct": 2.03,
      "open": 319500,
      "high": 328500,
      "low": 319000,
      "decimals": 0,
      "asOf": "2026-12-03 16:56 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "collectedAt": "2026-12-03T16:56:19+09:00",
      "note": "",
      "marketCap": "76조 2,840억원"
    },
    {
      "id": "kr-207940",
      "group": "한국 시총 TOP 10",
      "name": "6. 삼성바이오로직스",
      "unit": "원",
      "value": 1307000,
      "change": 2000,
      "changePct": 0.15,
      "open": 1317000,
      "high": 1328000,
      "low": 1291000,
      "decimals": 0,
      "asOf": "2026-12-03 16:55 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "collectedAt": "2026-12-03T16:56:19+09:00",
      "note": "",
      "marketCap": "63조 4,692억원"
    },
    {
      "id": "kr-005380",
      "group": "한국 시총 TOP 10",
      "name": "7. 현대차",
      "unit": "원",
      "value": 280000,
      "change": 6500,
      "changePct": 2.38,
      "open": 272000,
      "high": 282500,
      "low": 271000,
      "decimals": 0,
      "asOf": "2026-12-03 16:56 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "collectedAt": "2026-12-03T16:56:19+09:00",
      "note": "",
      "marketCap": "56조 9,706억원"
    },
    {
      "id": "kr-032830",
      "group": "한국 시총 TOP 10",
      "name": "8. 삼성생명",
      "unit": "원",
      "value": 280000,
      "change": 0,
      "changePct": 0,
      "open": 278500,
      "high": 285000,
      "low": 276000,
      "decimals": 0,
      "asOf": "2026-12-03 16:56 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "collectedAt": "2026-12-03T16:56:19+09:00",
      "note": "",
      "marketCap": "56조원"
    },
    {
      "id": "kr-105560",
      "group": "한국 시총 TOP 10",
      "name": "9. KB금융",
      "unit": "원",
      "value": 150000,
      "change": 1700,
      "changePct": 1.15,
      "open": 149200,
      "high": 152900,
      "low": 148300,
      "decimals": 0,
      "asOf": "2026-12-03 16:56 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "collectedAt": "2026-12-03T16:56:19+09:00",
      "note": "",
      "marketCap": "53조 2,032억원"
    },
    {
      "id": "kr-068270",
      "group": "한국 시총 TOP 10",
      "name": "10. 셀트리온",
      "unit": "원",
      "value": 218500,
      "change": -4000,
      "changePct": -1.8,
      "open": 226000,
      "high": 227500,
      "low": 215500,
      "decimals": 0,
      "asOf": "2026-12-03 16:55 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/068270"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/068270"
      },
      "collectedAt": "2026-12-03T16:56:19+09:00",
      "note": "",
      "marketCap": "50조 7,202억원"
    }
  ],
  "news": [
    {
      "title": "[마감시황] 코스피, 외국인·기관 동반 매수에 5500선 탈환... 6거래일째 상승",
      "press": "시장경제신문",
      "url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE9LXzBnSUJFYmlBUkUzdm80ZDU0d295Vnd5ZHRIM2IwcDVmV2pqSU82dlNRaV9zLU9pZS1uRUxGM21GUkdJdEZPTmFZV0Eyc1FlYzZCbFhXcmNmbW1TTVFGNXhCT1ZQaHJtZVN0M2pGdHY?oc=5",
      "publishedAt": "2026-12-03",
      "collectedAt": "2026-12-03T16:56:19+09:00"
    },
    {
      "title": "[마감시황] 코스피, 외국인·기관 쌍끌이 매수에 3.17% 상승...5500선 회복",
      "press": "한양경제",
      "url": "https://news.google.com/rss/articles/CBMickFVX3lxTE52R0dmSTctSFNpbUY3V001bHRDQmd2amNVekpLVjh0bWJhZ1BVYk1mQU5uVGt6NFpGdFQyMUs0YlJGLXpnMlZveXVRamJULVFiVDlqTmluWC1hRFZ6NmtRWjM3R3JBcEdhc1U5YTM1YkZMQQ?oc=5",
      "publishedAt": "2026-12-03",
      "collectedAt": "2026-12-03T16:56:19+09:00"
    },
    {
      "title": "[외환+] 네고에 눌린 강달러···환율, 2년 2개월 만에 1310원대로",
      "press": "서울파이낸스",
      "url": "https://news.google.com/rss/articles/CBMiakFVX3lxTE8xcE9VbVdGQkFaZmt5a2RkZ0RtcHFFd0pQRmRDai1ianZnTVNqVjhwTkJmWXRQSkdGWWlfa2VjVVFaMHZLVmV5cEQzbHNqaGFLZnh6elFodkZKODhSQnNKVXJhT2RXNjFTWlE?oc=5",
      "publishedAt": "2026-12-03",
      "collectedAt": "2026-12-03T16:56:19+09:00"
    },
    {
      "title": "(마감시황) 코스피, 6거래일 연속 상승…한 달 만에 5,500선 회복",
      "press": "뉴스투데이",
      "url": "https://news.google.com/rss/articles/CBMiXkFVX3lxTFBUcjIzbEx1ajlubm1vOFNNXzBCNlE0LXBKaUE4dko4bTh3RHcyMkxfTktBNlZQd2Vab2ZWanFEM1lTcXhGOEtycDFfc1VGalU2ZTVZV3F2c0g0dlFHd1E?oc=5",
      "publishedAt": "2026-12-03",
      "collectedAt": "2026-12-03T16:56:19+09:00"
    },
    {
      "title": "\"6거래일째 달리는 코스피\"…5500선 탈환 마감 [시황]",
      "press": "데일리안",
      "url": "https://news.google.com/rss/articles/CBMi-AFBVV95cUxNVnM5TXZFQlFkTHRvVm9RdTk5VGU4cXVXRmdvSDY2NkpQNzZhaXRxdTRoSl9LY29JNUVsQW5IRlk4S011ZmRVS2lLQ19hMVZsVTQwODRJU0pmVVl4akh5UjR0em9aUHQwbUdBc1haSjhxaEdURm56UXlTenAtRmpxeVR3aFdubldVZG9aUEVsODhWVVVTTjkxOXlCODRsUHB0SXNIRmhpN1N6NWtkM05WbWNBb0k0cld2dDFiRGotOUwwUTJEbk5iWWQ0dWN2UFQ5azFoOGJjVGFFYUYxUEVERGxLUEpwM29ySmFVLXBya0VNNU1RMnE4Yg?oc=5",
      "publishedAt": "2026-12-03",
      "collectedAt": "2026-12-03T16:56:19+09:00"
    },
    {
      "title": "원·달러 환율, 4.9원 내린 1321.3원 마감",
      "press": "뉴시스",
      "url": "https://news.google.com/rss/articles/CBMiYEFVX3lxTE5EZngzOWFJYlZWNVBrbG55dVFkeUwxa2cyU1BmT3lzN0tmcWItdV9TZS0xUlBBWm5xN3ZtRmZzWkd1ZDdiZUJ6LTBFT3RSZXhEMnExZGZGbFVieDg3Q0lsWdIBeEFVX3lxTE93Mzl6WVJqRVEyNi0weXF4SVYzNE5JckhmNUpFNkE4SVkxaUM1TUpwU0xYZlQtUHA1cnNiY01YeHNxSkF5WllBbTFQaDk5N1RNZ3ZsZ3duYzdiOG9PYi1WbWhuUzZUeW1Ua004dlVxaV9WS1A0b19DMA?oc=5",
      "publishedAt": "2026-12-03",
      "collectedAt": "2026-12-03T16:56:19+09:00"
    },
    {
      "title": "[마감시황] 코스피, 6거래일 연속 상승…한 달 만에 5500선 회복",
      "press": "뉴스핌",
      "url": "https://news.google.com/rss/articles/CBMiXEFVX3lxTE1yM215alJTbGxhNHh0NnRIMnZ3SFdxRllZbTBsWUpNdFgwcjlYNkVEaVd4Ul9scnZaOExrNW1lVk9HcWtDM2xKWktYcUdUdzdVSWZzYnVSbGs4QlBH?oc=5",
      "publishedAt": "2026-12-03",
      "collectedAt": "2026-12-03T16:56:19+09:00"
    },
    {
      "title": "[환율마감] 원·달러 2년2개월만 최저, 장중 1320원 하회…수출 호조발 수급장",
      "press": "이투데이",
      "url": "https://news.google.com/rss/articles/CBMiVEFVX3lxTE5GSk1sc2VES2gtemZURldUUUg5OGROSThYdERid0tpM01WWTFIdWhDdnJ6QXlnOGI2d080dnZBVzJZakdET3dGOFJ3SXY0aEh6MmJzcw?oc=5",
      "publishedAt": "2026-12-03",
      "collectedAt": "2026-12-03T16:56:19+09:00"
    },
    {
      "title": "어느덧 5500선까지...외국인·기관 쌍끌이에 코스피 6일 연속 상승 [fn마감시황]",
      "press": "파이낸셜뉴스",
      "url": "https://news.google.com/rss/articles/CBMiWkFVX3lxTE1VRlNENHcwTkVxMnpNamluR0tqU3ZrNU9RZFpSSU9Jd2J1VUU4Uk0xcGV5Vmt5Ym9jcDczMW5yRHZ2aXAxVWF6VTBSZklqcEpsSkhjZEU5QWV1Zw?oc=5",
      "publishedAt": "2026-12-03",
      "collectedAt": "2026-12-03T16:56:19+09:00"
    },
    {
      "title": "[마감시황] 코스피, 외인·기관 매수에 6거래일 연속 상승…한달 만에 5500선 탈환",
      "press": "아주경제",
      "url": "https://news.google.com/rss/articles/CBMiWkFVX3lxTE1HeWI5aGlxTTBVd3E5eTNVT3VyMzhlVjdkRlhKd2Z2aXNqbjFhSW83bkpVaVUtVTA1eHc4ckFYQlV2RUZOalR2RG1PQ2FlVFZXc0NKME1xT2VPd9IBWEFVX3lxTE5oSXBPa0ZNN182Q2ZSTFIxc2NNZ2ZOa1VoMXIxbVVyVGpaRE5waDlHWVdPRXZZTXZrWEFkNExvMGNHUG9kMkprWjUtWEM3V2NiTGNsV19ZUzk?oc=5",
      "publishedAt": "2026-12-03",
      "collectedAt": "2026-12-03T16:56:19+09:00"
    },
    {
      "title": "[마감 시황] 코스피, 외국인·기관 쌍끌이에 3% 급등…한 달 만에 5,500 탈환",
      "press": "데이터투자",
      "url": "https://news.google.com/rss/articles/CBMic0FVX3lxTE1MbVVNQnpjTDVqSV9FNlN6XzVBZlQ5VVF1WWprY1JvNnRQRzNkblo1S0NmdEtEaWQ2U1doYklNSkxmZlZfOEFCLTdXdTBxbkJmbE56UnV0cDl3NkJtQWhva3BVRkVQNVFWSG1oeW1lRmp2NUE?oc=5",
      "publishedAt": "2026-12-03",
      "collectedAt": "2026-12-03T16:56:19+09:00"
    },
    {
      "title": "[마감시황] 코스피, 169.41포인트(+3.17%) 오른 5518.27 마감",
      "press": "라이센스뉴스",
      "url": "https://news.google.com/rss/articles/CBMia0FVX3lxTE5fMkJaOVEtbmFHNUxUbmFSWXRvWkJkZnBrN1d4LUZxWGFjXzE2dXRfaWFOWUxoQm9zaFNFQTVzbFVnTlBLVi1teUo1aGZ5b2hKclhZem5pZnhZbjlqTkJwbDdYZVluNzNRVm40?oc=5",
      "publishedAt": "2026-12-03",
      "collectedAt": "2026-12-03T16:56:19+09:00"
    },
    {
      "title": "THE CLOSING BELL: Much of Wall Street rises, but Nvidia’s drop keeps the US stock market in check",
      "press": "WPTF",
      "url": "https://news.google.com/rss/articles/CBMixgFBVV95cUxQbWRxN05rMTFyWTRFbkJJMFNvbFFySHMyVFZWTTZka3JEdWpLb29wWE4tN2NBb19TbnFQamV0VGVsNjZMcXhMenFtQ1hiUExpRFZtcDJtM0xIOHk1anB5VDQtWHRzcDJGT0t5cHpVREtteXI5X0xiZVZVSjVCeFhFV1ozVVlkbWpHbmt1ZUV1aXE4bXVReE9oNUxURmN6VTJKcXZEcGtRTUhxbjZOX0FueHZ0RHVpbVI5SUlzRGdRQloxcW9HMnc?oc=5",
      "publishedAt": "2026-12-03",
      "collectedAt": "2026-12-03T16:56:19+09:00"
    },
    {
      "title": "Fear Is Draining Out of the Stock Market at a Pace Rarely Seen in 36 Years",
      "press": "24/7 Wall St.",
      "url": "https://news.google.com/rss/articles/CBMiugFBVV95cUxOVFgzd1dPMmVqRWEyT3VzbktFNkdNczh1dXRyUTFuck40Y2tsaVItX2dvSnRWWmFuSFBjRHdWQVNOZFQ0aVRtLVVOWkdMQ1NWUW13cUZJTnRDNXNra2xXTGNITk43RDdIN1hFWlZvbWVzQUxJQUJsN2J3RFREZHFkYnpMZUhQZ3hMc2ZJcFJpZUg3dXlkRUNyWHFjcVBvWkVlS1AwaWZXNS00R2ZndXd6b2JEYkFWR25xMXc?oc=5",
      "publishedAt": "2026-12-03",
      "collectedAt": "2026-12-03T16:56:19+09:00"
    },
    {
      "title": "Wall St ends higher as bruised AI trade steadies",
      "press": "Yahoo Finance",
      "url": "https://news.google.com/rss/articles/CBMikgFBVV95cUxQQy1HNEt6VVlpNVMtZ3J0TnItWV9NMngzVzhBUkQ0cktmMWNfSnZZVDRoRjdoQ2ZLTW94djdvd1ZxNzVsbWZ5ZDk5VzVOd2pGaVJHbXBkXzdxaU9fcG1IR1A0N0Z2MDdaeTZ0Nk1fQWtkaEtoLXFhMFJHLTRBNzNZVUtmcmJjeVhLWG15ejBzN3Iwdw?oc=5",
      "publishedAt": "2026-12-02",
      "collectedAt": "2026-12-03T16:56:19+09:00"
    }
  ]
};
