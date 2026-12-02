// 시황 현황판 숫자 파일 (GitHub Actions가 5분마다 자동 생성)
// - 시세: CNBC 시세 데이터(지연 시세일 수 있음), 뉴스: Google 뉴스 RSS
// - 가져오지 못한 지표는 이전 값을 그대로 두며, 그 값의 asOf·collectedAt이 함께 남는다.
window.MARKET_DATA = {
  "generatedAt": "2026-12-02T21:24:22+09:00",
  "metrics": [
    {
      "id": "kospi",
      "group": "주식",
      "name": "코스피",
      "unit": "pt",
      "value": 5348.86,
      "change": 64.28,
      "changePct": 1.22,
      "open": 5383.17,
      "high": 5461.1,
      "low": 5307.91,
      "asOf": "2026-12-02 종가 (한국 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KS11"
      },
      "collectedAt": "2026-12-02T21:24:22+09:00",
      "note": ""
    },
    {
      "id": "kosdaq",
      "group": "주식",
      "name": "코스닥",
      "unit": "pt",
      "value": 732.2,
      "change": 0.48,
      "changePct": 0.07,
      "open": 740.56,
      "high": 749.84,
      "low": 729.75,
      "asOf": "2026-12-02 종가 (한국 시간 기준)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.KQ11"
      },
      "collectedAt": "2026-12-02T21:24:22+09:00",
      "note": ""
    },
    {
      "id": "sp500",
      "group": "주식",
      "name": "S&P 500",
      "unit": "pt",
      "value": 7404.2,
      "change": 59.47,
      "changePct": 0.81,
      "open": 7368.47,
      "high": 7417.36,
      "low": 7350.23,
      "asOf": "2026-12-01 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.SPX"
      },
      "collectedAt": "2026-12-02T21:24:22+09:00",
      "note": ""
    },
    {
      "id": "nasdaq",
      "group": "주식",
      "name": "나스닥 종합",
      "unit": "pt",
      "value": 24800.05,
      "change": 320.84,
      "changePct": 1.31,
      "open": 24566.44,
      "high": 24841.78,
      "low": 24491.31,
      "asOf": "2026-12-01 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.IXIC"
      },
      "collectedAt": "2026-12-02T21:24:22+09:00",
      "note": ""
    },
    {
      "id": "dow",
      "group": "주식",
      "name": "다우 존스",
      "unit": "pt",
      "value": 50935.33,
      "change": 111.6,
      "changePct": 0.22,
      "open": 50771.17,
      "high": 51070.89,
      "low": 50703.33,
      "asOf": "2026-12-01 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/.DJI"
      },
      "collectedAt": "2026-12-02T21:24:22+09:00",
      "note": ""
    },
    {
      "id": "usdkrw",
      "group": "환율",
      "name": "원/달러",
      "unit": "원",
      "value": 1327.52,
      "change": 0.19,
      "changePct": 0.01,
      "open": 1327.21,
      "high": 1328.9,
      "low": 1323.65,
      "asOf": "2026-12-02 07:24 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "collectedAt": "2026-12-02T21:24:22+09:00",
      "note": ""
    },
    {
      "id": "gold",
      "group": "원자재",
      "name": "금",
      "unit": "달러/oz",
      "value": 3649.1,
      "change": 34.4,
      "changePct": 0.95,
      "open": 3619.5,
      "high": 3649.1,
      "low": 3583.5,
      "asOf": "2026-12-02 07:13 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "collectedAt": "2026-12-02T21:24:22+09:00",
      "note": ""
    },
    {
      "id": "wti",
      "group": "원자재",
      "name": "WTI 유가",
      "unit": "달러/배럴",
      "value": 87.88,
      "change": 1.47,
      "changePct": 1.7,
      "open": 86.35,
      "high": 87.97,
      "low": 86.03,
      "asOf": "2026-12-02 07:14 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "collectedAt": "2026-12-02T21:24:22+09:00",
      "note": ""
    },
    {
      "id": "us10y",
      "group": "채권",
      "name": "미 국채 10년 금리",
      "unit": "%",
      "value": 5.064,
      "change": 0.01,
      "changePct": "확인 필요",
      "open": 5.066,
      "high": 5.076,
      "low": 5.052,
      "asOf": "2026-12-02 07:24 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "collectedAt": "2026-12-02T21:24:22+09:00",
      "note": "금리는 등락률 미사용"
    },
    {
      "id": "btc",
      "group": "암호화폐",
      "name": "비트코인",
      "unit": "달러",
      "value": 60018.75,
      "change": -387.25,
      "changePct": -0.64,
      "open": 60413.4,
      "high": 60640.64,
      "low": 59478.25,
      "asOf": "2026-12-02 07:24 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "collectedAt": "2026-12-02T21:24:22+09:00",
      "note": ""
    },
    {
      "id": "us-aapl",
      "group": "미국 시총 TOP 10",
      "name": "1. 애플 · AAPL",
      "unit": "달러",
      "value": 351.19,
      "change": -2.81,
      "changePct": -0.79,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-01 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AAPL"
      },
      "collectedAt": "2026-12-02T21:24:22+09:00",
      "note": "",
      "marketCap": "5.10조 달러"
    },
    {
      "id": "us-nvda",
      "group": "미국 시총 TOP 10",
      "name": "2. 엔비디아 · NVDA",
      "unit": "달러",
      "value": 156.42,
      "change": 3.87,
      "changePct": 2.54,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-01 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/NVDA"
      },
      "collectedAt": "2026-12-02T21:24:22+09:00",
      "note": "",
      "marketCap": "3.77조 달러"
    },
    {
      "id": "us-googl",
      "group": "미국 시총 TOP 10",
      "name": "3. 알파벳 · GOOGL",
      "unit": "달러",
      "value": 299.98,
      "change": 4.81,
      "changePct": 1.63,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-01 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/GOOGL"
      },
      "collectedAt": "2026-12-02T21:24:22+09:00",
      "note": "",
      "marketCap": "3.60조 달러"
    },
    {
      "id": "us-msft",
      "group": "미국 시총 TOP 10",
      "name": "4. 마이크로소프트 · MSFT",
      "unit": "달러",
      "value": 475.46,
      "change": -11.74,
      "changePct": -2.41,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-01 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/MSFT"
      },
      "collectedAt": "2026-12-02T21:24:22+09:00",
      "note": "",
      "marketCap": "3.53조 달러"
    },
    {
      "id": "us-amzn",
      "group": "미국 시총 TOP 10",
      "name": "5. 아마존 · AMZN",
      "unit": "달러",
      "value": 262.48,
      "change": 3.74,
      "changePct": 1.45,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-01 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AMZN"
      },
      "collectedAt": "2026-12-02T21:24:22+09:00",
      "note": "",
      "marketCap": "2.84조 달러"
    },
    {
      "id": "us-meta",
      "group": "미국 시총 TOP 10",
      "name": "6. 메타 · META",
      "unit": "달러",
      "value": 647.97,
      "change": 14.5,
      "changePct": 2.29,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-01 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/META"
      },
      "collectedAt": "2026-12-02T21:24:22+09:00",
      "note": "",
      "marketCap": "1.68조 달러"
    },
    {
      "id": "us-tsla",
      "group": "미국 시총 TOP 10",
      "name": "7. 테슬라 · TSLA",
      "unit": "달러",
      "value": 424.46,
      "change": 10.73,
      "changePct": 2.59,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-01 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/TSLA"
      },
      "collectedAt": "2026-12-02T21:24:22+09:00",
      "note": "",
      "marketCap": "1.68조 달러"
    },
    {
      "id": "us-avgo",
      "group": "미국 시총 TOP 10",
      "name": "8. 브로드컴 · AVGO",
      "unit": "달러",
      "value": 341.86,
      "change": 17.56,
      "changePct": 5.41,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-01 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/AVGO"
      },
      "collectedAt": "2026-12-02T21:24:22+09:00",
      "note": "",
      "marketCap": "1.63조 달러"
    },
    {
      "id": "us-lly",
      "group": "미국 시총 TOP 10",
      "name": "9. 일라이 릴리 · LLY",
      "unit": "달러",
      "value": 1376.94,
      "change": -17.38,
      "changePct": -1.25,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-01 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/LLY"
      },
      "collectedAt": "2026-12-02T21:24:22+09:00",
      "note": "",
      "marketCap": "1.29조 달러"
    },
    {
      "id": "us-brkb",
      "group": "미국 시총 TOP 10",
      "name": "10. 버크셔 해서웨이 · BRK.B",
      "unit": "달러",
      "value": 573.72,
      "change": -0.4,
      "changePct": -0.07,
      "open": "확인 필요",
      "high": "확인 필요",
      "low": "확인 필요",
      "asOf": "2026-12-01 종가",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BRK.B"
      },
      "collectedAt": "2026-12-02T21:24:22+09:00",
      "note": "",
      "marketCap": "1.24조 달러"
    }
  ],
  "news": [
    {
      "title": "[마감시황] 전력기기주 급등…코스피 5거래일 연속 상승",
      "press": "자본시장뉴스",
      "url": "https://news.google.com/rss/articles/CBMiZ0FVX3lxTE9TSjhsQmRCZVhXVXRhM3FwUXNWR2hjTGVTUENoY01fVk8yVGVqNS1yQVd0ZHd4WUViNEdXUUM5ekU3OTVfZmF2YlNDTFhLaE9Ta0pDZktGUDBVTUJ1SlM5MUEzUXRSNEk?oc=5",
      "publishedAt": "2026-12-02",
      "collectedAt": "2026-12-02T21:24:22+09:00"
    },
    {
      "title": "[KDF 시황] 코스피 1.22% 상승 마감… 5거래일 연속 올라 5300선 회복",
      "press": "한국면세뉴스",
      "url": "https://news.google.com/rss/articles/CBMiakFVX3lxTE5LX3VTNEhySW9yaVRHalVsR2FqUFZXaG1nLWdYeXhDSThfRllQX09IZko4UTczV3o5MVQ0bWNOcWNsajBCWS1ycHhqdzV0WDlGMENxVkFlRzhzeXVROFBtbTA0d3ljMDVaTUE?oc=5",
      "publishedAt": "2026-12-02",
      "collectedAt": "2026-12-02T21:24:22+09:00"
    },
    {
      "title": "[마감시황] 12/02 AI 투심·전력설비 강세에 코스피 +1.22%",
      "press": "네이버 프리미엄콘텐츠",
      "url": "https://news.google.com/rss/articles/CBMikAFBVV95cUxNckt3bFNLOEhQa2hVbWVDRm0yN2syNWNoNndOdzRoWFhUQVRmUWlmRVVqVW1QTFdnUkUzR1dvdF9zS3FpUTlIaGNzM1drYlUyVGJHUWZtc1RsTk1RZ2xHNkZNN3Fldi1aNF9qMU9ZZXV1X1VFV1Nrcnlsb2J6X3pwRDJFSWdSMFNsZVc2Q3JQWEc?oc=5",
      "publishedAt": "2026-12-02",
      "collectedAt": "2026-12-02T21:24:22+09:00"
    },
    {
      "title": "[마감시황] 코스피, 외국인 매수에 5거래일 연속 상승…5340선 회복",
      "press": "뉴스핌",
      "url": "https://news.google.com/rss/articles/CBMiXEFVX3lxTFB6ckZLRVE0OUphTVphUF9XUFV0LWRyejF4T0tydEdCd1FiQ1JZT3FaQWZMaVNKZlMwLUI1THdRel8zcGRhZnp5ZUI0LW9ld0RnZmwwMDVPVk55ZHha?oc=5",
      "publishedAt": "2026-12-02",
      "collectedAt": "2026-12-02T21:24:22+09:00"
    },
    {
      "title": "Wall Street extends gains as AI stocks continue recovery",
      "press": "سانا",
      "url": "https://news.google.com/rss/articles/CBMiTEFVX3lxTFBTSDcxT3FHaEFnUDdVOVZQQnVUaHREaElTN2YyZEpQUEpQTEdDenBSbm5iVGJjeVRMSWcwMzZ1QTVrTzIzbnhpQ2VlYV8?oc=5",
      "publishedAt": "2026-12-02",
      "collectedAt": "2026-12-02T21:24:22+09:00"
    },
    {
      "title": "Wall St ends higher as bruised AI trade steadies",
      "press": "Reuters",
      "url": "https://news.google.com/rss/articles/CBMilgFBVV95cUxON1NSa1RqZS13R240YVRnWWlXQzVtdDVnVmh0dU5IZ3hfWnpNdk1WdThCU0Y5U0JaY3JxS0xLdl9ZX09oY0tqY0dhb0oxNURPd3B5S2N2c3F0bHg4dWVIZTFUZ29ZRVhQb3I2cXVfMXhSTHNPbWFSZXpqRjRuRXNHWm9TaFZiUnh2UjliS3NKSFVlRW04Umc?oc=5",
      "publishedAt": "2026-12-01",
      "collectedAt": "2026-12-02T21:24:22+09:00"
    }
  ]
};
