// 시황 현황판 숫자 파일 (GitHub Actions가 5분마다 자동 생성)
// - 시세: CNBC 시세 데이터(지연 시세일 수 있음), 뉴스: Google 뉴스 RSS
// - 가져오지 못한 지표는 이전 값을 그대로 두며, 그 값의 asOf·collectedAt이 함께 남는다.
window.MARKET_DATA = {
  "generatedAt": "2026-12-24T06:22:27+09:00",
  "metrics": [
    {
      "id": "kospi",
      "group": "주식",
      "name": "코스피",
      "unit": "pt",
      "value": 5223.44,
      "change": "확인 필요",
      "changePct": "확인 필요",
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-23 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "collectedAt": "2026-12-24T06:22:27+09:00",
      "note": ""
    },
    {
      "id": "kosdaq",
      "group": "주식",
      "name": "코스닥",
      "unit": "pt",
      "value": 740.53,
      "change": "확인 필요",
      "changePct": "확인 필요",
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-23 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "collectedAt": "2026-12-24T06:22:27+09:00",
      "note": ""
    },
    {
      "id": "sp500",
      "group": "주식",
      "name": "S&P 500",
      "unit": "pt",
      "value": 7378.44,
      "change": 60.37,
      "changePct": 0.82,
      "open": 7316.93,
      "high": 7380.31,
      "low": 7301.82,
      "asOf": "2026-12-23 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "collectedAt": "2026-12-24T06:22:27+09:00",
      "note": ""
    },
    {
      "id": "nasdaq",
      "group": "주식",
      "name": "나스닥 종합",
      "unit": "pt",
      "value": 25028.96,
      "change": 282.98,
      "changePct": 1.14,
      "open": 24721.83,
      "high": 25039.29,
      "low": 24659.3,
      "asOf": "2026-12-23 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "collectedAt": "2026-12-24T06:22:27+09:00",
      "note": ""
    },
    {
      "id": "dow",
      "group": "주식",
      "name": "다우 존스",
      "unit": "pt",
      "value": 50106.46,
      "change": 325.23,
      "changePct": 0.65,
      "open": 49840.13,
      "high": 50118.84,
      "low": 49794.08,
      "asOf": "2026-12-23 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "collectedAt": "2026-12-24T06:22:27+09:00",
      "note": ""
    },
    {
      "id": "ndx",
      "group": "주식",
      "name": "나스닥 100",
      "unit": "pt",
      "value": 27865.04,
      "change": 336.79,
      "changePct": 1.22,
      "open": 27488.59,
      "high": 27879.91,
      "low": 27413.83,
      "asOf": "2026-12-23 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "collectedAt": "2026-12-24T06:22:27+09:00",
      "note": ""
    },
    {
      "id": "usdkrw",
      "group": "환율",
      "name": "원/달러 (USD)",
      "unit": "원",
      "value": 1337.2,
      "change": 0.17,
      "changePct": 0.01,
      "open": 1337,
      "high": 1340.53,
      "low": 1334.65,
      "asOf": "2026-12-23 16:22 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "collectedAt": "2026-12-24T06:22:27+09:00",
      "note": ""
    },
    {
      "id": "jpykrw",
      "group": "환율",
      "name": "원/엔 (100엔)",
      "unit": "원",
      "value": 826.3,
      "change": -0.54,
      "changePct": -0.07,
      "open": 826.96,
      "high": 829.42,
      "low": 825.9,
      "asOf": "2026-12-23 16:22 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "collectedAt": "2026-12-24T06:22:27+09:00",
      "note": ""
    },
    {
      "id": "eurkrw",
      "group": "환율",
      "name": "원/유로 (EUR)",
      "unit": "원",
      "value": 1427.59,
      "change": -2.83,
      "changePct": -0.2,
      "open": 1430.15,
      "high": 1434.79,
      "low": 1427.43,
      "asOf": "2026-12-23 16:22 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "collectedAt": "2026-12-24T06:22:27+09:00",
      "note": ""
    },
    {
      "id": "us10y",
      "group": "채권금리",
      "name": "미국 국채 10년",
      "unit": "%",
      "value": 5.02,
      "change": 0.009,
      "changePct": "확인 필요",
      "open": 5.02,
      "high": 5.042,
      "low": 5.009,
      "asOf": "2026-12-23 16:20 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "collectedAt": "2026-12-24T06:22:27+09:00",
      "note": "금리는 등락률 미사용"
    },
    {
      "id": "kr3y",
      "group": "채권금리",
      "name": "한국 국고채 3년",
      "unit": "%",
      "value": 3.466,
      "change": -0.009,
      "changePct": "확인 필요",
      "open": 3.477,
      "high": 3.487,
      "low": 3.462,
      "asOf": "2026-12-23 16:17 시세 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "collectedAt": "2026-12-24T06:22:27+09:00",
      "note": "금리는 등락률 미사용"
    },
    {
      "id": "krcorp3y",
      "group": "채권금리",
      "name": "한국 회사채 3년 (AA-)",
      "unit": "%",
      "value": 4.15,
      "change": -0.012,
      "changePct": "확인 필요",
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-23 일별 금리 (한국은행)",
      "source": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "ohlcSource": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "collectedAt": "2026-12-24T06:22:27+09:00",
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
      "asOf": "2026-12-21 일별 금리 (한국은행)",
      "source": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "ohlcSource": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "collectedAt": "2026-12-24T06:22:27+09:00",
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
      "collectedAt": "2026-12-24T06:22:27+09:00",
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
      "value": 3638.2,
      "change": 30.9,
      "changePct": 0.86,
      "open": 3616.1,
      "high": 3640.8,
      "low": 3581.6,
      "asOf": "2026-12-23 16:12 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "collectedAt": "2026-12-24T06:22:27+09:00",
      "note": ""
    },
    {
      "id": "silver",
      "group": "원자재",
      "name": "은",
      "unit": "달러/oz",
      "value": 42.19,
      "change": 0.84,
      "changePct": 2.03,
      "open": 41.77,
      "high": 42.26,
      "low": 40.84,
      "asOf": "2026-12-23 16:11 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "collectedAt": "2026-12-24T06:22:27+09:00",
      "note": ""
    },
    {
      "id": "wti",
      "group": "원자재",
      "name": "WTI 유가",
      "unit": "달러/배럴",
      "value": 81.28,
      "change": -3.06,
      "changePct": -3.63,
      "open": 84.38,
      "high": 84.49,
      "low": 80.63,
      "asOf": "2026-12-23 16:12 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "collectedAt": "2026-12-24T06:22:27+09:00",
      "note": ""
    },
    {
      "id": "btc",
      "group": "암호화폐",
      "name": "비트코인",
      "unit": "달러",
      "value": 46897.87,
      "change": -104.25,
      "changePct": -0.22,
      "open": 46991.5,
      "high": 49477,
      "low": 46079.75,
      "asOf": "2026-12-23 16:22 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "collectedAt": "2026-12-24T06:22:27+09:00",
      "note": ""
    },
    {
      "id": "eth",
      "group": "암호화폐",
      "name": "이더리움",
      "unit": "달러",
      "value": 1513.83,
      "change": -10,
      "changePct": -0.66,
      "open": 1522.27,
      "high": 1582.28,
      "low": 1482.2,
      "asOf": "2026-12-23 16:22 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "collectedAt": "2026-12-24T06:22:27+09:00",
      "note": ""
    },
    {
      "id": "bnb",
      "group": "암호화폐",
      "name": "BNB",
      "unit": "달러",
      "value": 453.3,
      "change": -4.7,
      "changePct": -1.03,
      "open": 458,
      "high": 472.3,
      "low": 445,
      "asOf": "2026-12-24 06:22 시세 (한국 시간, 24시간 기준)",
      "source": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "ohlcSource": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "collectedAt": "2026-12-24T06:22:27+09:00",
      "note": "USDT 기준 시세"
    },
    {
      "id": "us-aapl",
      "group": "미국 시총 TOP 10",
      "name": "1. 애플 · AAPL",
      "unit": "달러",
      "value": 342.43,
      "change": 0.89,
      "changePct": 0.26,
      "open": 342.47,
      "high": 343.11,
      "low": 340.38,
      "asOf": "2026-12-23 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "collectedAt": "2026-12-24T06:22:27+09:00",
      "note": "",
      "marketCap": "4.98조 달러"
    },
    {
      "id": "us-googl",
      "group": "미국 시총 TOP 10",
      "name": "2. 알파벳 · GOOGL",
      "unit": "달러",
      "value": 289.42,
      "change": -0.5,
      "changePct": -0.17,
      "open": 289.69,
      "high": 290.25,
      "low": 286.89,
      "asOf": "2026-12-23 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "collectedAt": "2026-12-24T06:22:27+09:00",
      "note": "",
      "marketCap": "3.47조 달러"
    },
    {
      "id": "us-msft",
      "group": "미국 시총 TOP 10",
      "name": "3. 마이크로소프트 · MSFT",
      "unit": "달러",
      "value": 460.21,
      "change": 1.3,
      "changePct": 0.28,
      "open": 458.58,
      "high": 460.32,
      "low": 454.6,
      "asOf": "2026-12-23 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "collectedAt": "2026-12-24T06:22:27+09:00",
      "note": "",
      "marketCap": "3.42조 달러"
    },
    {
      "id": "us-nvda",
      "group": "미국 시총 TOP 10",
      "name": "4. 엔비디아 · NVDA",
      "unit": "달러",
      "value": 140.81,
      "change": 5.88,
      "changePct": 4.36,
      "open": 133.91,
      "high": 141.33,
      "low": 133.61,
      "asOf": "2026-12-23 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "collectedAt": "2026-12-24T06:22:27+09:00",
      "note": "",
      "marketCap": "3.38조 달러"
    },
    {
      "id": "us-amzn",
      "group": "미국 시총 TOP 10",
      "name": "5. 아마존 · AMZN",
      "unit": "달러",
      "value": 273.24,
      "change": 0.41,
      "changePct": 0.15,
      "open": 273.1,
      "high": 273.5,
      "low": 270.01,
      "asOf": "2026-12-23 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "collectedAt": "2026-12-24T06:22:27+09:00",
      "note": "",
      "marketCap": "2.96조 달러"
    },
    {
      "id": "us-avgo",
      "group": "미국 시총 TOP 10",
      "name": "6. 브로드컴 · AVGO",
      "unit": "달러",
      "value": 399.65,
      "change": 10.71,
      "changePct": 2.75,
      "open": 385.31,
      "high": 400.68,
      "low": 384,
      "asOf": "2026-12-23 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "collectedAt": "2026-12-24T06:22:27+09:00",
      "note": "",
      "marketCap": "1.91조 달러"
    },
    {
      "id": "us-meta",
      "group": "미국 시총 TOP 10",
      "name": "7. 메타 · META",
      "unit": "달러",
      "value": 730.22,
      "change": -1.82,
      "changePct": -0.25,
      "open": 735.03,
      "high": 737,
      "low": 722.76,
      "asOf": "2026-12-23 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "collectedAt": "2026-12-24T06:22:27+09:00",
      "note": "",
      "marketCap": "1.90조 달러"
    },
    {
      "id": "us-tsla",
      "group": "미국 시총 TOP 10",
      "name": "8. 테슬라 · TSLA",
      "unit": "달러",
      "value": 394.02,
      "change": 1.86,
      "changePct": 0.47,
      "open": 391.64,
      "high": 394.99,
      "low": 385.16,
      "asOf": "2026-12-23 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "collectedAt": "2026-12-24T06:22:27+09:00",
      "note": "",
      "marketCap": "1.56조 달러"
    },
    {
      "id": "us-brkb",
      "group": "미국 시총 TOP 10",
      "name": "9. 버크셔 해서웨이 · BRK.B",
      "unit": "달러",
      "value": 585.42,
      "change": 1.25,
      "changePct": 0.21,
      "open": 587.39,
      "high": 588.49,
      "low": 584.87,
      "asOf": "2026-12-23 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "collectedAt": "2026-12-24T06:22:27+09:00",
      "note": "",
      "marketCap": "1.26조 달러"
    },
    {
      "id": "us-lly",
      "group": "미국 시총 TOP 10",
      "name": "10. 일라이 릴리 · LLY",
      "unit": "달러",
      "value": 1329.23,
      "change": 7.51,
      "changePct": 0.57,
      "open": 1329.41,
      "high": 1334.18,
      "low": 1320.55,
      "asOf": "2026-12-23 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "collectedAt": "2026-12-24T06:22:27+09:00",
      "note": "",
      "marketCap": "1.25조 달러"
    },
    {
      "id": "kr-005930",
      "group": "한국 시총 TOP 10",
      "name": "1. 삼성전자",
      "unit": "원",
      "value": 182300,
      "change": 3400,
      "changePct": 1.9,
      "open": 179000,
      "high": 185700,
      "low": 178400,
      "decimals": 0,
      "asOf": "2026-12-23 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "collectedAt": "2026-12-24T06:22:27+09:00",
      "note": "",
      "marketCap": "1,065조 7,766억원"
    },
    {
      "id": "kr-000660",
      "group": "한국 시총 TOP 10",
      "name": "2. SK하이닉스",
      "unit": "원",
      "value": 1187000,
      "change": 5000,
      "changePct": 0.42,
      "open": 1186000,
      "high": 1215000,
      "low": 1172000,
      "decimals": 0,
      "asOf": "2026-12-23 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "collectedAt": "2026-12-24T06:22:27+09:00",
      "note": "",
      "marketCap": "838조 9,705억원"
    },
    {
      "id": "kr-402340",
      "group": "한국 시총 TOP 10",
      "name": "3. SK스퀘어",
      "unit": "원",
      "value": 698000,
      "change": 7000,
      "changePct": 1.01,
      "open": 691000,
      "high": 710000,
      "low": 687000,
      "decimals": 0,
      "asOf": "2026-12-23 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "collectedAt": "2026-12-24T06:22:27+09:00",
      "note": "",
      "marketCap": "92조 830억원"
    },
    {
      "id": "kr-373220",
      "group": "한국 시총 TOP 10",
      "name": "4. LG에너지솔루션",
      "unit": "원",
      "value": 350000,
      "change": -500,
      "changePct": -0.14,
      "open": 350500,
      "high": 359000,
      "low": 342500,
      "decimals": 0,
      "asOf": "2026-12-23 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "collectedAt": "2026-12-24T06:22:27+09:00",
      "note": "",
      "marketCap": "81조 9,000억원"
    },
    {
      "id": "kr-009150",
      "group": "한국 시총 TOP 10",
      "name": "5. 삼성전기",
      "unit": "원",
      "value": 936000,
      "change": -7000,
      "changePct": -0.74,
      "open": 941000,
      "high": 959000,
      "low": 916000,
      "decimals": 0,
      "asOf": "2026-12-23 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "collectedAt": "2026-12-24T06:22:27+09:00",
      "note": "",
      "marketCap": "69조 9,133억원"
    },
    {
      "id": "kr-207940",
      "group": "한국 시총 TOP 10",
      "name": "6. 삼성바이오로직스",
      "unit": "원",
      "value": 1437000,
      "change": 32000,
      "changePct": 2.28,
      "open": 1418000,
      "high": 1449000,
      "low": 1406000,
      "decimals": 0,
      "asOf": "2026-12-23 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "collectedAt": "2026-12-24T06:22:27+09:00",
      "note": "",
      "marketCap": "69조 7,821억원"
    },
    {
      "id": "kr-005380",
      "group": "한국 시총 TOP 10",
      "name": "7. 현대차",
      "unit": "원",
      "value": 317000,
      "change": 1000,
      "changePct": 0.32,
      "open": 316000,
      "high": 327000,
      "low": 307000,
      "decimals": 0,
      "asOf": "2026-12-23 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "collectedAt": "2026-12-24T06:22:27+09:00",
      "note": "",
      "marketCap": "64조 4,989억원"
    },
    {
      "id": "kr-032830",
      "group": "한국 시총 TOP 10",
      "name": "8. 삼성생명",
      "unit": "원",
      "value": 280000,
      "change": 3000,
      "changePct": 1.08,
      "open": 279500,
      "high": 291000,
      "low": 275500,
      "decimals": 0,
      "asOf": "2026-12-23 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "collectedAt": "2026-12-24T06:22:27+09:00",
      "note": "",
      "marketCap": "56조원"
    },
    {
      "id": "kr-028260",
      "group": "한국 시총 TOP 10",
      "name": "9. 삼성물산",
      "unit": "원",
      "value": 321000,
      "change": 7500,
      "changePct": 2.39,
      "open": 311000,
      "high": 329000,
      "low": 311000,
      "decimals": 0,
      "asOf": "2026-12-23 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/028260"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/028260"
      },
      "collectedAt": "2026-12-24T06:22:27+09:00",
      "note": "",
      "marketCap": "52조 558억원"
    },
    {
      "id": "kr-105560",
      "group": "한국 시총 TOP 10",
      "name": "10. KB금융",
      "unit": "원",
      "value": 142900,
      "change": 2800,
      "changePct": 2,
      "open": 140100,
      "high": 144400,
      "low": 140100,
      "decimals": 0,
      "asOf": "2026-12-23 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "collectedAt": "2026-12-24T06:22:27+09:00",
      "note": "",
      "marketCap": "50조 6,849억원"
    }
  ],
  "news": [
    {
      "title": "[속보] 뉴욕증시, 상승 마감⋯나스닥 1.14%↑",
      "press": "이투데이",
      "url": "https://news.google.com/rss/articles/CBMidEFVX3lxTFB2X0VqdUNaQ2NMRW9YWE9hVkRvZ1BsU0h0V0E0Z0VJUzRiNDcyNUI2d0xzSUVZelBJdUpHZkRHVnNSai1PT1NxNzE0VFQzbEFqMzRYVVVlQzJsMm9rMHdEN1FrdERKN2EyTjBzYkplOHQyUGNv?oc=5",
      "publishedAt": "2026-12-24",
      "collectedAt": "2026-12-24T06:22:27+09:00"
    },
    {
      "title": "[속보] 뉴욕증시, 일제히 상승마감...나스닥 1.14%↑",
      "press": "데일리안",
      "url": "https://news.google.com/rss/articles/CBMiogJBVV95cUxOR2JwTjhtenRZd1E3VEttUGF3TGJNeFZ2NTkwd0FFMzVRMjVmbXdKYUNrbUtJdllMbW5VYkFHWjRaTkh1OWtnQ2RUVVE1SXZ6Z3hBcE5pQUtKaGEzVElnY1ZtQk5XUS1nRVVoaGZsZ29sWk5Mb3R1d1RKcGJpTl9RNVprM2NzUEowZWtJazEzU1MtSHczWXRiVGN1WmRKek9UTmloTGtoY2NhcUhxWDVmR1FKOTRfYVh3MVBkdVVKYmljWVlTMzJ6eHlQelRhRXp4Z0JvRlZSclVia3FpdkVhLW9jY2NFZ3NFNjZLalc2dDJvSE1OemZaSElsYzdRWWg1Q2dGUEU1emZWcWtHcDVxdnZ0R0xtMTVwX0o0REtKa0JrQQ?oc=5",
      "publishedAt": "2026-12-24",
      "collectedAt": "2026-12-24T06:22:27+09:00"
    },
    {
      "title": "[뉴욕증시 마감] 근원물가 3년래 최고에도 반도체주 반등…다우 5만선 회복",
      "press": "블록미디어",
      "url": "https://news.google.com/rss/articles/CBMiWEFVX3lxTE5LRW5RY1JMVGppR2lYMGlueVByNHhTbjJ4Q3RpQUFVTXlYRmpISXZFVWItenlZdllja2JTbXhMTVpibFVoZ2dfU0pBQVVHNjc1eERXdmkxcUs?oc=5",
      "publishedAt": "2026-12-24",
      "collectedAt": "2026-12-24T06:22:27+09:00"
    },
    {
      "title": "[속보]뉴욕증시 일제히 상승 마감…다우 5만 돌파·나스닥 1.1% ↑",
      "press": "아시아경제",
      "url": "https://news.google.com/rss/articles/CBMiYEFVX3lxTE95TmJxOW5kcnlHandZeHQtZHhMVFlCeFpzM096WVR6UkR0RGp1RFlxUXdpeE1xVjRxNDFQcVIyNmpFY3JBN2t1RXpaT3NFazV6eE5IQXhTQnhaUVF4RTUxbg?oc=5",
      "publishedAt": "2026-12-24",
      "collectedAt": "2026-12-24T06:22:27+09:00"
    },
    {
      "title": "[속보]뉴욕증시, 연말 랠리…다우, 5만선 돌파 마감",
      "press": "뉴시스",
      "url": "https://news.google.com/rss/articles/CBMiYEFVX3lxTE5sQzJaUVMyc3lZVWtmS19xMjZzcGE1YTU4cm84ekRfdC1uZW54SGozdzk1aDA5eE84dXQ1ZUNuQ1hpQUR1YVBKbGt1eFdUQ0VHb2J1X01acEd6SXJqS0duZ9IBeEFVX3lxTE9jWDNZdDlhZEpoX2NxTEc3WG00ZHlkVkF1ZG9YZWZRc3BzOGVGYXdoQjdfemNPUjA0dmZDZ0Zpek1ZVkZPaWdwNkpUTjRaOHFmVERfRWNWdVdicm9jV25ZOHNUQlNVLWQ4ZDZiVkdOVV9kOU54YjRDdA?oc=5",
      "publishedAt": "2026-12-24",
      "collectedAt": "2026-12-24T06:22:27+09:00"
    },
    {
      "title": "[속보] 앤트로픽 10.9% 급등⋯ 미 뉴욕증시 일제히 상승 마감",
      "press": "국민일보",
      "url": "https://news.google.com/rss/articles/CBMiWEFVX3lxTE1qT0Vla0ZBSzJtRHh4dzVlYlRGVDFaSDVxTFd4bEdxa3E2aEwtY1pJd242N2ZibGRESjFKVHpHU05WQWZNOHpidjBtLU9La2YwdGxjekVUWWU?oc=5",
      "publishedAt": "2026-12-24",
      "collectedAt": "2026-12-24T06:22:27+09:00"
    },
    {
      "title": "[마감시황]코스피, 기관 매수세에 1% 반등…5,223.44 마감",
      "press": "남도일보",
      "url": "https://news.google.com/rss/articles/CBMibEFVX3lxTE5DM0pkWVg2N0tMeUptRHlJMFVtVDRiTGwwWHprNDhHMklrZklERnUtczZTVXZXNDN0UjdqUnZueHA4cWs0dExBN1RFampELWFmVjlBR295Ry0zc3J0RTRQQ3lZd1htbF84U2dGa9IBcEFVX3lxTE9KZjREQ3ZjMDh6T1Z2SDBIZUJtRGdCdFA2ZUp3aFktOUhxVHNZcm16emFOX053TnBDN2VIQ3o5T2Z4Tm9ZXzl3akNDbTRMemg4YU1hUkxISEduN0hZVTU4NV9TaVhQYkVZcm5iaUk3bXU?oc=5",
      "publishedAt": "2026-12-23",
      "collectedAt": "2026-12-24T06:22:27+09:00"
    },
    {
      "title": "[외환-마감] 연말 거래량 감소에 약보합…1,330원 후반",
      "press": "연합인포맥스",
      "url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE5HbzBKcUFwXzVMM0pNc0tXRkR6LUNjVkJaSEVFT01LQnpSREFIaUVGcEs3dG1qcnJlLWFCMEFYNVFKTnQwa3RTVk5xYnk4NEhRV0FNejdjUThwb3R6WTc3b2hiYmtfMWlGN3RldWI3VV8?oc=5",
      "publishedAt": "2026-12-23",
      "collectedAt": "2026-12-24T06:22:27+09:00"
    },
    {
      "title": "[외환] 강달러에 묶인 환율…1338.9원으로 소폭 하락",
      "press": "자본시장뉴스",
      "url": "https://news.google.com/rss/articles/CBMiaEFVX3lxTFBuOFRmVjdhcldhOVhaNlp0RmV3TVRFay0yaGU1UUN1YkVUMkFRWWdiZXlxUUZ5VXNlYjlmeEFsWk5zeklTNXdlTl80Sm5DQ2wzTU1Ia2djMVJMU3k1RjhEWEd4SzdjVXhq?oc=5",
      "publishedAt": "2026-12-23",
      "collectedAt": "2026-12-24T06:22:27+09:00"
    },
    {
      "title": "[마감시황] 코스피, 기관 9596억 순매수에 0.97% 반등···5223.44 마감",
      "press": "위클리오늘",
      "url": "https://news.google.com/rss/articles/CBMib0FVX3lxTE5qWlFyNUhLbUdzUk5sZ25WS09iRFQ0anJHRWlSVTdoUWR2TlpOQWdiN1V2WGFJaWo1a2MteDE3NUFQc19YTnJzNjh3bUUydk9IeXA5UkFZUWhWR21qS1RSb0JOV3ZMYWZFcVR6MlQ3MA?oc=5",
      "publishedAt": "2026-12-23",
      "collectedAt": "2026-12-24T06:22:27+09:00"
    },
    {
      "title": "[마감시황] 12/23 코스피 5,223.44, 원전·건설 순환매 반등",
      "press": "네이버 프리미엄콘텐츠",
      "url": "https://news.google.com/rss/articles/CBMikAFBVV95cUxOM2Zqb1JGMzgxc0ZlbVZaY09XLVdlVmY0SW5td2c4VGo0QUl3MHlaNGY3MjJzTXpRejVBOV9EVm9TYmczcjFNemNJTnRoa2czSm5xS0JzaGpLUjZLOHpGa1c3MmpESzFFTnlHN3RvclA0NTk0ZW5rM2dUWmRNMnB1bzRfdVBocnRvSGQ3dnpFQWw?oc=5",
      "publishedAt": "2026-12-23",
      "collectedAt": "2026-12-24T06:22:27+09:00"
    },
    {
      "title": "댓글 : [마감시황] 12/23 코스피 5,223.44, 원전·건설 순환매 반등",
      "press": "네이버 프리미엄콘텐츠",
      "url": "https://news.google.com/rss/articles/CBMijwFBVV95cUxNYVVRRlBlR28tVjhUUFdyMjFBSVV0bXpmRTBJcUw2S1hPSkJScjBTY1kwSS1WQ1UzSlBPRkdRRVZMdUtwMXVlUVhhR0VXWk5nUnNfS2lVckVYN1BVYjdOOUMyaVhlUm9nX09hVUFKazh3YUV3WGJqOVpxMTBIRjJwcmNrZ29reXdMN3JnOW45aw?oc=5",
      "publishedAt": "2026-12-23",
      "collectedAt": "2026-12-24T06:22:27+09:00"
    },
    {
      "title": "All 6 Big Bank Stocks Are Losing in a Winning Year for the S&P 500",
      "press": "24/7 Wall St.",
      "url": "https://news.google.com/rss/articles/CBMirgFBVV95cUxPRzZ1cHpFOFBFSzJBLWZKbWVCeTNzMllwdGR6bmY4d1BxZ1ZzaDBtRW1MRnFSdV9lUklOOTJRcE5WQnRyc25WMlJPMmNkNzV0Y0ttSk1kd0FzaWZ1XzF4MC1OWVZkRmh1OVoxUGU4elQ1c1UzdTg1Y2JBVFk0dUpMMUFXVjhBRVhST0E4RGN1STcydko0MHdvR3lhNTNKclNNc0tKUVlUbzEyNXdhNGc?oc=5",
      "publishedAt": "2026-12-24",
      "collectedAt": "2026-12-24T06:22:27+09:00"
    },
    {
      "title": "“Buy, Buy, Buy”: Jim Cramer Backs Josh Brown’s Bet on IBM Stock",
      "press": "24/7 Wall St.",
      "url": "https://news.google.com/rss/articles/CBMiowFBVV95cUxNbFE1MWVVZTVwSFVyQmNXcDRfWTNJZ0NsalhROVI5MUxwVzB2VXAyUXI0QklrUjA2aWdmcGx2dmJzTFkyYmtnVjhjeUN6WkVBUjVSakFqbkF4bTNGdTBTSzNtbXREaFVBaGRfNjRRMncxNVBqdDNNOXpkaHp1dU03OEtZZl9vUWUyWEx3QW9tVzdEM3JGYzJaeFpsYjZ0VHp3dy1J?oc=5",
      "publishedAt": "2026-12-24",
      "collectedAt": "2026-12-24T06:22:27+09:00"
    },
    {
      "title": "S&P 500, Nasdaq end lower on chip-export curbs, Nvidia downgrade",
      "press": "Reuters",
      "url": "https://news.google.com/rss/articles/CBMiuAFBVV95cUxNWHgwTDBtbDl5UnlKTnhOS3p5bjBBV1JMUHpkRzJZWV9Ra3EwejlwUEg1R2F4RmlkNDExV2hKRnJOOWpDYmg2V1FOazVjd0Itd21GSkxUSzBYZEFMbXU2TjBnanoxanZvQnJIZUE3X19IdjVzMkdKMXR1Mm9QSWVDOWtKd2lod2M0NzVsYTdlak1MM2s2X3ljcXcyMnc5VENpZGdVT0d0WHFPYk5Tbllqdnh1UnZjYzdZ?oc=5",
      "publishedAt": "2026-12-23",
      "collectedAt": "2026-12-24T06:22:27+09:00"
    }
  ]
};
