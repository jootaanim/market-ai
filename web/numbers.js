// 시황 현황판 숫자 파일 (GitHub Actions가 5분마다 자동 생성)
// - 시세: CNBC 시세 데이터(지연 시세일 수 있음), 뉴스: Google 뉴스 RSS
// - 가져오지 못한 지표는 이전 값을 그대로 두며, 그 값의 asOf·collectedAt이 함께 남는다.
window.MARKET_DATA = {
  "generatedAt": "2026-12-15T16:46:49+09:00",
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
      "collectedAt": "2026-12-15T16:46:49+09:00",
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
      "collectedAt": "2026-12-15T16:46:49+09:00",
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
      "collectedAt": "2026-12-15T16:46:49+09:00",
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
      "collectedAt": "2026-12-15T16:46:49+09:00",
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
      "collectedAt": "2026-12-15T16:46:49+09:00",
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
      "collectedAt": "2026-12-15T16:46:49+09:00",
      "note": ""
    },
    {
      "id": "usdkrw",
      "group": "환율",
      "name": "원/달러 (USD)",
      "unit": "원",
      "value": 1339.25,
      "change": 15.03,
      "changePct": 1.14,
      "open": 1324.53,
      "high": 1345.01,
      "low": 1323.31,
      "asOf": "2026-12-15 02:46 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "collectedAt": "2026-12-15T16:46:49+09:00",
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
      "asOf": "2026-12-15 02:46 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "collectedAt": "2026-12-15T16:46:49+09:00",
      "note": ""
    },
    {
      "id": "eurkrw",
      "group": "환율",
      "name": "원/유로 (EUR)",
      "unit": "원",
      "value": 1437.68,
      "change": 15.34,
      "changePct": 1.08,
      "open": 1422.34,
      "high": 1443.06,
      "low": 1421.76,
      "asOf": "2026-12-15 02:46 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "collectedAt": "2026-12-15T16:46:49+09:00",
      "note": ""
    },
    {
      "id": "us10y",
      "group": "채권금리",
      "name": "미국 국채 10년",
      "unit": "%",
      "value": 4.867,
      "change": 0.008,
      "changePct": "확인 필요",
      "open": 4.845,
      "high": 4.871,
      "low": 4.837,
      "asOf": "2026-12-15 02:46 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "collectedAt": "2026-12-15T16:46:49+09:00",
      "note": "금리는 등락률 미사용"
    },
    {
      "id": "kr3y",
      "group": "채권금리",
      "name": "한국 국고채 3년",
      "unit": "%",
      "value": 3.515,
      "change": -0.042,
      "changePct": "확인 필요",
      "open": 3.546,
      "high": 3.58,
      "low": 3.515,
      "asOf": "2026-12-15 16:19 시세 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "collectedAt": "2026-12-15T16:46:49+09:00",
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
      "collectedAt": "2026-12-15T16:46:49+09:00",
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
      "collectedAt": "2026-12-15T16:46:49+09:00",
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
      "collectedAt": "2026-12-15T16:46:49+09:00",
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
      "value": 3725.2,
      "change": 35.6,
      "changePct": 0.96,
      "open": 3686.1,
      "high": 3731,
      "low": 3673.3,
      "asOf": "2026-12-15 02:36 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "collectedAt": "2026-12-15T16:46:49+09:00",
      "note": ""
    },
    {
      "id": "silver",
      "group": "원자재",
      "name": "은",
      "unit": "달러/oz",
      "value": 42.95,
      "change": 0.84,
      "changePct": 1.98,
      "open": 42.03,
      "high": 43.05,
      "low": 41.9,
      "asOf": "2026-12-15 02:36 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "collectedAt": "2026-12-15T16:46:49+09:00",
      "note": ""
    },
    {
      "id": "wti",
      "group": "원자재",
      "name": "WTI 유가",
      "unit": "달러/배럴",
      "value": 77.78,
      "change": 0.26,
      "changePct": 0.34,
      "open": 77.4,
      "high": 78.05,
      "low": 76.91,
      "asOf": "2026-12-15 02:36 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "collectedAt": "2026-12-15T16:46:49+09:00",
      "note": ""
    },
    {
      "id": "btc",
      "group": "암호화폐",
      "name": "비트코인",
      "unit": "달러",
      "value": 44302,
      "change": -2195.75,
      "changePct": -4.72,
      "open": 46476.75,
      "high": 46500,
      "low": 43641.75,
      "asOf": "2026-12-15 02:46 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "collectedAt": "2026-12-15T16:46:49+09:00",
      "note": ""
    },
    {
      "id": "eth",
      "group": "암호화폐",
      "name": "이더리움",
      "unit": "달러",
      "value": 1368.84,
      "change": -63.28,
      "changePct": -4.42,
      "open": 1431.14,
      "high": 1431.14,
      "low": 1353.63,
      "asOf": "2026-12-15 02:46 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "collectedAt": "2026-12-15T16:46:49+09:00",
      "note": ""
    },
    {
      "id": "bnb",
      "group": "암호화폐",
      "name": "BNB",
      "unit": "달러",
      "value": 422.24,
      "change": -24.57,
      "changePct": -5.5,
      "open": 446.81,
      "high": 450.49,
      "low": 418.63,
      "asOf": "2026-12-15 16:46 시세 (한국 시간, 24시간 기준)",
      "source": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "ohlcSource": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "collectedAt": "2026-12-15T16:46:49+09:00",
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
      "collectedAt": "2026-12-15T16:46:49+09:00",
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
      "collectedAt": "2026-12-15T16:46:49+09:00",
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
      "collectedAt": "2026-12-15T16:46:49+09:00",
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
      "collectedAt": "2026-12-15T16:46:49+09:00",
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
      "collectedAt": "2026-12-15T16:46:49+09:00",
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
      "collectedAt": "2026-12-15T16:46:49+09:00",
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
      "collectedAt": "2026-12-15T16:46:49+09:00",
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
      "collectedAt": "2026-12-15T16:46:49+09:00",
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
      "collectedAt": "2026-12-15T16:46:49+09:00",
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
      "collectedAt": "2026-12-15T16:46:49+09:00",
      "note": "",
      "marketCap": "1.21조 달러"
    },
    {
      "id": "kr-005930",
      "group": "한국 시총 TOP 10",
      "name": "1. 삼성전자",
      "unit": "원",
      "value": 172600,
      "change": -2900,
      "changePct": -1.65,
      "open": 175500,
      "high": 176400,
      "low": 169400,
      "decimals": 0,
      "asOf": "2026-12-15 16:46 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "collectedAt": "2026-12-15T16:46:49+09:00",
      "note": "",
      "marketCap": "1,009조 677억원"
    },
    {
      "id": "kr-000660",
      "group": "한국 시총 TOP 10",
      "name": "2. SK하이닉스",
      "unit": "원",
      "value": 1159000,
      "change": -32000,
      "changePct": -2.69,
      "open": 1191000,
      "high": 1192000,
      "low": 1115000,
      "decimals": 0,
      "asOf": "2026-12-15 16:46 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "collectedAt": "2026-12-15T16:46:49+09:00",
      "note": "",
      "marketCap": "819조 1,801억원"
    },
    {
      "id": "kr-402340",
      "group": "한국 시총 TOP 10",
      "name": "3. SK스퀘어",
      "unit": "원",
      "value": 678000,
      "change": -9000,
      "changePct": -1.31,
      "open": 682000,
      "high": 692000,
      "low": 648000,
      "decimals": 0,
      "asOf": "2026-12-15 16:46 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "collectedAt": "2026-12-15T16:46:49+09:00",
      "note": "",
      "marketCap": "89조 4,445억원"
    },
    {
      "id": "kr-373220",
      "group": "한국 시총 TOP 10",
      "name": "4. LG에너지솔루션",
      "unit": "원",
      "value": 347000,
      "change": 1000,
      "changePct": 0.29,
      "open": 340500,
      "high": 349000,
      "low": 340000,
      "decimals": 0,
      "asOf": "2026-12-15 16:46 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "collectedAt": "2026-12-15T16:46:49+09:00",
      "note": "",
      "marketCap": "81조 1,980억원"
    },
    {
      "id": "kr-207940",
      "group": "한국 시총 TOP 10",
      "name": "5. 삼성바이오로직스",
      "unit": "원",
      "value": 1424000,
      "change": -96000,
      "changePct": -6.32,
      "open": 1525000,
      "high": 1525000,
      "low": 1390000,
      "decimals": 0,
      "asOf": "2026-12-15 16:46 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "collectedAt": "2026-12-15T16:46:49+09:00",
      "note": "",
      "marketCap": "69조 1,508억원"
    },
    {
      "id": "kr-009150",
      "group": "한국 시총 TOP 10",
      "name": "6. 삼성전기",
      "unit": "원",
      "value": 911000,
      "change": -3000,
      "changePct": -0.33,
      "open": 914000,
      "high": 925000,
      "low": 873000,
      "decimals": 0,
      "asOf": "2026-12-15 16:46 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "collectedAt": "2026-12-15T16:46:49+09:00",
      "note": "",
      "marketCap": "68조 460억원"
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
      "asOf": "2026-12-15 16:46 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "collectedAt": "2026-12-15T16:46:49+09:00",
      "note": "",
      "marketCap": "54조 6,308억원"
    },
    {
      "id": "kr-068270",
      "group": "한국 시총 TOP 10",
      "name": "8. 셀트리온",
      "unit": "원",
      "value": 215500,
      "change": -11000,
      "changePct": -4.86,
      "open": 228000,
      "high": 229000,
      "low": 210500,
      "decimals": 0,
      "asOf": "2026-12-15 16:46 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/068270"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/068270"
      },
      "collectedAt": "2026-12-15T16:46:49+09:00",
      "note": "",
      "marketCap": "50조 238억원"
    },
    {
      "id": "kr-032830",
      "group": "한국 시총 TOP 10",
      "name": "9. 삼성생명",
      "unit": "원",
      "value": 244500,
      "change": -12500,
      "changePct": -4.86,
      "open": 255500,
      "high": 255500,
      "low": 237500,
      "decimals": 0,
      "asOf": "2026-12-15 16:46 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "collectedAt": "2026-12-15T16:46:49+09:00",
      "note": "",
      "marketCap": "48조 9,000억원"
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
      "asOf": "2026-12-15 16:46 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "collectedAt": "2026-12-15T16:46:49+09:00",
      "note": "",
      "marketCap": "47조 6,346억원"
    }
  ],
  "news": [
    {
      "title": "[마감시황]코스피, 장중 4%대 급락 뒤 낙폭 줄여 2.36% 하락…5,010.04 마감",
      "press": "남도일보",
      "url": "https://news.google.com/rss/articles/CBMibEFVX3lxTFBpTjVuVEdKamFnMDBsWG1qZTVyUmN4MzlQc0RhcVFsTm5JY0xhbTB5eVpDSlMxT1ZpZDZhR0hGWEVDNlZLbi1OczNKZHJpS1lTWGh0LUhkVEFwU1BfWnAzd1V1TUhTRC03eFdfNtIBcEFVX3lxTE9DTkh5N3FGcEhOVEQ5VGZUTy1EX2RCZm9Ra0xla1hxd0JXNFp4SmF5ZHBWUjA5WktRT0FpR2pDTGZET1ZOck9ReThNSjBsYzBveEFhbGZFaTlvcHdZa2owMXJGVkxZQXBLc1hDRXJpakQ?oc=5",
      "publishedAt": "2026-12-15",
      "collectedAt": "2026-12-15T16:46:49+09:00"
    },
    {
      "title": "[외환+] 강달러에 악재 투성이, 원화 '휘청'···환율, 22.1원 급등",
      "press": "서울파이낸스",
      "url": "https://news.google.com/rss/articles/CBMiakFVX3lxTE8wNWo5ZmRsR3dIREpHWnBMeURlR2lfT2FsRmM4dXduZTh4MmpGRmVBdXlyYzZKNkhTMzlHMlA0M3J1VU5mY3VTTGZoek1vQ1FrZDhmc0RacFhhUmhrcWlKWjMzdlVtQ1ZySXc?oc=5",
      "publishedAt": "2026-12-15",
      "collectedAt": "2026-12-15T16:46:49+09:00"
    },
    {
      "title": "[마감시황]코스피 2.36% 급락해 5010.04 마감…장중 4899.99까지 밀려",
      "press": "서울신문",
      "url": "https://news.google.com/rss/articles/CBMifkFVX3lxTFBpRkplX3RrQnROYjlFQmVRRnhjTEwteS00Mm9NMGdLeWdIVHJVMFVmV0NaWTN2eGNUd19DNldCSTlYTU41dDhaYWpYdmM2MjFhRjEtUXBGZy1STTdheTExSmlpU0VlT2xhaVVmNjZQQ3haWkFRelM1cmxUUHZEZw?oc=5",
      "publishedAt": "2026-12-15",
      "collectedAt": "2026-12-15T16:46:49+09:00"
    },
    {
      "title": "(마감시황) 코스피, 외국인 2.8조원 매도에 2%대 급락…삼전닉스 동반 약세",
      "press": "뉴스투데이",
      "url": "https://news.google.com/rss/articles/CBMiXkFVX3lxTFBnUGhzX0NMazZxXzFuRThQbTBUU0h1bWhRRmJ6bTNlWC16bGREb2tVY3NfY1lfcGZXQmQwSzNzQnBkbzdfYm9ab01JaW9fVWVEX200MFdXU2tWZkdqOWc?oc=5",
      "publishedAt": "2026-12-15",
      "collectedAt": "2026-12-15T16:46:49+09:00"
    },
    {
      "title": "[마감 시황] 15일 코스피 5,010.04 2.36% 하락 마감",
      "press": "데이터투자",
      "url": "https://news.google.com/rss/articles/CBMic0FVX3lxTE92NVp2SmNCWnNoUHpGTFhBSFJXNVIwSGdWTWtyY1FQVElVVzNJTGFSalFwQVZVT1BPNmxVN0hMZEMyXzVkNG5yQldjVE1OaUVpcFpPZENmcFBpQU5oQmR5RFdQa3VVMmFaNWNiS183THZ4U0E?oc=5",
      "publishedAt": "2026-12-15",
      "collectedAt": "2026-12-15T16:46:49+09:00"
    },
    {
      "title": "달러·원 환율 1344.4원 마감…강달러·외인 이탈에 22.1원↑(종합)",
      "press": "뉴스1",
      "url": "https://news.google.com/rss/articles/CBMiW0FVX3lxTFAxUC0wNGd6ZGpCOVJsay1EUFgtM1NScGhsOThUYkxSazZqWnRneGtNQmFkOExBc0JrdnlXWkVaSGJHM05ZRnk0SFlhV25CUzgzYUg5d19VMVIxVHM?oc=5",
      "publishedAt": "2026-12-15",
      "collectedAt": "2026-12-15T16:46:49+09:00"
    },
    {
      "title": "[마감시황] 동학개미의 반격…외인 3조 '팔자'에도 코스피 5000선 탈환",
      "press": "뉴스핌",
      "url": "https://news.google.com/rss/articles/CBMiXEFVX3lxTE16Z01ZS21pYnFfSlJRbDFEMWR0RE1HS2J1NEJ2MFBDeGtDM1hGS1Zva3ktVmF2SWNTUm9jOUwzVzctYUFFRkZjbGRVTzV0MkhyRFdwUkE3bm9qZVh3?oc=5",
      "publishedAt": "2026-12-15",
      "collectedAt": "2026-12-15T16:46:49+09:00"
    },
    {
      "title": "李대통령 '증시 저렴' 발언 후 외인 4조 팔아…코스피 2% 하락 마감 [시황]",
      "press": "데일리안",
      "url": "https://news.google.com/rss/articles/CBMigwJBVV95cUxPbC05SllJdG95MlZrdzllQWFrZVhpM3NvQkgwU3VYNzM1RVJlUllsdU9xcnVSNGloTmo2Q0JyRy16OFNJVHp4MjA2ZGpMWWpMSzRyRmVDUjJzQ1VyTlpiUE5idDNPMGlwZEhSWE1RUkpPRS1JbGRIbUQ5eEN1NjcxREJHUHlyaW9jTE9PLXdzMkQzZ0xRUHpFQVFFZHNRR21LX0Q5Q3dmalc3ZlhIcjFyNkhuM2p6X0lMMi1helRoS3lzMjRhWFlMeThwYkpuMk8wcldkd0NrRzgxTU9PcDV5Ym5HVWxRaFpMM3FUaWUzdWFqcGZTWVZpOEVjVm1PY2ZQc0NN?oc=5",
      "publishedAt": "2026-12-15",
      "collectedAt": "2026-12-15T16:46:49+09:00"
    },
    {
      "title": "[마감시황] 코스피, 121.20포인트(-2.36%) 내린 5010.04 마감",
      "press": "라이센스뉴스",
      "url": "https://news.google.com/rss/articles/CBMia0FVX3lxTE1iOFJUTTRhaFl2Qk91OEUyX0E1Q3pHWVJUTjJIUE1CXzZFTU42aFNPRXFJanp4ZzdvQ3RJdDlvVnFWR3d3MGttSjloWC1TZVE4OGh1SHRadG0wVnREb0ltUVV5cXdsT08ySUZB?oc=5",
      "publishedAt": "2026-12-15",
      "collectedAt": "2026-12-15T16:46:49+09:00"
    },
    {
      "title": "[마감시황] 외국인 2.8조 매도에 코스피 5010선 마감…코스닥은 상승 전환",
      "press": "한국경제",
      "url": "https://news.google.com/rss/articles/CBMiWkFVX3lxTE9icWpWTTduOHc4ZlpZTkJRamtzT1VPVUc4LWN2V3JYV0Fkei1MNHRJTVNWa09jeW9semRJRzBTOFFsZ1gtT3JmWlFKUzdpX1k1SGhkdS1YT1hrUQ?oc=5",
      "publishedAt": "2026-12-15",
      "collectedAt": "2026-12-15T16:46:49+09:00"
    },
    {
      "title": "외국인 2.8조 매도에 휘청...코스피, 5000선 겨우 지켰다 [마감시황]",
      "press": "매일일보",
      "url": "https://news.google.com/rss/articles/CBMiZEFVX3lxTE9jaXJKclZzR2xZeF9DcXpRX0Z1dnRrVVRuQUZUd2x3Y2d3MDl5NUYtbUtRRVRGT0dsMExiLXU3cVRUVFVaRTh3bmJ0RUFPRlRFMlpHZmlsc0Z3ME10TG9DbmlvNU4?oc=5",
      "publishedAt": "2026-12-15",
      "collectedAt": "2026-12-15T16:46:49+09:00"
    },
    {
      "title": "[마감시황] 코스피, 외인 2.8조 투매에 5000선 턱걸이…코스닥은 반등",
      "press": "아주경제",
      "url": "https://news.google.com/rss/articles/CBMiWkFVX3lxTFBZdHNOTHB1cGx3UHZPMERxYkkyYnRMWjVMaG85djFDbWpLa3Z3d2N2TGJKbkFScWlMN0I4eVQ5Q2N3SHNlRlNQcFBTek5kb0EzcTN2RlZ3TVo0Z9IBWEFVX3lxTE1hTWVHNURHRFRQTW5GZ0M5bVkxY19LRVFsYU5vT3U1emlZangxU2ZpS3Yzc2pzMWtoMVo2NnpKd0p1WWdBMUpuV0VlVXlOS1RrV0J4UmRYcVk?oc=5",
      "publishedAt": "2026-12-15",
      "collectedAt": "2026-12-15T16:46:49+09:00"
    },
    {
      "title": "Wall Street indexes fall 1% as AI concerns persist",
      "press": "Reuters",
      "url": "https://news.google.com/rss/articles/CBMinwFBVV95cUxQQW1jTUFXdkxfTFRHUm4zR3B0SU1rQ2FyQnBBMmI3ZmRmUFBYSnhrZ1ZHSTQwR1Eyc3hlTXdQRVlxMjdyMHU1VmY5TmswZy1mRHdNMTZpWExpNW5BeGtERHpXWldxQ2UyTUZjZ1dHWUx5Nm50QmFjSEdiUW90X3JXbGtBT1hOZHg5d3dnVmxMUEhjV1VOMVhCR0NsaW5kOUU?oc=5",
      "publishedAt": "2026-12-15",
      "collectedAt": "2026-12-15T16:46:49+09:00"
    },
    {
      "title": "Steve Ballmer Borrowed to Buy $46 Million of Microsoft Stock at 33 After a 27% Fall in 1989. Those Shares Would Be Worth About $60 Billion Today, and Microsoft Just Fell 21% From Its Record",
      "press": "24/7 Wall St.",
      "url": "https://news.google.com/rss/articles/CBMiywJBVV95cUxOeGtGN2lpcHhRQ0N2ZEl3MzYzbXNsQnJRLVJrRVRtQ1hoUmJZYzVNVEdLSUxMY3VCNjhvWWhvUTYwa29XQXJuWWxnZ0ZSN3dLWUNFMTFTaGFjZXpsTV80UGUwUk5WOHdIQS15ZjA5QVRmSUtoSDF0NVhMUkZ1NmZMQklTenhMbUVYVDRKdHpWckR5SER0MXVWSy02TEdiTVJXOFNoVGNCUFE4WlpGcUJuSk43SVl2QkRzaldyQ3RTUEF1MXNkcVVhSi1BOUhTOHhKNUtCd0FmcE1yNGtESnlrWHY5NXd5RlNfN0hqUlNaWHgxZ2xTSHMtcUkySWhoTFNqS0YtVDZwYmFIVmhkSk01aE1xZUNLWHFHb2pYbHZqSGVaLTQ3RGhiVE1GQ2VuUGYwaUp0Q1M4NmJpLUV1anRUYjUyTHZBWmxrN2dN?oc=5",
      "publishedAt": "2026-12-14",
      "collectedAt": "2026-12-15T16:46:49+09:00"
    }
  ]
};
