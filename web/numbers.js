// 시황 현황판 숫자 파일 (GitHub Actions가 5분마다 자동 생성)
// - 시세: CNBC 시세 데이터(지연 시세일 수 있음), 뉴스: Google 뉴스 RSS
// - 가져오지 못한 지표는 이전 값을 그대로 두며, 그 값의 asOf·collectedAt이 함께 남는다.
window.MARKET_DATA = {
  "generatedAt": "2026-12-29T07:06:06+09:00",
  "metrics": [
    {
      "id": "kospi",
      "group": "주식",
      "name": "코스피",
      "unit": "pt",
      "value": 5139.09,
      "change": "확인 필요",
      "changePct": "확인 필요",
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-28 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "collectedAt": "2026-12-29T07:06:06+09:00",
      "note": ""
    },
    {
      "id": "kosdaq",
      "group": "주식",
      "name": "코스닥",
      "unit": "pt",
      "value": 737.7,
      "change": "확인 필요",
      "changePct": "확인 필요",
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-28 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "collectedAt": "2026-12-29T07:06:06+09:00",
      "note": ""
    },
    {
      "id": "sp500",
      "group": "주식",
      "name": "S&P 500",
      "unit": "pt",
      "value": 7418.97,
      "change": -11.96,
      "changePct": -0.16,
      "open": 7395,
      "high": 7422.55,
      "low": 7379.1,
      "asOf": "2026-12-28 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "collectedAt": "2026-12-29T07:06:06+09:00",
      "note": ""
    },
    {
      "id": "nasdaq",
      "group": "주식",
      "name": "나스닥 종합",
      "unit": "pt",
      "value": 25090.63,
      "change": -96.52,
      "changePct": -0.38,
      "open": 25031.82,
      "high": 25107.08,
      "low": 24879.4,
      "asOf": "2026-12-28 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "collectedAt": "2026-12-29T07:06:06+09:00",
      "note": ""
    },
    {
      "id": "dow",
      "group": "주식",
      "name": "다우 존스",
      "unit": "pt",
      "value": 50481.92,
      "change": -57.23,
      "changePct": -0.11,
      "open": 50455.94,
      "high": 50549.64,
      "low": 50309.73,
      "asOf": "2026-12-28 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "collectedAt": "2026-12-29T07:06:06+09:00",
      "note": ""
    },
    {
      "id": "ndx",
      "group": "주식",
      "name": "나스닥 100",
      "unit": "pt",
      "value": 27924.63,
      "change": -78.88,
      "changePct": -0.28,
      "open": 27814.03,
      "high": 27949.28,
      "low": 27651.71,
      "asOf": "2026-12-28 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "collectedAt": "2026-12-29T07:06:06+09:00",
      "note": ""
    },
    {
      "id": "usdkrw",
      "group": "환율",
      "name": "원/달러 (USD)",
      "unit": "원",
      "value": 1338.8,
      "change": 0.17,
      "changePct": 0.01,
      "open": 1339,
      "high": 1339.2,
      "low": 1338.95,
      "asOf": "2026-12-28 17:04 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "collectedAt": "2026-12-29T07:06:06+09:00",
      "note": ""
    },
    {
      "id": "jpykrw",
      "group": "환율",
      "name": "원/엔 (100엔)",
      "unit": "원",
      "value": 822.76,
      "change": 0.35,
      "changePct": 0.04,
      "open": 822.63,
      "high": 822.96,
      "low": 822.72,
      "asOf": "2026-12-28 17:05 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "collectedAt": "2026-12-29T07:06:06+09:00",
      "note": ""
    },
    {
      "id": "eurkrw",
      "group": "환율",
      "name": "원/유로 (EUR)",
      "unit": "원",
      "value": 1428.37,
      "change": 0.32,
      "changePct": 0.02,
      "open": 1427.92,
      "high": 1428.93,
      "low": 1428.69,
      "asOf": "2026-12-28 17:05 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "collectedAt": "2026-12-29T07:06:06+09:00",
      "note": ""
    },
    {
      "id": "us10y",
      "group": "채권금리",
      "name": "미국 국채 10년",
      "unit": "%",
      "value": 5.026,
      "change": -0.006,
      "changePct": "확인 필요",
      "open": 5.02,
      "high": 5.05,
      "low": 4.995,
      "asOf": "2026-12-28 17:05 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "collectedAt": "2026-12-29T07:06:06+09:00",
      "note": "금리는 등락률 미사용"
    },
    {
      "id": "kr3y",
      "group": "채권금리",
      "name": "한국 국고채 3년",
      "unit": "%",
      "value": 3.456,
      "change": 0,
      "changePct": "확인 필요",
      "open": 3.465,
      "high": 3.476,
      "low": 3.454,
      "asOf": "2026-12-28 16:15 시세 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "collectedAt": "2026-12-29T07:06:06+09:00",
      "note": "금리는 등락률 미사용"
    },
    {
      "id": "krcorp3y",
      "group": "채권금리",
      "name": "한국 회사채 3년 (AA-)",
      "unit": "%",
      "value": 4.139,
      "change": -0.004,
      "changePct": "확인 필요",
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-28 일별 금리 (한국은행)",
      "source": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "ohlcSource": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "collectedAt": "2026-12-29T07:06:06+09:00",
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
      "asOf": "2026-12-26 일별 금리 (한국은행)",
      "source": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "ohlcSource": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "collectedAt": "2026-12-29T07:06:06+09:00",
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
      "collectedAt": "2026-12-29T07:06:06+09:00",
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
      "value": 3607.4,
      "change": -39.3,
      "changePct": -1.08,
      "open": 3659.7,
      "high": 3659.9,
      "low": 3594.1,
      "asOf": "2026-12-28 16:55 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "collectedAt": "2026-12-29T07:06:06+09:00",
      "note": ""
    },
    {
      "id": "silver",
      "group": "원자재",
      "name": "은",
      "unit": "달러/oz",
      "value": 42.09,
      "change": -0.67,
      "changePct": -1.56,
      "open": 43.23,
      "high": 43.24,
      "low": 41.67,
      "asOf": "2026-12-28 16:55 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "collectedAt": "2026-12-29T07:06:06+09:00",
      "note": ""
    },
    {
      "id": "wti",
      "group": "원자재",
      "name": "WTI 유가",
      "unit": "달러/배럴",
      "value": 80.09,
      "change": -0.84,
      "changePct": -1.04,
      "open": 80.93,
      "high": 82.18,
      "low": 79.35,
      "asOf": "2026-12-28 16:55 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "collectedAt": "2026-12-29T07:06:06+09:00",
      "note": ""
    },
    {
      "id": "btc",
      "group": "암호화폐",
      "name": "비트코인",
      "unit": "달러",
      "value": 48632.75,
      "change": -1102.11,
      "changePct": -2.22,
      "open": 49734.86,
      "high": 49881,
      "low": 47670,
      "asOf": "2026-12-28 17:05 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "collectedAt": "2026-12-29T07:06:06+09:00",
      "note": ""
    },
    {
      "id": "eth",
      "group": "암호화폐",
      "name": "이더리움",
      "unit": "달러",
      "value": 1555.87,
      "change": -33.09,
      "changePct": -2.08,
      "open": 1588.48,
      "high": 1594.09,
      "low": 1521.96,
      "asOf": "2026-12-28 17:06 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "collectedAt": "2026-12-29T07:06:06+09:00",
      "note": ""
    },
    {
      "id": "bnb",
      "group": "암호화폐",
      "name": "BNB",
      "unit": "달러",
      "value": 460.4,
      "change": -7.2,
      "changePct": -1.54,
      "open": 467.6,
      "high": 469.2,
      "low": 451.6,
      "asOf": "2026-12-29 07:06 시세 (한국 시간, 24시간 기준)",
      "source": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "ohlcSource": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "collectedAt": "2026-12-29T07:06:06+09:00",
      "note": "USDT 기준 시세"
    },
    {
      "id": "us-aapl",
      "group": "미국 시총 TOP 10",
      "name": "1. 애플 · AAPL",
      "unit": "달러",
      "value": 343.76,
      "change": -1.91,
      "changePct": -0.55,
      "open": 346.92,
      "high": 347.99,
      "low": 342.7,
      "asOf": "2026-12-28 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "collectedAt": "2026-12-29T07:06:06+09:00",
      "note": "",
      "marketCap": "5.00조 달러"
    },
    {
      "id": "us-googl",
      "group": "미국 시총 TOP 10",
      "name": "2. 알파벳 · GOOGL",
      "unit": "달러",
      "value": 290.16,
      "change": -2.75,
      "changePct": -0.94,
      "open": 289.3,
      "high": 291.13,
      "low": 287.11,
      "asOf": "2026-12-28 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "collectedAt": "2026-12-29T07:06:06+09:00",
      "note": "",
      "marketCap": "3.48조 달러"
    },
    {
      "id": "us-msft",
      "group": "미국 시총 TOP 10",
      "name": "3. 마이크로소프트 · MSFT",
      "unit": "달러",
      "value": 463.73,
      "change": -2.9,
      "changePct": -0.62,
      "open": 465.92,
      "high": 467.08,
      "low": 461.62,
      "asOf": "2026-12-28 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "collectedAt": "2026-12-29T07:06:06+09:00",
      "note": "",
      "marketCap": "3.44조 달러"
    },
    {
      "id": "us-nvda",
      "group": "미국 시총 TOP 10",
      "name": "4. 엔비디아 · NVDA",
      "unit": "달러",
      "value": 141.85,
      "change": 0.02,
      "changePct": 0.01,
      "open": 138.66,
      "high": 142.29,
      "low": 137.71,
      "asOf": "2026-12-28 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "collectedAt": "2026-12-29T07:06:06+09:00",
      "note": "",
      "marketCap": "3.40조 달러"
    },
    {
      "id": "us-amzn",
      "group": "미국 시총 TOP 10",
      "name": "5. 아마존 · AMZN",
      "unit": "달러",
      "value": 274.04,
      "change": -0.17,
      "changePct": -0.06,
      "open": 272.14,
      "high": 274.95,
      "low": 271.9,
      "asOf": "2026-12-28 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "collectedAt": "2026-12-29T07:06:06+09:00",
      "note": "",
      "marketCap": "2.96조 달러"
    },
    {
      "id": "us-avgo",
      "group": "미국 시총 TOP 10",
      "name": "6. 브로드컴 · AVGO",
      "unit": "달러",
      "value": 404.12,
      "change": 5.74,
      "changePct": 1.44,
      "open": 398.72,
      "high": 404.65,
      "low": 393.62,
      "asOf": "2026-12-28 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "collectedAt": "2026-12-29T07:06:06+09:00",
      "note": "",
      "marketCap": "1.93조 달러"
    },
    {
      "id": "us-meta",
      "group": "미국 시총 TOP 10",
      "name": "7. 메타 · META",
      "unit": "달러",
      "value": 729.11,
      "change": -7.78,
      "changePct": -1.06,
      "open": 726.4,
      "high": 733,
      "low": 722,
      "asOf": "2026-12-28 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "collectedAt": "2026-12-29T07:06:06+09:00",
      "note": "",
      "marketCap": "1.89조 달러"
    },
    {
      "id": "us-tsla",
      "group": "미국 시총 TOP 10",
      "name": "8. 테슬라 · TSLA",
      "unit": "달러",
      "value": 385.83,
      "change": -7.69,
      "changePct": -1.95,
      "open": 389.03,
      "high": 391.25,
      "low": 379.78,
      "asOf": "2026-12-28 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "collectedAt": "2026-12-29T07:06:06+09:00",
      "note": "",
      "marketCap": "1.52조 달러"
    },
    {
      "id": "us-brkb",
      "group": "미국 시총 TOP 10",
      "name": "9. 버크셔 해서웨이 · BRK.B",
      "unit": "달러",
      "value": 589.19,
      "change": 1.35,
      "changePct": 0.23,
      "open": 588.33,
      "high": 591.53,
      "low": 588.33,
      "asOf": "2026-12-28 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "collectedAt": "2026-12-29T07:06:06+09:00",
      "note": "",
      "marketCap": "1.27조 달러"
    },
    {
      "id": "us-lly",
      "group": "미국 시총 TOP 10",
      "name": "10. 일라이 릴리 · LLY",
      "unit": "달러",
      "value": 1346.24,
      "change": -3.57,
      "changePct": -0.26,
      "open": 1347.48,
      "high": 1353.25,
      "low": 1340.07,
      "asOf": "2026-12-28 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "collectedAt": "2026-12-29T07:06:06+09:00",
      "note": "",
      "marketCap": "1.27조 달러"
    },
    {
      "id": "kr-005930",
      "group": "한국 시총 TOP 10",
      "name": "1. 삼성전자",
      "unit": "원",
      "value": 179100,
      "change": -4600,
      "changePct": -2.5,
      "open": 183700,
      "high": 184100,
      "low": 178500,
      "decimals": 0,
      "asOf": "2026-12-28 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "collectedAt": "2026-12-29T07:06:06+09:00",
      "note": "",
      "marketCap": "1,047조 685억원"
    },
    {
      "id": "kr-000660",
      "group": "한국 시총 TOP 10",
      "name": "2. SK하이닉스",
      "unit": "원",
      "value": 1119000,
      "change": -59000,
      "changePct": -5.01,
      "open": 1178000,
      "high": 1178000,
      "low": 1113000,
      "decimals": 0,
      "asOf": "2026-12-28 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "collectedAt": "2026-12-29T07:06:06+09:00",
      "note": "",
      "marketCap": "790조 9,082억원"
    },
    {
      "id": "kr-402340",
      "group": "한국 시총 TOP 10",
      "name": "3. SK스퀘어",
      "unit": "원",
      "value": 684000,
      "change": -30000,
      "changePct": -4.2,
      "open": 712000,
      "high": 714000,
      "low": 680000,
      "decimals": 0,
      "asOf": "2026-12-28 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "collectedAt": "2026-12-29T07:06:06+09:00",
      "note": "",
      "marketCap": "90조 2,360억원"
    },
    {
      "id": "kr-373220",
      "group": "한국 시총 TOP 10",
      "name": "4. LG에너지솔루션",
      "unit": "원",
      "value": 340000,
      "change": 1500,
      "changePct": 0.44,
      "open": 336500,
      "high": 349000,
      "low": 332000,
      "decimals": 0,
      "asOf": "2026-12-28 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "collectedAt": "2026-12-29T07:06:06+09:00",
      "note": "",
      "marketCap": "79조 5,600억원"
    },
    {
      "id": "kr-207940",
      "group": "한국 시총 TOP 10",
      "name": "5. 삼성바이오로직스",
      "unit": "원",
      "value": 1462000,
      "change": 36000,
      "changePct": 2.52,
      "open": 1435000,
      "high": 1489000,
      "low": 1418000,
      "decimals": 0,
      "asOf": "2026-12-28 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "collectedAt": "2026-12-29T07:06:06+09:00",
      "note": "",
      "marketCap": "70조 9,961억원"
    },
    {
      "id": "kr-009150",
      "group": "한국 시총 TOP 10",
      "name": "6. 삼성전기",
      "unit": "원",
      "value": 899000,
      "change": -41000,
      "changePct": -4.36,
      "open": 935000,
      "high": 940000,
      "low": 897000,
      "decimals": 0,
      "asOf": "2026-12-28 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "collectedAt": "2026-12-29T07:06:06+09:00",
      "note": "",
      "marketCap": "67조 1,496억원"
    },
    {
      "id": "kr-005380",
      "group": "한국 시총 TOP 10",
      "name": "7. 현대차",
      "unit": "원",
      "value": 307500,
      "change": -19000,
      "changePct": -5.82,
      "open": 329000,
      "high": 331000,
      "low": 303500,
      "decimals": 0,
      "asOf": "2026-12-28 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "collectedAt": "2026-12-29T07:06:06+09:00",
      "note": "",
      "marketCap": "62조 5,659억원"
    },
    {
      "id": "kr-032830",
      "group": "한국 시총 TOP 10",
      "name": "8. 삼성생명",
      "unit": "원",
      "value": 274500,
      "change": -3500,
      "changePct": -1.26,
      "open": 278000,
      "high": 281000,
      "low": 270000,
      "decimals": 0,
      "asOf": "2026-12-28 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "collectedAt": "2026-12-29T07:06:06+09:00",
      "note": "",
      "marketCap": "54조 9,000억원"
    },
    {
      "id": "kr-105560",
      "group": "한국 시총 TOP 10",
      "name": "9. KB금융",
      "unit": "원",
      "value": 143800,
      "change": 300,
      "changePct": 0.21,
      "open": 143800,
      "high": 146000,
      "low": 142600,
      "decimals": 0,
      "asOf": "2026-12-28 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "collectedAt": "2026-12-29T07:06:06+09:00",
      "note": "",
      "marketCap": "51조 41억원"
    },
    {
      "id": "kr-068270",
      "group": "한국 시총 TOP 10",
      "name": "10. 셀트리온",
      "unit": "원",
      "value": 219500,
      "change": 7500,
      "changePct": 3.54,
      "open": 213500,
      "high": 224000,
      "low": 210000,
      "decimals": 0,
      "asOf": "2026-12-28 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/068270"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/068270"
      },
      "collectedAt": "2026-12-29T07:06:06+09:00",
      "note": "",
      "marketCap": "50조 9,524억원"
    }
  ],
  "news": [
    {
      "title": "KLA 뉴욕 증시 상승 마감 141달러선 기록",
      "press": "재경일보",
      "url": "https://news.google.com/rss/articles/CBMiS0FVX3lxTFBNVV9FdkR6RGoxRHZsblhlRjdVbk1WdV93YVN5QnpZcmxORHJDVENncHRsenFnY09UQTRic2hqQTNuMEFmVllNWEk4cw?oc=5",
      "publishedAt": "2026-12-29",
      "collectedAt": "2026-12-29T07:01:47+09:00"
    },
    {
      "title": "뉴욕증시, 美 반도체 수출통제 강화·쿠바 공격 여파에 하락 마감",
      "press": "Chosunbiz",
      "url": "https://news.google.com/rss/articles/CBMingFBVV95cUxQSjZlSktYYmM3WUNJSDQwdG5sUGRBTEpjczZhbGFWZWFFUFZMVV9OTlVSRXVNR1BnVFlWT1ZNTTRiVzdjdE1qTTRoZi1XNkFRQ196RHAwN2R6N0EyNUI1QlhVaE1nVVN6Q1VPZERlSmVlS28xWTdXb3duYzFLamJkdmtlcjlibHl6aGhlWnVXYkhyTjR0QzhmZ3ozcnVVd9IBsgFBVV95cUxPU1Nfazd5akN1b0o0bGRxTTgyWFlHU0JqYnlia3NGQjg0a0h3V1ZSelRaVldSQnhRTTdjaEpQdmMzcFpLYlRnaHUwSDc3V1loUzJ4bVRSS1c4ZGdOQzh0NEJ1d1R3a0M4NWVOYlpMXzdtazlkVkpMTjhHby1zOWs2ZG5GLTdYUkdXZVpTZW85TThoZG5sVmtha29tUXlEUkY5MmtZSU1mRHZsLWFpNmNES2x3?oc=5",
      "publishedAt": "2026-12-29",
      "collectedAt": "2026-12-29T07:01:47+09:00"
    },
    {
      "title": "[속보] 美 쿠바 공습 여파에 뉴욕증시 일제히 하락 마감… 나스닥 0.38%↓",
      "press": "데일리안",
      "url": "https://news.google.com/rss/articles/CBMijgJBVV95cUxQRC10R0g1NE1BRnJJcG9nWmhqS2tXR2l1TXhhdlYtRXZ4US0tRUZ6YVFSblJXRF90eHVmTHVYM2h6bzZVZ2MteFJmT0ZuTmtLamhKR04yYUQwcFBMeHp3d0x5ZEJ4aG13MWwzZEtHVlY0eTJBSFJQOWJhTmdoTU5qVHNpUXMwT3drUU16STJQWEJ4Qnk4MnVzZktod1Z4LTNrWkRQTzU2SFVMblpZazV1YmxIMU90N3BjaU9Ka3dPZnBxU29VMGd4aXV2cVRxS1VZSkxTR2ZjeER6Rll0TERPMmpCUWVEeGl2UU15NTRpV0x6QzJRNjNpVG9zY0VYVnJUbzVEV1ZfdUk2YmstOVE?oc=5",
      "publishedAt": "2026-12-29",
      "collectedAt": "2026-12-29T07:01:47+09:00"
    },
    {
      "title": "Five Below, 뉴욕 증시서 하락세로 마감",
      "press": "재경일보",
      "url": "https://news.google.com/rss/articles/CBMiS0FVX3lxTE9NXzRrTjdnVVFjT0c1X3FrTHd4VF9vUmdpODBHMzl2b2hQbGQtOC1kUmRUVVNPQi1rdi0tMEdpa3Z4YnV6UHpOQnBwTQ?oc=5",
      "publishedAt": "2026-12-29",
      "collectedAt": "2026-12-29T07:01:47+09:00"
    },
    {
      "title": "뉴욕증시, 미국 쿠바 공습 여파에 하락 마감",
      "press": "KBS 뉴스",
      "url": "https://news.google.com/rss/articles/CBMiW0FVX3lxTFBFQVJpX0pfU3FjT1I1eTMxd0JuX2tXcmw5TGpCN04wQzJfVGY3UWxnUW9CbFB2b1NDMkhweHR4RU43NU1aQy1scUNaZ25XQmhrdVB6RkdvaTZlQ0E?oc=5",
      "publishedAt": "2026-12-29",
      "collectedAt": "2026-12-29T07:01:47+09:00"
    },
    {
      "title": "미 쿠바 공습 여파에 뉴욕증시 하락 마감⋯ 나스닥 0.38%↓",
      "press": "국민일보",
      "url": "https://news.google.com/rss/articles/CBMiWEFVX3lxTE92RlNNUVRRSWhVM3NoNE9SZVZTVDVyUmNYY0tHN056NHVNQ3FUN21XUVVTWC1ETlE2RlZtNktzRkU5aG82dnMxTVpkcV82M0lwLTlERHN5WTA?oc=5",
      "publishedAt": "2026-12-29",
      "collectedAt": "2026-12-29T07:01:47+09:00"
    },
    {
      "title": "뉴욕증시, 칩 통제법·쿠바 공습 속 하락 마감…나스닥 0.38%↓",
      "press": "뉴시스",
      "url": "https://news.google.com/rss/articles/CBMiYEFVX3lxTFAwU1NlcjJuNXJrQmswVTQxRTY2cFVXU0NJbGpfbmxFb01JRldaOTYwQUJtSVZmbVVFOFE1TV9QQlFWdEQ0Qm82Y254UFJVRE9UQ2R4Q3N1MHMzQmZHRWtfZdIBeEFVX3lxTE8yOXJ1TktxMkxNX1hnMm82ck9JRTdxU2FjblkzS1hrck9GVG5kSVE3RkdUR3k1a2RHOTR5YkJkc2ppeFVKY1BLOHJRdkJpcTZnaXhlV3ZXNmthb1l1dzJ0b2twYU1NT1BMWklGUmduX0trM1d2cWNKdQ?oc=5",
      "publishedAt": "2026-12-29",
      "collectedAt": "2026-12-29T07:01:47+09:00"
    },
    {
      "title": "[서울데이터랩]미국 증시 혼조 마감…반도체 강세에도 나스닥·S＆P500 약세",
      "press": "서울신문",
      "url": "https://news.google.com/rss/articles/CBMifkFVX3lxTE41bjRXczEyZjQzMVhBclRKUlMwRHNtdUVKZW9JbVA5RmpWTDNGdERMb1BRVXhfc25aMnl2S1NmMmhWMnNDNlVmeFBCMFR5TTR1TUNIOGlfbGVrNTA2NV9BVnpVTWZsY2czSXcxWDBOeExRM29YazRyY1N0Rmw1dw?oc=5",
      "publishedAt": "2026-12-29",
      "collectedAt": "2026-12-29T07:01:47+09:00"
    },
    {
      "title": "[마감시황] 코스피 2.05% 하락 5139···SK하이닉스 4.16%·삼성전자 2.45% 하락",
      "press": "위클리오늘",
      "url": "https://news.google.com/rss/articles/CBMib0FVX3lxTE1fN0MzYWZFRW14NVFiRjN4WW5pNkh6Z2U5SGl0RnRKRVVJenIycVVqRUtIZGxOUi11UDN1RmtadDZ3eVFiTGpVM2dkMG1UbzI1R3piVVNaOWI0ZmVIVEpGdEN2eW9zdlBwQ05EcmdFZw?oc=5",
      "publishedAt": "2026-12-28",
      "collectedAt": "2026-12-29T07:01:47+09:00"
    },
    {
      "title": "코스피, 개인 매도세에 5140선 코앞 하락 마감...희토류株 ‘강세’도",
      "press": "www.ksdaily.co.kr",
      "url": "https://news.google.com/rss/articles/CBMia0FVX3lxTE5zaTdoMldGSDc4dlRucTNyYkJGTGVDa3Nfa0tRUFFuQmdXS01hUnBqdkNSMW10MHVlMTRIbmxBUWVOVHF2aXhNckswZ2JRWEZLOFh6UFRYTEM2WDVEQzdhMHl2Y01WQ2U2cW5V?oc=5",
      "publishedAt": "2026-12-28",
      "collectedAt": "2026-12-29T07:01:47+09:00"
    },
    {
      "title": "[외환-마감] 연말 모드 돌입…수급 소화하며 1,330원 중후반대",
      "press": "연합인포맥스",
      "url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE9jeVpYQjRYSEtGOF9EZEg1aUZSejRpbEdHMnJ3a1p0X2tjY2RSTV9kajAzdzVsb05XZUM0WDZFLWJ0a0o0bWlSQW9UTjdzR1NnOFh1eTBUbFNWMzc0VGlWemNzbkV1d0N2MGE1aVZtc0TSAXRBVV95cUxQXzNBT2lsaG1qRHhveG9ueTFwRndEaHFVMGxYQ0lyQm94MjVVLXJ3ZmxWVHM2SWpsVkhoQXZ0LUxIMWF3TGMxaGoyRGlYRzVIbXJRdEFsdXNJbnZFT2hXQ2F0SWxDbnZlN1dMNUg0UGdTUnlicg?oc=5",
      "publishedAt": "2026-12-28",
      "collectedAt": "2026-12-29T07:01:47+09:00"
    },
    {
      "title": "국제 금값, 이틀 상승세 마감…온스당 3619달러로 하락",
      "press": "현대경제",
      "url": "https://news.google.com/rss/articles/CBMia0FVX3lxTE9LY0ZLQTVva2E4NjdFMGdsYU54X2Z5bm5vRlhpR0ItYU5xaGNLQ2xpZTBoOVF1YzlxVVp0eFNydm9xc0pFYTVFZnYwUjQ3dzN5M0dqWDB5aDZGTUp6dkJ5c0ZqMGc1Y09ETTU0?oc=5",
      "publishedAt": "2026-12-28",
      "collectedAt": "2026-12-29T07:01:47+09:00"
    },
    {
      "title": "'Right, It Would Be a Short, and It Is Getting Close,' Says Michael Burry About Anthropic. The Stock Has Soared 89% in a Month",
      "press": "24/7 Wall St.",
      "url": "https://news.google.com/rss/articles/CBMi9gFBVV95cUxPQVh5eXpVNUcxYkxENGs1QU9sSnBtWmtkdXY2Mk00UUppdzlMbk5sUTRfVW1xd0M0alVnaXQ5WGktS3d3TEpJWFk4UVotTGM2UzlJU2o3aHlGb3Y1R3BhX095RlR3UjN2U3Nacmg3Y0d5c1ZXdHlZcmtaQzN4dWhZMkF0cEp6ZVM5Ykp6akxIdmJNY1ZtUi00M1U2emVTM2Z1SWJHTzBGTFJqTEFmZGE5YkN2VG1QczM1OXA1S19hN1NsVFpMMGNuSDZmaWxVRXJ1dHZpaWxMakl3Z0xrVGtCanVvSmxwTVN3Q3BaQkhjcjROSW5HcFE?oc=5",
      "publishedAt": "2026-12-29",
      "collectedAt": "2026-12-29T07:01:47+09:00"
    },
    {
      "title": "Wall Street Expects About 479,600 Tesla Deliveries. Here's What It Would Take for a Record Year",
      "press": "24/7 Wall St.",
      "url": "https://news.google.com/rss/articles/CBMi0gFBVV95cUxNRlJ5Z193Y2ZwNktjQUxQVEhwTURKMGVjTkRhejZsSGYyTmtPQTN2bzVlUFNlNXNLdWVlOEN5TWNuUFFuWnFFVnU2MHhlelQxX25zNGVCSWFZV3JiWUlHOTRXQXVtZWU5M3A4ZWxkLWtIWkJmVGtISkpiVEJPODZKMDJ1R2RnMl91bUUxV05nRDNLY3c4cVZGczRvUXpYOHdxOFdqUldlSWNNbVdfMWg3R05RMzFpYUxYSFkwZDFmQUdFcHdMZHBwLWZJRWs2bXdZZ2c?oc=5",
      "publishedAt": "2026-12-28",
      "collectedAt": "2026-12-29T07:01:47+09:00"
    },
    {
      "title": "Is the stock market open on New Year's Eve and New Year's Day?",
      "press": "Yahoo Finance",
      "url": "https://news.google.com/rss/articles/CBMi0AFBVV95cUxQdVktbll0R3JKOC1jVnVJelUwTDRHR3ctRlpDMHc3QlBmcWJweWUwZWRwOHd5emdKak5VeTNaUTR5Um9uU0VmeDJmcDU1QWtJd3VMemdGT2FPMm1fZFJTNGU3RnpJSk9Yb0tUV255SFpaYjhrckl5T1UwMF9WY2hHVVBwVDlDd2NTZkxmeEZvWkRkWnJSbVcyUTZnSTA5SGNidFAtcDB4Z3l0VldtRjdKblJzckxMb3BncFVNMWRXbno1QmZlbzNlM3Vhbm5VZGNX?oc=5",
      "publishedAt": "2026-12-28",
      "collectedAt": "2026-12-29T07:01:47+09:00"
    }
  ]
};
