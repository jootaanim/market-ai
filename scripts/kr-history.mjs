// 국내 상장주식 전 종목의 최근 1년 일별 종가 → web/kr-h/{종목코드}.json (배포 파일에만 들어가고 저장소에는 커밋하지 않는다)
//
// 자료가 두 곳에 나뉘어 있는 이유:
//  1) data/kr/YYYYMMDD.json — 하루에 한 장, 그날 전 종목의 종가. 배포 전에 만들어 두는 씨앗 자료로 저장소에 커밋한다.
//     하루에 한 파일(약 40KB)씩만 늘어나고, 지난 날짜의 값은 다시 계산할 필요가 없어 가볍다.
//  2) web/kr-h/{코드}.json — 종목별 시계열. 브라우저는 누른 종목의 파일 하나(약 4KB)만 받으면 된다.
//     모든 시각에 다시 만들어 배포하므로 저장소에는 커밋하지 않는다.
//
// 갱신 방식:
//  - 장 마감 뒤 밤사이(자정~오전 8시) 실행될 때, 그 전날 종가를 stocks.js의 현재가에서 한 장으로 남기고 git에 커밋한다.
//  - 장중에는 stocks.js의 현재가를 마지막 점으로 얹어 두어, 그래프에서 오늘 값까지 보인다(장전 예상체결가는 쓰지 않는다).
//  - 국내 주식 일별 자료는 브라우저에서 직접 받을 수 없다(네이버·다음 모두 CORS 403). 그래서 미리 만들어 둔다.
import { readdir, readFile, writeFile, mkdir, rm, rename } from "node:fs/promises";
import { execFile } from "node:child_process";

const DATA_DIR = new URL("../data/kr/", import.meta.url); // 커밋하는 씨앗 자료
const OUT_DIR = new URL("../web/kr-h/", import.meta.url); // 배포하는 종목별 파일
const TMP_DIR = new URL("../web/kr-h.build/", import.meta.url);
const REPO = new URL("../", import.meta.url);

const DAY = 86400000;
const WINDOW_DAYS = 366;
const OPEN_MINUTES = 9 * 60; // 장 시작(한국). 이 시각부터 장중 현재가를 마지막 점으로 얹는다
const UA = "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36";

const isNum = (v) => typeof v === "number" && Number.isFinite(v);
const pad = (n) => String(n).padStart(2, "0");

function kstParts(ms) {
  const p = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Seoul", year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit", hour12: false,
  }).formatToParts(new Date(ms));
  const g = (t) => (p.find((x) => x.type === t) || {}).value;
  return { y: Number(g("year")), m: Number(g("month")), d: Number(g("day")), hh: Number(g("hour")), mm: Number(g("minute")) };
}
const isoDate = (ms) => { const { y, m, d } = kstParts(ms); return `${y}-${pad(m)}-${pad(d)}`; };
const dateNumber = (iso) => Number(String(iso).replace(/-/g, ""));

// ── data/kr/YYYYMMDD.json 읽기 ─────────────────────────────
// 파일 한 장: { "t": "2026-12-14 20:20", "p": [["005930", 175200], ...] }
async function readDaily(fromDateNum) {
  let names = [];
  try { names = await readdir(DATA_DIR); } catch { return new Map(); }
  const days = names.filter((n) => /^\d{8}\.json$/.test(n)).map((n) => n.slice(0, 8)).sort();
  const out = new Map();
  for (const day of days) {
    const num = Number(day);
    if (num < fromDateNum) continue;
    try {
      const j = JSON.parse(await readFile(new URL(`${day}.json`, DATA_DIR), "utf8"));
      const m = new Map();
      for (const row of j.p || []) {
        const code = String(row?.[0] || "");
        const price = Number(row?.[1]);
        if (/^[0-9A-Z]{6}$/.test(code) && isNum(price) && price > 0) m.set(code, Math.round(price));
      }
      if (m.size) out.set(num, m);
    } catch (e) {
      console.warn(`  data/kr/${day}.json 읽기 실패: ${e.message}`);
    }
  }
  return out;
}

// ── 그날 종가 한 장 저장(하루 한 번) ────────────────────────
// 장이 끝난 뒤 밤사이(자정~오전 8시)에 실행될 때, 그 전날 종가를 stocks.js의 현재가에서 한 장으로 남긴다.
//  - 네이버 목록의 현재가는 장 마감 뒤(자정~8시)에는 정규장 종가와 같다.
//  - 장 시작 전 8시대(장전 예상체결)와 장중에는 확정 종가가 아니므로 저장하지 않는다(tradedAt 날짜가 오늘로 바뀐다).
//  - 저장 전에 12종목을 네이버 일별 차트와 맞춰 보아, 값이 어긋나면(예상체결가·시간외 가격) 그날은 저장하지 않는다.
async function saveDailyIfDue({ rows, tradedAt, nowMs }) {
  const snapDate = String(tradedAt || "").slice(0, 10);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(snapDate)) return null;
  if (!(snapDate < isoDate(nowMs))) return null; // 지난 거래일 종가만 저장한다(장중·장전 값은 건너뜀)

  const name = `${snapDate.replace(/-/g, "")}.json`;
  const file = new URL(name, DATA_DIR);
  try { await readFile(file); return { date: snapDate, written: false }; } catch { /* 아직 없음 */ }

  const p = [];
  for (const r of rows) {
    const code = String(r?.[0] || "");
    const price = Number(r?.[3]);
    if (/^[0-9A-Z]{6}$/.test(code) && isNum(price) && price > 0) p.push([code, Math.round(price)]);
  }
  if (p.length < 1000) {
    console.warn(`  ${snapDate} 종가를 저장하지 않음: 종목이 ${p.length}개뿐`);
    return null;
  }
  p.sort((a, b) => a[0].localeCompare(b[0]));

  // 값 확인: 목록에서 고른 표본이 네이버 일별 차트의 그날 종가와 같은지
  const snap = new Map(p);
  const list = p.filter((_, i) => i % 7 === 0).slice(0, 12).map(([code]) => code);
  const checked = await Promise.all(list.map((code) => chartCloseOn(code, Number(snapDate.replace(/-/g, ""))).then((v) => v === snap.get(code)).catch(() => null)));
  const yes = checked.filter((x) => x === true).length;
  const no = checked.filter((x) => x === false).length;
  if (no > 2 || yes < 6) {
    console.warn(`  ${snapDate} 종가를 저장하지 않음: 표본 ${yes}건 일치, ${no}건 불일치(네이버 차트와 다름)`);
    return null;
  }

  await mkdir(DATA_DIR, { recursive: true });
  await writeFile(file, `${JSON.stringify({ t: `${snapDate} 15:30`, p })}\n`, "utf8");
  console.log(`data/kr/${name} 저장: ${p.length}종목 (표본 ${yes}건 일치)`);
  return { date: snapDate, written: true, count: p.length };
}

// 한 종목의 일별 종가(네이버 일별 차트). [[20261214, 13000], ...] 날짜 오름차순.
async function chartSeries(code, fromNum, toNum) {
  const url = `https://api.stock.naver.com/chart/domestic/item/${code}/day?startDateTime=${fromNum}0000&endDateTime=${toNum}0000`;
  const res = await fetch(url, { headers: { "User-Agent": UA, Accept: "application/json" }, signal: AbortSignal.timeout(15000) });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const arr = await res.json();
  return (Array.isArray(arr) ? arr : [])
    .map((r) => [Number(r?.localDate), Math.round(Number(r?.closePrice))])
    .filter(([d, v]) => d > 0 && isNum(v) && v > 0);
}

// 한 종목의 특정 날짜 종가. 값이 없으면 null.
async function chartCloseOn(code, dayNum) {
  const got = await chartSeries(code, dayNum - 7, dayNum);
  const hit = got.find(([d]) => d === dayNum);
  return hit ? hit[1] : null;
}

// 여러 종목의 날짜별 종가를 한꺼번에 받는다(빈 날을 메울 때만).
async function fetchMissingCloses(codes, targets, fromNum, toNum, concurrency = 10) {
  const byDay = new Map([...targets].map((d) => [d, new Map()]));
  let cursor = 0;
  await Promise.all(Array.from({ length: Math.min(concurrency, codes.length) }, async () => {
    while (cursor < codes.length) {
      const code = codes[cursor++];
      try {
        for (const [d, v] of await chartSeries(code, fromNum, toNum)) {
          const m = byDay.get(d);
          if (m) m.set(code, v);
        }
      } catch { /* 한 종목 실패는 건너뜀 */ }
    }
  }));
  return byDay;
}

// 밤사이 실행이 끊겨 지난 거래일 종가가 비었을 때(장중에만), 네이버 일별 차트에서 빠진 날을 받아 data/kr에 채운다.
async function fillMissedDays({ rows, daily, nowMs }) {
  const { hh, mm } = kstParts(nowMs);
  const minutes = hh * 60 + mm;
  if (minutes < OPEN_MINUTES || minutes >= 16 * 60) return null; // 장중에만(그 전날까지는 확정 종가)
  const todayNum = dateNumber(isoDate(nowMs));
  const newest = Math.max(0, ...daily.keys());

  // 기준 종목(삼성전자)의 최근 차트로 '끝난 거래일' 목록을 받아, data/kr에 빠진 날을 찾는다
  const refCode = rows.some((r) => r[0] === "005930") ? "005930" : String(rows[0]?.[0] || "");
  if (!/^[0-9A-Z]{6}$/.test(refCode)) return null;
  const refDays = (await chartSeries(refCode, todayNum - 12, todayNum)).map(([d]) => d).filter((d) => d < todayNum);
  const targets = refDays.filter((d) => !daily.has(d));
  if (!targets.length) return null;
  if (targets.length > 3) console.log(`  data/kr에 ${targets.length}일이 비어 있음`);

  console.log(`  ${targets.join(", ")} 종가가 비어 있음 → 네이버 차트에서 채웁니다`);
  const codes = rows.map((r) => String(r?.[0] || "")).filter((c) => /^[0-9A-Z]{6}$/.test(c));
  const byDay = await fetchMissingCloses(codes, new Set(targets), Math.min(newest - 2, ...targets), Math.max(...targets));
  await mkdir(DATA_DIR, { recursive: true });
  let filled = 0;
  let lastIso = "";
  for (const day of [...targets].sort((a, b) => a - b)) {
    const m = byDay.get(day);
    if (!m || m.size < 1000) continue;
    const s = String(day);
    const isoDay = `${s.slice(0, 4)}-${s.slice(4, 6)}-${s.slice(6, 8)}`;
    const p = [...m.entries()].sort((a, b) => a[0].localeCompare(b[0]));
    await writeFile(new URL(`${s}.json`, DATA_DIR), `${JSON.stringify({ t: `${isoDay} 15:30`, p })}\n`, "utf8");
    daily.set(day, m);
    lastIso = isoDay;
    filled++;
  }
  if (filled) await commitDaily(lastIso);
  return filled || null;
}

// ── 저장한 종가 한 장을 git에 남기기(자동 실행일 때만) ─────────────
// workflow 파일을 고칠 수 없어 커밋 대상에 data/kr을 넣을 수 없으므로, 이 스크립트가 직접 커밋한다.
// 실제 저장소에는 하루 한 장(40KB)씩만 늘어난다.
function git(args) {
  return new Promise((resolve, reject) => {
    execFile("git", args, { cwd: REPO }, (err, out, errOut) => {
      if (err) reject(new Error(String(errOut || err.message).trim().split("\n").pop()));
      else resolve(String(out).trim());
    });
  });
}
async function commitDaily(date) {
  if (process.env.GITHUB_ACTIONS !== "true") return false;
  const ident = ["-c", "user.name=market-data-bot", "-c", "user.email=41898282+github-actions[bot]@users.noreply.github.com"];
  try {
    await git(["add", "data/kr"]);
    try { await git(["diff", "--cached", "--quiet"]); return false; } catch { /* 바뀐 것 있음 */ }
    await git([...ident, "commit", "-m", `국내 종목 1년 자료 갱신 ${date} 종가 (자동)`]);
    try {
      await git(["push"]);
    } catch (e) {
      console.warn(`  git push 실패(${e.message}) → 다시 맞춘 뒤 한 번 더`);
      await git(["pull", "--rebase", "--autostash", "origin", "main"]);
      await git(["push"]);
    }
    console.log(`  data/kr/${date.replace(/-/g, "")}.json 커밋 완료`);
    return true;
  } catch (e) {
    console.warn(`  data/kr 커밋 실패(이번 배포에는 자료만 반영): ${e.message}`);
    return false;
  }
}

// ── 본체 ────────────────────────────────────────────────────
export async function buildKrHistory({ rows = [], tradedAt = "", nowMs = Date.now() } = {}) {
  const reason = (why) => { throw new Error(why); };
  if (!Array.isArray(rows) || rows.length < 1000) reason(`종목 목록이 ${rows?.length || 0}개뿐`);

  // 1) 지난 거래일 종가가 아직 한 장으로 없으면 먼저 저장하고 커밋한다(밤사이 실행될 때).
  //    저장이 끝난 뒤에 읽어야 그날 값이 이번 배포에 바로 들어간다.
  let saved = null;
  try {
    saved = await saveDailyIfDue({ rows, tradedAt, nowMs });
    if (saved?.written) await commitDaily(saved.date);
  } catch (e) {
    console.warn(`  종가 한 장 저장 실패(그래프는 그대로 만듦): ${e.message}`);
  }

  const from = nowMs - WINDOW_DAYS * DAY;
  const daily = await readDaily(dateNumber(isoDate(from)));
  if (!daily.size) reason("data/kr에 씨앗 자료가 없음");

  // 2) 밤사이 실행이 끊겨 며칠이 비었으면, 장중에 네이버 일별 차트에서 그 하루를 받아 채운다(드물게만 일어난다).
  try {
    const filled = await fillMissedDays({ rows, daily, nowMs });
    if (filled) console.log(`  빈 날 ${filled}일치 종가를 네이버 차트에서 받아 채움`);
  } catch (e) {
    console.warn(`  빈 날 채우기 실패(그대로 진행): ${e.message}`);
  }

  // 오늘 장중 값: 그날 종가 한 장이 아직 없고, 장이 시작된 뒤라면 stocks.js의 현재가를 마지막 점으로 얹는다.
  // (장전 예상체결가가 붙는 오전 8시대와, 이미 종가가 저장된 날은 얹지 않는다)
  const snapDate = String(tradedAt || "").slice(0, 10);
  const snapNum = dateNumber(snapDate);
  const { hh, mm } = kstParts(nowMs);
  const live = snapDate === isoDate(nowMs) && hh * 60 + mm >= OPEN_MINUTES && !daily.has(snapNum);
  if (/^\d{8}$/.test(String(snapNum)) && live) {
    const m = new Map();
    for (const r of rows) {
      const code = String(r?.[0] || "");
      const price = Number(r?.[3]);
      if (/^[0-9A-Z]{6}$/.test(code) && isNum(price) && price > 0) m.set(code, Math.round(price));
    }
    if (m.size) daily.set(snapNum, m);
  }

  // 날짜 순으로 종목별 시계열을 만든다
  const series = new Map();
  for (const date of [...daily.keys()].sort((a, b) => a - b)) {
    for (const [code, price] of daily.get(date)) {
      let arr = series.get(code);
      if (!arr) series.set(code, (arr = []));
      arr.push([date, price]);
    }
  }

  // 종목별 파일 쓰기 (임시 폴더에 다 쓴 뒤 바꿔 넣어, 중간에 실패해도 이전 파일이 남게)
  await rm(TMP_DIR, { recursive: true, force: true });
  await mkdir(TMP_DIR, { recursive: true });
  const codes = [];
  let points = 0;
  for (const r of rows) {
    const code = String(r?.[0] || "");
    const name = String(r?.[1] || "");
    if (!/^[0-9A-Z]{6}$/.test(code) || !name) continue;
    const p = series.get(code);
    if (!p || p.length < 2) continue;
    points += p.length;
    codes.push([code, name, p]);
  }
  let bytes = 0;
  for (let i = 0; i < codes.length; i += 100) {
    await Promise.all(codes.slice(i, i + 100).map(async ([code, name, p]) => {
      const body = `${JSON.stringify({ n: name, p })}\n`;
      bytes += body.length;
      await writeFile(new URL(`${code}.json`, TMP_DIR), body, "utf8");
    }));
  }
  if (codes.length < 1000) reason(`종목별 파일이 ${codes.length}개뿐`);
  await rm(OUT_DIR, { recursive: true, force: true });
  await rename(TMP_DIR, OUT_DIR);

  const dates = [...daily.keys()].sort((a, b) => a - b);
  console.log(`kr-h: ${codes.length}종목 × 평균 ${Math.round(points / codes.length)}일, ${(bytes / 1048576).toFixed(1)}MB, ${dates.length}일치 (${dates[0]}~${dates.at(-1)})`);
  return { stocks: codes.length, days: dates.length, bytes, saved };
}
