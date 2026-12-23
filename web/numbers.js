// 시황 현황판 숫자 파일 (GitHub Actions가 5분마다 자동 생성)
// - 시세: CNBC 시세 데이터(지연 시세일 수 있음), 뉴스: Google 뉴스 RSS
// - 가져오지 못한 지표는 이전 값을 그대로 두며, 그 값의 asOf·collectedAt이 함께 남는다.
window.MARKET_DATA = {
  "generatedAt": "2026-12-23T10:55:50+09:00",
  "metrics": [
    {
      "id": "kospi",
      "group": "주식",
      "name": "코스피",
      "unit": "pt",
      "value": 5218.81,
      "change": 45.4,
      "changePct": 0.88,
      "open": 5200.64,
      "high": 5312.77,
      "low": 5198.95,
      "asOf": "2026-12-23 10:35 장중 (한국 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "collectedAt": "2026-12-23T10:55:50+09:00",
      "note": ""
    },
    {
      "id": "kosdaq",
      "group": "주식",
      "name": "코스닥",
      "unit": "pt",
      "value": 738.29,
      "change": -5.98,
      "changePct": -0.8,
      "open": 745.65,
      "high": 747.13,
      "low": 738.29,
      "asOf": "2026-12-23 10:35 장중 (한국 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "collectedAt": "2026-12-23T10:55:50+09:00",
      "note": ""
    },
    {
      "id": "sp500",
      "group": "주식",
      "name": "S&P 500",
      "unit": "pt",
      "value": 7318.07,
      "change": -31.09,
      "changePct": -0.42,
      "open": 7313.68,
      "high": 7322.54,
      "low": 7277.36,
      "asOf": "2026-12-22 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "collectedAt": "2026-12-23T10:55:50+09:00",
      "note": ""
    },
    {
      "id": "nasdaq",
      "group": "주식",
      "name": "나스닥 종합",
      "unit": "pt",
      "value": 24745.98,
      "change": -271.3,
      "changePct": -1.08,
      "open": 24737.41,
      "high": 24793.6,
      "low": 24559.45,
      "asOf": "2026-12-22 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "collectedAt": "2026-12-23T10:55:50+09:00",
      "note": ""
    },
    {
      "id": "dow",
      "group": "주식",
      "name": "다우 존스",
      "unit": "pt",
      "value": 49781.23,
      "change": -18.6,
      "changePct": -0.04,
      "open": 49787.29,
      "high": 49907.04,
      "low": 49585.4,
      "asOf": "2026-12-22 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "collectedAt": "2026-12-23T10:55:50+09:00",
      "note": ""
    },
    {
      "id": "ndx",
      "group": "주식",
      "name": "나스닥 100",
      "unit": "pt",
      "value": 27528.26,
      "change": -369.66,
      "changePct": -1.33,
      "open": 27504.84,
      "high": 27551.22,
      "low": 27290.38,
      "asOf": "2026-12-22 종가 (뉴욕 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "collectedAt": "2026-12-23T10:55:50+09:00",
      "note": ""
    },
    {
      "id": "usdkrw",
      "group": "환율",
      "name": "원/달러 (USD)",
      "unit": "원",
      "value": 1337.3,
      "change": 0.27,
      "changePct": 0.02,
      "open": 1337,
      "high": 1340.3,
      "low": 1334.65,
      "asOf": "2026-12-22 20:55 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "collectedAt": "2026-12-23T10:55:50+09:00",
      "note": ""
    },
    {
      "id": "jpykrw",
      "group": "환율",
      "name": "원/엔 (100엔)",
      "unit": "원",
      "value": 826.97,
      "change": 0.13,
      "changePct": 0.02,
      "open": 826.96,
      "high": 829.42,
      "low": 825.9,
      "asOf": "2026-12-22 20:55 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "collectedAt": "2026-12-23T10:55:50+09:00",
      "note": ""
    },
    {
      "id": "eurkrw",
      "group": "환율",
      "name": "원/유로 (EUR)",
      "unit": "원",
      "value": 1430.11,
      "change": -0.31,
      "changePct": -0.02,
      "open": 1430.15,
      "high": 1434.79,
      "low": 1427.94,
      "asOf": "2026-12-22 20:55 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "collectedAt": "2026-12-23T10:55:50+09:00",
      "note": ""
    },
    {
      "id": "us10y",
      "group": "채권금리",
      "name": "미국 국채 10년",
      "unit": "%",
      "value": 5.028,
      "change": 0.017,
      "changePct": "확인 필요",
      "open": 5.02,
      "high": 5.032,
      "low": 5.02,
      "asOf": "2026-12-22 20:55 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "collectedAt": "2026-12-23T10:55:50+09:00",
      "note": "금리는 등락률 미사용"
    },
    {
      "id": "kr3y",
      "group": "채권금리",
      "name": "한국 국고채 3년",
      "unit": "%",
      "value": 3.482,
      "change": 0.007,
      "changePct": "확인 필요",
      "open": 3.477,
      "high": 3.487,
      "low": 3.469,
      "asOf": "2026-12-23 10:53 시세 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "collectedAt": "2026-12-23T10:55:50+09:00",
      "note": "금리는 등락률 미사용"
    },
    {
      "id": "krcorp3y",
      "group": "채권금리",
      "name": "한국 회사채 3년 (AA-)",
      "unit": "%",
      "value": 4.162,
      "change": -0.05,
      "changePct": "확인 필요",
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-22 일별 금리 (한국은행)",
      "source": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "ohlcSource": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "collectedAt": "2026-12-23T10:55:50+09:00",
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
      "collectedAt": "2026-12-23T10:55:50+09:00",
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
      "collectedAt": "2026-12-23T10:55:50+09:00",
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
      "value": 3611.1,
      "change": 3.8,
      "changePct": 0.11,
      "open": 3616.1,
      "high": 3624.5,
      "low": 3607.9,
      "asOf": "2026-12-22 20:45 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "collectedAt": "2026-12-23T10:55:50+09:00",
      "note": ""
    },
    {
      "id": "silver",
      "group": "원자재",
      "name": "은",
      "unit": "달러/oz",
      "value": 41.58,
      "change": 0.23,
      "changePct": 0.57,
      "open": 41.77,
      "high": 41.92,
      "low": 41.49,
      "asOf": "2026-12-22 20:45 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "collectedAt": "2026-12-23T10:55:50+09:00",
      "note": ""
    },
    {
      "id": "wti",
      "group": "원자재",
      "name": "WTI 유가",
      "unit": "달러/배럴",
      "value": 84.26,
      "change": -0.08,
      "changePct": -0.09,
      "open": 84.38,
      "high": 84.49,
      "low": 84.11,
      "asOf": "2026-12-22 20:45 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "collectedAt": "2026-12-23T10:55:50+09:00",
      "note": ""
    },
    {
      "id": "btc",
      "group": "암호화폐",
      "name": "비트코인",
      "unit": "달러",
      "value": 47132.12,
      "change": 2485.62,
      "changePct": 5.57,
      "open": 44658,
      "high": 49477,
      "low": 44610,
      "asOf": "2026-12-22 20:55 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "collectedAt": "2026-12-23T10:55:50+09:00",
      "note": ""
    },
    {
      "id": "eth",
      "group": "암호화폐",
      "name": "이더리움",
      "unit": "달러",
      "value": 1518.63,
      "change": 49.15,
      "changePct": 3.34,
      "open": 1469.51,
      "high": 1582.28,
      "low": 1446.83,
      "asOf": "2026-12-22 20:55 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "collectedAt": "2026-12-23T10:55:50+09:00",
      "note": ""
    },
    {
      "id": "bnb",
      "group": "암호화폐",
      "name": "BNB",
      "unit": "달러",
      "value": 453.2,
      "change": 11.7,
      "changePct": 2.65,
      "open": 441.5,
      "high": 472.3,
      "low": 436.2,
      "asOf": "2026-12-23 10:55 시세 (한국 시간, 24시간 기준)",
      "source": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "ohlcSource": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "collectedAt": "2026-12-23T10:55:50+09:00",
      "note": "USDT 기준 시세"
    },
    {
      "id": "us-aapl",
      "group": "미국 시총 TOP 10",
      "name": "1. 애플 · AAPL",
      "unit": "달러",
      "value": 341.54,
      "change": -0.47,
      "changePct": -0.14,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-22 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "collectedAt": "2026-12-23T10:55:50+09:00",
      "note": "",
      "marketCap": "4.96조 달러"
    },
    {
      "id": "us-googl",
      "group": "미국 시총 TOP 10",
      "name": "2. 알파벳 · GOOGL",
      "unit": "달러",
      "value": 289.92,
      "change": -0.24,
      "changePct": -0.08,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-22 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "collectedAt": "2026-12-23T10:55:50+09:00",
      "note": "",
      "marketCap": "3.48조 달러"
    },
    {
      "id": "us-msft",
      "group": "미국 시총 TOP 10",
      "name": "3. 마이크로소프트 · MSFT",
      "unit": "달러",
      "value": 458.91,
      "change": 0.15,
      "changePct": 0.03,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-22 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "collectedAt": "2026-12-23T10:55:50+09:00",
      "note": "",
      "marketCap": "3.41조 달러"
    },
    {
      "id": "us-nvda",
      "group": "미국 시총 TOP 10",
      "name": "4. 엔비디아 · NVDA",
      "unit": "달러",
      "value": 134.93,
      "change": -6.51,
      "changePct": -4.6,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-22 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "collectedAt": "2026-12-23T10:55:50+09:00",
      "note": "",
      "marketCap": "3.24조 달러"
    },
    {
      "id": "us-amzn",
      "group": "미국 시총 TOP 10",
      "name": "5. 아마존 · AMZN",
      "unit": "달러",
      "value": 272.83,
      "change": 3.21,
      "changePct": 1.19,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-22 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "collectedAt": "2026-12-23T10:55:50+09:00",
      "note": "",
      "marketCap": "2.95조 달러"
    },
    {
      "id": "us-meta",
      "group": "미국 시총 TOP 10",
      "name": "6. 메타 · META",
      "unit": "달러",
      "value": 732.04,
      "change": 9.55,
      "changePct": 1.32,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-22 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "collectedAt": "2026-12-23T10:55:50+09:00",
      "note": "",
      "marketCap": "1.90조 달러"
    },
    {
      "id": "us-avgo",
      "group": "미국 시총 TOP 10",
      "name": "7. 브로드컴 · AVGO",
      "unit": "달러",
      "value": 388.94,
      "change": -10.85,
      "changePct": -2.71,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-22 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "collectedAt": "2026-12-23T10:55:50+09:00",
      "note": "",
      "marketCap": "1.86조 달러"
    },
    {
      "id": "us-tsla",
      "group": "미국 시총 TOP 10",
      "name": "8. 테슬라 · TSLA",
      "unit": "달러",
      "value": 392.16,
      "change": 0.62,
      "changePct": 0.16,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-22 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "collectedAt": "2026-12-23T10:55:50+09:00",
      "note": "",
      "marketCap": "1.55조 달러"
    },
    {
      "id": "us-brkb",
      "group": "미국 시총 TOP 10",
      "name": "9. 버크셔 해서웨이 · BRK.B",
      "unit": "달러",
      "value": 584.17,
      "change": 6.43,
      "changePct": 1.11,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-22 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "collectedAt": "2026-12-23T10:55:50+09:00",
      "note": "",
      "marketCap": "1.26조 달러"
    },
    {
      "id": "us-lly",
      "group": "미국 시총 TOP 10",
      "name": "10. 일라이 릴리 · LLY",
      "unit": "달러",
      "value": 1321.72,
      "change": 7.25,
      "changePct": 0.55,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-22 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "collectedAt": "2026-12-23T10:55:50+09:00",
      "note": "",
      "marketCap": "1.24조 달러"
    },
    {
      "id": "kr-005930",
      "group": "한국 시총 TOP 10",
      "name": "1. 삼성전자",
      "unit": "원",
      "value": 180900,
      "change": 2000,
      "changePct": 1.12,
      "open": 179000,
      "high": 185700,
      "low": 178400,
      "decimals": 0,
      "asOf": "2026-12-23 10:55 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "collectedAt": "2026-12-23T10:55:50+09:00",
      "note": "",
      "marketCap": "1,057조 5,918억원"
    },
    {
      "id": "kr-000660",
      "group": "한국 시총 TOP 10",
      "name": "2. SK하이닉스",
      "unit": "원",
      "value": 1186000,
      "change": 4000,
      "changePct": 0.34,
      "open": 1186000,
      "high": 1215000,
      "low": 1174000,
      "decimals": 0,
      "asOf": "2026-12-23 10:55 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "collectedAt": "2026-12-23T10:55:50+09:00",
      "note": "",
      "marketCap": "838조 2,637억원"
    },
    {
      "id": "kr-402340",
      "group": "한국 시총 TOP 10",
      "name": "3. SK스퀘어",
      "unit": "원",
      "value": 694000,
      "change": 3000,
      "changePct": 0.43,
      "open": 691000,
      "high": 710000,
      "low": 687000,
      "decimals": 0,
      "asOf": "2026-12-23 10:55 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "collectedAt": "2026-12-23T10:55:50+09:00",
      "note": "",
      "marketCap": "91조 5,553억원"
    },
    {
      "id": "kr-373220",
      "group": "한국 시총 TOP 10",
      "name": "4. LG에너지솔루션",
      "unit": "원",
      "value": 346000,
      "change": -4500,
      "changePct": -1.28,
      "open": 350500,
      "high": 359000,
      "low": 342500,
      "decimals": 0,
      "asOf": "2026-12-23 10:55 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "collectedAt": "2026-12-23T10:55:50+09:00",
      "note": "",
      "marketCap": "80조 9,640억원"
    },
    {
      "id": "kr-207940",
      "group": "한국 시총 TOP 10",
      "name": "5. 삼성바이오로직스",
      "unit": "원",
      "value": 1431000,
      "change": 26000,
      "changePct": 1.85,
      "open": 1418000,
      "high": 1439000,
      "low": 1406000,
      "decimals": 0,
      "asOf": "2026-12-23 10:55 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "collectedAt": "2026-12-23T10:55:50+09:00",
      "note": "",
      "marketCap": "69조 4,907억원"
    },
    {
      "id": "kr-009150",
      "group": "한국 시총 TOP 10",
      "name": "6. 삼성전기",
      "unit": "원",
      "value": 923000,
      "change": -20000,
      "changePct": -2.12,
      "open": 941000,
      "high": 959000,
      "low": 920000,
      "decimals": 0,
      "asOf": "2026-12-23 10:55 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "collectedAt": "2026-12-23T10:55:50+09:00",
      "note": "",
      "marketCap": "68조 9,423억원"
    },
    {
      "id": "kr-005380",
      "group": "한국 시총 TOP 10",
      "name": "7. 현대차",
      "unit": "원",
      "value": 310000,
      "change": -6000,
      "changePct": -1.9,
      "open": 316000,
      "high": 327000,
      "low": 308500,
      "decimals": 0,
      "asOf": "2026-12-23 10:55 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "collectedAt": "2026-12-23T10:55:50+09:00",
      "note": "",
      "marketCap": "63조 746억원"
    },
    {
      "id": "kr-032830",
      "group": "한국 시총 TOP 10",
      "name": "8. 삼성생명",
      "unit": "원",
      "value": 280500,
      "change": 3500,
      "changePct": 1.26,
      "open": 279500,
      "high": 291000,
      "low": 276000,
      "decimals": 0,
      "asOf": "2026-12-23 10:55 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "collectedAt": "2026-12-23T10:55:50+09:00",
      "note": "",
      "marketCap": "56조 1,000억원"
    },
    {
      "id": "kr-028260",
      "group": "한국 시총 TOP 10",
      "name": "9. 삼성물산",
      "unit": "원",
      "value": 319000,
      "change": 5500,
      "changePct": 1.75,
      "open": 311000,
      "high": 329000,
      "low": 311000,
      "decimals": 0,
      "asOf": "2026-12-23 10:55 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/028260"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/028260"
      },
      "collectedAt": "2026-12-23T10:55:50+09:00",
      "note": "",
      "marketCap": "51조 7,315억원"
    },
    {
      "id": "kr-105560",
      "group": "한국 시총 TOP 10",
      "name": "10. KB금융",
      "unit": "원",
      "value": 143100,
      "change": 3000,
      "changePct": 2.14,
      "open": 140100,
      "high": 144400,
      "low": 140100,
      "decimals": 0,
      "asOf": "2026-12-23 10:55 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "collectedAt": "2026-12-23T10:55:50+09:00",
      "note": "",
      "marketCap": "50조 7,558억원"
    }
  ],
  "news": [
    {
      "title": "[개장시황] 엔비디아 급락 딛고…코스피 5200선 회복",
      "press": "자본시장뉴스",
      "url": "https://news.google.com/rss/articles/CBMiaEFVX3lxTFBtQkZZaW5RTjRmTlZWQW9DMl8tRUVTZU5Vc0l0WDdpb1FEV2JHMW1ibklUblZoSjJlbGpyRlk4NVVpbGJ6UktvTi1Tc3ZBVGtfSDZ5R0VGX2ZnUkpnajdVNUlIMjk4cFNj?oc=5",
      "publishedAt": "2026-12-23",
      "collectedAt": "2026-12-23T10:55:50+09:00"
    },
    {
      "title": "[오늘의 원화] 달러-원 1,337.1원 출발…전 거래일 마감보다 2.2원 낮게",
      "press": "토큰포스트",
      "url": "https://news.google.com/rss/articles/CBMiWEFVX3lxTE1ES2ctSnlJTmt3N1ZJcWJKMDZVR3E1UW04d0l5eGJSakNtQXh3QU1RNHZSWWlWSUplXzBRdExnUkNzVGllTEd4OW5BUF91T0xFTVNwaVFweWLSAV5BVV95cUxOUGxIVUM4YlY5cFg1UkhWSlhoOGlnam5TQ2NLZVk2QTBRR3VhcUFxZ0N3cTdDREh2eVNxeTVMMXp2cVVaUTJPMEw5NGFqWVVneXBIYl9xT2UyeXJkQkZR?oc=5",
      "publishedAt": "2026-12-23",
      "collectedAt": "2026-12-23T10:55:50+09:00"
    },
    {
      "title": "미 반도체 수출규제에 뉴욕증시 하락…나흘 상승세 마감",
      "press": "전남일보|진일보",
      "url": "https://news.google.com/rss/articles/CBMib0FVX3lxTFBCS1ZrSk5obU1fcEI5Znd4ZE53MzFNVFM4cDRiU1U0TWY0ejE4VWxjcS01TlVlSXdNUUE5QlQ2STN5N3YzVmFwZ0xQTURwenBVU0pieEw2THNHUjdQNzFaV2pJMlBrd2ZhbjZPdnhIbw?oc=5",
      "publishedAt": "2026-12-23",
      "collectedAt": "2026-12-23T10:55:50+09:00"
    },
    {
      "title": "뉴욕증시, 반도체 수출통제ㆍ엔비디아 신용등급 강등에 하락 [글로벌마켓 모닝 브리핑]",
      "press": "이투데이",
      "url": "https://news.google.com/rss/articles/CBMiVEFVX3lxTFBnaEFGdUx0VXFQOEpGUm00cUtTbUVNN1hHcElWRUJsVmQtSk95cXR5TE5kQTViTWRxRGNuTXBRUFJnaWpuSTFGS2g0cWt0ZU8ybmwzYQ?oc=5",
      "publishedAt": "2026-12-23",
      "collectedAt": "2026-12-23T10:55:50+09:00"
    },
    {
      "title": "뉴욕증시, 나흘 랠리 마감‥美 반도체 수출규제에 나스닥 1.1%↓",
      "press": "MBC 뉴스",
      "url": "https://news.google.com/rss/articles/CBMie0FVX3lxTE9yMWZ6Y2hwR3hNNWw3ZnVCUGYxVkFSNnNXbHJwdFBrcVM4dE9laEoyM1dSR0FkT0hDSl9qOFVlRmhJd3UtTnZZSkVHOGNpWTRuTEQwcDllSE5oSWxFMlRXVk9WZHRHNVhaeTNqV1podmRSY2ZIZnRQbFkzONIBe0FVX3lxTE12cDNidjlRelJRMzRCZGNLZ0lwaFlhcTFEQndrUEd2Z0o4SnRYUXBSUmo2eGFZeEZpSEI4VHI5ZmZhUnB5OURfNmlmbE5ReFFyRDU2MjVzZ0FKaEM1LUp4M29INVFfTk5RSFZxY3VXckVLTWlfeTNEeElsRQ?oc=5",
      "publishedAt": "2026-12-23",
      "collectedAt": "2026-12-23T10:55:50+09:00"
    },
    {
      "title": "뉴욕증시, 반도체 급락에 나흘 상승 마감…나스닥 1.08% 하락",
      "press": "국제뉴스",
      "url": "https://news.google.com/rss/articles/CBMibkFVX3lxTE1mbnExaDBXaFU1R1FPSnNxbHdDTklkOEw1MWNqUUVCdnllWGZ5T3YxMURSaVdvSlNSR2lWRXpVWWFMWGt2aEVhbjUwNW14SUdCY3JFYU9sd3FHc1RVWng1Y1ZSRjJEeDhSam9MSUJn?oc=5",
      "publishedAt": "2026-12-23",
      "collectedAt": "2026-12-23T10:55:50+09:00"
    },
    {
      "title": "[오늘의 글로벌마켓] 뉴욕증시, 반도체주 중심 하락세...나스닥 1.1%↓",
      "press": "오피니언뉴스",
      "url": "https://news.google.com/rss/articles/CBMicEFVX3lxTFA2UHRiUFk3YVhHNEp2cklKYzl6ZE1wUXZvS0lJaGpYbUdodFhZc1hiN1dVbktWZWNXc3hyZnpxdjdRZFFIVmtpZzNJMEZjaHE3WFJjTXI4QlNuQzBkVXFrTzVVOTFHSUx6Smg0cEVJSFI?oc=5",
      "publishedAt": "2026-12-23",
      "collectedAt": "2026-12-23T10:55:50+09:00"
    },
    {
      "title": "[뉴욕증시 마감] 美 대중 반도체 규제에 일제히 하락…나스닥 1.08%↓",
      "press": "아주경제",
      "url": "https://news.google.com/rss/articles/CBMiWkFVX3lxTE1hc19UVU80d0I5TWRwV0dQMzFSNFR3Q0ZYcWNvNmF5T0JiU2dCTzN5ZWlWVW51QS1Jb19iSi1PcTJUSVR5ZEpwMzF5Sk9QalRsWUIxeWJyWnk3Zw?oc=5",
      "publishedAt": "2026-12-23",
      "collectedAt": "2026-12-23T10:55:50+09:00"
    },
    {
      "title": "뉴욕증시, 美 반도체 수출 규제에 일제히 하락 마감",
      "press": "Chosunbiz",
      "url": "https://news.google.com/rss/articles/CBMingFBVV95cUxOUTBoaFRJQmM5YVZYaWVWeC1iU3RLRzg0MTNCSlhfMU9hUkFUYW1PbElwM1c3T09kVGpFSDNPYjh3bkJjbXNoN05DYkt0SjhCeTJQQWV2SmJ1SjdtWWFSb2NNQWpGeUFOYmR4WmFTTEczRS1vZXpKek8yWDZnNmIwMktRM3g3Y3BBNVNjOE1YLXMyM0pFWjFDMGhRTEttZ9IBsgFBVV95cUxNYUhNNkRJZF9jQklHcUtnS1BpUHlnUGtZS3FuUTN2aXR5dndDV1dZN2NMQzl1OGxNRjVzMHhQV0w0bDkyVDNoQzlHWVVVRmZtbFdheGN3Ym5NYklMbGJGcW5sMjUzb01XS0VEeHBYcFRZRFZCQWdNUmNiUzB0bEZ4MUFWRmx5ZFFETkxDV0dvUm94bkpyQUhWdWZsaFcyM0JpajAyaUFvblRseFkxZlFmclBn?oc=5",
      "publishedAt": "2026-12-23",
      "collectedAt": "2026-12-23T10:55:50+09:00"
    },
    {
      "title": "뉴욕증시, 반도체통제법·엔비디아 강등에 하락…나스닥 1.1%↓(종합)",
      "press": "연합뉴스",
      "url": "https://news.google.com/rss/articles/CBMiW0FVX3lxTFBoZ2pwVTh5MHVVZGF1dVJpWUtWd09XcFYxV1Z0WkVLN0J6cExqdkJzVW1ra1VQSFV3YTVtdkxuOTVGZjhVc0dFSXAzZlNEUkRqSVp3TDlIWVlUa2vSAWBBVV95cUxQMGdvY09IVkFKdkhMMlZQTlktNFpyVHc3M0ZVbTY2alB6YXpwc1d5aDNIcWFaRkRZQUJNaTRBMFVMa2tCNHBwbHhuRHhONldKUzVzR0x3cXl1TVJweHJKcl8?oc=5",
      "publishedAt": "2026-12-23",
      "collectedAt": "2026-12-23T10:55:50+09:00"
    },
    {
      "title": "서학개미 '절세 매도' 29일 마감…주가 그대로여도 환율 탓에 원화로는 손실",
      "press": "조세일보",
      "url": "https://news.google.com/rss/articles/CBMiX0FVX3lxTE9NVUw1WHhKOHlhb2hlRWN3X2Z3NmZzWDBYWG1NbVpzTW8tdmNSZEl0REdnX015cVpmZXZNOU9LVHRqckZJaVg2QmhIZ1NSRkZrdVVOTXQ0ZzMyejc1cjFj?oc=5",
      "publishedAt": "2026-12-23",
      "collectedAt": "2026-12-23T10:55:50+09:00"
    },
    {
      "title": "코스피 2.21% 내린 5173.41 마감…美 수출통제법에 '삼전닉스' 급락, 외국인 13거래일 연속 '팔자'",
      "press": "ISSUE ON (이슈온)",
      "url": "https://news.google.com/rss/articles/CBMia0FVX3lxTFB3NDJYS2E4dzhiek9YWlp2MDZGUms3cGZUY0hCa2wwbmEtN3pKeklCMjgzak9PSDYtZVBMU1NNV0ZIb0w2RGVSTG10SG5abW1yWDhMcGo0dTQ2amNoX3owQWZzalZqQ1F3X0lV?oc=5",
      "publishedAt": "2026-12-23",
      "collectedAt": "2026-12-23T10:55:50+09:00"
    },
    {
      "title": "KLA Stock Is 51% Below Its June 30 Close. Time to Buy Before Trump Decides on the Chip Bill?",
      "press": "24/7 Wall St.",
      "url": "https://news.google.com/rss/articles/CBMizgFBVV95cUxNVW9ESnQ1bFlmUHJSTFM3WGxfbkViSnMyc1N4ZklIY1l0OElZRzZ2eW4zUW8zNnZySVV1aVV6VEhOQWt6cXhmTHc1YTFoeDV4WHdnSFQzbUU0ZDIyWTBBTnRzbzJQV2hnSlduTXFxZXQ4QTJLZzdfa2czT0QySUdzRVVGdWlxSmtFcTJCbWZBZVFmamVJYnpfWkVpUVNQUTc4MVVWUUZ3MHl1Q3dURlFOWGQ5czc3SmtmV2piSkl5TW1vSHliUkdpQURJRUNRdw?oc=5",
      "publishedAt": "2026-12-23",
      "collectedAt": "2026-12-23T10:55:50+09:00"
    },
    {
      "title": "The Best Stock in the S&P 500 This Year Is Up 733%, and It Isn’t an AI Stock",
      "press": "24/7 Wall St.",
      "url": "https://news.google.com/rss/articles/CBMitwFBVV95cUxNNE9wbzlCdHlNclVRYU5EeWpzMGZYellUNXJZTzlzY0NjZzNmajNKZ1VCX2hqTHhhcDNZZml6bVVrcnlRUUNQS1AzOU5aOHkwUWl3XzM2MWlaVFhxNTRMem81ZzJMdDgzQndCaEtxQ1E4VENSRGt1UFE4Q25RS3htOUVqbjNMajRtU281cHpoU2F0OWowVGFVb3dQSlNKTk5BdFpOTnFMSEgzZVRjRW9Xa3VZSGxHMm8?oc=5",
      "publishedAt": "2026-12-23",
      "collectedAt": "2026-12-23T10:55:50+09:00"
    },
    {
      "title": "1 New Under-the-Radar Humanoid Robot Stock Just Blew Past Wall Street’s Price Targets",
      "press": "24/7 Wall St.",
      "url": "https://news.google.com/rss/articles/CBMixwFBVV95cUxQSTlHVjJ5S0xYc2gwdzRwb2VnRlhVODF1cUlzMmRpbGpnMDJqZFNrSmFKRk1tRHRNcEtXbVVtVGM3NGpQdllrQl9fMHBHSTlpZ1VpTFE4THRpam1JYm1LNldvb3pudHoyWjhORGpTUEQwRW8tVUdNd3h0d19SaTIxdVNPck16SjVWcEQ3a2E2bHpsZ0hlOF85RHFfQmZyQkNReHRxUTR5WTdVcnpNMFV2UUhwc1BKMEoxLWFWTVd2R0xOTWZ0ZnFJ?oc=5",
      "publishedAt": "2026-12-23",
      "collectedAt": "2026-12-23T10:55:50+09:00"
    }
  ]
};
