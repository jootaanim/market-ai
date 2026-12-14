// 국내 상장주식 전 종목의 과거 1년 일별 종가를 네이버 증권에서 받아 data/kr/YYYYMMDD.json (하루 한 장)으로 남긴다.
//
// 평소에는 update.mjs가 장 마감 뒤 하루 한 장씩만 더하므로 이 스크립트는 쓰지 않는다.
//  - 처음 한 번(과거 1년을 채울 때)
//  - data/kr/ 자료가 비었거나 크게 빠졌을 때 복구할 때
//
// 실행: node scripts/backfill-kr.mjs [종목수 제한]
//   네이버 증권 일별 차트 주소는 브라우저에서는 CORS로 막히지만(403), 서버·Actions에서는 그대로 받을 수 있다.
import { readFile, writeFile, mkdir } from "node:fs/promises";

const STOCKS_FILE = new URL("../web/stocks.js", import.meta.url);
const DATA_DIR = new URL("../data/kr/", import.meta.url);
const UA = "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36";
const DAY = 86400000;
const WINDOW_DAYS = 366;
const CONCURRENCY = 10;
const MIN_STOCKS_PER_DAY = 1000;

const isNum = (v) => typeof v === "number" && Number.isFinite(v);
const pad = (n) => String(n).padStart(2, "0");
function kstDate(ms) {
  const p = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Seoul", year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(new Date(ms));
  const g = (t) => p.find((x) => x.type === t).value;
  return `${g("year")}${g("month")}${g("day")}`;
}

async function readRows() {
  const src = await readFile(STOCKS_FILE, "utf8");
  const data = JSON.parse(src.slice(src.indexOf("{"), src.lastIndexOf("}") + 1));
  return { rows: data.rows || [], tradedAt: data.tradedAt || "" };
}

async function chartDaily(code, from, to) {
  const url = `https://api.stock.naver.com/chart/domestic/item/${code}/day?startDateTime=${from}0000&endDateTime=${to}0000`;
  const res = await fetch(url, { headers: { "User-Agent": UA, Accept: "application/json" }, signal: AbortSignal.timeout(25000) });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const arr = await res.json();
  if (!Array.isArray(arr)) throw new Error("차트 형식이 아님");
  const out = [];
  for (const r of arr) {
    const d = String(r?.localDate || "");
    const v = Number(r?.closePrice);
    if (!/^\d{8}$/.test(d) || !isNum(v) || v <= 0) continue;
    out.push([Number(d), Math.round(v)]);
  }
  return out;
}

const { rows, tradedAt } = await readRows();
const limit = Number(process.argv[2] || 0);
const list = (limit > 0 ? rows.slice(0, limit) : rows).filter((r) => /^[0-9A-Z]{6}$/.test(String(r[0])));
if (!list.length) throw new Error("stocks.js에 종목이 없습니다");
console.log(`과거 1년 일별 종가 수집: ${list.length}종목 (동시 ${CONCURRENCY})`);

const now = Date.now();
const from = Number(kstDate(now - WINDOW_DAYS * DAY));
const to = kstDate(now);

const byDay = new Map(); // 20261214 → Map(code → price)
let done = 0, failed = [];
let cursor = 0;
const t0 = performance.now();
await Promise.all(Array.from({ length: Math.min(CONCURRENCY, list.length) }, async () => {
  while (cursor < list.length) {
    const row = list[cursor++];
    const code = String(row[0]);
    let points = null;
    for (let attempt = 1; attempt <= 2 && !points; attempt++) {
      try {
        points = await chartDaily(code, from, to);
        if (!points.length) throw new Error("값 없음");
      } catch (e) {
        if (attempt === 2) failed.push(`${code} ${e.message}`);
      }
    }
    if (points) {
      for (const [d, v] of points) {
        if (d < from) continue;
        let m = byDay.get(d);
        if (!m) byDay.set(d, (m = new Map()));
        m.set(code, v);
      }
    }
    done++;
    if (done % 500 === 0) console.log(`  ${done}/${list.length} … ${((performance.now() - t0) / 1000).toFixed(0)}s`);
  }
}));

const days = [...byDay.keys()].sort((a, b) => a - b);
console.log(`받은 날짜 ${days.length}일 (${days[0]}~${days.at(-1)}), 실패 ${failed.length}종목`);
if (failed.length) console.log(`  실패 예: ${failed.slice(0, 5).join(" / ")}`);

await mkdir(DATA_DIR, { recursive: true });
let written = 0;
for (const d of days) {
  const m = byDay.get(d);
  if (m.size < MIN_STOCKS_PER_DAY) {
    console.log(`  ${d}: ${m.size}종목뿐이라 건너뜀`);
    continue;
  }
  const p = [...m.entries()].sort((a, b) => a[0].localeCompare(b[0]));
  const body = `${JSON.stringify({ t: `${String(d).slice(0, 4)}-${String(d).slice(4, 6)}-${String(d).slice(6, 8)} 15:30`, p })}\n`;
  await writeFile(new URL(`${d}.json`, DATA_DIR), body, "utf8");
  written++;
}
console.log(`data/kr에 ${written}일치 저장 완료 (${((performance.now() - t0) / 1000).toFixed(0)}s)`);
console.log(`목록 기준 시각(tradedAt): ${tradedAt}`);
