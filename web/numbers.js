// 시황 현황판 숫자 파일 (GitHub Actions가 5분마다 자동 생성)
// - 시세: CNBC 시세 데이터(지연 시세일 수 있음), 뉴스: Google 뉴스 RSS
// - 가져오지 못한 지표는 이전 값을 그대로 두며, 그 값의 asOf·collectedAt이 함께 남는다.
window.MARKET_DATA = {
  "generatedAt": "2026-12-15T16:05:58+09:00",
  "metrics": [
    {
      "id": "kospi",
      "group": "주식",
      "name": "코스피",
      "unit": "pt",
      "value": 5010.04,
      "change": -121.2,
      "changePct": -2.36,
      "open": 5105.12,
      "high": 5105.4,
      "low": 4899.99,
      "asOf": "2026-12-15 종가 (한국 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "collectedAt": "2026-12-15T16:05:58+09:00",
      "note": ""
    },
    {
      "id": "kosdaq",
      "group": "주식",
      "name": "코스닥",
      "unit": "pt",
      "value": 740.52,
      "change": 6.35,
      "changePct": 0.86,
      "open": 735.38,
      "high": 740.66,
      "low": 715.98,
      "asOf": "2026-12-15 종가 (한국 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "collectedAt": "2026-12-15T16:05:58+09:00",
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
      "asOf": "2026-12-14 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "collectedAt": "2026-12-15T16:05:58+09:00",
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
      "asOf": "2026-12-14 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "collectedAt": "2026-12-15T16:05:58+09:00",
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
      "asOf": "2026-12-14 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "collectedAt": "2026-12-15T16:05:58+09:00",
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
      "asOf": "2026-12-14 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "collectedAt": "2026-12-15T16:05:58+09:00",
      "note": ""
    },
    {
      "id": "usdkrw",
      "group": "환율",
      "name": "원/달러 (USD)",
      "unit": "원",
      "value": 1340.17,
      "change": 15.95,
      "changePct": 1.2,
      "open": 1324.53,
      "high": 1345.01,
      "low": 1323.31,
      "asOf": "2026-12-15 02:05 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "collectedAt": "2026-12-15T16:05:58+09:00",
      "note": ""
    },
    {
      "id": "jpykrw",
      "group": "환율",
      "name": "원/엔 (100엔)",
      "unit": "원",
      "value": 827.57,
      "change": 9.44,
      "changePct": 1.15,
      "open": 818.13,
      "high": 830.82,
      "low": 817.67,
      "asOf": "2026-12-15 02:05 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "collectedAt": "2026-12-15T16:05:58+09:00",
      "note": ""
    },
    {
      "id": "eurkrw",
      "group": "환율",
      "name": "원/유로 (EUR)",
      "unit": "원",
      "value": 1438.14,
      "change": 15.8,
      "changePct": 1.11,
      "open": 1422.34,
      "high": 1443.06,
      "low": 1421.76,
      "asOf": "2026-12-15 02:05 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "collectedAt": "2026-12-15T16:05:58+09:00",
      "note": ""
    },
    {
      "id": "us10y",
      "group": "채권금리",
      "name": "미국 국채 10년",
      "unit": "%",
      "value": 4.857,
      "change": -0.002,
      "changePct": "확인 필요",
      "open": 4.845,
      "high": 4.869,
      "low": 4.837,
      "asOf": "2026-12-15 02:04 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "collectedAt": "2026-12-15T16:05:58+09:00",
      "note": "금리는 등락률 미사용"
    },
    {
      "id": "kr3y",
      "group": "채권금리",
      "name": "한국 국고채 3년",
      "unit": "%",
      "value": 3.539,
      "change": -0.018,
      "changePct": "확인 필요",
      "open": 3.546,
      "high": 3.58,
      "low": 3.524,
      "asOf": "2026-12-15 15:50 시세 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "collectedAt": "2026-12-15T16:05:58+09:00",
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
      "collectedAt": "2026-12-15T16:05:58+09:00",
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
      "collectedAt": "2026-12-15T16:05:58+09:00",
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
      "collectedAt": "2026-12-15T16:05:58+09:00",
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
      "value": 3717,
      "change": 27.4,
      "changePct": 0.74,
      "open": 3686.1,
      "high": 3729.8,
      "low": 3673.3,
      "asOf": "2026-12-15 01:55 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "collectedAt": "2026-12-15T16:05:58+09:00",
      "note": ""
    },
    {
      "id": "silver",
      "group": "원자재",
      "name": "은",
      "unit": "달러/oz",
      "value": 42.69,
      "change": 0.57,
      "changePct": 1.34,
      "open": 42.03,
      "high": 42.88,
      "low": 41.9,
      "asOf": "2026-12-15 01:55 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "collectedAt": "2026-12-15T16:05:58+09:00",
      "note": ""
    },
    {
      "id": "wti",
      "group": "원자재",
      "name": "WTI 유가",
      "unit": "달러/배럴",
      "value": 77.88,
      "change": 0.36,
      "changePct": 0.46,
      "open": 77.4,
      "high": 78.05,
      "low": 76.91,
      "asOf": "2026-12-15 01:55 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "collectedAt": "2026-12-15T16:05:58+09:00",
      "note": ""
    },
    {
      "id": "btc",
      "group": "암호화폐",
      "name": "비트코인",
      "unit": "달러",
      "value": 43913,
      "change": -2584.75,
      "changePct": -5.56,
      "open": 46476.75,
      "high": 46500,
      "low": 43641.75,
      "asOf": "2026-12-15 02:05 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "collectedAt": "2026-12-15T16:05:58+09:00",
      "note": ""
    },
    {
      "id": "eth",
      "group": "암호화폐",
      "name": "이더리움",
      "unit": "달러",
      "value": 1361.28,
      "change": -70.84,
      "changePct": -4.95,
      "open": 1431.14,
      "high": 1431.14,
      "low": 1353.63,
      "asOf": "2026-12-15 02:05 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "collectedAt": "2026-12-15T16:05:58+09:00",
      "note": ""
    },
    {
      "id": "bnb",
      "group": "암호화폐",
      "name": "BNB",
      "unit": "달러",
      "value": 420.01,
      "change": -27.68,
      "changePct": -6.18,
      "open": 447.69,
      "high": 450.49,
      "low": 418.63,
      "asOf": "2026-12-15 16:06 시세 (한국 시간, 24시간 기준)",
      "source": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "ohlcSource": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "collectedAt": "2026-12-15T16:05:58+09:00",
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
      "collectedAt": "2026-12-15T16:05:58+09:00",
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
      "collectedAt": "2026-12-15T16:05:58+09:00",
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
      "collectedAt": "2026-12-15T16:05:58+09:00",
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
      "collectedAt": "2026-12-15T16:05:58+09:00",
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
      "collectedAt": "2026-12-15T16:05:58+09:00",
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
      "collectedAt": "2026-12-15T16:05:58+09:00",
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
      "collectedAt": "2026-12-15T16:05:58+09:00",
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
      "collectedAt": "2026-12-15T16:05:58+09:00",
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
      "collectedAt": "2026-12-15T16:05:58+09:00",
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
      "collectedAt": "2026-12-15T16:05:58+09:00",
      "note": "",
      "marketCap": "1.21조 달러"
    },
    {
      "id": "kr-005930",
      "group": "한국 시총 TOP 10",
      "name": "1. 삼성전자",
      "unit": "원",
      "value": 172300,
      "change": -3200,
      "changePct": -1.82,
      "open": 175500,
      "high": 176400,
      "low": 169400,
      "decimals": 0,
      "asOf": "2026-12-15 16:05 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "collectedAt": "2026-12-15T16:05:58+09:00",
      "note": "",
      "marketCap": "1,007조 3,138억원"
    },
    {
      "id": "kr-000660",
      "group": "한국 시총 TOP 10",
      "name": "2. SK하이닉스",
      "unit": "원",
      "value": 1157000,
      "change": -34000,
      "changePct": -2.85,
      "open": 1191000,
      "high": 1192000,
      "low": 1115000,
      "decimals": 0,
      "asOf": "2026-12-15 16:05 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "collectedAt": "2026-12-15T16:05:58+09:00",
      "note": "",
      "marketCap": "817조 7,666억원"
    },
    {
      "id": "kr-402340",
      "group": "한국 시총 TOP 10",
      "name": "3. SK스퀘어",
      "unit": "원",
      "value": 676000,
      "change": -11000,
      "changePct": -1.6,
      "open": 682000,
      "high": 692000,
      "low": 648000,
      "decimals": 0,
      "asOf": "2026-12-15 16:05 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "collectedAt": "2026-12-15T16:05:58+09:00",
      "note": "",
      "marketCap": "89조 1,806억원"
    },
    {
      "id": "kr-373220",
      "group": "한국 시총 TOP 10",
      "name": "4. LG에너지솔루션",
      "unit": "원",
      "value": 346500,
      "change": 500,
      "changePct": 0.14,
      "open": 340500,
      "high": 349000,
      "low": 340000,
      "decimals": 0,
      "asOf": "2026-12-15 16:05 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "collectedAt": "2026-12-15T16:05:58+09:00",
      "note": "",
      "marketCap": "81조 810억원"
    },
    {
      "id": "kr-207940",
      "group": "한국 시총 TOP 10",
      "name": "5. 삼성바이오로직스",
      "unit": "원",
      "value": 1421000,
      "change": -99000,
      "changePct": -6.51,
      "open": 1525000,
      "high": 1525000,
      "low": 1390000,
      "decimals": 0,
      "asOf": "2026-12-15 16:05 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "collectedAt": "2026-12-15T16:05:58+09:00",
      "note": "",
      "marketCap": "69조 51억원"
    },
    {
      "id": "kr-009150",
      "group": "한국 시총 TOP 10",
      "name": "6. 삼성전기",
      "unit": "원",
      "value": 910000,
      "change": -4000,
      "changePct": -0.44,
      "open": 914000,
      "high": 925000,
      "low": 873000,
      "decimals": 0,
      "asOf": "2026-12-15 16:05 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "collectedAt": "2026-12-15T16:05:58+09:00",
      "note": "",
      "marketCap": "67조 9,713억원"
    },
    {
      "id": "kr-005380",
      "group": "한국 시총 TOP 10",
      "name": "7. 현대차",
      "unit": "원",
      "value": 268500,
      "change": -2500,
      "changePct": -0.92,
      "open": 271000,
      "high": 271000,
      "low": 263500,
      "decimals": 0,
      "asOf": "2026-12-15 16:05 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "collectedAt": "2026-12-15T16:05:58+09:00",
      "note": "",
      "marketCap": "54조 6,308억원"
    },
    {
      "id": "kr-068270",
      "group": "한국 시총 TOP 10",
      "name": "8. 셀트리온",
      "unit": "원",
      "value": 214500,
      "change": -12000,
      "changePct": -5.3,
      "open": 228000,
      "high": 229000,
      "low": 210500,
      "decimals": 0,
      "asOf": "2026-12-15 16:05 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/068270"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/068270"
      },
      "collectedAt": "2026-12-15T16:05:58+09:00",
      "note": "",
      "marketCap": "49조 7,917억원"
    },
    {
      "id": "kr-032830",
      "group": "한국 시총 TOP 10",
      "name": "9. 삼성생명",
      "unit": "원",
      "value": 245000,
      "change": -12000,
      "changePct": -4.67,
      "open": 255500,
      "high": 255500,
      "low": 237500,
      "decimals": 0,
      "asOf": "2026-12-15 16:05 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "collectedAt": "2026-12-15T16:05:58+09:00",
      "note": "",
      "marketCap": "49조원"
    },
    {
      "id": "kr-105560",
      "group": "한국 시총 TOP 10",
      "name": "10. KB금융",
      "unit": "원",
      "value": 134300,
      "change": -10000,
      "changePct": -6.93,
      "open": 146700,
      "high": 146700,
      "low": 131100,
      "decimals": 0,
      "asOf": "2026-12-15 16:05 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "collectedAt": "2026-12-15T16:05:58+09:00",
      "note": "",
      "marketCap": "47조 6,346억원"
    }
  ],
  "news": [
    {
      "title": "李대통령 '증시 저렴' 발언 후 외인 4조 팔아…코스피 2% 하락 마감 [시황]",
      "press": "데일리안",
      "url": "https://news.google.com/rss/articles/CBMigwJBVV95cUxPbC05SllJdG95MlZrdzllQWFrZVhpM3NvQkgwU3VYNzM1RVJlUllsdU9xcnVSNGloTmo2Q0JyRy16OFNJVHp4MjA2ZGpMWWpMSzRyRmVDUjJzQ1VyTlpiUE5idDNPMGlwZEhSWE1RUkpPRS1JbGRIbUQ5eEN1NjcxREJHUHlyaW9jTE9PLXdzMkQzZ0xRUHpFQVFFZHNRR21LX0Q5Q3dmalc3ZlhIcjFyNkhuM2p6X0lMMi1helRoS3lzMjRhWFlMeThwYkpuMk8wcldkd0NrRzgxTU9PcDV5Ym5HVWxRaFpMM3FUaWUzdWFqcGZTWVZpOEVjVm1PY2ZQc0NN?oc=5",
      "publishedAt": "2026-12-15",
      "collectedAt": "2026-12-15T16:05:58+09:00"
    },
    {
      "title": "[마감시황] 코스피, 121.20포인트(-2.36%) 내린 5010.04 마감",
      "press": "라이센스뉴스",
      "url": "https://news.google.com/rss/articles/CBMia0FVX3lxTE1iOFJUTTRhaFl2Qk91OEUyX0E1Q3pHWVJUTjJIUE1CXzZFTU42aFNPRXFJanp4ZzdvQ3RJdDlvVnFWR3d3MGttSjloWC1TZVE4OGh1SHRadG0wVnREb0ltUVV5cXdsT08ySUZB?oc=5",
      "publishedAt": "2026-12-15",
      "collectedAt": "2026-12-15T16:05:58+09:00"
    },
    {
      "title": "[마감시황] 외국인 2.8조 매도에 코스피 5010선 마감…코스닥은 상승 전환",
      "press": "한국경제",
      "url": "https://news.google.com/rss/articles/CBMiWkFVX3lxTE9icWpWTTduOHc4ZlpZTkJRamtzT1VPVUc4LWN2V3JYV0Fkei1MNHRJTVNWa09jeW9semRJRzBTOFFsZ1gtT3JmWlFKUzdpX1k1SGhkdS1YT1hrUQ?oc=5",
      "publishedAt": "2026-12-15",
      "collectedAt": "2026-12-15T16:05:58+09:00"
    },
    {
      "title": "외국인 2.8조 매도에 휘청...코스피, 5000선 겨우 지켰다 [마감시황]",
      "press": "매일일보",
      "url": "https://news.google.com/rss/articles/CBMiZEFVX3lxTE9jaXJKclZzR2xZeF9DcXpRX0Z1dnRrVVRuQUZUd2x3Y2d3MDl5NUYtbUtRRVRGT0dsMExiLXU3cVRUVFVaRTh3bmJ0RUFPRlRFMlpHZmlsc0Z3ME10TG9DbmlvNU4?oc=5",
      "publishedAt": "2026-12-15",
      "collectedAt": "2026-12-15T16:05:58+09:00"
    },
    {
      "title": "[마감시황] 코스피, 외인 2.8조 순매도에 2%대 하락…5000선 턱걸이",
      "press": "블록미디어",
      "url": "https://news.google.com/rss/articles/CBMiWEFVX3lxTE8xX0VPdDlKY0I4cXhwdHNzbDRjd3FuNklSWG1lNHpsMXRwNWNxdlNJWmFEcHIzUmlQcFhQUlIzdHFOSF8tYXh4QUtUVUpuaV9TT3M0NHBqdmc?oc=5",
      "publishedAt": "2026-12-15",
      "collectedAt": "2026-12-15T16:05:58+09:00"
    },
    {
      "title": "[마감시황] 코스피, 외인 2.8조 투매에 5000선 턱걸이…코스닥은 반등",
      "press": "아주경제",
      "url": "https://news.google.com/rss/articles/CBMiWkFVX3lxTFBZdHNOTHB1cGx3UHZPMERxYkkyYnRMWjVMaG85djFDbWpLa3Z3d2N2TGJKbkFScWlMN0I4eVQ5Q2N3SHNlRlNQcFBTek5kb0EzcTN2RlZ3TVo0Z9IBWEFVX3lxTE1hTWVHNURHRFRQTW5GZ0M5bVkxY19LRVFsYU5vT3U1emlZangxU2ZpS3Yzc2pzMWtoMVo2NnpKd0p1WWdBMUpuV0VlVXlOS1RrV0J4UmRYcVk?oc=5",
      "publishedAt": "2026-12-15",
      "collectedAt": "2026-12-15T16:05:58+09:00"
    },
    {
      "title": "[외환] 원·달러 환율 1344.4원 마감···22.1원↑",
      "press": "서울파이낸스",
      "url": "https://news.google.com/rss/articles/CBMiakFVX3lxTFBTQ3l1VnJ0ckctdmUyUTdfQzF4d3RRY0pJLW1EYjZaU25nazdOZ0xqemtuZUlFRG4zRUhpUkR6WTd2SFZIWmNHYzZrSDhBU1BmYkxybW1lc1FJNFJ6VUdoLUp2VTVQTDFKUXc?oc=5",
      "publishedAt": "2026-12-15",
      "collectedAt": "2026-12-15T16:05:58+09:00"
    },
    {
      "title": "[마감시황] 코스피, 외국인 2.8조원 순매도에 2.36% 하락…5000선 턱걸이",
      "press": "브릿지경제",
      "url": "https://news.google.com/rss/articles/CBMiWkFVX3lxTE9oWEhNRHU3ODk5cUxraFQySk41UFlqZ19IbmZoUE5lZEp0MThveWJuWE9weGI2QWk1X0RpUmVRaGRWOUp1NmFpemk3Y0F0WjJTV09uVlBubVc2UQ?oc=5",
      "publishedAt": "2026-12-15",
      "collectedAt": "2026-12-15T16:05:58+09:00"
    },
    {
      "title": "[마감시황] 외국인 2.8조 ‘팔자’에 코스피 2%대 하락…장중 5000선 붕괴",
      "press": "메트로신문",
      "url": "https://news.google.com/rss/articles/CBMiYEFVX3lxTE0ybUZWOXpSaUlTSERnS0JUb1JBNHlQbTA3aGMxNG80VWg0ekl3T1BNcXNaUUN2Z3VQNzJPYW52OGV3Z1FuejRLZVdjSjBxQUNIMV9CN0NlOXMwR2dOd0M1Mw?oc=5",
      "publishedAt": "2026-12-15",
      "collectedAt": "2026-12-15T16:05:58+09:00"
    },
    {
      "title": "AI 투자 불안에 고금리 우려까지...뉴욕증시, 3대 지수 일제히 1%대 하락 마감",
      "press": "베타뉴스",
      "url": "https://news.google.com/rss/articles/CBMiZEFVX3lxTE5nYmFCd0l5U2ZmU0xNd3c0R3NnUnBJUWlNNnFjM2Z5M3pNYmRCQUY3RXFYb18xelRXZ3pYOEdJY2Qzc3dpSUJfY0NxZFZneThJZ2ItdnNpQnRuUXVVR2M5dVR0Qkk?oc=5",
      "publishedAt": "2026-12-15",
      "collectedAt": "2026-12-15T16:05:58+09:00"
    },
    {
      "title": "원/달러 환율 하락…1,322.3원 마감",
      "press": "씬짜오베트남",
      "url": "https://news.google.com/rss/articles/CBMiSEFVX3lxTE9nT1ozTFZJY2JWeXJxZ0dwbnBGMl8wMzBKNjBBSEUtY3VHMG9NZjlmd3VsdF9zc0Z3NzRiRktyeW9qTURPU0FCNg?oc=5",
      "publishedAt": "2026-12-15",
      "collectedAt": "2026-12-15T16:05:58+09:00"
    },
    {
      "title": "[뉴욕 증시] AI 투자·사이버 공격 불안감↑… 3대 지수 일제히 하락 마감",
      "press": "한양경제",
      "url": "https://news.google.com/rss/articles/CBMickFVX3lxTFA4cURtMTlqdnZCVHZIMUVJNVU3bFZ3YW1HWE1ocENJYWh3b195LXVYWVhDd2QyVi1IYmFEanEwWTlKWXk3UmdBMFk5WGhoMFVmWWt3OHRUMVdCWGVhdEQ5ZkxBV09XaGVfeXI1QTRQMGNmdw?oc=5",
      "publishedAt": "2026-12-15",
      "collectedAt": "2026-12-15T16:05:58+09:00"
    },
    {
      "title": "Wall Street indexes fall 1% as AI concerns persist",
      "press": "Reuters",
      "url": "https://news.google.com/rss/articles/CBMinwFBVV95cUxQQW1jTUFXdkxfTFRHUm4zR3B0SU1rQ2FyQnBBMmI3ZmRmUFBYSnhrZ1ZHSTQwR1Eyc3hlTXdQRVlxMjdyMHU1VmY5TmswZy1mRHdNMTZpWExpNW5BeGtERHpXWldxQ2UyTUZjZ1dHWUx5Nm50QmFjSEdiUW90X3JXbGtBT1hOZHg5d3dnVmxMUEhjV1VOMVhCR0NsaW5kOUU?oc=5",
      "publishedAt": "2026-12-15",
      "collectedAt": "2026-12-15T16:05:58+09:00"
    },
    {
      "title": "Steve Ballmer Borrowed to Buy $46 Million of Microsoft Stock at 33 After a 27% Fall in 1989. Those Shares Would Be Worth About $60 Billion Today, and Microsoft Just Fell 21% From Its Record",
      "press": "24/7 Wall St.",
      "url": "https://news.google.com/rss/articles/CBMiywJBVV95cUxOeGtGN2lpcHhRQ0N2ZEl3MzYzbXNsQnJRLVJrRVRtQ1hoUmJZYzVNVEdLSUxMY3VCNjhvWWhvUTYwa29XQXJuWWxnZ0ZSN3dLWUNFMTFTaGFjZXpsTV80UGUwUk5WOHdIQS15ZjA5QVRmSUtoSDF0NVhMUkZ1NmZMQklTenhMbUVYVDRKdHpWckR5SER0MXVWSy02TEdiTVJXOFNoVGNCUFE4WlpGcUJuSk43SVl2QkRzaldyQ3RTUEF1MXNkcVVhSi1BOUhTOHhKNUtCd0FmcE1yNGtESnlrWHY5NXd5RlNfN0hqUlNaWHgxZ2xTSHMtcUkySWhoTFNqS0YtVDZwYmFIVmhkSk01aE1xZUNLWHFHb2pYbHZqSGVaLTQ3RGhiVE1GQ2VuUGYwaUp0Q1M4NmJpLUV1anRUYjUyTHZBWmxrN2dN?oc=5",
      "publishedAt": "2026-12-14",
      "collectedAt": "2026-12-15T16:05:58+09:00"
    }
  ]
};
