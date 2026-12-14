// 시황 현황판 숫자 파일 (GitHub Actions가 5분마다 자동 생성)
// - 시세: CNBC 시세 데이터(지연 시세일 수 있음), 뉴스: Google 뉴스 RSS
// - 가져오지 못한 지표는 이전 값을 그대로 두며, 그 값의 asOf·collectedAt이 함께 남는다.
window.MARKET_DATA = {
  "generatedAt": "2026-12-14T23:44:37+09:00",
  "metrics": [
    {
      "id": "kospi",
      "group": "주식",
      "name": "코스피",
      "unit": "pt",
      "value": 5131.24,
      "change": 66.92,
      "changePct": 1.32,
      "open": 5163.16,
      "high": 5192.72,
      "low": 5115.62,
      "asOf": "2026-12-14 종가 (한국 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "collectedAt": "2026-12-14T23:44:37+09:00",
      "note": ""
    },
    {
      "id": "kosdaq",
      "group": "주식",
      "name": "코스닥",
      "unit": "pt",
      "value": 734.17,
      "change": 26.29,
      "changePct": 3.71,
      "open": 722.3,
      "high": 736.87,
      "low": 720.87,
      "asOf": "2026-12-14 종가 (한국 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "collectedAt": "2026-12-14T23:44:37+09:00",
      "note": ""
    },
    {
      "id": "sp500",
      "group": "주식",
      "name": "S&P 500",
      "unit": "pt",
      "value": 7109.19,
      "change": 43.02,
      "changePct": 0.61,
      "open": 7081.46,
      "high": 7118.5,
      "low": 7077.31,
      "asOf": "2026-12-14 09:44 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "collectedAt": "2026-12-14T23:44:37+09:00",
      "note": ""
    },
    {
      "id": "nasdaq",
      "group": "주식",
      "name": "나스닥 종합",
      "unit": "pt",
      "value": 23841.89,
      "change": 253.93,
      "changePct": 1.08,
      "open": 23623.2,
      "high": 23877.48,
      "low": 23614.54,
      "asOf": "2026-12-14 09:44 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "collectedAt": "2026-12-14T23:44:37+09:00",
      "note": ""
    },
    {
      "id": "dow",
      "group": "주식",
      "name": "다우 존스",
      "unit": "pt",
      "value": 49021.99,
      "change": 28.11,
      "changePct": 0.06,
      "open": 49018.96,
      "high": 49114.62,
      "low": 48908.99,
      "asOf": "2026-12-14 09:44 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "collectedAt": "2026-12-14T23:44:37+09:00",
      "note": ""
    },
    {
      "id": "ndx",
      "group": "주식",
      "name": "나스닥 100",
      "unit": "pt",
      "value": 26605.46,
      "change": 292.61,
      "changePct": 1.11,
      "open": 26348.99,
      "high": 26667.03,
      "low": 26343.66,
      "asOf": "2026-12-14 09:44 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "collectedAt": "2026-12-14T23:44:37+09:00",
      "note": ""
    },
    {
      "id": "usdkrw",
      "group": "환율",
      "name": "원/달러 (USD)",
      "unit": "원",
      "value": 1323.9,
      "change": -1.01,
      "changePct": -0.08,
      "open": 1325.22,
      "high": 1328.27,
      "low": 1318.5,
      "asOf": "2026-12-14 09:44 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "collectedAt": "2026-12-14T23:44:37+09:00",
      "note": ""
    },
    {
      "id": "jpykrw",
      "group": "환율",
      "name": "원/엔 (100엔)",
      "unit": "원",
      "value": 818.13,
      "change": -2.96,
      "changePct": -0.36,
      "open": 821.04,
      "high": 821.89,
      "low": 816.77,
      "asOf": "2026-12-14 09:44 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "collectedAt": "2026-12-14T23:44:37+09:00",
      "note": ""
    },
    {
      "id": "eurkrw",
      "group": "환율",
      "name": "원/유로 (EUR)",
      "unit": "원",
      "value": 1423.19,
      "change": -5.33,
      "changePct": -0.37,
      "open": 1428.92,
      "high": 1430.73,
      "low": 1421.54,
      "asOf": "2026-12-14 09:44 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "collectedAt": "2026-12-14T23:44:37+09:00",
      "note": ""
    },
    {
      "id": "us10y",
      "group": "채권금리",
      "name": "미국 국채 10년",
      "unit": "%",
      "value": 4.885,
      "change": 0.002,
      "changePct": "확인 필요",
      "open": 4.899,
      "high": 4.919,
      "low": 4.863,
      "asOf": "2026-12-14 09:44 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "collectedAt": "2026-12-14T23:44:37+09:00",
      "note": "금리는 등락률 미사용"
    },
    {
      "id": "kr3y",
      "group": "채권금리",
      "name": "한국 국고채 3년",
      "unit": "%",
      "value": 3.557,
      "change": 0,
      "changePct": "확인 필요",
      "open": 3.58,
      "high": 3.581,
      "low": 3.539,
      "asOf": "2026-12-14 15:52 시세 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "collectedAt": "2026-12-14T23:44:37+09:00",
      "note": "금리는 등락률 미사용"
    },
    {
      "id": "krcorp3y",
      "group": "채권금리",
      "name": "한국 회사채 3년 (AA-)",
      "unit": "%",
      "value": 4.249,
      "change": 0.001,
      "changePct": "확인 필요",
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-14 일별 금리 (한국은행)",
      "source": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "ohlcSource": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "collectedAt": "2026-12-14T23:44:37+09:00",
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
      "asOf": "2026-12-12 일별 금리 (한국은행)",
      "source": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "ohlcSource": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "collectedAt": "2026-12-14T23:44:37+09:00",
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
      "collectedAt": "2026-12-14T23:44:37+09:00",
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
      "value": 3715.6,
      "change": -28.1,
      "changePct": -0.75,
      "open": 3756.3,
      "high": 3770.5,
      "low": 3696.5,
      "asOf": "2026-12-14 09:34 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "collectedAt": "2026-12-14T23:44:37+09:00",
      "note": ""
    },
    {
      "id": "silver",
      "group": "원자재",
      "name": "은",
      "unit": "달러/oz",
      "value": 42.8,
      "change": -0.88,
      "changePct": -2.02,
      "open": 44.08,
      "high": 44.34,
      "low": 42.53,
      "asOf": "2026-12-14 09:34 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "collectedAt": "2026-12-14T23:44:37+09:00",
      "note": ""
    },
    {
      "id": "wti",
      "group": "원자재",
      "name": "WTI 유가",
      "unit": "달러/배럴",
      "value": 78.13,
      "change": 0.93,
      "changePct": 1.2,
      "open": 76.81,
      "high": 78.47,
      "low": 76.78,
      "asOf": "2026-12-14 09:34 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "collectedAt": "2026-12-14T23:44:37+09:00",
      "note": ""
    },
    {
      "id": "btc",
      "group": "암호화폐",
      "name": "비트코인",
      "unit": "달러",
      "value": 46717.9,
      "change": -1208.35,
      "changePct": -2.52,
      "open": 47917.25,
      "high": 47996.5,
      "low": 46653.5,
      "asOf": "2026-12-14 09:44 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "collectedAt": "2026-12-14T23:44:37+09:00",
      "note": ""
    },
    {
      "id": "eth",
      "group": "암호화폐",
      "name": "이더리움",
      "unit": "달러",
      "value": 1453.4,
      "change": -23.85,
      "changePct": -1.61,
      "open": 1477.2,
      "high": 1488.9,
      "low": 1444.17,
      "asOf": "2026-12-14 09:44 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "collectedAt": "2026-12-14T23:44:37+09:00",
      "note": ""
    },
    {
      "id": "bnb",
      "group": "암호화폐",
      "name": "BNB",
      "unit": "달러",
      "value": 446.21,
      "change": -4.93,
      "changePct": -1.09,
      "open": 451.14,
      "high": 452.35,
      "low": 443.62,
      "asOf": "2026-12-14 23:44 시세 (한국 시간, 24시간 기준)",
      "source": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "ohlcSource": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "collectedAt": "2026-12-14T23:44:37+09:00",
      "note": "USDT 기준 시세"
    },
    {
      "id": "us-aapl",
      "group": "미국 시총 TOP 10",
      "name": "1. 애플 · AAPL",
      "unit": "달러",
      "value": 339.54,
      "change": 0.89,
      "changePct": 0.26,
      "open": 339.73,
      "high": 340.19,
      "low": 337.52,
      "asOf": "2026-12-14 09:44 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "collectedAt": "2026-12-14T23:44:37+09:00",
      "note": "",
      "marketCap": "4.93조 달러"
    },
    {
      "id": "us-googl",
      "group": "미국 시총 TOP 10",
      "name": "2. 알파벳 · GOOGL",
      "unit": "달러",
      "value": 274.59,
      "change": 5.74,
      "changePct": 2.14,
      "open": 270,
      "high": 275.28,
      "low": 269.18,
      "asOf": "2026-12-14 09:44 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "collectedAt": "2026-12-14T23:44:37+09:00",
      "note": "",
      "marketCap": "3.29조 달러"
    },
    {
      "id": "us-msft",
      "group": "미국 시총 TOP 10",
      "name": "3. 마이크로소프트 · MSFT",
      "unit": "달러",
      "value": 442.23,
      "change": 2.31,
      "changePct": 0.53,
      "open": 441,
      "high": 442.63,
      "low": 437.26,
      "asOf": "2026-12-14 09:44 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "collectedAt": "2026-12-14T23:44:37+09:00",
      "note": "",
      "marketCap": "3.28조 달러"
    },
    {
      "id": "us-nvda",
      "group": "미국 시총 TOP 10",
      "name": "4. 엔비디아 · NVDA",
      "unit": "달러",
      "value": 128.5,
      "change": 0.97,
      "changePct": 0.76,
      "open": 127.31,
      "high": 129.67,
      "low": 126.88,
      "asOf": "2026-12-14 09:44 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "collectedAt": "2026-12-14T23:44:37+09:00",
      "note": "",
      "marketCap": "3.08조 달러"
    },
    {
      "id": "us-amzn",
      "group": "미국 시총 TOP 10",
      "name": "5. 아마존 · AMZN",
      "unit": "달러",
      "value": 254.21,
      "change": 1.82,
      "changePct": 0.72,
      "open": 253.02,
      "high": 254.23,
      "low": 250.74,
      "asOf": "2026-12-14 09:44 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "collectedAt": "2026-12-14T23:44:37+09:00",
      "note": "",
      "marketCap": "2.75조 달러"
    },
    {
      "id": "us-meta",
      "group": "미국 시총 TOP 10",
      "name": "6. 메타 · META",
      "unit": "달러",
      "value": 687.88,
      "change": 1.06,
      "changePct": 0.16,
      "open": 687.56,
      "high": 690.38,
      "low": 678.41,
      "asOf": "2026-12-14 09:44 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "collectedAt": "2026-12-14T23:44:37+09:00",
      "note": "",
      "marketCap": "1.79조 달러"
    },
    {
      "id": "us-avgo",
      "group": "미국 시총 TOP 10",
      "name": "7. 브로드컴 · AVGO",
      "unit": "달러",
      "value": 361.74,
      "change": 10.94,
      "changePct": 3.12,
      "open": 353.02,
      "high": 366.17,
      "low": 351.71,
      "asOf": "2026-12-14 09:44 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "collectedAt": "2026-12-14T23:44:37+09:00",
      "note": "",
      "marketCap": "1.73조 달러"
    },
    {
      "id": "us-tsla",
      "group": "미국 시총 TOP 10",
      "name": "8. 테슬라 · TSLA",
      "unit": "달러",
      "value": 368.5,
      "change": 19.32,
      "changePct": 5.53,
      "open": 357.1,
      "high": 370.58,
      "low": 355.5,
      "asOf": "2026-12-14 09:44 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "collectedAt": "2026-12-14T23:44:37+09:00",
      "note": "",
      "marketCap": "1.46조 달러"
    },
    {
      "id": "us-lly",
      "group": "미국 시총 TOP 10",
      "name": "9. 일라이 릴리 · LLY",
      "unit": "달러",
      "value": 1357.89,
      "change": -16.97,
      "changePct": -1.23,
      "open": 1368.95,
      "high": 1374.89,
      "low": 1357.02,
      "asOf": "2026-12-14 09:44 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "collectedAt": "2026-12-14T23:44:37+09:00",
      "note": "",
      "marketCap": "1.28조 달러"
    },
    {
      "id": "us-brkb",
      "group": "미국 시총 TOP 10",
      "name": "10. 버크셔 해서웨이 · BRK.B",
      "unit": "달러",
      "value": 561.91,
      "change": 1.19,
      "changePct": 0.21,
      "open": 563,
      "high": 563.3,
      "low": 561.39,
      "asOf": "2026-12-14 09:44 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "collectedAt": "2026-12-14T23:44:37+09:00",
      "note": "",
      "marketCap": "1.21조 달러"
    },
    {
      "id": "kr-005930",
      "group": "한국 시총 TOP 10",
      "name": "1. 삼성전자",
      "unit": "원",
      "value": 175200,
      "change": -700,
      "changePct": -0.4,
      "open": 181500,
      "high": 182500,
      "low": 174800,
      "decimals": 0,
      "asOf": "2026-12-14 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "collectedAt": "2026-12-14T23:44:37+09:00",
      "note": "",
      "marketCap": "1,024조 2,680억원"
    },
    {
      "id": "kr-000660",
      "group": "한국 시총 TOP 10",
      "name": "2. SK하이닉스",
      "unit": "원",
      "value": 1187000,
      "change": 22000,
      "changePct": 1.89,
      "open": 1204000,
      "high": 1223000,
      "low": 1184000,
      "decimals": 0,
      "asOf": "2026-12-14 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "collectedAt": "2026-12-14T23:44:37+09:00",
      "note": "",
      "marketCap": "838조 9,705억원"
    },
    {
      "id": "kr-402340",
      "group": "한국 시총 TOP 10",
      "name": "3. SK스퀘어",
      "unit": "원",
      "value": 685000,
      "change": 5000,
      "changePct": 0.74,
      "open": 713000,
      "high": 713000,
      "low": 683000,
      "decimals": 0,
      "asOf": "2026-12-14 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "collectedAt": "2026-12-14T23:44:37+09:00",
      "note": "",
      "marketCap": "90조 3,679억원"
    },
    {
      "id": "kr-373220",
      "group": "한국 시총 TOP 10",
      "name": "4. LG에너지솔루션",
      "unit": "원",
      "value": 343000,
      "change": 13000,
      "changePct": 3.94,
      "open": 335000,
      "high": 348500,
      "low": 332500,
      "decimals": 0,
      "asOf": "2026-12-14 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "collectedAt": "2026-12-14T23:44:37+09:00",
      "note": "",
      "marketCap": "80조 2,620억원"
    },
    {
      "id": "kr-207940",
      "group": "한국 시총 TOP 10",
      "name": "5. 삼성바이오로직스",
      "unit": "원",
      "value": 1513000,
      "change": 66000,
      "changePct": 4.56,
      "open": 1448000,
      "high": 1520000,
      "low": 1431000,
      "decimals": 0,
      "asOf": "2026-12-14 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "collectedAt": "2026-12-14T23:44:37+09:00",
      "note": "",
      "marketCap": "73조 4,727억원"
    },
    {
      "id": "kr-009150",
      "group": "한국 시총 TOP 10",
      "name": "6. 삼성전기",
      "unit": "원",
      "value": 907000,
      "change": 12000,
      "changePct": 1.34,
      "open": 926000,
      "high": 935000,
      "low": 904000,
      "decimals": 0,
      "asOf": "2026-12-14 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "collectedAt": "2026-12-14T23:44:37+09:00",
      "note": "",
      "marketCap": "67조 7,472억원"
    },
    {
      "id": "kr-005380",
      "group": "한국 시총 TOP 10",
      "name": "7. 현대차",
      "unit": "원",
      "value": 271000,
      "change": -500,
      "changePct": -0.18,
      "open": 275500,
      "high": 277000,
      "low": 268500,
      "decimals": 0,
      "asOf": "2026-12-14 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "collectedAt": "2026-12-14T23:44:37+09:00",
      "note": "",
      "marketCap": "55조 1,394억원"
    },
    {
      "id": "kr-068270",
      "group": "한국 시총 TOP 10",
      "name": "8. 셀트리온",
      "unit": "원",
      "value": 226500,
      "change": 9000,
      "changePct": 4.14,
      "open": 221500,
      "high": 227000,
      "low": 217000,
      "decimals": 0,
      "asOf": "2026-12-14 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/068270"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/068270"
      },
      "collectedAt": "2026-12-14T23:44:37+09:00",
      "note": "",
      "marketCap": "52조 5,773억원"
    },
    {
      "id": "kr-032830",
      "group": "한국 시총 TOP 10",
      "name": "9. 삼성생명",
      "unit": "원",
      "value": 257500,
      "change": -3500,
      "changePct": -1.34,
      "open": 269500,
      "high": 269500,
      "low": 255000,
      "decimals": 0,
      "asOf": "2026-12-14 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "collectedAt": "2026-12-14T23:44:37+09:00",
      "note": "",
      "marketCap": "51조 5,000억원"
    },
    {
      "id": "kr-105560",
      "group": "한국 시총 TOP 10",
      "name": "10. KB금융",
      "unit": "원",
      "value": 144300,
      "change": 900,
      "changePct": 0.63,
      "open": 146300,
      "high": 146600,
      "low": 142600,
      "decimals": 0,
      "asOf": "2026-12-14 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "collectedAt": "2026-12-14T23:44:37+09:00",
      "note": "",
      "marketCap": "51조 1,814억원"
    }
  ],
  "news": [
    {
      "title": "'美 기술주 반등·달러 매도' 원·달러 환율, 1322.3원 마감...5.4원↓",
      "press": "베타뉴스",
      "url": "https://news.google.com/rss/articles/CBMiZEFVX3lxTE9nU1l2TEF1X3FsblNRUFBJVU41ZllTel94NWRmOGxVSnFiZGN0ZmdTWEtqWHdScjlxY1RtMmRadWx2WjVLUWR6eDBta2pqd2ZBTTVCYUo5UmpudGU0YTZiYTUxRXc?oc=5",
      "publishedAt": "2026-12-14",
      "collectedAt": "2026-12-14T23:44:37+09:00"
    },
    {
      "title": "[외환-마감] 리스크온·네고 무게에 1,320원 초반대로…5.40원↓ |",
      "press": "연합인포맥스",
      "url": "https://news.google.com/rss/articles/CBMidEFVX3lxTFBkQy1oTmlmQk5teHZtNGlONmJuRm9ZN2dVT285MlpiRmV4dXkwQzdlcTdZTXBEdTB4SzlXQUVhLU9rTldEU21ES2JFd1RnZy1uTl9mQ0Q0U0VhZjJHZ0ZiNC1aTUs2N1p4WmliYW93b0hEUmdt?oc=5",
      "publishedAt": "2026-12-14",
      "collectedAt": "2026-12-14T23:44:37+09:00"
    },
    {
      "title": "[마감시황] 코스피,저가 매수세에 1.32% 반등...코스닥 3.71% 상승",
      "press": "한양경제",
      "url": "https://news.google.com/rss/articles/CBMickFVX3lxTFBuOEVxREtxWG1HeHlYZHppVnlRR3lYTXJUdWVfR0s3SmVhZHNINzI5a2R2NjFFcmJ0bVRqOEZoU2tnNU8xUlNPckdDeGRzLVhoeTNMWUU3X0hXMUVvc2M3YTdyTjFxTkI5WnI2SlpmRUZEZw?oc=5",
      "publishedAt": "2026-12-14",
      "collectedAt": "2026-12-14T23:44:37+09:00"
    },
    {
      "title": "[마감시황] 항공주 급등에 코스피 반등…외국인은 팔았다",
      "press": "자본시장뉴스",
      "url": "https://news.google.com/rss/articles/CBMiaEFVX3lxTFBZTHVKam4wWTFyelZvUGVVXzdhaXhxbTBpaldEQ3FhVWh2VkF0UVI5Sy05SEhIWWJxY3E1TkVlLUNRVTJFME1XSEtnQm5aTjhYM0R1MkctN1Joa1czc0RkNkQxdUtQRXpZ?oc=5",
      "publishedAt": "2026-12-14",
      "collectedAt": "2026-12-14T23:44:37+09:00"
    },
    {
      "title": "코스피, 외국인 매도세에 강보합 마감… 환율, 달러 매도에 하락세",
      "press": "천지일보",
      "url": "https://news.google.com/rss/articles/CBMiakFVX3lxTE85aE83aGtibmpqUmxINS13aG9aODZxMGF1aERyTWxXeXljbVRJUVNoVEJ5NlFNSWl4dDMwWS1YZXExQzdMMWdwcmtELWVEVmdXclZCMV9ReTJWOXExOXRuSWoyQ2JwbzQtdXc?oc=5",
      "publishedAt": "2026-12-14",
      "collectedAt": "2026-12-14T23:44:37+09:00"
    },
    {
      "title": "[마감시황]코스피, 급락 딛고 1.32% 반등…5,131.24 마감",
      "press": "남도일보",
      "url": "https://news.google.com/rss/articles/CBMibEFVX3lxTFBqM2FrMjRtWDhZSUZYQjF4aXlSTkRiM0dLSXYtMkxXeWQ5WTREQlVzdjVWNWlZRkhWc0R0NzlmZGx3ak5keC15ZV9hbnNXQThiNThQbkRiV2J2RGNnbkxjcW5XLWdJMmtDcnBjMdIBcEFVX3lxTE5aXzc3U0g4ZXJIY3dIWXh1UW15cVpUZHYxdkI1d3JWY29rQmxZeXNZR2NXRGs2NVlPbUl0V3hCWm9WMF9Jc2l5VkFNdXFYcEhsSldCRzhJbmttaHJ0eVdmUDVBYTlVOWxxbFBEQU9ldWY?oc=5",
      "publishedAt": "2026-12-14",
      "collectedAt": "2026-12-14T23:44:37+09:00"
    },
    {
      "title": "[마감시황]코스피, 66.92포인트 오른 5131.24 마감…기관 순매수에 반등",
      "press": "서울신문",
      "url": "https://news.google.com/rss/articles/CBMifkFVX3lxTE9CUXY3aUk2ZGpHS1hrRUUyQ0EzeTQxclNmWFQ0WFhFYU44dDI2blg4ZXVjeUhvV0xSVlJSZEkwN1Y5bHI2cmJKNDlmWGRyUVBLcnRlT3ROQVpZOV9FZzZ2c0MxMFFEcVJjWHE5eDRmR3NFUjZIQXRLUllrbG5KUQ?oc=5",
      "publishedAt": "2026-12-14",
      "collectedAt": "2026-12-14T23:44:37+09:00"
    },
    {
      "title": "현지시간 11일 뉴욕증시 3대지수 혼조로 마감 [투자 노하우]",
      "press": "SBS Biz",
      "url": "https://news.google.com/rss/articles/CBMiU0FVX3lxTE1TY3RxdHl1REtmUXppVGN3VTFEMVVBRWNDNGtEMnBCenRRQ1hBc2xpS19XSWZLbnlNdVNNMS1EVEdWYmZ2RkRQUXVfX1BMeXQ5bEM40gFYQVVfeXFMTXJrTmFfdURBaEx5T1ZmVS1uMmphRU5tQXVWTVZwRHFaNU5odmtZdWo1Ym1fU0pJRjlTTjhnaFBuSXNxai16Z1JaMFFvMkpnWTRTNFB1VDA5Ng?oc=5",
      "publishedAt": "2026-12-14",
      "collectedAt": "2026-12-14T23:44:37+09:00"
    },
    {
      "title": "[마감시황] 美 반도체 훈풍에 코스피 반등…전날 급락 딛고 5100선 회복",
      "press": "신아일보",
      "url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE5UVFdza0puQmdEak1FWVRhVnVIdjFPcWw5elpYRVEwSGhZWXMzdndjMUJlTFJwVU01RUZIMGp0bjdmbTFPU0g1WUZsQmxPc0NfdkVjVllMNDZsUEt4ZzVwUGpWTmNmUHRwcGNMb0RVRGo?oc=5",
      "publishedAt": "2026-12-14",
      "collectedAt": "2026-12-14T23:44:37+09:00"
    },
    {
      "title": "[외환+] \"유가 내리고 기술주 오르고\"···환율, 1320원대 지지선 확인",
      "press": "서울파이낸스",
      "url": "https://news.google.com/rss/articles/CBMiakFVX3lxTE5wSFRzb1pKeTlZY01CMmVldTk4M0FTZlF1NFllbXNwdHh5aFhpLWItX3FHWmFlcXdfb1BzVERlQktsZUpNZk5yMXRWeEFiOFN3WjVuaWlQLWt5Nklzb1BQQXpCNXRGNlRUTkE?oc=5",
      "publishedAt": "2026-12-14",
      "collectedAt": "2026-12-14T23:44:37+09:00"
    },
    {
      "title": "[마감 시황] 코스피, 급락 하루 만에 1.32% 반등해 5,131.24…외국인 7거래일째 '팔자'",
      "press": "데이터투자",
      "url": "https://news.google.com/rss/articles/CBMic0FVX3lxTE95T25yb0hJVXV6Qmc1U1V6Ym8xekFHS2N4ektKRkJHU0p6UEhabE16LXlKWFZpaXAtdkdCWVhlSjdHTExiVG9VWnVoWEhpa2g3US1zSWVfYzJmQzhRbmJFUFRWdWNTZlpSOHpESWs0UHE0REU?oc=5",
      "publishedAt": "2026-12-14",
      "collectedAt": "2026-12-14T23:44:37+09:00"
    },
    {
      "title": "[마감시황] 중동 불안 가라앉자 저가 매수 유입…코스피 5100선 지켰다",
      "press": "중앙이코노미뉴스",
      "url": "https://news.google.com/rss/articles/CBMickFVX3lxTE93bHNMZ2YwdThxUldSRFpqYV8zS0tjdWlhYVRFYzVkbTBFNzhFWFhOQ0Vyb1JBajE0REtzcktaRHVoSGs0MjBUZ2Z4UENTQmYtYm4yYUFBWkVEQ09VcEtDZzd5a2hzVWdjMnFDdTFXZ0dSQQ?oc=5",
      "publishedAt": "2026-12-14",
      "collectedAt": "2026-12-14T23:44:37+09:00"
    },
    {
      "title": "Steve Ballmer Borrowed to Buy $46 Million of Microsoft Stock at 33 After a 27% Fall in 1989. Those Shares Would Be Worth About $60 Billion Today, and Microsoft Just Fell 21% From Its Record",
      "press": "24/7 Wall St.",
      "url": "https://news.google.com/rss/articles/CBMiywJBVV95cUxOeGtGN2lpcHhRQ0N2ZEl3MzYzbXNsQnJRLVJrRVRtQ1hoUmJZYzVNVEdLSUxMY3VCNjhvWWhvUTYwa29XQXJuWWxnZ0ZSN3dLWUNFMTFTaGFjZXpsTV80UGUwUk5WOHdIQS15ZjA5QVRmSUtoSDF0NVhMUkZ1NmZMQklTenhMbUVYVDRKdHpWckR5SER0MXVWSy02TEdiTVJXOFNoVGNCUFE4WlpGcUJuSk43SVl2QkRzaldyQ3RTUEF1MXNkcVVhSi1BOUhTOHhKNUtCd0FmcE1yNGtESnlrWHY5NXd5RlNfN0hqUlNaWHgxZ2xTSHMtcUkySWhoTFNqS0YtVDZwYmFIVmhkSk01aE1xZUNLWHFHb2pYbHZqSGVaLTQ3RGhiVE1GQ2VuUGYwaUp0Q1M4NmJpLUV1anRUYjUyTHZBWmxrN2dN?oc=5",
      "publishedAt": "2026-12-14",
      "collectedAt": "2026-12-14T23:44:37+09:00"
    },
    {
      "title": "Wall Street Sees the S&P 500 Near 8,600 by the End of 2027. Earnings Have to Do the Heavy Lifting.",
      "press": "The Motley Fool",
      "url": "https://news.google.com/rss/articles/CBMi2gFBVV95cUxPaFZQUWRfMGxXVkd6cFNCSnllYkZteXl6SXR2VVlWNmNMV1l2V2JVQlYySkl2SFNLdEEwdS1OT3RNYzZ3YTBVakhOcExpc0h5X3kyZ05KV0E5bzRxLW1BRFpJQWY3OWZFWVJfY3pLMldieGNPaWhNd0lfWHdxUVpHWnVFaHdCQjBlc3NMRDBkZlZ1Y251MHpubmVOZ0tWOFZ0SHZ3NGUxMmotU1F5YTBaTEoxbmdUZVlnTXJLWVFIZ3E3TG9MSW40LWhlNkw5ODllTi12LWcwSWNCdw?oc=5",
      "publishedAt": "2026-12-13",
      "collectedAt": "2026-12-14T23:44:37+09:00"
    }
  ]
};
