// 아침 시황 현황판 데이터 자동 갱신 스크립트 (GitHub Actions에서 실행)
// - 시세: Yahoo Finance 차트 데이터 (공식 공개 API가 아니며, 지연 시세일 수 있음)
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

const METRICS = [
  { id: "kospi", group: "주식", name: "코스피", unit: "pt", sym: "^KS11", kind: "index" },
  { id: "kosdaq", group: "주식", name: "코스닥", unit: "pt", sym: "^KQ11", kind: "index" },
  { id: "sp500", group: "주식", name: "S&P 500", unit: "pt", sym: "^GSPC", kind: "index" },
  { id: "nasdaq", group: "주식", name: "나스닥 종합", unit: "pt", sym: "^IXIC", kind: "index" },
  { id: "dow", group: "주식", name: "다우 존스", unit: "pt", sym: "^DJI", kind: "index" },
  { id: "usdkrw", group: "환율", name: "원/달러", unit: "원", sym: "KRW=X", kind: "market" },
  { id: "gold", group: "원자재", name: "금", unit: "달러/oz", sym: "GC=F", kind: "market" },
  { id: "wti", group: "원자재", name: "WTI 유가", unit: "달러/배럴", sym: "CL=F", kind: "market" },
  { id: "us10y", group: "채권", name: "미 국채 10년 금리", unit: "%", sym: "^TNX", kind: "rate" },
  { id: "btc", group: "암호화폐", name: "비트코인", unit: "달러", sym: "BTC-USD", kind: "market" },
];

const TZ_LABEL = {
  "Asia/Seoul": "한국 시간",
  "America/New_York": "뉴욕 시간",
  "Europe/London": "런던 시간",
  "UTC": "UTC",
};

const round = (v, d = 2) => (typeof v === "number" && isFinite(v) ? Number(v.toFixed(d)) : MISSING);
const isNum = (v) => typeof v === "number" && isFinite(v);

// 시각을 특정 시간대 기준 "YYYY-MM-DD" / "HH:MM" 조각으로
function parts(epochSec, timeZone) {
  const p = new Intl.DateTimeFormat("en-CA", {
    timeZone, year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false,
  }).formatToParts(new Date(epochSec * 1000));
  const g = (t) => (p.find((x) => x.type === t) || {}).value;
  const hour = g("hour") === "24" ? "00" : g("hour");
  return { date: `${g("year")}-${g("month")}-${g("day")}`, time: `${hour}:${g("minute")}`, sec: g("second") };
}
const kstIso = (epochSec) => {
  const p = parts(epochSec, "Asia/Seoul");
  return `${p.date}T${p.time}:${p.sec}+09:00`;
};

async function fetchText(url) {
  const res = await fetch(url, { headers: HEADERS });
  if (!res.ok) throw new Error(`HTTP ${res.status} ${url}`);
  return res.text();
}

async function fetchChart(sym) {
  let lastErr;
  for (const host of ["query1", "query2"]) {
    try {
      const url = `https://${host}.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(sym)}?range=5d&interval=1d&includePrePost=false`;
      const json = JSON.parse(await fetchText(url));
      const r = json?.chart?.result?.[0];
      if (!r?.meta) throw new Error(`no result for ${sym}`);
      return r;
    } catch (e) { lastErr = e; }
  }
  throw lastErr;
}

function buildMetric(def, r, nowSec) {
  const meta = r.meta;
  const q = r.indicators?.quote?.[0] || {};
  const bars = (r.timestamp || []).map((t, i) => ({ t, o: q.open?.[i], h: q.high?.[i], l: q.low?.[i], c: q.close?.[i] }))
    .filter((b) => isNum(b.c));
  const last = bars.at(-1);
  const prev = bars.at(-2);
  const price = isNum(meta.regularMarketPrice) ? meta.regularMarketPrice : last?.c;
  const prevClose = prev ? prev.c : meta.chartPreviousClose;
  if (!isNum(price)) throw new Error(`no price for ${def.sym}`);

  const change = isNum(prevClose) ? price - prevClose : undefined;
  const changePct = isNum(prevClose) && prevClose !== 0 ? (change / prevClose) * 100 : undefined;

  const tz = meta.exchangeTimezoneName || "UTC";
  const tzLabel = TZ_LABEL[tz] || tz;
  const marketTime = meta.regularMarketTime || last?.t || nowSec;
  const p = parts(marketTime, tz);
  const reg = meta.currentTradingPeriod?.regular;
  const live = reg && nowSec >= reg.start && nowSec < reg.end;

  let asOf;
  if (def.kind === "index") asOf = live ? `${p.date} ${p.time} 장중 (${tzLabel})` : `${p.date} 종가 (${tzLabel} 기준)`;
  else asOf = `${p.date} ${p.time} 시세 (${tzLabel})`;

  const isRate = def.kind === "rate";
  const src = { name: "Yahoo Finance", url: `https://finance.yahoo.com/quote/${encodeURIComponent(def.sym)}` };
  return {
    id: def.id, group: def.group, name: def.name, unit: def.unit,
    value: round(price, isRate ? 3 : 2),
    change: round(change, isRate ? 3 : 2),
    changePct: isRate ? MISSING : round(changePct, 2),
    open: round(last?.o, isRate ? 3 : 2),
    high: round(last?.h, isRate ? 3 : 2),
    low: round(last?.l, isRate ? 3 : 2),
    asOf,
    source: src,
    ohlcSource: src,
    collectedAt: kstIso(nowSec),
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
    const pub = Date.parse(g("pubDate"));
    return { title, url: g("link"), press: source || MISSING, pub };
  }).filter((n) => n.title && n.url && isFinite(n.pub));
  items.sort((a, b) => b.pub - a.pub);
  const seen = new Set();
  return items.filter((n) => (seen.has(n.title) ? false : seen.add(n.title))).slice(0, count);
}

async function main() {
  const nowSec = Math.floor(Date.now() / 1000);
  let prev = { metrics: [], news: [] };
  try {
    const src = await readFile(FILE, "utf8");
    prev = new Function("window", `${src}\n;return window.MARKET_DATA;`)({}) || prev;
  } catch (e) { console.warn("이전 numbers.js를 읽지 못함:", e.message); }

  const metrics = [];
  let fresh = 0;
  for (const def of METRICS) {
    try {
      metrics.push(buildMetric(def, await fetchChart(def.sym), nowSec));
      fresh++;
      console.log(`OK ${def.id}`);
    } catch (e) {
      console.warn(`FAIL ${def.id}: ${e.message}`);
      const old = prev.metrics?.find((m) => m.id === def.id);
      metrics.push(old || {
        id: def.id, group: def.group, name: def.name, unit: def.unit,
        value: MISSING, change: MISSING, changePct: MISSING, open: MISSING, high: MISSING, low: MISSING,
        asOf: MISSING, source: { name: MISSING, url: "" }, ohlcSource: { name: MISSING, url: "" },
        collectedAt: kstIso(nowSec), note: "시세를 가져오지 못함",
      });
    }
  }

  let news = prev.news || [];
  try {
    const kr = await fetchNews("코스피 마감 시황", "ko", 4);
    const us = await fetchNews("Wall Street stocks close", "en", 2);
    const fetched = [...kr, ...us].map((n) => ({
      title: n.title, press: n.press, url: n.url,
      publishedAt: parts(Math.floor(n.pub / 1000), "Asia/Seoul").date,
      collectedAt: kstIso(nowSec),
    }));
    if (fetched.length >= 3) news = fetched;
    console.log(`news ${fetched.length}`);
  } catch (e) { console.warn("뉴스를 가져오지 못함:", e.message); }

  if (fresh === 0) {
    console.error("시세를 하나도 가져오지 못해 파일을 바꾸지 않습니다.");
    process.exit(0);
  }

  const data = { generatedAt: kstIso(nowSec), metrics, news };
  const out = `// 시황 현황판 숫자 파일 (GitHub Actions가 5분마다 자동 생성)
// - 시세: Yahoo Finance 차트 데이터(지연 시세일 수 있음), 뉴스: Google 뉴스 RSS
// - 가져오지 못한 지표는 이전 값을 그대로 두며, 그 값의 asOf·collectedAt이 함께 남는다.
window.MARKET_DATA = ${JSON.stringify(data, null, 2)};
`;
  await writeFile(FILE, out, "utf8");
  console.log(`numbers.js 갱신: 시세 ${fresh}/${METRICS.length}, 뉴스 ${news.length}`);
}

main().catch((e) => { console.error(e); process.exit(1); });
