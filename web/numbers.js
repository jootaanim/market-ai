// 시황 현황판 숫자 파일 (GitHub Actions가 5분마다 자동 생성)
// - 시세: CNBC 시세 데이터(지연 시세일 수 있음), 뉴스: Google 뉴스 RSS
// - 가져오지 못한 지표는 이전 값을 그대로 두며, 그 값의 asOf·collectedAt이 함께 남는다.
window.MARKET_DATA = {
  "generatedAt": "2026-12-18T15:54:00+09:00",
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
      "asOf": "2026-12-18 종가 (한국 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "collectedAt": "2026-12-18T15:54:00+09:00",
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
      "asOf": "2026-12-18 종가 (한국 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "collectedAt": "2026-12-18T15:54:00+09:00",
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
      "asOf": "2026-12-17 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "collectedAt": "2026-12-18T15:54:00+09:00",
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
      "asOf": "2026-12-17 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "collectedAt": "2026-12-18T15:54:00+09:00",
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
      "asOf": "2026-12-17 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "collectedAt": "2026-12-18T15:54:00+09:00",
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
      "asOf": "2026-12-17 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "collectedAt": "2026-12-18T15:54:00+09:00",
      "note": ""
    },
    {
      "id": "usdkrw",
      "group": "환율",
      "name": "원/달러 (USD)",
      "unit": "원",
      "value": 1342.25,
      "change": 2.4,
      "changePct": 0.18,
      "open": 1340.12,
      "high": 1345,
      "low": 1335.56,
      "asOf": "2026-12-18 01:53 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "collectedAt": "2026-12-18T15:54:00+09:00",
      "note": ""
    },
    {
      "id": "jpykrw",
      "group": "환율",
      "name": "원/엔 (100엔)",
      "unit": "원",
      "value": 833.28,
      "change": 3.91,
      "changePct": 0.47,
      "open": 829.17,
      "high": 835.3,
      "low": 826.46,
      "asOf": "2026-12-18 01:53 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "collectedAt": "2026-12-18T15:54:00+09:00",
      "note": ""
    },
    {
      "id": "eurkrw",
      "group": "환율",
      "name": "원/유로 (EUR)",
      "unit": "원",
      "value": 1441.17,
      "change": 4.45,
      "changePct": 0.31,
      "open": 1436.19,
      "high": 1443.19,
      "low": 1432.61,
      "asOf": "2026-12-18 01:53 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "collectedAt": "2026-12-18T15:54:00+09:00",
      "note": ""
    },
    {
      "id": "us10y",
      "group": "채권금리",
      "name": "미국 국채 10년",
      "unit": "%",
      "value": 4.979,
      "change": 0.008,
      "changePct": "확인 필요",
      "open": 4.983,
      "high": 4.991,
      "low": 4.971,
      "asOf": "2026-12-18 01:53 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "collectedAt": "2026-12-18T15:54:00+09:00",
      "note": "금리는 등락률 미사용"
    },
    {
      "id": "kr3y",
      "group": "채권금리",
      "name": "한국 국고채 3년",
      "unit": "%",
      "value": 3.547,
      "change": 0.044,
      "changePct": "확인 필요",
      "open": 3.538,
      "high": 3.559,
      "low": 3.531,
      "asOf": "2026-12-18 15:49 시세 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "collectedAt": "2026-12-18T15:54:00+09:00",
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
      "collectedAt": "2026-12-18T15:54:00+09:00",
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
      "collectedAt": "2026-12-18T15:54:00+09:00",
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
      "collectedAt": "2026-12-18T15:54:00+09:00",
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
      "value": 3692.4,
      "change": -42.2,
      "changePct": -1.13,
      "open": 3717.5,
      "high": 3731.8,
      "low": 3688.2,
      "asOf": "2026-12-18 01:43 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "collectedAt": "2026-12-18T15:54:00+09:00",
      "note": ""
    },
    {
      "id": "silver",
      "group": "원자재",
      "name": "은",
      "unit": "달러/oz",
      "value": 42.9,
      "change": -0.83,
      "changePct": -1.89,
      "open": 43.59,
      "high": 43.66,
      "low": 42.79,
      "asOf": "2026-12-18 01:43 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "collectedAt": "2026-12-18T15:54:00+09:00",
      "note": ""
    },
    {
      "id": "wti",
      "group": "원자재",
      "name": "WTI 유가",
      "unit": "달러/배럴",
      "value": 81.23,
      "change": -0.28,
      "changePct": -0.34,
      "open": 81.15,
      "high": 81.5,
      "low": 80.92,
      "asOf": "2026-12-18 01:18 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "collectedAt": "2026-12-18T15:54:00+09:00",
      "note": ""
    },
    {
      "id": "btc",
      "group": "암호화폐",
      "name": "비트코인",
      "unit": "달러",
      "value": 44853.63,
      "change": -1204.87,
      "changePct": -2.62,
      "open": 46057,
      "high": 46180.11,
      "low": 44270.5,
      "asOf": "2026-12-18 01:53 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "collectedAt": "2026-12-18T15:54:00+09:00",
      "note": ""
    },
    {
      "id": "eth",
      "group": "암호화폐",
      "name": "이더리움",
      "unit": "달러",
      "value": 1428.15,
      "change": -60.71,
      "changePct": -4.08,
      "open": 1489.49,
      "high": 1493.34,
      "low": 1413.55,
      "asOf": "2026-12-18 01:53 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "collectedAt": "2026-12-18T15:54:00+09:00",
      "note": ""
    },
    {
      "id": "bnb",
      "group": "암호화폐",
      "name": "BNB",
      "unit": "달러",
      "value": 431.5,
      "change": -3.2,
      "changePct": -0.74,
      "open": 434.7,
      "high": 447.8,
      "low": 430.5,
      "asOf": "2026-12-18 15:54 시세 (한국 시간, 24시간 기준)",
      "source": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "ohlcSource": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "collectedAt": "2026-12-18T15:54:00+09:00",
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
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-17 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "collectedAt": "2026-12-18T15:54:00+09:00",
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
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-17 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "collectedAt": "2026-12-18T15:54:00+09:00",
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
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-17 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "collectedAt": "2026-12-18T15:54:00+09:00",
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
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-17 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "collectedAt": "2026-12-18T15:54:00+09:00",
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
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-17 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "collectedAt": "2026-12-18T15:54:00+09:00",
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
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-17 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "collectedAt": "2026-12-18T15:54:00+09:00",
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
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-17 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "collectedAt": "2026-12-18T15:54:00+09:00",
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
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-17 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "collectedAt": "2026-12-18T15:54:00+09:00",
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
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-17 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "collectedAt": "2026-12-18T15:54:00+09:00",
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
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-17 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "collectedAt": "2026-12-18T15:54:00+09:00",
      "note": "",
      "marketCap": "1.22조 달러"
    },
    {
      "id": "kr-005930",
      "group": "한국 시총 TOP 10",
      "name": "1. 삼성전자",
      "unit": "원",
      "value": 178100,
      "change": -900,
      "changePct": -0.5,
      "open": 181600,
      "high": 182600,
      "low": 175900,
      "decimals": 0,
      "asOf": "2026-12-18 15:53 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "collectedAt": "2026-12-18T15:54:00+09:00",
      "note": "",
      "marketCap": "1,041조 2,222억원"
    },
    {
      "id": "kr-000660",
      "group": "한국 시총 TOP 10",
      "name": "2. SK하이닉스",
      "unit": "원",
      "value": 1225000,
      "change": 1000,
      "changePct": 0.08,
      "open": 1250000,
      "high": 1267000,
      "low": 1194000,
      "decimals": 0,
      "asOf": "2026-12-18 15:53 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "collectedAt": "2026-12-18T15:54:00+09:00",
      "note": "",
      "marketCap": "865조 8,289억원"
    },
    {
      "id": "kr-402340",
      "group": "한국 시총 TOP 10",
      "name": "3. SK스퀘어",
      "unit": "원",
      "value": 712000,
      "change": -10000,
      "changePct": -1.39,
      "open": 739000,
      "high": 745000,
      "low": 707000,
      "decimals": 0,
      "asOf": "2026-12-18 15:53 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "collectedAt": "2026-12-18T15:54:00+09:00",
      "note": "",
      "marketCap": "93조 9,299억원"
    },
    {
      "id": "kr-373220",
      "group": "한국 시총 TOP 10",
      "name": "4. LG에너지솔루션",
      "unit": "원",
      "value": 352500,
      "change": -6000,
      "changePct": -1.67,
      "open": 359500,
      "high": 364000,
      "low": 349500,
      "decimals": 0,
      "asOf": "2026-12-18 15:53 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "collectedAt": "2026-12-18T15:54:00+09:00",
      "note": "",
      "marketCap": "82조 4,850억원"
    },
    {
      "id": "kr-009150",
      "group": "한국 시총 TOP 10",
      "name": "5. 삼성전기",
      "unit": "원",
      "value": 977000,
      "change": 1000,
      "changePct": 0.1,
      "open": 1036000,
      "high": 1036000,
      "low": 963000,
      "decimals": 0,
      "asOf": "2026-12-18 15:53 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "collectedAt": "2026-12-18T15:54:00+09:00",
      "note": "",
      "marketCap": "72조 9,757억원"
    },
    {
      "id": "kr-207940",
      "group": "한국 시총 TOP 10",
      "name": "6. 삼성바이오로직스",
      "unit": "원",
      "value": 1377000,
      "change": -28000,
      "changePct": -1.99,
      "open": 1406000,
      "high": 1429000,
      "low": 1362000,
      "decimals": 0,
      "asOf": "2026-12-18 15:53 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "collectedAt": "2026-12-18T15:54:00+09:00",
      "note": "",
      "marketCap": "66조 8,684억원"
    },
    {
      "id": "kr-005380",
      "group": "한국 시총 TOP 10",
      "name": "7. 현대차",
      "unit": "원",
      "value": 272500,
      "change": 7500,
      "changePct": 2.83,
      "open": 270000,
      "high": 278500,
      "low": 263500,
      "decimals": 0,
      "asOf": "2026-12-18 15:53 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "collectedAt": "2026-12-18T15:54:00+09:00",
      "note": "",
      "marketCap": "55조 4,446억원"
    },
    {
      "id": "kr-032830",
      "group": "한국 시총 TOP 10",
      "name": "8. 삼성생명",
      "unit": "원",
      "value": 264500,
      "change": 2500,
      "changePct": 0.95,
      "open": 266500,
      "high": 267000,
      "low": 259500,
      "decimals": 0,
      "asOf": "2026-12-18 15:53 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "collectedAt": "2026-12-18T15:54:00+09:00",
      "note": "",
      "marketCap": "52조 9,000억원"
    },
    {
      "id": "kr-068270",
      "group": "한국 시총 TOP 10",
      "name": "9. 셀트리온",
      "unit": "원",
      "value": 211500,
      "change": -2000,
      "changePct": -0.94,
      "open": 215000,
      "high": 217000,
      "low": 207500,
      "decimals": 0,
      "asOf": "2026-12-18 15:53 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/068270"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/068270"
      },
      "collectedAt": "2026-12-18T15:54:00+09:00",
      "note": "",
      "marketCap": "49조 953억원"
    },
    {
      "id": "kr-105560",
      "group": "한국 시총 TOP 10",
      "name": "10. KB금융",
      "unit": "원",
      "value": 137500,
      "change": 200,
      "changePct": 0.15,
      "open": 139300,
      "high": 140800,
      "low": 137100,
      "decimals": 0,
      "asOf": "2026-12-18 15:53 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "collectedAt": "2026-12-18T15:54:00+09:00",
      "note": "",
      "marketCap": "48조 7,696억원"
    }
  ],
  "news": [
    {
      "title": "[마감시황] 코스피, 외국인 팔자세에 약보합…5150선 턱걸이",
      "press": "아주경제",
      "url": "https://news.google.com/rss/articles/CBMiWkFVX3lxTE9kbkRHbHlqd1RxZUZGSF84b1dvVl9QU1NRNlQzd29DOVRtZDZXUldfNGxWcU8zcWgtQWI5LThGbGRVZ3UxWlJjcUxONlIzM09mdHBHQ1N2ZmplQdIBWEFVX3lxTE9rUWczQlJJUHcxZ04zdnkwWTV4LWR6a3RjYmJQTTQtVG14c3k5UHFoeUI5UmRhNUJUTXBwRC1HSzgxclJwdWNsZ3R5R0UyTm9sZWVmUWxsOEE?oc=5",
      "publishedAt": "2026-12-18",
      "collectedAt": "2026-12-18T15:54:00+09:00"
    },
    {
      "title": "[도쿄증시-마감] AI·반도체주 강세에 6만선 회복",
      "press": "KB Think",
      "url": "https://news.google.com/rss/articles/CBMickFVX3lxTFBVcV9NaEZNWE1ybnlYZHBWTmNubzhXNHJZVXFhMjVKQUlWZ3JTVTJ1MUJSQ1NyaXJQdEEteS1RTkl4eHFXSEkwaWVmS0VSYWdnRlRkZUJiWnh6VXplNWt6VkdaODF2S3VkY21LT0Y1czRZZw?oc=5",
      "publishedAt": "2026-12-18",
      "collectedAt": "2026-12-18T15:54:00+09:00"
    },
    {
      "title": "[시황발자국] 12월 18일(금) 마감시황 : 코스피 5,150(-0.06%) 보합·코스닥 746(+0.47%) 상승! BOJ 31년만 최고금리 & 다음 주 전략",
      "press": "네이버 프리미엄콘텐츠",
      "url": "https://news.google.com/rss/articles/CBMiiAFBVV95cUxOcDFZb3BIMERIeXF4ZkR6bXZaMzdvNW5IMnhiZEtQVFZsQll5bVNVbkllY0lRUW9iVWFORGJYR2JTUkhUR1ZMd19WUVI5YTA2U2JJT1FwRndmRk9fMi1oRTVHeUphOXhqdjBHVTZSWWVUclk2T1FOZ0R5ekw3bmtacTRtdDc3MFgz?oc=5",
      "publishedAt": "2026-12-18",
      "collectedAt": "2026-12-18T15:54:00+09:00"
    },
    {
      "title": "[마감시황] 코스피, 장중 5200선 넘었지만…외인 매도에 약보합 마감",
      "press": "블록미디어",
      "url": "https://news.google.com/rss/articles/CBMiWEFVX3lxTE55R2NIbG1EQnJjRW80aTRlNzYyemVUWnFrT3AyS2NHRHVwRzdDNlRWandkVmlhUDdwaXNTWVNwY2FKM21Lc0VNOVNYTlBNRWh5M3IzQmFYMUw?oc=5",
      "publishedAt": "2026-12-18",
      "collectedAt": "2026-12-18T15:54:00+09:00"
    },
    {
      "title": "[뉴욕 증시] AI 투자심리 되살아났다…3대 지수 일제히 상승, 필리 8% 급등",
      "press": "한양경제",
      "url": "https://news.google.com/rss/articles/CBMickFVX3lxTE5Ma2p3Y05tenlDaDRJbDNtMUc0cGdGdXJOTm5hY3h1TkF4VlA0QjNRN01yQi1jUmNFVEhJOGtIcm1yTEJsR2dNbWxzbjBnV3Z4QXh1c0RXYVZoWV9zTnBDWDNIczZSVUNIbnhXa2RDMUtuZw?oc=5",
      "publishedAt": "2026-12-18",
      "collectedAt": "2026-12-18T15:54:00+09:00"
    },
    {
      "title": "뉴욕증시, 이틀 연속 상승 마감…엔비디아 12% 급등에 나스닥 4.1% 상승",
      "press": "시사뉴스",
      "url": "https://news.google.com/rss/articles/CBMiXkFVX3lxTE9PX1ZpNmdBM2VwV1FiYWhlQjBiT3F4d3NsUXRWUTRqWUxKalJVUUZJelBFa1kyZFFGTGlOZlVGb08taTRYYnU1QUlmSWYtSkVjczA2dG83TkpvWm40cGc?oc=5",
      "publishedAt": "2026-12-18",
      "collectedAt": "2026-12-18T15:54:00+09:00"
    },
    {
      "title": "급등세 멈춘 원·달러 환율 1,340원대 복귀…달러 강세는 여전",
      "press": "nbn 시사경제",
      "url": "https://news.google.com/rss/articles/CBMiakFVX3lxTFBHQzg1dDNaaXJmU2R2X3c1Y0xTa05HeFRwNE41RFF4Ql9NdUJlTW9rbGU1M1Ztd25mVEtYa3lieVNRYVBqUE9uQUlENmxhVlRBQTNxMEhnT29xOTZycG5sV1czdXVaVUZpR3c?oc=5",
      "publishedAt": "2026-12-18",
      "collectedAt": "2026-12-18T15:54:00+09:00"
    },
    {
      "title": "[오늘의 원화] 달러-원 1,342.5원 출발…전 거래일 마감보다 2.3원 낮게",
      "press": "토큰포스트",
      "url": "https://news.google.com/rss/articles/CBMiWEFVX3lxTE5yR3NJMURHd3IyMGZuR2VHSXJTajZzNkRfNERWSnRpSWNVbS12RWtPdEdjZkRwMXJtb1QydXBwVzdoSmdObm8xSGZTbFBjbGRvemlwcmNrVjfSAV5BVV95cUxPNnQ0cHpxaGZsazN5Z0xKOExVVU9JamJ1NTJObnBqVjE3ZkxqRmdhZlN5aEhSX3Z4djBTZm05cTNVcURFOVMydG5xQVpsMmVOSm9ETUx1WEJHRFJBYlJn?oc=5",
      "publishedAt": "2026-12-18",
      "collectedAt": "2026-12-18T15:54:00+09:00"
    },
    {
      "title": "[개장시황] 코스피, 8.09포인트(-0.16%) 내린 5145.57 출발",
      "press": "라이센스뉴스",
      "url": "https://news.google.com/rss/articles/CBMia0FVX3lxTE5BcFhZWkZlblFfd0RjODBGeWVJSFNzZmxoMl94a3NpVlY0Yl80RVJQTlNKbzBIa1hudWpRdDVCYzJ1NEtkMFFxck1rZGYweWtnS18yM25RU2dIVEdiREREYUJJSHJDWGJ2WGhN?oc=5",
      "publishedAt": "2026-12-18",
      "collectedAt": "2026-12-18T15:54:00+09:00"
    },
    {
      "title": "뉴욕증시, 반도체 랠리에 급등 마감…나스닥 4.1% ↑",
      "press": "SBS Biz",
      "url": "https://news.google.com/rss/articles/CBMiU0FVX3lxTE1rOUVmM2tfTE5seEZFYzZhcTRZanZ5UW5MYnl0TVo5a2tTYnhkSTBQMmV0UjZQZllJa0hYV3M0MW9NOTk0a05KaE5SVzBpX3RUTTBR0gFYQVVfeXFMT09ZU3BEbC1aUWl0dDJvdGFMYm9IdFZzdUZHZng1X19WYlYzdGk4N1FGNFhsemlHaUhpSFBwSmpVODVMb2drYVhUWHZHVG14UlpHd2VNVGtxUg?oc=5",
      "publishedAt": "2026-12-18",
      "collectedAt": "2026-12-18T15:54:00+09:00"
    },
    {
      "title": "[개장] 뉴욕증시, AI 투심 회복에 상승..나스닥 4%↑",
      "press": "알파경제",
      "url": "https://news.google.com/rss/articles/CBMibkFVX3lxTE84aU05M3NJeDZRVmxuMGhEZGdMZDJZcmZZT2RXeFFxbm5Gcjk2Tnp6QmZsWVpja0EtZVZkNlhwT2xGYmxneWJDaUlzaWdONXh5UlI0b2dZWE5lRzV6ejhveTN4UWgyaG8tM1ZQQ0JR?oc=5",
      "publishedAt": "2026-12-18",
      "collectedAt": "2026-12-18T15:54:00+09:00"
    },
    {
      "title": "뉴욕증시, 기술주 반등에 급등 마감…나스닥 4.1% ↑ [굿모닝 마켓]",
      "press": "SBS Biz",
      "url": "https://news.google.com/rss/articles/CBMiU0FVX3lxTE15Y2wtai15WEkxcDlyR2pvN3BQQ1pGeEpsRHplMEgwcWI3NkNMeDZEaTRSbExrX1pjNndaTnhWM0Q5QTBDNmQ2YjVZWEYtSk5WMm1j0gFYQVVfeXFMUFFQamZBcGpSZHgtT2dxVEptOGo0OV9MTjBnRkNMT1Q0YUtpQk9iTVRQa0Y4eFVvcDVqZ1ZmckVhUkczRWhKUExFZjJHa0d2eVR0d0R0LThRQw?oc=5",
      "publishedAt": "2026-12-18",
      "collectedAt": "2026-12-18T15:54:00+09:00"
    },
    {
      "title": "Stocks surge, Nasdaq leaps more than 4% as tech powers rally",
      "press": "Reuters",
      "url": "https://news.google.com/rss/articles/CBMiqwFBVV95cUxQRTg2ZmNGOVJIOHk1N1VlZ19kc0FnX2N4d0ozU0JQMUY1eHA3TDgwa2hTRjhLeDA1NE1lcXVaZmp4MGV5Tm5Ya0NoU0dsd3ZOSHZxNFZ6S1Vpc25oeEx3Qm05Z3FWWi0xYUR3Q0F3UU56OFY2azY0WFg1dlBaMHhnZExFSHZYVENMc204YnNLYnBaVHJUdTNSUWdBaW1hd3pibHFwTVYyWVNyTWs?oc=5",
      "publishedAt": "2026-12-18",
      "collectedAt": "2026-12-18T15:54:00+09:00"
    },
    {
      "title": "Opendoor’s CEO Is Buying the Stock at 88 Cents",
      "press": "24/7 Wall St.",
      "url": "https://news.google.com/rss/articles/CBMikwFBVV95cUxOUi05d2s1dm1Kc25LdE51c1JXa0V1V2l1Y19MZjJXZHlHeGtDYzBoWEZOMjM1Zk1sQ0I3QXhaWklyNzd6TEJVWVJnQVpnM1pIZWhiYkRQNEh2em5uc1BpeV9pNnY4ZERuTUxyQ3dqRW1jWVhSZ3hibGdlckhnTlZteExSZDI1eTc0QWROYUFSdHdIMXc?oc=5",
      "publishedAt": "2026-12-18",
      "collectedAt": "2026-12-18T15:54:00+09:00"
    },
    {
      "title": "THE CLOSING BELL: Wall Street rallies to its best day in weeks as AI chip stocks lead the way",
      "press": "WPTF",
      "url": "https://news.google.com/rss/articles/CBMiwwFBVV95cUxQc2JpVUhJenVNVGZVM0JaSHoxOWhyeFJvRXAtajJ6c1M2QlNySzl3cjQzZ2oxRjRTX1VMaTdlVjRnak9qLTVtRVd2TEFJX3FPY29vbnpGRmZOYXJxWlFUNE1JZ2ozQlNQRmZIaXd6S3F0SjFjbHBBbFQ3cWRiQ2JqV3N6c2RQQW15RWJMcmtGY1N4WmN5S3dSTkUwekhqRFpDbEVmWHhzY1k3VG1iTDNidlJneVhmMzJFMlNyRERrSzNRd0E?oc=5",
      "publishedAt": "2026-12-17",
      "collectedAt": "2026-12-18T15:54:00+09:00"
    }
  ]
};
