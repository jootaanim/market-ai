// 시황 현황판 숫자 파일 (GitHub Actions가 5분마다 자동 생성)
// - 시세: CNBC 시세 데이터(지연 시세일 수 있음), 뉴스: Google 뉴스 RSS
// - 가져오지 못한 지표는 이전 값을 그대로 두며, 그 값의 asOf·collectedAt이 함께 남는다.
window.MARKET_DATA = {
  "generatedAt": "2026-12-10T13:25:49+09:00",
  "metrics": [
    {
      "id": "kospi",
      "group": "주식",
      "name": "코스피",
      "unit": "pt",
      "value": 5381.91,
      "change": 121.03,
      "changePct": 2.3,
      "open": 5424.23,
      "high": 5445.97,
      "low": 5292.49,
      "asOf": "2026-12-10 13:05 장중 (한국 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "collectedAt": "2026-12-10T13:25:49+09:00",
      "note": ""
    },
    {
      "id": "kosdaq",
      "group": "주식",
      "name": "코스닥",
      "unit": "pt",
      "value": 736.41,
      "change": 11.78,
      "changePct": 1.63,
      "open": 740.9,
      "high": 746.43,
      "low": 721.36,
      "asOf": "2026-12-10 13:05 장중 (한국 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "collectedAt": "2026-12-10T13:25:49+09:00",
      "note": ""
    },
    {
      "id": "sp500",
      "group": "주식",
      "name": "S&P 500",
      "unit": "pt",
      "value": 7258.07,
      "change": 0.99,
      "changePct": 0.01,
      "open": 7239.39,
      "high": 7287.51,
      "low": 7157.31,
      "asOf": "2026-12-09 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "collectedAt": "2026-12-10T13:25:49+09:00",
      "note": ""
    },
    {
      "id": "nasdaq",
      "group": "주식",
      "name": "나스닥 종합",
      "unit": "pt",
      "value": 24063.38,
      "change": 37.28,
      "changePct": 0.16,
      "open": 23920.44,
      "high": 24159.43,
      "low": 23674.98,
      "asOf": "2026-12-09 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "collectedAt": "2026-12-10T13:25:49+09:00",
      "note": ""
    },
    {
      "id": "dow",
      "group": "주식",
      "name": "다우 존스",
      "unit": "pt",
      "value": 50735.17,
      "change": -3.63,
      "changePct": -0.01,
      "open": 50634.43,
      "high": 50979.72,
      "low": 50151.32,
      "asOf": "2026-12-09 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "collectedAt": "2026-12-10T13:25:49+09:00",
      "note": ""
    },
    {
      "id": "ndx",
      "group": "주식",
      "name": "나스닥 100",
      "unit": "pt",
      "value": 26852.44,
      "change": 161.06,
      "changePct": 0.6,
      "open": 26573.71,
      "high": 26914.26,
      "low": 26352.26,
      "asOf": "2026-12-09 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "collectedAt": "2026-12-10T13:25:49+09:00",
      "note": ""
    },
    {
      "id": "usdkrw",
      "group": "환율",
      "name": "원/달러 (USD)",
      "unit": "원",
      "value": 1319.1,
      "change": 1.03,
      "changePct": 0.08,
      "open": 1317.31,
      "high": 1322.1,
      "low": 1315.86,
      "asOf": "2026-12-09 23:25 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "collectedAt": "2026-12-10T13:25:49+09:00",
      "note": ""
    },
    {
      "id": "jpykrw",
      "group": "환율",
      "name": "원/엔 (100엔)",
      "unit": "원",
      "value": 818.76,
      "change": 0.29,
      "changePct": 0.04,
      "open": 818.22,
      "high": 822.17,
      "low": 816.97,
      "asOf": "2026-12-09 23:25 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "collectedAt": "2026-12-10T13:25:49+09:00",
      "note": ""
    },
    {
      "id": "eurkrw",
      "group": "환율",
      "name": "원/유로 (EUR)",
      "unit": "원",
      "value": 1434.92,
      "change": -0.19,
      "changePct": -0.01,
      "open": 1435.25,
      "high": 1439.31,
      "low": 1432,
      "asOf": "2026-12-09 23:25 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "collectedAt": "2026-12-10T13:25:49+09:00",
      "note": ""
    },
    {
      "id": "us10y",
      "group": "채권금리",
      "name": "미국 국채 10년",
      "unit": "%",
      "value": 4.943,
      "change": 0.006,
      "changePct": "확인 필요",
      "open": 4.963,
      "high": 4.967,
      "low": 4.925,
      "asOf": "2026-12-09 23:25 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "collectedAt": "2026-12-10T13:25:49+09:00",
      "note": "금리는 등락률 미사용"
    },
    {
      "id": "kr3y",
      "group": "채권금리",
      "name": "한국 국고채 3년",
      "unit": "%",
      "value": 3.617,
      "change": 0.022,
      "changePct": "확인 필요",
      "open": 3.617,
      "high": 3.626,
      "low": 3.601,
      "asOf": "2026-12-10 13:16 시세 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "collectedAt": "2026-12-10T13:25:49+09:00",
      "note": "금리는 등락률 미사용"
    },
    {
      "id": "krcorp3y",
      "group": "채권금리",
      "name": "한국 회사채 3년 (AA-)",
      "unit": "%",
      "value": 4.314,
      "change": -0.041,
      "changePct": "확인 필요",
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-09 일별 금리 (한국은행)",
      "source": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "ohlcSource": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "collectedAt": "2026-12-10T13:25:49+09:00",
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
      "asOf": "2026-12-07 일별 금리 (한국은행)",
      "source": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "ohlcSource": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "collectedAt": "2026-12-10T13:25:49+09:00",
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
      "value": 3.875,
      "change": 0,
      "changePct": "확인 필요",
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-10 월별 정책금리 (한국은행 ECOS)",
      "source": {
        "name": "한국은행 ECOS (국제 주요국 정책금리)",
        "url": "https://ecos.bok.or.kr/"
      },
      "ohlcSource": {
        "name": "한국은행 ECOS (국제 주요국 정책금리)",
        "url": "https://ecos.bok.or.kr/"
      },
      "collectedAt": "2026-12-10T13:25:49+09:00",
      "note": "연준(FOMC) 결정 시에만 변경 · 월별 자료 · 시가·고가·저가 없음",
      "history": [
        {
          "value": 3.875,
          "ym": "2026-09"
        },
        {
          "value": 3.625,
          "ym": "2025-12"
        },
        {
          "value": 3.875,
          "ym": "2025-10"
        }
      ]
    },
    {
      "id": "gold",
      "group": "원자재",
      "name": "금",
      "unit": "달러/oz",
      "value": 3808,
      "change": 6.2,
      "changePct": 0.16,
      "open": 3857.7,
      "high": 3867.1,
      "low": 3776.7,
      "asOf": "2026-12-09 23:15 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "collectedAt": "2026-12-10T13:25:49+09:00",
      "note": ""
    },
    {
      "id": "silver",
      "group": "원자재",
      "name": "은",
      "unit": "달러/oz",
      "value": 45.76,
      "change": -0.13,
      "changePct": -0.29,
      "open": 47.05,
      "high": 47.27,
      "low": 44.98,
      "asOf": "2026-12-09 23:15 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "collectedAt": "2026-12-10T13:25:49+09:00",
      "note": ""
    },
    {
      "id": "wti",
      "group": "원자재",
      "name": "WTI 유가",
      "unit": "달러/배럴",
      "value": 81.92,
      "change": -0.09,
      "changePct": -0.11,
      "open": 82.36,
      "high": 82.38,
      "low": 81.21,
      "asOf": "2026-12-09 23:15 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "collectedAt": "2026-12-10T13:25:49+09:00",
      "note": ""
    },
    {
      "id": "btc",
      "group": "암호화폐",
      "name": "비트코인",
      "unit": "달러",
      "value": 48854.25,
      "change": -1301.5,
      "changePct": -2.59,
      "open": 50140,
      "high": 50631.75,
      "low": 48733.5,
      "asOf": "2026-12-09 23:25 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "collectedAt": "2026-12-10T13:25:49+09:00",
      "note": ""
    },
    {
      "id": "eth",
      "group": "암호화폐",
      "name": "이더리움",
      "unit": "달러",
      "value": 1482.21,
      "change": -21.93,
      "changePct": -1.46,
      "open": 1502.73,
      "high": 1515.92,
      "low": 1467.3,
      "asOf": "2026-12-09 23:25 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "collectedAt": "2026-12-10T13:25:49+09:00",
      "note": ""
    },
    {
      "id": "bnb",
      "group": "암호화폐",
      "name": "BNB",
      "unit": "달러",
      "value": 450.89,
      "change": 6.59,
      "changePct": 1.48,
      "open": 444.3,
      "high": 467,
      "low": 443.9,
      "asOf": "2026-12-10 13:25 시세 (한국 시간, 24시간 기준)",
      "source": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "ohlcSource": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "collectedAt": "2026-12-10T13:25:49+09:00",
      "note": "USDT 기준 시세"
    },
    {
      "id": "us-aapl",
      "group": "미국 시총 TOP 10",
      "name": "1. 애플 · AAPL",
      "unit": "달러",
      "value": 352.27,
      "change": -1.78,
      "changePct": -0.5,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-09 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "collectedAt": "2026-12-10T13:25:49+09:00",
      "note": "",
      "marketCap": "5.12조 달러"
    },
    {
      "id": "us-msft",
      "group": "미국 시총 TOP 10",
      "name": "2. 마이크로소프트 · MSFT",
      "unit": "달러",
      "value": 457.89,
      "change": -18.99,
      "changePct": -3.98,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-09 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "collectedAt": "2026-12-10T13:25:49+09:00",
      "note": "",
      "marketCap": "3.40조 달러"
    },
    {
      "id": "us-googl",
      "group": "미국 시총 TOP 10",
      "name": "3. 알파벳 · GOOGL",
      "unit": "달러",
      "value": 282.54,
      "change": -2.01,
      "changePct": -0.71,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-09 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "collectedAt": "2026-12-10T13:25:49+09:00",
      "note": "",
      "marketCap": "3.39조 달러"
    },
    {
      "id": "us-nvda",
      "group": "미국 시총 TOP 10",
      "name": "4. 엔비디아 · NVDA",
      "unit": "달러",
      "value": 132.82,
      "change": 2.96,
      "changePct": 2.28,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-09 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "collectedAt": "2026-12-10T13:25:49+09:00",
      "note": "",
      "marketCap": "3.20조 달러"
    },
    {
      "id": "us-amzn",
      "group": "미국 시총 TOP 10",
      "name": "5. 아마존 · AMZN",
      "unit": "달러",
      "value": 257.55,
      "change": -1.88,
      "changePct": -0.72,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-09 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "collectedAt": "2026-12-10T13:25:49+09:00",
      "note": "",
      "marketCap": "2.79조 달러"
    },
    {
      "id": "us-meta",
      "group": "미국 시총 TOP 10",
      "name": "6. 메타 · META",
      "unit": "달러",
      "value": 651.17,
      "change": -9.45,
      "changePct": -1.43,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-09 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "collectedAt": "2026-12-10T13:25:49+09:00",
      "note": "",
      "marketCap": "1.69조 달러"
    },
    {
      "id": "us-avgo",
      "group": "미국 시총 TOP 10",
      "name": "7. 브로드컴 · AVGO",
      "unit": "달러",
      "value": 316.37,
      "change": 4.33,
      "changePct": 1.39,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-09 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "collectedAt": "2026-12-10T13:25:49+09:00",
      "note": "",
      "marketCap": "1.51조 달러"
    },
    {
      "id": "us-tsla",
      "group": "미국 시총 TOP 10",
      "name": "8. 테슬라 · TSLA",
      "unit": "달러",
      "value": 349.02,
      "change": -15.68,
      "changePct": -4.3,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-09 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "collectedAt": "2026-12-10T13:25:49+09:00",
      "note": "",
      "marketCap": "1.38조 달러"
    },
    {
      "id": "us-lly",
      "group": "미국 시총 TOP 10",
      "name": "9. 일라이 릴리 · LLY",
      "unit": "달러",
      "value": 1407.69,
      "change": -16.41,
      "changePct": -1.15,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-09 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "collectedAt": "2026-12-10T13:25:49+09:00",
      "note": "",
      "marketCap": "1.32조 달러"
    },
    {
      "id": "us-brkb",
      "group": "미국 시총 TOP 10",
      "name": "10. 버크셔 해서웨이 · BRK.B",
      "unit": "달러",
      "value": 571.49,
      "change": -5.88,
      "changePct": -1.02,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-09 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "collectedAt": "2026-12-10T13:25:49+09:00",
      "note": "",
      "marketCap": "1.23조 달러"
    },
    {
      "id": "kr-005930",
      "group": "한국 시총 TOP 10",
      "name": "1. 삼성전자",
      "unit": "원",
      "value": 187500,
      "change": 5100,
      "changePct": 2.8,
      "open": 188900,
      "high": 191800,
      "low": 184100,
      "decimals": 0,
      "asOf": "2026-12-10 13:25 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "collectedAt": "2026-12-10T13:25:49+09:00",
      "note": "",
      "marketCap": "1,096조 1,772억원"
    },
    {
      "id": "kr-000660",
      "group": "한국 시총 TOP 10",
      "name": "2. SK하이닉스",
      "unit": "원",
      "value": 1280000,
      "change": 51000,
      "changePct": 4.15,
      "open": 1305000,
      "high": 1315000,
      "low": 1250000,
      "decimals": 0,
      "asOf": "2026-12-10 13:25 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "collectedAt": "2026-12-10T13:25:49+09:00",
      "note": "",
      "marketCap": "904조 7,028억원"
    },
    {
      "id": "kr-402340",
      "group": "한국 시총 TOP 10",
      "name": "3. SK스퀘어",
      "unit": "원",
      "value": 749000,
      "change": 12000,
      "changePct": 1.63,
      "open": 774000,
      "high": 779000,
      "low": 730000,
      "decimals": 0,
      "asOf": "2026-12-10 13:25 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "collectedAt": "2026-12-10T13:25:49+09:00",
      "note": "",
      "marketCap": "98조 8,111억원"
    },
    {
      "id": "kr-373220",
      "group": "한국 시총 TOP 10",
      "name": "4. LG에너지솔루션",
      "unit": "원",
      "value": 341500,
      "change": 9000,
      "changePct": 2.71,
      "open": 333000,
      "high": 345000,
      "low": 332500,
      "decimals": 0,
      "asOf": "2026-12-10 13:25 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "collectedAt": "2026-12-10T13:25:49+09:00",
      "note": "",
      "marketCap": "79조 9,110억원"
    },
    {
      "id": "kr-009150",
      "group": "한국 시총 TOP 10",
      "name": "5. 삼성전기",
      "unit": "원",
      "value": 968500,
      "change": 21500,
      "changePct": 2.27,
      "open": 994000,
      "high": 1011000,
      "low": 950000,
      "decimals": 0,
      "asOf": "2026-12-10 13:25 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "collectedAt": "2026-12-10T13:25:49+09:00",
      "note": "",
      "marketCap": "72조 3,408억원"
    },
    {
      "id": "kr-207940",
      "group": "한국 시총 TOP 10",
      "name": "6. 삼성바이오로직스",
      "unit": "원",
      "value": 1474000,
      "change": 44000,
      "changePct": 3.08,
      "open": 1444000,
      "high": 1477000,
      "low": 1391000,
      "decimals": 0,
      "asOf": "2026-12-10 13:25 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "collectedAt": "2026-12-10T13:25:49+09:00",
      "note": "",
      "marketCap": "71조 5,788억원"
    },
    {
      "id": "kr-005380",
      "group": "한국 시총 TOP 10",
      "name": "7. 현대차",
      "unit": "원",
      "value": 279000,
      "change": 4500,
      "changePct": 1.64,
      "open": 279000,
      "high": 283000,
      "low": 274500,
      "decimals": 0,
      "asOf": "2026-12-10 13:25 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "collectedAt": "2026-12-10T13:25:49+09:00",
      "note": "",
      "marketCap": "56조 7,672억원"
    },
    {
      "id": "kr-032830",
      "group": "한국 시총 TOP 10",
      "name": "8. 삼성생명",
      "unit": "원",
      "value": 281500,
      "change": 3500,
      "changePct": 1.26,
      "open": 283000,
      "high": 288500,
      "low": 276000,
      "decimals": 0,
      "asOf": "2026-12-10 13:25 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "collectedAt": "2026-12-10T13:25:49+09:00",
      "note": "",
      "marketCap": "56조 3,000억원"
    },
    {
      "id": "kr-105560",
      "group": "한국 시총 TOP 10",
      "name": "9. KB금융",
      "unit": "원",
      "value": 153500,
      "change": -600,
      "changePct": -0.39,
      "open": 157100,
      "high": 157500,
      "low": 152200,
      "decimals": 0,
      "asOf": "2026-12-10 13:25 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "collectedAt": "2026-12-10T13:25:49+09:00",
      "note": "",
      "marketCap": "54조 4,446억원"
    },
    {
      "id": "kr-068270",
      "group": "한국 시총 TOP 10",
      "name": "10. 셀트리온",
      "unit": "원",
      "value": 222500,
      "change": 500,
      "changePct": 0.23,
      "open": 221500,
      "high": 223000,
      "low": 218500,
      "decimals": 0,
      "asOf": "2026-12-10 13:25 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/068270"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/068270"
      },
      "collectedAt": "2026-12-10T13:25:49+09:00",
      "note": "",
      "marketCap": "51조 6,487억원"
    }
  ],
  "news": [
    {
      "title": "美 금리 인상에 급락하던 뉴욕증시…워시 '물가 진정' 발언에 혼조 마감",
      "press": "데일리안",
      "url": "https://news.google.com/rss/articles/CBMilwJBVV95cUxOY1dMeUxfUDdOTUhXQjJyQnNBbWVXcTFZbzNSaWNkSTA3SmVoTEV5MFpyNGVwWkY3bWpjUE9UbnNEczMwNFZvSzJjWDh0U20zYnRRRmdlV2N5RG8zaXFzMnJoVUs1UFd1b000STNrd2xjaU9mYXNZaVZ4Tko5bTV2NC1OZWdYVmRlaEt3NF9zY29IMjJ3ejJ5WHMzdnVKMkItTWFzNUVJcUlENDQ2QlN6Mm5iNldoeU5DdmVKb0VDejJlR05ZV3Z4YU9LYlAwdDhWX240aTgzcGI0UnA2LVhLX1hhVEUyQWNTMUcxS0VxMUhPMmVJcHpsZ3NsdXFVMkVaRVR5ZE5nMU1NYXJQMzQ0VGVCY2w4cFU?oc=5",
      "publishedAt": "2026-12-10",
      "collectedAt": "2026-12-10T13:25:49+09:00"
    },
    {
      "title": "[뉴욕 증시] 美 연준 0.25bp 금리 인상 … 3대 지수 보합권 마감",
      "press": "한양경제",
      "url": "https://news.google.com/rss/articles/CBMickFVX3lxTFB2V0ZhbF9IbHJaa2pfN1lEeW9DMnNTTy1XNkR5M0o1alR0WG4zWmp0ekxpdnFPM1pMcDNacnhCTzlwZ2l6QVNQUnh3UURYUWVfRWN0dk56cEpibWl1MHBoR0JfZG0yZUNVNHBjeUhLTldPQQ?oc=5",
      "publishedAt": "2026-12-10",
      "collectedAt": "2026-12-10T13:25:49+09:00"
    },
    {
      "title": "美 연준 금리 인상에 3대 지수 보합권 마감 [뉴욕증시]",
      "press": "매일경제",
      "url": "https://news.google.com/rss/articles/CBMiUkFVX3lxTE4xMVhJSDFia2Z6a2hvcFd1RDI2Tmk4NHZ4QXRYQzAzYlBOS0VvY3dnTEVxTjZkWXktZWpvNlBuVXFyUlBnQlJZTVVfcEJ3QzNYckE?oc=5",
      "publishedAt": "2026-12-10",
      "collectedAt": "2026-12-10T13:25:49+09:00"
    },
    {
      "title": "[개장시황] 엔비디아發 안도 랠리…코스피 3% 급등 5400선 안착 시도",
      "press": "뉴스핌",
      "url": "https://news.google.com/rss/articles/CBMiXEFVX3lxTE5JeUhlWVh4T0xlaGFIYlN2Z0tGc0NqbjN2UV9SSUlzYWduN1ZRUHdHVEpHZ2Z5eGRoNWluYnBpN1RIUmlkRU56VGV2OEpBanRfTGdCLXlzQ2FNc19j?oc=5",
      "publishedAt": "2026-12-10",
      "collectedAt": "2026-12-10T13:25:49+09:00"
    },
    {
      "title": "뉴욕증시, 연준 금리 인상에 보합권 마감…다우 0.01% 하락",
      "press": "시사뉴스",
      "url": "https://news.google.com/rss/articles/CBMiY0FVX3lxTFA3dWJaekxpbEZKa0Qyak9abFpmblY0dHhkOXZxZ2hKajZrdHJ0Wkg0Tk9NdjM2R3hfelIwQnhJbVpGcE9aSTNTazNtQ0tzOVlnU1hUby1ncmMyVHk2SlQwbFo2QQ?oc=5",
      "publishedAt": "2026-12-10",
      "collectedAt": "2026-12-10T13:25:49+09:00"
    },
    {
      "title": "[오늘의 원화] 달러-원 1,320.5원 출발…전 거래일 마감보다 0.6원 높게",
      "press": "토큰포스트",
      "url": "https://news.google.com/rss/articles/CBMiWEFVX3lxTE8wNkFIZ3VELTlSSmxoV21uYklyaXlXRFdEdWhpV0F0V1VvZzhLa3VUX200YTJjbHdFV3Y3SFF6MW02ZFA3ZXJYaEtGM0JaNU96ZElPZk8wSHbSAV5BVV95cUxQb1J2SXdqWllnSVdkSzNIRGtPM09pR3RvYXg0UnJLZ25oWmw3M0dmanNaZk95MXlQOW1EZ19INHAzbjNhX0E4N3lVWjZid0RvazAtTzd2SWx1Qk1PM3Rn?oc=5",
      "publishedAt": "2026-12-10",
      "collectedAt": "2026-12-10T13:25:49+09:00"
    },
    {
      "title": "美 연준 금리 0.25%p 인상에도 뉴욕증시 혼조 마감…반도체지수 3.29% 급등",
      "press": "스페셜타임스",
      "url": "https://news.google.com/rss/articles/CBMic0FVX3lxTE5sMEZRLVVTX20wX1BSWG9MTHdRb0xfcmFUc2dxWjZBbENuOUpSU3ctVlFyLTVrWXdJa0R3VmJRQTRpRm8xOVNRaDk3alhBRmcxODBCeno3bi15U2o5dEdJSi1RTGs0c1ZuUzRyaWNJUFd2NVk?oc=5",
      "publishedAt": "2026-12-10",
      "collectedAt": "2026-12-10T13:25:49+09:00"
    },
    {
      "title": "美증시, 워시 발언에 혼조 마감…반도체주 일제히 '반등'",
      "press": "뉴스톱",
      "url": "https://news.google.com/rss/articles/CBMiXkFVX3lxTFBORzBBQkFsXzk5TDI1VklrSkdkbzEzWkQweDh1NTFNbGpvc0MzRHRaRWNLb3lsVWIydGdwWHh1aDhDd0k3UG5aVHVqQXFDY213T2hWUTBSUk5EMEZTTkE?oc=5",
      "publishedAt": "2026-12-10",
      "collectedAt": "2026-12-10T13:25:49+09:00"
    },
    {
      "title": "뉴욕증시, 매파 연준에 출렁…낙폭 만회하며 보합권 마감",
      "press": "OBS경인TV",
      "url": "https://news.google.com/rss/articles/CBMibkFVX3lxTFBMVG9MczFpUW11R19WQnpfZEY1WFFVVXlxVXBGS3NGTTdETExYcGIySjhhRS1MYU1va25POGdpSFJrNzlGS09JN3dHTWdvbVVtUWg4NFg5dGh1VVdFSFhSb3dVbjRoRTBPYmoyS3lR?oc=5",
      "publishedAt": "2026-12-10",
      "collectedAt": "2026-12-10T13:25:49+09:00"
    },
    {
      "title": "뉴욕증시, FOMC 매파적 점도표 소화 혼조 마감···마이크론 11% 급등",
      "press": "글로벌E",
      "url": "https://news.google.com/rss/articles/CBMia0FVX3lxTFB4N0RMelF5ZXpSM1RYOEIyYXV0bGRxd3dfcVZRVlFMRFYySVpXQS1vaFB2TVpTY19hRkZDbkJlcUlGN0dObUgtUTF0UmtFczBjXzA2WHdZVEdPRG9wcXJwRWxTazBOUkxyOFJv0gFvQVVfeXFMTWtEcUp5a3hudUExQjVxbGFvS0VzLTgzQm9sNTRUZTRDZzJtZ1RGZ05XYmh0c1pSdERKSE5rTGUwZ3pmRnlmMjdWNTBJTXdROTRTU3kyYUQ1NVRWbmpEVjB3TlJROGl5M1dpa0IxeVd3?oc=5",
      "publishedAt": "2026-12-10",
      "collectedAt": "2026-12-10T13:25:49+09:00"
    },
    {
      "title": "[마감 시황] 코스피, FOMC 경계감에 5223.94 마감…외국인·기관 동반 매도",
      "press": "폴리뉴스 Polinews",
      "url": "https://news.google.com/rss/articles/CBMibkFVX3lxTFB2QU83enYyUklIRFlFcWVKMmhWb1JjT0FWQ05ISzZtbVdEN2dST0JuTUFMS0hzYzJaUTAtYkZ5elBQNFlFdm82c0VQX2NKcVBtN1VaZXZyRm4xNDBfeVJCd1NQQzJOb0V1eVJTQml3?oc=5",
      "publishedAt": "2026-12-09",
      "collectedAt": "2026-12-10T13:25:49+09:00"
    },
    {
      "title": "[외환-마감] FOMC 보고 가자…1,310원 후반대 제자리걸음",
      "press": "연합인포맥스",
      "url": "https://news.google.com/rss/articles/CBMicEFVX3lxTFBjUUNLSElMQXZWU1FDdDFDLTZBcVZqRlVFYVdja1F6U2pZV0FHTFJMbjBlczdqWnFCWGYta0ZZaThqaE5wcXFoem5iLThPVkxSamk5WTRSbGhuNjcxZGVCVk5KWng1QldtQmZ0WWVWR0U?oc=5",
      "publishedAt": "2026-12-09",
      "collectedAt": "2026-12-10T13:25:49+09:00"
    },
    {
      "title": "THE CLOSING BELL: Wall Street swings sharply on worries about interest rates but ends nearly exactly where it began",
      "press": "WPTF",
      "url": "https://news.google.com/rss/articles/CBMiT0FVX3lxTFA2eFJCZklULTVZcmlQa0pZdDRGYXBEUTVwcmowQ2cxLTU5NFNPSXdENDdtUURMc1M3TWttYmVqX0IzZDRpbFlIWGFWMmRaZ0k?oc=5",
      "publishedAt": "2026-12-10",
      "collectedAt": "2026-12-10T13:25:49+09:00"
    },
    {
      "title": "Rivian Stock Fell as Much as 10% During Its Last AI Day, Then Jumped 37% in 6 Trading Days. I Drive an R1S, and Here's What I'm Watching at Today's 1 PM Event",
      "press": "24/7 Wall St.",
      "url": "https://news.google.com/rss/articles/CBMinwJBVV95cUxPOEJJU19fSlNXRG11Q3BlTlk4R3kxSmJ2SjNSM1ZkR3JtempZcnhENlRuTW03ZEd2MmJvbkd2eG5Xc1lZdGJGb2hTMzRYYmxsSklNVXZrVEFLc2VKNGJDQTNoTXBuektVRDdRZzhsa1c3b1hRUExmN2NwRUkzTFRpNW1uVDFITEo2UGdrRGdZUURKT2syTExYVkhiaEJQZEhaLVljWDZVREpjbFhYVmlaOUpoQXp0Q3ZGNXo0a2hCVTlxdklldmpOZExUYXRYT1lfUHZKWXY5aHZOMC01djc2UHE4c04xdlh1V2l5MDEyRTN6VU5vZXBxTXAyQnlESTNTNGhyYlQtaTJ5VW1jaVpYOU1hSU9ISW9UU2RkZ1dhNA?oc=5",
      "publishedAt": "2026-12-10",
      "collectedAt": "2026-12-10T13:25:49+09:00"
    },
    {
      "title": "Wall Street sees the Fed walking a tightrope on rates after hikes",
      "press": "Reuters",
      "url": "https://news.google.com/rss/articles/CBMiowFBVV95cUxNQ1pJVUVtNUNpMUhlN1ljVF9adF9nVlNVNXMtYjdBWTdOSm9FY2Y4SGFFQVJtQ0oyVExZVEM4VlBhSndsWkcwM2R0QU5lQmItQ2k4LW1Jd0dBSnI3RDVsSDB2Wjd5VXduNjc1SVp6VTBFUmxlZkd6UDNSLUYzSTVNSHJjSVdqUWNoby1XbDdYUzZwd0RyR3lna3JYQTY4cFFPbWFz?oc=5",
      "publishedAt": "2026-12-09",
      "collectedAt": "2026-12-10T13:25:49+09:00"
    }
  ]
};
