// 시황 현황판 숫자 파일 (GitHub Actions가 5분마다 자동 생성)
// - 시세: CNBC 시세 데이터(지연 시세일 수 있음), 뉴스: Google 뉴스 RSS
// - 가져오지 못한 지표는 이전 값을 그대로 두며, 그 값의 asOf·collectedAt이 함께 남는다.
window.MARKET_DATA = {
  "generatedAt": "2026-12-21T18:18:15+09:00",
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
      "collectedAt": "2026-12-21T18:18:15+09:00",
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
      "collectedAt": "2026-12-21T18:18:15+09:00",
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
      "collectedAt": "2026-12-21T18:18:15+09:00",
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
      "collectedAt": "2026-12-21T18:18:15+09:00",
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
      "collectedAt": "2026-12-21T18:18:15+09:00",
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
      "collectedAt": "2026-12-21T18:18:15+09:00",
      "note": ""
    },
    {
      "id": "usdkrw",
      "group": "환율",
      "name": "원/달러 (USD)",
      "unit": "원",
      "value": 1333.35,
      "change": -9.68,
      "changePct": -0.72,
      "open": 1344.3,
      "high": 1344.78,
      "low": 1331.74,
      "asOf": "2026-12-21 04:18 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "collectedAt": "2026-12-21T18:18:15+09:00",
      "note": ""
    },
    {
      "id": "jpykrw",
      "group": "환율",
      "name": "원/엔 (100엔)",
      "unit": "원",
      "value": 824.84,
      "change": -6.05,
      "changePct": -0.73,
      "open": 831.1,
      "high": 831.51,
      "low": 823.05,
      "asOf": "2026-12-21 04:18 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "collectedAt": "2026-12-21T18:18:15+09:00",
      "note": ""
    },
    {
      "id": "eurkrw",
      "group": "환율",
      "name": "원/유로 (EUR)",
      "unit": "원",
      "value": 1425.62,
      "change": -8.16,
      "changePct": -0.57,
      "open": 1434.45,
      "high": 1435.34,
      "low": 1422.23,
      "asOf": "2026-12-21 04:18 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "collectedAt": "2026-12-21T18:18:15+09:00",
      "note": ""
    },
    {
      "id": "us10y",
      "group": "채권금리",
      "name": "미국 국채 10년",
      "unit": "%",
      "value": 4.989,
      "change": 0.01,
      "changePct": "확인 필요",
      "open": 4.981,
      "high": 4.989,
      "low": 4.971,
      "asOf": "2026-12-21 04:17 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "collectedAt": "2026-12-21T18:18:15+09:00",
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
      "collectedAt": "2026-12-21T18:18:15+09:00",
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
      "collectedAt": "2026-12-21T18:18:15+09:00",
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
      "collectedAt": "2026-12-21T18:18:15+09:00",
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
      "collectedAt": "2026-12-21T18:18:15+09:00",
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
      "value": 3662.5,
      "change": -15.4,
      "changePct": -0.42,
      "open": 3677.9,
      "high": 3708,
      "low": 3657.5,
      "asOf": "2026-12-21 04:08 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "collectedAt": "2026-12-21T18:18:15+09:00",
      "note": ""
    },
    {
      "id": "silver",
      "group": "원자재",
      "name": "은",
      "unit": "달러/oz",
      "value": 42.85,
      "change": -0.29,
      "changePct": -0.67,
      "open": 43.04,
      "high": 43.84,
      "low": 42.72,
      "asOf": "2026-12-21 04:07 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "collectedAt": "2026-12-21T18:18:15+09:00",
      "note": ""
    },
    {
      "id": "wti",
      "group": "원자재",
      "name": "WTI 유가",
      "unit": "달러/배럴",
      "value": 81.07,
      "change": -0.18,
      "changePct": -0.22,
      "open": 81.58,
      "high": 81.98,
      "low": 81.01,
      "asOf": "2026-12-21 04:03 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "collectedAt": "2026-12-21T18:18:15+09:00",
      "note": ""
    },
    {
      "id": "btc",
      "group": "암호화폐",
      "name": "비트코인",
      "unit": "달러",
      "value": 45399,
      "change": -1180.75,
      "changePct": -2.53,
      "open": 46548.5,
      "high": 46681.14,
      "low": 45240.4,
      "asOf": "2026-12-21 04:18 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "collectedAt": "2026-12-21T18:18:15+09:00",
      "note": ""
    },
    {
      "id": "eth",
      "group": "암호화폐",
      "name": "이더리움",
      "unit": "달러",
      "value": 1497.27,
      "change": -47.65,
      "changePct": -3.08,
      "open": 1544.3,
      "high": 1549.2,
      "low": 1488.4,
      "asOf": "2026-12-21 04:18 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "collectedAt": "2026-12-21T18:18:15+09:00",
      "note": ""
    },
    {
      "id": "bnb",
      "group": "암호화폐",
      "name": "BNB",
      "unit": "달러",
      "value": 443.8,
      "change": -7.1,
      "changePct": -1.57,
      "open": 450.9,
      "high": 457.4,
      "low": 441.1,
      "asOf": "2026-12-21 18:18 시세 (한국 시간, 24시간 기준)",
      "source": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "ohlcSource": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "collectedAt": "2026-12-21T18:18:15+09:00",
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
      "collectedAt": "2026-12-21T18:18:15+09:00",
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
      "collectedAt": "2026-12-21T18:18:15+09:00",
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
      "collectedAt": "2026-12-21T18:18:15+09:00",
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
      "collectedAt": "2026-12-21T18:18:15+09:00",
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
      "collectedAt": "2026-12-21T18:18:15+09:00",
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
      "collectedAt": "2026-12-21T18:18:15+09:00",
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
      "collectedAt": "2026-12-21T18:18:15+09:00",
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
      "collectedAt": "2026-12-21T18:18:15+09:00",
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
      "collectedAt": "2026-12-21T18:18:15+09:00",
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
      "collectedAt": "2026-12-21T18:18:15+09:00",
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
      "asOf": "2026-12-21 18:18 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "collectedAt": "2026-12-21T18:18:15+09:00",
      "note": "",
      "marketCap": "1,086조 2,386억원"
    },
    {
      "id": "kr-000660",
      "group": "한국 시총 TOP 10",
      "name": "2. SK하이닉스",
      "unit": "원",
      "value": 1247000,
      "change": 22000,
      "changePct": 1.8,
      "open": 1225000,
      "high": 1260000,
      "low": 1202000,
      "decimals": 0,
      "asOf": "2026-12-21 18:17 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "collectedAt": "2026-12-21T18:18:15+09:00",
      "note": "",
      "marketCap": "881조 3,785억원"
    },
    {
      "id": "kr-402340",
      "group": "한국 시총 TOP 10",
      "name": "3. SK스퀘어",
      "unit": "원",
      "value": 733000,
      "change": 21000,
      "changePct": 2.95,
      "open": 716000,
      "high": 742000,
      "low": 705000,
      "decimals": 0,
      "asOf": "2026-12-21 18:17 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "collectedAt": "2026-12-21T18:18:15+09:00",
      "note": "",
      "marketCap": "96조 7,003억원"
    },
    {
      "id": "kr-373220",
      "group": "한국 시총 TOP 10",
      "name": "4. LG에너지솔루션",
      "unit": "원",
      "value": 353000,
      "change": 500,
      "changePct": 0.14,
      "open": 351500,
      "high": 360500,
      "low": 348500,
      "decimals": 0,
      "asOf": "2026-12-21 18:18 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "collectedAt": "2026-12-21T18:18:15+09:00",
      "note": "",
      "marketCap": "82조 6,020억원"
    },
    {
      "id": "kr-009150",
      "group": "한국 시총 TOP 10",
      "name": "5. 삼성전기",
      "unit": "원",
      "value": 999000,
      "change": 22000,
      "changePct": 2.25,
      "open": 981000,
      "high": 1004000,
      "low": 967000,
      "decimals": 0,
      "asOf": "2026-12-21 18:17 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "collectedAt": "2026-12-21T18:18:15+09:00",
      "note": "",
      "marketCap": "74조 6,190억원"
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
      "asOf": "2026-12-21 18:17 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "collectedAt": "2026-12-21T18:18:15+09:00",
      "note": "",
      "marketCap": "66조 4,314억원"
    },
    {
      "id": "kr-005380",
      "group": "한국 시총 TOP 10",
      "name": "7. 현대차",
      "unit": "원",
      "value": 317500,
      "change": 45000,
      "changePct": 16.51,
      "open": 274000,
      "high": 317500,
      "low": 273500,
      "decimals": 0,
      "asOf": "2026-12-21 18:17 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "collectedAt": "2026-12-21T18:18:15+09:00",
      "note": "",
      "marketCap": "64조 6,006억원"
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
      "asOf": "2026-12-21 18:18 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "collectedAt": "2026-12-21T18:18:15+09:00",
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
      "asOf": "2026-12-21 18:17 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/028260"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/028260"
      },
      "collectedAt": "2026-12-21T18:18:15+09:00",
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
      "asOf": "2026-12-21 18:15 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "collectedAt": "2026-12-21T18:18:15+09:00",
      "note": "",
      "marketCap": "49조 6,918억원"
    }
  ],
  "news": [
    {
      "title": "원/달러 1,332.4원 마감, 5.7원 하락…장중 1,344원 찍었다가 1,330원대 안착",
      "press": "CBC뉴스",
      "url": "https://news.google.com/rss/articles/CBMiaEFVX3lxTE9fVWs2bkFqOG9aMGZkTjVLMHRYQWJsT2hLbnlmVVYzam00dlhpM210UkVSaFF4U19SY0oxMmlNaUxkWC1LcloxanB5S09lVzVjenMyUmcwRUVqVzhtLUx6UWdjblNMdzB5?oc=5",
      "publishedAt": "2026-12-21",
      "collectedAt": "2026-12-21T18:18:15+09:00"
    },
    {
      "title": "[마감시황] 코스피 2.72% 급등해 5290.34 마감…산타랠리 기대감 고조",
      "press": "폴리뉴스 Polinews",
      "url": "https://news.google.com/rss/articles/CBMibkFVX3lxTE9zanRYVTVDS2NuWExuaTVJVHRfdGJtbGdzeG9uR3c5Q0FSNHo4NlI3cnBmNFRUcVZjQVJPZmdhUzNmRTJWMGk5RGZqNzlQbzlrZmw2YlY3M0VzeGowRXlXU1IwUS1YUmItRVI2b1N3?oc=5",
      "publishedAt": "2026-12-21",
      "collectedAt": "2026-12-21T18:18:15+09:00"
    },
    {
      "title": "[마감시황] 코스피, 기관 매수에 2.72% 상승...5290선 회복",
      "press": "한양경제",
      "url": "https://news.google.com/rss/articles/CBMickFVX3lxTFA4WVNKdXVNb0ctTnRRVHE1Q09uMXFaMTc2eGVMTjlERHJiUTFHZkJtQzZGTjUzMWx3YlYxTTZxRkN3eUFiZy1ydlRjWXdqQlppUlgxME9Bd0M4RlpoVndnU3ppcmZ4SHFST1ZRYldLbEVTUQ?oc=5",
      "publishedAt": "2026-12-21",
      "collectedAt": "2026-12-21T18:18:15+09:00"
    },
    {
      "title": "코스피, 뉴욕증시 훈풍·수출 호조에 5290 마감…현대차 15% 급등",
      "press": "더나은미래",
      "url": "https://news.google.com/rss/articles/CBMiUkFVX3lxTE9pOWtBRjJkMkFNcWktZFEyaW5CWHBGbXlnQ2tVMi1OTWxSOXVmckVWeFlHNkVnWGswUlQydGkzMFlCQVFsNG1DR0loaUdsUDU0ZUE?oc=5",
      "publishedAt": "2026-12-21",
      "collectedAt": "2026-12-21T18:18:15+09:00"
    },
    {
      "title": "[1221마감체크] 코스피, 美 증시 훈풍·역대 최대 수출에 2.72% 급등... 5290선 마감",
      "press": "인포스탁데일리",
      "url": "https://news.google.com/rss/articles/CBMidkFVX3lxTE9DSlh5TXRvTUxhT0liUlNjUFVUSWhPMWhUT0VvQzBDbko4UVQtd0hOSnlKNWNXOGpvWUlzaFRmZzMxem1nWTVKbEU2Tmd1MDJWUE5iSGduQTBtdVNyMzZUOUtvOFpTSzRlR0VKLVpKU2VhekJYbFE?oc=5",
      "publishedAt": "2026-12-21",
      "collectedAt": "2026-12-21T18:18:15+09:00"
    },
    {
      "title": "[증시마감] 코스피 2.72% 급등…기관 1.3조원 매수에 반도체·자동차주 동반 강세",
      "press": "https://www.ppss.kr/",
      "url": "https://news.google.com/rss/articles/CBMiZEFVX3lxTE5nanBoaHhsZ1RHODVOdDlRZ09fd0lsM2tOR1JPeGMxQzJIcXVxUUZ4dVFVOEhFM3ZjbjczN09DOF9PSkE2bDhQRGVxeHYtYW5xOXU4dzFBbDIzZWVlYWpOUTBvU0Y?oc=5",
      "publishedAt": "2026-12-21",
      "collectedAt": "2026-12-21T18:18:15+09:00"
    },
    {
      "title": "코스피, 2.72% 상승한 5,290.34 마감…원·달러 환율, 3거래일 연속 하락",
      "press": "청년일보",
      "url": "https://news.google.com/rss/articles/CBMiakFVX3lxTE1tS25CMHVNNWpJc0NrZFA4YTBVaEpDVktHV1gzVFl3WkRVRFJvMk5aa3dsY3FIdV9hdzFQQ2pnSnNCVnFKQzN5M29BSkRzUUJ3b3kwUF9xMzBqWXlGQzNNQ05aa3hSWnpIR0E?oc=5",
      "publishedAt": "2026-12-21",
      "collectedAt": "2026-12-21T18:18:15+09:00"
    },
    {
      "title": "코스피, 기관 순매수에 5290선 급등 마감",
      "press": "한국금융경제신문",
      "url": "https://news.google.com/rss/articles/CBMibEFVX3lxTE9mdDFxRTFPdXZKX0RteFR6OUdZWXF0YUFianVqajFwaW9tX2xpUThTcVdxUE9rbVlWb0Npd2JQcElnY0FMSHdKZzc0Qk14YXUxQTY5TlRCNjRCNmEzYUtrM3VwMmJpeGpCdmNzbNIBcEFVX3lxTE9OZmFBVG9xdHZpdjh0UDhJWDdQT21hT2gtZlBENEZxaGM3UFFKc3pVY1pGQ3dSSWZjQzRBTWZmSmFCb1hqT19fYmNsRXVGaUF0akZuMzhKLXZrc0ZjVzFWcFh3aTRLaDBZem1GYmgwMEM?oc=5",
      "publishedAt": "2026-12-21",
      "collectedAt": "2026-12-21T18:18:15+09:00"
    },
    {
      "title": "[KDF 시황] 산타랠리 기대 키운 코스피… 현대차 15% '로봇 선물'에 5290 마감",
      "press": "한국면세뉴스",
      "url": "https://news.google.com/rss/articles/CBMiakFVX3lxTE9JbDVZRlZBVkdKTnZtTTB1eGVZS0J5QTYyVWdCY0RsZWxSUF9hWXRqcm9ST2VwblNjVW04N0FiR3lhZzZwZGk1WWo0SVRoTW0xSmZhWkZrbmpTR1FHdmpqM0FjYmQ0ZXROSkE?oc=5",
      "publishedAt": "2026-12-21",
      "collectedAt": "2026-12-21T18:18:15+09:00"
    },
    {
      "title": "亞 증시 산뜻한 월요일…닛케이 1.58% 상승 마감 [Asia오전]",
      "press": "머니투데이",
      "url": "https://news.google.com/rss/articles/CBMiaEFVX3lxTE5LWU5sX1pVUUJTQ1ZFMXoxdmpwdnE1XzU2Zi1jSDJ1Z3J6a0ZmN2FMaGQzZk0zVUstenZkMjZSdVRmTU0wYU40OEdESFRkZXZobnZ3RTlHX1lid0J0TzBoYnBtVXZsMk9m0gFuQVVfeXFMTW93Q3U0aFRKZUVleDhzdDl0eVR6QmdTcEVRM2pOQnhjNzhGanRESmRhV1JUTnBnYnR4T1pIa0N6MmlpckxJczcwSzJld250RHpiaHNPVWVmUHM2ekNJR0EwbHpuRHJBYWVsbW4xUFE?oc=5",
      "publishedAt": "2026-12-21",
      "collectedAt": "2026-12-21T18:18:15+09:00"
    },
    {
      "title": "[마감시황]코스피, 오후 상승 폭 키워 2.72% 올라…5,290.34 마감",
      "press": "남도일보",
      "url": "https://news.google.com/rss/articles/CBMibEFVX3lxTFBndlNMOGxiYWt6VHB4bWJGdjdJTTVlSXpuMzVHaDJtaC0zay1xV3dkX21JWDRNelpMX29LVWltNFh3WU05aVBldkFTZG9icW5oRjl0ZDYtakJlQThoUWFtaFNfWEgtYU9sMVQwetIBcEFVX3lxTE0tSDF0NWJlNzVDekcyMGdWY1djdmE4amIydnFtZXlZeEc1b3gxZHRSd3NqMnJqLXh6NTRMNlkzRk9QQ0tCcGtVTWRfWFpjeUlfak9Oa1VmWmRZbnVMUXpVOWJhRHNKbHJMU1hpN1podEw?oc=5",
      "publishedAt": "2026-12-21",
      "collectedAt": "2026-12-21T18:18:15+09:00"
    },
    {
      "title": "[마감시황]코스피, 139.86포인트 오른 5290.34 마감…반도체 강세에 현대차 15% 급등",
      "press": "TWIG",
      "url": "https://news.google.com/rss/articles/CBMiY0FVX3lxTE11dkcta0JoU2d2ODhOZHpEaFBORkxDaldoMmliZ0xDZ19SQWdpeEhVaE5ScjctQy1XME0zOG9zc3hwaVNQMmdBbFE0MUI2aEFMd295NGhfSy1CR3hjT1VCUXVfdw?oc=5",
      "publishedAt": "2026-12-21",
      "collectedAt": "2026-12-21T18:18:15+09:00"
    },
    {
      "title": "Salesforce (CRM), Why Is The Market Looking Closer Now?",
      "press": "Simply Wall St",
      "url": "https://news.google.com/rss/articles/CBMiuAFBVV95cUxQUFk3UUFtVG5YOVA1UllXc2F1ODVGcE1LZFNZalRqZF9MTkdwamNIUGRGTnNYemJlY2EtMHh3NWFxc2FaNVVuUUR0aWExSVFxY3lUVXFMblNOMVp3RmtGSEhBc0k2TjZKamlCcTQtWFhmMDB3d2ZGeWxCNEZCV0xKb1ZvZng4UTBkN25ycVBkM09Sc2ZrZXlJaFRueFV0S1VfLVFMRDVBZEJObEZvdURKQ0dYNVE3Y2NQ0gG-AUFVX3lxTFBGclQ1WUREZjRDcHZ4X0FnNnp5aUJTWGVuQkoxN2pMQmxBemViem1aelRGaFhRMjdkQ0J5NVVHZEF5RzdtcC1FX3N5aTdKLWlHdFp5cm5zVEJKRVRWRHY3WjM1cTV6RFZnMy1TeE0wR1l1RVZUTC1RVlVZRFJIRG5aYUM4SDRuN3RadTJUeTlPd3FuTmYzdkxwZVFCbGh0MG9kZ3p4Xy1USV9sT05TdUFEamY5SzhvMENmTE1VS3c?oc=5",
      "publishedAt": "2026-12-21",
      "collectedAt": "2026-12-21T18:18:15+09:00"
    },
    {
      "title": "CoreWeave Stock Is Up 40% in 4 Days. Short Sellers Are Still Circling",
      "press": "24/7 Wall St.",
      "url": "https://news.google.com/rss/articles/CBMisAFBVV95cUxPZXhaemJnOU5WM1N2ZjZkMkU4c0VqQ2ZNMHByMW5TcUFuNTZYR3gwU3RYd3M5dUwybDFMMVJ6RDZJWEptd2dwRVZIeldEWktIRHAxZlFSRmRvQlp3UlA5bXdsUUNKUXZpaFpnYUYwNEo1RjhMYzZSUlhaRE5Sc1J4RlhDNHYxb0dQZk1pd0NVd0lvaTZhWmVlczBjNjFxNkRjcFEtNmhSaWZDSXNSR0hXeA?oc=5",
      "publishedAt": "2026-12-20",
      "collectedAt": "2026-12-21T18:18:15+09:00"
    },
    {
      "title": "Bill Ackman Owns 30 Million Uber Shares. Jim Cramer Says Avoid the Stock as Waymo and Tesla Robotaxis Close In",
      "press": "24/7 Wall St.",
      "url": "https://news.google.com/rss/articles/CBMi6AFBVV95cUxQcDZfdEFyYU0tb0RpYTlYZjZJT0xpQjJUZnc5Y0NWbFJqWFV2R1NseTJGaXBzOVV3RW4yZ3JpRF9XM2ZGQUZhbXpNSmRSU0gyZnlJcWRjaEM2eE9ZWnBDZDNFN3ZKam9QX0JyOEZiUlVDUVdyRUhfbm5DM3cwV0xYU19WajlVcnJiTVowNFJRajlFTXByQ2ZBQzQycnNMZVdBdXloaFdhWHBiTHF2QmZ2ZklULVB5OVhFUTl1SlROUHRpU3RuOWJxRTU0QXBNaEVCMW1aaUZIVFdzLS01SFJwZkdwZk5XckxR?oc=5",
      "publishedAt": "2026-12-20",
      "collectedAt": "2026-12-21T18:18:15+09:00"
    }
  ]
};
