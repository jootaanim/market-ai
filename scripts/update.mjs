// 아침 시황 현황판 데이터 자동 갱신 스크립트 (GitHub Actions에서 실행)
// - 시세: CNBC 시세 조회 주소(quote.cnbc.com, 공식 공개 API가 아니며 지연 시세일 수 있음) — 한 번의 요청으로 10개 지표
// - 뉴스: Google 뉴스 RSS
// - 결과를 web/numbers.js에 기존과 같은 구조(window.MARKET_DATA)로 쓴다.
// - 가져오지 못한 지표·뉴스는 이전 값을 그대로 둔다(그 값의 asOf·collectedAt도 그대로 남아 오래된 값임을 알 수 있다).
import { readFile, writeFile } from "node:fs/promises";

const FILE = new URL("../web/numbers.js", import.meta.url);
const MISSING = "확인 필요";
const HEADERS = {
  "User-Agent": "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36",
  "Accept": "application/json, application/xml, text/xml, */*",
};

// kind: index(장 마감 시각이 있는 지수) / market(24시간·선물·환율·암호화폐) / rate(금리)
const METRICS = [
  { id: "kospi", group: "주식", name: "코스피", unit: "pt", sym: ".KS11", kind: "index", close: "15:30" },
  { id: "kosdaq", group: "주식", name: "코스닥", unit: "pt", sym: ".KQ11", kind: "index", close: "15:30" },
  { id: "sp500", group: "주식", name: "S&P 500", unit: "pt", sym: ".SPX", kind: "index", close: "16:00" },
  { id: "nasdaq", group: "주식", name: "나스닥 종합", unit: "pt", sym: ".IXIC", kind: "index", close: "16:00" },
  { id: "dow", group: "주식", name: "다우 존스", unit: "pt", sym: ".DJI", kind: "index", close: "16:00" },
  { id: "usdkrw", group: "환율", name: "원/달러", unit: "원", sym: "KRW=", kind: "market" },
  { id: "gold", group: "원자재", name: "금", unit: "달러/oz", sym: "@GC.1", kind: "market" },
  { id: "wti", group: "원자재", name: "WTI 유가", unit: "달러/배럴", sym: "@CL.1", kind: "market" },
  { id: "us10y", group: "채권", name: "미 국채 10년 금리", unit: "%", sym: "US10Y", kind: "rate" },
  { id: "btc", group: "암호화폐", name: "비트코인", unit: "달러", sym: "BTC.CB=", kind: "market" },
];

const isNum = (v) => typeof v === "number" && isFinite(v);
const round = (v, d = 2) => (isNum(v) ? Number(v.toFixed(d)) : MISSING);
const num = (s) => {
  if (s === undefined || s === null || s === "") return undefined;
  const n = Number(String(s).replace(/[,%+\s]/g, ""));
  return isFinite(n) ? n : undefined;
};

// epoch(초)를 한국 시간 ISO 문자열로
function kstIso(epochMs) {
  const p = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Seoul", year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false,
  }).formatToParts(new Date(epochMs));
  const g = (t) => (p.find((x) => x.type === t) || {}).value;
  return `${g("year")}-${g("month")}-${g("day")}T${g("hour") === "24" ? "00" : g("hour")}:${g("minute")}:${g("second")}+09:00`;
}
const kstDate = (epochMs) => kstIso(epochMs).slice(0, 10);

// CNBC last_time: "2026-12-02T20:05:40.000+0900" 또는 "2026-12-01"(날짜만 = 마감)
function describeTime(lastTime) {
  const m = String(lastTime || "").match(/^(\d{4}-\d{2}-\d{2})(?:T(\d{2}:\d{2})[^+-]*([+-]\d{4}))?/);
  if (!m) return { date: undefined };
  const [, date, time, offset] = m;
  const label = offset === "+0900" ? "한국 시간" : (offset === "-0500" || offset === "-0400") ? "뉴욕 시간" : offset ? `UTC${offset.slice(0, 3)}:${offset.slice(3)}` : undefined;
  return { date, time, label };
}

async function fetchText(url) {
  const res = await fetch(url, { headers: HEADERS });
  if (!res.ok) throw new Error(`HTTP ${res.status} ${url}`);
  return res.text();
}

async function fetchQuotes() {
  const symbols = METRICS.map((m) => m.sym).join("|");
  const url = `https://quote.cnbc.com/quote-html-webservice/restQuote/symbolType/symbol?symbols=${encodeURIComponent(symbols)}&requestMethod=itv&noform=1&partnerId=2&fund=1&exthrs=1&output=json`;
  const json = JSON.parse(await fetchText(url));
  const list = json?.FormattedQuoteResult?.FormattedQuote || [];
  return new Map(list.filter((q) => q && q.code === 0).map((q) => [q.symbol, q]));
}

function buildMetric(def, q, nowMs) {
  const last = num(q.last);
  if (!isNum(last)) throw new Error(`no price for ${def.sym}`);
  const prevClose = num(q.previous_day_closing);
  const isRate = def.kind === "rate";
  const d = isRate ? 3 : 2;
  // 변동폭·등락률은 CNBC가 준 값을 그대로 쓴다.
  // (장 마감 뒤에는 previous_day_closing이 당일 종가와 같아져 직접 빼면 0이 되므로 계산하지 않는다)
  // 금리만 CNBC 변동폭이 소수 둘째 자리로 반올림되어 있어, 전일 종가가 정상일 때 직접 계산한다.
  let change = num(q.change);
  if (isRate && isNum(prevClose) && prevClose !== last) change = last - prevClose;
  const changePct = isRate ? undefined : num(q.change_pct);

  const t = describeTime(q.last_time);
  let asOf;
  if (!t.date) asOf = MISSING;
  else if (def.kind === "index") {
    const closed = !t.time || t.time >= def.close;
    asOf = closed ? `${t.date} 종가${t.label ? ` (${t.label} 기준)` : ""}` : `${t.date} ${t.time} 장중 (${t.label})`;
  } else {
    asOf = `${t.date}${t.time ? ` ${t.time}` : ""} 시세${t.label ? ` (${t.label})` : ""}`;
  }

  const src = { name: "CNBC", url: `https://www.cnbc.com/quotes/${encodeURIComponent(def.sym)}` };
  return {
    id: def.id, group: def.group, name: def.name, unit: def.unit,
    value: round(last, d),
    change: round(change, d),
    changePct: isRate ? MISSING : round(changePct, 2),
    open: round(num(q.open), d),
    high: round(num(q.high), d),
    low: round(num(q.low), d),
    asOf,
    source: src,
    ohlcSource: src,
    collectedAt: kstIso(nowMs),
    note: isRate ? "금리는 등락률 미사용" : "",
  };
}

// ── 뉴스 (Google 뉴스 RSS) ─────────────────────────
const decode = (s) => s
  .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
  .replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&apos;/g, "'")
  .replace(/&amp;/g, "&").trim();

async function fetchNews(query, lang, count) {
  const loc = lang === "ko" ? "hl=ko&gl=KR&ceid=KR:ko" : "hl=en-US&gl=US&ceid=US:en";
  const xml = await fetchText(`https://news.google.com/rss/search?q=${encodeURIComponent(query)}&${loc}`);
  const items = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].map((m) => {
    const g = (tag) => { const mm = m[1].match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`)); return mm ? decode(mm[1]) : ""; };
    const source = g("source");
    let title = g("title");
    if (source && title.endsWith(` - ${source}`)) title = title.slice(0, -(source.length + 3));
    return { title, url: g("link"), press: source || MISSING, pub: Date.parse(g("pubDate")) };
  }).filter((n) => n.title && n.url && isFinite(n.pub));
  items.sort((a, b) => b.pub - a.pub);
  const seen = new Set();
  return items.filter((n) => (seen.has(n.title) ? false : seen.add(n.title))).slice(0, count);
}

async function main() {
  const nowMs = Date.now();
  let prev = { metrics: [], news: [] };
  try {
    const src = await readFile(FILE, "utf8");
    prev = new Function("window", `${src}\n;return window.MARKET_DATA;`)({}) || prev;
  } catch (e) { console.warn("이전 numbers.js를 읽지 못함:", e.message); }

  let quotes = new Map();
  try { quotes = await fetchQuotes(); } catch (e) { console.warn("시세 요청 실패:", e.message); }

  const metrics = [];
  let fresh = 0;
  for (const def of METRICS) {
    try {
      const q = quotes.get(def.sym);
      if (!q) throw new Error("응답에 없음");
      metrics.push(buildMetric(def, q, nowMs));
      fresh++;
      console.log(`OK ${def.id} ${q.last} (${q.last_time})`);
    } catch (e) {
      console.warn(`FAIL ${def.id}: ${e.message}`);
      const old = prev.metrics?.find((m) => m.id === def.id);
      metrics.push(old || {
        id: def.id, group: def.group, name: def.name, unit: def.unit,
        value: MISSING, change: MISSING, changePct: MISSING, open: MISSING, high: MISSING, low: MISSING,
        asOf: MISSING, source: { name: MISSING, url: "" }, ohlcSource: { name: MISSING, url: "" },
        collectedAt: kstIso(nowMs), note: "시세를 가져오지 못함",
      });
    }
  }

  let news = prev.news || [];
  try {
    const kr = await fetchNews("코스피 마감 시황", "ko", 4);
    const us = await fetchNews("Wall Street stocks close", "en", 2);
    const fetched = [...kr, ...us].map((n) => ({
      title: n.title, press: n.press, url: n.url,
      publishedAt: kstDate(n.pub),
      collectedAt: kstIso(nowMs),
    }));
    if (fetched.length >= 3) news = fetched;
    console.log(`news ${fetched.length}`);
  } catch (e) { console.warn("뉴스를 가져오지 못함:", e.message); }

  if (fresh === 0) {
    console.error("시세를 하나도 가져오지 못해 파일을 바꾸지 않습니다.");
    process.exit(0);
  }

  const data = { generatedAt: kstIso(nowMs), metrics, news };
  const out = `// 시황 현황판 숫자 파일 (GitHub Actions가 5분마다 자동 생성)
// - 시세: CNBC 시세 데이터(지연 시세일 수 있음), 뉴스: Google 뉴스 RSS
// - 가져오지 못한 지표는 이전 값을 그대로 두며, 그 값의 asOf·collectedAt이 함께 남는다.
window.MARKET_DATA = ${JSON.stringify(data, null, 2)};
`;
  await writeFile(FILE, out, "utf8");
  console.log(`numbers.js 갱신: 시세 ${fresh}/${METRICS.length}, 뉴스 ${news.length}`);
}

main().catch((e) => { console.error(e); process.exit(1); });
