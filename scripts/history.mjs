// 최근 1년(약 366일) 일별 종가 자료를 모아 web/history.js로 쓴다. (GitHub Actions 배포 직전 실행)
//
// 왜 파일로 미리 모으나:
//  - 국내 주식(네이버 증권)과 한국은행 ECOS 금리 자료는 브라우저에서 직접 부를 수 없다.
//    (다른 출처에서 부르면 CORS로 막히거나 403이 온다 — 실제로 확인함)
//  - CNBC·바이낸스는 브라우저에서도 바로 부를 수 있지만, 그 통신이 막힐 때를 대비해 함께 담아 둔다.
//  - web/history.js는 저장소에 커밋하지 않고 배포 파일(아티팩트)에만 들어간다. 매 5분 커밋 크기를 늘리지 않기 위해서다.
import { writeFile } from "node:fs/promises";

const OUT = new URL("../web/history.js", import.meta.url);
const UA = "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36";
const DAY = 86400000;
const WINDOW_DAYS = 366;
const KR_KOSPI = 60; // 1년 그래프를 미리 담아 둘 코스피 종목 수(시가총액 순)
const KR_KOSDAQ = 20; // 코스닥 종목 수

const isNum = (v) => typeof v === "number" && Number.isFinite(v);
const pad = (n) => String(n).padStart(2, "0");
const round = (v, d = 4) => Number(Number(v).toFixed(d));

// 지표 카드 → 시계열 출처. (web/chart.js의 SERIES 표와 같은 내용을 서버 쪽에서 다시 적어 둔 것)
const METRIC_CNBC = {
  kospi: { sym: ".KS11" },
  kosdaq: { sym: ".KQ11" },
  sp500: { sym: ".SPX" },
  nasdaq: { sym: ".IXIC" },
  dow: { sym: ".DJI" },
  ndx: { sym: ".NDX" },
  usdkrw: { sym: "KRW=" },
  jpykrw: { sym: "JPYKRW=", scale: 100 }, // 100엔 기준으로 표시
  eurkrw: { sym: "EURKRW=" },
  us10y: { sym: "US10Y" },
  gold: { sym: "@GC.1" },
  silver: { sym: "@SI.1" },
  wti: { sym: "@CL.1" },
  btc: { sym: "BTC.CB=" },
  eth: { sym: "ETH.CB=" },
};

function kstParts(ms) {
  const p = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Seoul", year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(new Date(ms));
  const g = (t) => (p.find((x) => x.type === t) || {}).value;
  return { y: Number(g("year")), m: Number(g("month")), d: Number(g("day")) };
}
const isoDate = (ms) => { const { y, m, d } = kstParts(ms); return `${y}-${pad(m)}-${pad(d)}`; };
const compactKst = (ms) => isoDate(ms).replace(/-/g, "");
const dateNumber = (iso) => Number(String(iso).replace(/-/g, ""));
const isoOfCompact = (s) => `${String(s).slice(0, 4)}-${String(s).slice(4, 6)}-${String(s).slice(6, 8)}`;
const utcCompact = (ms) => { const d = new Date(ms); return `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}000000`; };

async function fetchText(url, headers = {}, timeoutMs = 25000) {
  const res = await fetch(url, {
    headers: { "User-Agent": UA, Accept: "application/json, text/plain, */*", ...headers },
    signal: AbortSignal.timeout(timeoutMs),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.text();
}
const fetchJson = async (url, headers, timeoutMs) => JSON.parse(await fetchText(url, headers, timeoutMs));

// [["2026-12-14", 5131.24], ...] → [[20261214, 5131.24], ...] (날짜 오름차순, 중복 제거)
function tidy(points, fromMs) {
  const byDate = new Map();
  const floor = isoDate(fromMs);
  for (const [d, v] of points) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(String(d)) || !isNum(v) || v === 0) continue;
    if (d < floor) continue;
    byDate.set(d, round(v, 6));
  }
  return [...byDate.entries()].sort((a, b) => a[0].localeCompare(b[0])).map(([d, v]) => [dateNumber(d), v]);
}

// ── 출처별 수집 ─────────────────────────────
// CNBC 일별 봉(시가·고가·저가·종가). 지수·환율·금리·원자재·암호화폐·해외 주식 모두 같은 주소를 쓴다.
async function cnbcDaily(sym, fromMs, toMs, scale = 1) {
  const url = `https://ts-api.cnbc.com/harmony/app/bars/${encodeURIComponent(sym)}/1D/${utcCompact(fromMs)}/${utcCompact(toMs)}/adjusted/UTC.json`;
  const j = await fetchJson(url);
  const bars = j?.barData?.priceBars || [];
  const out = [];
  for (const b of bars) {
    const t = String(b.tradeTime || ""); // "20261214050000" (일별 봉은 미국 동부 자정 기준)
    const c = Number(b.close);
    if (!/^\d{8}/.test(t) || !isNum(c) || c <= 0) continue;
    out.push([isoOfCompact(t.slice(0, 8)), c * scale]);
  }
  if (!out.length) throw new Error("봉 자료 없음");
  return out;
}

// 네이버 증권 국내 종목 일별 종가
async function naverDaily(code, fromMs, toMs) {
  const url = `https://api.stock.naver.com/chart/domestic/item/${encodeURIComponent(code)}/day?startDateTime=${compactKst(fromMs)}0000&endDateTime=${compactKst(toMs)}0000`;
  const arr = await fetchJson(url);
  if (!Array.isArray(arr) || !arr.length) throw new Error("차트 자료 없음");
  return arr.map((r) => [isoOfCompact(r.localDate), Number(r.closePrice)]);
}

// 바이낸스 일별 봉
async function binanceDaily(pair, limit = 400) {
  const arr = await fetchJson(`https://data-api.binance.vision/api/v3/klines?symbol=${encodeURIComponent(pair)}&interval=1d&limit=${limit}`);
  if (!Array.isArray(arr) || !arr.length) throw new Error("봉 자료 없음");
  return arr.map((k) => [isoDate(Number(k[0])), Number(k[4])]);
}

// 한국은행 ECOS. sample 인증키는 한 번에 10건까지만 받을 수 있어, 일별 1년치는 1000건 요청이 성공할 때만 쓴다.
async function ecosRows({ stat, freq, item, from, to, count, key }) {
  const url = `https://ecos.bok.or.kr/api/StatisticSearch/${encodeURIComponent(key)}/json/kr/1/${count}/${stat}/${freq}/${from}/${to}/${item}`;
  const j = await fetchJson(url);
  const err = j?.RESULT;
  if (err) throw new Error(`${err.CODE || "ECOS"} ${String(err.MESSAGE || "").split("\n")[0]}`);
  const rows = (j?.StatisticSearch?.row || [])
    .map((r) => ({ t: String(r.TIME), v: Number(r.DATA_VALUE) }))
    .filter((r) => isNum(r.v));
  if (!rows.length) throw new Error("ECOS 자료 없음");
  return rows;
}

// ECOS 금리. 일별 자료를 한 번에(1000건) 받으면 일별로, 10건까지만 되는 sample 인증키면 월별 자료를 쓴다.
async function ecosRateSeries({ dailyStat, dailyItem, monthlyStat, monthlyItem, fromMs, toMs }) {
  const key = process.env.ECOS_KEY || "sample";
  const from = compactKst(fromMs);
  const to = compactKst(toMs);
  try {
    const rows = await ecosRows({ stat: dailyStat, freq: "D", item: dailyItem, from, to, count: 1000, key });
    return { points: rows.map((r) => [isoOfCompact(r.t), r.v]), resolution: "일별" };
  } catch (e) {
    console.warn(`  ECOS 일별 실패(${e.message}) → 월별로 대체`);
  }
  const months = monthRange(from.slice(0, 6), to.slice(0, 6));
  const rows = [];
  for (const chunk of chunks(months, 10)) { // sample 키는 한 번에 10건까지만
    const got = await ecosRows({ stat: monthlyStat, freq: "M", item: monthlyItem, from: chunk[0], to: chunk.at(-1), count: chunk.length, key });
    rows.push(...got);
  }
  const byYm = new Map(rows.map((r) => [r.t, r.v]));
  return {
    points: [...byYm.entries()].sort((a, b) => a[0].localeCompare(b[0])).map(([ym, v]) => [`${ym.slice(0, 4)}-${ym.slice(4, 6)}-01`, v]),
    resolution: "월별",
  };
}

// 월별 정책금리(한국은행 기준금리). 결정이 있을 때만 값이 바뀌므로 계단 그래프로 그린다.
async function ecosPolicySeries({ stat, item, fromMs, toMs }) {
  const key = process.env.ECOS_KEY || "sample";
  const months = monthRange(compactKst(fromMs).slice(0, 6), compactKst(toMs).slice(0, 6));
  const rows = [];
  for (const chunk of chunks(months, 10)) {
    rows.push(...await ecosRows({ stat, freq: "M", item, from: chunk[0], to: chunk.at(-1), count: chunk.length, key }));
  }
  const byYm = new Map(rows.map((r) => [r.t, r.v]));
  return {
    points: [...byYm.entries()].sort((a, b) => a[0].localeCompare(b[0])).map(([ym, v]) => [`${ym.slice(0, 4)}-${ym.slice(4, 6)}-01`, v]),
    resolution: "월별 정책금리",
  };
}

// 미국 기준금리(연준 목표 범위 중간값) 일별. FRED H.15 자료를 그대로 쓰고, 값이 바뀐 날만 남긴다.
async function usPolicySeries(fromMs, toMs, fallbackHistory) {
  try {
    const csv = await fetchText("https://fred.stlouisfed.org/graph/fredgraph.csv?id=DFEDTARU,DFEDTARL", { Accept: "*/*", "User-Agent": "Mozilla/5.0" }, 15000);
    const daily = [];
    for (const line of csv.trim().split(/\r?\n/).slice(1)) {
      const [date, upper, lower] = line.split(",");
      const hi = Number(upper), lo = Number(lower);
      if (!/^\d{4}-\d{2}-\d{2}$/.test(date || "") || !isNum(hi) || !isNum(lo)) continue;
      daily.push([date, round((hi + lo) / 2, 4)]);
    }
    if (!daily.length) throw new Error("FRED 값 없음");
    daily.sort((a, b) => a[0].localeCompare(b[0]));
    const floored = daily.filter(([d]) => d >= isoDate(fromMs));
    const startValue = [...daily].reverse().find(([d]) => d < isoDate(fromMs))?.[1];
    const points = [];
    if (isNum(startValue) && floored.length) points.push([isoDate(fromMs), startValue]);
    let prev;
    for (const [d, v] of floored) {
      if (v !== prev) { points.push([d, v]); prev = v; }
    }
    if (points.length >= 2) return { points, resolution: "일별" };
    throw new Error("FRED 변화점이 너무 적음");
  } catch (e) {
    console.warn(`  FRED 실패(${e.message}) → 지표의 변경 이력으로 대체`);
  }
  // 지표 카드가 이미 들고 있는 변경 이력(최신 3건, {value, ym})으로 월 단위 계단을 만든다
  const hist = (fallbackHistory || []).filter((h) => isNum(h.value) && /^\d{4}-\d{2}$/.test(String(h.ym || "")));
  if (!hist.length) throw new Error("변경 이력 없음");
  const startIso = isoDate(fromMs);
  const points = [...hist]
    .sort((a, b) => String(a.ym).localeCompare(String(b.ym)))
    .map((h) => [`${h.ym}-01`, h.value]);
  // 창 시작보다 앞선 첫 값은 창 시작 시점의 값으로 바꿔 넣는다(그 금리가 그대로 이어졌던 것으로 본다)
  if (points[0][0] < startIso) points[0][0] = startIso;
  return { points, resolution: "변경 월" };
}

// ── 작은 도구들 ─────────────────────────────
function monthRange(fromYm, toYm) {
  const out = [];
  let y = Number(fromYm.slice(0, 4)), m = Number(fromYm.slice(4, 6));
  const ey = Number(toYm.slice(0, 4)), em = Number(toYm.slice(4, 6));
  for (let i = 0; i < 60; i++) {
    out.push(`${y}${pad(m)}`);
    if (y === ey && m === em) break;
    m += 1;
    if (m > 12) { m = 1; y += 1; }
  }
  return out;
}
const chunks = (arr, size) => {
  const out = [];
  for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size));
  return out;
};
// 동시에 너무 많이 요청하지 않도록 나눠서 실행
async function mapLimit(items, limit, fn) {
  const out = new Array(items.length);
  let cursor = 0;
  const workers = Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (cursor < items.length) {
      const i = cursor++;
      out[i] = await fn(items[i], i);
    }
  });
  await Promise.all(workers);
  return out;
}

const usSymbolFromName = (name) => String(name || "").split("·").pop().trim();

// ── 본체 ───────────────────────────────────
export async function buildHistory({ metrics = [], krRows = [], nowMs = Date.now() } = {}) {
  const fromMs = nowMs - WINDOW_DAYS * DAY;
  const series = {};
  const put = (key, meta, points, extra = {}) => {
    const p = tidy(points, fromMs);
    const minPts = meta.step || extra.step ? 2 : 5; // 기준금리처럼 거의 안 바뀌는 계단형은 점이 적어도 된다
    if (p.length < minPts) return false;
    series[key] = { n: meta.n, u: meta.u, d: meta.d, src: meta.src, ...(meta.step ? { step: true } : {}), ...extra, p };
    return true;
  };
  const dec = (v, fallback = 2) => (isNum(v) ? v : fallback);

  const jobs = [];
  let ok = 0, failed = 0;

  // 1) 시황 지표 카드 (CNBC)
  for (const m of metrics) {
    const def = METRIC_CNBC[m.id];
    if (!def) continue;
    const key = `cnbc:${def.sym}`;
    if (series[key] || jobs.some((j) => j.key === key)) continue;
    jobs.push({
      key, label: m.id, fn: async () => {
        const rows = await cnbcDaily(def.sym, fromMs, nowMs, def.scale || 1);
        put(key, { n: m.name, u: m.unit, d: dec(m.decimals, m.unit === "%" ? 3 : 2), src: "CNBC 일별 종가" }, rows);
      },
    });
  }

  // 2) 미국 시총 TOP 10
  for (const m of metrics) {
    if (m.group !== "미국 시총 TOP 10") continue;
    const sym = usSymbolFromName(m.name);
    if (!sym) continue;
    const key = `cnbc:${sym}`;
    if (jobs.some((j) => j.key === key)) continue;
    jobs.push({
      key, label: sym, fn: async () => {
        const rows = await cnbcDaily(sym, fromMs, nowMs);
        put(key, { n: sym, u: m.unit, d: dec(m.decimals, 2), src: "CNBC 일별 종가" }, rows);
      },
    });
  }

  // 3) 암호화폐 BNB (바이낸스)
  jobs.push({
    key: "binance:BNBUSDT", label: "BNB", fn: async () => {
      put("binance:BNBUSDT", { n: "BNB", u: "달러", d: 2, src: "바이낸스 일별 종가" }, await binanceDaily("BNBUSDT"));
    },
  });

  // 4) 국내 주식: 한국 시총 TOP 10 + 코스피·코스닥 상위 종목 (네이버 증권)
  const krCodes = new Map(); // code → { name }
  for (const m of metrics) {
    if (m.group !== "한국 시총 TOP 10") continue;
    const code = String(m.id || "").replace(/^kr-/, "");
    if (/^\d{6}$/.test(code)) krCodes.set(code, { name: String(m.name || "").replace(/^\d+\.\s*/, "") });
  }
  const krTake = (market, n) => (krRows || []).filter((r) => r[2] === market).slice(0, n);
  for (const r of [...krTake(0, KR_KOSPI), ...krTake(1, KR_KOSDAQ)]) {
    if (/^\d{6}$/.test(r[0]) && !krCodes.has(r[0])) krCodes.set(r[0], { name: r[1] });
  }
  for (const [code, info] of krCodes) {
    jobs.push({
      key: `kr:${code}`, label: code, fn: async () => {
        put(`kr:${code}`, { n: info.name, u: "원", d: 0, src: "네이버 증권 일별 종가" }, await naverDaily(code, fromMs, nowMs));
      },
    });
  }

  // 5) 금리: 국고채 3년·회사채 3년(ECOS 일별, 안 되면 월별 평균), 기준금리(월별 계단), 미국 기준금리(FRED 일별)
  const usrateMetric = metrics.find((m) => m.id === "usrate");
  jobs.push({
    key: "ecos:kr3y", label: "국고채 3년", fn: async () => {
      const got = await ecosRateSeries({ dailyStat: "817Y002", dailyItem: "010200000", monthlyStat: "721Y001", monthlyItem: "5020000", fromMs, toMs: nowMs });
      put("ecos:kr3y", { n: "한국 국고채 3년", u: "%", d: 3, src: `한국은행 ECOS ${got.resolution} 금리` }, got.points);
    },
  });
  jobs.push({
    key: "ecos:krcorp3y", label: "회사채 3년", fn: async () => {
      const got = await ecosRateSeries({ dailyStat: "817Y002", dailyItem: "010300000", monthlyStat: "721Y001", monthlyItem: "7020000", fromMs, toMs: nowMs });
      put("ecos:krcorp3y", { n: "한국 회사채 3년 (AA-)", u: "%", d: 3, src: `한국은행 ECOS ${got.resolution} 금리` }, got.points);
    },
  });
  jobs.push({
    key: "ecos:bokrate", label: "기준금리", fn: async () => {
      const got = await ecosPolicySeries({ stat: "722Y001", item: "0101000", fromMs, toMs: nowMs });
      put("ecos:bokrate", { n: "한국은행 기준금리", u: "%", d: 2, src: "한국은행 ECOS 월별 정책금리", step: true }, got.points);
    },
  });
  jobs.push({
    key: "ecos:usrate", label: "미국 기준금리", fn: async () => {
      const got = await usPolicySeries(fromMs, nowMs, usrateMetric?.history);
      put("ecos:usrate", { n: "미국 기준금리 (연준)", u: "%", d: 3, src: `미 연준 목표 범위 중간값 (${got.resolution})` }, got.points, { step: true });
    },
  });

  console.log(`1년 히스토리: ${jobs.length}개 시계열 수집 시작`);
  await mapLimit(jobs, 6, async (job) => {
    try { await job.fn(); ok++; }
    catch (e) { failed++; console.warn(`  FAIL ${job.label}: ${e.message}`); }
  });

  const keys = Object.keys(series);
  if (!keys.length) throw new Error("1년 히스토리를 하나도 만들지 못함");

  const data = { generatedAt: new Date(nowMs).toISOString(), from: isoDate(fromMs), to: isoDate(nowMs), series };
  const out = `// 최근 1년 일별 종가 자료 (GitHub Actions가 웹 배포 직전 생성 · 저장소에는 커밋하지 않음)
// - 브라우저에서 직접 받을 수 없는 국내 주식·한국은행 금리 자료와, 통신이 막힐 때를 대비한 CNBC·바이낸스 자료.
// - p: [[YYYYMMDD, 값], ...] 날짜 오름차순
window.MARKET_HISTORY = ${JSON.stringify(data)};
`;
  await writeFile(OUT, out, "utf8");
  console.log(`history.js 갱신: ${keys.length}개 시계열 (${ok}건 성공, ${failed}건 실패), ${Math.round(out.length / 1024)}KB`);
  return { count: keys.length, ok, failed };
}
