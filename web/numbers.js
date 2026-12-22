// 시황 현황판 숫자 파일 (GitHub Actions가 5분마다 자동 생성)
// - 시세: CNBC 시세 데이터(지연 시세일 수 있음), 뉴스: Google 뉴스 RSS
// - 가져오지 못한 지표는 이전 값을 그대로 두며, 그 값의 asOf·collectedAt이 함께 남는다.
window.MARKET_DATA = {
  "generatedAt": "2026-12-22T16:01:01+09:00",
  "metrics": [
    {
      "id": "kospi",
      "group": "주식",
      "name": "코스피",
      "unit": "pt",
      "value": 5173.41,
      "change": -116.93,
      "changePct": -2.21,
      "open": 5261.63,
      "high": 5289.79,
      "low": 5152.49,
      "asOf": "2026-12-22 종가 (한국 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "collectedAt": "2026-12-22T16:01:01+09:00",
      "note": ""
    },
    {
      "id": "kosdaq",
      "group": "주식",
      "name": "코스닥",
      "unit": "pt",
      "value": 744.27,
      "change": -14.92,
      "changePct": -1.97,
      "open": 759.56,
      "high": 759.99,
      "low": 741.34,
      "asOf": "2026-12-22 종가 (한국 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "collectedAt": "2026-12-22T16:01:01+09:00",
      "note": ""
    },
    {
      "id": "sp500",
      "group": "주식",
      "name": "S&P 500",
      "unit": "pt",
      "value": 7349.16,
      "change": 47.83,
      "changePct": 0.66,
      "open": 7345.25,
      "high": 7366.67,
      "low": 7316.62,
      "asOf": "2026-12-21 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "collectedAt": "2026-12-22T16:01:01+09:00",
      "note": ""
    },
    {
      "id": "nasdaq",
      "group": "주식",
      "name": "나스닥 종합",
      "unit": "pt",
      "value": 25017.28,
      "change": 129.1,
      "changePct": 0.52,
      "open": 25069.1,
      "high": 25174.38,
      "low": 24881.69,
      "asOf": "2026-12-21 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "collectedAt": "2026-12-22T16:01:01+09:00",
      "note": ""
    },
    {
      "id": "dow",
      "group": "주식",
      "name": "다우 존스",
      "unit": "pt",
      "value": 49799.83,
      "change": 225.2,
      "changePct": 0.45,
      "open": 49717.33,
      "high": 49931.82,
      "low": 49654.39,
      "asOf": "2026-12-21 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "collectedAt": "2026-12-22T16:01:01+09:00",
      "note": ""
    },
    {
      "id": "ndx",
      "group": "주식",
      "name": "나스닥 100",
      "unit": "pt",
      "value": 27897.92,
      "change": 71.15,
      "changePct": 0.26,
      "open": 27916.17,
      "high": 28038.6,
      "low": 27682.31,
      "asOf": "2026-12-21 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "collectedAt": "2026-12-22T16:01:01+09:00",
      "note": ""
    },
    {
      "id": "usdkrw",
      "group": "환율",
      "name": "원/달러 (USD)",
      "unit": "원",
      "value": 1341.1,
      "change": 8.23,
      "changePct": 0.62,
      "open": 1333.01,
      "high": 1343.2,
      "low": 1332.28,
      "asOf": "2026-12-22 02:00 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "collectedAt": "2026-12-22T16:01:01+09:00",
      "note": ""
    },
    {
      "id": "jpykrw",
      "group": "환율",
      "name": "원/엔 (100엔)",
      "unit": "원",
      "value": 830.15,
      "change": 5.66,
      "changePct": 0.69,
      "open": 824.44,
      "high": 830.93,
      "low": 823.8,
      "asOf": "2026-12-22 02:00 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "collectedAt": "2026-12-22T16:01:01+09:00",
      "note": ""
    },
    {
      "id": "eurkrw",
      "group": "환율",
      "name": "원/유로 (EUR)",
      "unit": "원",
      "value": 1432.43,
      "change": 6.56,
      "changePct": 0.46,
      "open": 1425.77,
      "high": 1434.13,
      "low": 1426.01,
      "asOf": "2026-12-22 02:01 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "collectedAt": "2026-12-22T16:01:01+09:00",
      "note": ""
    },
    {
      "id": "us10y",
      "group": "채권금리",
      "name": "미국 국채 10년",
      "unit": "%",
      "value": 5.009,
      "change": "확인 필요",
      "changePct": "확인 필요",
      "open": 5.02,
      "high": 5.024,
      "low": 5.005,
      "asOf": "2026-12-22 02:00 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "collectedAt": "2026-12-22T16:01:01+09:00",
      "note": "금리는 등락률 미사용"
    },
    {
      "id": "kr3y",
      "group": "채권금리",
      "name": "한국 국고채 3년",
      "unit": "%",
      "value": 3.475,
      "change": -0.041,
      "changePct": "확인 필요",
      "open": 3.534,
      "high": 3.534,
      "low": 3.475,
      "asOf": "2026-12-22 15:49 시세 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "collectedAt": "2026-12-22T16:01:01+09:00",
      "note": "금리는 등락률 미사용"
    },
    {
      "id": "krcorp3y",
      "group": "채권금리",
      "name": "한국 회사채 3년 (AA-)",
      "unit": "%",
      "value": 4.212,
      "change": -0.017,
      "changePct": "확인 필요",
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-21 일별 금리 (한국은행)",
      "source": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "ohlcSource": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "collectedAt": "2026-12-22T16:01:01+09:00",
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
      "asOf": "2026-12-20 일별 금리 (한국은행)",
      "source": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "ohlcSource": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "collectedAt": "2026-12-22T16:01:01+09:00",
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
      "collectedAt": "2026-12-22T16:01:01+09:00",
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
      "value": 3610.5,
      "change": -25.4,
      "changePct": -0.7,
      "open": 3635.6,
      "high": 3646.4,
      "low": 3607.6,
      "asOf": "2026-12-22 01:50 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "collectedAt": "2026-12-22T16:01:01+09:00",
      "note": ""
    },
    {
      "id": "silver",
      "group": "원자재",
      "name": "은",
      "unit": "달러/oz",
      "value": 41.6,
      "change": -0.7,
      "changePct": -1.66,
      "open": 42.27,
      "high": 42.52,
      "low": 41.57,
      "asOf": "2026-12-22 01:50 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "collectedAt": "2026-12-22T16:01:01+09:00",
      "note": ""
    },
    {
      "id": "wti",
      "group": "원자재",
      "name": "WTI 유가",
      "unit": "달러/배럴",
      "value": 81.48,
      "change": -0.19,
      "changePct": -0.23,
      "open": 81.79,
      "high": 81.87,
      "low": 81.18,
      "asOf": "2026-12-22 01:50 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "collectedAt": "2026-12-22T16:01:01+09:00",
      "note": ""
    },
    {
      "id": "btc",
      "group": "암호화폐",
      "name": "비트코인",
      "unit": "달러",
      "value": 44743.35,
      "change": 96.85,
      "changePct": 0.22,
      "open": 44658,
      "high": 45846.75,
      "low": 44610,
      "asOf": "2026-12-22 02:00 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "collectedAt": "2026-12-22T16:01:01+09:00",
      "note": ""
    },
    {
      "id": "eth",
      "group": "암호화폐",
      "name": "이더리움",
      "unit": "달러",
      "value": 1450.55,
      "change": -18.93,
      "changePct": -1.29,
      "open": 1469.51,
      "high": 1512.36,
      "low": 1448.83,
      "asOf": "2026-12-22 02:00 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "collectedAt": "2026-12-22T16:01:01+09:00",
      "note": ""
    },
    {
      "id": "bnb",
      "group": "암호화폐",
      "name": "BNB",
      "unit": "달러",
      "value": 437.3,
      "change": -9.6,
      "changePct": -2.15,
      "open": 446.9,
      "high": 448.2,
      "low": 435.1,
      "asOf": "2026-12-22 16:01 시세 (한국 시간, 24시간 기준)",
      "source": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "ohlcSource": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "collectedAt": "2026-12-22T16:01:01+09:00",
      "note": "USDT 기준 시세"
    },
    {
      "id": "us-aapl",
      "group": "미국 시총 TOP 10",
      "name": "1. 애플 · AAPL",
      "unit": "달러",
      "value": 342.01,
      "change": 4.25,
      "changePct": 1.26,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-21 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "collectedAt": "2026-12-22T16:01:01+09:00",
      "note": "",
      "marketCap": "4.97조 달러"
    },
    {
      "id": "us-googl",
      "group": "미국 시총 TOP 10",
      "name": "2. 알파벳 · GOOGL",
      "unit": "달러",
      "value": 290.16,
      "change": 7.67,
      "changePct": 2.72,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-21 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "collectedAt": "2026-12-22T16:01:01+09:00",
      "note": "",
      "marketCap": "3.48조 달러"
    },
    {
      "id": "us-msft",
      "group": "미국 시총 TOP 10",
      "name": "3. 마이크로소프트 · MSFT",
      "unit": "달러",
      "value": 458.76,
      "change": 6.61,
      "changePct": 1.46,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-21 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "collectedAt": "2026-12-22T16:01:01+09:00",
      "note": "",
      "marketCap": "3.41조 달러"
    },
    {
      "id": "us-nvda",
      "group": "미국 시총 TOP 10",
      "name": "4. 엔비디아 · NVDA",
      "unit": "달러",
      "value": 141.44,
      "change": 0.22,
      "changePct": 0.16,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-21 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "collectedAt": "2026-12-22T16:01:01+09:00",
      "note": "",
      "marketCap": "3.40조 달러"
    },
    {
      "id": "us-amzn",
      "group": "미국 시총 TOP 10",
      "name": "5. 아마존 · AMZN",
      "unit": "달러",
      "value": 269.62,
      "change": 5.24,
      "changePct": 1.98,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-21 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "collectedAt": "2026-12-22T16:01:01+09:00",
      "note": "",
      "marketCap": "2.92조 달러"
    },
    {
      "id": "us-avgo",
      "group": "미국 시총 TOP 10",
      "name": "6. 브로드컴 · AVGO",
      "unit": "달러",
      "value": 399.79,
      "change": 9.46,
      "changePct": 2.42,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-21 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "collectedAt": "2026-12-22T16:01:01+09:00",
      "note": "",
      "marketCap": "1.91조 달러"
    },
    {
      "id": "us-meta",
      "group": "미국 시총 TOP 10",
      "name": "7. 메타 · META",
      "unit": "달러",
      "value": 722.49,
      "change": 10.03,
      "changePct": 1.41,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-21 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "collectedAt": "2026-12-22T16:01:01+09:00",
      "note": "",
      "marketCap": "1.88조 달러"
    },
    {
      "id": "us-tsla",
      "group": "미국 시총 TOP 10",
      "name": "8. 테슬라 · TSLA",
      "unit": "달러",
      "value": 391.54,
      "change": -1.79,
      "changePct": -0.46,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-21 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "collectedAt": "2026-12-22T16:01:01+09:00",
      "note": "",
      "marketCap": "1.55조 달러"
    },
    {
      "id": "us-brkb",
      "group": "미국 시총 TOP 10",
      "name": "9. 버크셔 해서웨이 · BRK.B",
      "unit": "달러",
      "value": 577.74,
      "change": 1.57,
      "changePct": 0.27,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-21 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "collectedAt": "2026-12-22T16:01:01+09:00",
      "note": "",
      "marketCap": "1.25조 달러"
    },
    {
      "id": "us-lly",
      "group": "미국 시총 TOP 10",
      "name": "10. 일라이 릴리 · LLY",
      "unit": "달러",
      "value": 1314.47,
      "change": -0.53,
      "changePct": -0.04,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-21 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "collectedAt": "2026-12-22T16:01:01+09:00",
      "note": "",
      "marketCap": "1.24조 달러"
    },
    {
      "id": "kr-005930",
      "group": "한국 시총 TOP 10",
      "name": "1. 삼성전자",
      "unit": "원",
      "value": 178900,
      "change": -6700,
      "changePct": -3.61,
      "open": 183000,
      "high": 185600,
      "low": 178000,
      "decimals": 0,
      "asOf": "2026-12-22 16:00 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "collectedAt": "2026-12-22T16:01:01+09:00",
      "note": "",
      "marketCap": "1,045조 8,992억원"
    },
    {
      "id": "kr-000660",
      "group": "한국 시총 TOP 10",
      "name": "2. SK하이닉스",
      "unit": "원",
      "value": 1182000,
      "change": -65000,
      "changePct": -5.21,
      "open": 1238000,
      "high": 1242000,
      "low": 1170000,
      "decimals": 0,
      "asOf": "2026-12-22 16:00 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "collectedAt": "2026-12-22T16:01:01+09:00",
      "note": "",
      "marketCap": "835조 4,365억원"
    },
    {
      "id": "kr-402340",
      "group": "한국 시총 TOP 10",
      "name": "3. SK스퀘어",
      "unit": "원",
      "value": 691000,
      "change": -43000,
      "changePct": -5.86,
      "open": 726000,
      "high": 734000,
      "low": 684000,
      "decimals": 0,
      "asOf": "2026-12-22 16:00 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "collectedAt": "2026-12-22T16:01:01+09:00",
      "note": "",
      "marketCap": "91조 1,595억원"
    },
    {
      "id": "kr-373220",
      "group": "한국 시총 TOP 10",
      "name": "4. LG에너지솔루션",
      "unit": "원",
      "value": 350500,
      "change": -1500,
      "changePct": -0.43,
      "open": 353500,
      "high": 355000,
      "low": 341500,
      "decimals": 0,
      "asOf": "2026-12-22 16:00 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "collectedAt": "2026-12-22T16:01:01+09:00",
      "note": "",
      "marketCap": "82조 170억원"
    },
    {
      "id": "kr-009150",
      "group": "한국 시총 TOP 10",
      "name": "5. 삼성전기",
      "unit": "원",
      "value": 943000,
      "change": -57000,
      "changePct": -5.7,
      "open": 988000,
      "high": 997000,
      "low": 939000,
      "decimals": 0,
      "asOf": "2026-12-22 16:00 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "collectedAt": "2026-12-22T16:01:01+09:00",
      "note": "",
      "marketCap": "70조 4,362억원"
    },
    {
      "id": "kr-207940",
      "group": "한국 시총 TOP 10",
      "name": "6. 삼성바이오로직스",
      "unit": "원",
      "value": 1405000,
      "change": 40000,
      "changePct": 2.93,
      "open": 1376000,
      "high": 1415000,
      "low": 1366000,
      "decimals": 0,
      "asOf": "2026-12-22 16:00 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "collectedAt": "2026-12-22T16:01:01+09:00",
      "note": "",
      "marketCap": "68조 2,281억원"
    },
    {
      "id": "kr-005380",
      "group": "한국 시총 TOP 10",
      "name": "7. 현대차",
      "unit": "원",
      "value": 316000,
      "change": 2000,
      "changePct": 0.64,
      "open": 319000,
      "high": 327500,
      "low": 309000,
      "decimals": 0,
      "asOf": "2026-12-22 16:00 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "collectedAt": "2026-12-22T16:01:01+09:00",
      "note": "",
      "marketCap": "64조 2,954억원"
    },
    {
      "id": "kr-032830",
      "group": "한국 시총 TOP 10",
      "name": "8. 삼성생명",
      "unit": "원",
      "value": 277000,
      "change": -7000,
      "changePct": -2.46,
      "open": 284000,
      "high": 284500,
      "low": 274500,
      "decimals": 0,
      "asOf": "2026-12-22 16:00 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "collectedAt": "2026-12-22T16:01:01+09:00",
      "note": "",
      "marketCap": "55조 4,000억원"
    },
    {
      "id": "kr-028260",
      "group": "한국 시총 TOP 10",
      "name": "9. 삼성물산",
      "unit": "원",
      "value": 313500,
      "change": -2500,
      "changePct": -0.79,
      "open": 320000,
      "high": 320000,
      "low": 310500,
      "decimals": 0,
      "asOf": "2026-12-22 15:30 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/028260"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/028260"
      },
      "collectedAt": "2026-12-22T16:01:01+09:00",
      "note": "",
      "marketCap": "50조 8,395억원"
    },
    {
      "id": "kr-105560",
      "group": "한국 시총 TOP 10",
      "name": "10. KB금융",
      "unit": "원",
      "value": 140100,
      "change": -100,
      "changePct": -0.07,
      "open": 140200,
      "high": 143800,
      "low": 139600,
      "decimals": 0,
      "asOf": "2026-12-22 16:00 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "collectedAt": "2026-12-22T16:01:01+09:00",
      "note": "",
      "marketCap": "49조 6,918억원"
    }
  ],
  "news": [
    {
      "title": "\"외국인 1.1조 던졌다\"…삼전·닉스 약세에 코스피 5170선 마감 [시황]",
      "press": "데일리안",
      "url": "https://news.google.com/rss/articles/CBMijgJBVV95cUxOeGo4RGg2ZFBIOXNmUHNPLV9hVk5aQXIyeEt1VWpkOFluS0R3ZjFFSks1Y0VNdEh0YzJqNE42RC1STFYwNXVfcWZzMUJnZDJNbzduRnRVamlQNmNCTUVJd01hTnVNZ25tRlB4enRNM0l5Smt0bEZuWmVlOWVjUE9WR1FjdE9TVUFQMDgyT0R4R3FkSm5SLTBtZ01wVXRfNURHZmk4cHZqbjhhczc1YTl6UTRkZGp1LUNGMmdRd2tCQW1WbXhOV1A2WnpHVVVBYk96Uk1jd1dMZmt6bjRiNDFXaXlSc2FGQm90cVRJNzdwQlRIUDQ3OVVvX0EydzNqcFRlQnJRT1VSVXA2ZFN3Vnc?oc=5",
      "publishedAt": "2026-12-22",
      "collectedAt": "2026-12-22T15:52:49+09:00"
    },
    {
      "title": "[마감시황] 코스피, 美 반도체 수출 규제 우려에 5100선 후퇴…하이닉스 5% 급락",
      "press": "블록미디어",
      "url": "https://news.google.com/rss/articles/CBMiWEFVX3lxTE1EQVVXMk9QTHQ4NjE4VjBmbjloRzJNb1hSLTFuVDAwZnBDLTh4RFVHYjd6M01FYnhzZ252QVVxWDNjRjBFWGlJT3JXYlRyOGZvRDZuRXJCRjk?oc=5",
      "publishedAt": "2026-12-22",
      "collectedAt": "2026-12-22T15:52:49+09:00"
    },
    {
      "title": "반도체 규제 우려에 코스피 2.21%↓...하루 만에 5200선 내줘 [마감시황]",
      "press": "매일일보",
      "url": "https://news.google.com/rss/articles/CBMiZEFVX3lxTE94ZEtMbGlVbWZhSkwyODZ1Uk0ta1VrMUNxZmx1bXZlbkNSX2NyVHN3N3FNVi1jOUdFcEMwb1gwck9laFROY2ZCZzBRUDU3N09iaTBsNFBfanBTYk9zRzlBYjRrMnI?oc=5",
      "publishedAt": "2026-12-22",
      "collectedAt": "2026-12-22T15:52:49+09:00"
    },
    {
      "title": "[속보]원·달러 환율, 6.9원 오른 1339.3원 마감",
      "press": "뉴시스",
      "url": "https://news.google.com/rss/articles/CBMiYEFVX3lxTFBCQ01xcDFMWFlvMF9UYkZEQWtUQVRSRE9HZ1hpZW14ODlTZjlUYWpaM1FsbUs3QktnRXF2V1o5bHR2MGh6WjA2WE01Yk1yU3dCcVBzMnlkSzdGS18wM2hwYtIBeEFVX3lxTFAwSXJZdC15WjhlZFgtSFh4dkhpV1g3dnZ5SUxQbkZFZUthOTJtLXBHMVlUWnRQT1p6dHdUdjhfbXRqZDhubTY2TlczOFFBSm16d3Z1TDVfUkk3VXJEenN2dXVGdFdiTnFOcDd4N0FORUd6V1haWXotMA?oc=5",
      "publishedAt": "2026-12-22",
      "collectedAt": "2026-12-22T15:52:49+09:00"
    },
    {
      "title": "[외환] 원·달러 환율 1339.3원 마감···6.9원↑",
      "press": "서울파이낸스",
      "url": "https://news.google.com/rss/articles/CBMiakFVX3lxTE5DZDRpMWhCcUZhNjRKT1UxMG93aEFvc0ROY3pwS1M4Q2RYRkRrdHk5NjZwRFQ3WXp6VV9lZlNaQ283d0Jvb05xV1l0N05sTlAtSkp4cmc3TWl3WXRGX01Za01FT2VCa3RFNlE?oc=5",
      "publishedAt": "2026-12-22",
      "collectedAt": "2026-12-22T15:52:49+09:00"
    },
    {
      "title": "환율 1332.4원 마감…WTI 1.21%↑, 국제 금 1.14%↓",
      "press": "중기이코노미",
      "url": "https://news.google.com/rss/articles/CBMiakFVX3lxTFB3VmxiZEFtX0hzQ3NZR0djdTR2NzlJc05RYUlxX0N4c0x5SzNIZWFfUFhxVWJzSU8tMHlBVXgtSUdoUENvSkgweGdYX3pSdUZZQV9PVGVrQ1poTDdjb0pJLUY4cTNLWmYwVnc?oc=5",
      "publishedAt": "2026-12-22",
      "collectedAt": "2026-12-22T15:52:49+09:00"
    },
    {
      "title": "[뉴욕 증시] 기술주 나흘 연속 상승에 ‘산타랠리’ 기대 ↑…3대 지수 일제히 상승",
      "press": "한양경제",
      "url": "https://news.google.com/rss/articles/CBMickFVX3lxTE1GeDYySmw1cTBRSGZMZjdUWU5xNzU4TG5IUzdSdVFvRXlSMkN6TFZteWpBdHNqdzhZbElkUnZVVFNQSmN6X0RZRVVjU0hiVlBzaXVEQU1pRllEU2VhRDBDUmFKZHM5bTJ6RFFDSHd4Q0VHZw?oc=5",
      "publishedAt": "2026-12-22",
      "collectedAt": "2026-12-22T15:52:49+09:00"
    },
    {
      "title": "[개장시황] 코스피, 반도체 수출 규제 강화·美 국채금리 상승 부담에 약세 출발",
      "press": "뉴스핌",
      "url": "https://news.google.com/rss/articles/CBMiXEFVX3lxTE1jSG5nb1FfdmR3YUJuV3JjTHdXQnVyU25ibzBmY09uRnpYS29DZ3h4S0YxQUNKVlhsREthMnExUi0ySEtTZ2dMdnBBc2Jja1dKVTBsMjZSOFlTYl9n?oc=5",
      "publishedAt": "2026-12-22",
      "collectedAt": "2026-12-22T15:52:49+09:00"
    },
    {
      "title": "[오늘의 원화] 달러-원 1,333.5원 출발…전 거래일 마감보다 1.1원 높게",
      "press": "토큰포스트",
      "url": "https://news.google.com/rss/articles/CBMiWEFVX3lxTFBJbmx2ZDJEUnVuQnVVMkFEYWNvY2ZJVlZGdElrRGpEanFlWnZ0ZHgtLU9PSVNVR2k2eHl1ZExpcjRGZXhTWHpMWG1OMFQ4dk9qMkZNd2xaYkXSAV5BVV95cUxOUWs4WTYwc21jR0xsTUtvdFBCLUtGeTdfdi15OFB2c2o4QnhCdDdIZG5FYk1ZaUFOcDhPSlV6Z0ZNenZKM1IzT2ZIR0RFUDlUcGZFd2tRTXM4LVdCZW93?oc=5",
      "publishedAt": "2026-12-22",
      "collectedAt": "2026-12-22T15:52:49+09:00"
    },
    {
      "title": "빅테크가 끌어올린 뉴욕증시 나흘째 상승…미국채 10년물 금리는 다시 5%대",
      "press": "콕스뉴스",
      "url": "https://news.google.com/rss/articles/CBMiakFVX3lxTE4xZElPQlNmUW5SY1Z1cFEwWkJRS1VsTDhlU2wwRE5ZX0RUZ3E2T01qdnR6R1V4Ulh0UFI3TDNCRWZuQmxNMGxkTVczMFBxN3dMeklEWE5VVXlaaWN3cFJCWDFtdnNHZThNekE?oc=5",
      "publishedAt": "2026-12-22",
      "collectedAt": "2026-12-22T15:52:49+09:00"
    },
    {
      "title": "뉴욕증시, 빅테크 강세에 4거래일 상승 마감…반도체는 '주춤'",
      "press": "SBS Biz",
      "url": "https://news.google.com/rss/articles/CBMiU0FVX3lxTE5jd2N3MW8xaXdueDI4Qm9xcEhxS2dnRC1neF9IaVZ4Nzlfc1lrMWNCYUs4TXdhOTNpZF9QdE9ISGpJa1RjaTlCQ0hJMmhlOTlBVzAw0gFYQVVfeXFMTmkwcS03M01pUU95Ni1saTA4a0kzU2J0d1oxU1NPeWF6aVlkZHM4Ty1WWm91c1A4aDgxemdiMURzYzBOYkhQQjAxVkY3VExlS0F3dWtmQTdnWA?oc=5",
      "publishedAt": "2026-12-22",
      "collectedAt": "2026-12-22T15:52:49+09:00"
    },
    {
      "title": "[굿모닝! 글로벌 뉴욕증시] AI 불안 딛고 4일 연속 랠리…美 반도체 수출규제는 새 변수",
      "press": "뉴스퀘스트",
      "url": "https://news.google.com/rss/articles/CBMib0FVX3lxTE8xemhodXowYWxNZDJUSVlVbnZDSUVfQjhnaUNENUtMcGVjS210cHQyMy1YZTdoMFk0V3BqMmxua3ZCYmtkeEZlRUhLa2tFVEVhckk2al9rNkJNbHFRSTcyZmdvSTF6Qzc3dW9CdjRVUQ?oc=5",
      "publishedAt": "2026-12-22",
      "collectedAt": "2026-12-22T15:52:49+09:00"
    },
    {
      "title": "Wall St closes higher for fourth straight day as Alphabet, Meta climb",
      "press": "Reuters",
      "url": "https://news.google.com/rss/articles/CBMirgFBVV95cUxNWXk2dnJNUWtkYWdybzhjRHZERDdvY2tFYWphQTVaUU5henFWSGJWakF5ZklnZUtWS0k3dWxnNTk3aWNILUlKOFlqcmd6eHp6WUljWVJLaDlnZHV6VTJzSWUtSUd5ckJSYTNYYmJzQ21ZVGhQSnMxaDlIVzVWajc2Ukp6T0MxajVWaEc0MGpLMTU4T0RQdnVZUExDS0J2ZFFWcGU2bVRuX01TWjhINmc?oc=5",
      "publishedAt": "2026-12-22",
      "collectedAt": "2026-12-22T15:52:49+09:00"
    },
    {
      "title": "THE CLOSING BELL: US stocks roll to another gain and Wall Street’s longest winning streak since October",
      "press": "WPTF",
      "url": "https://news.google.com/rss/articles/CBMiT0FVX3lxTE5GdjVDajB5Q1Q5cHlyM2hlYy1DSWlwQ2VxMFlqbVFNY3JmXzRPWmFyb2J1NmRvUHNVTENub3VWaktRZ2dxZ0x6dUR3LTlSQkE?oc=5",
      "publishedAt": "2026-12-22",
      "collectedAt": "2026-12-22T15:52:49+09:00"
    },
    {
      "title": "Lululemon Stock Just Had Its Lowest Weekly Close Since 2018. Time to Buy the Dip?",
      "press": "24/7 Wall St.",
      "url": "https://news.google.com/rss/articles/CBMiwAFBVV95cUxORjJhcVpzSzgwV1ozY25xTWZRWkwwWlJwTkNEMDlFSHVkQno1STVIM1RvX3ZmbjJXR2l3RUlhNDg2NVd6Qlc4N0NUbGNfQVA5bWd1LUNRakpTRXlva0pFNEhtV0FQLUFCWEpkeFYyaXgzNkNPOE5VYUNVc1dwMjIwbHdpSWJpNDAwOEZWVEp0aWh3Z1VMRXdiMU1MN2ltbEtVX29QQkNhcXJGb0RlNzBoT2V1WVFrWU9aWDA2aG81Ung?oc=5",
      "publishedAt": "2026-12-22",
      "collectedAt": "2026-12-22T15:52:49+09:00"
    }
  ]
};
