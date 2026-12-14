// 시황 현황판 숫자 파일 (GitHub Actions가 5분마다 자동 생성)
// - 시세: CNBC 시세 데이터(지연 시세일 수 있음), 뉴스: Google 뉴스 RSS
// - 가져오지 못한 지표는 이전 값을 그대로 두며, 그 값의 asOf·collectedAt이 함께 남는다.
window.MARKET_DATA = {
  "generatedAt": "2026-12-14T13:08:26+09:00",
  "metrics": [
    {
      "id": "kospi",
      "group": "주식",
      "name": "코스피",
      "unit": "pt",
      "value": 5166.26,
      "change": 101.94,
      "changePct": 2.01,
      "open": 5163.16,
      "high": 5192.72,
      "low": 5120.71,
      "asOf": "2026-12-14 12:48 장중 (한국 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "collectedAt": "2026-12-14T13:08:26+09:00",
      "note": ""
    },
    {
      "id": "kosdaq",
      "group": "주식",
      "name": "코스닥",
      "unit": "pt",
      "value": 734.96,
      "change": 27.08,
      "changePct": 3.83,
      "open": 722.3,
      "high": 735.45,
      "low": 720.87,
      "asOf": "2026-12-14 12:48 장중 (한국 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "collectedAt": "2026-12-14T13:08:26+09:00",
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
      "collectedAt": "2026-12-14T13:08:26+09:00",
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
      "collectedAt": "2026-12-14T13:08:26+09:00",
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
      "collectedAt": "2026-12-14T13:08:26+09:00",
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
      "collectedAt": "2026-12-14T13:08:26+09:00",
      "note": ""
    },
    {
      "id": "usdkrw",
      "group": "환율",
      "name": "원/달러 (USD)",
      "unit": "원",
      "value": 1320.6,
      "change": -4.31,
      "changePct": -0.33,
      "open": 1325.22,
      "high": 1326.7,
      "low": 1318.5,
      "asOf": "2026-12-13 23:08 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "collectedAt": "2026-12-14T13:08:26+09:00",
      "note": ""
    },
    {
      "id": "jpykrw",
      "group": "환율",
      "name": "원/엔 (100엔)",
      "unit": "원",
      "value": 817.96,
      "change": -3.13,
      "changePct": -0.38,
      "open": 821.04,
      "high": 821.89,
      "low": 816.77,
      "asOf": "2026-12-13 23:08 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "collectedAt": "2026-12-14T13:08:26+09:00",
      "note": ""
    },
    {
      "id": "eurkrw",
      "group": "환율",
      "name": "원/유로 (EUR)",
      "unit": "원",
      "value": 1424.27,
      "change": -4.25,
      "changePct": -0.3,
      "open": 1428.92,
      "high": 1430.73,
      "low": 1421.54,
      "asOf": "2026-12-13 23:08 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "collectedAt": "2026-12-14T13:08:26+09:00",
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
      "low": 4.897,
      "asOf": "2026-12-13 23:07 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "collectedAt": "2026-12-14T13:08:26+09:00",
      "note": "금리는 등락률 미사용"
    },
    {
      "id": "kr3y",
      "group": "채권금리",
      "name": "한국 국고채 3년",
      "unit": "%",
      "value": 3.56,
      "change": 0.003,
      "changePct": "확인 필요",
      "open": 3.58,
      "high": 3.581,
      "low": 3.56,
      "asOf": "2026-12-14 12:53 시세 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "collectedAt": "2026-12-14T13:08:26+09:00",
      "note": "금리는 등락률 미사용"
    },
    {
      "id": "krcorp3y",
      "group": "채권금리",
      "name": "한국 회사채 3년 (AA-)",
      "unit": "%",
      "value": 4.248,
      "change": -0.065,
      "changePct": "확인 필요",
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-11 일별 금리 (한국은행)",
      "source": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "ohlcSource": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "collectedAt": "2026-12-14T13:08:26+09:00",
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
      "asOf": "2026-12-11 일별 금리 (한국은행)",
      "source": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "ohlcSource": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "collectedAt": "2026-12-14T13:08:26+09:00",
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
      "collectedAt": "2026-12-14T13:08:26+09:00",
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
      "value": 3724.3,
      "change": -19.4,
      "changePct": -0.52,
      "open": 3756.3,
      "high": 3770.5,
      "low": 3723.2,
      "asOf": "2026-12-13 22:58 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "collectedAt": "2026-12-14T13:08:26+09:00",
      "note": ""
    },
    {
      "id": "silver",
      "group": "원자재",
      "name": "은",
      "unit": "달러/oz",
      "value": 43.41,
      "change": -0.27,
      "changePct": -0.62,
      "open": 44.08,
      "high": 44.34,
      "low": 43.34,
      "asOf": "2026-12-13 22:58 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "collectedAt": "2026-12-14T13:08:26+09:00",
      "note": ""
    },
    {
      "id": "wti",
      "group": "원자재",
      "name": "WTI 유가",
      "unit": "달러/배럴",
      "value": 77.89,
      "change": 0.69,
      "changePct": 0.89,
      "open": 76.81,
      "high": 78.1,
      "low": 76.78,
      "asOf": "2026-12-13 22:58 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "collectedAt": "2026-12-14T13:08:26+09:00",
      "note": ""
    },
    {
      "id": "btc",
      "group": "암호화폐",
      "name": "비트코인",
      "unit": "달러",
      "value": 47322.5,
      "change": -603.75,
      "changePct": -1.26,
      "open": 47917.25,
      "high": 47996.5,
      "low": 47105.75,
      "asOf": "2026-12-13 23:08 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "collectedAt": "2026-12-14T13:08:26+09:00",
      "note": ""
    },
    {
      "id": "eth",
      "group": "암호화폐",
      "name": "이더리움",
      "unit": "달러",
      "value": 1471.67,
      "change": -5.58,
      "changePct": -0.38,
      "open": 1477.2,
      "high": 1487.9,
      "low": 1456.83,
      "asOf": "2026-12-13 23:08 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "collectedAt": "2026-12-14T13:08:26+09:00",
      "note": ""
    },
    {
      "id": "bnb",
      "group": "암호화폐",
      "name": "BNB",
      "unit": "달러",
      "value": 446.2,
      "change": -6.93,
      "changePct": -1.53,
      "open": 453.13,
      "high": 460,
      "low": 445.8,
      "asOf": "2026-12-14 13:08 시세 (한국 시간, 24시간 기준)",
      "source": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "ohlcSource": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "collectedAt": "2026-12-14T13:08:26+09:00",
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
      "collectedAt": "2026-12-14T13:08:26+09:00",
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
      "collectedAt": "2026-12-14T13:08:26+09:00",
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
      "collectedAt": "2026-12-14T13:08:26+09:00",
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
      "collectedAt": "2026-12-14T13:08:26+09:00",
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
      "collectedAt": "2026-12-14T13:08:26+09:00",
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
      "collectedAt": "2026-12-14T13:08:26+09:00",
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
      "collectedAt": "2026-12-14T13:08:26+09:00",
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
      "collectedAt": "2026-12-14T13:08:26+09:00",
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
      "collectedAt": "2026-12-14T13:08:26+09:00",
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
      "collectedAt": "2026-12-14T13:08:26+09:00",
      "note": "",
      "marketCap": "1.21조 달러"
    },
    {
      "id": "kr-005930",
      "group": "한국 시총 TOP 10",
      "name": "1. 삼성전자",
      "unit": "원",
      "value": 177600,
      "change": 1700,
      "changePct": 0.97,
      "open": 181500,
      "high": 182500,
      "low": 176200,
      "decimals": 0,
      "asOf": "2026-12-14 13:08 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "collectedAt": "2026-12-14T13:08:26+09:00",
      "note": "",
      "marketCap": "1,038조 2,991억원"
    },
    {
      "id": "kr-000660",
      "group": "한국 시총 TOP 10",
      "name": "2. SK하이닉스",
      "unit": "원",
      "value": 1217000,
      "change": 52000,
      "changePct": 4.46,
      "open": 1204000,
      "high": 1223000,
      "low": 1195000,
      "decimals": 0,
      "asOf": "2026-12-14 13:08 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "collectedAt": "2026-12-14T13:08:26+09:00",
      "note": "",
      "marketCap": "860조 1,745억원"
    },
    {
      "id": "kr-402340",
      "group": "한국 시총 TOP 10",
      "name": "3. SK스퀘어",
      "unit": "원",
      "value": 696000,
      "change": 16000,
      "changePct": 2.35,
      "open": 713000,
      "high": 713000,
      "low": 685000,
      "decimals": 0,
      "asOf": "2026-12-14 13:08 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "collectedAt": "2026-12-14T13:08:26+09:00",
      "note": "",
      "marketCap": "91조 8,191억원"
    },
    {
      "id": "kr-373220",
      "group": "한국 시총 TOP 10",
      "name": "4. LG에너지솔루션",
      "unit": "원",
      "value": 345500,
      "change": 15500,
      "changePct": 4.7,
      "open": 335000,
      "high": 348500,
      "low": 332500,
      "decimals": 0,
      "asOf": "2026-12-14 13:08 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "collectedAt": "2026-12-14T13:08:26+09:00",
      "note": "",
      "marketCap": "80조 8,470억원"
    },
    {
      "id": "kr-207940",
      "group": "한국 시총 TOP 10",
      "name": "5. 삼성바이오로직스",
      "unit": "원",
      "value": 1510000,
      "change": 63000,
      "changePct": 4.35,
      "open": 1448000,
      "high": 1520000,
      "low": 1431000,
      "decimals": 0,
      "asOf": "2026-12-14 13:08 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "collectedAt": "2026-12-14T13:08:26+09:00",
      "note": "",
      "marketCap": "73조 3,270억원"
    },
    {
      "id": "kr-009150",
      "group": "한국 시총 TOP 10",
      "name": "6. 삼성전기",
      "unit": "원",
      "value": 919500,
      "change": 24500,
      "changePct": 2.74,
      "open": 926000,
      "high": 935000,
      "low": 905000,
      "decimals": 0,
      "asOf": "2026-12-14 13:08 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "collectedAt": "2026-12-14T13:08:26+09:00",
      "note": "",
      "marketCap": "68조 6,809억원"
    },
    {
      "id": "kr-005380",
      "group": "한국 시총 TOP 10",
      "name": "7. 현대차",
      "unit": "원",
      "value": 272500,
      "change": 1000,
      "changePct": 0.37,
      "open": 275500,
      "high": 277000,
      "low": 268500,
      "decimals": 0,
      "asOf": "2026-12-14 13:08 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "collectedAt": "2026-12-14T13:08:26+09:00",
      "note": "",
      "marketCap": "55조 4,446억원"
    },
    {
      "id": "kr-068270",
      "group": "한국 시총 TOP 10",
      "name": "8. 셀트리온",
      "unit": "원",
      "value": 224500,
      "change": 7000,
      "changePct": 3.22,
      "open": 221500,
      "high": 225000,
      "low": 217000,
      "decimals": 0,
      "asOf": "2026-12-14 13:08 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/068270"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/068270"
      },
      "collectedAt": "2026-12-14T13:08:26+09:00",
      "note": "",
      "marketCap": "52조 1,130억원"
    },
    {
      "id": "kr-032830",
      "group": "한국 시총 TOP 10",
      "name": "9. 삼성생명",
      "unit": "원",
      "value": 256000,
      "change": -5000,
      "changePct": -1.92,
      "open": 269500,
      "high": 269500,
      "low": 255000,
      "decimals": 0,
      "asOf": "2026-12-14 13:08 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "collectedAt": "2026-12-14T13:08:26+09:00",
      "note": "",
      "marketCap": "51조 2,000억원"
    },
    {
      "id": "kr-105560",
      "group": "한국 시총 TOP 10",
      "name": "10. KB금융",
      "unit": "원",
      "value": 144200,
      "change": 800,
      "changePct": 0.56,
      "open": 146300,
      "high": 146600,
      "low": 142600,
      "decimals": 0,
      "asOf": "2026-12-14 13:08 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "collectedAt": "2026-12-14T13:08:26+09:00",
      "note": "",
      "marketCap": "51조 1,460억원"
    }
  ],
  "news": [
    {
      "title": "AI 데이터센터 '돈줄' 우려에 뉴욕증시 혼조 마감",
      "press": "네이버페이 머니스토리",
      "url": "https://news.google.com/rss/articles/CBMiWEFVX3lxTE10MER0VnJRUXFnN3VpdDR2Z0s2Q1o3a0YtV2Q1bWdwa2RzZzJ2azhsNE4zVV9lbkU3TFpyTEZsY3RoYzlBdzdocy1MUG1lTU9EejB4cWwyajQ?oc=5",
      "publishedAt": "2026-12-14",
      "collectedAt": "2026-12-14T13:08:26+09:00"
    },
    {
      "title": "[오늘의 원화] 달러-원 1,328.5원 출발…전 거래일 마감보다 0.8원 높게",
      "press": "토큰포스트",
      "url": "https://news.google.com/rss/articles/CBMiWEFVX3lxTE03NnRPbDZQaHpLMHlrUUVMWktiTmRGT05tclJSa28wWXQxWlhES1NxTUVDRHBDNlZqM0lkME5TdjVQRkVNblV4ZDUteXJkbW9oMzI2Mzk5WVnSAV5BVV95cUxOYm1hUFdkd0Y1dG9ZTzB1TVhZT19uT01KNE1XSDB3TkdvbE1nYU81WVNCZ1AzMHRoNDBpLWxsQnk1MGtwM012VDhJd1dRemlORGc4MlRCckszRXR5ZXVR?oc=5",
      "publishedAt": "2026-12-14",
      "collectedAt": "2026-12-14T13:08:26+09:00"
    },
    {
      "title": "[주간환율전망] 유럽·일본 동시 인상…마이크론 실적이 고비",
      "press": "자본시장뉴스",
      "url": "https://news.google.com/rss/articles/CBMiaEFVX3lxTE1wRVN0NlJ2N2JtblctNXNJa041eXhNTzM1SFg5VzJ4bUlSQnVpaVBod1dhc0JJTThvSmcyQzRQeXlPS21TdDJVRTJMY0tZcjc0bmxTbHZRSXk5cjR3VU9VTGpzZm5FN00t?oc=5",
      "publishedAt": "2026-12-14",
      "collectedAt": "2026-12-14T13:08:26+09:00"
    },
    {
      "title": "Why Wall Street Sees Just 1.3% Upside in Apple's Largest-Ever Product Cycle",
      "press": "BeInCrypto",
      "url": "https://news.google.com/rss/articles/CBMibkFVX3lxTE8yMGI5RU9kdUNLbEtXNE5rVDE1RTZnY1BDcVhlZGtkSFNlaUdXSzdWSnozX0hlNVFTQXYtLXBqMkNXdl9SblhmV2lwVWtNWkhDaDVkLWowMGtQTHF3NkgydU9ZTG1HRXZEQUR6N0VR?oc=5",
      "publishedAt": "2026-12-14",
      "collectedAt": "2026-12-14T13:08:26+09:00"
    },
    {
      "title": "Steve Ballmer Borrowed to Buy $46 Million of Microsoft Stock at 33 After a 27% Fall in 1989. Those Shares Would Be Worth About $60 Billion Today, and Microsoft Just Fell 21% From Its Record",
      "press": "24/7 Wall St.",
      "url": "https://news.google.com/rss/articles/CBMiywJBVV95cUxOeGtGN2lpcHhRQ0N2ZEl3MzYzbXNsQnJRLVJrRVRtQ1hoUmJZYzVNVEdLSUxMY3VCNjhvWWhvUTYwa29XQXJuWWxnZ0ZSN3dLWUNFMTFTaGFjZXpsTV80UGUwUk5WOHdIQS15ZjA5QVRmSUtoSDF0NVhMUkZ1NmZMQklTenhMbUVYVDRKdHpWckR5SER0MXVWSy02TEdiTVJXOFNoVGNCUFE4WlpGcUJuSk43SVl2QkRzaldyQ3RTUEF1MXNkcVVhSi1BOUhTOHhKNUtCd0FmcE1yNGtESnlrWHY5NXd5RlNfN0hqUlNaWHgxZ2xTSHMtcUkySWhoTFNqS0YtVDZwYmFIVmhkSk01aE1xZUNLWHFHb2pYbHZqSGVaLTQ3RGhiVE1GQ2VuUGYwaUp0Q1M4NmJpLUV1anRUYjUyTHZBWmxrN2dN?oc=5",
      "publishedAt": "2026-12-14",
      "collectedAt": "2026-12-14T13:08:26+09:00"
    },
    {
      "title": "Stock Market at Close, December 11, 2026: Nasdaq Rebounds 1.1% but Wall Street Ends a Rough Week",
      "press": "Eurasia Business News",
      "url": "https://news.google.com/rss/articles/CBMi0gFBVV95cUxNeThLcER3R2pnTjZvejBHQVE2S1czTEdlRDNqcXlIN21pVmFZU0wyYURhV2pzZWw1VDYtMDZNdEhGU1VyTEVwRmNOVDg0eXhlS2J1b2pfc1pUbndLdmNLZlpjNjF2b1NqOXJ2MFRsajJNdUw0SzlaaHgxdVRMRU51RVZSWTJsSmRVeFI4MDFER2h4eFg3eXZEWFh2VXhGanQwcmpJRmswRG1lbG9mQ2RJblNmTWRPQW5OY2V4UmVGWGJJcGNLYXFWNlppcTRZZlViUEE?oc=5",
      "publishedAt": "2026-12-12",
      "collectedAt": "2026-12-14T13:08:26+09:00"
    }
  ]
};
