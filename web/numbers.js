// 시황 현황판 숫자 파일 (GitHub Actions가 5분마다 자동 생성)
// - 시세: CNBC 시세 데이터(지연 시세일 수 있음), 뉴스: Google 뉴스 RSS
// - 가져오지 못한 지표는 이전 값을 그대로 두며, 그 값의 asOf·collectedAt이 함께 남는다.
window.MARKET_DATA = {
  "generatedAt": "2026-12-30T17:43:12+09:00",
  "metrics": [
    {
      "id": "kospi",
      "group": "주식",
      "name": "코스피",
      "unit": "pt",
      "value": 5177.8,
      "change": -60.64,
      "changePct": -1.16,
      "open": 5160.62,
      "high": 5188.46,
      "low": 5137.86,
      "asOf": "2026-12-30 종가 (한국 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "collectedAt": "2026-12-30T17:43:12+09:00",
      "note": ""
    },
    {
      "id": "kosdaq",
      "group": "주식",
      "name": "코스닥",
      "unit": "pt",
      "value": 779.11,
      "change": 17.31,
      "changePct": 2.27,
      "open": 758.84,
      "high": 779.21,
      "low": 758.66,
      "asOf": "2026-12-30 종가 (한국 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "collectedAt": "2026-12-30T17:43:12+09:00",
      "note": ""
    },
    {
      "id": "sp500",
      "group": "주식",
      "name": "S&P 500",
      "unit": "pt",
      "value": 7393.4,
      "change": -25.57,
      "changePct": -0.34,
      "open": 7406.85,
      "high": 7418.03,
      "low": 7376.74,
      "asOf": "2026-12-29 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "collectedAt": "2026-12-30T17:43:12+09:00",
      "note": ""
    },
    {
      "id": "nasdaq",
      "group": "주식",
      "name": "나스닥 종합",
      "unit": "pt",
      "value": 24936.33,
      "change": -154.3,
      "changePct": -0.61,
      "open": 25056.54,
      "high": 25114.65,
      "low": 24882.17,
      "asOf": "2026-12-29 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "collectedAt": "2026-12-30T17:43:12+09:00",
      "note": ""
    },
    {
      "id": "dow",
      "group": "주식",
      "name": "다우 존스",
      "unit": "pt",
      "value": 50455.94,
      "change": -25.98,
      "changePct": -0.05,
      "open": 50456.11,
      "high": 50584.99,
      "low": 50344.04,
      "asOf": "2026-12-29 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "collectedAt": "2026-12-30T17:43:12+09:00",
      "note": ""
    },
    {
      "id": "ndx",
      "group": "주식",
      "name": "나스닥 100",
      "unit": "pt",
      "value": 27755.77,
      "change": -168.87,
      "changePct": -0.6,
      "open": 27864.54,
      "high": 27943.5,
      "low": 27697.76,
      "asOf": "2026-12-29 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "collectedAt": "2026-12-30T17:43:12+09:00",
      "note": ""
    },
    {
      "id": "usdkrw",
      "group": "환율",
      "name": "원/달러 (USD)",
      "unit": "원",
      "value": 1329.12,
      "change": -2.39,
      "changePct": -0.18,
      "open": 1331.59,
      "high": 1337.73,
      "low": 1329.35,
      "asOf": "2026-12-30 03:43 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "collectedAt": "2026-12-30T17:43:12+09:00",
      "note": ""
    },
    {
      "id": "jpykrw",
      "group": "환율",
      "name": "원/엔 (100엔)",
      "unit": "원",
      "value": 818.02,
      "change": -0.01,
      "changePct": 0,
      "open": 817.88,
      "high": 824,
      "low": 817.72,
      "asOf": "2026-12-30 03:43 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "collectedAt": "2026-12-30T17:43:12+09:00",
      "note": ""
    },
    {
      "id": "eurkrw",
      "group": "환율",
      "name": "원/유로 (EUR)",
      "unit": "원",
      "value": 1410.6,
      "change": -4,
      "changePct": -0.28,
      "open": 1414.68,
      "high": 1421.47,
      "low": 1411.08,
      "asOf": "2026-12-30 03:43 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "collectedAt": "2026-12-30T17:43:12+09:00",
      "note": ""
    },
    {
      "id": "us10y",
      "group": "채권금리",
      "name": "미국 국채 10년",
      "unit": "%",
      "value": 5.078,
      "change": 0.014,
      "changePct": "확인 필요",
      "open": 5.06,
      "high": 5.081,
      "low": 5.052,
      "asOf": "2026-12-30 03:42 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "collectedAt": "2026-12-30T17:43:12+09:00",
      "note": "금리는 등락률 미사용"
    },
    {
      "id": "kr3y",
      "group": "채권금리",
      "name": "한국 국고채 3년",
      "unit": "%",
      "value": 3.511,
      "change": -0.008,
      "changePct": "확인 필요",
      "open": 3.494,
      "high": 3.518,
      "low": 3.491,
      "asOf": "2026-12-30 15:49 시세 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "collectedAt": "2026-12-30T17:43:12+09:00",
      "note": "금리는 등락률 미사용"
    },
    {
      "id": "krcorp3y",
      "group": "채권금리",
      "name": "한국 회사채 3년 (AA-)",
      "unit": "%",
      "value": 4.162,
      "change": -0.007,
      "changePct": "확인 필요",
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-30 일별 금리 (한국은행)",
      "source": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "ohlcSource": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "collectedAt": "2026-12-30T17:43:12+09:00",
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
      "asOf": "2026-12-28 일별 금리 (한국은행)",
      "source": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "ohlcSource": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "collectedAt": "2026-12-30T17:43:12+09:00",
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
      "collectedAt": "2026-12-30T17:43:12+09:00",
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
      "value": 3568.4,
      "change": 4.2,
      "changePct": 0.12,
      "open": 3558.7,
      "high": 3583,
      "low": 3541.3,
      "asOf": "2026-12-30 03:33 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "collectedAt": "2026-12-30T17:43:12+09:00",
      "note": ""
    },
    {
      "id": "silver",
      "group": "원자재",
      "name": "은",
      "unit": "달러/oz",
      "value": 41.45,
      "change": -0.03,
      "changePct": -0.07,
      "open": 41.4,
      "high": 41.88,
      "low": 41.06,
      "asOf": "2026-12-30 03:33 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "collectedAt": "2026-12-30T17:43:12+09:00",
      "note": ""
    },
    {
      "id": "wti",
      "group": "원자재",
      "name": "WTI 유가",
      "unit": "달러/배럴",
      "value": 77.89,
      "change": -1.04,
      "changePct": -1.32,
      "open": 78.77,
      "high": 78.85,
      "low": 77.77,
      "asOf": "2026-12-30 03:33 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "collectedAt": "2026-12-30T17:43:12+09:00",
      "note": ""
    },
    {
      "id": "btc",
      "group": "암호화폐",
      "name": "비트코인",
      "unit": "달러",
      "value": 48703.13,
      "change": 815.63,
      "changePct": 1.7,
      "open": 47902.25,
      "high": 48823.61,
      "low": 47656.39,
      "asOf": "2026-12-30 03:43 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "collectedAt": "2026-12-30T17:43:12+09:00",
      "note": ""
    },
    {
      "id": "eth",
      "group": "암호화폐",
      "name": "이더리움",
      "unit": "달러",
      "value": 1575.64,
      "change": 42.73,
      "changePct": 2.79,
      "open": 1532.65,
      "high": 1579.42,
      "low": 1531.58,
      "asOf": "2026-12-30 03:43 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "collectedAt": "2026-12-30T17:43:12+09:00",
      "note": ""
    },
    {
      "id": "bnb",
      "group": "암호화폐",
      "name": "BNB",
      "unit": "달러",
      "value": 461.1,
      "change": -1.8,
      "changePct": -0.39,
      "open": 462.9,
      "high": 463.8,
      "low": 453.3,
      "asOf": "2026-12-30 17:43 시세 (한국 시간, 24시간 기준)",
      "source": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "ohlcSource": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "collectedAt": "2026-12-30T17:43:12+09:00",
      "note": "USDT 기준 시세"
    },
    {
      "id": "us-aapl",
      "group": "미국 시총 TOP 10",
      "name": "1. 애플 · AAPL",
      "unit": "달러",
      "value": 343.4,
      "change": -0.36,
      "changePct": -0.1,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-29 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "collectedAt": "2026-12-30T17:43:12+09:00",
      "note": "",
      "marketCap": "4.99조 달러"
    },
    {
      "id": "us-msft",
      "group": "미국 시총 TOP 10",
      "name": "2. 마이크로소프트 · MSFT",
      "unit": "달러",
      "value": 461.84,
      "change": -1.89,
      "changePct": -0.41,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-29 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "collectedAt": "2026-12-30T17:43:12+09:00",
      "note": "",
      "marketCap": "3.43조 달러"
    },
    {
      "id": "us-googl",
      "group": "미국 시총 TOP 10",
      "name": "3. 알파벳 · GOOGL",
      "unit": "달러",
      "value": 285.55,
      "change": -4.61,
      "changePct": -1.59,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-29 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "collectedAt": "2026-12-30T17:43:12+09:00",
      "note": "",
      "marketCap": "3.42조 달러"
    },
    {
      "id": "us-nvda",
      "group": "미국 시총 TOP 10",
      "name": "4. 엔비디아 · NVDA",
      "unit": "달러",
      "value": 140.11,
      "change": -1.74,
      "changePct": -1.23,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-29 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "collectedAt": "2026-12-30T17:43:12+09:00",
      "note": "",
      "marketCap": "3.36조 달러"
    },
    {
      "id": "us-amzn",
      "group": "미국 시총 TOP 10",
      "name": "5. 아마존 · AMZN",
      "unit": "달러",
      "value": 273.99,
      "change": -0.05,
      "changePct": -0.02,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-29 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "collectedAt": "2026-12-30T17:43:12+09:00",
      "note": "",
      "marketCap": "2.96조 달러"
    },
    {
      "id": "us-avgo",
      "group": "미국 시총 TOP 10",
      "name": "6. 브로드컴 · AVGO",
      "unit": "달러",
      "value": 397.98,
      "change": -6.14,
      "changePct": -1.52,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-29 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "collectedAt": "2026-12-30T17:43:12+09:00",
      "note": "",
      "marketCap": "1.90조 달러"
    },
    {
      "id": "us-meta",
      "group": "미국 시총 TOP 10",
      "name": "7. 메타 · META",
      "unit": "달러",
      "value": 722.07,
      "change": -7.04,
      "changePct": -0.97,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-29 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "collectedAt": "2026-12-30T17:43:12+09:00",
      "note": "",
      "marketCap": "1.88조 달러"
    },
    {
      "id": "us-tsla",
      "group": "미국 시총 TOP 10",
      "name": "8. 테슬라 · TSLA",
      "unit": "달러",
      "value": 384.24,
      "change": -1.59,
      "changePct": -0.41,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-29 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "collectedAt": "2026-12-30T17:43:12+09:00",
      "note": "",
      "marketCap": "1.52조 달러"
    },
    {
      "id": "us-brkb",
      "group": "미국 시총 TOP 10",
      "name": "9. 버크셔 해서웨이 · BRK.B",
      "unit": "달러",
      "value": 590.88,
      "change": 1.69,
      "changePct": 0.29,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-29 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "collectedAt": "2026-12-30T17:43:12+09:00",
      "note": "",
      "marketCap": "1.27조 달러"
    },
    {
      "id": "us-lly",
      "group": "미국 시총 TOP 10",
      "name": "10. 일라이 릴리 · LLY",
      "unit": "달러",
      "value": 1350.39,
      "change": 4.15,
      "changePct": 0.31,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-29 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "collectedAt": "2026-12-30T17:43:12+09:00",
      "note": "",
      "marketCap": "1.27조 달러"
    },
    {
      "id": "kr-005930",
      "group": "한국 시총 TOP 10",
      "name": "1. 삼성전자",
      "unit": "원",
      "value": 176200,
      "change": -4900,
      "changePct": -2.71,
      "open": 177400,
      "high": 177700,
      "low": 175100,
      "decimals": 0,
      "asOf": "2026-12-30 17:42 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "collectedAt": "2026-12-30T17:43:12+09:00",
      "note": "",
      "marketCap": "1,030조 1,143억원"
    },
    {
      "id": "kr-000660",
      "group": "한국 시총 TOP 10",
      "name": "2. SK하이닉스",
      "unit": "원",
      "value": 1122000,
      "change": -35000,
      "changePct": -3.03,
      "open": 1130000,
      "high": 1133000,
      "low": 1109000,
      "decimals": 0,
      "asOf": "2026-12-30 17:42 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "collectedAt": "2026-12-30T17:43:12+09:00",
      "note": "",
      "marketCap": "793조 286억원"
    },
    {
      "id": "kr-402340",
      "group": "한국 시총 TOP 10",
      "name": "3. SK스퀘어",
      "unit": "원",
      "value": 684000,
      "change": -23000,
      "changePct": -3.25,
      "open": 691000,
      "high": 692000,
      "low": 669000,
      "decimals": 0,
      "asOf": "2026-12-30 17:41 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "collectedAt": "2026-12-30T17:43:12+09:00",
      "note": "",
      "marketCap": "90조 2,360억원"
    },
    {
      "id": "kr-373220",
      "group": "한국 시총 TOP 10",
      "name": "4. LG에너지솔루션",
      "unit": "원",
      "value": 365000,
      "change": 10500,
      "changePct": 2.96,
      "open": 350000,
      "high": 372000,
      "low": 348000,
      "decimals": 0,
      "asOf": "2026-12-30 17:42 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "collectedAt": "2026-12-30T17:43:12+09:00",
      "note": "",
      "marketCap": "85조 4,100억원"
    },
    {
      "id": "kr-207940",
      "group": "한국 시총 TOP 10",
      "name": "5. 삼성바이오로직스",
      "unit": "원",
      "value": 1589000,
      "change": 122000,
      "changePct": 8.32,
      "open": 1473000,
      "high": 1612000,
      "low": 1471000,
      "decimals": 0,
      "asOf": "2026-12-30 17:42 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "collectedAt": "2026-12-30T17:43:12+09:00",
      "note": "",
      "marketCap": "77조 1,634억원"
    },
    {
      "id": "kr-005380",
      "group": "한국 시총 TOP 10",
      "name": "6. 현대차",
      "unit": "원",
      "value": 317000,
      "change": -1000,
      "changePct": -0.31,
      "open": 314500,
      "high": 322000,
      "low": 310500,
      "decimals": 0,
      "asOf": "2026-12-30 17:40 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "collectedAt": "2026-12-30T17:43:12+09:00",
      "note": "",
      "marketCap": "64조 4,989억원"
    },
    {
      "id": "kr-009150",
      "group": "한국 시총 TOP 10",
      "name": "7. 삼성전기",
      "unit": "원",
      "value": 884000,
      "change": -37000,
      "changePct": -4.02,
      "open": 902000,
      "high": 904000,
      "low": 871000,
      "decimals": 0,
      "asOf": "2026-12-30 17:42 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "collectedAt": "2026-12-30T17:43:12+09:00",
      "note": "",
      "marketCap": "64조 2,612억원"
    },
    {
      "id": "kr-032830",
      "group": "한국 시총 TOP 10",
      "name": "8. 삼성생명",
      "unit": "원",
      "value": 269000,
      "change": -5500,
      "changePct": -2,
      "open": 273500,
      "high": 273500,
      "low": 258500,
      "decimals": 0,
      "asOf": "2026-12-30 16:50 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "collectedAt": "2026-12-30T17:43:12+09:00",
      "note": "",
      "marketCap": "53조 8,000억원"
    },
    {
      "id": "kr-068270",
      "group": "한국 시총 TOP 10",
      "name": "9. 셀트리온",
      "unit": "원",
      "value": 231500,
      "change": 7000,
      "changePct": 3.12,
      "open": 224000,
      "high": 234000,
      "low": 222500,
      "decimals": 0,
      "asOf": "2026-12-30 17:42 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/068270"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/068270"
      },
      "collectedAt": "2026-12-30T17:43:12+09:00",
      "note": "",
      "marketCap": "53조 7,379억원"
    },
    {
      "id": "kr-105560",
      "group": "한국 시총 TOP 10",
      "name": "10. KB금융",
      "unit": "원",
      "value": 142000,
      "change": -2800,
      "changePct": -1.93,
      "open": 144500,
      "high": 144900,
      "low": 141700,
      "decimals": 0,
      "asOf": "2026-12-30 17:41 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "collectedAt": "2026-12-30T17:43:12+09:00",
      "note": "",
      "marketCap": "50조 3,657억원"
    }
  ],
  "news": [
    {
      "title": "[마감시황] 코스피, 올해 마지막 거래일 1.16% 하락 5177.80···연간으로는 22.9% 상승",
      "press": "폴리뉴스 Polinews",
      "url": "https://news.google.com/rss/articles/CBMibkFVX3lxTFBsZWVlTzAxRUtYdDJIOFhmcVRmUVhBT3R0ZWFEUnZESmlEQWc2bllSWWJobUh4dDg2WlVFaHdMRGppdlpQMGlmUVZzR1pOd2N2ejBiSGFOMVBHVmo0WHR2ck1jdTRSWHI4ZjNOR3ln?oc=5",
      "publishedAt": "2026-12-30",
      "collectedAt": "2026-12-30T17:43:12+09:00"
    },
    {
      "title": "[마감시황] 폐장일 코스피 5177.80…연간 22% 상승",
      "press": "자본시장뉴스",
      "url": "https://news.google.com/rss/articles/CBMiaEFVX3lxTE80TjVRMzZNOFAtVHVGNUV0NnIxSUlpOXRBSE11clp4NTlIRklYaWtURDJwMENYSE5HRHVYY1MtbEoxRGQyWTFpU1pqV2xPN2VfbnEtejVhUFdjT3h2cURZdTE2a296cldf?oc=5",
      "publishedAt": "2026-12-30",
      "collectedAt": "2026-12-30T17:43:12+09:00"
    },
    {
      "title": "[마감시황] 코스피, 반도체 대형주 약세에 1.16% 하락...코스닥은 2.27% 상승",
      "press": "한양경제",
      "url": "https://news.google.com/rss/articles/CBMickFVX3lxTE0tSU1mNmQxZGJHVkEtZkM5TXdvOG1HM0pYQ0JlT3FvUXBtQ2tPdklWa3pobHllYy1sQW1oYzl0OFE1Vmw1X3FOQVF6TXN0OXNZVjNBbHB1LUVvV053bXpUZ1NOTV8wSkNfbkczUlp1ckRJZw?oc=5",
      "publishedAt": "2026-12-30",
      "collectedAt": "2026-12-30T17:43:12+09:00"
    },
    {
      "title": "[외환-마감] 마지막 MAR 거래…하이닉스 배당 역송금 속에 2.70원↑",
      "press": "KB Think",
      "url": "https://news.google.com/rss/articles/CBMickFVX3lxTE1jRGprUVFxU3dzcmRoUHlYdWs4WFctNzBITGdtQUMwUVBuN2tndXVzdmtaR3NCcHpIYk1kWVFDMWFLdVZYREkwOUY1eTN3OHhfRXo4S0Y2Rm56ckt2bHk2bEJyTU5udV8xOGRlLXNKUDJRUQ?oc=5",
      "publishedAt": "2026-12-30",
      "collectedAt": "2026-12-30T17:43:12+09:00"
    },
    {
      "title": "[클로징 벨] 코스피, 6월 고점서 43% 내리고도 올해 23% 올랐다",
      "press": "https://www.standingout.kr/",
      "url": "https://news.google.com/rss/articles/CBMia0FVX3lxTFBZbXlueGpSSzhPZmtpUVJhQkx6UGlUc2F6SzlKakpTV3RsaV9LckFPQnhzT2VXNzlDNnp6QjdCQ3BiZERnS1pyMnFVdjcwdTJGYk9oem9KQk9tN241bVBVR3FDUkZObDdoUUw4?oc=5",
      "publishedAt": "2026-12-30",
      "collectedAt": "2026-12-30T17:43:12+09:00"
    },
    {
      "title": "강달러에 하이닉스 배당금 역송금 경계까지…환율 2.7원 오른 1333원 마감 [김혜란의 FX]",
      "press": "서울경제",
      "url": "https://news.google.com/rss/articles/CBMiUkFVX3lxTE52VlFuM2ptQlZZNnFmTllrZGpVQXFJVjBRelJKMlhHRVQyUTNVekl2bWNTRU5kQ3JlNFF4c3JHSVoxTU9LdTN5S0NnSjlsVkhQelHSAVNBVV95cUxPRzd6SEFTMTJ3VEVkN09xOVZqTk8wUGdEbFhmSGN5emJSbUhGQ01PNWtiTmY0ekxSUWVIdEhFbXhfODJsbWpjc3Zkb3lEa3lteGNYRQ?oc=5",
      "publishedAt": "2026-12-30",
      "collectedAt": "2026-12-30T17:43:12+09:00"
    },
    {
      "title": "[마감시황] 코스피 연간 22.87% 상승 마무리… 코스닥은 15.81% 하락",
      "press": "중앙이코노미뉴스",
      "url": "https://news.google.com/rss/articles/CBMickFVX3lxTE5McTdtcmtWanFtS2hCMEFKdGp2ZnJqS2k1TDFRbFJkeHJJcXg0Wk5Eb2dHSW0tT0Q3YVpNYjc2Mzh5V01CWDY2dmg3RHpRV1dfWDNXVUdkQWF6aVJ2U1hSdnl3UWMzdFUwWlkxVnp6UVZTZw?oc=5",
      "publishedAt": "2026-12-30",
      "collectedAt": "2026-12-30T17:43:12+09:00"
    },
    {
      "title": "코스피, 2026년 폐장일 5180선 후퇴…원·달러 환율 1333.0원 마감",
      "press": "포인트데일리",
      "url": "https://news.google.com/rss/articles/CBMicEFVX3lxTFBRY3g4NlAwSV9EMWxCbE9uNXpQT05PVENmYm1FSGR1dUxzYklDejl0UGJxMG5JUXZMYmRvanUteGpiMTZRd0pHZG1mbl8xcUdCY0E0cDJIWXNEanpHa29veUJ4QnZHdklkWGVVNHFUdXnSAXRBVV95cUxQV2dxVlJZR2EtSDF4VE5oRlQ3NVd4ZDNhRWxWWlRiRFNsM1dtWlp5Z1Z5SlpUaHo5MlNfU1pxazJVMThzVkpINWt2ajBNWTZmMnZjZm4zS2ZvdUdyYi1ISERVbVdTdlRKQjJmamJLYi1IWmtpWg?oc=5",
      "publishedAt": "2026-12-30",
      "collectedAt": "2026-12-30T17:43:12+09:00"
    },
    {
      "title": "코스피 5177.80 마감 '올해 23%↑'…9000선 고점서 43% 급락[시황종합]",
      "press": "뉴스1",
      "url": "https://news.google.com/rss/articles/CBMiW0FVX3lxTE9zR3MydVhrUDUwVE1lUXhKOUJvWFFnbmg0eDdUN01URUFEd3ktSXozZUIzd1d4NS1tcHNMVGZHa0I0MFhFal8yUXlpczlVTGpEUEp5WnVEV0x6NWc?oc=5",
      "publishedAt": "2026-12-30",
      "collectedAt": "2026-12-30T17:43:12+09:00"
    },
    {
      "title": "(마감시황) 코스피, 반도체주 약세에 1%대 하락…연간 상승률 22.87%",
      "press": "뉴스투데이",
      "url": "https://news.google.com/rss/articles/CBMiXkFVX3lxTE5oa1ZleGNRbzZGa3ZLeUs4ZnlfbzRGZVdTT0Rwb0pNSWllUEVyVnBNclZTalB1cjM4R1FfMmU4OG5PemNQRjNLT1FLQlBmN1hWNjBkVkhQYnVINHVsUXc?oc=5",
      "publishedAt": "2026-12-30",
      "collectedAt": "2026-12-30T17:43:12+09:00"
    },
    {
      "title": "[장마감 시황] 올해 20% 오른 코스피…종가는 5177.80",
      "press": "한국경제",
      "url": "https://news.google.com/rss/articles/CBMiWkFVX3lxTE5JcFd6YXZpSGF6WHlCTGhVWmdwT1VJQ0FZUmFyZjJmdFJxV1dvblBVRlk3MlFPYjY5YVREQkdSdE03QTRXSFY5aWlxd3dHTVZaUWxycWtvNjVDQQ?oc=5",
      "publishedAt": "2026-12-30",
      "collectedAt": "2026-12-30T17:43:12+09:00"
    },
    {
      "title": "美 뉴욕증시 여파…코스피 외국인·기관 이탈로 약세 마감",
      "press": "머니투데이",
      "url": "https://news.google.com/rss/articles/CBMiaEFVX3lxTFBRak82YmV3bkZiekZLTjlFZmM5WHRTcE5iTWdCdHQ1MWNRaV9COFF1WEhqa1FwazZmWTJsc2h3bTRtbGpyeGY4VTNrZHlZenFTS3hxamNDMW5nX3N3aGUxcFJCMnZtdUZY0gFuQVVfeXFMTUpQdlIzd3FDTWVsWldYY2xOVkllY1BJVlBqRXNicy1tbHdSWlRLWEJYekJMWkdOYmZvNEJjSjFqTGVpbFNMZTJxN1NSMTNrNGpfY0U4ODViZHdmRE1xX2dxeVBDWEgwWGprTXBkd1E?oc=5",
      "publishedAt": "2026-12-30",
      "collectedAt": "2026-12-30T17:43:12+09:00"
    },
    {
      "title": "Stock Market Today, QQQ Falls 0.58% as Stocks Close Lower",
      "press": "Gotrade",
      "url": "https://news.google.com/rss/articles/CBMifEFVX3lxTE9xZVZMVFpMYW1KQTZ4N3dVWi1lTmdqWGM4all5VWktUmhBZlYwSmprODMyWDQ3YXEzaTc4RWlrQkQxQTRGQndRWUcwSUxHUWdxS2JSaWhaaUpDLTZkdExVNlNoUXBaOHVFS0c5SXdjanhzZldqQ2lFUE1OWkY?oc=5",
      "publishedAt": "2026-12-30",
      "collectedAt": "2026-12-30T17:43:12+09:00"
    },
    {
      "title": "Asian shares are mixed after a pullback in major tech stocks drags Wall St lower",
      "press": "Yahoo Finance",
      "url": "https://news.google.com/rss/articles/CBMiqAFBVV95cUxQSVdTeFc3SGVtMHUxV1lzWVZIWGZPSnBja0d5RVhsVlVfMmZ6b0hBWUdVNzdiQVFIa1ZxQWtjWE9VXzFhNTB6OGZiYjRVZ0ttRFNPTmJENlkyU01YUkJGSEQtaGdRZUdjTUZOMzNaNTZuX2syaGZzbHkyS28wMTNfdXZPem44eGkySGwyeFdxVlBfSC05SWhCSV9rbUQxbU1zMEJ4VzI5aDc?oc=5",
      "publishedAt": "2026-12-30",
      "collectedAt": "2026-12-30T17:43:12+09:00"
    },
    {
      "title": "Near-Term Pressure Does Not Alter Medium-Term Judgment, Wall Street Remains Bullish on US Stocks in 2027",
      "press": "NAI500",
      "url": "https://news.google.com/rss/articles/CBMi0gFBVV95cUxOX254MmJqdl8ydkZNNTZYX0pMTHBmWlBkRE55UlFYcHIyRTFTZFNqVEJZVU1hNVY3SncxTEFJWkMtWTZvMmJZZGpxLWlsU2ZuaS1BQlpoSUZrbDFlb1ZpeHJoMjVrNUZmU2YyYWRTQkZXUnVsY3JlaG9MLTliRGRIU080dC1KRExxVThZcHYyTlA2dVh5clRKRDJsR1Y5eERxM2lVeWFKRERKZzNqbnRyZG5IZHBIamluVVRmRjU3Y3dUajZwRGM2TW13VUxZTlR0TVE?oc=5",
      "publishedAt": "2026-12-30",
      "collectedAt": "2026-12-30T17:43:12+09:00"
    }
  ]
};
