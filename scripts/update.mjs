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
  { id: "ndx", group: "주식", name: "나스닥 100", unit: "pt", sym: ".NDX", kind: "index", close: "16:00" },
  { id: "usdkrw", group: "환율", name: "원/달러 (USD)", unit: "원", sym: "KRW=", kind: "market" },
  { id: "jpykrw", group: "환율", name: "원/엔 (100엔)", unit: "원", sym: "JPYKRW=", kind: "market", scale: 100 }, // CNBC는 1엔 기준 → 100엔 기준으로 표시
  { id: "eurkrw", group: "환율", name: "원/유로 (EUR)", unit: "원", sym: "EURKRW=", kind: "market" },
  { id: "us10y", group: "채권금리", name: "미국 국채 10년", unit: "%", sym: "US10Y", kind: "rate" },
  { id: "kr3y", group: "채권금리", name: "한국 국고채 3년", unit: "%", kind: "rate", source: "naver-bond", code: "KR3YT=RR" },
  { id: "krcorp3y", group: "채권금리", name: "한국 회사채 3년 (AA-)", unit: "%", kind: "rate", source: "ecos", stat: "817Y002", item: "010300000" },
  { id: "bokrate", group: "채권금리", name: "한국은행 기준금리", unit: "%", kind: "rate", source: "ecos", stat: "722Y001", item: "0101000", note: "금융통화위원회 결정 시에만 변경 · 시가·고가·저가 없음" },
  // 미국 기준금리: 연준 공식 페이지(FOMC 목표 범위)를 1차 출처로 쓴다. ECOS 902Y006은 월별이라 FOMC 결정이 한 달 늦게 들어온다.
  { id: "usrate", group: "채권금리", name: "미국 기준금리 (연준)", unit: "%", kind: "rate", source: "fed-target", note: "연준(FOMC) 결정 시에만 변경 · 시가·고가·저가 없음" },
  { id: "gold", group: "원자재", name: "금", unit: "달러/oz", sym: "@GC.1", kind: "market" },
  { id: "silver", group: "원자재", name: "은", unit: "달러/oz", sym: "@SI.1", kind: "market" },
  { id: "wti", group: "원자재", name: "WTI 유가", unit: "달러/배럴", sym: "@CL.1", kind: "market" },
  { id: "btc", group: "암호화폐", name: "비트코인", unit: "달러", sym: "BTC.CB=", kind: "market" },
  { id: "eth", group: "암호화폐", name: "이더리움", unit: "달러", sym: "ETH.CB=", kind: "market" },
  // CNBC에 BNB 시세가 없어 바이낸스 공개 시세(BNB/USDT, 24시간 기준)를 쓴다
  { id: "bnb", group: "암호화폐", name: "BNB", unit: "달러", kind: "market", source: "binance", pair: "BNBUSDT" },
];

// 미국 시가총액 상위 10개 기업: 아래 후보 대형주의 실제 시가총액을 매번 받아 상위 10개를 고른다.
const US_GROUP = "미국 시총 TOP 10";
const KR_GROUP = "한국 시총 TOP 10";
const US_POOL = [
  ["AAPL", "애플"], ["NVDA", "엔비디아"], ["GOOGL", "알파벳"], ["MSFT", "마이크로소프트"], ["AMZN", "아마존"],
  ["META", "메타"], ["TSLA", "테슬라"], ["AVGO", "브로드컴"], ["LLY", "일라이 릴리"], ["BRK.B", "버크셔 해서웨이"],
  ["WMT", "월마트"], ["JPM", "JP모건"], ["V", "비자"], ["AMD", "AMD"], ["XOM", "엑슨모빌"],
  ["JNJ", "존슨앤드존슨"], ["MA", "마스터카드"], ["ABBV", "애브비"], ["COST", "코스트코"], ["PLTR", "팔란티어"],
  ["PG", "P&G"], ["HD", "홈디포"], ["ORCL", "오라클"], ["BAC", "뱅크오브아메리카"], ["UNH", "유나이티드헬스"], ["NFLX", "넷플릭스"],
];
// "5.104T" → 5.104e12
const capNum = (s) => {
  const m = String(s || "").match(/^([\d.]+)\s*([TBM]?)$/);
  if (!m) return undefined;
  return Number(m[1]) * ({ T: 1e12, B: 1e9, M: 1e6 }[m[2]] || 1);
};
// 5.104e12 → "5.10조 달러", 8.6071e11 → "8,607억 달러"
const capLabel = (v) => (v >= 1e12 ? `${(v / 1e12).toFixed(2)}조 달러` : `${Math.round(v / 1e8).toLocaleString("en-US")}억 달러`);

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

async function fetchText(url, headers = HEADERS, timeoutMs = 30000) {
  const res = await fetch(url, { headers, signal: AbortSignal.timeout(timeoutMs) });
  if (!res.ok) throw new Error(`HTTP ${res.status} ${url}`);
  return res.text();
}

const fetchJson = async (url) => JSON.parse(await fetchText(url));

// 네이버 증권 채권 금리 (예: KR3YT=RR 한국 국채 3년)
async function fetchNaverBond(def, nowMs) {
  const j = await fetchJson(`https://m.stock.naver.com/front-api/marketIndex/productDetail?category=bond&reutersCode=${encodeURIComponent(def.code)}`);
  const r = j?.result;
  if (!j?.isSuccess || !r) throw new Error(j?.message || "결과 없음");
  const last = num(r.closePrice);
  if (!isNum(last)) throw new Error("금리 값 없음");
  let change = num(r.fluctuations);
  const dir = r.fluctuationsType?.name || r.compareToPreviousPrice?.name;
  if (isNum(change) && dir === "FALLING" && change > 0) change = -change;
  const traded = String(r.localTradedAt || "");
  const src = { name: "네이버 증권", url: `https://m.stock.naver.com/marketindex/bond/${encodeURIComponent(def.code)}` };
  return {
    id: def.id, group: def.group, name: def.name, unit: def.unit,
    value: round(last, 3), change: round(change, 3), changePct: MISSING,
    open: round(num(r.openPrice) || undefined, 3), high: round(num(r.highPrice) || undefined, 3), low: round(num(r.lowPrice) || undefined, 3),
    asOf: traded ? `${traded.slice(0, 10)} ${traded.slice(11, 16)} 시세 (한국 시간)` : MISSING,
    source: src, ohlcSource: src, collectedAt: kstIso(nowMs), note: "금리는 등락률 미사용",
  };
}

// 한국은행 ECOS 시장금리(일별). 인증키는 환경변수 ECOS_KEY가 있으면 쓰고, 없으면 공개 sample 키(최근 값 조회 가능, 10건 제한)를 쓴다.
// 일별 확정 금리라 시가·고가·저가는 없고, 변동폭은 직전 영업일 값과의 차이로 계산한다.
async function fetchEcos(def, nowMs) {
  const key = process.env.ECOS_KEY || "sample";
  const ymd = (ms) => kstDate(ms).replace(/-/g, "");
  const url = `https://ecos.bok.or.kr/api/StatisticSearch/${key}/json/kr/1/10/${def.stat}/D/${ymd(nowMs - 9 * 86400000)}/${ymd(nowMs)}/${def.item}`;
  const j = await fetchJson(url);
  const rows = (j?.StatisticSearch?.row || [])
    .map((r) => ({ time: String(r.TIME), v: num(r.DATA_VALUE) }))
    .filter((r) => isNum(r.v))
    .sort((a, b) => a.time.localeCompare(b.time));
  if (!rows.length) throw new Error(j?.RESULT?.MESSAGE || "ECOS 데이터 없음");
  const last = rows.at(-1);
  const prev = rows.at(-2);
  const src = { name: "한국은행 ECOS", url: "https://ecos.bok.or.kr/" };
  return {
    id: def.id, group: def.group, name: def.name, unit: def.unit,
    value: round(last.v, 3),
    change: prev ? round(last.v - prev.v, 3) : MISSING,
    changePct: MISSING, open: MISSING, high: MISSING, low: MISSING,
    asOf: `${last.time.slice(0, 4)}-${last.time.slice(4, 6)}-${last.time.slice(6, 8)} 일별 금리 (한국은행)`,
    source: src, ohlcSource: src, collectedAt: kstIso(nowMs),
    note: def.note || "일별 확정 금리 · 시가·고가·저가 없음",
  };
}

// ── 미국 기준금리 (연준 FOMC 목표 범위) ─────────────────
// 1차 출처: 연준 공식 "Open Market Operations" 페이지의 "FOMC's target federal funds rate or range" 표.
//   표의 날짜는 새 금리가 효력이 생긴 날(보통 결정 다음 날)이고, 값은 "4.00-4.25" 같은 목표 범위다.
//   결정 당일/다음 날 바로 갱신되므로 FOMC 결과가 즉시 반영된다.
// 2차 출처(표 파싱 실패 시): FRED의 연준 H.15 일별 목표 범위 DFEDTARU(상단)·DFEDTARL(하단).
//   FRED는 보통 하루 늦게 들어오므로 표를 못 읽었을 때만 쓴다.
// 화면에는 기존과 같이 범위의 중간값(4.125)을 쓰고, 변경 이력은 최신순 3건을 붙인다.
const FED_URL = "https://www.federalreserve.gov/monetarypolicy/openmarket.htm";
const FRED_URL = "https://fred.stlouisfed.org/graph/fredgraph.csv?id=DFEDTARU,DFEDTARL";
const MONTH_NO = { january: 1, february: 2, march: 3, april: 4, may: 5, june: 6, july: 7, august: 8, september: 9, october: 10, november: 11, december: 12 };
const tagText = (s) => String(s || "").replace(/<[^>]*>/g, " ").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();

// 목표 범위 문자열("4.00-4.25", "0-0.25", "1.00") → { lo, hi, mid }
function targetLevel(s) {
  const t = tagText(s);
  const m = t.match(/(\d+(?:\.\d+)?)\s*-\s*(\d+(?:\.\d+)?)/);
  const lo = m ? Number(m[1]) : Number(t.replace(/[^\d.]/g, ""));
  const hi = m ? Number(m[2]) : lo;
  if (!isFinite(lo) || !isFinite(hi)) return undefined;
  return { lo, hi, mid: (lo + hi) / 2 };
}

// 연준 표 → [{ date: "YYYY-MM-DD", lo, hi, mid }] 최신순 (표는 연도별로 나뉘어 있다)
function parseFedTargetTable(html) {
  const start = html.search(/FOMC's target federal funds rate or range/);
  let area = start >= 0 ? html.slice(start) : html;
  const cut = area.search(/Basis points:/); // 표 아래 각주 이후는 보지 않는다
  if (cut > 0) area = area.slice(0, cut);
  const out = [];
  for (const tm of area.matchAll(/<h4[^>]*>\s*(\d{4})\s*<\/h4>[\s\S]*?<table[\s\S]*?<\/table>/g)) {
    const year = Number(tm[1]);
    for (const rm of tm[0].matchAll(/<tr>([\s\S]*?)<\/tr>/g)) {
      const cells = [...rm[1].matchAll(/<td[^>]*>([\s\S]*?)<\/td>/g)].map((c) => tagText(c[1]));
      if (cells.length < 4) continue;
      const dm = cells[0].match(/^([A-Za-z]+)\s+(\d{1,2})/);
      const mo = dm && MONTH_NO[dm[1].toLowerCase()];
      const lv = targetLevel(cells[3]);
      if (!mo || !lv) continue;
      out.push({ date: `${year}-${String(mo).padStart(2, "0")}-${String(Number(dm[2])).padStart(2, "0")}`, ...lv });
    }
  }
  out.sort((a, b) => b.date.localeCompare(a.date));
  return out;
}

async function fetchFedTargetFromPage() {
  const rows = parseFedTargetTable(await fetchText(FED_URL));
  if (!rows.length) throw new Error("연준 표에서 금리 행을 찾지 못함");
  const latest = Date.parse(rows[0].date);
  if (!isFinite(latest) || latest < Date.now() - 5 * 365 * 86400000) throw new Error(`연준 표 최신 행이 오래됨 (${rows[0].date})`); // 장기 동결 대비 5년
  return { rows, src: { name: "미 연방준비제도 (Fed)", url: FED_URL }, label: "미 연준 공식" };
}

// FRED는 브라우저식 User-Agent를 막는 경우가 있어 단순한 헤더로 요청한다
const FRED_HEADERS = { "User-Agent": "Mozilla/5.0", Accept: "*/*" };

// FRED 일별 목표 범위 → 값이 바뀐 날만 변경 이력으로
async function fetchFedTargetFromFred() {
  const csv = await fetchText(FRED_URL, FRED_HEADERS);
  const daily = [];
  for (const line of csv.trim().split(/\r?\n/).slice(1)) {
    const [date, upper, lower] = line.split(",");
    const hi = num(upper), lo = num(lower);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date || "") || !isNum(hi) || !isNum(lo)) continue;
    daily.push({ date, lo, hi, mid: (lo + hi) / 2 });
  }
  if (!daily.length) throw new Error("FRED 목표 범위 데이터 없음");
  const changes = daily.filter((r, i) => i === 0 || r.lo !== daily[i - 1].lo || r.hi !== daily[i - 1].hi);
  return { rows: changes.reverse(), src: { name: "FRED (연준 H.15)", url: "https://fred.stlouisfed.org/series/DFEDTARU" }, label: "FRED" };
}

async function fetchFedRate(def, nowMs, prevMetric) {
  let got;
  try { got = await fetchFedTargetFromPage(); }
  catch (e) { console.warn(`연준 공식 페이지 실패, FRED로 대체: ${e.message}`); got = await fetchFedTargetFromFred(); }
  const { rows, src, label } = got;
  const [now, prev] = rows;
  // 이미 더 새로운 기준일의 값을 가지고 있으면(예: FRED가 하루 늦을 때) 되돌리지 않고 그 값을 그대로 쓴다
  const held = String(prevMetric?.asOf || "").match(/^(\d{4}-\d{2}-\d{2})/)?.[1];
  if (held && held > now.date) throw new Error(`가지고 있는 값(${held})이 새로 받은 값(${now.date})보다 최신`);
  const history = [];
  for (const r of rows) { // 최신순 3건, 같은 달에 두 번 바뀐 경우는 최신 것만
    const ym = r.date.slice(0, 7);
    if (history.some((h) => h.ym === ym)) continue;
    history.push({ value: round(r.mid, 3), ym });
    if (history.length === 3) break;
  }
  return {
    id: def.id, group: def.group, name: def.name, unit: def.unit,
    value: round(now.mid, 3), change: prev ? round(now.mid - prev.mid, 3) : MISSING,
    changePct: MISSING, open: MISSING, high: MISSING, low: MISSING,
    asOf: `${now.date} 기준 (${label})`,
    source: src, ohlcSource: src, collectedAt: kstIso(nowMs),
    note: `${def.note} · 목표 범위 ${now.lo.toFixed(2)}~${now.hi.toFixed(2)}% 중간값`, history,
  };
}

// 바이낸스 공개 시세(24시간 기준). data-api.binance.vision은 미국 서버에서도 열린다.
async function fetchBinance(def, nowMs) {
  const r = await fetchJson(`https://data-api.binance.vision/api/v3/ticker/24hr?symbol=${def.pair}`);
  const last = num(r.lastPrice);
  if (!isNum(last)) throw new Error("가격 없음");
  const src = { name: "바이낸스", url: `https://www.binance.com/en/trade/${def.pair.replace("USDT", "_USDT")}` };
  return {
    id: def.id, group: def.group, name: def.name, unit: def.unit,
    value: round(last, 2), change: round(num(r.priceChange), 2), changePct: round(num(r.priceChangePercent), 2),
    open: round(num(r.openPrice), 2), high: round(num(r.highPrice), 2), low: round(num(r.lowPrice), 2),
    asOf: `${kstIso(r.closeTime || nowMs).slice(0, 16).replace("T", " ")} 시세 (한국 시간, 24시간 기준)`,
    source: src, ohlcSource: src, collectedAt: kstIso(nowMs), note: "USDT 기준 시세",
  };
}

// 한국은행 기준금리: 현재 금리와 직전 두 번의 변경 이력(금리·변경 년월). ECOS 월별 자료를 10개월씩 거슬러 올라가며 찾는다.
async function fetchBokHistory(def, nowMs) {
  const key = process.env.ECOS_KEY || "sample";
  const kst = kstDate(nowMs);
  let y = Number(kst.slice(0, 4)), mo = Number(kst.slice(5, 7));
  const ym = (yy, mm) => `${yy}${String(mm).padStart(2, "0")}`;
  const shift = (yy, mm, d) => { const t = yy * 12 + (mm - 1) + d; return [Math.floor(t / 12), (t % 12) + 1]; };
  const byMonth = new Map();
  const changes = () => {
    const s = [...byMonth.entries()].sort((a, b) => a[0].localeCompare(b[0]));
    const out = [];
    for (let i = 1; i < s.length; i++) if (s[i][1] !== s[i - 1][1]) out.push({ value: s[i][1], ym: `${s[i][0].slice(0, 4)}-${s[i][0].slice(4)}` });
    return out;
  };
  for (let k = 0; k < 12 && changes().length < 3; k++) {
    const [ey, em] = shift(y, mo, -10 * k);
    const [sy, sm] = shift(ey, em, -9);
    const j = await fetchJson(`https://ecos.bok.or.kr/api/StatisticSearch/${key}/json/kr/1/10/${def.stat}/M/${ym(sy, sm)}/${ym(ey, em)}/${def.item}`);
    for (const r of j?.StatisticSearch?.row || []) { const v = num(r.DATA_VALUE); if (isNum(v)) byMonth.set(String(r.TIME), v); }
  }
  const ch = changes();
  if (ch.length < 3) throw new Error(`변경 이력 ${ch.length}건뿐`);
  const months = [...byMonth.entries()].sort((a, b) => a[0].localeCompare(b[0]));
  const [lt, lv] = months.at(-1);
  const history = ch.slice(-3).reverse(); // 최신순: 현재 금리 → 직전 → 그 전
  history.latest = { time: lt, v: lv, prev: months.at(-2)?.[1] };
  return history;
}

// 월별 정책금리(예: 미국 연준 기준금리, ECOS 국제 주요국 정책금리). 한국은행 기준금리와 같은 양식으로 변경 이력을 붙인다.
async function fetchPolicyRate(def, nowMs) {
  const history = await fetchBokHistory(def, nowMs);
  const { time, v, prev } = history.latest;
  const src = { name: "한국은행 ECOS (국제 주요국 정책금리)", url: "https://ecos.bok.or.kr/" };
  return {
    id: def.id, group: def.group, name: def.name, unit: def.unit,
    value: round(v, 3), change: isNum(prev) ? round(v - prev, 3) : MISSING,
    changePct: MISSING, open: MISSING, high: MISSING, low: MISSING,
    asOf: `${time.slice(0, 4)}-${time.slice(4)} 월별 정책금리 (한국은행 ECOS)`,
    source: src, ohlcSource: src, collectedAt: kstIso(nowMs),
    note: def.note, history: [...history],
  };
}

async function fetchQuotes(symList = METRICS.filter((m) => m.sym).map((m) => m.sym)) {
  const symbols = symList.join("|");
  const url = `https://quote.cnbc.com/quote-html-webservice/restQuote/symbolType/symbol?symbols=${encodeURIComponent(symbols)}&requestMethod=itv&noform=1&partnerId=2&fund=1&exthrs=1&output=json`;
  const json = JSON.parse(await fetchText(url));
  const list = json?.FormattedQuoteResult?.FormattedQuote || [];
  return new Map(list.filter((q) => q && q.code === 0).map((q) => [q.symbol, q]));
}

function buildMetric(def, q, nowMs) {
  const sc = def.scale || 1; // 원/엔처럼 표시 단위를 바꿀 때 곱하는 배수 (100엔 기준 → 100)
  const sNum = (s) => { const v = num(s); return isNum(v) ? v * sc : v; };
  const last = sNum(q.last);
  if (!isNum(last)) throw new Error(`no price for ${def.sym}`);
  const prevClose = sNum(q.previous_day_closing);
  const isRate = def.kind === "rate";
  const d = isRate ? 3 : 2;
  // 변동폭·등락률은 CNBC가 준 값을 그대로 쓴다.
  // (장 마감 뒤에는 previous_day_closing이 당일 종가와 같아져 직접 빼면 0이 되므로 계산하지 않는다)
  // 금리만 CNBC 변동폭이 소수 둘째 자리로 반올림되어 있어, 전일 종가가 정상일 때 직접 계산한다.
  let change = sNum(q.change);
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
    // 프리마켓 등에는 CNBC가 당일 시가·고가·저가를 0으로 초기화하므로 0은 "값 없음"으로 본다
    open: round(sNum(q.open) || undefined, d),
    high: round(sNum(q.high) || undefined, d),
    low: round(sNum(q.low) || undefined, d),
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

// 이번에 시가·고가·저가를 못 받았지만, 기준일(asOf)이 같은 직전 수집값이 있으면 그 값을 이어서 쓴다
function carryOhlc(m, prevMetrics) {
  const old = (prevMetrics || []).find((p) => p.id === m.id);
  if (!old || old.asOf !== m.asOf) return m;
  for (const k of ["open", "high", "low"]) if (m[k] === MISSING && isNum(old[k]) && old[k] !== 0) m[k] = old[k];
  return m;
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
      if (def.source === "none") {
        // 무료로 자동 수집할 출처를 아직 찾지 못한 지표: 값을 지어내지 않고 "확인 필요"로 둔다
        metrics.push({
          id: def.id, group: def.group, name: def.name, unit: def.unit,
          value: MISSING, change: MISSING, changePct: MISSING, open: MISSING, high: MISSING, low: MISSING,
          asOf: MISSING, source: { name: MISSING, url: "" }, ohlcSource: { name: MISSING, url: "" },
          collectedAt: kstIso(nowMs), note: "자동 수집 출처 준비 중",
        });
        continue;
      }
      if (def.source === "fed-target") {
        try { metrics.push(await fetchFedRate(def, nowMs, prev.metrics?.find((m) => m.id === def.id))); fresh++; console.log(`OK ${def.id} (fed)`); }
        catch (e) { console.warn(`FAIL ${def.id}: ${e.message}`); const old = prev.metrics?.find((m) => m.id === def.id); metrics.push(old || { id: def.id, group: def.group, name: def.name, unit: def.unit, value: MISSING, change: MISSING, changePct: MISSING, open: MISSING, high: MISSING, low: MISSING, asOf: MISSING, source: { name: MISSING, url: "" }, ohlcSource: { name: MISSING, url: "" }, collectedAt: kstIso(nowMs), note: "시세를 가져오지 못함" }); }
        continue;
      }
      if (def.source === "ecos-policy") {
        try { metrics.push(await fetchPolicyRate(def, nowMs)); fresh++; console.log(`OK ${def.id} (ecos-policy)`); }
        catch (e) { console.warn(`FAIL ${def.id}: ${e.message}`); const old = prev.metrics?.find((m) => m.id === def.id); metrics.push(old || { id: def.id, group: def.group, name: def.name, unit: def.unit, value: MISSING, change: MISSING, changePct: MISSING, open: MISSING, high: MISSING, low: MISSING, asOf: MISSING, source: { name: MISSING, url: "" }, ohlcSource: { name: MISSING, url: "" }, collectedAt: kstIso(nowMs), note: "시세를 가져오지 못함" }); }
        continue;
      }
      if (def.source === "ecos") {
        const em = await fetchEcos(def, nowMs);
        if (def.id === "bokrate") {
          try { em.history = await fetchBokHistory(def, nowMs); }
          catch (e) { console.warn("기준금리 변경 이력 실패:", e.message); em.history = prev.metrics?.find((m) => m.id === def.id)?.history; if (!em.history) delete em.history; }
        }
        metrics.push(em);
        fresh++;
        console.log(`OK ${def.id} (ecos)`);
        continue;
      }
      if (def.source === "binance") {
        metrics.push(await fetchBinance(def, nowMs));
        fresh++;
        console.log(`OK ${def.id} (binance)`);
        continue;
      }
      if (def.source === "naver-bond") {
        metrics.push(carryOhlc(await fetchNaverBond(def, nowMs), prev.metrics));
        fresh++;
        console.log(`OK ${def.id} (naver)`);
        continue;
      }
      const q = quotes.get(def.sym);
      if (!q) throw new Error("응답에 없음");
      metrics.push(carryOhlc(buildMetric(def, q, nowMs), prev.metrics));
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

  // 미국 시가총액 상위 10개
  try {
    const pool = await fetchQuotes(US_POOL.map(([sym]) => sym));
    const ranked = US_POOL
      .map(([sym, ko]) => ({ sym, ko, q: pool.get(sym), cap: capNum(pool.get(sym)?.mktcapView) }))
      .filter((x) => x.q && isNum(x.cap))
      .sort((a, b) => b.cap - a.cap)
      .slice(0, 10);
    if (ranked.length < 10) throw new Error(`시가총액을 받은 종목이 ${ranked.length}개뿐`);
    ranked.forEach((x, i) => {
      const def = { id: `us-${x.sym.toLowerCase().replace(/\./g, "")}`, group: US_GROUP, name: `${i + 1}. ${x.ko} · ${x.sym}`, unit: "달러", sym: x.sym, kind: "index", close: "16:00" };
      metrics.push(carryOhlc({ ...buildMetric(def, x.q, nowMs), marketCap: capLabel(x.cap) }, prev.metrics));
    });
    console.log(`US top10: ${ranked.map((x) => `${x.sym} ${x.q.mktcapView}`).join(", ")}`);
  } catch (e) {
    console.warn("미국 시총 상위 10개를 가져오지 못함:", e.message);
    metrics.push(...(prev.metrics || []).filter((m) => m.group === US_GROUP));
  }

  // 한국 시가총액 상위 10개 (네이버 증권: 코스피 상위 20 + 코스닥 상위 5에서 우선주를 빼고 시가총액 순)
  try {
    const lists = await Promise.all([
      fetchJson("https://m.stock.naver.com/api/stocks/marketValue/KOSPI?page=1&pageSize=20"),
      fetchJson("https://m.stock.naver.com/api/stocks/marketValue/KOSDAQ?page=1&pageSize=5"),
    ]);
    const ranked = lists.flatMap((l) => l?.stocks || [])
      .filter((s) => s.stockEndType === "stock" && /0$/.test(s.itemCode)) // 종목코드 끝자리 0 = 보통주 (우선주 제외)
      .map((s) => ({ s, cap: num(s.marketValue) }))
      .filter((x) => isNum(x.cap))
      .sort((a, b) => b.cap - a.cap)
      .slice(0, 10);
    if (ranked.length < 10) throw new Error(`시가총액을 받은 종목이 ${ranked.length}개뿐`);
    for (const [i, { s }] of ranked.entries()) {
      const ohlc = {};
      try {
        const info = await fetchJson(`https://m.stock.naver.com/api/stock/${s.itemCode}/integration`);
        for (const t of info?.totalInfos || []) ohlc[t.code] = num(t.value);
      } catch (e) { console.warn(`시가·고가·저가 실패 ${s.itemCode}: ${e.message}`); }
      const traded = String(s.localTradedAt || "");
      const date = traded.slice(0, 10) || MISSING;
      const live = s.marketStatus === "OPEN";
      const src = { name: "네이버 증권", url: `https://m.stock.naver.com/domestic/stock/${s.itemCode}` };
      metrics.push(carryOhlc({
        id: `kr-${s.itemCode}`, group: KR_GROUP, name: `${i + 1}. ${s.stockName}`, unit: "원",
        value: round(num(s.closePrice), 0),
        change: round(num(s.compareToPreviousClosePrice), 0),
        changePct: round(num(s.fluctuationsRatio), 2),
        open: round(ohlc.openPrice || undefined, 0),
        high: round(ohlc.highPrice || undefined, 0),
        low: round(ohlc.lowPrice || undefined, 0),
        decimals: 0,
        asOf: live ? `${date} ${traded.slice(11, 16)} 장중 (한국 시간)` : `${date} 종가 (한국 시간 기준)`,
        source: src, ohlcSource: src,
        collectedAt: kstIso(nowMs), note: "",
        marketCap: s.marketValueHangeul ? `${s.marketValueHangeul}` : MISSING,
      }, prev.metrics));
    }
    console.log(`KR top10: ${ranked.map((x) => `${x.s.stockName} ${x.s.marketValueHangeul}`).join(", ")}`);
  } catch (e) {
    console.warn("한국 시총 상위 10개를 가져오지 못함:", e.message);
    metrics.push(...(prev.metrics || []).filter((m) => m.group === KR_GROUP));
  }

  let news = prev.news || [];
  try {
    // 한국 기사 12개(국내 증시·뉴욕증시·환율 검색 결과를 합쳐 중복 제목 제거, 최신순) + 미국 영문 기사 3개
    // 최근 48시간 안의 기사만 쓴다.
    const since = nowMs - 48 * 3600 * 1000;
    const recent = (list) => list.filter((n) => n.pub >= since);
    const uniq = (list) => { const seen = new Set(); return list.filter((n) => (seen.has(n.title) ? false : seen.add(n.title))); };
    const krPools = await Promise.all([
      fetchNews("코스피 마감 시황", "ko", 10),
      fetchNews("뉴욕증시 마감", "ko", 8),
      fetchNews("원달러 환율 마감", "ko", 6),
    ]);
    const kr = uniq(recent(krPools.flat()).sort((a, b) => b.pub - a.pub)).slice(0, 12);
    const us = uniq(recent(await fetchNews("Wall Street stocks close", "en", 8))).slice(0, 3);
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

  // 검색창용 한국 종목 목록(코스피 상위 200 + 코스닥 상위 100). 실패하면 이전 stocks.js를 그대로 둔다.
  let catalog = null;
  try { catalog = await buildKrCatalog(nowMs); } catch (e) { console.warn("한국 종목 목록 갱신 실패(이전 목록 유지):", e.message); }
  try { await buildUsSymbols(nowMs); } catch (e) { console.warn("미국 종목 이름 목록 갱신 실패(이전 목록 유지):", e.message); }

  // 카드를 눌렀을 때 보여 줄 최근 1년 일별 종가 → web/history.js (배포 파일에만 들어가고 저장소에는 커밋하지 않는다)
  // 브라우저에서 직접 받을 수 없는 한국은행 금리 자료와, 통신이 막힐 때를 대비한 CNBC·바이낸스 자료를 여기서 모아 둔다.
  // 실패해도 위 자료 갱신은 그대로 둔다.
  try {
    const { buildHistory } = await import("./history.mjs"); // 문법 오류가 있어도 시세 갱신까지 멈추지 않도록 동적 import
    await buildHistory({ metrics, nowMs });
  } catch (e) {
    console.warn("1년 히스토리 생성 실패(그래프는 CNBC·바이낸스 직접 조회로 동작):", e.message);
  }

  // 국내 상장주식 전 종목의 최근 1년 일별 종가 → web/kr-h/{종목코드}.json (배포 파일에만)
  // data/kr에 하루 한 장씩 쌓아 둔 종가에서 만들고, 장 마감 뒤에는 그날 종가를 한 장 더 남긴다.
  // 실패해도 위 자료 갱신은 그대로 두고, 이전에 배포한 종목별 파일은 손대지 않는다.
  if (catalog?.rows?.length) {
    try {
      const { buildKrHistory } = await import("./kr-history.mjs");
      await buildKrHistory({ rows: catalog.rows, tradedAt: catalog.tradedAt, nowMs });
    } catch (e) {
      console.warn("국내 종목 1년 그래프 생성 실패(이전 배포본 유지):", e.message);
    }
  }
}

// 검색창용 한국 종목 목록 → web/stocks.js. 행: [종목코드, 종목명, 시장(0 코스피·1 코스닥), 현재가, 전일대비, 등락률, 시가총액(억원)]
const STOCKS_FILE = new URL("../web/stocks.js", import.meta.url);
// 검색창에서 자주 찾는 해외 종목 티커 (web/search.js의 한글 이름 목록과 같은 종목 + 대표 ETF)
const US_SEARCH = "AAPL NVDA GOOGL MSFT AMZN META TSLA AVGO LLY BRK.B WMT JPM V AMD XOM JNJ MA ABBV COST PLTR PG HD ORCL BAC UNH NFLX INTC DIS KO PEP NKE SBUX MCD BA QCOM ADBE CRM UBER ABNB COIN MU TSM BABA CPNG IONQ HOOD RIVN PFE MRNA CSCO IBM GS MS CVX NVO ASML SMCI APP SPOT SHOP BLK SPY QQQ".split(" ");
async function buildKrCatalog(nowMs) {
  // 코스피·코스닥 전체: 네이버 시가총액 순위 목록을 100개씩 끝까지 받는다(ETF·ETN은 제외하고 기업만).
  const rows = [];
  let tradedAt = "";
  let failedPages = 0;
  const page = (market, p) => fetchJson(`https://m.stock.naver.com/api/stocks/marketValue/${market}?page=${p}&pageSize=100`).catch(() => { failedPages++; return null; });
  for (const [market, mk] of [["KOSPI", 0], ["KOSDAQ", 1]]) {
    const first = await page(market, 1);
    const lastPage = Math.min(40, Math.ceil((first?.totalCount || 0) / 100)); // 안전 상한 40페이지
    const lists = [first];
    for (let p = 2; p <= lastPage; p += 4) {
      const batch = [];
      for (let q = p; q < p + 4 && q <= lastPage; q++) batch.push(page(market, q));
      lists.push(...(await Promise.all(batch)));
    }
    for (const j of lists) {
      for (const s of j?.stocks || []) {
        if (s.stockEndType !== "stock") continue; // ETF·ETN 등은 제외
        const price = num(s.closePrice);
        const cap = num(s.marketValue);
        if (!isNum(price) || !isNum(cap)) continue;
        const falling = s.compareToPreviousPrice?.name === "FALLING";
        let change = Math.abs(num(s.compareToPreviousClosePrice) || 0);
        if (falling) change = -change;
        rows.push([s.itemCode, s.stockName, mk, price, change, num(s.fluctuationsRatio) ?? 0, cap]);
        if (!tradedAt && s.localTradedAt) tradedAt = s.localTradedAt;
      }
    }
  }
  rows.sort((a, b) => b[6] - a[6]); // 시가총액 큰 순
  if (rows.length < 1500 || failedPages > 3) throw new Error(`종목 ${rows.length}개, 실패한 페이지 ${failedPages}개 — 목록이 불완전해 갱신하지 않음`);

  // 자주 찾는 해외 종목 시세도 함께 저장 (브라우저에서 CNBC 실시간 조회가 안 될 때 검색창이 대신 보여 준다)
  const us = {};
  try {
    const m = await fetchQuotes(US_SEARCH);
    for (const [sym, q] of m) {
      if (!isNum(num(q.last))) continue;
      const e = q.ExtendedMktQuote;
      us[sym] = {
        symbol: sym, name: q.name, last: q.last, change: q.change, change_pct: q.change_pct,
        open: q.open, high: q.high, low: q.low, mktcapView: q.mktcapView, currencyCode: q.currencyCode, last_time: q.last_time,
        ...(e ? { ExtendedMktQuote: { type: e.type, last: e.last, change_pct: e.change_pct } } : {}),
      };
    }
  } catch (e) { console.warn("해외 종목 시세 저장 실패:", e.message); }

  const data = { generatedAt: kstIso(nowMs), tradedAt, rows, us };
  await writeFile(STOCKS_FILE, `// 검색창용 한국 종목 목록 (GitHub Actions 자동 생성)\nwindow.KR_STOCKS = ${JSON.stringify(data)};\n`, "utf8");
  console.log(`stocks.js 갱신: ${rows.length}개 (실패한 페이지 ${failedPages}개)`);
  return data;
}

// 미국 상장 기업 이름·티커 목록 → web/us-symbols.js. 나스닥·NYSE·NYSE American 보통주만(ETF·워런트·우선주·테스트 종목 제외).
// 행: [티커, 이름, 거래소(Q 나스닥·N NYSE·A NYSE American)]. 거의 바뀌지 않아 7일마다만 새로 받는다.
const US_SYMBOLS_FILE = new URL("../web/us-symbols.js", import.meta.url);
async function buildUsSymbols(nowMs) {
  try {
    const old = await readFile(US_SYMBOLS_FILE, "utf8");
    const m = old.match(/"generatedAt":"([^"]+)"/);
    if (m && nowMs - Date.parse(m[1]) < 7 * 86400000) return;
  } catch { /* 파일이 아직 없으면 새로 만든다 */ }

  const [nas, oth] = await Promise.all([
    fetchText("https://www.nasdaqtrader.com/dynamic/SymDir/nasdaqlisted.txt"),
    fetchText("https://www.nasdaqtrader.com/dynamic/SymDir/otherlisted.txt"),
  ]);
  const clean = (name) => name.split(" - ")[0]
    .replace(/\s+(Class [A-Z]) (Common Stock|Ordinary Shares?|Common Shares?).*$/i, " $1")
    .replace(/\s+(Common Stock|Ordinary Shares?|Common Shares?|Capital Stock|American Depositary Shares?|Depositary Shares?).*$/i, "")
    .replace(/,?\s*$/, "").trim();
  const BAD_NAME = /\b(warrants?|rights?|units?|preferred|notes?|debentures?|subordinated|depositary shares?.*representing.*preferred)\b|%/i;
  const BAD_SYM = /[$^~]/;
  const seen = new Set();
  const rows = [];
  const add = (sym, rawName, ex) => {
    if (!sym || BAD_SYM.test(sym) || !/^[A-Z][A-Z0-9.\-]{0,5}$/.test(sym) || seen.has(sym) || BAD_NAME.test(rawName)) return;
    const name = clean(rawName);
    if (!name) return;
    seen.add(sym);
    rows.push([sym, name, ex]);
  };
  for (const line of nas.split(/\r?\n/).slice(1)) {
    const f = line.split("|");
    if (f.length < 7 || f[3] !== "N" || f[6] !== "N") continue; // 테스트 종목·ETF 제외
    add(f[0], f[1], "Q");
  }
  for (const line of oth.split(/\r?\n/).slice(1)) {
    const f = line.split("|");
    if (f.length < 7 || f[4] !== "N" || f[6] !== "N" || (f[2] !== "N" && f[2] !== "A")) continue; // ETF·테스트 제외, NYSE·NYSE American만
    add(f[0], f[1], f[2]);
  }
  if (rows.length < 3000) throw new Error(`미국 종목이 ${rows.length}개뿐 — 갱신하지 않음`);
  await writeFile(US_SYMBOLS_FILE, `// 검색창용 미국 상장 기업 이름·티커 목록 (nasdaqtrader.com 공개 목록, 7일마다 자동 갱신)\nwindow.US_SYMBOLS = ${JSON.stringify({ generatedAt: kstIso(nowMs), rows })};\n`, "utf8");
  console.log(`us-symbols.js 갱신: ${rows.length}개`);
}

main().catch((e) => { console.error(e); process.exit(1); });
