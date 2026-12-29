// 시황 현황판 숫자 파일 (GitHub Actions가 5분마다 자동 생성)
// - 시세: CNBC 시세 데이터(지연 시세일 수 있음), 뉴스: Google 뉴스 RSS
// - 가져오지 못한 지표는 이전 값을 그대로 두며, 그 값의 asOf·collectedAt이 함께 남는다.
window.MARKET_DATA = {
  "generatedAt": "2026-12-30T00:25:44+09:00",
  "metrics": [
    {
      "id": "kospi",
      "group": "주식",
      "name": "코스피",
      "unit": "pt",
      "value": 5238.44,
      "change": 99.35,
      "changePct": 1.93,
      "open": 5181.18,
      "high": 5239.77,
      "low": 5172.13,
      "asOf": "2026-12-29 종가 (한국 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "collectedAt": "2026-12-30T00:25:44+09:00",
      "note": ""
    },
    {
      "id": "kosdaq",
      "group": "주식",
      "name": "코스닥",
      "unit": "pt",
      "value": 761.8,
      "change": 24.1,
      "changePct": 3.27,
      "open": 741.53,
      "high": 761.8,
      "low": 741.34,
      "asOf": "2026-12-29 종가 (한국 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "collectedAt": "2026-12-30T00:25:44+09:00",
      "note": ""
    },
    {
      "id": "sp500",
      "group": "주식",
      "name": "S&P 500",
      "unit": "pt",
      "value": 7401.71,
      "change": -17.26,
      "changePct": -0.23,
      "open": 7406.85,
      "high": 7418.03,
      "low": 7397.92,
      "asOf": "2026-12-29 10:25 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "collectedAt": "2026-12-30T00:25:44+09:00",
      "note": ""
    },
    {
      "id": "nasdaq",
      "group": "주식",
      "name": "나스닥 종합",
      "unit": "pt",
      "value": 25053.49,
      "change": -37.14,
      "changePct": -0.15,
      "open": 25056.54,
      "high": 25114.65,
      "low": 25029.72,
      "asOf": "2026-12-29 10:25 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "collectedAt": "2026-12-30T00:25:44+09:00",
      "note": ""
    },
    {
      "id": "dow",
      "group": "주식",
      "name": "다우 존스",
      "unit": "pt",
      "value": 50421.33,
      "change": -60.59,
      "changePct": -0.12,
      "open": 50456.11,
      "high": 50584.99,
      "low": 50406.2,
      "asOf": "2026-12-29 10:25 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "collectedAt": "2026-12-30T00:25:44+09:00",
      "note": ""
    },
    {
      "id": "ndx",
      "group": "주식",
      "name": "나스닥 100",
      "unit": "pt",
      "value": 27895.57,
      "change": -29.06,
      "changePct": -0.1,
      "open": 27864.54,
      "high": 27943.5,
      "low": 27859.32,
      "asOf": "2026-12-29 10:25 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "collectedAt": "2026-12-30T00:25:44+09:00",
      "note": ""
    },
    {
      "id": "usdkrw",
      "group": "환율",
      "name": "원/달러 (USD)",
      "unit": "원",
      "value": 1331.27,
      "change": -7.36,
      "changePct": -0.55,
      "open": 1339,
      "high": 1339.2,
      "low": 1328.4,
      "asOf": "2026-12-29 10:25 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "collectedAt": "2026-12-30T00:25:44+09:00",
      "note": ""
    },
    {
      "id": "jpykrw",
      "group": "환율",
      "name": "원/엔 (100엔)",
      "unit": "원",
      "value": 818.09,
      "change": -4.32,
      "changePct": -0.53,
      "open": 822.63,
      "high": 823.35,
      "low": 816.51,
      "asOf": "2026-12-29 10:25 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "collectedAt": "2026-12-30T00:25:44+09:00",
      "note": ""
    },
    {
      "id": "eurkrw",
      "group": "환율",
      "name": "원/유로 (EUR)",
      "unit": "원",
      "value": 1420.73,
      "change": -7.32,
      "changePct": -0.51,
      "open": 1427.92,
      "high": 1428.93,
      "low": 1417.4,
      "asOf": "2026-12-29 10:25 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "collectedAt": "2026-12-30T00:25:44+09:00",
      "note": ""
    },
    {
      "id": "us10y",
      "group": "채권금리",
      "name": "미국 국채 10년",
      "unit": "%",
      "value": 5.06,
      "change": 0.024,
      "changePct": "확인 필요",
      "open": 5.028,
      "high": 5.105,
      "low": 5.024,
      "asOf": "2026-12-29 10:25 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "collectedAt": "2026-12-30T00:25:44+09:00",
      "note": "금리는 등락률 미사용"
    },
    {
      "id": "kr3y",
      "group": "채권금리",
      "name": "한국 국고채 3년",
      "unit": "%",
      "value": 3.519,
      "change": 0.063,
      "changePct": "확인 필요",
      "open": 3.472,
      "high": 3.52,
      "low": 3.472,
      "asOf": "2026-12-29 16:16 시세 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "collectedAt": "2026-12-30T00:25:44+09:00",
      "note": "금리는 등락률 미사용"
    },
    {
      "id": "krcorp3y",
      "group": "채권금리",
      "name": "한국 회사채 3년 (AA-)",
      "unit": "%",
      "value": 4.169,
      "change": 0.03,
      "changePct": "확인 필요",
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-29 일별 금리 (한국은행)",
      "source": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "ohlcSource": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "collectedAt": "2026-12-30T00:25:44+09:00",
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
      "asOf": "2026-12-27 일별 금리 (한국은행)",
      "source": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "ohlcSource": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "collectedAt": "2026-12-30T00:25:44+09:00",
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
      "collectedAt": "2026-12-30T00:25:44+09:00",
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
      "value": 3586.9,
      "change": -16.2,
      "changePct": -0.45,
      "open": 3609.2,
      "high": 3637.7,
      "low": 3584.4,
      "asOf": "2026-12-29 10:15 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "collectedAt": "2026-12-30T00:25:44+09:00",
      "note": ""
    },
    {
      "id": "silver",
      "group": "원자재",
      "name": "은",
      "unit": "달러/oz",
      "value": 42.14,
      "change": 0.25,
      "changePct": 0.59,
      "open": 42.12,
      "high": 43.16,
      "low": 42.02,
      "asOf": "2026-12-29 10:15 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "collectedAt": "2026-12-30T00:25:44+09:00",
      "note": ""
    },
    {
      "id": "wti",
      "group": "원자재",
      "name": "WTI 유가",
      "unit": "달러/배럴",
      "value": 80.18,
      "change": 0.29,
      "changePct": 0.36,
      "open": 80.12,
      "high": 81.18,
      "low": 79.66,
      "asOf": "2026-12-29 10:15 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "collectedAt": "2026-12-30T00:25:44+09:00",
      "note": ""
    },
    {
      "id": "btc",
      "group": "암호화폐",
      "name": "비트코인",
      "unit": "달러",
      "value": 47895.5,
      "change": -718.25,
      "changePct": -1.48,
      "open": 48621.62,
      "high": 49238.5,
      "low": 47895.5,
      "asOf": "2026-12-29 10:25 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "collectedAt": "2026-12-30T00:25:44+09:00",
      "note": ""
    },
    {
      "id": "eth",
      "group": "암호화폐",
      "name": "이더리움",
      "unit": "달러",
      "value": 1535.65,
      "change": -17.63,
      "changePct": -1.14,
      "open": 1553.74,
      "high": 1584.88,
      "low": 1534.2,
      "asOf": "2026-12-29 10:25 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "collectedAt": "2026-12-30T00:25:44+09:00",
      "note": ""
    },
    {
      "id": "bnb",
      "group": "암호화폐",
      "name": "BNB",
      "unit": "달러",
      "value": 457.4,
      "change": -1.1,
      "changePct": -0.24,
      "open": 458.5,
      "high": 464.8,
      "low": 456.8,
      "asOf": "2026-12-30 00:25 시세 (한국 시간, 24시간 기준)",
      "source": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "ohlcSource": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "collectedAt": "2026-12-30T00:25:44+09:00",
      "note": "USDT 기준 시세"
    },
    {
      "id": "us-aapl",
      "group": "미국 시총 TOP 10",
      "name": "1. 애플 · AAPL",
      "unit": "달러",
      "value": 343.32,
      "change": -0.44,
      "changePct": -0.13,
      "open": 344.31,
      "high": 345.18,
      "low": 343.3,
      "asOf": "2026-12-29 10:25 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "collectedAt": "2026-12-30T00:25:44+09:00",
      "note": "",
      "marketCap": "4.99조 달러"
    },
    {
      "id": "us-googl",
      "group": "미국 시총 TOP 10",
      "name": "2. 알파벳 · GOOGL",
      "unit": "달러",
      "value": 287.78,
      "change": -2.38,
      "changePct": -0.82,
      "open": 289.37,
      "high": 290.4,
      "low": 287.16,
      "asOf": "2026-12-29 10:25 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "collectedAt": "2026-12-30T00:25:44+09:00",
      "note": "",
      "marketCap": "3.45조 달러"
    },
    {
      "id": "us-msft",
      "group": "미국 시총 TOP 10",
      "name": "3. 마이크로소프트 · MSFT",
      "unit": "달러",
      "value": 462.52,
      "change": -1.21,
      "changePct": -0.26,
      "open": 465.3,
      "high": 465.3,
      "low": 460.95,
      "asOf": "2026-12-29 10:25 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "collectedAt": "2026-12-30T00:25:44+09:00",
      "note": "",
      "marketCap": "3.44조 달러"
    },
    {
      "id": "us-nvda",
      "group": "미국 시총 TOP 10",
      "name": "4. 엔비디아 · NVDA",
      "unit": "달러",
      "value": 142.04,
      "change": 0.19,
      "changePct": 0.13,
      "open": 141.86,
      "high": 143.15,
      "low": 141.08,
      "asOf": "2026-12-29 10:25 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "collectedAt": "2026-12-30T00:25:44+09:00",
      "note": "",
      "marketCap": "3.41조 달러"
    },
    {
      "id": "us-amzn",
      "group": "미국 시총 TOP 10",
      "name": "5. 아마존 · AMZN",
      "unit": "달러",
      "value": 273.05,
      "change": -0.99,
      "changePct": -0.36,
      "open": 273.29,
      "high": 274.63,
      "low": 272.83,
      "asOf": "2026-12-29 10:25 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "collectedAt": "2026-12-30T00:25:44+09:00",
      "note": "",
      "marketCap": "2.95조 달러"
    },
    {
      "id": "us-avgo",
      "group": "미국 시총 TOP 10",
      "name": "6. 브로드컴 · AVGO",
      "unit": "달러",
      "value": 405.26,
      "change": 1.13,
      "changePct": 0.28,
      "open": 400,
      "high": 405.65,
      "low": 399.14,
      "asOf": "2026-12-29 10:25 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "collectedAt": "2026-12-30T00:25:44+09:00",
      "note": "",
      "marketCap": "1.94조 달러"
    },
    {
      "id": "us-meta",
      "group": "미국 시총 TOP 10",
      "name": "7. 메타 · META",
      "unit": "달러",
      "value": 727.69,
      "change": -1.43,
      "changePct": -0.2,
      "open": 726.44,
      "high": 728.45,
      "low": 722.91,
      "asOf": "2026-12-29 10:25 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "collectedAt": "2026-12-30T00:25:44+09:00",
      "note": "",
      "marketCap": "1.89조 달러"
    },
    {
      "id": "us-tsla",
      "group": "미국 시총 TOP 10",
      "name": "8. 테슬라 · TSLA",
      "unit": "달러",
      "value": 386.33,
      "change": 0.5,
      "changePct": 0.13,
      "open": 385.59,
      "high": 389.6,
      "low": 384.07,
      "asOf": "2026-12-29 10:25 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "collectedAt": "2026-12-30T00:25:44+09:00",
      "note": "",
      "marketCap": "1.53조 달러"
    },
    {
      "id": "us-brkb",
      "group": "미국 시총 TOP 10",
      "name": "9. 버크셔 해서웨이 · BRK.B",
      "unit": "달러",
      "value": 587.66,
      "change": -1.54,
      "changePct": -0.26,
      "open": 589.52,
      "high": 590.61,
      "low": 587.53,
      "asOf": "2026-12-29 10:25 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "collectedAt": "2026-12-30T00:25:44+09:00",
      "note": "",
      "marketCap": "1.27조 달러"
    },
    {
      "id": "us-lly",
      "group": "미국 시총 TOP 10",
      "name": "10. 일라이 릴리 · LLY",
      "unit": "달러",
      "value": 1341.54,
      "change": -4.7,
      "changePct": -0.35,
      "open": 1342,
      "high": 1351.97,
      "low": 1338.61,
      "asOf": "2026-12-29 10:25 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "collectedAt": "2026-12-30T00:25:44+09:00",
      "note": "",
      "marketCap": "1.26조 달러"
    },
    {
      "id": "kr-005930",
      "group": "한국 시총 TOP 10",
      "name": "1. 삼성전자",
      "unit": "원",
      "value": 180400,
      "change": 1700,
      "changePct": 0.95,
      "open": 178700,
      "high": 181800,
      "low": 176400,
      "decimals": 0,
      "asOf": "2026-12-29 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "collectedAt": "2026-12-30T00:25:44+09:00",
      "note": "",
      "marketCap": "1,054조 6,687억원"
    },
    {
      "id": "kr-000660",
      "group": "한국 시총 TOP 10",
      "name": "2. SK하이닉스",
      "unit": "원",
      "value": 1156000,
      "change": 22000,
      "changePct": 1.94,
      "open": 1141000,
      "high": 1183000,
      "low": 1125000,
      "decimals": 0,
      "asOf": "2026-12-29 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "collectedAt": "2026-12-30T00:25:44+09:00",
      "note": "",
      "marketCap": "817조 598억원"
    },
    {
      "id": "kr-402340",
      "group": "한국 시총 TOP 10",
      "name": "3. SK스퀘어",
      "unit": "원",
      "value": 708000,
      "change": 18000,
      "changePct": 2.61,
      "open": 696000,
      "high": 722000,
      "low": 690000,
      "decimals": 0,
      "asOf": "2026-12-29 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "collectedAt": "2026-12-30T00:25:44+09:00",
      "note": "",
      "marketCap": "93조 4,022억원"
    },
    {
      "id": "kr-373220",
      "group": "한국 시총 TOP 10",
      "name": "4. LG에너지솔루션",
      "unit": "원",
      "value": 352500,
      "change": 10500,
      "changePct": 3.07,
      "open": 344000,
      "high": 354500,
      "low": 340000,
      "decimals": 0,
      "asOf": "2026-12-29 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "collectedAt": "2026-12-30T00:25:44+09:00",
      "note": "",
      "marketCap": "82조 4,850억원"
    },
    {
      "id": "kr-207940",
      "group": "한국 시총 TOP 10",
      "name": "5. 삼성바이오로직스",
      "unit": "원",
      "value": 1465000,
      "change": 1000,
      "changePct": 0.07,
      "open": 1468000,
      "high": 1479000,
      "low": 1437000,
      "decimals": 0,
      "asOf": "2026-12-29 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "collectedAt": "2026-12-30T00:25:44+09:00",
      "note": "",
      "marketCap": "71조 1,418억원"
    },
    {
      "id": "kr-009150",
      "group": "한국 시총 TOP 10",
      "name": "6. 삼성전기",
      "unit": "원",
      "value": 919000,
      "change": 2000,
      "changePct": 0.22,
      "open": 919000,
      "high": 940000,
      "low": 904000,
      "decimals": 0,
      "asOf": "2026-12-29 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "collectedAt": "2026-12-30T00:25:44+09:00",
      "note": "",
      "marketCap": "68조 6,435억원"
    },
    {
      "id": "kr-005380",
      "group": "한국 시총 TOP 10",
      "name": "7. 현대차",
      "unit": "원",
      "value": 315500,
      "change": 4500,
      "changePct": 1.45,
      "open": 313000,
      "high": 323500,
      "low": 308500,
      "decimals": 0,
      "asOf": "2026-12-29 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "collectedAt": "2026-12-30T00:25:44+09:00",
      "note": "",
      "marketCap": "64조 1,937억원"
    },
    {
      "id": "kr-032830",
      "group": "한국 시총 TOP 10",
      "name": "8. 삼성생명",
      "unit": "원",
      "value": 273500,
      "change": -1000,
      "changePct": -0.36,
      "open": 272000,
      "high": 280500,
      "low": 269500,
      "decimals": 0,
      "asOf": "2026-12-29 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "collectedAt": "2026-12-30T00:25:44+09:00",
      "note": "",
      "marketCap": "54조 7,000억원"
    },
    {
      "id": "kr-068270",
      "group": "한국 시총 TOP 10",
      "name": "9. 셀트리온",
      "unit": "원",
      "value": 224000,
      "change": 2000,
      "changePct": 0.9,
      "open": 221000,
      "high": 224500,
      "low": 219000,
      "decimals": 0,
      "asOf": "2026-12-29 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/068270"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/068270"
      },
      "collectedAt": "2026-12-30T00:25:44+09:00",
      "note": "",
      "marketCap": "51조 9,969억원"
    },
    {
      "id": "kr-105560",
      "group": "한국 시총 TOP 10",
      "name": "10. KB금융",
      "unit": "원",
      "value": 144700,
      "change": 1200,
      "changePct": 0.84,
      "open": 143800,
      "high": 145100,
      "low": 141700,
      "decimals": 0,
      "asOf": "2026-12-29 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "collectedAt": "2026-12-30T00:25:44+09:00",
      "note": "",
      "marketCap": "51조 3,233억원"
    }
  ],
  "news": [
    {
      "title": "[증시마감] 코스피, 개인 매수세에 5,200선 탈환…코스닥 3.27% 급등",
      "press": "https://www.ppss.kr/",
      "url": "https://news.google.com/rss/articles/CBMiZEFVX3lxTE9UZUxGZU9sSGEtVWNzZUpnb0NFQ3FHcUxjYVZkdzgzZElfSFNVZHdTYlZsMGw4bUdVQWNpMmh6SXpmUFZRWHprMEtCOUJRNUVQNlhGZTdOd2NiQTQyOU9iVEh1ZzQ?oc=5",
      "publishedAt": "2026-12-29",
      "collectedAt": "2026-12-30T00:21:40+09:00"
    },
    {
      "title": "[마감시황] 코스피 1.93% 오른 5238.44 마감···배당락일 개인 5245억 순매수",
      "press": "위클리오늘",
      "url": "https://news.google.com/rss/articles/CBMib0FVX3lxTE9NWUNZdUdJX3lKNzJUQ0VGUkpWUUZNTG13QjJKd3Z4akRXNUVDcFVNSTNCb1YzYUJqUHJ2VGNfeUFaam1wVGtnQngxVFpDeFJvSEhVSU1RMnVZOGM5WmRNOGRCeE9QM1Y3YVFVYUtlMA?oc=5",
      "publishedAt": "2026-12-29",
      "collectedAt": "2026-12-30T00:21:40+09:00"
    },
    {
      "title": "코스피 1.93% 반등해 5,238선 회복…원·달러 환율 5.5원 내린 1,330.3원 마감",
      "press": "AI경기방송",
      "url": "https://news.google.com/rss/articles/CBMiUkFVX3lxTE5hbUo5cHVGaTdCVEt2N3ZJVzk2RU9nZm5rTlhLZ0pZcjRLQjlyTHJtNUtrTXFIYmVNaFZXSHFwWnNkTEc4X21mR0E2TXFib0hzZ3c?oc=5",
      "publishedAt": "2026-12-29",
      "collectedAt": "2026-12-30T00:21:40+09:00"
    },
    {
      "title": "[마감시황] 코스피, 급락 하루 만에 1.93% 반등···배당락일에도 5238선 회복",
      "press": "폴리뉴스 Polinews",
      "url": "https://news.google.com/rss/articles/CBMibkFVX3lxTE1kV3RGV3ZqY0J2c3dqaURXT2FwSHctZnBTcUpITWtiSjk1UGdKMFc2WmFfMW04R2VnWnJrVlVId2kwYlRfX3ZJSjEwTU5DdWVSRFUzb1hOVUlwVXB2OEx2Q1JFQ0lHc3lUdG5YZGhn?oc=5",
      "publishedAt": "2026-12-29",
      "collectedAt": "2026-12-30T00:21:40+09:00"
    },
    {
      "title": "[외환-마감] 쿠바 이기는 네고…장중 1,330원선 하회",
      "press": "연합인포맥스",
      "url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE1kTV9pVzRxNDBWYXhwUlFaVHhweEF0bllaWVJhNHI5RHBXRjRFZDRBdG51WnNpQlJpUDU3RW1ycmdZblNQT3ZSS3g0M3JmRU1QSW9QVlQxb0dldTNVQmMwVE5SQ20wWjEwTmRVLWctSEvSAXRBVV95cUxORXpGRkY5S2hhTHh0LVpZQjBrMGhGV3BFYVJiTWpyS2xUX0c4aVE5aVBPU0R0Q0NaZzRSaVFfZ29vZXFQUVhtOThrNWRuTXd6YWszelNYWm1qYXp2dTAwTWF4bGpxOHZ0Y3Q2eWpMQjQzLUQzSA?oc=5",
      "publishedAt": "2026-12-29",
      "collectedAt": "2026-12-30T00:21:40+09:00"
    },
    {
      "title": "코스피 5200선 회복⋯코스닥 3%대 급등",
      "press": "일요시사",
      "url": "https://news.google.com/rss/articles/CBMiZEFVX3lxTE1LV2s1cGotYnhNajdSazFZRjVCSG9EVU43ZXZrVTc4N2dXaEM3bUIyU2NSSFFzbzJUUkVQQ1VLQWdlcEg4SF9uOHJuaEE5YVBTYlpBWWNfMExiQ0N3RGRBV2c0bHU?oc=5",
      "publishedAt": "2026-12-29",
      "collectedAt": "2026-12-30T00:21:40+09:00"
    },
    {
      "title": "[마감시황]코스피, 하루 만에 5,200선 회복…1.93% 오른 5,238.44",
      "press": "남도일보",
      "url": "https://news.google.com/rss/articles/CBMibEFVX3lxTE54Z1d3TVc1aTd4VDNqY0ZrTGsxV1AxYlgtVERIVThIckZtX0NXU1N2a0Y2M29PWDU3cE1fZUo5SlZUWVBOMkw4R19ZYUlxWlpDcWRMc3NrZzVFb0lwUDMwSG9oSHJ5ZkZ5alJvSNIBcEFVX3lxTE9oSTdSZWw2clRXU0lUbzNqRkNGUERLRUV5THg2RWZjeEdCQWs2bFNZOUk2VmlKVzdIOWFTZHpvUWdxb3ZNNU9MSGg0cXJDNHg3cTNxRGM1X1o1Q0FRbUpBU19uNXFMZTI1bVVBa2ZQcVY?oc=5",
      "publishedAt": "2026-12-29",
      "collectedAt": "2026-12-30T00:21:40+09:00"
    },
    {
      "title": "[마감시황] 배당락에도 코스피 1.93% 반등…개인 순매수",
      "press": "자본시장뉴스",
      "url": "https://news.google.com/rss/articles/CBMiaEFVX3lxTFBHb3JpM3RoVzZ5eXZSUzBKamc5eS1GcDIwLTRUM095YWF6azExak5XSXQzbmFGZ01NT2otSE5DOEltVnpQMzM1bXY4V1g3N1ZSdHhDRkQ3NW5YZVhJb3Z4dVJVcFpoT0lR?oc=5",
      "publishedAt": "2026-12-29",
      "collectedAt": "2026-12-30T00:21:40+09:00"
    },
    {
      "title": "[마감시황] 코스피, 개인 매수세에 1.93% 상승...5200선 회복",
      "press": "한양경제",
      "url": "https://news.google.com/rss/articles/CBMickFVX3lxTE02UV9uRGZKckQ1Z3c1TTBPM1hlbUJrN2l0VHlMSmdLZkF1bksxMlNqZ2hxYXNNUXhYbEZVS3RXS2hyYW5wQ2QtQ2d5WEFJaHB0Ui16dlNrMEpuOG51MjE0QkdPUWVGaTVOSW8zNU1MQWhZQQ?oc=5",
      "publishedAt": "2026-12-29",
      "collectedAt": "2026-12-30T00:21:40+09:00"
    },
    {
      "title": "외인 '사자' 돌아섰는데...2조원 던진 개미, 코스피 2%대 하락 마감",
      "press": "머니투데이",
      "url": "https://news.google.com/rss/articles/CBMiaEFVX3lxTFBLS2hQaHN3ODFhaGVkb2pKeWZ2a1lmZ19OSEV2THUwWnIwTkJzTHRIbk9Bcm1mVzFRVU51akdRdE51aFl2dmxuUWZ2UFg5T3haejZTMmZuM2EwV3hvc0FtVldpQXBxMldS0gFuQVVfeXFMUGNOYU9BSnpxckdBVmZQRlVmTmx3My1veHM1REhMTl9pM0twendSWDBERDZHdHA1Q0w3MHktcC1qVENVREJvN3ZHMHVMTXZmY0h2VDJEYndQZ3ZQOG0wUi0xQW11SjJWUEFhNE9XRFE?oc=5",
      "publishedAt": "2026-12-29",
      "collectedAt": "2026-12-30T00:21:40+09:00"
    },
    {
      "title": "[외환+] 확전 우려 완화에 '안도'···원·달러 환율 1320원대 진입",
      "press": "서울파이낸스",
      "url": "https://news.google.com/rss/articles/CBMiakFVX3lxTFBkdlVhTlFBUjFlSm5wQy0wSDFQdGxpellIbThYWHBwWDdybkdqQ2RrRkRDbFQ3TXlPZl8xOURNcWZXUFhFZ081eHVtNkNkMXhZZmdqYzR2MzdKTEQtYVNjeHQzRm1PWk5PWmc?oc=5",
      "publishedAt": "2026-12-29",
      "collectedAt": "2026-12-30T00:21:40+09:00"
    },
    {
      "title": "쿠바 공습도 배당락도 이겨낸 코스피…폐장 하루 앞두고 5238.44 마감",
      "press": "https://www.theconnectmoney.com/",
      "url": "https://news.google.com/rss/articles/CBMiYEFVX3lxTE9VY2ttR2FuQ2xnejhoU0pBZnI2TC02cWItaDJ0a21LOVltdVVETnJ4dnVHcUZubGkwSFBoQlZtWXluUDdVN3RDcEJHN1hlY2pGNFNZOVBOX0JHZG9QTk1PLQ?oc=5",
      "publishedAt": "2026-12-29",
      "collectedAt": "2026-12-30T00:21:40+09:00"
    },
    {
      "title": "MARKETS LIVE: Wall Street futures edge lower amid Cuba tensions and China chip curbs",
      "press": "Yahoo Finance UK",
      "url": "https://news.google.com/rss/articles/CBMihgFBVV95cUxNbW4xem9FZUJuT0ZWSkdub09oQUNjc280bkRZa2g0UXN2MVZ0RGVCV3FkdkV5Y2ozd1VwSGdaU0NjSjc3OFpxMW5wNUY1bXZ5N3VWZTdHR2FxWDdiNFVaXzk3WG5aYjJ0NU10WTdZWkNxOU1PSG9HcjRiaUc2ZFVfNzA0TFZyQQ?oc=5",
      "publishedAt": "2026-12-29",
      "collectedAt": "2026-12-30T00:21:40+09:00"
    },
    {
      "title": "Wall Street ends lower as Cuba attack dampens risk appetite",
      "press": "Reuters",
      "url": "https://news.google.com/rss/articles/CBMitwFBVV95cUxNSnB6SzNjajdYZS1iR2hxaEt6bktJenVidkRrQ3BKVU5xeTJROWJNTlVkMnhPdnFlYjNrSlBFaFpORE1sMEU4ZTdtMzRIY2pxZ3RuU2FVSTktQ0pYa1FrREZ6XzNGclFUS01nd3RXbkhEbS1QZ2c0SFlTN1VxQnhUYXdNRF82WV9ZMndwR01rYnN4RzJSQ2pzVXZMMnQzdUZIcDhxazluTUhkUzJKcEQ2Qzg1clp6Y00?oc=5",
      "publishedAt": "2026-12-29",
      "collectedAt": "2026-12-30T00:21:40+09:00"
    },
    {
      "title": "U.S. Market Close | Wall Street Closes Lower, Dollar Strengthens as Commodities Fall",
      "press": "TradingView",
      "url": "https://news.google.com/rss/articles/CBMi2wFBVV95cUxOX3NqS2JPZUQ2SGxPc2VzWWE4YmYwRWhVOG5aRkV0ZjRDSlVrWmtRMU9UWFdnMjNBRzE1Q3hUUnNzVjI0UlpHNDZReHRvUlJIUDRxTFVYRjYyLTdsR1NzbldpS204UXgzYVA4TDg5RW9RNXMwekhUcWtVOHFYeEVDZGZjRmF2R2g4amFJWkhJaXgzNS1UNGpqTWdMamFxb2NlbXVNWDdUSEJnMVRSWWRKT2hyQzNHeTZIQ3lsODFtYzV2c3R3em9qaGVzbkhSS085allGTGkxOXRTd1E?oc=5",
      "publishedAt": "2026-12-29",
      "collectedAt": "2026-12-30T00:21:40+09:00"
    }
  ]
};
