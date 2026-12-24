// 시황 현황판 숫자 파일 (GitHub Actions가 5분마다 자동 생성)
// - 시세: CNBC 시세 데이터(지연 시세일 수 있음), 뉴스: Google 뉴스 RSS
// - 가져오지 못한 지표는 이전 값을 그대로 두며, 그 값의 asOf·collectedAt이 함께 남는다.
window.MARKET_DATA = {
  "generatedAt": "2026-12-24T23:41:21+09:00",
  "metrics": [
    {
      "id": "kospi",
      "group": "주식",
      "name": "코스피",
      "unit": "pt",
      "value": 5246.43,
      "change": 22.99,
      "changePct": 0.44,
      "open": 5293.32,
      "high": 5297.6,
      "low": 5230.48,
      "asOf": "2026-12-24 종가 (한국 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "collectedAt": "2026-12-24T23:41:21+09:00",
      "note": ""
    },
    {
      "id": "kosdaq",
      "group": "주식",
      "name": "코스닥",
      "unit": "pt",
      "value": 737.23,
      "change": -3.3,
      "changePct": -0.45,
      "open": 746.56,
      "high": 748.84,
      "low": 733.91,
      "asOf": "2026-12-24 종가 (한국 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "collectedAt": "2026-12-24T23:41:21+09:00",
      "note": ""
    },
    {
      "id": "sp500",
      "group": "주식",
      "name": "S&P 500",
      "unit": "pt",
      "value": 7416.97,
      "change": 38.53,
      "changePct": 0.52,
      "open": 7396.35,
      "high": 7417.91,
      "low": 7393.87,
      "asOf": "2026-12-24 09:41 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "collectedAt": "2026-12-24T23:41:21+09:00",
      "note": ""
    },
    {
      "id": "nasdaq",
      "group": "주식",
      "name": "나스닥 종합",
      "unit": "pt",
      "value": 25182.11,
      "change": 153.14,
      "changePct": 0.61,
      "open": 25111.05,
      "high": 25182.11,
      "low": 25108.72,
      "asOf": "2026-12-24 09:41 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "collectedAt": "2026-12-24T23:41:21+09:00",
      "note": ""
    },
    {
      "id": "dow",
      "group": "주식",
      "name": "다우 존스",
      "unit": "pt",
      "value": 50387.68,
      "change": 281.22,
      "changePct": 0.56,
      "open": 50234.93,
      "high": 50398.67,
      "low": 50223.47,
      "asOf": "2026-12-24 09:41 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "collectedAt": "2026-12-24T23:41:21+09:00",
      "note": ""
    },
    {
      "id": "ndx",
      "group": "주식",
      "name": "나스닥 100",
      "unit": "pt",
      "value": 28034.06,
      "change": 169.02,
      "changePct": 0.61,
      "open": 27945.75,
      "high": 28036.05,
      "low": 27938.34,
      "asOf": "2026-12-24 09:41 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "collectedAt": "2026-12-24T23:41:21+09:00",
      "note": ""
    },
    {
      "id": "usdkrw",
      "group": "환율",
      "name": "원/달러 (USD)",
      "unit": "원",
      "value": 1333.73,
      "change": -3.82,
      "changePct": -0.29,
      "open": 1337.33,
      "high": 1337.88,
      "low": 1333.42,
      "asOf": "2026-12-24 09:41 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "collectedAt": "2026-12-24T23:41:21+09:00",
      "note": ""
    },
    {
      "id": "jpykrw",
      "group": "환율",
      "name": "원/엔 (100엔)",
      "unit": "원",
      "value": 823.7,
      "change": -2.71,
      "changePct": -0.33,
      "open": 826.28,
      "high": 826.72,
      "low": 823.39,
      "asOf": "2026-12-24 09:41 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "collectedAt": "2026-12-24T23:41:21+09:00",
      "note": ""
    },
    {
      "id": "eurkrw",
      "group": "환율",
      "name": "원/유로 (EUR)",
      "unit": "원",
      "value": 1427.76,
      "change": 0.06,
      "changePct": 0,
      "open": 1427.47,
      "high": 1431.67,
      "low": 1423.56,
      "asOf": "2026-12-24 09:41 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "collectedAt": "2026-12-24T23:41:21+09:00",
      "note": ""
    },
    {
      "id": "us10y",
      "group": "채권금리",
      "name": "미국 국채 10년",
      "unit": "%",
      "value": 5.028,
      "change": "확인 필요",
      "changePct": "확인 필요",
      "open": 5.017,
      "high": 5.044,
      "low": 5.009,
      "asOf": "2026-12-24 09:40 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "collectedAt": "2026-12-24T23:41:21+09:00",
      "note": "금리는 등락률 미사용"
    },
    {
      "id": "kr3y",
      "group": "채권금리",
      "name": "한국 국고채 3년",
      "unit": "%",
      "value": 3.456,
      "change": -0.01,
      "changePct": "확인 필요",
      "open": 3.479,
      "high": 3.481,
      "low": 3.451,
      "asOf": "2026-12-24 15:49 시세 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "collectedAt": "2026-12-24T23:41:21+09:00",
      "note": "금리는 등락률 미사용"
    },
    {
      "id": "krcorp3y",
      "group": "채권금리",
      "name": "한국 회사채 3년 (AA-)",
      "unit": "%",
      "value": 4.143,
      "change": -0.007,
      "changePct": "확인 필요",
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-24 일별 금리 (한국은행)",
      "source": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "ohlcSource": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "collectedAt": "2026-12-24T23:41:21+09:00",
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
      "asOf": "2026-12-22 일별 금리 (한국은행)",
      "source": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "ohlcSource": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "collectedAt": "2026-12-24T23:41:21+09:00",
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
      "collectedAt": "2026-12-24T23:41:21+09:00",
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
      "value": 3649.5,
      "change": 30.9,
      "changePct": 0.85,
      "open": 3641.6,
      "high": 3677.6,
      "low": 3621.4,
      "asOf": "2026-12-24 09:31 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "collectedAt": "2026-12-24T23:41:21+09:00",
      "note": ""
    },
    {
      "id": "silver",
      "group": "원자재",
      "name": "은",
      "unit": "달러/oz",
      "value": 42.6,
      "change": 0.79,
      "changePct": 1.9,
      "open": 42.3,
      "high": 43.02,
      "low": 41.85,
      "asOf": "2026-12-24 09:31 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "collectedAt": "2026-12-24T23:41:21+09:00",
      "note": ""
    },
    {
      "id": "wti",
      "group": "원자재",
      "name": "WTI 유가",
      "unit": "달러/배럴",
      "value": 80.45,
      "change": -0.84,
      "changePct": -1.03,
      "open": 81.18,
      "high": 81.43,
      "low": 80.24,
      "asOf": "2026-12-24 09:31 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "collectedAt": "2026-12-24T23:41:21+09:00",
      "note": ""
    },
    {
      "id": "btc",
      "group": "암호화폐",
      "name": "비트코인",
      "unit": "달러",
      "value": 48419.75,
      "change": 1278.64,
      "changePct": 2.71,
      "open": 47141.75,
      "high": 48703,
      "low": 46802.6,
      "asOf": "2026-12-24 09:41 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "collectedAt": "2026-12-24T23:41:21+09:00",
      "note": ""
    },
    {
      "id": "eth",
      "group": "암호화폐",
      "name": "이더리움",
      "unit": "달러",
      "value": 1562.65,
      "change": 41.67,
      "changePct": 2.74,
      "open": 1521.01,
      "high": 1575.3,
      "low": 1510.27,
      "asOf": "2026-12-24 09:41 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "collectedAt": "2026-12-24T23:41:21+09:00",
      "note": ""
    },
    {
      "id": "bnb",
      "group": "암호화폐",
      "name": "BNB",
      "unit": "달러",
      "value": 462.8,
      "change": 16.1,
      "changePct": 3.6,
      "open": 446.7,
      "high": 465.4,
      "low": 445,
      "asOf": "2026-12-24 23:41 시세 (한국 시간, 24시간 기준)",
      "source": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "ohlcSource": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "collectedAt": "2026-12-24T23:41:21+09:00",
      "note": "USDT 기준 시세"
    },
    {
      "id": "us-aapl",
      "group": "미국 시총 TOP 10",
      "name": "1. 애플 · AAPL",
      "unit": "달러",
      "value": 343.37,
      "change": 0.94,
      "changePct": 0.27,
      "open": 343.58,
      "high": 343.83,
      "low": 342.6,
      "asOf": "2026-12-24 09:41 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "collectedAt": "2026-12-24T23:41:21+09:00",
      "note": "",
      "marketCap": "4.99조 달러"
    },
    {
      "id": "us-googl",
      "group": "미국 시총 TOP 10",
      "name": "2. 알파벳 · GOOGL",
      "unit": "달러",
      "value": 292.45,
      "change": 3.03,
      "changePct": 1.05,
      "open": 291.5,
      "high": 292.49,
      "low": 290.9,
      "asOf": "2026-12-24 09:41 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "collectedAt": "2026-12-24T23:41:21+09:00",
      "note": "",
      "marketCap": "3.51조 달러"
    },
    {
      "id": "us-msft",
      "group": "미국 시총 TOP 10",
      "name": "3. 마이크로소프트 · MSFT",
      "unit": "달러",
      "value": 464.7,
      "change": 4.49,
      "changePct": 0.98,
      "open": 465.28,
      "high": 465.98,
      "low": 463.45,
      "asOf": "2026-12-24 09:41 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "collectedAt": "2026-12-24T23:41:21+09:00",
      "note": "",
      "marketCap": "3.45조 달러"
    },
    {
      "id": "us-nvda",
      "group": "미국 시총 TOP 10",
      "name": "4. 엔비디아 · NVDA",
      "unit": "달러",
      "value": 141.74,
      "change": 0.93,
      "changePct": 0.66,
      "open": 140.02,
      "high": 142.36,
      "low": 139.88,
      "asOf": "2026-12-24 09:41 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "collectedAt": "2026-12-24T23:41:21+09:00",
      "note": "",
      "marketCap": "3.40조 달러"
    },
    {
      "id": "us-amzn",
      "group": "미국 시총 TOP 10",
      "name": "5. 아마존 · AMZN",
      "unit": "달러",
      "value": 274.5,
      "change": 1.26,
      "changePct": 0.46,
      "open": 274.66,
      "high": 275.6,
      "low": 274.15,
      "asOf": "2026-12-24 09:41 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "collectedAt": "2026-12-24T23:41:21+09:00",
      "note": "",
      "marketCap": "2.97조 달러"
    },
    {
      "id": "us-meta",
      "group": "미국 시총 TOP 10",
      "name": "6. 메타 · META",
      "unit": "달러",
      "value": 741.05,
      "change": 10.83,
      "changePct": 1.48,
      "open": 731.77,
      "high": 741.39,
      "low": 729.51,
      "asOf": "2026-12-24 09:41 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "collectedAt": "2026-12-24T23:41:21+09:00",
      "note": "",
      "marketCap": "1.92조 달러"
    },
    {
      "id": "us-avgo",
      "group": "미국 시총 TOP 10",
      "name": "7. 브로드컴 · AVGO",
      "unit": "달러",
      "value": 398.38,
      "change": -1.27,
      "changePct": -0.32,
      "open": 400.01,
      "high": 400.35,
      "low": 397.51,
      "asOf": "2026-12-24 09:41 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "collectedAt": "2026-12-24T23:41:21+09:00",
      "note": "",
      "marketCap": "1.91조 달러"
    },
    {
      "id": "us-tsla",
      "group": "미국 시총 TOP 10",
      "name": "8. 테슬라 · TSLA",
      "unit": "달러",
      "value": 395.83,
      "change": 1.81,
      "changePct": 0.46,
      "open": 399.25,
      "high": 399.5,
      "low": 394.3,
      "asOf": "2026-12-24 09:41 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "collectedAt": "2026-12-24T23:41:21+09:00",
      "note": "",
      "marketCap": "1.56조 달러"
    },
    {
      "id": "us-brkb",
      "group": "미국 시총 TOP 10",
      "name": "9. 버크셔 해서웨이 · BRK.B",
      "unit": "달러",
      "value": 587.37,
      "change": 1.95,
      "changePct": 0.33,
      "open": 586.8,
      "high": 588.3,
      "low": 586.4,
      "asOf": "2026-12-24 09:41 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "collectedAt": "2026-12-24T23:41:21+09:00",
      "note": "",
      "marketCap": "1.26조 달러"
    },
    {
      "id": "us-lly",
      "group": "미국 시총 TOP 10",
      "name": "10. 일라이 릴리 · LLY",
      "unit": "달러",
      "value": 1341.55,
      "change": 12.32,
      "changePct": 0.93,
      "open": 1334,
      "high": 1344.8,
      "low": 1332.5,
      "asOf": "2026-12-24 09:41 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "collectedAt": "2026-12-24T23:41:21+09:00",
      "note": "",
      "marketCap": "1.26조 달러"
    },
    {
      "id": "kr-005930",
      "group": "한국 시총 TOP 10",
      "name": "1. 삼성전자",
      "unit": "원",
      "value": 183900,
      "change": 3100,
      "changePct": 1.71,
      "open": 184100,
      "high": 185000,
      "low": 181600,
      "decimals": 0,
      "asOf": "2026-12-24 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "collectedAt": "2026-12-24T23:41:21+09:00",
      "note": "",
      "marketCap": "1,075조 1,306억원"
    },
    {
      "id": "kr-000660",
      "group": "한국 시총 TOP 10",
      "name": "2. SK하이닉스",
      "unit": "원",
      "value": 1175000,
      "change": -2000,
      "changePct": -0.17,
      "open": 1198000,
      "high": 1208000,
      "low": 1171000,
      "decimals": 0,
      "asOf": "2026-12-24 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "collectedAt": "2026-12-24T23:41:21+09:00",
      "note": "",
      "marketCap": "830조 4,889억원"
    },
    {
      "id": "kr-402340",
      "group": "한국 시총 TOP 10",
      "name": "3. SK스퀘어",
      "unit": "원",
      "value": 712000,
      "change": 18000,
      "changePct": 2.59,
      "open": 708000,
      "high": 727000,
      "low": 698000,
      "decimals": 0,
      "asOf": "2026-12-24 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "collectedAt": "2026-12-24T23:41:21+09:00",
      "note": "",
      "marketCap": "93조 9,299억원"
    },
    {
      "id": "kr-373220",
      "group": "한국 시총 TOP 10",
      "name": "4. LG에너지솔루션",
      "unit": "원",
      "value": 338000,
      "change": -11500,
      "changePct": -3.29,
      "open": 352500,
      "high": 352500,
      "low": 336000,
      "decimals": 0,
      "asOf": "2026-12-24 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "collectedAt": "2026-12-24T23:41:21+09:00",
      "note": "",
      "marketCap": "79조 920억원"
    },
    {
      "id": "kr-009150",
      "group": "한국 시총 TOP 10",
      "name": "5. 삼성전기",
      "unit": "원",
      "value": 932000,
      "change": 3000,
      "changePct": 0.32,
      "open": 945000,
      "high": 953000,
      "low": 927000,
      "decimals": 0,
      "asOf": "2026-12-24 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "collectedAt": "2026-12-24T23:41:21+09:00",
      "note": "",
      "marketCap": "69조 6,145억원"
    },
    {
      "id": "kr-207940",
      "group": "한국 시총 TOP 10",
      "name": "6. 삼성바이오로직스",
      "unit": "원",
      "value": 1426000,
      "change": -14000,
      "changePct": -0.97,
      "open": 1440000,
      "high": 1449000,
      "low": 1425000,
      "decimals": 0,
      "asOf": "2026-12-24 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "collectedAt": "2026-12-24T23:41:21+09:00",
      "note": "",
      "marketCap": "69조 2,479억원"
    },
    {
      "id": "kr-005380",
      "group": "한국 시총 TOP 10",
      "name": "7. 현대차",
      "unit": "원",
      "value": 326000,
      "change": 9500,
      "changePct": 3,
      "open": 320000,
      "high": 338000,
      "low": 314500,
      "decimals": 0,
      "asOf": "2026-12-24 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "collectedAt": "2026-12-24T23:41:21+09:00",
      "note": "",
      "marketCap": "66조 3,301억원"
    },
    {
      "id": "kr-032830",
      "group": "한국 시총 TOP 10",
      "name": "8. 삼성생명",
      "unit": "원",
      "value": 278500,
      "change": -2000,
      "changePct": -0.71,
      "open": 283000,
      "high": 285500,
      "low": 275500,
      "decimals": 0,
      "asOf": "2026-12-24 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "collectedAt": "2026-12-24T23:41:21+09:00",
      "note": "",
      "marketCap": "55조 7,000억원"
    },
    {
      "id": "kr-028260",
      "group": "한국 시총 TOP 10",
      "name": "9. 삼성물산",
      "unit": "원",
      "value": 321000,
      "change": 2500,
      "changePct": 0.78,
      "open": 322500,
      "high": 325000,
      "low": 318000,
      "decimals": 0,
      "asOf": "2026-12-24 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/028260"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/028260"
      },
      "collectedAt": "2026-12-24T23:41:21+09:00",
      "note": "",
      "marketCap": "52조 558억원"
    },
    {
      "id": "kr-105560",
      "group": "한국 시총 TOP 10",
      "name": "10. KB금융",
      "unit": "원",
      "value": 143700,
      "change": 1000,
      "changePct": 0.7,
      "open": 143400,
      "high": 144700,
      "low": 142800,
      "decimals": 0,
      "asOf": "2026-12-24 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "collectedAt": "2026-12-24T23:41:21+09:00",
      "note": "",
      "marketCap": "50조 9,686억원"
    }
  ],
  "news": [
    {
      "title": "수출기업 달러 매도에 환율 1335원…외환 거래량 연중 최저권",
      "press": "OBC 뉴스",
      "url": "https://news.google.com/rss/articles/CBMiakFVX3lxTE5ROVAtNnFOOS00SU9MdktaeVRidUp5RTlJMU9CNGFJakZEWkhtdllKSGRNcmR1aWszLXBKSnNTUk9VNzQxdEdSZFZrUVhyZWUwUnZwVGVmTlhzMTBITkpoV3RQMHVSSW1IZHc?oc=5",
      "publishedAt": "2026-12-24",
      "collectedAt": "2026-12-24T23:37:15+09:00"
    },
    {
      "title": "원·달러 환율, 위험선호 심리 회복에 1,330원대 중반 하락...3.5원↓",
      "press": "베타뉴스",
      "url": "https://news.google.com/rss/articles/CBMiZEFVX3lxTFB1eHJWY0x1Ym1NVkNBTzRGd1NaTjlZdUplTHNad1pKaEVZMXFta0QzVjRiRUNUU2daR1cwQnhjclRWTkV4NlpZU0tCVjc0OWZWWUJpUC1zdzI5OXU0TEJ5NmNYdDU?oc=5",
      "publishedAt": "2026-12-24",
      "collectedAt": "2026-12-24T23:37:15+09:00"
    },
    {
      "title": "[마감시황] 코스피 이틀째 상승…현대차그룹·로봇주 강세",
      "press": "자본시장뉴스",
      "url": "https://news.google.com/rss/articles/CBMiaEFVX3lxTE8yaF8zTUJUdURWX08tMk5wV0JOcDFwamZIUUd3Y083VnR3NXdXZmZRcElOc0tfd0xWTTE1VUo0cXQ1R3FidjNTbzl2VERDLVBRcGdhOEV2NGJxbjRsa1FoRG1uOGdXNERW?oc=5",
      "publishedAt": "2026-12-24",
      "collectedAt": "2026-12-24T23:37:15+09:00"
    },
    {
      "title": "[외환-마감] 산타 대신 네고…성탄절 앞두고 1,330원대서 하락",
      "press": "연합인포맥스",
      "url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE4yRzJuUGlCb0xFUm5aMjFKWG5VMnJUMm1IM2IzYmwtS20yandnbEtGVW92Z2QyejVJVDZNdWxmR2tOdmRKTVM4ck1Mdl9SX2w5T0lMcFVNMWtFV0dZa1FPVVdHeWd2WGk5dUtHQmlqVzc?oc=5",
      "publishedAt": "2026-12-24",
      "collectedAt": "2026-12-24T23:37:15+09:00"
    },
    {
      "title": "[1224마감체크] 코스피, 美-中 무역 휴전 연장에 소폭 상승... 5240선 마감",
      "press": "인포스탁데일리",
      "url": "https://news.google.com/rss/articles/CBMidkFVX3lxTE9uLUFBR1JVcWtmQkhyUDNYd0loSXVKdWdLZ09FYjV2ZHpGUzBULVYyMEdrbzZiNG5PYWVKWnNCVzlxZjNCNW1CZmNwTDNRaHo4Y25TYXIwVEh2a2I1a2lPQmpVWno3X3pPQXJTTkx5bUJTZjRVQUE?oc=5",
      "publishedAt": "2026-12-24",
      "collectedAt": "2026-12-24T23:37:15+09:00"
    },
    {
      "title": "[마감시황] 코스피, 기관 매수에 0.44% 상승...코스닥은 0.45% 하락",
      "press": "한양경제",
      "url": "https://news.google.com/rss/articles/CBMickFVX3lxTE1pUjBXc2IwX0ZFakdzN1RSQmd0NXF4dC1vRlFBUGg0M21hNnVKcUhtNy1jTGxPekYtSUQ3MmE2YkhVQjdNYkFMY09FSlhCVS1McmZLMW9YdGVzTzhHVzFYRm12a2ZHWmFZYzMwZEIxX0ViQQ?oc=5",
      "publishedAt": "2026-12-24",
      "collectedAt": "2026-12-24T23:37:15+09:00"
    },
    {
      "title": "기관 1.5조원 순매수에 코스피 이틀 연속 상승…5246.43 마감",
      "press": "https://www.theconnectmoney.com/",
      "url": "https://news.google.com/rss/articles/CBMiYEFVX3lxTE80OExHUzN0ZFBSbDd6b295S0ZWamM2X0dMYURValhkWFFGTHhxaE4yczVyR1YtczA2b2dVWEtiX3FBSlNab0JaZmh3c2RUa2FHbW9DWjAwLUVkb29LR0ZMWg?oc=5",
      "publishedAt": "2026-12-24",
      "collectedAt": "2026-12-24T23:37:15+09:00"
    },
    {
      "title": "원·달러 환율 1,335.4원 마감…미·중 무역휴전 연장에 하락",
      "press": "산경투데이",
      "url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE9wQUpLcGlwWWhvb0NMSU9Femc3eXpNQ3hYWi1EdE9hOF90ZVdJeE9xNl8zM3ZsU0pkSGYtdklCQk1tUmV1cllLZXowVmhnNXQ1Nk42Uzlhei1IRm5PS1BNS1k1VS1XblFMajZjMEZiZFHSAXRBVV95cUxQcHRkaEh4UW84akQtaXhEQjd1QnJ0Mzk1Mm5SYnFFdV9JaElzUzdYQ2NTdmRkQi1VYW5IZEMtTDFPX2t1c01xMGtJYmFtUEYybDRNdXNjQnNFNVFSTVl6Zk5yRlByZDdPRFRhSmU4WmotYkF0SQ?oc=5",
      "publishedAt": "2026-12-24",
      "collectedAt": "2026-12-24T23:37:15+09:00"
    },
    {
      "title": "[마감시황] 코스피 0.44% 상승 5246.43 마감…이틀 연속 올랐지만 '찔끔'",
      "press": "폴리뉴스 Polinews",
      "url": "https://news.google.com/rss/articles/CBMibkFVX3lxTE1ESGZJazJJZktxdWpxbVRhZF9EZ1hkaEdCYU1qZVNPNFhIYkJhSm9TbkxHS0h1M1N4WHgtWHhMeTlJNjQ3T2VlcEZTVU1zY0g3WkFua1VXTHRSVDh5TXN0U19YRTZkS3luemU3UjRB?oc=5",
      "publishedAt": "2026-12-24",
      "collectedAt": "2026-12-24T23:37:15+09:00"
    },
    {
      "title": "[마감시황]코스피, 미·중 무역휴전 연장에 0.44% 상승…코스닥은 하락",
      "press": "남도일보",
      "url": "https://news.google.com/rss/articles/CBMibEFVX3lxTE1HWksyNU0ybW1XeDhfWHczT0txSzYxSzd0UWc2b0oyVEE3dWJ2bDRGcGxqdlFZcGl4SnFCV2t6QXVtUWY1VVhFV2ZRWlAtTkdudWZfdUFZcUVLRG5WUFBJU0htTFlmd19DcWo5UdIBcEFVX3lxTE9obVRaWGNsRzJkWmg1Y09mUkYxOVA3OUxsSGVvaXhDYkd4T2Z5VGhwY0VQYTg0SWlLZlEwb3JQOGVRRjdJRjluWmZ2TFpza3dITW9nY2ZaNDRZclc2UC14T1VrSm1UeFZTQUcyTExCSDM?oc=5",
      "publishedAt": "2026-12-24",
      "collectedAt": "2026-12-24T23:37:15+09:00"
    },
    {
      "title": "[마감시황] 코스피, 기관 1.5조원 순매수에 강보합…5240선 마감",
      "press": "뉴스핌",
      "url": "https://news.google.com/rss/articles/CBMiXEFVX3lxTE5tVG5yckpFRWtMV3k0ekJwdVNQNUlHTU9hUF92Q0JjMDNyWGVmd1FVSUlhcnVmR29lUmFzZE9FQU8tWEVLUV9Ld1VHdWtMbGRGV3ZqUktXcGJtM1NU?oc=5",
      "publishedAt": "2026-12-24",
      "collectedAt": "2026-12-24T23:37:15+09:00"
    },
    {
      "title": "[마감시황] 성탄절 앞두고…기관 1.5조 순매수에 코스피 0.4% 상승",
      "press": "한국경제",
      "url": "https://news.google.com/rss/articles/CBMiWkFVX3lxTFA1RmE5U3owOVlqZlhYQmtmem8zVjA0emRSUDctRUM4eFB0LUdsLVNGYUJLLXE4V2NaRnp1aWRNVTZSaGo4N0dvTXd0V2wzQ0NoOUktRXduOU1mQQ?oc=5",
      "publishedAt": "2026-12-24",
      "collectedAt": "2026-12-24T23:37:15+09:00"
    },
    {
      "title": "Wall St Week Ahead Investors eye Fed minutes to close out volatile US stocks year",
      "press": "Reuters",
      "url": "https://news.google.com/rss/articles/CBMiwAFBVV95cUxQRWphYURCLU93bWx4YWhhN1Vib1JmSy1ZSmRBTExEdnFDcFA4U2VjSmJNNVd6bkNncWptbXBvN0lGUHIwWEl5ZF94U0JJYVJmTmdscFB3RTlrOWdrOXVWWDdvM3VmQkdCejFGTTRObHo4WENsMHVydEtmUFo0US1qY21OV0J6OVVad1JicUxBNk5sLWtmQ3dUOHZyRmh2QW1ORVg3X1MyeTZyMWhER05EYmNYTldrWDNYOFZpOUxWaTI?oc=5",
      "publishedAt": "2026-12-24",
      "collectedAt": "2026-12-24T23:37:15+09:00"
    },
    {
      "title": "Wall Street Eyes Santa Rally As Taiwan Stocks Lag Behind South Korea, Japan And China",
      "press": "TradingView",
      "url": "https://news.google.com/rss/articles/CBMi3gFBVV95cUxQNU9VMUJ0TVZlbmxJVFYza1loLXlfOEtkZVhKYUlLV203c3FwaXRKNW1fc3pJV3NoZnhGNnctMXc2aEc5Sm5yYUF3bW95MTdYejJRamgyRjFDQVFmSWNCaWxybTdFWkcybWpyNEU5V0xoQkN5Z1lycFNIc3NGaHA2RW0yWUxuLXl5bGR6S0ZETmlEQUd1VHYtZV9ROUVYbzZDbTlSbkNJejVDeUx5NVROWlctUTZtRE8zX3Nadm92S3REQkFsUnd2Nk5YYnB0eWM1NVJSd1VVLUhrc2ZUVlE?oc=5",
      "publishedAt": "2026-12-24",
      "collectedAt": "2026-12-24T23:37:15+09:00"
    },
    {
      "title": "Wall St ends higher on Nvidia but trade choppy as inflation data spurs caution",
      "press": "Reuters",
      "url": "https://news.google.com/rss/articles/CBMiqwFBVV95cUxNRkh3N2FNMUlBWm9nSTJVYlRjeUpiUGlZYm9BZ1ozVXhkMFFzRU02VFVzejBEYlBkMW40dFl4WUxvUEd4N25WVUttTGUzbE9nY0lLZkZPMFFqSWl4cVhWcVZHd1l4QW1scnNYREZJWkZmSUNocVkyeThEbUVEYmR4MEwwZVEwMGdyS2w4WTVuRTZkSmNsS1VWeVpOSWlNRWk0a3ZUMXRyRzlwVEE?oc=5",
      "publishedAt": "2026-12-24",
      "collectedAt": "2026-12-24T23:37:15+09:00"
    }
  ]
};
