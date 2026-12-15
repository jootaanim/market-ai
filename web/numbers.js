// 시황 현황판 숫자 파일 (GitHub Actions가 5분마다 자동 생성)
// - 시세: CNBC 시세 데이터(지연 시세일 수 있음), 뉴스: Google 뉴스 RSS
// - 가져오지 못한 지표는 이전 값을 그대로 두며, 그 값의 asOf·collectedAt이 함께 남는다.
window.MARKET_DATA = {
  "generatedAt": "2026-12-15T11:08:11+09:00",
  "metrics": [
    {
      "id": "kospi",
      "group": "주식",
      "name": "코스피",
      "unit": "pt",
      "value": 4967.35,
      "change": -163.89,
      "changePct": -3.19,
      "open": 5105.12,
      "high": 5105.4,
      "low": 4961.93,
      "asOf": "2026-12-15 10:48 장중 (한국 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "collectedAt": "2026-12-15T11:08:11+09:00",
      "note": ""
    },
    {
      "id": "kosdaq",
      "group": "주식",
      "name": "코스닥",
      "unit": "pt",
      "value": 724.14,
      "change": -10.03,
      "changePct": -1.37,
      "open": 735.38,
      "high": 738.58,
      "low": 723.23,
      "asOf": "2026-12-15 10:48 장중 (한국 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "collectedAt": "2026-12-15T11:08:11+09:00",
      "note": ""
    },
    {
      "id": "sp500",
      "group": "주식",
      "name": "S&P 500",
      "unit": "pt",
      "value": 6984.58,
      "change": -81.59,
      "changePct": -1.15,
      "open": 7081.46,
      "high": 7126.6,
      "low": 6983.69,
      "asOf": "2026-12-14 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "collectedAt": "2026-12-15T11:08:11+09:00",
      "note": ""
    },
    {
      "id": "nasdaq",
      "group": "주식",
      "name": "나스닥 종합",
      "unit": "pt",
      "value": 23308.75,
      "change": -279.21,
      "changePct": -1.18,
      "open": 23623.2,
      "high": 23914.22,
      "low": 23305.5,
      "asOf": "2026-12-14 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "collectedAt": "2026-12-15T11:08:11+09:00",
      "note": ""
    },
    {
      "id": "dow",
      "group": "주식",
      "name": "다우 존스",
      "unit": "pt",
      "value": 48499.55,
      "change": -494.33,
      "changePct": -1.01,
      "open": 49018.96,
      "high": 49144.18,
      "low": 48495.06,
      "asOf": "2026-12-14 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "collectedAt": "2026-12-15T11:08:11+09:00",
      "note": ""
    },
    {
      "id": "ndx",
      "group": "주식",
      "name": "나스닥 100",
      "unit": "pt",
      "value": 25951.63,
      "change": -361.22,
      "changePct": -1.37,
      "open": 26348.99,
      "high": 26700.72,
      "low": 25947.61,
      "asOf": "2026-12-14 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "collectedAt": "2026-12-15T11:08:11+09:00",
      "note": ""
    },
    {
      "id": "usdkrw",
      "group": "환율",
      "name": "원/달러 (USD)",
      "unit": "원",
      "value": 1330.12,
      "change": 5.9,
      "changePct": 0.45,
      "open": 1324.53,
      "high": 1332.1,
      "low": 1323.31,
      "asOf": "2026-12-14 21:08 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "collectedAt": "2026-12-15T11:08:11+09:00",
      "note": ""
    },
    {
      "id": "jpykrw",
      "group": "환율",
      "name": "원/엔 (100엔)",
      "unit": "원",
      "value": 821.98,
      "change": 3.85,
      "changePct": 0.47,
      "open": 818.13,
      "high": 823.15,
      "low": 817.67,
      "asOf": "2026-12-14 21:08 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "collectedAt": "2026-12-15T11:08:11+09:00",
      "note": ""
    },
    {
      "id": "eurkrw",
      "group": "환율",
      "name": "원/유로 (EUR)",
      "unit": "원",
      "value": 1428.28,
      "change": 5.94,
      "changePct": 0.42,
      "open": 1422.34,
      "high": 1430.83,
      "low": 1421.76,
      "asOf": "2026-12-14 21:08 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "collectedAt": "2026-12-15T11:08:11+09:00",
      "note": ""
    },
    {
      "id": "us10y",
      "group": "채권금리",
      "name": "미국 국채 10년",
      "unit": "%",
      "value": 4.845,
      "change": -0.014,
      "changePct": "확인 필요",
      "open": 4.845,
      "high": 4.859,
      "low": 4.837,
      "asOf": "2026-12-14 21:07 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "collectedAt": "2026-12-15T11:08:11+09:00",
      "note": "금리는 등락률 미사용"
    },
    {
      "id": "kr3y",
      "group": "채권금리",
      "name": "한국 국고채 3년",
      "unit": "%",
      "value": 3.551,
      "change": -0.006,
      "changePct": "확인 필요",
      "open": 3.546,
      "high": 3.58,
      "low": 3.546,
      "asOf": "2026-12-15 11:06 시세 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "collectedAt": "2026-12-15T11:08:11+09:00",
      "note": "금리는 등락률 미사용"
    },
    {
      "id": "krcorp3y",
      "group": "채권금리",
      "name": "한국 회사채 3년 (AA-)",
      "unit": "%",
      "value": 4.249,
      "change": 0.001,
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
      "collectedAt": "2026-12-15T11:08:11+09:00",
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
      "asOf": "2026-12-12 일별 금리 (한국은행)",
      "source": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "ohlcSource": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "collectedAt": "2026-12-15T11:08:11+09:00",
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
      "collectedAt": "2026-12-15T11:08:11+09:00",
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
      "value": 3691.7,
      "change": 2.1,
      "changePct": 0.06,
      "open": 3686.1,
      "high": 3705.5,
      "low": 3673.3,
      "asOf": "2026-12-14 20:57 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "collectedAt": "2026-12-15T11:08:11+09:00",
      "note": ""
    },
    {
      "id": "silver",
      "group": "원자재",
      "name": "은",
      "unit": "달러/oz",
      "value": 42.03,
      "change": -0.08,
      "changePct": -0.2,
      "open": 42.03,
      "high": 42.32,
      "low": 41.9,
      "asOf": "2026-12-14 20:58 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "collectedAt": "2026-12-15T11:08:11+09:00",
      "note": ""
    },
    {
      "id": "wti",
      "group": "원자재",
      "name": "WTI 유가",
      "unit": "달러/배럴",
      "value": 77.57,
      "change": 0.05,
      "changePct": 0.06,
      "open": 77.4,
      "high": 77.7,
      "low": 76.91,
      "asOf": "2026-12-14 20:58 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "collectedAt": "2026-12-15T11:08:11+09:00",
      "note": ""
    },
    {
      "id": "btc",
      "group": "암호화폐",
      "name": "비트코인",
      "unit": "달러",
      "value": 45687.75,
      "change": -2238.5,
      "changePct": -4.67,
      "open": 47917.25,
      "high": 47996.5,
      "low": 45062,
      "asOf": "2026-12-14 21:08 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "collectedAt": "2026-12-15T11:08:11+09:00",
      "note": ""
    },
    {
      "id": "eth",
      "group": "암호화폐",
      "name": "이더리움",
      "unit": "달러",
      "value": 1392.02,
      "change": -85.23,
      "changePct": -5.77,
      "open": 1477.2,
      "high": 1488.9,
      "low": 1368.08,
      "asOf": "2026-12-14 21:08 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "collectedAt": "2026-12-15T11:08:11+09:00",
      "note": ""
    },
    {
      "id": "bnb",
      "group": "암호화폐",
      "name": "BNB",
      "unit": "달러",
      "value": 434.85,
      "change": -11.94,
      "changePct": -2.67,
      "open": 446.79,
      "high": 451.88,
      "low": 429.56,
      "asOf": "2026-12-15 11:08 시세 (한국 시간, 24시간 기준)",
      "source": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "ohlcSource": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "collectedAt": "2026-12-15T11:08:11+09:00",
      "note": "USDT 기준 시세"
    },
    {
      "id": "us-aapl",
      "group": "미국 시총 TOP 10",
      "name": "1. 애플 · AAPL",
      "unit": "달러",
      "value": 332.67,
      "change": -5.98,
      "changePct": -1.77,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-14 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "collectedAt": "2026-12-15T11:08:11+09:00",
      "note": "",
      "marketCap": "4.83조 달러"
    },
    {
      "id": "us-googl",
      "group": "미국 시총 TOP 10",
      "name": "2. 알파벳 · GOOGL",
      "unit": "달러",
      "value": 266.59,
      "change": -2.26,
      "changePct": -0.84,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-14 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "collectedAt": "2026-12-15T11:08:11+09:00",
      "note": "",
      "marketCap": "3.20조 달러"
    },
    {
      "id": "us-msft",
      "group": "미국 시총 TOP 10",
      "name": "3. 마이크로소프트 · MSFT",
      "unit": "달러",
      "value": 428.19,
      "change": -11.72,
      "changePct": -2.66,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-14 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "collectedAt": "2026-12-15T11:08:11+09:00",
      "note": "",
      "marketCap": "3.18조 달러"
    },
    {
      "id": "us-nvda",
      "group": "미국 시총 TOP 10",
      "name": "4. 엔비디아 · NVDA",
      "unit": "달러",
      "value": 123.62,
      "change": -3.91,
      "changePct": -3.07,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-14 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "collectedAt": "2026-12-15T11:08:11+09:00",
      "note": "",
      "marketCap": "2.97조 달러"
    },
    {
      "id": "us-amzn",
      "group": "미국 시총 TOP 10",
      "name": "5. 아마존 · AMZN",
      "unit": "달러",
      "value": 253.28,
      "change": 0.89,
      "changePct": 0.35,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-14 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "collectedAt": "2026-12-15T11:08:11+09:00",
      "note": "",
      "marketCap": "2.74조 달러"
    },
    {
      "id": "us-meta",
      "group": "미국 시총 TOP 10",
      "name": "6. 메타 · META",
      "unit": "달러",
      "value": 659.14,
      "change": -27.68,
      "changePct": -4.03,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-14 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "collectedAt": "2026-12-15T11:08:11+09:00",
      "note": "",
      "marketCap": "1.71조 달러"
    },
    {
      "id": "us-avgo",
      "group": "미국 시총 TOP 10",
      "name": "7. 브로드컴 · AVGO",
      "unit": "달러",
      "value": 348.12,
      "change": -2.68,
      "changePct": -0.76,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-14 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "collectedAt": "2026-12-15T11:08:11+09:00",
      "note": "",
      "marketCap": "1.66조 달러"
    },
    {
      "id": "us-tsla",
      "group": "미국 시총 TOP 10",
      "name": "8. 테슬라 · TSLA",
      "unit": "달러",
      "value": 362.57,
      "change": 13.4,
      "changePct": 3.84,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-14 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "collectedAt": "2026-12-15T11:08:11+09:00",
      "note": "",
      "marketCap": "1.43조 달러"
    },
    {
      "id": "us-lly",
      "group": "미국 시총 TOP 10",
      "name": "9. 일라이 릴리 · LLY",
      "unit": "달러",
      "value": 1363.35,
      "change": -11.51,
      "changePct": -0.84,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-14 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "collectedAt": "2026-12-15T11:08:11+09:00",
      "note": "",
      "marketCap": "1.28조 달러"
    },
    {
      "id": "us-brkb",
      "group": "미국 시총 TOP 10",
      "name": "10. 버크셔 해서웨이 · BRK.B",
      "unit": "달러",
      "value": 561.38,
      "change": 0.66,
      "changePct": 0.12,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-14 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "collectedAt": "2026-12-15T11:08:11+09:00",
      "note": "",
      "marketCap": "1.21조 달러"
    },
    {
      "id": "kr-005930",
      "group": "한국 시총 TOP 10",
      "name": "1. 삼성전자",
      "unit": "원",
      "value": 171900,
      "change": -3600,
      "changePct": -2.05,
      "open": 175500,
      "high": 176400,
      "low": 171300,
      "decimals": 0,
      "asOf": "2026-12-15 11:08 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "collectedAt": "2026-12-15T11:08:11+09:00",
      "note": "",
      "marketCap": "1,004조 9,753억원"
    },
    {
      "id": "kr-000660",
      "group": "한국 시총 TOP 10",
      "name": "2. SK하이닉스",
      "unit": "원",
      "value": 1141000,
      "change": -50000,
      "changePct": -4.2,
      "open": 1191000,
      "high": 1192000,
      "low": 1131000,
      "decimals": 0,
      "asOf": "2026-12-15 11:08 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "collectedAt": "2026-12-15T11:08:11+09:00",
      "note": "",
      "marketCap": "806조 4,578억원"
    },
    {
      "id": "kr-402340",
      "group": "한국 시총 TOP 10",
      "name": "3. SK스퀘어",
      "unit": "원",
      "value": 663000,
      "change": -24000,
      "changePct": -3.49,
      "open": 682000,
      "high": 692000,
      "low": 659000,
      "decimals": 0,
      "asOf": "2026-12-15 11:08 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "collectedAt": "2026-12-15T11:08:11+09:00",
      "note": "",
      "marketCap": "87조 4,656억원"
    },
    {
      "id": "kr-373220",
      "group": "한국 시총 TOP 10",
      "name": "4. LG에너지솔루션",
      "unit": "원",
      "value": 343000,
      "change": -3000,
      "changePct": -0.87,
      "open": 340500,
      "high": 348000,
      "low": 340000,
      "decimals": 0,
      "asOf": "2026-12-15 11:08 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "collectedAt": "2026-12-15T11:08:11+09:00",
      "note": "",
      "marketCap": "80조 2,620억원"
    },
    {
      "id": "kr-207940",
      "group": "한국 시총 TOP 10",
      "name": "5. 삼성바이오로직스",
      "unit": "원",
      "value": 1429000,
      "change": -91000,
      "changePct": -5.99,
      "open": 1525000,
      "high": 1525000,
      "low": 1420000,
      "decimals": 0,
      "asOf": "2026-12-15 11:08 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "collectedAt": "2026-12-15T11:08:11+09:00",
      "note": "",
      "marketCap": "69조 3,936억원"
    },
    {
      "id": "kr-009150",
      "group": "한국 시총 TOP 10",
      "name": "6. 삼성전기",
      "unit": "원",
      "value": 890000,
      "change": -24000,
      "changePct": -2.63,
      "open": 914000,
      "high": 925000,
      "low": 887000,
      "decimals": 0,
      "asOf": "2026-12-15 11:08 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "collectedAt": "2026-12-15T11:08:11+09:00",
      "note": "",
      "marketCap": "66조 4,774억원"
    },
    {
      "id": "kr-005380",
      "group": "한국 시총 TOP 10",
      "name": "7. 현대차",
      "unit": "원",
      "value": 267500,
      "change": -3500,
      "changePct": -1.29,
      "open": 271000,
      "high": 271000,
      "low": 264000,
      "decimals": 0,
      "asOf": "2026-12-15 11:08 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "collectedAt": "2026-12-15T11:08:11+09:00",
      "note": "",
      "marketCap": "54조 4,273억원"
    },
    {
      "id": "kr-068270",
      "group": "한국 시총 TOP 10",
      "name": "8. 셀트리온",
      "unit": "원",
      "value": 216000,
      "change": -10500,
      "changePct": -4.64,
      "open": 228000,
      "high": 229000,
      "low": 212000,
      "decimals": 0,
      "asOf": "2026-12-15 11:08 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/068270"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/068270"
      },
      "collectedAt": "2026-12-15T11:08:11+09:00",
      "note": "",
      "marketCap": "50조 1,399억원"
    },
    {
      "id": "kr-032830",
      "group": "한국 시총 TOP 10",
      "name": "9. 삼성생명",
      "unit": "원",
      "value": 239500,
      "change": -17500,
      "changePct": -6.81,
      "open": 255500,
      "high": 255500,
      "low": 239000,
      "decimals": 0,
      "asOf": "2026-12-15 11:08 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "collectedAt": "2026-12-15T11:08:11+09:00",
      "note": "",
      "marketCap": "47조 9,000억원"
    },
    {
      "id": "kr-105560",
      "group": "한국 시총 TOP 10",
      "name": "10. KB금융",
      "unit": "원",
      "value": 132000,
      "change": -12300,
      "changePct": -8.52,
      "open": 146700,
      "high": 146700,
      "low": 131700,
      "decimals": 0,
      "asOf": "2026-12-15 11:08 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "collectedAt": "2026-12-15T11:08:11+09:00",
      "note": "",
      "marketCap": "46조 8,188억원"
    }
  ],
  "news": [
    {
      "title": "[뉴욕 증시] AI 투자·사이버 공격 불안감↑… 3대 지수 일제히 하락 마감",
      "press": "한양경제",
      "url": "https://news.google.com/rss/articles/CBMickFVX3lxTFA4cURtMTlqdnZCVHZIMUVJNVU3bFZ3YW1HWE1ocENJYWh3b195LXVYWVhDd2QyVi1IYmFEanEwWTlKWXk3UmdBMFk5WGhoMFVmWWt3OHRUMVdCWGVhdEQ5ZkxBV09XaGVfeXI1QTRQMGNmdw?oc=5",
      "publishedAt": "2026-12-15",
      "collectedAt": "2026-12-15T11:08:11+09:00"
    },
    {
      "title": "[뉴욕 인사이트] 사이버 공격 우려·긴축 부담에 뉴욕증시 3대 지수 동반 하락 마감 (영상)",
      "press": "Investing.com 한국어",
      "url": "https://news.google.com/rss/articles/CBMiYEFVX3lxTFBrTUhjVURxZDJjb1FqMjl1OWJFbUVRQWVtMS04UHkxcUc0Qzh6WXpSMzlhRzNfakpUZTBnTnFWZWlzd1JfTkg0V29xS1dYdmRLRkl6aHZfTTh3cVdaWWhzdw?oc=5",
      "publishedAt": "2026-12-15",
      "collectedAt": "2026-12-15T11:08:11+09:00"
    },
    {
      "title": "[오늘의 원화] 달러-원 1,324.9원 출발…전 거래일 마감보다 2.6원 높게",
      "press": "토큰포스트",
      "url": "https://news.google.com/rss/articles/CBMiWEFVX3lxTE9laW1MbWxmQkhmQ1lTaDlCTDRnWEFYZUJENkRQQWFGN0djNTlScTlNLUV1SWVhX244UDlPVHdHYVJRMG1taG1YOEI1WTFnRkhQaXZoZFhrS0_SAV5BVV95cUxQQUdEUDRSWU9CM2VfY25lWHBheEk4Y3NOcXI1Nlh6cXJNdGVPbHVueHhsb3RDUHJfcEdrOTd2RFJJcFRmQ3FsVUpWNi1BR0h3MDRCM0RBdmdqSGZ2Qjln?oc=5",
      "publishedAt": "2026-12-15",
      "collectedAt": "2026-12-15T11:08:11+09:00"
    },
    {
      "title": "뉴욕증시, 전강후약…3대 지수 일제히 1%대 하락",
      "press": "뉴스톱",
      "url": "https://news.google.com/rss/articles/CBMiXkFVX3lxTE55Ukc2bVVUWEY2U0tCaW51UFVNVW0ya25zV0VrcllQemJubkx2NnNoVS1UQlNpRlVjeXoyVWxwdnlaUkdaZmd1V1ZIVFZ3VFpNLVdYVk1DNGRXbVhqYnc?oc=5",
      "publishedAt": "2026-12-15",
      "collectedAt": "2026-12-15T11:08:11+09:00"
    },
    {
      "title": "[개장시황] 코스피, 외인 매도에 5100선 아래로…코스닥은 소폭 상승",
      "press": "블록미디어",
      "url": "https://news.google.com/rss/articles/CBMiWEFVX3lxTE9xUUlEWVFrYXdQc21HU1g4Y0ZMWG5JTzdzdGNyZWJaaEZFOFUwanFwQURWT1F0azk0dkpNYjlFZFNXb0RfX094WGMtSWkxOE05ajBjdVBIcVk?oc=5",
      "publishedAt": "2026-12-15",
      "collectedAt": "2026-12-15T11:08:11+09:00"
    },
    {
      "title": "뉴욕증시, AI 투자 불안· 긴축 우려 지속...1%대 하락 마감",
      "press": "SBS Biz",
      "url": "https://news.google.com/rss/articles/CBMiU0FVX3lxTE1kSGxVZFNVZHZaOEtpUkFscTM2ZWxISDVRSHJ6NjlWeUFrZThXTE4yeWQxUi14X1BRWG9nbkhJWFhWMHdZekdPRUh1b3NBU1lxb25V0gFYQVVfeXFMTVpBMXBFTmRqTE53ZEpYcjdrckw4Y2NzUW9vUkluSHhuWkM1LW52OXdMWUtfZGdJNTBmVlo2aWlqWXJHMUlWclhrRHM4ZnlXOWZqNVd0MnFtYg?oc=5",
      "publishedAt": "2026-12-15",
      "collectedAt": "2026-12-15T11:08:11+09:00"
    },
    {
      "title": "[뉴욕증시] AI 투자·고금리 우려에 하락마감",
      "press": "세계비즈",
      "url": "https://news.google.com/rss/articles/CBMiXEFVX3lxTFBrWWJsZmFmdjF4eWR6eVRBWVJ5NF9uczJ3aHhLU09nYXQ2bjluVGE2cUd6WTZuWU9nd3BBUUJhSmt0Slc0VHBLbTJFOElmMFhXQU5Ha0d6MjV1VFAt?oc=5",
      "publishedAt": "2026-12-15",
      "collectedAt": "2026-12-15T11:08:11+09:00"
    },
    {
      "title": "[굿모닝! 글로벌 뉴욕증시] 인공지능(AI) 자금 조달 우려 및 주요 기업 실적 경계감에 하락 마감",
      "press": "뉴스퀘스트",
      "url": "https://news.google.com/rss/articles/CBMib0FVX3lxTE1hVDM4WU53eWJfTzE4SUNxT0ZxYkgxRlhybi1sSmRrT3MxUUhwWUJfQlh4WXRUZFlnRFRrZ0NZQ0lpODVCeVd4MlZ5RTFYTkcyOE5qYlRScFpFeWpvOVVreUJBeExKd29XYnlOZUxJdw?oc=5",
      "publishedAt": "2026-12-15",
      "collectedAt": "2026-12-15T11:08:11+09:00"
    },
    {
      "title": "[마켓뷰] 오라클 호실적에도 여전한 AI 투자 우려…코스피 향방은",
      "press": "연합뉴스",
      "url": "https://news.google.com/rss/articles/CBMiW0FVX3lxTE1ZZUM2aEFkTkJLT1g0V290S0ZldldTdG90c3ZKck1kbHh0NEprVURiamNGTmZjajlZV1ZEY1p2dlZaRHdEbDUzNVkzVkx4VXhqemtKcDVWNU42WVHSAWBBVV95cUxNVmhmNFZiTnVPTFN5cDlfYzMxSVRBdElNejJQS29XRTJQM0FJWTR1ME5Ga2prQkpDRk1OWEhyZ28zdEEwUkxKemROSlFaR0p6RGhib0JxRVAteS1DZVFvZ28?oc=5",
      "publishedAt": "2026-12-15",
      "collectedAt": "2026-12-15T11:08:11+09:00"
    },
    {
      "title": "뉴욕증시, 기술주 부진에 하락⋯유가, 공급차질 불안에 상승 [글로벌마켓 모닝 브리핑]",
      "press": "이투데이",
      "url": "https://news.google.com/rss/articles/CBMiVEFVX3lxTE1aNG5famJXSk9laTRiSVpGUGdXY0lQQTgwZDdMYS1QaWw1enp1bjVkSnpsSy1VZjNVdWo5bllJVUJ0LXVwbl9NU0w3eG1sUTRiR2hUSg?oc=5",
      "publishedAt": "2026-12-15",
      "collectedAt": "2026-12-15T11:08:11+09:00"
    },
    {
      "title": "[마감시황] 코스피, 급락 하루 만에 1.32% 반등…외국인 7거래일 연속 순매도",
      "press": "폴리뉴스 Polinews",
      "url": "https://news.google.com/rss/articles/CBMibkFVX3lxTE5fbGhvd0xPb3hiWWp5ZElKWUR5N2wxbFlQdGZlckJrUGNfMUxfNWFPLVpqdmUtTDFOMkp5Z2VhUDMyT291NC1MbjAtZ3diLS1ONUFlLVQ5Q3NMVnlVRjRWZnhqV0xpTFlENWl1YTVn?oc=5",
      "publishedAt": "2026-12-14",
      "collectedAt": "2026-12-15T11:08:11+09:00"
    },
    {
      "title": "'美 기술주 반등·달러 매도' 원·달러 환율, 1322.3원 마감...5.4원↓",
      "press": "베타뉴스",
      "url": "https://news.google.com/rss/articles/CBMiZEFVX3lxTE9nU1l2TEF1X3FsblNRUFBJVU41ZllTel94NWRmOGxVSnFiZGN0ZmdTWEtqWHdScjlxY1RtMmRadWx2WjVLUWR6eDBta2pqd2ZBTTVCYUo5UmpudGU0YTZiYTUxRXc?oc=5",
      "publishedAt": "2026-12-14",
      "collectedAt": "2026-12-15T11:08:11+09:00"
    },
    {
      "title": "Wall Street indexes fall 1% as AI concerns persist",
      "press": "Reuters",
      "url": "https://news.google.com/rss/articles/CBMinwFBVV95cUxQQW1jTUFXdkxfTFRHUm4zR3B0SU1rQ2FyQnBBMmI3ZmRmUFBYSnhrZ1ZHSTQwR1Eyc3hlTXdQRVlxMjdyMHU1VmY5TmswZy1mRHdNMTZpWExpNW5BeGtERHpXWldxQ2UyTUZjZ1dHWUx5Nm50QmFjSEdiUW90X3JXbGtBT1hOZHg5d3dnVmxMUEhjV1VOMVhCR0NsaW5kOUU?oc=5",
      "publishedAt": "2026-12-15",
      "collectedAt": "2026-12-15T11:08:11+09:00"
    },
    {
      "title": "Wall Street Falls as AI Concerns Pressure Global Markets",
      "press": "Eurasia Business News",
      "url": "https://news.google.com/rss/articles/CBMi2gFBVV95cUxNZUV6blNnM1lzenVvN1V4M01QNFk3Q09vMzNTOFpSLWtQcnRkd1lQbUJBaHczWDUyR3BoRllIVDhXaDY0cV9JeGJkTktteVhQOXNrU1dDY0xfbXk2WnFZQXhIVG1GTGtaQjZTNG1QYV9Nb2JGZ3I1MTFfWXVEcUVYOE40MFg0ak5yX0dDbG1aZkxaSXVYREZtTW1LWkU3VEhoekVtM0o0c1ZsTjRja1owcDdya1NDVDhJOWZUdXRDbmJBZnd3cDd6VjUxRm5SOHhtUnR4TFFGcXVIQQ?oc=5",
      "publishedAt": "2026-12-15",
      "collectedAt": "2026-12-15T11:08:11+09:00"
    },
    {
      "title": "Steve Ballmer Borrowed to Buy $46 Million of Microsoft Stock at 33 After a 27% Fall in 1989. Those Shares Would Be Worth About $60 Billion Today, and Microsoft Just Fell 21% From Its Record",
      "press": "24/7 Wall St.",
      "url": "https://news.google.com/rss/articles/CBMiywJBVV95cUxOeGtGN2lpcHhRQ0N2ZEl3MzYzbXNsQnJRLVJrRVRtQ1hoUmJZYzVNVEdLSUxMY3VCNjhvWWhvUTYwa29XQXJuWWxnZ0ZSN3dLWUNFMTFTaGFjZXpsTV80UGUwUk5WOHdIQS15ZjA5QVRmSUtoSDF0NVhMUkZ1NmZMQklTenhMbUVYVDRKdHpWckR5SER0MXVWSy02TEdiTVJXOFNoVGNCUFE4WlpGcUJuSk43SVl2QkRzaldyQ3RTUEF1MXNkcVVhSi1BOUhTOHhKNUtCd0FmcE1yNGtESnlrWHY5NXd5RlNfN0hqUlNaWHgxZ2xTSHMtcUkySWhoTFNqS0YtVDZwYmFIVmhkSk01aE1xZUNLWHFHb2pYbHZqSGVaLTQ3RGhiVE1GQ2VuUGYwaUp0Q1M4NmJpLUV1anRUYjUyTHZBWmxrN2dN?oc=5",
      "publishedAt": "2026-12-14",
      "collectedAt": "2026-12-15T11:08:11+09:00"
    }
  ]
};
