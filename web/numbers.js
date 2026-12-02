// 시황 현황판 숫자 파일 (GitHub Actions가 5분마다 자동 생성)
// - 시세: CNBC 시세 데이터(지연 시세일 수 있음), 뉴스: Google 뉴스 RSS
// - 가져오지 못한 지표는 이전 값을 그대로 두며, 그 값의 asOf·collectedAt이 함께 남는다.
window.MARKET_DATA = {
  "generatedAt": "2026-12-02T21:11:12+09:00",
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
      "collectedAt": "2026-12-02T21:11:12+09:00",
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
      "collectedAt": "2026-12-02T21:11:12+09:00",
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
      "collectedAt": "2026-12-02T21:11:12+09:00",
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
      "collectedAt": "2026-12-02T21:11:12+09:00",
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
      "collectedAt": "2026-12-02T21:11:12+09:00",
      "note": ""
    },
    {
      "id": "usdkrw",
      "group": "환율",
      "name": "원/달러",
      "unit": "원",
      "value": 1326.72,
      "change": -0.61,
      "changePct": -0.05,
      "open": 1327.21,
      "high": 1328.9,
      "low": 1323.65,
      "asOf": "2026-12-02 07:11 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/KRW%3D"
      },
      "collectedAt": "2026-12-02T21:11:12+09:00",
      "note": ""
    },
    {
      "id": "gold",
      "group": "원자재",
      "name": "금",
      "unit": "달러/oz",
      "value": 3646.9,
      "change": 32.2,
      "changePct": 0.89,
      "open": 3619.5,
      "high": 3648,
      "low": 3583.5,
      "asOf": "2026-12-02 06:51 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40GC.1"
      },
      "collectedAt": "2026-12-02T21:11:12+09:00",
      "note": ""
    },
    {
      "id": "wti",
      "group": "원자재",
      "name": "WTI 유가",
      "unit": "달러/배럴",
      "value": 87.6,
      "change": 1.19,
      "changePct": 1.38,
      "open": 86.35,
      "high": 87.96,
      "low": 86.03,
      "asOf": "2026-12-02 07:01 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/%40CL.1"
      },
      "collectedAt": "2026-12-02T21:11:12+09:00",
      "note": ""
    },
    {
      "id": "us10y",
      "group": "채권",
      "name": "미 국채 10년 금리",
      "unit": "%",
      "value": 5.066,
      "change": 0.012,
      "changePct": "확인 필요",
      "open": 5.066,
      "high": 5.076,
      "low": 5.052,
      "asOf": "2026-12-02 07:11 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/US10Y"
      },
      "collectedAt": "2026-12-02T21:11:12+09:00",
      "note": "금리는 등락률 미사용"
    },
    {
      "id": "btc",
      "group": "암호화폐",
      "name": "비트코인",
      "unit": "달러",
      "value": 59963.39,
      "change": -442.61,
      "changePct": -0.73,
      "open": 60413.4,
      "high": 60640.64,
      "low": 59478.25,
      "asOf": "2026-12-02 07:11 시세 (뉴욕 시간)",
      "source": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "ohlcSource": {
        "name": "CNBC",
        "url": "https://www.cnbc.com/quotes/BTC.CB%3D"
      },
      "collectedAt": "2026-12-02T21:11:12+09:00",
      "note": ""
    }
  ],
  "news": [
    {
      "title": "[KDF 시황] 코스피 1.22% 상승 마감… 5거래일 연속 올라 5300선 회복",
      "press": "한국면세뉴스",
      "url": "https://news.google.com/rss/articles/CBMiakFVX3lxTE5LX3VTNEhySW9yaVRHalVsR2FqUFZXaG1nLWdYeXhDSThfRllQX09IZko4UTczV3o5MVQ0bWNOcWNsajBCWS1ycHhqdzV0WDlGMENxVkFlRzhzeXVROFBtbTA0d3ljMDVaTUE?oc=5",
      "publishedAt": "2026-12-02",
      "collectedAt": "2026-12-02T21:10:12+09:00"
    },
    {
      "title": "[마감시황] 12/02 AI 투심·전력설비 강세에 코스피 +1.22%",
      "press": "네이버 프리미엄콘텐츠",
      "url": "https://news.google.com/rss/articles/CBMikAFBVV95cUxNckt3bFNLOEhQa2hVbWVDRm0yN2syNWNoNndOdzRoWFhUQVRmUWlmRVVqVW1QTFdnUkUzR1dvdF9zS3FpUTlIaGNzM1drYlUyVGJHUWZtc1RsTk1RZ2xHNkZNN3Fldi1aNF9qMU9ZZXV1X1VFV1Nrcnlsb2J6X3pwRDJFSWdSMFNsZVc2Q3JQWEc?oc=5",
      "publishedAt": "2026-12-02",
      "collectedAt": "2026-12-02T21:10:12+09:00"
    },
    {
      "title": "[마감시황] 코스피, 외국인 매수에 5거래일 연속 상승…5340선 회복",
      "press": "뉴스핌",
      "url": "https://news.google.com/rss/articles/CBMiXEFVX3lxTFB6ckZLRVE0OUphTVphUF9XUFV0LWRyejF4T0tydEdCd1FiQ1JZT3FaQWZMaVNKZlMwLUI1THdRel8zcGRhZnp5ZUI0LW9ld0RnZmwwMDVPVk55ZHha?oc=5",
      "publishedAt": "2026-12-02",
      "collectedAt": "2026-12-02T21:10:12+09:00"
    },
    {
      "title": "[마감시황] 코스피 1.22% 오른 5348.86 마감…외국인 8055억원 순매수에 5거래일 연속 상승",
      "press": "폴리뉴스 Polinews",
      "url": "https://news.google.com/rss/articles/CBMibkFVX3lxTFBIVGpGb2VOUEpwMXZmMGhGLUlmZ0UtQk9XZGpkdktIMG1GTi1NeV95Z1A1Qm5HdUxKRTlDTmw1RWllMkNtSHdXNWJfVFVvSjVzT20zSTFIRGVCY29OSXI4U2x1ZVZXOGhwbnVUVVJB?oc=5",
      "publishedAt": "2026-12-02",
      "collectedAt": "2026-12-02T21:10:12+09:00"
    },
    {
      "title": "Wall Street extends gains as AI stocks continue recovery",
      "press": "سانا",
      "url": "https://news.google.com/rss/articles/CBMiTEFVX3lxTFBTSDcxT3FHaEFnUDdVOVZQQnVUaHREaElTN2YyZEpQUEpQTEdDenBSbm5iVGJjeVRMSWcwMzZ1QTVrTzIzbnhpQ2VlYV8?oc=5",
      "publishedAt": "2026-12-02",
      "collectedAt": "2026-12-02T21:10:12+09:00"
    },
    {
      "title": "Wall St ends higher as bruised AI trade steadies",
      "press": "Reuters",
      "url": "https://news.google.com/rss/articles/CBMilgFBVV95cUxON1NSa1RqZS13R240YVRnWWlXQzVtdDVnVmh0dU5IZ3hfWnpNdk1WdThCU0Y5U0JaY3JxS0xLdl9ZX09oY0tqY0dhb0oxNURPd3B5S2N2c3F0bHg4dWVIZTFUZ29ZRVhQb3I2cXVfMXhSTHNPbWFSZXpqRjRuRXNHWm9TaFZiUnh2UjliS3NKSFVlRW04Umc?oc=5",
      "publishedAt": "2026-12-01",
      "collectedAt": "2026-12-02T21:10:12+09:00"
    }
  ]
};
