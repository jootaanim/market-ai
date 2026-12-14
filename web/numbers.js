// 시황 현황판 숫자 파일 (GitHub Actions가 5분마다 자동 생성)
// - 시세: CNBC 시세 데이터(지연 시세일 수 있음), 뉴스: Google 뉴스 RSS
// - 가져오지 못한 지표는 이전 값을 그대로 두며, 그 값의 asOf·collectedAt이 함께 남는다.
window.MARKET_DATA = {
  "generatedAt": "2026-12-14T17:46:59+09:00",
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
      "collectedAt": "2026-12-14T17:46:59+09:00",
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
      "collectedAt": "2026-12-14T17:46:59+09:00",
      "note": ""
    },
    {
      "id": "sp500",
      "group": "주식",
      "name": "S&P 500",
      "unit": "pt",
      "value": 7066.17,
      "change": 19.6,
      "changePct": 0.28,
      "open": 7035.73,
      "high": 7124.74,
      "low": 7029.13,
      "asOf": "2026-12-11 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "collectedAt": "2026-12-14T17:46:59+09:00",
      "note": ""
    },
    {
      "id": "nasdaq",
      "group": "주식",
      "name": "나스닥 종합",
      "unit": "pt",
      "value": 23587.96,
      "change": 253.62,
      "changePct": 1.09,
      "open": 23358.51,
      "high": 23717.38,
      "low": 23278.07,
      "asOf": "2026-12-11 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "collectedAt": "2026-12-14T17:46:59+09:00",
      "note": ""
    },
    {
      "id": "dow",
      "group": "주식",
      "name": "다우 존스",
      "unit": "pt",
      "value": 48993.88,
      "change": -154.71,
      "changePct": -0.31,
      "open": 48968.95,
      "high": 49501.76,
      "low": 48968.95,
      "asOf": "2026-12-11 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "collectedAt": "2026-12-14T17:46:59+09:00",
      "note": ""
    },
    {
      "id": "ndx",
      "group": "주식",
      "name": "나스닥 100",
      "unit": "pt",
      "value": 26312.85,
      "change": 332.73,
      "changePct": 1.28,
      "open": 26015.51,
      "high": 26496.6,
      "low": 25946.83,
      "asOf": "2026-12-11 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "collectedAt": "2026-12-14T17:46:59+09:00",
      "note": ""
    },
    {
      "id": "usdkrw",
      "group": "환율",
      "name": "원/달러 (USD)",
      "unit": "원",
      "value": 1324.75,
      "change": -0.16,
      "changePct": -0.01,
      "open": 1325.22,
      "high": 1326.7,
      "low": 1318.5,
      "asOf": "2026-12-14 03:46 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "collectedAt": "2026-12-14T17:46:59+09:00",
      "note": ""
    },
    {
      "id": "jpykrw",
      "group": "환율",
      "name": "원/엔 (100엔)",
      "unit": "원",
      "value": 818.71,
      "change": -2.38,
      "changePct": -0.29,
      "open": 821.04,
      "high": 821.89,
      "low": 816.77,
      "asOf": "2026-12-14 03:46 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "collectedAt": "2026-12-14T17:46:59+09:00",
      "note": ""
    },
    {
      "id": "eurkrw",
      "group": "환율",
      "name": "원/유로 (EUR)",
      "unit": "원",
      "value": 1426.09,
      "change": -2.43,
      "changePct": -0.17,
      "open": 1428.92,
      "high": 1430.73,
      "low": 1421.54,
      "asOf": "2026-12-14 03:46 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "collectedAt": "2026-12-14T17:46:59+09:00",
      "note": ""
    },
    {
      "id": "us10y",
      "group": "채권금리",
      "name": "미국 국채 10년",
      "unit": "%",
      "value": 4.901,
      "change": 0.018,
      "changePct": "확인 필요",
      "open": 4.899,
      "high": 4.919,
      "low": 4.893,
      "asOf": "2026-12-14 03:43 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "collectedAt": "2026-12-14T17:46:59+09:00",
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
      "collectedAt": "2026-12-14T17:46:59+09:00",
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
      "collectedAt": "2026-12-14T17:46:59+09:00",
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
      "collectedAt": "2026-12-14T17:46:59+09:00",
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
      "collectedAt": "2026-12-14T17:46:59+09:00",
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
      "value": 3712.6,
      "change": -31.1,
      "changePct": -0.83,
      "open": 3756.3,
      "high": 3770.5,
      "low": 3709.2,
      "asOf": "2026-12-14 03:36 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "collectedAt": "2026-12-14T17:46:59+09:00",
      "note": ""
    },
    {
      "id": "silver",
      "group": "원자재",
      "name": "은",
      "unit": "달러/oz",
      "value": 42.9,
      "change": -0.78,
      "changePct": -1.79,
      "open": 44.08,
      "high": 44.34,
      "low": 42.81,
      "asOf": "2026-12-14 03:36 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "collectedAt": "2026-12-14T17:46:59+09:00",
      "note": ""
    },
    {
      "id": "wti",
      "group": "원자재",
      "name": "WTI 유가",
      "unit": "달러/배럴",
      "value": 77.87,
      "change": 0.67,
      "changePct": 0.87,
      "open": 76.81,
      "high": 78.14,
      "low": 76.78,
      "asOf": "2026-12-14 03:36 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "collectedAt": "2026-12-14T17:46:59+09:00",
      "note": ""
    },
    {
      "id": "btc",
      "group": "암호화폐",
      "name": "비트코인",
      "unit": "달러",
      "value": 46911.75,
      "change": -1014.5,
      "changePct": -2.12,
      "open": 47917.25,
      "high": 47996.5,
      "low": 46834.5,
      "asOf": "2026-12-14 03:46 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "collectedAt": "2026-12-14T17:46:59+09:00",
      "note": ""
    },
    {
      "id": "eth",
      "group": "암호화폐",
      "name": "이더리움",
      "unit": "달러",
      "value": 1472.38,
      "change": -4.87,
      "changePct": -0.33,
      "open": 1477.2,
      "high": 1488.9,
      "low": 1456.83,
      "asOf": "2026-12-14 03:46 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "collectedAt": "2026-12-14T17:46:59+09:00",
      "note": ""
    },
    {
      "id": "bnb",
      "group": "암호화폐",
      "name": "BNB",
      "unit": "달러",
      "value": 444.97,
      "change": -10.78,
      "changePct": -2.37,
      "open": 455.75,
      "high": 455.75,
      "low": 444.14,
      "asOf": "2026-12-14 17:47 시세 (한국 시간, 24시간 기준)",
      "source": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "ohlcSource": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "collectedAt": "2026-12-14T17:46:59+09:00",
      "note": "USDT 기준 시세"
    },
    {
      "id": "us-aapl",
      "group": "미국 시총 TOP 10",
      "name": "1. 애플 · AAPL",
      "unit": "달러",
      "value": 338.65,
      "change": -2.78,
      "changePct": -0.81,
      "open": 341.42,
      "high": 342.35,
      "low": 338.15,
      "asOf": "2026-12-11 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "collectedAt": "2026-12-14T17:46:59+09:00",
      "note": "",
      "marketCap": "4.92조 달러"
    },
    {
      "id": "us-msft",
      "group": "미국 시총 TOP 10",
      "name": "2. 마이크로소프트 · MSFT",
      "unit": "달러",
      "value": 439.91,
      "change": -1.69,
      "changePct": -0.38,
      "open": 436.99,
      "high": 443.25,
      "low": 435.7,
      "asOf": "2026-12-11 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "collectedAt": "2026-12-14T17:46:59+09:00",
      "note": "",
      "marketCap": "3.27조 달러"
    },
    {
      "id": "us-googl",
      "group": "미국 시총 TOP 10",
      "name": "3. 알파벳 · GOOGL",
      "unit": "달러",
      "value": 268.85,
      "change": -3.13,
      "changePct": -1.15,
      "open": 266.22,
      "high": 269.72,
      "low": 262.07,
      "asOf": "2026-12-11 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "collectedAt": "2026-12-14T17:46:59+09:00",
      "note": "",
      "marketCap": "3.22조 달러"
    },
    {
      "id": "us-nvda",
      "group": "미국 시총 TOP 10",
      "name": "4. 엔비디아 · NVDA",
      "unit": "달러",
      "value": 127.53,
      "change": 1.96,
      "changePct": 1.56,
      "open": 125.35,
      "high": 128.92,
      "low": 123.88,
      "asOf": "2026-12-11 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "collectedAt": "2026-12-14T17:46:59+09:00",
      "note": "",
      "marketCap": "3.06조 달러"
    },
    {
      "id": "us-amzn",
      "group": "미국 시총 TOP 10",
      "name": "5. 아마존 · AMZN",
      "unit": "달러",
      "value": 252.39,
      "change": 2.5,
      "changePct": 1,
      "open": 251.09,
      "high": 255.9,
      "low": 250.6,
      "asOf": "2026-12-11 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "collectedAt": "2026-12-14T17:46:59+09:00",
      "note": "",
      "marketCap": "2.73조 달러"
    },
    {
      "id": "us-meta",
      "group": "미국 시총 TOP 10",
      "name": "6. 메타 · META",
      "unit": "달러",
      "value": 686.82,
      "change": 37.48,
      "changePct": 5.77,
      "open": 668.05,
      "high": 688,
      "low": 660.53,
      "asOf": "2026-12-11 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "collectedAt": "2026-12-14T17:46:59+09:00",
      "note": "",
      "marketCap": "1.78조 달러"
    },
    {
      "id": "us-avgo",
      "group": "미국 시총 TOP 10",
      "name": "7. 브로드컴 · AVGO",
      "unit": "달러",
      "value": 350.8,
      "change": 28.14,
      "changePct": 8.72,
      "open": 330.02,
      "high": 353.22,
      "low": 329.5,
      "asOf": "2026-12-11 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "collectedAt": "2026-12-14T17:46:59+09:00",
      "note": "",
      "marketCap": "1.68조 달러"
    },
    {
      "id": "us-tsla",
      "group": "미국 시총 TOP 10",
      "name": "8. 테슬라 · TSLA",
      "unit": "달러",
      "value": 349.17,
      "change": 1.3,
      "changePct": 0.37,
      "open": 345.82,
      "high": 352.95,
      "low": 343.6,
      "asOf": "2026-12-11 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "collectedAt": "2026-12-14T17:46:59+09:00",
      "note": "",
      "marketCap": "1.38조 달러"
    },
    {
      "id": "us-lly",
      "group": "미국 시총 TOP 10",
      "name": "9. 일라이 릴리 · LLY",
      "unit": "달러",
      "value": 1374.86,
      "change": 4.88,
      "changePct": 0.36,
      "open": 1368,
      "high": 1389.33,
      "low": 1361,
      "asOf": "2026-12-11 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "collectedAt": "2026-12-14T17:46:59+09:00",
      "note": "",
      "marketCap": "1.29조 달러"
    },
    {
      "id": "us-brkb",
      "group": "미국 시총 TOP 10",
      "name": "10. 버크셔 해서웨이 · BRK.B",
      "unit": "달러",
      "value": 560.72,
      "change": -2.83,
      "changePct": -0.5,
      "open": 562.67,
      "high": 565.14,
      "low": 559.62,
      "asOf": "2026-12-11 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "collectedAt": "2026-12-14T17:46:59+09:00",
      "note": "",
      "marketCap": "1.21조 달러"
    },
    {
      "id": "kr-005930",
      "group": "한국 시총 TOP 10",
      "name": "1. 삼성전자",
      "unit": "원",
      "value": 176300,
      "change": 400,
      "changePct": 0.23,
      "open": 181500,
      "high": 182500,
      "low": 174800,
      "decimals": 0,
      "asOf": "2026-12-14 17:46 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "collectedAt": "2026-12-14T17:46:59+09:00",
      "note": "",
      "marketCap": "1,030조 6,989억원"
    },
    {
      "id": "kr-000660",
      "group": "한국 시총 TOP 10",
      "name": "2. SK하이닉스",
      "unit": "원",
      "value": 1194000,
      "change": 29000,
      "changePct": 2.49,
      "open": 1204000,
      "high": 1223000,
      "low": 1185000,
      "decimals": 0,
      "asOf": "2026-12-14 17:46 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "collectedAt": "2026-12-14T17:46:59+09:00",
      "note": "",
      "marketCap": "843조 9,181억원"
    },
    {
      "id": "kr-402340",
      "group": "한국 시총 TOP 10",
      "name": "3. SK스퀘어",
      "unit": "원",
      "value": 690000,
      "change": 10000,
      "changePct": 1.47,
      "open": 713000,
      "high": 713000,
      "low": 684000,
      "decimals": 0,
      "asOf": "2026-12-14 17:46 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "collectedAt": "2026-12-14T17:46:59+09:00",
      "note": "",
      "marketCap": "91조 276억원"
    },
    {
      "id": "kr-373220",
      "group": "한국 시총 TOP 10",
      "name": "4. LG에너지솔루션",
      "unit": "원",
      "value": 344500,
      "change": 14500,
      "changePct": 4.39,
      "open": 335000,
      "high": 348500,
      "low": 332500,
      "decimals": 0,
      "asOf": "2026-12-14 17:46 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "collectedAt": "2026-12-14T17:46:59+09:00",
      "note": "",
      "marketCap": "80조 6,130억원"
    },
    {
      "id": "kr-207940",
      "group": "한국 시총 TOP 10",
      "name": "5. 삼성바이오로직스",
      "unit": "원",
      "value": 1516000,
      "change": 69000,
      "changePct": 4.77,
      "open": 1448000,
      "high": 1520000,
      "low": 1431000,
      "decimals": 0,
      "asOf": "2026-12-14 17:46 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "collectedAt": "2026-12-14T17:46:59+09:00",
      "note": "",
      "marketCap": "73조 6,184억원"
    },
    {
      "id": "kr-009150",
      "group": "한국 시총 TOP 10",
      "name": "6. 삼성전기",
      "unit": "원",
      "value": 914000,
      "change": 19000,
      "changePct": 2.12,
      "open": 926000,
      "high": 935000,
      "low": 905000,
      "decimals": 0,
      "asOf": "2026-12-14 17:46 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "collectedAt": "2026-12-14T17:46:59+09:00",
      "note": "",
      "marketCap": "68조 2,700억원"
    },
    {
      "id": "kr-005380",
      "group": "한국 시총 TOP 10",
      "name": "7. 현대차",
      "unit": "원",
      "value": 272000,
      "change": 500,
      "changePct": 0.18,
      "open": 275500,
      "high": 277000,
      "low": 268500,
      "decimals": 0,
      "asOf": "2026-12-14 17:46 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "collectedAt": "2026-12-14T17:46:59+09:00",
      "note": "",
      "marketCap": "55조 3,429억원"
    },
    {
      "id": "kr-068270",
      "group": "한국 시총 TOP 10",
      "name": "8. 셀트리온",
      "unit": "원",
      "value": 226000,
      "change": 8500,
      "changePct": 3.91,
      "open": 221500,
      "high": 227000,
      "low": 217000,
      "decimals": 0,
      "asOf": "2026-12-14 17:46 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/068270"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/068270"
      },
      "collectedAt": "2026-12-14T17:46:59+09:00",
      "note": "",
      "marketCap": "52조 4,612억원"
    },
    {
      "id": "kr-032830",
      "group": "한국 시총 TOP 10",
      "name": "9. 삼성생명",
      "unit": "원",
      "value": 258000,
      "change": -3000,
      "changePct": -1.15,
      "open": 269500,
      "high": 269500,
      "low": 255000,
      "decimals": 0,
      "asOf": "2026-12-14 17:46 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "collectedAt": "2026-12-14T17:46:59+09:00",
      "note": "",
      "marketCap": "51조 6,000억원"
    },
    {
      "id": "kr-105560",
      "group": "한국 시총 TOP 10",
      "name": "10. KB금융",
      "unit": "원",
      "value": 144600,
      "change": 1200,
      "changePct": 0.84,
      "open": 146300,
      "high": 146600,
      "low": 142600,
      "decimals": 0,
      "asOf": "2026-12-14 17:46 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "collectedAt": "2026-12-14T17:46:59+09:00",
      "note": "",
      "marketCap": "51조 2,878억원"
    }
  ],
  "news": [
    {
      "title": "코스피, 외국인 매도세에 강보합 마감… 환율, 달러 매도에 하락세",
      "press": "천지일보",
      "url": "https://news.google.com/rss/articles/CBMiakFVX3lxTE85aE83aGtibmpqUmxINS13aG9aODZxMGF1aERyTWxXeXljbVRJUVNoVEJ5NlFNSWl4dDMwWS1YZXExQzdMMWdwcmtELWVEVmdXclZCMV9ReTJWOXExOXRuSWoyQ2JwbzQtdXc?oc=5",
      "publishedAt": "2026-12-14",
      "collectedAt": "2026-12-14T17:43:02+09:00"
    },
    {
      "title": "[마감시황]코스피, 급락 딛고 1.32% 반등…5,131.24 마감",
      "press": "남도일보",
      "url": "https://news.google.com/rss/articles/CBMibEFVX3lxTFBqM2FrMjRtWDhZSUZYQjF4aXlSTkRiM0dLSXYtMkxXeWQ5WTREQlVzdjVWNWlZRkhWc0R0NzlmZGx3ak5keC15ZV9hbnNXQThiNThQbkRiV2J2RGNnbkxjcW5XLWdJMmtDcnBjMdIBcEFVX3lxTE5aXzc3U0g4ZXJIY3dIWXh1UW15cVpUZHYxdkI1d3JWY29rQmxZeXNZR2NXRGs2NVlPbUl0V3hCWm9WMF9Jc2l5VkFNdXFYcEhsSldCRzhJbmttaHJ0eVdmUDVBYTlVOWxxbFBEQU9ldWY?oc=5",
      "publishedAt": "2026-12-14",
      "collectedAt": "2026-12-14T17:43:02+09:00"
    },
    {
      "title": "[마감시황]코스피, 66.92포인트 오른 5131.24 마감…기관 순매수에 반등",
      "press": "www.twig24.com",
      "url": "https://news.google.com/rss/articles/CBMiY0FVX3lxTFBuWnhoVklxOUlURFp0V3dQX2lRcUw0Sk1fUFV3NEFUZTFyQ0RCQ2wxWFV0ZmliakF5aHN4MHV4SDRLWFZrN24tOXJqQk1wMk1aQ0QzS1F1S0VKdkRQeFh4d0NTUQ?oc=5",
      "publishedAt": "2026-12-14",
      "collectedAt": "2026-12-14T17:43:02+09:00"
    },
    {
      "title": "현지시간 11일 뉴욕증시 3대지수 혼조로 마감 [투자 노하우]",
      "press": "SBS Biz",
      "url": "https://news.google.com/rss/articles/CBMiU0FVX3lxTE1TY3RxdHl1REtmUXppVGN3VTFEMVVBRWNDNGtEMnBCenRRQ1hBc2xpS19XSWZLbnlNdVNNMS1EVEdWYmZ2RkRQUXVfX1BMeXQ5bEM40gFYQVVfeXFMTXJrTmFfdURBaEx5T1ZmVS1uMmphRU5tQXVWTVZwRHFaNU5odmtZdWo1Ym1fU0pJRjlTTjhnaFBuSXNxai16Z1JaMFFvMkpnWTRTNFB1VDA5Ng?oc=5",
      "publishedAt": "2026-12-14",
      "collectedAt": "2026-12-14T17:43:02+09:00"
    },
    {
      "title": "[마감시황] 美 반도체 훈풍에 코스피 반등…전날 급락 딛고 5100선 회복",
      "press": "신아일보",
      "url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE5UVFdza0puQmdEak1FWVRhVnVIdjFPcWw5elpYRVEwSGhZWXMzdndjMUJlTFJwVU01RUZIMGp0bjdmbTFPU0g1WUZsQmxPc0NfdkVjVllMNDZsUEt4ZzVwUGpWTmNmUHRwcGNMb0RVRGo?oc=5",
      "publishedAt": "2026-12-14",
      "collectedAt": "2026-12-14T17:43:02+09:00"
    },
    {
      "title": "[외환+] \"유가 내리고 기술주 오르고\"···환율, 1320원대 지지선 확인",
      "press": "서울파이낸스",
      "url": "https://news.google.com/rss/articles/CBMiakFVX3lxTE5wSFRzb1pKeTlZY01CMmVldTk4M0FTZlF1NFllbXNwdHh5aFhpLWItX3FHWmFlcXdfb1BzVERlQktsZUpNZk5yMXRWeEFiOFN3WjVuaWlQLWt5Nklzb1BQQXpCNXRGNlRUTkE?oc=5",
      "publishedAt": "2026-12-14",
      "collectedAt": "2026-12-14T17:43:02+09:00"
    },
    {
      "title": "[마감 시황] 코스피, 급락 하루 만에 1.32% 반등해 5,131.24…외국인 7거래일째 '팔자'",
      "press": "데이터투자",
      "url": "https://news.google.com/rss/articles/CBMic0FVX3lxTE95T25yb0hJVXV6Qmc1U1V6Ym8xekFHS2N4ektKRkJHU0p6UEhabE16LXlKWFZpaXAtdkdCWVhlSjdHTExiVG9VWnVoWEhpa2g3US1zSWVfYzJmQzhRbmJFUFRWdWNTZlpSOHpESWs0UHE0REU?oc=5",
      "publishedAt": "2026-12-14",
      "collectedAt": "2026-12-14T17:43:02+09:00"
    },
    {
      "title": "코스피, 5130선 마감…코스닥 3%대 급등",
      "press": "한국금융경제신문",
      "url": "https://news.google.com/rss/articles/CBMibEFVX3lxTE9lTmVhWWl4aGpqU0JRR1AwYWowQTFFQ3QteDEtV3ZXSTRfNmFOOFZXRVlZMlV2cVFzLTBpSkUxa3NrWkloX1NRSFR1b2RMd0hjMmx5N1N2NUJPT0hHdUxDRmp2Q1dMSnNVbFFhcdIBcEFVX3lxTE5Cc3RJZFNDeVpRY2t1em10LVlUWWZVWGVZVmhrc25TOXdEV2ltOVJMLXZrd2xvaGJUWG40NTQ3SUV1cnN2c1ZfZ3JHZXp0WVZ5U01RSndySUxkc0lxQzlSRGxMX2ZLbFJmbEZDUTVUWWk?oc=5",
      "publishedAt": "2026-12-14",
      "collectedAt": "2026-12-14T17:43:02+09:00"
    },
    {
      "title": "[마감시황] 중동 불안 가라앉자 저가 매수 유입…코스피 5100선 지켰다",
      "press": "중앙이코노미뉴스",
      "url": "https://news.google.com/rss/articles/CBMickFVX3lxTE93bHNMZ2YwdThxUldSRFpqYV8zS0tjdWlhYVRFYzVkbTBFNzhFWFhOQ0Vyb1JBajE0REtzcktaRHVoSGs0MjBUZ2Z4UENTQmYtYm4yYUFBWkVEQ09VcEtDZzd5a2hzVWdjMnFDdTFXZ0dSQQ?oc=5",
      "publishedAt": "2026-12-14",
      "collectedAt": "2026-12-14T17:43:02+09:00"
    },
    {
      "title": "외국인 매도 속 코스피 5100선 탈환",
      "press": "뉴스클레임",
      "url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE53QzdubWpMdU1ydmNoZWg3SGkxNHR2STNmVlpuSlZVSlh2bkVRWllueVVIYzMwYkNrNVZmOGdYaTdhd3VlTHZILVNEQUJUSkRaTWZxVHRGN29yTUtGeG5DRkw1YUZlaHBuWld3QlYxeVbSAXRBVV95cUxOWi1wTzhLS3o4dnpDaVRpMlpVY0JKWUg4ZmdGS0NiVEtVRks5eGRKaXFQMG8zU0FWdk5lMm9ERjhGbER4ZmtiZFM5bGgxcmJZd01rZnBOQ3h5NzZOTWN3VDY0WnZ6N0hNNnhCOWpHLVlsN2lwcA?oc=5",
      "publishedAt": "2026-12-14",
      "collectedAt": "2026-12-14T17:43:02+09:00"
    },
    {
      "title": "[마감시황] '검은 금요일' 딛고 반등한 증시…외국인은 1조 넘게 팔았다",
      "press": "뉴스핌",
      "url": "https://news.google.com/rss/articles/CBMiXEFVX3lxTE42Tzc2T2FRMUI2ZmpHUEJPU1RvdXVBZ25selJaVE9LcnNuZEplcEgzM0xFdTJjU0ZOVEppTkhtdURnN0IxUlFGMDJ6VTVfaUZnR0RzRXBxa29abzE2?oc=5",
      "publishedAt": "2026-12-14",
      "collectedAt": "2026-12-14T17:43:02+09:00"
    },
    {
      "title": "[외환-마감] 리스크온·네고 무게에 1,320원 초반대로…5.40원↓",
      "press": "KB Think",
      "url": "https://news.google.com/rss/articles/CBMickFVX3lxTFBhdzdxeS0zdjZTLUR4QlJoOTNUcnNQRGdBOHlhVnFhTnpMVEFRSWNjLXFralQ4bWlzeC1DMVZXNXQ4Zk91Y1FsRUt0dHFQOTBBSnA4RXRZUTNMd3lUV2VGQzhrQ3RYVFFwVWF1SEJ4RlNZUQ?oc=5",
      "publishedAt": "2026-12-14",
      "collectedAt": "2026-12-14T17:43:02+09:00"
    },
    {
      "title": "Why Wall Street Sees Just 1.3% Upside in Apple's Largest-Ever Product Cycle",
      "press": "BeInCrypto",
      "url": "https://news.google.com/rss/articles/CBMibkFVX3lxTE8yMGI5RU9kdUNLbEtXNE5rVDE1RTZnY1BDcVhlZGtkSFNlaUdXSzdWSnozX0hlNVFTQXYtLXBqMkNXdl9SblhmV2lwVWtNWkhDaDVkLWowMGtQTHF3NkgydU9ZTG1HRXZEQUR6N0VR?oc=5",
      "publishedAt": "2026-12-14",
      "collectedAt": "2026-12-14T17:43:02+09:00"
    },
    {
      "title": "Steve Ballmer Borrowed to Buy $46 Million of Microsoft Stock at 33 After a 27% Fall in 1989. Those Shares Would Be Worth About $60 Billion Today, and Microsoft Just Fell 21% From Its Record",
      "press": "24/7 Wall St.",
      "url": "https://news.google.com/rss/articles/CBMiywJBVV95cUxOeGtGN2lpcHhRQ0N2ZEl3MzYzbXNsQnJRLVJrRVRtQ1hoUmJZYzVNVEdLSUxMY3VCNjhvWWhvUTYwa29XQXJuWWxnZ0ZSN3dLWUNFMTFTaGFjZXpsTV80UGUwUk5WOHdIQS15ZjA5QVRmSUtoSDF0NVhMUkZ1NmZMQklTenhMbUVYVDRKdHpWckR5SER0MXVWSy02TEdiTVJXOFNoVGNCUFE4WlpGcUJuSk43SVl2QkRzaldyQ3RTUEF1MXNkcVVhSi1BOUhTOHhKNUtCd0FmcE1yNGtESnlrWHY5NXd5RlNfN0hqUlNaWHgxZ2xTSHMtcUkySWhoTFNqS0YtVDZwYmFIVmhkSk01aE1xZUNLWHFHb2pYbHZqSGVaLTQ3RGhiVE1GQ2VuUGYwaUp0Q1M4NmJpLUV1anRUYjUyTHZBWmxrN2dN?oc=5",
      "publishedAt": "2026-12-14",
      "collectedAt": "2026-12-14T17:43:02+09:00"
    }
  ]
};
