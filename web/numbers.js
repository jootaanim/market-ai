// 시황 현황판 숫자 파일 (GitHub Actions가 5분마다 자동 생성)
// - 시세: CNBC 시세 데이터(지연 시세일 수 있음), 뉴스: Google 뉴스 RSS
// - 가져오지 못한 지표는 이전 값을 그대로 두며, 그 값의 asOf·collectedAt이 함께 남는다.
window.MARKET_DATA = {
  "generatedAt": "2026-12-11T15:34:00+09:00",
  "metrics": [
    {
      "id": "kospi",
      "group": "주식",
      "name": "코스피",
      "unit": "pt",
      "value": 5071.94,
      "change": -279.15,
      "changePct": -5.22,
      "open": 5139.76,
      "high": 5192.66,
      "low": 5069.97,
      "asOf": "2026-12-11 15:14 장중 (한국 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "collectedAt": "2026-12-11T15:34:00+09:00",
      "note": ""
    },
    {
      "id": "kosdaq",
      "group": "주식",
      "name": "코스닥",
      "unit": "pt",
      "value": 708.73,
      "change": -25.05,
      "changePct": -3.41,
      "open": 709.22,
      "high": 721.08,
      "low": 702.59,
      "asOf": "2026-12-11 15:13 장중 (한국 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "collectedAt": "2026-12-11T15:34:00+09:00",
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
      "collectedAt": "2026-12-11T15:34:00+09:00",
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
      "collectedAt": "2026-12-11T15:34:00+09:00",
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
      "collectedAt": "2026-12-11T15:34:00+09:00",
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
      "collectedAt": "2026-12-11T15:34:00+09:00",
      "note": ""
    },
    {
      "id": "usdkrw",
      "group": "환율",
      "name": "원/달러 (USD)",
      "unit": "원",
      "value": 1327.33,
      "change": -1.32,
      "changePct": -0.1,
      "open": 1329.78,
      "high": 1335.2,
      "low": 1326.88,
      "asOf": "2026-12-11 01:33 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "collectedAt": "2026-12-11T15:34:00+09:00",
      "note": ""
    },
    {
      "id": "jpykrw",
      "group": "환율",
      "name": "원/엔 (100엔)",
      "unit": "원",
      "value": 821.67,
      "change": -0.36,
      "changePct": -0.04,
      "open": 821.83,
      "high": 826.46,
      "low": 821.49,
      "asOf": "2026-12-11 01:34 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "collectedAt": "2026-12-11T15:34:00+09:00",
      "note": ""
    },
    {
      "id": "eurkrw",
      "group": "환율",
      "name": "원/유로 (EUR)",
      "unit": "원",
      "value": 1430.2,
      "change": 0.44,
      "changePct": 0.03,
      "open": 1429.76,
      "high": 1438.44,
      "low": 1429.09,
      "asOf": "2026-12-11 01:34 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "collectedAt": "2026-12-11T15:34:00+09:00",
      "note": ""
    },
    {
      "id": "us10y",
      "group": "채권금리",
      "name": "미국 국채 10년",
      "unit": "%",
      "value": 4.877,
      "change": -0.052,
      "changePct": "확인 필요",
      "open": 4.899,
      "high": 4.911,
      "low": 4.871,
      "asOf": "2026-12-11 01:34 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "collectedAt": "2026-12-11T15:34:00+09:00",
      "note": "금리는 등락률 미사용"
    },
    {
      "id": "kr3y",
      "group": "채권금리",
      "name": "한국 국고채 3년",
      "unit": "%",
      "value": 3.567,
      "change": -0.059,
      "changePct": "확인 필요",
      "open": 3.592,
      "high": 3.603,
      "low": 3.564,
      "asOf": "2026-12-11 15:33 시세 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "collectedAt": "2026-12-11T15:34:00+09:00",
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
      "collectedAt": "2026-12-11T15:34:00+09:00",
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
      "collectedAt": "2026-12-11T15:34:00+09:00",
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
      "collectedAt": "2026-12-11T15:34:00+09:00",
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
      "value": 3671.4,
      "change": -74.4,
      "changePct": -1.99,
      "open": 3704.9,
      "high": 3712.6,
      "low": 3662.3,
      "asOf": "2026-12-11 01:24 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "collectedAt": "2026-12-11T15:34:00+09:00",
      "note": ""
    },
    {
      "id": "silver",
      "group": "원자재",
      "name": "은",
      "unit": "달러/oz",
      "value": 42.76,
      "change": -1.57,
      "changePct": -3.54,
      "open": 43.17,
      "high": 43.45,
      "low": 42.51,
      "asOf": "2026-12-11 01:23 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "collectedAt": "2026-12-11T15:34:00+09:00",
      "note": ""
    },
    {
      "id": "wti",
      "group": "원자재",
      "name": "WTI 유가",
      "unit": "달러/배럴",
      "value": 79.22,
      "change": -2.69,
      "changePct": -3.28,
      "open": 81.37,
      "high": 81.39,
      "low": 79.09,
      "asOf": "2026-12-11 01:24 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "collectedAt": "2026-12-11T15:34:00+09:00",
      "note": ""
    },
    {
      "id": "btc",
      "group": "암호화폐",
      "name": "비트코인",
      "unit": "달러",
      "value": 46711.5,
      "change": -579.75,
      "changePct": -1.23,
      "open": 47309.25,
      "high": 47519.75,
      "low": 46377.75,
      "asOf": "2026-12-11 01:33 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "collectedAt": "2026-12-11T15:34:00+09:00",
      "note": ""
    },
    {
      "id": "eth",
      "group": "암호화폐",
      "name": "이더리움",
      "unit": "달러",
      "value": 1444.97,
      "change": -17.11,
      "changePct": -1.17,
      "open": 1463.8,
      "high": 1464.37,
      "low": 1436.88,
      "asOf": "2026-12-11 01:33 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "collectedAt": "2026-12-11T15:34:00+09:00",
      "note": ""
    },
    {
      "id": "bnb",
      "group": "암호화폐",
      "name": "BNB",
      "unit": "달러",
      "value": 439.44,
      "change": -10.87,
      "changePct": -2.41,
      "open": 450.31,
      "high": 453.33,
      "low": 437.41,
      "asOf": "2026-12-11 15:34 시세 (한국 시간, 24시간 기준)",
      "source": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "ohlcSource": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "collectedAt": "2026-12-11T15:34:00+09:00",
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
      "collectedAt": "2026-12-11T15:34:00+09:00",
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
      "collectedAt": "2026-12-11T15:34:00+09:00",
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
      "collectedAt": "2026-12-11T15:34:00+09:00",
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
      "collectedAt": "2026-12-11T15:34:00+09:00",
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
      "collectedAt": "2026-12-11T15:34:00+09:00",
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
      "collectedAt": "2026-12-11T15:34:00+09:00",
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
      "collectedAt": "2026-12-11T15:34:00+09:00",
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
      "collectedAt": "2026-12-11T15:34:00+09:00",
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
      "collectedAt": "2026-12-11T15:34:00+09:00",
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
      "collectedAt": "2026-12-11T15:34:00+09:00",
      "note": "",
      "marketCap": "1.22조 달러"
    },
    {
      "id": "kr-005930",
      "group": "한국 시총 TOP 10",
      "name": "1. 삼성전자",
      "unit": "원",
      "value": 175900,
      "change": -11000,
      "changePct": -5.89,
      "open": 182000,
      "high": 182000,
      "low": 175900,
      "decimals": 0,
      "asOf": "2026-12-11 15:30 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "collectedAt": "2026-12-11T15:34:00+09:00",
      "note": "",
      "marketCap": "1,028조 3,604억원"
    },
    {
      "id": "kr-000660",
      "group": "한국 시총 TOP 10",
      "name": "2. SK하이닉스",
      "unit": "원",
      "value": 1165000,
      "change": -103000,
      "changePct": -8.12,
      "open": 1206000,
      "high": 1219000,
      "low": 1163000,
      "decimals": 0,
      "asOf": "2026-12-11 15:30 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "collectedAt": "2026-12-11T15:34:00+09:00",
      "note": "",
      "marketCap": "823조 4,209억원"
    },
    {
      "id": "kr-402340",
      "group": "한국 시총 TOP 10",
      "name": "3. SK스퀘어",
      "unit": "원",
      "value": 680000,
      "change": -64000,
      "changePct": -8.6,
      "open": 720000,
      "high": 720000,
      "low": 678000,
      "decimals": 0,
      "asOf": "2026-12-11 15:33 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "collectedAt": "2026-12-11T15:34:00+09:00",
      "note": "",
      "marketCap": "89조 7,083억원"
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
      "asOf": "2026-12-11 15:33 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "collectedAt": "2026-12-11T15:34:00+09:00",
      "note": "",
      "marketCap": "77조 2,200억원"
    },
    {
      "id": "kr-207940",
      "group": "한국 시총 TOP 10",
      "name": "5. 삼성바이오로직스",
      "unit": "원",
      "value": 1447000,
      "change": -13000,
      "changePct": -0.89,
      "open": 1449000,
      "high": 1478000,
      "low": 1426000,
      "decimals": 0,
      "asOf": "2026-12-11 15:33 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "collectedAt": "2026-12-11T15:34:00+09:00",
      "note": "",
      "marketCap": "70조 2,677억원"
    },
    {
      "id": "kr-009150",
      "group": "한국 시총 TOP 10",
      "name": "6. 삼성전기",
      "unit": "원",
      "value": 895000,
      "change": -80000,
      "changePct": -8.21,
      "open": 950000,
      "high": 955000,
      "low": 891000,
      "decimals": 0,
      "asOf": "2026-12-11 15:30 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "collectedAt": "2026-12-11T15:34:00+09:00",
      "note": "",
      "marketCap": "66조 8,509억원"
    },
    {
      "id": "kr-005380",
      "group": "한국 시총 TOP 10",
      "name": "7. 현대차",
      "unit": "원",
      "value": 271500,
      "change": -6500,
      "changePct": -2.34,
      "open": 271000,
      "high": 278000,
      "low": 264500,
      "decimals": 0,
      "asOf": "2026-12-11 15:30 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "collectedAt": "2026-12-11T15:34:00+09:00",
      "note": "",
      "marketCap": "55조 2,412억원"
    },
    {
      "id": "kr-032830",
      "group": "한국 시총 TOP 10",
      "name": "8. 삼성생명",
      "unit": "원",
      "value": 261000,
      "change": -19500,
      "changePct": -6.95,
      "open": 275000,
      "high": 275000,
      "low": 260500,
      "decimals": 0,
      "asOf": "2026-12-11 15:33 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "collectedAt": "2026-12-11T15:34:00+09:00",
      "note": "",
      "marketCap": "52조 2,000억원"
    },
    {
      "id": "kr-105560",
      "group": "한국 시총 TOP 10",
      "name": "9. KB금융",
      "unit": "원",
      "value": 143400,
      "change": -9800,
      "changePct": -6.4,
      "open": 152500,
      "high": 152500,
      "low": 143400,
      "decimals": 0,
      "asOf": "2026-12-11 15:33 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "collectedAt": "2026-12-11T15:34:00+09:00",
      "note": "",
      "marketCap": "50조 8,622억원"
    },
    {
      "id": "kr-068270",
      "group": "한국 시총 TOP 10",
      "name": "10. 셀트리온",
      "unit": "원",
      "value": 217500,
      "change": -3000,
      "changePct": -1.36,
      "open": 219500,
      "high": 222000,
      "low": 216000,
      "decimals": 0,
      "asOf": "2026-12-11 15:33 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/068270"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/068270"
      },
      "collectedAt": "2026-12-11T15:34:00+09:00",
      "note": "",
      "marketCap": "50조 4,881억원"
    }
  ],
  "news": [
    {
      "title": "원달러 환율 1321.2원 마감…국제 금 1.47%↓, WTI 0.12%↓",
      "press": "중기이코노미",
      "url": "https://news.google.com/rss/articles/CBMiakFVX3lxTE5fSF9zYVlwd2ZlT0pWTnVnQ1ZZZ2NORWNKYkJta2V2aU1ud2t2SFZEUGV2elZPQjNkVWFOaXhaak5IeDFRX1BlVXN0Ym5RSVZ2VVA3dmI4S01FdHlXNzlRdGlCaHJDcXJDV2c?oc=5",
      "publishedAt": "2026-12-11",
      "collectedAt": "2026-12-11T15:34:00+09:00"
    },
    {
      "title": "원/달러 환율, 미 금리 인상에도 1,321.2원 소폭 상승 마감",
      "press": "nbn 시사경제",
      "url": "https://news.google.com/rss/articles/CBMiakFVX3lxTE9jMEt1U1M5QTAtNmluNlh6TUdiSHV5bFNZRjhlRl8wM0tzQ2dpWWZ4ckxTUWxCTzFoSHo2aGRjQ1pxTko4UWM0eWdLRnkwdDIzWVp6bGhDVVIta1QzZlJGTTg2bWYwTFd2X3c?oc=5",
      "publishedAt": "2026-12-11",
      "collectedAt": "2026-12-11T15:34:00+09:00"
    },
    {
      "title": "[오늘의 원화] 달러-원 1,334.0원 출발…전 거래일 마감보다 12.8원 높게",
      "press": "토큰포스트",
      "url": "https://news.google.com/rss/articles/CBMiWEFVX3lxTE5OVFR3RUhvckhPRk94MjJhdHl1Vm5yTm8xdmFGZTR6Tmh3RHBZYzJoLXBibVp0QlkyLTRMV09ndmRQSmpWbXhTV1ZuSjJoeldjZkFaUGZZc27SAV5BVV95cUxNeW0welBjOUdGODZzSFJYdi1IRDRnWXVreWViRzJpbVQ0enZpUnJNNHpfU19MYmttMlcyTFhnSjE3dndNTV9NUzVHaFhKYm5jVkhqNk5Ob1BHVDFSb2J3?oc=5",
      "publishedAt": "2026-12-11",
      "collectedAt": "2026-12-11T15:34:00+09:00"
    },
    {
      "title": "[오늘의 글로벌마켓] 뉴욕증시, 물가 부담에 AI 자금조달 우려까지...3대지수 3%↓",
      "press": "오피니언뉴스",
      "url": "https://news.google.com/rss/articles/CBMickFVX3lxTFBJd3FOX3JZYXVMbDVhZGhiemZPNEZ6LXRzZkhzcUhMUERsSkdqek44VDdUSFFpOGNLS0F6Y0hzTHpIMVhoSmJYMHdvamNnT1ZNaDU0SmVWckNnQ0pmc1JobTRUakI5WWRaa0NwSFhzZWZ2QQ?oc=5",
      "publishedAt": "2026-12-11",
      "collectedAt": "2026-12-11T15:34:00+09:00"
    },
    {
      "title": "[뉴욕증시 마감] AI 투자 불안·연준 추가 긴축 우려에 급락…나스닥 3.03%↓",
      "press": "아주경제",
      "url": "https://news.google.com/rss/articles/CBMiWkFVX3lxTE9DS0puZFNwODJOdVR2SzhsbTVhX19EQUV3T2xJZ0prTzJfSjFiaEpvOS1xd3BCY3pRVFQ2RjVNZW9GR0VUaW5zcXBEQ0U4Rkp4SGw3Yk5BSjN0QdIBWEFVX3lxTE1vc0dHd2FXWGp4VFRZZ3Z0RmhqSlItcGRiVU9nVU16VHJxdVdqemxncktOSDlfb0hLcWc5S3hWTlFZNllFUkgteVE0UlR1b2N1b1BZbWVxNXY?oc=5",
      "publishedAt": "2026-12-11",
      "collectedAt": "2026-12-11T15:34:00+09:00"
    },
    {
      "title": "'엔스케일 쇼크' 나스닥 3%↓, 엔비디아 5%대 급락[뉴욕마감]",
      "press": "머니투데이",
      "url": "https://news.google.com/rss/articles/CBMiaEFVX3lxTE9vLXNpVzFaa2lJVWQ2V3RnWElwU2F1WEhxc1VxRUxNb2ZXdGxkUzNubEtaZjRqU2M3alltUTNqdzZHNTV6bFhPbGdMQ1pQZ2RPSlh0TTJqUkZWeXVHMFU4NnNLYTNET3Ny0gFuQVVfeXFMTVBmQ1QySzRiZDVoZjhDTDJYN0hKSXhXLWFpTkZTcGhJM0xUckxCd0FyT2UzdUdHa1JNdjJuY2ltNV9PeHJWSE56Sk5ucUE4ZDlNZTlYQTc0WlRoY0V3dVdWblozRXZlLXNxS2I1eHc?oc=5",
      "publishedAt": "2026-12-11",
      "collectedAt": "2026-12-11T15:34:00+09:00"
    },
    {
      "title": "[지난밤 뉴욕에선] 3대지수 3%대 급락 마감",
      "press": "스트레이트뉴스",
      "url": "https://news.google.com/rss/articles/CBMic0FVX3lxTE5hUnkwQUVUQTJyZktidDJiYlNvSFFJZlhhaUszOHRyNENUcmJoTU14TW9rX1QySmRUdjk0Rk1nWkxCczRDc2hwTTNpRDJxbW5vZTZKcnkxa3Jfd3IwUkdzWkh4bENLaEpNcFdTM2V4SHJ6bzjSAXdBVV95cUxQaDgwVGo2VWlTV1VMMU9KWXpQZEZxRmpzR01rTVV0WDZTbnVoRm1qakZZUGRCaERmbEFNc2lXU3NNc3lBVXpMSDFfdldvVWZaN0hsbGtRYmVUcjl0MjlJZnhCUG44UVl3TDI0OUhtUU1hdWpBa2Rpbw?oc=5",
      "publishedAt": "2026-12-11",
      "collectedAt": "2026-12-11T15:34:00+09:00"
    },
    {
      "title": "뉴욕증시, AI 자금난·인플레 공포에 급락…다우 3.13%↓",
      "press": "증권일보",
      "url": "https://news.google.com/rss/articles/CBMiYEFVX3lxTE1NRHdHV1hkSXhkc1hVU2VsQ0F1SC1Eb3M5aFhsZHNueUJNWjhpWWhMTWFRRzloaVdCSjF1U0x0NnByZDloQ2U1S1ozcXZqckN1c0FPV2lhUnYxRTJfekZFWg?oc=5",
      "publishedAt": "2026-12-11",
      "collectedAt": "2026-12-11T15:34:00+09:00"
    },
    {
      "title": "뉴욕증시 3%대 급락 마감…AI 투자 불안, 금리 인상 우려까지",
      "press": "대구MBC",
      "url": "https://news.google.com/rss/articles/CBMiTEFVX3lxTE5JVE1DU1VNdFhRWUtEWEotUDY4ZXNLeUdoLU1GVEpCU2xyWElDbWJmTUJ1c1p6NlNIMFVLZFJJdFlIX2dSVkx3X1c3Ynk?oc=5",
      "publishedAt": "2026-12-11",
      "collectedAt": "2026-12-11T15:34:00+09:00"
    },
    {
      "title": "다우 1586p 급락…AI 투자 우려·고물가에 뉴욕증시 3% 안팎 하락",
      "press": "https://www.theconnectmoney.com/",
      "url": "https://news.google.com/rss/articles/CBMiYEFVX3lxTE8zTlJmRFdfTlo3RmdCa3g0empsNXpIYUs2elRBd01CQlFnWm1DYUR3dEpIOTRJUGZsbWhnejhJdl9Sd2l0Q0tiS2lUMjNubFE2UUM0RFQzTGUwaW1nb2Zocw?oc=5",
      "publishedAt": "2026-12-11",
      "collectedAt": "2026-12-11T15:34:00+09:00"
    },
    {
      "title": "[뉴욕마감]AI 자금난·추가 긴축 공포에 급락…다우 3.13%↓",
      "press": "뉴스1",
      "url": "https://news.google.com/rss/articles/CBMiZ0FVX3lxTE5lYzY0TDlvYUJ1QWRmSWlfcGRWNld6ME8wYUtTUjY4aEFSY2VGNGpTRDNPMFlsS3plWjEtdmR1ck5FN3VZLWRnVldjZTRlZU9iYndpNzlGekpneHFleElnQW9WSUpVVWc?oc=5",
      "publishedAt": "2026-12-11",
      "collectedAt": "2026-12-11T15:34:00+09:00"
    },
    {
      "title": "원·달러 환율, 美 금리 인상에도 소폭 상승…1321.2원 마감",
      "press": "센머니",
      "url": "https://news.google.com/rss/articles/CBMibEFVX3lxTE9rOXNFZlVNZ1h2eld4UGZhM2hfX0xiajNELXJpcnhPamN1dWpia3d1M3RaeUNYZGRCNkl0VnhXZjZfU3hJNDVnbnNZdkxCd2RidWRhNTY3eFlPZzBSbFFJMkFkbUVISWVfTmhRLQ?oc=5",
      "publishedAt": "2026-12-10",
      "collectedAt": "2026-12-11T15:34:00+09:00"
    },
    {
      "title": "Wall St tumbles around 3% as AI fears jolt tech, more rate hikes seen",
      "press": "Reuters",
      "url": "https://news.google.com/rss/articles/CBMiqgFBVV95cUxNWDdDZ2hodmNZQ3dVQmVNajJUalNUekI1anpPUUJhZDg2aENDRUl6dXVZVjAwemhDT0pBVUhiU0JZQ1VTVGdyeTV3bThRbk1ZLVBPMndZM3JTUWtzUllOZWVzb091V3Vwem5sSFN0LU5oSkJFME83TGQwUElITmlWcHgyUE1DSFROZllqd1d5OFJMVnJERmtQczkwWFp5VVVqUjVYVGV3Y29yQQ?oc=5",
      "publishedAt": "2026-12-11",
      "collectedAt": "2026-12-11T15:34:00+09:00"
    },
    {
      "title": "The S&P 500 sinks 2.9%, and the Dow drops 1,500 in a wipeout on Wall Street as inflation stays high",
      "press": "Boston Herald",
      "url": "https://news.google.com/rss/articles/CBMic0FVX3lxTE1fRTA4dmtWdHRxT0gyV2FZUWs2RERJbWlmZTBGbG8wMDYyMzBxY05NanRVeHNHLXZCbmd4UjBDbWsybTN3QnVjdGVoM21PWmVZcjFGQnlvUU1qMFdRM3djdTBWZjEwS1RPdGxpZzdXN1VfZ0k?oc=5",
      "publishedAt": "2026-12-11",
      "collectedAt": "2026-12-11T15:34:00+09:00"
    },
    {
      "title": "Nvidia leads stock market sell-off, wiping $1.9 trillion off Wall Street",
      "press": "Yahoo Finance Singapore",
      "url": "https://news.google.com/rss/articles/CBMi1wFBVV95cUxNNTItN1BtMm1XdDlZUkpkd2lvSEFjUmYxeEp1SDU0UjY4bzE0QjZMUmR4cWJLcUlPaU00SnIwdmpqY2pwTFlESnV0c244UjVvNEVyUlZsU3hYX3ZzeUpfV1FHSWRXNmcxNHBpSDBWZ2pEMkZmd3NKYnhSVGtsYVpFeXZZZHIzWVpLYUdWVUtSMnFnWTJ5VUJTdzRybnAwTTdqc1pvMkpQSExqeXBRZlVJSlM2Y3N3QjlSZ3JlbFd0LWViZXh1eC1GWkx0ZnJydWJlN2lTTUJkaw?oc=5",
      "publishedAt": "2026-12-11",
      "collectedAt": "2026-12-11T15:34:00+09:00"
    }
  ]
};
