// 시황 현황판 숫자 파일 (GitHub Actions가 5분마다 자동 생성)
// - 시세: CNBC 시세 데이터(지연 시세일 수 있음), 뉴스: Google 뉴스 RSS
// - 가져오지 못한 지표는 이전 값을 그대로 두며, 그 값의 asOf·collectedAt이 함께 남는다.
window.MARKET_DATA = {
  "generatedAt": "2026-12-22T07:53:04+09:00",
  "metrics": [
    {
      "id": "kospi",
      "group": "주식",
      "name": "코스피",
      "unit": "pt",
      "value": 5290.34,
      "change": "확인 필요",
      "changePct": "확인 필요",
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-21 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "collectedAt": "2026-12-22T07:53:04+09:00",
      "note": ""
    },
    {
      "id": "kosdaq",
      "group": "주식",
      "name": "코스닥",
      "unit": "pt",
      "value": 759.19,
      "change": "확인 필요",
      "changePct": "확인 필요",
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-21 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "collectedAt": "2026-12-22T07:53:04+09:00",
      "note": ""
    },
    {
      "id": "sp500",
      "group": "주식",
      "name": "S&P 500",
      "unit": "pt",
      "value": 7349.16,
      "change": 47.83,
      "changePct": 0.66,
      "open": 7345.25,
      "high": 7366.67,
      "low": 7316.62,
      "asOf": "2026-12-21 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "collectedAt": "2026-12-22T07:53:04+09:00",
      "note": ""
    },
    {
      "id": "nasdaq",
      "group": "주식",
      "name": "나스닥 종합",
      "unit": "pt",
      "value": 25017.28,
      "change": 129.1,
      "changePct": 0.52,
      "open": 25069.1,
      "high": 25174.38,
      "low": 24881.69,
      "asOf": "2026-12-21 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "collectedAt": "2026-12-22T07:53:04+09:00",
      "note": ""
    },
    {
      "id": "dow",
      "group": "주식",
      "name": "다우 존스",
      "unit": "pt",
      "value": 49799.83,
      "change": 225.2,
      "changePct": 0.45,
      "open": 49717.33,
      "high": 49931.82,
      "low": 49654.39,
      "asOf": "2026-12-21 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "collectedAt": "2026-12-22T07:53:04+09:00",
      "note": ""
    },
    {
      "id": "ndx",
      "group": "주식",
      "name": "나스닥 100",
      "unit": "pt",
      "value": 27897.92,
      "change": 71.15,
      "changePct": 0.26,
      "open": 27916.17,
      "high": 28038.6,
      "low": 27682.31,
      "asOf": "2026-12-21 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "collectedAt": "2026-12-22T07:53:04+09:00",
      "note": ""
    },
    {
      "id": "usdkrw",
      "group": "환율",
      "name": "원/달러 (USD)",
      "unit": "원",
      "value": 1332.33,
      "change": -0.54,
      "changePct": -0.04,
      "open": 1333.01,
      "high": 1333.26,
      "low": 1332.35,
      "asOf": "2026-12-21 17:53 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "collectedAt": "2026-12-22T07:53:04+09:00",
      "note": ""
    },
    {
      "id": "jpykrw",
      "group": "환율",
      "name": "원/엔 (100엔)",
      "unit": "원",
      "value": 823.85,
      "change": -0.64,
      "changePct": -0.08,
      "open": 824.44,
      "high": 824.7,
      "low": 824.22,
      "asOf": "2026-12-21 17:53 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "collectedAt": "2026-12-22T07:53:04+09:00",
      "note": ""
    },
    {
      "id": "eurkrw",
      "group": "환율",
      "name": "원/유로 (EUR)",
      "unit": "원",
      "value": 1426.53,
      "change": 0.66,
      "changePct": 0.05,
      "open": 1425.77,
      "high": 1428.05,
      "low": 1426.01,
      "asOf": "2026-12-21 17:53 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "collectedAt": "2026-12-22T07:53:04+09:00",
      "note": ""
    },
    {
      "id": "us10y",
      "group": "채권금리",
      "name": "미국 국채 10년",
      "unit": "%",
      "value": 5.016,
      "change": 0.037,
      "changePct": "확인 필요",
      "open": 4.981,
      "high": 5.032,
      "low": 4.971,
      "asOf": "2026-12-21 17:01 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "collectedAt": "2026-12-22T07:53:04+09:00",
      "note": "금리는 등락률 미사용"
    },
    {
      "id": "kr3y",
      "group": "채권금리",
      "name": "한국 국고채 3년",
      "unit": "%",
      "value": 3.516,
      "change": -0.04,
      "changePct": "확인 필요",
      "open": 3.55,
      "high": 3.55,
      "low": 3.516,
      "asOf": "2026-12-21 16:18 시세 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "collectedAt": "2026-12-22T07:53:04+09:00",
      "note": "금리는 등락률 미사용"
    },
    {
      "id": "krcorp3y",
      "group": "채권금리",
      "name": "한국 회사채 3년 (AA-)",
      "unit": "%",
      "value": 4.212,
      "change": -0.017,
      "changePct": "확인 필요",
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-21 일별 금리 (한국은행)",
      "source": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "ohlcSource": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "collectedAt": "2026-12-22T07:53:04+09:00",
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
      "asOf": "2026-12-19 일별 금리 (한국은행)",
      "source": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "ohlcSource": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "collectedAt": "2026-12-22T07:53:04+09:00",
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
      "collectedAt": "2026-12-22T07:53:04+09:00",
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
      "value": 3634.6,
      "change": -43.3,
      "changePct": -1.18,
      "open": 3677.9,
      "high": 3708,
      "low": 3628.8,
      "asOf": "2026-12-21 17:41 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "collectedAt": "2026-12-22T07:53:04+09:00",
      "note": ""
    },
    {
      "id": "silver",
      "group": "원자재",
      "name": "은",
      "unit": "달러/oz",
      "value": 42.28,
      "change": -0.85,
      "changePct": -1.98,
      "open": 43.04,
      "high": 43.84,
      "low": 42.1,
      "asOf": "2026-12-21 17:42 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "collectedAt": "2026-12-22T07:53:04+09:00",
      "note": ""
    },
    {
      "id": "wti",
      "group": "원자재",
      "name": "WTI 유가",
      "unit": "달러/배럴",
      "value": 81.94,
      "change": "확인 필요",
      "changePct": "확인 필요",
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-21 00:00 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "collectedAt": "2026-12-22T07:53:04+09:00",
      "note": ""
    },
    {
      "id": "btc",
      "group": "암호화폐",
      "name": "비트코인",
      "unit": "달러",
      "value": 45110.75,
      "change": -1469,
      "changePct": -3.15,
      "open": 46548.5,
      "high": 46681.14,
      "low": 44498.12,
      "asOf": "2026-12-21 17:52 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "collectedAt": "2026-12-22T07:53:04+09:00",
      "note": ""
    },
    {
      "id": "eth",
      "group": "암호화폐",
      "name": "이더리움",
      "unit": "달러",
      "value": 1485.21,
      "change": -59.71,
      "changePct": -3.86,
      "open": 1544.3,
      "high": 1549.2,
      "low": 1460.08,
      "asOf": "2026-12-21 17:53 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "collectedAt": "2026-12-22T07:53:04+09:00",
      "note": ""
    },
    {
      "id": "bnb",
      "group": "암호화폐",
      "name": "BNB",
      "unit": "달러",
      "value": 442.1,
      "change": -4.9,
      "changePct": -1.1,
      "open": 447,
      "high": 451.6,
      "low": 435.1,
      "asOf": "2026-12-22 07:53 시세 (한국 시간, 24시간 기준)",
      "source": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "ohlcSource": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "collectedAt": "2026-12-22T07:53:04+09:00",
      "note": "USDT 기준 시세"
    },
    {
      "id": "us-aapl",
      "group": "미국 시총 TOP 10",
      "name": "1. 애플 · AAPL",
      "unit": "달러",
      "value": 342.01,
      "change": 4.25,
      "changePct": 1.26,
      "open": 336.2,
      "high": 342.59,
      "low": 336,
      "asOf": "2026-12-21 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "collectedAt": "2026-12-22T07:53:04+09:00",
      "note": "",
      "marketCap": "4.97조 달러"
    },
    {
      "id": "us-googl",
      "group": "미국 시총 TOP 10",
      "name": "2. 알파벳 · GOOGL",
      "unit": "달러",
      "value": 290.16,
      "change": 7.67,
      "changePct": 2.72,
      "open": 294.53,
      "high": 296.69,
      "low": 288.48,
      "asOf": "2026-12-21 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "collectedAt": "2026-12-22T07:53:04+09:00",
      "note": "",
      "marketCap": "3.48조 달러"
    },
    {
      "id": "us-msft",
      "group": "미국 시총 TOP 10",
      "name": "3. 마이크로소프트 · MSFT",
      "unit": "달러",
      "value": 458.76,
      "change": 6.61,
      "changePct": 1.46,
      "open": 460.55,
      "high": 465.74,
      "low": 458.32,
      "asOf": "2026-12-21 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "collectedAt": "2026-12-22T07:53:04+09:00",
      "note": "",
      "marketCap": "3.41조 달러"
    },
    {
      "id": "us-nvda",
      "group": "미국 시총 TOP 10",
      "name": "4. 엔비디아 · NVDA",
      "unit": "달러",
      "value": 141.44,
      "change": 0.22,
      "changePct": 0.16,
      "open": 145.02,
      "high": 145.93,
      "low": 140.19,
      "asOf": "2026-12-21 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "collectedAt": "2026-12-22T07:53:04+09:00",
      "note": "",
      "marketCap": "3.40조 달러"
    },
    {
      "id": "us-amzn",
      "group": "미국 시총 TOP 10",
      "name": "5. 아마존 · AMZN",
      "unit": "달러",
      "value": 269.62,
      "change": 5.24,
      "changePct": 1.98,
      "open": 267.86,
      "high": 270.2,
      "low": 267.03,
      "asOf": "2026-12-21 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "collectedAt": "2026-12-22T07:53:04+09:00",
      "note": "",
      "marketCap": "2.92조 달러"
    },
    {
      "id": "us-avgo",
      "group": "미국 시총 TOP 10",
      "name": "6. 브로드컴 · AVGO",
      "unit": "달러",
      "value": 399.79,
      "change": 9.46,
      "changePct": 2.42,
      "open": 393.81,
      "high": 403,
      "low": 389.83,
      "asOf": "2026-12-21 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "collectedAt": "2026-12-22T07:53:04+09:00",
      "note": "",
      "marketCap": "1.91조 달러"
    },
    {
      "id": "us-meta",
      "group": "미국 시총 TOP 10",
      "name": "7. 메타 · META",
      "unit": "달러",
      "value": 722.49,
      "change": 10.03,
      "changePct": 1.41,
      "open": 725.08,
      "high": 735.88,
      "low": 721.45,
      "asOf": "2026-12-21 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "collectedAt": "2026-12-22T07:53:04+09:00",
      "note": "",
      "marketCap": "1.88조 달러"
    },
    {
      "id": "us-tsla",
      "group": "미국 시총 TOP 10",
      "name": "8. 테슬라 · TSLA",
      "unit": "달러",
      "value": 391.54,
      "change": -1.79,
      "changePct": -0.46,
      "open": 401.61,
      "high": 406.2,
      "low": 391.31,
      "asOf": "2026-12-21 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "collectedAt": "2026-12-22T07:53:04+09:00",
      "note": "",
      "marketCap": "1.55조 달러"
    },
    {
      "id": "us-brkb",
      "group": "미국 시총 TOP 10",
      "name": "9. 버크셔 해서웨이 · BRK.B",
      "unit": "달러",
      "value": 577.74,
      "change": 1.57,
      "changePct": 0.27,
      "open": 575.04,
      "high": 580.26,
      "low": 574.8,
      "asOf": "2026-12-21 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "collectedAt": "2026-12-22T07:53:04+09:00",
      "note": "",
      "marketCap": "1.25조 달러"
    },
    {
      "id": "us-lly",
      "group": "미국 시총 TOP 10",
      "name": "10. 일라이 릴리 · LLY",
      "unit": "달러",
      "value": 1314.47,
      "change": -0.53,
      "changePct": -0.04,
      "open": 1316.99,
      "high": 1319.55,
      "low": 1294.03,
      "asOf": "2026-12-21 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "collectedAt": "2026-12-22T07:53:04+09:00",
      "note": "",
      "marketCap": "1.24조 달러"
    },
    {
      "id": "kr-005930",
      "group": "한국 시총 TOP 10",
      "name": "1. 삼성전자",
      "unit": "원",
      "value": 186200,
      "change": 8100,
      "changePct": 4.55,
      "open": 178600,
      "high": 187200,
      "low": 177300,
      "decimals": 0,
      "asOf": "2026-12-21 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "collectedAt": "2026-12-22T07:53:04+09:00",
      "note": "",
      "marketCap": "1,088조 5,771억원"
    },
    {
      "id": "kr-000660",
      "group": "한국 시총 TOP 10",
      "name": "2. SK하이닉스",
      "unit": "원",
      "value": 1247000,
      "change": 22000,
      "changePct": 1.8,
      "open": 1225000,
      "high": 1260000,
      "low": 1202000,
      "decimals": 0,
      "asOf": "2026-12-21 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "collectedAt": "2026-12-22T07:53:04+09:00",
      "note": "",
      "marketCap": "881조 3,785억원"
    },
    {
      "id": "kr-402340",
      "group": "한국 시총 TOP 10",
      "name": "3. SK스퀘어",
      "unit": "원",
      "value": 734000,
      "change": 22000,
      "changePct": 3.09,
      "open": 716000,
      "high": 742000,
      "low": 705000,
      "decimals": 0,
      "asOf": "2026-12-21 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "collectedAt": "2026-12-22T07:53:04+09:00",
      "note": "",
      "marketCap": "96조 8,322억원"
    },
    {
      "id": "kr-373220",
      "group": "한국 시총 TOP 10",
      "name": "4. LG에너지솔루션",
      "unit": "원",
      "value": 353500,
      "change": 1000,
      "changePct": 0.28,
      "open": 351500,
      "high": 360500,
      "low": 348500,
      "decimals": 0,
      "asOf": "2026-12-21 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "collectedAt": "2026-12-22T07:53:04+09:00",
      "note": "",
      "marketCap": "82조 7,190억원"
    },
    {
      "id": "kr-009150",
      "group": "한국 시총 TOP 10",
      "name": "5. 삼성전기",
      "unit": "원",
      "value": 1002000,
      "change": 25000,
      "changePct": 2.56,
      "open": 981000,
      "high": 1004000,
      "low": 967000,
      "decimals": 0,
      "asOf": "2026-12-21 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "collectedAt": "2026-12-22T07:53:04+09:00",
      "note": "",
      "marketCap": "74조 8,431억원"
    },
    {
      "id": "kr-207940",
      "group": "한국 시총 TOP 10",
      "name": "6. 삼성바이오로직스",
      "unit": "원",
      "value": 1371000,
      "change": -6000,
      "changePct": -0.44,
      "open": 1377000,
      "high": 1385000,
      "low": 1345000,
      "decimals": 0,
      "asOf": "2026-12-21 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "collectedAt": "2026-12-22T07:53:04+09:00",
      "note": "",
      "marketCap": "66조 5,771억원"
    },
    {
      "id": "kr-005380",
      "group": "한국 시총 TOP 10",
      "name": "7. 현대차",
      "unit": "원",
      "value": 320000,
      "change": 47500,
      "changePct": 17.43,
      "open": 274000,
      "high": 320500,
      "low": 273500,
      "decimals": 0,
      "asOf": "2026-12-21 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "collectedAt": "2026-12-22T07:53:04+09:00",
      "note": "",
      "marketCap": "65조 1,093억원"
    },
    {
      "id": "kr-032830",
      "group": "한국 시총 TOP 10",
      "name": "8. 삼성생명",
      "unit": "원",
      "value": 285000,
      "change": 20500,
      "changePct": 7.75,
      "open": 265500,
      "high": 287000,
      "low": 265500,
      "decimals": 0,
      "asOf": "2026-12-21 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "collectedAt": "2026-12-22T07:53:04+09:00",
      "note": "",
      "marketCap": "57조원"
    },
    {
      "id": "kr-028260",
      "group": "한국 시총 TOP 10",
      "name": "9. 삼성물산",
      "unit": "원",
      "value": 316500,
      "change": 21000,
      "changePct": 7.11,
      "open": 300000,
      "high": 319000,
      "low": 298000,
      "decimals": 0,
      "asOf": "2026-12-21 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/028260"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/028260"
      },
      "collectedAt": "2026-12-22T07:53:04+09:00",
      "note": "",
      "marketCap": "51조 3,260억원"
    },
    {
      "id": "kr-105560",
      "group": "한국 시총 TOP 10",
      "name": "10. KB금융",
      "unit": "원",
      "value": 139800,
      "change": 2300,
      "changePct": 1.67,
      "open": 138500,
      "high": 141000,
      "low": 138400,
      "decimals": 0,
      "asOf": "2026-12-21 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "collectedAt": "2026-12-22T07:53:04+09:00",
      "note": "",
      "marketCap": "49조 5,853억원"
    }
  ],
  "news": [
    {
      "title": "[오늘의 글로벌마켓] 뉴욕증시, 빅테크 강세 속 3대지수 일제히 올라",
      "press": "오피니언뉴스",
      "url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE14LWJXTVp5cGVuRFlLbVZWTXRZbWRRSGRSeUl0T2tQWWJIVHJrTkVqOWlaNnBualdtZllJYXdXemFoV05UNmJ3LVF0UnpETDVxUmI4bldPcXRxZDlGZlhMaERSd3ZJWmsxQllCTlpPMnY?oc=5",
      "publishedAt": "2026-12-22",
      "collectedAt": "2026-12-22T07:53:04+09:00"
    },
    {
      "title": "뉴욕증시, 장비주 규제 충격에도 빅테크·자동차 강세로 상승 마감",
      "press": "글로벌E",
      "url": "https://news.google.com/rss/articles/CBMia0FVX3lxTE9UUDRyNHlDSDBmOEJucUlYQ2w2Mk9kSmpfbUZIQ0F0YmJLRlI2a1hNbVI0aDJvTkZENkpxNUZJZmRpSjlzTkZ4Z2stVDBTWUYyMVNCWndPNWlPNmVlUDNhS1d4b05PRndrZ2d30gFvQVVfeXFMTlJYN19obDFlaFlkQmlCOTVwMFBYbzRHb1R1WEU3dEFEcXFDaU94YTJONlhJXzBtUmtKVnhBMVVvTWxjd2hRNGFxWTR4YVQzUGxabF83S2ZMN09lV0o2QW5Ydy04bUZPbTJPM3IxX1Nn?oc=5",
      "publishedAt": "2026-12-22",
      "collectedAt": "2026-12-22T07:53:04+09:00"
    },
    {
      "title": "[뉴욕증시 마감] 기술주 반등에 나흘째 상승…나스닥 0.52%↑",
      "press": "아주경제",
      "url": "https://news.google.com/rss/articles/CBMiWkFVX3lxTE91blhzdXBQOVdaV3R4Ym4xbks2by1mRk52VUc1ODFBdVRGdldpendjNmtycGM5QkVpdW1GYzFoZnpPd2tmOHBHa1M1VHFMXzZqQTk5QWcxTl92QdIBWEFVX3lxTE1Mb3RYZ2NZdDdDY3ZWbi1LclV4YnVFQXBqeWViUnFta1c4NFRMUDhSTi05bWdrT1B5MDU3WXNvUVlZYXRTeVBHSTh5MFlKb2l6V2JfMUxHem8?oc=5",
      "publishedAt": "2026-12-22",
      "collectedAt": "2026-12-22T07:53:04+09:00"
    },
    {
      "title": "뉴욕 증시, 기술주 상승세 덕에 4거래일 연속 상승 마감...'산타 랠리' 기대감↑",
      "press": "YTN",
      "url": "https://news.google.com/rss/articles/CBMiXkFVX3lxTE1uQnA1T0Z4NWQzX1EycTcyZjlMbUx4ckdKb2tTY3Jfa2M3MjA3N0huRWV6TzFoYkQ3ajM1am5BdHNoSlZhaWRLMDdCU1RpZjRCMnc2Ri1MNWlpMGNGSUE?oc=5",
      "publishedAt": "2026-12-22",
      "collectedAt": "2026-12-22T07:53:04+09:00"
    },
    {
      "title": "뉴욕증시, 빅테크 강세에 4거래일 상승 마감…나스닥 0.52%↑",
      "press": "증권일보",
      "url": "https://news.google.com/rss/articles/CBMiYEFVX3lxTE9VaXAzOGxSNU1oc0doWGZnMTdJT1UwRGU4dEhKOVlPSU54Mm9YbUs3ekg2WU1ldEpER0Iyc3pDQWl6VGJSS1dYYkJfVnpKUDc5VEkzcHdlU0YtMzUtQjFjRw?oc=5",
      "publishedAt": "2026-12-22",
      "collectedAt": "2026-12-22T07:53:04+09:00"
    },
    {
      "title": "뉴욕증시, 기술주 반등에 나흘 연속 상승 마감",
      "press": "Chosunbiz",
      "url": "https://news.google.com/rss/articles/CBMingFBVV95cUxQMWhxZTJmcVd1cVdmVDFTZ2ROLWZrMXpzaDItVEVLVko0VEwySGRYUm5Xend1SUI0MExEUjBzWkZIZjJCaFpOWXF2akxrTGhueklmaTUtREVQRnQxek9CbjA5d01yU2wtMHBKLVRpZjVHQnFVNU9pTlBLUzV3WjYyclJzVUN6cW1MeFJCQ3VJTW42aUlVREpPbGVQWnIzUdIBsgFBVV95cUxOd3phcFBtYXZtMlYzblZ1cVpFYk9YamFRRjZLZ0RBam5HWWtxMHBGNzZZdW1seVY3bzZOTENwTmpyR1pxZGJoNkRZWDNEVDg4VUhEbkVzcHRHTXZzWk0yMUdvSUE1c2w2MXZHSmRNM054d2hEZXd4REJtUlZ1RkUtYnRfYjJJMTZlOHRtTFlZbzNubWhsTkc0dXV4N2RzajlpV3lOekRmc0UxYmdNVXBDMHJn?oc=5",
      "publishedAt": "2026-12-22",
      "collectedAt": "2026-12-22T07:53:04+09:00"
    },
    {
      "title": "[뉴욕증시]빅테크 중심 강세에 상승 마감…美 10년물 5% 돌파",
      "press": "아시아경제",
      "url": "https://news.google.com/rss/articles/CBMiYEFVX3lxTFA0cHpfUXBaZmF1LTZ3bUE2bWdxWk9aTnM5YmlvZGgtS3dmREREVUcxMGlDdnZ1ODdjNEZtSW13clJENGlaNVF2bThLMV92NUtVQkd0TXFwUWNIOXJGM3V4Sg?oc=5",
      "publishedAt": "2026-12-22",
      "collectedAt": "2026-12-22T07:53:04+09:00"
    },
    {
      "title": "뉴욕증시, 빅테크 강세에 4거래일 상승 마감…S&P500, 0.66%↑",
      "press": "뉴시스",
      "url": "https://news.google.com/rss/articles/CBMiYEFVX3lxTE9kWGdydmFhVG9ScjMzT0NxaTR3MFQzd1Y2RGxJQ2NRNW0xQXpXQkNlLUhwYWliTExJQnU2cWUzMDFGcW1DNG1HV0U0bWJhUDByZER0ZzZIX3hicjhHNUpNONIBeEFVX3lxTE14clMxeFU0MTB5TGZTa1hTZE93VnkzMTNsSE5XZmdlTG9FeTBmWEp0NlNNSlNHbXRtU0s3ZFgxSTZsLVdSWV9YRGZzME9yZ3N5Z01wbkcyLTlTVUtCWmowcE9XYWFId0xwczhYZndGdXlSZlhmbVVERg?oc=5",
      "publishedAt": "2026-12-22",
      "collectedAt": "2026-12-22T07:53:04+09:00"
    },
    {
      "title": "[환율] 원·달러 환율 5.7원 내린 1332.4원 마감",
      "press": "시사 앤 뉴스",
      "url": "https://news.google.com/rss/articles/CBMiTEFVX3lxTFBOLU5fUV9SZjJPMUlBenlISmVVUlVxNXBmNlRoanFIMlZUcms2Vkc3OWNNTVBYZndBbG5rZENab0NlT2JuVk5NU1lDM04?oc=5",
      "publishedAt": "2026-12-21",
      "collectedAt": "2026-12-22T07:53:04+09:00"
    },
    {
      "title": "[환율마감] 원·달러 사흘째 하락, 반",
      "press": "이투데이",
      "url": "https://news.google.com/rss/articles/CBMiaEFVX3lxTE1MdHRib2VSQUlGcWY1U0Y2ZEt5MzltN1pqa2U4SDFfQXdJcm9UbGk4WXhjMkNBT25BX2JmajVodFNxM2NydENXNEhrRDhCeW95MW1vcmx6VTV0T1NQTlJxOHNxZmhGNTln?oc=5",
      "publishedAt": "2026-12-21",
      "collectedAt": "2026-12-22T07:53:04+09:00"
    },
    {
      "title": "[외환-마감] 코스피 상승·네고에 외인 선물 '팔자'…1,330원 초반대로",
      "press": "연합인포맥스",
      "url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE9ObW9saExoOFNpVXp2Skt2VzhMX2xKSDR0d2FzLWpiSUQyQ0ZKR0U2aktuZjdMTDRNQWVxSm1nakF1RU5fNVZzVFRzazNvQXhBbnlrbEc5bFNxMzIwSFNCWkRpLWdnbjBfUXFiZ1BseTfSAXRBVV95cUxQS2VCb3pocTQ2aTZMWG1wUFlGT1dZaW9PM2ppWHFGLW1aRjJQRlRjRGVBSXBTbWRURnp6aE01eUkxcVF3QS03aVEyMWZoRktfMm84ekZ3Q0d5eFBUY3MxRlV0cGw0NmJYWHVXQ0MtdTZMUHVzNw?oc=5",
      "publishedAt": "2026-12-21",
      "collectedAt": "2026-12-22T07:53:04+09:00"
    },
    {
      "title": "원/달러 1,332.4원 마감, 5.7원 하락…장중 1,344원 찍었다가 1,330원대 안착",
      "press": "CBC뉴스",
      "url": "https://news.google.com/rss/articles/CBMiaEFVX3lxTE9fVWs2bkFqOG9aMGZkTjVLMHRYQWJsT2hLbnlmVVYzam00dlhpM210UkVSaFF4U19SY0oxMmlNaUxkWC1LcloxanB5S09lVzVjenMyUmcwRUVqVzhtLUx6UWdjblNMdzB5?oc=5",
      "publishedAt": "2026-12-21",
      "collectedAt": "2026-12-22T07:53:04+09:00"
    },
    {
      "title": "Lululemon Stock Just Had Its Lowest Weekly Close Since 2018. Time to Buy the Dip?",
      "press": "24/7 Wall St.",
      "url": "https://news.google.com/rss/articles/CBMiwAFBVV95cUxORjJhcVpzSzgwV1ozY25xTWZRWkwwWlJwTkNEMDlFSHVkQno1STVIM1RvX3ZmbjJXR2l3RUlhNDg2NVd6Qlc4N0NUbGNfQVA5bWd1LUNRakpTRXlva0pFNEhtV0FQLUFCWEpkeFYyaXgzNkNPOE5VYUNVc1dwMjIwbHdpSWJpNDAwOEZWVEp0aWh3Z1VMRXdiMU1MN2ltbEtVX29QQkNhcXJGb0RlNzBoT2V1WVFrWU9aWDA2aG81Ung?oc=5",
      "publishedAt": "2026-12-22",
      "collectedAt": "2026-12-22T07:53:04+09:00"
    },
    {
      "title": "Wall Street's Christmas week brings early closes and key data",
      "press": "qz.com",
      "url": "https://news.google.com/rss/articles/CBMiiAFBVV95cUxNRnVQcE52cVdRNE1QdnNuUXg2RVVmUDVuamZhS2hzRkNPbkhMeXQxVXh3MTlxRFllZWhpTUYwQlcwN2Vwajd3bDF1TFpqdW1zM2xQanF2M0dYQWlkdmJOTC1zdUllNm5mOWhnNm9yY2dsbkswSTl4YUZiUWtSMjlwSWppTHJtSTAy?oc=5",
      "publishedAt": "2026-12-21",
      "collectedAt": "2026-12-22T07:53:04+09:00"
    },
    {
      "title": "Michael Burry Says He's Getting Close to Shorting Anthropic After a 27% Weekly Surge. Here's What It Means for a 65-Year-Old With $150,000 in ANT Stock",
      "press": "24/7 Wall St.",
      "url": "https://news.google.com/rss/articles/CBMimAJBVV95cUxORzVmbGQxZExGbVBLaHpLckxTT0I2R2plTG43dFlLWS1WRC1KYTRMYjdFTktrb1B4UnpBM2dKMUNDYmppenNPS1hVYTl3SWZxV2ZiM1B2ZzNHVWFhLXN3X05heUdIY0x4eHpXRms5MFQ0c3VmV0JjNG1hMnRSdjdJbDF3REJRdkVUejBUbTNHREJnQ0NjN2Y4RldfZjJvTzBoTHlzSDBwREtwNnlvZ2xUb0h0WVMxc2h0MWVTVW92eWUySXRHOVR5ZVZKc1JTYl9XZHYydkJNdlRvdExKcklzTndCWnB1MS1jTWMtYTR6blN0WkN6OTJjcUh0YzBuNERpRjB1LVpaa3plZWxEZTltSVdCdUd0bjhK?oc=5",
      "publishedAt": "2026-12-21",
      "collectedAt": "2026-12-22T07:53:04+09:00"
    }
  ]
};
