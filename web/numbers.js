// 시황 현황판 숫자 파일 (GitHub Actions가 5분마다 자동 생성)
// - 시세: CNBC 시세 데이터(지연 시세일 수 있음), 뉴스: Google 뉴스 RSS
// - 가져오지 못한 지표는 이전 값을 그대로 두며, 그 값의 asOf·collectedAt이 함께 남는다.
window.MARKET_DATA = {
  "generatedAt": "2026-12-18T00:18:33+09:00",
  "metrics": [
    {
      "id": "kospi",
      "group": "주식",
      "name": "코스피",
      "unit": "pt",
      "value": 5153.66,
      "change": 113.97,
      "changePct": 2.26,
      "open": 5192.3,
      "high": 5192.3,
      "low": 5103.24,
      "asOf": "2026-12-17 종가 (한국 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "collectedAt": "2026-12-18T00:18:33+09:00",
      "note": ""
    },
    {
      "id": "kosdaq",
      "group": "주식",
      "name": "코스닥",
      "unit": "pt",
      "value": 743.46,
      "change": 10.94,
      "changePct": 1.49,
      "open": 741.91,
      "high": 745.21,
      "low": 735.24,
      "asOf": "2026-12-17 종가 (한국 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "collectedAt": "2026-12-18T00:18:33+09:00",
      "note": ""
    },
    {
      "id": "sp500",
      "group": "주식",
      "name": "S&P 500",
      "unit": "pt",
      "value": 7131.47,
      "change": 157.39,
      "changePct": 2.26,
      "open": 7055.47,
      "high": 7137.6,
      "low": 7055.47,
      "asOf": "2026-12-17 10:18 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "collectedAt": "2026-12-18T00:18:33+09:00",
      "note": ""
    },
    {
      "id": "nasdaq",
      "group": "주식",
      "name": "나스닥 종합",
      "unit": "pt",
      "value": 24144.47,
      "change": 695.97,
      "changePct": 2.97,
      "open": 23881.12,
      "high": 24176.06,
      "low": 23860.51,
      "asOf": "2026-12-17 10:18 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "collectedAt": "2026-12-18T00:18:33+09:00",
      "note": ""
    },
    {
      "id": "dow",
      "group": "주식",
      "name": "다우 존스",
      "unit": "pt",
      "value": 48544.87,
      "change": 628.45,
      "changePct": 1.31,
      "open": 48230.27,
      "high": 48583.99,
      "low": 48154.67,
      "asOf": "2026-12-17 10:18 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "collectedAt": "2026-12-18T00:18:33+09:00",
      "note": ""
    },
    {
      "id": "ndx",
      "group": "주식",
      "name": "나스닥 100",
      "unit": "pt",
      "value": 27084.05,
      "change": 831.37,
      "changePct": 3.17,
      "open": 26744.61,
      "high": 27105.03,
      "low": 26715.66,
      "asOf": "2026-12-17 10:18 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "collectedAt": "2026-12-18T00:18:33+09:00",
      "note": ""
    },
    {
      "id": "usdkrw",
      "group": "환율",
      "name": "원/달러 (USD)",
      "unit": "원",
      "value": 1345.49,
      "change": -9.2,
      "changePct": -0.68,
      "open": 1355.12,
      "high": 1356.1,
      "low": 1344.4,
      "asOf": "2026-12-17 10:18 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "collectedAt": "2026-12-18T00:18:33+09:00",
      "note": ""
    },
    {
      "id": "jpykrw",
      "group": "환율",
      "name": "원/엔 (100엔)",
      "unit": "원",
      "value": 832.66,
      "change": -2.38,
      "changePct": -0.28,
      "open": 835.31,
      "high": 836.48,
      "low": 829.56,
      "asOf": "2026-12-17 10:18 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "collectedAt": "2026-12-18T00:18:33+09:00",
      "note": ""
    },
    {
      "id": "eurkrw",
      "group": "환율",
      "name": "원/유로 (EUR)",
      "unit": "원",
      "value": 1439.81,
      "change": -5.1,
      "changePct": -0.35,
      "open": 1444.78,
      "high": 1446.69,
      "low": 1436.04,
      "asOf": "2026-12-17 10:18 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "collectedAt": "2026-12-18T00:18:33+09:00",
      "note": ""
    },
    {
      "id": "us10y",
      "group": "채권금리",
      "name": "미국 국채 10년",
      "unit": "%",
      "value": 4.973,
      "change": 0.078,
      "changePct": "확인 필요",
      "open": 4.911,
      "high": 4.983,
      "low": 4.903,
      "asOf": "2026-12-17 10:17 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "collectedAt": "2026-12-18T00:18:33+09:00",
      "note": "금리는 등락률 미사용"
    },
    {
      "id": "kr3y",
      "group": "채권금리",
      "name": "한국 국고채 3년",
      "unit": "%",
      "value": 3.503,
      "change": 0.025,
      "changePct": "확인 필요",
      "open": 3.49,
      "high": 3.517,
      "low": 3.46,
      "asOf": "2026-12-17 16:17 시세 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "collectedAt": "2026-12-18T00:18:33+09:00",
      "note": "금리는 등락률 미사용"
    },
    {
      "id": "krcorp3y",
      "group": "채권금리",
      "name": "한국 회사채 3년 (AA-)",
      "unit": "%",
      "value": 4.199,
      "change": 0.028,
      "changePct": "확인 필요",
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-17 일별 금리 (한국은행)",
      "source": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "ohlcSource": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "collectedAt": "2026-12-18T00:18:33+09:00",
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
      "asOf": "2026-12-15 일별 금리 (한국은행)",
      "source": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "ohlcSource": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "collectedAt": "2026-12-18T00:18:33+09:00",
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
      "collectedAt": "2026-12-18T00:18:33+09:00",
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
      "value": 3682.5,
      "change": 43.7,
      "changePct": 1.2,
      "open": 3675.7,
      "high": 3718.2,
      "low": 3671,
      "asOf": "2026-12-17 10:08 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "collectedAt": "2026-12-18T00:18:33+09:00",
      "note": ""
    },
    {
      "id": "silver",
      "group": "원자재",
      "name": "은",
      "unit": "달러/oz",
      "value": 43.41,
      "change": 1.65,
      "changePct": 3.94,
      "open": 42.55,
      "high": 44.03,
      "low": 42.48,
      "asOf": "2026-12-17 10:08 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "collectedAt": "2026-12-18T00:18:33+09:00",
      "note": ""
    },
    {
      "id": "wti",
      "group": "원자재",
      "name": "WTI 유가",
      "unit": "달러/배럴",
      "value": 80.98,
      "change": 2.64,
      "changePct": 3.37,
      "open": 78.69,
      "high": 81.47,
      "low": 78.59,
      "asOf": "2026-12-17 10:08 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "collectedAt": "2026-12-18T00:18:33+09:00",
      "note": ""
    },
    {
      "id": "btc",
      "group": "암호화폐",
      "name": "비트코인",
      "unit": "달러",
      "value": 45568.85,
      "change": 1795.85,
      "changePct": 4.1,
      "open": 43759.38,
      "high": 46194.5,
      "low": 43684.1,
      "asOf": "2026-12-17 10:18 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "collectedAt": "2026-12-18T00:18:33+09:00",
      "note": ""
    },
    {
      "id": "eth",
      "group": "암호화폐",
      "name": "이더리움",
      "unit": "달러",
      "value": 1467.79,
      "change": 114.89,
      "changePct": 8.49,
      "open": 1351.6,
      "high": 1490.42,
      "low": 1345.85,
      "asOf": "2026-12-17 10:18 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "collectedAt": "2026-12-18T00:18:33+09:00",
      "note": ""
    },
    {
      "id": "bnb",
      "group": "암호화폐",
      "name": "BNB",
      "unit": "달러",
      "value": 440.4,
      "change": 18.88,
      "changePct": 4.48,
      "open": 421.52,
      "high": 445,
      "low": 416.11,
      "asOf": "2026-12-18 00:18 시세 (한국 시간, 24시간 기준)",
      "source": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "ohlcSource": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "collectedAt": "2026-12-18T00:18:33+09:00",
      "note": "USDT 기준 시세"
    },
    {
      "id": "us-aapl",
      "group": "미국 시총 TOP 10",
      "name": "1. 애플 · AAPL",
      "unit": "달러",
      "value": 326.58,
      "change": "확인 필요",
      "changePct": "확인 필요",
      "open": 326.05,
      "high": 327.72,
      "low": 324.96,
      "asOf": "2026-12-17 10:18 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "collectedAt": "2026-12-18T00:18:33+09:00",
      "note": "",
      "marketCap": "4.75조 달러"
    },
    {
      "id": "us-googl",
      "group": "미국 시총 TOP 10",
      "name": "2. 알파벳 · GOOGL",
      "unit": "달러",
      "value": 276.21,
      "change": 10.21,
      "changePct": 3.84,
      "open": 271.09,
      "high": 277.2,
      "low": 270.91,
      "asOf": "2026-12-17 10:18 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "collectedAt": "2026-12-18T00:18:33+09:00",
      "note": "",
      "marketCap": "3.31조 달러"
    },
    {
      "id": "us-msft",
      "group": "미국 시총 TOP 10",
      "name": "3. 마이크로소프트 · MSFT",
      "unit": "달러",
      "value": 435.63,
      "change": 13.33,
      "changePct": 3.16,
      "open": 431.29,
      "high": 437.02,
      "low": 430.91,
      "asOf": "2026-12-17 10:18 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "collectedAt": "2026-12-18T00:18:33+09:00",
      "note": "",
      "marketCap": "3.23조 달러"
    },
    {
      "id": "us-nvda",
      "group": "미국 시총 TOP 10",
      "name": "4. 엔비디아 · NVDA",
      "unit": "달러",
      "value": 133.26,
      "change": 9.97,
      "changePct": 8.09,
      "open": 130.41,
      "high": 135.08,
      "low": 130.35,
      "asOf": "2026-12-17 10:18 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "collectedAt": "2026-12-18T00:18:33+09:00",
      "note": "",
      "marketCap": "3.20조 달러"
    },
    {
      "id": "us-amzn",
      "group": "미국 시총 TOP 10",
      "name": "5. 아마존 · AMZN",
      "unit": "달러",
      "value": 258.47,
      "change": 8.18,
      "changePct": 3.27,
      "open": 254.8,
      "high": 259.56,
      "low": 253.87,
      "asOf": "2026-12-17 10:18 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "collectedAt": "2026-12-18T00:18:33+09:00",
      "note": "",
      "marketCap": "2.79조 달러"
    },
    {
      "id": "us-meta",
      "group": "미국 시총 TOP 10",
      "name": "6. 메타 · META",
      "unit": "달러",
      "value": 701.96,
      "change": 24.05,
      "changePct": 3.55,
      "open": 692.03,
      "high": 712.45,
      "low": 687.5,
      "asOf": "2026-12-17 10:18 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "collectedAt": "2026-12-18T00:18:33+09:00",
      "note": "",
      "marketCap": "1.82조 달러"
    },
    {
      "id": "us-avgo",
      "group": "미국 시총 TOP 10",
      "name": "7. 브로드컴 · AVGO",
      "unit": "달러",
      "value": 381.65,
      "change": 20.97,
      "changePct": 5.81,
      "open": 369.91,
      "high": 383.12,
      "low": 368,
      "asOf": "2026-12-17 10:18 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "collectedAt": "2026-12-18T00:18:33+09:00",
      "note": "",
      "marketCap": "1.82조 달러"
    },
    {
      "id": "us-tsla",
      "group": "미국 시총 TOP 10",
      "name": "8. 테슬라 · TSLA",
      "unit": "달러",
      "value": 378.51,
      "change": 14.95,
      "changePct": 4.11,
      "open": 373.05,
      "high": 381.13,
      "low": 371.08,
      "asOf": "2026-12-17 10:18 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "collectedAt": "2026-12-18T00:18:33+09:00",
      "note": "",
      "marketCap": "1.50조 달러"
    },
    {
      "id": "us-lly",
      "group": "미국 시총 TOP 10",
      "name": "9. 일라이 릴리 · LLY",
      "unit": "달러",
      "value": 1322.68,
      "change": -8.43,
      "changePct": -0.63,
      "open": 1320,
      "high": 1330,
      "low": 1316.01,
      "asOf": "2026-12-17 10:18 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "collectedAt": "2026-12-18T00:18:33+09:00",
      "note": "",
      "marketCap": "1.24조 달러"
    },
    {
      "id": "us-brkb",
      "group": "미국 시총 TOP 10",
      "name": "10. 버크셔 해서웨이 · BRK.B",
      "unit": "달러",
      "value": 559.77,
      "change": 1.6,
      "changePct": 0.29,
      "open": 556.23,
      "high": 560.64,
      "low": 555.01,
      "asOf": "2026-12-17 10:18 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "collectedAt": "2026-12-18T00:18:33+09:00",
      "note": "",
      "marketCap": "1.21조 달러"
    },
    {
      "id": "kr-005930",
      "group": "한국 시총 TOP 10",
      "name": "1. 삼성전자",
      "unit": "원",
      "value": 180800,
      "change": 6800,
      "changePct": 3.91,
      "open": 179600,
      "high": 181600,
      "low": 176200,
      "decimals": 0,
      "asOf": "2026-12-17 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "collectedAt": "2026-12-18T00:18:33+09:00",
      "note": "",
      "marketCap": "1,057조 72억원"
    },
    {
      "id": "kr-000660",
      "group": "한국 시총 TOP 10",
      "name": "2. SK하이닉스",
      "unit": "원",
      "value": 1245000,
      "change": 69000,
      "changePct": 5.87,
      "open": 1233000,
      "high": 1248000,
      "low": 1208000,
      "decimals": 0,
      "asOf": "2026-12-17 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "collectedAt": "2026-12-18T00:18:33+09:00",
      "note": "",
      "marketCap": "879조 9,649억원"
    },
    {
      "id": "kr-402340",
      "group": "한국 시총 TOP 10",
      "name": "3. SK스퀘어",
      "unit": "원",
      "value": 734000,
      "change": 31000,
      "changePct": 4.41,
      "open": 743000,
      "high": 745000,
      "low": 715000,
      "decimals": 0,
      "asOf": "2026-12-17 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "collectedAt": "2026-12-18T00:18:33+09:00",
      "note": "",
      "marketCap": "96조 8,322억원"
    },
    {
      "id": "kr-373220",
      "group": "한국 시총 TOP 10",
      "name": "4. LG에너지솔루션",
      "unit": "원",
      "value": 360000,
      "change": 500,
      "changePct": 0.14,
      "open": 355500,
      "high": 364500,
      "low": 355000,
      "decimals": 0,
      "asOf": "2026-12-17 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "collectedAt": "2026-12-18T00:18:33+09:00",
      "note": "",
      "marketCap": "84조 2,400억원"
    },
    {
      "id": "kr-009150",
      "group": "한국 시총 TOP 10",
      "name": "5. 삼성전기",
      "unit": "원",
      "value": 994000,
      "change": 48000,
      "changePct": 5.07,
      "open": 997000,
      "high": 1000000,
      "low": 964000,
      "decimals": 0,
      "asOf": "2026-12-17 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "collectedAt": "2026-12-18T00:18:33+09:00",
      "note": "",
      "marketCap": "74조 2,455억원"
    },
    {
      "id": "kr-207940",
      "group": "한국 시총 TOP 10",
      "name": "6. 삼성바이오로직스",
      "unit": "원",
      "value": 1404000,
      "change": 4000,
      "changePct": 0.29,
      "open": 1400000,
      "high": 1420000,
      "low": 1384000,
      "decimals": 0,
      "asOf": "2026-12-17 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "collectedAt": "2026-12-18T00:18:33+09:00",
      "note": "",
      "marketCap": "68조 1,796억원"
    },
    {
      "id": "kr-005380",
      "group": "한국 시총 TOP 10",
      "name": "7. 현대차",
      "unit": "원",
      "value": 266500,
      "change": 500,
      "changePct": 0.19,
      "open": 267500,
      "high": 271000,
      "low": 260000,
      "decimals": 0,
      "asOf": "2026-12-17 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "collectedAt": "2026-12-18T00:18:33+09:00",
      "note": "",
      "marketCap": "54조 2,238억원"
    },
    {
      "id": "kr-032830",
      "group": "한국 시총 TOP 10",
      "name": "8. 삼성생명",
      "unit": "원",
      "value": 263500,
      "change": 18000,
      "changePct": 7.33,
      "open": 252000,
      "high": 266000,
      "low": 249000,
      "decimals": 0,
      "asOf": "2026-12-17 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "collectedAt": "2026-12-18T00:18:33+09:00",
      "note": "",
      "marketCap": "52조 7,000억원"
    },
    {
      "id": "kr-068270",
      "group": "한국 시총 TOP 10",
      "name": "9. 셀트리온",
      "unit": "원",
      "value": 213500,
      "change": 1000,
      "changePct": 0.47,
      "open": 212500,
      "high": 214500,
      "low": 210500,
      "decimals": 0,
      "asOf": "2026-12-17 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/068270"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/068270"
      },
      "collectedAt": "2026-12-18T00:18:33+09:00",
      "note": "",
      "marketCap": "49조 5,596억원"
    },
    {
      "id": "kr-105560",
      "group": "한국 시총 TOP 10",
      "name": "10. KB금융",
      "unit": "원",
      "value": 137800,
      "change": 2100,
      "changePct": 1.55,
      "open": 137800,
      "high": 138400,
      "low": 135200,
      "decimals": 0,
      "asOf": "2026-12-17 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "collectedAt": "2026-12-18T00:18:33+09:00",
      "note": "",
      "marketCap": "48조 8,760억원"
    }
  ],
  "news": [
    {
      "title": "강달러에도 환율 사흘 만에 하락…1344.8원 마감",
      "press": "이데일리",
      "url": "https://news.google.com/rss/articles/CBMigAFBVV95cUxNYTRGamVLM21ocEJhc0ZMSEpoVW1WaXlGWG5nNnlzWUlIbUQ4TTlJYTFhZjJvU1dQdzA0UmNncEczN2JxNnJ6OElWMGhYbHBraDl4WnVldlZoNENabTNYR3VOTjZUWkc0ZFRSSjZwMWlSR1JZUXJ3TnpmVEZ4RENQbA?oc=5",
      "publishedAt": "2026-12-17",
      "collectedAt": "2026-12-18T00:18:33+09:00"
    },
    {
      "title": "[외환] 수출업체 달러 매도에…환율 1344.8원으로 하락",
      "press": "자본시장뉴스",
      "url": "https://news.google.com/rss/articles/CBMiaEFVX3lxTE5LR0hWdmV4QXZyc1JxYVlPNXlQUmlPenZQNklpcG1DMWFZZWpzOHFvQ3lQaGM2VUhabW5aZm4wTU05bHZpbWNQcm1CenpfTTRwdm1YMU0tbmY5ekt5TFAwdFlwMVUwUXNn?oc=5",
      "publishedAt": "2026-12-17",
      "collectedAt": "2026-12-18T00:18:33+09:00"
    },
    {
      "title": "[외환+] 1360원 문턱서 꺾인 환율···강달러에도 1344.8원 마감",
      "press": "서울파이낸스",
      "url": "https://news.google.com/rss/articles/CBMiakFVX3lxTE9LdVlJbUZzaWcxdHU5TGVIckVxZldGOFNQWHN2VmNIWV9qZGdpUTRic2ZmUlpZc1hQSTN6NlNsaHpaR21yOVBNR3hDYkJrakJyUThNcnFROGJxLW9ZUGJUa0VkeVlyeFZ0YWc?oc=5",
      "publishedAt": "2026-12-17",
      "collectedAt": "2026-12-18T00:18:33+09:00"
    },
    {
      "title": "[마감시황]코스피, 3거래일 만에 5,100대 회복…2.26% 오른 5,153.66 마감",
      "press": "남도일보",
      "url": "https://news.google.com/rss/articles/CBMibEFVX3lxTFBUdEpxWElFalBHeU01dlJOTGVwSUVheVdwY1hyWlFybHVQaENGSVhUcUZjWTRfdC1vR2E0Uk5ZelZaTkZEbTZ2Qlc2NW1KQzY4VVNtYko2U0toZmhOLU9IdXluVENNQ0Y4TXNGU9IBcEFVX3lxTFBGVG5wQTJuXzhveTVuNmRXVWsxNTZ6OEhRSnE4N2M4QWl1QzU5REtRRzBkQUh2Rk1yUTNhRk1KZ0tvNmV5aGhqVEx3QnkyZXg5d2dnbUVvSWRsQVBkcVZnLWdfcFA0YjRDX0ptZTJYbEM?oc=5",
      "publishedAt": "2026-12-17",
      "collectedAt": "2026-12-18T00:18:33+09:00"
    },
    {
      "title": "[1217마감체크] 코스피, 美 반도체 훈풍에 2% 급등... 5100선 회복",
      "press": "인포스탁데일리",
      "url": "https://news.google.com/rss/articles/CBMidkFVX3lxTE9nUWR2a2FPRG5yRWZicWUzdmNpb2RRc0RkSGtPNk5vbXBHS0YzdUFrel9DMUVDUVRkN0hCRnZEVWNCU1RhaUZlVjlsTENnc3d4T3Rjanp3NzhWc3ZPS2FtZkZSTW0yLTk3VVU4UklRdlhab0hCUXc?oc=5",
      "publishedAt": "2026-12-17",
      "collectedAt": "2026-12-18T00:18:33+09:00"
    },
    {
      "title": "[마감시황] 코스피 5100선 회복…기관 8367억 순매수",
      "press": "자본시장뉴스",
      "url": "https://news.google.com/rss/articles/CBMiaEFVX3lxTE5iNWl0OUhTdUhlOGFWX0ExbHJQZ3lJY1VOQUtWWHoyTTVrSTNoTkwxSkVBTFl2cXMxRXdJZlBaR0x5R1hsbEc0ZnVaSGEtTXBxWjV4M1BTa3hhem9ta2VoTnlJdEIzQ09Z?oc=5",
      "publishedAt": "2026-12-17",
      "collectedAt": "2026-12-18T00:18:33+09:00"
    },
    {
      "title": "[마감시황] 코스피 2.26% 올라 5153.66···이틀 연속 상승해 5100선 회복",
      "press": "폴리뉴스 Polinews",
      "url": "https://news.google.com/rss/articles/CBMibkFVX3lxTE4tY3hycUptcUN5QUFZMFNfX0haN0JWYXdyMW5TSVNjdlF1dExSdXdfb3ZtY3VkeWFhYUVnUF9WN0F4cEt6WmZLSTJadnFELW12VDBhREhHM2M1Wk5mdDJrYWlDMlVncUtrSmxCTUNn?oc=5",
      "publishedAt": "2026-12-17",
      "collectedAt": "2026-12-18T00:18:33+09:00"
    },
    {
      "title": "환율, 이틀간 30원 급등 후 숨고르기…1344.8원 마감",
      "press": "SBS Biz",
      "url": "https://news.google.com/rss/articles/CBMiU0FVX3lxTFBjbjNaX0VSbnNzMnZRTE5jVFoyRWg0ZU40YnBkbmUzXzdRd2NvZ2NOejVLYTQyWlZSdDRmY1lXbnViZzdQVmM2cTIyWER0U0V5RWow0gFYQVVfeXFMTzFXRzYtZ3pYdFZ3STRPM3ZJSmpMNm5BeTVqOEJaVmZRMVhYS0UwMWRSQkNkZzh5NTJ5bG1mUkpqa3BELW9jTjV1cWpNTmozejR3NE5VM3Y2aw?oc=5",
      "publishedAt": "2026-12-17",
      "collectedAt": "2026-12-18T00:18:33+09:00"
    },
    {
      "title": "美 반도체 훈풍에 코스피 반등…기관 홀로 ‘사자’[마감시황]",
      "press": "에너지경제신문",
      "url": "https://news.google.com/rss/articles/CBMiY0FVX3lxTE1BVDV4cXBZV093V2NpUm1aNnV2WXkxTXVXWWt5NWdtMXE2aFFjcElYazU2cU5vNk8yZ0t5RVdkeEIyejZIN3RzYldHUXVaQ3ZvdzNzaHF2Z0lEYjZsdV96dHU2dw?oc=5",
      "publishedAt": "2026-12-17",
      "collectedAt": "2026-12-18T00:18:33+09:00"
    },
    {
      "title": "[마감시황] 반도체가 되살린 투자심리…코스피 2.26% 상승 마감",
      "press": "아주경제",
      "url": "https://news.google.com/rss/articles/CBMiWkFVX3lxTE9CY01CUDFUMjJ5TktHVmdRdEhfX01ieXd3VXFFRzNTQzJ0aXNGeFlBaF8tVTVFVGczODlGckhCeFFRUld4eHVtcWhFaXFpbFF0bnpMSjBhSTE2Z9IBWEFVX3lxTE1ZOFd1QW1DOXZoa0k5aUE0MzVNc2R1d1RIaGM3ZV9VY0hyNGtMb3BPVXUzUmpqTlU0eW1KY0VpV1BQNVZncjN4RF92T3RYTzBQYUFVLUNJZHI?oc=5",
      "publishedAt": "2026-12-17",
      "collectedAt": "2026-12-18T00:18:33+09:00"
    },
    {
      "title": "코스피, 美 반도체 훈풍에 2.26% 급등…5153.66 마감",
      "press": "포인트데일리",
      "url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE01WGZ6VU1MQnVVVHIwNkVpbmg4U1g5S0U5SjFLODJobTN3dFNzckJzRGlCSDcxckUtT3h3T2l3MVNfcThfZlJNemRrSnlIUGxuYk5DSXRrYV93a2MxRWM1MW1PNU1LNlpxb2M3eUk5UnLSAXRBVV95cUxPd01meE5iQndud2daVGs0VDBlbThRWVFLcmt0cDdxemEyeWYxSHA5OWstcVowQXk4UGpkeElVZk0wVzdBUkNGcDRiZ0hnRTNMLUVlT1NRVmVlbDN4elZvWFN0eFJFNDdzU2FZMC00Ri1ZV1NsUA?oc=5",
      "publishedAt": "2026-12-17",
      "collectedAt": "2026-12-18T00:18:33+09:00"
    },
    {
      "title": "[마감시황] 코스피, 기관 매수에 2.26% 상승...5100선 회복",
      "press": "한양경제",
      "url": "https://news.google.com/rss/articles/CBMickFVX3lxTE1zMFJBdUFjUTV3MkhYTVZwMG5nSlA2VWRNQ0tEM01qUVNqUkhhYnVkNFdqSkdsZTVRR2xFUVhkckcwSC11dXdjOHVwRXZBX3dpVnlmMkU1VmNOR0s3ZWoxR19aTlB6UkJ0NkVVOHByT0NGdw?oc=5",
      "publishedAt": "2026-12-17",
      "collectedAt": "2026-12-18T00:18:33+09:00"
    },
    {
      "title": "Cantor Says “Don’t Sleep On” Nvidia, But This Firm Sees NVDA Stock At Just $100",
      "press": "24/7 Wall St.",
      "url": "https://news.google.com/rss/articles/CBMiugFBVV95cUxPVVpVT2RmVTRfLWdaOTlmVkJ2eWloUUZoZ0c5ZGtTeFFMVWdxOEVCMmNFeVE2ZF9NNjhoVHpKWHpqNmhXNzBSN3Y3b09UX0lKMGlZOHlkV1N3Y3hJWm9yUV8zdlBQSDJRTEZpajZOX3RZUjl4LVhxRVhOVTVuYm1HVDZYVXJIX2g4TWVFTWNWZlc4emhCNmIwRzBOYmhHNF9vQ3JhUWhkWUpYQnJnQU1xdzRqbmxVTS0zSHc?oc=5",
      "publishedAt": "2026-12-17",
      "collectedAt": "2026-12-18T00:18:33+09:00"
    },
    {
      "title": "Stock Market Today: Dow, S&P 500, and Nasdaq in Focus at the Opening Bell",
      "press": "24/7 Wall St.",
      "url": "https://news.google.com/rss/articles/CBMitwFBVV95cUxOTUFZZ0NOX05sbW94NzYzSFRKeXkycml4bjFCcVVhMEc4TkdfZ2JrSXd4czNKdXNIWVBwOVZZVTQ5YlZMRVJVSXRIQTBsdVIwbi1sWGdHUEQxTHJ6RGIySERvM3BkOERJbnlpOFZBbzlnUFpqamt1OTYzYzB4UGRHZkk0YzFQaVZRLThaTS1JSmh1Z244blg4OEQyYnB3UDF1elBrcXh2TjlDZktPWkhSY25BUlBQN3c?oc=5",
      "publishedAt": "2026-12-17",
      "collectedAt": "2026-12-18T00:18:33+09:00"
    },
    {
      "title": "THE CLOSING BELL: Wall Street rallies to its best day in weeks as AI chip stocks lead the way",
      "press": "WPTF",
      "url": "https://news.google.com/rss/articles/CBMiwwFBVV95cUxQc2JpVUhJenVNVGZVM0JaSHoxOWhyeFJvRXAtajJ6c1M2QlNySzl3cjQzZ2oxRjRTX1VMaTdlVjRnak9qLTVtRVd2TEFJX3FPY29vbnpGRmZOYXJxWlFUNE1JZ2ozQlNQRmZIaXd6S3F0SjFjbHBBbFQ3cWRiQ2JqV3N6c2RQQW15RWJMcmtGY1N4WmN5S3dSTkUwekhqRFpDbEVmWHhzY1k3VG1iTDNidlJneVhmMzJFMlNyRERrSzNRd0E?oc=5",
      "publishedAt": "2026-12-17",
      "collectedAt": "2026-12-18T00:18:33+09:00"
    }
  ]
};
