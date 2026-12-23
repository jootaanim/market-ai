// 시황 현황판 숫자 파일 (GitHub Actions가 5분마다 자동 생성)
// - 시세: CNBC 시세 데이터(지연 시세일 수 있음), 뉴스: Google 뉴스 RSS
// - 가져오지 못한 지표는 이전 값을 그대로 두며, 그 값의 asOf·collectedAt이 함께 남는다.
window.MARKET_DATA = {
  "generatedAt": "2026-12-23T16:12:25+09:00",
  "metrics": [
    {
      "id": "kospi",
      "group": "주식",
      "name": "코스피",
      "unit": "pt",
      "value": 5223.44,
      "change": 50.03,
      "changePct": 0.97,
      "open": 5200.64,
      "high": 5312.77,
      "low": 5177.49,
      "asOf": "2026-12-23 종가 (한국 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "collectedAt": "2026-12-23T16:12:25+09:00",
      "note": ""
    },
    {
      "id": "kosdaq",
      "group": "주식",
      "name": "코스닥",
      "unit": "pt",
      "value": 740.53,
      "change": -3.74,
      "changePct": -0.5,
      "open": 745.65,
      "high": 747.13,
      "low": 732.85,
      "asOf": "2026-12-23 종가 (한국 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "collectedAt": "2026-12-23T16:12:25+09:00",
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
      "asOf": "2026-12-22 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "collectedAt": "2026-12-23T16:12:25+09:00",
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
      "asOf": "2026-12-22 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "collectedAt": "2026-12-23T16:12:25+09:00",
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
      "asOf": "2026-12-22 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "collectedAt": "2026-12-23T16:12:25+09:00",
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
      "asOf": "2026-12-22 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "collectedAt": "2026-12-23T16:12:25+09:00",
      "note": ""
    },
    {
      "id": "usdkrw",
      "group": "환율",
      "name": "원/달러 (USD)",
      "unit": "원",
      "value": 1339.88,
      "change": 2.85,
      "changePct": 0.21,
      "open": 1337,
      "high": 1340.3,
      "low": 1334.65,
      "asOf": "2026-12-23 02:12 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "collectedAt": "2026-12-23T16:12:25+09:00",
      "note": ""
    },
    {
      "id": "jpykrw",
      "group": "환율",
      "name": "원/엔 (100엔)",
      "unit": "원",
      "value": 828.88,
      "change": 2.04,
      "changePct": 0.25,
      "open": 826.96,
      "high": 829.42,
      "low": 825.9,
      "asOf": "2026-12-23 02:12 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "collectedAt": "2026-12-23T16:12:25+09:00",
      "note": ""
    },
    {
      "id": "eurkrw",
      "group": "환율",
      "name": "원/유로 (EUR)",
      "unit": "원",
      "value": 1431.26,
      "change": 0.84,
      "changePct": 0.06,
      "open": 1430.15,
      "high": 1434.79,
      "low": 1427.94,
      "asOf": "2026-12-23 02:12 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "collectedAt": "2026-12-23T16:12:25+09:00",
      "note": ""
    },
    {
      "id": "us10y",
      "group": "채권금리",
      "name": "미국 국채 10년",
      "unit": "%",
      "value": 5.016,
      "change": 0.005,
      "changePct": "확인 필요",
      "open": 5.02,
      "high": 5.032,
      "low": 5.009,
      "asOf": "2026-12-23 02:11 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "collectedAt": "2026-12-23T16:12:25+09:00",
      "note": "금리는 등락률 미사용"
    },
    {
      "id": "kr3y",
      "group": "채권금리",
      "name": "한국 국고채 3년",
      "unit": "%",
      "value": 3.471,
      "change": -0.004,
      "changePct": "확인 필요",
      "open": 3.477,
      "high": 3.487,
      "low": 3.462,
      "asOf": "2026-12-23 15:49 시세 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "collectedAt": "2026-12-23T16:12:25+09:00",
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
      "collectedAt": "2026-12-23T16:12:25+09:00",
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
      "asOf": "2026-12-21 일별 금리 (한국은행)",
      "source": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "ohlcSource": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "collectedAt": "2026-12-23T16:12:25+09:00",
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
      "collectedAt": "2026-12-23T16:12:25+09:00",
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
      "value": 3611.8,
      "change": 4.5,
      "changePct": 0.12,
      "open": 3616.1,
      "high": 3626.8,
      "low": 3596.5,
      "asOf": "2026-12-23 02:02 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "collectedAt": "2026-12-23T16:12:25+09:00",
      "note": ""
    },
    {
      "id": "silver",
      "group": "원자재",
      "name": "은",
      "unit": "달러/oz",
      "value": 41.33,
      "change": -0.02,
      "changePct": -0.05,
      "open": 41.77,
      "high": 41.97,
      "low": 40.98,
      "asOf": "2026-12-23 02:02 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "collectedAt": "2026-12-23T16:12:25+09:00",
      "note": ""
    },
    {
      "id": "wti",
      "group": "원자재",
      "name": "WTI 유가",
      "unit": "달러/배럴",
      "value": 83.41,
      "change": -0.93,
      "changePct": -1.1,
      "open": 84.38,
      "high": 84.49,
      "low": 83.37,
      "asOf": "2026-12-23 02:02 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "collectedAt": "2026-12-23T16:12:25+09:00",
      "note": ""
    },
    {
      "id": "btc",
      "group": "암호화폐",
      "name": "비트코인",
      "unit": "달러",
      "value": 47297.88,
      "change": 295.76,
      "changePct": 0.63,
      "open": 46991.5,
      "high": 49477,
      "low": 46680.25,
      "asOf": "2026-12-23 02:12 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "collectedAt": "2026-12-23T16:12:25+09:00",
      "note": ""
    },
    {
      "id": "eth",
      "group": "암호화폐",
      "name": "이더리움",
      "unit": "달러",
      "value": 1523.73,
      "change": -0.1,
      "changePct": -0.01,
      "open": 1522.27,
      "high": 1582.28,
      "low": 1503.3,
      "asOf": "2026-12-23 02:12 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "collectedAt": "2026-12-23T16:12:25+09:00",
      "note": ""
    },
    {
      "id": "bnb",
      "group": "암호화폐",
      "name": "BNB",
      "unit": "달러",
      "value": 451,
      "change": 13.6,
      "changePct": 3.11,
      "open": 437.4,
      "high": 472.3,
      "low": 437.3,
      "asOf": "2026-12-23 16:12 시세 (한국 시간, 24시간 기준)",
      "source": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "ohlcSource": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "collectedAt": "2026-12-23T16:12:25+09:00",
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
      "collectedAt": "2026-12-23T16:12:25+09:00",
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
      "collectedAt": "2026-12-23T16:12:25+09:00",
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
      "collectedAt": "2026-12-23T16:12:25+09:00",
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
      "collectedAt": "2026-12-23T16:12:25+09:00",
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
      "collectedAt": "2026-12-23T16:12:25+09:00",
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
      "collectedAt": "2026-12-23T16:12:25+09:00",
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
      "collectedAt": "2026-12-23T16:12:25+09:00",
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
      "collectedAt": "2026-12-23T16:12:25+09:00",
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
      "collectedAt": "2026-12-23T16:12:25+09:00",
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
      "collectedAt": "2026-12-23T16:12:25+09:00",
      "note": "",
      "marketCap": "1.24조 달러"
    },
    {
      "id": "kr-005930",
      "group": "한국 시총 TOP 10",
      "name": "1. 삼성전자",
      "unit": "원",
      "value": 181100,
      "change": 2200,
      "changePct": 1.23,
      "open": 179000,
      "high": 185700,
      "low": 178400,
      "decimals": 0,
      "asOf": "2026-12-23 16:12 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "collectedAt": "2026-12-23T16:12:25+09:00",
      "note": "",
      "marketCap": "1,058조 7,611억원"
    },
    {
      "id": "kr-000660",
      "group": "한국 시총 TOP 10",
      "name": "2. SK하이닉스",
      "unit": "원",
      "value": 1181000,
      "change": -1000,
      "changePct": -0.08,
      "open": 1186000,
      "high": 1215000,
      "low": 1172000,
      "decimals": 0,
      "asOf": "2026-12-23 16:12 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "collectedAt": "2026-12-23T16:12:25+09:00",
      "note": "",
      "marketCap": "834조 7,297억원"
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
      "asOf": "2026-12-23 16:12 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "collectedAt": "2026-12-23T16:12:25+09:00",
      "note": "",
      "marketCap": "91조 5,553억원"
    },
    {
      "id": "kr-373220",
      "group": "한국 시총 TOP 10",
      "name": "4. LG에너지솔루션",
      "unit": "원",
      "value": 349000,
      "change": -1500,
      "changePct": -0.43,
      "open": 350500,
      "high": 359000,
      "low": 342500,
      "decimals": 0,
      "asOf": "2026-12-23 16:12 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "collectedAt": "2026-12-23T16:12:25+09:00",
      "note": "",
      "marketCap": "81조 6,660억원"
    },
    {
      "id": "kr-207940",
      "group": "한국 시총 TOP 10",
      "name": "5. 삼성바이오로직스",
      "unit": "원",
      "value": 1433000,
      "change": 28000,
      "changePct": 1.99,
      "open": 1418000,
      "high": 1449000,
      "low": 1406000,
      "decimals": 0,
      "asOf": "2026-12-23 16:12 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "collectedAt": "2026-12-23T16:12:25+09:00",
      "note": "",
      "marketCap": "69조 5,878억원"
    },
    {
      "id": "kr-009150",
      "group": "한국 시총 TOP 10",
      "name": "6. 삼성전기",
      "unit": "원",
      "value": 931000,
      "change": -12000,
      "changePct": -1.27,
      "open": 941000,
      "high": 959000,
      "low": 916000,
      "decimals": 0,
      "asOf": "2026-12-23 16:12 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "collectedAt": "2026-12-23T16:12:25+09:00",
      "note": "",
      "marketCap": "69조 5,398억원"
    },
    {
      "id": "kr-005380",
      "group": "한국 시총 TOP 10",
      "name": "7. 현대차",
      "unit": "원",
      "value": 315500,
      "change": -500,
      "changePct": -0.16,
      "open": 316000,
      "high": 327000,
      "low": 307000,
      "decimals": 0,
      "asOf": "2026-12-23 16:12 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "collectedAt": "2026-12-23T16:12:25+09:00",
      "note": "",
      "marketCap": "64조 1,937억원"
    },
    {
      "id": "kr-032830",
      "group": "한국 시총 TOP 10",
      "name": "8. 삼성생명",
      "unit": "원",
      "value": 279500,
      "change": 2500,
      "changePct": 0.9,
      "open": 279500,
      "high": 291000,
      "low": 275500,
      "decimals": 0,
      "asOf": "2026-12-23 16:12 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "collectedAt": "2026-12-23T16:12:25+09:00",
      "note": "",
      "marketCap": "55조 9,000억원"
    },
    {
      "id": "kr-028260",
      "group": "한국 시총 TOP 10",
      "name": "9. 삼성물산",
      "unit": "원",
      "value": 318000,
      "change": 4500,
      "changePct": 1.44,
      "open": 311000,
      "high": 329000,
      "low": 311000,
      "decimals": 0,
      "asOf": "2026-12-23 16:12 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/028260"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/028260"
      },
      "collectedAt": "2026-12-23T16:12:25+09:00",
      "note": "",
      "marketCap": "51조 5,693억원"
    },
    {
      "id": "kr-105560",
      "group": "한국 시총 TOP 10",
      "name": "10. KB금융",
      "unit": "원",
      "value": 142500,
      "change": 2400,
      "changePct": 1.71,
      "open": 140100,
      "high": 144400,
      "low": 140100,
      "decimals": 0,
      "asOf": "2026-12-23 16:12 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "collectedAt": "2026-12-23T16:12:25+09:00",
      "note": "",
      "marketCap": "50조 5,430억원"
    }
  ],
  "news": [
    {
      "title": "(마감시황) 코스피, 기관 ‘사자’에 5,220선 안착…삼전닉스 희비",
      "press": "뉴스투데이",
      "url": "https://news.google.com/rss/articles/CBMiXkFVX3lxTFAzb0w0N256YkNUUlB1SWJLWmtHNndudWhqak5Tc1I0T1BFQlR5NDlfYnVEejZnSVBuQjNxTlVmcHg0VndBZlFlN0I3YUhFQVRIN0FYWTVaQ05PWDhqNVE?oc=5",
      "publishedAt": "2026-12-23",
      "collectedAt": "2026-12-23T16:12:25+09:00"
    },
    {
      "title": "코스피, 기관 매수세에 5200선 회복 [MTN 마감시황]",
      "press": "MTN 머니투데이방송",
      "url": "https://news.google.com/rss/articles/CBMiX0FVX3lxTE5kQTI2d1dvazdaSVNIZC01eHB2ZGhwSGJFa0gtWHQ2VFFfY2JyYWRBZjg2UG9nZmdXVlFPdmFfY1N0NjJmVmpoWWk3RGZTaG9fVElkdy1DT096a3N5a3c0?oc=5",
      "publishedAt": "2026-12-23",
      "collectedAt": "2026-12-23T16:12:25+09:00"
    },
    {
      "title": "[마감시황] 코스피, 0.97% 상승…외국인, 14거래일 만에 매수로 복귀",
      "press": "아주경제",
      "url": "https://news.google.com/rss/articles/CBMiWkFVX3lxTE5yRTNLa1IycEd6SXE4WV8wRzBETnhuZHRxYzUwTmQ2alpBdXNoaDUzREc3V3d4MnI2QW5ITUhEdjZqRWtXNmhoX0E1SGlSZWJDQkNORWtpZW5ndw?oc=5",
      "publishedAt": "2026-12-23",
      "collectedAt": "2026-12-23T16:12:25+09:00"
    },
    {
      "title": "[마감시황] 기관 순매수에 코스피 5200 회복…희토류·건설·보안주 훈풍",
      "press": "한국경제",
      "url": "https://news.google.com/rss/articles/CBMiWkFVX3lxTE8tbElDMWpFWXhZbnZDaWhkQWNEeWNZLTh4cVRXaXV1WG9fUG9lVWxQNDdZMnlMZ0wwWnlFc1BZazVHdHFxNVRvSEV4WWF6dkdNd1MtUHJOcTVkdw?oc=5",
      "publishedAt": "2026-12-23",
      "collectedAt": "2026-12-23T16:12:25+09:00"
    },
    {
      "title": "[마감시황] 코스피, 기관 1조원 '사자'에 0.97% 상승...5200선 회복",
      "press": "뉴스핌",
      "url": "https://news.google.com/rss/articles/CBMiXEFVX3lxTE96ZjhtQ0lCczBxVkJ2NDd1TlYwUEY4SjkyVWV4Z0pCdEhKR2ZXTDNjd3hrRVlzdVNWTlVTTXpBdmZ3UV81UlhpTmYzVV9JQ0xQaWw5VzBpY1p3ZWp3?oc=5",
      "publishedAt": "2026-12-23",
      "collectedAt": "2026-12-23T16:12:25+09:00"
    },
    {
      "title": "'찍먹하다 퉤' 외인, 기관 1조 매수…코스피 강보합 마감 [시황]",
      "press": "데일리안",
      "url": "https://news.google.com/rss/articles/CBMijgJBVV95cUxNek40R0tta0NtX1FKZ3lyaENnWW1ER29MZ2hmbEdZdU4zN1hZRE1nWm9TZ3cxcUs2Qmdza2k5MjRrY1BBejJkZmNjNXBHRDdUSGJLQUw5QW44ek0wS1R5QktQY0pQZnlydDdvQWVQMEt2T2JQRTN0SndzTDVLNXU5Q2FRZXJNYzNlS3k1NE9ObE5tZzY2TDJnRHpJbmt2aWhDVkdqTW1jQkI3VzBsc1pPay1UYXlFQkVhR2ctMmhUaUJBUmdLZXE4QzVZT3kzcHo4bWs4eXhRVmFzMklTRFIzQndQbjhZRC1Mc2tFRkplZUdaOUNzcXE5XzZ2NVFhZ29HelZqMmdIUE9tRXpidUE?oc=5",
      "publishedAt": "2026-12-23",
      "collectedAt": "2026-12-23T16:12:25+09:00"
    },
    {
      "title": "반도체 주춤하자 원전·희토류로...코스피 5200선 회복 [마감시황]",
      "press": "매일일보",
      "url": "https://news.google.com/rss/articles/CBMiZEFVX3lxTE5OcmhaQl9wNzJHak9nVFZ5T2hHU1VTTlpfZ1k0cFFkQjhBVTd1UWU5ZHdMRGJoRm9wR3huSGtyOU5DMV9iWE1xdzlNSWpLNlY4TUk4SFg3UjRvcmI5TnZQR01FTlM?oc=5",
      "publishedAt": "2026-12-23",
      "collectedAt": "2026-12-23T16:12:25+09:00"
    },
    {
      "title": "원·달러 환율, 0.4원 내린 1338.9원 마감",
      "press": "뉴시스",
      "url": "https://news.google.com/rss/articles/CBMiYEFVX3lxTE90cktaRzZMb2liYTlLNnpEb1dFRUVMRW1LSU9SMVlsMTZQN0JLYllpMHBaUEpWVVRscTBnVXZwV3Q2TDFyQkJWY25IbDZ5VjNsdWJTRkJvOFpNWnJxM25WddIBeEFVX3lxTE1uenJ6YWxiRkhBM2ExWlNaSTAzaEJNV2xVS01wWml5WDFBOTFqRGhWbklvZ1N5T2Ztcm80dGhfZ19mZkRzM0FIVU5OeGgyaWRBdmlKdmRyTDVpYTAtUmVJTnZ6VmItUWtBd3BYMWtZTmxWME9wQ21RNQ?oc=5",
      "publishedAt": "2026-12-23",
      "collectedAt": "2026-12-23T16:12:25+09:00"
    },
    {
      "title": "[마감시황] 코스피, 기관 순매수에 5200선 회복…원전주 강세",
      "press": "블록미디어",
      "url": "https://news.google.com/rss/articles/CBMiWEFVX3lxTE1tTlVmcjVrX0VWWWY5Y04weTRQcl9PWGdITm5KOVhGM0pLbWxNOVotMHdzZDdMWWl2UHQ4a05za2NFRWtFcm40YUpTQS1CYWdwRmpLb1FFNkM?oc=5",
      "publishedAt": "2026-12-23",
      "collectedAt": "2026-12-23T16:12:25+09:00"
    },
    {
      "title": "[마감 시황] 코스피, 상승 마감…코스닥은 하락",
      "press": "필드뉴스",
      "url": "https://news.google.com/rss/articles/CBMiaEFVX3lxTFBQNzFLV1hTSXVSMjAwQXBYMzBWa2NqOVhPaEEtN1dFeTJxT3JTMTlDVkg4RTY5dmp1SHZub3c3WnZrSXRpVHlMWFBkM2lycjVwNHhiaW9jRzVHUGxuZUsybjBuTTRFZkJB0gFsQVVfeXFMTVg0NHl1aDJUTUs5SlFhclI3NGlQVWlLRVBhR0J4TnEyOWpneHcxOUhDVFprckxJY1lEeFF2dkZnVkN2elotUF9vaTNPdkxRRk5LN0JrNVV2OTAtcnRycnFCSG5vNmFMZUo5UVpB?oc=5",
      "publishedAt": "2026-12-23",
      "collectedAt": "2026-12-23T16:12:25+09:00"
    },
    {
      "title": "[시황발자국] 12월 23일(수) 마감시황 : 기관 9,596억 매수에 코스피 5,223(+0.97%)! 체코 원전 EU 승인 & 오늘 밤 PCE",
      "press": "네이버 프리미엄콘텐츠",
      "url": "https://news.google.com/rss/articles/CBMiiAFBVV95cUxQSW5ObEZUd0pGUkdPQTVnV3VSSnlaMTlSYU5lX1BPMllKVkhCNDl5OXZJT2RQX3BJNzhGSy1TbU00cG9SVHFJeHJTVEY0ejRMWjdSQzE4cXZoRHRqUUxtQXljQldZLVVycEJLUnkxNVEzSFNSc1hyWlpuT0NsSVRHYnp6TWRUd2lp?oc=5",
      "publishedAt": "2026-12-23",
      "collectedAt": "2026-12-23T16:12:25+09:00"
    },
    {
      "title": "[속보]원·달러 환율, 0.4원 내린 1338.9원 마감",
      "press": "뉴시스",
      "url": "https://news.google.com/rss/articles/CBMiYEFVX3lxTE83ZFNvMWFiaEVnTTZyY1NmbnQxd3ZaNTlKYjgxa01NVVRRMW0wZHhucFFkdnRZMkNPRGhMZkFtUWQ4c3ZfaGNFV1FiMlNOdHo2d0dNSHhmZUNNaHBvMTlUR9IBeEFVX3lxTE16MVhaSU0tWVNQWUpXdTRHVTBzOVEyUEpLcks0T0xqMWhtbzlOUnVVNF9yWVNCZW9YTHlrYUZxdzZrRnNjOGR4QW81WjVKbDJPOVdDMU1WbDJ0aDRnYU0zLTZBaDl1X2RLdjFVSjMxTXFyWUFRbG9oMg?oc=5",
      "publishedAt": "2026-12-23",
      "collectedAt": "2026-12-23T16:12:25+09:00"
    },
    {
      "title": "THE CLOSING BELL: Tech stocks fall and help break Wall Street’s 4-day winning streak",
      "press": "WPTF",
      "url": "https://news.google.com/rss/articles/CBMitgFBVV95cUxOblBUTC15eGRDcTZqTnh4VmZwdjdnWFJBVVFkYjFuNmx2WWNSNmNtOEo3MjY0NDRuTmQ1SUdFSVhUTWlhbTdYRnIzem8yRTVMSHliOUVtRDF3bEhNRHNPby15bHVYb0tMQVRjYjV1TTlNSmdsTE9sR1RUbGtVRnZlcjBWb3JfcHVVeGktdFBFX1RqeHdhTmhwbzFna2ZRalNGVHNOUVFQcjFTeHRZenVGc0J4Yjh0dw?oc=5",
      "publishedAt": "2026-12-23",
      "collectedAt": "2026-12-23T16:12:25+09:00"
    },
    {
      "title": "KLA Stock Is 51% Below Its June 30 Close. Time to Buy Before Trump Decides on the Chip Bill?",
      "press": "24/7 Wall St.",
      "url": "https://news.google.com/rss/articles/CBMizgFBVV95cUxNVW9ESnQ1bFlmUHJSTFM3WGxfbkViSnMyc1N4ZklIY1l0OElZRzZ2eW4zUW8zNnZySVV1aVV6VEhOQWt6cXhmTHc1YTFoeDV4WHdnSFQzbUU0ZDIyWTBBTnRzbzJQV2hnSlduTXFxZXQ4QTJLZzdfa2czT0QySUdzRVVGdWlxSmtFcTJCbWZBZVFmamVJYnpfWkVpUVNQUTc4MVVWUUZ3MHl1Q3dURlFOWGQ5czc3SmtmV2piSkl5TW1vSHliUkdpQURJRUNRdw?oc=5",
      "publishedAt": "2026-12-23",
      "collectedAt": "2026-12-23T16:12:25+09:00"
    },
    {
      "title": "1 New Under-the-Radar Humanoid Robot Stock Just Blew Past Wall Street’s Price Targets",
      "press": "24/7 Wall St.",
      "url": "https://news.google.com/rss/articles/CBMixwFBVV95cUxQSTlHVjJ5S0xYc2gwdzRwb2VnRlhVODF1cUlzMmRpbGpnMDJqZFNrSmFKRk1tRHRNcEtXbVVtVGM3NGpQdllrQl9fMHBHSTlpZ1VpTFE4THRpam1JYm1LNldvb3pudHoyWjhORGpTUEQwRW8tVUdNd3h0d19SaTIxdVNPck16SjVWcEQ3a2E2bHpsZ0hlOF85RHFfQmZyQkNReHRxUTR5WTdVcnpNMFV2UUhwc1BKMEoxLWFWTVd2R0xOTWZ0ZnFJ?oc=5",
      "publishedAt": "2026-12-23",
      "collectedAt": "2026-12-23T16:12:25+09:00"
    }
  ]
};
