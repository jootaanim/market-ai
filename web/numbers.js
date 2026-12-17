// 시황 현황판 숫자 파일 (GitHub Actions가 5분마다 자동 생성)
// - 시세: CNBC 시세 데이터(지연 시세일 수 있음), 뉴스: Google 뉴스 RSS
// - 가져오지 못한 지표는 이전 값을 그대로 두며, 그 값의 asOf·collectedAt이 함께 남는다.
window.MARKET_DATA = {
  "generatedAt": "2026-12-18T07:39:15+09:00",
  "metrics": [
    {
      "id": "kospi",
      "group": "주식",
      "name": "코스피",
      "unit": "pt",
      "value": 5153.66,
      "change": "확인 필요",
      "changePct": "확인 필요",
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-17 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "collectedAt": "2026-12-18T07:39:15+09:00",
      "note": ""
    },
    {
      "id": "kosdaq",
      "group": "주식",
      "name": "코스닥",
      "unit": "pt",
      "value": 743.46,
      "change": "확인 필요",
      "changePct": "확인 필요",
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-17 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "collectedAt": "2026-12-18T07:39:15+09:00",
      "note": ""
    },
    {
      "id": "sp500",
      "group": "주식",
      "name": "S&P 500",
      "unit": "pt",
      "value": 7196.6,
      "change": 222.52,
      "changePct": 3.19,
      "open": 7055.47,
      "high": 7198.5,
      "low": 7055.47,
      "asOf": "2026-12-17 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "collectedAt": "2026-12-18T07:39:15+09:00",
      "note": ""
    },
    {
      "id": "nasdaq",
      "group": "주식",
      "name": "나스닥 종합",
      "unit": "pt",
      "value": 24420.17,
      "change": 971.68,
      "changePct": 4.14,
      "open": 23881.12,
      "high": 24424.71,
      "low": 23860.51,
      "asOf": "2026-12-17 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "collectedAt": "2026-12-18T07:39:15+09:00",
      "note": ""
    },
    {
      "id": "dow",
      "group": "주식",
      "name": "다우 존스",
      "unit": "pt",
      "value": 48973.79,
      "change": 1057.37,
      "changePct": 2.21,
      "open": 48230.27,
      "high": 48985.3,
      "low": 48154.67,
      "asOf": "2026-12-17 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "collectedAt": "2026-12-18T07:39:15+09:00",
      "note": ""
    },
    {
      "id": "ndx",
      "group": "주식",
      "name": "나스닥 100",
      "unit": "pt",
      "value": 27406.29,
      "change": 1153.61,
      "changePct": 4.39,
      "open": 26744.61,
      "high": 27411.28,
      "low": 26715.66,
      "asOf": "2026-12-17 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "collectedAt": "2026-12-18T07:39:15+09:00",
      "note": ""
    },
    {
      "id": "usdkrw",
      "group": "환율",
      "name": "원/달러 (USD)",
      "unit": "원",
      "value": 1339.87,
      "change": 0.02,
      "changePct": 0,
      "open": 1340.12,
      "high": 1340.6,
      "low": 1340.25,
      "asOf": "2026-12-17 17:39 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "collectedAt": "2026-12-18T07:39:15+09:00",
      "note": ""
    },
    {
      "id": "jpykrw",
      "group": "환율",
      "name": "원/엔 (100엔)",
      "unit": "원",
      "value": 829.28,
      "change": -0.09,
      "changePct": -0.01,
      "open": 829.17,
      "high": 829.68,
      "low": 829.52,
      "asOf": "2026-12-17 17:39 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "collectedAt": "2026-12-18T07:39:15+09:00",
      "note": ""
    },
    {
      "id": "eurkrw",
      "group": "환율",
      "name": "원/유로 (EUR)",
      "unit": "원",
      "value": 1437.41,
      "change": 0.69,
      "changePct": 0.05,
      "open": 1436.19,
      "high": 1437.79,
      "low": 1436.88,
      "asOf": "2026-12-17 17:39 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "collectedAt": "2026-12-18T07:39:15+09:00",
      "note": ""
    },
    {
      "id": "us10y",
      "group": "채권금리",
      "name": "미국 국채 10년",
      "unit": "%",
      "value": 4.989,
      "change": 0.094,
      "changePct": "확인 필요",
      "open": 4.911,
      "high": 4.997,
      "low": 4.903,
      "asOf": "2026-12-17 17:04 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "collectedAt": "2026-12-18T07:39:15+09:00",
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
      "collectedAt": "2026-12-18T07:39:15+09:00",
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
      "collectedAt": "2026-12-18T07:39:15+09:00",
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
      "collectedAt": "2026-12-18T07:39:15+09:00",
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
      "collectedAt": "2026-12-18T07:39:15+09:00",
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
      "value": 3714.2,
      "change": 75.4,
      "changePct": 2.07,
      "open": 3675.7,
      "high": 3739.1,
      "low": 3671,
      "asOf": "2026-12-17 16:59 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "collectedAt": "2026-12-18T07:39:15+09:00",
      "note": ""
    },
    {
      "id": "silver",
      "group": "원자재",
      "name": "은",
      "unit": "달러/oz",
      "value": 43.61,
      "change": 1.84,
      "changePct": 4.41,
      "open": 42.55,
      "high": 44.03,
      "low": 42.48,
      "asOf": "2026-12-17 16:59 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "collectedAt": "2026-12-18T07:39:15+09:00",
      "note": ""
    },
    {
      "id": "wti",
      "group": "원자재",
      "name": "WTI 유가",
      "unit": "달러/배럴",
      "value": 81.17,
      "change": 2.83,
      "changePct": 3.61,
      "open": 78.69,
      "high": 82.05,
      "low": 78.59,
      "asOf": "2026-12-17 16:59 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "collectedAt": "2026-12-18T07:39:15+09:00",
      "note": ""
    },
    {
      "id": "btc",
      "group": "암호화폐",
      "name": "비트코인",
      "unit": "달러",
      "value": 45694.25,
      "change": 1921.25,
      "changePct": 4.39,
      "open": 43759.38,
      "high": 46432.87,
      "low": 43684.1,
      "asOf": "2026-12-17 17:39 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "collectedAt": "2026-12-18T07:39:15+09:00",
      "note": ""
    },
    {
      "id": "eth",
      "group": "암호화폐",
      "name": "이더리움",
      "unit": "달러",
      "value": 1474.83,
      "change": 121.93,
      "changePct": 9.01,
      "open": 1351.6,
      "high": 1504.59,
      "low": 1345.85,
      "asOf": "2026-12-17 17:39 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "collectedAt": "2026-12-18T07:39:15+09:00",
      "note": ""
    },
    {
      "id": "bnb",
      "group": "암호화폐",
      "name": "BNB",
      "unit": "달러",
      "value": 443.5,
      "change": 13.03,
      "changePct": 3.03,
      "open": 430.47,
      "high": 447.8,
      "low": 428,
      "asOf": "2026-12-18 07:39 시세 (한국 시간, 24시간 기준)",
      "source": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "ohlcSource": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "collectedAt": "2026-12-18T07:39:15+09:00",
      "note": "USDT 기준 시세"
    },
    {
      "id": "us-aapl",
      "group": "미국 시총 TOP 10",
      "name": "1. 애플 · AAPL",
      "unit": "달러",
      "value": 328.73,
      "change": 2.16,
      "changePct": 0.66,
      "open": 326.05,
      "high": 329.9,
      "low": 324.96,
      "asOf": "2026-12-17 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "collectedAt": "2026-12-18T07:39:15+09:00",
      "note": "",
      "marketCap": "4.78조 달러"
    },
    {
      "id": "us-googl",
      "group": "미국 시총 TOP 10",
      "name": "2. 알파벳 · GOOGL",
      "unit": "달러",
      "value": 279.92,
      "change": 13.92,
      "changePct": 5.23,
      "open": 271.09,
      "high": 280.85,
      "low": 270.91,
      "asOf": "2026-12-17 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "collectedAt": "2026-12-18T07:39:15+09:00",
      "note": "",
      "marketCap": "3.35조 달러"
    },
    {
      "id": "us-nvda",
      "group": "미국 시총 TOP 10",
      "name": "3. 엔비디아 · NVDA",
      "unit": "달러",
      "value": 137.77,
      "change": 14.49,
      "changePct": 11.75,
      "open": 130.41,
      "high": 138.46,
      "low": 130.35,
      "asOf": "2026-12-17 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "collectedAt": "2026-12-18T07:39:15+09:00",
      "note": "",
      "marketCap": "3.31조 달러"
    },
    {
      "id": "us-msft",
      "group": "미국 시총 TOP 10",
      "name": "4. 마이크로소프트 · MSFT",
      "unit": "달러",
      "value": 439.2,
      "change": 16.91,
      "changePct": 4,
      "open": 431.29,
      "high": 441.96,
      "low": 430.91,
      "asOf": "2026-12-17 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "collectedAt": "2026-12-18T07:39:15+09:00",
      "note": "",
      "marketCap": "3.26조 달러"
    },
    {
      "id": "us-amzn",
      "group": "미국 시총 TOP 10",
      "name": "5. 아마존 · AMZN",
      "unit": "달러",
      "value": 259.43,
      "change": 9.14,
      "changePct": 3.65,
      "open": 254.8,
      "high": 260.3,
      "low": 253.87,
      "asOf": "2026-12-17 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "collectedAt": "2026-12-18T07:39:15+09:00",
      "note": "",
      "marketCap": "2.81조 달러"
    },
    {
      "id": "us-avgo",
      "group": "미국 시총 TOP 10",
      "name": "6. 브로드컴 · AVGO",
      "unit": "달러",
      "value": 389.05,
      "change": 28.37,
      "changePct": 7.87,
      "open": 369.91,
      "high": 389.64,
      "low": 368,
      "asOf": "2026-12-17 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "collectedAt": "2026-12-18T07:39:15+09:00",
      "note": "",
      "marketCap": "1.86조 달러"
    },
    {
      "id": "us-meta",
      "group": "미국 시총 TOP 10",
      "name": "7. 메타 · META",
      "unit": "달러",
      "value": 703.8,
      "change": 25.89,
      "changePct": 3.82,
      "open": 692.03,
      "high": 712.45,
      "low": 687.5,
      "asOf": "2026-12-17 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "collectedAt": "2026-12-18T07:39:15+09:00",
      "note": "",
      "marketCap": "1.83조 달러"
    },
    {
      "id": "us-tsla",
      "group": "미국 시총 TOP 10",
      "name": "8. 테슬라 · TSLA",
      "unit": "달러",
      "value": 376.03,
      "change": 12.47,
      "changePct": 3.43,
      "open": 373.05,
      "high": 381.13,
      "low": 371.08,
      "asOf": "2026-12-17 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "collectedAt": "2026-12-18T07:39:15+09:00",
      "note": "",
      "marketCap": "1.49조 달러"
    },
    {
      "id": "us-lly",
      "group": "미국 시총 TOP 10",
      "name": "9. 일라이 릴리 · LLY",
      "unit": "달러",
      "value": 1325,
      "change": -6.11,
      "changePct": -0.46,
      "open": 1320,
      "high": 1331.5,
      "low": 1315.25,
      "asOf": "2026-12-17 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "collectedAt": "2026-12-18T07:39:15+09:00",
      "note": "",
      "marketCap": "1.25조 달러"
    },
    {
      "id": "us-brkb",
      "group": "미국 시총 TOP 10",
      "name": "10. 버크셔 해서웨이 · BRK.B",
      "unit": "달러",
      "value": 566.62,
      "change": 8.45,
      "changePct": 1.51,
      "open": 556.23,
      "high": 567.21,
      "low": 555.01,
      "asOf": "2026-12-17 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "collectedAt": "2026-12-18T07:39:15+09:00",
      "note": "",
      "marketCap": "1.22조 달러"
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
      "collectedAt": "2026-12-18T07:39:15+09:00",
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
      "collectedAt": "2026-12-18T07:39:15+09:00",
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
      "collectedAt": "2026-12-18T07:39:15+09:00",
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
      "collectedAt": "2026-12-18T07:39:15+09:00",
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
      "collectedAt": "2026-12-18T07:39:15+09:00",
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
      "collectedAt": "2026-12-18T07:39:15+09:00",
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
      "collectedAt": "2026-12-18T07:39:15+09:00",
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
      "collectedAt": "2026-12-18T07:39:15+09:00",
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
      "collectedAt": "2026-12-18T07:39:15+09:00",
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
      "collectedAt": "2026-12-18T07:39:15+09:00",
      "note": "",
      "marketCap": "48조 8,760억원"
    }
  ],
  "news": [
    {
      "title": "[뉴욕증시 마감] AI 투자심리 회복에 일제히 상승…나스닥 4.14%↑",
      "press": "아주경제",
      "url": "https://news.google.com/rss/articles/CBMiWkFVX3lxTE5JTk8tc05TaWtCeU54VHZ4VjJTTUN2YlFGN3NNM3l4SkJIdUpaZ2JVVkRqeml5QktyQmFOdUFEd3ZBLVJsWFdtcmNVOU5WQUJXR2RXbWlVMER2UdIBWEFVX3lxTE1ZUDl5ZTZWeGJ0b1I1c0JsZXR3VFY4cm5sd21wU09ITUNqb19yeUN6UWVRWF9LbG50bTVmWkNnd3B2dGlfV013SWRUZWJCY0I1enE0S3ZEZGk?oc=5",
      "publishedAt": "2026-12-18",
      "collectedAt": "2026-12-18T07:39:15+09:00"
    },
    {
      "title": "[글로벌증시] 뉴욕증시 상승마감…엔비디아 12% 급등",
      "press": "연합뉴스TV",
      "url": "https://news.google.com/rss/articles/CBMiZ0FVX3lxTFBOV0xOUE1zd3k4QTMtVXpTNXRtTUpZa0JseFlSVGRGbklOZmVYSnpkb1FQcGJHbXhHZU9Rb0pVMU1uN0lBMFFwdllWNFdmeHNkMjBoNDJhWFRSQ3VoakxVQ2tOSUhkdWM?oc=5",
      "publishedAt": "2026-12-18",
      "collectedAt": "2026-12-18T07:39:15+09:00"
    },
    {
      "title": "[속보] 뉴욕증시, 이틀째 상승 마감…엔비디아 11.75% 급등에 나스닥 4%↑",
      "press": "데일리안",
      "url": "https://news.google.com/rss/articles/CBMiowJBVV95cUxONThVamhZR0ZmNnZ4czNGMTA1bGlWZWhJS1dTbk1yUnNyaV9kc3dnMnc3N05PWFJ0SC1PMXlnLS03bjNMX2E0ZlMxUGo4cU1rQVhFc3d3cURzUmhRaV9GZl9Ra1VkTGJFVEVSYXY0YmtReTZZNXk3T0FRSENxeXpNQkVUaFFoX0hfam0xQUtwR0NIeGNSOEtHbGpHNnMtYmRISWRCLWxkdjVwRVJxR21iV1ZJdG5BTTBJMC1qNTJsMzlHdWgtdlZtalVudDg3WjI1eTdjOGIxTDJEN1lDZ1VHYnVoZlE5YVpBaDFSb0N3VnoxSnpmcTc1dTE1Y2E0NzBWVDNxYVVpWjVOWkxrQXdXNTdaa2ZWOWdCQklOa1NhMy1RcTg?oc=5",
      "publishedAt": "2026-12-18",
      "collectedAt": "2026-12-18T07:39:15+09:00"
    },
    {
      "title": "뉴욕 증시 급등했지만...'기대 이하' 마이크론 실적 전망이 발목 잡나 [월가 업&다운]",
      "press": "한국경제",
      "url": "https://news.google.com/rss/articles/CBMiWkFVX3lxTE11cGpNWXV3eWZtRWVQamVPME1hWW9nbVVCNWNFMWl6VE9xRDdfYWxDYmJTdGNCMXFEa2dWbzZpdkFRZjJUc3dCMENWYjhYVXVCVGo2UFl3T0J6UQ?oc=5",
      "publishedAt": "2026-12-18",
      "collectedAt": "2026-12-18T07:39:15+09:00"
    },
    {
      "title": "뉴욕증시, 이틀째 상승 마감… 나스닥 4%·S&P500 3% 급등",
      "press": "Chosunbiz",
      "url": "https://news.google.com/rss/articles/CBMingFBVV95cUxNdVgxMVNrLVExNHZtSFZzMXpBQTYybmxtY0Y5ZldDNjZjeHZRSFFBZF9sZk1VT3ZvRFpCcEhqVmxxTHpzN2puVkl4MU9xN0Fqa2EzUC1CWHRPZ2xTN3poaldVUUdjdWdBOW5NN21kWlRYakZLMS1naFdSWlF4VGpaWDBKVFJhc1pyVTNKVVJ5WElva1FPMElON2x6NV9DZ9IBsgFBVV95cUxPbzFienJLQzhjN1VNMl9LS1lQLXR2NnBUM1p0LW5ISC0zUl80VDdkX1IydEsxN1F5djN1aUd0ZjQzSUZtMjFlRDdxOWJ5dFV1enVzdEFsQkVLMFkyVU5SZDdjSDFmMWRxSGo3alItOEZBN3VzMDRtQnJlMTVrbXdqNmFwcE53QU9TZVlXTklQOVluVUNNVUM0VFdwTkV0REpITTd6SFlyd2FlWWQ4eEhIZXR3?oc=5",
      "publishedAt": "2026-12-18",
      "collectedAt": "2026-12-18T07:39:15+09:00"
    },
    {
      "title": "[뉴욕증시] AI 투자 낙관론 재점화…필리 지수 9% 급등 마감",
      "press": "연합인포맥스",
      "url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE1BN0p2blB0ZWFfM2U3SHoyLWtBVkZyQ1BrRWplYzJhZ0JGdXZwX0tYSlROdC1sdFVCZ05wdjlSVnVTYzRyaE81Q2JwZ09CdUFyTnI3QlhaS19hNlNLNkc1b2RMUVBNYTRGTkxLUXBENjc?oc=5",
      "publishedAt": "2026-12-18",
      "collectedAt": "2026-12-18T07:39:15+09:00"
    },
    {
      "title": "[서울데이터랩]미 뉴욕증시 급반등 마감…나스닥 4%대·반도체지수 8%대 강세",
      "press": "서울신문",
      "url": "https://news.google.com/rss/articles/CBMib0FVX3lxTFBrZ1JpaWczbldhTGltSGJMbHZyRlEyNFFLZWlYWTVXMDZxemNza0RXaVVuYzdQa1ZoN2YyYUU5WGZuekRCZ3pVZVRaVnd2TUtRb044VGEzeC1SckYxUWhDYUJENHhmdmVoamwwOEhkMA?oc=5",
      "publishedAt": "2026-12-18",
      "collectedAt": "2026-12-18T07:39:15+09:00"
    },
    {
      "title": "다우 1000포인트 폭등·나스닥 4.14% 급등…AI 반도체가 되살린 뉴욕증시",
      "press": "https://www.theconnectmoney.com/",
      "url": "https://news.google.com/rss/articles/CBMiYEFVX3lxTE41MVdfa2tQeG5RbUEwdHBVajRGOWMtWl9ZdlVtNVhZR2lkVUxLVGdBNTFWcmppQjEzRlhOU1M1RmVldXMxX3pqXzlveFVWdHZOWWYyckFUVFNoSTN2clpDOA?oc=5",
      "publishedAt": "2026-12-18",
      "collectedAt": "2026-12-18T07:39:15+09:00"
    },
    {
      "title": "강달러에도 환율 사흘 만에 하락…1344.8원 마감",
      "press": "이데일리",
      "url": "https://news.google.com/rss/articles/CBMigAFBVV95cUxNYTRGamVLM21ocEJhc0ZMSEpoVW1WaXlGWG5nNnlzWUlIbUQ4TTlJYTFhZjJvU1dQdzA0UmNncEczN2JxNnJ6OElWMGhYbHBraDl4WnVldlZoNENabTNYR3VOTjZUWkc0ZFRSSjZwMWlSR1JZUXJ3TnpmVEZ4RENQbA?oc=5",
      "publishedAt": "2026-12-17",
      "collectedAt": "2026-12-18T07:39:15+09:00"
    },
    {
      "title": "[외환] 수출업체 달러 매도에…환율 1344.8원으로 하락",
      "press": "자본시장뉴스",
      "url": "https://news.google.com/rss/articles/CBMiaEFVX3lxTE5LR0hWdmV4QXZyc1JxYVlPNXlQUmlPenZQNklpcG1DMWFZZWpzOHFvQ3lQaGM2VUhabW5aZm4wTU05bHZpbWNQcm1CenpfTTRwdm1YMU0tbmY5ekt5TFAwdFlwMVUwUXNn?oc=5",
      "publishedAt": "2026-12-17",
      "collectedAt": "2026-12-18T07:39:15+09:00"
    },
    {
      "title": "[외환+] 1360원 문턱서 꺾인 환율···강달러에도 1344.8원 마감",
      "press": "서울파이낸스",
      "url": "https://news.google.com/rss/articles/CBMiakFVX3lxTE9LdVlJbUZzaWcxdHU5TGVIckVxZldGOFNQWHN2VmNIWV9qZGdpUTRic2ZmUlpZc1hQSTN6NlNsaHpaR21yOVBNR3hDYkJrakJyUThNcnFROGJxLW9ZUGJUa0VkeVlyeFZ0YWc?oc=5",
      "publishedAt": "2026-12-17",
      "collectedAt": "2026-12-18T07:39:15+09:00"
    },
    {
      "title": "[마감시황]코스피, 3거래일 만에 5,100대 회복…2.26% 오른 5,153.66 마감",
      "press": "남도일보",
      "url": "https://news.google.com/rss/articles/CBMibEFVX3lxTFBUdEpxWElFalBHeU01dlJOTGVwSUVheVdwY1hyWlFybHVQaENGSVhUcUZjWTRfdC1vR2E0Uk5ZelZaTkZEbTZ2Qlc2NW1KQzY4VVNtYko2U0toZmhOLU9IdXluVENNQ0Y4TXNGU9IBcEFVX3lxTFBGVG5wQTJuXzhveTVuNmRXVWsxNTZ6OEhRSnE4N2M4QWl1QzU5REtRRzBkQUh2Rk1yUTNhRk1KZ0tvNmV5aGhqVEx3QnkyZXg5d2dnbUVvSWRsQVBkcVZnLWdfcFA0YjRDX0ptZTJYbEM?oc=5",
      "publishedAt": "2026-12-17",
      "collectedAt": "2026-12-18T07:39:15+09:00"
    },
    {
      "title": "The Nasdaq Is Back in the Green for 2026, but Tech Stocks Are Still 22% Off Their High",
      "press": "24/7 Wall St.",
      "url": "https://news.google.com/rss/articles/CBMixwFBVV95cUxQaU5rQmRyQ05ubWhrZ1pSNjdtTEZ5X3oyUUZseHozMTVhUDE3QU9DMGVpUHh5VndrTlc0Z3lSV3FkRHluTjVoa2ZURHNfcmNKMmZ1bTY2NFg3QVgyM0lNQkNHMFZIRXFhSmUzXzhJTVVaWlFpVWdXWUNmWE5UN0VMbDFYSGVxbmxVM1Y4MWhMZTZpY1dkSHQ3NDRza0lleXlfR0k2SU1SYWJISXhyUjhweHJvSmhkc1lFNGo4YkNTZ1ZWLVFjRWtB?oc=5",
      "publishedAt": "2026-12-18",
      "collectedAt": "2026-12-18T07:39:15+09:00"
    },
    {
      "title": "Opendoor’s CEO Is Buying the Stock at 88 Cents",
      "press": "24/7 Wall St.",
      "url": "https://news.google.com/rss/articles/CBMikwFBVV95cUxOUi05d2s1dm1Kc25LdE51c1JXa0V1V2l1Y19MZjJXZHlHeGtDYzBoWEZOMjM1Zk1sQ0I3QXhaWklyNzd6TEJVWVJnQVpnM1pIZWhiYkRQNEh2em5uc1BpeV9pNnY4ZERuTUxyQ3dqRW1jWVhSZ3hibGdlckhnTlZteExSZDI1eTc0QWROYUFSdHdIMXc?oc=5",
      "publishedAt": "2026-12-18",
      "collectedAt": "2026-12-18T07:39:15+09:00"
    },
    {
      "title": "Cantor Says “Don’t Sleep On” Nvidia, But This Firm Sees NVDA Stock At Just $100",
      "press": "24/7 Wall St.",
      "url": "https://news.google.com/rss/articles/CBMiugFBVV95cUxPVVpVT2RmVTRfLWdaOTlmVkJ2eWloUUZoZ0c5ZGtTeFFMVWdxOEVCMmNFeVE2ZF9NNjhoVHpKWHpqNmhXNzBSN3Y3b09UX0lKMGlZOHlkV1N3Y3hJWm9yUV8zdlBQSDJRTEZpajZOX3RZUjl4LVhxRVhOVTVuYm1HVDZYVXJIX2g4TWVFTWNWZlc4emhCNmIwRzBOYmhHNF9vQ3JhUWhkWUpYQnJnQU1xdzRqbmxVTS0zSHc?oc=5",
      "publishedAt": "2026-12-17",
      "collectedAt": "2026-12-18T07:39:15+09:00"
    }
  ]
};
