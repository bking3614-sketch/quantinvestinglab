/* ==========================================================================
   래리 윌리엄즈 퀀트 시그널 대시보드 모듈 (static/larry_williams.js)
   ========================================================================== */
(function () {
  const lwState = {
    initialized: false,
    loading: false,
    lastData: null,
    mainChart: null,
    wvfChart: null,
    wrChart: null,
  };

  function fmtPrice(val, market) {
    if (val === null || val === undefined || Number.isNaN(Number(val))) return "-";
    const num = Number(val);
    if (market === "US") return `$${num.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    return `${Math.round(num).toLocaleString("ko-KR")}원`;
  }

  function fmtWon(val) {
    if (val === null || val === undefined || Number.isNaN(Number(val))) return "-";
    return `${Math.round(Number(val)).toLocaleString("ko-KR")}원`;
  }

  function renderSkeleton() {
    const root = document.getElementById("larryWilliamsRoot");
    if (!root) return;

    root.innerHTML = `
      <div class="lw-container">
        <!-- 1. 상단 컨트롤 패널 -->
        <section class="lw-control-card">
          <div class="lw-header-row">
            <div class="lw-title-wrap">
              <span class="lw-title-icon"><i class="fa-solid fa-bolt"></i></span>
              <div>
                <h2 class="lw-title">래리 윌리엄즈 퀀트 시그널 (변동성 돌파 · 웁스 · WVF)</h2>
                <p class="lw-subtitle" id="lwMetaSubtitle">조건부 자물쇠(추세 · NR 변동성 수축 · 동적 K · 갭 필터)와 First Profitable Open 3년 백테스트</p>
              </div>
            </div>
          </div>

          <div class="lw-ticker-bar">
            <button type="button" class="lw-quick-btn active" data-lw-ticker="069500">KODEX 200 (069500)</button>
            <button type="button" class="lw-quick-btn" data-lw-ticker="122630">KODEX 레버리지 (122630)</button>
            <button type="button" class="lw-quick-btn" data-lw-ticker="233740">KODEX 코스닥150레버리지 (233740)</button>
            <div class="lw-search-wrap">
              <div class="lw-input-wrap">
                <input type="text" id="lwTickerInput" class="lw-input" value="069500" autocomplete="off" placeholder="종목코드 또는 종목명 (예: 069500, 삼성전자, SPY)">
                <div id="lwSuggestBox" class="lw-suggest-box"></div>
              </div>
              <button type="button" id="lwRunBtn" class="lw-run-btn">
                <i class="fa-solid fa-play"></i> 분석 실행
              </button>
            </div>
          </div>

          <div class="lw-params-grid">
            <div class="lw-param-item">
              <label for="lwKModeSelect">K값 모드 / 수동 K</label>
              <div class="lw-param-row">
                <select id="lwKModeSelect" class="lw-input" style="flex:1;">
                  <option value="dynamic" selected>동적 노이즈 K (20일)</option>
                  <option value="manual">수동 고정 K</option>
                </select>
                <input type="number" id="lwManualKInput" class="lw-input" value="0.50" min="0.40" max="0.65" step="0.05" style="width:74px;" disabled>
              </div>
            </div>

            <div class="lw-param-item">
              <label for="lwNrSelect">변동성 수축 (NR)</label>
              <select id="lwNrSelect" class="lw-input">
                <option value="4">NR4 (최근 4일 최소)</option>
                <option value="5">NR5 (최근 5일 최소)</option>
                <option value="7" selected>NR7 (최근 7일 최소)</option>
                <option value="0">미사용 (전체 허용)</option>
              </select>
            </div>

            <div class="lw-param-item">
              <label for="lwGapInput">시가 갭 상한 (%)</label>
              <input type="number" id="lwGapInput" class="lw-input" value="2.5" min="0.5" max="10" step="0.5">
            </div>

            <div class="lw-param-item">
              <label for="lwSeedInput">계좌 시드머니 (원)</label>
              <input type="number" id="lwSeedInput" class="lw-input" value="10000000" min="100000" step="1000000">
            </div>

            <div class="lw-param-item">
              <label for="lwRiskInput">1회 허용 리스크 (%)</label>
              <input type="number" id="lwRiskInput" class="lw-input" value="1.0" min="0.2" max="5.0" step="0.2">
            </div>
          </div>
        </section>

        <!-- 로딩 / 오류 안내 배너 -->
        <div id="lwStatusBanner" class="lw-status-banner" role="status" aria-live="polite"></div>

        <!-- 2. 핵심 요약 KPI 카드 (4열 그리드) -->
        <section class="lw-kpi-grid" id="lwKpiGrid">
          <div class="lw-kpi-card">
            <div class="lw-kpi-top">
              <span class="lw-kpi-label">① 오늘의 조합 자물쇠 상태</span>
              <span class="lw-badge warn" id="lwLockBadge">조회 중</span>
            </div>
            <div class="lw-kpi-main" id="lwLockScore">- / 4</div>
            <div class="lw-lock-chips" id="lwLockChips"></div>
          </div>

          <div class="lw-kpi-card">
            <div class="lw-kpi-top">
              <span class="lw-kpi-label">② 금일 목표가 &amp; 웁스 기준가</span>
              <span class="lw-badge ok" id="lwTriggerBadge">대기</span>
            </div>
            <div class="lw-kpi-main" id="lwVbTargetVal">-</div>
            <div class="lw-kpi-sub-list">
              <div class="lw-kpi-sub-row"><span>전일 저가 (Oops! 기준)</span><strong id="lwOopsLowVal">-</strong></div>
              <div class="lw-kpi-sub-row"><span>권장 손절가 (ATR×1.5)</span><strong id="lwStopPriceVal">-</strong></div>
            </div>
          </div>

          <div class="lw-kpi-card">
            <div class="lw-kpi-top">
              <span class="lw-kpi-label">③ 자금관리 권장 매수 수량</span>
              <span class="lw-badge ok" id="lwOptFBadge">Opt f -</span>
            </div>
            <div class="lw-kpi-main" id="lwRecSharesVal">-</div>
            <div class="lw-kpi-sub-list">
              <div class="lw-kpi-sub-row"><span>예상 투입 금액</span><strong id="lwRecAmtVal">-</strong></div>
              <div class="lw-kpi-sub-row"><span>1회 리스크 / ATR(14)</span><strong id="lwRiskAtrVal">-</strong></div>
            </div>
          </div>

          <div class="lw-kpi-card">
            <div class="lw-kpi-top">
              <span class="lw-kpi-label">④ 최근 3년 백테스트 성과</span>
              <span class="lw-badge ok" id="lwTradesBadge">0회 매매</span>
            </div>
            <div class="lw-kpi-main" id="lwCumRetVal">-</div>
            <div class="lw-kpi-sub-list">
              <div class="lw-kpi-sub-row"><span>승률 / 손익비(PF)</span><strong id="lwWinPfVal">-</strong></div>
              <div class="lw-kpi-sub-row"><span>CAGR / 최대낙폭(MDD)</span><strong id="lwCagrMddVal">-</strong></div>
            </div>
          </div>
        </section>

        <!-- 3. 인터랙티브 차트 영역 -->
        <section class="lw-chart-card">
          <div class="lw-chart-header">
            <h3 class="lw-chart-title"><i class="fa-solid fa-chart-line text-primary"></i> 일봉 가격 · 이평선(20D/120D) · 돌파 목표가 &amp; 시그널 마커</h3>
            <div class="lw-legend-pills">
              <span>🟡 SMA20</span>
              <span>🔵 SMA120</span>
              <span>🟢 금일 목표가</span>
              <span>▲ 매수 시그널</span>
            </div>
          </div>
          <div id="lwMainChartBox" class="lw-main-chart-box"></div>
        </section>

        <section class="lw-sub-charts-grid">
          <div class="lw-chart-card">
            <div class="lw-chart-header">
              <h3 class="lw-chart-title">Williams VIX Fix (공포 임계선)</h3>
              <span class="lw-badge warn" id="lwWvfNowBadge">WVF -</span>
            </div>
            <div class="lw-sub-chart-wrap"><canvas id="lwWvfCanvas"></canvas></div>
          </div>

          <div class="lw-chart-card">
            <div class="lw-chart-header">
              <h3 class="lw-chart-title">Williams %R(14) (-20 / -80 기준선)</h3>
              <span class="lw-badge ok" id="lwWrNowBadge">%R -</span>
            </div>
            <div class="lw-sub-chart-wrap"><canvas id="lwWrCanvas"></canvas></div>
          </div>
        </section>

        <!-- 4. 최근 시그널 발생 내역 테이블 -->
        <section class="lw-chart-card">
          <div class="lw-chart-header">
            <h3 class="lw-chart-title"><i class="fa-solid fa-list-check text-primary"></i> 최근 시그널 발생 내역 (First Profitable Open 청산)</h3>
          </div>
          <div class="lw-table-wrap">
            <table class="lw-table">
              <thead>
                <tr>
                  <th>발생일</th>
                  <th>청산일</th>
                  <th>전략 유형</th>
                  <th>진입가</th>
                  <th>청산가</th>
                  <th>순수익률(%)</th>
                  <th>보유일</th>
                  <th>청산 사유</th>
                </tr>
              </thead>
              <tbody id="lwTradesBody">
                <tr><td colspan="8" style="text-align:center; color:#94a3b8; padding:24px;">데이터를 불러오는 중...</td></tr>
              </tbody>
            </table>
          </div>
        </section>
      </div>
    `;

    bindControls();
  }

  function bindControls() {
    const kModeSel = document.getElementById("lwKModeSelect");
    const manualKInp = document.getElementById("lwManualKInput");
    if (kModeSel && manualKInp) {
      kModeSel.addEventListener("change", () => {
        manualKInp.disabled = kModeSel.value !== "manual";
      });
    }

    document.querySelectorAll(".lw-quick-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".lw-quick-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const tk = btn.getAttribute("data-lw-ticker");
        const inp = document.getElementById("lwTickerInput");
        if (inp && tk) inp.value = tk;
        fetchAndRender();
      });
    });

    const runBtn = document.getElementById("lwRunBtn");
    if (runBtn) {
      runBtn.addEventListener("click", fetchAndRender);
    }

    const tickerInp = document.getElementById("lwTickerInput");
    const suggestBox = document.getElementById("lwSuggestBox");
    let suggestTimer = null;

    const closeSuggest = () => {
      if (suggestBox) suggestBox.style.display = "none";
    };

    if (tickerInp && suggestBox) {
      tickerInp.addEventListener("input", () => {
        const q = tickerInp.value.trim();
        if (suggestTimer) clearTimeout(suggestTimer);
        if (!q || q.length < 1) {
          closeSuggest();
          return;
        }
        suggestTimer = setTimeout(async () => {
          try {
            const resp = await fetch(`/api/stock-seasonality/suggest?q=${encodeURIComponent(q)}`);
            const data = await resp.json();
            const list = Array.isArray(data.suggestions) ? data.suggestions : [];
            if (list.length === 0) {
              closeSuggest();
              return;
            }
            suggestBox.innerHTML = list
              .slice(0, 8)
              .map(
                (it) => `
                <button type="button" class="lw-suggest-item" data-lw-sym="${it.ticker}">
                  <span>${it.name || it.ticker}</span>
                  <span class="lw-suggest-meta">${it.ticker}${it.market ? " · " + it.market : ""}</span>
                </button>`
              )
              .join("");
            suggestBox.style.display = "block";
            suggestBox.querySelectorAll(".lw-suggest-item").forEach((btn) => {
              btn.addEventListener("click", () => {
                const sym = btn.getAttribute("data-lw-sym");
                if (sym) tickerInp.value = sym;
                closeSuggest();
                fetchAndRender();
              });
            });
          } catch (_) {
            closeSuggest();
          }
        }, 180);
      });

      tickerInp.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          closeSuggest();
          fetchAndRender();
        }
      });

      document.addEventListener("click", (e) => {
        if (e.target !== tickerInp && !suggestBox.contains(e.target)) {
          closeSuggest();
        }
      });
    }
  }

  function setStatusBanner(mode, htmlText) {
    const banner = document.getElementById("lwStatusBanner");
    if (!banner) return;
    if (!mode) {
      banner.className = "lw-status-banner";
      banner.innerHTML = "";
      return;
    }
    banner.className = `lw-status-banner ${mode}`;
    banner.innerHTML = htmlText;
  }

  async function fetchAndRender() {
    if (lwState.loading) return;
    lwState.loading = true;

    const runBtn = document.getElementById("lwRunBtn");
    if (runBtn) {
      runBtn.disabled = true;
      runBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> 분석 중...';
    }
    setStatusBanner("loading", '<span><i class="fa-solid fa-circle-notch fa-spin"></i> 일봉 데이터 및 래리 윌리엄즈 퀀트 시그널을 분석하는 중입니다...</span>');

    let rawTicker = (document.getElementById("lwTickerInput")?.value || "069500").trim();
    if (/[가-힣]/.test(rawTicker)) {
      try {
        const sResp = await fetch(`/api/stock-seasonality/suggest?q=${encodeURIComponent(rawTicker)}`);
        const sData = await sResp.json();
        const firstHit = Array.isArray(sData.suggestions) && sData.suggestions[0];
        if (firstHit && firstHit.ticker) {
          rawTicker = firstHit.ticker;
          const inpEl = document.getElementById("lwTickerInput");
          if (inpEl) inpEl.value = rawTicker;
        }
      } catch (_) {}
    }

    const payload = {
      ticker: rawTicker,
      k_mode: document.getElementById("lwKModeSelect")?.value || "dynamic",
      manual_k: Number(document.getElementById("lwManualKInput")?.value || 0.5),
      nr_period: Number(document.getElementById("lwNrSelect")?.value || 7),
      max_gap_pct: Number(document.getElementById("lwGapInput")?.value || 2.5),
      account_balance: Number(document.getElementById("lwSeedInput")?.value || 10000000),
      risk_pct: Number(document.getElementById("lwRiskInput")?.value || 1.0),
    };

    const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
    const timeoutId = controller ? setTimeout(() => controller.abort(), 15000) : null;

    try {
      const resp = await fetch("/api/larry-williams/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller ? controller.signal : undefined,
        body: JSON.stringify(payload),
      });
      if (timeoutId) clearTimeout(timeoutId);

      const rawText = await resp.text();
      let res = null;
      try {
        res = JSON.parse(rawText);
      } catch (_) {
        throw new Error(`서버 응답 지연 또는 형식 오류 (HTTP ${resp.status})`);
      }

      if (!resp.ok || !res || res.status !== "success") {
        throw new Error((res && res.message) || `서버 오류 (${resp.status})`);
      }

      setStatusBanner(null, "");
      if (res.meta && res.meta.ticker) {
        const inpEl = document.getElementById("lwTickerInput");
        if (inpEl && /[가-힣]/.test(inpEl.value)) {
          inpEl.value = res.meta.ticker;
        }
      }
      lwState.lastData = res;
      renderResults(res);
      if (window.QuantI18n) {
        window.QuantI18n.applyDomTranslations(document.getElementById("tab-larry-williams"));
      }
    } catch (err) {
      if (timeoutId) clearTimeout(timeoutId);
      const msg = err && err.name === "AbortError"
        ? "요청 시간이 초과되었습니다(15초). 잠시 후 다시 시도해 주세요."
        : (err && err.message ? err.message : "알 수 없는 오류");
      setStatusBanner(
        "error",
        `<span><i class="fa-solid fa-triangle-exclamation"></i> ${msg}</span><button type="button" class="lw-retry-btn" id="lwRetryBtn">다시 시도</button>`
      );
      const retryBtn = document.getElementById("lwRetryBtn");
      if (retryBtn) retryBtn.addEventListener("click", fetchAndRender);

      const tbody = document.getElementById("lwTradesBody");
      if (tbody) {
        tbody.innerHTML = `<tr><td colspan="8" style="text-align:center; color:#fca5a5; padding:24px;">조회 실패: ${msg}</td></tr>`;
      }
    } finally {
      lwState.loading = false;
      if (runBtn) {
        runBtn.disabled = false;
        runBtn.innerHTML = '<i class="fa-solid fa-play"></i> 분석 실행';
      }
    }
  }

  function renderResults(res) {
    const meta = res.meta || {};
    const setup = res.setup || {};
    const trig = res.triggers || {};
    const bd = res.bottom_detector || {};
    const pos = res.position_sizing || {};
    const bt = res.backtest || {};
    const market = meta.market || "KR";

    const subEl = document.getElementById("lwMetaSubtitle");
    if (subEl) {
      subEl.textContent = `${meta.name} (${meta.ticker}) · 기준일 ${meta.as_of} · 현재가 ${fmtPrice(meta.current_price, market)} (${meta.daily_change_pct >= 0 ? "+" : ""}${meta.daily_change_pct}%)`;
    }

    // ① 조합 자물쇠 상태
    const checks = [
      { label: "SMA20 상회", on: !!setup.prev_close_gt_sma20 },
      { label: setup.nr_period > 0 ? `NR${setup.nr_period} 수축` : "NR 미사용", on: !!setup.is_nr },
      { label: `갭 < ${setup.max_gap_pct}%`, on: !!setup.gap_ok },
      { label: "WVF 바닥", on: !!(bd.fear_spike_now || bd.double_bottom_signal) },
    ];
    const passCnt = checks.filter((c) => c.on).length;
    const lockScoreEl = document.getElementById("lwLockScore");
    const lockBadgeEl = document.getElementById("lwLockBadge");
    const lockChipsEl = document.getElementById("lwLockChips");
    if (lockScoreEl) lockScoreEl.textContent = `${passCnt} / 4 조건 충족 (K=${setup.used_k})`;
    if (lockBadgeEl) {
      if (passCnt >= 3 && setup.gap_ok) {
        lockBadgeEl.textContent = "진입 적합";
        lockBadgeEl.className = "lw-badge ok";
      } else if (!setup.gap_ok) {
        lockBadgeEl.textContent = "과열 갭 주의";
        lockBadgeEl.className = "lw-badge danger";
      } else {
        lockBadgeEl.textContent = "관망 / 대기";
        lockBadgeEl.className = "lw-badge warn";
      }
    }
    if (lockChipsEl) {
      lockChipsEl.innerHTML = checks
        .map((c) => `<span class="lw-lock-chip ${c.on ? "on" : ""}">${c.on ? "✓" : "·"} ${c.label}</span>`)
        .join("");
    }

    // ② 목표가 & 웁스 기준가
    const vbEl = document.getElementById("lwVbTargetVal");
    const oopsEl = document.getElementById("lwOopsLowVal");
    const stopEl = document.getElementById("lwStopPriceVal");
    const trigBadgeEl = document.getElementById("lwTriggerBadge");
    if (vbEl) vbEl.textContent = fmtPrice(trig.vb_target_price, market);
    if (oopsEl) oopsEl.textContent = `${fmtPrice(trig.oops_prev_low, market)} (%R10: ${trig.oops_prev_wr10})`;
    if (stopEl) stopEl.textContent = fmtPrice(pos.stop_price_est, market);
    if (trigBadgeEl) {
      if (trig.track_a_triggered) {
        trigBadgeEl.textContent = "돌파 시그널 ON";
        trigBadgeEl.className = "lw-badge ok";
      } else if (trig.oops_triggered) {
        trigBadgeEl.textContent = "Oops! 반전 ON";
        trigBadgeEl.className = "lw-badge ok";
      } else {
        trigBadgeEl.textContent = "돌파 대기";
        trigBadgeEl.className = "lw-badge warn";
      }
    }

    // ③ 자금관리 권장 수량
    const sharesEl = document.getElementById("lwRecSharesVal");
    const amtEl = document.getElementById("lwRecAmtVal");
    const riskAtrEl = document.getElementById("lwRiskAtrVal");
    const optFEl = document.getElementById("lwOptFBadge");
    if (sharesEl) sharesEl.textContent = `${Number(pos.recommended_shares || 0).toLocaleString("ko-KR")}주`;
    if (amtEl) amtEl.textContent = fmtWon(pos.recommended_amount);
    if (riskAtrEl) riskAtrEl.textContent = `${fmtWon(pos.risk_amount)} / ${fmtPrice(pos.atr14, market)}`;
    if (optFEl) optFEl.textContent = `Optimal f: ${pos.optimal_f}`;

    // ④ 3년 백테스트 성과
    const cumEl = document.getElementById("lwCumRetVal");
    const winPfEl = document.getElementById("lwWinPfVal");
    const cagrMddEl = document.getElementById("lwCagrMddVal");
    const tradesBadgeEl = document.getElementById("lwTradesBadge");
    if (cumEl) {
      const cr = Number(bt.cum_return_pct || 0);
      cumEl.textContent = `${cr >= 0 ? "+" : ""}${cr.toFixed(2)}%`;
      cumEl.style.color = cr >= 0 ? "#f87171" : "#60a5fa";
    }
    if (winPfEl) winPfEl.textContent = `${bt.win_rate_pct}% / PF ${bt.profit_factor}`;
    if (cagrMddEl) cagrMddEl.textContent = `${bt.cagr_pct >= 0 ? "+" : ""}${bt.cagr_pct}% / ${bt.mdd_pct}%`;
    if (tradesBadgeEl) tradesBadgeEl.textContent = `${bt.total_trades}회 매매`;

    renderMainChart(res);
    renderSubCharts(res);
    renderTradesTable(res);
  }

  function renderMainChart(res) {
    const box = document.getElementById("lwMainChartBox");
    if (!box || typeof LightweightCharts === "undefined") return;
    const seriesData = Array.isArray(res.price_series) ? res.price_series : [];
    if (seriesData.length === 0) return;

    if (lwState.mainChart) {
      lwState.mainChart.remove();
      lwState.mainChart = null;
    }

    const chart = LightweightCharts.createChart(box, {
      width: box.clientWidth || 600,
      height: 360,
      layout: { background: { color: "#0f172a" }, textColor: "#94a3b8" },
      grid: { vertLines: { color: "rgba(148,163,184,0.08)" }, horzLines: { color: "rgba(148,163,184,0.08)" } },
      timeScale: { borderColor: "rgba(148,163,184,0.2)", timeVisible: true },
      rightPriceScale: { borderColor: "rgba(148,163,184,0.2)" },
    });
    lwState.mainChart = chart;

    const candles = chart.addCandlestickSeries({
      upColor: "#ef4444",
      downColor: "#3b82f6",
      borderVisible: false,
      wickUpColor: "#ef4444",
      wickDownColor: "#3b82f6",
    });
    candles.setData(
      seriesData.map((d) => ({
        time: d.date,
        open: d.open,
        high: d.high,
        low: d.low,
        close: d.close,
      }))
    );

    const markers = [];
    seriesData.forEach((d) => {
      if (d.track_a) {
        markers.push({ time: d.date, position: "belowBar", color: "#10b981", shape: "arrowUp", text: "VB" });
      } else if (d.oops) {
        markers.push({ time: d.date, position: "belowBar", color: "#f59e0b", shape: "arrowUp", text: "Oops" });
      } else if (d.bottom) {
        markers.push({ time: d.date, position: "belowBar", color: "#a855f7", shape: "arrowUp", text: "WVF" });
      }
    });
    candles.setMarkers(markers);

    const sma20Series = chart.addLineSeries({ color: "#eab308", lineWidth: 1.5, title: "SMA20" });
    sma20Series.setData(seriesData.map((d) => ({ time: d.date, value: d.sma20 })));

    const sma120Series = chart.addLineSeries({ color: "#3b82f6", lineWidth: 1.5, title: "SMA120" });
    sma120Series.setData(seriesData.map((d) => ({ time: d.date, value: d.sma120 })));

    const vbTarget = res.triggers?.vb_target_price;
    if (vbTarget) {
      candles.createPriceLine({
        price: vbTarget,
        color: "#10b981",
        lineWidth: 1,
        lineStyle: 2,
        axisLabelVisible: true,
        title: "목표가",
      });
    }

    chart.timeScale().fitContent();
  }

  function renderSubCharts(res) {
    if (typeof Chart === "undefined") return;
    const bd = res.bottom_detector || {};
    const series = Array.isArray(bd.series) ? bd.series : [];
    const labels = series.map((s) => s.date.slice(5));

    const wvfNowBadge = document.getElementById("lwWvfNowBadge");
    if (wvfNowBadge) wvfNowBadge.textContent = `WVF ${bd.wvf ?? "-"}`;
    const wrNowBadge = document.getElementById("lwWrNowBadge");
    if (wrNowBadge) wrNowBadge.textContent = `%R ${bd.wr14 ?? "-"}`;

    const wvfCtx = document.getElementById("lwWvfCanvas")?.getContext("2d");
    if (wvfCtx) {
      if (lwState.wvfChart) lwState.wvfChart.destroy();
      lwState.wvfChart = new Chart(wvfCtx, {
        type: "bar",
        data: {
          labels,
          datasets: [
            {
              type: "bar",
              label: "WVF",
              data: series.map((s) => s.wvf),
              backgroundColor: series.map((s) => (s.fear_spike ? "rgba(16,185,129,0.78)" : "rgba(148,163,184,0.4)")),
              order: 2,
            },
            {
              type: "line",
              label: "UpperBand (2σ)",
              data: series.map((s) => s.upper_band),
              borderColor: "#f59e0b",
              borderWidth: 1.5,
              pointRadius: 0,
              fill: false,
              order: 1,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { labels: { color: "#cbd5e1", font: { size: 11 } } } },
          scales: {
            x: { ticks: { color: "#64748b", maxTicksLimit: 8 }, grid: { display: false } },
            y: { ticks: { color: "#94a3b8" }, grid: { color: "rgba(148,163,184,0.08)" } },
          },
        },
      });
    }

    const wrCtx = document.getElementById("lwWrCanvas")?.getContext("2d");
    if (wrCtx) {
      if (lwState.wrChart) lwState.wrChart.destroy();
      lwState.wrChart = new Chart(wrCtx, {
        type: "line",
        data: {
          labels,
          datasets: [
            {
              label: "Williams %R(14)",
              data: series.map((s) => s.wr14),
              borderColor: "#a855f7",
              backgroundColor: "rgba(168,85,247,0.12)",
              borderWidth: 1.8,
              pointRadius: 0,
              fill: true,
            },
            {
              label: "과매수 (-20)",
              data: series.map(() => -20),
              borderColor: "rgba(239,68,68,0.5)",
              borderDash: [4, 4],
              borderWidth: 1,
              pointRadius: 0,
            },
            {
              label: "과매도 (-80)",
              data: series.map(() => -80),
              borderColor: "rgba(16,185,129,0.6)",
              borderDash: [4, 4],
              borderWidth: 1,
              pointRadius: 0,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { labels: { color: "#cbd5e1", font: { size: 11 } } } },
          scales: {
            x: { ticks: { color: "#64748b", maxTicksLimit: 8 }, grid: { display: false } },
            y: { min: -100, max: 0, ticks: { color: "#94a3b8" }, grid: { color: "rgba(148,163,184,0.08)" } },
          },
        },
      });
    }
  }

  function renderTradesTable(res) {
    const tbody = document.getElementById("lwTradesBody");
    if (!tbody) return;
    const market = res.meta?.market || "KR";
    const trades = Array.isArray(res.backtest?.recent_trades) ? res.backtest.recent_trades : [];
    if (trades.length === 0) {
      tbody.innerHTML = '<tr><td colspan="8" style="text-align:center; color:#94a3b8; padding:24px;">조건을 충족한 최근 매매 이력이 없습니다.</td></tr>';
      return;
    }

    tbody.innerHTML = trades
      .map((t) => {
        const ret = Number(t.return_pct || 0);
        const cls = ret >= 0 ? "lw-ret-pos" : "lw-ret-neg";
        return `
          <tr>
            <td>${t.entry_date}</td>
            <td>${t.exit_date}</td>
            <td>${t.track}</td>
            <td>${fmtPrice(t.entry_price, market)}</td>
            <td>${fmtPrice(t.exit_price, market)}</td>
            <td class="${cls}">${ret >= 0 ? "+" : ""}${ret.toFixed(2)}%</td>
            <td>${t.hold_days}일</td>
            <td>${t.reason}</td>
          </tr>
        `;
      })
      .join("");
  }

  window.initLarryWilliamsTab = function () {
    if (!lwState.initialized) {
      lwState.initialized = true;
      renderSkeleton();
      fetchAndRender();
    } else if (lwState.mainChart) {
      const box = document.getElementById("lwMainChartBox");
      if (box && box.clientWidth > 0) {
        lwState.mainChart.applyOptions({ width: box.clientWidth });
      }
    }
  };

  window.addEventListener("resize", () => {
    if (lwState.mainChart) {
      const box = document.getElementById("lwMainChartBox");
      if (box && box.clientWidth > 0) {
        lwState.mainChart.applyOptions({ width: box.clientWidth });
      }
    }
  });

  window.addEventListener("mq-lang-changed", () => {
    if (lwState.initialized && lwState.lastData) {
      renderResults(lwState.lastData);
      if (window.QuantI18n) {
        window.QuantI18n.applyDomTranslations(document.getElementById("tab-larry-williams"));
      }
    }
  });
})();
