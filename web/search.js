// 주가 검색
// - 한국 종목: stocks.js(코스피·코스닥 전체 기업, 수집 작업이 갱신)에서 이름·종목코드로 찾는다.
// - 미국 종목: us-symbols.js(나스닥·NYSE 전체 기업 이름·티커)로 찾고, 시세는 CNBC에서 조회한다.
// - 미국·해외 종목: 티커(예: AAPL)나 아래 한글 이름 목록으로 CNBC 시세를 브라우저에서 바로 조회한다.
(() => {
  const form = document.getElementById("search-form");
  const input = document.getElementById("q");
  const box = document.getElementById("search-results");
  if (!form || !input || !box) return;

  // 자주 찾는 해외 종목: 한글 이름 | 티커 | 영문 이름
  const US_ALIAS = `애플|AAPL|apple;엔비디아|NVDA|nvidia;알파벳|GOOGL|alphabet google;구글|GOOGL|google;마이크로소프트|MSFT|microsoft;아마존|AMZN|amazon;메타|META|meta facebook;테슬라|TSLA|tesla;브로드컴|AVGO|broadcom;일라이릴리|LLY|eli lilly;버크셔해서웨이|BRK.B|berkshire hathaway;월마트|WMT|walmart;JP모건|JPM|jpmorgan chase;비자|V|visa;AMD|AMD|advanced micro devices;엑슨모빌|XOM|exxon mobil;존슨앤드존슨|JNJ|johnson johnson;마스터카드|MA|mastercard;애브비|ABBV|abbvie;코스트코|COST|costco;팔란티어|PLTR|palantir;P&G|PG|procter gamble;홈디포|HD|home depot;오라클|ORCL|oracle;뱅크오브아메리카|BAC|bank of america;유나이티드헬스|UNH|unitedhealth;넷플릭스|NFLX|netflix;인텔|INTC|intel;디즈니|DIS|disney;코카콜라|KO|coca cola;펩시|PEP|pepsi;나이키|NKE|nike;스타벅스|SBUX|starbucks;맥도날드|MCD|mcdonalds;보잉|BA|boeing;퀄컴|QCOM|qualcomm;어도비|ADBE|adobe;세일즈포스|CRM|salesforce;우버|UBER|uber;에어비앤비|ABNB|airbnb;코인베이스|COIN|coinbase;마이크론|MU|micron;TSMC|TSM|taiwan semiconductor;알리바바|BABA|alibaba;쿠팡|CPNG|coupang;아이온큐|IONQ|ionq;로빈후드|HOOD|robinhood;리비안|RIVN|rivian;화이자|PFE|pfizer;모더나|MRNA|moderna;시스코|CSCO|cisco;IBM|IBM|ibm;골드만삭스|GS|goldman sachs;모건스탠리|MS|morgan stanley;쉐브론|CVX|chevron;노보노디스크|NVO|novo nordisk;ASML|ASML|asml;슈퍼마이크로|SMCI|super micro;앱러빈|APP|applovin;스포티파이|SPOT|spotify;쇼피파이|SHOP|shopify;블랙록|BLK|blackrock`
    .split(";").map((s) => { const [ko, tk, en] = s.split("|"); return { ko, tk, en }; });

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const norm = (s) => String(s).toLowerCase().replace(/[\s·.\-&_]/g, "");
  const nf = (v, d = 2) => v.toLocaleString("ko-KR", { minimumFractionDigits: d, maximumFractionDigits: d });
  const num = (s) => { const n = Number(String(s ?? "").replace(/[,%+\s]/g, "")); return String(s ?? "") === "" || !isFinite(n) ? undefined : n; };
  const MISSING = "확인 필요";

  // 카드에 "최근 1년 그래프"를 붙이는 속성 (chart.js가 없으면 빈 문자열)
  const cmAttr = (key, name, unit, dec, link) => (window.MarketChart ? window.MarketChart.attrs({ key, name, unit, dec, link }) : "");
  const cmBadge = (a) => (a ? `<span class="chart-badge" aria-hidden="true">1년</span>` : "");

  // ── 한국 종목 목록(필요할 때 한 번만 불러온다) ──
  let krPromise;
  const loadKr = () => krPromise || (krPromise = new Promise((res) => {
    const s = document.createElement("script");
    s.src = "stocks.js?t=" + Date.now();
    s.onload = () => res(window.KR_STOCKS || null);
    s.onerror = () => res(null);
    document.head.appendChild(s);
  }));

  // ── 미국 상장 기업 이름·티커 목록(영문 검색일 때만 불러온다) ──
  let usListPromise;
  const loadUsList = () => usListPromise || (usListPromise = new Promise((res) => {
    const s = document.createElement("script");
    s.src = "us-symbols.js?t=" + Date.now();
    s.onload = () => res(window.US_SYMBOLS || null);
    s.onerror = () => res(null);
    document.head.appendChild(s);
  }));
  const EX = { Q: "나스닥", N: "NYSE", A: "NYSE American" };

  const ago = (iso) => {
    const m = Math.max(0, Math.round((Date.now() - new Date(iso)) / 60000));
    if (!isFinite(m)) return "";
    return m < 60 ? `${m}분 전` : m < 1440 ? `${Math.floor(m / 60)}시간 전` : `${Math.floor(m / 1440)}일 전`;
  };

  const capKr = (eok) => (eok >= 10000 ? `${Math.floor(eok / 10000).toLocaleString("ko-KR")}조${eok % 10000 ? ` ${(eok % 10000).toLocaleString("ko-KR")}억` : ""}원` : `${eok.toLocaleString("ko-KR")}억원`);

  function changeHtml(change, pct) {
    if (change === undefined && pct === undefined) return `<span class="missing">${MISSING}</span>`;
    const base = change !== undefined && change !== 0 ? change : pct;
    const cls = base > 0 ? "up" : base < 0 ? "down" : "flat";
    const arrow = base > 0 ? "▲" : base < 0 ? "▼" : "–";
    const abs = change !== undefined ? `<span class="abs ${cls}">${arrow} ${nf(Math.abs(change), Number.isInteger(change) ? 0 : 2)}</span>` : "";
    const p = pct !== undefined ? `<span class="pct ${cls}">${pct > 0 ? "+" : ""}${nf(pct, 2)}%</span>` : "";
    return abs + p;
  }

  // ── 카드 ──
  function krCard(r, meta) {
    const [code, name, mk, price, change, pct, cap] = r;
    const market = mk === 1 ? "코스닥" : "코스피";
    const traded = meta.tradedAt ? `${meta.tradedAt.slice(0, 10)} ${meta.tradedAt.slice(11, 16)}` : "";
    const ca = cmAttr(`kr:${code}`, `${name} (${code})`, "원", 0, `https://m.stock.naver.com/domestic/stock/${esc(code)}`);
    return `
    <article class="card${ca ? " has-chart" : ""}" ${ca}>
      <h3 class="name">${esc(name)} <span class="tag">${market} · ${esc(code)}</span>${cmBadge(ca)}</h3>
      <p class="value">${nf(price, 0)}<span class="unit">원</span></p>
      <div class="chg">${changeHtml(change, pct)}</div>
      <div class="info">
        <p>시가총액 ${capKr(cap)}</p>
        <p>기준 ${traded ? esc(traded) + " 시세" : "마지막 시세"} · 목록 갱신 ${esc(ago(meta.generatedAt))}</p>
        <p><a href="https://m.stock.naver.com/domestic/stock/${esc(code)}" target="_blank" rel="noopener">네이버 증권에서 보기</a></p>
      </div>
    </article>`;
  }

  const CUR = { USD: "달러", KRW: "원", JPY: "엔", EUR: "유로", GBP: "파운드", CNY: "위안", HKD: "홍콩달러" };
  const capUs = (v, cur) => {
    const m = String(v || "").match(/^([\d.]+)\s*([TBM])$/);
    if (!m) return null;
    const n = Number(m[1]);
    const unit = CUR[cur] || cur || "";
    return m[2] === "T" ? `${nf(n, 2)}조 ${unit}` : m[2] === "B" ? `${nf(Math.round(n * 10), 0)}억 ${unit}` : `${nf(n, 0)}백만 ${unit}`;
  };
  const timeOf = (s) => {
    const m = String(s || "").match(/^(\d{4}-\d{2}-\d{2})(?:T(\d{2}:\d{2})[^+-]*([+-]\d{4}))?/);
    if (!m) return "";
    const zone = m[3] === "-0500" || m[3] === "-0400" ? "뉴욕 시간" : m[3] === "+0900" ? "한국 시간" : m[3] ? `UTC${m[3]}` : "";
    return m[2] ? `${m[1]} ${m[2]} 시세${zone ? ` (${zone})` : ""}` : `${m[1]} 종가`;
  };

  function usCard(q, snapAt) {
    const cur = q.currencyCode;
    const unit = CUR[cur] || cur || "";
    const price = num(q.last);
    const change = num(q.change);
    const pct = num(q.change_pct);
    const o = num(q.open) || undefined, h = num(q.high) || undefined, l = num(q.low) || undefined;
    const cap = capUs(q.mktcapView, cur);
    const ext = q.ExtendedMktQuote;
    const extLabel = ext?.type === "PRE_MKT" ? "프리마켓" : ext?.type === "POST_MKT" ? "애프터마켓" : "";
    const extPrice = ext ? num(ext.last) : undefined;
    const ohlc = [o, h, l].every((v) => v === undefined) ? "" : `
      <dl class="ohlc">${[["시가", o], ["고가", h], ["저가", l]].map(([k, v]) =>
        `<div><dt>${k}</dt><dd>${v === undefined ? `<span class="missing">${MISSING}</span>` : nf(v, 2)}</dd></div>`).join("")}</dl>`;
    const ca = q.symbol ? cmAttr(`cnbc:${q.symbol}`, q.name || q.symbol, unit, 2, `https://www.cnbc.com/quotes/${encodeURIComponent(q.symbol)}`) : "";
    return `
    <article class="card${ca ? " has-chart" : ""}" ${ca}>
      <h3 class="name">${esc(q.name || q.symbol)} <span class="tag">${esc(q.symbol)}</span>${cmBadge(ca)}</h3>
      <p class="value">${nf(price, 2)}<span class="unit">${esc(unit)}</span></p>
      <div class="chg">${changeHtml(change, pct)}</div>
      ${ohlc}
      <div class="info">
        ${extLabel && extPrice !== undefined ? `<p>${extLabel} ${nf(extPrice, 2)}${esc(unit)}${num(ext.change_pct) !== undefined ? ` (${num(ext.change_pct) > 0 ? "+" : ""}${nf(num(ext.change_pct), 2)}%)` : ""}</p>` : ""}
        ${cap ? `<p>시가총액 ${esc(cap)}</p>` : ""}
        <p>기준 ${esc(timeOf(q.last_time) || MISSING)} · CNBC${snapAt ? ` · 실시간 조회 대신 목록 기준(${esc(ago(snapAt))} 갱신)` : ""}</p>
        <p><a href="https://www.cnbc.com/quotes/${encodeURIComponent(q.symbol)}" target="_blank" rel="noopener">CNBC에서 보기</a></p>
      </div>
    </article>`;
  }

  const msg = (html) => `<p class="search-msg">${html}</p>`;

  async function fetchUs(symbols) {
    const url = `https://quote.cnbc.com/quote-html-webservice/restQuote/symbolType/symbol?symbols=${symbols.map(encodeURIComponent).join("%7C")}&requestMethod=itv&noform=1&partnerId=2&fund=1&exthrs=1&output=json`;
    const ctl = new AbortController();
    const timer = setTimeout(() => ctl.abort(), 5000);
    let j;
    try {
      const res = await fetch(url, { signal: ctl.signal });
      if (!res.ok) throw new Error("HTTP " + res.status);
      j = await res.json();
    } finally { clearTimeout(timer); }
    const list = j?.FormattedQuoteResult?.FormattedQuote || [];
    const by = new Map(list.filter((q) => q && q.code === 0 && num(q.last) !== undefined).map((q) => [String(q.symbol).toUpperCase(), q]));
    return symbols.map((s) => by.get(s)).filter(Boolean);
  }

  // ── 최근 검색한 기업 (이 컴퓨터의 브라우저에만 저장: localStorage, 서버로 보내지 않음) ──
  const RKEY = "market-recent-v1";
  const MAX_RECENT = 10;
  const recentList = document.getElementById("recent-list");
  const recentEmpty = document.getElementById("recent-empty");
  const recentClear = document.getElementById("recent-clear");
  const readRecent = () => {
    try {
      const a = JSON.parse(localStorage.getItem(RKEY) || "[]");
      return Array.isArray(a) ? a.filter((x) => x && x.k && x.id && x.name).slice(0, MAX_RECENT) : [];
    } catch { return []; }
  };
  const writeRecent = (a) => { try { localStorage.setItem(RKEY, JSON.stringify(a)); } catch { /* 저장 불가(사생활 보호 모드 등)면 이번 방문 동안만 기억 */ } };
  let recent = readRecent();

  function renderRecent() {
    if (!recentList) return;
    recentList.innerHTML = recent.map((r, i) => `<button type="button" class="chip" data-i="${i}" title="${esc(r.k === "kr" ? "코스피·코스닥 " : "")}${esc(r.id)}">${esc(r.name)}</button>`).join("");
    if (recentEmpty) recentEmpty.hidden = recent.length > 0;
    if (recentClear) recentClear.hidden = recent.length === 0;
  }
  function remember(e) {
    if (!e) return;
    recent = [e, ...recent.filter((x) => !(x.k === e.k && x.id === e.id))].slice(0, MAX_RECENT);
    writeRecent(recent);
    renderRecent();
    if (typeof renderRecentCards === "function") renderRecentCards();
  }
  renderRecent();

  // ── 최근 검색한 4개 종목의 주가를 항상 보여 준다(검색 결과 아래, 3분마다 갱신) ──
  const rcWrap = document.getElementById("recent-cards-wrap");
  const rcBox = document.getElementById("recent-cards");
  let rcSeq = 0;
  async function renderRecentCards() {
    if (!rcWrap || !rcBox) return;
    const items = recent.slice(0, 4);
    if (!items.length) { rcWrap.hidden = true; rcBox.innerHTML = ""; return; }
    const my = ++rcSeq;
    const kr = await loadKr();
    if (my !== rcSeq) return;
    const usIds = items.filter((r) => r.k === "us").map((r) => r.id);
    let live = [];
    if (usIds.length) { try { live = await fetchUs(usIds); } catch { /* 실패하면 저장된 값 사용 */ } }
    if (my !== rcSeq) return;
    const liveBy = new Map(live.map((x) => [String(x.symbol).toUpperCase(), x]));
    const snap = kr?.us || {};
    const html = items.map((r) => {
      let card = "";
      if (r.k === "kr") { const row = kr?.rows?.find((x) => x[0] === r.id); card = row ? krCard(row, kr) : ""; }
      else card = liveBy.has(r.id) ? usCard(liveBy.get(r.id)) : snap[r.id] ? usCard(snap[r.id], kr?.generatedAt) : "";
      return card.replace("<article class=\"card\">", `<article class="card rc-card"><button type="button" class="rc-del" data-k="${esc(r.k)}" data-id="${esc(r.id)}" aria-label="${esc(r.name)} 삭제" title="목록에서 삭제">×</button>`);
    }).join("");
    rcBox.innerHTML = html;
    rcWrap.hidden = !html;
  }
  if (rcBox) rcBox.addEventListener("click", (e) => {
    const b = e.target.closest(".rc-del");
    if (!b) return;
    recent = recent.filter((x) => !(x.k === b.dataset.k && x.id === b.dataset.id));
    writeRecent(recent);
    renderRecent();
    renderRecentCards();
  });
  renderRecentCards();
  setInterval(renderRecentCards, 180000);

  // ── 검색 ──
  let seq = 0;
  let recTimer;
  // opts.only: 최근 검색 칩을 눌렀을 때 그 종목 하나만 정확히 보여 주기 위한 {k, id}
  // opts.now : true면 맨 위 결과 기업을 바로 기록(Enter·버튼·칩), 아니면 같은 검색어로 1.5초 머물 때 기록
  async function run(raw, opts = {}) {
    const my = ++seq;
    clearTimeout(recTimer);
    const text = raw.trim();
    if (!text) { box.innerHTML = ""; return; }
    const q = norm(text);

    // 한국 종목
    const kr = await loadKr();
    if (my !== seq) return;
    let krRows = [], krTotal = 0;
    if (kr?.rows) {
      const score = (r) => (r[0] === text || norm(r[1]) === q ? 0 : norm(r[1]).startsWith(q) || r[0].startsWith(text) ? 1 : norm(r[1]).includes(q) || r[0].includes(text) ? 2 : 9);
      const hits = kr.rows.map((r) => [score(r), r]).filter(([s]) => s < 9).sort((a, b) => a[0] - b[0] || b[1][6] - a[1][6]);
      krTotal = hits.length;
      krRows = hits.slice(0, 6).map(([, r]) => r);
      if (opts.only) krRows = opts.only.k === "kr" ? kr.rows.filter((r) => r[0] === opts.only.id).slice(0, 1) : [];
    }

    // 해외 종목: 한글·영문 이름 목록 + 티커로 보이는 입력
    const symbols = [];
    for (const a of US_ALIAS) if ((norm(a.ko).includes(q) || norm(a.en).includes(q) || a.tk.toLowerCase() === text.toLowerCase()) && !symbols.includes(a.tk)) symbols.push(a.tk);
    if (/^[A-Za-z][A-Za-z0-9.\-]{0,9}$/.test(text) && !symbols.includes(text.toUpperCase())) symbols.unshift(text.toUpperCase());
    // 미국 전체 상장 목록: 영문 이름·티커 일부로도 찾는다(시가총액 정보가 없어 이름이 짧은 순)
    const names = new Map();
    let usTotal = 0;
    if (/[A-Za-z]/.test(text) && !opts.only) {
      const us = await loadUsList();
      if (my !== seq) return;
      if (us?.rows) {
        const hits = [];
        for (const r of us.rows) {
          const n = norm(r[1]), t = r[0].toLowerCase();
          const s = t === text.toLowerCase() ? 0 : n.startsWith(q) ? 1 : t.startsWith(text.toLowerCase()) ? 2 : n.includes(q) ? 3 : 9;
          if (s < 9) hits.push([s, r]);
        }
        hits.sort((a, b) => a[0] - b[0] || a[1][1].length - b[1][1].length);
        usTotal = hits.length;
        for (const [, r] of hits.slice(0, 6)) { names.set(r[0], r); if (!symbols.includes(r[0])) symbols.push(r[0]); }
      }
    }
    let usSymbols = symbols.slice(0, 8);
    if (opts.only) usSymbols = opts.only.k === "us" ? [opts.only.id] : [];

    const krHtml = krRows.map((r) => krCard(r, kr)).join("");
    box.innerHTML = krHtml + (usSymbols.length ? msg("해외 종목 조회 중…") : "");

    // 실시간 조회가 되면 그 값을, 안 되면(차단·네트워크 오류) 수집 작업이 저장해 둔 목록 값을 보여 준다
    let live = [], usErr = false;
    if (usSymbols.length) {
      try { live = await fetchUs(usSymbols); } catch { usErr = true; }
      if (my !== seq) return;
    }
    const liveBy = new Map(live.map((x) => [String(x.symbol).toUpperCase(), x]));
    const snap = kr?.us || {};
    // 시세를 못 가져온 상장 종목은 이름·티커와 CNBC 링크만 보여 준다
    const bare = (r) => {
      const ca = cmAttr(`cnbc:${r[0]}`, r[1], "", 2, `https://www.cnbc.com/quotes/${encodeURIComponent(r[0])}`);
      return `
    <article class="card${ca ? " has-chart" : ""}" ${ca}>
      <h3 class="name">${esc(r[1])} <span class="tag">${EX[r[2]] || ""} · ${esc(r[0])}</span>${cmBadge(ca)}</h3>
      <p class="value"><span class="missing">${MISSING}</span></p>
      <div class="info"><p>지금은 시세를 불러오지 못했습니다.</p>
      <p><a href="https://www.cnbc.com/quotes/${encodeURIComponent(r[0])}" target="_blank" rel="noopener">CNBC에서 보기</a></p></div>
    </article>`;
    };
    const usHtml = usSymbols.map((s) => (liveBy.has(s) ? usCard(liveBy.get(s)) : snap[s] ? usCard(snap[s], kr?.generatedAt) : names.has(s) ? bare(names.get(s)) : "")).join("");
    const more = (krTotal > krRows.length ? `한국 종목 ${krTotal}건 중 ${krRows.length}건` : "") + (usTotal > names.size ? `${krTotal > krRows.length ? ", " : ""}미국 종목 ${usTotal}건 중 ${names.size}건` : "");
    const moreHtml = more ? msg(`${more}만 표시했습니다. 검색어를 더 길게 입력하면 좁혀집니다.`) : "";

    const all = krHtml + usHtml;
    if (all) {
      box.innerHTML = all + moreHtml;
      // 맨 위에 보이는 결과 기업을 "최근 검색"에 기록
      let first = krRows[0] ? { k: "kr", id: krRows[0][0], name: krRows[0][1] } : null;
      const usFirst = usSymbols.find((s) => liveBy.has(s) || snap[s] || names.has(s));
      if (!first && usFirst) {
        const al = US_ALIAS.find((a) => a.tk === usFirst);
        first = { k: "us", id: usFirst, name: al ? al.ko : (liveBy.get(usFirst) || snap[usFirst] || { name: names.get(usFirst)?.[1] }).name || usFirst };
      }
      if (first) {
        if (opts.now) remember(first);
        else recTimer = setTimeout(() => remember(first), 1500);
      }
    } else if (usErr) {
      box.innerHTML = msg("해외 종목 실시간 조회에 실패했습니다. 이 종목은 저장된 목록에도 없습니다. 잠시 후 다시 시도해 주세요.");
    } else if (/^\d{6}$/.test(text)) {
      box.innerHTML = msg(`종목코드 ${esc(text)}는 코스피·코스닥 상장 기업 목록(ETF·ETN 제외)에 없습니다. <a href="https://m.stock.naver.com/domestic/stock/${esc(text)}" target="_blank" rel="noopener">네이버 증권에서 보기</a>`);
    } else {
      box.innerHTML = msg(`"${esc(text)}"에 해당하는 종목을 찾지 못했습니다. 한국(코스피·코스닥)은 한글 이름이나 6자리 종목코드로, 미국(나스닥·NYSE)은 영문 이름이나 티커로 검색해 주세요.`);
    }
  }

  let timer;
  input.addEventListener("input", () => { clearTimeout(timer); timer = setTimeout(() => run(input.value), 350); });
  input.addEventListener("focus", () => loadKr(), { once: true });
  form.addEventListener("submit", (e) => { e.preventDefault(); clearTimeout(timer); run(input.value, { now: true }); });

  // 최근 검색 칩을 누르면 그 기업을 다시 조회
  if (recentList) recentList.addEventListener("click", (e) => {
    const b = e.target.closest(".chip");
    const r = b && recent[Number(b.dataset.i)];
    if (!r) return;
    clearTimeout(timer);
    input.value = r.name;
    run(r.id, { now: true, only: r });
  });
  if (recentClear) recentClear.addEventListener("click", () => { recent = []; writeRecent(recent); renderRecent(); renderRecentCards(); });
})();
