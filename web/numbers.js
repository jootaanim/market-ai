// 시황 현황판 숫자 파일 (GitHub Actions가 5분마다 자동 생성)
// - 시세: CNBC 시세 데이터(지연 시세일 수 있음), 뉴스: Google 뉴스 RSS
// - 가져오지 못한 지표는 이전 값을 그대로 두며, 그 값의 asOf·collectedAt이 함께 남는다.
window.MARKET_DATA = {
  "generatedAt": "2026-12-22T01:44:23+09:00",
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
      "collectedAt": "2026-12-22T01:44:23+09:00",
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
      "collectedAt": "2026-12-22T01:44:23+09:00",
      "note": ""
    },
    {
      "id": "sp500",
      "group": "주식",
      "name": "S&P 500",
      "unit": "pt",
      "value": 7326.94,
      "change": 25.61,
      "changePct": 0.35,
      "open": 7345.25,
      "high": 7366.67,
      "low": 7320.84,
      "asOf": "2026-12-21 11:44 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "collectedAt": "2026-12-22T01:44:23+09:00",
      "note": ""
    },
    {
      "id": "nasdaq",
      "group": "주식",
      "name": "나스닥 종합",
      "unit": "pt",
      "value": 24909.73,
      "change": 21.55,
      "changePct": 0.09,
      "open": 25069.1,
      "high": 25174.38,
      "low": 24891.29,
      "asOf": "2026-12-21 11:44 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "collectedAt": "2026-12-22T01:44:23+09:00",
      "note": ""
    },
    {
      "id": "dow",
      "group": "주식",
      "name": "다우 존스",
      "unit": "pt",
      "value": 49725.96,
      "change": 151.33,
      "changePct": 0.31,
      "open": 49717.33,
      "high": 49931.82,
      "low": 49660.75,
      "asOf": "2026-12-21 11:44 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "collectedAt": "2026-12-22T01:44:23+09:00",
      "note": ""
    },
    {
      "id": "ndx",
      "group": "주식",
      "name": "나스닥 100",
      "unit": "pt",
      "value": 27720.65,
      "change": -106.12,
      "changePct": -0.38,
      "open": 27916.17,
      "high": 28038.6,
      "low": 27682.31,
      "asOf": "2026-12-21 11:44 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "collectedAt": "2026-12-22T01:44:23+09:00",
      "note": ""
    },
    {
      "id": "usdkrw",
      "group": "환율",
      "name": "원/달러 (USD)",
      "unit": "원",
      "value": 1334.78,
      "change": -8.25,
      "changePct": -0.61,
      "open": 1344.3,
      "high": 1344.78,
      "low": 1331.74,
      "asOf": "2026-12-21 11:44 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "collectedAt": "2026-12-22T01:44:23+09:00",
      "note": ""
    },
    {
      "id": "jpykrw",
      "group": "환율",
      "name": "원/엔 (100엔)",
      "unit": "원",
      "value": 825.67,
      "change": -5.22,
      "changePct": -0.63,
      "open": 831.1,
      "high": 831.51,
      "low": 823.05,
      "asOf": "2026-12-21 11:44 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "collectedAt": "2026-12-22T01:44:23+09:00",
      "note": ""
    },
    {
      "id": "eurkrw",
      "group": "환율",
      "name": "원/유로 (EUR)",
      "unit": "원",
      "value": 1427.81,
      "change": -5.97,
      "changePct": -0.42,
      "open": 1434.45,
      "high": 1435.34,
      "low": 1422.23,
      "asOf": "2026-12-21 11:44 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "collectedAt": "2026-12-22T01:44:23+09:00",
      "note": ""
    },
    {
      "id": "us10y",
      "group": "채권금리",
      "name": "미국 국채 10년",
      "unit": "%",
      "value": 5.007,
      "change": 0.028,
      "changePct": "확인 필요",
      "open": 4.981,
      "high": 5.032,
      "low": 4.971,
      "asOf": "2026-12-21 11:44 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "collectedAt": "2026-12-22T01:44:23+09:00",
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
      "collectedAt": "2026-12-22T01:44:23+09:00",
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
      "collectedAt": "2026-12-22T01:44:23+09:00",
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
      "collectedAt": "2026-12-22T01:44:23+09:00",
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
      "collectedAt": "2026-12-22T01:44:23+09:00",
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
      "value": 3644.5,
      "change": -33.4,
      "changePct": -0.91,
      "open": 3677.9,
      "high": 3708,
      "low": 3629.4,
      "asOf": "2026-12-21 11:34 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "collectedAt": "2026-12-22T01:44:23+09:00",
      "note": ""
    },
    {
      "id": "silver",
      "group": "원자재",
      "name": "은",
      "unit": "달러/oz",
      "value": 42.33,
      "change": -0.81,
      "changePct": -1.88,
      "open": 43.04,
      "high": 43.84,
      "low": 42.1,
      "asOf": "2026-12-21 11:34 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "collectedAt": "2026-12-22T01:44:23+09:00",
      "note": ""
    },
    {
      "id": "wti",
      "group": "원자재",
      "name": "WTI 유가",
      "unit": "달러/배럴",
      "value": 81.87,
      "change": 0.62,
      "changePct": 0.76,
      "open": 81.58,
      "high": 82.73,
      "low": 81.01,
      "asOf": "2026-12-21 11:28 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "collectedAt": "2026-12-22T01:44:23+09:00",
      "note": ""
    },
    {
      "id": "btc",
      "group": "암호화폐",
      "name": "비트코인",
      "unit": "달러",
      "value": 45153.5,
      "change": -1426.25,
      "changePct": -3.06,
      "open": 46548.5,
      "high": 46681.14,
      "low": 44615.25,
      "asOf": "2026-12-21 11:44 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "collectedAt": "2026-12-22T01:44:23+09:00",
      "note": ""
    },
    {
      "id": "eth",
      "group": "암호화폐",
      "name": "이더리움",
      "unit": "달러",
      "value": 1478.54,
      "change": -66.38,
      "changePct": -4.3,
      "open": 1544.3,
      "high": 1549.2,
      "low": 1468.45,
      "asOf": "2026-12-21 11:44 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "collectedAt": "2026-12-22T01:44:23+09:00",
      "note": ""
    },
    {
      "id": "bnb",
      "group": "암호화폐",
      "name": "BNB",
      "unit": "달러",
      "value": 441,
      "change": -9.2,
      "changePct": -2.04,
      "open": 450.2,
      "high": 454.6,
      "low": 436.4,
      "asOf": "2026-12-22 01:44 시세 (한국 시간, 24시간 기준)",
      "source": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "ohlcSource": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "collectedAt": "2026-12-22T01:44:23+09:00",
      "note": "USDT 기준 시세"
    },
    {
      "id": "us-aapl",
      "group": "미국 시총 TOP 10",
      "name": "1. 애플 · AAPL",
      "unit": "달러",
      "value": 339.69,
      "change": 1.93,
      "changePct": 0.57,
      "open": 336.2,
      "high": 341.92,
      "low": 336,
      "asOf": "2026-12-21 11:44 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "collectedAt": "2026-12-22T01:44:23+09:00",
      "note": "",
      "marketCap": "4.94조 달러"
    },
    {
      "id": "us-googl",
      "group": "미국 시총 TOP 10",
      "name": "2. 알파벳 · GOOGL",
      "unit": "달러",
      "value": 291.17,
      "change": 8.68,
      "changePct": 3.07,
      "open": 294.53,
      "high": 296.69,
      "low": 291.06,
      "asOf": "2026-12-21 11:44 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "collectedAt": "2026-12-22T01:44:23+09:00",
      "note": "",
      "marketCap": "3.49조 달러"
    },
    {
      "id": "us-msft",
      "group": "미국 시총 TOP 10",
      "name": "3. 마이크로소프트 · MSFT",
      "unit": "달러",
      "value": 463.88,
      "change": 11.73,
      "changePct": 2.59,
      "open": 460.55,
      "high": 465.74,
      "low": 459.45,
      "asOf": "2026-12-21 11:44 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "collectedAt": "2026-12-22T01:44:23+09:00",
      "note": "",
      "marketCap": "3.44조 달러"
    },
    {
      "id": "us-nvda",
      "group": "미국 시총 TOP 10",
      "name": "4. 엔비디아 · NVDA",
      "unit": "달러",
      "value": 141.3,
      "change": 0.08,
      "changePct": 0.06,
      "open": 145.02,
      "high": 145.93,
      "low": 140.68,
      "asOf": "2026-12-21 11:44 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "collectedAt": "2026-12-22T01:44:23+09:00",
      "note": "",
      "marketCap": "3.39조 달러"
    },
    {
      "id": "us-amzn",
      "group": "미국 시총 TOP 10",
      "name": "5. 아마존 · AMZN",
      "unit": "달러",
      "value": 267.45,
      "change": 3.07,
      "changePct": 1.16,
      "open": 267.86,
      "high": 269.64,
      "low": 267.03,
      "asOf": "2026-12-21 11:44 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "collectedAt": "2026-12-22T01:44:23+09:00",
      "note": "",
      "marketCap": "2.89조 달러"
    },
    {
      "id": "us-meta",
      "group": "미국 시총 TOP 10",
      "name": "6. 메타 · META",
      "unit": "달러",
      "value": 728.91,
      "change": 16.45,
      "changePct": 2.31,
      "open": 725.08,
      "high": 735.88,
      "low": 722.59,
      "asOf": "2026-12-21 11:44 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "collectedAt": "2026-12-22T01:44:23+09:00",
      "note": "",
      "marketCap": "1.89조 달러"
    },
    {
      "id": "us-avgo",
      "group": "미국 시총 TOP 10",
      "name": "7. 브로드컴 · AVGO",
      "unit": "달러",
      "value": 391.97,
      "change": 1.64,
      "changePct": 0.42,
      "open": 393.81,
      "high": 403,
      "low": 391.11,
      "asOf": "2026-12-21 11:44 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "collectedAt": "2026-12-22T01:44:23+09:00",
      "note": "",
      "marketCap": "1.88조 달러"
    },
    {
      "id": "us-tsla",
      "group": "미국 시총 TOP 10",
      "name": "8. 테슬라 · TSLA",
      "unit": "달러",
      "value": 393.78,
      "change": 0.45,
      "changePct": 0.11,
      "open": 401.61,
      "high": 406.2,
      "low": 393.04,
      "asOf": "2026-12-21 11:44 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "collectedAt": "2026-12-22T01:44:23+09:00",
      "note": "",
      "marketCap": "1.56조 달러"
    },
    {
      "id": "us-brkb",
      "group": "미국 시총 TOP 10",
      "name": "9. 버크셔 해서웨이 · BRK.B",
      "unit": "달러",
      "value": 575.85,
      "change": -0.32,
      "changePct": -0.06,
      "open": 575.04,
      "high": 578.23,
      "low": 574.8,
      "asOf": "2026-12-21 11:44 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "collectedAt": "2026-12-22T01:44:23+09:00",
      "note": "",
      "marketCap": "1.24조 달러"
    },
    {
      "id": "us-lly",
      "group": "미국 시총 TOP 10",
      "name": "10. 일라이 릴리 · LLY",
      "unit": "달러",
      "value": 1304.82,
      "change": -10.18,
      "changePct": -0.77,
      "open": 1316.99,
      "high": 1319.55,
      "low": 1294.03,
      "asOf": "2026-12-21 11:44 장중 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "collectedAt": "2026-12-22T01:44:23+09:00",
      "note": "",
      "marketCap": "1.23조 달러"
    },
    {
      "id": "kr-005930",
      "group": "한국 시총 TOP 10",
      "name": "1. 삼성전자",
      "unit": "원",
      "value": 186200,
      "change": 8100,
      "changePct": 4.55,
      "open": 178600,
      "high": 187200,
      "low": 177300,
      "decimals": 0,
      "asOf": "2026-12-21 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "collectedAt": "2026-12-22T01:44:23+09:00",
      "note": "",
      "marketCap": "1,088조 5,771억원"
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
      "asOf": "2026-12-21 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "collectedAt": "2026-12-22T01:44:23+09:00",
      "note": "",
      "marketCap": "881조 3,785억원"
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
      "asOf": "2026-12-21 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "collectedAt": "2026-12-22T01:44:23+09:00",
      "note": "",
      "marketCap": "96조 8,322억원"
    },
    {
      "id": "kr-373220",
      "group": "한국 시총 TOP 10",
      "name": "4. LG에너지솔루션",
      "unit": "원",
      "value": 353500,
      "change": 1000,
      "changePct": 0.28,
      "open": 351500,
      "high": 360500,
      "low": 348500,
      "decimals": 0,
      "asOf": "2026-12-21 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "collectedAt": "2026-12-22T01:44:23+09:00",
      "note": "",
      "marketCap": "82조 7,190억원"
    },
    {
      "id": "kr-009150",
      "group": "한국 시총 TOP 10",
      "name": "5. 삼성전기",
      "unit": "원",
      "value": 1002000,
      "change": 25000,
      "changePct": 2.56,
      "open": 981000,
      "high": 1004000,
      "low": 967000,
      "decimals": 0,
      "asOf": "2026-12-21 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "collectedAt": "2026-12-22T01:44:23+09:00",
      "note": "",
      "marketCap": "74조 8,431억원"
    },
    {
      "id": "kr-207940",
      "group": "한국 시총 TOP 10",
      "name": "6. 삼성바이오로직스",
      "unit": "원",
      "value": 1371000,
      "change": -6000,
      "changePct": -0.44,
      "open": 1377000,
      "high": 1385000,
      "low": 1345000,
      "decimals": 0,
      "asOf": "2026-12-21 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "collectedAt": "2026-12-22T01:44:23+09:00",
      "note": "",
      "marketCap": "66조 5,771억원"
    },
    {
      "id": "kr-005380",
      "group": "한국 시총 TOP 10",
      "name": "7. 현대차",
      "unit": "원",
      "value": 320000,
      "change": 47500,
      "changePct": 17.43,
      "open": 274000,
      "high": 320500,
      "low": 273500,
      "decimals": 0,
      "asOf": "2026-12-21 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "collectedAt": "2026-12-22T01:44:23+09:00",
      "note": "",
      "marketCap": "65조 1,093억원"
    },
    {
      "id": "kr-032830",
      "group": "한국 시총 TOP 10",
      "name": "8. 삼성생명",
      "unit": "원",
      "value": 285000,
      "change": 20500,
      "changePct": 7.75,
      "open": 265500,
      "high": 287000,
      "low": 265500,
      "decimals": 0,
      "asOf": "2026-12-21 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "collectedAt": "2026-12-22T01:44:23+09:00",
      "note": "",
      "marketCap": "57조원"
    },
    {
      "id": "kr-028260",
      "group": "한국 시총 TOP 10",
      "name": "9. 삼성물산",
      "unit": "원",
      "value": 316500,
      "change": 21000,
      "changePct": 7.11,
      "open": 300000,
      "high": 319000,
      "low": 298000,
      "decimals": 0,
      "asOf": "2026-12-21 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/028260"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/028260"
      },
      "collectedAt": "2026-12-22T01:44:23+09:00",
      "note": "",
      "marketCap": "51조 3,260억원"
    },
    {
      "id": "kr-105560",
      "group": "한국 시총 TOP 10",
      "name": "10. KB금융",
      "unit": "원",
      "value": 139800,
      "change": 2300,
      "changePct": 1.67,
      "open": 138500,
      "high": 141000,
      "low": 138400,
      "decimals": 0,
      "asOf": "2026-12-21 종가 (한국 시간 기준)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "collectedAt": "2026-12-22T01:44:23+09:00",
      "note": "",
      "marketCap": "49조 5,853억원"
    }
  ],
  "news": [
    {
      "title": "[환율] 원·달러 환율 5.7원 내린 1332.4원 마감",
      "press": "시사 앤 뉴스",
      "url": "https://news.google.com/rss/articles/CBMiTEFVX3lxTFBOLU5fUV9SZjJPMUlBenlISmVVUlVxNXBmNlRoanFIMlZUcms2Vkc3OWNNTVBYZndBbG5rZENab0NlT2JuVk5NU1lDM04?oc=5",
      "publishedAt": "2026-12-21",
      "collectedAt": "2026-12-22T01:44:23+09:00"
    },
    {
      "title": "[마감시황] 코스피 5290.34…현대차 15.23% 급등",
      "press": "자본시장뉴스",
      "url": "https://news.google.com/rss/articles/CBMiaEFVX3lxTFBuR191azZHaXVKeXlGYWlDZmU4b2hMLU9INTZfbmNzdTJmYkhFb0k0Rk5HVnZubHFhenl5cFdfMnZ6MWU5cFNiVHRiOGQtMWVwSFlxcWI0X0twVTI0dlFXUFlQcG5GYmhz?oc=5",
      "publishedAt": "2026-12-21",
      "collectedAt": "2026-12-22T01:44:23+09:00"
    },
    {
      "title": "[외환] 환율 1332.4원 마감…달러 약세에 하락",
      "press": "자본시장뉴스",
      "url": "https://news.google.com/rss/articles/CBMiaEFVX3lxTE1lZGRsMjUwTnZyR2xOMFhxX3pEMXFUSTFjeXhtbzJMTlFEYnBTSkFULVBvZHVGTlFmejNKRFZaNWJoQmZvVWdJVWFhMXZpRGRLN3BhR3ppdm54R3lBcUlCaTVxV1d3SDRp?oc=5",
      "publishedAt": "2026-12-21",
      "collectedAt": "2026-12-22T01:44:23+09:00"
    },
    {
      "title": "[외환-마감] 코스피 상승·네고에 외인 선물 '팔자'…1,330원 초반대로",
      "press": "연합인포맥스",
      "url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE9ObW9saExoOFNpVXp2Skt2VzhMX2xKSDR0d2FzLWpiSUQyQ0ZKR0U2aktuZjdMTDRNQWVxSm1nakF1RU5fNVZzVFRzazNvQXhBbnlrbEc5bFNxMzIwSFNCWkRpLWdnbjBfUXFiZ1BseTfSAXRBVV95cUxQS2VCb3pocTQ2aTZMWG1wUFlGT1dZaW9PM2ppWHFGLW1aRjJQRlRjRGVBSXBTbWRURnp6aE01eUkxcVF3QS03aVEyMWZoRktfMm84ekZ3Q0d5eFBUY3MxRlV0cGw0NmJYWHVXQ0MtdTZMUHVzNw?oc=5",
      "publishedAt": "2026-12-21",
      "collectedAt": "2026-12-22T01:44:23+09:00"
    },
    {
      "title": "원/달러 1,332.4원 마감, 5.7원 하락…장중 1,344원 찍었다가 1,330원대 안착",
      "press": "CBC뉴스",
      "url": "https://news.google.com/rss/articles/CBMiaEFVX3lxTE9fVWs2bkFqOG9aMGZkTjVLMHRYQWJsT2hLbnlmVVYzam00dlhpM210UkVSaFF4U19SY0oxMmlNaUxkWC1LcloxanB5S09lVzVjenMyUmcwRUVqVzhtLUx6UWdjblNMdzB5?oc=5",
      "publishedAt": "2026-12-21",
      "collectedAt": "2026-12-22T01:44:23+09:00"
    },
    {
      "title": "[마감시황] 코스피 2.72% 급등해 5290.34 마감…산타랠리 기대감 고조",
      "press": "폴리뉴스 Polinews",
      "url": "https://news.google.com/rss/articles/CBMibkFVX3lxTE9zanRYVTVDS2NuWExuaTVJVHRfdGJtbGdzeG9uR3c5Q0FSNHo4NlI3cnBmNFRUcVZjQVJPZmdhUzNmRTJWMGk5RGZqNzlQbzlrZmw2YlY3M0VzeGowRXlXU1IwUS1YUmItRVI2b1N3?oc=5",
      "publishedAt": "2026-12-21",
      "collectedAt": "2026-12-22T01:44:23+09:00"
    },
    {
      "title": "현지시간 18일 뉴욕증시 3대지수 일제히 상승 마감 [투자 노하우]",
      "press": "SBS Biz",
      "url": "https://news.google.com/rss/articles/CBMiU0FVX3lxTE1uM3V6Y2Jqa1AtckVvaThMWWFaUTV0bDVwQ1lhY2ZmdDZQenA1blB2NXZoWW5WRVV1aVlZZmNJQjMzdmxpdmoyVGFOWW51WWtpVnBr0gFYQVVfeXFMTXhPcXlvVnNyMHpQRmVlT2UzQlp3bklVWWx1R2UzZUphVTlkT0luLWZYMnYxamd0XzlEc1FiTkZoVldhbE1aTnhYNTE0QXZFbmVhampQRFJhMw?oc=5",
      "publishedAt": "2026-12-21",
      "collectedAt": "2026-12-22T01:44:23+09:00"
    },
    {
      "title": "[마감시황] 코스피, 기관 매수에 2.72% 상승...5290선 회복",
      "press": "한양경제",
      "url": "https://news.google.com/rss/articles/CBMickFVX3lxTFA4WVNKdXVNb0ctTnRRVHE1Q09uMXFaMTc2eGVMTjlERHJiUTFHZkJtQzZGTjUzMWx3YlYxTTZxRkN3eUFiZy1ydlRjWXdqQlppUlgxME9Bd0M4RlpoVndnU3ppcmZ4SHFST1ZRYldLbEVTUQ?oc=5",
      "publishedAt": "2026-12-21",
      "collectedAt": "2026-12-22T01:44:23+09:00"
    },
    {
      "title": "코스피, 뉴욕증시 훈풍·수출 호조에 5290 마감…현대차 15% 급등",
      "press": "더나은미래",
      "url": "https://news.google.com/rss/articles/CBMiUkFVX3lxTE9pOWtBRjJkMkFNcWktZFEyaW5CWHBGbXlnQ2tVMi1OTWxSOXVmckVWeFlHNkVnWGswUlQydGkzMFlCQVFsNG1DR0loaUdsUDU0ZUE?oc=5",
      "publishedAt": "2026-12-21",
      "collectedAt": "2026-12-22T01:44:23+09:00"
    },
    {
      "title": "[1221마감체크] 코스피, 美 증시 훈풍·역대 최대 수출에 2.72% 급등... 5290선 마감",
      "press": "인포스탁데일리",
      "url": "https://news.google.com/rss/articles/CBMidkFVX3lxTE9DSlh5TXRvTUxhT0liUlNjUFVUSWhPMWhUT0VvQzBDbko4UVQtd0hOSnlKNWNXOGpvWUlzaFRmZzMxem1nWTVKbEU2Tmd1MDJWUE5iSGduQTBtdVNyMzZUOUtvOFpTSzRlR0VKLVpKU2VhekJYbFE?oc=5",
      "publishedAt": "2026-12-21",
      "collectedAt": "2026-12-22T01:44:23+09:00"
    },
    {
      "title": "[증시마감] 코스피 2.72% 급등…기관 1.3조원 매수에 반도체·자동차주 동반 강세",
      "press": "https://www.ppss.kr/",
      "url": "https://news.google.com/rss/articles/CBMiZEFVX3lxTE5nanBoaHhsZ1RHODVOdDlRZ09fd0lsM2tOR1JPeGMxQzJIcXVxUUZ4dVFVOEhFM3ZjbjczN09DOF9PSkE2bDhQRGVxeHYtYW5xOXU4dzFBbDIzZWVlYWpOUTBvU0Y?oc=5",
      "publishedAt": "2026-12-21",
      "collectedAt": "2026-12-22T01:44:23+09:00"
    },
    {
      "title": "코스피, 2.72% 상승한 5,290.34 마감…원·달러 환율, 3거래일 연속 하락",
      "press": "청년일보",
      "url": "https://news.google.com/rss/articles/CBMiakFVX3lxTE1tS25CMHVNNWpJc0NrZFA4YTBVaEpDVktHV1gzVFl3WkRVRFJvMk5aa3dsY3FIdV9hdzFQQ2pnSnNCVnFKQzN5M29BSkRzUUJ3b3kwUF9xMzBqWXlGQzNNQ05aa3hSWnpIR0E?oc=5",
      "publishedAt": "2026-12-21",
      "collectedAt": "2026-12-22T01:44:23+09:00"
    },
    {
      "title": "Wall Street's Christmas week brings early closes and key data",
      "press": "qz.com",
      "url": "https://news.google.com/rss/articles/CBMiiAFBVV95cUxNRnVQcE52cVdRNE1QdnNuUXg2RVVmUDVuamZhS2hzRkNPbkhMeXQxVXh3MTlxRFllZWhpTUYwQlcwN2Vwajd3bDF1TFpqdW1zM2xQanF2M0dYQWlkdmJOTC1zdUllNm5mOWhnNm9yY2dsbkswSTl4YUZiUWtSMjlwSWppTHJtSTAy?oc=5",
      "publishedAt": "2026-12-21",
      "collectedAt": "2026-12-22T01:44:23+09:00"
    },
    {
      "title": "Michael Burry Says He's Getting Close to Shorting Anthropic After a 27% Weekly Surge. Here's What It Means for a 65-Year-Old With $150,000 in ANT Stock",
      "press": "24/7 Wall St.",
      "url": "https://news.google.com/rss/articles/CBMimAJBVV95cUxORzVmbGQxZExGbVBLaHpLckxTT0I2R2plTG43dFlLWS1WRC1KYTRMYjdFTktrb1B4UnpBM2dKMUNDYmppenNPS1hVYTl3SWZxV2ZiM1B2ZzNHVWFhLXN3X05heUdIY0x4eHpXRms5MFQ0c3VmV0JjNG1hMnRSdjdJbDF3REJRdkVUejBUbTNHREJnQ0NjN2Y4RldfZjJvTzBoTHlzSDBwREtwNnlvZ2xUb0h0WVMxc2h0MWVTVW92eWUySXRHOVR5ZVZKc1JTYl9XZHYydkJNdlRvdExKcklzTndCWnB1MS1jTWMtYTR6blN0WkN6OTJjcUh0YzBuNERpRjB1LVpaa3plZWxEZTltSVdCdUd0bjhK?oc=5",
      "publishedAt": "2026-12-21",
      "collectedAt": "2026-12-22T01:44:23+09:00"
    },
    {
      "title": "Wall Street’s Santa Claus Rally Faces Inflation Test, Bitcoin Trails Stocks, ANT Shares Join Nasdaq-100 – 3 Charts To Watch This Week",
      "press": "TradingView",
      "url": "https://news.google.com/rss/articles/CBMimgJBVV95cUxPQ05fSVV5UFJGSnRYSWZ1VU5LLU1zNkNYNVRvZC1xeUpEUzZ3NHdwQkdWLTNTel9EYlhRSlpfdjRRNzdKVFY0d1N5dlF5bDlDRzV2cXJtYnJRM290ZWNya2RNOTl0WExNczhZdUdpeEVyWTZBMDhlaFhYN2hlUklDajg5TVFnUE8tSVRneHRWblMxZk9OWmtXNWVnQkpiTDZsdlFBTXBHZ044QTFZNl8wUi1jenVnUWZsNFJzdlR0N05Dc0V1VUFiMWtRQ0ZhMENmZ0xHRG9id21rMnBHYnd6VjAwR2NtX19TckJYSkJLdlJrVEIyd0lQQ3hYcWhFejRWRDdBSzBnRjVYOUhkX3hHNkVVZXdwcGxWOHc?oc=5",
      "publishedAt": "2026-12-21",
      "collectedAt": "2026-12-22T01:44:23+09:00"
    }
  ]
};
