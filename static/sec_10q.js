/* ==========================================================================
   [10-Q] 미국 상장 기업 SEC EDGAR 프론트엔드 컨트롤러 (static/sec_10q.js)
   - [My Open Dart]와 동일한 UX/디자인 토큰 · 상태·DOM 완전 분리(#sec10qView)
   - 네이티브 alert() / confirm() 0건 (인라인 토스트 & 상태 카드 사용)
   - Dark / Light 테마 자동 연동 (Chart.js 축/그리드/툴팁 색상 포함)
   - USD 금액 축약($112.3B, $420M), 3배 초과 배수(8.8배), 8-K Item 2.02 발표일 점선
   ========================================================================== */
(function () {
  "use strict";

  const FALLBACK_US_COMPANIES = [
    { ticker: "AAPL", name: "Apple Inc.", name_kr: "애플", cik: "0000320193", fiscal_end_month: 9 },
    { ticker: "MSFT", name: "Microsoft Corp.", name_kr: "마이크로소프트", cik: "0000789019", fiscal_end_month: 6 },
    { ticker: "NVDA", name: "NVIDIA Corp.", name_kr: "엔비디아", cik: "0001045810", fiscal_end_month: 1 },
    { ticker: "AMZN", name: "Amazon.com Inc.", name_kr: "아마존", cik: "0001018724", fiscal_end_month: 12 },
    { ticker: "GOOGL", name: "Alphabet Inc.", name_kr: "알파벳(구글)", cik: "0001652044", fiscal_end_month: 12 },
  ];

  const METRIC_DEFS = [
    { key: "revenue", label: "매출" },
    { key: "cost_of_revenue", label: "매출원가" },
    { key: "gross_profit", label: "매출총이익" },
    { key: "operating_expenses", label: "영업비용" },
    { key: "rnd", label: "R&D" },
    { key: "operating_income", label: "영업이익" },
    { key: "pretax_income", label: "세전이익" },
    { key: "net_income", label: "순이익" },
  ];

  const state = {
    initialized: false,
    companies: FALLBACK_US_COMPANIES.map((c) => Object.assign({}, c)),
    apiNotice: "",
    uaNotice: "",
    selectedTicker: "AAPL",
    companyPayload: null,
    selectedPeriod: "",
    selectedYear: null,
    selectedMetrics: ["operating_income"],
    showStock: true,
    briefingCache: {},
    briefingInFlight: {},
    briefingCooldownUntil: {},
    briefingLoading: false,
    briefingSeq: 0,
    loadSeq: 0,
    trendChart: null,
    waterfallChart: null,
    keyStatus: {},
    errorMessage: "",
    errorCode: "",
    loading: false,
    toastTimer: null,
    themeObserver: null,
  };

  function readThemePalette() {
    const root = document.getElementById("sec10qView") || document.documentElement;
    const cs = getComputedStyle(root);
    const get = (v, fb) => String(cs.getPropertyValue(v) || "").trim() || fb;
    const isLight =
      document.body.classList.contains("light-mode") ||
      document.documentElement.getAttribute("data-theme") === "light" ||
      document.body.getAttribute("data-theme") === "light";
    return {
      isLight,
      ink: get("--s10-ink", isLight ? "#0f172a" : "#f8fafc"),
      tick: get("--s10-tick", isLight ? "#475569" : "#94a3b8"),
      grid: get("--s10-grid-line", isLight ? "rgba(100,116,139,0.16)" : "rgba(148,163,184,0.12)"),
      lineColors: [
        get("--s10-line-primary", isLight ? "#0f172a" : "#38bdf8"),
        get("--s10-line-2", isLight ? "#2563eb" : "#a78bfa"),
        get("--s10-line-3", isLight ? "#059669" : "#34d399"),
      ],
      stock: get("--s10-stock", isLight ? "#b45309" : "#fbbf24"),
      up: get("--s10-up", isLight ? "#d63a26" : "#f87171"),
      down: get("--s10-down", isLight ? "#1f5fbf" : "#60a5fa"),
      wfBase: get("--s10-wf-base", "#64748b"),
      wfCurr: get("--s10-wf-curr", isLight ? "#0f172a" : "#38bdf8"),
      labelBg: isLight ? "rgba(255,255,255,0.92)" : "rgba(15,23,42,0.92)",
      tooltipBg: isLight ? "#0f172a" : "#0b1220",
      tooltipFg: "#f8fafc",
      dashed: isLight ? "rgba(71,85,105,0.45)" : "rgba(148,163,184,0.35)",
    };
  }

  function readGeminiKey() {
    try {
      if (window.QuantAiChat && typeof window.QuantAiChat.getSettings === "function") {
        const cfg = window.QuantAiChat.getSettings() || {};
        if (String(cfg.provider || "").toLowerCase() === "gemini" && cfg.apiKey) {
          return String(cfg.apiKey).trim();
        }
      }
      const raw = localStorage.getItem("quant_ai_settings_v1");
      if (raw) {
        const cfg = JSON.parse(raw);
        if (cfg && String(cfg.provider || "").toLowerCase() === "gemini" && cfg.apiKey) {
          return String(cfg.apiKey).trim();
        }
      }
    } catch (_) {}
    return "";
  }

  function buildAuthHeaders(extra) {
    const headers = Object.assign({ "Content-Type": "application/json" }, extra || {});
    const geminiKey = readGeminiKey();
    if (geminiKey) headers["X-Gemini-Key"] = geminiKey;
    return headers;
  }

  async function apiRequestJson(url, options, timeoutMs) {
    const ms = Number(timeoutMs) > 0 ? Number(timeoutMs) : 25000;
    const ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
    const timer = ctrl ? setTimeout(() => ctrl.abort(), ms) : null;
    const fetchOpts = Object.assign({}, options || {}, ctrl ? { signal: ctrl.signal } : {});
    let resp;
    try {
      resp = await fetch(url, fetchOpts);
    } catch (err) {
      if (err && err.name === "AbortError") {
        return {
          ok: false,
          httpStatus: 0,
          data: { status: "error", error_code: "TIMEOUT", message: `응답 시간이 초과되었습니다 (${Math.round(ms / 1000)}초). 잠시 후 [다시 시도]를 눌러 주세요.` },
        };
      }
      return {
        ok: false,
        httpStatus: 0,
        data: { status: "error", error_code: "NETWORK_ERROR", message: "서버에 연결하지 못했습니다. 서버 실행 상태를 확인해 주세요." },
      };
    } finally {
      if (timer) clearTimeout(timer);
    }
    const ct = String(resp.headers.get("content-type") || "").toLowerCase();
    let rawText = "";
    try { rawText = await resp.text(); } catch (_) { rawText = ""; }
    let parsed = null;
    if (ct.includes("application/json") || rawText.trim().startsWith("{") || rawText.trim().startsWith("[")) {
      try { parsed = JSON.parse(rawText); } catch (_) { parsed = null; }
    }
    if (!parsed) {
      let msg = `서버가 올바른 JSON 응답을 반환하지 않았습니다 (HTTP ${resp.status}).`;
      if (resp.status === 504) msg = "서버 응답 시간이 초과되었습니다 (HTTP 504). 잠시 후 [다시 시도]를 눌러 주세요.";
      else if (resp.status === 404) msg = `백엔드 API(${url})를 찾을 수 없습니다 (HTTP 404). app.py 서버를 재시작해 주세요.`;
      else if (resp.status >= 500) msg = `서버 내부 오류가 발생했습니다 (HTTP ${resp.status}). 잠시 후 다시 시도해 주세요.`;
      return { ok: false, httpStatus: resp.status, data: { status: "error", error_code: resp.status === 404 ? "API_NOT_FOUND" : `HTTP_${resp.status}`, message: msg } };
    }
    return { ok: resp.ok, httpStatus: resp.status, data: parsed };
  }

  function formatAiBadge(briefObj, keyStatus) {
    if (briefObj) {
      const st = String(briefObj.briefing_status || "").toLowerCase();
      const eng = String(briefObj.briefing_engine || "none");
      if (st === "rate_limited") return { text: "한도초과(429)", cls: "warn" };
      if (st === "missing_key") return { text: "키 미설정", cls: "" };
      if (st === "error") return { text: "오류", cls: "warn" };
      if (st === "cached" && eng !== "none") return { text: `${eng} (캐시)`, cls: "engine" };
      if (eng !== "none") return { text: eng, cls: "engine" };
    }
    const ks = keyStatus || {};
    if (ks.has_gemini_key) return { text: "gemini_api", cls: "engine" };
    if (ks.has_agy_cli) return { text: "antigravity_cli", cls: "engine" };
    return { text: "키 미설정", cls: "" };
  }

  function escHtml(val) {
    return String(val == null ? "" : val)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function safeUrl(url) {
    const s = String(url || "").trim();
    return /^https?:\/\//i.test(s) ? s : "";
  }

  function fmtUsd(val, opts) {
    const o = opts || {};
    if (val === null || val === undefined || Number.isNaN(Number(val))) return "-";
    const n = Number(val);
    const sign = n < 0 ? "-" : (o.showPlus && n > 0 ? "+" : "");
    const abs = Math.abs(n);
    if (abs >= 1e9) return `${sign}$${(abs / 1e9).toFixed(1)}B`;
    if (abs >= 1e6) return `${sign}$${Math.round(abs / 1e6).toLocaleString("en-US")}M`;
    if (abs >= 1e3) return `${sign}$${Math.round(abs / 1e3).toLocaleString("en-US")}K`;
    if (abs === 0) return "$0";
    return `${sign}$${Math.round(abs).toLocaleString("en-US")}`;
  }

  function fmtEps(val, showPlus) {
    if (val === null || val === undefined || Number.isNaN(Number(val))) return "-";
    const n = Number(val);
    const sign = n < 0 ? "-" : (showPlus && n > 0 ? "+" : "");
    return `${sign}$${Math.abs(n).toFixed(2)}`;
  }

  function fmtDeltaObj(delta) {
    if (!delta) return { text: "-", cls: "" };
    if (delta.turn) {
      const up = delta.turn === "흑자전환" || delta.turn === "적자축소";
      return { text: delta.turn, cls: up ? "up" : "down" };
    }
    if (delta.multiple !== null && delta.multiple !== undefined) {
      return { text: `${Number(delta.multiple).toFixed(1)}배`, cls: "up" };
    }
    if (delta.pct !== null && delta.pct !== undefined) {
      const p = Number(delta.pct);
      const sign = p > 0 ? "+" : "";
      return { text: `${sign}${p.toFixed(1)}%`, cls: p > 0 ? "up" : (p < 0 ? "down" : "") };
    }
    return { text: "-", cls: "" };
  }

  function showToast(message, type) {
    const el = document.getElementById("s10qToast");
    if (!el) return;
    const t = type || "info";
    const icon = t === "error" ? "fa-circle-exclamation" : (t === "success" ? "fa-circle-check" : "fa-circle-info");
    el.className = `s10q-toast show ${t}`;
    el.innerHTML = `<i class="fa-solid ${icon}"></i><span>${escHtml(message)}</span>`;
    if (state.toastTimer) clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(() => el.classList.remove("show"), 4200);
  }

  function setAddFeedback(message, type) {
    const fb = document.getElementById("s10qAddFeedback");
    if (!fb) return;
    if (!message) {
      fb.className = "s10q-add-feedback";
      fb.textContent = "";
      return;
    }
    fb.className = `s10q-add-feedback show ${type || "error"}`;
    fb.textContent = message;
  }

  function getQuarterList() {
    return (state.companyPayload && Array.isArray(state.companyPayload.quarters)) ? state.companyPayload.quarters : [];
  }

  function getSelectedQuarter() {
    const qs = getQuarterList();
    return qs.find((q) => q.period === state.selectedPeriod) || qs[qs.length - 1] || null;
  }

  function getLatestPeriod() {
    const qs = getQuarterList();
    return qs.length ? qs[qs.length - 1].period : "";
  }

  function ensureShell() {
    const root = document.getElementById("sec10qView");
    if (!root) return null;
    if (root.querySelector(".s10q-shell")) return root;

    root.innerHTML = `
      <div class="s10q-shell">
        <aside class="s10q-rail" aria-label="미국 관심 기업 목록">
          <div class="s10q-rail-head">
            <div class="s10q-rail-title-wrap">
              <i class="fa-solid fa-landmark s10q-rail-icon"></i>
              <h2 class="s10q-rail-title">10-Q (SEC)</h2>
            </div>
            <span class="s10q-rail-count" id="s10qRailCount">${state.companies.length}곳</span>
          </div>
          <div class="s10q-rail-list" id="s10qRailList"></div>
          <div class="s10q-rail-foot">
            <button type="button" class="s10q-add-toggle" id="s10qAddToggleBtn">
              <i class="fa-solid fa-plus"></i><span>미국 기업 추가</span>
            </button>
            <form class="s10q-add-form" id="s10qAddForm">
              <input type="text" class="s10q-add-input" id="s10qAddInput" placeholder="티커 또는 회사명 (예: TSLA)" autocomplete="off">
              <div class="s10q-add-actions">
                <button type="submit" class="s10q-add-submit" id="s10qAddSubmitBtn">추가</button>
                <button type="button" class="s10q-add-cancel" id="s10qAddCancelBtn">취소</button>
              </div>
              <div class="s10q-add-feedback" id="s10qAddFeedback" role="alert"></div>
            </form>
            <div class="s10q-rail-note">SEC EDGAR 공식 API · GAAP 12Q</div>
          </div>
        </aside>

        <section class="s10q-main" id="s10qMain"></section>

        <div class="s10q-toast" id="s10qToast" role="status" aria-live="polite"></div>

        <div class="s10q-drawer-backdrop" id="s10qDrawerBackdrop"></div>
        <aside class="s10q-drawer" id="s10qDrawer" aria-hidden="true" aria-label="계산 과정 상세">
          <div class="s10q-drawer-head">
            <h4><i class="fa-solid fa-calculator" style="margin-right:6px;color:var(--s10-brand);"></i>계산 과정 — GAAP 영업이익 증감 분해</h4>
            <button type="button" class="s10q-drawer-close" id="s10qDrawerCloseBtn" aria-label="닫기">×</button>
          </div>
          <div class="s10q-drawer-body" id="s10qDrawerBody"></div>
        </aside>
      </div>
    `;

    root.querySelector("#s10qAddToggleBtn").addEventListener("click", () => {
      const form = root.querySelector("#s10qAddForm");
      form.classList.toggle("open");
      setAddFeedback("");
      if (form.classList.contains("open")) root.querySelector("#s10qAddInput").focus();
    });
    root.querySelector("#s10qAddCancelBtn").addEventListener("click", () => {
      root.querySelector("#s10qAddForm").classList.remove("open");
      setAddFeedback("");
    });
    root.querySelector("#s10qAddForm").addEventListener("submit", handleAddCompany);

    root.querySelector("#s10qDrawerCloseBtn").addEventListener("click", closeDrawer);
    root.querySelector("#s10qDrawerBackdrop").addEventListener("click", closeDrawer);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeDrawer();
    });

    if (!state.themeObserver && typeof MutationObserver !== "undefined") {
      state.themeObserver = new MutationObserver(() => {
        if (state.companyPayload) {
          renderTrendChart();
          renderWaterfallChart();
        }
      });
      state.themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme", "class"] });
      state.themeObserver.observe(document.body, { attributes: true, attributeFilter: ["data-theme", "class"] });
    }
    return root;
  }

  async function loadWatchlist() {
    const res = await apiRequestJson("/api/sec_10q/companies", { method: "GET", headers: buildAuthHeaders() });
    if (res.ok && res.data && res.data.status === "success" && Array.isArray(res.data.companies) && res.data.companies.length) {
      state.companies = res.data.companies;
      state.keyStatus = res.data.key_status || {};
      state.uaNotice = (res.data.sec_meta && res.data.sec_meta.ua_notice) || "";
      state.apiNotice = "";
    } else {
      if (!state.companies.length) state.companies = FALLBACK_US_COMPANIES.map((c) => Object.assign({}, c));
      state.apiNotice = (res.data && res.data.message) || `미국 관심 기업 조회 실패 (HTTP ${res.httpStatus})`;
    }
    if (!state.selectedTicker && state.companies.length) state.selectedTicker = state.companies[0].ticker;
    renderRail();
  }

  function renderRail() {
    const listEl = document.getElementById("s10qRailList");
    const countEl = document.getElementById("s10qRailCount");
    if (!listEl) return;
    if (countEl) countEl.textContent = `${state.companies.length}곳`;

    listEl.innerHTML = state.companies.map((c) => {
      const active = c.ticker === state.selectedTicker ? "active" : "";
      const subLabel = c.name_kr ? `${c.name_kr} · ${c.name}` : c.name;
      return `
        <button type="button" class="s10q-company-item ${active}" data-ticker="${escHtml(c.ticker)}">
          <span class="s10q-company-meta">
            <span class="s10q-company-ticker">${escHtml(c.ticker)}</span>
            <span class="s10q-company-name">${escHtml(subLabel)}</span>
          </span>
          <span class="s10q-rail-remove" data-remove="${escHtml(c.ticker)}" title="삭제">×</span>
        </button>
      `;
    }).join("");

    listEl.querySelectorAll(".s10q-company-item").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const rm = e.target.closest("[data-remove]");
        if (rm) {
          e.stopPropagation();
          handleRemoveCompany(rm.getAttribute("data-remove"));
          return;
        }
        const tk = btn.getAttribute("data-ticker");
        if (tk && tk !== state.selectedTicker) {
          state.selectedTicker = tk;
          state.selectedPeriod = "";
          state.selectedYear = null;
          renderRail();
          loadCompany(tk, false);
        }
      });
    });
  }

  async function handleAddCompany(e) {
    e.preventDefault();
    const input = document.getElementById("s10qAddInput");
    const submitBtn = document.getElementById("s10qAddSubmitBtn");
    const query = ((input && input.value) || "").trim();
    if (!query) {
      setAddFeedback("티커(예: TSLA, META) 또는 회사명을 입력해 주세요.", "error");
      return;
    }
    if (submitBtn) submitBtn.disabled = true;
    setAddFeedback("");
    const res = await apiRequestJson("/api/sec_10q/companies", {
      method: "POST",
      headers: buildAuthHeaders(),
      body: JSON.stringify({ query }),
    });
    if (submitBtn) submitBtn.disabled = false;

    if (res.ok && res.data && res.data.status === "success") {
      state.companies = res.data.companies || state.companies;
      state.apiNotice = "";
      if (input) input.value = "";
      const msg = res.data.message || "추가되었습니다.";
      setAddFeedback(msg, "success");
      showToast(msg, res.data.already_exists ? "warn" : "success");
      if (res.data.added && res.data.added.ticker) {
        state.selectedTicker = res.data.added.ticker;
        state.selectedPeriod = "";
        state.selectedYear = null;
        renderRail();
        loadCompany(state.selectedTicker, false);
      } else {
        renderRail();
      }
      setTimeout(() => {
        const form = document.getElementById("s10qAddForm");
        if (form) form.classList.remove("open");
        setAddFeedback("");
      }, 900);
    } else {
      const serverMsg = (res.data && res.data.message) || "기업 추가 요청에 실패했습니다.";
      const statusSuffix = res.httpStatus ? ` [HTTP ${res.httpStatus}]` : "";
      setAddFeedback(`${serverMsg}${statusSuffix}`, "error");
      showToast(`${serverMsg}${statusSuffix}`, "error");
    }
  }

  async function handleRemoveCompany(ticker) {
    if (!ticker || state.companies.length <= 1) {
      showToast("최소 1개 이상의 미국 관심 기업이 필요합니다.", "warn");
      return;
    }
    const res = await apiRequestJson("/api/sec_10q/companies", {
      method: "DELETE",
      headers: buildAuthHeaders(),
      body: JSON.stringify({ ticker }),
    });
    if (res.ok && res.data && res.data.status === "success") {
      state.companies = res.data.companies || state.companies;
      showToast(res.data.message || "제거했습니다.", "success");
      if (state.selectedTicker === ticker && state.companies.length) {
        state.selectedTicker = state.companies[0].ticker;
        state.selectedPeriod = "";
        state.selectedYear = null;
        loadCompany(state.selectedTicker, false);
      }
      renderRail();
    } else {
      showToast((res.data && res.data.message) || `삭제 실패 (HTTP ${res.httpStatus})`, "error");
    }
  }

  async function loadCompany(ticker, forceRefresh) {
    const seq = ++state.loadSeq;
    state.loading = true;
    state.errorMessage = "";
    state.errorCode = "";
    renderMain();

    try {
      const res = await apiRequestJson(`/api/sec_10q/company/${encodeURIComponent(ticker)}`, {
        method: "POST",
        headers: buildAuthHeaders(),
        body: JSON.stringify({ force: Boolean(forceRefresh), force_refresh: Boolean(forceRefresh) }),
      }, 25000);
      if (seq !== state.loadSeq) return;

      const data = res.data || {};
      if (!res.ok || data.status !== "success") {
        state.companyPayload = null;
        state.errorCode = data.error_code || `HTTP_${res.httpStatus}`;
        state.errorMessage = data.message || `SEC EDGAR 데이터를 불러오지 못했습니다 (HTTP ${res.httpStatus}).`;
        return;
      }

      state.companyPayload = data;
      state.keyStatus = data.key_status || state.keyStatus;
      state.uaNotice = (data.sec_meta && data.sec_meta.ua_notice) || "";
      state.apiNotice = data.stale_notice || "";

      const qs = data.quarters || [];
      if (qs.length) {
        const selectable = qs.slice(-8);
        const stillValid = selectable.some((q) => q.period === state.selectedPeriod);
        const chosen = stillValid ? state.selectedPeriod : selectable[selectable.length - 1].period;
        state.selectedPeriod = chosen;
        state.selectedYear = Number(chosen.slice(2, 6));
      } else {
        state.selectedPeriod = "";
        state.selectedYear = null;
      }
    } catch (err) {
      if (seq !== state.loadSeq) return;
      state.companyPayload = null;
      state.errorCode = "CLIENT_ERROR";
      state.errorMessage = `화면을 불러오는 중 오류가 발생했습니다 (${(err && err.message) || "알 수 없는 오류"}).`;
    } finally {
      if (seq === state.loadSeq) {
        state.loading = false;
        renderMain();
        const qObj = getSelectedQuarter();
        if (state.companyPayload && qObj && qObj.period === getLatestPeriod()) {
          fetchBriefing(ticker, qObj.period, false);
        }
      }
    }
  }

  function getBriefingKey(ticker, period) {
    return `${ticker}_${period}`;
  }

  async function fetchBriefing(ticker, period, forceRefresh) {
    const bKey = getBriefingKey(ticker, period);
    const cachedObj = state.briefingCache[bKey];
    if (!forceRefresh && cachedObj && (cachedObj.briefing_status === "ok" || cachedObj.briefing_status === "cached")) {
      renderBriefingSection();
      return;
    }
    const cdUntil = state.briefingCooldownUntil[bKey] || 0;
    if (cdUntil > Date.now()) {
      renderBriefingSection();
      return;
    }
    if (state.briefingInFlight[bKey]) return;

    const seq = ++state.briefingSeq;
    state.briefingInFlight[bKey] = true;
    state.briefingLoading = true;
    renderBriefingSection();

    try {
      const res = await apiRequestJson("/api/sec_10q/briefing", {
        method: "POST",
        headers: buildAuthHeaders(),
        body: JSON.stringify({ ticker, period, force_refresh: Boolean(forceRefresh) }),
      }, 28000);
      if (seq !== state.briefingSeq) return;
      if (res.ok && res.data && res.data.status === "success") {
        state.briefingCache[bKey] = res.data;
        if (res.data.briefing_status === "rate_limited") {
          const sec = Number(res.data.cooldown_remaining_sec) || 60;
          state.briefingCooldownUntil[bKey] = Date.now() + sec * 1000;
        }
      } else {
        state.briefingCache[bKey] = {
          status: "error",
          period,
          briefing_engine: "none",
          briefing_status: res.httpStatus === 429 ? "rate_limited" : "error",
          notice: (res.data && res.data.message) || `브리핑을 불러오지 못했습니다 (HTTP ${res.httpStatus}).`,
        };
      }
    } catch (_) {
      if (seq !== state.briefingSeq) return;
      state.briefingCache[bKey] = {
        status: "error",
        period,
        briefing_engine: "none",
        briefing_status: "error",
        notice: "브리핑 요청 처리 중 오류가 발생했습니다.",
      };
    } finally {
      delete state.briefingInFlight[bKey];
      if (seq === state.briefingSeq) {
        state.briefingLoading = false;
        renderBriefingSection();
      }
    }
  }

  function destroyCharts() {
    if (state.trendChart) { state.trendChart.destroy(); state.trendChart = null; }
    if (state.waterfallChart) { state.waterfallChart.destroy(); state.waterfallChart = null; }
  }

  function renderBannersHtml() {
    const parts = [];
    if (state.apiNotice) {
      parts.push(`<div class="s10q-banner error" role="alert"><span><i class="fa-solid fa-triangle-exclamation"></i> ${escHtml(state.apiNotice)}</span><button type="button" class="s10q-btn-soft" id="s10qReconnectBtn"><i class="fa-solid fa-rotate"></i> 다시 연결</button></div>`);
    } else if (state.uaNotice) {
      parts.push(`<div class="s10q-banner"><span><i class="fa-solid fa-circle-info"></i> ${escHtml(state.uaNotice)}</span></div>`);
    }
    return parts.join("");
  }

  function bindReconnectBtn(main) {
    const btn = main.querySelector("#s10qReconnectBtn");
    if (btn) btn.addEventListener("click", async () => {
      await loadWatchlist();
      if (state.selectedTicker) loadCompany(state.selectedTicker, true);
    });
  }

  function renderMain() {
    const main = document.getElementById("s10qMain");
    if (!main) return;
    destroyCharts();

    if (state.loading) {
      main.innerHTML = `
        ${renderBannersHtml()}
        <div class="s10q-skel" style="height:50px;"></div>
        <div class="s10q-kpi-row">
          <div class="s10q-skel" style="height:86px;"></div>
          <div class="s10q-skel" style="height:86px;"></div>
          <div class="s10q-skel" style="height:86px;"></div>
        </div>
        <div class="s10q-row-2">
          <div class="s10q-skel" style="min-height:240px;"></div>
          <div class="s10q-skel" style="min-height:240px;"></div>
        </div>
      `;
      bindReconnectBtn(main);
      return;
    }

    if (state.errorMessage || !state.companyPayload) {
      main.innerHTML = `
        <div class="s10q-state-card">
          <div class="s10q-state-icon"><i class="fa-solid fa-circle-exclamation"></i></div>
          <h3>SEC EDGAR 데이터를 불러오지 못했습니다</h3>
          <p>${escHtml(state.errorMessage || "잠시 후 다시 시도해 주세요.")}</p>
          <button type="button" class="s10q-btn-primary" id="s10qRetryBtn"><i class="fa-solid fa-rotate"></i> 다시 시도</button>
        </div>
      `;
      main.querySelector("#s10qRetryBtn").addEventListener("click", async () => {
        await loadWatchlist();
        if (state.selectedTicker) loadCompany(state.selectedTicker, true);
      });
      return;
    }

    const payload = state.companyPayload;
    const qs = getQuarterList();
    const cur = getSelectedQuarter();
    if (!cur) {
      main.innerHTML = `<div class="s10q-state-card"><h3>표시할 분기 실적이 없습니다</h3></div>`;
      return;
    }

    const selectable = qs.slice(-8);
    const selectablePeriods = new Set(selectable.map((q) => q.period));
    const years = Array.from(new Set(selectable.map((q) => q.fy))).sort((a, b) => b - a);
    const activeYear = state.selectedYear || cur.fy;
    const cachedBrief = state.briefingCache[getBriefingKey(state.selectedTicker, cur.period)];
    const aiBadge = formatAiBadge(cachedBrief, state.keyStatus);
    const filingHref = safeUrl(cur.filing_url);

    const qButtonsHtml = [1, 2, 3, 4].map((qn) => {
      const pk = `FY${activeYear}Q${qn}`;
      const enabled = selectablePeriods.has(pk);
      const isActive = cur.period === pk;
      return `<button type="button" class="s10q-q-btn ${isActive ? "active" : ""}" data-period="${pk}" ${enabled ? "" : "disabled"}>Q${qn}</button>`;
    }).join("");

    const yoy = cur.yoy || {};
    const yoyPrev = cur.yoy_prev_snapshot || null;
    const margins = cur.margins || {};

    const kpiCard = (title, val, deltaObj, subLeft, subRight) => `
      <div class="s10q-card s10q-kpi-card ${deltaObj.cls ? "is-" + deltaObj.cls : ""}">
        <div class="s10q-kpi-head">
          <span class="s10q-kpi-title">${escHtml(title)}</span>
          <span class="s10q-kpi-badge ${deltaObj.cls}">${escHtml(deltaObj.text)}</span>
        </div>
        <div class="s10q-kpi-value">${escHtml(fmtUsd(val))}</div>
        <div class="s10q-kpi-sub"><span>${escHtml(subLeft)}</span><span>${escHtml(subRight)}</span></div>
      </div>
    `;

    const pal = readThemePalette();
    const selectedHeaderHtml = state.selectedMetrics.map((mk, idx) => {
      const def = METRIC_DEFS.find((d) => d.key === mk);
      return `<span class="s10q-selected-metric"><span class="s10q-swatch" style="background:${pal.lineColors[idx] || pal.lineColors[0]}"></span>${escHtml(def ? def.label : mk)} <strong>${escHtml(fmtUsd(cur[mk]))}</strong></span>`;
    }).join("") + (state.showStock ? `<span class="s10q-selected-metric"><span class="s10q-swatch" style="background:${pal.stock}"></span>주가(USD)</span>` : "");

    const chipHtml = `
      <div class="s10q-chip-row">
        <span class="s10q-picker-hint">지표 (${state.selectedMetrics.length}/3)</span>
        ${METRIC_DEFS.map((m) => {
          const active = state.selectedMetrics.includes(m.key);
          return `<button type="button" class="s10q-metric-chip ${active ? "active" : ""}" data-metric="${m.key}">${escHtml(m.label)}</button>`;
        }).join("")}
        <button type="button" class="s10q-metric-chip stock-toggle ${state.showStock ? "active" : ""}" id="s10qStockToggleBtn">주가 ${state.showStock ? "ON" : "OFF"}</button>
      </div>
    `;

    main.innerHTML = `
      ${renderBannersHtml()}
      <div class="s10q-topbar">
        <div class="s10q-header-identity">
          <h3 class="s10q-header-name">${escHtml(payload.company.name)}</h3>
          <span class="s10q-header-code">${escHtml(payload.company.ticker)}</span>
          <div class="s10q-header-meta">
            <span>CIK ${escHtml(payload.company.cik)}</span>
            <span class="s10q-pill">${escHtml(payload.fiscal_end_month || "-")}월 결산</span>
            <span>${escHtml(cur.period)} (${escHtml(cur.calendar_label)})</span>
            <span>· 발표 ${escHtml(cur.earnings_date || "-")} ${cur.earnings_source ? "(" + escHtml(cur.earnings_source) + ")" : ""}</span>
          </div>
        </div>
        <div class="s10q-period-controls">
          <select class="s10q-year-select" id="s10qYearSelect" aria-label="회계연도 선택">
            ${years.map((y) => `<option value="${y}" ${y === activeYear ? "selected" : ""}>FY${y}</option>`).join("")}
          </select>
          <div class="s10q-q-group">${qButtonsHtml}</div>
        </div>
        <div class="s10q-topbar-right">
          ${filingHref ? `<a class="s10q-btn-soft" href="${escHtml(filingHref)}" target="_blank" rel="noopener noreferrer"><i class="fa-solid fa-arrow-up-right-from-square"></i> ${escHtml(cur.filing_form || "10-Q")} 원문</a>` : ""}
          <span class="s10q-pill ${aiBadge.cls}" id="s10qTopEnginePill">AI: ${escHtml(aiBadge.text)}</span>
          <button type="button" class="s10q-btn-soft" id="s10qRefreshBtn"><i class="fa-solid fa-arrows-rotate"></i> 갱신</button>
        </div>
      </div>

      <div class="s10q-kpi-row">
        ${kpiCard("매출 (Revenue)", cur.revenue, fmtDeltaObj(yoy.revenue), `전년 동기 ${yoyPrev ? fmtUsd(yoyPrev.revenue) : "-"}`, yoyPrev ? yoyPrev.period : "YoY")}
        ${kpiCard("영업이익 (Operating Income)", cur.operating_income, fmtDeltaObj(yoy.operating_income), `영업이익률 ${margins.op_margin != null ? margins.op_margin.toFixed(1) + "%" : "-"}`, `전년 ${yoyPrev ? fmtUsd(yoyPrev.operating_income) : "-"}`)}
        ${kpiCard("순이익 (Net Income)", cur.net_income, fmtDeltaObj(yoy.net_income), `순이익률 ${margins.net_margin != null ? margins.net_margin.toFixed(1) + "%" : "-"}`, cur.diluted_eps != null ? `희석 EPS ${fmtEps(cur.diluted_eps)}` : "")}
      </div>

      <div class="s10q-row-2">
        <div class="s10q-card">
          <div class="s10q-card-head">
            <h3 class="s10q-card-title"><i class="fa-solid fa-chart-line"></i> 지표별 분기 트렌드 (12Q)</h3>
            <div class="s10q-card-head-right" id="s10qTrendHeaderValues">${selectedHeaderHtml}</div>
          </div>
          <div class="s10q-trend-body">
            ${chipHtml}
            <div class="s10q-chart-wrap"><canvas id="s10qTrendCanvas"></canvas></div>
          </div>
          <div class="s10q-chart-foot">
            <span>점선: 8-K Item 2.02 / 공시일 · 라벨: 당기 / 전년 동일 회계분기</span>
            <span>좌축 USD 실적 · 우축 주가(USD)</span>
          </div>
        </div>

        <div class="s10q-card">
          <div class="s10q-card-head">
            <h3 class="s10q-card-title"><i class="fa-solid fa-wand-magic-sparkles"></i> 실적 브리핑</h3>
            <div class="s10q-card-head-right" id="s10qBriefHeadActions"></div>
          </div>
          <div class="s10q-brief-body" id="s10qBriefBody"></div>
        </div>
      </div>

      <div class="s10q-row-2">
        <div class="s10q-card">
          <div class="s10q-card-head">
            <h3 class="s10q-card-title"><i class="fa-solid fa-table-list"></i> 손익계산서 (GAAP · ${escHtml(cur.period)})</h3>
            <div class="s10q-card-head-right">단위: USD (매출 비중 %)</div>
          </div>
          <div class="s10q-table-wrap">${buildIncomeStatementHtml(cur)}</div>
          ${cur.reconciliation_note ? `<div class="s10q-recon-note">${escHtml(cur.reconciliation_note)}</div>` : ""}
        </div>

        <div class="s10q-card">
          <div class="s10q-card-head">
            <h3 class="s10q-card-title"><i class="fa-solid fa-chart-column"></i> 더 팔았나 비용을 아꼈나</h3>
            <div class="s10q-card-head-right">
              <button type="button" class="s10q-btn-soft" id="s10qCalcDrawerBtn"><i class="fa-solid fa-calculator"></i> 계산 과정</button>
            </div>
          </div>
          <div class="s10q-wf-wrap"><canvas id="s10qWaterfallCanvas"></canvas></div>
          <div class="s10q-wf-foot" id="s10qWfFoot"></div>
        </div>
      </div>
    `;

    bindReconnectBtn(main);
    bindMainControls(selectablePeriods);
    renderTrendChart();
    renderWaterfallChart();
    renderBriefingSection();
  }

  function bindMainControls(selectablePeriods) {
    const main = document.getElementById("s10qMain");
    if (!main) return;

    const yearSel = main.querySelector("#s10qYearSelect");
    if (yearSel) {
      yearSel.addEventListener("change", () => {
        const yr = Number(yearSel.value);
        state.selectedYear = yr;
        const avail = [4, 3, 2, 1].map((q) => `FY${yr}Q${q}`).filter((pk) => selectablePeriods.has(pk));
        if (avail.length) state.selectedPeriod = avail[0];
        renderMain();
      });
    }

    main.querySelectorAll(".s10q-q-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const pk = btn.getAttribute("data-period");
        if (!pk || pk === state.selectedPeriod) return;
        state.selectedPeriod = pk;
        state.selectedYear = Number(pk.slice(2, 6));
        renderMain();
        if (pk === getLatestPeriod()) fetchBriefing(state.selectedTicker, pk, false);
      });
    });

    const refreshBtn = main.querySelector("#s10qRefreshBtn");
    if (refreshBtn) refreshBtn.addEventListener("click", () => {
      if (state.selectedTicker) loadCompany(state.selectedTicker, true);
    });

    main.querySelectorAll("[data-metric]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const mk = btn.getAttribute("data-metric");
        if (!mk) return;
        const idx = state.selectedMetrics.indexOf(mk);
        if (idx >= 0) {
          if (state.selectedMetrics.length === 1) return;
          state.selectedMetrics.splice(idx, 1);
        } else {
          if (state.selectedMetrics.length >= 3) state.selectedMetrics.shift();
          state.selectedMetrics.push(mk);
        }
        renderTrendHeaderAndPicker();
        renderTrendChart();
      });
    });

    const stockBtn = main.querySelector("#s10qStockToggleBtn");
    if (stockBtn) stockBtn.addEventListener("click", () => {
      state.showStock = !state.showStock;
      stockBtn.classList.toggle("active", state.showStock);
      stockBtn.textContent = `주가 ${state.showStock ? "ON" : "OFF"}`;
      renderTrendHeaderAndPicker();
      renderTrendChart();
    });

    const calcBtn = main.querySelector("#s10qCalcDrawerBtn");
    if (calcBtn) calcBtn.addEventListener("click", openDrawer);
  }

  function renderTrendHeaderAndPicker() {
    const cur = getSelectedQuarter();
    const pal = readThemePalette();
    const hdr = document.getElementById("s10qTrendHeaderValues");
    if (hdr && cur) {
      hdr.innerHTML = state.selectedMetrics.map((mk, idx) => {
        const def = METRIC_DEFS.find((d) => d.key === mk);
        return `<span class="s10q-selected-metric"><span class="s10q-swatch" style="background:${pal.lineColors[idx] || pal.lineColors[0]}"></span>${escHtml(def ? def.label : mk)} <strong>${escHtml(fmtUsd(cur[mk]))}</strong></span>`;
      }).join("") + (state.showStock ? `<span class="s10q-selected-metric"><span class="s10q-swatch" style="background:${pal.stock}"></span>주가(USD)</span>` : "");
    }
    const hint = document.querySelector("#sec10qView .s10q-picker-hint");
    if (hint) hint.textContent = `지표 (${state.selectedMetrics.length}/3)`;
    document.querySelectorAll("#sec10qView [data-metric]").forEach((btn) => {
      btn.classList.toggle("active", state.selectedMetrics.includes(btn.getAttribute("data-metric")));
    });
  }

  function buildIncomeStatementHtml(cur) {
    const prev = cur.yoy_prev_snapshot || {};
    const yoy = cur.yoy || {};
    const rev1 = cur.revenue;
    const rev0 = prev.revenue;

    const rows = [
      { key: "revenue", label: "매출 (Revenue)", cls: "is-key", sign: 1 },
      { key: "cost_of_revenue", label: "− 매출원가 (CoR)", cls: "is-sub", sign: -1 },
      { key: "gross_profit", label: "= 매출총이익 (GP)", cls: "is-key", sign: 1 },
      { key: "operating_expenses", label: "− 영업비용 (OpEx)", cls: "is-sub", sign: -1 },
    ];
    if (cur.rnd != null || prev.rnd != null) rows.push({ key: "rnd", label: "· R&D (연구개발)", cls: "is-detail", sign: -1 });
    if (cur.sga != null || prev.sga != null) rows.push({ key: "sga", label: "· SG&A (판관비)", cls: "is-detail", sign: -1 });
    if ((cur.other_opex != null && cur.other_opex !== 0) || (prev.other_opex != null && prev.other_opex !== 0)) {
      rows.push({ key: "other_opex", label: "· 기타 영업비용", cls: "is-detail", sign: -1 });
    }
    rows.push(
      { key: "operating_income", label: "= 영업이익 (OI)", cls: "is-key", sign: 1 },
      { key: "pretax_income", label: "세전이익 (Pretax)", cls: "is-sub", sign: 1 },
      { key: "net_income", label: "= 순이익 (NI)", cls: "is-key", sign: 1 },
      { key: "diluted_eps", label: "희석 EPS", cls: "is-detail", sign: 1, isEps: true }
    );

    const bodyRows = rows.map((r) => {
      const v1 = cur[r.key];
      const v0 = prev[r.key];
      const dObj = yoy[r.key];
      const sh1 = (!r.isEps && v1 != null && rev1) ? `${((v1 / rev1) * 100).toFixed(1)}%` : "-";
      const sh0 = (!r.isEps && v0 != null && rev0) ? `${((v0 / rev0) * 100).toFixed(1)}%` : "-";
      const diffVal = dObj && dObj.diff != null ? dObj.diff : null;
      const pctInfo = fmtDeltaObj(dObj);
      const isCost = r.sign < 0;
      let diffCls = "";
      if (diffVal != null && diffVal !== 0) {
        diffCls = isCost ? (diffVal < 0 ? "s10q-val-up" : "s10q-val-down") : (diffVal > 0 ? "s10q-val-up" : "s10q-val-down");
      }
      return `
        <tr class="${r.cls}">
          <td>${escHtml(r.label)}</td>
          <td class="${v1 == null ? "s10q-val-null" : ""}">${escHtml(r.isEps ? fmtEps(v1) : fmtUsd(v1))}</td>
          <td class="s10q-val-null">${escHtml(sh1)}</td>
          <td class="${v0 == null ? "s10q-val-null" : ""}">${escHtml(r.isEps ? fmtEps(v0) : fmtUsd(v0))}</td>
          <td class="s10q-val-null">${escHtml(sh0)}</td>
          <td class="${diffCls}">${escHtml(diffVal != null ? (r.isEps ? fmtEps(diffVal, true) : fmtUsd(diffVal, { showPlus: true })) : "-")}</td>
          <td class="${diffCls}">${escHtml(pctInfo.text)}</td>
        </tr>
      `;
    }).join("");

    return `
      <table class="s10q-is-table">
        <thead><tr><th>항목</th><th>당기</th><th>비중</th><th>전년 동기</th><th>비중</th><th>증감</th><th>증감률</th></tr></thead>
        <tbody>${bodyRows}</tbody>
      </table>
    `;
  }

  function drawCanvasUnavailable(canvas, msg) {
    if (!canvas) return;
    const pal = readThemePalette();
    const rect = canvas.parentElement ? canvas.parentElement.getBoundingClientRect() : { width: 400, height: 180 };
    const w = Math.max(220, Math.round(rect.width || 400));
    const h = Math.max(140, Math.round(rect.height || 180));
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = pal.isLight ? "#f8fafc" : "rgba(15,23,42,0.55)";
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = pal.grid;
    ctx.strokeRect(0.5, 0.5, w - 1, h - 1);
    ctx.fillStyle = pal.tick;
    ctx.font = "600 12px Pretendard, Malgun Gothic, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(msg, w / 2, h / 2);
  }

  function renderTrendChart() {
    const canvas = document.getElementById("s10qTrendCanvas");
    if (!canvas) return;
    if (typeof Chart === "undefined") {
      drawCanvasUnavailable(canvas, "Chart.js 로드 대기 중 (네트워크 확인)");
      return;
    }
    if (state.trendChart) { state.trendChart.destroy(); state.trendChart = null; }

    const qs = getQuarterList();
    if (!qs.length) return;
    const pal = readThemePalette();
    const cur = getSelectedQuarter();
    const curIdx = qs.findIndex((q) => q.period === (cur && cur.period));
    const yoyIdx = cur ? qs.findIndex((q) => q.fy === cur.fy - 1 && q.fp === cur.fp) : -1;

    const labels = qs.map((q) => q.period.replace(/^FY(\d{2})(\d{2})Q/, "$2Q"));
    const weekly = (state.companyPayload && Array.isArray(state.companyPayload.weekly_prices)) ? state.companyPayload.weekly_prices : [];

    const stockSeries = qs.map((q) => {
      if (!weekly.length || !q.period_end) return null;
      const endMs = Date.parse(q.period_end + "T00:00:00Z");
      const startMs = q.period_start ? Date.parse(q.period_start + "T00:00:00Z") : endMs - 92 * 86400000;
      let best = null, bestDist = Infinity;
      for (const wp of weekly) {
        const ms = Date.parse(wp.date + "T00:00:00Z");
        if (Number.isNaN(ms)) continue;
        if (ms <= endMs + 7 * 86400000 && ms >= startMs - 7 * 86400000) {
          const d = Math.abs(endMs - ms);
          if (d < bestDist) { bestDist = d; best = wp.close; }
        }
      }
      return best;
    });

    const datasets = state.selectedMetrics.map((mk, idx) => {
      const def = METRIC_DEFS.find((d) => d.key === mk);
      const color = pal.lineColors[idx] || pal.lineColors[0];
      return {
        label: def ? def.label : mk,
        data: qs.map((q) => (q[mk] == null ? null : Number(q[mk]))),
        borderColor: color,
        backgroundColor: color,
        borderWidth: idx === 0 ? 2.4 : 1.7,
        pointRadius: (ctx) => (ctx.dataIndex === curIdx || ctx.dataIndex === yoyIdx ? 4.5 : 2),
        pointBackgroundColor: (ctx) => (ctx.dataIndex === curIdx ? pal.up : color),
        pointBorderColor: pal.isLight ? "#ffffff" : "#0f172a",
        pointBorderWidth: 1.5,
        tension: 0.16,
        spanGaps: true,
        yAxisID: "yFin",
      };
    });

    if (state.showStock && stockSeries.some((v) => v != null)) {
      datasets.push({
        label: "주가(USD)",
        data: stockSeries,
        borderColor: pal.stock,
        backgroundColor: pal.stock,
        borderWidth: 1.6,
        borderDash: [4, 3],
        pointRadius: 0,
        pointHoverRadius: 3.5,
        tension: 0.18,
        spanGaps: true,
        yAxisID: "yStock",
      });
    }

    const s10qOverlayPlugin = {
      id: "s10qOverlayPlugin",
      afterDatasetsDraw(chart) {
        const { ctx, chartArea, scales } = chart;
        if (!chartArea || !scales.x) return;
        ctx.save();
        ctx.strokeStyle = pal.dashed;
        ctx.lineWidth = 1;
        ctx.setLineDash([3, 3]);
        qs.forEach((q, i) => {
          if (!q.earnings_date) return;
          const x = scales.x.getPixelForValue(i);
          if (x < chartArea.left || x > chartArea.right) return;
          ctx.beginPath();
          ctx.moveTo(x, chartArea.top);
          ctx.lineTo(x, chartArea.bottom);
          ctx.stroke();
        });
        ctx.setLineDash([]);
        ctx.restore();

        const meta = chart.getDatasetMeta(0);
        if (!meta || !meta.data) return;
        const primaryVals = chart.data.datasets[0].data;
        ctx.save();
        ctx.font = "700 10px Pretendard, sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "bottom";
        [yoyIdx, curIdx].forEach((idx) => {
          if (idx < 0 || idx >= meta.data.length) return;
          const val = primaryVals[idx];
          if (val == null) return;
          const pt = meta.data[idx];
          const text = fmtUsd(val);
          const x = Math.min(Math.max(pt.x, chartArea.left + 26), chartArea.right - 26);
          const y = Math.max(pt.y - 8, chartArea.top + 12);
          const tw = ctx.measureText(text).width + 8;
          ctx.fillStyle = pal.labelBg;
          ctx.fillRect(x - tw / 2, y - 12, tw, 14);
          ctx.fillStyle = idx === curIdx ? pal.up : pal.ink;
          ctx.fillText(text, x, y);
        });
        ctx.restore();
      },
    };

    state.trendChart = new Chart(canvas.getContext("2d"), {
      type: "line",
      data: { labels, datasets },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: false,
        interaction: { mode: "index", intersect: false },
        layout: { padding: { top: 18, right: 4, bottom: 0, left: 2 } },
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: pal.tooltipBg,
            titleColor: pal.tooltipFg,
            bodyColor: pal.tooltipFg,
            borderColor: pal.grid,
            borderWidth: 1,
            padding: 9,
            cornerRadius: 8,
            callbacks: {
              title(items) {
                if (!items.length) return "";
                const q = qs[items[0].dataIndex];
                const ev = q && q.earnings_date ? ` (${q.earnings_source || "발표"} ${q.earnings_date})` : "";
                return `${q ? q.period + " · " + q.calendar_label : items[0].label}${ev}`;
              },
              label(item) {
                if (item.dataset.yAxisID === "yStock") return ` 주가: $${Number(item.raw).toFixed(2)}`;
                return ` ${item.dataset.label}: ${fmtUsd(item.raw)}`;
              },
            },
          },
        },
        scales: {
          x: { grid: { display: false }, ticks: { color: pal.tick, font: { size: 10 }, maxRotation: 0, autoSkip: true, maxTicksLimit: 12 } },
          yFin: { position: "left", grid: { color: pal.grid }, ticks: { color: pal.tick, font: { size: 10 }, callback: (v) => fmtUsd(v), maxTicksLimit: 5 } },
          yStock: {
            position: "right",
            display: Boolean(state.showStock && stockSeries.some((v) => v != null)),
            grid: { display: false },
            ticks: { color: pal.stock, font: { size: 10 }, callback: (v) => `$${Math.round(v)}`, maxTicksLimit: 5 },
          },
        },
      },
      plugins: [s10qOverlayPlugin],
    });
  }

  function renderWaterfallChart() {
    const canvas = document.getElementById("s10qWaterfallCanvas");
    const footEl = document.getElementById("s10qWfFoot");
    const cur = getSelectedQuarter();
    if (!canvas || !cur) return;

    const wf = cur.waterfall || {};
    if (typeof Chart === "undefined") {
      drawCanvasUnavailable(canvas, "Chart.js 로드 대기 중 (네트워크 확인)");
      if (footEl && wf.available) {
        footEl.innerHTML = `<span class="${wf.is_reconciled ? "s10q-wf-sum-ok" : "s10q-wf-sum-warn"}">막대 합계 ${escHtml(fmtUsd(wf.bars_sum, { showPlus: true }))} / 실제 증감 ${escHtml(fmtUsd(wf.actual_diff, { showPlus: true }))} ${wf.is_reconciled ? "(일치)" : "(차이 확인)"}</span>`;
      }
      return;
    }

    if (state.waterfallChart) { state.waterfallChart.destroy(); state.waterfallChart = null; }
    if (!wf.available || !Array.isArray(wf.bars) || !wf.bars.length) {
      if (footEl) footEl.innerHTML = `<span class="s10q-val-null">${escHtml(wf.reason || "요인 분해 데이터 없음")}</span>`;
      const ctx = canvas.getContext("2d");
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      return;
    }

    const pal = readThemePalette();
    const labels = ["전년 영업이익", ...wf.bars.map((b) => b.label), "당기 영업이익"];
    const floatingData = [], bgColors = [], rawValues = [];

    let running = Number(wf.op_prev || 0);
    floatingData.push([0, running]); bgColors.push(pal.wfBase); rawValues.push(running);
    wf.bars.forEach((b) => {
      const v = Number(b.value || 0);
      floatingData.push([Math.min(running, running + v), Math.max(running, running + v)]);
      bgColors.push(v >= 0 ? pal.up : pal.down);
      rawValues.push(v);
      running += v;
    });
    const opCurr = Number(wf.op_curr || 0);
    floatingData.push([0, opCurr]); bgColors.push(pal.wfCurr); rawValues.push(opCurr);

    const wfLabelPlugin = {
      id: "s10qWfLabel",
      afterDatasetsDraw(chart) {
        const { ctx, chartArea } = chart;
        const meta = chart.getDatasetMeta(0);
        if (!meta || !meta.data) return;
        ctx.save();
        ctx.font = "700 10px Pretendard, sans-serif";
        ctx.textAlign = "center";
        meta.data.forEach((bar, i) => {
          const val = rawValues[i];
          const isBridge = i === 0 || i === meta.data.length - 1;
          const label = isBridge ? fmtUsd(val) : fmtUsd(val, { showPlus: true });
          const yPos = Math.max(Math.min(bar.y, bar.base) - 5, chartArea.top + 11);
          ctx.fillStyle = isBridge ? pal.ink : (val >= 0 ? pal.up : pal.down);
          ctx.fillText(label, bar.x, yPos);
        });
        ctx.restore();
      },
    };

    state.waterfallChart = new Chart(canvas.getContext("2d"), {
      type: "bar",
      data: {
        labels,
        datasets: [{ data: floatingData, backgroundColor: bgColors, borderRadius: 5, borderSkipped: false, barPercentage: 0.66, categoryPercentage: 0.82 }],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: false,
        layout: { padding: { top: 18, right: 6, bottom: 0, left: 2 } },
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: pal.tooltipBg,
            titleColor: pal.tooltipFg,
            bodyColor: pal.tooltipFg,
            cornerRadius: 8,
            callbacks: {
              label(item) {
                const i = item.dataIndex;
                return (i === 0 || i === labels.length - 1) ? ` ${fmtUsd(rawValues[i])}` : ` 영향: ${fmtUsd(rawValues[i], { showPlus: true })}`;
              },
            },
          },
        },
        scales: {
          x: { grid: { display: false }, ticks: { color: pal.tick, font: { size: 10, weight: "600" }, maxRotation: 0 } },
          y: { grid: { color: pal.grid }, ticks: { color: pal.tick, font: { size: 10 }, callback: (v) => fmtUsd(v), maxTicksLimit: 5 } },
        },
      },
      plugins: [wfLabelPlugin],
    });

    if (footEl) {
      const ok = Boolean(wf.is_reconciled);
      footEl.innerHTML = `<span class="${ok ? "s10q-wf-sum-ok" : "s10q-wf-sum-warn"}">막대 합계 ${escHtml(fmtUsd(wf.bars_sum, { showPlus: true }))} / 실제 증감 ${escHtml(fmtUsd(wf.actual_diff, { showPlus: true }))} ${ok ? "(일치)" : "(차이 확인)"}</span><span>${escHtml(wf.note || "")}</span>`;
    }
  }

  function openDrawer() {
    const drawer = document.getElementById("s10qDrawer");
    const backdrop = document.getElementById("s10qDrawerBackdrop");
    const body = document.getElementById("s10qDrawerBody");
    const cur = getSelectedQuarter();
    if (!drawer || !backdrop || !body || !cur) return;

    const wf = cur.waterfall || {};
    if (!wf.available || !Array.isArray(wf.bars)) {
      body.innerHTML = `<div class="s10q-calc-box">${escHtml(wf.reason || "계산할 전년 동일 회계분기 데이터가 없습니다.")}</div>`;
    } else {
      const stepsHtml = wf.bars.map((b) => {
        const d = b.detail || {};
        let detailLine = "";
        if (b.key === "sales_scale") {
          detailLine = `(${fmtUsd(d.r1)} − ${fmtUsd(d.r0)}) × ${d.op_margin_0_pct}%`;
        } else if (d.rate_0_pct != null && d.rate_1_pct != null) {
          detailLine = `(${d.rate_0_pct}% − ${d.rate_1_pct}%) × ${fmtUsd(d.r1)}`;
        }
        const subRows = Array.isArray(d.sub_breakdown) && d.sub_breakdown.length
          ? `<div class="s10q-calc-sub">${d.sub_breakdown.map((s) => `
              <div class="s10q-calc-sub-row">
                <span>${escHtml(s.label)} (${s.rate_0_pct}% → ${s.rate_1_pct}%)</span>
                <span class="${s.effect >= 0 ? "s10q-val-up" : "s10q-val-down"}">${escHtml(fmtUsd(s.effect, { showPlus: true }))}</span>
              </div>`).join("")}</div>`
          : "";
        return `
          <div class="s10q-calc-box">
            <div class="s10q-calc-title">
              <span>${escHtml(b.label)}</span>
              <span class="${b.value >= 0 ? "s10q-val-up" : "s10q-val-down"}">${escHtml(fmtUsd(b.value, { showPlus: true }))}</span>
            </div>
            <div class="s10q-calc-formula">${escHtml(b.formula || "")}</div>
            ${detailLine ? `<div class="s10q-calc-nums">${escHtml(detailLine)}</div>` : ""}
            ${subRows}
          </div>
        `;
      }).join("");

      body.innerHTML = `
        <div class="s10q-calc-box">
          <div class="s10q-calc-title"><span>기준 분기</span><span>${escHtml(cur.period)} (${escHtml(cur.calendar_label)})</span></div>
          <div class="s10q-calc-nums">전년 영업이익: <strong>${escHtml(fmtUsd(wf.op_prev))}</strong> → 당기 영업이익: <strong>${escHtml(fmtUsd(wf.op_curr))}</strong></div>
        </div>
        ${stepsHtml}
        <div class="s10q-calc-total">
          <div class="s10q-calc-title"><span>검증 합계</span><span>${escHtml(fmtUsd(wf.bars_sum, { showPlus: true }))}</span></div>
          <div class="s10q-calc-nums">실제 영업이익 증감 (OP₁ − OP₀): <strong>${escHtml(fmtUsd(wf.actual_diff, { showPlus: true }))}</strong><br>검증 결과: <strong>${wf.is_reconciled ? "일치" : "반올림/기타 차이 존재"}</strong></div>
        </div>
        ${wf.note ? `<div class="s10q-recon-note">${escHtml(wf.note)}</div>` : ""}
      `;
    }

    drawer.classList.add("open");
    backdrop.classList.add("open");
    drawer.setAttribute("aria-hidden", "false");
  }

  function closeDrawer() {
    const drawer = document.getElementById("s10qDrawer");
    const backdrop = document.getElementById("s10qDrawerBackdrop");
    if (drawer) { drawer.classList.remove("open"); drawer.setAttribute("aria-hidden", "true"); }
    if (backdrop) backdrop.classList.remove("open");
  }

  function renderBriefingSection() {
    const body = document.getElementById("s10qBriefBody");
    const actions = document.getElementById("s10qBriefHeadActions");
    const cur = getSelectedQuarter();
    if (!body || !actions || !cur) return;

    const ticker = state.selectedTicker;
    const period = cur.period;
    const bKey = getBriefingKey(ticker, period);
    const cached = state.briefingCache[bKey];
    const isLatest = period === getLatestPeriod();

    if (cached || cur.has_cached_briefing || isLatest) {
      actions.innerHTML = `<button type="button" class="s10q-btn-soft" id="s10qBriefRefetchBtn" ${state.briefingLoading ? "disabled" : ""}><i class="fa-solid fa-rotate"></i> 다시 찾기</button>`;
    } else {
      actions.innerHTML = `<button type="button" class="s10q-btn-soft" id="s10qBriefFetchBtn" ${state.briefingLoading ? "disabled" : ""}><i class="fa-solid fa-magnifying-glass"></i> 브리핑 찾기</button>`;
    }

    const fetchBtn = actions.querySelector("#s10qBriefFetchBtn");
    if (fetchBtn) fetchBtn.addEventListener("click", () => fetchBriefing(ticker, period, false));
    const refetchBtn = actions.querySelector("#s10qBriefRefetchBtn");
    if (refetchBtn) refetchBtn.addEventListener("click", () => fetchBriefing(ticker, period, true));

    const summaryText = (cached && cached.summary_text) || cur.summary_text || "";
    const qoqText = (cached && cached.qoq_text) || cur.qoq_text || "";
    const aiBadge = formatAiBadge(cached, state.keyStatus);
    const topPill = document.getElementById("s10qTopEnginePill");
    if (topPill) {
      topPill.className = `s10q-pill ${aiBadge.cls}`;
      topPill.textContent = `AI: ${aiBadge.text}`;
    }

    let middleHtml = "";
    if (state.briefingLoading) {
      middleHtml = `<div class="s10q-skel" style="height:68px;"></div>`;
    } else if (cached) {
      const reasons = Array.isArray(cached.reasons) ? cached.reasons : [];
      if (reasons.length) {
        middleHtml = `<ul class="s10q-brief-reasons">${reasons.map((r) => {
          const isUp = r.direction !== "down";
          const href = safeUrl(r.url);
          return `
            <li class="s10q-reason-item">
              <div class="s10q-reason-head">
                <span class="s10q-arrow ${isUp ? "up" : "down"}">${isUp ? "▲" : "▼"}</span>
                <span>${escHtml(r.headline || "")}</span>
              </div>
              ${r.detail ? `<div class="s10q-reason-detail">${escHtml(r.detail)}</div>` : ""}
              <div class="s10q-reason-src">
                <span>${escHtml(r.media || "언론사")}</span>
                <span>${escHtml(r.date || "")}</span>
                ${href ? `<a href="${escHtml(href)}" target="_blank" rel="noopener noreferrer">원문 보기 ↗</a>` : ""}
              </div>
            </li>`;
        }).join("")}</ul>`;
      } else {
        middleHtml = `<div class="s10q-brief-notice">${escHtml(cached.notice || "확인된 관련 기사를 못 찾았습니다.")}</div>`;
      }
      if (cached.next_watch) {
        middleHtml += `<div class="s10q-brief-watch"><strong>다음에 볼 것:</strong> ${escHtml(cached.next_watch)}</div>`;
      }
    } else if (!isLatest) {
      middleHtml = `<div class="s10q-brief-notice">지난 분기 원인 분석은 우측 상단 <strong>[브리핑 찾기]</strong> 버튼을 누르면 영문·한글 기사 및 공식 보도자료를 검색해 채웁니다.</div>`;
    } else {
      middleHtml = `<div class="s10q-brief-notice">브리핑을 준비 중입니다.</div>`;
    }

    body.innerHTML = `
      ${summaryText ? `<p class="s10q-brief-summary">${escHtml(summaryText)}</p>` : ""}
      ${middleHtml}
      ${qoqText ? `<p class="s10q-brief-qoq">${escHtml(qoqText)}</p>` : ""}
      <div class="s10q-brief-foot">
        <span>숫자 문장: SEC GAAP 계산 · 원인: 검증 기사</span>
        <span class="s10q-pill ${aiBadge.cls}">${escHtml(aiBadge.text)}</span>
      </div>
    `;
  }

  window.initSec10QIfNeeded = async function () {
    const root = ensureShell();
    if (!root) return;
    if (!state.initialized) {
      state.initialized = true;
      renderRail();
      await loadWatchlist();
      if (state.selectedTicker) await loadCompany(state.selectedTicker, false);
      else renderMain();
    } else {
      if (state.apiNotice && !state.companyPayload) {
        await loadWatchlist();
        if (state.selectedTicker) await loadCompany(state.selectedTicker, false);
      }
      setTimeout(() => {
        if (state.trendChart) state.trendChart.resize();
        if (state.waterfallChart) state.waterfallChart.resize();
      }, 30);
    }
  };
})();
