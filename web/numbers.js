// 시황 현황판 숫자 파일
// - 모든 숫자는 웹 검색으로 수집했고, 항목마다 출처(source)와 수집 시각(collectedAt)을 붙였다.
// - 찾지 못했거나 출처가 서로 어긋나는 값은 "확인 필요"로 남겼다.
// - asOf는 숫자의 기준일(해당 시장 종가일)이다. 수집일과 다를 수 있다.
window.MARKET_DATA = {
  generatedAt: "2026-12-02T20:13:30+09:00",
  metrics: [
    {
      id: "kospi", group: "주식", name: "코스피", unit: "pt",
      value: 5348.86, change: 64.28, changePct: 1.22,
      open: "확인 필요", high: 5461.10, low: "확인 필요",
      asOf: "2026-12-02 종가",
      source: { name: "라이센스뉴스 마감시황", url: "https://www.lcnews.co.kr/news/articleView.html?idxno=212439" },
      ohlcSource: { name: "라이센스뉴스 마감시황", url: "https://www.lcnews.co.kr/news/articleView.html?idxno=212439" },
      collectedAt: "2026-12-02T20:12:52+09:00",
      note: ""
    },
    {
      id: "kosdaq", group: "주식", name: "코스닥", unit: "pt",
      value: 732.20, change: 0.48, changePct: 0.07,
      open: 740.56, high: "확인 필요", low: "확인 필요",
      asOf: "2026-12-02 종가",
      source: { name: "서울파이낸스 코스닥 마감", url: "https://www.seoulfn.com/news/articleView.html?idxno=644660" },
      ohlcSource: { name: "시사저널e e마켓오프닝", url: "https://www.sisajournal-e.com/news/articleView.html?idxno=425466" },
      collectedAt: "2026-12-02T20:12:52+09:00",
      note: ""
    },
    {
      id: "sp500", group: "주식", name: "S&P 500", unit: "pt",
      value: 7404.20, change: 59.47, changePct: 0.8,
      open: "확인 필요", high: "확인 필요", low: "확인 필요",
      asOf: "2026-12-01 종가 (미국)",
      source: { name: "WTOP (AP) 주요 지수 마감", url: "https://wtop.com/national/2026/12/how-major-us-stock-indexes-fared-tuesday-12-1-2026" },
      ohlcSource: { name: "확인 필요", url: "" },
      collectedAt: "2026-12-02T20:12:52+09:00",
      note: ""
    },
    {
      id: "nasdaq", group: "주식", name: "나스닥 종합", unit: "pt",
      value: 24800.05, change: 320.84, changePct: 1.3,
      open: "확인 필요", high: "확인 필요", low: "확인 필요",
      asOf: "2026-12-01 종가 (미국)",
      source: { name: "WTOP (AP) 주요 지수 마감", url: "https://wtop.com/national/2026/12/how-major-us-stock-indexes-fared-tuesday-12-1-2026" },
      ohlcSource: { name: "확인 필요", url: "" },
      collectedAt: "2026-12-02T20:12:52+09:00",
      note: ""
    },
    {
      id: "dow", group: "주식", name: "다우 존스", unit: "pt",
      value: 50935.33, change: 111.60, changePct: 0.2,
      open: "확인 필요", high: "확인 필요", low: "확인 필요",
      asOf: "2026-12-01 종가 (미국)",
      source: { name: "WTOP (AP) 주요 지수 마감", url: "https://wtop.com/national/2026/12/how-major-us-stock-indexes-fared-tuesday-12-1-2026" },
      ohlcSource: { name: "확인 필요", url: "" },
      collectedAt: "2026-12-02T20:12:52+09:00",
      note: ""
    },
    {
      id: "usdkrw", group: "환율", name: "원/달러", unit: "원",
      value: 1326.2, change: 0.1, changePct: "확인 필요",
      open: 1328.5, high: "확인 필요", low: "확인 필요",
      asOf: "2026-12-02 서울 주간 종가 (오후 3시30분)",
      source: { name: "토큰포스트 오늘의 원화", url: "https://www.tokenpost.kr/news/insights/447789" },
      ohlcSource: { name: "토큰포스트 오늘의 원화", url: "https://www.tokenpost.kr/news/insights/447789" },
      collectedAt: "2026-12-02T20:12:52+09:00",
      note: "등락률은 추가 검색에도 찾지 못함"
    },
    {
      id: "gold", group: "원자재", name: "금", unit: "달러/oz",
      value: 3600.40, change: "확인 필요", changePct: -1.03,
      open: "확인 필요", high: "확인 필요", low: "확인 필요",
      asOf: "2026-12-01 정산가(COMEX 근월물, 12월물)",
      source: { name: "GoldSeek (Comex Gold Settles)", url: "https://goldseek.com/article/comex-gold-settles-103-lower-360040" },
      ohlcSource: { name: "확인 필요", url: "" },
      collectedAt: "2026-12-02T20:12:52+09:00",
      note: "변동폭(달러)은 추가 검색에도 찾지 못함"
    },
    {
      id: "wti", group: "원자재", name: "WTI 유가", unit: "달러/배럴",
      value: 86.41, change: 4.01, changePct: 4.87,
      open: "확인 필요", high: "확인 필요", low: "확인 필요",
      asOf: "2026-12-01 정산가 (미국)",
      source: { name: "MLQ.ai 원유 마감", url: "https://mlq.ai/news/oil-heads-for-a-20-november-drop-as-iran-claims-new-hormuz-mine-strikes/" },
      ohlcSource: { name: "확인 필요", url: "" },
      collectedAt: "2026-12-02T20:12:52+09:00",
      note: ""
    },
    {
      id: "us10y", group: "채권", name: "미 국채 10년 금리", unit: "%",
      value: 5.05, change: 0.10, changePct: "확인 필요",
      open: "확인 필요", high: "확인 필요", low: "확인 필요",
      asOf: "2026-12-01 뉴욕 마감",
      source: { name: "Longbridge", url: "https://longbridge.com/en/news/307394793" },
      ohlcSource: { name: "확인 필요", url: "" },
      collectedAt: "2026-12-02T20:12:52+09:00",
      note: "금리는 등락률 미사용"
    },
    {
      id: "btc", group: "암호화폐", name: "비트코인", unit: "달러",
      value: 59922, change: "확인 필요", changePct: -0.89,
      open: "확인 필요", high: "확인 필요", low: "확인 필요",
      asOf: "2026-12-02 06:00 UTC 시점 (24시간 변동)",
      source: { name: "CoinCodex Daily Market Update", url: "https://coincodex.com/article/96302/daily-market-update-for-december-02-2026" },
      ohlcSource: { name: "확인 필요", url: "" },
      collectedAt: "2026-12-02T20:12:52+09:00",
      note: "변동폭(달러)은 추가 검색에도 찾지 못함"
    }
  ],
  news: [
    { title: "'반도체 랠리' 코스피, 1.22% 상승 5348.86 마감…코스닥 0.07%↑(2보)", press: "뉴스1", url: "https://www.news1.kr/finance/market-exr/6373666", publishedAt: "2026-12-02", collectedAt: "2026-12-02T20:12:52+09:00" },
    { title: "[e마켓클로징] 코스피 5거래일 연속 상승···외국인 9540억 순매수", press: "시사저널e", url: "https://www.sisajournal-e.com/news/articleView.html?idxno=425490", publishedAt: "2026-12-02", collectedAt: "2026-12-02T20:12:52+09:00" },
    { title: "[코스닥 마감] 0.48P(0.07%) 오른 732.20", press: "서울파이낸스", url: "https://www.seoulfn.com/news/articleView.html?idxno=644660", publishedAt: "2026-12-02", collectedAt: "2026-12-02T20:12:52+09:00" },
    { title: "[외환] 원·달러 환율 1326.2원 마감···0.1원↑", press: "서울파이낸스", url: "https://www.seoulfn.com/news/articleView.html?idxno=644666", publishedAt: "2026-12-02", collectedAt: "2026-12-02T20:12:52+09:00" },
    { title: "How major US stock indexes fared Tuesday 12/1/2026", press: "WTOP (AP)", url: "https://wtop.com/national/2026/12/how-major-us-stock-indexes-fared-tuesday-12-1-2026", publishedAt: "2026-12-01", collectedAt: "2026-12-02T20:12:52+09:00" },
    { title: "U.S. Treasury Yields Climb Across the Board; 10-Year Tops 5% Again", press: "Seoul Economic Daily", url: "https://en.sedaily.com/world/2026/12/02/us-treasury-yields-climb-across-the-board-10-year-tops-5", publishedAt: "2026-12-02", collectedAt: "2026-12-02T20:12:52+09:00" }
  ]
};
