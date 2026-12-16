// 시황 현황판 숫자 파일 (GitHub Actions가 5분마다 자동 생성)
// - 시세: CNBC 시세 데이터(지연 시세일 수 있음), 뉴스: Google 뉴스 RSS
// - 가져오지 못한 지표는 이전 값을 그대로 두며, 그 값의 asOf·collectedAt이 함께 남는다.
window.MARKET_DATA = {
  "generatedAt": "2026-12-16T17:08:56+09:00",
  "metrics": [
    {
      "id": "kospi",
      "group": "주식",
      "name": "코스피",
      "unit": "pt",
      "value": 5039.69,
      "change": 29.65,
      "changePct": 0.59,
      "open": 4883.31,
      "high": 5079.62,
      "low": 4862.12,
      "asOf": "2026-12-16 종가 (한국 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "collectedAt": "2026-12-16T17:08:56+09:00",
      "note": ""
    },
    {
      "id": "kosdaq",
      "group": "주식",
      "name": "코스닥",
      "unit": "pt",
      "value": 732.52,
      "change": -8,
      "changePct": -1.08,
      "open": 731.76,
      "high": 736.87,
      "low": 723.65,
      "asOf": "2026-12-16 종가 (한국 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "collectedAt": "2026-12-16T17:08:56+09:00",
      "note": ""
    },
    {
      "id": "sp500",
      "group": "주식",
      "name": "S&P 500",
      "unit": "pt",
      "value": 6893.46,
      "change": -91.12,
      "changePct": -1.3,
      "open": 7019.08,
      "high": 7025.14,
      "low": 6893.32,
      "asOf": "2026-12-15 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "collectedAt": "2026-12-16T17:08:56+09:00",
      "note": ""
    },
    {
      "id": "nasdaq",
      "group": "주식",
      "name": "나스닥 종합",
      "unit": "pt",
      "value": 23106.43,
      "change": -202.32,
      "changePct": -0.87,
      "open": 23525.23,
      "high": 23543.52,
      "low": 23104.2,
      "asOf": "2026-12-15 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "collectedAt": "2026-12-16T17:08:56+09:00",
      "note": ""
    },
    {
      "id": "dow",
      "group": "주식",
      "name": "다우 존스",
      "unit": "pt",
      "value": 47713.51,
      "change": -786.04,
      "changePct": -1.62,
      "open": 48584.2,
      "high": 48714.05,
      "low": 47706.92,
      "asOf": "2026-12-15 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "collectedAt": "2026-12-16T17:08:56+09:00",
      "note": ""
    },
    {
      "id": "ndx",
      "group": "주식",
      "name": "나스닥 100",
      "unit": "pt",
      "value": 25728.48,
      "change": -223.15,
      "changePct": -0.86,
      "open": 26196.82,
      "high": 26245.02,
      "low": 25725.86,
      "asOf": "2026-12-15 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "collectedAt": "2026-12-16T17:08:56+09:00",
      "note": ""
    },
    {
      "id": "usdkrw",
      "group": "환율",
      "name": "원/달러 (USD)",
      "unit": "원",
      "value": 1350.05,
      "change": 10.35,
      "changePct": 0.77,
      "open": 1339.14,
      "high": 1356.58,
      "low": 1339.29,
      "asOf": "2026-12-16 03:08 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "collectedAt": "2026-12-16T17:08:56+09:00",
      "note": ""
    },
    {
      "id": "jpykrw",
      "group": "환율",
      "name": "원/엔 (100엔)",
      "unit": "원",
      "value": 832.38,
      "change": 4.43,
      "changePct": 0.54,
      "open": 827.6,
      "high": 838.46,
      "low": 827.47,
      "asOf": "2026-12-16 03:08 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "collectedAt": "2026-12-16T17:08:56+09:00",
      "note": ""
    },
    {
      "id": "eurkrw",
      "group": "환율",
      "name": "원/유로 (EUR)",
      "unit": "원",
      "value": 1449.14,
      "change": 7.35,
      "changePct": 0.51,
      "open": 1441.52,
      "high": 1458.72,
      "low": 1441.46,
      "asOf": "2026-12-16 03:08 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "collectedAt": "2026-12-16T17:08:56+09:00",
      "note": ""
    },
    {
      "id": "us10y",
      "group": "채권금리",
      "name": "미국 국채 10년",
      "unit": "%",
      "value": 4.843,
      "change": 0.004,
      "changePct": "확인 필요",
      "open": 4.823,
      "high": 4.859,
      "low": 4.819,
      "asOf": "2026-12-16 03:08 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "collectedAt": "2026-12-16T17:08:56+09:00",
      "note": "금리는 등락률 미사용"
    },
    {
      "id": "kr3y",
      "group": "채권금리",
      "name": "한국 국고채 3년",
      "unit": "%",
      "value": 3.478,
      "change": -0.037,
      "changePct": "확인 필요",
      "open": 3.482,
      "high": 3.521,
      "low": 3.469,
      "asOf": "2026-12-16 15:58 시세 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "collectedAt": "2026-12-16T17:08:56+09:00",
      "note": "금리는 등락률 미사용"
    },
    {
      "id": "krcorp3y",
      "group": "채권금리",
      "name": "한국 회사채 3년 (AA-)",
      "unit": "%",
      "value": 4.171,
      "change": -0.047,
      "changePct": "확인 필요",
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-16 일별 금리 (한국은행)",
      "source": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "ohlcSource": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "collectedAt": "2026-12-16T17:08:56+09:00",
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
      "asOf": "2026-12-14 일별 금리 (한국은행)",
      "source": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "ohlcSource": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "collectedAt": "2026-12-16T17:08:56+09:00",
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
      "collectedAt": "2026-12-16T17:08:56+09:00",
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
      "value": 3697.3,
      "change": -40.8,
      "changePct": -1.09,
      "open": 3725,
      "high": 3727.2,
      "low": 3690.5,
      "asOf": "2026-12-16 02:58 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "collectedAt": "2026-12-16T17:08:56+09:00",
      "note": ""
    },
    {
      "id": "silver",
      "group": "원자재",
      "name": "은",
      "unit": "달러/oz",
      "value": 42.55,
      "change": -0.78,
      "changePct": -1.81,
      "open": 42.98,
      "high": 43.02,
      "low": 42.15,
      "asOf": "2026-12-16 02:58 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "collectedAt": "2026-12-16T17:08:56+09:00",
      "note": ""
    },
    {
      "id": "wti",
      "group": "원자재",
      "name": "WTI 유가",
      "unit": "달러/배럴",
      "value": 76.5,
      "change": 0.42,
      "changePct": 0.55,
      "open": 76.1,
      "high": 76.75,
      "low": 75.81,
      "asOf": "2026-12-16 02:58 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "collectedAt": "2026-12-16T17:08:56+09:00",
      "note": ""
    },
    {
      "id": "btc",
      "group": "암호화폐",
      "name": "비트코인",
      "unit": "달러",
      "value": 44397.5,
      "change": -953.75,
      "changePct": -2.1,
      "open": 45366.75,
      "high": 45399,
      "low": 43890.25,
      "asOf": "2026-12-16 03:08 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "collectedAt": "2026-12-16T17:08:56+09:00",
      "note": ""
    },
    {
      "id": "eth",
      "group": "암호화폐",
      "name": "이더리움",
      "unit": "달러",
      "value": 1388.84,
      "change": -13.01,
      "changePct": -0.93,
      "open": 1401.5,
      "high": 1412.6,
      "low": 1374.55,
      "asOf": "2026-12-16 03:08 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "collectedAt": "2026-12-16T17:08:56+09:00",
      "note": ""
    },
    {
      "id": "bnb",
      "group": "암호화폐",
      "name": "BNB",
      "unit": "달러",
      "value": 430.52,
      "change": 10.28,
      "changePct": 2.45,
      "open": 420.24,
      "high": 439.95,
      "low": 417.57,
      "asOf": "2026-12-16 17:09 시세 (한국 시간, 24시간 기준)",
      "source": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "ohlcSource": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "collectedAt": "2026-12-16T17:08:56+09:00",
      "note": "USDT 기준 시세"
    },
    {
      "id": "us-aapl",
      "group": "미국 시총 TOP 10",
      "name": "1. 애플 · AAPL",
      "unit": "달러",
      "value": 327.68,
      "change": -4.99,
      "changePct": -1.5,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-15 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "collectedAt": "2026-12-16T17:08:56+09:00",
      "note": "",
      "marketCap": "4.76조 달러"
    },
    {
      "id": "us-googl",
      "group": "미국 시총 TOP 10",
      "name": "2. 알파벳 · GOOGL",
      "unit": "달러",
      "value": 262.57,
      "change": -4.02,
      "changePct": -1.51,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-15 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "collectedAt": "2026-12-16T17:08:56+09:00",
      "note": "",
      "marketCap": "3.15조 달러"
    },
    {
      "id": "us-msft",
      "group": "미국 시총 TOP 10",
      "name": "3. 마이크로소프트 · MSFT",
      "unit": "달러",
      "value": 422.28,
      "change": -5.91,
      "changePct": -1.38,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-15 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "collectedAt": "2026-12-16T17:08:56+09:00",
      "note": "",
      "marketCap": "3.14조 달러"
    },
    {
      "id": "us-nvda",
      "group": "미국 시총 TOP 10",
      "name": "4. 엔비디아 · NVDA",
      "unit": "달러",
      "value": 119.22,
      "change": -4.4,
      "changePct": -3.56,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-15 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "collectedAt": "2026-12-16T17:08:56+09:00",
      "note": "",
      "marketCap": "2.86조 달러"
    },
    {
      "id": "us-amzn",
      "group": "미국 시총 TOP 10",
      "name": "5. 아마존 · AMZN",
      "unit": "달러",
      "value": 250.87,
      "change": -2.41,
      "changePct": -0.95,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-15 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "collectedAt": "2026-12-16T17:08:56+09:00",
      "note": "",
      "marketCap": "2.71조 달러"
    },
    {
      "id": "us-meta",
      "group": "미국 시총 TOP 10",
      "name": "6. 메타 · META",
      "unit": "달러",
      "value": 657.72,
      "change": -1.42,
      "changePct": -0.22,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-15 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "collectedAt": "2026-12-16T17:08:56+09:00",
      "note": "",
      "marketCap": "1.71조 달러"
    },
    {
      "id": "us-tsla",
      "group": "미국 시총 TOP 10",
      "name": "7. 테슬라 · TSLA",
      "unit": "달러",
      "value": 366.18,
      "change": 3.61,
      "changePct": 1,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-15 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "collectedAt": "2026-12-16T17:08:56+09:00",
      "note": "",
      "marketCap": "1.45조 달러"
    },
    {
      "id": "us-lly",
      "group": "미국 시총 TOP 10",
      "name": "8. 일라이 릴리 · LLY",
      "unit": "달러",
      "value": 1347.48,
      "change": -15.87,
      "changePct": -1.16,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-15 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "collectedAt": "2026-12-16T17:08:56+09:00",
      "note": "",
      "marketCap": "1.27조 달러"
    },
    {
      "id": "us-brkb",
      "group": "미국 시총 TOP 10",
      "name": "9. 버크셔 해서웨이 · BRK.B",
      "unit": "달러",
      "value": 554.25,
      "change": -7.13,
      "changePct": -1.27,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-15 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "collectedAt": "2026-12-16T17:08:56+09:00",
      "note": "",
      "marketCap": "1.20조 달러"
    },
    {
      "id": "us-wmt",
      "group": "미국 시총 TOP 10",
      "name": "10. 월마트 · WMT",
      "unit": "달러",
      "value": 120.36,
      "change": -2.24,
      "changePct": -1.83,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-15 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/WMT"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/WMT"
      },
      "collectedAt": "2026-12-16T17:08:56+09:00",
      "note": "",
      "marketCap": "9,531억 달러"
    },
    {
      "id": "kr-005930",
      "group": "한국 시총 TOP 10",
      "name": "1. 삼성전자",
      "unit": "원",
      "value": 173700,
      "change": 2000,
      "changePct": 1.16,
      "open": 170000,
      "high": 175100,
      "low": 166700,
      "decimals": 0,
      "asOf": "2026-12-16 17:08 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "collectedAt": "2026-12-16T17:08:56+09:00",
      "note": "",
      "marketCap": "1,015조 4,986억원"
    },
    {
      "id": "kr-000660",
      "group": "한국 시총 TOP 10",
      "name": "2. SK하이닉스",
      "unit": "원",
      "value": 1177000,
      "change": 22000,
      "changePct": 1.9,
      "open": 1137000,
      "high": 1199000,
      "low": 1101000,
      "decimals": 0,
      "asOf": "2026-12-16 17:08 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "collectedAt": "2026-12-16T17:08:56+09:00",
      "note": "",
      "marketCap": "831조 9,025억원"
    },
    {
      "id": "kr-402340",
      "group": "한국 시총 TOP 10",
      "name": "3. SK스퀘어",
      "unit": "원",
      "value": 704000,
      "change": 26000,
      "changePct": 3.83,
      "open": 661000,
      "high": 714000,
      "low": 643000,
      "decimals": 0,
      "asOf": "2026-12-16 17:08 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "collectedAt": "2026-12-16T17:08:56+09:00",
      "note": "",
      "marketCap": "92조 8,745억원"
    },
    {
      "id": "kr-373220",
      "group": "한국 시총 TOP 10",
      "name": "4. LG에너지솔루션",
      "unit": "원",
      "value": 358000,
      "change": 9500,
      "changePct": 2.73,
      "open": 346000,
      "high": 362500,
      "low": 339500,
      "decimals": 0,
      "asOf": "2026-12-16 17:08 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "collectedAt": "2026-12-16T17:08:56+09:00",
      "note": "",
      "marketCap": "83조 7,720억원"
    },
    {
      "id": "kr-009150",
      "group": "한국 시총 TOP 10",
      "name": "5. 삼성전기",
      "unit": "원",
      "value": 944000,
      "change": 35000,
      "changePct": 3.85,
      "open": 886000,
      "high": 960000,
      "low": 868000,
      "decimals": 0,
      "asOf": "2026-12-16 17:08 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "collectedAt": "2026-12-16T17:08:56+09:00",
      "note": "",
      "marketCap": "70조 5,108억원"
    },
    {
      "id": "kr-207940",
      "group": "한국 시총 TOP 10",
      "name": "6. 삼성바이오로직스",
      "unit": "원",
      "value": 1399000,
      "change": -26000,
      "changePct": -1.82,
      "open": 1413000,
      "high": 1422000,
      "low": 1366000,
      "decimals": 0,
      "asOf": "2026-12-16 17:08 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "collectedAt": "2026-12-16T17:08:56+09:00",
      "note": "",
      "marketCap": "67조 9,368억원"
    },
    {
      "id": "kr-005380",
      "group": "한국 시총 TOP 10",
      "name": "7. 현대차",
      "unit": "원",
      "value": 265000,
      "change": -4000,
      "changePct": -1.49,
      "open": 266000,
      "high": 268000,
      "low": 259000,
      "decimals": 0,
      "asOf": "2026-12-16 17:08 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "collectedAt": "2026-12-16T17:08:56+09:00",
      "note": "",
      "marketCap": "53조 9,186억원"
    },
    {
      "id": "kr-068270",
      "group": "한국 시총 TOP 10",
      "name": "8. 셀트리온",
      "unit": "원",
      "value": 213000,
      "change": -2000,
      "changePct": -0.93,
      "open": 215000,
      "high": 215000,
      "low": 206000,
      "decimals": 0,
      "asOf": "2026-12-16 17:08 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/068270"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/068270"
      },
      "collectedAt": "2026-12-16T17:08:56+09:00",
      "note": "",
      "marketCap": "49조 4,435억원"
    },
    {
      "id": "kr-032830",
      "group": "한국 시총 TOP 10",
      "name": "9. 삼성생명",
      "unit": "원",
      "value": 246000,
      "change": 2000,
      "changePct": 0.82,
      "open": 240500,
      "high": 248000,
      "low": 233000,
      "decimals": 0,
      "asOf": "2026-12-16 17:08 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "collectedAt": "2026-12-16T17:08:56+09:00",
      "note": "",
      "marketCap": "49조 2,000억원"
    },
    {
      "id": "kr-105560",
      "group": "한국 시총 TOP 10",
      "name": "10. KB금융",
      "unit": "원",
      "value": 135400,
      "change": 1400,
      "changePct": 1.04,
      "open": 134400,
      "high": 136800,
      "low": 128100,
      "decimals": 0,
      "asOf": "2026-12-16 17:08 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "collectedAt": "2026-12-16T17:08:56+09:00",
      "note": "",
      "marketCap": "48조 247억원"
    }
  ],
  "news": [
    {
      "title": "뉴욕 하락·미중 반도체 갈등 우려…닛케이 0.28%↓[Asia마감]",
      "press": "머니투데이",
      "url": "https://news.google.com/rss/articles/CBMiaEFVX3lxTFB1MnQ3ODdHcjJnSG1hQkdaTU5vdWNpLUpoVHh4OEdXWjN1enZmX05Xd21fN0tsWU5NSk1YMGtCODBnbTJoMFpBLXZaQ2FFa3NIZWpKbW9vM1RmRHhDU3RRVnZ4bXFld09X0gFuQVVfeXFMTUhHSG5Bbk1EMVk3VFpBWDRMbGZZRC03czZPQVc0bmkxRXBLcFpMUkRvaUVyUDlVR1ZOQVB2ZWhVNzNUQ0kzeEt0UVgwdWtPcTFyXzJrSUtZc1JRM05GTXZGRC1ZNjhUVkRKc2RnQ2c?oc=5",
      "publishedAt": "2026-12-16",
      "collectedAt": "2026-12-16T17:04:43+09:00"
    },
    {
      "title": "달러·원 환율 1350원 마감…외인 9거래일 연속 '팔자'(종합)",
      "press": "뉴스1",
      "url": "https://news.google.com/rss/articles/CBMiW0FVX3lxTE5IdnFRV1NKOU1ubFFIVENsajcwNUJ1eFN1ZVhrbERFaG1rXzdyT0dZOWsxaVVoaXRQNEFxemE3eDFYeG9NanlqT2tNVlJWeW5QSkRKa3g0dnhWdEU?oc=5",
      "publishedAt": "2026-12-16",
      "collectedAt": "2026-12-16T17:04:43+09:00"
    },
    {
      "title": "코스피, 반도체 반등에 5000선 회복…외국인 9일째 '팔자' [fn마감시황]",
      "press": "파이낸셜뉴스",
      "url": "https://news.google.com/rss/articles/CBMiWkFVX3lxTFA2a1EtXzBqa1RxaUFOWEJGODFPT05TMG1seE1lSUpzWk82Wll0U2N3WFJJNE82MC1kZzRkMk81U3lPTmpKVE13ZGplQWJScXd4ZV9lUWo1Nk9jUQ?oc=5",
      "publishedAt": "2026-12-16",
      "collectedAt": "2026-12-16T17:04:43+09:00"
    },
    {
      "title": "[마감시황] 코스피, 2%대 급락 딛고 5000선 사수…반도체주 반등에 상승 마감",
      "press": "아주경제",
      "url": "https://news.google.com/rss/articles/CBMiWkFVX3lxTE84bHZqbGYwSjQ2OTYyUV92Nll3M1V0UzdkTVh2OHdLOGI3eUFNOW1EeHlhUTJIWi15VUVPeHY0SmZFcUZYTXdSVUZreXV5MW5hbTVNYk1PTGZjZ9IBWEFVX3lxTE5qaWppS3c0OUVnSzB3NWVzbGJHSVZVT3lHQmF4dzNQZXZEUWxFTWtEdnRhVWt2c3IwenJ3ZUlHYThvWndMMjBLa3ZfYzV6bi1OZGExWGZwbHA?oc=5",
      "publishedAt": "2026-12-16",
      "collectedAt": "2026-12-16T17:04:43+09:00"
    },
    {
      "title": "[마감시황] 코스피, 저가 매수세에 0.59% 반등...코스닥은 1.08% 하락",
      "press": "한양경제",
      "url": "https://news.google.com/rss/articles/CBMickFVX3lxTE1BdDVaQ0RxOWwxMkZoUmJjYWZvOFVyZkhQdS1ZdWJRbE1mbk1mSklxMmt0WnlIYkRZeEJzeW0xQ3JXSTloZnBuZFRVd0RPX2VZU0Y4OHhWbmVUd0tCZmEzR3pLQ1Q0eEM3MU5FRFNHdmwzZw?oc=5",
      "publishedAt": "2026-12-16",
      "collectedAt": "2026-12-16T17:04:43+09:00"
    },
    {
      "title": "코스피, 외국인 순매도에도 5000선 지켜내…코스닥은 하락 [마감시황]",
      "press": "에너지경제신문",
      "url": "https://news.google.com/rss/articles/CBMiY0FVX3lxTE9mQVNzbl82NFR0dDhpM1RvUHZhUEN2dEVEVmlRMFN2V0dnNTh3NEhZOFJkMkVGSVRiNjNnZHJNTUdwTEFOZ0I4bFFXWDh5RTZDS1o3dWR4TDU5Q2NVa1I3N3pEQQ?oc=5",
      "publishedAt": "2026-12-16",
      "collectedAt": "2026-12-16T17:04:43+09:00"
    },
    {
      "title": "[마감시황] 삼전·닉스 반등에 코스피 소폭 상승…5000선 사수",
      "press": "신아일보",
      "url": "https://news.google.com/rss/articles/CBMicEFVX3lxTFBsOElLcnUtVGQtQ3pzTUdNWmV6STBsa1NoNWtNVlYwaFcxVll5Yi1WbnFwQmdFVkllUGlPSm5BZzc1bXlXSWJaV0Y3ZEd4ZHVIdmFtalk0MXd6alhhOGl3ZFpTZDZ5Qjg0Rjlyc2ZJbGo?oc=5",
      "publishedAt": "2026-12-16",
      "collectedAt": "2026-12-16T17:04:43+09:00"
    },
    {
      "title": "(마감시황) 코스피, 저가 매수세에 5,000선 회복…코스닥은 1%대 하락",
      "press": "뉴스투데이",
      "url": "https://news.google.com/rss/articles/CBMiXkFVX3lxTE5jSUdzMURkNTZ5dVpxZUhNSVdMLVlPRkdxMDc4dlFLNjlnY0ZTS05tUktnaEllZWEyM01VMy1vTldOa0t2UjRXT2wycWJIeDZlRzl2RndGUFlQTUhBUFE?oc=5",
      "publishedAt": "2026-12-16",
      "collectedAt": "2026-12-16T17:04:43+09:00"
    },
    {
      "title": "[마감시황] 코스피, 29.65포인트(+0.59%) 오른 5039.69 마감",
      "press": "라이센스뉴스",
      "url": "https://news.google.com/rss/articles/CBMia0FVX3lxTE9ZSEtlTjN5MmNUQzRZNFBObFN2c2oyTHF6TmRlcHJlTGpqWnFHOWxIanlBZUc0Z3ZDY0I4cURtY2R0SUp5aXk0NXRJQ3dFUGMtZ0pTQ0NvMU1hMG1EQzBHWFlUSjh1Nm9rTXBR?oc=5",
      "publishedAt": "2026-12-16",
      "collectedAt": "2026-12-16T17:04:43+09:00"
    },
    {
      "title": "[마감시황] 삼전닉스 상승에 코스피 0.59↑…반등에도 589종목 하락",
      "press": "뉴스핌",
      "url": "https://news.google.com/rss/articles/CBMiXEFVX3lxTE5ZazhEc3FNTzhvMDFjOWgyM25JblhieDlQYXBDREcxRWp3VkhGd1FXWWo3UmRMR1hWYlgzOEdoSUJ2R2VCdDVRdFBmVVBPbFFKZk1Jd0FBbi1SRzR1?oc=5",
      "publishedAt": "2026-12-16",
      "collectedAt": "2026-12-16T17:04:43+09:00"
    },
    {
      "title": "[시황발자국] 12월 16일(수) 마감시황 : 코스피 4,862선 딛고 5,039(+0.59%) 극적 반전! 코스닥 732(-1.08%) 내일 전략",
      "press": "네이버 프리미엄콘텐츠",
      "url": "https://news.google.com/rss/articles/CBMiiAFBVV95cUxOMDExZmRtdmwyMTdvRmU4blVTbThPaWNiLXJZTHQwMDduWkdtQ0tlSlF4dGpvbTMtblI5bmV3dVRNSXUyb1d1c2FwMHJMWU1XTnBER1o2dTJWcXdycDZmb1Fld0xlNktsMFEtLTRaSno2Nl93MjdaOUlmS3hyYUFSVEc1dEg1R0pn?oc=5",
      "publishedAt": "2026-12-16",
      "collectedAt": "2026-12-16T17:04:43+09:00"
    },
    {
      "title": "[마감시황] '삼전닉스' 반등에 코스피 5030선 마감…보안·로봇주는 급락",
      "press": "한국경제",
      "url": "https://news.google.com/rss/articles/CBMiWkFVX3lxTE4tTk9RM0hiTWpnYmxUeVB2M0Fxek9jN0pyeHp1TzZaRHQ2SFlDMjdTUTFfa3lYWDRENDE0MzktQkNyLXBZeThSMnc0cDEtbURiNi1oNWo2eWZoUQ?oc=5",
      "publishedAt": "2026-12-16",
      "collectedAt": "2026-12-16T17:04:43+09:00"
    },
    {
      "title": "Oracle jumps but US stocks close down as energy shares weigh",
      "press": "Reuters",
      "url": "https://news.google.com/rss/articles/CBMipgFBVV95cUxQT3A3Tl9NbTNHdExmQUhVQ1pIOUdqbFJtZFpPcjQydnBYTlpVdkktaHFiZE5DOV9SRGE3RXhtZUN2OHNnMjlYeThDZVJieUEzTXBmWkFPUm81WFFBQ0QyUlhlODZFQ0x3QVVWZDJQNmVhRTI4Mzk1LUd3RlZwRmw0eFZ5NENHUjZhdlBWWV8xMS1VWm5LWWd5MWYtZl9fZzlJTUZxNFN3?oc=5",
      "publishedAt": "2026-12-16",
      "collectedAt": "2026-12-16T17:04:43+09:00"
    },
    {
      "title": "Another ugly day on Wall Street as rally fizzles out",
      "press": "Yahoo Finance Singapore",
      "url": "https://news.google.com/rss/articles/CBMigAFBVV95cUxQLXFfblpnRVBhVHdsSU40TEJ0d2NVeE9DZUZ1WGtiOGxhNldETjRxa1M2ck1HSHV6OWVUTUFnNy1PWlNqZVQ3NHJzdTFCMkktM0o3ZE84UFVPbVVnbTUxaWJhZGs2MlJtU3hxam1WSm9OZ2tpOTMyWFVwWlA3U2pSbg?oc=5",
      "publishedAt": "2026-12-16",
      "collectedAt": "2026-12-16T17:04:43+09:00"
    },
    {
      "title": "Stocks fall again on Wall Street as Big Tech remains unsteady",
      "press": "Pittsburgh Post-Gazette",
      "url": "https://news.google.com/rss/articles/CBMirgFBVV95cUxPUUVFbW9NTDEtd3VnbUVZcW8zWmdEOEhqR2J5X09sZWRuLWxHTi1pODdJb3dsVE93VzI2RHZFZEhNRmxvMVhzUnp4dVlEanUwY2c1OGVUTkJOZ045dzdlMGlpMTNKWGM1em95Skk3aXdaUHdycXFITEdibUpiVWFKdjdacGFIZFk4eVdQM1FLUkxZbXV5enFTR3R4TmowcG56TmhPMTMzMDl3eWE5ZHc?oc=5",
      "publishedAt": "2026-12-16",
      "collectedAt": "2026-12-16T17:04:43+09:00"
    }
  ]
};
