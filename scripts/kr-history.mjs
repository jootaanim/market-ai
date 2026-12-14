// 국내 상장주식 전 종목의 최근 1년 일별 종가 → web/kr-h/{종목코드}.json (배포 파일에만 들어가고 저장소에는 커밋하지 않는다)
//
// 자료가 두 곳에 나뉘어 있는 이유:
//  1) data/kr/YYYYMMDD.json — 하루에 한 장, 그날 전 종목의 종가. 배포 전에 만들어 두는 씨앗 자료로 저장소에 커밋한다.
//     하루에 한 파일(약 40KB)씩만 늘어나고, 지난 날짜의 값은 다시 계산할 필요가 없어 가볍다.
//  2) web/kr-h/{코드}.json — 종목별 시계열. 브라우저는 누른 종목의 파일 하나(약 4KB)만 받으면 된다.
//     모든 시각에 다시 만들어 배포하므로 저장소에는 커밋하지 않는다.
//
// 갱신 방식:
//  - 장이 끝난 뒤(한국 시간 16시 이후)나 다음 날 새벽 실행에서, 그날 종가를 data/kr/ 에 한 장 더 남기고 git에 커밋한다.
//  - 장중에는 stocks.js의 현재가를 마지막 점으로 얹어 두어, 그래프에서 오늘 값까지 보인다.
//  - 국내 주식 일별 자료는 브라우저에서 직접 받을 수 없다(네이버·다음 모두 CORS 403). 그래서 미리 만들어 둔다.
import { readdir, readFile, writeFile, mkdir, rm, rename } from "node:fs/promises";
import { execFile } from "node:child_process";

const DATA_DIR = new URL("../data/kr/", import.meta.url); // 커밋하는 씨앗 자료
const OUT_DIR = new URL("../web/kr-h/", import.meta.url); // 배포하는 종목별 파일
const TMP_DIR = new URL("../web/kr-h.build/", import.meta.url);
const REPO = new URL("../", import.meta.url);

const DAY = 86400000;
const WINDOW_DAYS = 366;
const CLOSE_HOUR = 16; // 이 시각(한국)이 지나면 그날 종가는 확정으로 본다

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

// ── 그날 종가 한 장 저장(장이 끝난 뒤 한 번만) ──────────────────
async function saveDailyIfDue({ rows, tradedAt, nowMs }) {
  const snapDate = String(tradedAt || "").slice(0, 10);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(snapDate)) return null;
  const { hh, mm } = kstParts(nowMs);
  const today = isoDate(nowMs);
  const closed = snapDate < today || (snapDate === today && hh * 60 + mm >= CLOSE_HOUR * 60);
  if (!closed) return null; // 장중 값은 확정 종가가 아니므로 저장하지 않는다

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
  await mkdir(DATA_DIR, { recursive: true });
  await writeFile(file, `${JSON.stringify({ t: `${snapDate} ${String(tradedAt).slice(11, 16)}`, p })}\n`, "utf8");
  console.log(`data/kr/${name} 저장: ${p.length}종목`);
  return { date: snapDate, written: true, count: p.length };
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

  const from = nowMs - WINDOW_DAYS * DAY;
  const daily = await readDaily(dateNumber(isoDate(from)));
  if (!daily.size) reason("data/kr에 씨앗 자료가 없음");

  // 오늘(또는 마지막 거래일) 값: 아직 저장하지 않은 날짜일 때만 얹는다(장중에는 현재가, 장 마감 뒤에는 종가)
  const snapDate = String(tradedAt || "").slice(0, 10);
  const snapNum = dateNumber(snapDate);
  if (/^\d{8}$/.test(String(snapNum)) && !daily.has(snapNum)) {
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

  // 그날 종가 한 장 저장 + 커밋
  let saved = null;
  try {
    saved = await saveDailyIfDue({ rows, tradedAt, nowMs });
    if (saved?.written) await commitDaily(saved.date);
  } catch (e) {
    console.warn(`  종가 한 장 저장 실패(그래프는 그대로 만듦): ${e.message}`);
  }

  const dates = [...daily.keys()].sort((a, b) => a - b);
  console.log(`kr-h: ${codes.length}종목 × 평균 ${Math.round(points / codes.length)}일, ${(bytes / 1048576).toFixed(1)}MB, ${dates.length}일치 (${dates[0]}~${dates.at(-1)})`);
  return { stocks: codes.length, days: dates.length, bytes, saved };
}
