// 시황 현황판 숫자 파일 (GitHub Actions가 5분마다 자동 생성)
// - 시세: CNBC 시세 데이터(지연 시세일 수 있음), 뉴스: Google 뉴스 RSS
// - 가져오지 못한 지표는 이전 값을 그대로 두며, 그 값의 asOf·collectedAt이 함께 남는다.
window.MARKET_DATA = {
  "generatedAt": "2026-12-16T12:46:31+09:00",
  "metrics": [
    {
      "id": "kospi",
      "group": "주식",
      "name": "코스피",
      "unit": "pt",
      "value": 5032.21,
      "change": 22.17,
      "changePct": 0.44,
      "open": 4883.31,
      "high": 5052.71,
      "low": 4862.12,
      "asOf": "2026-12-16 12:26 장중 (한국 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "collectedAt": "2026-12-16T12:46:31+09:00",
      "note": ""
    },
    {
      "id": "kosdaq",
      "group": "주식",
      "name": "코스닥",
      "unit": "pt",
      "value": 731.79,
      "change": -8.73,
      "changePct": -1.18,
      "open": 731.76,
      "high": 735.59,
      "low": 723.65,
      "asOf": "2026-12-16 12:26 장중 (한국 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "collectedAt": "2026-12-16T12:46:31+09:00",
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
      "asOf": "2026-12-15 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "collectedAt": "2026-12-16T12:46:31+09:00",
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
      "asOf": "2026-12-15 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "collectedAt": "2026-12-16T12:46:31+09:00",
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
      "asOf": "2026-12-15 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "collectedAt": "2026-12-16T12:46:31+09:00",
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
      "asOf": "2026-12-15 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "collectedAt": "2026-12-16T12:46:31+09:00",
      "note": ""
    },
    {
      "id": "usdkrw",
      "group": "환율",
      "name": "원/달러 (USD)",
      "unit": "원",
      "value": 1352.02,
      "change": 12.32,
      "changePct": 0.92,
      "open": 1339.14,
      "high": 1356.58,
      "low": 1339.29,
      "asOf": "2026-12-15 22:46 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "collectedAt": "2026-12-16T12:46:31+09:00",
      "note": ""
    },
    {
      "id": "jpykrw",
      "group": "환율",
      "name": "원/엔 (100엔)",
      "unit": "원",
      "value": 834.84,
      "change": 6.89,
      "changePct": 0.83,
      "open": 827.6,
      "high": 838.46,
      "low": 827.47,
      "asOf": "2026-12-15 22:46 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "collectedAt": "2026-12-16T12:46:31+09:00",
      "note": ""
    },
    {
      "id": "eurkrw",
      "group": "환율",
      "name": "원/유로 (EUR)",
      "unit": "원",
      "value": 1452.07,
      "change": 10.28,
      "changePct": 0.71,
      "open": 1441.52,
      "high": 1458.72,
      "low": 1441.46,
      "asOf": "2026-12-15 22:46 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "collectedAt": "2026-12-16T12:46:31+09:00",
      "note": ""
    },
    {
      "id": "us10y",
      "group": "채권금리",
      "name": "미국 국채 10년",
      "unit": "%",
      "value": 4.855,
      "change": 0.016,
      "changePct": "확인 필요",
      "open": 4.823,
      "high": 4.857,
      "low": 4.819,
      "asOf": "2026-12-15 22:44 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "collectedAt": "2026-12-16T12:46:31+09:00",
      "note": "금리는 등락률 미사용"
    },
    {
      "id": "kr3y",
      "group": "채권금리",
      "name": "한국 국고채 3년",
      "unit": "%",
      "value": 3.503,
      "change": -0.012,
      "changePct": "확인 필요",
      "open": 3.482,
      "high": 3.503,
      "low": 3.482,
      "asOf": "2026-12-16 12:34 시세 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "collectedAt": "2026-12-16T12:46:31+09:00",
      "note": "금리는 등락률 미사용"
    },
    {
      "id": "krcorp3y",
      "group": "채권금리",
      "name": "한국 회사채 3년 (AA-)",
      "unit": "%",
      "value": 4.218,
      "change": -0.031,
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
      "collectedAt": "2026-12-16T12:46:31+09:00",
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
      "asOf": "2026-12-13 일별 금리 (한국은행)",
      "source": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "ohlcSource": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "collectedAt": "2026-12-16T12:46:31+09:00",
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
      "collectedAt": "2026-12-16T12:46:31+09:00",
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
      "value": 3705.4,
      "change": -32.7,
      "changePct": -0.87,
      "open": 3725,
      "high": 3727.2,
      "low": 3690.5,
      "asOf": "2026-12-15 22:36 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "collectedAt": "2026-12-16T12:46:31+09:00",
      "note": ""
    },
    {
      "id": "silver",
      "group": "원자재",
      "name": "은",
      "unit": "달러/oz",
      "value": 42.77,
      "change": -0.56,
      "changePct": -1.29,
      "open": 42.98,
      "high": 43.02,
      "low": 42.15,
      "asOf": "2026-12-15 22:36 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "collectedAt": "2026-12-16T12:46:31+09:00",
      "note": ""
    },
    {
      "id": "wti",
      "group": "원자재",
      "name": "WTI 유가",
      "unit": "달러/배럴",
      "value": 76.69,
      "change": 0.61,
      "changePct": 0.8,
      "open": 76.1,
      "high": 76.75,
      "low": 75.81,
      "asOf": "2026-12-15 22:36 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "collectedAt": "2026-12-16T12:46:31+09:00",
      "note": ""
    },
    {
      "id": "btc",
      "group": "암호화폐",
      "name": "비트코인",
      "unit": "달러",
      "value": 44724.14,
      "change": -1773.61,
      "changePct": -3.81,
      "open": 46476.75,
      "high": 46500,
      "low": 43641.75,
      "asOf": "2026-12-15 22:46 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "collectedAt": "2026-12-16T12:46:31+09:00",
      "note": ""
    },
    {
      "id": "eth",
      "group": "암호화폐",
      "name": "이더리움",
      "unit": "달러",
      "value": 1398.89,
      "change": -33.23,
      "changePct": -2.32,
      "open": 1431.14,
      "high": 1431.14,
      "low": 1350.84,
      "asOf": "2026-12-15 22:46 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "collectedAt": "2026-12-16T12:46:31+09:00",
      "note": ""
    },
    {
      "id": "bnb",
      "group": "암호화폐",
      "name": "BNB",
      "unit": "달러",
      "value": 434.34,
      "change": 0.63,
      "changePct": 0.14,
      "open": 433.71,
      "high": 439.95,
      "low": 417.57,
      "asOf": "2026-12-16 12:46 시세 (한국 시간, 24시간 기준)",
      "source": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "ohlcSource": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "collectedAt": "2026-12-16T12:46:31+09:00",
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
      "collectedAt": "2026-12-16T12:46:31+09:00",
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
      "collectedAt": "2026-12-16T12:46:31+09:00",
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
      "collectedAt": "2026-12-16T12:46:31+09:00",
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
      "collectedAt": "2026-12-16T12:46:31+09:00",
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
      "collectedAt": "2026-12-16T12:46:31+09:00",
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
      "collectedAt": "2026-12-16T12:46:31+09:00",
      "note": "",
      "marketCap": "1.71조 달러"
    },
    {
      "id": "us-avgo",
      "group": "미국 시총 TOP 10",
      "name": "7. 브로드컴 · AVGO",
      "unit": "달러",
      "value": 349.95,
      "change": 1.83,
      "changePct": 0.53,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-15 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "collectedAt": "2026-12-16T12:46:31+09:00",
      "note": "",
      "marketCap": "1.67조 달러"
    },
    {
      "id": "us-tsla",
      "group": "미국 시총 TOP 10",
      "name": "8. 테슬라 · TSLA",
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
      "collectedAt": "2026-12-16T12:46:31+09:00",
      "note": "",
      "marketCap": "1.45조 달러"
    },
    {
      "id": "us-lly",
      "group": "미국 시총 TOP 10",
      "name": "9. 일라이 릴리 · LLY",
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
      "collectedAt": "2026-12-16T12:46:31+09:00",
      "note": "",
      "marketCap": "1.27조 달러"
    },
    {
      "id": "us-brkb",
      "group": "미국 시총 TOP 10",
      "name": "10. 버크셔 해서웨이 · BRK.B",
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
      "collectedAt": "2026-12-16T12:46:31+09:00",
      "note": "",
      "marketCap": "1.20조 달러"
    },
    {
      "id": "kr-005930",
      "group": "한국 시총 TOP 10",
      "name": "1. 삼성전자",
      "unit": "원",
      "value": 174000,
      "change": 2300,
      "changePct": 1.34,
      "open": 170000,
      "high": 174500,
      "low": 166700,
      "decimals": 0,
      "asOf": "2026-12-16 12:46 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "collectedAt": "2026-12-16T12:46:31+09:00",
      "note": "",
      "marketCap": "1,017조 2,525억원"
    },
    {
      "id": "kr-000660",
      "group": "한국 시총 TOP 10",
      "name": "2. SK하이닉스",
      "unit": "원",
      "value": 1186000,
      "change": 31000,
      "changePct": 2.68,
      "open": 1137000,
      "high": 1190000,
      "low": 1101000,
      "decimals": 0,
      "asOf": "2026-12-16 12:46 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "collectedAt": "2026-12-16T12:46:31+09:00",
      "note": "",
      "marketCap": "838조 2,637억원"
    },
    {
      "id": "kr-402340",
      "group": "한국 시총 TOP 10",
      "name": "3. SK스퀘어",
      "unit": "원",
      "value": 710000,
      "change": 32000,
      "changePct": 4.72,
      "open": 661000,
      "high": 712000,
      "low": 643000,
      "decimals": 0,
      "asOf": "2026-12-16 12:46 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "collectedAt": "2026-12-16T12:46:31+09:00",
      "note": "",
      "marketCap": "93조 6,660억원"
    },
    {
      "id": "kr-373220",
      "group": "한국 시총 TOP 10",
      "name": "4. LG에너지솔루션",
      "unit": "원",
      "value": 358500,
      "change": 10000,
      "changePct": 2.87,
      "open": 346000,
      "high": 362500,
      "low": 339500,
      "decimals": 0,
      "asOf": "2026-12-16 12:46 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "collectedAt": "2026-12-16T12:46:31+09:00",
      "note": "",
      "marketCap": "83조 8,890억원"
    },
    {
      "id": "kr-009150",
      "group": "한국 시총 TOP 10",
      "name": "5. 삼성전기",
      "unit": "원",
      "value": 954000,
      "change": 45000,
      "changePct": 4.95,
      "open": 886000,
      "high": 960000,
      "low": 868000,
      "decimals": 0,
      "asOf": "2026-12-16 12:46 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "collectedAt": "2026-12-16T12:46:31+09:00",
      "note": "",
      "marketCap": "71조 2,578억원"
    },
    {
      "id": "kr-207940",
      "group": "한국 시총 TOP 10",
      "name": "6. 삼성바이오로직스",
      "unit": "원",
      "value": 1391000,
      "change": -34000,
      "changePct": -2.39,
      "open": 1413000,
      "high": 1422000,
      "low": 1366000,
      "decimals": 0,
      "asOf": "2026-12-16 12:46 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "collectedAt": "2026-12-16T12:46:31+09:00",
      "note": "",
      "marketCap": "67조 5,483억원"
    },
    {
      "id": "kr-005380",
      "group": "한국 시총 TOP 10",
      "name": "7. 현대차",
      "unit": "원",
      "value": 264500,
      "change": -4500,
      "changePct": -1.67,
      "open": 266000,
      "high": 268000,
      "low": 259000,
      "decimals": 0,
      "asOf": "2026-12-16 12:46 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "collectedAt": "2026-12-16T12:46:31+09:00",
      "note": "",
      "marketCap": "53조 8,169억원"
    },
    {
      "id": "kr-068270",
      "group": "한국 시총 TOP 10",
      "name": "8. 셀트리온",
      "unit": "원",
      "value": 214500,
      "change": -500,
      "changePct": -0.23,
      "open": 215000,
      "high": 215000,
      "low": 206000,
      "decimals": 0,
      "asOf": "2026-12-16 12:46 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/068270"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/068270"
      },
      "collectedAt": "2026-12-16T12:46:31+09:00",
      "note": "",
      "marketCap": "49조 7,917억원"
    },
    {
      "id": "kr-032830",
      "group": "한국 시총 TOP 10",
      "name": "9. 삼성생명",
      "unit": "원",
      "value": 247500,
      "change": 3500,
      "changePct": 1.43,
      "open": 240500,
      "high": 248000,
      "low": 233000,
      "decimals": 0,
      "asOf": "2026-12-16 12:46 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "collectedAt": "2026-12-16T12:46:31+09:00",
      "note": "",
      "marketCap": "49조 5,000억원"
    },
    {
      "id": "kr-105560",
      "group": "한국 시총 TOP 10",
      "name": "10. KB금융",
      "unit": "원",
      "value": 135000,
      "change": 1000,
      "changePct": 0.75,
      "open": 134400,
      "high": 136800,
      "low": 128100,
      "decimals": 0,
      "asOf": "2026-12-16 12:46 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "collectedAt": "2026-12-16T12:46:31+09:00",
      "note": "",
      "marketCap": "47조 8,828억원"
    }
  ],
  "news": [
    {
      "title": "[뉴욕 증시] 추가 긴축 우려에 3대 지수 이틀 연속 하락 마감…엔비디아 반토막",
      "press": "한양경제",
      "url": "https://news.google.com/rss/articles/CBMickFVX3lxTFA0cW5HT2lpLVo4NTQ1RHlLbjAxbzBndmtCcnR1WVdBZVRZZnk5OVhkS1UyU2hLM2hnZC1pcGJpdXNPRVcyd3FPZHJxTVRjZzJKQWp2cHJyYXUxMWRaVWNZQi0xN1NXaERWUW5mRDNCYW9FZw?oc=5",
      "publishedAt": "2026-12-16",
      "collectedAt": "2026-12-16T12:46:31+09:00"
    },
    {
      "title": "[오늘의 원화] 달러-원 1,339.9원 출발…전 거래일 마감보다 4.5원 낮게",
      "press": "토큰포스트",
      "url": "https://news.google.com/rss/articles/CBMiWEFVX3lxTE8td0xFVHZwdmZHYmQ2Q3pHTnoyZmRqRjZVWjlDbkVMNTh4ZEVuRVNKWm9MX200c2V5bzZSckhlRHhZMG1JRk9WSi1EODgzbWRCSmt0Njd4d0jSAV5BVV95cUxPWUpsYWhOb1M5WjFOMFRIRGVpM1ExS0JVNjhLY3hJX1JuX2p1R0FiSThEbUdZM3VxckVsaW1JS2RaM0xVa2g1aXlyQmNueGZPV3RVc2R0eXNqc2lJQlNB?oc=5",
      "publishedAt": "2026-12-16",
      "collectedAt": "2026-12-16T12:46:31+09:00"
    },
    {
      "title": "[굿모닝! 글로벌 뉴욕증시] AI 투자 우려 지속 및 Fed 추가 긴축 우려 등에 하락 마감",
      "press": "뉴스퀘스트",
      "url": "https://news.google.com/rss/articles/CBMib0FVX3lxTE14ZVRqNUVtTG9BaGkwalNuMU53VGZobUpXTWM3ckg4b2puSG0tYjZMM3ppTFA5YS1qTWVtVElCSkVHZFcwR1doUkFHVUxZMEsxRThZYnhmd1V0ZVVJYWI0Z0d6VFZzUDg2VmluclZmZw?oc=5",
      "publishedAt": "2026-12-16",
      "collectedAt": "2026-12-16T12:46:31+09:00"
    },
    {
      "title": "뉴욕증시, 인플레 우려에 하락⋯올해 상승분 전부 반납 [글로벌마켓 모닝 브리핑]",
      "press": "이투데이",
      "url": "https://news.google.com/rss/articles/CBMiVEFVX3lxTE53SVE1SzJOdmhMbVlXakhvaGdjai1ZNlgzTGlsZjJrakJLREpOdzZabmpIVEdOcWY2THlJXzBjZmprenNJNzJYU0tERW4ybUNIWGRUVw?oc=5",
      "publishedAt": "2026-12-16",
      "collectedAt": "2026-12-16T12:46:31+09:00"
    },
    {
      "title": "뉴욕증시, AI 자금조달 부담에 하락 마감",
      "press": "MBC 뉴스",
      "url": "https://news.google.com/rss/articles/CBMie0FVX3lxTE5IVS13cW5KczhuU2QtTk5GSGdrYmlYVVkwTmF4QUNNTkZIN0VhR1dWSVdXQzFmV2doeDdCMXR3SzY5RXI4VlpYaXRsYnExQWdsUExURFdWU0VEWEV2dzg5LWhWdnM5a0RBWGdzZ1lfWDJyRmpTUEhnMW5EONIBe0FVX3lxTE9GdEJvX09ZMFdudzZ4U3dJWVNkUjV1VmpnRnk4S3RfMHc4d3p2Mm9QUGVVQm5DUjhqZXRUZlF5MlEtNmhqVEhMY0dfYk44T3M1ZlFwalIybVBOeHRNSjZVckhHWGtYTEtVU3I2VU9xaGZsWEVUUW1JNFk1bw?oc=5",
      "publishedAt": "2026-12-16",
      "collectedAt": "2026-12-16T12:46:31+09:00"
    },
    {
      "title": "[오늘의 글로벌마켓] 뉴욕증시, 긴축 우려 및 AI 불확실성 속 미 3대지수 일제히 하락",
      "press": "오피니언뉴스",
      "url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE9BaDczczhGMGg1MWFYZC1oQTF6Vm5iVHViaVVkX19jdlJzZUdkUnBELVdTeXdka0tuMzZLblVJM0QzVHlQY2VfdGZCNDJtVmFXbm5odFdUTzRvWEh5OExFQkVnMUlkNmxhMjU4NmptVTQ?oc=5",
      "publishedAt": "2026-12-16",
      "collectedAt": "2026-12-16T12:46:31+09:00"
    },
    {
      "title": "[뉴욕증시 마감] 추가 긴축·AI 투자 우려에 일제히 하락…다우 1.62%↓",
      "press": "아주경제",
      "url": "https://news.google.com/rss/articles/CBMiWkFVX3lxTE5EaE9hMHdkUW5sS3hIaVVpLTZRVjVSLXF0dTU3TlpxOU5aZk5tcGVGdzBVaUs1TzM4YUNNQ05fZ2p5YjMzMFJJcXhkcVc0MFMzODFKUXo2OENTZ9IBWEFVX3lxTE9HV1lNVE5zTWIwekNLOHFLT0t6aFdnUUlKVnFYcExyNFdHQXZUbzlCT05fRlZ4amg2NFlzWnlSSFROdWVuQlAxTjdNQ0l5eDRHZE5ueGZzTHI?oc=5",
      "publishedAt": "2026-12-16",
      "collectedAt": "2026-12-16T12:46:31+09:00"
    },
    {
      "title": "물가 쇼크에 증시 휘청…엔비디아 올 최저 추락[뉴욕마감]",
      "press": "머니투데이",
      "url": "https://news.google.com/rss/articles/CBMiaEFVX3lxTFBkczJIbjF0bXJkMXRhM2tzNk5SelBSeXhnUWMyT2lMOHVMR01EbXpYaXhUYVMxOVZDWWJsRmhMX3FZcjBnQXptSFJCRHR6a0hwcjF6YUZiMkZWcWllbk1Wb3dNU0luSl9J0gFuQVVfeXFMTjR4cWZxYU9sRTF2blZiY0dDTllvbVo0V1BzMjM5NTNoXzBQcGNKYTFiMVFnOEhIbzFVaFJoRnhmbHZLZy1qS1JtZ1FaYjU1QVdBMWI0cEFfUjhMUU1wbTZkZ1dPelpLVG45YzhNU2c?oc=5",
      "publishedAt": "2026-12-16",
      "collectedAt": "2026-12-16T12:46:31+09:00"
    },
    {
      "title": "뉴욕증시, ‘추가 긴축 공포’에 급락…엔비디아 두 달 만에 반토막",
      "press": "뉴스로드",
      "url": "https://news.google.com/rss/articles/CBMia0FVX3lxTE9PRzk1XzhsalpYVGpXSTZ3WS1RU2VCUXNjVV85eTExWTdQY1NpSjZobnNNRVYtLTZtRl9lMFhZOWVURzJnc0U5Ri1tcnhjanQwb1ZYaXFsV0dUSktFZlhjamtzQTMtN19DNXYw0gFvQVVfeXFMTUhuRWNRZ1g0ZDdZUERqb09vM09FNldrdDQ5TW5jNS1waS1WS196Sk05ZGo4ai13R1ZSYnNIRVBSNzFOLWM4UU1Ob0tQS1ZOLVM0WXl0bTFlV09LNHJ6NDREVXkxOHBUUVRMQXRESzgw?oc=5",
      "publishedAt": "2026-12-16",
      "collectedAt": "2026-12-16T12:46:31+09:00"
    },
    {
      "title": "원·달러 환율 22.1원 급등, 1344.4원 마감",
      "press": "Traders Union",
      "url": "https://news.google.com/rss/articles/CBMingFBVV95cUxNLVpFaU5ubkN4R3JTcDRhNWVJYXNtRjBsUXZndWI2OUNQMVFkV1FQOUNqbFF0anMxQzZGdHdrVUxINE9zRHVVVEJfUnIzUlR1aVdEQk9XT1Njbm5hd19WdTE0b0JZSGRDR0tFQzJxUzl6ZFNwSWpiWGkwTTQwMDQtajBGYS15MlVJQmdXc2Uxdk1KODhDSVNWanhRX2lQZw?oc=5",
      "publishedAt": "2026-12-15",
      "collectedAt": "2026-12-16T12:46:31+09:00"
    },
    {
      "title": "코스피, 2.4% 내려 5,010 마감…5000선 턱걸이",
      "press": "이슈밸리",
      "url": "https://news.google.com/rss/articles/CBMibkFVX3lxTE00NHhtS1lyNjBQdmlGUzlka1hjRmNpem56T2lNbFVwY0hEemhKWWJUUU1ESVlQZ3UzY0ktcUJZcjNYMXAxSXRXdzU1SDkzSC1CeDFJMTVZQS1NN1V0Nk5yakI4elVSYjZDMVVKNzB3?oc=5",
      "publishedAt": "2026-12-15",
      "collectedAt": "2026-12-16T12:46:31+09:00"
    },
    {
      "title": "[마감시황] 코스피 2.36% 급락, 5010.04 마감…간신히 5000선 사수",
      "press": "폴리뉴스 Polinews",
      "url": "https://news.google.com/rss/articles/CBMibkFVX3lxTE03ZjZ3bVZiOXI1ODFXelJlbXNNYTFBSTQyWjFvak1aNDlSUlRmSnFtSUlQWURXUWdfR0NvSzBPemx2X0psNG1UZllyd2hOTFB4NDRqOEJIMHlMa3Ywb2hySmlkdW15N1NhMEFKYlN3?oc=5",
      "publishedAt": "2026-12-15",
      "collectedAt": "2026-12-16T12:46:31+09:00"
    },
    {
      "title": "Oracle jumps but US stocks close down as energy shares weigh",
      "press": "Reuters",
      "url": "https://news.google.com/rss/articles/CBMipgFBVV95cUxQT3A3Tl9NbTNHdExmQUhVQ1pIOUdqbFJtZFpPcjQydnBYTlpVdkktaHFiZE5DOV9SRGE3RXhtZUN2OHNnMjlYeThDZVJieUEzTXBmWkFPUm81WFFBQ0QyUlhlODZFQ0x3QVVWZDJQNmVhRTI4Mzk1LUd3RlZwRmw0eFZ5NENHUjZhdlBWWV8xMS1VWm5LWWd5MWYtZl9fZzlJTUZxNFN3?oc=5",
      "publishedAt": "2026-12-16",
      "collectedAt": "2026-12-16T12:46:31+09:00"
    },
    {
      "title": "Stock Market today, December 15, 2026: Dow Erases 2026 Gains as Oracle’s Rally Fails to Lift Wall Street, Gold at $3,695",
      "press": "Eurasia Business News",
      "url": "https://news.google.com/rss/articles/CBMi7gFBVV95cUxQVnVmOE9RbzhaTjVZVW1TdVVLS0w5cHJnWlpGS25zMmk4Uk50aXVQMkZITUdPSjFkUGtLMnA5Y3V4cDd4TWhhUnZfYURaRDVfRjMxc003UnBFajN1TkowQmRoR0wwYzFxdmdrQlIwc1dHNVNxM3Q1VXNUMG1hckVCenUzaGlQV0trRllVTlY0UEd3U08yVEpMS3ZJaThobDRjdlA4d1JSY0trWWlWS3E2UHBXUlgzc2dxeDB2dFdSUG1jYVFJTU9NcDNMUkQ3ZFN0RXB0NGdVU2l5NFlBeUVzanBkWWdhQUs1dTJCSVNB?oc=5",
      "publishedAt": "2026-12-16",
      "collectedAt": "2026-12-16T12:46:31+09:00"
    },
    {
      "title": "Another ugly day on Wall Street as rally fizzles out",
      "press": "Yahoo Finance Singapore",
      "url": "https://news.google.com/rss/articles/CBMigAFBVV95cUxQLXFfblpnRVBhVHdsSU40TEJ0d2NVeE9DZUZ1WGtiOGxhNldETjRxa1M2ck1HSHV6OWVUTUFnNy1PWlNqZVQ3NHJzdTFCMkktM0o3ZE84UFVPbVVnbTUxaWJhZGs2MlJtU3hxam1WSm9OZ2tpOTMyWFVwWlA3U2pSbg?oc=5",
      "publishedAt": "2026-12-16",
      "collectedAt": "2026-12-16T12:46:31+09:00"
    }
  ]
};
