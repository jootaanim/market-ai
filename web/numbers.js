// 시황 현황판 숫자 파일 (GitHub Actions가 5분마다 자동 생성)
// - 시세: CNBC 시세 데이터(지연 시세일 수 있음), 뉴스: Google 뉴스 RSS
// - 가져오지 못한 지표는 이전 값을 그대로 두며, 그 값의 asOf·collectedAt이 함께 남는다.
window.MARKET_DATA = {
  "generatedAt": "2026-12-20T06:11:23+09:00",
  "metrics": [
    {
      "id": "kospi",
      "group": "주식",
      "name": "코스피",
      "unit": "pt",
      "value": 5150.48,
      "change": -3.18,
      "changePct": -0.06,
      "open": 5145.57,
      "high": 5236.44,
      "low": 5113.76,
      "asOf": "2026-12-18 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "collectedAt": "2026-12-20T06:11:23+09:00",
      "note": ""
    },
    {
      "id": "kosdaq",
      "group": "주식",
      "name": "코스닥",
      "unit": "pt",
      "value": 746.92,
      "change": 3.46,
      "changePct": 0.47,
      "open": 747.56,
      "high": 756.89,
      "low": 742.03,
      "asOf": "2026-12-18 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "collectedAt": "2026-12-20T06:11:23+09:00",
      "note": ""
    },
    {
      "id": "sp500",
      "group": "주식",
      "name": "S&P 500",
      "unit": "pt",
      "value": 7301.33,
      "change": 104.73,
      "changePct": 1.46,
      "open": 7199.26,
      "high": 7317.13,
      "low": 7181.06,
      "asOf": "2026-12-18 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "collectedAt": "2026-12-20T06:11:23+09:00",
      "note": ""
    },
    {
      "id": "nasdaq",
      "group": "주식",
      "name": "나스닥 종합",
      "unit": "pt",
      "value": 24888.18,
      "change": 468,
      "changePct": 1.92,
      "open": 24399.77,
      "high": 24897.03,
      "low": 24312.74,
      "asOf": "2026-12-18 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "collectedAt": "2026-12-20T06:11:23+09:00",
      "note": ""
    },
    {
      "id": "dow",
      "group": "주식",
      "name": "다우 존스",
      "unit": "pt",
      "value": 49574.63,
      "change": 600.84,
      "changePct": 1.23,
      "open": 49158.93,
      "high": 49850.11,
      "low": 49019.63,
      "asOf": "2026-12-18 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "collectedAt": "2026-12-20T06:11:23+09:00",
      "note": ""
    },
    {
      "id": "ndx",
      "group": "주식",
      "name": "나스닥 100",
      "unit": "pt",
      "value": 27826.76,
      "change": 420.47,
      "changePct": 1.53,
      "open": 27336.37,
      "high": 27838.78,
      "low": 27245.53,
      "asOf": "2026-12-18 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "collectedAt": "2026-12-20T06:11:23+09:00",
      "note": ""
    },
    {
      "id": "usdkrw",
      "group": "환율",
      "name": "원/달러 (USD)",
      "unit": "원",
      "value": 1344.04,
      "change": 1.01,
      "changePct": 0.08,
      "open": 1344.04,
      "high": 1344.04,
      "low": 1345.7,
      "asOf": "2026-12-18 18:49 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "collectedAt": "2026-12-20T06:11:23+09:00",
      "note": ""
    },
    {
      "id": "jpykrw",
      "group": "환율",
      "name": "원/엔 (100엔)",
      "unit": "원",
      "value": 830.68,
      "change": 0.62,
      "changePct": 0.07,
      "open": 830.68,
      "high": 830.68,
      "low": 831.81,
      "asOf": "2026-12-18 18:49 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "collectedAt": "2026-12-20T06:11:23+09:00",
      "note": ""
    },
    {
      "id": "eurkrw",
      "group": "환율",
      "name": "원/유로 (EUR)",
      "unit": "원",
      "value": 1433.42,
      "change": 1.08,
      "changePct": 0.08,
      "open": 1433.42,
      "high": 1433.42,
      "low": 1435.46,
      "asOf": "2026-12-18 18:49 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "collectedAt": "2026-12-20T06:11:23+09:00",
      "note": ""
    },
    {
      "id": "us10y",
      "group": "채권금리",
      "name": "미국 국채 10년",
      "unit": "%",
      "value": 4.985,
      "change": 0.014,
      "changePct": "확인 필요",
      "open": 4.983,
      "high": 4.993,
      "low": 4.969,
      "asOf": "2026-12-18 17:05 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "collectedAt": "2026-12-20T06:11:23+09:00",
      "note": "금리는 등락률 미사용"
    },
    {
      "id": "kr3y",
      "group": "채권금리",
      "name": "한국 국고채 3년",
      "unit": "%",
      "value": 3.556,
      "change": 0.053,
      "changePct": "확인 필요",
      "open": 3.538,
      "high": 3.559,
      "low": 3.531,
      "asOf": "2026-12-18 16:08 시세 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "collectedAt": "2026-12-20T06:11:23+09:00",
      "note": "금리는 등락률 미사용"
    },
    {
      "id": "krcorp3y",
      "group": "채권금리",
      "name": "한국 회사채 3년 (AA-)",
      "unit": "%",
      "value": 4.229,
      "change": 0.03,
      "changePct": "확인 필요",
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-18 일별 금리 (한국은행)",
      "source": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "ohlcSource": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "collectedAt": "2026-12-20T06:11:23+09:00",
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
      "asOf": "2026-12-18 일별 금리 (한국은행)",
      "source": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "ohlcSource": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "collectedAt": "2026-12-20T06:11:23+09:00",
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
      "collectedAt": "2026-12-20T06:11:23+09:00",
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
      "value": 3675.1,
      "change": -59.5,
      "changePct": -1.59,
      "open": 3717.5,
      "high": 3731.8,
      "low": 3644.2,
      "asOf": "2026-12-19 18:43 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "collectedAt": "2026-12-20T06:11:23+09:00",
      "note": ""
    },
    {
      "id": "silver",
      "group": "원자재",
      "name": "은",
      "unit": "달러/oz",
      "value": 43.1,
      "change": -0.62,
      "changePct": -1.41,
      "open": 43.59,
      "high": 43.66,
      "low": 42.33,
      "asOf": "2026-12-19 18:43 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "collectedAt": "2026-12-20T06:11:23+09:00",
      "note": ""
    },
    {
      "id": "wti",
      "group": "원자재",
      "name": "WTI 유가",
      "unit": "달러/배럴",
      "value": 81.6,
      "change": 0.09,
      "changePct": 0.11,
      "open": 81.15,
      "high": 82.15,
      "low": 80.33,
      "asOf": "2026-12-19 18:43 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "collectedAt": "2026-12-20T06:11:23+09:00",
      "note": ""
    },
    {
      "id": "btc",
      "group": "암호화폐",
      "name": "비트코인",
      "unit": "달러",
      "value": 47177.25,
      "change": 1544.87,
      "changePct": 3.39,
      "open": 45621.15,
      "high": 47423.5,
      "low": 45477.5,
      "asOf": "2026-12-19 16:11 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "collectedAt": "2026-12-20T06:11:23+09:00",
      "note": ""
    },
    {
      "id": "eth",
      "group": "암호화폐",
      "name": "이더리움",
      "unit": "달러",
      "value": 1556.96,
      "change": 58.31,
      "changePct": 3.89,
      "open": 1496.11,
      "high": 1588.58,
      "low": 1492.45,
      "asOf": "2026-12-19 16:11 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "collectedAt": "2026-12-20T06:11:23+09:00",
      "note": ""
    },
    {
      "id": "bnb",
      "group": "암호화폐",
      "name": "BNB",
      "unit": "달러",
      "value": 455.1,
      "change": 12.6,
      "changePct": 2.85,
      "open": 442.5,
      "high": 457.63,
      "low": 441.7,
      "asOf": "2026-12-20 06:11 시세 (한국 시간, 24시간 기준)",
      "source": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "ohlcSource": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "collectedAt": "2026-12-20T06:11:23+09:00",
      "note": "USDT 기준 시세"
    },
    {
      "id": "us-aapl",
      "group": "미국 시총 TOP 10",
      "name": "1. 애플 · AAPL",
      "unit": "달러",
      "value": 337.76,
      "change": 9.03,
      "changePct": 2.75,
      "open": 331.72,
      "high": 338.8,
      "low": 326.33,
      "asOf": "2026-12-18 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "collectedAt": "2026-12-20T06:11:23+09:00",
      "note": "",
      "marketCap": "4.91조 달러"
    },
    {
      "id": "us-nvda",
      "group": "미국 시총 TOP 10",
      "name": "2. 엔비디아 · NVDA",
      "unit": "달러",
      "value": 141.22,
      "change": 3.45,
      "changePct": 2.5,
      "open": 137.69,
      "high": 141.72,
      "low": 134.57,
      "asOf": "2026-12-18 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "collectedAt": "2026-12-20T06:11:23+09:00",
      "note": "",
      "marketCap": "3.39조 달러"
    },
    {
      "id": "us-googl",
      "group": "미국 시총 TOP 10",
      "name": "3. 알파벳 · GOOGL",
      "unit": "달러",
      "value": 282.49,
      "change": 2.57,
      "changePct": 0.92,
      "open": 279.32,
      "high": 283.27,
      "low": 276.03,
      "asOf": "2026-12-18 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "collectedAt": "2026-12-20T06:11:23+09:00",
      "note": "",
      "marketCap": "3.39조 달러"
    },
    {
      "id": "us-msft",
      "group": "미국 시총 TOP 10",
      "name": "4. 마이크로소프트 · MSFT",
      "unit": "달러",
      "value": 452.15,
      "change": 12.95,
      "changePct": 2.95,
      "open": 445.22,
      "high": 453.76,
      "low": 441.78,
      "asOf": "2026-12-18 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "collectedAt": "2026-12-20T06:11:23+09:00",
      "note": "",
      "marketCap": "3.36조 달러"
    },
    {
      "id": "us-amzn",
      "group": "미국 시총 TOP 10",
      "name": "5. 아마존 · AMZN",
      "unit": "달러",
      "value": 264.38,
      "change": 4.95,
      "changePct": 1.91,
      "open": 260.9,
      "high": 266.71,
      "low": 258.89,
      "asOf": "2026-12-18 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "collectedAt": "2026-12-20T06:11:23+09:00",
      "note": "",
      "marketCap": "2.86조 달러"
    },
    {
      "id": "us-avgo",
      "group": "미국 시총 TOP 10",
      "name": "6. 브로드컴 · AVGO",
      "unit": "달러",
      "value": 391.05,
      "change": 2,
      "changePct": 0.51,
      "open": 385.59,
      "high": 395,
      "low": 381.96,
      "asOf": "2026-12-18 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "collectedAt": "2026-12-20T06:11:23+09:00",
      "note": "",
      "marketCap": "1.87조 달러"
    },
    {
      "id": "us-meta",
      "group": "미국 시총 TOP 10",
      "name": "7. 메타 · META",
      "unit": "달러",
      "value": 712.46,
      "change": 8.66,
      "changePct": 1.23,
      "open": 710.76,
      "high": 716.38,
      "low": 706.7,
      "asOf": "2026-12-18 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "collectedAt": "2026-12-20T06:11:23+09:00",
      "note": "",
      "marketCap": "1.85조 달러"
    },
    {
      "id": "us-tsla",
      "group": "미국 시총 TOP 10",
      "name": "8. 테슬라 · TSLA",
      "unit": "달러",
      "value": 393.33,
      "change": 17.3,
      "changePct": 4.6,
      "open": 375.5,
      "high": 393.82,
      "low": 374.59,
      "asOf": "2026-12-18 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "collectedAt": "2026-12-20T06:11:23+09:00",
      "note": "",
      "marketCap": "1.55조 달러"
    },
    {
      "id": "us-brkb",
      "group": "미국 시총 TOP 10",
      "name": "9. 버크셔 해서웨이 · BRK.B",
      "unit": "달러",
      "value": 576.17,
      "change": 9.55,
      "changePct": 1.69,
      "open": 569.49,
      "high": 578.69,
      "low": 567.38,
      "asOf": "2026-12-18 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "collectedAt": "2026-12-20T06:11:23+09:00",
      "note": "",
      "marketCap": "1.24조 달러"
    },
    {
      "id": "us-lly",
      "group": "미국 시총 TOP 10",
      "name": "10. 일라이 릴리 · LLY",
      "unit": "달러",
      "value": 1315,
      "change": -10,
      "changePct": -0.75,
      "open": 1322,
      "high": 1326.34,
      "low": 1285.35,
      "asOf": "2026-12-18 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "collectedAt": "2026-12-20T06:11:23+09:00",
      "note": "",
      "marketCap": "1.24조 달러"
    },
    {
      "id": "kr-005930",
      "group": "한국 시총 TOP 10",
      "name": "1. 삼성전자",
      "unit": "원",
      "value": 177800,
      "change": -1200,
      "changePct": -0.67,
      "open": 181600,
      "high": 182600,
      "low": 175900,
      "decimals": 0,
      "asOf": "2026-12-18 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "collectedAt": "2026-12-20T06:11:23+09:00",
      "note": "",
      "marketCap": "1,039조 4,683억원"
    },
    {
      "id": "kr-000660",
      "group": "한국 시총 TOP 10",
      "name": "2. SK하이닉스",
      "unit": "원",
      "value": 1224000,
      "change": 0,
      "changePct": 0,
      "open": 1250000,
      "high": 1267000,
      "low": 1194000,
      "decimals": 0,
      "asOf": "2026-12-18 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "collectedAt": "2026-12-20T06:11:23+09:00",
      "note": "",
      "marketCap": "865조 1,221억원"
    },
    {
      "id": "kr-402340",
      "group": "한국 시총 TOP 10",
      "name": "3. SK스퀘어",
      "unit": "원",
      "value": 713000,
      "change": -9000,
      "changePct": -1.25,
      "open": 739000,
      "high": 745000,
      "low": 707000,
      "decimals": 0,
      "asOf": "2026-12-18 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "collectedAt": "2026-12-20T06:11:23+09:00",
      "note": "",
      "marketCap": "94조 618억원"
    },
    {
      "id": "kr-373220",
      "group": "한국 시총 TOP 10",
      "name": "4. LG에너지솔루션",
      "unit": "원",
      "value": 351500,
      "change": -7000,
      "changePct": -1.95,
      "open": 359500,
      "high": 364000,
      "low": 349500,
      "decimals": 0,
      "asOf": "2026-12-18 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "collectedAt": "2026-12-20T06:11:23+09:00",
      "note": "",
      "marketCap": "82조 2,510억원"
    },
    {
      "id": "kr-009150",
      "group": "한국 시총 TOP 10",
      "name": "5. 삼성전기",
      "unit": "원",
      "value": 980000,
      "change": 4000,
      "changePct": 0.41,
      "open": 1036000,
      "high": 1036000,
      "low": 963000,
      "decimals": 0,
      "asOf": "2026-12-18 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "collectedAt": "2026-12-20T06:11:23+09:00",
      "note": "",
      "marketCap": "73조 1,998억원"
    },
    {
      "id": "kr-207940",
      "group": "한국 시총 TOP 10",
      "name": "6. 삼성바이오로직스",
      "unit": "원",
      "value": 1381000,
      "change": -24000,
      "changePct": -1.71,
      "open": 1406000,
      "high": 1429000,
      "low": 1362000,
      "decimals": 0,
      "asOf": "2026-12-18 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "collectedAt": "2026-12-20T06:11:23+09:00",
      "note": "",
      "marketCap": "67조 627억원"
    },
    {
      "id": "kr-005380",
      "group": "한국 시총 TOP 10",
      "name": "7. 현대차",
      "unit": "원",
      "value": 274500,
      "change": 9500,
      "changePct": 3.58,
      "open": 270000,
      "high": 278500,
      "low": 263500,
      "decimals": 0,
      "asOf": "2026-12-18 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "collectedAt": "2026-12-20T06:11:23+09:00",
      "note": "",
      "marketCap": "55조 8,516억원"
    },
    {
      "id": "kr-032830",
      "group": "한국 시총 TOP 10",
      "name": "8. 삼성생명",
      "unit": "원",
      "value": 265000,
      "change": 3000,
      "changePct": 1.15,
      "open": 266500,
      "high": 267000,
      "low": 259500,
      "decimals": 0,
      "asOf": "2026-12-18 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "collectedAt": "2026-12-20T06:11:23+09:00",
      "note": "",
      "marketCap": "53조원"
    },
    {
      "id": "kr-105560",
      "group": "한국 시총 TOP 10",
      "name": "9. KB금융",
      "unit": "원",
      "value": 138200,
      "change": 900,
      "changePct": 0.66,
      "open": 139300,
      "high": 140800,
      "low": 137100,
      "decimals": 0,
      "asOf": "2026-12-18 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "collectedAt": "2026-12-20T06:11:23+09:00",
      "note": "",
      "marketCap": "49조 178억원"
    },
    {
      "id": "kr-068270",
      "group": "한국 시총 TOP 10",
      "name": "10. 셀트리온",
      "unit": "원",
      "value": 211000,
      "change": -2500,
      "changePct": -1.17,
      "open": 215000,
      "high": 217000,
      "low": 207500,
      "decimals": 0,
      "asOf": "2026-12-18 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/068270"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/068270"
      },
      "collectedAt": "2026-12-20T06:11:23+09:00",
      "note": "",
      "marketCap": "48조 9,793억원"
    }
  ],
  "news": [
    {
      "title": "뉴욕증시, AI 불안 완화에 사흘째 상승 마감",
      "press": "Chosunbiz",
      "url": "https://news.google.com/rss/articles/CBMingFBVV95cUxONjQyVlE0WHhpYWoxb0d3OFRjMWQxdDZ3di0zck5qQXZsdWRpTDdKUXFYMWhDdi1La3BpSEFleklMNHZKaFJsempjVThBa0JxYnpVaWRuTHJGaFJwQzVRd2h2MzU3UXh3djdGYmpOUVdueVpQSGh3VXBVVzRKMXU2bmR0cnZybnJUcmd4S3Vfc0RFUE5wUnRRaDF0TURJZ9IBsgFBVV95cUxOX18zeDNWRU12QjRIWnhYWWo1QXA0b19OckhNUDZzU19obVk1Zmp4dll6WUpXdkpYZVZLLTFOZXhWam95RE80YlB4b0NmOTZrM3ZDaGJrcDZFbFBNZHJlN0JKb2xORkRMWE8tVFQ5WnRhWklmNDdwczVFcmZWbDdkTU5jLW1aMzVUZ0dudFFmM2kwYUh2NWMtUWxCeE9XVjBtdjZEUGM5OVUwVmVoYkV5cmFn?oc=5",
      "publishedAt": "2026-12-19",
      "collectedAt": "2026-12-20T06:11:23+09:00"
    },
    {
      "title": "[오늘의 글로벌마켓] 뉴욕증시, 기술주 강세 속 미 3대지수 일제히 1%대↑",
      "press": "오피니언뉴스",
      "url": "https://news.google.com/rss/articles/CBMickFVX3lxTE44OFhBYlZEcFZxQWVoNzNzX3pqS0FqeTloeGE4Y01JVWxvMTVKOUFHdTV0RnkzbGh3cjJRcUVleEQ4UGRDb3cyMmdkd242VHRGUnQ3TnEyZVN4N0E2d0VMZXo2YmtIcVpzdG4yRURobVRqQQ?oc=5",
      "publishedAt": "2026-12-19",
      "collectedAt": "2026-12-20T06:11:23+09:00"
    },
    {
      "title": "뉴욕증시, 기술주 강세에 사흘째 상승…나스닥 1.9%↑",
      "press": "글로벌경제신문",
      "url": "https://news.google.com/rss/articles/CBMibEFVX3lxTE1KZXRQcFFva0hhNEd5UGw2TldmZU1HOV9uVGxnSlJYWmgxVjJVWXgwOGtHb3d1emlmYWNEX1NjX09jSEgyTFNjUVZTNkRkdmdjelhRcW85QjRlMmpNd1FaZFJhZ1RxSl9MSHBTUNIBcEFVX3lxTE5NTVljWnhvYVBMbnBmQWp6Y2YzdkIwaUtJcnRjM0pBMl83b0JxQXBSOUVGZExaMFlsRUxZYjJYVy1iVF80Y19GeXUxalM3cGhDY0Q4cGlKX0RYcjdJVmJPVUxaZzQwbDU2RDRBeFZvSGs?oc=5",
      "publishedAt": "2026-12-19",
      "collectedAt": "2026-12-20T06:11:23+09:00"
    },
    {
      "title": "뉴욕증시, AI 불안 완화에 사흘째 상승…나스닥 1.9%↑(종합)",
      "press": "연합뉴스",
      "url": "https://news.google.com/rss/articles/CBMiW0FVX3lxTE1MQkxpQ0d2cTAyNC02al9PS2tMcnZma0t0TXd4Rzc5ZU5VNG1ia01uOXByeTZFMlB1c3FSUVlFcXE3c1dnM0RnaWNrWFduc3F0S2tRX1VZMTVyaDTSAWBBVV95cUxOV2d0MFBXbHFXU0t3Z2NfUnpMRnhkTUo2aEpWSHhDRXp1bGNsMFZjei1wYWFVY2gtdUU3WE4ySDBuRVREbEF5X3J0SGhLOGFpVmlMejdnVVljSGRUMTdwLXo?oc=5",
      "publishedAt": "2026-12-19",
      "collectedAt": "2026-12-20T06:11:23+09:00"
    },
    {
      "title": "뉴욕증시, 사흘 연속 상승 마감…나스닥 주간 5.5%↑",
      "press": "뉴스핌",
      "url": "https://news.google.com/rss/articles/CBMiXEFVX3lxTE5reGlYa05aT2t5NjZlWVVkM0hxWjBwcG9rbjlKLVVVZGQtQzFNemczVzlwbUxmaUl5a29NZ3FGU0lWTnhxbUpZX3RoVnRoZUEtR0l0YTBrdG9qYldV?oc=5",
      "publishedAt": "2026-12-19",
      "collectedAt": "2026-12-20T06:11:23+09:00"
    },
    {
      "title": "[뉴욕증시 마감] 미 소비심리 개선 속 3대 지수 사흘째 상승…보안주 강세",
      "press": "블록미디어",
      "url": "https://news.google.com/rss/articles/CBMiWEFVX3lxTE82c2hrUkJNeFlrTFNfektIRXB5UWhBRU9WVWlLRFY3bEZtN1c5bEVkNXBaSi1MNU5EczFTLVhwMnlmVjBteHNXR0ZSbUUwV2pSSGpCSnNoWjk?oc=5",
      "publishedAt": "2026-12-19",
      "collectedAt": "2026-12-20T06:11:23+09:00"
    },
    {
      "title": "뉴욕증시, 3거래일 연속 상승 마감…나스닥 1.92%↑",
      "press": "블루밍비트",
      "url": "https://news.google.com/rss/articles/CBMiUEFVX3lxTFBsREF0RFo3Z3lwNkRwYnBDeEc0RFo3WThnRDhzQ0tocURfNHRwTFRNSzY3U1lucmJ3Nl9UR2FfOThmUjhOODVuY0dVSmhBZEct?oc=5",
      "publishedAt": "2026-12-19",
      "collectedAt": "2026-12-20T06:11:23+09:00"
    },
    {
      "title": "뉴욕 증시 상승 마감 주요 지수 주간·연간 상승세 전환",
      "press": "뉴시스",
      "url": "https://news.google.com/rss/articles/CBMiYEFVX3lxTE9rdFJrRGVzQkJpNmw0YUhfdGdmTHpZakxmNnA0N2FlZDRxM3k0Mk1OejY3b3NMMERrMGZsRDRNVnE5MGo3WjItNE9JX3VGcDBOaTAyajVXYmg5b0hhVVJXQdIBeEFVX3lxTE4zMEtVT1plN0piT1llb0FDQ3hSampITi1ibmJSaW94a0dRQWZMTjZOMmtZQ3lhMy1GMEIxNjlrdFRUNkRPVGRNMkxmNURZRjZvalJzbGpBUWlTalVIM2FHQk1Ma3ZfaFpyYXB4RHFGb0lJNlFzYkUxcA?oc=5",
      "publishedAt": "2026-12-19",
      "collectedAt": "2026-12-20T06:11:23+09:00"
    },
    {
      "title": "[환율마감] 원·달러 상승 나흘만 148",
      "press": "이투데이",
      "url": "https://news.google.com/rss/articles/CBMiaEFVX3lxTFB5OWxIU3JiWFlHc181aHduZ3E2aFJvS0o4U3ZXWkdJd3NpUFFBQlFqZDhMMDVCNzNWMnhDYmg4Y0tRZm1ZbU5jODdrZC13MmJkdHBJTlN3eE81YlVOTG5MaDN3TE5FUG1t?oc=5",
      "publishedAt": "2026-12-18",
      "collectedAt": "2026-12-20T06:11:23+09:00"
    },
    {
      "title": "'달러화 약세'에 원·달러 환율 1338.1원 마감...이틀째 하락",
      "press": "베타뉴스",
      "url": "https://news.google.com/rss/articles/CBMiZEFVX3lxTE1oSVdMdE5yaFNCd0F3bzdtZ0ZxMS03OUFuRDZzemk2Z0lHWFFMRmZwb25SMW82aEZpMVpqdVJGQ1phRFU2dGVlZ1RhOTEwNktNQUQwWnZXTDV4a05qenlsNGVyRUs?oc=5",
      "publishedAt": "2026-12-18",
      "collectedAt": "2026-12-20T06:11:23+09:00"
    },
    {
      "title": "[외환-마감] 양방향 수급 소화하며 1,330원대로…6.70원↓",
      "press": "연합인포맥스",
      "url": "https://news.google.com/rss/articles/CBMicEFVX3lxTFBodnNJaGRiZjU3bk5UZlRtaTZGOXdkS3lGTllnb0J3R0k1SVZqMmM2TlRUdnRlN1FFVzhibHRrRW0teTliWU9xYzRuVHk1cTRpUXFnbi1HbmQzWkZXc2M3VFBONTE3SXdhYjd5RkR3NzfSAXRBVV95cUxNcE1ET0MyeTNrcHhmSXAyWUtxNTBoU1hCTGNPZFk2N3J0NU1veTBKbG54SjUxM1pZcjl3Q0tnOWxOVXFlQjI0M3YtcWhyZENXZTdYTWhRdGtZY2hIRDV5RVNNVDVydUZJN3JtR2NOOUk0VXc1WA?oc=5",
      "publishedAt": "2026-12-18",
      "collectedAt": "2026-12-20T06:11:23+09:00"
    },
    {
      "title": "[마감시황] 코스피 0.06% 소폭 하락, 5150.48 마감···3거래일 만에 상승세 멈춰",
      "press": "폴리뉴스 Polinews",
      "url": "https://news.google.com/rss/articles/CBMibkFVX3lxTE9GYklrYjl2dVlwNE5sbWRfaXhlTE1pODhkaTBPWDEwVkRTbVlycVlZWnhaTjZlTXpTbEVIN1g5SkFlc091V3NlbDFUeEZPM0tFcElLa1FGM0loLUhhMEN2UUU2eTFYUnlPZi1VMzR3?oc=5",
      "publishedAt": "2026-12-18",
      "collectedAt": "2026-12-20T06:11:23+09:00"
    },
    {
      "title": "Bill Ackman Owns 30 Million Uber Shares. Jim Cramer Says Avoid the Stock as Waymo and Tesla Robotaxis Close In",
      "press": "24/7 Wall St.",
      "url": "https://news.google.com/rss/articles/CBMi6AFBVV95cUxQcDZfdEFyYU0tb0RpYTlYZjZJT0xpQjJUZnc5Y0NWbFJqWFV2R1NseTJGaXBzOVV3RW4yZ3JpRF9XM2ZGQUZhbXpNSmRSU0gyZnlJcWRjaEM2eE9ZWnBDZDNFN3ZKam9QX0JyOEZiUlVDUVdyRUhfbm5DM3cwV0xYU19WajlVcnJiTVowNFJRajlFTXByQ2ZBQzQycnNMZVdBdXloaFdhWHBiTHF2QmZ2ZklULVB5OVhFUTl1SlROUHRpU3RuOWJxRTU0QXBNaEVCMW1aaUZIVFdzLS01SFJwZkdwZk5XckxR?oc=5",
      "publishedAt": "2026-12-20",
      "collectedAt": "2026-12-20T06:11:23+09:00"
    },
    {
      "title": "Nuclear Stock newcleo Soars 61% in a Day",
      "press": "24/7 Wall St.",
      "url": "https://news.google.com/rss/articles/CBMiiwFBVV95cUxNekRDbjZTZjhxQTNCMVRfakVueVNYRWxzVHVTUmc4ZFVuWl85NnZmWUpyczFDcVZERHViVExOMzBjbENKUVNFd3dTaDQ4RlJ4eEhkam1STkwwMkRJR2g1RkRhNTduLTdNTTNtUFVVTlh4WTlyMTJyZHBSNEQ2Q2Z5R01JYmo1MFhYR1dr?oc=5",
      "publishedAt": "2026-12-19",
      "collectedAt": "2026-12-20T06:11:23+09:00"
    },
    {
      "title": "Alphabet Stock Is 30% Off Its High Near Its Cheapest P/E in a Decade. Buy the Dip?",
      "press": "24/7 Wall St.",
      "url": "https://news.google.com/rss/articles/CBMiwAFBVV95cUxQSkpEWnlLN3hHNk40V1cyakg3dC16MENwQUxzZ2FjSEZMZko5VHZJVjFCSF95cl9Ed3l0YmFNZGtUdy1CbVNkTktOWDhYdmVFM2RaczFFMU45QUY5MWVlT3UwMlR6SWZZSXh1dFUxdDZvOHhKQVpqQzZyMXZXbnJKMXVQVndNUDlXMHpheExaN0RsVnl4Qk9VUFRyYXFEWmk4eG1SQXN5UnRnLXBWNUZSbE1ad3YwYS1KOXR5aV9qOFA?oc=5",
      "publishedAt": "2026-12-19",
      "collectedAt": "2026-12-20T06:11:23+09:00"
    }
  ]
};
