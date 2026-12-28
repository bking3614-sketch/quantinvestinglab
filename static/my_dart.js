/* ==========================================================================
   [My dart] 프론트엔드 컨트롤러 (static/my_dart.js)
   - 기존 웹앱 [환경설정] OpenDART / Gemini API 키를 안전하게 헤더로만 전달
   - API 키 값은 DOM / 콘솔 / URL 쿼리에 절대 노출하지 않음
   - 네이티브 alert() / confirm() 0건 (인라인 토스트 & 상태 카드 사용)
   - 서버 404/오류/키 미설정 시에도 기본 5개 기업 목록 & 명확한 안내 카드 항상 표시
   - Dark / Light 테마 자동 연동 (Chart.js 축/그리드/툴팁 색상 포함)
   ========================================================================== */
(function () {
  "use strict";

  const FALLBACK_COMPANIES = [
    { name: "LG전자", stock_code: "066570", corp_code: "00401731" },
    { name: "삼성전자", stock_code: "005930", corp_code: "00126380" },
    { name: "한화오션", stock_code: "042660", corp_code: "00113410" },
    { name: "HD현대중공업", stock_code: "329180", corp_code: "01390344" },
    { name: "NAVER", stock_code: "035420", corp_code: "00266961" },
  ];

  const METRIC_DEFS = [
    { key: "revenue", label: "매출" },
    { key: "cogs", label: "매출원가" },
    { key: "sga", label: "판관비" },
    { key: "op_expense", label: "영업비용" },
    { key: "operating_profit", label: "영업이익" },
    { key: "pretax_income", label: "세전이익" },
    { key: "net_income", label: "순이익" },
  ];

  const COMPANY_CACHE_PREFIX = "mdart_co_swr_v1_";
  const COMPANY_CACHE_FRESH_MS = 5 * 60 * 1000;     // 5분 내 즉시 표시 & 재요청 생략
  const COMPANY_CACHE_MAX_AGE_MS = 24 * 60 * 60 * 1000; // 24시간 내 SWR 즉시 렌더 후 백그라운드 갱신

  const state = {
    initialized: false,
    companies: FALLBACK_COMPANIES.map((c) => Object.assign({}, c)),
    companyCache: {},
    apiOfflineNotice: "",
    selectedCode: FALLBACK_COMPANIES[0].stock_code,
    companyPayload: null,
    selectedPeriod: "",
    selectedYear: null,
    selectedMetrics: ["operating_profit"],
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

  /* ── 테마 토큰 조회 (Dark/Light 자동 대응) ───────────────────── */
  function readThemePalette() {
    const root = document.getElementById("myDartView") || document.documentElement;
    const cs = getComputedStyle(root);
    const get = (v, fb) => String(cs.getPropertyValue(v) || "").trim() || fb;
    const isLight =
      document.body.classList.contains("light-mode") ||
      document.documentElement.getAttribute("data-theme") === "light" ||
      document.body.getAttribute("data-theme") === "light";
    return {
      isLight,
      ink: get("--md-ink", isLight ? "#0f172a" : "#f8fafc"),
      tick: get("--md-tick", isLight ? "#475569" : "#94a3b8"),
      grid: get("--md-grid-line", isLight ? "rgba(100,116,139,0.16)" : "rgba(148,163,184,0.12)"),
      lineColors: [
        get("--md-line-primary", isLight ? "#0f172a" : "#38bdf8"),
        get("--md-line-2", isLight ? "#2563eb" : "#a78bfa"),
        get("--md-line-3", isLight ? "#059669" : "#34d399"),
      ],
      stock: get("--md-stock", isLight ? "#b45309" : "#fbbf24"),
      up: get("--md-up", isLight ? "#dc2626" : "#f87171"),
      down: get("--md-down", isLight ? "#2563eb" : "#60a5fa"),
      wfBase: get("--md-wf-base", "#64748b"),
      wfCurr: get("--md-wf-curr", isLight ? "#0f172a" : "#38bdf8"),
      labelBg: isLight ? "rgba(255,255,255,0.92)" : "rgba(15,23,42,0.92)",
      tooltipBg: isLight ? "#0f172a" : "#0b1220",
      tooltipFg: "#f8fafc",
      dashed: isLight ? "rgba(71,85,105,0.45)" : "rgba(148,163,184,0.35)",
    };
  }

  /* ── 보안 안전 키 조회 (평문 로그/DOM 노출 금지) ─────────────── */
  function readOpenDartKey() {
    try {
      if (window.QuantAiChat && typeof window.QuantAiChat.getOpenDartKey === "function") {
        return String(window.QuantAiChat.getOpenDartKey() || "").trim();
      }
      const keys = ["cg_opendart_api_key", "opendart_api_key", "mq_opendart_api_key"];
      for (const k of keys) {
        const v = String(localStorage.getItem(k) || "").trim();
        if (v) return v;
      }
    } catch (_) {}
    return "";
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
    const dartKey = readOpenDartKey();
    const geminiKey = readGeminiKey();
    if (dartKey) headers["X-OpenDART-Key"] = dartKey;
    if (geminiKey) headers["X-Gemini-Key"] = geminiKey;
    return headers;
  }

  function openAppSettingsForDart() {
    if (window.QuantAiChat && typeof window.QuantAiChat.openSettingsModal === "function") {
      window.QuantAiChat.openSettingsModal();
      setTimeout(() => {
        const modal = document.getElementById("aiSettingsModal");
        if (!modal) return;
        const dartTab = Array.from(modal.querySelectorAll("button, [role='tab']")).find((el) =>
          /opendart|dart/i.test(String(el.textContent || "") + " " + String(el.getAttribute("data-tab") || ""))
        );
        if (dartTab) dartTab.click();
      }, 40);
    } else {
      showToast("상단 [환경설정]에서 OpenDART API 키를 입력해 주세요.", "warn");
    }
  }

  /* ── 안전 JSON Fetch 래퍼 (AbortController 25초 타임아웃 + HTML 504/500 방어) ── */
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
          data: {
            status: "error",
            error_code: "TIMEOUT",
            message: `응답 시간이 초과되었습니다 (${Math.round(ms / 1000)}초). 잠시 후 [다시 시도]를 눌러 주세요.`,
          },
        };
      }
      return {
        ok: false,
        httpStatus: 0,
        data: {
          status: "error",
          error_code: "NETWORK_ERROR",
          message: "서버에 연결하지 못했습니다. 네트워크 또는 서버 실행 상태를 확인해 주세요.",
        },
      };
    } finally {
      if (timer) clearTimeout(timer);
    }

    const ct = String(resp.headers.get("content-type") || "").toLowerCase();
    let rawText = "";
    try {
      rawText = await resp.text();
    } catch (_) {
      rawText = "";
    }
    let parsed = null;
    if (ct.includes("application/json") || rawText.trim().startsWith("{") || rawText.trim().startsWith("[")) {
      try {
        parsed = JSON.parse(rawText);
      } catch (_) {
        parsed = null;
      }
    }

    if (!parsed) {
      let friendly = `서버가 올바른 JSON 응답을 반환하지 않았습니다 (HTTP ${resp.status}).`;
      if (resp.status === 504) {
        friendly = "서버 응답 시간이 초과되었습니다 (HTTP 504). 잠시 후 [다시 시도]를 눌러 주세요.";
      } else if (resp.status === 404) {
        friendly = `백엔드 API(${url})를 찾을 수 없습니다 (HTTP 404). app.py 서버를 재시작하면 정상 연결됩니다.`;
      } else if (resp.status === 401 || resp.status === 403) {
        friendly = `인증이 필요하거나 접근이 거부되었습니다 (HTTP ${resp.status}).`;
      } else if (resp.status >= 500) {
        friendly = `서버 내부 오류가 발생했습니다 (HTTP ${resp.status}). 잠시 후 다시 시도해 주세요.`;
      }
      return {
        ok: false,
        httpStatus: resp.status,
        data: {
          status: "error",
          error_code: resp.status === 404 ? "API_NOT_FOUND" : `HTTP_${resp.status}`,
          message: friendly,
        },
      };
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

  function formatStockAxisTick(v) {
    const n = Number(v);
    if (!Number.isFinite(n)) return "";
    if (Math.abs(n) >= 10000) {
      const man = n / 10000;
      const str = Number.isInteger(Math.round(man * 10) / 10) && Math.abs(man - Math.round(man)) < 0.05
        ? String(Math.round(man))
        : man.toFixed(1);
      return `${str}만`;
    }
    return Math.round(n).toLocaleString("ko-KR");
  }

  /* ── 인라인 토스트 알림 (네이티브 alert() 완전 대체) ─────────── */
  function showToast(message, type) {
    const el = document.getElementById("mdartToast");
    if (!el) return;
    const t = type || "info";
    const icon = t === "error" ? "fa-circle-exclamation" : (t === "success" ? "fa-circle-check" : "fa-circle-info");
    el.className = `mdart-toast show ${t}`;
    el.innerHTML = `<i class="fa-solid ${icon}"></i><span>${escHtml(message)}</span>`;
    if (state.toastTimer) clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(() => {
      el.classList.remove("show");
    }, 4200);
  }

  function setAddFeedback(message, type) {
    const fb = document.getElementById("mdartAddFeedback");
    if (!fb) return;
    if (!message) {
      fb.className = "mdart-add-feedback";
      fb.textContent = "";
      return;
    }
    fb.className = `mdart-add-feedback show ${type || "error"}`;
    fb.textContent = message;
  }

  /* ── 포맷 유틸리티 ───────────────────────────────────────────── */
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
    if (/^https?:\/\//i.test(s)) return s;
    return "";
  }

  function fmtMoney(val, opts) {
    const o = opts || {};
    if (val === null || val === undefined || Number.isNaN(Number(val))) return "-";
    const n = Number(val);
    const sign = n < 0 ? "-" : (o.showPlus && n > 0 ? "+" : "");
    const abs = Math.abs(n);
    if (abs >= 1e12) return `${sign}${(abs / 1e12).toFixed(1)}조`;
    if (abs >= 1e8) return `${sign}${Math.round(abs / 1e8).toLocaleString("ko-KR")}억`;
    if (abs >= 1e4) return `${sign}${Math.round(abs / 1e4).toLocaleString("ko-KR")}만`;
    if (abs === 0) return "0";
    return `${sign}${Math.round(abs).toLocaleString("ko-KR")}원`;
  }

  function fmtWon(val) {
    if (val === null || val === undefined || Number.isNaN(Number(val))) return "-";
    return `${Math.round(Number(val)).toLocaleString("ko-KR")}원`;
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

  function formatPeriodLabel(period) {
    const m = /^(\d{4})Q([1-4])$/.exec(String(period || ""));
    if (!m) return period || "-";
    return `${m[1].slice(2)}Q${m[2]}`;
  }

  function getQuarterRange(year, q) {
    const startMonth = (q - 1) * 3;
    return {
      startMs: Date.UTC(year, startMonth, 1),
      endMs: Date.UTC(year, startMonth + 3, 0),
    };
  }

  function getQuarterList() {
    return (state.companyPayload && Array.isArray(state.companyPayload.quarters))
      ? state.companyPayload.quarters
      : [];
  }

  function getSelectedQuarter() {
    const qs = getQuarterList();
    return qs.find((q) => q.period === state.selectedPeriod) || qs[qs.length - 1] || null;
  }

  function getLatestPeriod() {
    const qs = getQuarterList();
    return qs.length ? qs[qs.length - 1].period : "";
  }

  /* ── 초기 DOM 뼈대 생성 ──────────────────────────────────────── */
  function ensureShell() {
    const root = document.getElementById("myDartView");
    if (!root) return null;
    if (root.querySelector(".mdart-shell")) return root;

    root.innerHTML = `
      <div class="mdart-shell">
        <aside class="mdart-rail" aria-label="관심 기업 목록">
          <div class="mdart-rail-head">
            <div class="mdart-rail-title-wrap">
              <i class="fa-solid fa-file-invoice-dollar mdart-rail-icon"></i>
              <h2 class="mdart-rail-title">My Open Dart</h2>
            </div>
            <span class="mdart-rail-count" id="mdartRailCount">${state.companies.length}곳</span>
          </div>
          <div class="mdart-rail-list" id="mdartRailList"></div>
          <div class="mdart-rail-foot">
            <button type="button" class="mdart-add-toggle" id="mdartAddToggleBtn">
              <i class="fa-solid fa-plus"></i><span>관심 기업 추가</span>
            </button>
            <form class="mdart-add-form" id="mdartAddForm">
              <input type="text" class="mdart-add-input" id="mdartAddInput" placeholder="회사명 또는 6자리 코드" autocomplete="off">
              <div class="mdart-add-actions">
                <button type="submit" class="mdart-add-submit" id="mdartAddSubmitBtn">추가</button>
                <button type="button" class="mdart-add-cancel" id="mdartAddCancelBtn">취소</button>
              </div>
              <div class="mdart-add-feedback" id="mdartAddFeedback" role="alert"></div>
            </form>
            <div class="mdart-rail-note">OpenDART 연결 기준(CFS) · 12Q</div>
          </div>
        </aside>

        <section class="mdart-main" id="mdartMain"></section>

        <div class="mdart-toast" id="mdartToast" role="status" aria-live="polite"></div>

        <div class="mdart-drawer-backdrop" id="mdartDrawerBackdrop"></div>
        <aside class="mdart-drawer" id="mdartDrawer" aria-hidden="true" aria-label="계산 과정 상세">
          <div class="mdart-drawer-head">
            <h4><i class="fa-solid fa-calculator" style="margin-right:6px;color:var(--md-brand);"></i>계산 과정 — 영업이익 증감 분해</h4>
            <button type="button" class="mdart-drawer-close" id="mdartDrawerCloseBtn" aria-label="닫기">×</button>
          </div>
          <div class="mdart-drawer-body" id="mdartDrawerBody"></div>
        </aside>
      </div>
    `;

    root.querySelector("#mdartAddToggleBtn").addEventListener("click", () => {
      const form = root.querySelector("#mdartAddForm");
      form.classList.toggle("open");
      setAddFeedback("");
      if (form.classList.contains("open")) {
        root.querySelector("#mdartAddInput").focus();
      }
    });
    root.querySelector("#mdartAddCancelBtn").addEventListener("click", () => {
      root.querySelector("#mdartAddForm").classList.remove("open");
      setAddFeedback("");
    });
    root.querySelector("#mdartAddForm").addEventListener("submit", handleAddCompany);

    root.querySelector("#mdartDrawerCloseBtn").addEventListener("click", closeDrawer);
    root.querySelector("#mdartDrawerBackdrop").addEventListener("click", closeDrawer);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeDrawer();
    });

    // 다크/라이트 테마 전환 감지 -> Chart.js 자동 재색칠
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

  /* ── 관심 기업 목록 API & 렌더링 (항상 기본 5곳 보장) ───────── */
  async function loadWatchlist() {
    const res = await apiRequestJson("/api/my_dart/companies", {
      method: "GET",
      headers: buildAuthHeaders(),
    });
    if (res.ok && res.data && res.data.status === "success" && Array.isArray(res.data.companies) && res.data.companies.length > 0) {
      state.companies = res.data.companies;
      state.keyStatus = res.data.key_status || {};
      state.apiOfflineNotice = "";
    } else {
      // 서버 404/오류여도 기본 5곳 목록을 즉시 표시하고 상단 인라인 안내 배너 노출
      if (!state.companies.length) {
        state.companies = FALLBACK_COMPANIES.map((c) => Object.assign({}, c));
      }
      state.apiOfflineNotice = (res.data && res.data.message) || `관심 기업 목록 조회 실패 (HTTP ${res.httpStatus})`;
    }

    if (!state.selectedCode && state.companies.length) {
      state.selectedCode = state.companies[0].stock_code;
    }
    renderRail();
  }

  function renderRail() {
    const listEl = document.getElementById("mdartRailList");
    const countEl = document.getElementById("mdartRailCount");
    if (!listEl) return;
    if (countEl) countEl.textContent = `${state.companies.length}곳`;

    listEl.innerHTML = state.companies.map((c) => {
      const active = c.stock_code === state.selectedCode ? "active" : "";
      return `
        <button type="button" class="mdart-company-item ${active}" data-code="${escHtml(c.stock_code)}">
          <span class="mdart-company-meta">
            <span class="mdart-company-name">${escHtml(c.name)}</span>
            <span class="mdart-company-code">${escHtml(c.stock_code)}</span>
          </span>
          <span class="mdart-rail-remove" data-remove="${escHtml(c.stock_code)}" title="삭제">×</span>
        </button>
      `;
    }).join("");

    listEl.querySelectorAll(".mdart-company-item").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const rm = e.target.closest("[data-remove]");
        if (rm) {
          e.stopPropagation();
          handleRemoveCompany(rm.getAttribute("data-remove"));
          return;
        }
        const code = btn.getAttribute("data-code");
        if (code && code !== state.selectedCode) {
          state.selectedCode = code;
          state.selectedPeriod = "";
          state.selectedYear = null;
          renderRail();
          loadCompany(code, false);
        }
      });
    });
  }

  async function handleAddCompany(e) {
    e.preventDefault();
    const input = document.getElementById("mdartAddInput");
    const submitBtn = document.getElementById("mdartAddSubmitBtn");
    const query = ((input && input.value) || "").trim();
    if (!query) {
      setAddFeedback("회사명 또는 6자리 종목코드를 입력해 주세요.", "error");
      return;
    }

    if (submitBtn) submitBtn.disabled = true;
    setAddFeedback("");
    const res = await apiRequestJson("/api/my_dart/companies", {
      method: "POST",
      headers: buildAuthHeaders(),
      body: JSON.stringify({ query }),
    });
    if (submitBtn) submitBtn.disabled = false;

    if (res.ok && res.data && res.data.status === "success") {
      state.companies = res.data.companies || state.companies;
      state.apiOfflineNotice = "";
      if (input) input.value = "";
      const msg = res.data.message || (res.data.already_exists ? "이미 등록된 기업입니다." : "관심 기업을 추가했습니다.");
      setAddFeedback(msg, "success");
      showToast(msg, res.data.already_exists ? "warn" : "success");
      if (res.data.added && res.data.added.stock_code) {
        state.selectedCode = res.data.added.stock_code;
        state.selectedPeriod = "";
        state.selectedYear = null;
        renderRail();
        loadCompany(state.selectedCode, false);
      } else {
        renderRail();
      }
      setTimeout(() => {
        const form = document.getElementById("mdartAddForm");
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

  async function handleRemoveCompany(code) {
    if (!code || state.companies.length <= 1) {
      showToast("최소 1개 이상의 관심 기업이 필요합니다.", "warn");
      return;
    }
    const res = await apiRequestJson("/api/my_dart/companies", {
      method: "DELETE",
      headers: buildAuthHeaders(),
      body: JSON.stringify({ stock_code: code }),
    });
    if (res.ok && res.data && res.data.status === "success") {
      state.companies = res.data.companies || state.companies;
      showToast(res.data.message || "관심 기업을 제거했습니다.", "success");
      if (state.selectedCode === code && state.companies.length) {
        state.selectedCode = state.companies[0].stock_code;
        state.selectedPeriod = "";
        state.selectedYear = null;
        loadCompany(state.selectedCode, false);
      }
      renderRail();
    } else {
      const msg = (res.data && res.data.message) || `삭제 실패 (HTTP ${res.httpStatus})`;
      showToast(msg, "error");
    }
  }

  /* ── 브라우저 메모리 + localStorage SWR 캐시 ────────────────── */
  function readCompanySwrCache(code) {
    const mem = state.companyCache[code];
    if (mem && mem.payload && Date.now() - mem.ts < COMPANY_CACHE_MAX_AGE_MS) {
      return mem;
    }
    try {
      const raw = localStorage.getItem(COMPANY_CACHE_PREFIX + code);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.payload && parsed.payload.status === "success" && Date.now() - Number(parsed.ts || 0) < COMPANY_CACHE_MAX_AGE_MS) {
          state.companyCache[code] = parsed;
          return parsed;
        }
      }
    } catch (_) {}
    return null;
  }

  function writeCompanySwrCache(code, payload) {
    if (!code || !payload || payload.status !== "success" || !Array.isArray(payload.quarters) || !payload.quarters.length) {
      return;
    }
    // API 키·민감정보가 없음을 보장하는 순수 공시 데이터만 저장
    const entry = { ts: Date.now(), payload };
    state.companyCache[code] = entry;
    try {
      localStorage.setItem(COMPANY_CACHE_PREFIX + code, JSON.stringify(entry));
    } catch (_) {}
  }

  function applyCompanyPayload(data) {
    state.companyPayload = data;
    state.keyStatus = data.key_status || state.keyStatus;
    state.apiOfflineNotice = "";
    const qs = data.quarters || [];
    if (qs.length) {
      const selectable = qs.slice(-8);
      const stillValid = selectable.some((q) => q.period === state.selectedPeriod);
      const chosen = stillValid ? state.selectedPeriod : selectable[selectable.length - 1].period;
      state.selectedPeriod = chosen;
      state.selectedYear = Number(chosen.slice(0, 4));
    } else {
      state.selectedPeriod = "";
      state.selectedYear = null;
    }
  }

  /* ── 기업 실적·주가 조회 (SWR 즉시 표시 + 백그라운드 재검증 + 스켈레톤 고착 방지) ── */
  async function loadCompany(code, forceRefresh) {
    const seq = ++state.loadSeq;
    const swrHit = !forceRefresh ? readCompanySwrCache(code) : null;

    if (swrHit) {
      state.errorMessage = "";
      state.errorCode = "";
      state.loading = false;
      applyCompanyPayload(swrHit.payload);
      renderMain();
      const qCached = getSelectedQuarter();
      if (qCached && qCached.period === getLatestPeriod()) {
        fetchBriefing(code, qCached.period, false);
      }
      // 5분 이내 신선 캐시면 네트워크 왕복 생략 (0.1초 미만 전환)
      if (Date.now() - swrHit.ts < COMPANY_CACHE_FRESH_MS) {
        return;
      }
    } else {
      state.loading = true;
      state.errorMessage = "";
      state.errorCode = "";
      renderMain();
    }

    try {
      const headers = buildAuthHeaders(forceRefresh ? { "Cache-Control": "no-cache" } : {});
      const dartKey = readOpenDartKey();
      const url = `/api/my_dart/company/${encodeURIComponent(code)}${forceRefresh ? "?force_refresh=1" : ""}`;
      // 브라우저 키가 없을 때는 순수 GET으로 호출해 Vercel Edge CDN 캐시(s-maxage) 직접 활용
      const res = dartKey
        ? await apiRequestJson(url, {
            method: "POST",
            headers,
            body: JSON.stringify({ force_refresh: Boolean(forceRefresh) }),
          }, 25000)
        : await apiRequestJson(url, { method: "GET", headers }, 25000);
      if (seq !== state.loadSeq) return;

      const data = res.data || {};
      if (!res.ok || data.status !== "success") {
        // 백그라운드 SWR 갱신 실패 시 기존 화면 유지
        if (swrHit) return;
        state.companyPayload = null;
        state.errorCode = data.code || data.error_code || `HTTP_${res.httpStatus}`;
        state.errorMessage = data.message || `실적 데이터를 불러오지 못했습니다 (HTTP ${res.httpStatus}).`;
        return;
      }

      const prevSig = swrHit && swrHit.payload ? swrHit.payload.filing_signature : "";
      const prevUpd = swrHit && swrHit.payload ? swrHit.payload.updated_at : "";
      writeCompanySwrCache(code, data);
      applyCompanyPayload(data);
      if (swrHit && prevSig === data.filing_signature && prevUpd === data.updated_at) {
        return; // 동일 데이터면 불필요한 재렌더링 생략
      }
    } catch (err) {
      if (seq !== state.loadSeq || swrHit) return;
      state.companyPayload = null;
      state.errorCode = "CLIENT_ERROR";
      state.errorMessage = `화면을 불러오는 중 오류가 발생했습니다 (${(err && err.message) || "알 수 없는 오류"}).`;
    } finally {
      if (seq === state.loadSeq && (!swrHit || state.loading || state.companyPayload)) {
        state.loading = false;
        renderMain();
        const qObj = getSelectedQuarter();
        if (state.companyPayload && qObj && qObj.period === getLatestPeriod()) {
          fetchBriefing(code, qObj.period, false);
        }
      }
    }
  }

  /* ── AI 실적 브리핑 비동기 조회 (in-flight 중복 차단 + 429 60초 쿨다운) ── */
  function getBriefingKey(code, period) {
    return `${code}_${period}`;
  }

  async function fetchBriefing(code, period, forceRefresh) {
    const bKey = getBriefingKey(code, period);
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
      const res = await apiRequestJson("/api/my_dart/briefing", {
        method: "POST",
        headers: buildAuthHeaders(),
        body: JSON.stringify({
          stock_code: code,
          period,
          force_refresh: Boolean(forceRefresh),
        }),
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
    if (state.trendChart) {
      state.trendChart.destroy();
      state.trendChart = null;
    }
    if (state.waterfallChart) {
      state.waterfallChart.destroy();
      state.waterfallChart = null;
    }
  }

  function renderOfflineBannerHtml() {
    if (!state.apiOfflineNotice) return "";
    return `
      <div class="mdart-banner error" role="alert">
        <div class="mdart-banner-left">
          <i class="fa-solid fa-triangle-exclamation"></i>
          <span>${escHtml(state.apiOfflineNotice)}</span>
        </div>
        <button type="button" class="mdart-btn-soft" id="mdartReconnectBtn">
          <i class="fa-solid fa-rotate"></i> 다시 연결
        </button>
      </div>
    `;
  }

  function bindReconnectBtn(main) {
    const btn = main.querySelector("#mdartReconnectBtn");
    if (btn) {
      btn.addEventListener("click", async () => {
        await loadWatchlist();
        if (state.selectedCode) loadCompany(state.selectedCode, false);
      });
    }
  }

  /* ── 메인 렌더링 (어떤 상태에서도 절대 빈 화면 방지) ────────── */
  function renderMain() {
    const main = document.getElementById("mdartMain");
    if (!main) return;
    destroyCharts();

    const curCompany = state.companies.find((c) => c.stock_code === state.selectedCode) || FALLBACK_COMPANIES[0];

    if (state.loading) {
      main.innerHTML = `
        ${renderOfflineBannerHtml()}
        <div class="mdart-skel" style="height:52px;"></div>
        <div class="mdart-kpi-row">
          <div class="mdart-skel" style="height:88px;"></div>
          <div class="mdart-skel" style="height:88px;"></div>
          <div class="mdart-skel" style="height:88px;"></div>
        </div>
        <div class="mdart-row-2">
          <div class="mdart-skel" style="min-height:240px;"></div>
          <div class="mdart-skel" style="min-height:240px;"></div>
        </div>
      `;
      bindReconnectBtn(main);
      return;
    }

    if (state.errorCode === "MISSING_DART_KEY") {
      main.innerHTML = `
        <div class="mdart-state-card">
          <div class="mdart-state-icon warn"><i class="fa-solid fa-key"></i></div>
          <h3>환경설정에서 OpenDART API 키를 먼저 입력해 주세요</h3>
          <p>
            <strong>${escHtml(curCompany.name)} (${escHtml(curCompany.stock_code)})</strong>의 최근 12개 분기 연결 실적,
            잠정실적 공시일, 손익계산서 및 영업이익 증감 분해를 조회하려면 OpenDART 인증키가 필요합니다.<br>
            입력한 키는 브라우저 로컬 저장소에만 보관되며 응답·화면에 절대 노출되지 않습니다.
          </p>
          <div class="mdart-state-actions">
            <button type="button" class="mdart-btn-primary" id="mdartOpenSettingsBtn">
              <i class="fa-solid fa-gear"></i> 환경설정 열기
            </button>
            <button type="button" class="mdart-btn-soft" id="mdartRetryBtn">
              <i class="fa-solid fa-rotate"></i> 키 입력 후 다시 시도
            </button>
          </div>
        </div>
      `;
      main.querySelector("#mdartOpenSettingsBtn").addEventListener("click", openAppSettingsForDart);
      main.querySelector("#mdartRetryBtn").addEventListener("click", () => loadCompany(state.selectedCode, false));
      return;
    }

    if (state.errorMessage || !state.companyPayload) {
      const isApi404 = state.errorCode === "API_NOT_FOUND";
      main.innerHTML = `
        <div class="mdart-state-card">
          <div class="mdart-state-icon error"><i class="fa-solid fa-circle-exclamation"></i></div>
          <h3>${isApi404 ? "백엔드 My dart API가 아직 활성화되지 않았습니다" : "실적 데이터를 불러오지 못했습니다"}</h3>
          <p>${escHtml(state.errorMessage || "잠시 후 다시 시도해 주세요.")}</p>
          <div class="mdart-state-actions">
            <button type="button" class="mdart-btn-primary" id="mdartRetryBtn">
              <i class="fa-solid fa-rotate"></i> 다시 시도
            </button>
            <button type="button" class="mdart-btn-soft" id="mdartOpenSettingsBtn">
              <i class="fa-solid fa-key"></i> 환경설정 확인
            </button>
          </div>
        </div>
      `;
      main.querySelector("#mdartRetryBtn").addEventListener("click", async () => {
        await loadWatchlist();
        if (state.selectedCode) loadCompany(state.selectedCode, true);
      });
      main.querySelector("#mdartOpenSettingsBtn").addEventListener("click", openAppSettingsForDart);
      return;
    }

    const payload = state.companyPayload;
    const qs = getQuarterList();
    const cur = getSelectedQuarter();
    if (!cur) {
      main.innerHTML = `
        <div class="mdart-state-card">
          <div class="mdart-state-icon"><i class="fa-regular fa-folder-open"></i></div>
          <h3>표시할 분기 실적이 없습니다</h3>
          <p>${escHtml(payload.company.name)}의 최근 정기보고서 데이터를 찾지 못했습니다.</p>
          <button type="button" class="mdart-btn-primary" id="mdartRetryBtn">다시 조회</button>
        </div>
      `;
      main.querySelector("#mdartRetryBtn").addEventListener("click", () => loadCompany(state.selectedCode, true));
      return;
    }

    const selectablePeriods = new Set(qs.slice(-8).map((q) => q.period));
    const years = Array.from(new Set(qs.slice(-8).map((q) => q.year))).sort((a, b) => b - a);
    const activeYear = state.selectedYear || cur.year;
    const fsLabel = payload.fs_type === "OFS" ? "별도 OFS" : "연결 CFS";
    const fsPillCls = payload.fs_type === "OFS" ? "warn" : "ok";
    const cachedBrief = state.briefingCache[getBriefingKey(state.selectedCode, cur.period)];
    const aiBadge = formatAiBadge(cachedBrief, state.keyStatus);

    const qButtonsHtml = [1, 2, 3, 4].map((qn) => {
      const pk = `${activeYear}Q${qn}`;
      const enabled = selectablePeriods.has(pk);
      const isActive = cur.period === pk;
      return `<button type="button" class="mdart-q-btn ${isActive ? "active" : ""}" data-period="${pk}" ${enabled ? "" : "disabled"}>Q${qn}</button>`;
    }).join("");

    const yoy = cur.yoy || {};
    const yoyPrev = cur.yoy_prev_snapshot || null;
    const margins = cur.margins || {};

    const revDelta = fmtDeltaObj(yoy.revenue);
    const opDelta = fmtDeltaObj(yoy.operating_profit);
    const netDelta = fmtDeltaObj(yoy.net_income);

    const kpiCard = (title, val, deltaObj, subLeft, subRight) => `
      <div class="mdart-card mdart-kpi-card ${deltaObj.cls ? "is-" + deltaObj.cls : ""}">
        <div class="mdart-kpi-head">
          <span class="mdart-kpi-title">${escHtml(title)}</span>
          <span class="mdart-kpi-badge ${deltaObj.cls}">${escHtml(deltaObj.text)}</span>
        </div>
        <div class="mdart-kpi-value">${escHtml(fmtMoney(val))}</div>
        <div class="mdart-kpi-sub">
          <span>${escHtml(subLeft)}</span>
          <span>${escHtml(subRight)}</span>
        </div>
      </div>
    `;

    const pal = readThemePalette();
    const selectedHeaderHtml = state.selectedMetrics.map((mk, idx) => {
      const def = METRIC_DEFS.find((d) => d.key === mk);
      return `<span class="mdart-selected-metric"><span class="mdart-swatch" style="background:${pal.lineColors[idx] || pal.lineColors[0]}"></span>${escHtml(def ? def.label : mk)} <strong>${escHtml(fmtMoney(cur[mk]))}</strong></span>`;
    }).join("") + (state.showStock ? `<span class="mdart-selected-metric"><span class="mdart-swatch" style="background:${pal.stock}"></span>주가</span>` : "");

    const availableMetrics = getAvailableMetricDefs(qs);
    const chipHtml = `
      <div class="mdart-chip-row">
        <span class="mdart-picker-hint">지표 (${state.selectedMetrics.length}/3)</span>
        ${availableMetrics.map((m) => {
          const active = state.selectedMetrics.includes(m.key);
          return `<button type="button" class="mdart-metric-chip ${active ? "active" : ""}" data-metric="${m.key}">${escHtml(m.label)}</button>`;
        }).join("")}
        <button type="button" class="mdart-metric-chip stock-toggle ${state.showStock ? "active" : ""}" id="mdartStockToggleBtn">주가 ${state.showStock ? "ON" : "OFF"}</button>
      </div>
    `;

    main.innerHTML = `
      ${renderOfflineBannerHtml()}
      <div class="mdart-topbar">
        <div class="mdart-header-identity">
          <h3 class="mdart-header-name">${escHtml(payload.company.name)}</h3>
          <span class="mdart-header-code">${escHtml(payload.company.stock_code)}</span>
          <div class="mdart-header-dates">
            <span>기준 ${escHtml(cur.period)}</span>
            <span>· 잠정 ${escHtml(cur.provisional_date || "-")}</span>
          </div>
        </div>
        <div class="mdart-period-controls">
          <select class="mdart-year-select" id="mdartYearSelect" aria-label="연도 선택">
            ${years.map((y) => `<option value="${y}" ${y === activeYear ? "selected" : ""}>${y}년</option>`).join("")}
          </select>
          <div class="mdart-q-group">${qButtonsHtml}</div>
        </div>
        <div class="mdart-topbar-right">
          <span class="mdart-pill ${fsPillCls}" title="${escHtml(payload.fs_notice || "")}">${fsLabel}</span>
          <span class="mdart-pill ${aiBadge.cls}" id="mdartTopEnginePill">AI: ${escHtml(aiBadge.text)}</span>
          <button type="button" class="mdart-btn-soft" id="mdartRefreshBtn">
            <i class="fa-solid fa-arrows-rotate"></i> 갱신
          </button>
        </div>
      </div>

      <div class="mdart-kpi-row">
        ${kpiCard("매출", cur.revenue, revDelta, `전년 동기 ${yoyPrev ? fmtMoney(yoyPrev.revenue) : "-"}`, yoyPrev ? yoyPrev.period : "YoY")}
        ${kpiCard("영업이익", cur.operating_profit, opDelta, `영업이익률 ${margins.op_margin != null ? margins.op_margin.toFixed(1) + "%" : "-"}`, `전년 ${yoyPrev ? fmtMoney(yoyPrev.operating_profit) : "-"}`)}
        ${kpiCard("순이익", cur.net_income, netDelta, `순이익률 ${margins.net_margin != null ? margins.net_margin.toFixed(1) + "%" : "-"}`, `전년 ${yoyPrev ? fmtMoney(yoyPrev.net_income) : "-"}`)}
      </div>

      <div class="mdart-row-2">
        <div class="mdart-card">
          <div class="mdart-card-head">
            <h3 class="mdart-card-title"><i class="fa-solid fa-chart-line"></i> 지표별 분기 트렌드 (12Q)</h3>
            <div class="mdart-card-head-right" id="mdartTrendHeaderValues">${selectedHeaderHtml}</div>
          </div>
          <div class="mdart-trend-body">
            ${chipHtml}
            <div class="mdart-chart-wrap"><canvas id="mdartTrendCanvas"></canvas></div>
          </div>
          <div class="mdart-chart-foot">
            <span>세로 점선: 잠정실적 최초 공시일 · 라벨: 당기 / 전년 동기</span>
            <span>좌축 실적 · 우축 주가</span>
          </div>
        </div>

        <div class="mdart-card">
          <div class="mdart-card-head">
            <h3 class="mdart-card-title"><i class="fa-solid fa-wand-magic-sparkles"></i> 실적 브리핑</h3>
            <div class="mdart-card-head-right" id="mdartBriefHeadActions"></div>
          </div>
          <div class="mdart-brief-body" id="mdartBriefBody"></div>
        </div>
      </div>

      <div class="mdart-row-2">
        <div class="mdart-card">
          <div class="mdart-card-head">
            <h3 class="mdart-card-title"><i class="fa-solid fa-table-list"></i> 손익계산서 (${escHtml(cur.period)} 단독)</h3>
            <div class="mdart-card-head-right">단위: 억·조 (매출 비중 %)</div>
          </div>
          <div class="mdart-table-wrap">${buildIncomeStatementHtml(cur)}</div>
          ${cur.reconciliation_note ? `<div class="mdart-recon-note">${escHtml(cur.reconciliation_note)}</div>` : ""}
        </div>

        <div class="mdart-card">
          <div class="mdart-card-head">
            <h3 class="mdart-card-title"><i class="fa-solid fa-chart-column"></i> 더 팔았나 비용을 아꼈나</h3>
            <div class="mdart-card-head-right">
              <button type="button" class="mdart-btn-soft" id="mdartCalcDrawerBtn">
                <i class="fa-solid fa-calculator"></i> 계산 과정
              </button>
            </div>
          </div>
          <div class="mdart-wf-wrap"><canvas id="mdartWaterfallCanvas"></canvas></div>
          <div class="mdart-wf-foot" id="mdartWfFoot"></div>
        </div>
      </div>
    `;

    bindReconnectBtn(main);
    bindMainControls(selectablePeriods);
    renderTrendChart();
    renderWaterfallChart();
    renderBriefingSection();
  }

  function getAvailableMetricDefs(qs) {
    const hasOpex = qs.some((q) => q.op_expense !== null && q.op_expense !== undefined);
    const hasSplit = qs.some((q) => q.cogs !== null && q.cogs !== undefined && q.sga !== null && q.sga !== undefined);
    return METRIC_DEFS.filter((m) => {
      if (m.key === "op_expense" && !hasOpex && hasSplit) return false;
      if ((m.key === "cogs" || m.key === "sga") && !hasSplit && hasOpex) return false;
      return true;
    });
  }

  function bindMainControls(selectablePeriods) {
    const main = document.getElementById("mdartMain");
    if (!main) return;

    const yearSel = main.querySelector("#mdartYearSelect");
    if (yearSel) {
      yearSel.addEventListener("change", () => {
        const yr = Number(yearSel.value);
        state.selectedYear = yr;
        const availableForYear = [4, 3, 2, 1].map((q) => `${yr}Q${q}`).filter((pk) => selectablePeriods.has(pk));
        if (availableForYear.length) state.selectedPeriod = availableForYear[0];
        renderMain();
      });
    }

    main.querySelectorAll(".mdart-q-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const pk = btn.getAttribute("data-period");
        if (!pk || pk === state.selectedPeriod) return;
        state.selectedPeriod = pk;
        state.selectedYear = Number(pk.slice(0, 4));
        renderMain();
        if (pk === getLatestPeriod()) fetchBriefing(state.selectedCode, pk, false);
      });
    });

    const refreshBtn = main.querySelector("#mdartRefreshBtn");
    if (refreshBtn) {
      refreshBtn.addEventListener("click", () => {
        if (state.selectedCode) loadCompany(state.selectedCode, true);
      });
    }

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

    const stockBtn = main.querySelector("#mdartStockToggleBtn");
    if (stockBtn) {
      stockBtn.addEventListener("click", () => {
        state.showStock = !state.showStock;
        stockBtn.classList.toggle("active", state.showStock);
        stockBtn.textContent = `주가 ${state.showStock ? "ON" : "OFF"}`;
        renderTrendHeaderAndPicker();
        renderTrendChart();
      });
    }

    const calcBtn = main.querySelector("#mdartCalcDrawerBtn");
    if (calcBtn) calcBtn.addEventListener("click", openDrawer);
  }

  function renderTrendHeaderAndPicker() {
    const cur = getSelectedQuarter();
    const pal = readThemePalette();
    const hdr = document.getElementById("mdartTrendHeaderValues");
    if (hdr && cur) {
      hdr.innerHTML = state.selectedMetrics.map((mk, idx) => {
        const def = METRIC_DEFS.find((d) => d.key === mk);
        return `<span class="mdart-selected-metric"><span class="mdart-swatch" style="background:${pal.lineColors[idx] || pal.lineColors[0]}"></span>${escHtml(def ? def.label : mk)} <strong>${escHtml(fmtMoney(cur[mk]))}</strong></span>`;
      }).join("") + (state.showStock ? `<span class="mdart-selected-metric"><span class="mdart-swatch" style="background:${pal.stock}"></span>주가</span>` : "");
    }
    const hint = document.querySelector("#myDartView .mdart-picker-hint");
    if (hint) hint.textContent = `지표 (${state.selectedMetrics.length}/3)`;
    document.querySelectorAll("#myDartView [data-metric]").forEach((btn) => {
      btn.classList.toggle("active", state.selectedMetrics.includes(btn.getAttribute("data-metric")));
    });
  }

  /* ── 손익계산서 표 HTML ──────────────────────────────────────── */
  function buildIncomeStatementHtml(cur) {
    const prev = cur.yoy_prev_snapshot || {};
    const yoy = cur.yoy || {};
    const rev1 = cur.revenue;
    const rev0 = prev.revenue;

    const useOpex = Boolean(cur.uses_opex_structure || (cur.cogs == null && cur.sga == null && cur.op_expense != null));
    const rows = useOpex
      ? [
          { key: "revenue", label: "매출(영업수익)", cls: "is-key", sign: 1 },
          { key: "op_expense", label: "− 영업비용", cls: "is-sub", sign: -1, fallbackFromRevOp: true },
          { key: "operating_profit", label: "= 영업이익", cls: "is-key", sign: 1 },
          { key: "pretax_income", label: "세전이익", cls: "is-sub", sign: 1 },
          { key: "net_income", label: "= 순이익", cls: "is-key", sign: 1 },
        ]
      : [
          { key: "revenue", label: "매출", cls: "is-key", sign: 1 },
          { key: "cogs", label: "− 매출원가", cls: "is-sub", sign: -1 },
          { key: "sga", label: "− 판관비", cls: "is-sub", sign: -1 },
          { key: "operating_profit", label: "= 영업이익", cls: "is-key", sign: 1 },
          { key: "pretax_income", label: "세전이익", cls: "is-sub", sign: 1 },
          { key: "net_income", label: "= 순이익", cls: "is-key", sign: 1 },
        ];

    const bodyRows = rows.map((r) => {
      let v1 = cur[r.key];
      let v0 = prev[r.key];
      let dObj = yoy[r.key];
      if (r.fallbackFromRevOp) {
        if (v1 == null && rev1 != null && cur.operating_profit != null) v1 = rev1 - cur.operating_profit;
        if (v0 == null && rev0 != null && prev.operating_profit != null) v0 = rev0 - prev.operating_profit;
        if (v1 != null && v0 != null) {
          dObj = {
            diff: v1 - v0,
            pct: v0 !== 0 ? ((v1 - v0) / Math.abs(v0)) * 100 : null,
            multiple: v0 > 0 && v1 > 0 && v1 / v0 > 3 ? v1 / v0 : null,
          };
        }
      }

      const sh1 = (v1 != null && rev1) ? `${((v1 / rev1) * 100).toFixed(1)}%` : "-";
      const sh0 = (v0 != null && rev0) ? `${((v0 / rev0) * 100).toFixed(1)}%` : "-";
      const diffVal = dObj && dObj.diff != null ? dObj.diff : null;
      const pctInfo = fmtDeltaObj(dObj);

      const isCost = r.sign < 0;
      let diffCls = "";
      if (diffVal != null && diffVal !== 0) {
        diffCls = isCost
          ? (diffVal < 0 ? "mdart-val-up" : "mdart-val-down")
          : (diffVal > 0 ? "mdart-val-up" : "mdart-val-down");
      }

      return `
        <tr class="${r.cls}">
          <td>${escHtml(r.label)}</td>
          <td class="${v1 == null ? "mdart-val-null" : ""}">${escHtml(fmtMoney(v1))}</td>
          <td class="mdart-val-null">${escHtml(sh1)}</td>
          <td class="${v0 == null ? "mdart-val-null" : ""}">${escHtml(fmtMoney(v0))}</td>
          <td class="mdart-val-null">${escHtml(sh0)}</td>
          <td class="${diffCls}">${escHtml(diffVal != null ? fmtMoney(diffVal, { showPlus: true }) : "-")}</td>
          <td class="${diffCls}">${escHtml(pctInfo.text)}</td>
        </tr>
      `;
    }).join("");

    return `
      <table class="mdart-is-table">
        <thead>
          <tr>
            <th>항목</th>
            <th>당기</th>
            <th>비중</th>
            <th>전년 동기</th>
            <th>비중</th>
            <th>증감</th>
            <th>증감률</th>
          </tr>
        </thead>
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

  /* ── 12분기 트렌드 차트 (Dark/Light 테마 자동 반영) ──────────── */
  function renderTrendChart() {
    const canvas = document.getElementById("mdartTrendCanvas");
    if (!canvas) return;
    if (typeof Chart === "undefined") {
      drawCanvasUnavailable(canvas, "Chart.js 로드 대기 중 (네트워크 확인)");
      return;
    }
    if (state.trendChart) {
      state.trendChart.destroy();
      state.trendChart = null;
    }

    const qs = getQuarterList();
    if (!qs.length) return;
    const pal = readThemePalette();
    const cur = getSelectedQuarter();
    const curIdx = qs.findIndex((q) => q.period === (cur && cur.period));
    const yoyIdx = cur ? qs.findIndex((q) => q.year === cur.year - 1 && q.quarter === cur.quarter) : -1;

    const labels = qs.map((q) => formatPeriodLabel(q.period));
    const weekly = (state.companyPayload && Array.isArray(state.companyPayload.weekly_prices))
      ? state.companyPayload.weekly_prices
      : [];

    const stockSeries = qs.map((q) => {
      if (!weekly.length) return null;
      const range = getQuarterRange(q.year, q.quarter);
      let best = null;
      let bestDist = Infinity;
      for (const wp of weekly) {
        const ms = Date.parse(wp.date + "T00:00:00Z");
        if (Number.isNaN(ms)) continue;
        if (ms <= range.endMs + 7 * 86400000 && ms >= range.startMs - 7 * 86400000) {
          const d = Math.abs(range.endMs - ms);
          if (d < bestDist) {
            bestDist = d;
            best = wp.close;
          }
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
        label: "주가",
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

    const mdartOverlayPlugin = {
      id: "mdartOverlayPlugin",
      afterDatasetsDraw(chart) {
        const { ctx, chartArea, scales } = chart;
        if (!chartArea || !scales.x) return;

        ctx.save();
        ctx.strokeStyle = pal.dashed;
        ctx.lineWidth = 1;
        ctx.setLineDash([3, 3]);
        qs.forEach((q, i) => {
          if (!q.provisional_date) return;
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
        const stockDsIdx = chart.data.datasets.findIndex((ds) => ds.yAxisID === "yStock");
        const stockMeta = stockDsIdx >= 0 ? chart.getDatasetMeta(stockDsIdx) : null;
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
          const text = fmtMoney(val);
          const tw = ctx.measureText(text).width + 10;
          let x = Math.min(Math.max(pt.x, chartArea.left + tw / 2 + 2), chartArea.right - tw / 2 - 2);
          let y = pt.y - 10;
          // 주가 선 포인트와 겹치면 라벨을 점 아래쪽으로 회피
          if (stockMeta && stockMeta.data && stockMeta.data[idx]) {
            const sy = stockMeta.data[idx].y;
            if (Math.abs((y - 6) - sy) < 14) {
              y = pt.y + 22;
            }
          }
          if (y - 13 < chartArea.top) y = pt.y + 22;
          y = Math.min(Math.max(y, chartArea.top + 14), chartArea.bottom - 2);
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
        layout: { padding: { top: 28, right: 8, bottom: 2, left: 4 } },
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
                const prov = q && q.provisional_date ? ` (잠정 ${q.provisional_date})` : "";
                return `${q ? q.period : items[0].label}${prov}`;
              },
              label(item) {
                if (item.dataset.yAxisID === "yStock") return ` 주가: ${fmtWon(item.raw)}`;
                return ` ${item.dataset.label}: ${fmtMoney(item.raw)}`;
              },
            },
          },
        },
        scales: {
          x: {
            grid: { display: false },
            ticks: { color: pal.tick, font: { size: 10 }, maxRotation: 0, autoSkip: true, maxTicksLimit: 12 },
          },
          yFin: {
            position: "left",
            grid: { color: pal.grid },
            ticks: { color: pal.tick, font: { size: 10 }, callback: (v) => fmtMoney(v), maxTicksLimit: 5 },
          },
          yStock: {
            position: "right",
            display: Boolean(state.showStock && stockSeries.some((v) => v != null)),
            grid: { display: false },
            ticks: {
              color: pal.stock,
              font: { size: 10 },
              callback: (v) => formatStockAxisTick(v),
              maxTicksLimit: 5,
            },
          },
        },
      },
      plugins: [mdartOverlayPlugin],
    });
  }

  /* ── 폭포 차트 (Dark/Light 테마 자동 반영) ───────────────────── */
  function renderWaterfallChart() {
    const canvas = document.getElementById("mdartWaterfallCanvas");
    const footEl = document.getElementById("mdartWfFoot");
    const cur = getSelectedQuarter();
    if (!canvas || !cur) return;

    const wf = cur.waterfall || {};
    if (typeof Chart === "undefined") {
      drawCanvasUnavailable(canvas, "Chart.js 로드 대기 중 (네트워크 확인)");
      if (footEl && wf.available) {
        footEl.innerHTML = `<span class="${wf.is_reconciled ? "mdart-wf-sum-ok" : "mdart-wf-sum-warn"}">막대 합계 ${escHtml(fmtMoney(wf.bars_sum, { showPlus: true }))} / 실제 증감 ${escHtml(fmtMoney(wf.actual_diff, { showPlus: true }))} ${wf.is_reconciled ? "(일치)" : "(차이 확인)"}</span>`;
      }
      return;
    }

    if (state.waterfallChart) {
      state.waterfallChart.destroy();
      state.waterfallChart = null;
    }

    if (!wf.available || !Array.isArray(wf.bars) || !wf.bars.length) {
      if (footEl) footEl.innerHTML = `<span class="mdart-val-null">${escHtml(wf.reason || "요인 분해 데이터 없음")}</span>`;
      const ctx = canvas.getContext("2d");
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      return;
    }

    const pal = readThemePalette();
    const labels = ["전년 영업이익", ...wf.bars.map((b) => b.label), "당기 영업이익"];
    const floatingData = [];
    const bgColors = [];
    const rawValues = [];

    let running = Number(wf.op_prev || 0);
    floatingData.push([0, running]);
    bgColors.push(pal.wfBase);
    rawValues.push(running);

    wf.bars.forEach((b) => {
      const v = Number(b.value || 0);
      const start = running;
      const end = running + v;
      floatingData.push([Math.min(start, end), Math.max(start, end)]);
      bgColors.push(v >= 0 ? pal.up : pal.down);
      rawValues.push(v);
      running = end;
    });

    const opCurr = Number(wf.op_curr || 0);
    floatingData.push([0, opCurr]);
    bgColors.push(pal.wfCurr);
    rawValues.push(opCurr);

    const wfLabelPlugin = {
      id: "wfLabelPlugin",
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
          const label = isBridge ? fmtMoney(val) : fmtMoney(val, { showPlus: true });
          const yTop = Math.min(bar.y, bar.base);
          const yPos = Math.max(yTop - 5, chartArea.top + 11);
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
        datasets: [{
          data: floatingData,
          backgroundColor: bgColors,
          borderRadius: 5,
          borderSkipped: false,
          barPercentage: 0.66,
          categoryPercentage: 0.82,
        }],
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
            borderColor: pal.grid,
            borderWidth: 1,
            cornerRadius: 8,
            callbacks: {
              label(item) {
                const i = item.dataIndex;
                const isBridge = i === 0 || i === labels.length - 1;
                return isBridge ? ` ${fmtMoney(rawValues[i])}` : ` 영향: ${fmtMoney(rawValues[i], { showPlus: true })}`;
              },
            },
          },
        },
        scales: {
          x: {
            grid: { display: false },
            ticks: { color: pal.tick, font: { size: 10, weight: "600" }, maxRotation: 0 },
          },
          y: {
            grid: { color: pal.grid },
            ticks: { color: pal.tick, font: { size: 10 }, callback: (v) => fmtMoney(v), maxTicksLimit: 5 },
          },
        },
      },
      plugins: [wfLabelPlugin],
    });

    if (footEl) {
      const ok = Boolean(wf.is_reconciled);
      footEl.innerHTML = `
        <span class="${ok ? "mdart-wf-sum-ok" : "mdart-wf-sum-warn"}">
          막대 합계 ${escHtml(fmtMoney(wf.bars_sum, { showPlus: true }))} / 실제 증감 ${escHtml(fmtMoney(wf.actual_diff, { showPlus: true }))} ${ok ? "(일치)" : "(차이 확인)"}
        </span>
        <span>${escHtml(wf.note || "")}</span>
      `;
    }
  }

  /* ── 계산 과정 슬라이드 드로어 ───────────────────────────────── */
  function openDrawer() {
    const drawer = document.getElementById("mdartDrawer");
    const backdrop = document.getElementById("mdartDrawerBackdrop");
    const body = document.getElementById("mdartDrawerBody");
    const cur = getSelectedQuarter();
    if (!drawer || !backdrop || !body || !cur) return;

    const wf = cur.waterfall || {};
    if (!wf.available || !Array.isArray(wf.bars)) {
      body.innerHTML = `<div class="mdart-calc-box">${escHtml(wf.reason || "계산할 전년 동기 데이터가 없습니다.")}</div>`;
    } else {
      const stepsHtml = wf.bars.map((b) => {
        const d = b.detail || {};
        let detailLine = "";
        if (b.key === "sales_scale") {
          detailLine = `(${fmtMoney(d.r1)} − ${fmtMoney(d.r0)}) × ${d.op_margin_0_pct}%`;
        } else if (d.rate_0_pct != null && d.rate_1_pct != null) {
          detailLine = `(${d.rate_0_pct}% − ${d.rate_1_pct}%) × ${fmtMoney(d.r1)}`;
        }
        const cls = b.value >= 0 ? "mdart-val-up" : "mdart-val-down";
        return `
          <div class="mdart-calc-box">
            <div class="mdart-calc-title">
              <span>${escHtml(b.label)}</span>
              <span class="${cls}">${escHtml(fmtMoney(b.value, { showPlus: true }))}</span>
            </div>
            <div class="mdart-calc-formula">${escHtml(b.formula || "")}</div>
            ${detailLine ? `<div class="mdart-calc-nums">${escHtml(detailLine)}</div>` : ""}
          </div>
        `;
      }).join("");

      body.innerHTML = `
        <div class="mdart-calc-box">
          <div class="mdart-calc-title"><span>기준 분기</span><span>${escHtml(cur.period)} vs 전년 동기</span></div>
          <div class="mdart-calc-nums">
            전년 영업이익: <strong>${escHtml(fmtMoney(wf.op_prev))}</strong> →
            당기 영업이익: <strong>${escHtml(fmtMoney(wf.op_curr))}</strong>
          </div>
        </div>
        ${stepsHtml}
        <div class="mdart-calc-total">
          <div class="mdart-calc-title">
            <span>검증 합계</span>
            <span>${escHtml(fmtMoney(wf.bars_sum, { showPlus: true }))}</span>
          </div>
          <div class="mdart-calc-nums">
            실제 영업이익 증감 (OP₁ − OP₀): <strong>${escHtml(fmtMoney(wf.actual_diff, { showPlus: true }))}</strong><br>
            검증 결과: <strong>${wf.is_reconciled ? "일치" : "반올림/기타 차이 존재"}</strong>
          </div>
        </div>
        ${wf.note ? `<div class="mdart-recon-note">${escHtml(wf.note)}</div>` : ""}
      `;
    }

    drawer.classList.add("open");
    backdrop.classList.add("open");
    drawer.setAttribute("aria-hidden", "false");
  }

  function closeDrawer() {
    const drawer = document.getElementById("mdartDrawer");
    const backdrop = document.getElementById("mdartDrawerBackdrop");
    if (drawer) {
      drawer.classList.remove("open");
      drawer.setAttribute("aria-hidden", "true");
    }
    if (backdrop) backdrop.classList.remove("open");
  }

  /* ── 실적 브리핑 렌더링 ──────────────────────────────────────── */
  function renderBriefingSection() {
    const body = document.getElementById("mdartBriefBody");
    const actions = document.getElementById("mdartBriefHeadActions");
    const cur = getSelectedQuarter();
    if (!body || !actions || !cur) return;

    const code = state.selectedCode;
    const period = cur.period;
    const bKey = getBriefingKey(code, period);
    const cached = state.briefingCache[bKey];
    const isLatest = period === getLatestPeriod();

    if (cached || cur.has_cached_briefing || isLatest) {
      actions.innerHTML = `<button type="button" class="mdart-btn-soft" id="mdartBriefRefetchBtn" ${state.briefingLoading ? "disabled" : ""}><i class="fa-solid fa-rotate"></i> 다시 찾기</button>`;
    } else {
      actions.innerHTML = `<button type="button" class="mdart-btn-soft" id="mdartBriefFetchBtn" ${state.briefingLoading ? "disabled" : ""}><i class="fa-solid fa-magnifying-glass"></i> 브리핑 찾기</button>`;
    }

    const fetchBtn = actions.querySelector("#mdartBriefFetchBtn");
    if (fetchBtn) fetchBtn.addEventListener("click", () => fetchBriefing(code, period, false));
    const refetchBtn = actions.querySelector("#mdartBriefRefetchBtn");
    if (refetchBtn) refetchBtn.addEventListener("click", () => fetchBriefing(code, period, true));

    const summaryText = (cached && cached.summary_text) || cur.summary_text || "";
    const qoqText = (cached && cached.qoq_text) || cur.qoq_text || "";
    const aiBadge = formatAiBadge(cached, state.keyStatus);
    const topEnginePill = document.getElementById("mdartTopEnginePill");
    if (topEnginePill) {
      topEnginePill.className = `mdart-pill ${aiBadge.cls}`;
      topEnginePill.textContent = `AI: ${aiBadge.text}`;
    }

    let middleHtml = "";
    if (state.briefingLoading) {
      middleHtml = `<div class="mdart-skel" style="height:68px;"></div>`;
    } else if (cached) {
      const reasons = Array.isArray(cached.reasons) ? cached.reasons : [];
      if (reasons.length) {
        middleHtml = `<ul class="mdart-brief-reasons">${reasons.map((r) => {
          const isUp = r.direction !== "down";
          const href = safeUrl(r.url);
          const srcHtml = href
            ? `<a href="${escHtml(href)}" target="_blank" rel="noopener noreferrer">원문 보기 ↗</a>`
            : "";
          return `
            <li class="mdart-reason-item">
              <div class="mdart-reason-head">
                <span class="mdart-arrow ${isUp ? "up" : "down"}">${isUp ? "▲" : "▼"}</span>
                <span>${escHtml(r.headline || "")}</span>
              </div>
              ${r.detail ? `<div class="mdart-reason-detail">${escHtml(r.detail)}</div>` : ""}
              <div class="mdart-reason-src">
                <span>${escHtml(r.media || "언론사")}</span>
                <span>${escHtml(r.date || "")}</span>
                ${srcHtml}
              </div>
            </li>
          `;
        }).join("")}</ul>`;
      } else {
        middleHtml = `<div class="mdart-brief-notice">${escHtml(cached.notice || "확인된 관련 기사를 못 찾았습니다.")}</div>`;
      }
      if (cached.next_watch) {
        middleHtml += `<div class="mdart-brief-watch"><strong>다음에 볼 것:</strong> ${escHtml(cached.next_watch)}</div>`;
      }
    } else if (!isLatest) {
      middleHtml = `<div class="mdart-brief-notice">지난 분기 원인 분석은 우측 상단 <strong>[브리핑 찾기]</strong> 버튼을 누르면 뉴스와 회사 발표를 검색해 채웁니다.</div>`;
    } else {
      middleHtml = `<div class="mdart-brief-notice">브리핑을 준비 중입니다.</div>`;
    }

    body.innerHTML = `
      ${summaryText ? `<p class="mdart-brief-summary">${escHtml(summaryText)}</p>` : ""}
      ${middleHtml}
      ${qoqText ? `<p class="mdart-brief-qoq">${escHtml(qoqText)}</p>` : ""}
      <div class="mdart-brief-foot">
        <span>숫자 문장: OpenDART 계산 · 원인: 검증 기사</span>
        <span class="mdart-pill ${aiBadge.cls}">${escHtml(aiBadge.text)}</span>
      </div>
    `;
  }

  /* ── 전역 진입점 ─────────────────────────────────────────────── */
  window.initMyDartIfNeeded = async function () {
    const root = ensureShell();
    if (!root) return;
    if (!state.initialized) {
      state.initialized = true;
      renderRail();
      await loadWatchlist();
      if (state.selectedCode) {
        await loadCompany(state.selectedCode, false);
      } else {
        renderMain();
      }
      window.addEventListener("opendart-key-updated", () => {
        if (state.selectedCode) {
          state.briefingCache = {};
          loadCompany(state.selectedCode, false);
        }
      });
    } else {
      if (state.apiOfflineNotice && !state.companyPayload) {
        await loadWatchlist();
        if (state.selectedCode) await loadCompany(state.selectedCode, false);
      }
      setTimeout(() => {
        if (state.trendChart) state.trendChart.resize();
        if (state.waterfallChart) state.waterfallChart.resize();
      }, 30);
    }
  };
})();
