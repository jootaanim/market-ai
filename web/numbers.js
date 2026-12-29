// 시황 현황판 숫자 파일 (GitHub Actions가 5분마다 자동 생성)
// - 시세: CNBC 시세 데이터(지연 시세일 수 있음), 뉴스: Google 뉴스 RSS
// - 가져오지 못한 지표는 이전 값을 그대로 두며, 그 값의 asOf·collectedAt이 함께 남는다.
window.MARKET_DATA = {
  "generatedAt": "2026-12-29T16:03:52+09:00",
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
      "collectedAt": "2026-12-29T16:03:52+09:00",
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
      "collectedAt": "2026-12-29T16:03:52+09:00",
      "note": ""
    },
    {
      "id": "sp500",
      "group": "주식",
      "name": "S&P 500",
      "unit": "pt",
      "value": 7418.97,
      "change": -11.96,
      "changePct": -0.16,
      "open": 7395,
      "high": 7422.55,
      "low": 7379.1,
      "asOf": "2026-12-28 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "collectedAt": "2026-12-29T16:03:52+09:00",
      "note": ""
    },
    {
      "id": "nasdaq",
      "group": "주식",
      "name": "나스닥 종합",
      "unit": "pt",
      "value": 25090.63,
      "change": -96.52,
      "changePct": -0.38,
      "open": 25031.82,
      "high": 25107.08,
      "low": 24879.4,
      "asOf": "2026-12-28 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "collectedAt": "2026-12-29T16:03:52+09:00",
      "note": ""
    },
    {
      "id": "dow",
      "group": "주식",
      "name": "다우 존스",
      "unit": "pt",
      "value": 50481.92,
      "change": -57.23,
      "changePct": -0.11,
      "open": 50455.94,
      "high": 50549.64,
      "low": 50309.73,
      "asOf": "2026-12-28 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "collectedAt": "2026-12-29T16:03:52+09:00",
      "note": ""
    },
    {
      "id": "ndx",
      "group": "주식",
      "name": "나스닥 100",
      "unit": "pt",
      "value": 27924.63,
      "change": -78.88,
      "changePct": -0.28,
      "open": 27814.03,
      "high": 27949.28,
      "low": 27651.71,
      "asOf": "2026-12-28 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.NDX"
      },
      "collectedAt": "2026-12-29T16:03:52+09:00",
      "note": ""
    },
    {
      "id": "usdkrw",
      "group": "환율",
      "name": "원/달러 (USD)",
      "unit": "원",
      "value": 1331,
      "change": -7.63,
      "changePct": -0.57,
      "open": 1339,
      "high": 1339.2,
      "low": 1328.8,
      "asOf": "2026-12-29 02:03 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "collectedAt": "2026-12-29T16:03:52+09:00",
      "note": ""
    },
    {
      "id": "jpykrw",
      "group": "환율",
      "name": "원/엔 (100엔)",
      "unit": "원",
      "value": 817.82,
      "change": -4.59,
      "changePct": -0.56,
      "open": 822.63,
      "high": 823.35,
      "low": 816.51,
      "asOf": "2026-12-29 02:03 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/JPYKRW%3D"
      },
      "collectedAt": "2026-12-29T16:03:52+09:00",
      "note": ""
    },
    {
      "id": "eurkrw",
      "group": "환율",
      "name": "원/유로 (EUR)",
      "unit": "원",
      "value": 1419.64,
      "change": -8.41,
      "changePct": -0.59,
      "open": 1427.92,
      "high": 1428.93,
      "low": 1417.4,
      "asOf": "2026-12-29 02:03 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/EURKRW%3D"
      },
      "collectedAt": "2026-12-29T16:03:52+09:00",
      "note": ""
    },
    {
      "id": "us10y",
      "group": "채권금리",
      "name": "미국 국채 10년",
      "unit": "%",
      "value": 5.068,
      "change": 0.032,
      "changePct": "확인 필요",
      "open": 5.028,
      "high": 5.07,
      "low": 5.024,
      "asOf": "2026-12-29 02:03 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "collectedAt": "2026-12-29T16:03:52+09:00",
      "note": "금리는 등락률 미사용"
    },
    {
      "id": "kr3y",
      "group": "채권금리",
      "name": "한국 국고채 3년",
      "unit": "%",
      "value": 3.511,
      "change": 0.055,
      "changePct": "확인 필요",
      "open": 3.472,
      "high": 3.52,
      "low": 3.472,
      "asOf": "2026-12-29 15:49 시세 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/marketindex/bond/KR3YT%3DRR"
      },
      "collectedAt": "2026-12-29T16:03:52+09:00",
      "note": "금리는 등락률 미사용"
    },
    {
      "id": "krcorp3y",
      "group": "채권금리",
      "name": "한국 회사채 3년 (AA-)",
      "unit": "%",
      "value": 4.139,
      "change": -0.004,
      "changePct": "확인 필요",
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-28 일별 금리 (한국은행)",
      "source": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "ohlcSource": {
        "name": "한국은행 ECOS",
        "url": "https://ecos.bok.or.kr/"
      },
      "collectedAt": "2026-12-29T16:03:52+09:00",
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
      "collectedAt": "2026-12-29T16:03:52+09:00",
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
      "collectedAt": "2026-12-29T16:03:52+09:00",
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
      "value": 3629.7,
      "change": 26.6,
      "changePct": 0.74,
      "open": 3609.2,
      "high": 3632.6,
      "low": 3605.5,
      "asOf": "2026-12-29 01:53 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "collectedAt": "2026-12-29T16:03:52+09:00",
      "note": ""
    },
    {
      "id": "silver",
      "group": "원자재",
      "name": "은",
      "unit": "달러/oz",
      "value": 42.69,
      "change": 0.79,
      "changePct": 1.89,
      "open": 42.12,
      "high": 42.78,
      "low": 42.06,
      "asOf": "2026-12-29 01:53 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40SI.1"
      },
      "collectedAt": "2026-12-29T16:03:52+09:00",
      "note": ""
    },
    {
      "id": "wti",
      "group": "원자재",
      "name": "WTI 유가",
      "unit": "달러/배럴",
      "value": 80.46,
      "change": 0.57,
      "changePct": 0.71,
      "open": 80.12,
      "high": 81.03,
      "low": 79.91,
      "asOf": "2026-12-29 01:53 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "collectedAt": "2026-12-29T16:03:52+09:00",
      "note": ""
    },
    {
      "id": "btc",
      "group": "암호화폐",
      "name": "비트코인",
      "unit": "달러",
      "value": 48846,
      "change": 232.25,
      "changePct": 0.48,
      "open": 48621.62,
      "high": 49238.5,
      "low": 48424.75,
      "asOf": "2026-12-29 02:03 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "collectedAt": "2026-12-29T16:03:52+09:00",
      "note": ""
    },
    {
      "id": "eth",
      "group": "암호화폐",
      "name": "이더리움",
      "unit": "달러",
      "value": 1568.96,
      "change": 15.68,
      "changePct": 1.01,
      "open": 1553.74,
      "high": 1584.88,
      "low": 1550.61,
      "asOf": "2026-12-29 02:03 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/ETH.CB%3D"
      },
      "collectedAt": "2026-12-29T16:03:52+09:00",
      "note": ""
    },
    {
      "id": "bnb",
      "group": "암호화폐",
      "name": "BNB",
      "unit": "달러",
      "value": 462,
      "change": 3.6,
      "changePct": 0.79,
      "open": 458.4,
      "high": 464.8,
      "low": 451.6,
      "asOf": "2026-12-29 16:03 시세 (한국 시간, 24시간 기준)",
      "source": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "ohlcSource": {
        "name": "바이낸스",
        "url": "https://www.binance.com/en/trade/BNB_USDT"
      },
      "collectedAt": "2026-12-29T16:03:52+09:00",
      "note": "USDT 기준 시세"
    },
    {
      "id": "us-aapl",
      "group": "미국 시총 TOP 10",
      "name": "1. 애플 · AAPL",
      "unit": "달러",
      "value": 343.76,
      "change": -1.91,
      "changePct": -0.55,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-28 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "collectedAt": "2026-12-29T16:03:52+09:00",
      "note": "",
      "marketCap": "5.00조 달러"
    },
    {
      "id": "us-googl",
      "group": "미국 시총 TOP 10",
      "name": "2. 알파벳 · GOOGL",
      "unit": "달러",
      "value": 290.16,
      "change": -2.75,
      "changePct": -0.94,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-28 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "collectedAt": "2026-12-29T16:03:52+09:00",
      "note": "",
      "marketCap": "3.48조 달러"
    },
    {
      "id": "us-msft",
      "group": "미국 시총 TOP 10",
      "name": "3. 마이크로소프트 · MSFT",
      "unit": "달러",
      "value": 463.73,
      "change": -2.9,
      "changePct": -0.62,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-28 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "collectedAt": "2026-12-29T16:03:52+09:00",
      "note": "",
      "marketCap": "3.44조 달러"
    },
    {
      "id": "us-nvda",
      "group": "미국 시총 TOP 10",
      "name": "4. 엔비디아 · NVDA",
      "unit": "달러",
      "value": 141.85,
      "change": 0.02,
      "changePct": 0.01,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-28 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "collectedAt": "2026-12-29T16:03:52+09:00",
      "note": "",
      "marketCap": "3.40조 달러"
    },
    {
      "id": "us-amzn",
      "group": "미국 시총 TOP 10",
      "name": "5. 아마존 · AMZN",
      "unit": "달러",
      "value": 274.04,
      "change": -0.17,
      "changePct": -0.06,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-28 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "collectedAt": "2026-12-29T16:03:52+09:00",
      "note": "",
      "marketCap": "2.96조 달러"
    },
    {
      "id": "us-avgo",
      "group": "미국 시총 TOP 10",
      "name": "6. 브로드컴 · AVGO",
      "unit": "달러",
      "value": 404.12,
      "change": 5.74,
      "changePct": 1.44,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-28 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "collectedAt": "2026-12-29T16:03:52+09:00",
      "note": "",
      "marketCap": "1.93조 달러"
    },
    {
      "id": "us-meta",
      "group": "미국 시총 TOP 10",
      "name": "7. 메타 · META",
      "unit": "달러",
      "value": 729.11,
      "change": -7.78,
      "changePct": -1.06,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-28 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "collectedAt": "2026-12-29T16:03:52+09:00",
      "note": "",
      "marketCap": "1.89조 달러"
    },
    {
      "id": "us-tsla",
      "group": "미국 시총 TOP 10",
      "name": "8. 테슬라 · TSLA",
      "unit": "달러",
      "value": 385.83,
      "change": -7.69,
      "changePct": -1.95,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-28 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "collectedAt": "2026-12-29T16:03:52+09:00",
      "note": "",
      "marketCap": "1.52조 달러"
    },
    {
      "id": "us-brkb",
      "group": "미국 시총 TOP 10",
      "name": "9. 버크셔 해서웨이 · BRK.B",
      "unit": "달러",
      "value": 589.19,
      "change": 1.35,
      "changePct": 0.23,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-28 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "collectedAt": "2026-12-29T16:03:52+09:00",
      "note": "",
      "marketCap": "1.27조 달러"
    },
    {
      "id": "us-lly",
      "group": "미국 시총 TOP 10",
      "name": "10. 일라이 릴리 · LLY",
      "unit": "달러",
      "value": 1346.24,
      "change": -3.57,
      "changePct": -0.26,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-28 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "collectedAt": "2026-12-29T16:03:52+09:00",
      "note": "",
      "marketCap": "1.27조 달러"
    },
    {
      "id": "kr-005930",
      "group": "한국 시총 TOP 10",
      "name": "1. 삼성전자",
      "unit": "원",
      "value": 180700,
      "change": 2000,
      "changePct": 1.12,
      "open": 178700,
      "high": 181800,
      "low": 176400,
      "decimals": 0,
      "asOf": "2026-12-29 16:03 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005930"
      },
      "collectedAt": "2026-12-29T16:03:52+09:00",
      "note": "",
      "marketCap": "1,056조 4,225억원"
    },
    {
      "id": "kr-000660",
      "group": "한국 시총 TOP 10",
      "name": "2. SK하이닉스",
      "unit": "원",
      "value": 1161000,
      "change": 27000,
      "changePct": 2.38,
      "open": 1141000,
      "high": 1183000,
      "low": 1125000,
      "decimals": 0,
      "asOf": "2026-12-29 16:03 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/000660"
      },
      "collectedAt": "2026-12-29T16:03:52+09:00",
      "note": "",
      "marketCap": "820조 5,937억원"
    },
    {
      "id": "kr-402340",
      "group": "한국 시총 TOP 10",
      "name": "3. SK스퀘어",
      "unit": "원",
      "value": 707000,
      "change": 17000,
      "changePct": 2.46,
      "open": 696000,
      "high": 722000,
      "low": 690000,
      "decimals": 0,
      "asOf": "2026-12-29 16:03 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/402340"
      },
      "collectedAt": "2026-12-29T16:03:52+09:00",
      "note": "",
      "marketCap": "93조 2,703억원"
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
      "asOf": "2026-12-29 16:03 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/373220"
      },
      "collectedAt": "2026-12-29T16:03:52+09:00",
      "note": "",
      "marketCap": "82조 4,850억원"
    },
    {
      "id": "kr-207940",
      "group": "한국 시총 TOP 10",
      "name": "5. 삼성바이오로직스",
      "unit": "원",
      "value": 1457000,
      "change": -7000,
      "changePct": -0.48,
      "open": 1468000,
      "high": 1479000,
      "low": 1437000,
      "decimals": 0,
      "asOf": "2026-12-29 16:03 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/207940"
      },
      "collectedAt": "2026-12-29T16:03:52+09:00",
      "note": "",
      "marketCap": "70조 7,533억원"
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
      "asOf": "2026-12-29 16:03 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/009150"
      },
      "collectedAt": "2026-12-29T16:03:52+09:00",
      "note": "",
      "marketCap": "68조 6,435억원"
    },
    {
      "id": "kr-005380",
      "group": "한국 시총 TOP 10",
      "name": "7. 현대차",
      "unit": "원",
      "value": 317500,
      "change": 6500,
      "changePct": 2.09,
      "open": 313000,
      "high": 323500,
      "low": 308500,
      "decimals": 0,
      "asOf": "2026-12-29 16:03 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/005380"
      },
      "collectedAt": "2026-12-29T16:03:52+09:00",
      "note": "",
      "marketCap": "64조 6,006억원"
    },
    {
      "id": "kr-032830",
      "group": "한국 시총 TOP 10",
      "name": "8. 삼성생명",
      "unit": "원",
      "value": 274000,
      "change": -500,
      "changePct": -0.18,
      "open": 272000,
      "high": 280500,
      "low": 269500,
      "decimals": 0,
      "asOf": "2026-12-29 16:03 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/032830"
      },
      "collectedAt": "2026-12-29T16:03:52+09:00",
      "note": "",
      "marketCap": "54조 8,000억원"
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
      "asOf": "2026-12-29 16:03 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/068270"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/068270"
      },
      "collectedAt": "2026-12-29T16:03:52+09:00",
      "note": "",
      "marketCap": "51조 9,969억원"
    },
    {
      "id": "kr-105560",
      "group": "한국 시총 TOP 10",
      "name": "10. KB금융",
      "unit": "원",
      "value": 144800,
      "change": 1300,
      "changePct": 0.91,
      "open": 143800,
      "high": 145100,
      "low": 141700,
      "decimals": 0,
      "asOf": "2026-12-29 16:03 장중 (한국 시간)",
      "source": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "ohlcSource": {
        "name": "네이버 증권",
        "url": "https://m.stock.naver.com/domestic/stock/105560"
      },
      "collectedAt": "2026-12-29T16:03:52+09:00",
      "note": "",
      "marketCap": "51조 3,588억원"
    }
  ],
  "news": [
    {
      "title": "(마감시황) 코스피, 개인 저가 매수에 5,230선 회복…코스닥도 3%대 상승",
      "press": "뉴스투데이",
      "url": "https://news.google.com/rss/articles/CBMiXkFVX3lxTE5LUUNJRUJVQzRpeGNZTHBCLVhTVHl6MDNNUklxSWE1YU1DOEExcVJDLUhyNHE5alhBLTlTVXBfV1BlSDRBcGp6ekpaUmJleG5KLXNXRXFncEFnbVVVZXc?oc=5",
      "publishedAt": "2026-12-29",
      "collectedAt": "2026-12-29T16:03:52+09:00"
    },
    {
      "title": "[마감시황] 美 쿠바 공습에도 저가매수 유입…코스피 1.93% 상승",
      "press": "뉴스핌",
      "url": "https://news.google.com/rss/articles/CBMiXEFVX3lxTE9LeG1hNWFHZGVaSERPTFowbHJhZXFnNzhfYjB4SkpHY1dmemhIUlY1ZVpfMWR1Mk1WZElwSEt2Mk1tYVVHV2xMcEdZQ2dWbGNrdWJJYjdQbW9nVUpt?oc=5",
      "publishedAt": "2026-12-29",
      "collectedAt": "2026-12-29T16:03:52+09:00"
    },
    {
      "title": "[마감시황] 쿠바 공습·반도체 규제·배당락 '겹악재' 넘은 코스피",
      "press": "중앙이코노미뉴스",
      "url": "https://news.google.com/rss/articles/CBMickFVX3lxTE8xQ0NmbzA2dW5FVWRvUVNMYmtzR3dFZHdqVVp0RzRmSTl2Tmc2Z3h1MkxxU3ZMWG5VLXZhUkh0bllPUUZzeHJZUU16RmNjM0wteDl3VktXSTFaVzJDSDVGMTRiR29zVk9YX1FNdFRlWUZKZw?oc=5",
      "publishedAt": "2026-12-29",
      "collectedAt": "2026-12-29T16:03:52+09:00"
    },
    {
      "title": "[마감시황] 코스피, 쿠바 공습·배당락 딛고 5200선 회복…코스닥 3%↑",
      "press": "아주경제",
      "url": "https://news.google.com/rss/articles/CBMiWkFVX3lxTE4wVWNtS1BrbjNvX0FZdjVRb010US1DOE1vbVlJalZpRVF2ZUdxYlFzMEV6cnlhRDdid0luekxrZ3RNTGVuV3BBNTRUVlBOTjFucHAwSGgxWU5Qdw?oc=5",
      "publishedAt": "2026-12-29",
      "collectedAt": "2026-12-29T16:03:52+09:00"
    },
    {
      "title": "[마감시황] 美 쿠바 공습 여파 제한적⋯코스피 1.93% 올라 5230선 회복",
      "press": "브릿지경제",
      "url": "https://news.google.com/rss/articles/CBMiWkFVX3lxTE01aGQ1aVZHWTMxRnV4ZTBteTdxbnFHamRxdXhIWEtxbnNTR0tDX2xrNkFJMm9BbEZfUzFUdFhrUHROdXk1dzhVejh0YldCeERnekRYUmxFV0J2Zw?oc=5",
      "publishedAt": "2026-12-29",
      "collectedAt": "2026-12-29T16:03:52+09:00"
    },
    {
      "title": "코스피, 쿠바 공습·배당락에도 1.9% 반등…5200선 회복 [MTN 마감시황]",
      "press": "MTN 머니투데이방송",
      "url": "https://news.google.com/rss/articles/CBMiX0FVX3lxTE12Z1BRWXBLMmU2aTJTcGVjUWtjeW15eEZnb0VtUEwycl9BZmZLaUp3clpueVFFWjUxUWhmR3lHMDRBdmxFbkF1WFZYYU9GN1pEeHE5c2RVaTdCazZjZ3pj?oc=5",
      "publishedAt": "2026-12-29",
      "collectedAt": "2026-12-29T16:03:52+09:00"
    },
    {
      "title": "쿠바 공습 다음날…원·달러, 5.5원 내린 1330.3원 마감(종합)",
      "press": "뉴시스",
      "url": "https://news.google.com/rss/articles/CBMiYEFVX3lxTE1MWHJvUlM4bVFQXzctd1B3M21rWXcxV3MzME84LXZGWEVid19GMWxhaHRGQm5wRkRoQkZYR29NR0pOTEIyeTJ3VXllN3RwS2MtMVdOSmVScDJYWmxnbHJ0NtIBeEFVX3lxTFBrWFZnTW9aTXdvWVhKN3Z6NFR6TWxfSW5xcnRoNHNFUXFnd2pjN2hpNENpZUpCMml6YmFJR2lJbU8yd1VlUWxOcTRkR0ZILTFObFVPdnN1b0N2WVoyWkIxVTQ1S1dVZzBoaGtQOXNEQXpyOW1GX0d3UQ?oc=5",
      "publishedAt": "2026-12-29",
      "collectedAt": "2026-12-29T16:03:52+09:00"
    },
    {
      "title": "배당락에도 살아난 매수세...코스피 5200선 회복 [마감시황]",
      "press": "매일일보",
      "url": "https://news.google.com/rss/articles/CBMiZEFVX3lxTFB1eWNaTGx5VTlBQm85cFY3LVhIcTZnblV3N0p1MUVoRnd2aWNKZzAwV2pLM1dKcERkVHBBYm9FUW82TnN6MFBOeXNSZ1h0ZTVGQVNGWFNPb2E0dk9MZno3M0pQQ3I?oc=5",
      "publishedAt": "2026-12-29",
      "collectedAt": "2026-12-29T16:03:52+09:00"
    },
    {
      "title": "[외환] 원·달러 환율 1330.3원 마감···5.5원↓",
      "press": "서울파이낸스",
      "url": "https://news.google.com/rss/articles/CBMiakFVX3lxTFB5NGx5Vy1zUzFTQVJEbmZVVEEwUUJXXzZjZDdiUDZSZmVmc2I2YXFvQ3VabmRPeDNNbDI0dGtiMkhrWjM5aTRfZHVhbjNQNV8yRDRnTVZBMlAwZ0ZLN1QwOUZnN29zaTdaV3c?oc=5",
      "publishedAt": "2026-12-29",
      "collectedAt": "2026-12-29T16:03:52+09:00"
    },
    {
      "title": "[마감시황] 코스피, 개인 매수세에 5200선 회복…삼전·닉스 반등",
      "press": "블록미디어",
      "url": "https://news.google.com/rss/articles/CBMiWEFVX3lxTE52cTVSV0JyRm95NV9IQVRETWxtU0Z3S1lEbG9HNDZOaUVGODJlLUUzT3lSNEYwWVg0R1Q3WU91NWthRVNEUXBib3VsV0VlNFE0WW9WTEtmWFY?oc=5",
      "publishedAt": "2026-12-29",
      "collectedAt": "2026-12-29T16:03:52+09:00"
    },
    {
      "title": "[시황발자국] 12월 29일(화) 장마감 시황 : 코스피 5,238(+1.93%)·코스닥 761(+3.26%) 강한 반등! 배당락일 태양광·2차전지·방산 폭등",
      "press": "네이버 프리미엄콘텐츠",
      "url": "https://news.google.com/rss/articles/CBMiiAFBVV95cUxOZDR1UlQxTjZfTHVlNjBLMlN2d0NPTzNueko5WlVGcXdIT2pnRDBwZDdtVkJwazh4bzY4SGdYMEZRZG5KU3RsdVZ5WUJZcWg1Y2hnc2NLQzVHbEFZckNiTndjU1JxX0F2Q0hORTNDR2tNd3puRFpETmFnckdEbGtGNktoWGJpZWFS?oc=5",
      "publishedAt": "2026-12-29",
      "collectedAt": "2026-12-29T16:03:52+09:00"
    },
    {
      "title": "[속보]원·달러 환율, 5.5원 내린 1330.3원 마감",
      "press": "뉴시스",
      "url": "https://news.google.com/rss/articles/CBMiYEFVX3lxTE40XzBCdEQ2dWlPOHNIblZwSDdPbW9GcmR4NTEwU3pqTWVFdUxOYjd0TjhONlV2UW9neGpsWjdjRjN4S2p3cUM1dmJYeVZGVFJCb25NSWNPaVJObjZ4MURxeQ?oc=5",
      "publishedAt": "2026-12-29",
      "collectedAt": "2026-12-29T16:03:52+09:00"
    },
    {
      "title": "Wall Street ends lower as Cuba attack dampens risk appetite",
      "press": "Reuters",
      "url": "https://news.google.com/rss/articles/CBMitwFBVV95cUxNSnB6SzNjajdYZS1iR2hxaEt6bktJenVidkRrQ3BKVU5xeTJROWJNTlVkMnhPdnFlYjNrSlBFaFpORE1sMEU4ZTdtMzRIY2pxZ3RuU2FVSTktQ0pYa1FrREZ6XzNGclFUS01nd3RXbkhEbS1QZ2c0SFlTN1VxQnhUYXdNRF82WV9ZMndwR01rYnN4RzJSQ2pzVXZMMnQzdUZIcDhxazluTUhkUzJKcEQ2Qzg1clp6Y00?oc=5",
      "publishedAt": "2026-12-29",
      "collectedAt": "2026-12-29T16:03:52+09:00"
    },
    {
      "title": "U.S. Market Close | Wall Street Closes Lower, Dollar Strengthens as Commodities Fall",
      "press": "TradingView",
      "url": "https://news.google.com/rss/articles/CBMi2wFBVV95cUxOX3NqS2JPZUQ2SGxPc2VzWWE4YmYwRWhVOG5aRkV0ZjRDSlVrWmtRMU9UWFdnMjNBRzE1Q3hUUnNzVjI0UlpHNDZReHRvUlJIUDRxTFVYRjYyLTdsR1NzbldpS204UXgzYVA4TDg5RW9RNXMwekhUcWtVOHFYeEVDZGZjRmF2R2g4amFJWkhJaXgzNS1UNGpqTWdMamFxb2NlbXVNWDdUSEJnMVRSWWRKT2hyQzNHeTZIQ3lsODFtYzV2c3R3em9qaGVzbkhSS085allGTGkxOXRTd1E?oc=5",
      "publishedAt": "2026-12-29",
      "collectedAt": "2026-12-29T16:03:52+09:00"
    },
    {
      "title": "Wall Street stocks fall amid Cuba strikes, tech losses",
      "press": "The Business Journal",
      "url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE5xYlJnY3pSQktlTEl6UHFjbl9SVF8xUDN1LWhEd0p5TzlDN1Z5dGFZdVFQaWVDcWNDQzBuRXJpRXVzY29oanZDZWNyS0tWUnJLV19hTi1yZjFNV2ZQNGhSeTZiN3lkTldRajNkQVBONkU?oc=5",
      "publishedAt": "2026-12-29",
      "collectedAt": "2026-12-29T16:03:52+09:00"
    }
  ]
};
