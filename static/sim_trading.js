/**
 * sim_trading.js - 키움증권 HTS 스타일 실시간 모의 시뮬레이션 엔진
 * - /api/sim/chart 연동 (국내주식 + 미국주식/ETF)
 * - 말머리 드롭다운 분봉/일/주/월봉 전환 + 10초 자동 갱신
 * - cg_hts_indicator_prefs_v1 6대 보조지표 완전 연동
 * - 원화 통합 예수금 기반 시장가/지정가 매수·매도 체결 및 계좌/손익 관리
 */
(function () {
  'use strict';

  const ACCOUNT_KEY = 'mq_sim_account_v1';
  const HTS_PREFS_KEY = 'cg_hts_indicator_prefs_v1';

  const DEFAULT_INDICATORS = {
    enabled: { ma: true, vol: true, rsi: true, env: false, st: false, ichimoku: false },
    ma: [
      { on: true, color: '#eab308', period: 5 },
      { on: true, color: '#ec4899', period: 20 },
      { on: true, color: '#10b981', period: 60 },
      { on: true, color: '#3b82f6', period: 120 },
      { on: false, color: '#a855f7', period: 240 }
    ],
    vol: { upColor: '#ef4444', downColor: '#3b82f6', maOn: true, maColor: '#f59e0b', maPeriod: 20 },
    rsi: { color: '#a855f7', period: 14, obColor: '#ef4444', overbought: 70, osColor: '#3b82f6', oversold: 30 },
    envelope: {
      period: 20, percent: 10,
      showUpper: true, upperColor: '#ef4444', upperStyle: 'solid', upperWidth: 1.5,
      showMiddle: true, middleColor: '#f59e0b', middleStyle: 'solid', middleWidth: 1.5,
      showLower: true, lowerColor: '#3b82f6', lowerStyle: 'solid', lowerWidth: 1.5
    },
    st: { upColor: '#10b981', downColor: '#ef4444', period: 10, multiplier: 3.0 },
    ichimoku: {
      convOn: true, convColor: '#ef4444', conversion: 9,
      baseOn: true, baseColor: '#3b82f6', base: 26,
      span1On: true, span1Color: '#10b981',
      span2On: true, span2Color: '#f59e0b', spanB: 52
    }
  };

  const state = {
    initialized: false,
    eventsBound: false,
    symbol: '005930.KS',
    name: '삼성전자',
    market: 'KR',
    currency: 'KRW',
    timeframe: '1d',
    currentPrice: 0,
    changePct: 0,
    candles: [],
    autoRefresh: false,
    refreshTimer: null,
    orderSide: 'BUY',      // 'BUY' | 'SELL'
    orderType: 'MARKET',   // 'MARKET' | 'LIMIT'
    exchangeRate: 1400,
    indicators: JSON.parse(JSON.stringify(DEFAULT_INDICATORS)),
    account: null,
    mainChart: null,
    candleSeries: null,
    volChart: null,
    volSeries: null,
    volMaSeries: null,
    rsiChart: null,
    rsiSeries: null,
    indSeries: {}
  };

  function getDefaultAccount(seed = 50000000) {
    return {
      initialCapital: seed,
      cashKrw: seed,
      realizedPnlKrw: 0,
      holdings: {}, // { symbol: { symbol, name, market, currency, qty, avgPrice, lastPrice } }
      trades: []    // [{ time, side, orderType, symbol, name, qty, price, currency, amountKrw, pnlKrw }]
    };
  }

  function normalizeLoadedAccount(parsed) {
    if (!parsed || typeof parsed !== 'object') return null;
    const cashVal = parsed.cashKRW !== undefined ? parsed.cashKRW : parsed.cashKrw;
    if (typeof cashVal !== 'number') return null;

    let holdingsMap = {};
    if (Array.isArray(parsed.holdings)) {
      parsed.holdings.forEach(h => {
        if (h && h.symbol) holdingsMap[h.symbol] = h;
      });
    } else if (parsed.holdings && typeof parsed.holdings === 'object') {
      holdingsMap = parsed.holdings;
    }

    return {
      initialCapital: Number(parsed.initialCapital) || 50000000,
      cashKrw: Number(cashVal),
      realizedPnlKrw: Number(parsed.realizedPnL !== undefined ? parsed.realizedPnL : parsed.realizedPnlKrw) || 0,
      holdings: holdingsMap,
      trades: Array.isArray(parsed.tradeHistory) ? parsed.tradeHistory : (Array.isArray(parsed.trades) ? parsed.trades : [])
    };
  }

  function getSimStorage() {
    return window.sbUser ? localStorage : sessionStorage;
  }

  function buildPersistableAccount() {
    const a = state.account || getDefaultAccount(50000000);
    return {
      initialCapital: a.initialCapital,
      cashKRW: Math.round(a.cashKrw),
      realizedPnL: Math.round(a.realizedPnlKrw),
      holdings: Object.values(a.holdings || {}),
      tradeHistory: a.trades || []
    };
  }

  function loadAccount() {
    let parsed = null;
    try {
      const store = getSimStorage();
      const raw = store.getItem(ACCOUNT_KEY) || (window.sbUser ? localStorage.getItem('sim_trading_account_v1') : null);
      if (raw) parsed = JSON.parse(raw);
    } catch (e) {}

    if (!parsed && window.sbUser && window.sbUser.user_metadata && window.sbUser.user_metadata.mq_sim_account) {
      parsed = window.sbUser.user_metadata.mq_sim_account;
    }

    const norm = normalizeLoadedAccount(parsed);
    if (norm) {
      state.account = norm;
      return true;
    }
    state.account = getDefaultAccount(50000000);
    return false;
  }

  function saveAccount(syncRemote = true) {
    const payload = buildPersistableAccount();
    try {
      getSimStorage().setItem(ACCOUNT_KEY, JSON.stringify(payload));
    } catch (e) {}
    if (syncRemote && window.sbClient && window.sbUser && window.sbClient.auth && typeof window.sbClient.auth.updateUser === 'function') {
      window.sbClient.auth.updateUser({ data: { mq_sim_account: payload } }).catch(() => {});
    }
  }

  function loadHtsIndicatorPrefs() {
    let raw = null;
    try {
      const s = getSimStorage().getItem(HTS_PREFS_KEY);
      if (s) raw = JSON.parse(s);
    } catch (e) {}
    if (!raw && window.sbUser && window.sbUser.user_metadata && window.sbUser.user_metadata.cg_hts_indicator_prefs) {
      raw = window.sbUser.user_metadata.cg_hts_indicator_prefs;
    }
    const base = JSON.parse(JSON.stringify(DEFAULT_INDICATORS));
    if (!raw || typeof raw !== 'object') {
      state.indicators = base;
      return;
    }
    state.indicators = {
      enabled: { ...base.enabled, ...(raw.enabled || {}) },
      ma: Array.isArray(raw.ma) && raw.ma.length === 5
        ? raw.ma.map((m, i) => ({ ...base.ma[i], ...(m || {}) }))
        : base.ma,
      vol: { ...base.vol, ...(raw.vol || {}) },
      rsi: { ...base.rsi, ...(raw.rsi || {}) },
      envelope: { ...base.envelope, ...(raw.envelope || raw.env || {}) },
      st: { ...base.st, ...(raw.st || {}) },
      ichimoku: { ...base.ichimoku, ...(raw.ichimoku || {}) }
    };
  }

  function formatKrw(val) {
    return `${Math.round(Number(val) || 0).toLocaleString()}원`;
  }

  function formatPriceByCurrency(val, currency) {
    const n = Number(val) || 0;
    if (currency === 'USD') {
      return `$${n.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    }
    return `${Math.round(n).toLocaleString()}원`;
  }

  // ── 기술적 지표 계산기 ─────────────────────────────────────
  function calcSMA(candles, period) {
    const res = [];
    let sum = 0;
    for (let i = 0; i < candles.length; i++) {
      sum += candles[i].close;
      if (i >= period) sum -= candles[i - period].close;
      if (i >= period - 1) res.push({ time: candles[i].time, value: sum / period });
    }
    return res;
  }

  function calcVolSMA(candles, period) {
    const res = [];
    let sum = 0;
    for (let i = 0; i < candles.length; i++) {
      sum += candles[i].volume || 0;
      if (i >= period) sum -= (candles[i - period].volume || 0);
      if (i >= period - 1) res.push({ time: candles[i].time, value: sum / period });
    }
    return res;
  }

  function calcRSI(candles, period = 14) {
    if (candles.length <= period) return [];
    const res = [];
    let gains = 0, losses = 0;
    for (let i = 1; i <= period; i++) {
      const diff = candles[i].close - candles[i - 1].close;
      if (diff >= 0) gains += diff;
      else losses -= diff;
    }
    let avgGain = gains / period;
    let avgLoss = losses / period;
    let rs = avgLoss === 0 ? 100 : avgGain / avgLoss;
    res.push({ time: candles[period].time, value: 100 - (100 / (1 + rs)) });

    for (let i = period + 1; i < candles.length; i++) {
      const diff = candles[i].close - candles[i - 1].close;
      const g = diff > 0 ? diff : 0;
      const l = diff < 0 ? -diff : 0;
      avgGain = ((avgGain * (period - 1)) + g) / period;
      avgLoss = ((avgLoss * (period - 1)) + l) / period;
      rs = avgLoss === 0 ? 100 : avgGain / avgLoss;
      res.push({ time: candles[i].time, value: 100 - (100 / (1 + rs)) });
    }
    return res;
  }

  function calcSuperTrend(candles, period = 10, mult = 3.0) {
    if (candles.length < period + 2) return [];
    const tr = [];
    for (let i = 0; i < candles.length; i++) {
      if (i === 0) {
        tr.push(candles[i].high - candles[i].low);
      } else {
        const hl = candles[i].high - candles[i].low;
        const hc = Math.abs(candles[i].high - candles[i - 1].close);
        const lc = Math.abs(candles[i].low - candles[i - 1].close);
        tr.push(Math.max(hl, hc, lc));
      }
    }
    const atr = new Array(candles.length).fill(0);
    let sumTr = 0;
    for (let i = 0; i < period; i++) sumTr += tr[i];
    atr[period - 1] = sumTr / period;
    for (let i = period; i < candles.length; i++) {
      atr[i] = (atr[i - 1] * (period - 1) + tr[i]) / period;
    }

    const res = [];
    let prevFinalUpper = 0, prevFinalLower = 0, prevSt = 0, trendUp = true;
    for (let i = period - 1; i < candles.length; i++) {
      const hl2 = (candles[i].high + candles[i].low) / 2;
      const basicUpper = hl2 + mult * atr[i];
      const basicLower = hl2 - mult * atr[i];

      const finalUpper = (i === period - 1 || basicUpper < prevFinalUpper || candles[i - 1].close > prevFinalUpper)
        ? basicUpper : prevFinalUpper;
      const finalLower = (i === period - 1 || basicLower > prevFinalLower || candles[i - 1].close < prevFinalLower)
        ? basicLower : prevFinalLower;

      if (i === period - 1) {
        trendUp = candles[i].close >= hl2;
      } else if (prevSt === prevFinalUpper) {
        trendUp = candles[i].close > finalUpper;
      } else {
        trendUp = candles[i].close >= finalLower;
      }

      const stVal = trendUp ? finalLower : finalUpper;
      res.push({
        time: candles[i].time,
        value: stVal,
        color: trendUp ? (state.indicators.st.upColor || '#10b981') : (state.indicators.st.downColor || '#ef4444')
      });
      prevFinalUpper = finalUpper;
      prevFinalLower = finalLower;
      prevSt = stVal;
    }
    return res;
  }

  function calcIchimoku(candles, convP = 9, baseP = 26, spanBP = 52) {
    const midpoint = (endIdx, len) => {
      if (endIdx < len - 1) return null;
      let hi = -Infinity, lo = Infinity;
      for (let i = endIdx - len + 1; i <= endIdx; i++) {
        if (candles[i].high > hi) hi = candles[i].high;
        if (candles[i].low < lo) lo = candles[i].low;
      }
      return (hi + lo) / 2;
    };
    const conversion = [], base = [], spanA = [], spanB = [];
    for (let i = 0; i < candles.length; i++) {
      const c = midpoint(i, convP);
      const b = midpoint(i, baseP);
      const sb = midpoint(i, spanBP);
      if (c !== null) conversion.push({ time: candles[i].time, value: c });
      if (b !== null) base.push({ time: candles[i].time, value: b });
      if (c !== null && b !== null) spanA.push({ time: candles[i].time, value: (c + b) / 2 });
      if (sb !== null) spanB.push({ time: candles[i].time, value: sb });
    }
    return { conversion, base, spanA, spanB };
  }

  function renderFallbackCanvasChart(mainEl) {
    if (!mainEl) return;
    const candles = (state.candles || []).slice(-90);
    if (!candles.length) return;
    const w = Math.max(300, mainEl.clientWidth || 640);
    const h = 360;
    mainEl.innerHTML = `<canvas id="simFallbackCanvas" width="${w}" height="${h}" style="width:100%;height:${h}px;background:#0d131f;border-radius:10px;display:block;"></canvas>`;
    const cv = document.getElementById('simFallbackCanvas');
    if (!cv) return;
    const ctx = cv.getContext('2d');
    const padL = 12, padR = 56, padT = 18, padB = 26;
    const cw = w - padL - padR;
    const ch = h - padT - padB;
    let lo = Infinity, hi = -Infinity;
    candles.forEach(c => {
      if (c.low < lo) lo = c.low;
      if (c.high > hi) hi = c.high;
    });
    if (!(hi > lo)) { hi = lo + 1; }
    const yOf = v => padT + ch * (1 - (v - lo) / (hi - lo));
    ctx.strokeStyle = 'rgba(148,163,184,0.12)';
    ctx.fillStyle = '#94a3b8';
    ctx.font = '11px sans-serif';
    for (let i = 0; i <= 4; i++) {
      const y = padT + (ch * i) / 4;
      const val = hi - ((hi - lo) * i) / 4;
      ctx.beginPath(); ctx.moveTo(padL, y); ctx.lineTo(w - padR, y); ctx.stroke();
      ctx.fillText(state.currency === 'USD' ? '$' + val.toFixed(2) : Math.round(val).toLocaleString(), w - padR + 4, y + 4);
    }
    const step = cw / candles.length;
    const bw = Math.max(2, step * 0.62);
    candles.forEach((c, idx) => {
      const x = padL + idx * step + step / 2;
      const isUp = c.close >= c.open;
      ctx.strokeStyle = isUp ? '#ef4444' : '#3b82f6';
      ctx.fillStyle = isUp ? '#ef4444' : '#3b82f6';
      ctx.beginPath(); ctx.moveTo(x, yOf(c.high)); ctx.lineTo(x, yOf(c.low)); ctx.stroke();
      const yO = yOf(c.open), yC = yOf(c.close);
      ctx.fillRect(x - bw / 2, Math.min(yO, yC), bw, Math.max(1.5, Math.abs(yC - yO)));
    });
  }

  let simToastTimer = null;
  function showSimToast(message, type = 'error') {
    let toast = document.getElementById('simToast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'simToast';
      toast.className = 'sim-toast';
      document.body.appendChild(toast);
    }
    toast.className = `sim-toast ${type === 'info' ? 'info' : 'error'}`;
    toast.innerHTML = `<i class="fa-solid ${type === 'info' ? 'fa-circle-info' : 'fa-triangle-exclamation'}"></i><span>${message}</span>`;
    requestAnimationFrame(() => toast.classList.add('show'));
    if (simToastTimer) clearTimeout(simToastTimer);
    simToastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 4200);
  }

  function ensureChartOverlayEl() {
    const stage = document.querySelector('#simTradingView .sim-chart-stage');
    if (!stage) return null;
    let ov = document.getElementById('simChartStatusOverlay');
    if (!ov) {
      ov = document.createElement('div');
      ov.id = 'simChartStatusOverlay';
      ov.className = 'sim-chart-overlay';
      stage.appendChild(ov);
    }
    return ov;
  }

  function hideSimChartOverlay() {
    const ov = document.getElementById('simChartStatusOverlay');
    if (ov) ov.classList.remove('active');
  }

  function showSimChartOverlay(mode, title, detail, retrySym, retryTf) {
    const ov = ensureChartOverlayEl();
    if (!ov) return;
    if (mode === 'loading') {
      ov.innerHTML = `
        <div class="sim-chart-overlay-card">
          <div class="sim-chart-overlay-title"><i class="fa-solid fa-spinner fa-spin" style="color:#60a5fa;margin-right:8px;"></i>${title}</div>
          <div class="sim-chart-overlay-desc">${detail || '시세 및 보조지표 데이터를 불러오고 있습니다.'}</div>
        </div>
      `;
    } else {
      const hasPrev = Array.isArray(state.candles) && state.candles.length > 0;
      ov.innerHTML = `
        <div class="sim-chart-overlay-card">
          <div class="sim-chart-overlay-title"><i class="fa-solid fa-circle-exclamation" style="color:#f87171;margin-right:8px;"></i>${title}</div>
          <div class="sim-chart-overlay-desc">${detail}</div>
          <div class="sim-chart-overlay-actions">
            <button type="button" id="simChartRetryBtn" class="sim-retry-btn"><i class="fa-solid fa-rotate-right"></i> 다시 시도</button>
            ${hasPrev ? '<button type="button" id="simChartDismissErrBtn" class="sim-dismiss-btn">이전 차트 보기</button>' : ''}
          </div>
        </div>
      `;
      const retryBtn = document.getElementById('simChartRetryBtn');
      if (retryBtn) {
        retryBtn.addEventListener('click', () => {
          fetchSimChart(retrySym || state.symbol, retryTf || state.timeframe);
        });
      }
      const dismissBtn = document.getElementById('simChartDismissErrBtn');
      if (dismissBtn) {
        dismissBtn.addEventListener('click', () => {
          hideSimChartOverlay();
          updateHeaderQuoteUI(false);
        });
      }
    }
    ov.classList.add('active');
  }

  // ── 차트 초기화 및 렌더링 ─────────────────────────────────
  function ensureCharts() {
    const mainEl = document.getElementById('simMainChart');
    if (typeof LightweightCharts === 'undefined') {
      renderFallbackCanvasChart(mainEl);
      return;
    }
    const volEl = document.getElementById('simVolumeChart');
    const rsiEl = document.getElementById('simRsiChart');
    if (!mainEl) return;

    const isMobile = window.innerWidth <= 768;
    const commonOpts = {
      layout: { background: { color: '#0d131f' }, textColor: '#94a3b8' },
      grid: { vertLines: { color: 'rgba(148,163,184,0.08)' }, horzLines: { color: 'rgba(148,163,184,0.08)' } },
      crosshair: { mode: LightweightCharts.CrosshairMode?.Normal ?? 0 },
      timeScale: { borderColor: 'rgba(148,163,184,0.2)', timeVisible: true, secondsVisible: false },
      rightPriceScale: {
        autoScale: true,
        minimumWidth: isMobile ? 36 : 60,
        borderColor: 'rgba(148,163,184,0.2)',
        alignLabels: true
      },
      handleScale: isMobile
        ? {
            axisPressedMouseMove: { time: false, price: false },
            axisDoubleClickReset: { time: false, price: false },
            mouseWheel: false,
            pinch: true
          }
        : {
            axisPressedMouseMove: { time: true, price: true },
            axisDoubleClickReset: { time: true, price: true },
            mouseWheel: true,
            pinch: true
          },
      handleScroll: isMobile
        ? {
            mouseWheel: false,
            pressedMouseMove: true,
            horzTouchDrag: true,
            vertTouchDrag: false
          }
        : {
            mouseWheel: true,
            pressedMouseMove: true,
            horzTouchDrag: true,
            vertTouchDrag: true
          }
    };

    if (state.mainChart && !mainEl.querySelector('canvas, table')) {
      state.mainChart = null;
      state.candleSeries = null;
      state.indSeries = {};
    }
    if (!state.mainChart) {
      mainEl.innerHTML = '';
      state.mainChart = LightweightCharts.createChart(mainEl, {
        ...commonOpts,
        width: getContainerWidth(mainEl),
        height: 360
      });
      state.candleSeries = state.mainChart.addCandlestickSeries({
        upColor: '#ef4444',
        downColor: '#3b82f6',
        borderVisible: false,
        wickUpColor: '#ef4444',
        wickDownColor: '#3b82f6'
      });
    }

    if (volEl && state.volChart && !volEl.querySelector('canvas, table')) {
      state.volChart = null;
      state.volSeries = null;
      state.volMaSeries = null;
    }
    if (volEl && !state.volChart) {
      state.volChart = LightweightCharts.createChart(volEl, {
        ...commonOpts,
        width: getContainerWidth(volEl),
        height: 96
      });
      state.volSeries = state.volChart.addHistogramSeries({ priceFormat: { type: 'volume' } });
      state.volMaSeries = state.volChart.addLineSeries({ color: '#f59e0b', lineWidth: 1 });
    }

    if (rsiEl && state.rsiChart && !rsiEl.querySelector('canvas, table')) {
      state.rsiChart = null;
      state.rsiSeries = null;
    }
    if (rsiEl && !state.rsiChart) {
      state.rsiChart = LightweightCharts.createChart(rsiEl, {
        ...commonOpts,
        width: getContainerWidth(rsiEl),
        height: 96
      });
      state.rsiSeries = state.rsiChart.addLineSeries({ color: '#a855f7', lineWidth: 1.5 });
    }
  }

  function getContainerWidth(el) {
    if (!el) return 0;
    const w = el.clientWidth || (el.parentElement ? el.parentElement.clientWidth : 0);
    return w > 0 ? w : Math.max(280, window.innerWidth - 40);
  }

  function resizeCharts() {
    const mainEl = document.getElementById('simMainChart');
    const volEl = document.getElementById('simVolumeChart');
    const rsiEl = document.getElementById('simRsiChart');
    if (state.mainChart && mainEl) {
      const w = getContainerWidth(mainEl);
      if (w > 0) state.mainChart.applyOptions({ width: w });
    }
    if (state.volChart && volEl) {
      const w = getContainerWidth(volEl);
      if (w > 0) state.volChart.applyOptions({ width: w });
    }
    if (state.rsiChart && rsiEl) {
      const w = getContainerWidth(rsiEl);
      if (w > 0) state.rsiChart.applyOptions({ width: w });
    }
  }

  function styleToLine(st) {
    if (st === 'dashed') return 2;
    if (st === 'dotted') return 1;
    return 0;
  }

  function renderAllCharts() {
    ensureCharts();
    if (!state.mainChart || !state.candleSeries) return;

    const candles = state.candles || [];
    const pf = state.currency === 'USD'
      ? { type: 'price', precision: 2, minMove: 0.01 }
      : { type: 'price', precision: 0, minMove: 1 };

    state.candleSeries.applyOptions({ priceFormat: pf });
    state.candleSeries.setData(candles.map(c => ({
      time: c.time, open: c.open, high: c.high, low: c.low, close: c.close
    })));

    // 1. 이동평균선 (MA 1~5)
    for (let i = 0; i < 5; i++) {
      const key = `ma_${i}`;
      const lineCfg = state.indicators.ma[i];
      if (!state.indSeries[key]) {
        state.indSeries[key] = state.mainChart.addLineSeries({
          color: lineCfg.color, lineWidth: 1.4, priceFormat: pf
        });
      }
      if (state.indicators.enabled.ma && lineCfg.on && candles.length > 0) {
        state.indSeries[key].applyOptions({ color: lineCfg.color, priceFormat: pf });
        state.indSeries[key].setData(calcSMA(candles, lineCfg.period));
      } else {
        state.indSeries[key].setData([]);
      }
    }

    // 2. 엔벨로프
    const ev = state.indicators.envelope;
    ['env_up', 'env_mid', 'env_dn'].forEach((k) => {
      if (!state.indSeries[k]) {
        state.indSeries[k] = state.mainChart.addLineSeries({ priceFormat: pf });
      }
    });
    if (state.indicators.enabled.env && candles.length > 0) {
      const mid = calcSMA(candles, ev.period || 20);
      const ratio = (Number(ev.percent) || 10) / 100.0;
      state.indSeries.env_up.applyOptions({
        color: ev.upperColor || '#ef4444',
        lineStyle: styleToLine(ev.upperStyle),
        lineWidth: Number(ev.upperWidth) || 1.5,
        priceFormat: pf
      });
      state.indSeries.env_mid.applyOptions({
        color: ev.middleColor || '#f59e0b',
        lineStyle: styleToLine(ev.middleStyle),
        lineWidth: Number(ev.middleWidth) || 1.5,
        priceFormat: pf
      });
      state.indSeries.env_dn.applyOptions({
        color: ev.lowerColor || '#3b82f6',
        lineStyle: styleToLine(ev.lowerStyle),
        lineWidth: Number(ev.lowerWidth) || 1.5,
        priceFormat: pf
      });
      state.indSeries.env_up.setData(ev.showUpper !== false ? mid.map(m => ({ time: m.time, value: m.value * (1 + ratio) })) : []);
      state.indSeries.env_mid.setData(ev.showMiddle !== false ? mid : []);
      state.indSeries.env_dn.setData(ev.showLower !== false ? mid.map(m => ({ time: m.time, value: m.value * (1 - ratio) })) : []);
    } else {
      state.indSeries.env_up.setData([]);
      state.indSeries.env_mid.setData([]);
      state.indSeries.env_dn.setData([]);
    }

    // 3. Super Trend
    if (!state.indSeries.st) {
      state.indSeries.st = state.mainChart.addLineSeries({ lineWidth: 2, priceFormat: pf });
    }
    if (state.indicators.enabled.st && candles.length > 0) {
      state.indSeries.st.applyOptions({ priceFormat: pf });
      state.indSeries.st.setData(calcSuperTrend(candles, state.indicators.st.period || 10, state.indicators.st.multiplier || 3.0));
    } else {
      state.indSeries.st.setData([]);
    }

    // 4. 일목균형표
    const ic = state.indicators.ichimoku;
    ['ichi_conv', 'ichi_base', 'ichi_span1', 'ichi_span2'].forEach(k => {
      if (!state.indSeries[k]) state.indSeries[k] = state.mainChart.addLineSeries({ lineWidth: 1.2, priceFormat: pf });
    });
    if (state.indicators.enabled.ichimoku && candles.length > 0) {
      const resIchi = calcIchimoku(candles, ic.conversion || 9, ic.base || 26, ic.spanB || 52);
      state.indSeries.ichi_conv.applyOptions({ color: ic.convColor || '#ef4444', priceFormat: pf });
      state.indSeries.ichi_base.applyOptions({ color: ic.baseColor || '#3b82f6', priceFormat: pf });
      state.indSeries.ichi_span1.applyOptions({ color: ic.span1Color || '#10b981', lineStyle: 1, priceFormat: pf });
      state.indSeries.ichi_span2.applyOptions({ color: ic.span2Color || '#f59e0b', lineStyle: 1, priceFormat: pf });
      state.indSeries.ichi_conv.setData(ic.convOn !== false ? resIchi.conversion : []);
      state.indSeries.ichi_base.setData(ic.baseOn !== false ? resIchi.base : []);
      state.indSeries.ichi_span1.setData(ic.span1On !== false ? resIchi.spanA : []);
      state.indSeries.ichi_span2.setData(ic.span2On !== false ? resIchi.spanB : []);
    } else {
      ['ichi_conv', 'ichi_base', 'ichi_span1', 'ichi_span2'].forEach(k => state.indSeries[k].setData([]));
    }

    // 5. 거래량
    const volPane = document.getElementById('simVolumePane');
    if (state.indicators.enabled.vol && state.volSeries) {
      if (volPane) volPane.style.display = '';
      const upC = state.indicators.vol.upColor || '#ef4444';
      const dnC = state.indicators.vol.downColor || '#3b82f6';
      state.volSeries.setData(candles.map(c => ({
        time: c.time, value: c.volume || 0, color: c.close >= c.open ? upC : dnC
      })));
      state.volMaSeries.applyOptions({ color: state.indicators.vol.maColor || '#f59e0b' });
      state.volMaSeries.setData(
        state.indicators.vol.maOn === false ? [] : calcVolSMA(candles, state.indicators.vol.maPeriod || 20)
      );
      state.volChart.timeScale().fitContent();
    } else {
      if (volPane) volPane.style.display = 'none';
    }

    // 6. RSI
    const rsiPane = document.getElementById('simRsiPane');
    if (state.indicators.enabled.rsi && state.rsiSeries) {
      if (rsiPane) rsiPane.style.display = '';
      state.rsiSeries.applyOptions({ color: state.indicators.rsi.color || '#a855f7' });
      const rsiData = calcRSI(candles, state.indicators.rsi.period || 14);
      state.rsiSeries.setData(rsiData);
      const rsiLbl = document.getElementById('simRsiVal');
      if (rsiLbl && rsiData.length > 0) rsiLbl.textContent = rsiData[rsiData.length - 1].value.toFixed(1);
      state.rsiChart.timeScale().fitContent();
    } else {
      if (rsiPane) rsiPane.style.display = 'none';
    }

    state.mainChart.timeScale().fitContent();
    resizeCharts();
  }

  function syncIndicatorButtons() {
    document.querySelectorAll('#simIndToolbar .sim-ind-btn').forEach(btn => {
      const k = btn.getAttribute('data-ind');
      btn.classList.toggle('active', !!state.indicators.enabled[k]);
    });
  }

  // ── 시세 조회 ─────────────────────────────────────────────
  async function fetchSimChart(symbol, timeframe) {
    const sym = (symbol || state.symbol || '005930').trim();
    const tf = timeframe || state.timeframe || '1d';

    const titleEl = document.getElementById('simStockTitle');
    const searchBtnEl = document.getElementById('simSearchBtn');
    if (searchBtnEl) {
      searchBtnEl.disabled = true;
      searchBtnEl.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> 조회 중...';
    }
    if (titleEl) titleEl.textContent = `${sym} 불러오는 중...`;
    if (!state.candles || !state.candles.length) {
      showSimChartOverlay('loading', `'${sym}' 시세 데이터를 불러오는 중...`, '캔들·이동평균선·거래량·RSI를 준비하고 있습니다.', sym, tf);
    }

    const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timeoutId = controller ? setTimeout(() => controller.abort(), 20000) : null;
    try {
      const resp = await fetch(
        `/api/sim/chart?symbol=${encodeURIComponent(sym)}&timeframe=${encodeURIComponent(tf)}`,
        controller ? { signal: controller.signal } : undefined
      );
      if (timeoutId) clearTimeout(timeoutId);
      const rawText = await resp.text();
      let data = {};
      try {
        data = JSON.parse(rawText);
      } catch (_) {
        throw new Error(`서버 응답 오류 (${resp.status})`);
      }
      if (!resp.ok || data.error) {
        throw new Error(data.error || `조회 실패 (${resp.status})`);
      }

      const candles = Array.isArray(data.candles) ? data.candles : [];
      if (!candles.length) {
        throw new Error('해당 종목의 시세(캔들) 데이터가 비어 있습니다.');
      }

      const prevSymbol = state.symbol;
      state.symbol = data.symbol;
      state.name = data.name || data.symbol;
      state.market = data.market || 'KR';
      state.currency = data.currency || 'KRW';
      state.timeframe = tf;
      state.currentPrice = Number(data.current_price) || 0;
      state.changePct = Number(data.change_pct) || 0;
      state.candles = candles;

      if (state.account && state.account.holdings && state.account.holdings[state.symbol]) {
        state.account.holdings[state.symbol].lastPrice = state.currentPrice;
        saveAccount();
      }

      hideSimChartOverlay();
      updateHeaderQuoteUI(prevSymbol !== state.symbol);
      updateOrderEstimatedUI();
      updateAccountAndTablesUI();
      requestAnimationFrame(() => {
        renderAllCharts();
      });
      loadSimInsights();
    } catch (err) {
      if (timeoutId) clearTimeout(timeoutId);
      const msg = err && err.name === 'AbortError' ? '요청 시간 초과 (20초)' : (err && err.message ? err.message : '네트워크 오류');
      if (titleEl) titleEl.textContent = `${sym} (조회 실패)`;
      showSimToast(`'${sym}' 조회 실패: ${msg}`, 'error');
      showSimChartOverlay(
        'error',
        '종목 데이터를 불러오지 못했습니다.',
        `원인: ${msg}<br>영문 티커(예: AAPL) 또는 6자리 코드(예: 000660)로 다시 시도해 주세요.`,
        sym,
        tf
      );
    } finally {
      if (searchBtnEl) {
        searchBtnEl.disabled = false;
        searchBtnEl.innerHTML = '<i class="fa-solid fa-magnifying-glass"></i> 조회';
      }
    }
  }

  function updateHeaderQuoteUI(symbolChanged = false) {
    const titleEl = document.getElementById('simStockTitle');
    const marketEl = document.getElementById('simMarketTag');
    const priceEl = document.getElementById('simCurrentPrice');
    const chgEl = document.getElementById('simChangePct');

    if (titleEl) titleEl.textContent = `${state.name} (${state.symbol})`;
    if (marketEl) marketEl.textContent = state.market === 'US' ? 'US (USD)' : 'KRX';
    if (priceEl) priceEl.textContent = formatPriceByCurrency(state.currentPrice, state.currency);
    if (chgEl) {
      const sign = state.changePct > 0 ? '+' : '';
      chgEl.textContent = `${sign}${state.changePct.toFixed(2)}%`;
      chgEl.className = `sim-change-badge ${state.changePct >= 0 ? 'up' : 'down'}`;
    }

    const limitInp = document.getElementById('simOrderPriceInput');
    if (limitInp && (state.orderType === 'MARKET' || symbolChanged)) {
      limitInp.value = state.currency === 'USD' ? state.currentPrice.toFixed(2) : Math.round(state.currentPrice);
    }
  }

  // ── 계좌 · 주문 계산 및 체결 ──────────────────────────────
  function getOrderPrice() {
    if (state.orderType === 'LIMIT') {
      const inp = document.getElementById('simOrderPriceInput');
      const v = inp ? parseFloat(inp.value) : NaN;
      if (!isNaN(v) && v > 0) return v;
    }
    return state.currentPrice;
  }

  function priceToKrw(price, currency) {
    return currency === 'USD' ? price * state.exchangeRate : price;
  }

  function updateOrderEstimatedUI() {
    const qtyInp = document.getElementById('simOrderQtyInput');
    const estEl = document.getElementById('simOrderEstKrw');
    const qty = qtyInp ? (parseFloat(qtyInp.value) || 0) : 0;
    const price = getOrderPrice();
    const totalKrw = priceToKrw(price * qty, state.currency);
    if (estEl) estEl.textContent = formatKrw(totalKrw);
  }

  function applyRatioToQty(ratio) {
    const qtyInp = document.getElementById('simOrderQtyInput');
    if (!qtyInp || !state.account) return;

    const price = getOrderPrice();
    if (price <= 0) return;

    if (state.orderSide === 'BUY') {
      const unitKrw = priceToKrw(price, state.currency);
      const budget = state.account.cashKrw * ratio;
      const qty = state.currency === 'USD'
        ? Math.floor((budget / unitKrw) * 100) / 100
        : Math.floor(budget / unitKrw);
      qtyInp.value = qty > 0 ? qty : 0;
    } else {
      const holding = state.account.holdings[state.symbol];
      const heldQty = holding ? holding.qty : 0;
      const qty = state.currency === 'USD'
        ? Math.floor((heldQty * ratio) * 100) / 100
        : Math.floor(heldQty * ratio);
      qtyInp.value = qty > 0 ? qty : 0;
    }
    updateOrderEstimatedUI();
  }

  function executeOrder() {
    if (!state.account) return;
    const qtyInp = document.getElementById('simOrderQtyInput');
    const qty = qtyInp ? parseFloat(qtyInp.value) : 0;
    const price = getOrderPrice();

    if (!price || price <= 0) {
      alert('유효한 주문 가격이 없습니다. 먼저 종목 시세를 조회해 주세요.');
      return;
    }
    if (!qty || qty <= 0) {
      alert('주문 수량을 0보다 크게 입력해 주세요.');
      return;
    }

    const totalKrw = priceToKrw(price * qty, state.currency);
    const nowStr = new Date().toLocaleTimeString('ko-KR', { hour12: false });

    if (state.orderSide === 'BUY') {
      if (totalKrw > state.account.cashKrw + 1) {
        alert(`예수금이 부족합니다. (필요: ${formatKrw(totalKrw)} / 가능: ${formatKrw(state.account.cashKrw)})`);
        return;
      }
      state.account.cashKrw -= totalKrw;
      const existing = state.account.holdings[state.symbol];
      if (existing) {
        const newQty = existing.qty + qty;
        existing.avgPrice = ((existing.avgPrice * existing.qty) + (price * qty)) / newQty;
        existing.qty = newQty;
        existing.lastPrice = state.currentPrice;
      } else {
        state.account.holdings[state.symbol] = {
          symbol: state.symbol,
          name: state.name,
          market: state.market,
          currency: state.currency,
          qty,
          avgPrice: price,
          lastPrice: state.currentPrice
        };
      }
      state.account.trades.unshift({
        time: nowStr,
        side: '매수',
        orderType: state.orderType === 'LIMIT' ? '지정가' : '시장가',
        symbol: state.symbol,
        name: state.name,
        qty,
        price,
        currency: state.currency,
        amountKrw: Math.round(totalKrw),
        pnlKrw: null
      });
    } else {
      const existing = state.account.holdings[state.symbol];
      if (!existing || existing.qty < qty - 1e-6) {
        alert(`보유 수량이 부족합니다. (보유: ${existing ? existing.qty : 0})`);
        return;
      }
      const pnlKrw = priceToKrw((price - existing.avgPrice) * qty, state.currency);
      state.account.cashKrw += totalKrw;
      state.account.realizedPnlKrw += pnlKrw;
      existing.qty -= qty;
      if (existing.qty <= 1e-6) {
        delete state.account.holdings[state.symbol];
      }
      state.account.trades.unshift({
        time: nowStr,
        side: '매도',
        orderType: state.orderType === 'LIMIT' ? '지정가' : '시장가',
        symbol: state.symbol,
        name: state.name,
        qty,
        price,
        currency: state.currency,
        amountKrw: Math.round(totalKrw),
        pnlKrw: Math.round(pnlKrw)
      });
    }

    saveAccount();
    updateAccountAndTablesUI();
  }

  function updateAccountAndTablesUI() {
    if (!state.account) return;
    const holdingsList = Object.values(state.account.holdings || {});
    let evalValueKrw = 0;
    let unrealizedPnlKrw = 0;

    holdingsList.forEach(h => {
      const curP = (h.symbol === state.symbol && state.currentPrice > 0) ? state.currentPrice : (h.lastPrice || h.avgPrice);
      h.lastPrice = curP;
      evalValueKrw += priceToKrw(curP * h.qty, h.currency);
      unrealizedPnlKrw += priceToKrw((curP - h.avgPrice) * h.qty, h.currency);
    });

    let buyAmountKrw = 0;
    holdingsList.forEach(h => {
      buyAmountKrw += priceToKrw(h.avgPrice * h.qty, h.currency);
    });
    const totalAsset = state.account.cashKrw + evalValueKrw;
    const totalRetPct = buyAmountKrw > 0 ? (unrealizedPnlKrw / buyAmountKrw) * 100 : 0;

    const setTxt = (id, txt) => { const el = document.getElementById(id); if (el) el.textContent = txt; };
    setTxt('simAccTotalAsset', formatKrw(totalAsset));

    // [💼 내 잔고] 요약 카드 업데이트
    const balTotalPnlEl = document.getElementById('simBalTotalPnl');
    const balTotalRetEl = document.getElementById('simBalTotalRetPct');
    if (balTotalPnlEl) {
      balTotalPnlEl.textContent = `${unrealizedPnlKrw > 0 ? '+' : ''}${formatKrw(unrealizedPnlKrw)}`;
      balTotalPnlEl.style.color = unrealizedPnlKrw > 0 ? '#f87171' : (unrealizedPnlKrw < 0 ? '#60a5fa' : '#f8fafc');
    }
    if (balTotalRetEl) {
      balTotalRetEl.textContent = `${totalRetPct > 0 ? '+' : ''}${totalRetPct.toFixed(2)}%`;
      balTotalRetEl.style.color = totalRetPct > 0 ? '#f87171' : (totalRetPct < 0 ? '#60a5fa' : '#f8fafc');
    }
    setTxt('simBalBuyAmount', formatKrw(buyAmountKrw));
    const balRealEl = document.getElementById('simBalRealizedPnl');
    if (balRealEl) {
      const rp = state.account.realizedPnlKrw || 0;
      balRealEl.textContent = `${rp > 0 ? '+' : ''}${formatKrw(rp)}`;
      balRealEl.style.color = rp > 0 ? '#f87171' : (rp < 0 ? '#60a5fa' : '#f8fafc');
    }
    setTxt('simBalCashKrw', formatKrw(state.account.cashKrw));
    setTxt('simBalEvalAmount', formatKrw(evalValueKrw));
    setTxt('simBalEstimatedAsset', formatKrw(totalAsset));

    const balBody = document.getElementById('simBalanceTableBody');
    if (balBody) {
      if (holdingsList.length === 0) {
        balBody.innerHTML = '<tr><td colspan="4" class="sim-bal-empty">보유 중인 종목이 없습니다.</td></tr>';
      } else {
        balBody.innerHTML = holdingsList.map(h => {
          const buyKrw = priceToKrw(h.avgPrice * h.qty, h.currency);
          const evalKrw = priceToKrw(h.lastPrice * h.qty, h.currency);
          const pnlKrw = evalKrw - buyKrw;
          const retPct = buyKrw > 0 ? (pnlKrw / buyKrw) * 100 : 0;
          const clr = pnlKrw > 0 ? '#f87171' : (pnlKrw < 0 ? '#60a5fa' : '#e2e8f0');
          return `
            <tr class="sim-bal-row" data-sym="${h.symbol}">
              <td>
                <div class="sim-bal-cell-stack">
                  <span class="sim-bal-main">${h.name}</span>
                  <span class="sim-bal-sub">${h.symbol}</span>
                </div>
              </td>
              <td class="num">
                <div class="sim-bal-cell-stack">
                  <span class="sim-bal-main" style="color:${clr};">${pnlKrw > 0 ? '+' : ''}${formatKrw(pnlKrw)}</span>
                  <span class="sim-bal-sub" style="color:${clr};">${retPct > 0 ? '+' : ''}${retPct.toFixed(2)}%</span>
                </div>
              </td>
              <td class="num">
                <div class="sim-bal-cell-stack">
                  <span class="sim-bal-main">${h.qty}</span>
                  <span class="sim-bal-sub">${h.qty}</span>
                </div>
              </td>
              <td class="num">
                <div class="sim-bal-cell-stack">
                  <span class="sim-bal-main">${formatKrw(buyKrw)}</span>
                  <span class="sim-bal-sub">${formatKrw(evalKrw)}</span>
                </div>
              </td>
            </tr>
          `;
        }).join('');
        balBody.querySelectorAll('.sim-bal-row').forEach(tr => {
          tr.addEventListener('click', () => {
            const sym = tr.getAttribute('data-sym');
            if (sym) {
              fetchSimChart(sym, state.timeframe);
              const topEl = document.getElementById('simTradingView');
              if (topEl) topEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
          });
        });
      }
    }
    setTxt('simAccCash', formatKrw(state.account.cashKrw));
    setTxt('simAccHoldingsVal', formatKrw(evalValueKrw));

    const unrealEl = document.getElementById('simAccUnrealized');
    if (unrealEl) {
      unrealEl.textContent = `${unrealizedPnlKrw >= 0 ? '+' : ''}${formatKrw(unrealizedPnlKrw)}`;
      unrealEl.style.color = unrealizedPnlKrw >= 0 ? '#ef4444' : '#3b82f6';
    }
    const realEl = document.getElementById('simAccRealized');
    if (realEl) {
      const r = state.account.realizedPnlKrw || 0;
      realEl.textContent = `${r >= 0 ? '+' : ''}${formatKrw(r)}`;
      realEl.style.color = r >= 0 ? '#ef4444' : '#3b82f6';
    }

    const holdTbody = document.getElementById('simHoldingsBody');
    if (holdTbody) {
      if (holdingsList.length === 0) {
        holdTbody.innerHTML = '<tr><td colspan="5" style="text-align:center;color:#64748b;padding:14px;">보유 종목이 없습니다.</td></tr>';
      } else {
        holdTbody.innerHTML = holdingsList.map(h => {
          const pnl = priceToKrw((h.lastPrice - h.avgPrice) * h.qty, h.currency);
          const retPct = h.avgPrice > 0 ? ((h.lastPrice - h.avgPrice) / h.avgPrice) * 100 : 0;
          const clr = pnl >= 0 ? '#ef4444' : '#3b82f6';
          return `
            <tr class="sim-holding-row" data-sym="${h.symbol}">
              <td><strong>${h.name}</strong><br><small style="color:#94a3b8;">${h.symbol}</small></td>
              <td>${h.qty}</td>
              <td>${formatPriceByCurrency(h.avgPrice, h.currency)}</td>
              <td>${formatPriceByCurrency(h.lastPrice, h.currency)}</td>
              <td style="color:${clr};font-weight:700;">${retPct >= 0 ? '+' : ''}${retPct.toFixed(2)}%</td>
            </tr>
          `;
        }).join('');
        holdTbody.querySelectorAll('.sim-holding-row').forEach(tr => {
          tr.addEventListener('click', () => {
            const s = tr.getAttribute('data-sym');
            if (s) fetchSimChart(s, state.timeframe);
          });
        });
      }
    }

    const tradesTbody = document.getElementById('simTradesBody');
    if (tradesTbody) {
      const list = state.account.trades || [];
      if (list.length === 0) {
        tradesTbody.innerHTML = '<tr><td colspan="5" style="text-align:center;color:#64748b;padding:14px;">체결 내역이 없습니다.</td></tr>';
      } else {
        tradesTbody.innerHTML = list.slice(0, 50).map(t => {
          const sideClr = t.side === '매수' ? '#ef4444' : '#3b82f6';
          const pnlTxt = t.pnlKrw === null ? '-' : `${t.pnlKrw >= 0 ? '+' : ''}${formatKrw(t.pnlKrw)}`;
          return `
            <tr>
              <td>${t.time}</td>
              <td style="color:${sideClr};font-weight:700;">${t.side} (${t.orderType})</td>
              <td>${t.name}</td>
              <td>${t.qty} @ ${formatPriceByCurrency(t.price, t.currency)}</td>
              <td>${pnlTxt}</td>
            </tr>
          `;
        }).join('');
      }
    }
  }

  // ── 시드머니 설정 / 초기화 모달 ──────────────────────────
  function openSeedModal() {
    const modal = document.getElementById('simSeedModal');
    const inp = document.getElementById('simCustomSeedInput');
    if (inp && state.account) inp.value = state.account.initialCapital || 50000000;
    if (modal) modal.style.display = 'flex';
  }

  function closeSeedModal() {
    const modal = document.getElementById('simSeedModal');
    if (modal) modal.style.display = 'none';
  }

  function resetAccountWithSeed(seedAmount) {
    const seed = Math.max(100000, Math.round(Number(seedAmount) || 50000000));
    state.account = getDefaultAccount(seed);
    saveAccount();
    updateAccountAndTablesUI();
    updateOrderEstimatedUI();
    closeSeedModal();
  }

  // ── 이벤트 바인딩 ─────────────────────────────────────────

  async function refreshAllHeldPrices() {
    if (!state.account || !state.account.holdings) return;
    const syms = Object.keys(state.account.holdings);
    if (syms.length === 0) return;

    await Promise.all(syms.map(async (sym) => {
      try {
        const resp = await fetch(`/api/sim/chart?symbol=${encodeURIComponent(sym)}&timeframe=1d`);
        const d = await resp.json();
        if (resp.ok && d && d.current_price > 0 && state.account.holdings[sym]) {
          state.account.holdings[sym].lastPrice = Number(d.current_price);
        }
      } catch (e) {}
    }));
    saveAccount(false);
    updateAccountAndTablesUI();
  }

  let simFinChartInst = null;
  let simFinViewMode = 'quarterly'; // 'quarterly' | 'annual'
  let simFinCatMode = 'all'; // 'all' | 'income' | 'ratio'
  let simLastFinData = null;

  function formatSimFinAmount(val, currency) {
    if (val === null || val === undefined || isNaN(val)) return '-';
    const n = Number(val);
    const abs = Math.abs(n);
    const sign = n < 0 ? '-' : '';
    if (currency === 'KRW') {
      if (abs >= 1e12) return `${sign}${(abs / 1e12).toFixed(2)}조`;
      if (abs >= 1e8) return `${sign}${Math.round(abs / 1e8).toLocaleString()}억`;
      return `${sign}${Math.round(abs).toLocaleString()}원`;
    }
    if (abs >= 1e9) return `${sign}$${(abs / 1e9).toFixed(2)}B`;
    if (abs >= 1e6) return `${sign}$${(abs / 1e6).toFixed(1)}M`;
    return `${sign}$${abs.toLocaleString()}`;
  }

  function renderSimFinancialsContent(finPane, d, todayStr) {
    if (!finPane || !d) return;
    simLastFinData = d;
    const qList = Array.isArray(d.quarters) ? d.quarters.slice(-12) : [];
    let aList = Array.isArray(d.annual) ? d.annual : [];
    if (aList.length < 3 && qList.length > 0) {
      const byY = {};
      aList.forEach(a => { const y = String(a.year || a.quarter_label || '').slice(0, 4); if (/^\d{4}$/.test(y)) byY[y] = a; });
      const qAgg = {};
      qList.forEach(q => {
        const y = String(q.quarter_label || q.date || '').slice(0, 4);
        if (!/^\d{4}$/.test(y) || byY[y]) return;
        const e = qAgg[y] || (qAgg[y] = { year: y, count: 0, revenue: 0, operating_income: 0, net_income: 0, total_assets: 0, total_liabilities: 0, total_equity: 0, free_cash_flow: 0 });
        e.count++;
        e.revenue += Number(q.revenue || 0);
        e.operating_income += Number(q.operating_income || 0);
        e.net_income += Number(q.net_income || 0);
        e.free_cash_flow += Number(q.free_cash_flow || 0);
        if (q.total_assets) e.total_assets = Number(q.total_assets);
        if (q.total_liabilities) e.total_liabilities = Number(q.total_liabilities);
        if (q.total_equity) e.total_equity = Number(q.total_equity);
      });
      Object.keys(qAgg).forEach(y => {
        const e = qAgg[y];
        byY[y] = {
          quarter_label: e.count >= 4 ? `${y} 연간` : `${y} (${e.count}Q누적)`,
          revenue: e.revenue, operating_income: e.operating_income, net_income: e.net_income,
          op_margin: e.revenue > 0 ? (e.operating_income / e.revenue) * 100 : 0,
          net_margin: e.revenue > 0 ? (e.net_income / e.revenue) * 100 : 0,
          total_assets: e.total_assets, total_liabilities: e.total_liabilities, total_equity: e.total_equity,
          debt_ratio: e.total_equity > 0 ? (e.total_liabilities / e.total_equity) * 100 : 0,
          free_cash_flow: e.free_cash_flow,
          roe: e.total_equity > 0 ? (e.net_income / e.total_equity) * 100 : 0,
        };
      });
      aList = Object.keys(byY).sort().map(y => byY[y]).slice(-4);
    }
    const list = simFinViewMode === 'annual' ? aList : qList;
    const currency = d.currency || state.currency || 'KRW';
    const isUs = currency === 'USD' || (d.source && d.source.includes('SEC'));

    const latestTxt = d.latest_quarter ? `최신 실적: ${d.latest_quarter}` : '실적 공시 없음';
    let srcClass = 'sec';
    let srcTxt = 'SEC 공시 연동됨';
    if (!isUs) {
      if (d.dart_required) {
        srcClass = 'nodart';
        srcTxt = 'OpenDART 미등록';
      } else {
        srcClass = 'dart';
        srcTxt = 'OpenDART 연동됨';
      }
    }

    const dartBanner = (!isUs && d.dart_required)
      ? `<div class="sim-dart-warn-bar">
           <span>OpenDART API 키가 등록되지 않았습니다. (기본 요약 데이터 사용 중)</span>
           <button type="button" id="simOpenDartPrefBtn" class="sim-dart-pref-btn">🔑 OpenDART 키 설정하기</button>
         </div>`
      : '';

    const modeToggleHtml = `
      <div class="sim-fin-mode-tabs" id="simFinModeTabs">
        <button type="button" class="sim-fin-mode-btn ${simFinViewMode === 'quarterly' ? 'active' : ''}" data-fmode="quarterly">분기별 (최근 3년 · 12분기)</button>
        <button type="button" class="sim-fin-mode-btn ${simFinViewMode === 'annual' ? 'active' : ''}" data-fmode="annual">연간 (최근 3개년)</button>
      </div>
    `;

    if (!list.length) {
      finPane.innerHTML = `
        <div class="sim-fin-top-badges">
          <span class="cg-fin-badge">${latestTxt}</span>
          <span class="cg-fin-source-badge ${srcClass}">${srcTxt}</span>
          <span class="sim-fin-date-hint">기준일: ${todayStr}</span>
        </div>
        ${(() => {
          const valObj = d.valuation || {};
          const lq = qList.length ? qList[qList.length - 1] : (aList.length ? aList[aList.length - 1] : {});
          const fmtRatio = (v, sfx = '') => (v !== null && v !== undefined && !isNaN(Number(v)) && Number(v) !== 0) ? `${Number(v).toFixed(2)}${sfx}` : '-';
          const perStr = fmtRatio(valObj.per, '배');
          const pbrStr = fmtRatio(valObj.pbr, '배');
          const roeVal = valObj.roe !== null && valObj.roe !== undefined ? valObj.roe : lq.roe;
          const roeStr = fmtRatio(roeVal, '%');
          const debtVal = valObj.debt_ratio !== null && valObj.debt_ratio !== undefined ? valObj.debt_ratio : lq.debt_ratio;
          const debtStr = fmtRatio(debtVal, '%');
          const opmVal = valObj.op_margin !== null && valObj.op_margin !== undefined ? valObj.op_margin : lq.op_margin;
          const opmStr = fmtRatio(opmVal, '%');
          const fcfVal = valObj.free_cash_flow !== null && valObj.free_cash_flow !== undefined ? valObj.free_cash_flow : lq.free_cash_flow;
          const fcfStr = formatSimFinAmount(fcfVal, currency);
          return `
            <div class="mts-kv-grid">
              <div class="mts-kv-cell"><span>PER</span><strong>${perStr}</strong></div>
              <div class="mts-kv-cell"><span>PBR</span><strong>${pbrStr}</strong></div>
              <div class="mts-kv-cell"><span>ROE</span><strong>${roeStr}</strong></div>
              <div class="mts-kv-cell"><span>부채비율</span><strong>${debtStr}</strong></div>
              <div class="mts-kv-cell"><span>영업이익률</span><strong>${opmStr}</strong></div>
              <div class="mts-kv-cell"><span>잉여현금(FCF)</span><strong>${fcfStr}</strong></div>
            </div>
          `;
        })()}
        ${modeToggleHtml}
        ${dartBanner}
        <div class="sim-insight-empty">제공되는 재무제표가 없습니다.</div>
      `;
    } else {
      const allMetricRows = [
        { cat: 'income', bold: true, label: '매출액', fn: q => formatSimFinAmount(q.revenue, currency) },
        { cat: 'income', bold: true, label: '영업이익', fn: q => formatSimFinAmount(q.operating_income, currency) },
        { cat: 'income', bold: true, label: '당기순이익', fn: q => formatSimFinAmount(q.net_income, currency) },
        { cat: 'income', bold: false, label: '영업이익률', fn: q => (q.op_margin !== undefined && q.op_margin !== null) ? `${Number(q.op_margin).toFixed(1)}%` : '-' },
        { cat: 'income', bold: false, label: '순이익률', fn: q => (q.net_margin !== undefined && q.net_margin !== null) ? `${Number(q.net_margin).toFixed(1)}%` : '-' },
        { cat: 'ratio', bold: false, label: 'ROE', fn: q => (q.roe !== undefined && q.roe !== null && Number(q.roe) !== 0) ? `${Number(q.roe).toFixed(1)}%` : '-' },
        { cat: 'ratio', bold: false, label: '부채비율', fn: q => (q.debt_ratio !== undefined && q.debt_ratio !== null && Number(q.debt_ratio) !== 0) ? `${Number(q.debt_ratio).toFixed(1)}%` : '-' },
        { cat: 'ratio', bold: false, label: '잉여현금흐름(FCF)', fn: q => formatSimFinAmount(q.free_cash_flow, currency) },
        { cat: 'ratio', bold: false, label: '자산총계', fn: q => formatSimFinAmount(q.total_assets, currency) },
        { cat: 'ratio', bold: false, label: '부채총계', fn: q => formatSimFinAmount(q.total_liabilities, currency) }
      ];
      const metricRows = simFinCatMode === 'all' ? allMetricRows : allMetricRows.filter(r => r.cat === simFinCatMode);
      const catTabsHtml = `
        <div class="mts-fin-subtabs">
          <button type="button" class="mts-fin-cat-btn ${simFinCatMode === 'all' ? 'active' : ''}" data-fcat="all">전체 지표</button>
          <button type="button" class="mts-fin-cat-btn ${simFinCatMode === 'income' ? 'active' : ''}" data-fcat="income">손익·수익성</button>
          <button type="button" class="mts-fin-cat-btn ${simFinCatMode === 'ratio' ? 'active' : ''}" data-fcat="ratio">재무·현금흐름</button>
          <span class="mts-unit-hint">단위: ${currency === 'KRW' ? '조/억원' : '$M/$B'}</span>
        </div>
      `;

      finPane.innerHTML = `
        <div class="sim-fin-top-badges">
          <span class="cg-fin-badge">${latestTxt}</span>
          <span class="cg-fin-source-badge ${srcClass}">${srcTxt}</span>
          <span class="sim-fin-date-hint">기준일: ${todayStr}</span>
        </div>
        ${modeToggleHtml}
        ${catTabsHtml}
        ${dartBanner}
        <div style="height:220px;margin:10px 0 14px;">
          <canvas id="simFinChartCanvas"></canvas>
        </div>
        <div class="sim-fin-table-scroll">
          <table class="sim-fin-matrix-table">
            <thead>
              <tr>
                <th class="sim-sticky-col">지표 항목</th>
                ${list.map(q => `<th>${q.quarter_label || '-'}</th>`).join('')}
              </tr>
            </thead>
            <tbody>
              ${metricRows.map(mr => `
                <tr class="${mr.bold ? 'mts-key-row' : ''}">
                  <td class="sim-sticky-col"><strong>${mr.label}</strong></td>
                  ${list.map(q => `<td>${mr.fn(q)}</td>`).join('')}
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      `;

      if (typeof Chart !== 'undefined') {
        const ctx = document.getElementById('simFinChartCanvas')?.getContext('2d');
        if (ctx) {
          if (simFinChartInst) simFinChartInst.destroy();
          simFinChartInst = new Chart(ctx, {
            data: {
              labels: list.map(q => q.quarter_label || ''),
              datasets: [
                { type: 'bar', label: '매출액', data: list.map(q => q.revenue || 0), backgroundColor: '#3b82f6', borderRadius: 4, yAxisID: 'y' },
                { type: 'bar', label: '영업이익', data: list.map(q => q.operating_income || 0), backgroundColor: '#10b981', borderRadius: 4, yAxisID: 'y' },
                { type: 'bar', label: '당기순이익', data: list.map(q => q.net_income || 0), backgroundColor: '#a855f7', borderRadius: 4, yAxisID: 'y' },
                { type: 'line', label: '영업이익률(%)', data: list.map(q => Number(q.op_margin) || 0), borderColor: '#f59e0b', backgroundColor: '#f59e0b', tension: 0.25, yAxisID: 'y1' }
              ]
            },
            options: {
              responsive: true,
              maintainAspectRatio: false,
              plugins: { legend: { labels: { color: '#cbd5e1', font: { size: 11 } } } },
              scales: {
                x: {
                  ticks: { color: '#94a3b8', autoSkip: true, maxTicksLimit: 12, maxRotation: 40, font: { size: 10 } },
                  grid: { color: 'rgba(148,163,184,0.08)' }
                },
                y: { ticks: { color: '#94a3b8', callback: v => formatSimFinAmount(v, currency) }, grid: { color: 'rgba(148,163,184,0.08)' } },
                y1: { position: 'right', ticks: { color: '#f59e0b', callback: v => `${v}%` }, grid: { drawOnChartArea: false } }
              }
            }
          });
        }
      }
    }

    finPane.querySelectorAll('.sim-fin-mode-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        simFinViewMode = btn.getAttribute('data-fmode') || 'quarterly';
        renderSimFinancialsContent(finPane, simLastFinData, todayStr);
      });
    });
    finPane.querySelectorAll('.mts-fin-cat-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        simFinCatMode = btn.getAttribute('data-fcat') || 'all';
        renderSimFinancialsContent(finPane, simLastFinData, todayStr);
      });
    });

    const openDartBtn = document.getElementById('simOpenDartPrefBtn');
    if (openDartBtn) {
      openDartBtn.addEventListener('click', () => {
        if (window.QuantAiChat && typeof window.QuantAiChat.openSettingsModal === 'function') {
          window.QuantAiChat.openSettingsModal();
          const dartTab = document.querySelector('#settingsModalTabs .settings-tab-btn[data-settings-tab="dart"]');
          if (dartTab) dartTab.click();
        }
      });
    }
  }

  async function loadSimInsights() {
    const sym = state.symbol;
    const todayStr = new Date().toISOString().slice(0, 10);
    const metaEl = document.getElementById('simInsightMeta');
    const finPane = document.getElementById('simPaneFinancials');
    const newsPane = document.getElementById('simPaneNews');
    if (metaEl) metaEl.textContent = `${state.name} (${sym}) · 기준일 ${todayStr}`;

    const activeTab = document.querySelector('#simInsightTabs .sim-ptab-btn.active')?.getAttribute('data-itab') || 'financials';

    if (activeTab === 'financials' && finPane) {
      finPane.innerHTML = '<div class="sim-insight-empty"><i class="fa-solid fa-spinner fa-spin"></i> 최근 3년 재무제표 공시 데이터 조회 중...</div>';
      try {
        const dk = (window.QuantAiChat && typeof window.QuantAiChat.getOpenDartKey === 'function')
          ? window.QuantAiChat.getOpenDartKey()
          : (getSimStorage().getItem('cg_opendart_api_key') || getSimStorage().getItem('opendart_api_key') || '');
        const url = `/api/chart_game/financials?ticker=${encodeURIComponent(sym)}&date=${encodeURIComponent(todayStr)}&years=3&limit=12${dk ? `&dart_api_key=${encodeURIComponent(dk)}` : ''}`;
        const r = await fetch(url);
        const rawTxt = await r.text();
        if (rawTxt.trim().startsWith('<')) {
          throw new Error(`서버 응답 지연(HTTP ${r.status})`);
        }
        const cleanedTxt = rawTxt.replace(/\bNaN\b|\bInfinity\b|-Infinity\b/g, 'null');
        const d = JSON.parse(cleanedTxt);
        if (!r.ok || d.status === 'error') {
          throw new Error(d.message || `HTTP ${r.status}`);
        }
        renderSimFinancialsContent(finPane, d, todayStr);
      } catch (e) {
        console.warn('[SimFinancials] load error:', e);
        finPane.innerHTML = `<div class="sim-insight-empty">재무제표를 불러오지 못했습니다. (${e && e.message ? e.message : '응답 오류'}) <button type="button" id="simRetryFinBtn" class="sim-dart-pref-btn" style="margin-left:8px;">↻ 다시 시도</button></div>`;
        const retryBtn = document.getElementById('simRetryFinBtn');
        if (retryBtn) retryBtn.addEventListener('click', () => loadSimInsights());
      }
    }

    if (activeTab === 'news' && newsPane) {
      newsPane.innerHTML = '<div class="sim-insight-empty"><i class="fa-solid fa-spinner fa-spin"></i> 최신 뉴스 및 시황 수집 중...</div>';
      try {
        const aiCfg = (window.QuantAiChat && typeof window.QuantAiChat.getSettings === 'function')
          ? window.QuantAiChat.getSettings()
          : { provider: 'gemini', apiKey: '' };
        const r = await fetch('/api/chart_game/news_summary', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            ticker: sym,
            company_name: state.name,
            current_date: todayStr,
            days: 30,
            llm_provider: aiCfg.provider || 'gemini',
            llm_api_key: aiCfg.apiKey || ''
          })
        });
        const d = await r.json();
        const articles = d.articles || [];
        const bullets = d.bullets || [];
        const sentiment = d.sentiment || '중립';
        const sentCls = sentiment.includes('긍정') || sentiment.includes('호재') ? 'positive'
          : (sentiment.includes('부정') || sentiment.includes('악재') ? 'negative' : 'neutral');

        if (articles.length === 0 && bullets.length === 0) {
          newsPane.innerHTML = '<div class="sim-insight-empty">최근 관련 뉴스가 없습니다.</div>';
        } else {
          newsPane.innerHTML = `
            <div style="margin-bottom:10px;padding:10px 12px;border-radius:9px;background:rgba(15,23,42,0.7);border:1px solid rgba(148,163,184,0.16);">
              <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px;">
                <span class="cg-sentiment-badge ${sentCls}">${sentiment}</span>
                <strong style="font-size:0.84rem;color:#f8fafc;">${d.one_liner || `${state.name} 최근 30일 시황 요약`}</strong>
              </div>
              ${bullets.length ? `<ul style="padding-left:18px;margin:0;color:#cbd5e1;font-size:0.79rem;">${bullets.map(b => `<li>${b}</li>`).join('')}</ul>` : ''}
            </div>
            <div class="mts-news-toolbar">
              <div class="mts-news-filters" id="simNewsFilters">
                <button type="button" class="mts-nf-btn active" data-nfilter="all">전체</button>
                <button type="button" class="mts-nf-btn" data-nfilter="news">뉴스</button>
                <button type="button" class="mts-nf-btn" data-nfilter="notice">공시</button>
              </div>
              <button type="button" class="mts-nf-refresh" id="simNewsRefreshBtn" title="뉴스 새로고침"><i class="fa-solid fa-arrows-rotate"></i></button>
            </div>
            <div class="mts-news-list" id="simNewsCardsWrap">
              ${articles.map((a, idx) => {
                const isNotice = /공시|DART|SEC|보고서|8-K|10-Q|10-K/i.test(String(a.title || '') + String(a.source || ''));
                return `
                <a class="mts-news-card" data-ncat="${isNotice ? 'notice' : 'news'}" href="${a.link || '#'}" target="_blank" rel="noopener noreferrer">
                  <div class="mts-news-top">
                    ${idx < 3 ? '<span class="mts-ai-pill">✨ AI요약</span>' : ''}
                    <span class="mts-news-title">${a.title}</span>
                  </div>
                  <div class="mts-news-meta">
                    <span>${a.date || '-'}</span>
                    <span>${a.source || '뉴스'} <i class="fa-solid fa-arrow-up-right-from-square" style="font-size:0.65rem;opacity:0.7;"></i></span>
                  </div>
                </a>`;
              }).join('')}
            </div>
          `;
        }
        newsPane.querySelectorAll('#simNewsFilters .mts-nf-btn').forEach(btn => {
          btn.addEventListener('click', () => {
            newsPane.querySelectorAll('#simNewsFilters .mts-nf-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const f = btn.getAttribute('data-nfilter') || 'all';
            newsPane.querySelectorAll('#simNewsCardsWrap .mts-news-card').forEach(card => {
              card.style.display = (f === 'all' || card.getAttribute('data-ncat') === f) ? 'flex' : 'none';
            });
          });
        });
        const refBtn = document.getElementById('simNewsRefreshBtn');
        if (refBtn) refBtn.addEventListener('click', () => loadSimInsights());
      } catch (e) {
        newsPane.innerHTML = '<div class="sim-insight-empty">뉴스를 불러오지 못했습니다.</div>';
      }
    }
  }

  function bindEvents() {
    if (state.eventsBound) return;
    state.eventsBound = true;

    document.querySelectorAll('#simTradingView .mts-step-btn').forEach(sbtn => {
      if (sbtn.dataset.bound) return;
      sbtn.dataset.bound = '1';
      sbtn.addEventListener('click', () => {
        const targetId = sbtn.getAttribute('data-step-target');
        const dir = Number(sbtn.getAttribute('data-step') || 1);
        const inp = targetId ? document.getElementById(targetId) : null;
        if (!inp || inp.disabled) return;
        const cur = parseFloat(inp.value || '0') || 0;
        const delta = targetId === 'simOrderQtyInput' ? 1 : (cur >= 10000 ? 100 : (cur >= 1000 ? 10 : 1));
        const nextVal = Math.max(0, Number((cur + dir * delta).toFixed(2)));
        inp.value = String(nextVal);
        inp.dispatchEvent(new Event('input', { bubbles: true }));
      });
    });


    const simExpBtn = document.getElementById('simInsightExpandBtn');
    const simInsSec = document.getElementById('simInsightSection');
    if (simExpBtn && simInsSec && !simExpBtn.dataset.bound) {
      simExpBtn.dataset.bound = '1';
      simExpBtn.addEventListener('click', () => {
        const isFull = simInsSec.classList.toggle('mts-insight-fullscreen');
        simExpBtn.innerHTML = isFull
          ? '<i class="fa-solid fa-xmark"></i> <span>닫기</span>'
          : '<i class="fa-solid fa-up-right-and-down-left-from-center"></i> <span>크게 보기</span>';
      });
    }
    const simQb = document.getElementById('simMobileQuickBar');
    if (simQb && !simQb.dataset.bound) {
      simQb.dataset.bound = '1';
      simQb.querySelectorAll('.mts-qb-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          simQb.querySelectorAll('.mts-qb-btn').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          const t = btn.getAttribute('data-target') || 'chart';
          const rootView = document.getElementById('simTradingView');
          if (rootView) rootView.setAttribute('data-mobile-view', t);
          if (t === 'financials' || t === 'news') {
            const tabBtn = document.querySelector(`#simInsightTabs .sim-ptab-btn[data-itab="${t}"]`);
            if (tabBtn) tabBtn.click();
          }
          window.scrollTo({ top: 0, behavior: 'smooth' });
        });
      });
    }

    const searchInput = document.getElementById('simSymbolInput');
    const searchBtn = document.getElementById('simSearchBtn');
    if (searchBtn && searchInput) {
      searchBtn.addEventListener('click', () => {
        if (searchInput.value.trim()) fetchSimChart(searchInput.value.trim(), state.timeframe);
      });
      searchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          const drop = document.getElementById('simSuggestDropdown');
          if (drop) drop.style.display = 'none';
          if (searchInput.value.trim()) fetchSimChart(searchInput.value.trim(), state.timeframe);
        }
      });

      const simParent = searchInput.parentElement;
      if (simParent) {
        if (getComputedStyle(simParent).position === 'static') simParent.style.position = 'relative';
        const simDrop = document.createElement('div');
        simDrop.id = 'simSuggestDropdown';
        simDrop.className = 'ss-suggest-dropdown';
        simDrop.style.display = 'none';
        simParent.appendChild(simDrop);
        let simSuggestTimer = null;
        searchInput.addEventListener('input', () => {
          if (simSuggestTimer) clearTimeout(simSuggestTimer);
          const q = (searchInput.value || '').trim();
          if (!q) { simDrop.style.display = 'none'; return; }
          simSuggestTimer = setTimeout(async () => {
            try {
              let arr = [];
              try {
                const r = await fetch(`/api/stock-seasonality/suggest?q=${encodeURIComponent(q)}`);
                const d = await r.json();
                arr = Array.isArray(d.suggestions) ? d.suggestions : [];
              } catch (_) {}
              if (!arr.length) {
                try {
                  const r2 = await fetch(`/api/search_ticker?q=${encodeURIComponent(q)}`);
                  const d2 = await r2.json();
                  if (d2 && d2.status === 'success' && Array.isArray(d2.results)) {
                    arr = d2.results.map((it) => ({
                      ticker: it.symbol,
                      code: (it.symbol || '').split('.')[0],
                      name: it.name || it.symbol,
                      market_label: it.category || ''
                    }));
                  }
                } catch (_) {}
              }
              if (!arr.length) { simDrop.style.display = 'none'; return; }
              simDrop.innerHTML = arr.map((it) => {
                const c = it.code || it.ticker || '';
                const m = it.market_label || it.market || '';
                return `<div class="ss-suggest-item" data-tk="${it.ticker}"><span><strong>${it.name}</strong> <span style="font-size:0.76rem;color:#94a3b8;">(${c}${m ? ' · ' + m : ''})</span></span><span class="ss-ticker-pill">${it.ticker}</span></div>`;
              }).join('');
              simDrop.style.display = 'block';
              simDrop.querySelectorAll('.ss-suggest-item').forEach((row) => {
                row.addEventListener('click', () => {
                  const tk = row.getAttribute('data-tk') || '';
                  searchInput.value = tk;
                  simDrop.style.display = 'none';
                  if (tk) fetchSimChart(tk, state.timeframe);
                });
              });
            } catch (err) {
              simDrop.style.display = 'none';
            }
          }, 180);
        });
        document.addEventListener('click', (e) => {
          if (e.target !== searchInput && !simDrop.contains(e.target)) simDrop.style.display = 'none';
        });
      }
    }

    // 말머리 스타일 분봉 드롭다운 + 일/주/월봉
    const minBtn = document.getElementById('simMinuteBtn');
    const minMenu = document.getElementById('simMinuteMenu');
    const tfBtns = document.querySelectorAll('#simTimeframeBar .sim-tf-btn');

    if (minBtn && minMenu) {
      minBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpen = minMenu.style.display === 'block';
        minMenu.style.display = isOpen ? 'none' : 'block';
      });
      minMenu.querySelectorAll('.sim-minute-opt').forEach(opt => {
        opt.addEventListener('click', () => {
          const tf = opt.getAttribute('data-tf');
          const lbl = opt.textContent.trim();
          minBtn.innerHTML = `${lbl} <i class="fa-solid fa-chevron-down"></i>`;
          tfBtns.forEach(b => b.classList.remove('active'));
          minBtn.classList.add('active');
          minMenu.style.display = 'none';
          fetchSimChart(state.symbol, tf);
        });
      });
      document.addEventListener('click', (e) => {
        if (!minBtn.contains(e.target) && !minMenu.contains(e.target)) {
          minMenu.style.display = 'none';
        }
      });
    }

    tfBtns.forEach(btn => {
      if (btn.id === 'simMinuteBtn') return;
      btn.addEventListener('click', () => {
        const tf = btn.getAttribute('data-tf');
        tfBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        if (minBtn) minBtn.innerHTML = '분봉 <i class="fa-solid fa-chevron-down"></i>';
        fetchSimChart(state.symbol, tf);
      });
    });

    // 10초 자동 갱신 토글
    const autoChk = document.getElementById('simAutoRefreshToggle');
    if (autoChk) {
      autoChk.addEventListener('change', () => {
        state.autoRefresh = autoChk.checked;
        if (state.refreshTimer) {
          clearInterval(state.refreshTimer);
          state.refreshTimer = null;
        }
        if (state.autoRefresh) {
          state.refreshTimer = setInterval(() => {
            const pane = document.getElementById('paneSimTrading');
            if (pane && pane.style.display !== 'none') {
              syncLiveExchangeRate();
      fetchSimChart(state.symbol, state.timeframe);
      refreshAllHeldPrices();
            }
          }, 10000);
        }
      });
    }

    // 지표 토글 & [보조지표 설정] 버튼
    document.querySelectorAll('#simIndToolbar .sim-ind-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const k = btn.getAttribute('data-ind');
        state.indicators.enabled[k] = !state.indicators.enabled[k];
        syncIndicatorButtons();
        renderAllCharts();
      });
    });

    const openIndBtn = document.getElementById('simOpenIndSettingsBtn');
    if (openIndBtn) {
      openIndBtn.addEventListener('click', () => {
        if (window.QuantAiChat && typeof window.QuantAiChat.openSettingsModal === 'function') {
          window.QuantAiChat.openSettingsModal();
          const cgTab = document.querySelector('#settingsModalTabs .settings-tab-btn[data-settings-tab="cg"]');
          if (cgTab) cgTab.click();
        }
      });
    }

    // 주문 매수/매도 & 시장가/지정가
    document.querySelectorAll('#simOrderSideTabs .sim-side-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        state.orderSide = btn.getAttribute('data-side');
        document.querySelectorAll('#simOrderSideTabs .sim-side-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const execBtn = document.getElementById('simExecuteOrderBtn');
        if (execBtn) {
          execBtn.textContent = state.orderSide === 'BUY' ? '매수 주문 실행' : '매도 주문 실행';
          execBtn.className = `sim-exec-btn ${state.orderSide === 'BUY' ? 'buy' : 'sell'}`;
        }
        updateOrderEstimatedUI();
      });
    });

    document.querySelectorAll('#simOrderTypeTabs .sim-type-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        state.orderType = btn.getAttribute('data-otype');
        document.querySelectorAll('#simOrderTypeTabs .sim-type-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const priceInp = document.getElementById('simOrderPriceInput');
        if (priceInp) {
          priceInp.disabled = state.orderType === 'MARKET';
          if (state.orderType === 'MARKET') {
            priceInp.value = state.currency === 'USD' ? state.currentPrice.toFixed(2) : Math.round(state.currentPrice);
          }
        }
        updateOrderEstimatedUI();
      });
    });

    const qtyInp = document.getElementById('simOrderQtyInput');
    const priceInp = document.getElementById('simOrderPriceInput');
    const fxInp = document.getElementById('simFxRateInput');
    if (qtyInp) qtyInp.addEventListener('input', updateOrderEstimatedUI);
    if (priceInp) priceInp.addEventListener('input', updateOrderEstimatedUI);
    if (fxInp) {
      fxInp.addEventListener('input', () => {
        const v = parseFloat(fxInp.value);
        if (!isNaN(v) && v > 100) {
          state.exchangeRate = v;
          updateOrderEstimatedUI();
          updateAccountAndTablesUI();
        }
      });
    }

    document.querySelectorAll('#simRatioGroup .sim-ratio-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const r = parseFloat(btn.getAttribute('data-ratio') || '0.1');
        applyRatioToQty(r);
      });
    });

    const execBtn = document.getElementById('simExecuteOrderBtn');
    if (execBtn) execBtn.addEventListener('click', executeOrder);

    // 보유종목 / 체결내역 탭 전환
    document.querySelectorAll('#simPortfolioTabs .sim-ptab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-ptab');
        document.querySelectorAll('#simPortfolioTabs .sim-ptab-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const hPane = document.getElementById('simHoldingsPane');
        const tPane = document.getElementById('simTradesPane');
        if (hPane) hPane.style.display = target === 'holdings' ? 'block' : 'none';
        if (tPane) tPane.style.display = target === 'trades' ? 'block' : 'none';
      });
    });

    // 초기화 & 시드 모달
    const resetBtn = document.getElementById('simResetBtn');
    const closeSeedBtn = document.getElementById('simCloseSeedModalBtn');
    const confirmSeedBtn = document.getElementById('simConfirmSeedBtn');
    if (resetBtn) resetBtn.addEventListener('click', openSeedModal);
    if (closeSeedBtn) closeSeedBtn.addEventListener('click', closeSeedModal);
    document.querySelectorAll('.sim-seed-preset').forEach(btn => {
      btn.addEventListener('click', () => {
        const inp = document.getElementById('simCustomSeedInput');
        if (inp) inp.value = btn.getAttribute('data-seed');
      });
    });
    if (confirmSeedBtn) {
      confirmSeedBtn.addEventListener('click', () => {
        const inp = document.getElementById('simCustomSeedInput');
        resetAccountWithSeed(inp ? inp.value : 50000000);
      });
    }

    window.addEventListener('resize', resizeCharts);
    if (typeof ResizeObserver !== 'undefined') {
      const stageEl = document.querySelector('#simTradingView .sim-chart-stage');
      const paneEl = document.getElementById('paneSimTrading');
      const ro = new ResizeObserver(() => {
        requestAnimationFrame(() => {
          resizeCharts();
          if (state.mainChart) state.mainChart.timeScale().fitContent();
        });
      });
      if (stageEl) ro.observe(stageEl);
      if (paneEl) ro.observe(paneEl);
    }
    document.querySelectorAll('#simInsightTabs .sim-ptab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-itab');
        document.querySelectorAll('#simInsightTabs .sim-ptab-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const finP = document.getElementById('simPaneFinancials');
        const newsP = document.getElementById('simPaneNews');
        if (finP) finP.style.display = target === 'financials' ? 'block' : 'none';
        if (newsP) newsP.style.display = target === 'news' ? 'block' : 'none';
        loadSimInsights();
      });
    });

    const balRefBtn = document.getElementById('simBalRefreshBtn');
    const balCashRefBtn = document.getElementById('simBalCashRefreshIcon');
    [balRefBtn, balCashRefBtn].forEach(b => {
      if (b) b.addEventListener('click', refreshAllHeldPrices);
    });

    window.addEventListener('sb-auth-changed', () => {
      if (state.initialized) {
        loadAccount();
        updateAccountAndTablesUI();
        refreshAllHeldPrices();
      }
    });

    window.addEventListener('opendart-key-updated', () => {
      if (state.initialized) loadSimInsights();
    });

    window.addEventListener('cg-indicator-prefs-updated', () => {
      loadHtsIndicatorPrefs();
      syncIndicatorButtons();
      renderAllCharts();
    });
  }

  window.openSimTradingSymbol = function (symbol) {
    const sym = String(symbol || '').trim();
    if (!sym) return;
    state.symbol = sym;
    const inp = document.getElementById('simSymbolInput');
    if (inp) inp.value = sym;
    if (!state.initialized) {
      window.initSimTradingIfNeeded();
    } else {
      fetchSimChart(sym, state.timeframe);
    }
  };

  async function syncLiveExchangeRate() {
    try {
      const resp = await fetch('/api/fx_rate');
      if (!resp.ok) return;
      const data = await resp.json();
      const rate = Number(data && data.rate);
      if (rate && rate > 800 && rate < 2500) {
        state.exchangeRate = rate;
        const fxInp = document.getElementById('simFxRateInput');
        if (fxInp) fxInp.value = String(rate);
        updateOrderEstimatedUI();
        updateAccountAndTablesUI();
      }
    } catch (e) {}
  }

  document.addEventListener('DOMContentLoaded', () => {
    bindEvents();
    const pane = document.getElementById('paneSimTrading');
    if (pane && pane.style && pane.style.display !== 'none') {
      window.initSimTradingIfNeeded();
    }
  });

  window.initSimTradingIfNeeded = function () {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        if (!state.initialized) {
          const hadAccount = loadAccount();
          loadHtsIndicatorPrefs();
          bindEvents();
          syncIndicatorButtons();
          updateAccountAndTablesUI();
          state.initialized = true;
          if (!hadAccount) {
            openSeedModal();
          }
          syncLiveExchangeRate();
          fetchSimChart(state.symbol, state.timeframe);
        } else {
          loadHtsIndicatorPrefs();
          syncIndicatorButtons();
          if (!state.candles || !state.candles.length) {
            fetchSimChart(state.symbol, state.timeframe);
          } else {
            resizeCharts();
            renderAllCharts();
          }
        }
      });
    });
  };
})();

window.addEventListener('mq-lang-changed', () => {
  if (window.QuantI18n) {
    window.QuantI18n.applyDomTranslations(document.getElementById('paneSimTrading'));
  }
});
