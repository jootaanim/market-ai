// 시황 현황판 숫자 파일 (GitHub Actions가 5분마다 자동 생성)
// - 시세: CNBC 시세 데이터(지연 시세일 수 있음), 뉴스: Google 뉴스 RSS
// - 가져오지 못한 지표는 이전 값을 그대로 두며, 그 값의 asOf·collectedAt이 함께 남는다.
window.MARKET_DATA = {
  "generatedAt": "2026-12-11T16:17:20+09:00",
  "metrics": [
    {
      "id": "kospi",
      "group": "주식",
      "name": "코스피",
      "unit": "pt",
      "value": 5064.32,
      "change": -286.77,
      "changePct": -5.36,
      "open": 5139.76,
      "high": 5192.66,
      "low": 5064.08,
      "asOf": "2026-12-11 종가 (한국 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "collectedAt": "2026-12-11T16:17:20+09:00",
      "note": ""
    },
    {
      "id": "kosdaq",
      "group": "주식",
      "name": "코스닥",
      "unit": "pt",
      "value": 707.88,
      "change": -25.9,
      "changePct": -3.53,
      "open": 709.22,
      "high": 721.08,
      "low": 702.59,
      "asOf": "2026-12-11 종가 (한국 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "collectedAt": "2026-12-11T16:17:20+09:00",
      "note": ""
    },
    {
      "id": "sp500",
      "group": "주식",
      "name": "S&P 500",
      "unit": "pt",
      "value": 7046.57,
      "change": -211.5,
      "changePct": -2.91,
      "open": 7206.08,
      "high": 7266.13,
      "low": 7038.67,
      "asOf": "2026-12-10 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "collectedAt": "2026-12-11T16:17:20+09:00",
      "note": ""
    },
    {
      "id": "nasdaq",
      "group": "주식",
      "name": "나스닥 종합",
      "unit": "pt",
      "value": 23334.34,
      "change": -729.04,
      "changePct": -3.03,
      "open": 23872.02,
      "high": 24194.92,
      "low": 23303.29,
      "asOf": "2026-12-10 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "collectedAt": "2026-12-11T16:17:20+09:00",
      "note": ""
    },
    {
      "id": "dow",
      "group": "주식",
      "name": "다우 존스",
      "unit": "pt",
      "value": 49148.59,
      "change": -1586.58,
      "changePct": -3.13,
      "open": 50310.74,
      "high": 50480.35,
      "low": 49106.27,
      "asOf": "2026-12-10 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "collectedAt": "2026-12-11T16:17:20+09:00",
      "note": ""
    },
    {
      "id": "ndx",
      "group": "주식",
      "name": "나스닥 100",
      "unit": "pt",
      "value": 25980.12,
      "change": -872.32,
      "changePct": -3.25,
      "open": 26588.46,
      "high": 26995,
      "low": 25946.64,
      "asOf": "2026-12-10 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "collectedAt": "2026-12-11T16:17:20+09:00",
      "note": ""
    },
    {
      "id": "usdkrw",
      "group": "환율",
      "name": "원/달러 (USD)",
      "unit": "원",
      "value": 1327.43,
      "change": -1.22,
      "changePct": -0.09,
      "open": 1329.78,
      "high": 1335.2,
      "low": 1326.88,
      "asOf": "2026-12-11 02:17 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "collectedAt": "2026-12-11T16:17:20+09:00",
      "note": ""
    },
    {
      "id": "jpykrw",
      "group": "환율",
      "name": "원/엔 (100엔)",
      "unit": "원",
      "value": 822.65,
      "change": 0.62,
      "changePct": 0.08,
      "open": 821.83,
      "high": 826.46,
      "low": 821.49,
      "asOf": "2026-12-11 02:17 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "collectedAt": "2026-12-11T16:17:20+09:00",
      "note": ""
    },
    {
      "id": "eurkrw",
      "group": "환율",
      "name": "원/유로 (EUR)",
      "unit": "원",
      "value": 1432.03,
      "change": 2.27,
      "changePct": 0.16,
      "open": 1429.76,
      "high": 1438.44,
      "low": 1429.09,
      "asOf": "2026-12-11 02:17 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "collectedAt": "2026-12-11T16:17:20+09:00",
      "note": ""
    },
    {
      "id": "us10y",
      "group": "채권금리",
      "name": "미국 국채 10년",
      "unit": "%",
      "value": 4.883,
      "change": -0.046,
      "changePct": "확인 필요",
      "open": 4.899,
      "high": 4.911,
      "low": 4.871,
      "asOf": "2026-12-11 02:17 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "collectedAt": "2026-12-11T16:17:20+09:00",
      "note": "금리는 등락률 미사용"
    },
    {
      "id": "kr3y",
      "group": "채권금리",
      "name": "한국 국고채 3년",
      "unit": "%",
      "value": 3.557,
      "change": -0.069,
      "changePct": "확인 필요",
      "open": 3.592,
      "high": 3.603,
      "low": 3.553,
      "asOf": "2026-12-11 16:06 시세 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "collectedAt": "2026-12-11T16:17:20+09:00",
      "note": "금리는 등락률 미사용"
    },
    {
      "id": "krcorp3y",
      "group": "채권금리",
      "name": "한국 회사채 3년 (AA-)",
      "unit": "%",
      "value": 4.313,
      "change": -0.001,
      "changePct": "확인 필요",
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-10 일별 금리 (한국은행)",
      "source": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "ohlcSource": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "collectedAt": "2026-12-11T16:17:20+09:00",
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
      "asOf": "2026-12-09 일별 금리 (한국은행)",
      "source": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "ohlcSource": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "collectedAt": "2026-12-11T16:17:20+09:00",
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
      "collectedAt": "2026-12-11T16:17:20+09:00",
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
      "value": 3686.7,
      "change": -59.1,
      "changePct": -1.58,
      "open": 3704.9,
      "high": 3712.6,
      "low": 3662.3,
      "asOf": "2026-12-11 02:07 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "collectedAt": "2026-12-11T16:17:20+09:00",
      "note": ""
    },
    {
      "id": "silver",
      "group": "원자재",
      "name": "은",
      "unit": "달러/oz",
      "value": 43,
      "change": -1.32,
      "changePct": -2.98,
      "open": 43.17,
      "high": 43.45,
      "low": 42.51,
      "asOf": "2026-12-11 02:07 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "collectedAt": "2026-12-11T16:17:20+09:00",
      "note": ""
    },
    {
      "id": "wti",
      "group": "원자재",
      "name": "WTI 유가",
      "unit": "달러/배럴",
      "value": 78.86,
      "change": -3.05,
      "changePct": -3.72,
      "open": 81.37,
      "high": 81.39,
      "low": 78.84,
      "asOf": "2026-12-11 02:07 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "collectedAt": "2026-12-11T16:17:20+09:00",
      "note": ""
    },
    {
      "id": "btc",
      "group": "암호화폐",
      "name": "비트코인",
      "unit": "달러",
      "value": 46735.5,
      "change": -555.75,
      "changePct": -1.18,
      "open": 47309.25,
      "high": 47519.75,
      "low": 46377.75,
      "asOf": "2026-12-11 02:17 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "collectedAt": "2026-12-11T16:17:20+09:00",
      "note": ""
    },
    {
      "id": "eth",
      "group": "암호화폐",
      "name": "이더리움",
      "unit": "달러",
      "value": 1444.88,
      "change": -17.2,
      "changePct": -1.18,
      "open": 1463.8,
      "high": 1464.37,
      "low": 1436.88,
      "asOf": "2026-12-11 02:17 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "collectedAt": "2026-12-11T16:17:20+09:00",
      "note": ""
    },
    {
      "id": "bnb",
      "group": "암호화폐",
      "name": "BNB",
      "unit": "달러",
      "value": 440.02,
      "change": -10.2,
      "changePct": -2.27,
      "open": 450.22,
      "high": 453.33,
      "low": 437.41,
      "asOf": "2026-12-11 16:17 시세 (한국 시간, 24시간 기준)",
      "source": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "ohlcSource": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "collectedAt": "2026-12-11T16:17:20+09:00",
      "note": "USDT 기준 시세"
    },
    {
      "id": "us-aapl",
      "group": "미국 시총 TOP 10",
      "name": "1. 애플 · AAPL",
      "unit": "달러",
      "value": 341.43,
      "change": -10.84,
      "changePct": -3.08,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-10 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "collectedAt": "2026-12-11T16:17:20+09:00",
      "note": "",
      "marketCap": "4.96조 달러"
    },
    {
      "id": "us-msft",
      "group": "미국 시총 TOP 10",
      "name": "2. 마이크로소프트 · MSFT",
      "unit": "달러",
      "value": 441.6,
      "change": -16.29,
      "changePct": -3.56,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-10 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "collectedAt": "2026-12-11T16:17:20+09:00",
      "note": "",
      "marketCap": "3.28조 달러"
    },
    {
      "id": "us-googl",
      "group": "미국 시총 TOP 10",
      "name": "3. 알파벳 · GOOGL",
      "unit": "달러",
      "value": 271.98,
      "change": -10.56,
      "changePct": -3.74,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-10 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "collectedAt": "2026-12-11T16:17:20+09:00",
      "note": "",
      "marketCap": "3.26조 달러"
    },
    {
      "id": "us-nvda",
      "group": "미국 시총 TOP 10",
      "name": "4. 엔비디아 · NVDA",
      "unit": "달러",
      "value": 125.57,
      "change": -7.25,
      "changePct": -5.46,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-10 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "collectedAt": "2026-12-11T16:17:20+09:00",
      "note": "",
      "marketCap": "3.03조 달러"
    },
    {
      "id": "us-amzn",
      "group": "미국 시총 TOP 10",
      "name": "5. 아마존 · AMZN",
      "unit": "달러",
      "value": 249.89,
      "change": -7.66,
      "changePct": -2.97,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-10 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "collectedAt": "2026-12-11T16:17:20+09:00",
      "note": "",
      "marketCap": "2.70조 달러"
    },
    {
      "id": "us-meta",
      "group": "미국 시총 TOP 10",
      "name": "6. 메타 · META",
      "unit": "달러",
      "value": 649.34,
      "change": -1.83,
      "changePct": -0.28,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-10 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "collectedAt": "2026-12-11T16:17:20+09:00",
      "note": "",
      "marketCap": "1.69조 달러"
    },
    {
      "id": "us-avgo",
      "group": "미국 시총 TOP 10",
      "name": "7. 브로드컴 · AVGO",
      "unit": "달러",
      "value": 322.66,
      "change": 6.29,
      "changePct": 1.99,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-10 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "collectedAt": "2026-12-11T16:17:20+09:00",
      "note": "",
      "marketCap": "1.54조 달러"
    },
    {
      "id": "us-tsla",
      "group": "미국 시총 TOP 10",
      "name": "8. 테슬라 · TSLA",
      "unit": "달러",
      "value": 347.87,
      "change": -1.15,
      "changePct": -0.33,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-10 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "collectedAt": "2026-12-11T16:17:20+09:00",
      "note": "",
      "marketCap": "1.38조 달러"
    },
    {
      "id": "us-lly",
      "group": "미국 시총 TOP 10",
      "name": "9. 일라이 릴리 · LLY",
      "unit": "달러",
      "value": 1369.98,
      "change": -37.71,
      "changePct": -2.68,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-10 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "collectedAt": "2026-12-11T16:17:20+09:00",
      "note": "",
      "marketCap": "1.29조 달러"
    },
    {
      "id": "us-brkb",
      "group": "미국 시총 TOP 10",
      "name": "10. 버크셔 해서웨이 · BRK.B",
      "unit": "달러",
      "value": 563.55,
      "change": -7.94,
      "changePct": -1.39,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-10 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "collectedAt": "2026-12-11T16:17:20+09:00",
      "note": "",
      "marketCap": "1.22조 달러"
    },
    {
      "id": "kr-005930",
      "group": "한국 시총 TOP 10",
      "name": "1. 삼성전자",
      "unit": "원",
      "value": 176800,
      "change": -10100,
      "changePct": -5.4,
      "open": 182000,
      "high": 182000,
      "low": 175900,
      "decimals": 0,
      "asOf": "2026-12-11 16:17 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "collectedAt": "2026-12-11T16:17:20+09:00",
      "note": "",
      "marketCap": "1,033조 6,221억원"
    },
    {
      "id": "kr-000660",
      "group": "한국 시총 TOP 10",
      "name": "2. SK하이닉스",
      "unit": "원",
      "value": 1170000,
      "change": -98000,
      "changePct": -7.73,
      "open": 1206000,
      "high": 1219000,
      "low": 1163000,
      "decimals": 0,
      "asOf": "2026-12-11 16:17 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "collectedAt": "2026-12-11T16:17:20+09:00",
      "note": "",
      "marketCap": "826조 9,549억원"
    },
    {
      "id": "kr-402340",
      "group": "한국 시총 TOP 10",
      "name": "3. SK스퀘어",
      "unit": "원",
      "value": 683000,
      "change": -61000,
      "changePct": -8.2,
      "open": 720000,
      "high": 720000,
      "low": 678000,
      "decimals": 0,
      "asOf": "2026-12-11 16:17 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "collectedAt": "2026-12-11T16:17:20+09:00",
      "note": "",
      "marketCap": "90조 1,041억원"
    },
    {
      "id": "kr-373220",
      "group": "한국 시총 TOP 10",
      "name": "4. LG에너지솔루션",
      "unit": "원",
      "value": 330000,
      "change": -10000,
      "changePct": -2.94,
      "open": 333000,
      "high": 342500,
      "low": 324000,
      "decimals": 0,
      "asOf": "2026-12-11 16:17 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "collectedAt": "2026-12-11T16:17:20+09:00",
      "note": "",
      "marketCap": "77조 2,200억원"
    },
    {
      "id": "kr-207940",
      "group": "한국 시총 TOP 10",
      "name": "5. 삼성바이오로직스",
      "unit": "원",
      "value": 1441000,
      "change": -19000,
      "changePct": -1.3,
      "open": 1449000,
      "high": 1478000,
      "low": 1426000,
      "decimals": 0,
      "asOf": "2026-12-11 16:16 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "collectedAt": "2026-12-11T16:17:20+09:00",
      "note": "",
      "marketCap": "69조 9,763억원"
    },
    {
      "id": "kr-009150",
      "group": "한국 시총 TOP 10",
      "name": "6. 삼성전기",
      "unit": "원",
      "value": 898000,
      "change": -77000,
      "changePct": -7.9,
      "open": 950000,
      "high": 955000,
      "low": 891000,
      "decimals": 0,
      "asOf": "2026-12-11 16:17 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "collectedAt": "2026-12-11T16:17:20+09:00",
      "note": "",
      "marketCap": "67조 749억원"
    },
    {
      "id": "kr-005380",
      "group": "한국 시총 TOP 10",
      "name": "7. 현대차",
      "unit": "원",
      "value": 270500,
      "change": -7500,
      "changePct": -2.7,
      "open": 271000,
      "high": 278000,
      "low": 264500,
      "decimals": 0,
      "asOf": "2026-12-11 16:17 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "collectedAt": "2026-12-11T16:17:20+09:00",
      "note": "",
      "marketCap": "55조 377억원"
    },
    {
      "id": "kr-032830",
      "group": "한국 시총 TOP 10",
      "name": "8. 삼성생명",
      "unit": "원",
      "value": 262000,
      "change": -18500,
      "changePct": -6.6,
      "open": 275000,
      "high": 275000,
      "low": 260500,
      "decimals": 0,
      "asOf": "2026-12-11 16:15 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "collectedAt": "2026-12-11T16:17:20+09:00",
      "note": "",
      "marketCap": "52조 4,000억원"
    },
    {
      "id": "kr-105560",
      "group": "한국 시총 TOP 10",
      "name": "9. KB금융",
      "unit": "원",
      "value": 145000,
      "change": -8200,
      "changePct": -5.35,
      "open": 152500,
      "high": 152500,
      "low": 143400,
      "decimals": 0,
      "asOf": "2026-12-11 16:17 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "collectedAt": "2026-12-11T16:17:20+09:00",
      "note": "",
      "marketCap": "51조 4,297억원"
    },
    {
      "id": "kr-068270",
      "group": "한국 시총 TOP 10",
      "name": "10. 셀트리온",
      "unit": "원",
      "value": 217000,
      "change": -3500,
      "changePct": -1.59,
      "open": 219500,
      "high": 222000,
      "low": 216000,
      "decimals": 0,
      "asOf": "2026-12-11 16:17 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/068270"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/068270"
      },
      "collectedAt": "2026-12-11T16:17:20+09:00",
      "note": "",
      "marketCap": "50조 3,720억원"
    }
  ],
  "news": [
    {
      "title": "[마감시황] 美 AI 투자 불안에 코스피 5%대 급락…5100선 붕괴",
      "press": "신아일보",
      "url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE5DSWlTUzl4OXpPcDVXaWExNXdaQUFtZ0tFYmxFLXhqT1NXaVk3ZDd4T1lON0ZJRmdSYmR1ZGItYnJndGotY3plYUlGWlE3eXBUc0RKSmtsNVdZV2lhRF9sZmR1djhFclJQMnctdFV0MXQ?oc=5",
      "publishedAt": "2026-12-11",
      "collectedAt": "2026-12-11T16:17:20+09:00"
    },
    {
      "title": "뉴욕발 한파에 외국인 엑소더스…코스피 5%대 폭락[fn마감시황]",
      "press": "파이낸셜뉴스",
      "url": "https://news.google.com/rss/articles/CBMiWkFVX3lxTE85aVpHRDU0WG9zSFJKd1FNSjlSdkEtc09zcDQyX3J4N19QaWNJanNoRnlPVjRxVXNralNXNXNPZlpjNjdxdEpCcjdMUDh5T1ExN1BiWTBmUTFDdw?oc=5",
      "publishedAt": "2026-12-11",
      "collectedAt": "2026-12-11T16:17:20+09:00"
    },
    {
      "title": "AI 자금난에 외국인 2.7조 매도...코스피 5% 급락 [마감시황]",
      "press": "매일일보",
      "url": "https://news.google.com/rss/articles/CBMiZEFVX3lxTE0wdWZ3TjZnOWhfMDRLTjdDVjVOaXVQSTdXcllSNlRJcVVCdDdXTTVLcHlRb0VlcXY0RFhaYlJfa0ctc1VoeWRBR21kdGxYZklVcEVjaVVZaXR1RDZDRUtDR3dEYkU?oc=5",
      "publishedAt": "2026-12-11",
      "collectedAt": "2026-12-11T16:17:20+09:00"
    },
    {
      "title": "[시황발자국] 12월 11일(금) 마감 시황 : 외인 투매에 코스피 5,064선(-5.36%)·코스닥 707선(-3.53%) 급락 마감! 주간 변곡점 테스트",
      "press": "네이버 프리미엄콘텐츠",
      "url": "https://news.google.com/rss/articles/CBMiiAFBVV95cUxPZHduY3hMZ3Fnb2U1M01SM0ZLbk0zYzczYTdzUDUzdjlzdW5HUmN0WlRJZ0ZEZEExbGVrV0p5UWJfaVlaZUtZb09GSFl1Sy1Bc1VPZUk2c1FzcEtaS3hQMzU2X3lIMEdiekxkbG02RFcxRzVXY21zSER5ejJWN3psZG1qeEh2dmZO?oc=5",
      "publishedAt": "2026-12-11",
      "collectedAt": "2026-12-11T16:17:20+09:00"
    },
    {
      "title": "원·달러 환율 6.5원 오른 1327.7원 마감",
      "press": "조세일보",
      "url": "https://news.google.com/rss/articles/CBMib0FVX3lxTE44U3NTOUVucUNnSGxBRHZYSElnMmdDcWY1Xy1HeWtLQUNYQ2xBLXVhUVozc184ckltNDJyUDh0Qi1iWnA5cHlOMDRZSlpXMTJBeGJPRTRUbThqSEVvMHRYTEhRazNCdVlzTWZiUU1IWQ?oc=5",
      "publishedAt": "2026-12-11",
      "collectedAt": "2026-12-11T16:17:20+09:00"
    },
    {
      "title": "[마감시황] AI 인프라 ‘돈줄’ 공포에 코스피 5%대 급락…5060선 후퇴",
      "press": "메트로신문",
      "url": "https://news.google.com/rss/articles/CBMiYEFVX3lxTFBjb25ZTjQwLWFHRmRZUGRfaE5XS194VnBtN2RSZkhPdWhYV09seHZUbzBOVzVSLTM2S0F6dUtiZlc1QUc4eC1wakNyeDVzVnpEQ3Z2bkZ4cWJKSWxGOTluSA?oc=5",
      "publishedAt": "2026-12-11",
      "collectedAt": "2026-12-11T16:17:20+09:00"
    },
    {
      "title": "원달러 환율 1321.2원 마감…국제 금 1.47%↓, WTI 0.12%↓",
      "press": "중기이코노미",
      "url": "https://news.google.com/rss/articles/CBMiakFVX3lxTE5fSF9zYVlwd2ZlT0pWTnVnQ1ZZZ2NORWNKYkJta2V2aU1ud2t2SFZEUGV2elZPQjNkVWFOaXhaak5IeDFRX1BlVXN0Ym5RSVZ2VVA3dmI4S01FdHlXNzlRdGlCaHJDcXJDV2c?oc=5",
      "publishedAt": "2026-12-11",
      "collectedAt": "2026-12-11T16:17:20+09:00"
    },
    {
      "title": "[오늘의 원화] 달러-원 1,334.0원 출발…전 거래일 마감보다 12.8원 높게",
      "press": "토큰포스트",
      "url": "https://news.google.com/rss/articles/CBMiWEFVX3lxTE5OVFR3RUhvckhPRk94MjJhdHl1Vm5yTm8xdmFGZTR6Tmh3RHBZYzJoLXBibVp0QlkyLTRMV09ndmRQSmpWbXhTV1ZuSjJoeldjZkFaUGZZc27SAV5BVV95cUxNeW0welBjOUdGODZzSFJYdi1IRDRnWXVreWViRzJpbVQ0enZpUnJNNHpfU19MYmttMlcyTFhnSjE3dndNTV9NUzVHaFhKYm5jVkhqNk5Ob1BHVDFSb2J3?oc=5",
      "publishedAt": "2026-12-11",
      "collectedAt": "2026-12-11T16:17:20+09:00"
    },
    {
      "title": "[오늘의 글로벌마켓] 뉴욕증시, 물가 부담에 AI 자금조달 우려까지...3대지수 3%↓",
      "press": "오피니언뉴스",
      "url": "https://news.google.com/rss/articles/CBMickFVX3lxTFBJd3FOX3JZYXVMbDVhZGhiemZPNEZ6LXRzZkhzcUhMUERsSkdqek44VDdUSFFpOGNLS0F6Y0hzTHpIMVhoSmJYMHdvamNnT1ZNaDU0SmVWckNnQ0pmc1JobTRUakI5WWRaa0NwSFhzZWZ2QQ?oc=5",
      "publishedAt": "2026-12-11",
      "collectedAt": "2026-12-11T16:17:20+09:00"
    },
    {
      "title": "[뉴욕증시 마감] AI 투자 불안·연준 추가 긴축 우려에 급락…나스닥 3.03%↓",
      "press": "아주경제",
      "url": "https://news.google.com/rss/articles/CBMiWkFVX3lxTE9DS0puZFNwODJOdVR2SzhsbTVhX19EQUV3T2xJZ0prTzJfSjFiaEpvOS1xd3BCY3pRVFQ2RjVNZW9GR0VUaW5zcXBEQ0U4Rkp4SGw3Yk5BSjN0QdIBWEFVX3lxTE1vc0dHd2FXWGp4VFRZZ3Z0RmhqSlItcGRiVU9nVU16VHJxdVdqemxncktOSDlfb0hLcWc5S3hWTlFZNllFUkgteVE0UlR1b2N1b1BZbWVxNXY?oc=5",
      "publishedAt": "2026-12-11",
      "collectedAt": "2026-12-11T16:17:20+09:00"
    },
    {
      "title": "'엔스케일 쇼크' 나스닥 3%↓, 엔비디아 5%대 급락[뉴욕마감]",
      "press": "머니투데이",
      "url": "https://news.google.com/rss/articles/CBMiaEFVX3lxTE9vLXNpVzFaa2lJVWQ2V3RnWElwU2F1WEhxc1VxRUxNb2ZXdGxkUzNubEtaZjRqU2M3alltUTNqdzZHNTV6bFhPbGdMQ1pQZ2RPSlh0TTJqUkZWeXVHMFU4NnNLYTNET3Ny0gFuQVVfeXFMTVBmQ1QySzRiZDVoZjhDTDJYN0hKSXhXLWFpTkZTcGhJM0xUckxCd0FyT2UzdUdHa1JNdjJuY2ltNV9PeHJWSE56Sk5ucUE4ZDlNZTlYQTc0WlRoY0V3dVdWblozRXZlLXNxS2I1eHc?oc=5",
      "publishedAt": "2026-12-11",
      "collectedAt": "2026-12-11T16:17:20+09:00"
    },
    {
      "title": "[지난밤 뉴욕에선] 3대지수 3%대 급락 마감",
      "press": "스트레이트뉴스",
      "url": "https://news.google.com/rss/articles/CBMic0FVX3lxTE5hUnkwQUVUQTJyZktidDJiYlNvSFFJZlhhaUszOHRyNENUcmJoTU14TW9rX1QySmRUdjk0Rk1nWkxCczRDc2hwTTNpRDJxbW5vZTZKcnkxa3Jfd3IwUkdzWkh4bENLaEpNcFdTM2V4SHJ6bzjSAXdBVV95cUxQaDgwVGo2VWlTV1VMMU9KWXpQZEZxRmpzR01rTVV0WDZTbnVoRm1qakZZUGRCaERmbEFNc2lXU3NNc3lBVXpMSDFfdldvVWZaN0hsbGtRYmVUcjl0MjlJZnhCUG44UVl3TDI0OUhtUU1hdWpBa2Rpbw?oc=5",
      "publishedAt": "2026-12-11",
      "collectedAt": "2026-12-11T16:17:20+09:00"
    },
    {
      "title": "Wall St tumbles around 3% as AI fears jolt tech, more rate hikes seen",
      "press": "Reuters",
      "url": "https://news.google.com/rss/articles/CBMiqgFBVV95cUxNWDdDZ2hodmNZQ3dVQmVNajJUalNUekI1anpPUUJhZDg2aENDRUl6dXVZVjAwemhDT0pBVUhiU0JZQ1VTVGdyeTV3bThRbk1ZLVBPMndZM3JTUWtzUllOZWVzb091V3Vwem5sSFN0LU5oSkJFME83TGQwUElITmlWcHgyUE1DSFROZllqd1d5OFJMVnJERmtQczkwWFp5VVVqUjVYVGV3Y29yQQ?oc=5",
      "publishedAt": "2026-12-11",
      "collectedAt": "2026-12-11T16:17:20+09:00"
    },
    {
      "title": "The S&P 500 sinks 2.9%, and the Dow drops 1,500 in a wipeout on Wall Street as inflation stays high",
      "press": "Boston Herald",
      "url": "https://news.google.com/rss/articles/CBMic0FVX3lxTE1fRTA4dmtWdHRxT0gyV2FZUWs2RERJbWlmZTBGbG8wMDYyMzBxY05NanRVeHNHLXZCbmd4UjBDbWsybTN3QnVjdGVoM21PWmVZcjFGQnlvUU1qMFdRM3djdTBWZjEwS1RPdGxpZzdXN1VfZ0k?oc=5",
      "publishedAt": "2026-12-11",
      "collectedAt": "2026-12-11T16:17:20+09:00"
    },
    {
      "title": "Nvidia leads stock market sell-off, wiping $1.9 trillion off Wall Street",
      "press": "Yahoo Finance Singapore",
      "url": "https://news.google.com/rss/articles/CBMi1wFBVV95cUxNNTItN1BtMm1XdDlZUkpkd2lvSEFjUmYxeEp1SDU0UjY4bzE0QjZMUmR4cWJLcUlPaU00SnIwdmpqY2pwTFlESnV0c244UjVvNEVyUlZsU3hYX3ZzeUpfV1FHSWRXNmcxNHBpSDBWZ2pEMkZmd3NKYnhSVGtsYVpFeXZZZHIzWVpLYUdWVUtSMnFnWTJ5VUJTdzRybnAwTTdqc1pvMkpQSExqeXBRZlVJSlM2Y3N3QjlSZ3JlbFd0LWViZXh1eC1GWkx0ZnJydWJlN2lTTUJkaw?oc=5",
      "publishedAt": "2026-12-11",
      "collectedAt": "2026-12-11T16:17:20+09:00"
    }
  ]
};
