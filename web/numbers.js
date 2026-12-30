// 시황 현황판 숫자 파일 (GitHub Actions가 5분마다 자동 생성)
// - 시세: CNBC 시세 데이터(지연 시세일 수 있음), 뉴스: Google 뉴스 RSS
// - 가져오지 못한 지표는 이전 값을 그대로 두며, 그 값의 asOf·collectedAt이 함께 남는다.
window.MARKET_DATA = {
  "generatedAt": "2026-12-31T05:08:39+09:00",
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
      "collectedAt": "2026-12-31T05:08:39+09:00",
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
      "collectedAt": "2026-12-31T05:08:39+09:00",
      "note": ""
    },
    {
      "id": "sp500",
      "group": "주식",
      "name": "S&P 500",
      "unit": "pt",
      "value": 7304.56,
      "change": -88.84,
      "changePct": -1.2,
      "open": 7397.32,
      "high": 7401.7,
      "low": 7300.64,
      "asOf": "2026-12-30 15:08 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "collectedAt": "2026-12-31T05:08:39+09:00",
      "note": ""
    },
    {
      "id": "nasdaq",
      "group": "주식",
      "name": "나스닥 종합",
      "unit": "pt",
      "value": 24600.27,
      "change": -336.06,
      "changePct": -1.35,
      "open": 24973.02,
      "high": 24999.65,
      "low": 24565.92,
      "asOf": "2026-12-30 15:08 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "collectedAt": "2026-12-31T05:08:39+09:00",
      "note": ""
    },
    {
      "id": "dow",
      "group": "주식",
      "name": "다우 존스",
      "unit": "pt",
      "value": 49860.25,
      "change": -595.69,
      "changePct": -1.18,
      "open": 50448.66,
      "high": 50495.69,
      "low": 49858.83,
      "asOf": "2026-12-30 15:08 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "collectedAt": "2026-12-31T05:08:39+09:00",
      "note": ""
    },
    {
      "id": "ndx",
      "group": "주식",
      "name": "나스닥 100",
      "unit": "pt",
      "value": 27412.41,
      "change": -343.36,
      "changePct": -1.24,
      "open": 27832.73,
      "high": 27887.64,
      "low": 27374.35,
      "asOf": "2026-12-30 15:08 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "collectedAt": "2026-12-31T05:08:39+09:00",
      "note": ""
    },
    {
      "id": "usdkrw",
      "group": "환율",
      "name": "원/달러 (USD)",
      "unit": "원",
      "value": 1335.17,
      "change": 3.66,
      "changePct": 0.27,
      "open": 1331.59,
      "high": 1337.73,
      "low": 1328.58,
      "asOf": "2026-12-30 15:08 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "collectedAt": "2026-12-31T05:08:39+09:00",
      "note": ""
    },
    {
      "id": "jpykrw",
      "group": "환율",
      "name": "원/엔 (100엔)",
      "unit": "원",
      "value": 822.3,
      "change": 4.27,
      "changePct": 0.52,
      "open": 817.88,
      "high": 824,
      "low": 817.72,
      "asOf": "2026-12-30 15:08 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "collectedAt": "2026-12-31T05:08:39+09:00",
      "note": ""
    },
    {
      "id": "eurkrw",
      "group": "환율",
      "name": "원/유로 (EUR)",
      "unit": "원",
      "value": 1415.15,
      "change": 0.55,
      "changePct": 0.04,
      "open": 1414.68,
      "high": 1421.47,
      "low": 1410.15,
      "asOf": "2026-12-30 15:08 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "collectedAt": "2026-12-31T05:08:39+09:00",
      "note": ""
    },
    {
      "id": "us10y",
      "group": "채권금리",
      "name": "미국 국채 10년",
      "unit": "%",
      "value": 5.058,
      "change": -0.006,
      "changePct": "확인 필요",
      "open": 5.06,
      "high": 5.093,
      "low": 5.048,
      "asOf": "2026-12-30 15:06 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "collectedAt": "2026-12-31T05:08:39+09:00",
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
      "collectedAt": "2026-12-31T05:08:39+09:00",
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
      "collectedAt": "2026-12-31T05:08:39+09:00",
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
      "collectedAt": "2026-12-31T05:08:39+09:00",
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
      "collectedAt": "2026-12-31T05:08:39+09:00",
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
      "value": 3531.8,
      "change": -32.4,
      "changePct": -0.91,
      "open": 3558.7,
      "high": 3583,
      "low": 3524.7,
      "asOf": "2026-12-30 14:58 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "collectedAt": "2026-12-31T05:08:39+09:00",
      "note": ""
    },
    {
      "id": "silver",
      "group": "원자재",
      "name": "은",
      "unit": "달러/oz",
      "value": 40.56,
      "change": -0.91,
      "changePct": -2.2,
      "open": 41.4,
      "high": 41.88,
      "low": 40.42,
      "asOf": "2026-12-30 14:58 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "collectedAt": "2026-12-31T05:08:39+09:00",
      "note": ""
    },
    {
      "id": "wti",
      "group": "원자재",
      "name": "WTI 유가",
      "unit": "달러/배럴",
      "value": 76.33,
      "change": -2.6,
      "changePct": -3.29,
      "open": 78.77,
      "high": 78.85,
      "low": 76.18,
      "asOf": "2026-12-30 14:58 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "collectedAt": "2026-12-31T05:08:39+09:00",
      "note": ""
    },
    {
      "id": "btc",
      "group": "암호화폐",
      "name": "비트코인",
      "unit": "달러",
      "value": 48336.25,
      "change": 448.75,
      "changePct": 0.94,
      "open": 47902.25,
      "high": 49180,
      "low": 47656.39,
      "asOf": "2026-12-30 15:08 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "collectedAt": "2026-12-31T05:08:39+09:00",
      "note": ""
    },
    {
      "id": "eth",
      "group": "암호화폐",
      "name": "이더리움",
      "unit": "달러",
      "value": 1558.55,
      "change": 25.64,
      "changePct": 1.67,
      "open": 1532.65,
      "high": 1595.86,
      "low": 1531.58,
      "asOf": "2026-12-30 15:08 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "collectedAt": "2026-12-31T05:08:39+09:00",
      "note": ""
    },
    {
      "id": "bnb",
      "group": "암호화폐",
      "name": "BNB",
      "unit": "달러",
      "value": 455.3,
      "change": -2.6,
      "changePct": -0.57,
      "open": 457.9,
      "high": 463,
      "low": 453.3,
      "asOf": "2026-12-31 05:08 시세 (한국 시간, 24시간 기준)",
      "source": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "ohlcSource": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "collectedAt": "2026-12-31T05:08:39+09:00",
      "note": "USDT 기준 시세"
    },
    {
      "id": "us-aapl",
      "group": "미국 시총 TOP 10",
      "name": "1. 애플 · AAPL",
      "unit": "달러",
      "value": 338.53,
      "change": -4.87,
      "changePct": -1.42,
      "open": 342.28,
      "high": 343.18,
      "low": 338.12,
      "asOf": "2026-12-30 15:08 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "collectedAt": "2026-12-31T05:08:39+09:00",
      "note": "",
      "marketCap": "4.92조 달러"
    },
    {
      "id": "us-msft",
      "group": "미국 시총 TOP 10",
      "name": "2. 마이크로소프트 · MSFT",
      "unit": "달러",
      "value": 458.93,
      "change": -2.91,
      "changePct": -0.63,
      "open": 460.44,
      "high": 467.22,
      "low": 457.77,
      "asOf": "2026-12-30 15:08 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "collectedAt": "2026-12-31T05:08:39+09:00",
      "note": "",
      "marketCap": "3.41조 달러"
    },
    {
      "id": "us-googl",
      "group": "미국 시총 TOP 10",
      "name": "3. 알파벳 · GOOGL",
      "unit": "달러",
      "value": 280.73,
      "change": -4.82,
      "changePct": -1.69,
      "open": 284.98,
      "high": 285.19,
      "low": 279.84,
      "asOf": "2026-12-30 15:08 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "collectedAt": "2026-12-31T05:08:39+09:00",
      "note": "",
      "marketCap": "3.37조 달러"
    },
    {
      "id": "us-nvda",
      "group": "미국 시총 TOP 10",
      "name": "4. 엔비디아 · NVDA",
      "unit": "달러",
      "value": 135.67,
      "change": -4.45,
      "changePct": -3.17,
      "open": 140.38,
      "high": 140.48,
      "low": 135.24,
      "asOf": "2026-12-30 15:08 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "collectedAt": "2026-12-31T05:08:39+09:00",
      "note": "",
      "marketCap": "3.26조 달러"
    },
    {
      "id": "us-amzn",
      "group": "미국 시총 TOP 10",
      "name": "5. 아마존 · AMZN",
      "unit": "달러",
      "value": 270.59,
      "change": -3.41,
      "changePct": -1.24,
      "open": 274.48,
      "high": 275.43,
      "low": 269.94,
      "asOf": "2026-12-30 15:08 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "collectedAt": "2026-12-31T05:08:39+09:00",
      "note": "",
      "marketCap": "2.93조 달러"
    },
    {
      "id": "us-avgo",
      "group": "미국 시총 TOP 10",
      "name": "6. 브로드컴 · AVGO",
      "unit": "달러",
      "value": 391.82,
      "change": -6.16,
      "changePct": -1.55,
      "open": 399.75,
      "high": 402.04,
      "low": 390.61,
      "asOf": "2026-12-30 15:08 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "collectedAt": "2026-12-31T05:08:39+09:00",
      "note": "",
      "marketCap": "1.87조 달러"
    },
    {
      "id": "us-meta",
      "group": "미국 시총 TOP 10",
      "name": "7. 메타 · META",
      "unit": "달러",
      "value": 700.2,
      "change": -21.87,
      "changePct": -3.03,
      "open": 721.28,
      "high": 721.4,
      "low": 699.2,
      "asOf": "2026-12-30 15:08 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "collectedAt": "2026-12-31T05:08:39+09:00",
      "note": "",
      "marketCap": "1.82조 달러"
    },
    {
      "id": "us-tsla",
      "group": "미국 시총 TOP 10",
      "name": "8. 테슬라 · TSLA",
      "unit": "달러",
      "value": 383.68,
      "change": -0.56,
      "changePct": -0.15,
      "open": 388,
      "high": 390.5,
      "low": 382.33,
      "asOf": "2026-12-30 15:08 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "collectedAt": "2026-12-31T05:08:39+09:00",
      "note": "",
      "marketCap": "1.52조 달러"
    },
    {
      "id": "us-brkb",
      "group": "미국 시총 TOP 10",
      "name": "9. 버크셔 해서웨이 · BRK.B",
      "unit": "달러",
      "value": 591.44,
      "change": 0.55,
      "changePct": 0.09,
      "open": 590.3,
      "high": 592.95,
      "low": 589.27,
      "asOf": "2026-12-30 15:08 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "collectedAt": "2026-12-31T05:08:39+09:00",
      "note": "",
      "marketCap": "1.28조 달러"
    },
    {
      "id": "us-lly",
      "group": "미국 시총 TOP 10",
      "name": "10. 일라이 릴리 · LLY",
      "unit": "달러",
      "value": 1339.49,
      "change": -10.9,
      "changePct": -0.81,
      "open": 1347.94,
      "high": 1361.86,
      "low": 1339.37,
      "asOf": "2026-12-30 15:08 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "collectedAt": "2026-12-31T05:08:39+09:00",
      "note": "",
      "marketCap": "1.26조 달러"
    },
    {
      "id": "kr-005930",
      "group": "한국 시총 TOP 10",
      "name": "1. 삼성전자",
      "unit": "원",
      "value": 176500,
      "change": -4600,
      "changePct": -2.54,
      "open": 177400,
      "high": 177700,
      "low": 175100,
      "decimals": 0,
      "asOf": "2026-12-30 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "collectedAt": "2026-12-31T05:08:39+09:00",
      "note": "",
      "marketCap": "1,031조 8,682억원"
    },
    {
      "id": "kr-000660",
      "group": "한국 시총 TOP 10",
      "name": "2. SK하이닉스",
      "unit": "원",
      "value": 1129000,
      "change": -28000,
      "changePct": -2.42,
      "open": 1130000,
      "high": 1133000,
      "low": 1109000,
      "decimals": 0,
      "asOf": "2026-12-30 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "collectedAt": "2026-12-31T05:08:39+09:00",
      "note": "",
      "marketCap": "797조 9,762억원"
    },
    {
      "id": "kr-402340",
      "group": "한국 시총 TOP 10",
      "name": "3. SK스퀘어",
      "unit": "원",
      "value": 685000,
      "change": -22000,
      "changePct": -3.11,
      "open": 691000,
      "high": 692000,
      "low": 669000,
      "decimals": 0,
      "asOf": "2026-12-30 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "collectedAt": "2026-12-31T05:08:39+09:00",
      "note": "",
      "marketCap": "90조 3,679억원"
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
      "asOf": "2026-12-30 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "collectedAt": "2026-12-31T05:08:39+09:00",
      "note": "",
      "marketCap": "85조 4,100억원"
    },
    {
      "id": "kr-207940",
      "group": "한국 시총 TOP 10",
      "name": "5. 삼성바이오로직스",
      "unit": "원",
      "value": 1588000,
      "change": 121000,
      "changePct": 8.25,
      "open": 1473000,
      "high": 1612000,
      "low": 1471000,
      "decimals": 0,
      "asOf": "2026-12-30 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "collectedAt": "2026-12-31T05:08:39+09:00",
      "note": "",
      "marketCap": "77조 1,148억원"
    },
    {
      "id": "kr-005380",
      "group": "한국 시총 TOP 10",
      "name": "6. 현대차",
      "unit": "원",
      "value": 318500,
      "change": 500,
      "changePct": 0.16,
      "open": 314500,
      "high": 322000,
      "low": 310500,
      "decimals": 0,
      "asOf": "2026-12-30 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "collectedAt": "2026-12-31T05:08:39+09:00",
      "note": "",
      "marketCap": "64조 8,041억원"
    },
    {
      "id": "kr-009150",
      "group": "한국 시총 TOP 10",
      "name": "7. 삼성전기",
      "unit": "원",
      "value": 887000,
      "change": -34000,
      "changePct": -3.69,
      "open": 902000,
      "high": 904000,
      "low": 871000,
      "decimals": 0,
      "asOf": "2026-12-30 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "collectedAt": "2026-12-31T05:08:39+09:00",
      "note": "",
      "marketCap": "64조 4,793억원"
    },
    {
      "id": "kr-068270",
      "group": "한국 시총 TOP 10",
      "name": "8. 셀트리온",
      "unit": "원",
      "value": 232000,
      "change": 7500,
      "changePct": 3.34,
      "open": 224000,
      "high": 234000,
      "low": 222500,
      "decimals": 0,
      "asOf": "2026-12-30 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/068270"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/068270"
      },
      "collectedAt": "2026-12-31T05:08:39+09:00",
      "note": "",
      "marketCap": "53조 8,540억원"
    },
    {
      "id": "kr-032830",
      "group": "한국 시총 TOP 10",
      "name": "9. 삼성생명",
      "unit": "원",
      "value": 269000,
      "change": -5500,
      "changePct": -2,
      "open": 273500,
      "high": 273500,
      "low": 258500,
      "decimals": 0,
      "asOf": "2026-12-30 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "collectedAt": "2026-12-31T05:08:39+09:00",
      "note": "",
      "marketCap": "53조 8,000억원"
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
      "asOf": "2026-12-30 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "collectedAt": "2026-12-31T05:08:39+09:00",
      "note": "",
      "marketCap": "50조 5,075억원"
    }
  ],
  "news": [
    {
      "title": "[마감시황] 올해 마지막 거래일 코스피 1.16% 하락…5,177.80 마감",
      "press": "남도일보",
      "url": "https://news.google.com/rss/articles/CBMibEFVX3lxTE1mU2NPMzBzTzF6TElrQzNLQWhwNnl3ekdPdnU2WFYxc2dwVWRNUGVxNHFwVzlmN0NLWkI3Zm45Z1JqRW8tenFMMHBZVVpJVzlRSXp1QlBlOEV6Vkw4RzNvd2NxMmI0UmNDcnpSbtIBcEFVX3lxTE10ZXlGZ2lieUlGaTAyZlR4eU13VHROS0QxQ0sxaHlqV3ZpbG9hdGtiUmRJVmt4THNEcXdCM3UzMHBMclFOMG5rTndzakNEN21HUHpqWUI0R2k1ZnJpOERxQ2hrWm9hY01hNEZUSnc0OEk?oc=5",
      "publishedAt": "2026-12-30",
      "collectedAt": "2026-12-31T05:08:39+09:00"
    },
    {
      "title": "[외환-마감] 마지막 MAR 거래…하이닉스 배당 역송금 속에 2.70원↑",
      "press": "연합인포맥스",
      "url": "https://news.google.com/rss/articles/CBMicEFVX3lxTFByWTFPX2NOREwwS2pTU2paUkwwSTd0a2tTSzB0UVNRaXBCaDQ0TkFoV05hZU16SGJHVlNQcGM5NWl1UU5QMWFnbUJTUzhXN0JqRXNRaDRXVFdKQlh1bHJUMWNwNnBVUndfdTBhNXZXM2o?oc=5",
      "publishedAt": "2026-12-30",
      "collectedAt": "2026-12-31T05:08:39+09:00"
    },
    {
      "title": "2026년 증시 폐장…코스피 5,177.80 마감·연간 22.9% 상승, 환율 1,333.0원",
      "press": "AI경기방송",
      "url": "https://news.google.com/rss/articles/CBMiUkFVX3lxTFByVG9Jdl9QS0k0ZVRlR2tIcXFveTdpUlhVeWFnLWJYc2JaTEt2S0RqN2J3RWJrZGxoRmUyd0Z1WDRYc3ZFLWxJeXdHODVkUnMyOEE?oc=5",
      "publishedAt": "2026-12-30",
      "collectedAt": "2026-12-31T05:08:39+09:00"
    },
    {
      "title": "[마감시황] 코스피 1.16% 내린 5177.80 마감···외인·기관 1조1657억 순매도",
      "press": "위클리오늘",
      "url": "https://news.google.com/rss/articles/CBMib0FVX3lxTE1NQ1pCVlRrWklqRVI2aW9yUmpuSGlfalVQdWxMNjNBZHdxYWhhczUwYmFfamRHQkJydjdDWHRtZ1pxWXhFY0tLbTQxWFIycnp4cWFDWERpZHRtUExrYWxvTldRYzA3TlJaUTdYS0YtMA?oc=5",
      "publishedAt": "2026-12-30",
      "collectedAt": "2026-12-31T05:08:39+09:00"
    },
    {
      "title": "[마감시황] 12/30 폐장일 코스피 -1.16%, 코스닥 +2.27%",
      "press": "네이버 프리미엄콘텐츠",
      "url": "https://news.google.com/rss/articles/CBMikAFBVV95cUxQdXltLS12ZGtIR3FKa1FScGRJUHdGMllHa3UwOVBILTREZ01oVGFrNFRyeDhuY3hEZVJKYUxNTmRCalVYTFN5V0VLT0pNV3hUNWlLaXVLY0dSdXhtTFM4UTVpeWZ5eGJGcHAxdUZJWlZsTEJ3R1d5V1ExbWF6U1RhQ0FXTVRhbGg5MXBienJaMGg?oc=5",
      "publishedAt": "2026-12-30",
      "collectedAt": "2026-12-31T05:08:39+09:00"
    },
    {
      "title": "원/달러 1,333.00원 마감…100엔 820.41원·유로 1,416.71원",
      "press": "CBC뉴스",
      "url": "https://news.google.com/rss/articles/CBMiaEFVX3lxTE9zWWZIaC1BeXE4NUwtRkl6QldVNXVQcWRnYnJ5SHdXTzFrVDl3TG9iNkpiZklscEJHYXpib1RDOVJMeWd0bXpmX3lKYkx6SWktYUxaamI1cko4am9hWXlxWUVPX2pQVVFT?oc=5",
      "publishedAt": "2026-12-30",
      "collectedAt": "2026-12-31T05:08:39+09:00"
    },
    {
      "title": "[마감시황] 코스피, 올해 마지막 거래일 1.16% 하락 5177.80···연간으로는 22.9% 상승",
      "press": "폴리뉴스 Polinews",
      "url": "https://news.google.com/rss/articles/CBMibkFVX3lxTFBsZWVlTzAxRUtYdDJIOFhmcVRmUVhBT3R0ZWFEUnZESmlEQWc2bllSWWJobUh4dDg2WlVFaHdMRGppdlpQMGlmUVZzR1pOd2N2ejBiSGFOMVBHVmo0WHR2ck1jdTRSWHI4ZjNOR3ln?oc=5",
      "publishedAt": "2026-12-30",
      "collectedAt": "2026-12-31T05:08:39+09:00"
    },
    {
      "title": "코스피 내리고 코스닥은 2.27% 상승…올 증시 마감",
      "press": "더나은미래",
      "url": "https://news.google.com/rss/articles/CBMiUkFVX3lxTE9obklQdHN6N1JtdnhSa29mVmt6dlJ1dFFJNkZwSVhnMGJ4MlhoeXlybi1pc1dXc3M2ZV9qMk1taWNNWmNlSzFVS2ZuSVRqZks1ZEE?oc=5",
      "publishedAt": "2026-12-30",
      "collectedAt": "2026-12-31T05:08:39+09:00"
    },
    {
      "title": "[마감시황] 폐장일 코스피 5177.80…연간 22% 상승",
      "press": "자본시장뉴스",
      "url": "https://news.google.com/rss/articles/CBMiaEFVX3lxTE80TjVRMzZNOFAtVHVGNUV0NnIxSUlpOXRBSE11clp4NTlIRklYaWtURDJwMENYSE5HRHVYY1MtbEoxRGQyWTFpU1pqV2xPN2VfbnEtejVhUFdjT3h2cURZdTE2a296cldf?oc=5",
      "publishedAt": "2026-12-30",
      "collectedAt": "2026-12-31T05:08:39+09:00"
    },
    {
      "title": "[1230마감체크] 코스피, 반도체주 부진에 1.16% 하락... 연간 22.87% 상승 마감",
      "press": "인포스탁데일리",
      "url": "https://news.google.com/rss/articles/CBMidkFVX3lxTE9Edk5jZmhnU294dW1rV00yWVlrZzduaTNzdDk1bmhScnBNTmx3WkVFMnJKcENRSV81cHdhTE9uZkRZNnlzNG8tTTl1bUhVelZvNEZwQldYeEJqWTluRFNmTGFzZzdsbW9oM3JITnB3NFdYWFp3elE?oc=5",
      "publishedAt": "2026-12-30",
      "collectedAt": "2026-12-31T05:08:39+09:00"
    },
    {
      "title": "[마감시황] 코스피, 반도체 대형주 약세로 올해 마감...코스닥은 2.27% 상승",
      "press": "한양경제",
      "url": "https://news.google.com/rss/articles/CBMickFVX3lxTE0tSU1mNmQxZGJHVkEtZkM5TXdvOG1HM0pYQ0JlT3FvUXBtQ2tPdklWa3pobHllYy1sQW1oYzl0OFE1Vmw1X3FOQVF6TXN0OXNZVjNBbHB1LUVvV053bXpUZ1NOTV8wSkNfbkczUlp1ckRJZw?oc=5",
      "publishedAt": "2026-12-30",
      "collectedAt": "2026-12-31T05:08:39+09:00"
    },
    {
      "title": "강달러에 하이닉스 배당금 역송금 경계까지…환율 2.7원 오른 1333원 마감 [김혜란의 FX]",
      "press": "서울경제",
      "url": "https://news.google.com/rss/articles/CBMiUkFVX3lxTE52VlFuM2ptQlZZNnFmTllrZGpVQXFJVjBRelJKMlhHRVQyUTNVekl2bWNTRU5kQ3JlNFF4c3JHSVoxTU9LdTN5S0NnSjlsVkhQelHSAVNBVV95cUxPRzd6SEFTMTJ3VEVkN09xOVZqTk8wUGdEbFhmSGN5emJSbUhGQ01PNWtiTmY0ekxSUWVIdEhFbXhfODJsbWpjc3Zkb3lEa3lteGNYRQ?oc=5",
      "publishedAt": "2026-12-30",
      "collectedAt": "2026-12-31T05:08:39+09:00"
    },
    {
      "title": "US stocks slide for third straight day as Wall Street rounds out final days of trading in 2026",
      "press": "RiverBender.com",
      "url": "https://news.google.com/rss/articles/CBMirAFBVV95cUxQN1RndjhBQXBvR2ZNVi1qQW5Eb0JCTUxGZEtXVTlEWmYxN0hMeko4ZmJVdHJaeURtSEpoOS1pOXVqeWUtbHdqWEFYbGRkc1NBMlppd0FHS1hKUV9zTUl6ekZUU21Ca0I2dXljZ3FHN1k0M2Y5bUdZUGpJaGgwRGNtWk51VVdUU2xFUktzcVhoLVVveVFJTGZ1cEw5SmpPY010eXhkN3lTZ3F6VDdx?oc=5",
      "publishedAt": "2026-12-31",
      "collectedAt": "2026-12-31T05:08:39+09:00"
    },
    {
      "title": "Cisco Stock Finally Beat Its Dot-Com Peak… Sort Of",
      "press": "24/7 Wall St.",
      "url": "https://news.google.com/rss/articles/CBMimAFBVV95cUxQd2lONUt2M3JXM0RiUkhvOUkwMlJaSE51Z1hoMTU1SF8wQms2MF9ySDZvRWk3OG4yYVNDbmlKSExib2Jpd0ZNeG9QQ2VQaEJHdHlKMlBucmg4R09wV1Q4LThOTURDUU0xU1lHcFowZWk5UzhqS0JFWklUNE9hUVB1MS1EN3lONE50Ql9UdmRWRWg0ZFBwbHhrQg?oc=5",
      "publishedAt": "2026-12-31",
      "collectedAt": "2026-12-31T05:08:39+09:00"
    },
    {
      "title": "U.S. stocks slide for third straight day as Wall Street rounds out final days of trading in 2026",
      "press": "Pittsburgh Post-Gazette",
      "url": "https://news.google.com/rss/articles/CBMiuAFBVV95cUxOTU9GTnlIdjRGNTRUSXdZZDFGY0lRaUg3NkV6RGt5ai1qbGRid0FpNGVsckV1Vnh1eWdaY1F1ZEhUQWR5bVZhdWNLbkYxTEs5NVhyTW5fTDJSZU5qUGRnYXVLNzcydlNUQW5xRnV4Q3JXaUFtQWgtTWdWQk9Gcmk5TWdhSjdDUTBRNjgyWS1LOG9ISS1Kb3dCM2xOMlJwbFIzRE8waHFYbHY3blhHWXhzTWVyZkNqOWpo?oc=5",
      "publishedAt": "2026-12-30",
      "collectedAt": "2026-12-31T05:08:39+09:00"
    }
  ]
};
