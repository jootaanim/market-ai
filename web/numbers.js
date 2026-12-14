// 시황 현황판 숫자 파일 (GitHub Actions가 5분마다 자동 생성)
// - 시세: CNBC 시세 데이터(지연 시세일 수 있음), 뉴스: Google 뉴스 RSS
// - 가져오지 못한 지표는 이전 값을 그대로 두며, 그 값의 asOf·collectedAt이 함께 남는다.
window.MARKET_DATA = {
  "generatedAt": "2026-12-15T06:30:48+09:00",
  "metrics": [
    {
      "id": "kospi",
      "group": "주식",
      "name": "코스피",
      "unit": "pt",
      "value": 5131.24,
      "change": "확인 필요",
      "changePct": "확인 필요",
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-14 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "collectedAt": "2026-12-15T06:30:48+09:00",
      "note": ""
    },
    {
      "id": "kosdaq",
      "group": "주식",
      "name": "코스닥",
      "unit": "pt",
      "value": 734.17,
      "change": "확인 필요",
      "changePct": "확인 필요",
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-14 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "collectedAt": "2026-12-15T06:30:48+09:00",
      "note": ""
    },
    {
      "id": "sp500",
      "group": "주식",
      "name": "S&P 500",
      "unit": "pt",
      "value": 6984.58,
      "change": -81.59,
      "changePct": -1.15,
      "open": 7081.46,
      "high": 7126.6,
      "low": 6983.69,
      "asOf": "2026-12-14 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "collectedAt": "2026-12-15T06:30:48+09:00",
      "note": ""
    },
    {
      "id": "nasdaq",
      "group": "주식",
      "name": "나스닥 종합",
      "unit": "pt",
      "value": 23308.75,
      "change": -279.21,
      "changePct": -1.18,
      "open": 23623.2,
      "high": 23914.22,
      "low": 23305.5,
      "asOf": "2026-12-14 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "collectedAt": "2026-12-15T06:30:48+09:00",
      "note": ""
    },
    {
      "id": "dow",
      "group": "주식",
      "name": "다우 존스",
      "unit": "pt",
      "value": 48499.55,
      "change": -494.33,
      "changePct": -1.01,
      "open": 49018.96,
      "high": 49144.18,
      "low": 48495.06,
      "asOf": "2026-12-14 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "collectedAt": "2026-12-15T06:30:48+09:00",
      "note": ""
    },
    {
      "id": "ndx",
      "group": "주식",
      "name": "나스닥 100",
      "unit": "pt",
      "value": 25951.63,
      "change": -361.22,
      "changePct": -1.37,
      "open": 26348.99,
      "high": 26700.72,
      "low": 25947.61,
      "asOf": "2026-12-14 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "collectedAt": "2026-12-15T06:30:48+09:00",
      "note": ""
    },
    {
      "id": "usdkrw",
      "group": "환율",
      "name": "원/달러 (USD)",
      "unit": "원",
      "value": 1324.77,
      "change": -0.14,
      "changePct": -0.01,
      "open": 1325.22,
      "high": 1328.27,
      "low": 1318.5,
      "asOf": "2026-12-14 16:30 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "collectedAt": "2026-12-15T06:30:48+09:00",
      "note": ""
    },
    {
      "id": "jpykrw",
      "group": "환율",
      "name": "원/엔 (100엔)",
      "unit": "원",
      "value": 818.77,
      "change": -2.32,
      "changePct": -0.28,
      "open": 821.04,
      "high": 821.89,
      "low": 816.77,
      "asOf": "2026-12-14 16:30 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "collectedAt": "2026-12-15T06:30:48+09:00",
      "note": ""
    },
    {
      "id": "eurkrw",
      "group": "환율",
      "name": "원/유로 (EUR)",
      "unit": "원",
      "value": 1422.94,
      "change": -5.58,
      "changePct": -0.39,
      "open": 1428.92,
      "high": 1430.73,
      "low": 1421.29,
      "asOf": "2026-12-14 16:30 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "collectedAt": "2026-12-15T06:30:48+09:00",
      "note": ""
    },
    {
      "id": "us10y",
      "group": "채권금리",
      "name": "미국 국채 10년",
      "unit": "%",
      "value": 4.847,
      "change": -0.036,
      "changePct": "확인 필요",
      "open": 4.899,
      "high": 4.919,
      "low": 4.843,
      "asOf": "2026-12-14 16:30 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "collectedAt": "2026-12-15T06:30:48+09:00",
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
      "collectedAt": "2026-12-15T06:30:48+09:00",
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
      "collectedAt": "2026-12-15T06:30:48+09:00",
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
      "collectedAt": "2026-12-15T06:30:48+09:00",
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
      "collectedAt": "2026-12-15T06:30:48+09:00",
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
      "value": 3684.9,
      "change": -58.8,
      "changePct": -1.57,
      "open": 3756.3,
      "high": 3770.5,
      "low": 3675.8,
      "asOf": "2026-12-14 16:20 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "collectedAt": "2026-12-15T06:30:48+09:00",
      "note": ""
    },
    {
      "id": "silver",
      "group": "원자재",
      "name": "은",
      "unit": "달러/oz",
      "value": 41.98,
      "change": -1.71,
      "changePct": -3.91,
      "open": 44.08,
      "high": 44.34,
      "low": 41.8,
      "asOf": "2026-12-14 16:20 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "collectedAt": "2026-12-15T06:30:48+09:00",
      "note": ""
    },
    {
      "id": "wti",
      "group": "원자재",
      "name": "WTI 유가",
      "unit": "달러/배럴",
      "value": 77.56,
      "change": 0.36,
      "changePct": 0.47,
      "open": 76.81,
      "high": 78.47,
      "low": 76.78,
      "asOf": "2026-12-14 16:20 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "collectedAt": "2026-12-15T06:30:48+09:00",
      "note": ""
    },
    {
      "id": "btc",
      "group": "암호화폐",
      "name": "비트코인",
      "unit": "달러",
      "value": 46405.5,
      "change": -1520.75,
      "changePct": -3.17,
      "open": 47917.25,
      "high": 47996.5,
      "low": 46137.4,
      "asOf": "2026-12-14 16:30 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "collectedAt": "2026-12-15T06:30:48+09:00",
      "note": ""
    },
    {
      "id": "eth",
      "group": "암호화폐",
      "name": "이더리움",
      "unit": "달러",
      "value": 1424.58,
      "change": -52.67,
      "changePct": -3.57,
      "open": 1477.2,
      "high": 1488.9,
      "low": 1413.63,
      "asOf": "2026-12-14 16:30 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "collectedAt": "2026-12-15T06:30:48+09:00",
      "note": ""
    },
    {
      "id": "bnb",
      "group": "암호화폐",
      "name": "BNB",
      "unit": "달러",
      "value": 440.46,
      "change": -10.09,
      "changePct": -2.24,
      "open": 450.55,
      "high": 452.31,
      "low": 436.39,
      "asOf": "2026-12-15 06:30 시세 (한국 시간, 24시간 기준)",
      "source": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "ohlcSource": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "collectedAt": "2026-12-15T06:30:48+09:00",
      "note": "USDT 기준 시세"
    },
    {
      "id": "us-aapl",
      "group": "미국 시총 TOP 10",
      "name": "1. 애플 · AAPL",
      "unit": "달러",
      "value": 332.67,
      "change": -5.98,
      "changePct": -1.77,
      "open": 339.73,
      "high": 340.46,
      "low": 331.28,
      "asOf": "2026-12-14 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "collectedAt": "2026-12-15T06:30:48+09:00",
      "note": "",
      "marketCap": "4.83조 달러"
    },
    {
      "id": "us-googl",
      "group": "미국 시총 TOP 10",
      "name": "2. 알파벳 · GOOGL",
      "unit": "달러",
      "value": 266.59,
      "change": -2.26,
      "changePct": -0.84,
      "open": 270,
      "high": 275.28,
      "low": 266.57,
      "asOf": "2026-12-14 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "collectedAt": "2026-12-15T06:30:48+09:00",
      "note": "",
      "marketCap": "3.20조 달러"
    },
    {
      "id": "us-msft",
      "group": "미국 시총 TOP 10",
      "name": "3. 마이크로소프트 · MSFT",
      "unit": "달러",
      "value": 428.19,
      "change": -11.72,
      "changePct": -2.66,
      "open": 441,
      "high": 443.05,
      "low": 427.95,
      "asOf": "2026-12-14 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "collectedAt": "2026-12-15T06:30:48+09:00",
      "note": "",
      "marketCap": "3.18조 달러"
    },
    {
      "id": "us-nvda",
      "group": "미국 시총 TOP 10",
      "name": "4. 엔비디아 · NVDA",
      "unit": "달러",
      "value": 123.62,
      "change": -3.91,
      "changePct": -3.07,
      "open": 127.31,
      "high": 129.67,
      "low": 123.54,
      "asOf": "2026-12-14 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "collectedAt": "2026-12-15T06:30:48+09:00",
      "note": "",
      "marketCap": "2.97조 달러"
    },
    {
      "id": "us-amzn",
      "group": "미국 시총 TOP 10",
      "name": "5. 아마존 · AMZN",
      "unit": "달러",
      "value": 253.28,
      "change": 0.89,
      "changePct": 0.35,
      "open": 253.02,
      "high": 256.49,
      "low": 250.69,
      "asOf": "2026-12-14 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "collectedAt": "2026-12-15T06:30:48+09:00",
      "note": "",
      "marketCap": "2.74조 달러"
    },
    {
      "id": "us-meta",
      "group": "미국 시총 TOP 10",
      "name": "6. 메타 · META",
      "unit": "달러",
      "value": 659.14,
      "change": -27.68,
      "changePct": -4.03,
      "open": 687.56,
      "high": 692.65,
      "low": 657.19,
      "asOf": "2026-12-14 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "collectedAt": "2026-12-15T06:30:48+09:00",
      "note": "",
      "marketCap": "1.71조 달러"
    },
    {
      "id": "us-avgo",
      "group": "미국 시총 TOP 10",
      "name": "7. 브로드컴 · AVGO",
      "unit": "달러",
      "value": 348.12,
      "change": -2.68,
      "changePct": -0.76,
      "open": 353.02,
      "high": 366.17,
      "low": 348.07,
      "asOf": "2026-12-14 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "collectedAt": "2026-12-15T06:30:48+09:00",
      "note": "",
      "marketCap": "1.66조 달러"
    },
    {
      "id": "us-tsla",
      "group": "미국 시총 TOP 10",
      "name": "8. 테슬라 · TSLA",
      "unit": "달러",
      "value": 362.57,
      "change": 13.4,
      "changePct": 3.84,
      "open": 357.1,
      "high": 370.58,
      "low": 349.03,
      "asOf": "2026-12-14 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "collectedAt": "2026-12-15T06:30:48+09:00",
      "note": "",
      "marketCap": "1.43조 달러"
    },
    {
      "id": "us-lly",
      "group": "미국 시총 TOP 10",
      "name": "9. 일라이 릴리 · LLY",
      "unit": "달러",
      "value": 1363.35,
      "change": -11.51,
      "changePct": -0.84,
      "open": 1368.95,
      "high": 1377.65,
      "low": 1356.54,
      "asOf": "2026-12-14 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "collectedAt": "2026-12-15T06:30:48+09:00",
      "note": "",
      "marketCap": "1.28조 달러"
    },
    {
      "id": "us-brkb",
      "group": "미국 시총 TOP 10",
      "name": "10. 버크셔 해서웨이 · BRK.B",
      "unit": "달러",
      "value": 561.38,
      "change": 0.66,
      "changePct": 0.12,
      "open": 563,
      "high": 564.29,
      "low": 560.5,
      "asOf": "2026-12-14 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "collectedAt": "2026-12-15T06:30:48+09:00",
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
      "collectedAt": "2026-12-15T06:30:48+09:00",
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
      "collectedAt": "2026-12-15T06:30:48+09:00",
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
      "collectedAt": "2026-12-15T06:30:48+09:00",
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
      "collectedAt": "2026-12-15T06:30:48+09:00",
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
      "collectedAt": "2026-12-15T06:30:48+09:00",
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
      "collectedAt": "2026-12-15T06:30:48+09:00",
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
      "collectedAt": "2026-12-15T06:30:48+09:00",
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
      "collectedAt": "2026-12-15T06:30:48+09:00",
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
      "collectedAt": "2026-12-15T06:30:48+09:00",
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
      "collectedAt": "2026-12-15T06:30:48+09:00",
      "note": "",
      "marketCap": "51조 1,814억원"
    }
  ],
  "news": [
    {
      "title": "뉴욕증시, AI 투자·추가 긴축 우려에 하락 마감…나스닥 1.18%↓",
      "press": "블루밍비트",
      "url": "https://news.google.com/rss/articles/CBMiUEFVX3lxTE5Ha3JDbFREREVhUzFBaDV5TTQ4V2tfdEYwdUYxZVdCN1FtOTFMUTRBbHpjSzdzNEh6bVI5aTVBSHZqRUJ2QTR0U1oyQWNQS3df?oc=5",
      "publishedAt": "2026-12-15",
      "collectedAt": "2026-12-15T06:26:46+09:00"
    },
    {
      "title": "뉴욕증시, 하락 마감… 76년 만에 첫 ‘연말 4개월 연속 하락’ 위기",
      "press": "Chosunbiz",
      "url": "https://news.google.com/rss/articles/CBMingFBVV95cUxOQXNhU3pRT051aHpqWUdQaVRRVFl0NnBjSE11UU1WWFRnWHJMeEU1VmhZa29lVkFlQWwwX2gxSUlwQm50bFpIV1NvZkpWQzFzcXVwN0N6eHBMWURjeHBPZFhZTnhndFhoUnQ5ajZISndCMUx3V1V6NmU0ZWs3eFoyRDRKYjBmUTBac2ZGVmJETVFMUFBDaXJ0YXdwUUVzd9IBsgFBVV95cUxQaVRaVEhFOHpzUk54dEN2ai05MGVkUW9NR21QMmY1VldQeVYybk5KcDNJcFJWeFZpSkZLR09HeExOYkZrQVhwN2pnOS1BazhlN2hYREU5b09URlhPWWl5cFA4aGthQzRSd1ZybzNRdnVBbXlIb2I2Nl9tWXBNcS1MZU9nVzIzVVJTT3gtYlZKTXBIbU96Y3hrSzc4UmdVTjdOSVhWZW5IS0hRRklEUVAtQjln?oc=5",
      "publishedAt": "2026-12-15",
      "collectedAt": "2026-12-15T06:26:46+09:00"
    },
    {
      "title": "[서울데이터랩] 미 증시 일제히 하락 마감…반도체 급락에 나스닥 1%대 밀려",
      "press": "서울신문",
      "url": "https://news.google.com/rss/articles/CBMib0FVX3lxTE9MWEdXR1VWMGZ4c2JVZ2QwakhqLTlUaWoxUnczWVc4T2NZMF9ndVRrNU9lX1hxQzM3cFNjRWhBTU15WjRidjJFSFdRU0Q4MmNlMDY4dzJ3TkFHbEh1ZDBqSjhmei1KdTdzdDRpNTktaw?oc=5",
      "publishedAt": "2026-12-15",
      "collectedAt": "2026-12-15T06:26:46+09:00"
    },
    {
      "title": "[뉴욕증시 마감] 3대 지수 하락…사이버 우려에 상승분 반납",
      "press": "블록미디어",
      "url": "https://news.google.com/rss/articles/CBMiWEFVX3lxTE9ETkQtRk5GNlBvM2pQTFd6TjRYdmRBLUtnTDRZd0lBaG5xRWpQZ0ROanZ4NTI0aHpfenU2X0M5Q2dMd2RoQXM0VHc2em9fancxa3pZY21lUHQ?oc=5",
      "publishedAt": "2026-12-15",
      "collectedAt": "2026-12-15T06:26:46+09:00"
    },
    {
      "title": "[속보]뉴욕증시, 기술주 부진에 일제히 하락 마감",
      "press": "아시아경제",
      "url": "https://news.google.com/rss/articles/CBMiYEFVX3lxTE9TVjFXSVpLVHpTdzFHUUFvU2NlN3E5R3FNOGJGZWlUeWRHVERFWl9TM2lKWEZ2Q1FDcWxjSTd5M0FJVGNOZzNqdWFxNTQzZGdkM1hQXzVvTXVhTHFHR3U0dQ?oc=5",
      "publishedAt": "2026-12-15",
      "collectedAt": "2026-12-15T06:26:46+09:00"
    },
    {
      "title": "[속보]뉴욕증시, 은행주·기술주 약세에 하락 마감…나스닥 1.2%↓",
      "press": "뉴시스",
      "url": "https://news.google.com/rss/articles/CBMiYEFVX3lxTE9oR1R0cE1SY0RRZDNuVU92X01XWnVqNGVqTDZyMzRpLUJRTlg2eUxNdHlucU9GTUJ2VnVBSVdVU25LcmkyVXJOZ1RTcEhtSW1PdXdjLWR2RURLaHVIb1ZvONIBeEFVX3lxTE1QR1VYMVJWT3E2cXRlcG1MZmU4dzhZMXdYVXI2TThYb2ZuS0ZTbk95R3dvcWlYVk5CRXNnR0htZmd1X2hONDNySzhELWZQcHJ5d0g5eWxzUm93YXBZdlUzbkFvZjNJSjk4eE4zdUZXc1N3Zzg3YjFpaA?oc=5",
      "publishedAt": "2026-12-15",
      "collectedAt": "2026-12-15T06:26:46+09:00"
    },
    {
      "title": "[마감시황] 코스피, 급락 하루 만에 1.32% 반등…외국인 7거래일 연속 순매도",
      "press": "폴리뉴스 Polinews",
      "url": "https://news.google.com/rss/articles/CBMibkFVX3lxTE5fbGhvd0xPb3hiWWp5ZElKWUR5N2wxbFlQdGZlckJrUGNfMUxfNWFPLVpqdmUtTDFOMkp5Z2VhUDMyT291NC1MbjAtZ3diLS1ONUFlLVQ5Q3NMVnlVRjRWZnhqV0xpTFlENWl1YTVn?oc=5",
      "publishedAt": "2026-12-14",
      "collectedAt": "2026-12-15T06:26:46+09:00"
    },
    {
      "title": "'美 기술주 반등·달러 매도' 원·달러 환율, 1322.3원 마감...5.4원↓",
      "press": "베타뉴스",
      "url": "https://news.google.com/rss/articles/CBMiZEFVX3lxTE9nU1l2TEF1X3FsblNRUFBJVU41ZllTel94NWRmOGxVSnFiZGN0ZmdTWEtqWHdScjlxY1RtMmRadWx2WjVLUWR6eDBta2pqd2ZBTTVCYUo5UmpudGU0YTZiYTUxRXc?oc=5",
      "publishedAt": "2026-12-14",
      "collectedAt": "2026-12-15T06:26:46+09:00"
    },
    {
      "title": "[외환-마감] 리스크온·네고 무게에 1,320원 초반대로…5.40원↓ |",
      "press": "연합인포맥스",
      "url": "https://news.google.com/rss/articles/CBMidEFVX3lxTFBkQy1oTmlmQk5teHZtNGlONmJuRm9ZN2dVT285MlpiRmV4dXkwQzdlcTdZTXBEdTB4SzlXQUVhLU9rTldEU21ES2JFd1RnZy1uTl9mQ0Q0U0VhZjJHZ0ZiNC1aTUs2N1p4WmliYW93b0hEUmdt?oc=5",
      "publishedAt": "2026-12-14",
      "collectedAt": "2026-12-15T06:26:46+09:00"
    },
    {
      "title": "[마감시황] 코스피,저가 매수세에 1.32% 반등...코스닥 3.71% 상승",
      "press": "한양경제",
      "url": "https://news.google.com/rss/articles/CBMickFVX3lxTFBuOEVxREtxWG1HeHlYZHppVnlRR3lYTXJUdWVfR0s3SmVhZHNINzI5a2R2NjFFcmJ0bVRqOEZoU2tnNU8xUlNPckdDeGRzLVhoeTNMWUU3X0hXMUVvc2M3YTdyTjFxTkI5WnI2SlpmRUZEZw?oc=5",
      "publishedAt": "2026-12-14",
      "collectedAt": "2026-12-15T06:26:46+09:00"
    },
    {
      "title": "[마감시황] 항공주 급등에 코스피 반등…외국인은 팔았다",
      "press": "자본시장뉴스",
      "url": "https://news.google.com/rss/articles/CBMiaEFVX3lxTFBZTHVKam4wWTFyelZvUGVVXzdhaXhxbTBpaldEQ3FhVWh2VkF0UVI5Sy05SEhIWWJxY3E1TkVlLUNRVTJFME1XSEtnQm5aTjhYM0R1MkctN1Joa1czc0RkNkQxdUtQRXpZ?oc=5",
      "publishedAt": "2026-12-14",
      "collectedAt": "2026-12-15T06:26:46+09:00"
    },
    {
      "title": "코스피, 외국인 매도세에 강보합 마감… 환율, 달러 매도에 하락세",
      "press": "천지일보",
      "url": "https://news.google.com/rss/articles/CBMiakFVX3lxTE85aE83aGtibmpqUmxINS13aG9aODZxMGF1aERyTWxXeXljbVRJUVNoVEJ5NlFNSWl4dDMwWS1YZXExQzdMMWdwcmtELWVEVmdXclZCMV9ReTJWOXExOXRuSWoyQ2JwbzQtdXc?oc=5",
      "publishedAt": "2026-12-14",
      "collectedAt": "2026-12-15T06:26:46+09:00"
    },
    {
      "title": "Wall Street Falls as AI Concerns Pressure Global Markets",
      "press": "Eurasia Business News",
      "url": "https://news.google.com/rss/articles/CBMi2gFBVV95cUxNZUV6blNnM1lzenVvN1V4M01QNFk3Q09vMzNTOFpSLWtQcnRkd1lQbUJBaHczWDUyR3BoRllIVDhXaDY0cV9JeGJkTktteVhQOXNrU1dDY0xfbXk2WnFZQXhIVG1GTGtaQjZTNG1QYV9Nb2JGZ3I1MTFfWXVEcUVYOE40MFg0ak5yX0dDbG1aZkxaSXVYREZtTW1LWkU3VEhoekVtM0o0c1ZsTjRja1owcDdya1NDVDhJOWZUdXRDbmJBZnd3cDd6VjUxRm5SOHhtUnR4TFFGcXVIQQ?oc=5",
      "publishedAt": "2026-12-15",
      "collectedAt": "2026-12-15T06:26:46+09:00"
    },
    {
      "title": "Steve Ballmer Borrowed to Buy $46 Million of Microsoft Stock at 33 After a 27% Fall in 1989. Those Shares Would Be Worth About $60 Billion Today, and Microsoft Just Fell 21% From Its Record",
      "press": "24/7 Wall St.",
      "url": "https://news.google.com/rss/articles/CBMiywJBVV95cUxOeGtGN2lpcHhRQ0N2ZEl3MzYzbXNsQnJRLVJrRVRtQ1hoUmJZYzVNVEdLSUxMY3VCNjhvWWhvUTYwa29XQXJuWWxnZ0ZSN3dLWUNFMTFTaGFjZXpsTV80UGUwUk5WOHdIQS15ZjA5QVRmSUtoSDF0NVhMUkZ1NmZMQklTenhMbUVYVDRKdHpWckR5SER0MXVWSy02TEdiTVJXOFNoVGNCUFE4WlpGcUJuSk43SVl2QkRzaldyQ3RTUEF1MXNkcVVhSi1BOUhTOHhKNUtCd0FmcE1yNGtESnlrWHY5NXd5RlNfN0hqUlNaWHgxZ2xTSHMtcUkySWhoTFNqS0YtVDZwYmFIVmhkSk01aE1xZUNLWHFHb2pYbHZqSGVaLTQ3RGhiVE1GQ2VuUGYwaUp0Q1M4NmJpLUV1anRUYjUyTHZBWmxrN2dN?oc=5",
      "publishedAt": "2026-12-14",
      "collectedAt": "2026-12-15T06:26:46+09:00"
    }
  ]
};
