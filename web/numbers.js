// 시황 현황판 숫자 파일 (GitHub Actions가 5분마다 자동 생성)
// - 시세: CNBC 시세 데이터(지연 시세일 수 있음), 뉴스: Google 뉴스 RSS
// - 가져오지 못한 지표는 이전 값을 그대로 두며, 그 값의 asOf·collectedAt이 함께 남는다.
window.MARKET_DATA = {
  "generatedAt": "2026-12-03T22:27:51+09:00",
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
      "collectedAt": "2026-12-03T22:27:51+09:00",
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
      "collectedAt": "2026-12-03T22:27:51+09:00",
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
      "collectedAt": "2026-12-03T22:27:51+09:00",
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
      "collectedAt": "2026-12-03T22:27:51+09:00",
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
      "collectedAt": "2026-12-03T22:27:51+09:00",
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
      "collectedAt": "2026-12-03T22:27:51+09:00",
      "note": ""
    },
    {
      "id": "usdkrw",
      "group": "환율",
      "name": "원/달러 (USD)",
      "unit": "원",
      "value": 1321.82,
      "change": -3.44,
      "changePct": -0.26,
      "open": 1326.69,
      "high": 1327.42,
      "low": 1317.52,
      "asOf": "2026-12-03 08:27 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "collectedAt": "2026-12-03T22:27:51+09:00",
      "note": ""
    },
    {
      "id": "jpykrw",
      "group": "환율",
      "name": "원/엔 (100엔)",
      "unit": "원",
      "value": 824.39,
      "change": 0.43,
      "changePct": 0.05,
      "open": 824.85,
      "high": 825.86,
      "low": 819.46,
      "asOf": "2026-12-03 08:27 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "collectedAt": "2026-12-03T22:27:51+09:00",
      "note": ""
    },
    {
      "id": "eurkrw",
      "group": "환율",
      "name": "원/유로 (EUR)",
      "unit": "원",
      "value": 1430.21,
      "change": -5.97,
      "changePct": -0.42,
      "open": 1436.05,
      "high": 1439.03,
      "low": 1425.56,
      "asOf": "2026-12-03 08:27 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "collectedAt": "2026-12-03T22:27:51+09:00",
      "note": ""
    },
    {
      "id": "us10y",
      "group": "채권금리",
      "name": "미국 국채 10년",
      "unit": "%",
      "value": 5.024,
      "change": -0.052,
      "changePct": "확인 필요",
      "open": 5.048,
      "high": 5.087,
      "low": 5.008,
      "asOf": "2026-12-03 08:27 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "collectedAt": "2026-12-03T22:27:51+09:00",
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
      "collectedAt": "2026-12-03T22:27:51+09:00",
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
      "collectedAt": "2026-12-03T22:27:51+09:00",
      "note": "일별 확정 금리 · 시가·고가·저가 없음"
    },
    {
      "id": "gold",
      "group": "원자재",
      "name": "금",
      "unit": "달러/oz",
      "value": 3793.8,
      "change": 114.3,
      "changePct": 3.11,
      "open": 3687.1,
      "high": 3803.6,
      "low": 3662.9,
      "asOf": "2026-12-03 08:17 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "collectedAt": "2026-12-03T22:27:51+09:00",
      "note": ""
    },
    {
      "id": "silver",
      "group": "원자재",
      "name": "은",
      "unit": "달러/oz",
      "value": 46.65,
      "change": 1.92,
      "changePct": 4.29,
      "open": 44.73,
      "high": 46.81,
      "low": 44.32,
      "asOf": "2026-12-03 08:17 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "collectedAt": "2026-12-03T22:27:51+09:00",
      "note": ""
    },
    {
      "id": "wti",
      "group": "원자재",
      "name": "WTI 유가",
      "unit": "달러/배럴",
      "value": 85.01,
      "change": -1.98,
      "changePct": -2.28,
      "open": 87.44,
      "high": 87.54,
      "low": 84.86,
      "asOf": "2026-12-03 08:17 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "collectedAt": "2026-12-03T22:27:51+09:00",
      "note": ""
    },
    {
      "id": "btc",
      "group": "암호화폐",
      "name": "비트코인",
      "unit": "달러",
      "value": 51879.11,
      "change": -7689.99,
      "changePct": -12.91,
      "open": 59588.75,
      "high": 59588.75,
      "low": 50748.5,
      "asOf": "2026-12-03 08:27 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "collectedAt": "2026-12-03T22:27:51+09:00",
      "note": ""
    },
    {
      "id": "eth",
      "group": "암호화폐",
      "name": "이더리움",
      "unit": "달러",
      "value": 1528.08,
      "change": -143.38,
      "changePct": -8.58,
      "open": 1671.86,
      "high": 1671.86,
      "low": 1480.95,
      "asOf": "2026-12-03 08:27 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "collectedAt": "2026-12-03T22:27:51+09:00",
      "note": ""
    },
    {
      "id": "bnb",
      "group": "암호화폐",
      "name": "BNB",
      "unit": "달러",
      "value": 507.97,
      "change": -56.12,
      "changePct": -9.95,
      "open": 564.09,
      "high": 567.17,
      "low": 500.01,
      "asOf": "2026-12-03 22:27 시세 (한국 시간, 24시간 기준)",
      "source": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "ohlcSource": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "collectedAt": "2026-12-03T22:27:51+09:00",
      "note": "USDT 기준 시세"
    },
    {
      "id": "us-aapl",
      "group": "미국 시총 TOP 10",
      "name": "1. 애플 · AAPL",
      "unit": "달러",
      "value": 350.95,
      "change": -0.24,
      "changePct": -0.07,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-02 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "collectedAt": "2026-12-03T22:27:51+09:00",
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
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-02 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "collectedAt": "2026-12-03T22:27:51+09:00",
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
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-02 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "collectedAt": "2026-12-03T22:27:51+09:00",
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
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-02 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "collectedAt": "2026-12-03T22:27:51+09:00",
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
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-02 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "collectedAt": "2026-12-03T22:27:51+09:00",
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
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-02 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "collectedAt": "2026-12-03T22:27:51+09:00",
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
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-02 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "collectedAt": "2026-12-03T22:27:51+09:00",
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
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-02 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "collectedAt": "2026-12-03T22:27:51+09:00",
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
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-02 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "collectedAt": "2026-12-03T22:27:51+09:00",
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
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-02 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "collectedAt": "2026-12-03T22:27:51+09:00",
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
      "collectedAt": "2026-12-03T22:27:51+09:00",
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
      "collectedAt": "2026-12-03T22:27:51+09:00",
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
      "collectedAt": "2026-12-03T22:27:51+09:00",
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
      "collectedAt": "2026-12-03T22:27:51+09:00",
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
      "collectedAt": "2026-12-03T22:27:51+09:00",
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
      "collectedAt": "2026-12-03T22:27:51+09:00",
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
      "collectedAt": "2026-12-03T22:27:51+09:00",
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
      "collectedAt": "2026-12-03T22:27:51+09:00",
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
      "collectedAt": "2026-12-03T22:27:51+09:00",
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
      "collectedAt": "2026-12-03T22:27:51+09:00",
      "note": "",
      "marketCap": "50조 6,042억원"
    }
  ],
  "news": [
    {
      "title": "[외환-마감] 쏟아진 매도 물량에 연저점 경신…한때 1,320원 하회 |",
      "press": "연합인포맥스",
      "url": "https://news.google.com/rss/articles/CBMidEFVX3lxTE5DSXpFZFpxU0lHWFJTOHNEUXVKTEduN3hQb2ZSdXU2UVIyLWJoTHl3UkhoYkVfQ01YS2FKcGF3MUV3WXJEdjMyZ3dwbnFLajJpdFBzUGNyLVhyRl9uWDdwQTNRYU1XVElPNjdmN28teWV5eTUw?oc=5",
      "publishedAt": "2026-12-03",
      "collectedAt": "2026-12-03T22:27:51+09:00"
    },
    {
      "title": "‘원화 초강세’…달러 대비 26개월만에 최고, 원·엔 환율 19년만에 최저",
      "press": "재외동포신문",
      "url": "https://news.google.com/rss/articles/CBMibEFVX3lxTFBCblNDRTY3MG1CRlhSWG5adlJET1NDbDRweVpwbkRtNDlRLXJtZU1CZGtmM2pfTlhabVMxNFZOVXpqSHpxTTQyVl9zLWFtVXJ4Tk9PRmxxbkdmYWhtdkFDNU9iVjdaVlNHVzhoVg?oc=5",
      "publishedAt": "2026-12-03",
      "collectedAt": "2026-12-03T22:27:51+09:00"
    },
    {
      "title": "[KDF 시황] 외국인·기관 매수에 코스피 5500선 회복… 반도체·기계·건설 동반 강세",
      "press": "한국면세뉴스",
      "url": "https://news.google.com/rss/articles/CBMiakFVX3lxTE0tQ3ZENnFIcGN5OGNLT05vWjdqMzZEdEZ2WGotUmUxVTRaVi1PaVR5cjhUbDk4aTBtbVdBZmZuUF9xd3hRb1d4bTUxV0hiSWV4XzRFNEJ2UDdkMDNLSDF2eFpJQ29mdDdtZHc?oc=5",
      "publishedAt": "2026-12-03",
      "collectedAt": "2026-12-03T22:27:51+09:00"
    },
    {
      "title": "[마감시황] 현대로템·대한전선 급등…코스피 5500대 복귀",
      "press": "자본시장뉴스",
      "url": "https://news.google.com/rss/articles/CBMiZ0FVX3lxTFBFdkpEWXRuLWNaVU1ZSk9PTFhKX250MEZtWDRkZDROODk5RnRPaDVtUW5jQ25yN2UzN004SW40NmdiRnpVSUVWbEpMaGNDRGJIRlZhWEZldXY2am13czhwb0ROUFdkQmc?oc=5",
      "publishedAt": "2026-12-03",
      "collectedAt": "2026-12-03T22:27:51+09:00"
    },
    {
      "title": "원·달러 환율, '2년 2개월' 만에 장중 1310원대로 내려와...원·엔도 연일 바닥",
      "press": "베타뉴스",
      "url": "https://news.google.com/rss/articles/CBMiZEFVX3lxTE9UUXFXdVo1YUx6c3JmbWxkSU52SXk4R1c1bXd1dDRueFc0TmdZNG5hTWc4RUVzOW1JQXUzRTdIbDdCcVlaa1lJS1RHY2U1SlhCYUpLQ1FWWFI1dVhEZWhOUi0tNEw?oc=5",
      "publishedAt": "2026-12-03",
      "collectedAt": "2026-12-03T22:27:51+09:00"
    },
    {
      "title": "원·달러 환율, 2년 2개월 만에 최저…1321.3원 마감",
      "press": "인더스트리뉴스",
      "url": "https://news.google.com/rss/articles/CBMickFVX3lxTE5CenIzcTZ6R2gzQW1uck91NjZwem1UM0hFXzBBV1BOUXdXbjB5YmNidTB1SW9nRGI3My14d3A0MjRGVGVpd3pwdUI2a3lZV19ISXRFdy1CdHY3dEtidW5ZU2MxV1RjMjk4eHA2Z0NOMG8xZw?oc=5",
      "publishedAt": "2026-12-03",
      "collectedAt": "2026-12-03T22:27:51+09:00"
    },
    {
      "title": "[마감시황] 외인·기관 쌍끌이 '사자'…코스피 엿새째 상승에 5500선 탈환",
      "press": "신아일보",
      "url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE83U2NCU3lybWNjSkc2TkdJdWdaelFLRTQxT09qQllueXl1dzlVYzBmRVlVZFVSTTlIUDRFUE1FclhlQ2F1NF9IQXdBVFBIaXJtekRzWURpLU5LZnZYekZkQVFMMFdvMU1BWVFZN1llUEs?oc=5",
      "publishedAt": "2026-12-03",
      "collectedAt": "2026-12-03T22:27:51+09:00"
    },
    {
      "title": "[마감시황] 코스피, 외국인·기관 동반 매수에 5500선 탈환... 6거래일째 상승",
      "press": "시장경제신문",
      "url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE9LXzBnSUJFYmlBUkUzdm80ZDU0d295Vnd5ZHRIM2IwcDVmV2pqSU82dlNRaV9zLU9pZS1uRUxGM21GUkdJdEZPTmFZV0Eyc1FlYzZCbFhXcmNmbW1TTVFGNXhCT1ZQaHJtZVN0M2pGdHY?oc=5",
      "publishedAt": "2026-12-03",
      "collectedAt": "2026-12-03T22:27:51+09:00"
    },
    {
      "title": "[마감시황] 코스피, 외국인·기관 쌍끌이 매수에 3.17% 상승...5500선 회복",
      "press": "한양경제",
      "url": "https://news.google.com/rss/articles/CBMickFVX3lxTE52R0dmSTctSFNpbUY3V001bHRDQmd2amNVekpLVjh0bWJhZ1BVYk1mQU5uVGt6NFpGdFQyMUs0YlJGLXpnMlZveXVRamJULVFiVDlqTmluWC1hRFZ6NmtRWjM3R3JBcEdhc1U5YTM1YkZMQQ?oc=5",
      "publishedAt": "2026-12-03",
      "collectedAt": "2026-12-03T22:27:51+09:00"
    },
    {
      "title": "[외환+] 네고에 눌린 강달러···환율, 2년 2개월 만에 1310원대로",
      "press": "서울파이낸스",
      "url": "https://news.google.com/rss/articles/CBMiakFVX3lxTE8xcE9VbVdGQkFaZmt5a2RkZ0RtcHFFd0pQRmRDai1ianZnTVNqVjhwTkJmWXRQSkdGWWlfa2VjVVFaMHZLVmV5cEQzbHNqaGFLZnh6elFodkZKODhSQnNKVXJhT2RXNjFTWlE?oc=5",
      "publishedAt": "2026-12-03",
      "collectedAt": "2026-12-03T22:27:51+09:00"
    },
    {
      "title": "(마감시황) 코스피, 6거래일 연속 상승…한 달 만에 5,500선 회복",
      "press": "뉴스투데이",
      "url": "https://news.google.com/rss/articles/CBMiXkFVX3lxTFBUcjIzbEx1ajlubm1vOFNNXzBCNlE0LXBKaUE4dko4bTh3RHcyMkxfTktBNlZQd2Vab2ZWanFEM1lTcXhGOEtycDFfc1VGalU2ZTVZV3F2c0g0dlFHd1E?oc=5",
      "publishedAt": "2026-12-03",
      "collectedAt": "2026-12-03T22:27:51+09:00"
    },
    {
      "title": "\"6거래일째 달리는 코스피\"…5500선 탈환 마감 [시황]",
      "press": "데일리안",
      "url": "https://news.google.com/rss/articles/CBMi-AFBVV95cUxNVnM5TXZFQlFkTHRvVm9RdTk5VGU4cXVXRmdvSDY2NkpQNzZhaXRxdTRoSl9LY29JNUVsQW5IRlk4S011ZmRVS2lLQ19hMVZsVTQwODRJU0pmVVl4akh5UjR0em9aUHQwbUdBc1haSjhxaEdURm56UXlTenAtRmpxeVR3aFdubldVZG9aUEVsODhWVVVTTjkxOXlCODRsUHB0SXNIRmhpN1N6NWtkM05WbWNBb0k0cld2dDFiRGotOUwwUTJEbk5iWWQ0dWN2UFQ5azFoOGJjVGFFYUYxUEVERGxLUEpwM29ySmFVLXBya0VNNU1RMnE4Yg?oc=5",
      "publishedAt": "2026-12-03",
      "collectedAt": "2026-12-03T22:27:51+09:00"
    },
    {
      "title": "How major US stock indexes fared Wednesday 12/2/2026",
      "press": "AP News",
      "url": "https://news.google.com/rss/articles/CBMikwFBVV95cUxOWjB2SUt1UEtobGRIMHZUc0dWSm9UR1E1MlYtaEpYOHctdVhRUjU0RjNYb2ZqNU5YdmFzc29XZW9VYmVxMHlmaDFGTGk1aU5QNmpwMXJkOTUwekdLU0ZCU2xWQkFEdi00YnhKZWotZjhtdUV0S0pEX1RzMDlGN2dadHM3Z3JMcXc1VDZDMkZteWF3UzA?oc=5",
      "publishedAt": "2026-12-03",
      "collectedAt": "2026-12-03T22:27:51+09:00"
    },
    {
      "title": "THE CLOSING BELL: Much of Wall Street rises, but Nvidia’s drop keeps the US stock market in check",
      "press": "WPTF",
      "url": "https://news.google.com/rss/articles/CBMixgFBVV95cUxQbWRxN05rMTFyWTRFbkJJMFNvbFFySHMyVFZWTTZka3JEdWpLb29wWE4tN2NBb19TbnFQamV0VGVsNjZMcXhMenFtQ1hiUExpRFZtcDJtM0xIOHk1anB5VDQtWHRzcDJGT0t5cHpVREtteXI5X0xiZVZVSjVCeFhFV1ozVVlkbWpHbmt1ZUV1aXE4bXVReE9oNUxURmN6VTJKcXZEcGtRTUhxbjZOX0FueHZ0RHVpbVI5SUlzRGdRQloxcW9HMnc?oc=5",
      "publishedAt": "2026-12-03",
      "collectedAt": "2026-12-03T22:27:51+09:00"
    },
    {
      "title": "Wall Street ends mixed; Nvidia weighs on Nasdaq",
      "press": "Reuters",
      "url": "https://news.google.com/rss/articles/CBMilAFBVV95cUxOZVBkREQyVjMwa0N1eVlydkVsQ0Vla3lYYjRoMWs2UWluQWsxTWhya2ZteVEyRFNRbVBfQUthbE50ekJsa3dHNUR4VVJ2ZERnX3QtRFljTERIOVkyMUk2TS1PN1dBS3gxTUptYzB4WmVXVGRMVGJxdldDMEt4WWdVTjB1MWpCTkdlSmtZZDhXc0dOWmRw?oc=5",
      "publishedAt": "2026-12-02",
      "collectedAt": "2026-12-03T22:27:51+09:00"
    }
  ]
};
