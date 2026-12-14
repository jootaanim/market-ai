// 카드를 누르면 최근 1년 그래프를 보여 주는 창
// - 시황 지표 카드, 시총 TOP 10, 주가 검색 결과, 최근 검색한 주가 카드가 모두 이 창을 쓴다.
// - CNBC·바이낸스는 브라우저에서 바로 1년 일별 봉을 받는다(공개 주소가 브라우저 교차 출처를 허용).
// - 국내 주식은 브라우저에서 직접 받을 수 없어(CORS 차단), 배포할 때 만들어 둔 종목별 파일(web/kr-h/{종목코드}.json)을 받는다.
//   코스피·코스닥 전 종목(2,600여 개)이 모두 들어 있고, 누른 종목의 파일 하나(약 4KB)만 받는다.
// - 한국은행 금리는 배포할 때 만들어 둔 history.js를 쓰고, CNBC·바이낸스 통신이 실패하면 그 안의 값으로 대신 그린다.
(() => {
  const DAY = 86400000;
  const WINDOW_DAYS = 366;
  const MISSING = "확인 필요";
  const isNum = (v) => typeof v === "number" && isFinite(v);
  const p2 = (n) => String(n).padStart(2, "0");
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const fmt = (v, d = 2) => (isNum(v) ? v.toLocaleString("ko-KR", { minimumFractionDigits: d, maximumFractionDigits: d }) : MISSING);

  // 지표 카드 id → 시계열. sc는 표시 단위 배수(원/엔 100엔 기준).
  const SERIES = {
    kospi: { k: "cnbc:.KS11" },
    kosdaq: { k: "cnbc:.KQ11" },
    sp500: { k: "cnbc:.SPX" },
    nasdaq: { k: "cnbc:.IXIC" },
    dow: { k: "cnbc:.DJI" },
    ndx: { k: "cnbc:.NDX" },
    usdkrw: { k: "cnbc:KRW=" },
    jpykrw: { k: "cnbc:JPYKRW=", sc: 100 },
    eurkrw: { k: "cnbc:EURKRW=" },
    us10y: { k: "cnbc:US10Y" },
    kr3y: { k: "ecos:kr3y" },
    krcorp3y: { k: "ecos:krcorp3y" },
    bokrate: { k: "ecos:bokrate" },
    usrate: { k: "ecos:usrate" },
    gold: { k: "cnbc:@GC.1" },
    silver: { k: "cnbc:@SI.1" },
    wti: { k: "cnbc:@CL.1" },
    btc: { k: "cnbc:BTC.CB=" },
    eth: { k: "cnbc:ETH.CB=" },
    bnb: { k: "binance:BNBUSDT" },
  };

  // 카드에 붙일 속성 문자열을 만든다 (지표·종목 카드가 같은 모양을 쓴다)
  const attrs = (o) => {
    if (!o || !o.key) return "";
    const parts = [`data-cm="${esc(o.key)}"`];
    if (o.name) parts.push(`data-cm-name="${esc(o.name)}"`);
    if (o.unit !== undefined) parts.push(`data-cm-unit="${esc(o.unit)}"`);
    if (isNum(o.dec)) parts.push(`data-cm-dec="${o.dec}"`);
    if (isNum(o.scale) && o.scale !== 1) parts.push(`data-cm-scale="${o.scale}"`);
    if (o.step) parts.push(`data-cm-step="1"`);
    if (o.link) parts.push(`data-cm-link="${esc(o.link)}"`);
    parts.push(`role="button" tabindex="0" aria-label="${esc((o.name || "이 항목") + " 최근 1년 그래프 보기")}"`);
    return parts.join(" ");
  };

  // 시황 카드(지표·시총 TOP 10) → 시계열 키
  function keyForMetric(m) {
    if (!m) return null;
    if (SERIES[m.id]) return SERIES[m.id];
    if (m.group === "미국 시총 TOP 10") {
      const sym = String(m.name || "").split("·").pop().trim();
      if (sym) return { k: `cnbc:${sym}` };
    }
    const code = String(m.id || "").replace(/^kr-/, "");
    if (m.group === "한국 시총 TOP 10" && /^[0-9A-Z]{6}$/.test(code)) return { k: `kr:${code}`, step: false };
    return null;
  }

  // ── 자료 불러오기 ─────────────────────────
  const utcCompact = (ms) => {
    const d = new Date(ms);
    return `${d.getUTCFullYear()}${p2(d.getUTCMonth() + 1)}${p2(d.getUTCDate())}000000`;
  };
  const dateNum = (d) => Number(`${d.getUTCFullYear()}${p2(d.getUTCMonth() + 1)}${p2(d.getUTCDate())}`);

  async function fetchCnbc(sym, scale) {
    const now = Date.now();
    const url = `https://ts-api.cnbc.com/harmony/app/bars/${encodeURIComponent(sym)}/1D/${utcCompact(now - WINDOW_DAYS * DAY)}/${utcCompact(now)}/adjusted/UTC.json`;
    const res = await fetch(url, { signal: AbortSignal.timeout(9000) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const j = await res.json();
    const bars = j?.barData?.priceBars || [];
    const p = [];
    for (const b of bars) {
      const t = String(b.tradeTime || "");
      const c = Number(b.close);
      if (!/^\d{8}/.test(t) || !isNum(c) || c <= 0) continue;
      p.push([Number(t.slice(0, 8)), Number((c * scale).toFixed(6))]);
    }
    if (p.length < 2) throw new Error("자료 없음");
    return { p, src: "CNBC 일별 종가" };
  }

  // 국내 종목 1년 시계열: 배포할 때 만들어 둔 종목별 파일(web/kr-h/{종목코드}.json). 한 번 받은 종목은 기억해 둔다.
  const krCache = new Map();
  function fetchKr(code) {
    const hit = krCache.get(code);
    if (hit) return hit;
    const job = (async () => {
      const res = await fetch(`kr-h/${encodeURIComponent(code)}.json`, { signal: AbortSignal.timeout(9000) });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const j = await res.json();
      const p = (Array.isArray(j?.p) ? j.p : []).filter((x) => Array.isArray(x) && /^\d{8}$/.test(String(x[0])) && isNum(x[1]) && x[1] > 0);
      if (p.length < 2) throw new Error("자료 없음");
      return { p, src: "네이버 증권 일별 종가", name: String(j?.n || "") };
    })();
    krCache.set(code, job);
    job.catch(() => krCache.delete(code)); // 실패는 기억하지 않는다(다음에 다시 시도)
    return job;
  }

  async function fetchBinance(pair) {
    const res = await fetch(`https://data-api.binance.vision/api/v3/klines?symbol=${encodeURIComponent(pair)}&interval=1d&limit=400`, { signal: AbortSignal.timeout(9000) });
    const arr = await res.json();
    if (!Array.isArray(arr) || arr.length < 2) throw new Error("자료 없음");
    return {
      p: arr.map((k) => [dateNum(new Date(Number(k[0]))), Number(Number(k[4]).toFixed(6))]),
      src: "바이낸스 일별 종가",
    };
  }

  // 배포할 때 만들어 둔 1년 자료(web/history.js). 한 번만 불러온다.
  let sharedPromise;
  const loadShared = () => sharedPromise || (sharedPromise = new Promise((res) => {
    const s = document.createElement("script");
    s.src = `history.js?t=${Math.floor(Date.now() / 60000)}`;
    s.onload = () => res(window.MARKET_HISTORY || null);
    s.onerror = () => res(null);
    document.head.appendChild(s);
  }));

  async function getSeries(key, opts) {
    const i = key.indexOf(":");
    const kind = key.slice(0, i);
    const sym = key.slice(i + 1);
    let liveError;
    if (kind === "kr") {
      try {
        const got = await fetchKr(sym);
        return { ...got, step: !!opts.step };
      } catch (e) { liveError = e; }
    }
    if (kind === "cnbc" || kind === "binance") {
      try {
        const live = kind === "cnbc" ? await fetchCnbc(sym, opts.scale || 1) : await fetchBinance(sym);
        return { ...live, step: !!opts.step };
      } catch (e) { liveError = e; }
    }
    const shared = await loadShared();
    const s = shared?.series?.[key];
    if (s?.p?.length > 1) return { p: s.p, src: s.src || "", step: !!s.step, savedAt: shared.generatedAt };
    throw liveError || new Error("1년 자료 없음");
  }

  // ── 날짜·표시 도구 ────────────────────────
  const dateOf = (n) => new Date(Date.UTC(Math.floor(n / 10000), (Math.floor(n / 100) % 100) - 1, n % 100));
  const fmtDate = (n) => {
    const d = dateOf(n);
    const w = new Intl.DateTimeFormat("ko-KR", { timeZone: "UTC", weekday: "short" }).format(d);
    return `${d.getUTCFullYear()}.${p2(d.getUTCMonth() + 1)}.${p2(d.getUTCDate())} (${w})`;
  };
  const shortDate = (n) => `${String(n).slice(2, 4)}.${String(n).slice(4, 6)}`;
  const longDate = (n) => `${String(n).slice(0, 4)}.${String(n).slice(4, 6)}.${String(n).slice(6, 8)}`;

  // ── 창(모달) ─────────────────────────────
  let modal = null;
  let el = null;
  let state = null;
  let lastFocus = null;
  let seq = 0;

  function ensureModal() {
    if (modal) return;
    modal = document.createElement("div");
    modal.className = "cm";
    modal.hidden = true;
    modal.innerHTML = `
      <div class="cm-backdrop" data-cm-close="1"></div>
      <div class="cm-dialog" role="dialog" aria-modal="true" aria-labelledby="cm-title">
        <div class="cm-head">
          <div class="cm-head-text">
            <p class="cm-kicker">최근 1년</p>
            <h2 class="cm-title" id="cm-title"></h2>
          </div>
          <button type="button" class="cm-close" aria-label="닫기">✕</button>
        </div>
        <div class="cm-sum" aria-live="polite"></div>
        <div class="cm-plot"></div>
        <div class="cm-readout" aria-hidden="true"></div>
        <p class="cm-foot"></p>
      </div>`;
    document.body.appendChild(modal);
    el = {
      dialog: modal.querySelector(".cm-dialog"),
      title: modal.querySelector(".cm-title"),
      sum: modal.querySelector(".cm-sum"),
      plot: modal.querySelector(".cm-plot"),
      readout: modal.querySelector(".cm-readout"),
      foot: modal.querySelector(".cm-foot"),
      close: modal.querySelector(".cm-close"),
    };
    modal.addEventListener("click", (e) => { if (e.target.closest("[data-cm-close]")) close(); });
    el.close.addEventListener("click", close);
    document.addEventListener("keydown", (e) => {
      if (modal.hidden) return;
      if (e.key === "Escape") { e.preventDefault(); close(); }
      else if (e.key === "Tab") {
        // 창 안에서만 초점이 돌도록
        const f = el.dialog.querySelectorAll("button, [href], input, [tabindex]:not([tabindex='-1'])");
        if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    let rt;
    window.addEventListener("resize", () => {
      if (modal.hidden || !state?.series) return;
      clearTimeout(rt);
      rt = setTimeout(draw, 120);
    });
  }

  function close() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.documentElement.classList.remove("cm-open");
    state = null;
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }

  async function open(opts) {
    ensureModal();
    const my = ++seq;
    lastFocus = document.activeElement;
    state = { ...opts, series: null };
    modal.hidden = false;
    document.documentElement.classList.add("cm-open");
    el.dialog.scrollTop = 0;
    el.title.textContent = opts.name || "1년 그래프";
    el.sum.innerHTML = `<p class="cm-loading">최근 1년 자료를 불러오는 중…</p>`;
    el.plot.innerHTML = "";
    el.readout.textContent = "";
    el.foot.textContent = "";
    el.close.focus({ preventScroll: true });
    try {
      const series = await getSeries(opts.key, opts);
      if (my !== seq || modal.hidden) return;
      state.series = series;
      draw();
    } catch (e) {
      if (my !== seq || modal.hidden) return;
      const link = opts.link
        ? `<a href="${esc(opts.link)}" target="_blank" rel="noopener">${esc(opts.linkLabel || "원문에서 보기")}</a>`
        : "";
      const why = opts.key.startsWith("kr:")
        ? "국내 종목의 1년 자료는 배포할 때 만들어 둡니다. 신규 상장처럼 아직 자료가 없는 종목은 원문에서 볼 수 있습니다."
        : "잠시 뒤 다시 눌러 주세요.";
      el.sum.innerHTML = `<p class="cm-error">최근 1년 자료를 불러오지 못했습니다. ${esc(why)} ${link}</p>`;
      el.foot.textContent = "";
      el.plot.innerHTML = "";
      el.plot.removeAttribute("tabindex");
      el.plot.removeAttribute("aria-label");
      el.readout.textContent = "";
    }
  }

  // ── 요약(현재 값·1년 등락·최고·최저) ──────────
  function summary(pts, o) {
    const first = pts[0][1], last = pts[pts.length - 1][1];
    const diff = last - first;
    const isRate = o.unit === "%"; // 금리는 등락률 대신 %p 차이로 보여 준다
    const pct = !isRate && first ? (diff / first) * 100 : null;
    const cls = diff > 0 ? "up" : diff < 0 ? "down" : "flat";
    const arrow = diff > 0 ? "▲" : diff < 0 ? "▼" : "–";
    let hi = pts[0], lo = pts[0];
    for (const p of pts) { if (p[1] > hi[1]) hi = p; if (p[1] < lo[1]) lo = p; }
    const unit = o.unit ? `<span class="cm-unit">${esc(o.unit)}</span>` : "";
    const pctChip = isNum(pct) ? ` <span class="cm-pct ${cls}">${pct > 0 ? "+" : ""}${fmt(pct, 2)}%</span>` : "";
    el.sum.innerHTML = `
      <div class="cm-now">
        <p class="cm-k">최근 값</p>
        <p class="cm-v">${fmt(last, o.dec)}${unit}</p>
        <p class="cm-sub">${fmtDate(pts[pts.length - 1][0])}</p>
      </div>
      <div class="cm-stat">
        <p class="cm-k">1년 전 대비</p>
        <p class="cm-v ${cls}">${arrow} ${fmt(Math.abs(diff), o.dec)}${isRate ? "%p" : ""}${pctChip}</p>
        <p class="cm-sub">${fmtDate(pts[0][0])} 시작</p>
      </div>
      <div class="cm-stat">
        <p class="cm-k">기간 최고</p>
        <p class="cm-v">${fmt(hi[1], o.dec)}</p>
        <p class="cm-sub">${fmtDate(hi[0])}</p>
      </div>
      <div class="cm-stat">
        <p class="cm-k">기간 최저</p>
        <p class="cm-v">${fmt(lo[1], o.dec)}</p>
        <p class="cm-sub">${fmtDate(lo[0])}</p>
      </div>`;
  }

  // 자료 간격으로 일별·주별·월별을 판단
  function spanLabel(pts) {
    const gaps = [];
    for (let i = 1; i < pts.length; i++) gaps.push(dateOf(pts[i][0]) - dateOf(pts[i - 1][0]));
    gaps.sort((a, b) => a - b);
    const mid = gaps.length ? gaps[Math.floor(gaps.length / 2)] / DAY : 1;
    return mid > 20 ? "월별" : mid > 5 ? "주별" : "일별";
  }

  // ── 그래프(SVG) ──────────────────────────
  function draw() {
    const pts = (state.series?.p || []).filter((p) => Array.isArray(p) && isNum(p[1]));
    if (pts.length < 2) {
      el.sum.innerHTML = `<p class="cm-error">1년 자료가 충분하지 않습니다.</p>`;
      return;
    }
    const o = state;
    summary(pts, o);

    const host = el.plot;
    host.innerHTML = "";
    const W = Math.max(240, Math.round(host.clientWidth || 320));
    const narrow = W < 460;
    const H = narrow ? 210 : 260;
    const M = { l: narrow ? 40 : 52, r: 12, t: 14, b: 22 };
    const iw = W - M.l - M.r;
    const ih = H - M.t - M.b;

    const vals = pts.map((p) => p[1]);
    let min = Math.min(...vals), max = Math.max(...vals);
    if (min === max) { min = min - Math.abs(min || 1) * 0.01; max = max + Math.abs(max || 1) * 0.01; }
    const padding = (max - min) * 0.14;
    min -= padding;
    max += padding;
    const X = (i) => M.l + (i / (pts.length - 1)) * iw;
    const Y = (v) => M.t + ih - ((v - min) / (max - min)) * ih;

    // 선(계단형 여부 반영)
    let d = `M ${X(0).toFixed(1)} ${Y(pts[0][1]).toFixed(1)}`;
    for (let i = 1; i < pts.length; i++) {
      if (o.series.step) d += ` H ${X(i).toFixed(1)} V ${Y(pts[i][1]).toFixed(1)}`;
      else d += ` L ${X(i).toFixed(1)} ${Y(pts[i][1]).toFixed(1)}`;
    }
    const line = `${d} L ${X(pts.length - 1).toFixed(1)} ${(M.t + ih).toFixed(1)} L ${X(0).toFixed(1)} ${(M.t + ih).toFixed(1)} Z`;
    const rising = pts[pts.length - 1][1] >= pts[0][1];
    const tone = rising ? "up" : "down";

    // 눈금
    const yTicks = 4;
    let grid = "";
    for (let i = 0; i <= yTicks; i++) {
      const v = min + ((max - min) * i) / yTicks;
      const y = Y(v).toFixed(1);
      grid += `<line class="cm-grid" x1="${M.l}" y1="${y}" x2="${(W - M.r).toFixed(1)}" y2="${y}" />`
        + `<text class="cm-axis" x="${M.l - 6}" y="${(Number(y) + 3.5).toFixed(1)}" text-anchor="end">${fmt(v, o.dec)}</text>`;
    }
    const ticks = 4;
    let xAxis = "";
    for (let i = 0; i <= ticks; i++) {
      const idx = Math.round((i / ticks) * (pts.length - 1));
      const x = X(idx);
      const anchor = i === 0 ? "start" : i === ticks ? "end" : "middle";
      xAxis += `<text class="cm-axis" x="${x.toFixed(1)}" y="${(H - 6).toFixed(1)}" text-anchor="${anchor}">${shortDate(pts[idx][0])}</text>`;
    }

    const svgHolder = document.createElement("div");
    svgHolder.innerHTML = `
      <svg viewBox="0 0 ${W} ${H}" width="100%" class="cm-svg ${tone}" role="img" aria-label="${esc(o.name || "")} 최근 1년 일별 종가 그래프">
        <defs>
          <linearGradient id="cm-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" class="cm-stop-a" />
            <stop offset="100%" class="cm-stop-b" />
          </linearGradient>
        </defs>
        ${grid}
        <path class="cm-area" d="${line}" fill="url(#cm-fill)" />
        <path class="cm-line" d="${d}" />
        <line class="cm-cross" x1="0" y1="${M.t}" x2="0" y2="${M.t + ih}" visibility="hidden" />
        <circle class="cm-dot" r="4" cx="0" cy="0" visibility="hidden" />
        ${xAxis}
      </svg>`;
    const svg = svgHolder.firstElementChild;
    host.appendChild(svg);

    const tip = document.createElement("div");
    tip.className = "cm-tip";
    tip.hidden = true;
    host.appendChild(tip);

    const cross = svg.querySelector(".cm-cross");
    const dot = svg.querySelector(".cm-dot");
    let focusIdx = pts.length - 1;

    const show = (i) => {
      focusIdx = Math.max(0, Math.min(pts.length - 1, i));
      const [dn, v] = pts[focusIdx];
      const x = X(focusIdx), y = Y(v);
      cross.setAttribute("x1", x.toFixed(1));
      cross.setAttribute("x2", x.toFixed(1));
      cross.setAttribute("visibility", "visible");
      dot.setAttribute("cx", x.toFixed(1));
      dot.setAttribute("cy", y.toFixed(1));
      dot.setAttribute("visibility", "visible");
      tip.hidden = false;
      tip.innerHTML = `<span class="cm-tip-date">${fmtDate(dn)}</span><span class="cm-tip-val">${fmt(v, o.dec)}${o.unit ? esc(o.unit) : ""}</span>`;
      const scale = host.clientWidth ? host.clientWidth / W : 1;
      const tipW = tip.offsetWidth || 120;
      let left = x * scale - tipW / 2;
      left = Math.max(2, Math.min(host.clientWidth - tipW - 2, left));
      tip.style.left = `${left}px`;
      tip.style.top = `${Math.max(2, y * scale - 58)}px`;
      el.readout.textContent = `${fmtDate(dn)} · ${fmt(v, o.dec)}${o.unit ? o.unit : ""}`;
    };

    const fromEvent = (e) => {
      const rect = svg.getBoundingClientRect();
      if (!rect.width) return;
      const x = ((e.clientX - rect.left) / rect.width) * W;
      const ratio = (x - M.l) / iw;
      show(Math.round(ratio * (pts.length - 1)));
    };
    host.addEventListener("pointermove", fromEvent);
    host.addEventListener("pointerdown", (e) => { fromEvent(e); });
    host.addEventListener("pointerleave", (e) => {
      if (e.pointerType === "touch") return;
      cross.setAttribute("visibility", "hidden");
      dot.setAttribute("visibility", "hidden");
      tip.hidden = true;
      el.readout.textContent = "";
    });
    host.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") { e.preventDefault(); show(focusIdx - 1); }
      else if (e.key === "ArrowRight") { e.preventDefault(); show(focusIdx + 1); }
    });
    host.tabIndex = 0;
    host.setAttribute("aria-label", "그래프. 좌우 방향키로 날짜별 값을 볼 수 있습니다.");

    // 처음에는 마지막 값만 살짝 보여 준다
    el.readout.textContent = `${fmtDate(pts[pts.length - 1][0])} · ${fmt(pts[pts.length - 1][1], o.dec)}${o.unit ? o.unit : ""}`;

    const days = pts.length;
    const src = state.series.src || "1년 일별 종가";
    const savedAt = state.series.savedAt ? ` · 자료 생성 ${longDate(Number(String(state.series.savedAt).slice(0, 10).replace(/-/g, "")))}` : "";
    el.foot.innerHTML = `자료: ${esc(src)} · ${fmtDate(pts[0][0])} ~ ${fmtDate(pts[pts.length - 1][0])} · ${days}개 ${spanLabel(pts)} 값${esc(savedAt)}`;
  }

  // ── 카드 누르기 ──────────────────────────
  function fromCard(card) {
    const key = card.getAttribute("data-cm");
    if (!key) return;
    const decAttr = card.getAttribute("data-cm-dec");
    open({
      key,
      name: card.getAttribute("data-cm-name") || "",
      unit: card.getAttribute("data-cm-unit") || "",
      dec: decAttr === null || decAttr === "" || !isFinite(Number(decAttr)) ? 2 : Number(decAttr),
      scale: Number(card.getAttribute("data-cm-scale")) || 1,
      step: card.getAttribute("data-cm-step") === "1",
      link: card.getAttribute("data-cm-link") || "",
    });
  }

  document.addEventListener("click", (e) => {
    const card = e.target.closest?.("[data-cm]");
    if (!card || !card.getAttribute("data-cm")) return;
    if (e.target.closest("a, button, input, textarea, select")) return; // 카드 안의 링크·삭제 버튼은 그대로 동작
    fromCard(card);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    if (e.target.closest?.(".cm")) return;
    const card = e.target.closest?.("[data-cm]");
    if (!card || !card.getAttribute("data-cm")) return;
    e.preventDefault();
    fromCard(card);
  });

  // 마우스를 올리거나 손가락이 닿으면 1년 자료를 미리 받아 둔다 — 첫 클릭이 기다리지 않도록
  const prefetch = (e) => {
    const card = e.target.closest?.("[data-cm]");
    if (!card) return;
    const key = card.getAttribute("data-cm") || "";
    if (key.indexOf("cnbc:") === 0 || key.indexOf("binance:") === 0) return; // 직접 조회라 미리 받을 필요 없다
    if (key.indexOf("kr:") === 0) { fetchKr(key.slice(3)).catch(() => { /* 누를 때 다시 시도 */ }); return; }
    loadShared();
  };
  document.addEventListener("pointerover", prefetch, { passive: true });
  document.addEventListener("touchstart", prefetch, { passive: true });

  window.MarketChart = { attrs, keyForMetric, open };
})();
