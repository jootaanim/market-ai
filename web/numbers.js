// 시황 현황판 숫자 파일 (GitHub Actions가 5분마다 자동 생성)
// - 시세: CNBC 시세 데이터(지연 시세일 수 있음), 뉴스: Google 뉴스 RSS
// - 가져오지 못한 지표는 이전 값을 그대로 두며, 그 값의 asOf·collectedAt이 함께 남는다.
window.MARKET_DATA = {
  "generatedAt": "2026-12-22T16:09:15+09:00",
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
      "collectedAt": "2026-12-22T16:09:15+09:00",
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
      "collectedAt": "2026-12-22T16:09:15+09:00",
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
      "collectedAt": "2026-12-22T16:09:15+09:00",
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
      "collectedAt": "2026-12-22T16:09:15+09:00",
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
      "collectedAt": "2026-12-22T16:09:15+09:00",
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
      "collectedAt": "2026-12-22T16:09:15+09:00",
      "note": ""
    },
    {
      "id": "usdkrw",
      "group": "환율",
      "name": "원/달러 (USD)",
      "unit": "원",
      "value": 1341.77,
      "change": 8.9,
      "changePct": 0.67,
      "open": 1333.01,
      "high": 1343.2,
      "low": 1332.28,
      "asOf": "2026-12-22 02:09 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "collectedAt": "2026-12-22T16:09:15+09:00",
      "note": ""
    },
    {
      "id": "jpykrw",
      "group": "환율",
      "name": "원/엔 (100엔)",
      "unit": "원",
      "value": 830.51,
      "change": 6.02,
      "changePct": 0.73,
      "open": 824.44,
      "high": 830.93,
      "low": 823.8,
      "asOf": "2026-12-22 02:09 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "collectedAt": "2026-12-22T16:09:15+09:00",
      "note": ""
    },
    {
      "id": "eurkrw",
      "group": "환율",
      "name": "원/유로 (EUR)",
      "unit": "원",
      "value": 1433.55,
      "change": 7.68,
      "changePct": 0.54,
      "open": 1425.77,
      "high": 1434.13,
      "low": 1426.01,
      "asOf": "2026-12-22 02:09 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "collectedAt": "2026-12-22T16:09:15+09:00",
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
      "asOf": "2026-12-22 02:07 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "collectedAt": "2026-12-22T16:09:15+09:00",
      "note": "금리는 등락률 미사용"
    },
    {
      "id": "kr3y",
      "group": "채권금리",
      "name": "한국 국고채 3년",
      "unit": "%",
      "value": 3.477,
      "change": -0.039,
      "changePct": "확인 필요",
      "open": 3.534,
      "high": 3.534,
      "low": 3.475,
      "asOf": "2026-12-22 16:05 시세 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "collectedAt": "2026-12-22T16:09:15+09:00",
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
      "collectedAt": "2026-12-22T16:09:15+09:00",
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
      "collectedAt": "2026-12-22T16:09:15+09:00",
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
      "collectedAt": "2026-12-22T16:09:15+09:00",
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
      "value": 3611.3,
      "change": -24.6,
      "changePct": -0.68,
      "open": 3635.6,
      "high": 3646.4,
      "low": 3607.6,
      "asOf": "2026-12-22 01:59 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "collectedAt": "2026-12-22T16:09:15+09:00",
      "note": ""
    },
    {
      "id": "silver",
      "group": "원자재",
      "name": "은",
      "unit": "달러/oz",
      "value": 41.63,
      "change": -0.68,
      "changePct": -1.6,
      "open": 42.27,
      "high": 42.52,
      "low": 41.56,
      "asOf": "2026-12-22 01:59 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "collectedAt": "2026-12-22T16:09:15+09:00",
      "note": ""
    },
    {
      "id": "wti",
      "group": "원자재",
      "name": "WTI 유가",
      "unit": "달러/배럴",
      "value": 81.66,
      "change": -0.01,
      "changePct": -0.01,
      "open": 81.79,
      "high": 81.87,
      "low": 81.18,
      "asOf": "2026-12-22 01:59 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "collectedAt": "2026-12-22T16:09:15+09:00",
      "note": ""
    },
    {
      "id": "btc",
      "group": "암호화폐",
      "name": "비트코인",
      "unit": "달러",
      "value": 44764.65,
      "change": 118.15,
      "changePct": 0.26,
      "open": 44658,
      "high": 45846.75,
      "low": 44610,
      "asOf": "2026-12-22 02:09 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "collectedAt": "2026-12-22T16:09:15+09:00",
      "note": ""
    },
    {
      "id": "eth",
      "group": "암호화폐",
      "name": "이더리움",
      "unit": "달러",
      "value": 1449.17,
      "change": -20.31,
      "changePct": -1.38,
      "open": 1469.51,
      "high": 1512.36,
      "low": 1446.9,
      "asOf": "2026-12-22 02:09 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "collectedAt": "2026-12-22T16:09:15+09:00",
      "note": ""
    },
    {
      "id": "bnb",
      "group": "암호화폐",
      "name": "BNB",
      "unit": "달러",
      "value": 437.2,
      "change": -9.9,
      "changePct": -2.21,
      "open": 447.1,
      "high": 448.2,
      "low": 435.1,
      "asOf": "2026-12-22 16:09 시세 (한국 시간, 24시간 기준)",
      "source": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "ohlcSource": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "collectedAt": "2026-12-22T16:09:15+09:00",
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
      "collectedAt": "2026-12-22T16:09:15+09:00",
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
      "collectedAt": "2026-12-22T16:09:15+09:00",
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
      "collectedAt": "2026-12-22T16:09:15+09:00",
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
      "collectedAt": "2026-12-22T16:09:15+09:00",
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
      "collectedAt": "2026-12-22T16:09:15+09:00",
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
      "collectedAt": "2026-12-22T16:09:15+09:00",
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
      "collectedAt": "2026-12-22T16:09:15+09:00",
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
      "collectedAt": "2026-12-22T16:09:15+09:00",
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
      "collectedAt": "2026-12-22T16:09:15+09:00",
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
      "collectedAt": "2026-12-22T16:09:15+09:00",
      "note": "",
      "marketCap": "1.24조 달러"
    },
    {
      "id": "kr-005930",
      "group": "한국 시총 TOP 10",
      "name": "1. 삼성전자",
      "unit": "원",
      "value": 178500,
      "change": -7100,
      "changePct": -3.83,
      "open": 183000,
      "high": 185600,
      "low": 178000,
      "decimals": 0,
      "asOf": "2026-12-22 16:09 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "collectedAt": "2026-12-22T16:09:15+09:00",
      "note": "",
      "marketCap": "1,043조 5,607억원"
    },
    {
      "id": "kr-000660",
      "group": "한국 시총 TOP 10",
      "name": "2. SK하이닉스",
      "unit": "원",
      "value": 1179000,
      "change": -68000,
      "changePct": -5.45,
      "open": 1238000,
      "high": 1242000,
      "low": 1170000,
      "decimals": 0,
      "asOf": "2026-12-22 16:08 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "collectedAt": "2026-12-22T16:09:15+09:00",
      "note": "",
      "marketCap": "833조 3,161억원"
    },
    {
      "id": "kr-402340",
      "group": "한국 시총 TOP 10",
      "name": "3. SK스퀘어",
      "unit": "원",
      "value": 690000,
      "change": -44000,
      "changePct": -5.99,
      "open": 726000,
      "high": 734000,
      "low": 684000,
      "decimals": 0,
      "asOf": "2026-12-22 16:09 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "collectedAt": "2026-12-22T16:09:15+09:00",
      "note": "",
      "marketCap": "91조 276억원"
    },
    {
      "id": "kr-373220",
      "group": "한국 시총 TOP 10",
      "name": "4. LG에너지솔루션",
      "unit": "원",
      "value": 349500,
      "change": -2500,
      "changePct": -0.71,
      "open": 353500,
      "high": 355000,
      "low": 341500,
      "decimals": 0,
      "asOf": "2026-12-22 16:09 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "collectedAt": "2026-12-22T16:09:15+09:00",
      "note": "",
      "marketCap": "81조 7,830억원"
    },
    {
      "id": "kr-009150",
      "group": "한국 시총 TOP 10",
      "name": "5. 삼성전기",
      "unit": "원",
      "value": 942000,
      "change": -58000,
      "changePct": -5.8,
      "open": 988000,
      "high": 997000,
      "low": 939000,
      "decimals": 0,
      "asOf": "2026-12-22 16:08 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "collectedAt": "2026-12-22T16:09:15+09:00",
      "note": "",
      "marketCap": "70조 3,615억원"
    },
    {
      "id": "kr-207940",
      "group": "한국 시총 TOP 10",
      "name": "6. 삼성바이오로직스",
      "unit": "원",
      "value": 1402000,
      "change": 37000,
      "changePct": 2.71,
      "open": 1376000,
      "high": 1415000,
      "low": 1366000,
      "decimals": 0,
      "asOf": "2026-12-22 16:08 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "collectedAt": "2026-12-22T16:09:15+09:00",
      "note": "",
      "marketCap": "68조 825억원"
    },
    {
      "id": "kr-005380",
      "group": "한국 시총 TOP 10",
      "name": "7. 현대차",
      "unit": "원",
      "value": 314000,
      "change": 0,
      "changePct": 0,
      "open": 319000,
      "high": 327500,
      "low": 309000,
      "decimals": 0,
      "asOf": "2026-12-22 16:08 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "collectedAt": "2026-12-22T16:09:15+09:00",
      "note": "",
      "marketCap": "63조 8,885억원"
    },
    {
      "id": "kr-032830",
      "group": "한국 시총 TOP 10",
      "name": "8. 삼성생명",
      "unit": "원",
      "value": 275500,
      "change": -8500,
      "changePct": -2.99,
      "open": 284000,
      "high": 284500,
      "low": 274500,
      "decimals": 0,
      "asOf": "2026-12-22 16:09 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "collectedAt": "2026-12-22T16:09:15+09:00",
      "note": "",
      "marketCap": "55조 1,000억원"
    },
    {
      "id": "kr-028260",
      "group": "한국 시총 TOP 10",
      "name": "9. 삼성물산",
      "unit": "원",
      "value": 312000,
      "change": -4000,
      "changePct": -1.27,
      "open": 320000,
      "high": 320000,
      "low": 310500,
      "decimals": 0,
      "asOf": "2026-12-22 16:08 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/028260"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/028260"
      },
      "collectedAt": "2026-12-22T16:09:15+09:00",
      "note": "",
      "marketCap": "50조 5,963억원"
    },
    {
      "id": "kr-105560",
      "group": "한국 시총 TOP 10",
      "name": "10. KB금융",
      "unit": "원",
      "value": 140400,
      "change": 200,
      "changePct": 0.14,
      "open": 140200,
      "high": 143800,
      "low": 139600,
      "decimals": 0,
      "asOf": "2026-12-22 16:09 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "collectedAt": "2026-12-22T16:09:15+09:00",
      "note": "",
      "marketCap": "49조 7,982억원"
    }
  ],
  "news": [
    {
      "title": "주가 급락에 원/달러 환율 6.9원 상승…1339.3원 마감",
      "press": "재경일보",
      "url": "https://news.google.com/rss/articles/CBMiS0FVX3lxTE56eldiNkxBcW9CenN0azFoZ1NEVW0zVkR2OEJBS213aGMwMnlXT1RRSE5NWGc3SlRtX1pUMXp0VjQ3cUUxNWE3NkVFNA?oc=5",
      "publishedAt": "2026-12-22",
      "collectedAt": "2026-12-22T16:09:15+09:00"
    },
    {
      "title": "[마감 시황] 코스피, 미 반도체 규제 우려에 2.21% 내린 5,173.41…외국인 1.1조 순매도",
      "press": "데이터투자",
      "url": "https://news.google.com/rss/articles/CBMic0FVX3lxTFBEQVRIRWtINHIwaTNHR0tESmo1dkhuem9TR1p6eFU3VUVVX3dPRklsYWFBcDUzaDFKSnZZa2NLYWFmRUxtVjJxVE93aWVnb3J6cGhreXdjX3o2YmU3VXUxYUNLSnpHclZuT0ZIZHd6VnVJbk0?oc=5",
      "publishedAt": "2026-12-22",
      "collectedAt": "2026-12-22T16:09:15+09:00"
    },
    {
      "title": "[증시 레이더] 코스피, 美 반도체 수출통제 여파에 2.21% 급락⋯5,173선 마감",
      "press": "포커스온경제",
      "url": "https://news.google.com/rss/articles/CBMiX0FVX3lxTE1sUHh4TEE5bXdRMHhoazJIYl9xbGhhZXdiQVE2SXNxWWI0aWF2T1RfNllFUWxrR2l6bmdhY0VIa2ZuSGNpNUZYdnFWd0VzdThkMWJfa1NJM0YyNTk0TXlj?oc=5",
      "publishedAt": "2026-12-22",
      "collectedAt": "2026-12-22T16:09:15+09:00"
    },
    {
      "title": "[마감시황]코스피, 외국인 1조1319억원 순매도에 2.21% 하락 마감",
      "press": "서울신문",
      "url": "https://news.google.com/rss/articles/CBMifkFVX3lxTE10WURYTW1DYnN6LU1hay04bS1Tc2txdllQUm5wTDdxVUx5T01qZlVhRlRHUm1YWFdIa25lOUxZQTdicG9ZQno0RjFwT3ltSDhFSEFIYTJJRU1pUUd5emJ4Q0c0MU1NUlNpOGQ2QnVRVFJ3cHRvRlpFRkMwR0dlQQ?oc=5",
      "publishedAt": "2026-12-22",
      "collectedAt": "2026-12-22T16:09:15+09:00"
    },
    {
      "title": "[마감시황] 코스피, 美 반도체 수출 규제 여파에 2.21%↓…5200선 하회",
      "press": "뉴스핌",
      "url": "https://news.google.com/rss/articles/CBMiXEFVX3lxTFBNSmtjY3h4bFNNcDZRdlNRWFYtY3FDWUM1dVBXOWJSemxyQTA2eFVhVGVPaG1JZXpXRk9Xd292Y25OU2FTbEtKWmFKZkVON21fNmNweXZPYXUwTlRU?oc=5",
      "publishedAt": "2026-12-22",
      "collectedAt": "2026-12-22T16:09:15+09:00"
    },
    {
      "title": "[환율마감] 원·달러 나흘만 반등, 커스터디 매수세",
      "press": "이투데이",
      "url": "https://news.google.com/rss/articles/CBMiVEFVX3lxTE9Fb2M0MnRpdXMzRk5FSFYwX3U1REItdlJYMWJsN2RZcUZpaFVGSDhTNWpDS3JiWmdxcVpmYlZ2ZlRYTGxIWXlUaEY1MDR4ZVQ2OTFNSg?oc=5",
      "publishedAt": "2026-12-22",
      "collectedAt": "2026-12-22T16:09:15+09:00"
    },
    {
      "title": "원·달러 환율, 6.9원 오른 1339.3원 마감",
      "press": "뉴시스",
      "url": "https://news.google.com/rss/articles/CBMiYEFVX3lxTFBHMTdiWkJpMEZrMW1nT1NQemZuZVhRMkZCd2U5TjZCZzlBNHZ5OHRPV2VnVUJ2MldLMlVSZHc1NURkMG96WGRIUmgySXRnaV9pS0k5WmRRbE1iN0tGVGJZetIBeEFVX3lxTE54V20yVW9zdUE1SVBGQ3BkX0gzUDYwSk55Q0NnUUh6eThXV3VQcnd6Rl9XMDh1Y2NvTmJVRzVGTEFGZVhDV05oMzZKdnJtcFk1aHNtSjNCbzhyTmF5N2VmMVd1OWxQZkY0UU5RRnZVYWpFak5qb296VQ?oc=5",
      "publishedAt": "2026-12-22",
      "collectedAt": "2026-12-22T16:09:15+09:00"
    },
    {
      "title": "\"외국인 1.1조 던졌다\"…삼전·닉스 약세에 코스피 5170선 마감 [시황]",
      "press": "데일리안",
      "url": "https://news.google.com/rss/articles/CBMijgJBVV95cUxOeGo4RGg2ZFBIOXNmUHNPLV9hVk5aQXIyeEt1VWpkOFluS0R3ZjFFSks1Y0VNdEh0YzJqNE42RC1STFYwNXVfcWZzMUJnZDJNbzduRnRVamlQNmNCTUVJd01hTnVNZ25tRlB4enRNM0l5Smt0bEZuWmVlOWVjUE9WR1FjdE9TVUFQMDgyT0R4R3FkSm5SLTBtZ01wVXRfNURHZmk4cHZqbjhhczc1YTl6UTRkZGp1LUNGMmdRd2tCQW1WbXhOV1A2WnpHVVVBYk96Uk1jd1dMZmt6bjRiNDFXaXlSc2FGQm90cVRJNzdwQlRIUDQ3OVVvX0EydzNqcFRlQnJRT1VSVXA2ZFN3Vnc?oc=5",
      "publishedAt": "2026-12-22",
      "collectedAt": "2026-12-22T16:09:15+09:00"
    },
    {
      "title": "[시황발자국] 12월 22일(화) 마감시황 : 외국인 1.1조 매도에 코스피 5,173(-2.21%)! 큰 흐름과 특징주·내일 전략",
      "press": "네이버 프리미엄콘텐츠",
      "url": "https://news.google.com/rss/articles/CBMiiAFBVV95cUxPLTJaa09RczdMeEFJRU9DS1VSYjd2RXQ3NWxRcHNfOTY2TEdoYUh5bVlzQW5UTm54QlJSeUdKMDNrdHJKazFxR3ZlVW9pbTNqeEZmQTd5LXNULWtBTTNJX1h5WkJ6T19sZHBxZEJZYXJOUmNfVno5NHdESV9ELW5LZy1JMHFzZWtq?oc=5",
      "publishedAt": "2026-12-22",
      "collectedAt": "2026-12-22T16:09:15+09:00"
    },
    {
      "title": "[마감시황] 코스피, 美 반도체 수출 규제 우려에 5100선 후퇴…하이닉스 5% 급락",
      "press": "블록미디어",
      "url": "https://news.google.com/rss/articles/CBMiWEFVX3lxTE1EQVVXMk9QTHQ4NjE4VjBmbjloRzJNb1hSLTFuVDAwZnBDLTh4RFVHYjd6M01FYnhzZ252QVVxWDNjRjBFWGlJT3JXYlRyOGZvRDZuRXJCRjk?oc=5",
      "publishedAt": "2026-12-22",
      "collectedAt": "2026-12-22T16:09:15+09:00"
    },
    {
      "title": "반도체 규제 우려에 코스피 2.21%↓...하루 만에 5200선 내줘 [마감시황]",
      "press": "매일일보",
      "url": "https://news.google.com/rss/articles/CBMiZEFVX3lxTE94ZEtMbGlVbWZhSkwyODZ1Uk0ta1VrMUNxZmx1bXZlbkNSX2NyVHN3N3FNVi1jOUdFcEMwb1gwck9laFROY2ZCZzBRUDU3N09iaTBsNFBfanBTYk9zRzlBYjRrMnI?oc=5",
      "publishedAt": "2026-12-22",
      "collectedAt": "2026-12-22T16:09:15+09:00"
    },
    {
      "title": "[속보]원·달러 환율, 6.9원 오른 1339.3원 마감",
      "press": "뉴시스",
      "url": "https://news.google.com/rss/articles/CBMiYEFVX3lxTFBCQ01xcDFMWFlvMF9UYkZEQWtUQVRSRE9HZ1hpZW14ODlTZjlUYWpaM1FsbUs3QktnRXF2V1o5bHR2MGh6WjA2WE01Yk1yU3dCcVBzMnlkSzdGS18wM2hwYtIBeEFVX3lxTFAwSXJZdC15WjhlZFgtSFh4dkhpV1g3dnZ5SUxQbkZFZUthOTJtLXBHMVlUWnRQT1p6dHdUdjhfbXRqZDhubTY2TlczOFFBSm16d3Z1TDVfUkk3VXJEenN2dXVGdFdiTnFOcDd4N0FORUd6V1haWXotMA?oc=5",
      "publishedAt": "2026-12-22",
      "collectedAt": "2026-12-22T16:09:15+09:00"
    },
    {
      "title": "Wall St closes higher for fourth straight day as Alphabet, Meta climb",
      "press": "Reuters",
      "url": "https://news.google.com/rss/articles/CBMirgFBVV95cUxNWXk2dnJNUWtkYWdybzhjRHZERDdvY2tFYWphQTVaUU5henFWSGJWakF5ZklnZUtWS0k3dWxnNTk3aWNILUlKOFlqcmd6eHp6WUljWVJLaDlnZHV6VTJzSWUtSUd5ckJSYTNYYmJzQ21ZVGhQSnMxaDlIVzVWajc2Ukp6T0MxajVWaEc0MGpLMTU4T0RQdnVZUExDS0J2ZFFWcGU2bVRuX01TWjhINmc?oc=5",
      "publishedAt": "2026-12-22",
      "collectedAt": "2026-12-22T16:09:15+09:00"
    },
    {
      "title": "THE CLOSING BELL: US stocks roll to another gain and Wall Street’s longest winning streak since October",
      "press": "WPTF",
      "url": "https://news.google.com/rss/articles/CBMiT0FVX3lxTE5GdjVDajB5Q1Q5cHlyM2hlYy1DSWlwQ2VxMFlqbVFNY3JmXzRPWmFyb2J1NmRvUHNVTENub3VWaktRZ2dxZ0x6dUR3LTlSQkE?oc=5",
      "publishedAt": "2026-12-22",
      "collectedAt": "2026-12-22T16:09:15+09:00"
    },
    {
      "title": "Lululemon Stock Just Had Its Lowest Weekly Close Since 2018. Time to Buy the Dip?",
      "press": "24/7 Wall St.",
      "url": "https://news.google.com/rss/articles/CBMiwAFBVV95cUxORjJhcVpzSzgwV1ozY25xTWZRWkwwWlJwTkNEMDlFSHVkQno1STVIM1RvX3ZmbjJXR2l3RUlhNDg2NVd6Qlc4N0NUbGNfQVA5bWd1LUNRakpTRXlva0pFNEhtV0FQLUFCWEpkeFYyaXgzNkNPOE5VYUNVc1dwMjIwbHdpSWJpNDAwOEZWVEp0aWh3Z1VMRXdiMU1MN2ltbEtVX29QQkNhcXJGb0RlNzBoT2V1WVFrWU9aWDA2aG81Ung?oc=5",
      "publishedAt": "2026-12-22",
      "collectedAt": "2026-12-22T16:09:15+09:00"
    }
  ]
};
