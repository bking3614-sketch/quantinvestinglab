/**
 * screener.js - [🔍 통합 스크리너] 7대 아코디언 필터, 추천 프리셋, 정렬 가능한 결과 테이블 & 모의투자 차트 연동
 */
(function () {
  'use strict';

  const PRESET_STORAGE_KEY = 'mq_custom_screener_presets_v1';
  let initialized = false;

  const state = {
    stocks: [],
    sortKey: 'vcp_score',
    sortDir: 'desc',
    loading: false,
  };

  const RECOMMENDED_PRESETS = {
    minervini_vcp: {
      label: '🔥 미너비니 VCP 돌파 임박',
      filters: {
        mtt: 'PASS',
        rs_12m_min: 80,
        vcp_score_min: 75,
        vcp_taper: 'PASS',
        vcp_pivot_pct_min: -5,
        vcp_volume_ratio_max: 0.8,
      },
    },
    oneil_cup: {
      label: '🏆 오닐 컵 위드 핸들',
      filters: {
        rs_12m_min: 80,
        high_52w_gap_max: 15,
        cup_recovery_min: 0.85,
        handle_depth_max: 0.12,
        q_rev_yoy_min: 20,
        q_op_yoy_min: 20,
      },
    },
    turnaround_flow: {
      label: '💰 실적 흑자전환 + 쌍끌이 수급',
      filters: {
        q_op_turnaround_yoy: true,
        foreign_5d_min: 0.01,
        inst_5d_min: 0.01,
        trading_val_min: 100,
      },
    },
    quality_magic: {
      label: '💎 퀄리티 마법공식+',
      filters: {
        profit_only_4q: true,
        roe_min: 15,
        debt_ratio_max: 100,
        per_max: 15,
      },
    },
  };

  const FIELD_LABELS = {
    market: '시장',
    industry_query: '업종',
    mcap_min: '시가총액 최소(억)',
    mcap_max: '시가총액 최대(억)',
    strategy_room: '전략실 편입',
    rs_12m_min: 'RS 12M 최소',
    rs_12m_max: 'RS 12M 최대',
    rs_6m_min: 'RS 6M 최소',
    rs_6m_max: 'RS 6M 최대',
    rs_3m_min: 'RS 3M 최소',
    rs_3m_max: 'RS 3M 최대',
    rs_1m_min: 'RS 1M 최소',
    rs_1m_max: 'RS 1M 최대',
    mtt: 'MTT 트렌드 템플릿',
    high_52w_gap_max: '52주 고점갭 최대(%)',
    low_52w_up_min: '52주 저점대비 최소(%)',
    ath_gap_max: 'ATH 대비 최대(%)',
    ret_8w_min: '8주 상승률 최소(%)',
    drawdown_from_peak_max: '고점 대비 낙폭 최대(%)',
    trading_val_min: '거래대금 최소(억)',
    trading_val_ratio_min: '거래대금 비율 최소(배)',
    trading_val_ratio_max: '거래대금 비율 최대(배)',
    vol_prev_day_pct_min: '전일거래량대비 최소(%)',
    foreign_5d_min: '외국인 5일 최소(억)',
    foreign_5d_max: '외국인 5일 최대(억)',
    inst_5d_min: '기관 5일 최소(억)',
    inst_5d_max: '기관 5일 최대(억)',
    pension_5d_min: '연기금 5일 최소(억)',
    pension_5d_max: '연기금 5일 최대(억)',
    private_fund_5d_min: '사모펀드 5일 최소(억)',
    private_fund_5d_max: '사모펀드 5일 최대(억)',
    foreign_exhaust_min: '외인소진율 최소(%)',
    foreign_exhaust_max: '외인소진율 최대(%)',
    credit_ratio_max: '신용비율 최대(%)',
    float_ratio_min: '유통비율 최소(%)',
    float_ratio_max: '유통비율 최대(%)',
    foreign_consec_days_min: '외국인 연속순매수(일)',
    inst_consec_days_min: '기관 연속순매수(일)',
    per_min: 'PER 최소',
    per_max: 'PER 최대',
    fwd_per_min: '예상PER 최소',
    fwd_per_max: '예상PER 최대',
    pbr_min: 'PBR 최소',
    pbr_max: 'PBR 최대',
    psr_min: 'PSR 최소',
    psr_max: 'PSR 최대',
    peg_min: 'PEG 최소',
    peg_max: 'PEG 최대',
    por_min: 'POR 최소',
    por_max: 'POR 최대',
    div_yield_min: '배당수익률 최소(%)',
    roe_min: 'ROE 최소(%)',
    opm_4q_min: '영업이익률(4Q) 최소(%)',
    debt_ratio_max: '부채비율 최대(%)',
    profit_only_4q: '흑자 기업만(4개 분기)',
    eps_change_min: 'EPS 변화율 최소(%)',
    eps_change_max: 'EPS 변화율 최대(%)',
    revenue_min: '매출액 최소(억)',
    fwd_eps_growth_min: '예상 EPS 성장 최소(%)',
    fwd_per_discount_max: '예상PER 할인율 최대(%)',
    q_rev_yoy_min: '분기 매출 YoY 최소(%)',
    q_rev_yoy_max: '분기 매출 YoY 최대(%)',
    q_rev_qoq_min: '분기 매출 QoQ 최소(%)',
    q_rev_qoq_max: '분기 매출 QoQ 최대(%)',
    q_op_yoy_min: '분기 영업이익 YoY 최소(%)',
    q_op_yoy_max: '분기 영업이익 YoY 최대(%)',
    q_op_qoq_min: '분기 영업이익 QoQ 최소(%)',
    q_op_qoq_max: '분기 영업이익 QoQ 최대(%)',
    q_eps_yoy_min: '분기 EPS YoY 최소(%)',
    q_eps_yoy_max: '분기 EPS YoY 최대(%)',
    q_eps_qoq_min: '분기 EPS QoQ 최소(%)',
    q_eps_qoq_max: '분기 EPS QoQ 최대(%)',
    q_opm_min: '분기 영업이익률 최소(%)',
    q_opm_yoy_min: '영업이익률 YoY 최소(%p)',
    q_opm_qoq_min: '영업이익률 QoQ 최소(%p)',
    q_profit_only: '최근 분기 흑자만',
    q_op_turnaround_yoy: '영업이익 흑자전환(전년동기)',
    q_op_turnaround_qoq: '영업이익 흑자전환(직전분기)',
    vcp_score_min: 'VCP 점수 최소',
    vcp_waves_min: '수축 파동 최소(회)',
    vcp_last_contr_max: '마지막 수축 최대(%)',
    vcp_pivot_pct_min: '피봇 대비 최소(%)',
    vcp_taper: '수축 점감(T1>T2>T3)',
    vcp_volat_ratio_max: '변동성 수축비 최대',
    vcp_volume_ratio_max: '거래량 수축비 최대',
    vcp_hl_ratio_max: '고저폭 수축비 최대',
    vcp_consec_days_min: '연속 수축일 최소',
    cup_recovery_min: '컵 회복률 최소',
    cup_depth_max: '컵 조정폭 최대',
    handle_depth_max: '핸들 깊이 최대',
    ipo_days_max: '상장 후 경과일 최대(일)',
    ipo_gap_max: '상장가 대비 갭 최대(%)',
  };

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function collectScreenerFilters() {
    const view = document.getElementById('screenerView');
    if (!view) return {};
    const payload = {};

    view.querySelectorAll('.scr-pill-group[data-filter]').forEach((grp) => {
      const key = grp.getAttribute('data-filter');
      const activeBtn = grp.querySelector('.scr-pill.active');
      if (key && activeBtn) {
        const val = activeBtn.getAttribute('data-val');
        if (val && val !== 'ALL') payload[key] = val;
      }
    });

    view.querySelectorAll('[data-key]').forEach((inp) => {
      const key = inp.getAttribute('data-key');
      if (!key) return;
      if (inp.type === 'checkbox') {
        if (inp.checked) payload[key] = true;
      } else {
        const val = String(inp.value || '').trim();
        if (val !== '') {
          payload[key] = inp.type === 'number' ? Number(val) : val;
        }
      }
    });

    return payload;
  }

  function applyScreenerFiltersToUI(filters) {
    const view = document.getElementById('screenerView');
    if (!view) return;
    const data = filters || {};

    view.querySelectorAll('.scr-pill-group[data-filter]').forEach((grp) => {
      const key = grp.getAttribute('data-filter');
      const targetVal = data[key] || 'ALL';
      grp.querySelectorAll('.scr-pill').forEach((btn) => {
        btn.classList.toggle('active', btn.getAttribute('data-val') === targetVal);
      });
    });

    view.querySelectorAll('[data-key]').forEach((inp) => {
      const key = inp.getAttribute('data-key');
      if (!key) return;
      if (inp.type === 'checkbox') {
        inp.checked = Boolean(data[key]);
      } else {
        inp.value = data[key] !== undefined && data[key] !== null ? String(data[key]) : '';
      }
    });

    updateActiveCountBadge();
  }

  function updateActiveCountBadge() {
    const active = collectScreenerFilters();
    const count = Object.keys(active).length;
    const desktopBadge = document.getElementById('scrActiveCountBadge');
    const mobileBadge = document.getElementById('scrActiveCountMobile');
    if (desktopBadge) desktopBadge.textContent = `${count}개 적용`;
    if (mobileBadge) mobileBadge.textContent = String(count);
    return active;
  }

  function renderActiveSummary() {
    const active = updateActiveCountBadge();
    const entries = Object.entries(active);
    const chipsEl = document.getElementById('scrActiveChips');
    const countEl = document.getElementById('scrSummaryCount');
    const timeEl = document.getElementById('scrLastAppliedAt');

    if (countEl) countEl.textContent = String(entries.length);
    if (timeEl) {
      const now = new Date();
      timeEl.textContent = `적용 시각 ${now.toTimeString().slice(0, 8)}`;
    }

    if (!chipsEl) return;
    if (entries.length === 0) {
      chipsEl.innerHTML = '<span class="scr-empty-hint">적용된 조건이 없습니다. 전체 종목이 대상입니다.</span>';
      return;
    }

    chipsEl.innerHTML = entries
      .map(([k, v]) => {
        const label = escapeHtml(FIELD_LABELS[k] || k);
        const valText = v === true ? '예' : escapeHtml(v);
        return `<span class="scr-active-chip"><strong>${label}</strong>: ${valText}</span>`;
      })
      .join('');
  }

  function loadLocalPresets() {
    try {
      const raw = localStorage.getItem(PRESET_STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : {};
      return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
    } catch (e) {
      return {};
    }
  }

  function mergePresetsWithRemote() {
    const localMap = loadLocalPresets();
    const remoteMap =
      window.sbUser &&
      window.sbUser.user_metadata &&
      window.sbUser.user_metadata.mq_custom_screener_presets &&
      typeof window.sbUser.user_metadata.mq_custom_screener_presets === 'object'
        ? window.sbUser.user_metadata.mq_custom_screener_presets
        : {};
    const merged = { ...remoteMap, ...localMap };
    try {
      localStorage.setItem(PRESET_STORAGE_KEY, JSON.stringify(merged));
    } catch (e) {}
    return merged;
  }

  function savePresets(presetsMap) {
    try {
      localStorage.setItem(PRESET_STORAGE_KEY, JSON.stringify(presetsMap));
    } catch (e) {}

    if (
      window.sbClient &&
      window.sbUser &&
      window.sbClient.auth &&
      typeof window.sbClient.auth.updateUser === 'function'
    ) {
      window.sbClient.auth
        .updateUser({ data: { mq_custom_screener_presets: presetsMap } })
        .catch(() => {});
    }
  }

  function updateSyncBadge() {
    const badge = document.getElementById('scrPresetSyncBadge');
    if (!badge) return;
    badge.textContent = window.sbUser ? '클라우드 동기화' : '로컬 저장';
  }

  function renderPresetListInto(containerId) {
    const listEl = document.getElementById(containerId);
    if (!listEl) return;
    const presets = mergePresetsWithRemote();
    const names = Object.keys(presets);

    if (names.length === 0) {
      listEl.innerHTML = '<span class="scr-preset-empty">저장된 프리셋이 없습니다.</span>';
      return;
    }

    listEl.innerHTML = '';
    names.forEach((name) => {
      const chip = document.createElement('div');
      chip.className = 'scr-preset-chip';
      chip.title = `'${name}' 프리셋 불러오기 및 실행`;

      const titleSpan = document.createElement('span');
      titleSpan.textContent = name;
      titleSpan.addEventListener('click', () => {
        clearRecommendedActive();
        applyScreenerFiltersToUI(presets[name]);
        runScreenerSearch();
      });

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'scr-preset-del';
      delBtn.innerHTML = '<i class="fa-solid fa-xmark"></i>';
      delBtn.title = '삭제';
      delBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const next = mergePresetsWithRemote();
        delete next[name];
        savePresets(next);
        renderAllPresetLists();
      });

      chip.appendChild(titleSpan);
      chip.appendChild(delBtn);
      listEl.appendChild(chip);
    });
  }

  function renderAllPresetLists() {
    updateSyncBadge();
    renderPresetListInto('scrPresetList');
    renderPresetListInto('scrWorkspacePresetList');
  }

  function clearRecommendedActive() {
    document.querySelectorAll('#scrRecommendedPresets .scr-rec-chip').forEach((btn) => {
      btn.classList.remove('active');
    });
  }

  function openStockInSimTrading(ticker) {
    const playgroundBtn = document.getElementById('tabBtnPlaygroundGroup');
    const simTabBtn = document.getElementById('tabBtnSimTrading');

    if (simTabBtn) {
      simTabBtn.click();
    } else if (playgroundBtn) {
      playgroundBtn.click();
    }

    setTimeout(() => {
      if (typeof window.openSimTradingSymbol === 'function') {
        window.openSimTradingSymbol(ticker);
      } else {
        const inp = document.getElementById('simSearchInput');
        const btn = document.getElementById('simSearchBtn');
        if (inp) inp.value = ticker;
        if (btn) btn.click();
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 60);
  }

  function formatNumber(val, decimals = 0) {
    if (val === null || val === undefined || isNaN(Number(val))) return '-';
    return Number(val).toLocaleString('ko-KR', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    });
  }

  function formatFlow(val) {
    if (val === null || val === undefined || isNaN(Number(val))) return '<span class="scr-muted">-</span>';
    const num = Number(val);
    const sign = num > 0 ? '+' : '';
    const cls = num > 0 ? 'scr-pos' : num < 0 ? 'scr-neg' : 'scr-muted';
    return `<span class="${cls}">${sign}${num.toFixed(1)}억</span>`;
  }

  function getSortedStocks() {
    const arr = [...state.stocks];
    const key = state.sortKey;
    const dir = state.sortDir === 'asc' ? 1 : -1;

    arr.sort((a, b) => {
      let va = a[key];
      let vb = b[key];

      if (typeof va === 'boolean' || typeof vb === 'boolean') {
        va = va ? 1 : 0;
        vb = vb ? 1 : 0;
      }

      if (va === null || va === undefined) return 1;
      if (vb === null || vb === undefined) return -1;

      if (typeof va === 'string' && typeof vb === 'string') {
        return va.localeCompare(vb, 'ko') * dir;
      }
      return (Number(va) - Number(vb)) * dir;
    });
    return arr;
  }

  function updateSortHeaders() {
    document.querySelectorAll('#scrResultsTable thead th.sortable').forEach((th) => {
      const key = th.getAttribute('data-sort');
      const iconEl = th.querySelector('.sort-icon');
      th.classList.toggle('sorted', key === state.sortKey);
      if (iconEl) {
        if (key === state.sortKey) {
          iconEl.textContent = state.sortDir === 'asc' ? '▲' : '▼';
        } else {
          iconEl.textContent = '';
        }
      }
    });
  }

  function renderResultsTable() {
    const tbody = document.getElementById('scrResultsBody');
    const tableWrap = document.getElementById('scrTableWrap');
    const placeholder = document.getElementById('scrResultsPlaceholder');
    const countBadge = document.getElementById('scrResultCountBadge');
    if (!tbody || !tableWrap || !placeholder) return;

    const list = getSortedStocks();
    if (countBadge) countBadge.textContent = `총 ${list.length}종목 검색됨`;

    if (list.length === 0) {
      tableWrap.style.display = 'none';
      placeholder.style.display = 'block';
      placeholder.innerHTML = `
        <div class="scr-placeholder-icon"><i class="fa-solid fa-magnifying-glass"></i></div>
        <h4>조건에 부합하는 종목이 없습니다</h4>
        <p>필터 조건이 너무 엄격할 수 있습니다. 일부 수치 범위를 완화하거나 <strong>[초기화]</strong> 후 다시 검색해 보세요.</p>
      `;
      return;
    }

    placeholder.style.display = 'none';
    tableWrap.style.display = 'block';
    updateSortHeaders();

    tbody.innerHTML = list
      .map((st) => {
        const chg = Number(st.change_pct || 0);
        const chgCls = chg > 0 ? 'scr-pos' : chg < 0 ? 'scr-neg' : 'scr-muted';
        const chgSign = chg > 0 ? '+' : '';
        const rs12 = st.rs_12m !== null && st.rs_12m !== undefined ? st.rs_12m : '-';
        const rsCls = Number(rs12) >= 80 ? 'tier-high' : Number(rs12) >= 60 ? 'tier-mid' : 'tier-low';
        const mttBadge = st.mtt
          ? '<span class="scr-mtt-badge pass">PASS</span>'
          : '<span class="scr-mtt-badge fail">미충족</span>';
        const vcpScore = st.vcp_score !== null && st.vcp_score !== undefined ? `${st.vcp_score}점` : '-';
        const contr = st.contractions !== null && st.contractions !== undefined ? `(${st.contractions}회)` : '';
        const cupRec =
          st.cup_recovery !== null && st.cup_recovery !== undefined
            ? `${Math.round(Number(st.cup_recovery) * 100)}%`
            : '-';
        const perTxt = st.per !== null && st.per !== undefined ? `${Number(st.per).toFixed(1)}x` : '-';
        const roeTxt = st.roe !== null && st.roe !== undefined ? `${Number(st.roe).toFixed(1)}%` : '-';

        return `
          <tr>
            <td>
              <div class="scr-stock-cell">
                <strong class="scr-stock-name">${escapeHtml(st.name)}</strong>
                <span class="scr-stock-sub">${escapeHtml(st.ticker)} · ${escapeHtml(st.market || 'KRX')}${st.industry ? ' · ' + escapeHtml(st.industry) : ''}</span>
              </div>
            </td>
            <td class="num">
              <div class="scr-price-main">${formatNumber(st.price)}원</div>
              <div class="scr-price-sub ${chgCls}">${chgSign}${chg.toFixed(2)}%</div>
            </td>
            <td class="num">${st.market_cap ? formatNumber(st.market_cap) + '억' : '-'}</td>
            <td class="num"><span class="scr-rs-badge ${rsCls}">${rs12}</span></td>
            <td class="center">${mttBadge}</td>
            <td class="num">
              <strong>${vcpScore}</strong>
              <span class="scr-muted" style="font-size:0.74rem;">${contr}</span>
            </td>
            <td class="num">${cupRec}</td>
            <td class="num">
              <div>${perTxt}</div>
              <div class="scr-muted" style="font-size:0.74rem;">ROE ${roeTxt}</div>
            </td>
            <td class="num">
              <div>외 ${formatFlow(st.foreign_5d)}</div>
              <div>기 ${formatFlow(st.inst_5d)}</div>
            </td>
            <td class="center">
              <button type="button" class="scr-sim-link-btn" data-ticker="${escapeHtml(st.ticker)}" title="모의 시뮬레이션 차트로 이동">
                📈 모의투자 차트
              </button>
            </td>
          </tr>
        `;
      })
      .join('');

    tbody.querySelectorAll('.scr-sim-link-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const tk = btn.getAttribute('data-ticker');
        if (tk) openStockInSimTrading(tk);
      });
    });
  }

  async function runScreenerSearch() {
    if (state.loading) return;
    state.loading = true;

    const criteria = collectScreenerFilters();
    window.latestScreenerCriteria = criteria;
    renderActiveSummary();

    const loadingEl = document.getElementById('scrLoadingState');
    const errorEl = document.getElementById('scrErrorBanner');
    const placeholderEl = document.getElementById('scrResultsPlaceholder');
    const tableWrapEl = document.getElementById('scrTableWrap');
    const metaBadge = document.getElementById('scrScanMetaBadge');
    const applyBtn = document.getElementById('scrApplyBtn');

    if (loadingEl) loadingEl.style.display = 'flex';
    if (errorEl) errorEl.style.display = 'none';
    if (placeholderEl) placeholderEl.style.display = 'none';
    if (tableWrapEl) tableWrapEl.style.display = 'none';
    if (applyBtn) applyBtn.disabled = true;

    const dartKey =
      window.QuantAiChat && typeof window.QuantAiChat.getOpenDartKey === 'function'
        ? window.QuantAiChat.getOpenDartKey()
        : '';

    try {
      const resp = await fetch('/api/screener/run', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          filters: criteria,
          dart_api_key: dartKey || '',
          limit: 50,
        }),
      });
      const data = await resp.json();
      if (!resp.ok || data.status === 'error') {
        throw new Error(data.message || data.error || `서버 오류 (${resp.status})`);
      }

      state.stocks = Array.isArray(data.stocks) ? data.stocks : [];
      if (metaBadge) {
        const dartText = data.used_opendart ? ' · OpenDART 연동' : '';
        metaBadge.textContent = `유니버스 ${data.total_scanned || 0}종목 스캔${dartText}`;
        metaBadge.style.display = 'inline-flex';
      }
      renderResultsTable();
    } catch (err) {
      if (errorEl) {
        errorEl.textContent = `조건검색 실행 중 오류가 발생했습니다: ${err.message}`;
        errorEl.style.display = 'block';
      }
      if (placeholderEl) placeholderEl.style.display = 'block';
    } finally {
      state.loading = false;
      if (loadingEl) loadingEl.style.display = 'none';
      if (applyBtn) applyBtn.disabled = false;
    }
  }

  window.initScreenerIfNeeded = function () {
    const view = document.getElementById('screenerView');
    if (!view || initialized) return;
    initialized = true;

    // 1) 7대 아코디언 토글
    view.querySelectorAll('.scr-acc-header').forEach((hdr) => {
      hdr.addEventListener('click', () => {
        const item = hdr.closest('.scr-acc-item');
        if (!item) return;
        const willOpen = !item.classList.contains('open');
        item.classList.toggle('open', willOpen);
        hdr.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
      });
    });

    const toggleAllBtn = document.getElementById('scrToggleAllAccBtn');
    if (toggleAllBtn) {
      toggleAllBtn.addEventListener('click', () => {
        const items = Array.from(view.querySelectorAll('.scr-acc-item'));
        const anyClosed = items.some((it) => !it.classList.contains('open'));
        items.forEach((it) => {
          it.classList.toggle('open', anyClosed);
          const hdr = it.querySelector('.scr-acc-header');
          if (hdr) hdr.setAttribute('aria-expanded', anyClosed ? 'true' : 'false');
        });
        toggleAllBtn.innerHTML = anyClosed
          ? '<i class="fa-solid fa-angles-up"></i>'
          : '<i class="fa-solid fa-angles-down"></i>';
      });
    }

    // 2) 모바일 접이식 드로어
    const mobToggleBtn = document.getElementById('scrMobileToggleBtn');
    const sidebar = document.getElementById('scrFilterSidebar');
    if (mobToggleBtn && sidebar) {
      mobToggleBtn.addEventListener('click', () => {
        const willOpen = !sidebar.classList.contains('mobile-open');
        sidebar.classList.toggle('mobile-open', willOpen);
        mobToggleBtn.classList.toggle('open', willOpen);
        mobToggleBtn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
      });
    }

    // 3) 필 버튼 그룹 & 입력 변경 감지
    view.querySelectorAll('.scr-pill-group').forEach((grp) => {
      grp.querySelectorAll('.scr-pill').forEach((btn) => {
        btn.addEventListener('click', () => {
          grp.querySelectorAll('.scr-pill').forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');
          clearRecommendedActive();
          updateActiveCountBadge();
        });
      });
    });

    view.querySelectorAll('[data-key]').forEach((inp) => {
      inp.addEventListener('input', () => {
        clearRecommendedActive();
        updateActiveCountBadge();
      });
      inp.addEventListener('change', () => {
        clearRecommendedActive();
        updateActiveCountBadge();
      });
    });

    // 4) (i) 툴팁 모바일 터치 토글
    view.querySelectorAll('.scr-tip').forEach((tip) => {
      tip.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const wasActive = tip.classList.contains('active');
        view.querySelectorAll('.scr-tip.active').forEach((t) => t.classList.remove('active'));
        if (!wasActive) tip.classList.add('active');
      });
    });
    document.addEventListener('click', () => {
      view.querySelectorAll('.scr-tip.active').forEach((t) => t.classList.remove('active'));
    });

    // 5) 추천 퀀트 프리셋 원클릭 실행
    document.querySelectorAll('#scrRecommendedPresets .scr-rec-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-rec-preset');
        const preset = RECOMMENDED_PRESETS[key];
        if (!preset) return;
        clearRecommendedActive();
        btn.classList.add('active');
        applyScreenerFiltersToUI(preset.filters);
        runScreenerSearch();
      });
    });

    // 6) 테이블 컬럼 정렬 클릭
    document.querySelectorAll('#scrResultsTable thead th.sortable').forEach((th) => {
      th.addEventListener('click', () => {
        const key = th.getAttribute('data-sort');
        if (!key) return;
        if (state.sortKey === key) {
          state.sortDir = state.sortDir === 'desc' ? 'asc' : 'desc';
        } else {
          state.sortKey = key;
          state.sortDir = key === 'name' ? 'asc' : 'desc';
        }
        renderResultsTable();
      });
    });

    // 7) 하단 고정 버튼 바: [초기화] · [💾 저장] · [적용]
    const resetBtn = document.getElementById('scrResetBtn');
    const saveBtn = document.getElementById('scrSaveBtn');
    const applyBtn = document.getElementById('scrApplyBtn');

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        clearRecommendedActive();
        applyScreenerFiltersToUI({});
        renderActiveSummary();
      });
    }

    if (saveBtn) {
      saveBtn.addEventListener('click', () => {
        const name = window.prompt('저장할 필터 프리셋 이름을 입력하세요 (예: VCP 주도주 돌파):');
        if (!name || !name.trim()) return;
        const cleanName = name.trim().slice(0, 40);
        const presets = mergePresetsWithRemote();
        presets[cleanName] = collectScreenerFilters();
        savePresets(presets);
        renderAllPresetLists();
      });
    }

    if (applyBtn) {
      applyBtn.addEventListener('click', () => {
        if (window.innerWidth <= 960 && sidebar && mobToggleBtn) {
          sidebar.classList.remove('mobile-open');
          mobToggleBtn.classList.remove('open');
          mobToggleBtn.setAttribute('aria-expanded', 'false');
        }
        runScreenerSearch();
      });
    }

    window.addEventListener('sb-auth-changed', renderAllPresetLists);
    renderAllPresetLists();
    updateActiveCountBadge();
  };
})();
