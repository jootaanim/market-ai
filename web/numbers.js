// 시황 현황판 숫자 파일 (GitHub Actions가 5분마다 자동 생성)
// - 시세: CNBC 시세 데이터(지연 시세일 수 있음), 뉴스: Google 뉴스 RSS
// - 가져오지 못한 지표는 이전 값을 그대로 두며, 그 값의 asOf·collectedAt이 함께 남는다.
window.MARKET_DATA = {
  "generatedAt": "2026-12-21T17:27:54+09:00",
  "metrics": [
    {
      "id": "kospi",
      "group": "주식",
      "name": "코스피",
      "unit": "pt",
      "value": 5290.34,
      "change": 139.86,
      "changePct": 2.72,
      "open": 5212.94,
      "high": 5305.79,
      "low": 5156.03,
      "asOf": "2026-12-21 종가 (한국 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "collectedAt": "2026-12-21T17:27:54+09:00",
      "note": ""
    },
    {
      "id": "kosdaq",
      "group": "주식",
      "name": "코스닥",
      "unit": "pt",
      "value": 759.19,
      "change": 12.27,
      "changePct": 1.64,
      "open": 756.89,
      "high": 765.96,
      "low": 755.03,
      "asOf": "2026-12-21 종가 (한국 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "collectedAt": "2026-12-21T17:27:54+09:00",
      "note": ""
    },
    {
      "id": "sp500",
      "group": "주식",
      "name": "S&P 500",
      "unit": "pt",
      "value": 7301.33,
      "change": 104.73,
      "changePct": 1.46,
      "open": 7199.26,
      "high": 7317.13,
      "low": 7181.06,
      "asOf": "2026-12-18 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "collectedAt": "2026-12-21T17:27:54+09:00",
      "note": ""
    },
    {
      "id": "nasdaq",
      "group": "주식",
      "name": "나스닥 종합",
      "unit": "pt",
      "value": 24888.18,
      "change": 468,
      "changePct": 1.92,
      "open": 24399.77,
      "high": 24897.03,
      "low": 24312.74,
      "asOf": "2026-12-18 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "collectedAt": "2026-12-21T17:27:54+09:00",
      "note": ""
    },
    {
      "id": "dow",
      "group": "주식",
      "name": "다우 존스",
      "unit": "pt",
      "value": 49574.63,
      "change": 600.84,
      "changePct": 1.23,
      "open": 49158.93,
      "high": 49850.11,
      "low": 49019.63,
      "asOf": "2026-12-18 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "collectedAt": "2026-12-21T17:27:54+09:00",
      "note": ""
    },
    {
      "id": "ndx",
      "group": "주식",
      "name": "나스닥 100",
      "unit": "pt",
      "value": 27826.76,
      "change": 420.47,
      "changePct": 1.53,
      "open": 27336.37,
      "high": 27838.78,
      "low": 27245.53,
      "asOf": "2026-12-18 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "collectedAt": "2026-12-21T17:27:54+09:00",
      "note": ""
    },
    {
      "id": "usdkrw",
      "group": "환율",
      "name": "원/달러 (USD)",
      "unit": "원",
      "value": 1334.81,
      "change": -8.22,
      "changePct": -0.61,
      "open": 1344.3,
      "high": 1344.78,
      "low": 1331.74,
      "asOf": "2026-12-21 03:27 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "collectedAt": "2026-12-21T17:27:54+09:00",
      "note": ""
    },
    {
      "id": "jpykrw",
      "group": "환율",
      "name": "원/엔 (100엔)",
      "unit": "원",
      "value": 825.54,
      "change": -5.35,
      "changePct": -0.64,
      "open": 831.1,
      "high": 831.51,
      "low": 823.05,
      "asOf": "2026-12-21 03:27 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "collectedAt": "2026-12-21T17:27:54+09:00",
      "note": ""
    },
    {
      "id": "eurkrw",
      "group": "환율",
      "name": "원/유로 (EUR)",
      "unit": "원",
      "value": 1425.04,
      "change": -8.74,
      "changePct": -0.61,
      "open": 1434.45,
      "high": 1435.34,
      "low": 1422.23,
      "asOf": "2026-12-21 03:27 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "collectedAt": "2026-12-21T17:27:54+09:00",
      "note": ""
    },
    {
      "id": "us10y",
      "group": "채권금리",
      "name": "미국 국채 10년",
      "unit": "%",
      "value": 4.983,
      "change": 0.004,
      "changePct": "확인 필요",
      "open": 4.981,
      "high": 4.989,
      "low": 4.971,
      "asOf": "2026-12-21 03:27 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "collectedAt": "2026-12-21T17:27:54+09:00",
      "note": "금리는 등락률 미사용"
    },
    {
      "id": "kr3y",
      "group": "채권금리",
      "name": "한국 국고채 3년",
      "unit": "%",
      "value": 3.516,
      "change": -0.04,
      "changePct": "확인 필요",
      "open": 3.55,
      "high": 3.55,
      "low": 3.516,
      "asOf": "2026-12-21 16:18 시세 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "collectedAt": "2026-12-21T17:27:54+09:00",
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
      "collectedAt": "2026-12-21T17:27:54+09:00",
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
      "asOf": "2026-12-19 일별 금리 (한국은행)",
      "source": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "ohlcSource": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "collectedAt": "2026-12-21T17:27:54+09:00",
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
      "collectedAt": "2026-12-21T17:27:54+09:00",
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
      "value": 3663.1,
      "change": -14.8,
      "changePct": -0.4,
      "open": 3677.9,
      "high": 3708,
      "low": 3661.6,
      "asOf": "2026-12-21 03:17 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "collectedAt": "2026-12-21T17:27:54+09:00",
      "note": ""
    },
    {
      "id": "silver",
      "group": "원자재",
      "name": "은",
      "unit": "달러/oz",
      "value": 42.78,
      "change": -0.36,
      "changePct": -0.83,
      "open": 43.04,
      "high": 43.84,
      "low": 42.76,
      "asOf": "2026-12-21 03:17 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "collectedAt": "2026-12-21T17:27:54+09:00",
      "note": ""
    },
    {
      "id": "wti",
      "group": "원자재",
      "name": "WTI 유가",
      "unit": "달러/배럴",
      "value": 81.01,
      "change": -0.24,
      "changePct": -0.3,
      "open": 81.58,
      "high": 81.98,
      "low": 81.01,
      "asOf": "2026-12-21 02:52 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "collectedAt": "2026-12-21T17:27:54+09:00",
      "note": ""
    },
    {
      "id": "btc",
      "group": "암호화폐",
      "name": "비트코인",
      "unit": "달러",
      "value": 45426,
      "change": -1153.75,
      "changePct": -2.48,
      "open": 46548.5,
      "high": 46681.14,
      "low": 45412.5,
      "asOf": "2026-12-21 03:27 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "collectedAt": "2026-12-21T17:27:54+09:00",
      "note": ""
    },
    {
      "id": "eth",
      "group": "암호화폐",
      "name": "이더리움",
      "unit": "달러",
      "value": 1498.83,
      "change": -46.09,
      "changePct": -2.98,
      "open": 1544.3,
      "high": 1549.2,
      "low": 1493.83,
      "asOf": "2026-12-21 03:27 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "collectedAt": "2026-12-21T17:27:54+09:00",
      "note": ""
    },
    {
      "id": "bnb",
      "group": "암호화폐",
      "name": "BNB",
      "unit": "달러",
      "value": 442.4,
      "change": -8.8,
      "changePct": -1.95,
      "open": 451.2,
      "high": 457.4,
      "low": 442.3,
      "asOf": "2026-12-21 17:27 시세 (한국 시간, 24시간 기준)",
      "source": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "ohlcSource": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "collectedAt": "2026-12-21T17:27:54+09:00",
      "note": "USDT 기준 시세"
    },
    {
      "id": "us-aapl",
      "group": "미국 시총 TOP 10",
      "name": "1. 애플 · AAPL",
      "unit": "달러",
      "value": 337.76,
      "change": 9.03,
      "changePct": 2.75,
      "open": 331.72,
      "high": 338.8,
      "low": 326.33,
      "asOf": "2026-12-18 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "collectedAt": "2026-12-21T17:27:54+09:00",
      "note": "",
      "marketCap": "4.91조 달러"
    },
    {
      "id": "us-nvda",
      "group": "미국 시총 TOP 10",
      "name": "2. 엔비디아 · NVDA",
      "unit": "달러",
      "value": 141.22,
      "change": 3.45,
      "changePct": 2.5,
      "open": 137.69,
      "high": 141.72,
      "low": 134.57,
      "asOf": "2026-12-18 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "collectedAt": "2026-12-21T17:27:54+09:00",
      "note": "",
      "marketCap": "3.39조 달러"
    },
    {
      "id": "us-googl",
      "group": "미국 시총 TOP 10",
      "name": "3. 알파벳 · GOOGL",
      "unit": "달러",
      "value": 282.49,
      "change": 2.57,
      "changePct": 0.92,
      "open": 279.32,
      "high": 283.27,
      "low": 276.03,
      "asOf": "2026-12-18 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "collectedAt": "2026-12-21T17:27:54+09:00",
      "note": "",
      "marketCap": "3.39조 달러"
    },
    {
      "id": "us-msft",
      "group": "미국 시총 TOP 10",
      "name": "4. 마이크로소프트 · MSFT",
      "unit": "달러",
      "value": 452.15,
      "change": 12.95,
      "changePct": 2.95,
      "open": 445.22,
      "high": 453.76,
      "low": 441.78,
      "asOf": "2026-12-18 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "collectedAt": "2026-12-21T17:27:54+09:00",
      "note": "",
      "marketCap": "3.36조 달러"
    },
    {
      "id": "us-amzn",
      "group": "미국 시총 TOP 10",
      "name": "5. 아마존 · AMZN",
      "unit": "달러",
      "value": 264.38,
      "change": 4.95,
      "changePct": 1.91,
      "open": 260.9,
      "high": 266.71,
      "low": 258.89,
      "asOf": "2026-12-18 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "collectedAt": "2026-12-21T17:27:54+09:00",
      "note": "",
      "marketCap": "2.86조 달러"
    },
    {
      "id": "us-avgo",
      "group": "미국 시총 TOP 10",
      "name": "6. 브로드컴 · AVGO",
      "unit": "달러",
      "value": 390.33,
      "change": 1.28,
      "changePct": 0.33,
      "open": 385.59,
      "high": 395,
      "low": 381.96,
      "asOf": "2026-12-18 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "collectedAt": "2026-12-21T17:27:54+09:00",
      "note": "",
      "marketCap": "1.87조 달러"
    },
    {
      "id": "us-meta",
      "group": "미국 시총 TOP 10",
      "name": "7. 메타 · META",
      "unit": "달러",
      "value": 712.46,
      "change": 8.66,
      "changePct": 1.23,
      "open": 710.76,
      "high": 716.38,
      "low": 706.7,
      "asOf": "2026-12-18 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "collectedAt": "2026-12-21T17:27:54+09:00",
      "note": "",
      "marketCap": "1.85조 달러"
    },
    {
      "id": "us-tsla",
      "group": "미국 시총 TOP 10",
      "name": "8. 테슬라 · TSLA",
      "unit": "달러",
      "value": 393.33,
      "change": 17.3,
      "changePct": 4.6,
      "open": 375.5,
      "high": 393.82,
      "low": 374.59,
      "asOf": "2026-12-18 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "collectedAt": "2026-12-21T17:27:54+09:00",
      "note": "",
      "marketCap": "1.55조 달러"
    },
    {
      "id": "us-brkb",
      "group": "미국 시총 TOP 10",
      "name": "9. 버크셔 해서웨이 · BRK.B",
      "unit": "달러",
      "value": 576.17,
      "change": 9.55,
      "changePct": 1.69,
      "open": 569.49,
      "high": 578.69,
      "low": 567.38,
      "asOf": "2026-12-18 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "collectedAt": "2026-12-21T17:27:54+09:00",
      "note": "",
      "marketCap": "1.24조 달러"
    },
    {
      "id": "us-lly",
      "group": "미국 시총 TOP 10",
      "name": "10. 일라이 릴리 · LLY",
      "unit": "달러",
      "value": 1315,
      "change": -10,
      "changePct": -0.75,
      "open": 1322,
      "high": 1326.34,
      "low": 1285.35,
      "asOf": "2026-12-18 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "collectedAt": "2026-12-21T17:27:54+09:00",
      "note": "",
      "marketCap": "1.24조 달러"
    },
    {
      "id": "kr-005930",
      "group": "한국 시총 TOP 10",
      "name": "1. 삼성전자",
      "unit": "원",
      "value": 185800,
      "change": 7700,
      "changePct": 4.32,
      "open": 178600,
      "high": 187200,
      "low": 177300,
      "decimals": 0,
      "asOf": "2026-12-21 17:27 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "collectedAt": "2026-12-21T17:27:54+09:00",
      "note": "",
      "marketCap": "1,086조 2,386억원"
    },
    {
      "id": "kr-000660",
      "group": "한국 시총 TOP 10",
      "name": "2. SK하이닉스",
      "unit": "원",
      "value": 1248000,
      "change": 23000,
      "changePct": 1.88,
      "open": 1225000,
      "high": 1260000,
      "low": 1202000,
      "decimals": 0,
      "asOf": "2026-12-21 17:27 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "collectedAt": "2026-12-21T17:27:54+09:00",
      "note": "",
      "marketCap": "882조 853억원"
    },
    {
      "id": "kr-402340",
      "group": "한국 시총 TOP 10",
      "name": "3. SK스퀘어",
      "unit": "원",
      "value": 734000,
      "change": 22000,
      "changePct": 3.09,
      "open": 716000,
      "high": 742000,
      "low": 705000,
      "decimals": 0,
      "asOf": "2026-12-21 17:27 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "collectedAt": "2026-12-21T17:27:54+09:00",
      "note": "",
      "marketCap": "96조 8,322억원"
    },
    {
      "id": "kr-373220",
      "group": "한국 시총 TOP 10",
      "name": "4. LG에너지솔루션",
      "unit": "원",
      "value": 352500,
      "change": 0,
      "changePct": 0,
      "open": 351500,
      "high": 360500,
      "low": 348500,
      "decimals": 0,
      "asOf": "2026-12-21 17:27 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "collectedAt": "2026-12-21T17:27:54+09:00",
      "note": "",
      "marketCap": "82조 4,850억원"
    },
    {
      "id": "kr-009150",
      "group": "한국 시총 TOP 10",
      "name": "5. 삼성전기",
      "unit": "원",
      "value": 1000000,
      "change": 23000,
      "changePct": 2.35,
      "open": 981000,
      "high": 1004000,
      "low": 967000,
      "decimals": 0,
      "asOf": "2026-12-21 17:27 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "collectedAt": "2026-12-21T17:27:54+09:00",
      "note": "",
      "marketCap": "74조 6,937억원"
    },
    {
      "id": "kr-207940",
      "group": "한국 시총 TOP 10",
      "name": "6. 삼성바이오로직스",
      "unit": "원",
      "value": 1368000,
      "change": -9000,
      "changePct": -0.65,
      "open": 1377000,
      "high": 1385000,
      "low": 1345000,
      "decimals": 0,
      "asOf": "2026-12-21 17:27 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "collectedAt": "2026-12-21T17:27:54+09:00",
      "note": "",
      "marketCap": "66조 4,314억원"
    },
    {
      "id": "kr-005380",
      "group": "한국 시총 TOP 10",
      "name": "7. 현대차",
      "unit": "원",
      "value": 316500,
      "change": 44000,
      "changePct": 16.15,
      "open": 274000,
      "high": 317500,
      "low": 273500,
      "decimals": 0,
      "asOf": "2026-12-21 17:27 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "collectedAt": "2026-12-21T17:27:54+09:00",
      "note": "",
      "marketCap": "64조 3,971억원"
    },
    {
      "id": "kr-032830",
      "group": "한국 시총 TOP 10",
      "name": "8. 삼성생명",
      "unit": "원",
      "value": 283500,
      "change": 19000,
      "changePct": 7.18,
      "open": 265500,
      "high": 287000,
      "low": 265500,
      "decimals": 0,
      "asOf": "2026-12-21 17:27 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "collectedAt": "2026-12-21T17:27:54+09:00",
      "note": "",
      "marketCap": "56조 7,000억원"
    },
    {
      "id": "kr-028260",
      "group": "한국 시총 TOP 10",
      "name": "9. 삼성물산",
      "unit": "원",
      "value": 315000,
      "change": 19500,
      "changePct": 6.6,
      "open": 300000,
      "high": 319000,
      "low": 298000,
      "decimals": 0,
      "asOf": "2026-12-21 17:27 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/028260"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/028260"
      },
      "collectedAt": "2026-12-21T17:27:54+09:00",
      "note": "",
      "marketCap": "51조 828억원"
    },
    {
      "id": "kr-105560",
      "group": "한국 시총 TOP 10",
      "name": "10. KB금융",
      "unit": "원",
      "value": 140100,
      "change": 2600,
      "changePct": 1.89,
      "open": 138500,
      "high": 141000,
      "low": 138400,
      "decimals": 0,
      "asOf": "2026-12-21 17:27 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "collectedAt": "2026-12-21T17:27:54+09:00",
      "note": "",
      "marketCap": "49조 6,918억원"
    }
  ],
  "news": [
    {
      "title": "[1221마감체크] 코스피, 美 증시 훈풍·역대 최대 수출에 2.72% 급등... 5290선 마감",
      "press": "인포스탁데일리",
      "url": "https://news.google.com/rss/articles/CBMidkFVX3lxTE9DSlh5TXRvTUxhT0liUlNjUFVUSWhPMWhUT0VvQzBDbko4UVQtd0hOSnlKNWNXOGpvWUlzaFRmZzMxem1nWTVKbEU2Tmd1MDJWUE5iSGduQTBtdVNyMzZUOUtvOFpTSzRlR0VKLVpKU2VhekJYbFE?oc=5",
      "publishedAt": "2026-12-21",
      "collectedAt": "2026-12-21T17:27:54+09:00"
    },
    {
      "title": "[증시마감] 코스피 2.72% 급등…기관 1.3조원 매수에 반도체·자동차주 동반 강세",
      "press": "https://www.ppss.kr/",
      "url": "https://news.google.com/rss/articles/CBMiZEFVX3lxTE5nanBoaHhsZ1RHODVOdDlRZ09fd0lsM2tOR1JPeGMxQzJIcXVxUUZ4dVFVOEhFM3ZjbjczN09DOF9PSkE2bDhQRGVxeHYtYW5xOXU4dzFBbDIzZWVlYWpOUTBvU0Y?oc=5",
      "publishedAt": "2026-12-21",
      "collectedAt": "2026-12-21T17:27:54+09:00"
    },
    {
      "title": "코스피, 2.72% 상승한 5,290.34 마감…원·달러 환율, 3거래일 연속 하락",
      "press": "청년일보",
      "url": "https://news.google.com/rss/articles/CBMiakFVX3lxTE1tS25CMHVNNWpJc0NrZFA4YTBVaEpDVktHV1gzVFl3WkRVRFJvMk5aa3dsY3FIdV9hdzFQQ2pnSnNCVnFKQzN5M29BSkRzUUJ3b3kwUF9xMzBqWXlGQzNNQ05aa3hSWnpIR0E?oc=5",
      "publishedAt": "2026-12-21",
      "collectedAt": "2026-12-21T17:27:54+09:00"
    },
    {
      "title": "코스피, 기관 순매수에 5290선 급등 마감",
      "press": "한국금융경제신문",
      "url": "https://news.google.com/rss/articles/CBMibEFVX3lxTE9mdDFxRTFPdXZKX0RteFR6OUdZWXF0YUFianVqajFwaW9tX2xpUThTcVdxUE9rbVlWb0Npd2JQcElnY0FMSHdKZzc0Qk14YXUxQTY5TlRCNjRCNmEzYUtrM3VwMmJpeGpCdmNzbNIBcEFVX3lxTE9OZmFBVG9xdHZpdjh0UDhJWDdQT21hT2gtZlBENEZxaGM3UFFKc3pVY1pGQ3dSSWZjQzRBTWZmSmFCb1hqT19fYmNsRXVGaUF0akZuMzhKLXZrc0ZjVzFWcFh3aTRLaDBZem1GYmgwMEM?oc=5",
      "publishedAt": "2026-12-21",
      "collectedAt": "2026-12-21T17:27:54+09:00"
    },
    {
      "title": "[마감시황]현대차 15% 급등·삼성전기 100만원 탈환…기관 1.3조 매수에 코스피 5290선",
      "press": "한국경제",
      "url": "https://news.google.com/rss/articles/CBMiWkFVX3lxTE1VUjdFWmNvemEtb1piRjlWcHN0d3BBREI4a1pUeDN1OENPZ2RVR0d1T1EzRkk1am1Uam91dXMxQXZTdkY5OF9fRXlhLWxodzJfb1RWLWljWXlVZw?oc=5",
      "publishedAt": "2026-12-21",
      "collectedAt": "2026-12-21T17:27:54+09:00"
    },
    {
      "title": "[KDF 시황] 산타랠리 기대 키운 코스피… 현대차 15% '로봇 선물'에 5290 마감",
      "press": "한국면세뉴스",
      "url": "https://news.google.com/rss/articles/CBMiakFVX3lxTE9JbDVZRlZBVkdKTnZtTTB1eGVZS0J5QTYyVWdCY0RsZWxSUF9hWXRqcm9ST2VwblNjVW04N0FiR3lhZzZwZGk1WWo0SVRoTW0xSmZhWkZrbmpTR1FHdmpqM0FjYmQ0ZXROSkE?oc=5",
      "publishedAt": "2026-12-21",
      "collectedAt": "2026-12-21T17:27:54+09:00"
    },
    {
      "title": "亞 증시 산뜻한 월요일…닛케이 1.58% 상승 마감 [Asia오전]",
      "press": "머니투데이",
      "url": "https://news.google.com/rss/articles/CBMiaEFVX3lxTE5LWU5sX1pVUUJTQ1ZFMXoxdmpwdnE1XzU2Zi1jSDJ1Z3J6a0ZmN2FMaGQzZk0zVUstenZkMjZSdVRmTU0wYU40OEdESFRkZXZobnZ3RTlHX1lid0J0TzBoYnBtVXZsMk9m0gFuQVVfeXFMTW93Q3U0aFRKZUVleDhzdDl0eVR6QmdTcEVRM2pOQnhjNzhGanRESmRhV1JUTnBnYnR4T1pIa0N6MmlpckxJczcwSzJld250RHpiaHNPVWVmUHM2ekNJR0EwbHpuRHJBYWVsbW4xUFE?oc=5",
      "publishedAt": "2026-12-21",
      "collectedAt": "2026-12-21T17:27:54+09:00"
    },
    {
      "title": "[마감시황]코스피, 오후 상승 폭 키워 2.72% 올라…5,290.34 마감",
      "press": "남도일보",
      "url": "https://news.google.com/rss/articles/CBMibEFVX3lxTFBndlNMOGxiYWt6VHB4bWJGdjdJTTVlSXpuMzVHaDJtaC0zay1xV3dkX21JWDRNelpMX29LVWltNFh3WU05aVBldkFTZG9icW5oRjl0ZDYtakJlQThoUWFtaFNfWEgtYU9sMVQwetIBcEFVX3lxTE0tSDF0NWJlNzVDekcyMGdWY1djdmE4amIydnFtZXlZeEc1b3gxZHRSd3NqMnJqLXh6NTRMNlkzRk9QQ0tCcGtVTWRfWFpjeUlfak9Oa1VmWmRZbnVMUXpVOWJhRHNKbHJMU1hpN1podEw?oc=5",
      "publishedAt": "2026-12-21",
      "collectedAt": "2026-12-21T17:27:54+09:00"
    },
    {
      "title": "[마감시황]코스피, 139.86포인트 오른 5290.34 마감…반도체 강세에 현대차 15% 급등",
      "press": "TWIG",
      "url": "https://news.google.com/rss/articles/CBMiY0FVX3lxTE11dkcta0JoU2d2ODhOZHpEaFBORkxDaldoMmliZ0xDZ19SQWdpeEhVaE5ScjctQy1XME0zOG9zc3hwaVNQMmdBbFE0MUI2aEFMd295NGhfSy1CR3hjT1VCUXVfdw?oc=5",
      "publishedAt": "2026-12-21",
      "collectedAt": "2026-12-21T17:27:54+09:00"
    },
    {
      "title": "[마감시황] 코스피 139포인트 뛰어 5290.34 마감, 비반도체가 주도",
      "press": "중앙이코노미뉴스",
      "url": "https://news.google.com/rss/articles/CBMickFVX3lxTFBoRFZ0Z1dvUjFHVzNPYTVOMkJvdlhpTkJCY3E0akZyQkpxT2ZjejUxY0o0UHg3aGlzY2QzdXR1THRCSktocE5MTnZHbTh5dzFvQ3RwTjQwMDItclVFSlIydFJFc0pnU3FmTnNUb3ZEUC1SZw?oc=5",
      "publishedAt": "2026-12-21",
      "collectedAt": "2026-12-21T17:27:54+09:00"
    },
    {
      "title": "[마감시황] 코스피, 139.86포인트(+2.72%) 오른 5290.34 마감",
      "press": "라이센스뉴스",
      "url": "https://news.google.com/rss/articles/CBMia0FVX3lxTE5OdTZvZ2p2UnpzRXlzS3liUmlzQ3Jqc21SalFqQ3AzN3A4azhleVlKU1otWnQzSHVsM2NWd3NjS1NJa1JtdTJkR0JORWhqRDZmSUttNWtNMm8zQUFFWFJnSFgzUmgyQURaQWow?oc=5",
      "publishedAt": "2026-12-21",
      "collectedAt": "2026-12-21T17:27:54+09:00"
    },
    {
      "title": "[마감시황]외국인 12거래일 팔자, 기관은 1.5조 폭풍매수…코스피 산타랠리 기대감",
      "press": "아주경제",
      "url": "https://news.google.com/rss/articles/CBMiWkFVX3lxTE1TdnIzT2NrZUFVeHpLR1gyWFg1N3RvQ1JDNlNXQkp2MWNvM0dpaG1yNkowV0F6QTN1ZnNILS1EZTBpcVJYVjFzWUNfRDNmZ1hWWWRXbHJiczFsZ9IBWEFVX3lxTE1wM2RGUnlBR21vUjRUNTdkNkNVNEJuajFFb0YzQzdPN0M3NUFhZUxiNmdTNzd5Y01DbzhiMVI2V0ZGTmlrdXdkcVF4OU05N1ltckZ3WEF1d2Q?oc=5",
      "publishedAt": "2026-12-21",
      "collectedAt": "2026-12-21T17:27:54+09:00"
    },
    {
      "title": "Dow Futures Slip, S&P 500, Nasdaq Futures Climb Overnight After Winning Week On Wall Street — ANT, META, GOOGL, AMZN Stocks In Focus",
      "press": "TradingView",
      "url": "https://news.google.com/rss/articles/CBMilAJBVV95cUxOQkZNcVZoSklRVjNBNEtERVZlSTI2SS0wVjNJNVM5MTJTclgzeVJuSVQ0WVhLUDRRdjJycG9HU18wSHg5UDFnX2JkdGlaSnYwZ0ZfQndfYUxVVEp5UGZmWEVoYjBoTHJwdDNFSmdRNC1tZkxlMTA2d2lwUVZvRUcxZ0o4Y1Y1bkFWaFMzTnd0ZG0zal8yNEI5QVJETG1YTU5BN3JJLXpoWnJqNGZZUTBFR0JfWmJVSkEzRk4tQVRaQkE2dzUtU016MURMMjl4RG5yRHpfYjRnT0dXeWpQa3VMNVFQZlZ0RU81WDZPZDB5XzM5RS1YSjdDeXNRRUVMNWlfMXAzZ0o3cktONkVQeFp1NUpzcEo?oc=5",
      "publishedAt": "2026-12-21",
      "collectedAt": "2026-12-21T17:27:54+09:00"
    },
    {
      "title": "Salesforce (CRM), Why Is The Market Looking Closer Now?",
      "press": "Simply Wall St",
      "url": "https://news.google.com/rss/articles/CBMiuAFBVV95cUxQUFk3UUFtVG5YOVA1UllXc2F1ODVGcE1LZFNZalRqZF9MTkdwamNIUGRGTnNYemJlY2EtMHh3NWFxc2FaNVVuUUR0aWExSVFxY3lUVXFMblNOMVp3RmtGSEhBc0k2TjZKamlCcTQtWFhmMDB3d2ZGeWxCNEZCV0xKb1ZvZng4UTBkN25ycVBkM09Sc2ZrZXlJaFRueFV0S1VfLVFMRDVBZEJObEZvdURKQ0dYNVE3Y2NQ0gG-AUFVX3lxTFBGclQ1WUREZjRDcHZ4X0FnNnp5aUJTWGVuQkoxN2pMQmxBemViem1aelRGaFhRMjdkQ0J5NVVHZEF5RzdtcC1FX3N5aTdKLWlHdFp5cm5zVEJKRVRWRHY3WjM1cTV6RFZnMy1TeE0wR1l1RVZUTC1RVlVZRFJIRG5aYUM4SDRuN3RadTJUeTlPd3FuTmYzdkxwZVFCbGh0MG9kZ3p4Xy1USV9sT05TdUFEamY5SzhvMENmTE1VS3c?oc=5",
      "publishedAt": "2026-12-21",
      "collectedAt": "2026-12-21T17:27:54+09:00"
    },
    {
      "title": "Cisco Stock Is Up 70% in 2026 and Just Passed Its Average Price Target",
      "press": "24/7 Wall St.",
      "url": "https://news.google.com/rss/articles/CBMiswFBVV95cUxPYUxMUnFZWDU2d2lETFFpQldpZkozSjUwak5YbUhjdmE4TlJWLVlMa2owMXhzRnE3dE5icHdpd0NMYkd2SkNJMEJNeUdTaDhfUHVVdTc0MkhWUnI3WmFJdjJFWTdORmp2YmpzdTktbWdVd0otaWhpT0l5OHpyU0RqdDRXWFhtY3FiYjl5eVQ2bHR0dUxhYWVySjdCa0xOVjVKMV82NHEtSjUtVG9NYlN0MmRqRQ?oc=5",
      "publishedAt": "2026-12-21",
      "collectedAt": "2026-12-21T17:27:54+09:00"
    }
  ]
};
