// 시황 현황판 숫자 파일 (GitHub Actions가 5분마다 자동 생성)
// - 시세: CNBC 시세 데이터(지연 시세일 수 있음), 뉴스: Google 뉴스 RSS
// - 가져오지 못한 지표는 이전 값을 그대로 두며, 그 값의 asOf·collectedAt이 함께 남는다.
window.MARKET_DATA = {
  "generatedAt": "2026-12-29T09:40:47+09:00",
  "metrics": [
    {
      "id": "kospi",
      "group": "주식",
      "name": "코스피",
      "unit": "pt",
      "value": 5206.36,
      "change": 67.27,
      "changePct": 1.31,
      "open": 5181.18,
      "high": 5206.87,
      "low": 5177.88,
      "asOf": "2026-12-29 09:20 장중 (한국 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "collectedAt": "2026-12-29T09:40:47+09:00",
      "note": ""
    },
    {
      "id": "kosdaq",
      "group": "주식",
      "name": "코스닥",
      "unit": "pt",
      "value": 746.46,
      "change": 8.76,
      "changePct": 1.19,
      "open": 741.53,
      "high": 749.31,
      "low": 741.36,
      "asOf": "2026-12-29 09:20 장중 (한국 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "collectedAt": "2026-12-29T09:40:47+09:00",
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
      "collectedAt": "2026-12-29T09:40:47+09:00",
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
      "collectedAt": "2026-12-29T09:40:47+09:00",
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
      "collectedAt": "2026-12-29T09:40:47+09:00",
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
      "collectedAt": "2026-12-29T09:40:47+09:00",
      "note": ""
    },
    {
      "id": "usdkrw",
      "group": "환율",
      "name": "원/달러 (USD)",
      "unit": "원",
      "value": 1336.3,
      "change": -2.33,
      "changePct": -0.17,
      "open": 1339,
      "high": 1339.2,
      "low": 1335.96,
      "asOf": "2026-12-28 19:40 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "collectedAt": "2026-12-29T09:40:47+09:00",
      "note": ""
    },
    {
      "id": "jpykrw",
      "group": "환율",
      "name": "원/엔 (100엔)",
      "unit": "원",
      "value": 821.83,
      "change": -0.58,
      "changePct": -0.07,
      "open": 822.63,
      "high": 823.35,
      "low": 821.72,
      "asOf": "2026-12-28 19:40 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "collectedAt": "2026-12-29T09:40:47+09:00",
      "note": ""
    },
    {
      "id": "eurkrw",
      "group": "환율",
      "name": "원/유로 (EUR)",
      "unit": "원",
      "value": 1426.23,
      "change": -1.82,
      "changePct": -0.13,
      "open": 1427.92,
      "high": 1428.93,
      "low": 1426.14,
      "asOf": "2026-12-28 19:40 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "collectedAt": "2026-12-29T09:40:47+09:00",
      "note": ""
    },
    {
      "id": "us10y",
      "group": "채권금리",
      "name": "미국 국채 10년",
      "unit": "%",
      "value": 5.028,
      "change": -0.008,
      "changePct": "확인 필요",
      "open": 5.028,
      "high": 5.032,
      "low": 5.026,
      "asOf": "2026-12-28 19:39 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "collectedAt": "2026-12-29T09:40:47+09:00",
      "note": "금리는 등락률 미사용"
    },
    {
      "id": "kr3y",
      "group": "채권금리",
      "name": "한국 국고채 3년",
      "unit": "%",
      "value": 3.475,
      "change": 0.019,
      "changePct": "확인 필요",
      "open": 3.472,
      "high": 3.475,
      "low": 3.472,
      "asOf": "2026-12-29 09:39 시세 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "collectedAt": "2026-12-29T09:40:47+09:00",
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
      "collectedAt": "2026-12-29T09:40:47+09:00",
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
      "collectedAt": "2026-12-29T09:40:47+09:00",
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
      "collectedAt": "2026-12-29T09:40:47+09:00",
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
      "value": 3610.7,
      "change": 7.6,
      "changePct": 0.21,
      "open": 3609.2,
      "high": 3622.1,
      "low": 3605.5,
      "asOf": "2026-12-28 19:30 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "collectedAt": "2026-12-29T09:40:47+09:00",
      "note": ""
    },
    {
      "id": "silver",
      "group": "원자재",
      "name": "은",
      "unit": "달러/oz",
      "value": 42.19,
      "change": 0.29,
      "changePct": 0.69,
      "open": 42.12,
      "high": 42.35,
      "low": 42.06,
      "asOf": "2026-12-28 19:30 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "collectedAt": "2026-12-29T09:40:47+09:00",
      "note": ""
    },
    {
      "id": "wti",
      "group": "원자재",
      "name": "WTI 유가",
      "unit": "달러/배럴",
      "value": 80.05,
      "change": 0.16,
      "changePct": 0.2,
      "open": 80.12,
      "high": 80.18,
      "low": 79.91,
      "asOf": "2026-12-28 19:30 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "collectedAt": "2026-12-29T09:40:47+09:00",
      "note": ""
    },
    {
      "id": "btc",
      "group": "암호화폐",
      "name": "비트코인",
      "unit": "달러",
      "value": 49017.11,
      "change": -717.75,
      "changePct": -1.44,
      "open": 49734.86,
      "high": 49881,
      "low": 47670,
      "asOf": "2026-12-28 19:40 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "collectedAt": "2026-12-29T09:40:47+09:00",
      "note": ""
    },
    {
      "id": "eth",
      "group": "암호화폐",
      "name": "이더리움",
      "unit": "달러",
      "value": 1572.6,
      "change": -16.36,
      "changePct": -1.03,
      "open": 1588.48,
      "high": 1594.09,
      "low": 1521.96,
      "asOf": "2026-12-28 19:40 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "collectedAt": "2026-12-29T09:40:47+09:00",
      "note": ""
    },
    {
      "id": "bnb",
      "group": "암호화폐",
      "name": "BNB",
      "unit": "달러",
      "value": 462.5,
      "change": -1.9,
      "changePct": -0.41,
      "open": 464.4,
      "high": 466.3,
      "low": 451.6,
      "asOf": "2026-12-29 09:40 시세 (한국 시간, 24시간 기준)",
      "source": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "ohlcSource": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "collectedAt": "2026-12-29T09:40:47+09:00",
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
      "collectedAt": "2026-12-29T09:40:47+09:00",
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
      "collectedAt": "2026-12-29T09:40:47+09:00",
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
      "collectedAt": "2026-12-29T09:40:47+09:00",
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
      "collectedAt": "2026-12-29T09:40:47+09:00",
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
      "collectedAt": "2026-12-29T09:40:47+09:00",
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
      "collectedAt": "2026-12-29T09:40:47+09:00",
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
      "collectedAt": "2026-12-29T09:40:47+09:00",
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
      "collectedAt": "2026-12-29T09:40:47+09:00",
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
      "collectedAt": "2026-12-29T09:40:47+09:00",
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
      "collectedAt": "2026-12-29T09:40:47+09:00",
      "note": "",
      "marketCap": "1.27조 달러"
    },
    {
      "id": "kr-005930",
      "group": "한국 시총 TOP 10",
      "name": "1. 삼성전자",
      "unit": "원",
      "value": 181600,
      "change": 2900,
      "changePct": 1.62,
      "open": 178700,
      "high": 181700,
      "low": 176400,
      "decimals": 0,
      "asOf": "2026-12-29 09:40 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "collectedAt": "2026-12-29T09:40:47+09:00",
      "note": "",
      "marketCap": "1,061조 6,842억원"
    },
    {
      "id": "kr-000660",
      "group": "한국 시총 TOP 10",
      "name": "2. SK하이닉스",
      "unit": "원",
      "value": 1180000,
      "change": 46000,
      "changePct": 4.06,
      "open": 1141000,
      "high": 1183000,
      "low": 1125000,
      "decimals": 0,
      "asOf": "2026-12-29 09:40 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "collectedAt": "2026-12-29T09:40:47+09:00",
      "note": "",
      "marketCap": "834조 229억원"
    },
    {
      "id": "kr-402340",
      "group": "한국 시총 TOP 10",
      "name": "3. SK스퀘어",
      "unit": "원",
      "value": 720000,
      "change": 30000,
      "changePct": 4.35,
      "open": 696000,
      "high": 721000,
      "low": 690000,
      "decimals": 0,
      "asOf": "2026-12-29 09:40 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "collectedAt": "2026-12-29T09:40:47+09:00",
      "note": "",
      "marketCap": "94조 9,853억원"
    },
    {
      "id": "kr-373220",
      "group": "한국 시총 TOP 10",
      "name": "4. LG에너지솔루션",
      "unit": "원",
      "value": 341500,
      "change": -500,
      "changePct": -0.15,
      "open": 344000,
      "high": 347000,
      "low": 340000,
      "decimals": 0,
      "asOf": "2026-12-29 09:40 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "collectedAt": "2026-12-29T09:40:47+09:00",
      "note": "",
      "marketCap": "79조 9,110억원"
    },
    {
      "id": "kr-207940",
      "group": "한국 시총 TOP 10",
      "name": "5. 삼성바이오로직스",
      "unit": "원",
      "value": 1454000,
      "change": -10000,
      "changePct": -0.68,
      "open": 1468000,
      "high": 1479000,
      "low": 1450000,
      "decimals": 0,
      "asOf": "2026-12-29 09:40 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "collectedAt": "2026-12-29T09:40:47+09:00",
      "note": "",
      "marketCap": "70조 6,076억원"
    },
    {
      "id": "kr-009150",
      "group": "한국 시총 TOP 10",
      "name": "6. 삼성전기",
      "unit": "원",
      "value": 931000,
      "change": 14000,
      "changePct": 1.53,
      "open": 919000,
      "high": 940000,
      "low": 910000,
      "decimals": 0,
      "asOf": "2026-12-29 09:40 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "collectedAt": "2026-12-29T09:40:47+09:00",
      "note": "",
      "marketCap": "69조 5,398억원"
    },
    {
      "id": "kr-005380",
      "group": "한국 시총 TOP 10",
      "name": "7. 현대차",
      "unit": "원",
      "value": 316500,
      "change": 5500,
      "changePct": 1.77,
      "open": 313000,
      "high": 323500,
      "low": 308500,
      "decimals": 0,
      "asOf": "2026-12-29 09:40 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "collectedAt": "2026-12-29T09:40:47+09:00",
      "note": "",
      "marketCap": "64조 3,971억원"
    },
    {
      "id": "kr-032830",
      "group": "한국 시총 TOP 10",
      "name": "8. 삼성생명",
      "unit": "원",
      "value": 277000,
      "change": 2500,
      "changePct": 0.91,
      "open": 272000,
      "high": 280500,
      "low": 272000,
      "decimals": 0,
      "asOf": "2026-12-29 09:40 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "collectedAt": "2026-12-29T09:40:47+09:00",
      "note": "",
      "marketCap": "55조 4,000억원"
    },
    {
      "id": "kr-068270",
      "group": "한국 시총 TOP 10",
      "name": "9. 셀트리온",
      "unit": "원",
      "value": 221500,
      "change": -500,
      "changePct": -0.23,
      "open": 221000,
      "high": 223000,
      "low": 219500,
      "decimals": 0,
      "asOf": "2026-12-29 09:40 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/068270"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/068270"
      },
      "collectedAt": "2026-12-29T09:40:47+09:00",
      "note": "",
      "marketCap": "51조 4,166억원"
    },
    {
      "id": "kr-105560",
      "group": "한국 시총 TOP 10",
      "name": "10. KB금융",
      "unit": "원",
      "value": 143900,
      "change": 400,
      "changePct": 0.28,
      "open": 143800,
      "high": 144100,
      "low": 141700,
      "decimals": 0,
      "asOf": "2026-12-29 09:40 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "collectedAt": "2026-12-29T09:40:47+09:00",
      "note": "",
      "marketCap": "51조 396억원"
    }
  ],
  "news": [
    {
      "title": "증권가 \"美 쿠바 공격, 국내 증시 영향은 제한적\"...뉴욕증시는 하락 마감",
      "press": "생생비즈플러스",
      "url": "https://news.google.com/rss/articles/CBMibEFVX3lxTE83NjFTdkJFaUZvREtoaWtfRDNfWXlBQXJPdjRQRE5FRUlycE4tOXVZaXJicEY4XzgtVlh1dlIteXlzdUpTRzVBMUtjbFFMaER1R1ZFekZ3Ym5RLTlzU1ZuVWY1UFBSMWF2UGZ0aQ?oc=5",
      "publishedAt": "2026-12-29",
      "collectedAt": "2026-12-29T09:40:47+09:00"
    },
    {
      "title": "뉴욕증시, 쿠바 타격·반도체 수출통제법 악재에도 소폭 하락 마감",
      "press": "www.gukjenews.com",
      "url": "https://news.google.com/rss/articles/CBMibkFVX3lxTE50Z0lnd3VmVnM0cXB1bTEzclZGMG04T013SVp0aGlYanVlWEhLWFdFTy1NRktaX2N4NGdQNWNqRVcyY2VXSTlPWHdhcEM5SXlnWlNPelZydGRwaE4wOE92RU5VbUVtNDZabGRCclN3?oc=5",
      "publishedAt": "2026-12-29",
      "collectedAt": "2026-12-29T09:40:47+09:00"
    },
    {
      "title": "[오늘의 원화] 달러-원 1,338.4원 출발…전 거래일 마감보다 2.6원 높게",
      "press": "토큰포스트",
      "url": "https://news.google.com/rss/articles/CBMiWEFVX3lxTE51V3ZvSFYxbFZUN0d2dXBLY24zcXBGR01ycVUzTzgxOHVUdE54ajBkLU9zMEdybjZWOExyaXNidmh2R1I1Z3JNdmJhNjBXaGlOMHdoc3NRUXPSAV5BVV95cUxPT09ZU21BeU5iTGx4VXRPY2dsSmpEYmowdzkxaEJwVUJfUmE4M1BxbmZ1TDhMQUt1RUNIZ2l3TjcyMUtNajdDaGNFTTVkckpwa1JCVGRJeFVnYlpQbmNn?oc=5",
      "publishedAt": "2026-12-29",
      "collectedAt": "2026-12-29T09:40:47+09:00"
    },
    {
      "title": "뉴욕증시, 쿠바 공격·대중국 반도체 수출통제에 하락 [글로벌마켓 모닝 브리핑]",
      "press": "이투데이",
      "url": "https://news.google.com/rss/articles/CBMiVEFVX3lxTFB4U1FOUGpQZUFjNXFQSlREX0xGdTBpY1Rqb3VvSFpXOG1mamNCVUUtVUNnYnYyekdxRWhvblplYTRWZGNlVC1FVTQ5eGNVaGttX2NhNA?oc=5",
      "publishedAt": "2026-12-29",
      "collectedAt": "2026-12-29T09:40:47+09:00"
    },
    {
      "title": "[해외시황] 뉴욕증시, 美 반도체 규제·쿠바 공습에 '하락'…나스닥 0.38%↓",
      "press": "프라임경제",
      "url": "https://news.google.com/rss/articles/CBMiYEFVX3lxTE5zN2d5dWVlQXBZenRjdk9xblFKcG8wS3dxQVpBRTN3WDNFdVFlcE12VXFKS05rMEFvTURmZVNrb2loOWgyQnpZczlGUmZhaTI2UmxFLWdad1h5VHlRTVJGeg?oc=5",
      "publishedAt": "2026-12-29",
      "collectedAt": "2026-12-29T09:40:47+09:00"
    },
    {
      "title": "쿠바 공습·대중 반도체 규제 겹악재…뉴욕증시 일제히 하락 마감",
      "press": "월요신문",
      "url": "https://news.google.com/rss/articles/CBMiakFVX3lxTE8zdS1NQmNsT0tmMjdlUnNJUy15RVFHVkluTW9RdkRVQ3laMFN4MHRnUURscWthVUd6eGt0a0JfZ3VabkNFTlB0ZVlmNmdERE1TYnc4NTZSTzFPRm0xRnNNOVdjZFIzS2J1ZUE?oc=5",
      "publishedAt": "2026-12-29",
      "collectedAt": "2026-12-29T09:40:47+09:00"
    },
    {
      "title": "[굿모닝! 글로벌 뉴욕증시] 쿠바 공습에 흔들린 증시…반도체 반등에 나스닥 낙폭 축소",
      "press": "뉴스퀘스트",
      "url": "https://news.google.com/rss/articles/CBMib0FVX3lxTFBReDg4c3BibFdod1o5YU11aGVmVTdLdml5MDBRMWU5ODllY212TGlUb0s5SXRXam9GbjE0c1d1TE50SnViYzVLb0wzdlVBOGFoUlVHRHE5eDRwQmFxendqVWstaW5CdDhIeGx4cHFPOA?oc=5",
      "publishedAt": "2026-12-29",
      "collectedAt": "2026-12-29T09:40:47+09:00"
    },
    {
      "title": "[오늘의 글로벌마켓] 뉴욕증시, 쿠바 공습 여파로 투자심리 위축...3대지수 하락",
      "press": "오피니언뉴스",
      "url": "https://news.google.com/rss/articles/CBMickFVX3lxTFBvYUxEUWg1NmwtZHdaRThEcmwwUkxVZ3VlSzRZRXROdnJLMnhMdkhhRXFXYWw0S19hOFhFbVFzaUJiZnMycVhvUnRGZ3RQSk01NFRzV2lCOVVuWjg1STY2dnFSY2thaXczRURWaHU0ZUxqQQ?oc=5",
      "publishedAt": "2026-12-29",
      "collectedAt": "2026-12-29T09:40:47+09:00"
    },
    {
      "title": "뉴욕증시, 쿠바 공습에 하락 마감…나스닥 0.38%↓",
      "press": "더팩트",
      "url": "https://news.google.com/rss/articles/CBMiV0FVX3lxTE9ITDhJYzdIRkFiSEZBR3NCdzBGVFRSNzlMOGFkMFVHT283V0ZyNFhLclR0RXNRZENHNlM0Ujg1bVVSbFhVTkplbEpxejJ1RkNXa3RyakFZSdIBUkFVX3lxTE40VHNkdzNqZUpzOGFqOHNIT2JiT2VvUXdvWjZONkhJT29FMldLSzdCdWo5QVIyMmlSS3JBblBYb3ZISjZ3QTQ1U2hRTEc2bkpRc0E?oc=5",
      "publishedAt": "2026-12-29",
      "collectedAt": "2026-12-29T09:40:47+09:00"
    },
    {
      "title": "[증시 헤드라인] 삼성전자·SK하이닉스 주주들 오늘 또 긴장…美 쿠바 공습에 환율 1340원 돌파",
      "press": "데일리25",
      "url": "https://news.google.com/rss/articles/CBMibkFVX3lxTE53YkRxaWhLdkFGa3VEMmZYVGRma0VaYWtTVzZHb2hOV0VsMXFSZ3p2ZW5ILTNoN3k0ZkoyR00wbnBMbGl6czlpZ3lsSDdiWUd2NmktZmdBU2g5VmQxQ1lhUEhaaUxrZVNvR0tBUTh3?oc=5",
      "publishedAt": "2026-12-29",
      "collectedAt": "2026-12-29T09:40:47+09:00"
    },
    {
      "title": "[환율마감] 원·달러 소폭 하락, 마감",
      "press": "이투데이",
      "url": "https://news.google.com/rss/articles/CBMiaEFVX3lxTE1nRHBFb01OMlFhSzY4cmhoTW1sR2JOcUVoclptREpyMzRZV2Q3a0FQUlprTzdra3pnb1FEY2I3VmppTDMxMk4yYU1rVWR0cGpQQXhZc01IOWthZXlPbHlRUlBuU1pXdHZ0?oc=5",
      "publishedAt": "2026-12-28",
      "collectedAt": "2026-12-29T09:40:47+09:00"
    },
    {
      "title": "[마감시황] 코스피 2.05% 하락 5139···SK하이닉스 4.16%·삼성전자 2.45% 하락",
      "press": "위클리오늘",
      "url": "https://news.google.com/rss/articles/CBMib0FVX3lxTE1fN0MzYWZFRW14NVFiRjN4WW5pNkh6Z2U5SGl0RnRKRVVJenIycVVqRUtIZGxOUi11UDN1RmtadDZ3eVFiTGpVM2dkMG1UbzI1R3piVVNaOWI0ZmVIVEpGdEN2eW9zdlBwQ05EcmdFZw?oc=5",
      "publishedAt": "2026-12-28",
      "collectedAt": "2026-12-29T09:40:47+09:00"
    },
    {
      "title": "Wall Street stocks fall amid Cuba strikes, tech losses",
      "press": "The Business Journal",
      "url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE5xYlJnY3pSQktlTEl6UHFjbl9SVF8xUDN1LWhEd0p5TzlDN1Z5dGFZdVFQaWVDcWNDQzBuRXJpRXVzY29oanZDZWNyS0tWUnJLV19hTi1yZjFNV2ZQNGhSeTZiN3lkTldRajNkQVBONkU?oc=5",
      "publishedAt": "2026-12-29",
      "collectedAt": "2026-12-29T09:40:47+09:00"
    },
    {
      "title": "Wall Street ends lower as Cuba attack dampens risk appetite",
      "press": "Reuters",
      "url": "https://news.google.com/rss/articles/CBMitwFBVV95cUxNSnB6SzNjajdYZS1iR2hxaEt6bktJenVidkRrQ3BKVU5xeTJROWJNTlVkMnhPdnFlYjNrSlBFaFpORE1sMEU4ZTdtMzRIY2pxZ3RuU2FVSTktQ0pYa1FrREZ6XzNGclFUS01nd3RXbkhEbS1QZ2c0SFlTN1VxQnhUYXdNRF82WV9ZMndwR01rYnN4RzJSQ2pzVXZMMnQzdUZIcDhxazluTUhkUzJKcEQ2Qzg1clp6Y00?oc=5",
      "publishedAt": "2026-12-29",
      "collectedAt": "2026-12-29T09:40:47+09:00"
    },
    {
      "title": "'Right, It Would Be a Short, and It Is Getting Close,' Says Michael Burry About Anthropic. The Stock Has Soared 89% in a Month",
      "press": "24/7 Wall St.",
      "url": "https://news.google.com/rss/articles/CBMi9gFBVV95cUxPQVh5eXpVNUcxYkxENGs1QU9sSnBtWmtkdXY2Mk00UUppdzlMbk5sUTRfVW1xd0M0alVnaXQ5WGktS3d3TEpJWFk4UVotTGM2UzlJU2o3aHlGb3Y1R3BhX095RlR3UjN2U3Nacmg3Y0d5c1ZXdHlZcmtaQzN4dWhZMkF0cEp6ZVM5Ykp6akxIdmJNY1ZtUi00M1U2emVTM2Z1SWJHTzBGTFJqTEFmZGE5YkN2VG1QczM1OXA1S19hN1NsVFpMMGNuSDZmaWxVRXJ1dHZpaWxMakl3Z0xrVGtCanVvSmxwTVN3Q3BaQkhjcjROSW5HcFE?oc=5",
      "publishedAt": "2026-12-29",
      "collectedAt": "2026-12-29T09:40:47+09:00"
    }
  ]
};
