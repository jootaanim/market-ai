// 시황 현황판 숫자 파일 (GitHub Actions가 5분마다 자동 생성)
// - 시세: CNBC 시세 데이터(지연 시세일 수 있음), 뉴스: Google 뉴스 RSS
// - 가져오지 못한 지표는 이전 값을 그대로 두며, 그 값의 asOf·collectedAt이 함께 남는다.
window.MARKET_DATA = {
  "generatedAt": "2026-12-30T15:47:22+09:00",
  "metrics": [
    {
      "id": "kospi",
      "group": "주식",
      "name": "코스피",
      "unit": "pt",
      "value": 5188.21,
      "change": -50.23,
      "changePct": -0.96,
      "open": 5160.62,
      "high": 5188.21,
      "low": 5137.86,
      "asOf": "2026-12-30 15:27 장중 (한국 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "collectedAt": "2026-12-30T15:47:22+09:00",
      "note": ""
    },
    {
      "id": "kosdaq",
      "group": "주식",
      "name": "코스닥",
      "unit": "pt",
      "value": 778.84,
      "change": 17.04,
      "changePct": 2.24,
      "open": 758.84,
      "high": 778.92,
      "low": 758.66,
      "asOf": "2026-12-30 15:27 장중 (한국 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "collectedAt": "2026-12-30T15:47:22+09:00",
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
      "collectedAt": "2026-12-30T15:47:22+09:00",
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
      "collectedAt": "2026-12-30T15:47:22+09:00",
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
      "collectedAt": "2026-12-30T15:47:22+09:00",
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
      "collectedAt": "2026-12-30T15:47:22+09:00",
      "note": ""
    },
    {
      "id": "usdkrw",
      "group": "환율",
      "name": "원/달러 (USD)",
      "unit": "원",
      "value": 1332.83,
      "change": 1.32,
      "changePct": 0.1,
      "open": 1331.59,
      "high": 1337.73,
      "low": 1330.6,
      "asOf": "2026-12-30 01:47 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "collectedAt": "2026-12-30T15:47:22+09:00",
      "note": ""
    },
    {
      "id": "jpykrw",
      "group": "환율",
      "name": "원/엔 (100엔)",
      "unit": "원",
      "value": 820.03,
      "change": 2,
      "changePct": 0.24,
      "open": 817.88,
      "high": 824,
      "low": 817.72,
      "asOf": "2026-12-30 01:47 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "collectedAt": "2026-12-30T15:47:22+09:00",
      "note": ""
    },
    {
      "id": "eurkrw",
      "group": "환율",
      "name": "원/유로 (EUR)",
      "unit": "원",
      "value": 1416.13,
      "change": 1.53,
      "changePct": 0.11,
      "open": 1414.68,
      "high": 1421.47,
      "low": 1414.16,
      "asOf": "2026-12-30 01:47 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "collectedAt": "2026-12-30T15:47:22+09:00",
      "note": ""
    },
    {
      "id": "us10y",
      "group": "채권금리",
      "name": "미국 국채 10년",
      "unit": "%",
      "value": 5.072,
      "change": 0.008,
      "changePct": "확인 필요",
      "open": 5.06,
      "high": 5.076,
      "low": 5.052,
      "asOf": "2026-12-30 01:47 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "collectedAt": "2026-12-30T15:47:22+09:00",
      "note": "금리는 등락률 미사용"
    },
    {
      "id": "kr3y",
      "group": "채권금리",
      "name": "한국 국고채 3년",
      "unit": "%",
      "value": 3.516,
      "change": -0.003,
      "changePct": "확인 필요",
      "open": 3.494,
      "high": 3.518,
      "low": 3.491,
      "asOf": "2026-12-30 15:47 시세 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "collectedAt": "2026-12-30T15:47:22+09:00",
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
      "collectedAt": "2026-12-30T15:47:22+09:00",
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
      "collectedAt": "2026-12-30T15:47:22+09:00",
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
      "collectedAt": "2026-12-30T15:47:22+09:00",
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
      "value": 3577.3,
      "change": 13.1,
      "changePct": 0.37,
      "open": 3558.7,
      "high": 3583,
      "low": 3541.3,
      "asOf": "2026-12-30 01:37 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "collectedAt": "2026-12-30T15:47:22+09:00",
      "note": ""
    },
    {
      "id": "silver",
      "group": "원자재",
      "name": "은",
      "unit": "달러/oz",
      "value": 41.76,
      "change": 0.29,
      "changePct": 0.69,
      "open": 41.4,
      "high": 41.88,
      "low": 41.06,
      "asOf": "2026-12-30 01:37 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "collectedAt": "2026-12-30T15:47:22+09:00",
      "note": ""
    },
    {
      "id": "wti",
      "group": "원자재",
      "name": "WTI 유가",
      "unit": "달러/배럴",
      "value": 77.94,
      "change": -0.99,
      "changePct": -1.25,
      "open": 78.77,
      "high": 78.85,
      "low": 77.85,
      "asOf": "2026-12-30 01:37 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "collectedAt": "2026-12-30T15:47:22+09:00",
      "note": ""
    },
    {
      "id": "btc",
      "group": "암호화폐",
      "name": "비트코인",
      "unit": "달러",
      "value": 48597.75,
      "change": 710.25,
      "changePct": 1.48,
      "open": 47902.25,
      "high": 48823.61,
      "low": 47656.39,
      "asOf": "2026-12-30 01:47 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "collectedAt": "2026-12-30T15:47:22+09:00",
      "note": ""
    },
    {
      "id": "eth",
      "group": "암호화폐",
      "name": "이더리움",
      "unit": "달러",
      "value": 1569.65,
      "change": 36.74,
      "changePct": 2.4,
      "open": 1532.65,
      "high": 1579.42,
      "low": 1531.58,
      "asOf": "2026-12-30 01:47 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "collectedAt": "2026-12-30T15:47:22+09:00",
      "note": ""
    },
    {
      "id": "bnb",
      "group": "암호화폐",
      "name": "BNB",
      "unit": "달러",
      "value": 458.7,
      "change": -4.3,
      "changePct": -0.93,
      "open": 463,
      "high": 463.8,
      "low": 453.3,
      "asOf": "2026-12-30 15:47 시세 (한국 시간, 24시간 기준)",
      "source": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "ohlcSource": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "collectedAt": "2026-12-30T15:47:22+09:00",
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
      "collectedAt": "2026-12-30T15:47:22+09:00",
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
      "collectedAt": "2026-12-30T15:47:22+09:00",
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
      "collectedAt": "2026-12-30T15:47:22+09:00",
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
      "collectedAt": "2026-12-30T15:47:22+09:00",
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
      "collectedAt": "2026-12-30T15:47:22+09:00",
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
      "collectedAt": "2026-12-30T15:47:22+09:00",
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
      "collectedAt": "2026-12-30T15:47:22+09:00",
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
      "collectedAt": "2026-12-30T15:47:22+09:00",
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
      "collectedAt": "2026-12-30T15:47:22+09:00",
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
      "collectedAt": "2026-12-30T15:47:22+09:00",
      "note": "",
      "marketCap": "1.27조 달러"
    },
    {
      "id": "kr-005930",
      "group": "한국 시총 TOP 10",
      "name": "1. 삼성전자",
      "unit": "원",
      "value": 176100,
      "change": -5000,
      "changePct": -2.76,
      "open": 177400,
      "high": 177700,
      "low": 175100,
      "decimals": 0,
      "asOf": "2026-12-30 15:47 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "collectedAt": "2026-12-30T15:47:22+09:00",
      "note": "",
      "marketCap": "1,029조 5,297억원"
    },
    {
      "id": "kr-000660",
      "group": "한국 시총 TOP 10",
      "name": "2. SK하이닉스",
      "unit": "원",
      "value": 1124000,
      "change": -33000,
      "changePct": -2.85,
      "open": 1130000,
      "high": 1133000,
      "low": 1109000,
      "decimals": 0,
      "asOf": "2026-12-30 15:47 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "collectedAt": "2026-12-30T15:47:22+09:00",
      "note": "",
      "marketCap": "794조 4,422억원"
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
      "asOf": "2026-12-30 15:47 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "collectedAt": "2026-12-30T15:47:22+09:00",
      "note": "",
      "marketCap": "90조 2,360억원"
    },
    {
      "id": "kr-373220",
      "group": "한국 시총 TOP 10",
      "name": "4. LG에너지솔루션",
      "unit": "원",
      "value": 367000,
      "change": 12500,
      "changePct": 3.53,
      "open": 350000,
      "high": 372000,
      "low": 348000,
      "decimals": 0,
      "asOf": "2026-12-30 15:47 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "collectedAt": "2026-12-30T15:47:22+09:00",
      "note": "",
      "marketCap": "85조 8,780억원"
    },
    {
      "id": "kr-207940",
      "group": "한국 시총 TOP 10",
      "name": "5. 삼성바이오로직스",
      "unit": "원",
      "value": 1591000,
      "change": 124000,
      "changePct": 8.45,
      "open": 1473000,
      "high": 1612000,
      "low": 1471000,
      "decimals": 0,
      "asOf": "2026-12-30 15:47 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "collectedAt": "2026-12-30T15:47:22+09:00",
      "note": "",
      "marketCap": "77조 2,605억원"
    },
    {
      "id": "kr-005380",
      "group": "한국 시총 TOP 10",
      "name": "6. 현대차",
      "unit": "원",
      "value": 317500,
      "change": -500,
      "changePct": -0.16,
      "open": 314500,
      "high": 322000,
      "low": 310500,
      "decimals": 0,
      "asOf": "2026-12-30 15:47 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "collectedAt": "2026-12-30T15:47:22+09:00",
      "note": "",
      "marketCap": "64조 6,006억원"
    },
    {
      "id": "kr-009150",
      "group": "한국 시총 TOP 10",
      "name": "7. 삼성전기",
      "unit": "원",
      "value": 888000,
      "change": -33000,
      "changePct": -3.58,
      "open": 902000,
      "high": 904000,
      "low": 871000,
      "decimals": 0,
      "asOf": "2026-12-30 15:47 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "collectedAt": "2026-12-30T15:47:22+09:00",
      "note": "",
      "marketCap": "64조 5,520억원"
    },
    {
      "id": "kr-032830",
      "group": "한국 시총 TOP 10",
      "name": "8. 삼성생명",
      "unit": "원",
      "value": 270000,
      "change": -4500,
      "changePct": -1.64,
      "open": 273500,
      "high": 273500,
      "low": 258500,
      "decimals": 0,
      "asOf": "2026-12-30 15:47 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "collectedAt": "2026-12-30T15:47:22+09:00",
      "note": "",
      "marketCap": "54조원"
    },
    {
      "id": "kr-068270",
      "group": "한국 시총 TOP 10",
      "name": "9. 셀트리온",
      "unit": "원",
      "value": 232500,
      "change": 8000,
      "changePct": 3.56,
      "open": 224000,
      "high": 234000,
      "low": 222500,
      "decimals": 0,
      "asOf": "2026-12-30 15:47 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/068270"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/068270"
      },
      "collectedAt": "2026-12-30T15:47:22+09:00",
      "note": "",
      "marketCap": "53조 9,700억원"
    },
    {
      "id": "kr-105560",
      "group": "한국 시총 TOP 10",
      "name": "10. KB금융",
      "unit": "원",
      "value": 142400,
      "change": -2400,
      "changePct": -1.66,
      "open": 144500,
      "high": 144900,
      "low": 141700,
      "decimals": 0,
      "asOf": "2026-12-30 15:47 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "collectedAt": "2026-12-30T15:47:22+09:00",
      "note": "",
      "marketCap": "50조 5,075억원"
    }
  ],
  "news": [
    {
      "title": "원·달러 환율, 2.7원 오른 1333.0원 마감(종합)",
      "press": "뉴시스",
      "url": "https://news.google.com/rss/articles/CBMiYEFVX3lxTE5IWHZFbGdsSDlya0Zlc3FyZmxLTk5xTjRndVpaZTZhUDR0WnQ0SmtkeHgweEtWOEhPXzVFM2ZLUm5yR2tiTnJzNEVHdlViN2szdmQzQ2lkSm82c2FfSkx4VtIBeEFVX3lxTFBQZUtMMWk2UDd2Zzd2OVdaQ2R1SE5VVzZBOThyY3lmS2gtd3NwT053WkpFVWFMNk1LVE5LV2paVEVtZEl6aHpoVXI1Slp6cVZmcGlMUjJEX25nSWdNTW1LZGYwZDF2VFR1OWw5TXkzaDdBOExwVHMwVg?oc=5",
      "publishedAt": "2026-12-30",
      "collectedAt": "2026-12-30T15:47:22+09:00"
    },
    {
      "title": "[마감시황] 코스피, 5100선에서 한 해 마무리…삼전·닉스 2%대 하락",
      "press": "블록미디어",
      "url": "https://news.google.com/rss/articles/CBMiWEFVX3lxTE9kbUoxQVM3V0hLU281cF9ZRWQ0b1kxY2tMdy1TdHd0SW9PX3RZY3c4d2Y5REhsaXNVM21CS2ZndTRDUmd4b3FQYWVLRVE3Z3NSUDNTeGNrRXE?oc=5",
      "publishedAt": "2026-12-30",
      "collectedAt": "2026-12-30T15:47:22+09:00"
    },
    {
      "title": "[시황발자국] 12월 30일(수) 2026년 폐장일 마감시황 : 코스피는 숨 고르기(-1.16%), 코스닥은 불기둥(+2.27%)! 한 해 수고 많으셨습니다",
      "press": "네이버 프리미엄콘텐츠",
      "url": "https://news.google.com/rss/articles/CBMiiAFBVV95cUxQbmZ2WUtocHNIMU8zTXFTcmZOT2xEUDFBSjVkazcyTGNmTDR4VHRZUENCMW9aY1RuY2xlV2RMWnF1alFuUmxWMkNXR2VNbU5DOWFNeS04cXd1RjR0OVJHeThNc1EwOGZDWktsaEFPd1R4WWxtMzJaOWtxZUlrakFBNk9PdmdDa210?oc=5",
      "publishedAt": "2026-12-30",
      "collectedAt": "2026-12-30T15:47:22+09:00"
    },
    {
      "title": "코스피, 폐장일 1.16% 하락…5170선 마감",
      "press": "스트레이트뉴스",
      "url": "https://news.google.com/rss/articles/CBMic0FVX3lxTFBBQlQtX1BEbXhZMndDeFZobUJTWVlkN1lwblZuSUJBRVlER2p1c3BNX281dUhuMmw3YWp3Wm4yV1NianpzV1VEbEhjVkJ6Y0tzUWRnV1lnUk5vNjIyQ2t5dVRCcmkzaWxaSXNsV3Q4NTI1TEXSAXdBVV95cUxQeGp6UFhoUFBFWkxuN1BsTFdmTVhVbEQ2anptR3JkZ3htdDFUZWIwUlJZTWFZRzJKeGhrbGFwdUdHaGh1UUx6YlhKc002WmRlZDBqMV8wY2VCZkl1a2dHMEVJVVZURzVvcWJtOHJYMDFPNGVwc0Q2cw?oc=5",
      "publishedAt": "2026-12-30",
      "collectedAt": "2026-12-30T15:47:22+09:00"
    },
    {
      "title": "원/달러 환율, 2.7원 오른 1333.0원 마감",
      "press": "머니투데이",
      "url": "https://news.google.com/rss/articles/CBMia0FVX3lxTE9IUWwtRVdUbXRjQkFIZERPVVMyUk05TEliWUFKbEJLaEdHWlA4VzVrbHg3NGJteTZyTXdxMVNXNDQ5TFN2NVBKSEt4SUtHbWwtY01DNUNSZVhUSzZ2Y01FTXJFd0NYOXVDRU800gFwQVVfeXFMTXZXY1dRcklfUXl0ZFhKaTlOREM4Sm9lVE1YaWNoVE1TdlhZYlBaVHlkbXY5UXA4cWZHSjVKaktjQXBmRVpiUW9XS0hHZTVKVUdkVHV1Q1NIbm9tZmdDME5rbTd3dnRacmVvTGRRVTFBRw?oc=5",
      "publishedAt": "2026-12-30",
      "collectedAt": "2026-12-30T15:47:22+09:00"
    },
    {
      "title": "[속보]원·달러 환율, 2.7원 오른 1333.0원 마감",
      "press": "뉴시스",
      "url": "https://news.google.com/rss/articles/CBMiYEFVX3lxTFBQVzBGWnpsbXVZLUd6Rmk5WTMwRTlCYUdEV0hPZjVNR25CYXZ2R2l3LTlJZHFTbG44X1hWcmxfOUdYLTBVNEdkc2RnRGVKWEJLcEdiOGQxbXdHaFM1a1VWMtIBeEFVX3lxTE90NmZwRmRKZ1FzTEpzNzdoazBLNDY3d1FSVDAwTEJHcUVYemp1WlowOTk2Q0xpTl93Y1M1MTl6aDNGbjVFUW1sY0x5Wk5QU2hxaS1YZzNWREJmVHRVRm9PTUUycDJBRElEcjBtRVVyNGdSQVNhR09ObQ?oc=5",
      "publishedAt": "2026-12-30",
      "collectedAt": "2026-12-30T15:47:22+09:00"
    },
    {
      "title": "삼성전자·SK하이닉스, 대외 악재 딛고 상승 마감",
      "press": "nbn 시사경제",
      "url": "https://news.google.com/rss/articles/CBMiakFVX3lxTE9RMkFqMkVISUdFczlqWm5TLUlIMzA5eHNTNUVyai1UVE1xSWVmYXBvWFBSRFdfY2FDdS1UMmpGNXY1Qkl2RFRxd29WQ21tZmZlMTBkMWVhampWVFlUc0Uyd2tKcDNmNHluZnc?oc=5",
      "publishedAt": "2026-12-30",
      "collectedAt": "2026-12-30T15:47:22+09:00"
    },
    {
      "title": "[국내 증시 브리핑] 코스피 5,143.20 마감…외국인 반도체 매도에 1.82% 하락",
      "press": "센머니",
      "url": "https://news.google.com/rss/articles/CBMiT0FVX3lxTE02TFhHVzVYRW1ZQ3QwSWROaGp2SU5NaVNBX2twSTQxU3BmYUNVbXlaQmtUeS1OUWcxVnVFR29PNXhVZFFESXdkcXU2UDlOcWs?oc=5",
      "publishedAt": "2026-12-30",
      "collectedAt": "2026-12-30T15:47:22+09:00"
    },
    {
      "title": "[오늘의 원화] 달러-원 1,330.5원 출발…전 거래일 마감보다 0.2원 높게",
      "press": "토큰포스트",
      "url": "https://news.google.com/rss/articles/CBMiWEFVX3lxTE1UemN2RHY4SnZaYkQ2YUkxeEp2RERHdElDc3dpYXFTQmZrZnl3WlgtXzJWcmU2WG1taXhxNGxXZ19jT3F3V3VvMDE2Z2g0TkQwYWJLbkNzVUfSAV5BVV95cUxOUDFFVTFwVG9hcWdPNDNWMGh4TVlvd2RPNDdLaVBval9KMXNZeGhFcVpPZmY4V2RuTndidUlPWkJ5TUZUNHFfS2pKWlQzQnhsejk1ejZzT0hsalkyN1NR?oc=5",
      "publishedAt": "2026-12-30",
      "collectedAt": "2026-12-30T15:47:22+09:00"
    },
    {
      "title": "[개장시황] 코스피, ‘미 금리·반도체 약세’에 1.49% 하락 출발",
      "press": "라이센스뉴스",
      "url": "https://news.google.com/rss/articles/CBMia0FVX3lxTE02Q0IwTFhtMGEwVU9FcGdWSHBpUW9vdUFhTnBTeXBYUTlVTkJObjRfci00bzhLVEJwTTdkWnFsR1h0Wjh4VnFCMklTczdEZjdiMWtCWFBjZTlaSEZYT0x5TnNxRnJpa0k4a2hF?oc=5",
      "publishedAt": "2026-12-30",
      "collectedAt": "2026-12-30T15:47:22+09:00"
    },
    {
      "title": "국채금리 부담에 뉴욕증시 하락…나스닥 0.6%↓",
      "press": "중소기업신문",
      "url": "https://news.google.com/rss/articles/CBMibEFVX3lxTE1Lak1RYmVub0hPUlJva0RDQTlfcTJWdjlyNmN2Ujc0MThhWmlKVDRXLVlhdXlfcVRTQ1JoWmMyTXpJN2NjamIyanJfSVpwc2hmOUdGVEdDbkxVd2lKc1pQRGR6V3NKdkVUVFMtSw?oc=5",
      "publishedAt": "2026-12-30",
      "collectedAt": "2026-12-30T15:47:22+09:00"
    },
    {
      "title": "[뉴욕증시] 나스닥 2만5000 내줘…구글 코드 탈취 여파",
      "press": "자본시장뉴스",
      "url": "https://news.google.com/rss/articles/CBMiaEFVX3lxTE15enMxVllRTmN5b0IyX1dzSlBLRDh4eHg1QU1CUEhib2JZT2lpMk1KVmowVFZUbHJUUFFJRWxvZWdheUdWRWZ5eGNXNTlvSGM5Yk5pZ042WU4weE1PZjZ3S0NRVzA3WHFn?oc=5",
      "publishedAt": "2026-12-30",
      "collectedAt": "2026-12-30T15:47:22+09:00"
    },
    {
      "title": "Stock Market Today, QQQ Falls 0.58% as Stocks Close Lower",
      "press": "Gotrade",
      "url": "https://news.google.com/rss/articles/CBMifEFVX3lxTE9xZVZMVFpMYW1KQTZ4N3dVWi1lTmdqWGM4all5VWktUmhBZlYwSmprODMyWDQ3YXEzaTc4RWlrQkQxQTRGQndRWUcwSUxHUWdxS2JSaWhaaUpDLTZkdExVNlNoUXBaOHVFS0c5SXdjanhzZldqQ2lFUE1OWkY?oc=5",
      "publishedAt": "2026-12-30",
      "collectedAt": "2026-12-30T15:47:22+09:00"
    },
    {
      "title": "Asian shares are mixed after a pullback in major tech stocks drags Wall St lower",
      "press": "Yahoo Finance",
      "url": "https://news.google.com/rss/articles/CBMiqAFBVV95cUxQSVdTeFc3SGVtMHUxV1lzWVZIWGZPSnBja0d5RVhsVlVfMmZ6b0hBWUdVNzdiQVFIa1ZxQWtjWE9VXzFhNTB6OGZiYjRVZ0ttRFNPTmJENlkyU01YUkJGSEQtaGdRZUdjTUZOMzNaNTZuX2syaGZzbHkyS28wMTNfdXZPem44eGkySGwyeFdxVlBfSC05SWhCSV9rbUQxbU1zMEJ4VzI5aDc?oc=5",
      "publishedAt": "2026-12-30",
      "collectedAt": "2026-12-30T15:47:22+09:00"
    },
    {
      "title": "Equities end lower as AI worries, rising yields stir caution",
      "press": "Reuters",
      "url": "https://news.google.com/rss/articles/CBMirAFBVV95cUxNVzVIY2VFOGlvR29YLS1CTVRMMjhWNEFZS0dmQmU2OWZidGZEcTB3TDVLdUdJZUZnYnpRSE5sX01QRlVZWmM2SGoxMXBEZDd4VGhyeVJZYTF1bER0TmpBNnpLSzhHUUxCbFhqU05HWFdBWkdQV2pBa0lfTzN6aUR2RFkxbnFycGpORFh2RkNZZEc0elZJeWd5X3VkQkhfTzBMQndmUl9lLWlmOWF2?oc=5",
      "publishedAt": "2026-12-30",
      "collectedAt": "2026-12-30T15:47:22+09:00"
    }
  ]
};
