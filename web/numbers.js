// 시황 현황판 숫자 파일 (GitHub Actions가 5분마다 자동 생성)
// - 시세: CNBC 시세 데이터(지연 시세일 수 있음), 뉴스: Google 뉴스 RSS
// - 가져오지 못한 지표는 이전 값을 그대로 두며, 그 값의 asOf·collectedAt이 함께 남는다.
window.MARKET_DATA = {
  "generatedAt": "2026-12-30T13:55:02+09:00",
  "metrics": [
    {
      "id": "kospi",
      "group": "주식",
      "name": "코스피",
      "unit": "pt",
      "value": 5144.08,
      "change": -94.36,
      "changePct": -1.8,
      "open": 5160.62,
      "high": 5184.06,
      "low": 5137.86,
      "asOf": "2026-12-30 13:34 장중 (한국 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "collectedAt": "2026-12-30T13:55:02+09:00",
      "note": ""
    },
    {
      "id": "kosdaq",
      "group": "주식",
      "name": "코스닥",
      "unit": "pt",
      "value": 770.43,
      "change": 8.63,
      "changePct": 1.13,
      "open": 758.84,
      "high": 774.4,
      "low": 758.66,
      "asOf": "2026-12-30 13:34 장중 (한국 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "collectedAt": "2026-12-30T13:55:02+09:00",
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
      "asOf": "2026-12-29 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "collectedAt": "2026-12-30T13:55:02+09:00",
      "note": ""
    },
    {
      "id": "nasdaq",
      "group": "주식",
      "name": "나스닥 종합",
      "unit": "pt",
      "value": 24936.33,
      "change": -154.3,
      "changePct": -0.62,
      "open": 25056.54,
      "high": 25114.65,
      "low": 24882.17,
      "asOf": "2026-12-29 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "collectedAt": "2026-12-30T13:55:02+09:00",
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
      "asOf": "2026-12-29 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "collectedAt": "2026-12-30T13:55:02+09:00",
      "note": ""
    },
    {
      "id": "ndx",
      "group": "주식",
      "name": "나스닥 100",
      "unit": "pt",
      "value": 27755.77,
      "change": -168.87,
      "changePct": -0.61,
      "open": 27864.54,
      "high": 27943.5,
      "low": 27697.76,
      "asOf": "2026-12-29 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "collectedAt": "2026-12-30T13:55:02+09:00",
      "note": ""
    },
    {
      "id": "usdkrw",
      "group": "환율",
      "name": "원/달러 (USD)",
      "unit": "원",
      "value": 1335,
      "change": 3.49,
      "changePct": 0.26,
      "open": 1331.59,
      "high": 1337.73,
      "low": 1330.6,
      "asOf": "2026-12-29 23:54 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "collectedAt": "2026-12-30T13:55:02+09:00",
      "note": ""
    },
    {
      "id": "jpykrw",
      "group": "환율",
      "name": "원/엔 (100엔)",
      "unit": "원",
      "value": 822.75,
      "change": 4.72,
      "changePct": 0.58,
      "open": 817.88,
      "high": 824,
      "low": 817.72,
      "asOf": "2026-12-29 23:55 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "collectedAt": "2026-12-30T13:55:02+09:00",
      "note": ""
    },
    {
      "id": "eurkrw",
      "group": "환율",
      "name": "원/유로 (EUR)",
      "unit": "원",
      "value": 1418.44,
      "change": 3.84,
      "changePct": 0.27,
      "open": 1414.68,
      "high": 1421.47,
      "low": 1414.16,
      "asOf": "2026-12-29 23:55 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "collectedAt": "2026-12-30T13:55:02+09:00",
      "note": ""
    },
    {
      "id": "us10y",
      "group": "채권금리",
      "name": "미국 국채 10년",
      "unit": "%",
      "value": 5.064,
      "change": "확인 필요",
      "changePct": "확인 필요",
      "open": 5.06,
      "high": 5.074,
      "low": 5.052,
      "asOf": "2026-12-29 23:55 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "collectedAt": "2026-12-30T13:55:02+09:00",
      "note": "금리는 등락률 미사용"
    },
    {
      "id": "kr3y",
      "group": "채권금리",
      "name": "한국 국고채 3년",
      "unit": "%",
      "value": 3.509,
      "change": -0.01,
      "changePct": "확인 필요",
      "open": 3.494,
      "high": 3.509,
      "low": 3.491,
      "asOf": "2026-12-30 13:52 시세 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "collectedAt": "2026-12-30T13:55:02+09:00",
      "note": "금리는 등락률 미사용"
    },
    {
      "id": "krcorp3y",
      "group": "채권금리",
      "name": "한국 회사채 3년 (AA-)",
      "unit": "%",
      "value": 4.169,
      "change": 0.03,
      "changePct": "확인 필요",
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-29 일별 금리 (한국은행)",
      "source": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "ohlcSource": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "collectedAt": "2026-12-30T13:55:02+09:00",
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
      "asOf": "2026-12-27 일별 금리 (한국은행)",
      "source": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "ohlcSource": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "collectedAt": "2026-12-30T13:55:02+09:00",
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
      "collectedAt": "2026-12-30T13:55:02+09:00",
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
      "value": 3559.7,
      "change": -4.5,
      "changePct": -0.13,
      "open": 3558.7,
      "high": 3567.3,
      "low": 3541.3,
      "asOf": "2026-12-29 23:44 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "collectedAt": "2026-12-30T13:55:02+09:00",
      "note": ""
    },
    {
      "id": "silver",
      "group": "원자재",
      "name": "은",
      "unit": "달러/oz",
      "value": 41.22,
      "change": -0.25,
      "changePct": -0.61,
      "open": 41.4,
      "high": 41.54,
      "low": 41.06,
      "asOf": "2026-12-29 23:44 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "collectedAt": "2026-12-30T13:55:02+09:00",
      "note": ""
    },
    {
      "id": "wti",
      "group": "원자재",
      "name": "WTI 유가",
      "unit": "달러/배럴",
      "value": 77.98,
      "change": -0.95,
      "changePct": -1.2,
      "open": 78.77,
      "high": 78.85,
      "low": 77.87,
      "asOf": "2026-12-29 23:44 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "collectedAt": "2026-12-30T13:55:02+09:00",
      "note": ""
    },
    {
      "id": "btc",
      "group": "암호화폐",
      "name": "비트코인",
      "unit": "달러",
      "value": 47873.87,
      "change": -13.63,
      "changePct": -0.03,
      "open": 47902.25,
      "high": 48387.25,
      "low": 47656.39,
      "asOf": "2026-12-29 23:54 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "collectedAt": "2026-12-30T13:55:02+09:00",
      "note": ""
    },
    {
      "id": "eth",
      "group": "암호화폐",
      "name": "이더리움",
      "unit": "달러",
      "value": 1541.79,
      "change": 8.88,
      "changePct": 0.58,
      "open": 1532.65,
      "high": 1548.62,
      "low": 1531.58,
      "asOf": "2026-12-29 23:54 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "collectedAt": "2026-12-30T13:55:02+09:00",
      "note": ""
    },
    {
      "id": "bnb",
      "group": "암호화폐",
      "name": "BNB",
      "unit": "달러",
      "value": 455.2,
      "change": -8.7,
      "changePct": -1.88,
      "open": 463.9,
      "high": 464.2,
      "low": 453.3,
      "asOf": "2026-12-30 13:55 시세 (한국 시간, 24시간 기준)",
      "source": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "ohlcSource": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "collectedAt": "2026-12-30T13:55:02+09:00",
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
      "collectedAt": "2026-12-30T13:55:02+09:00",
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
      "collectedAt": "2026-12-30T13:55:02+09:00",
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
      "collectedAt": "2026-12-30T13:55:02+09:00",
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
      "collectedAt": "2026-12-30T13:55:02+09:00",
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
      "collectedAt": "2026-12-30T13:55:02+09:00",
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
      "collectedAt": "2026-12-30T13:55:02+09:00",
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
      "collectedAt": "2026-12-30T13:55:02+09:00",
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
      "collectedAt": "2026-12-30T13:55:02+09:00",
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
      "collectedAt": "2026-12-30T13:55:02+09:00",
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
      "collectedAt": "2026-12-30T13:55:02+09:00",
      "note": "",
      "marketCap": "1.27조 달러"
    },
    {
      "id": "kr-005930",
      "group": "한국 시총 TOP 10",
      "name": "1. 삼성전자",
      "unit": "원",
      "value": 175300,
      "change": -5800,
      "changePct": -3.2,
      "open": 177400,
      "high": 177700,
      "low": 175200,
      "decimals": 0,
      "asOf": "2026-12-30 13:55 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "collectedAt": "2026-12-30T13:55:02+09:00",
      "note": "",
      "marketCap": "1,024조 8,526억원"
    },
    {
      "id": "kr-000660",
      "group": "한국 시총 TOP 10",
      "name": "2. SK하이닉스",
      "unit": "원",
      "value": 1111000,
      "change": -46000,
      "changePct": -3.98,
      "open": 1130000,
      "high": 1133000,
      "low": 1109000,
      "decimals": 0,
      "asOf": "2026-12-30 13:55 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "collectedAt": "2026-12-30T13:55:02+09:00",
      "note": "",
      "marketCap": "785조 2,538억원"
    },
    {
      "id": "kr-402340",
      "group": "한국 시총 TOP 10",
      "name": "3. SK스퀘어",
      "unit": "원",
      "value": 674000,
      "change": -33000,
      "changePct": -4.67,
      "open": 691000,
      "high": 692000,
      "low": 669000,
      "decimals": 0,
      "asOf": "2026-12-30 13:54 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "collectedAt": "2026-12-30T13:55:02+09:00",
      "note": "",
      "marketCap": "88조 9,168억원"
    },
    {
      "id": "kr-373220",
      "group": "한국 시총 TOP 10",
      "name": "4. LG에너지솔루션",
      "unit": "원",
      "value": 365500,
      "change": 11000,
      "changePct": 3.1,
      "open": 350000,
      "high": 372000,
      "low": 348000,
      "decimals": 0,
      "asOf": "2026-12-30 13:54 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "collectedAt": "2026-12-30T13:55:02+09:00",
      "note": "",
      "marketCap": "85조 5,270억원"
    },
    {
      "id": "kr-207940",
      "group": "한국 시총 TOP 10",
      "name": "5. 삼성바이오로직스",
      "unit": "원",
      "value": 1600000,
      "change": 133000,
      "changePct": 9.07,
      "open": 1473000,
      "high": 1600000,
      "low": 1471000,
      "decimals": 0,
      "asOf": "2026-12-30 13:54 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "collectedAt": "2026-12-30T13:55:02+09:00",
      "note": "",
      "marketCap": "77조 6,975억원"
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
      "asOf": "2026-12-30 13:55 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "collectedAt": "2026-12-30T13:55:02+09:00",
      "note": "",
      "marketCap": "64조 4,989억원"
    },
    {
      "id": "kr-009150",
      "group": "한국 시총 TOP 10",
      "name": "7. 삼성전기",
      "unit": "원",
      "value": 873000,
      "change": -48000,
      "changePct": -5.21,
      "open": 902000,
      "high": 904000,
      "low": 871000,
      "decimals": 0,
      "asOf": "2026-12-30 13:55 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "collectedAt": "2026-12-30T13:55:02+09:00",
      "note": "",
      "marketCap": "63조 4,616억원"
    },
    {
      "id": "kr-068270",
      "group": "한국 시총 TOP 10",
      "name": "8. 셀트리온",
      "unit": "원",
      "value": 233000,
      "change": 8500,
      "changePct": 3.79,
      "open": 224000,
      "high": 233000,
      "low": 222500,
      "decimals": 0,
      "asOf": "2026-12-30 13:54 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/068270"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/068270"
      },
      "collectedAt": "2026-12-30T13:55:02+09:00",
      "note": "",
      "marketCap": "54조 861억원"
    },
    {
      "id": "kr-032830",
      "group": "한국 시총 TOP 10",
      "name": "9. 삼성생명",
      "unit": "원",
      "value": 266500,
      "change": -8000,
      "changePct": -2.91,
      "open": 273500,
      "high": 273500,
      "low": 258500,
      "decimals": 0,
      "asOf": "2026-12-30 13:54 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "collectedAt": "2026-12-30T13:55:02+09:00",
      "note": "",
      "marketCap": "53조 3,000억원"
    },
    {
      "id": "kr-105560",
      "group": "한국 시총 TOP 10",
      "name": "10. KB금융",
      "unit": "원",
      "value": 142300,
      "change": -2500,
      "changePct": -1.73,
      "open": 144500,
      "high": 144900,
      "low": 142200,
      "decimals": 0,
      "asOf": "2026-12-30 13:54 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "collectedAt": "2026-12-30T13:55:02+09:00",
      "note": "",
      "marketCap": "50조 4,721억원"
    }
  ],
  "news": [
    {
      "title": "[오늘의 원화] 달러-원 1,330.5원 출발…전 거래일 마감보다 0.2원 높게",
      "press": "토큰포스트",
      "url": "https://news.google.com/rss/articles/CBMiWEFVX3lxTE1UemN2RHY4SnZaYkQ2YUkxeEp2RERHdElDc3dpYXFTQmZrZnl3WlgtXzJWcmU2WG1taXhxNGxXZ19jT3F3V3VvMDE2Z2g0TkQwYWJLbkNzVUfSAV5BVV95cUxOUDFFVTFwVG9hcWdPNDNWMGh4TVlvd2RPNDdLaVBval9KMXNZeGhFcVpPZmY4V2RuTndidUlPWkJ5TUZUNHFfS2pKWlQzQnhsejk1ejZzT0hsalkyN1NR?oc=5",
      "publishedAt": "2026-12-30",
      "collectedAt": "2026-12-30T13:55:02+09:00"
    },
    {
      "title": "국채금리 부담에 뉴욕증시 하락…나스닥 0.6%↓",
      "press": "중소기업신문",
      "url": "https://news.google.com/rss/articles/CBMibEFVX3lxTE1Lak1RYmVub0hPUlJva0RDQTlfcTJWdjlyNmN2Ujc0MThhWmlKVDRXLVlhdXlfcVRTQ1JoWmMyTXpJN2NjamIyanJfSVpwc2hmOUdGVEdDbkxVd2lKc1pQRGR6V3NKdkVUVFMtSw?oc=5",
      "publishedAt": "2026-12-30",
      "collectedAt": "2026-12-30T13:55:02+09:00"
    },
    {
      "title": "[뉴욕증시] 나스닥 2만5000 내줘…구글 코드 탈취 여파",
      "press": "자본시장뉴스",
      "url": "https://news.google.com/rss/articles/CBMiaEFVX3lxTE15enMxVllRTmN5b0IyX1dzSlBLRDh4eHg1QU1CUEhib2JZT2lpMk1KVmowVFZUbHJUUFFJRWxvZWdheUdWRWZ5eGNXNTlvSGM5Yk5pZ042WU4weE1PZjZ3S0NRVzA3WHFn?oc=5",
      "publishedAt": "2026-12-30",
      "collectedAt": "2026-12-30T13:55:02+09:00"
    },
    {
      "title": "뉴욕 증시, 미 국채 금리 상승에 일제히 하락 마감",
      "press": "YTN",
      "url": "https://news.google.com/rss/articles/CBMiXkFVX3lxTE9jX1ZmckdPZlgtUTgzREk3SUFCbnAyZmw0YkdHdGhpZl91dm9oNDhFdVUzV0dYQks5TXZZSU5zalRNRkJrRlRqUWpIY3hMVjJCY1k5R1BoMmxPZm1QX0E?oc=5",
      "publishedAt": "2026-12-30",
      "collectedAt": "2026-12-30T13:55:02+09:00"
    },
    {
      "title": "[오늘의 글로벌마켓] 뉴욕증시, 미 국채금리 상승에 AI 규제 강화 우려...3대지수↓",
      "press": "오피니언뉴스",
      "url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE9iMUZiRFBEYjh5ZU16ME56am4ybkdROW5HNk5DekpVSDhPNzBIdHprT1NVVFZmX21EZkVnbEZVZ3A0Xzlab1ZKSU5ZTWEyb3dQTUhlOWJISFY2WHlyS2s1WWsyTFFTdUNhNnA5Z3pfMFY?oc=5",
      "publishedAt": "2026-12-30",
      "collectedAt": "2026-12-30T13:55:02+09:00"
    },
    {
      "title": "뉴욕증시 나스닥100 '또 하락'..보안주 '활짝', 반도체·AI주 '뚝'",
      "press": "초이스경제",
      "url": "https://news.google.com/rss/articles/CBMicEFVX3lxTFBfaFBZWGZRRWUwX3FaaTZseE0tRXlZcUloa05qaHQyMlNQXzlMTXBQQThzYVFSNHk4YXM1eDY5dnQ1MDc4UkY4ZEU3NTVDb2VmMUR1aldMSEtBYkZuMEZ6SnEycFVFdUJseENGa080X3XSAXNBVV95cUxObGlHT0pNb0dQNXljSTJlRXBEN0FKb3piTWVuVGxPWXlpYWF3ajVkRGlDSzdWblkzYk9PdGFtUUNieHY1Z1hFaTU5Um5Bam02Y1A1QzZXQU9SdmQtS0tFN3paaXZOeHlHTjlxclJhTWpsT3ln?oc=5",
      "publishedAt": "2026-12-30",
      "collectedAt": "2026-12-30T13:55:02+09:00"
    },
    {
      "title": "[뉴욕증시 마감] 美 국채금리 상승·기술주 약세에 하락…나스닥 0.61%↓",
      "press": "아주경제",
      "url": "https://news.google.com/rss/articles/CBMiWkFVX3lxTFBqeWVRYVJUTmJuMmtpVU43Y0V3LS1qZUNDaEhuT2VDV2xWelhEZEp4Ykd2Q3JWazh5R21yWWxUZUtKOThkdnZQTzUzTUdaRkpseVFhTTh0WVhlUQ?oc=5",
      "publishedAt": "2026-12-30",
      "collectedAt": "2026-12-30T13:55:02+09:00"
    },
    {
      "title": "뉴욕증시, 국채금리 상승·구글 해킹에 하락 마감...나스닥 0.6%↓",
      "press": "증권일보",
      "url": "https://news.google.com/rss/articles/CBMiYEFVX3lxTE1USXFaajhHYmtRSWFlcHkwbi1pVzlkemdrWjNnSDIxNEFSMlBCUjVpSFRZc1dxOTU2UVlTMm41bjJxNEJuSms1Vjg1MVRfSUZGaDNjSzZKRWpESjJRc3dxTw?oc=5",
      "publishedAt": "2026-12-30",
      "collectedAt": "2026-12-30T13:55:02+09:00"
    },
    {
      "title": "[뉴욕증시] 산타 랠리 식힌 AI 규제·5%대 금리…3대 지수 이틀째 하락",
      "press": "연합인포맥스",
      "url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE15bnNIVHU5MktselY4YUhULXlrUVdhbk9OYy04WWNySXFmdFVROV8tSlVyQm5uNnNUZnFPS1ZHZHhWeC1JMTBjZHRPZFVCUHZKWWZvMmZsQTZZXzk0LUR5ZVFxYmNFQjQ0LXQzQThhdEU?oc=5",
      "publishedAt": "2026-12-30",
      "collectedAt": "2026-12-30T13:55:02+09:00"
    },
    {
      "title": "[마감시황] 코스피 1.93% 오른 5238.44 마감···배당락일 개인 5245억 순매수",
      "press": "위클리오늘",
      "url": "https://news.google.com/rss/articles/CBMib0FVX3lxTE9NWUNZdUdJX3lKNzJUQ0VGUkpWUUZNTG13QjJKd3Z4akRXNUVDcFVNSTNCb1YzYUJqUHJ2VGNfeUFaam1wVGtnQngxVFpDeFJvSEhVSU1RMnVZOGM5WmRNOGRCeE9QM1Y3YVFVYUtlMA?oc=5",
      "publishedAt": "2026-12-29",
      "collectedAt": "2026-12-30T13:55:02+09:00"
    },
    {
      "title": "코스피 1.93% 반등해 5,238선 회복…원·달러 환율 5.5원 내린 1,330.3원 마감",
      "press": "AI경기방송",
      "url": "https://news.google.com/rss/articles/CBMiUkFVX3lxTE5hbUo5cHVGaTdCVEt2N3ZJVzk2RU9nZm5rTlhLZ0pZcjRLQjlyTHJtNUtrTXFIYmVNaFZXSHFwWnNkTEc4X21mR0E2TXFib0hzZ3c?oc=5",
      "publishedAt": "2026-12-29",
      "collectedAt": "2026-12-30T13:55:02+09:00"
    },
    {
      "title": "[마감시황] 코스피, 급락 하루 만에 1.93% 반등···배당락일에도 5238선 회복",
      "press": "폴리뉴스 Polinews",
      "url": "https://news.google.com/rss/articles/CBMibkFVX3lxTE1kV3RGV3ZqY0J2c3dqaURXT2FwSHctZnBTcUpITWtiSjk1UGdKMFc2WmFfMW04R2VnWnJrVlVId2kwYlRfX3ZJSjEwTU5DdWVSRFUzb1hOVUlwVXB2OEx2Q1JFQ0lHc3lUdG5YZGhn?oc=5",
      "publishedAt": "2026-12-29",
      "collectedAt": "2026-12-30T13:55:02+09:00"
    },
    {
      "title": "Equities end lower as AI worries, rising yields stir caution",
      "press": "Reuters",
      "url": "https://news.google.com/rss/articles/CBMirAFBVV95cUxNVzVIY2VFOGlvR29YLS1CTVRMMjhWNEFZS0dmQmU2OWZidGZEcTB3TDVLdUdJZUZnYnpRSE5sX01QRlVZWmM2SGoxMXBEZDd4VGhyeVJZYTF1bER0TmpBNnpLSzhHUUxCbFhqU05HWFdBWkdQV2pBa0lfTzN6aUR2RFkxbnFycGpORFh2RkNZZEc0elZJeWd5X3VkQkhfTzBMQndmUl9lLWlmOWF2?oc=5",
      "publishedAt": "2026-12-30",
      "collectedAt": "2026-12-30T13:55:02+09:00"
    },
    {
      "title": "Stocks close lower on Wall Street as another pullback in big tech shares weighs on market",
      "press": "Toledo Blade",
      "url": "https://news.google.com/rss/articles/CBMi7wFBVV95cUxQOVNKNXR3Z2o4UjNqVFR1enZza1p4eERkTlo3VEExcUN2Nm84ZWJtZTRwNlNuQXFQUVZ6RkluZFVZUUxjdUlsS0E5WllNd2Rvb1Q0Y2ItMGFCWWxPUlVZSzI0S19VUFVNV3NITXVORS1CX28wU2d2di1hV05DWVZNZThzel9uOXNzcExnOUlaaEg3aDZiMHdaUjNjZXRLRUtxX2dsaGlJU3luTDFXU2p0TVBLdHpjblhzMXV2OXdia2VqbFdYNWpGQlRIZ2F4YUh2R0oyell2Mm5fby1qN3ZFeUJvYTBKNVFvRGs1NkNJdw?oc=5",
      "publishedAt": "2026-12-30",
      "collectedAt": "2026-12-30T13:55:02+09:00"
    },
    {
      "title": "THE CLOSING BELL:Stocks close lower on Wall Street as another pullback in big tech shares weighs on market",
      "press": "WPTF",
      "url": "https://news.google.com/rss/articles/CBMi1AFBVV95cUxQa0JURDEzRGxrZTVRUEg1dVRrdTFzRTY0X1NPd0U5WlNQQWxUdjlzSGNTVUZvekpPMHhsbks4RVVaZFJVQUpBMFh5WXFBNEpKMkxFTW5iTjBXeTgwZXhMSThqb2NncXBxS2hWQWJ4X3BEVnhYVlphWFY2WEJZeHF3eGZ4TDJOU19MeVBGTXFlY2tfLV9OT1E1MU9SYU5QZFJqNXQ5WTltWmR0T1hWcmVETFFYVmplNjBDSmp3em84a0xoVkRlOEhKbXY0YkVHc213SFdBZw?oc=5",
      "publishedAt": "2026-12-30",
      "collectedAt": "2026-12-30T13:55:02+09:00"
    }
  ]
};
