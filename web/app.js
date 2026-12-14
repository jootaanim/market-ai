const MISSING = "확인 필요";
const REFRESH_MS = 3 * 60 * 1000;
const GROUP_EN = { "주식": "Equity", "환율·채권": "FX & Rates", "환율": "FX", "원자재": "Commodities", "채권": "Rates", "채권금리": "Rates", "암호화폐": "Crypto", "미국 시총 TOP 10": "US Top 10", "한국 시총 TOP 10": "KR Top 10" };

const isNum = (v) => typeof v === "number" && isFinite(v);
const fmt = (v, d = 2) => isNum(v)
  ? v.toLocaleString("ko-KR", { minimumFractionDigits: d, maximumFractionDigits: d })
  : MISSING;
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const missing = () => `<span class="missing">${MISSING}</span>`;

// 한국 시간 기준 "17:08" / "2026.12.02 수"
const timeLabel = (iso) => {
  const d = new Date(iso);
  return isNaN(d) ? MISSING : new Intl.DateTimeFormat("ko-KR", { timeZone: "Asia/Seoul", hour: "2-digit", minute: "2-digit", hour12: false }).format(d);
};
const dateLabel = (iso) => {
  const d = new Date(iso);
  if (isNaN(d)) return "";
  const p = new Intl.DateTimeFormat("ko-KR", { timeZone: "Asia/Seoul", year: "numeric", month: "2-digit", day: "2-digit", weekday: "short" }).formatToParts(d);
  const g = (t) => (p.find((x) => x.type === t) || {}).value || "";
  return `${g("year")}.${g("month")}.${g("day")} ${g("weekday")}`;
};

// 소수점 자리수: 지표에 decimals가 있으면 그 값(원화 주가 0), 없으면 2
const dp = (m) => (isNum(m.decimals) ? m.decimals : (m.history && isNum(m.value) && !Number.isInteger(Math.round(m.value * 1000) / 10) ? 3 : 2));

// 등락: 변동폭은 색 글자, 등락률은 옅은 색 칩
function changeHtml(m) {
  const base = isNum(m.change) ? m.change : isNum(m.changePct) ? m.changePct : null;
  if (base === null) return missing();
  const cls = base > 0 ? "up" : base < 0 ? "down" : "flat";
  const arrow = base > 0 ? "▲" : base < 0 ? "▼" : "–";
  const abs = isNum(m.change) ? `<span class="abs ${cls}">${arrow} ${fmt(Math.abs(m.change), dp(m))}</span>` : `<span class="abs ${cls}">${arrow}</span>`;
  const pct = isNum(m.changePct) ? `<span class="pct ${cls}">${m.changePct > 0 ? "+" : ""}${fmt(m.changePct)}%</span>` : "";
  return abs + pct;
}

// 금일 시가·장중 최고가·장중 최저가
function ohlcHtml(m) {
  const vals = [["시가", m.open], ["고가", m.high], ["저가", m.low]];
  if (vals.every(([, v]) => !isNum(v))) return `<p class="ohlc-empty">시가·고가·저가 ${missing()}</p>`;
  return `<dl class="ohlc">${vals.map(([k, v]) =>
    `<div><dt>${k}</dt><dd>${isNum(v) ? fmt(v, dp(m)) : missing()}</dd></div>`).join("")}</dl>`;
}

// 기준금리처럼 "언제 얼마로 바뀌었나"를 보여 주는 변경 이력(최신순)
function histHtml(m) {
  return `<ul class="hist">${m.history.map((h, i) => `<li><span class="h-rate">${fmt(h.value, Number.isInteger(Math.round(h.value * 1000) / 10) ? 2 : 3)}%</span><span class="h-ym">${esc(h.ym.replace("-", "년 "))}월 변경${i === 0 ? " (현재)" : ""}</span></li>`).join("")}</ul>`;
}

// 카드마다 "최근 1년 그래프" 정보를 붙인다 (chart.js가 없으면 붙이지 않아 그대로 동작)
function chartAttrs(m) {
  const mc = window.MarketChart;
  const s = mc && mc.keyForMetric(m);
  if (!s) return "";
  return mc.attrs({ key: s.k, scale: s.sc, name: m.name, unit: m.unit, dec: dp(m), step: s.step });
}
const chartBadge = (attr) => (attr ? `<span class="chart-badge" aria-hidden="true">1년</span>` : "");

function cardHtml(m) {
  const has = isNum(m.value);
  const ca = chartAttrs(m);
  return `
  <article class="card${has ? "" : " empty"}${ca ? " has-chart" : ""}" ${ca}>
    <h3 class="name">${esc(m.name)}${chartBadge(ca)}</h3>
    <p class="value">${has ? `${fmt(m.value, dp(m))}<span class="unit">${esc(m.unit)}</span>` : missing()}</p>
    <div class="chg">${changeHtml(m)}</div>
    ${m.history ? histHtml(m) : ohlcHtml(m)}
    <div class="info">
      ${m.marketCap ? `<p>시가총액 ${esc(m.marketCap)}</p>` : ""}
      <p>기준 ${esc(m.asOf)}</p>
      ${m.note ? `<p class="note">※ ${esc(m.note)}</p>` : ""}
    </div>
  </article>`;
}

function render(data) {
  const order = [];
  const by = {};
  data.metrics.forEach((m) => {
    if (!by[m.group]) { by[m.group] = []; order.push(m.group); }
    by[m.group].push(m);
  });
  document.getElementById("groups").innerHTML = order.map((g) => `
    <section class="group" data-g="${esc(g)}">
      <header class="sec-head">
        <span class="en">${esc(GROUP_EN[g] || "")}</span>
        <h2>${esc(g)}</h2>
        <span class="count">${by[g].length}</span>
      </header>
      <div class="grid">${by[g].map(cardHtml).join("")}</div>
    </section>`).join("");

  document.getElementById("news").innerHTML = data.news.map((n, i) => `
    <li><a href="${esc(n.url)}" target="_blank" rel="noopener">
      <span class="no">${String(i + 1).padStart(2, "0")}</span>
      <span class="body">
        <span class="title">${esc(n.title)}</span>
        <span class="sub">${esc(n.press)} · ${esc(n.publishedAt)}</span>
      </span>
    </a></li>`).join("");
  document.getElementById("news-count").textContent = data.news.length;

  document.getElementById("date").textContent = dateLabel(data.generatedAt);
  document.getElementById("updated").textContent = `데이터 수집 ${timeLabel(data.generatedAt)}`;

  const missingNames = data.metrics.filter((m) => !isNum(m.value)).map((m) => m.name);
  const notice = document.getElementById("notice");
  const ageMin = (Date.now() - new Date(data.generatedAt)) / 60000;
  const parts = [];
  if (missingNames.length) parts.push(`값을 찾지 못한 항목: ${missingNames.join(", ")}`);
  if (ageMin > 24 * 60) parts.push("숫자 파일이 하루 넘게 갱신되지 않았습니다.");
  notice.hidden = parts.length === 0;
  notice.textContent = parts.join(" / ");
}

// 3분마다 numbers.js를 다시 읽어 화면을 갱신한다 (파일 열기·서버 모두 동작)
function reload() {
  const s = document.createElement("script");
  s.src = "numbers.js?t=" + Date.now();
  s.onload = () => { render(window.MARKET_DATA); s.remove(); };
  s.onerror = () => s.remove(); // 실패하면 기존 화면 유지
  document.head.appendChild(s);
}

render(window.MARKET_DATA);
reload(); // 브라우저 캐시에 남은 예전 숫자 대신 최신 파일을 바로 한 번 더 불러온다
setInterval(reload, REFRESH_MS);
