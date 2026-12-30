// 시황 현황판 숫자 파일 (GitHub Actions가 5분마다 자동 생성)
// - 시세: CNBC 시세 데이터(지연 시세일 수 있음), 뉴스: Google 뉴스 RSS
// - 가져오지 못한 지표는 이전 값을 그대로 두며, 그 값의 asOf·collectedAt이 함께 남는다.
window.MARKET_DATA = {
  "generatedAt": "2026-12-31T07:25:10+09:00",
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
      "collectedAt": "2026-12-31T07:25:10+09:00",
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
      "collectedAt": "2026-12-31T07:25:10+09:00",
      "note": ""
    },
    {
      "id": "sp500",
      "group": "주식",
      "name": "S&P 500",
      "unit": "pt",
      "value": 7331.44,
      "change": -61.96,
      "changePct": -0.84,
      "open": 7397.32,
      "high": 7401.7,
      "low": 7300.64,
      "asOf": "2026-12-30 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "collectedAt": "2026-12-31T07:25:10+09:00",
      "note": ""
    },
    {
      "id": "nasdaq",
      "group": "주식",
      "name": "나스닥 종합",
      "unit": "pt",
      "value": 24729.82,
      "change": -206.51,
      "changePct": -0.83,
      "open": 24973.02,
      "high": 24999.65,
      "low": 24565.92,
      "asOf": "2026-12-30 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "collectedAt": "2026-12-31T07:25:10+09:00",
      "note": ""
    },
    {
      "id": "dow",
      "group": "주식",
      "name": "다우 존스",
      "unit": "pt",
      "value": 49962.51,
      "change": -493.43,
      "changePct": -0.98,
      "open": 50448.66,
      "high": 50495.69,
      "low": 49858.83,
      "asOf": "2026-12-30 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "collectedAt": "2026-12-31T07:25:10+09:00",
      "note": ""
    },
    {
      "id": "ndx",
      "group": "주식",
      "name": "나스닥 100",
      "unit": "pt",
      "value": 27555.18,
      "change": -200.59,
      "changePct": -0.72,
      "open": 27832.73,
      "high": 27887.64,
      "low": 27374.35,
      "asOf": "2026-12-30 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "collectedAt": "2026-12-31T07:25:10+09:00",
      "note": ""
    },
    {
      "id": "usdkrw",
      "group": "환율",
      "name": "원/달러 (USD)",
      "unit": "원",
      "value": 1334.98,
      "change": -0.37,
      "changePct": -0.03,
      "open": 1335.63,
      "high": 1335.99,
      "low": 1335.4,
      "asOf": "2026-12-30 17:25 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "collectedAt": "2026-12-31T07:25:10+09:00",
      "note": ""
    },
    {
      "id": "jpykrw",
      "group": "환율",
      "name": "원/엔 (100엔)",
      "unit": "원",
      "value": 822.13,
      "change": 0.22,
      "changePct": 0.03,
      "open": 821.91,
      "high": 822.67,
      "low": 822.24,
      "asOf": "2026-12-30 17:25 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "collectedAt": "2026-12-31T07:25:10+09:00",
      "note": ""
    },
    {
      "id": "eurkrw",
      "group": "환율",
      "name": "원/유로 (EUR)",
      "unit": "원",
      "value": 1414.95,
      "change": -0.25,
      "changePct": -0.02,
      "open": 1415.34,
      "high": 1416.02,
      "low": 1415.79,
      "asOf": "2026-12-30 17:25 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "collectedAt": "2026-12-31T07:25:10+09:00",
      "note": ""
    },
    {
      "id": "us10y",
      "group": "채권금리",
      "name": "미국 국채 10년",
      "unit": "%",
      "value": 5.076,
      "change": 0.012,
      "changePct": "확인 필요",
      "open": 5.06,
      "high": 5.093,
      "low": 5.048,
      "asOf": "2026-12-30 16:59 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "collectedAt": "2026-12-31T07:25:10+09:00",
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
      "collectedAt": "2026-12-31T07:25:10+09:00",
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
      "collectedAt": "2026-12-31T07:25:10+09:00",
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
      "collectedAt": "2026-12-31T07:25:10+09:00",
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
      "collectedAt": "2026-12-31T07:25:10+09:00",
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
      "value": 3537,
      "change": -27.2,
      "changePct": -0.76,
      "open": 3558.7,
      "high": 3583,
      "low": 3524.7,
      "asOf": "2026-12-30 16:59 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "collectedAt": "2026-12-31T07:25:10+09:00",
      "note": ""
    },
    {
      "id": "silver",
      "group": "원자재",
      "name": "은",
      "unit": "달러/oz",
      "value": 40.65,
      "change": -0.82,
      "changePct": -1.98,
      "open": 41.4,
      "high": 41.88,
      "low": 40.42,
      "asOf": "2026-12-30 16:59 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "collectedAt": "2026-12-31T07:25:10+09:00",
      "note": ""
    },
    {
      "id": "wti",
      "group": "원자재",
      "name": "WTI 유가",
      "unit": "달러/배럴",
      "value": 77.43,
      "change": -1.5,
      "changePct": -1.9,
      "open": 78.77,
      "high": 78.85,
      "low": 76.18,
      "asOf": "2026-12-30 16:59 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "collectedAt": "2026-12-31T07:25:10+09:00",
      "note": ""
    },
    {
      "id": "btc",
      "group": "암호화폐",
      "name": "비트코인",
      "unit": "달러",
      "value": 49672.5,
      "change": 1785,
      "changePct": 3.73,
      "open": 47902.25,
      "high": 49829.75,
      "low": 47656.39,
      "asOf": "2026-12-30 17:25 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "collectedAt": "2026-12-31T07:25:10+09:00",
      "note": ""
    },
    {
      "id": "eth",
      "group": "암호화폐",
      "name": "이더리움",
      "unit": "달러",
      "value": 1584.52,
      "change": 51.61,
      "changePct": 3.37,
      "open": 1532.65,
      "high": 1595.86,
      "low": 1531.58,
      "asOf": "2026-12-30 17:25 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "collectedAt": "2026-12-31T07:25:10+09:00",
      "note": ""
    },
    {
      "id": "bnb",
      "group": "암호화폐",
      "name": "BNB",
      "unit": "달러",
      "value": 463.4,
      "change": 4.3,
      "changePct": 0.94,
      "open": 459.1,
      "high": 466,
      "low": 453.3,
      "asOf": "2026-12-31 07:25 시세 (한국 시간, 24시간 기준)",
      "source": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "ohlcSource": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "collectedAt": "2026-12-31T07:25:10+09:00",
      "note": "USDT 기준 시세"
    },
    {
      "id": "us-aapl",
      "group": "미국 시총 TOP 10",
      "name": "1. 애플 · AAPL",
      "unit": "달러",
      "value": 339.98,
      "change": -3.42,
      "changePct": -1,
      "open": 342.28,
      "high": 343.18,
      "low": 338.12,
      "asOf": "2026-12-30 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "collectedAt": "2026-12-31T07:25:10+09:00",
      "note": "",
      "marketCap": "4.94조 달러"
    },
    {
      "id": "us-msft",
      "group": "미국 시총 TOP 10",
      "name": "2. 마이크로소프트 · MSFT",
      "unit": "달러",
      "value": 462.17,
      "change": 0.33,
      "changePct": 0.07,
      "open": 460.44,
      "high": 467.22,
      "low": 457.77,
      "asOf": "2026-12-30 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "collectedAt": "2026-12-31T07:25:10+09:00",
      "note": "",
      "marketCap": "3.43조 달러"
    },
    {
      "id": "us-googl",
      "group": "미국 시총 TOP 10",
      "name": "3. 알파벳 · GOOGL",
      "unit": "달러",
      "value": 282.05,
      "change": -3.5,
      "changePct": -1.23,
      "open": 284.98,
      "high": 285.19,
      "low": 279.84,
      "asOf": "2026-12-30 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "collectedAt": "2026-12-31T07:25:10+09:00",
      "note": "",
      "marketCap": "3.38조 달러"
    },
    {
      "id": "us-nvda",
      "group": "미국 시총 TOP 10",
      "name": "4. 엔비디아 · NVDA",
      "unit": "달러",
      "value": 136.67,
      "change": -3.44,
      "changePct": -2.46,
      "open": 140.38,
      "high": 140.48,
      "low": 135.24,
      "asOf": "2026-12-30 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "collectedAt": "2026-12-31T07:25:10+09:00",
      "note": "",
      "marketCap": "3.28조 달러"
    },
    {
      "id": "us-amzn",
      "group": "미국 시총 TOP 10",
      "name": "5. 아마존 · AMZN",
      "unit": "달러",
      "value": 271.84,
      "change": -2.15,
      "changePct": -0.78,
      "open": 274.48,
      "high": 275.43,
      "low": 269.94,
      "asOf": "2026-12-30 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "collectedAt": "2026-12-31T07:25:10+09:00",
      "note": "",
      "marketCap": "2.94조 달러"
    },
    {
      "id": "us-avgo",
      "group": "미국 시총 TOP 10",
      "name": "6. 브로드컴 · AVGO",
      "unit": "달러",
      "value": 393.69,
      "change": -4.29,
      "changePct": -1.08,
      "open": 399.75,
      "high": 402.04,
      "low": 390.61,
      "asOf": "2026-12-30 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "collectedAt": "2026-12-31T07:25:10+09:00",
      "note": "",
      "marketCap": "1.88조 달러"
    },
    {
      "id": "us-meta",
      "group": "미국 시총 TOP 10",
      "name": "7. 메타 · META",
      "unit": "달러",
      "value": 705.19,
      "change": -16.88,
      "changePct": -2.34,
      "open": 721.28,
      "high": 721.4,
      "low": 699.2,
      "asOf": "2026-12-30 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "collectedAt": "2026-12-31T07:25:10+09:00",
      "note": "",
      "marketCap": "1.83조 달러"
    },
    {
      "id": "us-tsla",
      "group": "미국 시총 TOP 10",
      "name": "8. 테슬라 · TSLA",
      "unit": "달러",
      "value": 387.54,
      "change": 3.3,
      "changePct": 0.86,
      "open": 388,
      "high": 390.5,
      "low": 382.33,
      "asOf": "2026-12-30 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "collectedAt": "2026-12-31T07:25:10+09:00",
      "note": "",
      "marketCap": "1.53조 달러"
    },
    {
      "id": "us-brkb",
      "group": "미국 시총 TOP 10",
      "name": "9. 버크셔 해서웨이 · BRK.B",
      "unit": "달러",
      "value": 591.36,
      "change": 0.48,
      "changePct": 0.08,
      "open": 590.3,
      "high": 592.95,
      "low": 589.27,
      "asOf": "2026-12-30 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "collectedAt": "2026-12-31T07:25:10+09:00",
      "note": "",
      "marketCap": "1.27조 달러"
    },
    {
      "id": "us-lly",
      "group": "미국 시총 TOP 10",
      "name": "10. 일라이 릴리 · LLY",
      "unit": "달러",
      "value": 1339.25,
      "change": -11.14,
      "changePct": -0.82,
      "open": 1347.94,
      "high": 1361.86,
      "low": 1338.9,
      "asOf": "2026-12-30 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "collectedAt": "2026-12-31T07:25:10+09:00",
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
      "collectedAt": "2026-12-31T07:25:10+09:00",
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
      "collectedAt": "2026-12-31T07:25:10+09:00",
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
      "collectedAt": "2026-12-31T07:25:10+09:00",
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
      "collectedAt": "2026-12-31T07:25:10+09:00",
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
      "collectedAt": "2026-12-31T07:25:10+09:00",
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
      "collectedAt": "2026-12-31T07:25:10+09:00",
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
      "collectedAt": "2026-12-31T07:25:10+09:00",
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
      "collectedAt": "2026-12-31T07:25:10+09:00",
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
      "collectedAt": "2026-12-31T07:25:10+09:00",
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
      "collectedAt": "2026-12-31T07:25:10+09:00",
      "note": "",
      "marketCap": "50조 5,075억원"
    }
  ],
  "news": [
    {
      "title": "뉴욕증시, 연준 추가 인상 예고 속 사흘째 하락 마감",
      "press": "Chosunbiz",
      "url": "https://news.google.com/rss/articles/CBMingFBVV95cUxPLXRTQk8xS2dzWHp4eFdDNk9SQnlXTU85N1FqU2dHcDFGMzIzQVNIc2F2SG42bm1CNW5ua09LNUVLNHY5QVU3eElmVmZuQU1oUjVlaXpHNjFOdzA3VmN1Q3dVZTJWc3F2TkZ4Q3Y1SXVRSzdOWDRxWWdpSXp1cWtLWWJETWhFeFNBeTdxVFZyUmJQS0lWblNxQnkzTzVXZ9IBsgFBVV95cUxPeDM0UW9zUndqMDE3VF9xbkdIdFFWaFhCamFkV3VUS0pRa1NpMkdnTm1DSnh4YVk4M2M5U0lkSHdKUGlpMUhGS2g3enlXdzJERVBDTC1DbEp6dXdRQzh6R3RGMnk3UEN2bG93ZUlkWE9tOWd6VXJoSWxYUUJWQUZBYU1zU0tYM0pMLXJzNjdFR2tmcEV4dWl0WkpPN3pfUjRYa1dIVFgwUEY0b3JQSXBWdWln?oc=5",
      "publishedAt": "2026-12-31",
      "collectedAt": "2026-12-31T07:25:10+09:00"
    },
    {
      "title": "뉴욕증시 3일째 하락 마감",
      "press": "네이버 프리미엄콘텐츠",
      "url": "https://news.google.com/rss/articles/CBMiggFBVV95cUxNT0xDYzlTZEppcDFiNzhjckxxZVItdFJyTWpHc3BNT3RrZVVvZmhFWHRxc3pvYUJaM3M5ZDlFczVqQlRIZThlc2xyQWZnb0lEUTQzazBTUXRCQUpaSU5fWk02Y3I3UmQzRVhGeWRVakVMa05XSk9LcU9GQzU1eEQtdHFB?oc=5",
      "publishedAt": "2026-12-31",
      "collectedAt": "2026-12-31T07:25:10+09:00"
    },
    {
      "title": "[뉴욕증시 마감] 연준 긴축 경고에 나스닥 0.83%↓…다우 5만선 하회",
      "press": "블록미디어",
      "url": "https://news.google.com/rss/articles/CBMiWEFVX3lxTE1OOEFVc3RqRENuNVdCcS1CbkN2bzlvQ2tIRGdDQ212X0JIX3V1RHQ0cTc4enBYMDZvYjBFVFNsaWpTZ2xXR1NqSGZjVE9FVW9BV3AxR0ZJcjI?oc=5",
      "publishedAt": "2026-12-31",
      "collectedAt": "2026-12-31T07:25:10+09:00"
    },
    {
      "title": "다우 5만선 붕괴…연준 '빅스텝' 경고에 사흘째 급락[뉴욕마감]",
      "press": "머니투데이",
      "url": "https://news.google.com/rss/articles/CBMiaEFVX3lxTFB0WHlLenI3eHpEdzNnQVRFSlFrS3IzR3BQWFpJeUxKOVdyU2MzR3dhS2puS2paWUtpX2pPTDBtblU4eVRaal9fV0J3VjNGY1M2NnU0STEySTFpbm1hMlpLTTVnVktjNFVu0gFuQVVfeXFMT3VJRXJteXVPLVd6Nkl0aUdKUFU0OWtDeWZxRlk2THNPem5kdUJZS21hQmVVZko1OG1ZS1huTWZkTjlaazM1Zmh2MnlqTlZuejh5ZXZleEtQUVZ5UnVjLVVMWi1uRHV2ekVSaXlfUGc?oc=5",
      "publishedAt": "2026-12-31",
      "collectedAt": "2026-12-31T07:25:10+09:00"
    },
    {
      "title": "뉴욕증시 다우·S&P500·나스닥 동반 하락",
      "press": "데일리바이트",
      "url": "https://news.google.com/rss/articles/CBMimAFBVV95cUxQNjB5elhJckxlMlB0Q2IwNkc2d1d6d2tmejVtcEdJVXE5ckJ2WmYyMmxoc01VeXZyc1gtVGIxeUt0ZVJjT2ExM0twVXJuNWZ2ZW9YUjVMbk9xYzZwcmx4eTRqSEl6MWhnd2htZWU5LWNpWDFSRTdTZnIwZHBNa2VqMmh5dW9wb2YyUTZwRG9hbWtqT3NZY0xrQQ?oc=5",
      "publishedAt": "2026-12-31",
      "collectedAt": "2026-12-31T07:25:10+09:00"
    },
    {
      "title": "코나그라브랜즈 뉴욕 증시서 3% 넘게 하락 마감",
      "press": "재경일보",
      "url": "https://news.google.com/rss/articles/CBMiS0FVX3lxTFBfSXlnOWtWaXVRYU9BemVRUjdMVkpCbmNrVlMyMTlDTEQ4THR5UVMwVkxuTWRPTmMtVzJjWVpVamlYZEMxUl8zc3pQWQ?oc=5",
      "publishedAt": "2026-12-31",
      "collectedAt": "2026-12-31T07:25:10+09:00"
    },
    {
      "title": "뉴욕증시, 3일째 하락 마감…산타랠리 실종에 나스닥 0.83%↓",
      "press": "뉴스핌",
      "url": "https://news.google.com/rss/articles/CBMiXEFVX3lxTE5oWWVPQlBId0JENTNLaE1YUW1vSnlVV0hxOFRqX1ZFYVpkUnFEQy03Q2ZTY3J3TzZELVozMTFRS0EzRVg1OTdkYjB6eV9aSUF4UXNFX0dpMDFHc3lJ?oc=5",
      "publishedAt": "2026-12-31",
      "collectedAt": "2026-12-31T07:25:10+09:00"
    },
    {
      "title": "[마감시황] 올해 마지막 거래일 코스피 1.16% 하락…5,177.80 마감",
      "press": "남도일보",
      "url": "https://news.google.com/rss/articles/CBMibEFVX3lxTE1mU2NPMzBzTzF6TElrQzNLQWhwNnl3ekdPdnU2WFYxc2dwVWRNUGVxNHFwVzlmN0NLWkI3Zm45Z1JqRW8tenFMMHBZVVpJVzlRSXp1QlBlOEV6Vkw4RzNvd2NxMmI0UmNDcnpSbtIBcEFVX3lxTE10ZXlGZ2lieUlGaTAyZlR4eU13VHROS0QxQ0sxaHlqV3ZpbG9hdGtiUmRJVmt4THNEcXdCM3UzMHBMclFOMG5rTndzakNEN21HUHpqWUI0R2k1ZnJpOERxQ2hrWm9hY01hNEZUSnc0OEk?oc=5",
      "publishedAt": "2026-12-30",
      "collectedAt": "2026-12-31T07:25:10+09:00"
    },
    {
      "title": "[외환-마감] 마지막 MAR 거래…하이닉스 배당 역송금 속에 2.70원↑",
      "press": "연합인포맥스",
      "url": "https://news.google.com/rss/articles/CBMicEFVX3lxTFByWTFPX2NOREwwS2pTU2paUkwwSTd0a2tTSzB0UVNRaXBCaDQ0TkFoV05hZU16SGJHVlNQcGM5NWl1UU5QMWFnbUJTUzhXN0JqRXNRaDRXVFdKQlh1bHJUMWNwNnBVUndfdTBhNXZXM2o?oc=5",
      "publishedAt": "2026-12-30",
      "collectedAt": "2026-12-31T07:25:10+09:00"
    },
    {
      "title": "2026년 증시 폐장…코스피 5,177.80 마감·연간 22.9% 상승, 환율 1,333.0원",
      "press": "AI경기방송",
      "url": "https://news.google.com/rss/articles/CBMiUkFVX3lxTFByVG9Jdl9QS0k0ZVRlR2tIcXFveTdpUlhVeWFnLWJYc2JaTEt2S0RqN2J3RWJrZGxoRmUyd0Z1WDRYc3ZFLWxJeXdHODVkUnMyOEE?oc=5",
      "publishedAt": "2026-12-30",
      "collectedAt": "2026-12-31T07:25:10+09:00"
    },
    {
      "title": "[마감시황] 코스피 1.16% 내린 5177.80 마감···외인·기관 1조1657억 순매도",
      "press": "위클리오늘",
      "url": "https://news.google.com/rss/articles/CBMib0FVX3lxTE1NQ1pCVlRrWklqRVI2aW9yUmpuSGlfalVQdWxMNjNBZHdxYWhhczUwYmFfamRHQkJydjdDWHRtZ1pxWXhFY0tLbTQxWFIycnp4cWFDWERpZHRtUExrYWxvTldRYzA3TlJaUTdYS0YtMA?oc=5",
      "publishedAt": "2026-12-30",
      "collectedAt": "2026-12-31T07:25:10+09:00"
    },
    {
      "title": "[마감시황] 12/30 폐장일 코스피 -1.16%, 코스닥 +2.27%",
      "press": "네이버 프리미엄콘텐츠",
      "url": "https://news.google.com/rss/articles/CBMikAFBVV95cUxQdXltLS12ZGtIR3FKa1FScGRJUHdGMllHa3UwOVBILTREZ01oVGFrNFRyeDhuY3hEZVJKYUxNTmRCalVYTFN5V0VLT0pNV3hUNWlLaXVLY0dSdXhtTFM4UTVpeWZ5eGJGcHAxdUZJWlZsTEJ3R1d5V1ExbWF6U1RhQ0FXTVRhbGg5MXBienJaMGg?oc=5",
      "publishedAt": "2026-12-30",
      "collectedAt": "2026-12-31T07:25:10+09:00"
    },
    {
      "title": "US stocks slide for third straight day as Wall Street rounds out final days of trading in 2026",
      "press": "RiverBender.com",
      "url": "https://news.google.com/rss/articles/CBMirAFBVV95cUxQN1RndjhBQXBvR2ZNVi1qQW5Eb0JCTUxGZEtXVTlEWmYxN0hMeko4ZmJVdHJaeURtSEpoOS1pOXVqeWUtbHdqWEFYbGRkc1NBMlppd0FHS1hKUV9zTUl6ekZUU21Ca0I2dXljZ3FHN1k0M2Y5bUdZUGpJaGgwRGNtWk51VVdUU2xFUktzcVhoLVVveVFJTGZ1cEw5SmpPY010eXhkN3lTZ3F6VDdx?oc=5",
      "publishedAt": "2026-12-31",
      "collectedAt": "2026-12-31T07:25:10+09:00"
    },
    {
      "title": "Cisco Stock Finally Beat Its Dot-Com Peak… Sort Of",
      "press": "24/7 Wall St.",
      "url": "https://news.google.com/rss/articles/CBMimAFBVV95cUxQd2lONUt2M3JXM0RiUkhvOUkwMlJaSE51Z1hoMTU1SF8wQms2MF9ySDZvRWk3OG4yYVNDbmlKSExib2Jpd0ZNeG9QQ2VQaEJHdHlKMlBucmg4R09wV1Q4LThOTURDUU0xU1lHcFowZWk5UzhqS0JFWklUNE9hUVB1MS1EN3lONE50Ql9UdmRWRWg0ZFBwbHhrQg?oc=5",
      "publishedAt": "2026-12-31",
      "collectedAt": "2026-12-31T07:25:10+09:00"
    },
    {
      "title": "U.S. stocks slide for third straight day as Wall Street rounds out final days of trading in 2026",
      "press": "Pittsburgh Post-Gazette",
      "url": "https://news.google.com/rss/articles/CBMiuAFBVV95cUxOTU9GTnlIdjRGNTRUSXdZZDFGY0lRaUg3NkV6RGt5ai1qbGRid0FpNGVsckV1Vnh1eWdaY1F1ZEhUQWR5bVZhdWNLbkYxTEs5NVhyTW5fTDJSZU5qUGRnYXVLNzcydlNUQW5xRnV4Q3JXaUFtQWgtTWdWQk9Gcmk5TWdhSjdDUTBRNjgyWS1LOG9ISS1Kb3dCM2xOMlJwbFIzRE8waHFYbHY3blhHWXhzTWVyZkNqOWpo?oc=5",
      "publishedAt": "2026-12-30",
      "collectedAt": "2026-12-31T07:25:10+09:00"
    }
  ]
};
