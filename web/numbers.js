// 시황 현황판 숫자 파일 (GitHub Actions가 5분마다 자동 생성)
// - 시세: CNBC 시세 데이터(지연 시세일 수 있음), 뉴스: Google 뉴스 RSS
// - 가져오지 못한 지표는 이전 값을 그대로 두며, 그 값의 asOf·collectedAt이 함께 남는다.
window.MARKET_DATA = {
  "generatedAt": "2026-12-23T06:49:38+09:00",
  "metrics": [
    {
      "id": "kospi",
      "group": "주식",
      "name": "코스피",
      "unit": "pt",
      "value": 5173.41,
      "change": "확인 필요",
      "changePct": "확인 필요",
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-22 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "collectedAt": "2026-12-23T06:49:38+09:00",
      "note": ""
    },
    {
      "id": "kosdaq",
      "group": "주식",
      "name": "코스닥",
      "unit": "pt",
      "value": 744.27,
      "change": "확인 필요",
      "changePct": "확인 필요",
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-22 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "collectedAt": "2026-12-23T06:49:38+09:00",
      "note": ""
    },
    {
      "id": "sp500",
      "group": "주식",
      "name": "S&P 500",
      "unit": "pt",
      "value": 7318.07,
      "change": -31.09,
      "changePct": -0.42,
      "open": 7313.68,
      "high": 7322.54,
      "low": 7277.36,
      "asOf": "2026-12-22 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "collectedAt": "2026-12-23T06:49:38+09:00",
      "note": ""
    },
    {
      "id": "nasdaq",
      "group": "주식",
      "name": "나스닥 종합",
      "unit": "pt",
      "value": 24745.98,
      "change": -271.3,
      "changePct": -1.08,
      "open": 24737.41,
      "high": 24793.6,
      "low": 24559.45,
      "asOf": "2026-12-22 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "collectedAt": "2026-12-23T06:49:38+09:00",
      "note": ""
    },
    {
      "id": "dow",
      "group": "주식",
      "name": "다우 존스",
      "unit": "pt",
      "value": 49781.23,
      "change": -18.6,
      "changePct": -0.04,
      "open": 49787.29,
      "high": 49907.04,
      "low": 49585.4,
      "asOf": "2026-12-22 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "collectedAt": "2026-12-23T06:49:38+09:00",
      "note": ""
    },
    {
      "id": "ndx",
      "group": "주식",
      "name": "나스닥 100",
      "unit": "pt",
      "value": 27528.26,
      "change": -369.66,
      "changePct": -1.33,
      "open": 27504.84,
      "high": 27551.22,
      "low": 27290.38,
      "asOf": "2026-12-22 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "collectedAt": "2026-12-23T06:49:38+09:00",
      "note": ""
    },
    {
      "id": "usdkrw",
      "group": "환율",
      "name": "원/달러 (USD)",
      "unit": "원",
      "value": 1336.83,
      "change": 3.96,
      "changePct": 0.3,
      "open": 1333.01,
      "high": 1343.2,
      "low": 1332.28,
      "asOf": "2026-12-22 16:49 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "collectedAt": "2026-12-23T06:49:38+09:00",
      "note": ""
    },
    {
      "id": "jpykrw",
      "group": "환율",
      "name": "원/엔 (100엔)",
      "unit": "원",
      "value": 826.73,
      "change": 2.24,
      "changePct": 0.27,
      "open": 824.44,
      "high": 831.03,
      "low": 823.8,
      "asOf": "2026-12-22 16:49 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "collectedAt": "2026-12-23T06:49:38+09:00",
      "note": ""
    },
    {
      "id": "eurkrw",
      "group": "환율",
      "name": "원/유로 (EUR)",
      "unit": "원",
      "value": 1430.41,
      "change": 4.54,
      "changePct": 0.32,
      "open": 1425.77,
      "high": 1435.96,
      "low": 1426.01,
      "asOf": "2026-12-22 16:49 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "collectedAt": "2026-12-23T06:49:38+09:00",
      "note": ""
    },
    {
      "id": "us10y",
      "group": "채권금리",
      "name": "미국 국채 10년",
      "unit": "%",
      "value": 5.02,
      "change": 0.011,
      "changePct": "확인 필요",
      "open": 5.02,
      "high": 5.032,
      "low": 5.003,
      "asOf": "2026-12-22 16:47 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "collectedAt": "2026-12-23T06:49:38+09:00",
      "note": "금리는 등락률 미사용"
    },
    {
      "id": "kr3y",
      "group": "채권금리",
      "name": "한국 국고채 3년",
      "unit": "%",
      "value": 3.475,
      "change": -0.041,
      "changePct": "확인 필요",
      "open": 3.534,
      "high": 3.534,
      "low": 3.475,
      "asOf": "2026-12-22 16:18 시세 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "collectedAt": "2026-12-23T06:49:38+09:00",
      "note": "금리는 등락률 미사용"
    },
    {
      "id": "krcorp3y",
      "group": "채권금리",
      "name": "한국 회사채 3년 (AA-)",
      "unit": "%",
      "value": 4.162,
      "change": -0.05,
      "changePct": "확인 필요",
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-22 일별 금리 (한국은행)",
      "source": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "ohlcSource": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "collectedAt": "2026-12-23T06:49:38+09:00",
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
      "asOf": "2026-12-20 일별 금리 (한국은행)",
      "source": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "ohlcSource": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "collectedAt": "2026-12-23T06:49:38+09:00",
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
      "collectedAt": "2026-12-23T06:49:38+09:00",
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
      "value": 3613.2,
      "change": -22.7,
      "changePct": -0.62,
      "open": 3635.6,
      "high": 3646.4,
      "low": 3583.9,
      "asOf": "2026-12-22 16:39 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "collectedAt": "2026-12-23T06:49:38+09:00",
      "note": ""
    },
    {
      "id": "silver",
      "group": "원자재",
      "name": "은",
      "unit": "달러/oz",
      "value": 41.65,
      "change": -0.66,
      "changePct": -1.55,
      "open": 42.27,
      "high": 42.52,
      "low": 40.88,
      "asOf": "2026-12-22 16:39 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "collectedAt": "2026-12-23T06:49:38+09:00",
      "note": ""
    },
    {
      "id": "wti",
      "group": "원자재",
      "name": "WTI 유가",
      "unit": "달러/배럴",
      "value": 84.5,
      "change": 2.83,
      "changePct": 3.47,
      "open": 81.79,
      "high": 85.08,
      "low": 81.18,
      "asOf": "2026-12-22 16:39 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "collectedAt": "2026-12-23T06:49:38+09:00",
      "note": ""
    },
    {
      "id": "btc",
      "group": "암호화폐",
      "name": "비트코인",
      "unit": "달러",
      "value": 47677.75,
      "change": 3031.25,
      "changePct": 6.79,
      "open": 44658,
      "high": 47943,
      "low": 44610,
      "asOf": "2026-12-22 16:49 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "collectedAt": "2026-12-23T06:49:38+09:00",
      "note": ""
    },
    {
      "id": "eth",
      "group": "암호화폐",
      "name": "이더리움",
      "unit": "달러",
      "value": 1540.2,
      "change": 70.72,
      "changePct": 4.81,
      "open": 1469.51,
      "high": 1543.41,
      "low": 1446.83,
      "asOf": "2026-12-22 16:49 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "collectedAt": "2026-12-23T06:49:38+09:00",
      "note": ""
    },
    {
      "id": "bnb",
      "group": "암호화폐",
      "name": "BNB",
      "unit": "달러",
      "value": 459.6,
      "change": 20.3,
      "changePct": 4.62,
      "open": 439.3,
      "high": 460.6,
      "low": 436.2,
      "asOf": "2026-12-23 06:49 시세 (한국 시간, 24시간 기준)",
      "source": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "ohlcSource": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "collectedAt": "2026-12-23T06:49:38+09:00",
      "note": "USDT 기준 시세"
    },
    {
      "id": "us-aapl",
      "group": "미국 시총 TOP 10",
      "name": "1. 애플 · AAPL",
      "unit": "달러",
      "value": 341.54,
      "change": -0.47,
      "changePct": -0.14,
      "open": 345.03,
      "high": 345.62,
      "low": 340.72,
      "asOf": "2026-12-22 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "collectedAt": "2026-12-23T06:49:38+09:00",
      "note": "",
      "marketCap": "4.96조 달러"
    },
    {
      "id": "us-googl",
      "group": "미국 시총 TOP 10",
      "name": "2. 알파벳 · GOOGL",
      "unit": "달러",
      "value": 289.92,
      "change": -0.24,
      "changePct": -0.08,
      "open": 287.64,
      "high": 290.17,
      "low": 286.72,
      "asOf": "2026-12-22 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "collectedAt": "2026-12-23T06:49:38+09:00",
      "note": "",
      "marketCap": "3.48조 달러"
    },
    {
      "id": "us-msft",
      "group": "미국 시총 TOP 10",
      "name": "3. 마이크로소프트 · MSFT",
      "unit": "달러",
      "value": 458.91,
      "change": 0.15,
      "changePct": 0.03,
      "open": 460.5,
      "high": 462.65,
      "low": 455.35,
      "asOf": "2026-12-22 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "collectedAt": "2026-12-23T06:49:38+09:00",
      "note": "",
      "marketCap": "3.41조 달러"
    },
    {
      "id": "us-nvda",
      "group": "미국 시총 TOP 10",
      "name": "4. 엔비디아 · NVDA",
      "unit": "달러",
      "value": 134.93,
      "change": -6.51,
      "changePct": -4.6,
      "open": 134.9,
      "high": 136.45,
      "low": 133.89,
      "asOf": "2026-12-22 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "collectedAt": "2026-12-23T06:49:38+09:00",
      "note": "",
      "marketCap": "3.24조 달러"
    },
    {
      "id": "us-amzn",
      "group": "미국 시총 TOP 10",
      "name": "5. 아마존 · AMZN",
      "unit": "달러",
      "value": 272.83,
      "change": 3.21,
      "changePct": 1.19,
      "open": 270.8,
      "high": 273.02,
      "low": 269.88,
      "asOf": "2026-12-22 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "collectedAt": "2026-12-23T06:49:38+09:00",
      "note": "",
      "marketCap": "2.95조 달러"
    },
    {
      "id": "us-meta",
      "group": "미국 시총 TOP 10",
      "name": "6. 메타 · META",
      "unit": "달러",
      "value": 732.04,
      "change": 9.55,
      "changePct": 1.32,
      "open": 729.97,
      "high": 735.86,
      "low": 725.08,
      "asOf": "2026-12-22 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "collectedAt": "2026-12-23T06:49:38+09:00",
      "note": "",
      "marketCap": "1.90조 달러"
    },
    {
      "id": "us-avgo",
      "group": "미국 시총 TOP 10",
      "name": "7. 브로드컴 · AVGO",
      "unit": "달러",
      "value": 388.94,
      "change": -10.85,
      "changePct": -2.71,
      "open": 385.1,
      "high": 389.69,
      "low": 378.66,
      "asOf": "2026-12-22 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "collectedAt": "2026-12-23T06:49:38+09:00",
      "note": "",
      "marketCap": "1.86조 달러"
    },
    {
      "id": "us-tsla",
      "group": "미국 시총 TOP 10",
      "name": "8. 테슬라 · TSLA",
      "unit": "달러",
      "value": 392.16,
      "change": 0.62,
      "changePct": 0.16,
      "open": 387.29,
      "high": 393.13,
      "low": 382.68,
      "asOf": "2026-12-22 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "collectedAt": "2026-12-23T06:49:38+09:00",
      "note": "",
      "marketCap": "1.55조 달러"
    },
    {
      "id": "us-brkb",
      "group": "미국 시총 TOP 10",
      "name": "9. 버크셔 해서웨이 · BRK.B",
      "unit": "달러",
      "value": 584.17,
      "change": 6.43,
      "changePct": 1.11,
      "open": 582.96,
      "high": 585,
      "low": 580.6,
      "asOf": "2026-12-22 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "collectedAt": "2026-12-23T06:49:38+09:00",
      "note": "",
      "marketCap": "1.26조 달러"
    },
    {
      "id": "us-lly",
      "group": "미국 시총 TOP 10",
      "name": "10. 일라이 릴리 · LLY",
      "unit": "달러",
      "value": 1321.72,
      "change": 7.25,
      "changePct": 0.55,
      "open": 1332.82,
      "high": 1346.5,
      "low": 1312.35,
      "asOf": "2026-12-22 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "collectedAt": "2026-12-23T06:49:38+09:00",
      "note": "",
      "marketCap": "1.24조 달러"
    },
    {
      "id": "kr-005930",
      "group": "한국 시총 TOP 10",
      "name": "1. 삼성전자",
      "unit": "원",
      "value": 177600,
      "change": -8000,
      "changePct": -4.31,
      "open": 183000,
      "high": 185600,
      "low": 177500,
      "decimals": 0,
      "asOf": "2026-12-22 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "collectedAt": "2026-12-23T06:49:38+09:00",
      "note": "",
      "marketCap": "1,038조 2,991억원"
    },
    {
      "id": "kr-000660",
      "group": "한국 시총 TOP 10",
      "name": "2. SK하이닉스",
      "unit": "원",
      "value": 1170000,
      "change": -77000,
      "changePct": -6.17,
      "open": 1238000,
      "high": 1242000,
      "low": 1169000,
      "decimals": 0,
      "asOf": "2026-12-22 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "collectedAt": "2026-12-23T06:49:38+09:00",
      "note": "",
      "marketCap": "826조 9,549억원"
    },
    {
      "id": "kr-402340",
      "group": "한국 시총 TOP 10",
      "name": "3. SK스퀘어",
      "unit": "원",
      "value": 685000,
      "change": -49000,
      "changePct": -6.68,
      "open": 726000,
      "high": 734000,
      "low": 684000,
      "decimals": 0,
      "asOf": "2026-12-22 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "collectedAt": "2026-12-23T06:49:38+09:00",
      "note": "",
      "marketCap": "90조 3,679억원"
    },
    {
      "id": "kr-373220",
      "group": "한국 시총 TOP 10",
      "name": "4. LG에너지솔루션",
      "unit": "원",
      "value": 347000,
      "change": -5000,
      "changePct": -1.42,
      "open": 353500,
      "high": 355000,
      "low": 341500,
      "decimals": 0,
      "asOf": "2026-12-22 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "collectedAt": "2026-12-23T06:49:38+09:00",
      "note": "",
      "marketCap": "81조 1,980억원"
    },
    {
      "id": "kr-009150",
      "group": "한국 시총 TOP 10",
      "name": "5. 삼성전기",
      "unit": "원",
      "value": 931000,
      "change": -69000,
      "changePct": -6.9,
      "open": 988000,
      "high": 997000,
      "low": 929000,
      "decimals": 0,
      "asOf": "2026-12-22 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "collectedAt": "2026-12-23T06:49:38+09:00",
      "note": "",
      "marketCap": "69조 5,398억원"
    },
    {
      "id": "kr-207940",
      "group": "한국 시총 TOP 10",
      "name": "6. 삼성바이오로직스",
      "unit": "원",
      "value": 1410000,
      "change": 45000,
      "changePct": 3.3,
      "open": 1376000,
      "high": 1415000,
      "low": 1366000,
      "decimals": 0,
      "asOf": "2026-12-22 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "collectedAt": "2026-12-23T06:49:38+09:00",
      "note": "",
      "marketCap": "68조 4,709억원"
    },
    {
      "id": "kr-005380",
      "group": "한국 시총 TOP 10",
      "name": "7. 현대차",
      "unit": "원",
      "value": 312000,
      "change": -2000,
      "changePct": -0.64,
      "open": 319000,
      "high": 327500,
      "low": 309000,
      "decimals": 0,
      "asOf": "2026-12-22 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "collectedAt": "2026-12-23T06:49:38+09:00",
      "note": "",
      "marketCap": "63조 4,815억원"
    },
    {
      "id": "kr-032830",
      "group": "한국 시총 TOP 10",
      "name": "8. 삼성생명",
      "unit": "원",
      "value": 277000,
      "change": -7000,
      "changePct": -2.46,
      "open": 284000,
      "high": 284500,
      "low": 274500,
      "decimals": 0,
      "asOf": "2026-12-22 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "collectedAt": "2026-12-23T06:49:38+09:00",
      "note": "",
      "marketCap": "55조 4,000억원"
    },
    {
      "id": "kr-028260",
      "group": "한국 시총 TOP 10",
      "name": "9. 삼성물산",
      "unit": "원",
      "value": 311000,
      "change": -5000,
      "changePct": -1.58,
      "open": 320000,
      "high": 320000,
      "low": 310500,
      "decimals": 0,
      "asOf": "2026-12-22 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/028260"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/028260"
      },
      "collectedAt": "2026-12-23T06:49:38+09:00",
      "note": "",
      "marketCap": "50조 4,341억원"
    },
    {
      "id": "kr-105560",
      "group": "한국 시총 TOP 10",
      "name": "10. KB금융",
      "unit": "원",
      "value": 140400,
      "change": 200,
      "changePct": 0.14,
      "open": 140200,
      "high": 143800,
      "low": 139600,
      "decimals": 0,
      "asOf": "2026-12-22 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "collectedAt": "2026-12-23T06:49:38+09:00",
      "note": "",
      "marketCap": "49조 7,982억원"
    }
  ],
  "news": [
    {
      "title": "뉴욕증시, 나흘간 상승세 마감…美 대중 반도체 규제 우려에 나스닥 1.08% 하락",
      "press": "뉴시안",
      "url": "https://news.google.com/rss/articles/CBMibEFVX3lxTE9HYVpqam1QYmR3MmJmOHhDOFRIVGdYMUVzbWJfSWZSd2JtY2FjT2ptbnZsWGMzd0JxN2xtcjdtZHdLY2FaY0VHZm5SZ252ZWY0OUxhWlA3TzJCX3ZIb2h1WmFqeDJXTTByMWEweg?oc=5",
      "publishedAt": "2026-12-23",
      "collectedAt": "2026-12-23T06:49:38+09:00"
    },
    {
      "title": "뉴욕증시, 나흘 랠리 마감…美반도체 수출규제에 나스닥 1.1%↓",
      "press": "연합뉴스",
      "url": "https://news.google.com/rss/articles/CBMiW0FVX3lxTFBJbG9wNmYtUzliTHVmTHRKWm5FUkJraFRnMTFXTVpmOUp1VkVtVDA0N0E2ekhmSUhicmNyQ0FheG9hUDg3a20zRzJDZGUteUhCU2MwdDZlUW1oTk3SAWBBVV95cUxOelVEbUdOX3RMVFc0VkpSZXZWeXFfdWMtbE8xM3V0SWdJYXp1Ykc0NlluWWt5NHJDN3FQOU9EVzNSTzVXVjJidGdQcENWcC03TUZlenMzUUgyU2lycTNVbmI?oc=5",
      "publishedAt": "2026-12-23",
      "collectedAt": "2026-12-23T06:49:38+09:00"
    },
    {
      "title": "서학개미 '절세 매도' 29일 마감…주가 그대로여도 환율 탓에 원화로는 손실",
      "press": "조세일보",
      "url": "https://news.google.com/rss/articles/CBMidEFVX3lxTE1pZFlUYWViLWg2d2NfSnJ4T0dEZFoxVmxNMUhBNTlHNUY2d1pRb051Sk5ucEx1YU1UZTNFbzhjRm5RV2xBdHJyUm1wX2ltMFY2U1VPMVFlM2o1TVgtbHBBR1ByYi1kbFJfb0tTLXd2ZmpVeGFi?oc=5",
      "publishedAt": "2026-12-23",
      "collectedAt": "2026-12-23T06:49:38+09:00"
    },
    {
      "title": "[뉴욕증시 마감] 미 PCE 앞두고 칩 수출 규제 부담…나스닥 1.08%↓",
      "press": "블록미디어",
      "url": "https://news.google.com/rss/articles/CBMiWEFVX3lxTE5PU1FOSlJlRXEwT3RVaURSSlpfdklGRjVBX0pubnZnZnhPbzA1TEN5OThRbG1wcUJ2M21yNE42N0RnYk5adGJNUUNieGRBMnQybmZOa21LbTI?oc=5",
      "publishedAt": "2026-12-23",
      "collectedAt": "2026-12-23T06:49:38+09:00"
    },
    {
      "title": "[서울데이터랩] 미 증시 혼조 마감…반도체 급락에 나스닥 1% 넘게 하락",
      "press": "서울신문",
      "url": "https://news.google.com/rss/articles/CBMib0FVX3lxTFB4WHVEaDJORk1mTlFaUThjdjdwZFEwREVDZHhfZjhlWHNwMk9JcS1HLXdsUk81VGJqWGJacDB4MkQzejVpS2JNNE93Rm1BalpXSF9hYUYzdXpWNi1sbUVwWERXOXo1NjIyQm5ta0lIbw?oc=5",
      "publishedAt": "2026-12-23",
      "collectedAt": "2026-12-23T06:49:38+09:00"
    },
    {
      "title": "[속보]뉴욕증시, 반도체주 매도세 속 일제 하락 마감…나스닥 1.1%↓",
      "press": "뉴시스",
      "url": "https://news.google.com/rss/articles/CBMiYEFVX3lxTE1mcUV4bUZqYXdkd1o0WHU2MkNpZllCZTJXcWJsdVhsWl8yVkRSbjJ6M0pGUlZkYVl4SlVtejVjTzR5TURCcVpFZ0VENzF6OVRaV1lGTlhiWDRoUzJORmxYbtIBeEFVX3lxTE9EeUpZTnZCZVpadmpMT0Q0bkxtckRDTnE0WjJocE5qR2xmYmNaM3lXb1VIaGpPTzRoeE5rODMwc3RXOEYxbFozcU00dXYwWllNcnpaYV90a3VXUGVzSmlUNWdheDM0aDR4TmdNS3VBODJ4Smo0V3BILQ?oc=5",
      "publishedAt": "2026-12-23",
      "collectedAt": "2026-12-23T06:49:38+09:00"
    },
    {
      "title": "[속보] 뉴욕증시, 대중 수출통제 우려에 하락 마감⋯나스닥 1%↓",
      "press": "이투데이",
      "url": "https://news.google.com/rss/articles/CBMiVEFVX3lxTE5kdU9pd0tIazF1ck1QXy1KQzM3M1l1MTZEOXFMaXNoRDNQVFNLUFhtSDd0YUp1V2hUdVRxbnVrcWc3elBfbFMyYWtOc05ZVVV3Zm04TQ?oc=5",
      "publishedAt": "2026-12-23",
      "collectedAt": "2026-12-23T06:49:38+09:00"
    },
    {
      "title": "미국증시 마감 1시간 前...나스닥 & 반도체주 '급락', 4대지수 '하락'",
      "press": "초이스경제",
      "url": "https://news.google.com/rss/articles/CBMicEFVX3lxTFBvTzQ4MTVtRDdiNkRob25fcTNEaG4tOS0wM25fdEFtNUczMlFUM24zc0duc1h2M0dXSk9vcjRYaGdJbHpGVzNlbUVfY1V4d1FaUTFkNTJCT2F4VDJISzl4cFcxLW9VblBLbEFvalhqY27SAXNBVV95cUxOcTF0M2MwYjM2aGh4b1A1MjZFMEo5RUNfUW5ZNXgtVjZZOG5adjBVVmZqQ1NVZDVQVENtdVpUY2x1Z1E3ZktuRnRLTTlTS1pVbEtuSHlKYkY2WUNqMW1kcHd6cE5jdG1ReG9sTUhFMHpMYURR?oc=5",
      "publishedAt": "2026-12-23",
      "collectedAt": "2026-12-23T06:49:38+09:00"
    },
    {
      "title": "[외환-마감] 연말휴가에 거래량 줄고, 환율은 뛰고…6.90원↑",
      "press": "연합인포맥스",
      "url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE4zOV9LdE9tcnhGOVlDcWtMNXdPbVhTWGoxSGtzT2FCcnZwSlBMV21FQnJmTGM4U1ZwTWRkRVRvY0QzMGdQZ1RaLXlwRDNhTmZ4MWlYWlF2ODY4MW0zVGtwWjFHcWRWeE5uQTFLVHFFZlE?oc=5",
      "publishedAt": "2026-12-22",
      "collectedAt": "2026-12-23T06:49:38+09:00"
    },
    {
      "title": "[마감시황] 코스피 5200선 내줬다…美 수출통제 직격탄",
      "press": "자본시장뉴스",
      "url": "https://news.google.com/rss/articles/CBMiaEFVX3lxTE1vVWthSVFyaUhhX3ZiSTctaVJqTm5jVXBtMkg0bGw1Qkctc1pmWDNDcDByVHVfSVhGZnl1TTRqYnlwcGVJaVN4S0xHMlljbmk2VVA3WnVLWmdYMEZLczBtQ2UzTHlxcmNl?oc=5",
      "publishedAt": "2026-12-22",
      "collectedAt": "2026-12-23T06:49:38+09:00"
    },
    {
      "title": "원·달러 환율, 코스피 급락에 반등해 1339.3원 마감...6.9원↑",
      "press": "베타뉴스",
      "url": "https://news.google.com/rss/articles/CBMiZEFVX3lxTE1RLUNEdVNvS3RJOUlQdUVHSW9udk5acDNRTkVpWkgtRTJCMTV4X203QjcwUmhZSXhmQ1RBenc3SXFnVU9LVGhkUlVuN2N6a2JqdV9ZNmo1cFQxMXFla0RlX1RwTnE?oc=5",
      "publishedAt": "2026-12-22",
      "collectedAt": "2026-12-23T06:49:38+09:00"
    },
    {
      "title": "[외환] 외국인 13거래일 매도…환율 1339.3원 반등",
      "press": "자본시장뉴스",
      "url": "https://news.google.com/rss/articles/CBMiaEFVX3lxTE5NVkFHN0k2MEE4bWpNTFpBLXl2UVh4WXlBbzd4di1jck1VbzIyZU9FaXI1OUtyNFNFT1FwX2lrUXNyNUxVcU40MDRJYWQ1MUVUSTNkQkJNd2hKM2Zfb1ppcDhnUVJKaEhB?oc=5",
      "publishedAt": "2026-12-22",
      "collectedAt": "2026-12-23T06:49:38+09:00"
    },
    {
      "title": "KLA Stock Is 51% Below Its June 30 Close. Time to Buy Before Trump Decides on the Chip Bill?",
      "press": "24/7 Wall St.",
      "url": "https://news.google.com/rss/articles/CBMizgFBVV95cUxNVW9ESnQ1bFlmUHJSTFM3WGxfbkViSnMyc1N4ZklIY1l0OElZRzZ2eW4zUW8zNnZySVV1aVV6VEhOQWt6cXhmTHc1YTFoeDV4WHdnSFQzbUU0ZDIyWTBBTnRzbzJQV2hnSlduTXFxZXQ4QTJLZzdfa2czT0QySUdzRVVGdWlxSmtFcTJCbWZBZVFmamVJYnpfWkVpUVNQUTc4MVVWUUZ3MHl1Q3dURlFOWGQ5czc3SmtmV2piSkl5TW1vSHliUkdpQURJRUNRdw?oc=5",
      "publishedAt": "2026-12-23",
      "collectedAt": "2026-12-23T06:49:38+09:00"
    },
    {
      "title": "1 New Under-the-Radar Humanoid Robot Stock Just Blew Past Wall Street’s Price Targets",
      "press": "24/7 Wall St.",
      "url": "https://news.google.com/rss/articles/CBMixwFBVV95cUxQSTlHVjJ5S0xYc2gwdzRwb2VnRlhVODF1cUlzMmRpbGpnMDJqZFNrSmFKRk1tRHRNcEtXbVVtVGM3NGpQdllrQl9fMHBHSTlpZ1VpTFE4THRpam1JYm1LNldvb3pudHoyWjhORGpTUEQwRW8tVUdNd3h0d19SaTIxdVNPck16SjVWcEQ3a2E2bHpsZ0hlOF85RHFfQmZyQkNReHRxUTR5WTdVcnpNMFV2UUhwc1BKMEoxLWFWTVd2R0xOTWZ0ZnFJ?oc=5",
      "publishedAt": "2026-12-23",
      "collectedAt": "2026-12-23T06:49:38+09:00"
    },
    {
      "title": "The FTC Sues Roblox and Its CEO, Over Child Safety. What’s at Stake for RBLX Stock",
      "press": "24/7 Wall St.",
      "url": "https://news.google.com/rss/articles/CBMiwAFBVV95cUxPcjRMd3VhZVM4Zkk3QlIzWGhEVHBheWE0WkJLRG1idHdIekxiUVVqUXVFdUN0Y21rWEw5Y2NqUWZpWVoxeW1LaV9McmpLZlpMUC12T1VwR01RZXh0N2VhN0J6Q2ZTNFYybnUybjhhTVFILU1xa1BCclBCakFlSFVsWGxsSmltMTFtaHZfR0s0ZjFiWndTYjBiMlJOUW9qckJQX2lxbk1wNl9Pd2wyUFA0V3V6ZHpDX0xvWnBNNHJHRTk?oc=5",
      "publishedAt": "2026-12-23",
      "collectedAt": "2026-12-23T06:49:38+09:00"
    }
  ]
};
