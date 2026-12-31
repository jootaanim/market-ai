// 시황 현황판 숫자 파일 (GitHub Actions가 5분마다 자동 생성)
// - 시세: CNBC 시세 데이터(지연 시세일 수 있음), 뉴스: Google 뉴스 RSS
// - 가져오지 못한 지표는 이전 값을 그대로 두며, 그 값의 asOf·collectedAt이 함께 남는다.
window.MARKET_DATA = {
  "generatedAt": "2026-12-31T12:14:48+09:00",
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
      "collectedAt": "2026-12-31T12:14:48+09:00",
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
      "collectedAt": "2026-12-31T12:14:48+09:00",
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
      "collectedAt": "2026-12-31T12:14:48+09:00",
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
      "collectedAt": "2026-12-31T12:14:48+09:00",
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
      "collectedAt": "2026-12-31T12:14:48+09:00",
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
      "collectedAt": "2026-12-31T12:14:48+09:00",
      "note": ""
    },
    {
      "id": "usdkrw",
      "group": "환율",
      "name": "원/달러 (USD)",
      "unit": "원",
      "value": 1328.82,
      "change": -6.53,
      "changePct": -0.49,
      "open": 1335.63,
      "high": 1335.99,
      "low": 1328.58,
      "asOf": "2026-12-30 22:14 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "collectedAt": "2026-12-31T12:14:48+09:00",
      "note": ""
    },
    {
      "id": "jpykrw",
      "group": "환율",
      "name": "원/엔 (100엔)",
      "unit": "원",
      "value": 818.24,
      "change": -3.67,
      "changePct": -0.45,
      "open": 821.91,
      "high": 822.67,
      "low": 818.24,
      "asOf": "2026-12-30 22:14 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "collectedAt": "2026-12-31T12:14:48+09:00",
      "note": ""
    },
    {
      "id": "eurkrw",
      "group": "환율",
      "name": "원/유로 (EUR)",
      "unit": "원",
      "value": 1408.02,
      "change": -7.18,
      "changePct": -0.51,
      "open": 1415.34,
      "high": 1416.02,
      "low": 1408.43,
      "asOf": "2026-12-30 22:14 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "collectedAt": "2026-12-31T12:14:48+09:00",
      "note": ""
    },
    {
      "id": "us10y",
      "group": "채권금리",
      "name": "미국 국채 10년",
      "unit": "%",
      "value": 5.076,
      "change": 0.02,
      "changePct": "확인 필요",
      "open": 5.083,
      "high": 5.107,
      "low": 5.076,
      "asOf": "2026-12-30 21:45 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "collectedAt": "2026-12-31T12:14:48+09:00",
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
      "collectedAt": "2026-12-31T12:14:48+09:00",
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
      "collectedAt": "2026-12-31T12:14:48+09:00",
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
      "collectedAt": "2026-12-31T12:14:48+09:00",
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
      "collectedAt": "2026-12-31T12:14:48+09:00",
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
      "value": 3579,
      "change": 45.4,
      "changePct": 1.28,
      "open": 3537.4,
      "high": 3581.6,
      "low": 3519.4,
      "asOf": "2026-12-30 22:04 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "collectedAt": "2026-12-31T12:14:48+09:00",
      "note": ""
    },
    {
      "id": "silver",
      "group": "원자재",
      "name": "은",
      "unit": "달러/oz",
      "value": 41.8,
      "change": 1.24,
      "changePct": 3.05,
      "open": 40.67,
      "high": 41.93,
      "low": 40.29,
      "asOf": "2026-12-30 22:04 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "collectedAt": "2026-12-31T12:14:48+09:00",
      "note": ""
    },
    {
      "id": "wti",
      "group": "원자재",
      "name": "WTI 유가",
      "unit": "달러/배럴",
      "value": 78.87,
      "change": 2.51,
      "changePct": 3.29,
      "open": 77.43,
      "high": 79.05,
      "low": 77.19,
      "asOf": "2026-12-30 22:04 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "collectedAt": "2026-12-31T12:14:48+09:00",
      "note": ""
    },
    {
      "id": "btc",
      "group": "암호화폐",
      "name": "비트코인",
      "unit": "달러",
      "value": 50735.25,
      "change": 2847.75,
      "changePct": 5.95,
      "open": 47902.25,
      "high": 51642.75,
      "low": 47656.39,
      "asOf": "2026-12-30 22:14 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "collectedAt": "2026-12-31T12:14:48+09:00",
      "note": ""
    },
    {
      "id": "eth",
      "group": "암호화폐",
      "name": "이더리움",
      "unit": "달러",
      "value": 1638.22,
      "change": 105.31,
      "changePct": 6.87,
      "open": 1532.65,
      "high": 1655.35,
      "low": 1531.58,
      "asOf": "2026-12-30 22:14 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "collectedAt": "2026-12-31T12:14:48+09:00",
      "note": ""
    },
    {
      "id": "bnb",
      "group": "암호화폐",
      "name": "BNB",
      "unit": "달러",
      "value": 473.6,
      "change": 16.4,
      "changePct": 3.59,
      "open": 457.2,
      "high": 475.7,
      "low": 453.3,
      "asOf": "2026-12-31 12:14 시세 (한국 시간, 24시간 기준)",
      "source": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "ohlcSource": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "collectedAt": "2026-12-31T12:14:48+09:00",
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
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-30 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "collectedAt": "2026-12-31T12:14:48+09:00",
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
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-30 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "collectedAt": "2026-12-31T12:14:48+09:00",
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
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-30 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "collectedAt": "2026-12-31T12:14:48+09:00",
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
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-30 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "collectedAt": "2026-12-31T12:14:48+09:00",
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
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-30 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "collectedAt": "2026-12-31T12:14:48+09:00",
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
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-30 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "collectedAt": "2026-12-31T12:14:48+09:00",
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
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-30 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "collectedAt": "2026-12-31T12:14:48+09:00",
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
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-30 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "collectedAt": "2026-12-31T12:14:48+09:00",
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
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-30 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "collectedAt": "2026-12-31T12:14:48+09:00",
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
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-30 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "collectedAt": "2026-12-31T12:14:48+09:00",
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
      "collectedAt": "2026-12-31T12:14:48+09:00",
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
      "collectedAt": "2026-12-31T12:14:48+09:00",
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
      "collectedAt": "2026-12-31T12:14:48+09:00",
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
      "collectedAt": "2026-12-31T12:14:48+09:00",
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
      "collectedAt": "2026-12-31T12:14:48+09:00",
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
      "collectedAt": "2026-12-31T12:14:48+09:00",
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
      "collectedAt": "2026-12-31T12:14:48+09:00",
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
      "collectedAt": "2026-12-31T12:14:48+09:00",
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
      "collectedAt": "2026-12-31T12:14:48+09:00",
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
      "collectedAt": "2026-12-31T12:14:48+09:00",
      "note": "",
      "marketCap": "50조 5,075억원"
    }
  ],
  "news": [
    {
      "title": "[뉴욕증시] 다우 5만선 붕괴…연준 빅스텝 거론에 하락",
      "press": "자본시장뉴스",
      "url": "https://news.google.com/rss/articles/CBMiaEFVX3lxTE1US29MZ05CY0Fwc1M3UnlCZnBkdW5SLW1Jai1aTDVXZEdkQXdlS0xXRUw0V0ZWVWdhS1FRY2NFTjRfSWFab1FkZXNJbzJYN0QySWtLUEhBVE9GU0dNbjhDQk9qUFc0LWtR?oc=5",
      "publishedAt": "2026-12-31",
      "collectedAt": "2026-12-31T12:14:48+09:00"
    },
    {
      "title": "[오늘의 글로벌마켓] 뉴욕증시, 반도체주 약세 속 3대지수 일제히 하락",
      "press": "오피니언뉴스",
      "url": "https://news.google.com/rss/articles/CBMickFVX3lxTE96VGNmRmIzMjVaQnBmQjNqSkFnNHRFdFYzcXFHaXlZUjNESkFReXVwRnFCVUZJNmNXc0dOd2Y1cVQ3MjZFaG10UkJFTkdOVk8zX3o2a084SEhCZUFxMjI3S3BNTlQwdXBtUEE1MFh5SHFmdw?oc=5",
      "publishedAt": "2026-12-31",
      "collectedAt": "2026-12-31T12:14:48+09:00"
    },
    {
      "title": "[뉴욕증시 마감] 연준 추가 긴축 우려에 하락…다우 0.98%↓",
      "press": "아주경제",
      "url": "https://news.google.com/rss/articles/CBMiWkFVX3lxTE9zNmJMaTRid2pZSVBva3k2MHBvMmR2YUg5YVRLLWdGdGtUQU1fczdIRnkzNmdqY2kwVk1EcFJzQ3hXb19NeWt6QXFSdjNyemZ5VTRGR3BsSjFodw?oc=5",
      "publishedAt": "2026-12-31",
      "collectedAt": "2026-12-31T12:14:48+09:00"
    },
    {
      "title": "뉴욕증시, 연준 추가 인상 예고 속 사흘째 하락 마감",
      "press": "Chosunbiz",
      "url": "https://news.google.com/rss/articles/CBMingFBVV95cUxPLXRTQk8xS2dzWHp4eFdDNk9SQnlXTU85N1FqU2dHcDFGMzIzQVNIc2F2SG42bm1CNW5ua09LNUVLNHY5QVU3eElmVmZuQU1oUjVlaXpHNjFOdzA3VmN1Q3dVZTJWc3F2TkZ4Q3Y1SXVRSzdOWDRxWWdpSXp1cWtLWWJETWhFeFNBeTdxVFZyUmJQS0lWblNxQnkzTzVXZ9IBsgFBVV95cUxPeDM0UW9zUndqMDE3VF9xbkdIdFFWaFhCamFkV3VUS0pRa1NpMkdnTm1DSnh4YVk4M2M5U0lkSHdKUGlpMUhGS2g3enlXdzJERVBDTC1DbEp6dXdRQzh6R3RGMnk3UEN2bG93ZUlkWE9tOWd6VXJoSWxYUUJWQUZBYU1zU0tYM0pMLXJzNjdFR2tmcEV4dWl0WkpPN3pfUjRYa1dIVFgwUEY0b3JQSXBWdWln?oc=5",
      "publishedAt": "2026-12-31",
      "collectedAt": "2026-12-31T12:14:48+09:00"
    },
    {
      "title": "뉴욕증시 3일째 하락 마감",
      "press": "네이버 프리미엄콘텐츠",
      "url": "https://news.google.com/rss/articles/CBMiggFBVV95cUxNT0xDYzlTZEppcDFiNzhjckxxZVItdFJyTWpHc3BNT3RrZVVvZmhFWHRxc3pvYUJaM3M5ZDlFczVqQlRIZThlc2xyQWZnb0lEUTQzazBTUXRCQUpaSU5fWk02Y3I3UmQzRVhGeWRVakVMa05XSk9LcU9GQzU1eEQtdHFB?oc=5",
      "publishedAt": "2026-12-31",
      "collectedAt": "2026-12-31T12:14:48+09:00"
    },
    {
      "title": "[뉴욕증시 마감] 연준 긴축 경고에 나스닥 0.83%↓…다우 5만선 하회",
      "press": "블록미디어",
      "url": "https://news.google.com/rss/articles/CBMiWEFVX3lxTE1OOEFVc3RqRENuNVdCcS1CbkN2bzlvQ2tIRGdDQ212X0JIX3V1RHQ0cTc4enBYMDZvYjBFVFNsaWpTZ2xXR1NqSGZjVE9FVW9BV3AxR0ZJcjI?oc=5",
      "publishedAt": "2026-12-31",
      "collectedAt": "2026-12-31T12:14:48+09:00"
    },
    {
      "title": "다우 5만선 붕괴…연준 '빅스텝' 경고에 사흘째 급락[뉴욕마감]",
      "press": "머니투데이",
      "url": "https://news.google.com/rss/articles/CBMiaEFVX3lxTFB0WHlLenI3eHpEdzNnQVRFSlFrS3IzR3BQWFpJeUxKOVdyU2MzR3dhS2puS2paWUtpX2pPTDBtblU4eVRaal9fV0J3VjNGY1M2NnU0STEySTFpbm1hMlpLTTVnVktjNFVu0gFuQVVfeXFMT3VJRXJteXVPLVd6Nkl0aUdKUFU0OWtDeWZxRlk2THNPem5kdUJZS21hQmVVZko1OG1ZS1huTWZkTjlaazM1Zmh2MnlqTlZuejh5ZXZleEtQUVZ5UnVjLVVMWi1uRHV2ekVSaXlfUGc?oc=5",
      "publishedAt": "2026-12-31",
      "collectedAt": "2026-12-31T12:14:48+09:00"
    },
    {
      "title": "[뉴욕마감]사흘째 하락…AI 불확실성·추가 긴축에 다우 5만선 붕괴",
      "press": "뉴스1",
      "url": "https://news.google.com/rss/articles/CBMiWEFVX3lxTE1HdmtlYTRXRDY4ejN6ZWJiSlBTcUJkZ2d1MEtzLVl4ZzNXbFo2TlZDRi1JTXMtUE0tUGJyNW4tbUFFVmNfYWl4RnI0WWlxRGFYU0I2NjlhZXA?oc=5",
      "publishedAt": "2026-12-31",
      "collectedAt": "2026-12-31T12:14:48+09:00"
    },
    {
      "title": "[마감시황] 올해 마지막 거래일 코스피 1.16% 하락…5,177.80 마감",
      "press": "남도일보",
      "url": "https://news.google.com/rss/articles/CBMibEFVX3lxTE1mU2NPMzBzTzF6TElrQzNLQWhwNnl3ekdPdnU2WFYxc2dwVWRNUGVxNHFwVzlmN0NLWkI3Zm45Z1JqRW8tenFMMHBZVVpJVzlRSXp1QlBlOEV6Vkw4RzNvd2NxMmI0UmNDcnpSbtIBcEFVX3lxTE10ZXlGZ2lieUlGaTAyZlR4eU13VHROS0QxQ0sxaHlqV3ZpbG9hdGtiUmRJVmt4THNEcXdCM3UzMHBMclFOMG5rTndzakNEN21HUHpqWUI0R2k1ZnJpOERxQ2hrWm9hY01hNEZUSnc0OEk?oc=5",
      "publishedAt": "2026-12-30",
      "collectedAt": "2026-12-31T12:14:48+09:00"
    },
    {
      "title": "[외환-마감] 마지막 MAR 거래…하이닉스 배당 역송금 속에 2.70원↑",
      "press": "연합인포맥스",
      "url": "https://news.google.com/rss/articles/CBMicEFVX3lxTFByWTFPX2NOREwwS2pTU2paUkwwSTd0a2tTSzB0UVNRaXBCaDQ0TkFoV05hZU16SGJHVlNQcGM5NWl1UU5QMWFnbUJTUzhXN0JqRXNRaDRXVFdKQlh1bHJUMWNwNnBVUndfdTBhNXZXM2o?oc=5",
      "publishedAt": "2026-12-30",
      "collectedAt": "2026-12-31T12:14:48+09:00"
    },
    {
      "title": "2026년 증시 폐장…코스피 5,177.80 마감·연간 22.9% 상승, 환율 1,333.0원",
      "press": "AI경기방송",
      "url": "https://news.google.com/rss/articles/CBMiUkFVX3lxTFByVG9Jdl9QS0k0ZVRlR2tIcXFveTdpUlhVeWFnLWJYc2JaTEt2S0RqN2J3RWJrZGxoRmUyd0Z1WDRYc3ZFLWxJeXdHODVkUnMyOEE?oc=5",
      "publishedAt": "2026-12-30",
      "collectedAt": "2026-12-31T12:14:48+09:00"
    },
    {
      "title": "[마감시황] 코스피 1.16% 내린 5177.80 마감···외인·기관 1조1657억 순매도",
      "press": "위클리오늘",
      "url": "https://news.google.com/rss/articles/CBMib0FVX3lxTE1NQ1pCVlRrWklqRVI2aW9yUmpuSGlfalVQdWxMNjNBZHdxYWhhczUwYmFfamRHQkJydjdDWHRtZ1pxWXhFY0tLbTQxWFIycnp4cWFDWERpZHRtUExrYWxvTldRYzA3TlJaUTdYS0YtMA?oc=5",
      "publishedAt": "2026-12-30",
      "collectedAt": "2026-12-31T12:14:48+09:00"
    },
    {
      "title": "Tokyo and some other Asian markets are closed for a holiday, while those that are open trade mixed",
      "press": "Bozeman Daily Chronicle",
      "url": "https://news.google.com/rss/articles/CBMijwJBVV95cUxNWXk4alM2NW5FVnZidnVDQU9OOFM1YWR3U1o5NVdkNzdaME9FY2RpcjB5X25ISW84ckxsa2tNcUxTbl95aDE0OWJyNkpVVkRnTXBHZndjYTNNRVZ1Y29YdXUyUXhjUm9DU0JBZ096OUtyOTZKV1RVN3pIV3Bna3Y5VFNnTjdNYUlicXRlZ0tmWDlrSnVtOE9oZ1djS29iVDN0YTJzVkJuUFlNY296elh6WUxxa1EwbTc0Q2EzTXZOS21CQjFVWWw3aHlxNVNIelgtMWYwMmVtQ2tUVUZoSXRDbkJiS3RhaVBhbXRuYnBJNVpBT0pVSlJJWjZSZGZ3OTVqYnFvYk1UbnRuSjZXcU5B?oc=5",
      "publishedAt": "2026-12-31",
      "collectedAt": "2026-12-31T12:14:48+09:00"
    },
    {
      "title": "Stocks drop as AI uncertainty mounts",
      "press": "Reuters",
      "url": "https://news.google.com/rss/articles/CBMisAFBVV95cUxOTWZ0LUpLNE11bGl0Qm1kLUktMUhORGNkUERseUJkdTJHc0ZmZERaOHQzMThScE9ZeFZRbXdEWnQtU0l0a2N1NnlkU0w4aENmX0ZVN0FsZjNIaDJNNFlYTzAwUDlZUTYtY1puSHdZWWVUOE9Ic19Qb0VGZnByVTl1WEhmNHEzUTNWRF9QWklkU3VwRVVLenVuaVJ2M0hlS09fVjI5SGZGQXIzLVNrYTlURQ?oc=5",
      "publishedAt": "2026-12-31",
      "collectedAt": "2026-12-31T12:14:48+09:00"
    },
    {
      "title": "Wall Street Falls as Fed Minutes Signal More Rate Hikes",
      "press": "Eurasia Business News",
      "url": "https://news.google.com/rss/articles/CBMi1gFBVV95cUxOc2p1RnR1TTJYRXNmekFaUFZpYmVNeGpnY0pNSXhjVlRKWjk1cGo4aW1PaHBNV2FGRzVUcVJKZGNSWEIyTXNqM1VucDBXWUw2ZzJXWllBOUhHSU05Qk8ybXFtWEtIdWZYblJQTXhZb1NNUFdUZExmdkVmNkRPUGdpZXpTa05lNU5pZ0wzbWIxZVNuLVNuZUloUEx1blpKSkprYmRKX1RjTUJyYVFuRVYwckFXN1ZyLW5Pdm1tTFlIaTh3RTVIdld6al8zY0NSOWIteFlIaXpB?oc=5",
      "publishedAt": "2026-12-31",
      "collectedAt": "2026-12-31T12:14:48+09:00"
    }
  ]
};
