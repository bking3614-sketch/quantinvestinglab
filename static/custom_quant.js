/**
 * custom_quant.js - 사용자 정의 퀀트 (Quantus 스타일) 대시보드 모듈
 * 
 * 주요 기능:
 * 1. 국가별 시장 동적 전환 (한국 선택 시 KOSPI/KOSDAQ 표시)
 * 2. 커스텀 필터 행 동적 추가 및 삭제
 * 3. 5개 카테고리 팩터 선택 및 오름차순(저평가)/내림차순(고수익) 토글
 * 4. 조건 종목 스크리닝 API 연동 및 테이블 렌더링
 * 5. 전략 백테스트 실행 API 연동, KPI 카드 및 Chart.js 누적수익률 차트 렌더링
 */

(function () {
  'use strict';

  // ─────────────────────────────────────────────────────────────
  // 1. 상태 및 상수 관리
  // ─────────────────────────────────────────────────────────────
  const state = {
    country: 'KR',
    market: 'ALL',
    weightMethod: 'EQUAL',
    activeFactorCategory: 'PRICE',
    chartInstance: null,
    lastScreenedStocks: [],
    lastBacktestResult: null,
    showAllocation: false,
    currentInsightStock: null,
    activePresetKey: null,
    activePresetId: null,
    activePresetCategory: 'all',
    activePresetSnapshot: null,
    presetModified: false,
    labPresets: [],
    presetTickers: null,
    isApplyingPreset: false,
    isBacktestRunning: false,
    progressTimers: []
  };

  // 팩터 카테고리별 기본 정렬 방향
  const DEFAULT_FACTOR_DIRECTIONS = {
    PER: 'ASC',
    PBR: 'ASC',
    PSR: 'ASC',
    PCR: 'ASC',
    DIV_YIELD: 'DESC',
    EV_EBITDA: 'ASC',
    EV_EBIT: 'ASC',
    EV_SALES: 'ASC',
    EV_FCF: 'ASC',
    ROE: 'DESC',
    ROA: 'DESC',
    OP_MARGIN: 'DESC',
    DEBT_RATIO: 'ASC',
    CURRENT_RATIO: 'DESC',
    F_SCORE: 'DESC',
    MOM_1M: 'DESC',
    MOM_3M: 'DESC',
    MOM_6M: 'DESC',
    MOM_12M: 'DESC',
    HIGH_52W: 'DESC',
    REV_GROWTH: 'DESC',
    OP_GROWTH: 'DESC',
    NET_GROWTH: 'DESC'
  };

  // ─────────────────────────────────────────────────────────────
  // 2. DOM 요소 캐싱
  // ─────────────────────────────────────────────────────────────
  let dom = {};

  function initDomReferences() {
    dom = {
      countryGroup: document.getElementById('cqCountryGroup'),
      marketGroup: document.getElementById('cqMarketGroup'),
      industrySelect: document.getElementById('cqIndustrySelect'),
      filterNoFinance: document.getElementById('cqFilterNoFinance'),
      filterNoHolding: document.getElementById('cqFilterNoHolding'),
      filterNoManaged: document.getElementById('cqFilterNoManaged'),
      filterNoDeficitQuarter: document.getElementById('cqFilterNoDeficitQuarter'),
      filterNoDeficitAnnual: document.getElementById('cqFilterNoDeficitAnnual'),
      filterNoChinese: document.getElementById('cqFilterNoChinese'),
      filterSmallCapOnly: document.getElementById('cqFilterSmallCapOnly'),
      filterProfit4Q: document.getElementById('cqFilterProfit4Q'),
      filterMaxDebtRatio: document.getElementById('cqFilterMaxDebtRatio'),
      filterMinTradingValue: document.getElementById('cqFilterMinTradingValue'),
      btnAddFilter: document.getElementById('cqBtnAddFilter'),
      filterList: document.getElementById('cqFilterList'),
      weightGroup: document.getElementById('cqWeightGroup'),
      weightDynamicBtn: document.getElementById('cqWeightDynamicBtn'),
      weightOptimizeBtn: document.getElementById('cqWeightOptimizeBtn'),
      dynamicWeightBox: document.getElementById('cqDynamicWeightBox'),
      optimizeWeightBox: document.getElementById('cqOptimizeWeightBox'),
      optObjectiveSelect: document.getElementById('cqOptObjectiveSelect'),
      optLookback: document.getElementById('cqOptLookback'),
      optMinWeight: document.getElementById('cqOptMinWeight'),
      optMaxWeight: document.getElementById('cqOptMaxWeight'),
      optLambda: document.getElementById('cqOptLambda'),
      optLambdaVal: document.getElementById('cqOptLambdaVal'),
      optEta: document.getElementById('cqOptEta'),
      optEtaVal: document.getElementById('cqOptEtaVal'),
      optShrinkage: document.getElementById('cqOptShrinkage'),
      optFlipNegativeIC: document.getElementById('cqOptFlipNegativeIC'),
      dynamicMethodSelect: document.getElementById('cqDynamicMethodSelect'),
      manualWeightSection: document.getElementById('cqManualWeightSection'),
      manualWeightList: document.getElementById('cqManualWeightList'),
      manualWeightSumBadge: document.getElementById('cqManualWeightSumBadge'),
      autoDynamicSection: document.getElementById('cqAutoDynamicSection'),
      dynamicLookback: document.getElementById('cqDynamicLookback'),
      dynamicUnit: document.getElementById('cqDynamicUnit'),
      dynamicLambda: document.getElementById('cqDynamicLambda'),
      dynamicLambdaVal: document.getElementById('cqDynamicLambdaVal'),
      factorCatNav: document.getElementById('cqFactorCatNav'),
      factorPool: document.getElementById('cqFactorPool'),
      factorWeightsCard: document.getElementById('cqFactorWeightsCard'),
      factorWeightsList: document.getElementById('cqFactorWeightsList'),
      factorWeightsModeBadge: document.getElementById('cqFactorWeightsModeBadge'),
      startDate: document.getElementById('cqStartDate'),
      endDate: document.getElementById('cqEndDate'),
      benchmarkSelect: document.getElementById('cqBenchmarkSelect'),
      chartTitleText: document.getElementById('cqChartTitleText'),
      initCapital: document.getElementById('cqInitCapital'),
      rebalance: document.getElementById('cqRebalance'),
      topN: document.getElementById('cqTopN'),
      costRate: document.getElementById('cqCostRate'),
      feeBps: document.getElementById('cqFeeBps'),
      feeBpsHint: document.getElementById('cqFeeBpsHint'),
      slippageBps: document.getElementById('cqSlippageBps'),
      slippageBpsHint: document.getElementById('cqSlippageBpsHint'),
      nextOpenExecution: document.getElementById('cqNextOpenExecution'),
      costSummaryHint: document.getElementById('cqCostSummaryHint'),
      costFootnote: document.getElementById('cqCostFootnote'),
      slippageAccordion: document.getElementById('cqSlippageAccordion'),
      advancedVerifySummary: document.getElementById('cqAdvancedVerifySummary'),
      lookbackDays: document.getElementById('cqLookbackDays'),
      stopLossPct: document.getElementById('cqStopLossPct'),
      chartSplitBadge: document.getElementById('cqChartSplitBadge'),
      executionNoteBanner: document.getElementById('cqExecutionNoteBanner'),
      executionNoteText: document.getElementById('cqExecutionNoteText'),
      presetCategoryTabs: document.getElementById('cqPresetCategoryTabs'),
      presetCardsGrid: document.getElementById('cqPresetCardsGrid'),
      presetCustomBar: document.getElementById('cqPresetCustomBar'),
      presetActiveLabel: document.getElementById('cqPresetActiveLabel'),
      presetCustomBadge: document.getElementById('cqPresetCustomBadge'),
      presetResetBtn: document.getElementById('cqPresetResetBtn'),
      btnRunScreen: document.getElementById('cqBtnRunScreen'),
      btnRunBacktest: document.getElementById('cqBtnRunBacktest'),
      resultsContainer: document.querySelector('#paneCustomQuant .cq-results-container'),
      progressBanner: document.getElementById('cqProgressBanner'),
      progressTitle: document.getElementById('cqProgressTitle'),
      progressPct: document.getElementById('cqProgressPct'),
      progressStepper: document.getElementById('cqProgressStepper'),
      progressBarFill: document.getElementById('cqProgressBarFill'),
      skeletonOverlay: document.getElementById('cqSkeletonOverlay'),
      kpiGrid: document.getElementById('cqKpiGrid'),
      kpiFinalWealth: document.getElementById('cqKpiFinalWealth'),
      kpiTotalReturn: document.getElementById('cqKpiTotalReturn'),
      kpiCAGR: document.getElementById('cqKpiCAGR'),
      kpiMDD: document.getElementById('cqKpiMDD'),
      kpiSharpe: document.getElementById('cqKpiSharpe'),
      kpiMAR: document.getElementById('cqKpiMAR'),
      kpiExecSummary: document.getElementById('cqKpiExecSummary'),
      kpiOverfitCard: document.getElementById('cqKpiOverfitCard'),
      kpiOverfitBadge: document.getElementById('cqKpiOverfitBadge'),
      kpiOverfitIcon: document.getElementById('cqKpiOverfitIcon'),
      kpiOverfitLevel: document.getElementById('cqKpiOverfitLevel'),
      kpiOverfitScore: document.getElementById('cqKpiOverfitScore'),
      kpiOverfitSub: document.getElementById('cqKpiOverfitSub'),
      highRiskCallout: document.getElementById('cqHighRiskCallout'),
      highRiskCalloutText: document.getElementById('cqHighRiskCalloutText'),
      highRiskJumpBtn: document.getElementById('cqHighRiskJumpBtn'),
      chartCanvas: document.getElementById('customQuantChart'),
      screeningCount: document.getElementById('cqScreeningCount'),
      tableBody: document.getElementById('cqScreeningTableBody'),
      loadingOverlay: document.getElementById('loadingOverlay'),
      loadingText: document.getElementById('loadingText'),
      statusBanner: document.getElementById('cqStatusBanner'),
      statusBannerMsg: document.getElementById('cqStatusBannerMsg'),
      statusBannerIcon: document.getElementById('cqStatusBannerIcon'),
      statusBannerClose: document.getElementById('cqStatusBannerClose'),
      // AI 자연어 전략 빌더
      nlInput: document.getElementById('cqNlInput'),
      nlBuildBtn: document.getElementById('cqNlBuildBtn'),
      nlChips: document.getElementById('cqNlChips'),
      nlModeBadge: document.getElementById('cqNlModeBadge'),
      nlApiToggleBtn: document.getElementById('cqNlApiToggleBtn'),
      nlApiPanel: document.getElementById('cqNlApiPanel'),
      nlLlmProvider: document.getElementById('cqNlLlmProvider'),
      nlLlmApiKey: document.getElementById('cqNlLlmApiKey'),
      nlApiSaveBtn: document.getElementById('cqNlApiSaveBtn'),
      nlApiClearBtn: document.getElementById('cqNlApiClearBtn'),
      nlSummary: document.getElementById('cqNlSummary'),
      // 내 전략 프리셋 바
      presetSyncBadge: document.getElementById('cqPresetSyncBadge'),
      presetNameInput: document.getElementById('cqPresetNameInput'),
      presetSaveBtn: document.getElementById('cqPresetSaveBtn'),
      presetList: document.getElementById('cqPresetList'),
      // 과최적화 검증 리포트
      overfitCard: document.getElementById('cqOverfitCard'),
      overfitMetaPills: document.getElementById('cqOverfitMetaPills'),
      overfitRiskBadge: document.getElementById('cqOverfitRiskBadge'),
      overfitRiskText: document.getElementById('cqOverfitRiskText'),
      overfitTrafficLights: document.getElementById('cqOverfitTrafficLights'),
      overfitScoreVal: document.getElementById('cqOverfitScoreVal'),
      overfitScoreMeter: document.getElementById('cqOverfitScoreMeter'),
      overfitScoreFill: document.getElementById('cqOverfitScoreFill'),
      overfitSplitDate: document.getElementById('cqOverfitSplitDate'),
      overfitSummary: document.getElementById('cqOverfitSummary'),
      overfitAuxMetrics: document.getElementById('cqOverfitAuxMetrics'),
      overfitRetention: document.getElementById('cqOverfitRetention'),
      overfitPermCI: document.getElementById('cqOverfitPermCI'),
      overfitSplitNote: document.getElementById('cqOverfitSplitNote'),
      isOosCompareGrid: document.getElementById('cqIsOosCompareGrid'),
      isOosDeltaStrip: document.getElementById('cqIsOosDeltaStrip'),
      overfitTableBody: document.getElementById('cqOverfitTableBody'),
      overfitWarnCount: document.getElementById('cqOverfitWarnCount'),
      overfitWarnings: document.getElementById('cqOverfitWarnings'),
      overfitStabilitySection: document.getElementById('cqOverfitStabilitySection'),
      overfitStabilityStatus: document.getElementById('cqOverfitStabilityStatus'),
      overfitStabilityBars: document.getElementById('cqOverfitStabilityBars'),
      overfitStabilityTableBody: document.getElementById('cqOverfitStabilityTableBody'),
      // 매수 금액 계산 토글 & 종목 인사이트 드로어
      toggleAllocation: document.getElementById('cqToggleAllocation'),
      insightBackdrop: document.getElementById('cqInsightBackdrop'),
      insightDrawer: document.getElementById('cqInsightDrawer'),
      insightCloseBtn: document.getElementById('cqInsightCloseBtn'),
      insightTitle: document.getElementById('cqInsightTitle'),
      insightTicker: document.getElementById('cqInsightTicker'),
      insightMetricsStrip: document.getElementById('cqInsightMetricsStrip'),
      insightAiBadge: document.getElementById('cqInsightAiBadge'),
      insightAiList: document.getElementById('cqInsightAiList'),
      insightDartMsg: document.getElementById('cqInsightDartMsg'),
      insightDartKeyBox: document.getElementById('cqInsightDartKeyBox'),
      insightDartKeyInput: document.getElementById('cqInsightDartKeyInput'),
      insightDartKeySaveBtn: document.getElementById('cqInsightDartKeySaveBtn'),
      insightDartList: document.getElementById('cqInsightDartList')
    };
  }

  // ─────────────────────────────────────────────────────────────
  // 3. UI 헬퍼 함수
  // ─────────────────────────────────────────────────────────────
  let bannerTimeout = null;
  function showStatusBanner(msg, type = 'error') {
    if (!dom.statusBanner || !dom.statusBannerMsg) return;
    if (bannerTimeout) clearTimeout(bannerTimeout);

    dom.statusBannerMsg.textContent = msg;
    dom.statusBanner.style.display = 'flex';

    if (type === 'error') {
      dom.statusBanner.style.background = 'rgba(239, 68, 68, 0.15)';
      dom.statusBanner.style.borderColor = 'rgba(239, 68, 68, 0.4)';
      dom.statusBanner.style.color = '#fca5a5';
      if (dom.statusBannerIcon) dom.statusBannerIcon.className = 'fa-solid fa-triangle-exclamation';
    } else if (type === 'warning') {
      dom.statusBanner.style.background = 'rgba(245, 158, 11, 0.15)';
      dom.statusBanner.style.borderColor = 'rgba(245, 158, 11, 0.4)';
      dom.statusBanner.style.color = '#fcd34d';
      if (dom.statusBannerIcon) dom.statusBannerIcon.className = 'fa-solid fa-circle-exclamation';
    } else {
      dom.statusBanner.style.background = 'rgba(16, 185, 129, 0.15)';
      dom.statusBanner.style.borderColor = 'rgba(16, 185, 129, 0.4)';
      dom.statusBanner.style.color = '#6ee7b7';
      if (dom.statusBannerIcon) dom.statusBannerIcon.className = 'fa-solid fa-circle-check';
    }

    bannerTimeout = setTimeout(() => {
      hideStatusBanner();
    }, 8000);
  }

  function hideStatusBanner() {
    if (dom.statusBanner) {
      dom.statusBanner.style.display = 'none';
    }
  }

  function showLoading(msg) {
    if (dom.loadingOverlay) {
      if (dom.loadingText) dom.loadingText.textContent = msg || '데이터 연산 중...';
      dom.loadingOverlay.classList.add('active');
    }
  }

  function hideLoading() {
    if (dom.loadingOverlay) {
      dom.loadingOverlay.classList.remove('active');
    }
  }

  function setButtonLoading(btn, isLoading, loadingText) {
    if (!btn) return;
    if (isLoading) {
      btn.disabled = true;
      btn.dataset.origHtml = btn.innerHTML;
      btn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> ${loadingText || '연산 중...'}`;
    } else {
      btn.disabled = false;
      if (btn.dataset.origHtml) {
        btn.innerHTML = btn.dataset.origHtml;
      }
    }
  }

  function formatCurrency(val, country, currency) {
    if (val === null || val === undefined || isNaN(val)) return '-';
    const n = Number(val);
    const isUsd = currency === 'USD' || (!currency && country && country !== 'KR');
    if (isUsd) {
      return '$ ' + n.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 2 });
    }
    return '₩ ' + Math.round(n).toLocaleString();
  }

  function formatCap(cap, country) {
    if (!cap || isNaN(cap) || cap <= 0) return '-';
    if (country === 'KR') {
      if (cap >= 1e12) {
        return (cap / 1e12).toFixed(1) + '조원';
      } else if (cap >= 1e8) {
        return Math.round(cap / 1e8).toLocaleString() + '억원';
      }
      return Number(cap).toLocaleString() + '원';
    } else {
      if (cap >= 1e9) {
        return '$' + (cap / 1e9).toFixed(1) + 'B';
      } else if (cap >= 1e6) {
        return '$' + (cap / 1e6).toFixed(1) + 'M';
      }
      return '$' + Number(cap).toLocaleString();
    }
  }

  function formatNumber(val, decimals = 2) {
    if (val === null || val === undefined || isNaN(val)) return '-';
    return Number(val).toFixed(decimals);
  }

  function formatPercent(val) {
    if (val === null || val === undefined || isNaN(val)) return '-';
    const n = Number(val);
    return (n >= 0 ? '+' : '') + n.toFixed(1) + '%';
  }

  function normalizeCountryCode(c) {
    if (!c) return 'KR';
    const s = String(c).trim();
    if (['KR', '한국', '대한민국', 'KOREA', 'Korea', 'kor'].includes(s) || s.includes('한국')) return 'KR';
    if (['US', '미국', 'USA', 'United States'].includes(s) || s.includes('미국')) return 'US';
    if (['JP', '일본', 'JAPAN', 'Japan'].includes(s) || s.includes('일본')) return 'JP';
    if (['HK', '홍콩', 'HONG KONG', 'Hong Kong', 'HongKong'].includes(s) || s.includes('홍콩')) return 'HK';
    return s.toUpperCase();
  }

  function isAllIndustry(ind) {
    if (!ind) return true;
    const s = String(ind).trim().toLowerCase();
    if (s === '' || s === 'all' || s === '전체' || s === 'none' || s === 'null') return true;
    if (s.includes('전체')) return true;
    return false;
  }

  function escapeHtml(val) {
    if (val === null || val === undefined) return '';
    return String(val)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getExecutionCostOptions() {
    const rawFee = dom.feeBps ? parseFloat(dom.feeBps.value) : NaN;
    const feeBps = Number.isFinite(rawFee) && rawFee >= 0 ? rawFee : 10;
    const rawSlip = dom.slippageBps ? parseFloat(dom.slippageBps.value) : NaN;
    const slippageBps = Number.isFinite(rawSlip) && rawSlip >= 0 ? rawSlip : 5;
    const nextOpenExecution = dom.nextOpenExecution ? !!dom.nextOpenExecution.checked : true;
    return {
      fee_bps: feeBps,
      slippage_bps: slippageBps,
      next_open_execution: nextOpenExecution
    };
  }

  function getAdvancedValidationOptions() {
    const rawLb = dom.lookbackDays ? parseInt(dom.lookbackDays.value, 10) : NaN;
    const lookbackDays = Number.isFinite(rawLb) && rawLb >= 5 ? rawLb : 60;
    const rawSl = dom.stopLossPct && dom.stopLossPct.value !== '' ? parseFloat(dom.stopLossPct.value) : NaN;
    const stopLossPct = Number.isFinite(rawSl) && rawSl > 0 ? rawSl : null;
    return {
      lookback_days: lookbackDays,
      stop_loss_pct: stopLossPct
    };
  }

  function syncExecutionCostUI() {
    const cfg = getExecutionCostOptions();
    const totalBps = cfg.fee_bps + cfg.slippage_bps;
    const totalPct = totalBps / 100.0;

    if (dom.feeBpsHint) {
      dom.feeBpsHint.textContent = `${(cfg.fee_bps / 100.0).toFixed(2)}%`;
    }
    if (dom.slippageBpsHint) {
      dom.slippageBpsHint.textContent = `${(cfg.slippage_bps / 100.0).toFixed(2)}%`;
    }
    if (dom.costRate) {
      dom.costRate.value = totalPct.toFixed(4);
    }
    if (dom.costSummaryHint) {
      const execShort = cfg.next_open_execution ? '익일 시가' : '당일 종가';
      dom.costSummaryHint.textContent = `수수료 ${cfg.fee_bps}bps · 슬리피지 ${cfg.slippage_bps}bps · ${execShort}`;
    }
    if (dom.kpiExecSummary) {
      const execLabel = cfg.next_open_execution ? 'Open[t+1]' : 'Close[t]';
      dom.kpiExecSummary.textContent = `${totalBps} bps · ${execLabel}`;
    }
    if (dom.costFootnote) {
      const modeNote = cfg.next_open_execution
        ? '매수·매도 양방향 적용 · 익일 시가 체결'
        : '매수·매도 양방향 적용 · 당일 종가 체결(주의)';
      dom.costFootnote.innerHTML = `편도 합계 <strong>${escapeHtml(totalBps)} bps (${totalPct.toFixed(2)}%)</strong> · ${escapeHtml(modeNote)}`;
    }
    if (dom.nextOpenExecution) {
      const toggleBox = dom.nextOpenExecution.closest('.cq-next-open-toggle');
      if (toggleBox) {
        toggleBox.classList.toggle('disabled-mode', !cfg.next_open_execution);
      }
    }
  }

  function setupExecutionCostControls() {
    if (dom.feeBps) dom.feeBps.addEventListener('input', syncExecutionCostUI);
    if (dom.slippageBps) dom.slippageBps.addEventListener('input', syncExecutionCostUI);
    if (dom.nextOpenExecution) dom.nextOpenExecution.addEventListener('change', syncExecutionCostUI);
    if (dom.slippageAccordion && dom.advancedVerifySummary) {
      const syncAccordionAria = () => {
        dom.advancedVerifySummary.setAttribute('aria-expanded', dom.slippageAccordion.open ? 'true' : 'false');
      };
      dom.slippageAccordion.addEventListener('toggle', syncAccordionAria);
      syncAccordionAria();
    }
    syncExecutionCostUI();
  }

  function clearActiveQuickPresetIfManual() {
    if (state.isApplyingPreset) return;
    if (state.activePresetId) {
      checkPresetModification();
      return;
    }
    state.activePresetKey = null;
    state.presetTickers = null;
    const container = document.getElementById('cqQuickPresetsCard');
    if (container) {
      container.querySelectorAll('.cq-lab-preset-card').forEach(b => {
        b.classList.remove('active');
      });
    }
  }

  function renderExecutionNoteBanner(noteText) {
    const banner = dom.executionNoteBanner || document.getElementById('cqExecutionNoteBanner');
    const textEl = dom.executionNoteText || document.getElementById('cqExecutionNoteText');
    if (!banner || !textEl) return;
    const clean = String(noteText || '').trim();
    if (clean) {
      textEl.textContent = clean;
      banner.style.display = 'flex';
    } else {
      textEl.textContent = '';
      banner.style.display = 'none';
    }
  }

  // ── 백테스트 단계별 진행 배너 & 스켈레톤 로딩 피드백 ──
  function setBacktestProgressStep(stepNum) {
    const stepLabels = {
      1: { pct: 'Step 1 / 3', width: '28%', subtitle: '1. 데이터 로드 중...' },
      2: { pct: 'Step 2 / 3', width: '64%', subtitle: '2. 전략 시뮬레이션 중...' },
      3: { pct: 'Step 3 / 3', width: '88%', subtitle: '3. 과최적화 검증 중...' },
      4: { pct: '완료', width: '100%', subtitle: '검증 완료! 결과를 렌더링합니다...' }
    };
    const meta = stepLabels[stepNum] || stepLabels[1];

    if (dom.progressPct) dom.progressPct.textContent = meta.pct;
    if (dom.progressBarFill) dom.progressBarFill.style.width = meta.width;

    if (dom.progressStepper) {
      dom.progressStepper.querySelectorAll('.cq-progress-step').forEach(el => {
        const s = parseInt(el.dataset.step || '0', 10);
        el.classList.remove('is-pending', 'is-active', 'is-done');
        if (s < stepNum) {
          el.classList.add('is-done');
        } else if (s === stepNum && stepNum <= 3) {
          el.classList.add('is-active');
        } else if (stepNum >= 4) {
          el.classList.add('is-done');
        } else {
          el.classList.add('is-pending');
        }
      });
      dom.progressStepper.querySelectorAll('.cq-progress-connector').forEach(conn => {
        const after = parseInt(conn.dataset.afterStep || '0', 10);
        conn.classList.toggle('is-done', stepNum > after);
      });
    }
  }

  function clearProgressTimers() {
    if (Array.isArray(state.progressTimers)) {
      state.progressTimers.forEach(id => clearTimeout(id));
    }
    state.progressTimers = [];
  }

  function startBacktestProgressFeedback(titleLabel) {
    clearProgressTimers();
    if (dom.progressTitle) {
      dom.progressTitle.textContent = titleLabel || '퀀트 전략 백테스트 및 과최적화 검증 진행 중...';
    }
    setBacktestProgressStep(1);
    if (dom.progressBanner) dom.progressBanner.style.display = 'flex';
    if (dom.skeletonOverlay) dom.skeletonOverlay.style.display = 'flex';
    if (dom.resultsContainer) dom.resultsContainer.classList.add('cq-is-loading');

    state.progressTimers.push(setTimeout(() => setBacktestProgressStep(2), 360));
    state.progressTimers.push(setTimeout(() => setBacktestProgressStep(3), 900));
  }

  function stopBacktestProgressFeedback() {
    clearProgressTimers();
    if (dom.progressBanner) dom.progressBanner.style.display = 'none';
    if (dom.skeletonOverlay) dom.skeletonOverlay.style.display = 'none';
    if (dom.resultsContainer) dom.resultsContainer.classList.remove('cq-is-loading');
  }

  // ─────────────────────────────────────────────────────────────
  // 4. 국가 및 시장 선택 로직
  // ─────────────────────────────────────────────────────────────
  function setupCountryAndMarket() {
    if (!dom.countryGroup || !dom.marketGroup) return;

    function updateMarketVisibility(country) {
      let isCurrentMarketVisible = false;

      dom.marketGroup.querySelectorAll('.cq-pill-btn').forEach(btn => {
        const forCountry = btn.dataset.forCountry;
        const marketVal = btn.dataset.market || 'ALL';

        if (marketVal === 'ALL') {
          btn.style.display = '';
          if (state.market === 'ALL') isCurrentMarketVisible = true;
        } else if (forCountry === country) {
          btn.style.display = '';
          if (state.market === marketVal) isCurrentMarketVisible = true;
        } else {
          btn.style.display = 'none';
        }
      });

      // 현재 선택된 시장이 숨겨졌으면 'ALL'로 리셋
      if (!isCurrentMarketVisible) {
        state.market = 'ALL';
        dom.marketGroup.querySelectorAll('.cq-pill-btn').forEach(btn => {
          btn.classList.toggle('active', (btn.dataset.market || 'ALL') === 'ALL');
        });
      }
    }

    // 국가 버튼 클릭
    dom.countryGroup.querySelectorAll('.cq-pill-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        dom.countryGroup.querySelectorAll('.cq-pill-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        state.country = normalizeCountryCode(btn.dataset.country || 'KR');
        updateMarketVisibility(state.country);
        clearActiveQuickPresetIfManual();
      });
    });

    // 시장 버튼 클릭
    dom.marketGroup.querySelectorAll('.cq-pill-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        dom.marketGroup.querySelectorAll('.cq-pill-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        state.market = btn.dataset.market || 'ALL';
        clearActiveQuickPresetIfManual();
      });
    });

    // 초기 표시 상태 적용
    updateMarketVisibility(state.country);
  }

  // ─────────────────────────────────────────────────────────────
  // 5. 커스텀 필터 동적 추가 / 삭제 로직
  // ─────────────────────────────────────────────────────────────
  function createFilterRow(metric = 'PER', op = 'LTE', val = '20') {
    const row = document.createElement('div');
    row.className = 'cq-filter-row';

    row.innerHTML = `
      <select class="cq-select cq-filter-metric">
        <option value="PER" ${metric === 'PER' ? 'selected' : ''}>PER</option>
        <option value="PBR" ${metric === 'PBR' ? 'selected' : ''}>PBR</option>
        <option value="PCR" ${metric === 'PCR' ? 'selected' : ''}>PCR</option>
        <option value="PSR" ${metric === 'PSR' ? 'selected' : ''}>PSR</option>
        <option value="ROE" ${metric === 'ROE' ? 'selected' : ''}>ROE (%)</option>
        <option value="ROA" ${metric === 'ROA' ? 'selected' : ''}>ROA (%)</option>
        <option value="OP_MARGIN" ${metric === 'OP_MARGIN' ? 'selected' : ''}>영업이익률 (%)</option>
        <option value="EV_EBITDA" ${metric === 'EV_EBITDA' ? 'selected' : ''}>EV/EBITDA</option>
        <option value="DEBT_RATIO" ${metric === 'DEBT_RATIO' ? 'selected' : ''}>부채비율 (%)</option>
        <option value="MOM_12M" ${metric === 'MOM_12M' ? 'selected' : ''}>12M 모멘텀 (%)</option>
        <option value="DIV_YIELD" ${metric === 'DIV_YIELD' ? 'selected' : ''}>배당수익률 (%)</option>
        <option value="F_SCORE" ${metric === 'F_SCORE' ? 'selected' : ''}>F-Score (0-9)</option>
      </select>
      <select class="cq-select cq-filter-op" style="width: 80px;">
        <option value="LTE" ${op === 'LTE' ? 'selected' : ''}>&le;</option>
        <option value="GTE" ${op === 'GTE' ? 'selected' : ''}>&ge;</option>
        <option value="LT" ${op === 'LT' ? 'selected' : ''}>&lt;</option>
        <option value="GT" ${op === 'GT' ? 'selected' : ''}>&gt;</option>
        <option value="BETWEEN" ${op === 'BETWEEN' ? 'selected' : ''}>범위</option>
      </select>
      <input type="number" class="cq-input cq-filter-val" value="${val}" step="0.1" placeholder="값">
      <button type="button" class="cq-btn-icon-del" title="삭제"><i class="fa-solid fa-xmark"></i></button>
    `;

    // 삭제 버튼 리스너
    row.querySelector('.cq-btn-icon-del').addEventListener('click', () => {
      row.remove();
    });

    return row;
  }

  function setupCustomFilters() {
    if (!dom.btnAddFilter || !dom.filterList) return;

    // 기존에 HTML에 하드코딩된 삭제 버튼들에 이벤트 연결
    dom.filterList.querySelectorAll('.cq-filter-row .cq-btn-icon-del').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const row = e.target.closest('.cq-filter-row');
        if (row) row.remove();
      });
    });

    // 필터 추가 버튼 클릭
    dom.btnAddFilter.addEventListener('click', () => {
      const newRow = createFilterRow('PER', 'LTE', '15');
      dom.filterList.appendChild(newRow);
      // 포커스 이동
      const input = newRow.querySelector('.cq-filter-val');
      if (input) input.focus();
    });
  }

  // ─────────────────────────────────────────────────────────────
  // 6. 팩터 카테고리 탭 & 팩터 태그 선택 및 방향 토글 로직
  // ─────────────────────────────────────────────────────────────
  function setupFactorSelection() {
    if (!dom.factorCatNav || !dom.factorPool) return;

    // 카테고리 탭 전환
    dom.factorCatNav.querySelectorAll('.cq-factor-cat-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        dom.factorCatNav.querySelectorAll('.cq-factor-cat-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const cat = btn.dataset.cat || 'PRICE';
        state.activeFactorCategory = cat;

        // 해당 카테고리 태그만 노출
        dom.factorPool.querySelectorAll('.cq-factor-tag').forEach(tag => {
          if (tag.dataset.cat === cat) {
            tag.style.display = 'inline-flex';
          } else {
            tag.style.display = 'none';
          }
        });
      });
    });

    // 팩터 태그 클릭 (선택 추가 / 방향 토글 / 선택 해제)
    dom.factorPool.querySelectorAll('.cq-factor-tag').forEach(tag => {
      tag.addEventListener('click', (e) => {
        const isSelected = tag.classList.contains('selected');
        let currentDir = tag.dataset.direction || DEFAULT_FACTOR_DIRECTIONS[tag.dataset.factor] || 'DESC';
        let orderBadge = tag.querySelector('.order-badge');

        if (!isSelected) {
          // 1) 미선택 -> 선택
          tag.classList.add('selected');
          tag.dataset.direction = currentDir;
          if (orderBadge) {
            orderBadge.innerHTML = currentDir === 'ASC' ? '오름차순 &darr;' : '내림차순 &uarr;';
          }
        } else {
          // 2) 이미 선택된 상태: 클릭 시 오름차순 <-> 내림차순 토글
          // 만약 Alt 또는 Shift 키를 누르고 클릭했거나, 2회 토글 후 3회차 클릭 시 해제 지원
          if (e.altKey || e.shiftKey) {
            tag.classList.remove('selected');
            return;
          }

          const nextDir = currentDir === 'ASC' ? 'DESC' : 'ASC';
          tag.dataset.direction = nextDir;
          if (orderBadge) {
            orderBadge.innerHTML = nextDir === 'ASC' ? '오름차순 &darr;' : '내림차순 &uarr;';
          }
        }

        // 수동 비중 모드 활성화 시 입력칸 실시간 동기화
        if (state.weightMethod === 'DYNAMIC' && dom.dynamicMethodSelect && dom.dynamicMethodSelect.value === 'manual') {
          renderManualWeightInputs();
        }
      });

      // 우클릭 시 선택 해제 지원
      tag.addEventListener('contextmenu', (e) => {
        e.preventDefault();
        tag.classList.remove('selected');
        if (state.weightMethod === 'DYNAMIC' && dom.dynamicMethodSelect && dom.dynamicMethodSelect.value === 'manual') {
          renderManualWeightInputs();
        }
      });
    });
  }

  // ─────────────────────────────────────────────────────────────
  // 6-1. 가변 비중 (Dynamic Factor Weighting) 설정 모듈
  // ─────────────────────────────────────────────────────────────
  const FACTOR_LABEL_MAP = {
    'per': 'PER',
    'pbr': 'PBR',
    'psr': 'PSR',
    'pcr': 'PCR',
    'por': 'POR',
    'pfcr': 'PFCR',
    'prr': 'PRR',
    'pgpr': 'PGPR',
    'peg': 'PEG',
    'ncav': 'NCAV',
    'ncav_ratio': 'NCAV',
    'shareholder_yield': '주주수익률',
    'dividend_yield': '배당수익률',
    'ev_ebitda': 'EV/EBITDA',
    'ev_ebit': 'EV/EBIT',
    'ev_sales': 'EV/Sales',
    'ev_fcf': 'EV/FCF',
    'roe': 'ROE',
    'roa': 'ROA',
    'roic': 'ROIC',
    'gpa': 'GP/A',
    'f_score': 'F-Score',
    'altman_z': 'Altman Z',
    'operating_margin': '영업이익률',
    'net_margin': '순이익률',
    'debt_ratio': '부채비율',
    'current_ratio': '유동비율',
    'momentum_1m': '1M 모멘텀',
    'momentum_3m': '3M 모멘텀',
    'momentum_6m': '6M 모멘텀',
    'momentum_12m': '12M 모멘텀',
    'high_52w': '52주 신고가',
    'high_52w_ratio': '52주 신고가',
    'rsi_14': 'RSI(14)',
    'volatility': '변동성',
    'sharpe': '샤프비율',
    'sortino': '소르티노',
    'beta': '베타',
    'rev_growth': '매출증가율',
    'op_growth': '영업이익증가율',
    'net_growth': '순이익증가율',
    'foreign_holding_ratio': '외인소진율',
    'foreign_net_buy_20d': '외인순매수',
    'inst_net_buy_20d': '기관순매수',
    'retail_net_buy_20d': '개인순매수'
  };

  function setupDynamicWeight() {
    if (!dom.weightGroup) return;

    // 비중 모드 버튼 (동일 비중 vs 가변 비중 vs 최적화 비중) 클릭 이벤트
    dom.weightGroup.querySelectorAll('.cq-pill-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        if (btn.classList.contains('disabled')) return;

        dom.weightGroup.querySelectorAll('.cq-pill-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const weightMode = (btn.dataset.weight || 'EQUAL').toUpperCase();
        state.weightMethod = weightMode;

        if (weightMode === 'OPTIMIZE') {
          if (dom.optimizeWeightBox) dom.optimizeWeightBox.style.display = 'flex';
          if (dom.dynamicWeightBox) dom.dynamicWeightBox.style.display = 'none';
        } else if (weightMode === 'DYNAMIC') {
          if (dom.dynamicWeightBox) dom.dynamicWeightBox.style.display = 'flex';
          if (dom.optimizeWeightBox) dom.optimizeWeightBox.style.display = 'none';
          updateDynamicWeightUI();
        } else {
          if (dom.dynamicWeightBox) dom.dynamicWeightBox.style.display = 'none';
          if (dom.optimizeWeightBox) dom.optimizeWeightBox.style.display = 'none';
        }
      });
    });

    // 방식 선택 드롭다운 변경 이벤트
    if (dom.dynamicMethodSelect) {
      dom.dynamicMethodSelect.addEventListener('change', () => {
        updateDynamicWeightUI();
      });
    }

    // 가변 강도 람다(lambda) 슬라이더 이벤트
    if (dom.dynamicLambda && dom.dynamicLambdaVal) {
      dom.dynamicLambda.addEventListener('input', (e) => {
        const val = parseFloat(e.target.value);
        dom.dynamicLambdaVal.textContent = isNaN(val) ? '0.50' : val.toFixed(2);
      });
    }

    // 최적화 중복·상관 억제 람다(lambda) 슬라이더 이벤트
    if (dom.optLambda && dom.optLambdaVal) {
      dom.optLambda.addEventListener('input', (e) => {
        const val = parseFloat(e.target.value);
        dom.optLambdaVal.textContent = isNaN(val) ? '0.50' : val.toFixed(2);
      });
    }

    // 최적화 비중 급변 억제 에타(eta) 슬라이더 이벤트
    if (dom.optEta && dom.optEtaVal) {
      dom.optEta.addEventListener('input', (e) => {
        const val = parseFloat(e.target.value);
        dom.optEtaVal.textContent = isNaN(val) ? '0.10' : val.toFixed(2);
      });
    }
  }

  function updateDynamicWeightUI() {
    const method = dom.dynamicMethodSelect ? dom.dynamicMethodSelect.value : 'momentum';
    if (method === 'manual') {
      if (dom.manualWeightSection) dom.manualWeightSection.style.display = 'flex';
      if (dom.autoDynamicSection) dom.autoDynamicSection.style.display = 'none';
      renderManualWeightInputs();
    } else {
      if (dom.manualWeightSection) dom.manualWeightSection.style.display = 'none';
      if (dom.autoDynamicSection) dom.autoDynamicSection.style.display = 'block';
    }
  }

  function renderManualWeightInputs() {
    if (!dom.manualWeightList) return;

    const factors = collectSelectedFactors();
    if (!factors || factors.length === 0) {
      dom.manualWeightList.innerHTML = `
        <div style="font-size: 0.78rem; color: #94a3b8; padding: 6px;">
          선택된 팩터가 없습니다. 위 팩터 카테고리에서 팩터를 선택해 주세요.
        </div>
      `;
      if (dom.manualWeightSumBadge) dom.manualWeightSumBadge.textContent = '합계: 0%';
      return;
    }

    const defaultPct = Math.floor(100 / factors.length);
    let remainder = 100 - (defaultPct * factors.length);

    // 기존 입력된 값 보존
    const currentValues = {};
    dom.manualWeightList.querySelectorAll('.cq-manual-weight-input').forEach(inp => {
      const f = inp.dataset.factor;
      if (f) currentValues[f] = parseFloat(inp.value);
    });

    const rowsHtml = factors.map((f, idx) => {
      const metric = f.metric;
      const label = FACTOR_LABEL_MAP[metric] || metric.toUpperCase();
      let initVal = currentValues[metric];
      if (initVal === undefined || isNaN(initVal)) {
        initVal = defaultPct + (idx === 0 ? remainder : 0);
      }

      return `
        <div class="cq-manual-weight-row">
          <span class="cq-manual-weight-name">
            <i class="fa-solid fa-cube text-primary" style="font-size: 0.7rem;"></i>
            ${label}
          </span>
          <div class="cq-manual-weight-input-wrap">
            <input type="number" class="cq-manual-weight-input" data-factor="${metric}" value="${initVal}" min="0" max="100" step="1">
            <span class="cq-manual-weight-unit">%</span>
          </div>
        </div>
      `;
    }).join('');

    dom.manualWeightList.innerHTML = rowsHtml;

    dom.manualWeightList.querySelectorAll('.cq-manual-weight-input').forEach(inp => {
      inp.addEventListener('input', updateManualWeightSum);
    });

    updateManualWeightSum();
  }

  function updateManualWeightSum() {
    if (!dom.manualWeightList || !dom.manualWeightSumBadge) return;
    let total = 0;
    dom.manualWeightList.querySelectorAll('.cq-manual-weight-input').forEach(inp => {
      const val = parseFloat(inp.value);
      if (!isNaN(val)) total += val;
    });

    dom.manualWeightSumBadge.textContent = `합계: ${Math.round(total)}%`;
    if (Math.abs(total - 100) < 0.1) {
      dom.manualWeightSumBadge.classList.remove('invalid');
    } else {
      dom.manualWeightSumBadge.classList.add('invalid');
    }
  }

  function collectWeightConfig() {
    if (state.weightMethod === 'OPTIMIZE') {
      const obj = dom.optObjectiveSelect ? dom.optObjectiveSelect.value : 'ic_regularized';
      const lb = dom.optLookback ? dom.optLookback.value : '12M';
      const minW = dom.optMinWeight ? parseFloat(dom.optMinWeight.value) || 5.0 : 5.0;
      const maxW = dom.optMaxWeight ? parseFloat(dom.optMaxWeight.value) || 50.0 : 50.0;
      const lambdaV = dom.optLambda ? parseFloat(dom.optLambda.value) : 0.5;
      const etaV = dom.optEta ? parseFloat(dom.optEta.value) : 0.1;
      const shrink = dom.optShrinkage ? dom.optShrinkage.checked : true;
      const flipIC = dom.optFlipNegativeIC ? dom.optFlipNegativeIC.checked : false;

      return {
        weight_mode: 'optimize',
        optimize_weight_config: {
          objective: obj,
          lookback: lb,
          min_weight: minW,
          max_weight: maxW,
          lambda_val: isNaN(lambdaV) ? 0.5 : lambdaV,
          eta_val: isNaN(etaV) ? 0.1 : etaV,
          shrinkage: shrink,
          flip_negative_ic: flipIC
        }
      };
    }

    const isDynamic = state.weightMethod === 'DYNAMIC';
    const method = dom.dynamicMethodSelect ? dom.dynamicMethodSelect.value : 'momentum';
    const lookback = dom.dynamicLookback ? dom.dynamicLookback.value : '3M';
    const unit = dom.dynamicUnit ? dom.dynamicUnit.value : 'factor';
    const lambdaVal = dom.dynamicLambda ? parseFloat(dom.dynamicLambda.value) : 0.5;

    const manualWeights = {};
    if (method === 'manual' && dom.manualWeightList) {
      dom.manualWeightList.querySelectorAll('.cq-manual-weight-input').forEach(input => {
        const factorKey = input.dataset.factor;
        const val = parseFloat(input.value) || 0;
        manualWeights[factorKey] = val;
      });
    }

    return {
      weight_mode: isDynamic ? 'dynamic' : 'equal',
      dynamic_weight_config: {
        method: method,
        lookback: lookback,
        unit: unit,
        lambda_val: isNaN(lambdaVal) ? 0.5 : lambdaVal,
        manual_weights: manualWeights
      }
    };
  }

  function renderAppliedFactorWeights(appliedWeights, diagnostics) {
    if (!dom.factorWeightsCard || !dom.factorWeightsList) return;

    if (!appliedWeights || Object.keys(appliedWeights).length === 0) {
      dom.factorWeightsCard.style.display = 'none';
      return;
    }

    if (dom.factorWeightsModeBadge) {
      if (state.weightMethod === 'OPTIMIZE') {
        const objNames = {
          'ic_regularized': '정규화 예측력',
          'ic_prop': '예측력(IC) 비례',
          'ic_ir': '안정성(IR) 기반',
          'risk_parity': '위험균등(ERC)',
          'min_variance': '최소분산',
          'hrp': 'HRP 군집'
        };
        const objKey = diagnostics?.objective || (dom.optObjectiveSelect ? dom.optObjectiveSelect.value : 'ic_regularized');
        const objLabel = objNames[objKey] || objKey.toUpperCase();
        dom.factorWeightsModeBadge.textContent = `최적화 비중 (${objLabel})`;
        dom.factorWeightsModeBadge.style.background = 'rgba(168, 85, 247, 0.2)';
        dom.factorWeightsModeBadge.style.color = '#c084fc';
        dom.factorWeightsModeBadge.style.borderColor = 'rgba(168, 85, 247, 0.4)';
      } else if (state.weightMethod === 'DYNAMIC') {
        dom.factorWeightsModeBadge.textContent = '가변 비중 적용됨';
        dom.factorWeightsModeBadge.style.background = '';
        dom.factorWeightsModeBadge.style.color = '';
        dom.factorWeightsModeBadge.style.borderColor = '';
      } else {
        dom.factorWeightsModeBadge.textContent = '동일 비중 결합';
        dom.factorWeightsModeBadge.style.background = '';
        dom.factorWeightsModeBadge.style.color = '';
        dom.factorWeightsModeBadge.style.borderColor = '';
      }
    }

    let badgesHtml = Object.entries(appliedWeights).map(([metric, pct]) => {
      const label = FACTOR_LABEL_MAP[metric] || metric.toUpperCase();
      const pctVal = typeof pct === 'number' ? pct.toFixed(1) : pct;
      return `
        <span class="cq-factor-weight-pill">
          <strong>${label}</strong>
          <span class="weight-pct">${pctVal}%</span>
        </span>
      `;
    }).join('');

    // 최적화 진단 정보 (평균 Rank IC) 렌더링
    if (diagnostics && diagnostics.mean_rank_ic && Object.keys(diagnostics.mean_rank_ic).length > 0) {
      const icPills = Object.entries(diagnostics.mean_rank_ic).map(([metric, icVal]) => {
        const label = FACTOR_LABEL_MAP[metric] || metric.toUpperCase();
        const icNum = Number(icVal);
        const sign = icNum >= 0 ? '+' : '';
        const cls = icNum >= 0 ? 'positive' : 'negative';
        return `
          <span class="cq-opt-ic-pill ${cls}">
            <span>${label} IC:</span>
            <strong>${sign}${icNum.toFixed(3)}</strong>
          </span>
        `;
      }).join('');

      badgesHtml += `
        <div class="cq-opt-diag-container" style="width: 100%;">
          <div class="cq-opt-diag-header">
            <span><i class="fa-solid fa-chart-simple text-primary"></i> 팩터별 평균 Rank IC (예측력)</span>
          </div>
          <div class="cq-opt-diag-row">
            ${icPills}
          </div>
        </div>
      `;
    }

    // 최적화 대체 적용 안내 메시지가 있을 경우 배너 렌더링
    if (diagnostics && diagnostics.fallback_reason) {
      badgesHtml += `
        <div class="cq-fallback-banner" style="width: 100%;">
          <i class="fa-solid fa-triangle-exclamation"></i>
          <span>${diagnostics.fallback_reason}</span>
        </div>
      `;
      showStatusBanner(diagnostics.fallback_reason, 'warning');
    }

    dom.factorWeightsList.innerHTML = badgesHtml;
    dom.factorWeightsCard.style.display = 'flex';
  }

  // ─────────────────────────────────────────────────────────────
  // 7. 필터 및 팩터 데이터 수집
  // ─────────────────────────────────────────────────────────────
  function collectGeneralFilters() {
    return {
      exclude_financials: !!dom.filterNoFinance?.checked,
      exclude_holding: !!dom.filterNoHolding?.checked,
      exclude_administrative: !!dom.filterNoManaged?.checked,
      exclude_loss: !!dom.filterNoDeficitQuarter?.checked || !!dom.filterNoDeficitAnnual?.checked,
      exclude_china: !!dom.filterNoChinese?.checked,
      small_cap_bottom_20: !!dom.filterSmallCapOnly?.checked,
      profit_only_4q: !!dom.filterProfit4Q?.checked
    };
  }

  function collectCustomFilters() {
    if (!dom.filterList) return [];
    const filters = [];
    const opMap = {
      'LTE': '<=',
      'GTE': '>=',
      'LT': '<',
      'GT': '>',
      'BETWEEN': 'range'
    };

    dom.filterList.querySelectorAll('.cq-filter-row').forEach(row => {
      const metricEl = row.querySelector('.cq-filter-metric');
      const opEl = row.querySelector('.cq-filter-op');
      const valEl = row.querySelector('.cq-filter-val');

      if (!metricEl || !opEl || !valEl) return;
      const rawMetricVal = metricEl.value;
      const metric = rawMetricVal === 'DIV_YIELD' ? 'dividend_yield' : rawMetricVal.toLowerCase();
      const rawOp = opEl.value;
      const op = opMap[rawOp] || '<=';
      const val = parseFloat(valEl.value);

      if (isNaN(val)) return;

      if (op === 'range') {
        filters.push({
          metric: metric,
          operator: 'range',
          min: Math.min(val * 0.5, val),
          max: Math.max(val * 1.5, val)
        });
      } else {
        filters.push({
          metric: metric,
          operator: op,
          value: val
        });
      }
    });

    if (dom.filterMaxDebtRatio && dom.filterMaxDebtRatio.value !== '') {
      const maxDebt = parseFloat(dom.filterMaxDebtRatio.value);
      if (!isNaN(maxDebt)) {
        filters.push({ metric: 'debt_ratio', operator: '<=', value: maxDebt });
      }
    }
    if (dom.filterMinTradingValue && dom.filterMinTradingValue.value !== '') {
      const minTv = parseFloat(dom.filterMinTradingValue.value);
      if (!isNaN(minTv)) {
        filters.push({ metric: 'trading_value', operator: '>=', value: minTv });
      }
    }
    return filters;
  }

  function collectSelectedFactors() {
    if (!dom.factorPool) return [{ metric: 'momentum_12m', direction: 'desc' }];
    const factors = [];

    const factorKeyMap = {
      'PER': 'per',
      'PBR': 'pbr',
      'PSR': 'psr',
      'PCR': 'pcr',
      'DIV_YIELD': 'dividend_yield',
      'EV_EBITDA': 'ev_ebitda',
      'EV_EBIT': 'ev_ebit',
      'EV_SALES': 'ev_sales',
      'EV_FCF': 'ev_fcf',
      'ROE': 'roe',
      'ROA': 'roa',
      'OP_MARGIN': 'operating_margin',
      'DEBT_RATIO': 'debt_ratio',
      'CURRENT_RATIO': 'current_ratio',
      'F_SCORE': 'f_score',
      'MOM_1M': 'momentum_1m',
      'MOM_3M': 'momentum_3m',
      'MOM_6M': 'momentum_6m',
      'MOM_12M': 'momentum_12m',
      'HIGH_52W': 'high_52w',
      'REV_GROWTH': 'rev_growth',
      'OP_GROWTH': 'op_growth',
      'NET_GROWTH': 'net_growth'
    };

    dom.factorPool.querySelectorAll('.cq-factor-tag.selected').forEach(tag => {
      const rawFactor = tag.dataset.factor;
      const metric = factorKeyMap[rawFactor] || rawFactor.toLowerCase();
      const direction = (tag.dataset.direction || DEFAULT_FACTOR_DIRECTIONS[rawFactor] || 'DESC').toLowerCase();

      factors.push({
        metric: metric,
        direction: direction
      });
    });

    if (factors.length === 0) {
      factors.push({ metric: 'per', direction: 'asc' });
      factors.push({ metric: 'roe', direction: 'desc' });
    }

    return factors;
  }

  // ─────────────────────────────────────────────────────────────
  // 8. 종목 스크리닝 API 연동 및 테이블 렌더링
  // ─────────────────────────────────────────────────────────────
  async function runScreening() {
    const rawIndustryVal = dom.industrySelect ? dom.industrySelect.value : 'ALL';
    const isAll = isAllIndustry(rawIndustryVal);
    const topN = parseInt(dom.topN?.value || '20', 10);
    const normCountry = normalizeCountryCode(state.country);

    const weightCfg = collectWeightConfig();

    const payload = {
      country: normCountry,
      market: state.market,
      industry: isAll ? null : rawIndustryVal,
      industry_filter: isAll ? [] : [rawIndustryVal],
      general_filters: collectGeneralFilters(),
      custom_filters: collectCustomFilters(),
      factors: collectSelectedFactors(),
      top_n: topN,
      ...weightCfg
    };

    setButtonLoading(dom.btnRunScreen, true, '분석 계산 중...');
    showLoading(`[${normCountry}] 조건 종목 스크리닝 및 팩터 랭킹 연산 중...`);
    hideStatusBanner();

    try {
      const response = await fetch('/api/custom_quant/screen', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        const errJson = await response.json().catch(() => ({}));
        throw new Error(errJson.message || `서버 에러 (${response.status})`);
      }

      const res = await response.json();
      if (res.status === 'error') {
        throw new Error(res.message || '종목 스크리닝 실패');
      }
      const stockList = res.results || res.stocks || [];

      if (stockList.length === 0) {
        const diagMsg = res.message || (res.diagnostic && res.diagnostic.message) || '';
        showStatusBanner(`[${normCountry}] 조건에 부합하는 종목이 없습니다. ${diagMsg} 필터(금융주/지주사/중국기업 제외 등)를 완화해 보세요.`, 'warning');
      } else {
        showStatusBanner(`[${normCountry}] ${stockList.length}개 종목 스크리닝이 완료되었습니다.`, 'success');
      }

      renderScreeningTable(stockList);
      renderAppliedFactorWeights(res.applied_factor_weights, res.optimization_diagnostics);
      const cqResEl = document.querySelector('#tabCustomQuant .cq-results-container');
      if (cqResEl) cqResEl.scrollIntoView({ behavior: 'smooth', block: 'start' });

    } catch (err) {
      console.error('[Custom Quant] 스크리닝 실패:', err);
      showStatusBanner(`종목 스크리닝 실패: ${err.message}`, 'error');
      alert(`종목 스크리닝 중 오류가 발생했습니다: ${err.message}`);
      if (dom.tableBody) {
        const colSpan = state.showAllocation ? 13 : 11;
        dom.tableBody.innerHTML = `
          <tr>
            <td colspan="${colSpan}" style="text-align: center; color: #fca5a5; padding: 28px;">
              <i class="fa-solid fa-triangle-exclamation"></i> 종목 스크리닝 실패: ${err.message}
            </td>
          </tr>
        `;
      }
    } finally {
      hideLoading();
      setButtonLoading(dom.btnRunScreen, false);
    }
  }

  function syncAllocationHeaderVisibility() {
    document.querySelectorAll('#paneCustomQuant .cq-alloc-col').forEach(th => {
      th.style.display = state.showAllocation ? '' : 'none';
    });
  }

  function renderScreeningTable(stocks) {
    if (!dom.tableBody) return;
    state.lastScreenedStocks = Array.isArray(stocks) ? stocks : [];
    syncAllocationHeaderVisibility();

    if (dom.screeningCount) {
      dom.screeningCount.textContent = `총 ${state.lastScreenedStocks.length}개 종목 편입`;
    }

    const colSpan = state.showAllocation ? 13 : 11;
    if (state.lastScreenedStocks.length === 0) {
      dom.tableBody.innerHTML = `
        <tr>
          <td colspan="${colSpan}" style="text-align: center; color: var(--text-secondary); padding: 30px;">
            설정된 필터 및 팩터 조건을 충족하는 종목이 없습니다. 필터 범위를 완화해 보세요.
          </td>
        </tr>
      `;
      return;
    }

    const totalCapital = parseFloat(dom.initCapital?.value || '10000000') || 10000000;
    const topNCount = Math.max(1, parseInt(dom.topN?.value || '20', 10) || 20);
    const targetWeightPct = 100.0 / topNCount;
    const allocAmount = totalCapital / topNCount;

    const rowsHtml = state.lastScreenedStocks.map((s, idx) => {
      const rank = s.rank || (idx + 1);
      const ticker = s.ticker || '-';
      const name = s.name || ticker;
      const industry = s.industry || s.sector || '-';

      // 복합 점수 (composite_score 또는 factors.composite_rank)
      let score = '-';
      if (s.composite_score !== undefined) {
        score = (Number(s.composite_score) * 100).toFixed(1);
      } else if (s.factors && s.factors.composite_rank !== undefined) {
        score = Number(s.factors.composite_rank).toFixed(1);
      }

      // 팩터 추출
      const per = s.per !== undefined ? s.per : (s.factors ? s.factors.per : null);
      const pbr = s.pbr !== undefined ? s.pbr : (s.factors ? s.factors.pbr : null);
      const roe = s.roe !== undefined ? s.roe : (s.factors ? s.factors.roe : null);
      const mom12m = s.momentum_12m !== undefined ? s.momentum_12m : (s.factors ? s.factors.momentum_12m : null);
      const marketCap = s.market_cap;

      const allocCells = state.showAllocation
        ? `
          <td class="cq-alloc-pct">${targetWeightPct.toFixed(1)}%</td>
          <td class="cq-alloc-amt">${formatCurrency(allocAmount, state.country)}</td>
        `
        : '';

      return `
        <tr>
          <td style="font-weight: 700; color: #6366f1;">${rank}</td>
          <td><span class="cq-ticker-code">${ticker}</span></td>
          <td style="font-weight: 600;">${name}</td>
          <td style="color: var(--text-secondary); font-size: 0.8rem;">${industry}</td>
          <td><span class="cq-score-pill">${score}</span></td>
          <td>${formatNumber(per, 1)}</td>
          <td>${formatNumber(pbr, 2)}</td>
          <td class="${roe > 0 ? 'text-positive' : ''}">${formatPercent(roe)}</td>
          <td class="${mom12m > 0 ? 'text-positive' : (mom12m < 0 ? 'text-negative' : '')}">${formatPercent(mom12m)}</td>
          <td style="font-size: 0.8rem; color: #cbd5e1;">${formatCap(marketCap, state.country)}</td>
          ${allocCells}
          <td>
            <button type="button" class="cq-btn-insight" data-stock-idx="${idx}">
              <i class="fa-solid fa-magnifying-glass-chart"></i> 공시/AI요약
            </button>
          </td>
        </tr>
      `;
    }).join('');

    dom.tableBody.innerHTML = rowsHtml;

    dom.tableBody.querySelectorAll('.cq-btn-insight').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.dataset.stockIdx || '-1', 10);
        const stock = state.lastScreenedStocks[idx];
        if (stock) openStockInsightDrawer(stock);
      });
    });
  }

  // ─────────────────────────────────────────────────────────────
  // 9. 전략 백테스트 API 연동, KPI 카드 및 차트 렌더링
  // ─────────────────────────────────────────────────────────────
  async function runBacktest(options) {
    const opts = (options && typeof options === 'object' && !(options instanceof Event)) ? options : {};
    const rawIndustryVal = dom.industrySelect ? dom.industrySelect.value : 'ALL';
    const isAll = isAllIndustry(rawIndustryVal);
    const topN = parseInt(dom.topN?.value || '20', 10);
    const normCountry = normalizeCountryCode(state.country);
    const execCostCfg = getExecutionCostOptions();
    const advValCfg = getAdvancedValidationOptions();
    const weightCfg = collectWeightConfig();

    const effLookbackDays = Number.isFinite(Number(opts.lookback_days))
      ? Math.max(5, parseInt(opts.lookback_days, 10))
      : advValCfg.lookback_days;
    const effStopLossPct = (opts.stop_loss_pct !== undefined && opts.stop_loss_pct !== null && Number.isFinite(Number(opts.stop_loss_pct)))
      ? Number(opts.stop_loss_pct)
      : advValCfg.stop_loss_pct;

    const payload = {
      country: normCountry,
      market: state.market,
      benchmark: document.getElementById('cqBenchmarkSelect')?.value || 'AUTO',
      industry: isAll ? null : rawIndustryVal,
      industry_filter: isAll ? [] : [rawIndustryVal],
      general_filters: collectGeneralFilters(),
      custom_filters: collectCustomFilters(),
      factors: collectSelectedFactors(),
      start_date: dom.startDate?.value || '2018-01-02',
      end_date: dom.endDate?.value || new Date().toISOString().split('T')[0],
      initial_capital: parseFloat(dom.initCapital?.value || '10000000'),
      rebalance_period: dom.rebalance?.value || 'Q',
      top_n: topN,
      num_holdings: topN,
      fee_bps: execCostCfg.fee_bps,
      slippage_bps: execCostCfg.slippage_bps,
      next_open_execution: execCostCfg.next_open_execution,
      lookback_days: effLookbackDays,
      transaction_cost: (execCostCfg.fee_bps + execCostCfg.slippage_bps) / 10000.0,
      ...weightCfg
    };

    if (effStopLossPct !== null && effStopLossPct > 0) {
      payload.stop_loss_pct = effStopLossPct;
    }

    const effectivePresetId = opts.presetId || state.activePresetId || null;
    if (effectivePresetId) {
      payload.preset_id = effectivePresetId;
      const presetObj = getLabPresetById(effectivePresetId);
      const mergedPresetParams = Object.assign({}, (presetObj && presetObj.params) ? presetObj.params : {});
      if (Number.isFinite(effLookbackDays)) {
        mergedPresetParams.lookback_days = effLookbackDays;
        if (effectivePresetId === 'seasonality_trend') mergedPresetParams.sma_window = effLookbackDays;
        else if (effectivePresetId === 'fear_pullback') mergedPresetParams.sma_window = effLookbackDays;
        else if (effectivePresetId === 'lw_vol_breakout') mergedPresetParams.trend_sma = effLookbackDays;
        else if (effectivePresetId === 'dual_momentum_etf') mergedPresetParams.momentum_days = effLookbackDays;
      }
      if (effStopLossPct !== null && effStopLossPct > 0 && 'stop_loss_pct' in mergedPresetParams) {
        mergedPresetParams.stop_loss_pct = effStopLossPct;
      }
      payload.preset_params = mergedPresetParams;
    }

    const effectiveTickers = (Array.isArray(opts.tickers) && opts.tickers.length > 0)
      ? opts.tickers
      : (Array.isArray(state.presetTickers) && state.presetTickers.length > 0 ? state.presetTickers : null);
    if (effectiveTickers) {
      payload.tickers = effectiveTickers;
    }

    state.isBacktestRunning = true;
    const startedAt = Date.now();
    const activePresetMeta = effectivePresetId ? getLabPresetById(effectivePresetId) : null;
    const resolvedPresetName = opts.presetName || (activePresetMeta ? activePresetMeta.name : '');
    const progressHeading = resolvedPresetName
      ? `[${resolvedPresetName}] 백테스트 및 과최적화 검증 중...`
      : `[${normCountry}] 전략 백테스트 및 과최적화 검증 중...`;

    setButtonLoading(dom.btnRunBacktest, true, '검증 실행 중...');
    startBacktestProgressFeedback(progressHeading);
    hideStatusBanner();

    try {
      const response = await fetch('/api/custom_quant/backtest', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        const errJson = await response.json().catch(() => ({}));
        throw new Error(errJson.message || `백테스트 에러 (${response.status})`);
      }

      const res = await response.json();

      if (res.status === 'error') {
        throw new Error(res.message || '백테스트 실패');
      }

      // 초고속 캐시 응답 시에도 단계별 진행 피드백이 자연스럽게 전환되도록 최소 240ms 표시
      const elapsed = Date.now() - startedAt;
      if (elapsed < 240) {
        setBacktestProgressStep(2);
        await new Promise(resolve => setTimeout(resolve, 110));
        setBacktestProgressStep(3);
        await new Promise(resolve => setTimeout(resolve, 110));
      }
      setBacktestProgressStep(4);

      state.lastBacktestResult = res;

      // 0) 체결 가정 주의 배너(execution_note) 갱신 (닫기 불가 1줄 배너)
      const execNote = res.execution_note || (res.preset_meta && res.preset_meta.execution_note) || '';
      renderExecutionNoteBanner(execNote);

      // 1) KPI 카드 갱신 (4열 핵심 KPI + 신호등 + 보조 스트립)
      renderKPIs(res, payload.initial_capital);

      // 2) Chart.js 수익률 차트 렌더링 (IS/OOS 분할선 및 음영 포함)
      renderBacktestChart(res);

      // 2-1) 과최적화 진단 리포트 렌더링 (사이드바이사이드 IS/OOS 카드 + 테이블 + 경고 + 안정성)
      renderOverfittingAnalysis(res);

      // 3) 적용된 팩터 비중 배지 렌더링
      renderAppliedFactorWeights(res.latest_factor_weights || res.applied_factor_weights, res.optimization_diagnostics);

      // 4) 최신 편입 종목 목록이 함께 응답된 경우 테이블 자동 갱신
      if (res.latest_portfolio && Array.isArray(res.latest_portfolio) && res.latest_portfolio.length > 0) {
        renderScreeningTable(res.latest_portfolio);
      }

      const cqResEl = dom.resultsContainer || document.querySelector('#paneCustomQuant .cq-results-container');
      if (cqResEl && window.innerWidth <= 1100) {
        cqResEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      const fxNote = (res.currency === 'USD' && res.fx_rate) ? ` · 적용 환율 1$=${Number(res.fx_rate).toLocaleString()}원` : '';
      const strategyLabel = resolvedPresetName ? `${resolvedPresetName}` : `${state.country} 퀀트 전략`;
      const riskTag = res.validation?.risk_level ? ` · 과최적화 ${res.validation.risk_level}(${res.validation.overfitting_score}점)` : '';
      showStatusBanner(`[${strategyLabel}] 백테스트 완료! (CAGR: ${res.metrics?.cagr || 0}%, MDD: -${Math.abs(res.metrics?.mdd || 0)}%${riskTag}${fxNote})`, 'success');

    } catch (err) {
      console.error('[Custom Quant] 백테스트 실패:', err);
      showStatusBanner(`백테스트 실행 실패: ${err.message}`, 'error');
    } finally {
      state.isBacktestRunning = false;
      stopBacktestProgressFeedback();
      hideLoading();
      setButtonLoading(dom.btnRunBacktest, false);
    }
  }

  function updateOverfitKpiCard(validation) {
    if (!dom.kpiOverfitCard) return;

    if (!validation || typeof validation !== 'object') {
      dom.kpiOverfitCard.className = 'cq-kpi-card cq-kpi-overfit-card risk-idle';
      if (dom.kpiOverfitBadge) dom.kpiOverfitBadge.className = 'cq-kpi-risk-badge risk-idle';
      if (dom.kpiOverfitIcon) dom.kpiOverfitIcon.className = 'fa-solid fa-shield-halved';
      if (dom.kpiOverfitLevel) dom.kpiOverfitLevel.textContent = '대기';
      if (dom.kpiOverfitScore) dom.kpiOverfitScore.textContent = '- / 100';
      if (dom.kpiOverfitSub) dom.kpiOverfitSub.textContent = '실행 시 70:30 자동 검증';
      if (dom.highRiskCallout) dom.highRiskCallout.style.display = 'none';
      return;
    }

    const rawLevel = String(validation.risk_level || 'MEDIUM').toUpperCase();
    const level = (rawLevel === 'LOW' || rawLevel === 'HIGH') ? rawLevel : 'MEDIUM';
    const rawScore = Number(validation.overfitting_score);
    const score = Number.isFinite(rawScore) ? Math.max(0, Math.min(100, Math.round(rawScore))) : 0;
    const warnings = Array.isArray(validation.warnings)
      ? validation.warnings.filter(w => w !== null && w !== undefined && String(w).trim() !== '')
      : [];

    const riskConfig = {
      LOW: {
        cls: 'risk-low',
        icon: 'fa-solid fa-circle-check',
        label: '안전 (LOW)',
        sub: warnings.length > 0 ? `주의 참고 ${warnings.length}건 · 전반적 안정` : 'IS/OOS 안정성 기준 통과'
      },
      MEDIUM: {
        cls: 'risk-medium',
        icon: 'fa-solid fa-triangle-exclamation',
        label: '주의 (MEDIUM)',
        sub: warnings.length > 0 ? `경고 ${warnings.length}건 · 검증 지표 확인` : '구간별 성과 변동 주의'
      },
      HIGH: {
        cls: 'risk-high',
        icon: 'fa-solid fa-circle-exclamation',
        label: '위험 (HIGH)',
        sub: warnings.length > 0 ? `경고 ${warnings.length}건 · 과최적화 위험` : 'OOS 급락 또는 표본 부족'
      }
    }[level];

    dom.kpiOverfitCard.className = `cq-kpi-card cq-kpi-overfit-card ${riskConfig.cls}`;
    if (dom.kpiOverfitBadge) dom.kpiOverfitBadge.className = `cq-kpi-risk-badge ${riskConfig.cls}`;
    if (dom.kpiOverfitIcon) dom.kpiOverfitIcon.className = riskConfig.icon;
    if (dom.kpiOverfitLevel) dom.kpiOverfitLevel.textContent = riskConfig.label;
    if (dom.kpiOverfitScore) dom.kpiOverfitScore.textContent = `${score} / 100`;
    if (dom.kpiOverfitSub) dom.kpiOverfitSub.textContent = riskConfig.sub;

    if (dom.highRiskCallout) {
      if (level === 'HIGH') {
        const primaryWarn = warnings.length > 0
          ? warnings[0]
          : '학습 구간(IS) 대비 검증 구간(OOS) 성과가 급격히 하락했거나 거래 표본이 부족합니다.';
        if (dom.highRiskCalloutText) {
          dom.highRiskCalloutText.textContent = `과최적화 점수 ${score}/100점 — ${primaryWarn}`;
        }
        dom.highRiskCallout.style.display = 'flex';
      } else {
        dom.highRiskCallout.style.display = 'none';
      }
    }
  }

  function renderOverfittingAnalysis(resOrValidation, legacyOverfitArg, execConfigArg) {
    if (!dom.overfitCard) return;

    // 전체 응답 객체(res) 또는 validation / legacy overfitting_analysis 직접 전달 모두 지원
    let validation = null;
    let legacy = legacyOverfitArg || null;
    let execCfg = execConfigArg || null;

    if (resOrValidation && typeof resOrValidation === 'object') {
      if (resOrValidation.validation || resOrValidation.overfitting_analysis || resOrValidation.execution_config) {
        validation = resOrValidation.validation || null;
        legacy = resOrValidation.overfitting_analysis || legacy;
        execCfg = resOrValidation.execution_config || execCfg;
      } else if (
        resOrValidation.overfitting_score !== undefined ||
        resOrValidation.is_oos_split_date !== undefined ||
        resOrValidation.param_stability !== undefined ||
        Array.isArray(resOrValidation.warnings)
      ) {
        validation = resOrValidation;
      } else if (resOrValidation.in_sample && resOrValidation.out_of_sample) {
        legacy = resOrValidation;
      }
    }

    // 구버전 응답(overfitting_analysis만 존재) 시 우아한 폴백 합성
    if (!validation && legacy && legacy.in_sample && legacy.out_of_sample) {
      const legacyLevel = String(legacy.risk_level || 'MEDIUM').toUpperCase();
      const fallbackScore = legacyLevel === 'LOW' ? 18 : (legacyLevel === 'HIGH' ? 72 : 42);
      validation = {
        is_oos_split_date: legacy.split_date || legacy.out_of_sample.start_date || '',
        in_sample: legacy.in_sample,
        out_of_sample: legacy.out_of_sample,
        overfitting_score: fallbackScore,
        risk_level: legacyLevel,
        warnings: legacy.risk_comment ? [legacy.risk_comment] : [],
        param_stability: []
      };
    }

    if (!validation || (!validation.in_sample && !validation.out_of_sample)) {
      dom.overfitCard.style.display = 'none';
      updateOverfitKpiCard(null);
      return;
    }

    // 상단 4열 KPI 카드의 과최적화 신호등 + HIGH 경고 콜아웃 동기화
    updateOverfitKpiCard(validation);

    // 1) 체결/비용 메타 배지 렌더링
    if (dom.overfitMetaPills) {
      if (execCfg && typeof execCfg === 'object') {
        const isNextOpen = execCfg.next_open_execution !== false;
        const fBps = Number.isFinite(Number(execCfg.fee_bps)) ? Number(execCfg.fee_bps) : 10;
        const sBps = Number.isFinite(Number(execCfg.slippage_bps)) ? Number(execCfg.slippage_bps) : 5;
        dom.overfitMetaPills.innerHTML = `
          <span class="cq-overfit-meta-pill ${isNextOpen ? 'exec-safe' : 'exec-warn'}">
            <i class="fa-solid ${isNextOpen ? 'fa-shield-halved' : 'fa-triangle-exclamation'}"></i>
            ${isNextOpen ? '익일 시가 체결 Open[t+1]' : '당일 종가 체결 Close[t]'}
          </span>
          <span class="cq-overfit-meta-pill">수수료 ${escapeHtml(fBps)} bps</span>
          <span class="cq-overfit-meta-pill">슬리피지 ${escapeHtml(sBps)} bps</span>
        `;
      } else {
        dom.overfitMetaPills.innerHTML = '';
      }
    }

    // 2) 신호등 위험 배지 & 점수 게이지 (0~100점)
    const rawLevel = String(validation.risk_level || 'MEDIUM').toUpperCase();
    const level = (rawLevel === 'LOW' || rawLevel === 'HIGH') ? rawLevel : 'MEDIUM';
    const rawScore = Number(validation.overfitting_score);
    const score = Number.isFinite(rawScore) ? Math.max(0, Math.min(100, Math.round(rawScore))) : 0;

    const levelMeta = {
      LOW: { label: '안전 (LOW)', badgeCls: 'risk-low', valCls: 'score-low', fillCls: 'fill-low' },
      MEDIUM: { label: '주의 (MEDIUM)', badgeCls: 'risk-medium', valCls: 'score-medium', fillCls: 'fill-medium' },
      HIGH: { label: '위험 (HIGH)', badgeCls: 'risk-high', valCls: 'score-high', fillCls: 'fill-high' }
    }[level];

    if (dom.overfitRiskBadge) {
      dom.overfitRiskBadge.className = `cq-overfit-badge ${levelMeta.badgeCls}`;
    }
    if (dom.overfitRiskText) {
      dom.overfitRiskText.textContent = levelMeta.label;
    } else if (dom.overfitRiskBadge) {
      dom.overfitRiskBadge.textContent = levelMeta.label;
    }

    if (dom.overfitTrafficLights) {
      dom.overfitTrafficLights.querySelectorAll('.cq-tl-bulb').forEach(bulb => {
        bulb.classList.toggle('active', bulb.dataset.level === level);
      });
    }

    if (dom.overfitScoreVal) {
      dom.overfitScoreVal.textContent = `${score}`;
      dom.overfitScoreVal.className = `cq-overfit-score-val ${levelMeta.valCls}`;
    }
    if (dom.overfitScoreMeter) {
      dom.overfitScoreMeter.setAttribute('aria-valuenow', String(score));
    }
    if (dom.overfitScoreFill) {
      dom.overfitScoreFill.style.width = `${score}%`;
      dom.overfitScoreFill.className = `cq-score-meter-fill ${levelMeta.fillCls}`;
    }

    const splitDate = validation.is_oos_split_date || legacy?.split_date || '';
    if (dom.overfitSplitDate) {
      if (splitDate) {
        dom.overfitSplitDate.textContent = `IS | OOS 분할일: ${splitDate}`;
        dom.overfitSplitDate.style.display = 'inline-flex';
      } else {
        dom.overfitSplitDate.style.display = 'none';
      }
    }
    if (dom.overfitSplitNote) {
      dom.overfitSplitNote.textContent = splitDate ? `70:30 분할 · 기준일 ${splitDate}` : '70:30 자동 분할 검증';
    }

    // 요약 코멘트 (레거시 risk_comment 있을 때만 노출)
    if (dom.overfitSummary) {
      const comment = (legacy && legacy.risk_comment) ? String(legacy.risk_comment).trim() : '';
      if (comment) {
        dom.overfitSummary.textContent = comment;
        dom.overfitSummary.style.display = 'block';
      } else {
        dom.overfitSummary.style.display = 'none';
      }
    }

    // 보조 검증 지표 (기존 overfitting_analysis에 retention/permutation이 있는 경우 표시)
    if (dom.overfitAuxMetrics) {
      const hasAux = !!(legacy && (legacy.retention_rate !== undefined || legacy.permutation));
      if (hasAux) {
        if (dom.overfitRetention) {
          const ret = Number(legacy.retention_rate || 0).toFixed(1);
          const cagrRet = Number(legacy.cagr_retention || 0).toFixed(1);
          const sharpeRet = Number(legacy.sharpe_retention || 0).toFixed(1);
          dom.overfitRetention.textContent = `${ret}% (CAGR ${cagrRet}% · Sharpe ${sharpeRet}%)`;
        }
        if (dom.overfitPermCI && legacy.permutation) {
          const p = legacy.permutation;
          dom.overfitPermCI.textContent = `실제 -${Math.abs(Number(p.actual_mdd || 0)).toFixed(2)}% (95% CI: -${Math.abs(Number(p.mdd_ci_low || 0)).toFixed(2)}% ~ -${Math.abs(Number(p.mdd_ci_high || 0)).toFixed(2)}%)`;
        }
        dom.overfitAuxMetrics.style.display = 'grid';
      } else {
        dom.overfitAuxMetrics.style.display = 'none';
      }
    }

    // 3) IS vs OOS 사이드바이사이드 비교 카드 + 상세 비교표
    {
      const isSeg = validation.in_sample || {};
      const oosSeg = validation.out_of_sample || {};
      const fmtSignedPct = (v) => {
        const n = Number(v);
        if (!Number.isFinite(n)) return '-';
        return `${n >= 0 ? '+' : ''}${n.toFixed(2)}%`;
      };
      const fmtMdd = (v) => {
        const n = Math.abs(Number(v));
        if (!Number.isFinite(n)) return '-';
        return n === 0 ? '0.00%' : `-${n.toFixed(2)}%`;
      };
      const fmtNum2 = (v) => {
        const n = Number(v);
        return Number.isFinite(n) ? n.toFixed(2) : '-';
      };
      const fmtWin = (v) => {
        const n = Number(v);
        return Number.isFinite(n) ? `${n.toFixed(1)}%` : '-';
      };
      const fmtTrades = (v) => {
        if (v === undefined || v === null || v === '') return '-';
        const n = parseInt(v, 10);
        return Number.isFinite(n) ? `${n.toLocaleString()}회` : '-';
      };

      const isCagr = Number(isSeg.cagr || 0);
      const oosCagr = Number(oosSeg.cagr || 0);
      const isMdd = Math.abs(Number(isSeg.mdd || 0));
      const oosMdd = Math.abs(Number(oosSeg.mdd || 0));
      const isSharpe = Number(isSeg.sharpe || 0);
      const oosSharpe = Number(oosSeg.sharpe || 0);
      const isWin = Number(isSeg.win_rate || 0);
      const oosWin = Number(oosSeg.win_rate || 0);
      const hasTrades = (isSeg.trades !== undefined && isSeg.trades !== null) || (oosSeg.trades !== undefined && oosSeg.trades !== null);
      const isTrades = hasTrades ? (parseInt(isSeg.trades, 10) || 0) : null;
      const oosTrades = hasTrades ? (parseInt(oosSeg.trades, 10) || 0) : null;
      const totalTrades = hasTrades ? (isTrades + oosTrades) : null;

      const cagrDiff = oosCagr - isCagr;
      const mddDiff = oosMdd - isMdd;
      const sharpeDiff = oosSharpe - isSharpe;
      const winDiff = oosWin - isWin;

      // IS 대비 OOS 성과 저하 심각도 분류 (.is-drop-severe / .is-drop-warn / .is-improved / .is-stable)
      const cagrSeverity = (cagrDiff <= -10 || (isCagr > 0 && oosCagr < 0))
        ? 'is-drop-severe'
        : (cagrDiff <= -5 ? 'is-drop-warn' : (cagrDiff >= 2 ? 'is-improved' : 'is-stable'));
      const mddSeverity = (mddDiff >= 10)
        ? 'is-drop-severe'
        : (mddDiff >= 5 ? 'is-drop-warn' : (mddDiff <= -2 ? 'is-improved' : 'is-stable'));
      const sharpeDropPct = isSharpe > 0.1 ? ((isSharpe - oosSharpe) / isSharpe) * 100 : 0;
      const sharpeSeverity = (sharpeDropPct >= 50 || (isSharpe > 0 && oosSharpe < 0) || sharpeDiff <= -0.8)
        ? 'is-drop-severe'
        : ((sharpeDropPct >= 30 || sharpeDiff <= -0.35) ? 'is-drop-warn' : (sharpeDiff >= 0.15 ? 'is-improved' : 'is-stable'));
      const winSeverity = (winDiff <= -15)
        ? 'is-drop-severe'
        : (winDiff <= -7 ? 'is-drop-warn' : (winDiff >= 3 ? 'is-improved' : 'is-stable'));

      const severityTagText = {
        'is-drop-severe': '급락 경고',
        'is-drop-warn': '저하 주의',
        'is-improved': '개선',
        'is-stable': '유지'
      };

      const renderDeltaBadge = (sev, txt) => {
        const iconHtml = sev === 'is-drop-severe'
          ? '<i class="fa-solid fa-arrow-trend-down" aria-hidden="true"></i> '
          : (sev === 'is-drop-warn' ? '<i class="fa-solid fa-triangle-exclamation" aria-hidden="true"></i> ' : '');
        return `<span class="cq-isoos-delta-pill ${sev}">${iconHtml}${escapeHtml(txt)}</span>`;
      };

      if (dom.isOosCompareGrid) {
        const isPeriodText = splitDate ? `~ ${splitDate}` : '전체 앞 70%';
        const oosPeriodText = splitDate ? `${splitDate} ~` : '전체 뒤 30%';

        dom.isOosCompareGrid.innerHTML = `
          <div class="cq-isoos-card card-is">
            <div class="cq-isoos-card-header">
              <div class="cq-isoos-card-heading">
                <span class="cq-seg-tag seg-is">IS 70%</span>
                <span class="cq-isoos-card-title">학습 구간 (In-Sample)</span>
              </div>
              <span class="cq-isoos-period-badge">${escapeHtml(isPeriodText)}</span>
            </div>
            <div class="cq-isoos-metrics-list">
              <div class="cq-isoos-metric-row">
                <span class="cq-isoos-metric-label">연복리 (CAGR)</span>
                <div class="cq-isoos-metric-val-wrap">
                  <strong class="cq-isoos-metric-val ${isCagr >= 0 ? 'text-positive' : 'text-negative'}">${fmtSignedPct(isCagr)}</strong>
                </div>
              </div>
              <div class="cq-isoos-metric-row">
                <span class="cq-isoos-metric-label">최대낙폭 (MDD)</span>
                <div class="cq-isoos-metric-val-wrap">
                  <strong class="cq-isoos-metric-val text-negative">${fmtMdd(isMdd)}</strong>
                </div>
              </div>
              <div class="cq-isoos-metric-row">
                <span class="cq-isoos-metric-label">샤프 비율 (Sharpe)</span>
                <div class="cq-isoos-metric-val-wrap">
                  <strong class="cq-isoos-metric-val">${fmtNum2(isSharpe)}</strong>
                </div>
              </div>
              <div class="cq-isoos-metric-row">
                <span class="cq-isoos-metric-label">승률 · 거래횟수</span>
                <div class="cq-isoos-metric-val-wrap">
                  <strong class="cq-isoos-metric-val">${fmtWin(isWin)} · ${fmtTrades(isTrades)}</strong>
                </div>
              </div>
            </div>
          </div>

          <div class="cq-isoos-card card-oos">
            <div class="cq-isoos-card-header">
              <div class="cq-isoos-card-heading">
                <span class="cq-seg-tag seg-oos">OOS 30%</span>
                <span class="cq-isoos-card-title">검증 구간 (Out-of-Sample)</span>
              </div>
              <span class="cq-isoos-period-badge">${escapeHtml(oosPeriodText)}</span>
            </div>
            <div class="cq-isoos-metrics-list">
              <div class="cq-isoos-metric-row ${cagrSeverity}">
                <span class="cq-isoos-metric-label">연복리 (CAGR)</span>
                <div class="cq-isoos-metric-val-wrap">
                  <strong class="cq-isoos-metric-val ${oosCagr >= 0 ? 'text-positive' : 'text-negative'}">${fmtSignedPct(oosCagr)}</strong>
                  ${renderDeltaBadge(cagrSeverity, `${cagrDiff >= 0 ? '+' : ''}${cagrDiff.toFixed(1)}%p`)}
                </div>
              </div>
              <div class="cq-isoos-metric-row ${mddSeverity}">
                <span class="cq-isoos-metric-label">최대낙폭 (MDD)</span>
                <div class="cq-isoos-metric-val-wrap">
                  <strong class="cq-isoos-metric-val text-negative">${fmtMdd(oosMdd)}</strong>
                  ${renderDeltaBadge(mddSeverity, `${mddDiff >= 0 ? '+' : ''}${mddDiff.toFixed(1)}%p`)}
                </div>
              </div>
              <div class="cq-isoos-metric-row ${sharpeSeverity}">
                <span class="cq-isoos-metric-label">샤프 비율 (Sharpe)</span>
                <div class="cq-isoos-metric-val-wrap">
                  <strong class="cq-isoos-metric-val">${fmtNum2(oosSharpe)}</strong>
                  ${renderDeltaBadge(sharpeSeverity, `${sharpeDiff >= 0 ? '+' : ''}${sharpeDiff.toFixed(2)}`)}
                </div>
              </div>
              <div class="cq-isoos-metric-row ${winSeverity}">
                <span class="cq-isoos-metric-label">승률 · 거래횟수</span>
                <div class="cq-isoos-metric-val-wrap">
                  <strong class="cq-isoos-metric-val">${fmtWin(oosWin)} · ${fmtTrades(oosTrades)}</strong>
                  ${renderDeltaBadge(winSeverity, `${winDiff >= 0 ? '+' : ''}${winDiff.toFixed(1)}%p`)}
                </div>
              </div>
            </div>
          </div>
        `;
      }

      if (dom.isOosDeltaStrip) {
        dom.isOosDeltaStrip.innerHTML = `
          <div class="cq-delta-chip ${cagrSeverity}">
            <span class="cq-delta-chip-label">CAGR Δ</span>
            <strong class="cq-delta-chip-val">${cagrDiff >= 0 ? '+' : ''}${cagrDiff.toFixed(2)}%p</strong>
            <span class="cq-delta-chip-tag">${severityTagText[cagrSeverity]}</span>
          </div>
          <div class="cq-delta-chip ${mddSeverity}">
            <span class="cq-delta-chip-label">MDD Δ</span>
            <strong class="cq-delta-chip-val">${mddDiff >= 0 ? '+' : ''}${mddDiff.toFixed(2)}%p</strong>
            <span class="cq-delta-chip-tag">${severityTagText[mddSeverity]}</span>
          </div>
          <div class="cq-delta-chip ${sharpeSeverity}">
            <span class="cq-delta-chip-label">Sharpe Δ</span>
            <strong class="cq-delta-chip-val">${sharpeDiff >= 0 ? '+' : ''}${sharpeDiff.toFixed(2)}</strong>
            <span class="cq-delta-chip-tag">${severityTagText[sharpeSeverity]}</span>
          </div>
          <div class="cq-delta-chip ${winSeverity}">
            <span class="cq-delta-chip-label">승률 Δ</span>
            <strong class="cq-delta-chip-val">${winDiff >= 0 ? '+' : ''}${winDiff.toFixed(1)}%p</strong>
            <span class="cq-delta-chip-tag">${severityTagText[winSeverity]}</span>
          </div>
        `;
      }

      if (dom.overfitTableBody) {
        dom.overfitTableBody.innerHTML = `
          <tr>
            <td style="font-weight: 600;">
              <span class="cq-seg-tag seg-is">IS 70%</span>In-Sample (학습 구간)
            </td>
            <td class="${isCagr >= 0 ? 'text-positive' : 'text-negative'}">${fmtSignedPct(isCagr)}</td>
            <td class="text-negative">${fmtMdd(isMdd)}</td>
            <td>${fmtNum2(isSharpe)}</td>
            <td>${fmtWin(isWin)}</td>
            <td>${fmtTrades(isTrades)}</td>
          </tr>
          <tr>
            <td style="font-weight: 600;">
              <span class="cq-seg-tag seg-oos">OOS 30%</span>Out-of-Sample (검증 구간)
            </td>
            <td class="${oosCagr >= 0 ? 'text-positive' : 'text-negative'}">${fmtSignedPct(oosCagr)}</td>
            <td class="text-negative">${fmtMdd(oosMdd)}</td>
            <td>${fmtNum2(oosSharpe)}</td>
            <td>${fmtWin(oosWin)}</td>
            <td>${fmtTrades(oosTrades)}</td>
          </tr>
          <tr class="cq-delta-row">
            <td>OOS − IS 변화 (Δ)</td>
            <td class="${cagrDiff >= 0 ? 'text-positive' : 'text-negative'} ${cagrSeverity}">${cagrDiff >= 0 ? '+' : ''}${cagrDiff.toFixed(2)}%p</td>
            <td class="${mddDiff <= 0 ? 'text-positive' : 'text-negative'} ${mddSeverity}">${mddDiff >= 0 ? '+' : ''}${mddDiff.toFixed(2)}%p</td>
            <td class="${sharpeDiff >= 0 ? 'text-positive' : 'text-negative'} ${sharpeSeverity}">${sharpeDiff >= 0 ? '+' : ''}${sharpeDiff.toFixed(2)}</td>
            <td class="${winDiff >= 0 ? 'text-positive' : 'text-negative'} ${winSeverity}">${winDiff >= 0 ? '+' : ''}${winDiff.toFixed(1)}%p</td>
            <td class="${totalTrades !== null && totalTrades < 15 ? 'cq-trades-low' : ''}">${totalTrades !== null ? `합계 ${totalTrades.toLocaleString()}회` : '-'}</td>
          </tr>
        `;
      }
    }

    // 4) 경고 리스트 (warnings)
    const warnings = Array.isArray(validation.warnings)
      ? validation.warnings.filter(w => w !== null && w !== undefined && String(w).trim() !== '')
      : [];

    if (dom.overfitWarnCount) {
      dom.overfitWarnCount.textContent = warnings.length > 0 ? `${warnings.length}건 감지` : '경고 없음';
      dom.overfitWarnCount.className = `cq-overfit-warn-count ${warnings.length > 0 ? 'has-warnings' : 'no-warnings'}`;
    }

    if (dom.overfitWarnings) {
      if (warnings.length === 0) {
        dom.overfitWarnings.innerHTML = `
          <div class="cq-warning-empty">
            <i class="fa-solid fa-circle-check"></i>
            <span>주요 과최적화 경고 없음 — IS/OOS 성과 안정성과 표본·파라미터 기준을 양호하게 통과했습니다.</span>
          </div>
        `;
      } else {
        const isHighRisk = level === 'HIGH';
        dom.overfitWarnings.innerHTML = warnings.map(msg => `
          <div class="cq-warning-item ${isHighRisk ? 'severe' : ''}">
            <i class="fa-solid ${isHighRisk ? 'fa-circle-exclamation' : 'fa-triangle-exclamation'}"></i>
            <span>${escapeHtml(msg)}</span>
          </div>
        `).join('');
      }
    }

    // 5) 파라미터 안정성 (param_stability) 미니 가로 바 차트 + 수치 테이블
    const stability = Array.isArray(validation.param_stability) ? validation.param_stability : [];
    if (dom.overfitStabilitySection) {
      if (stability.length === 0) {
        dom.overfitStabilitySection.style.display = 'none';
      } else {
        dom.overfitStabilitySection.style.display = 'flex';

        const isBaselineItem = (item, idx) => {
          const lbl = String(item?.label || '').toLowerCase();
          if (lbl.includes('기준') || lbl.includes('base') || lbl.includes('0%') || lbl.includes('기본')) return true;
          return stability.length === 3 && idx === 1;
        };

        const cagrVals = stability.map(item => Number(item?.cagr || 0));
        const maxAbsCagr = Math.max(1, ...cagrVals.map(v => Math.abs(v)));
        const baseIdx = stability.findIndex((item, idx) => isBaselineItem(item, idx));
        const baseCagr = baseIdx >= 0 ? Number(stability[baseIdx]?.cagr || 0) : cagrVals[0];
        const hasCliff = stability.some((item, idx) => {
          const c = Number(item?.cagr || 0);
          if (baseCagr > 0 && c < 0) return true;
          if (idx !== baseIdx && baseCagr > 2 && c < baseCagr * 0.35) return true;
          return false;
        });

        if (dom.overfitStabilityStatus) {
          dom.overfitStabilityStatus.textContent = hasCliff ? '파라미터 절벽 (Cliff) 주의' : '안정적 평탄 구간 (Plateau)';
          dom.overfitStabilityStatus.className = `cq-stability-status-badge ${hasCliff ? 'cliff' : 'plateau'}`;
        }

        if (dom.overfitStabilityBars) {
          dom.overfitStabilityBars.innerHTML = stability.map((item, idx) => {
            const rawLabel = String(item?.label || `변형 ${idx + 1}`);
            const label = escapeHtml(rawLabel);
            const cagr = Number(item?.cagr || 0);
            const sharpe = Number(item?.sharpe || 0);
            const isBase = isBaselineItem(item, idx);
            const showBaseTag = isBase && !rawLabel.includes('기준');
            const widthPct = Math.min(100, (Math.abs(cagr) / maxAbsCagr) * 100);
            const isPos = cagr >= 0;
            const cagrText = `${cagr >= 0 ? '+' : ''}${cagr.toFixed(2)}%`;

            return `
              <div class="cq-stab-row ${isBase ? 'is-baseline' : ''}">
                <div class="cq-stab-label" title="${label}">
                  <span>${label}</span>
                  ${showBaseTag ? '<span class="cq-stab-base-pill">기준</span>' : ''}
                </div>
                <div class="cq-stab-bar-track" aria-label="${label} CAGR ${cagrText}">
                  <div class="cq-stab-half cq-stab-half-neg">
                    ${!isPos ? `<div class="cq-stab-bar neg" style="width: ${widthPct.toFixed(1)}%;"></div>` : ''}
                  </div>
                  <div class="cq-stab-zero-axis"></div>
                  <div class="cq-stab-half cq-stab-half-pos">
                    ${isPos ? `<div class="cq-stab-bar pos ${isBase ? 'baseline' : ''}" style="width: ${widthPct.toFixed(1)}%;"></div>` : ''}
                  </div>
                </div>
                <div class="cq-stab-values">
                  <span class="cq-stab-cagr ${isPos ? 'text-positive' : 'text-negative'}">${cagrText}</span>
                  <span class="cq-stab-sharpe">SR ${sharpe.toFixed(2)}</span>
                </div>
              </div>
            `;
          }).join('');
        }

        if (dom.overfitStabilityTableBody) {
          dom.overfitStabilityTableBody.innerHTML = stability.map((item, idx) => {
            const label = escapeHtml(item?.label || `변형 ${idx + 1}`);
            const cagr = Number(item?.cagr || 0);
            const sharpe = Number(item?.sharpe || 0);
            const isBase = isBaselineItem(item, idx);
            const flippedNeg = !isBase && ((baseCagr > 0 && cagr < 0) || cagr < 0);
            const sharpDrop = !isBase && !flippedNeg && baseCagr > 2 && cagr < baseCagr * 0.35;
            const pillHtml = isBase
              ? '<span class="cq-stab-pill base">기준 파라미터</span>'
              : (flippedNeg
                ? '<span class="cq-stab-pill warn">수익 음전환</span>'
                : (sharpDrop
                  ? '<span class="cq-stab-pill warn">급감 주의</span>'
                  : '<span class="cq-stab-pill ok">안정 유지</span>'));

            return `
              <tr>
                <td style="font-weight: ${isBase ? '700' : '500'};">${label}</td>
                <td class="${cagr >= 0 ? 'text-positive' : 'text-negative'}">${cagr >= 0 ? '+' : ''}${cagr.toFixed(2)}%</td>
                <td>${sharpe.toFixed(2)}</td>
                <td>${pillHtml}</td>
              </tr>
            `;
          }).join('');
        }
      }
    }

    dom.overfitCard.style.display = 'flex';
  }

  function renderKPIs(res, initialCapital) {
    const metrics = res.metrics || {};

    // 1) 최종 자산 계산
    let finalWealth = 0;
    if (res.portfolio_curve && res.portfolio_curve.length > 0) {
      finalWealth = res.portfolio_curve[res.portfolio_curve.length - 1].value;
    } else if (metrics.total_return !== undefined) {
      const effCap = (res.parameters && res.parameters.initial_capital) ? res.parameters.initial_capital : initialCapital;
      finalWealth = effCap * (1 + metrics.total_return / 100);
    }

    if (dom.kpiFinalWealth) {
      dom.kpiFinalWealth.textContent = formatCurrency(finalWealth, state.country, res.currency);
    }
    if (dom.kpiTotalReturn) {
      const totRet = metrics.total_return || 0;
      dom.kpiTotalReturn.textContent = `누적수익률 ${totRet >= 0 ? '+' : ''}${totRet.toFixed(1)}%`;
    }

    // 2) CAGR
    if (dom.kpiCAGR) {
      const cagr = metrics.cagr || 0;
      dom.kpiCAGR.textContent = `${cagr >= 0 ? '+' : ''}${cagr.toFixed(1)}%`;
      dom.kpiCAGR.className = `cq-kpi-value ${cagr >= 0 ? 'positive' : 'negative'}`;
    }

    // 3) MDD
    if (dom.kpiMDD) {
      const mdd = Math.abs(metrics.mdd || 0);
      dom.kpiMDD.textContent = `-${mdd.toFixed(1)}%`;
      dom.kpiMDD.className = 'cq-kpi-value negative';
    }

    // 4) Sharpe
    if (dom.kpiSharpe) {
      dom.kpiSharpe.textContent = (metrics.sharpe || 0).toFixed(2);
    }

    // 5) MAR
    if (dom.kpiMAR) {
      let mar = metrics.mar;
      if (mar === undefined || mar === null) {
        const cagr = metrics.cagr || 0;
        const mdd = Math.abs(metrics.mdd || 0);
        mar = mdd > 0 ? (cagr / mdd) : 0;
      }
      dom.kpiMAR.textContent = Number(mar).toFixed(2);
    }

    // 6) 적용 체결/비용 요약 & 4번째 과최적화 신호등 KPI 카드 갱신
    if (dom.kpiExecSummary) {
      const ec = res.execution_config || getExecutionCostOptions();
      const totalBps = Number(ec.fee_bps ?? 10) + Number(ec.slippage_bps ?? 5);
      const execLabel = ec.next_open_execution !== false ? 'Open[t+1]' : 'Close[t]';
      dom.kpiExecSummary.textContent = `${totalBps} bps · ${execLabel}`;
    }
    if (res.validation) {
      updateOverfitKpiCard(res.validation);
    } else if (res.overfitting_analysis) {
      const legacyLevel = String(res.overfitting_analysis.risk_level || 'MEDIUM').toUpperCase();
      updateOverfitKpiCard({
        risk_level: legacyLevel,
        overfitting_score: legacyLevel === 'LOW' ? 18 : (legacyLevel === 'HIGH' ? 72 : 42),
        warnings: res.overfitting_analysis.risk_comment ? [res.overfitting_analysis.risk_comment] : []
      });
    }

    if (typeof window.updateKpiGradeBadge === 'function') {
      window.updateKpiGradeBadge(dom.kpiCAGR, 'cagr', metrics.cagr || 0);
      window.updateKpiGradeBadge(dom.kpiMDD, 'mdd', metrics.mdd || 0);
      window.updateKpiGradeBadge(dom.kpiSharpe, 'sharpe', metrics.sharpe || 0);
      const cagrVal = metrics.cagr || 0;
      const mddVal = Math.abs(metrics.mdd || 0);
      const marVal = (metrics.mar !== undefined && metrics.mar !== null) ? metrics.mar : (mddVal > 0 ? cagrVal / mddVal : 0);
      window.updateKpiGradeBadge(dom.kpiMAR, 'mar', marVal);
    }
  }

  function isLightThemeMode() {
    const docEl = document.documentElement;
    const body = document.body;
    return !!(
      (body && (body.classList.contains('light-mode') || body.getAttribute('data-theme') === 'light')) ||
      (docEl && (docEl.classList.contains('light-mode') || docEl.getAttribute('data-theme') === 'light'))
    );
  }

  function formatTooltipDatasetLabel(rawLabel, datasetIndex, isNarrow) {
    if (isNarrow) {
      return datasetIndex === 0 ? '전략' : '벤치마크';
    }
    let clean = String(rawLabel || '').replace(/\s*\(벤치마크\)\s*$/, '').trim();
    if (clean.length > 28) {
      const noParen = clean.replace(/\s*\([^)]*\)\s*$/, '').trim();
      if (noParen.length >= 6 && noParen.length <= 28) {
        clean = noParen;
      } else {
        const cut = clean.slice(0, 26).replace(/[\s(\-·]+[^\s(\-·]*$/, '').trim();
        clean = (cut || clean.slice(0, 25).trim()) + '…';
      }
    }
    return clean;
  }

  function renderBacktestChart(res) {
    if (!res || typeof res !== 'object') return;

    // 차트 데이터 추출
    let dates = [];
    let portfolioValues = [];
    let benchmarkValues = [];
    let isPercentMode = false;

    if (res.portfolio_curve && res.portfolio_curve.length > 0) {
      dates = res.portfolio_curve.map(pt => pt.date);
      portfolioValues = res.portfolio_curve.map(pt => pt.value);
      benchmarkValues = res.portfolio_curve.map(pt => pt.benchmark_value);
      isPercentMode = false;
    } else if (res.cumulative_returns && res.cumulative_returns.length > 0) {
      dates = res.cumulative_returns.map(pt => pt.date);
      portfolioValues = res.cumulative_returns.map(pt => pt.portfolio);
      benchmarkValues = res.cumulative_returns.map(pt => pt.benchmark);
      isPercentMode = true;
    }

    const rawBmLabel = res.benchmark_label || res.parameters?.benchmark_label || (state.country === 'KR' ? '한국 KOSPI (^KS11)' : '미국 S&P 500 (SPY 100%)');

    // 우측 차트 제목 동적 업데이트 (Chart.js 미로드/오프라인 환경에서도 선반영)
    const chartTitleEl = dom.chartTitleText || document.getElementById('cqChartTitleText') || document.querySelector('.cq-chart-card .cq-chart-title span:last-child');
    if (chartTitleEl) {
      chartTitleEl.textContent = `포트폴리오 누적 자산 성장 추이 vs 벤치마크 (${rawBmLabel})`;
    }

    // IS / OOS 분할 지점 탐색 (validation.is_oos_split_date 우선, overfitting_analysis.split_date 폴백)
    const splitDate = res.validation?.is_oos_split_date || res.overfitting_analysis?.split_date || null;
    let splitIdx = -1;
    if (splitDate && dates.length >= 2) {
      splitIdx = dates.indexOf(splitDate);
      if (splitIdx < 0) {
        splitIdx = dates.findIndex(d => String(d) >= String(splitDate));
      }
      if (splitIdx <= 0 || splitIdx >= dates.length) {
        splitIdx = -1;
      }
    }

    if (dom.chartSplitBadge) {
      if (splitDate && (splitIdx > 0 || dates.length === 0)) {
        dom.chartSplitBadge.innerHTML = `<i class="fa-solid fa-scissors"></i> IS | OOS 분할: ${escapeHtml(splitDate)}`;
        dom.chartSplitBadge.style.display = 'inline-flex';
      } else {
        dom.chartSplitBadge.style.display = 'none';
      }
    }

    if (dates.length === 0) {
      console.warn('[Custom Quant] 백테스트 차트 시계열 데이터가 없습니다.');
      return;
    }

    if (!dom.chartCanvas || typeof Chart === 'undefined') return;

    // 기존 인스턴스 파괴
    if (state.chartInstance) {
      state.chartInstance.destroy();
      state.chartInstance = null;
    }

    const ctx = dom.chartCanvas.getContext('2d');
    const lightMode = isLightThemeMode();

    // 그라데이션 채우기 생성
    const gradient = ctx.createLinearGradient(0, 0, 0, 320);
    gradient.addColorStop(0, lightMode ? 'rgba(79, 70, 229, 0.24)' : 'rgba(99, 102, 241, 0.35)');
    gradient.addColorStop(1, lightMode ? 'rgba(79, 70, 229, 0.0)' : 'rgba(99, 102, 241, 0.0)');

    const benchmarkLegend = rawBmLabel.includes('벤치마크') ? rawBmLabel : `${rawBmLabel} (벤치마크)`;

    function drawPillRect(c, x, y, w, h, r) {
      const radius = Math.min(r, w / 2, h / 2);
      c.beginPath();
      c.moveTo(x + radius, y);
      c.lineTo(x + w - radius, y);
      c.quadraticCurveTo(x + w, y, x + w, y + radius);
      c.lineTo(x + w, y + h - radius);
      c.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
      c.lineTo(x + radius, y + h);
      c.quadraticCurveTo(x, y + h, x, y + h - radius);
      c.lineTo(x, y + radius);
      c.quadraticCurveTo(x, y, x + radius, y);
      c.closePath();
    }

    // 커스텀 Chart.js 인라인 플러그인: IS/OOS 수직 점선 + OOS 검증 구간 음영 & 배지 (다크/라이트 테마 대응)
    const isOosSplitPlugin = {
      id: 'cqIsOosSplitOverlay',
      beforeDatasetsDraw(chart) {
        if (splitIdx <= 0) return;
        const { ctx: c, chartArea, scales } = chart;
        if (!chartArea || !scales?.x) return;

        const rawX = scales.x.getPixelForValue(splitIdx);
        if (!Number.isFinite(rawX)) return;
        const splitX = Math.max(chartArea.left, Math.min(chartArea.right, rawX));
        const oosWidth = chartArea.right - splitX;
        if (oosWidth <= 1) return;

        const isLight = isLightThemeMode();
        c.save();
        const oosGrad = c.createLinearGradient(0, chartArea.top, 0, chartArea.bottom);
        oosGrad.addColorStop(0, isLight ? 'rgba(217, 119, 6, 0.12)' : 'rgba(245, 158, 11, 0.13)');
        oosGrad.addColorStop(1, isLight ? 'rgba(217, 119, 6, 0.03)' : 'rgba(245, 158, 11, 0.03)');
        c.fillStyle = oosGrad;
        c.fillRect(splitX, chartArea.top, oosWidth, chartArea.bottom - chartArea.top);
        c.restore();
      },
      afterDatasetsDraw(chart) {
        if (splitIdx <= 0) return;
        const { ctx: c, chartArea, scales } = chart;
        if (!chartArea || !scales?.x) return;

        const rawX = scales.x.getPixelForValue(splitIdx);
        if (!Number.isFinite(rawX)) return;
        const splitX = Math.max(chartArea.left, Math.min(chartArea.right, rawX));
        const oosWidth = chartArea.right - splitX;
        const isLight = isLightThemeMode();

        c.save();

        // 1) 수직 점선 분할선
        c.beginPath();
        c.setLineDash([6, 4]);
        c.lineWidth = 1.6;
        c.strokeStyle = isLight ? 'rgba(180, 83, 9, 0.85)' : 'rgba(251, 191, 36, 0.9)';
        c.moveTo(splitX, chartArea.top);
        c.lineTo(splitX, chartArea.bottom);
        c.stroke();
        c.setLineDash([]);

        // 2) 분할선 라벨 ("IS | OOS 검증 시작")
        const splitText = 'IS | OOS 검증 시작';
        c.font = '600 11px Inter, -apple-system, BlinkMacSystemFont, sans-serif';
        const padX = 8;
        const pillH = 22;
        const splitTextW = c.measureText(splitText).width;
        const splitPillW = splitTextW + padX * 2;
        const splitPillY = chartArea.top + 8;

        // 가능하면 분할선 좌측에 배치하여 우측 OOS 배지와 겹치지 않도록 처리
        let splitPillX = splitX - splitPillW - 6;
        if (splitPillX < chartArea.left + 4) {
          splitPillX = Math.min(chartArea.right - splitPillW - 4, splitX + 6);
        }
        splitPillX = Math.max(chartArea.left + 4, splitPillX);

        drawPillRect(c, splitPillX, splitPillY, splitPillW, pillH, 6);
        c.fillStyle = isLight ? 'rgba(255, 251, 235, 0.96)' : 'rgba(15, 23, 42, 0.92)';
        c.fill();
        c.lineWidth = 1;
        c.strokeStyle = isLight ? 'rgba(180, 83, 9, 0.65)' : 'rgba(251, 191, 36, 0.72)';
        c.stroke();

        c.fillStyle = isLight ? '#78350f' : '#fde68a';
        c.textAlign = 'left';
        c.textBaseline = 'middle';
        c.fillText(splitText, splitPillX + padX, splitPillY + pillH / 2 + 0.5);

        // 3) Out-of-Sample 구간 배지 ("Out-of-Sample (검증 구간)")
        const fullOosLabel = 'Out-of-Sample (검증 구간)';
        const shortOosLabel = 'OOS (검증)';
        const fullOosW = c.measureText(fullOosLabel).width + padX * 2;
        const shortOosW = c.measureText(shortOosLabel).width + padX * 2;

        let oosLabel = fullOosLabel;
        let oosPillW = fullOosW;
        if (oosWidth < fullOosW + 12) {
          oosLabel = shortOosLabel;
          oosPillW = shortOosW;
        }

        if (oosWidth >= oosPillW + 6) {
          let oosPillX = splitX + (oosWidth - oosPillW) / 2;
          oosPillX = Math.max(splitX + 4, Math.min(chartArea.right - oosPillW - 4, oosPillX));
          let oosPillY = chartArea.top + 8;

          // 분할선 배지와 가로가 겹칠 경우 한 줄 아래로 안전 오프셋
          if (oosPillX < splitPillX + splitPillW + 6 && splitPillX < oosPillX + oosPillW + 6) {
            oosPillY = splitPillY + pillH + 6;
          }

          drawPillRect(c, oosPillX, oosPillY, oosPillW, pillH, 6);
          c.fillStyle = isLight ? '#fef3c7' : 'rgba(245, 158, 11, 0.18)';
          c.fill();
          c.lineWidth = 1;
          c.strokeStyle = isLight ? 'rgba(180, 83, 9, 0.55)' : 'rgba(251, 191, 36, 0.45)';
          c.stroke();

          c.fillStyle = isLight ? '#92400e' : '#fef3c7';
          c.textAlign = 'center';
          c.textBaseline = 'middle';
          c.fillText(oosLabel, oosPillX + oosPillW / 2, oosPillY + pillH / 2 + 0.5);
        }

        c.restore();
      }
    };

    const stratColor = lightMode ? '#4f46e5' : '#6366f1';
    const bmColor = lightMode ? '#64748b' : '#94a3b8';
    const legendColor = lightMode ? '#334155' : '#cbd5e1';
    const tickColor = lightMode ? '#475569' : '#94a3b8';
    const gridColorX = lightMode ? 'rgba(15, 23, 42, 0.08)' : 'rgba(255, 255, 255, 0.05)';
    const gridColorY = lightMode ? 'rgba(15, 23, 42, 0.08)' : 'rgba(255, 255, 255, 0.06)';

    state.chartInstance = new Chart(ctx, {
      type: 'line',
      plugins: [isOosSplitPlugin],
      data: {
        labels: dates,
        datasets: [
          {
            label: '마법공식 전략',
            data: portfolioValues,
            borderColor: stratColor,
            backgroundColor: gradient,
            borderWidth: 2.2,
            fill: true,
            tension: 0.15,
            pointRadius: 0,
            pointHoverRadius: 5,
            pointHoverBackgroundColor: stratColor
          },
          {
            label: benchmarkLegend,
            data: benchmarkValues,
            borderColor: bmColor,
            borderWidth: 1.5,
            borderDash: [5, 5],
            fill: false,
            tension: 0.15,
            pointRadius: 0,
            pointHoverRadius: 4,
            pointHoverBackgroundColor: bmColor
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        layout: {
          padding: { top: 6, right: 8, bottom: 4, left: 4 }
        },
        interaction: {
          mode: 'index',
          intersect: false
        },
        plugins: {
          legend: {
            display: true,
            position: 'top',
            labels: {
              color: legendColor,
              font: { family: 'inherit', size: 12, weight: '600' },
              boxWidth: 14,
              padding: 12
            }
          },
          tooltip: {
            enabled: true,
            position: 'nearest',
            backgroundColor: lightMode ? 'rgba(255, 255, 255, 0.98)' : 'rgba(15, 23, 42, 0.96)',
            titleColor: lightMode ? '#0f172a' : '#f8fafc',
            bodyColor: lightMode ? '#1e293b' : '#e2e8f0',
            borderColor: lightMode ? 'rgba(79, 70, 229, 0.35)' : 'rgba(99, 102, 241, 0.45)',
            borderWidth: 1,
            cornerRadius: 8,
            padding: { top: 9, right: 11, bottom: 9, left: 11 },
            boxPadding: 5,
            titleMarginBottom: 6,
            bodySpacing: 4,
            caretPadding: 8,
            usePointStyle: true,
            titleFont: { size: 12, weight: '700' },
            bodyFont: { size: 11.5, family: "'JetBrains Mono', monospace" },
            callbacks: {
              afterTitle: function (items) {
                if (splitIdx <= 0 || !items || !items.length) return '';
                const idx = items[0].dataIndex;
                return idx >= splitIdx ? '[Out-of-Sample 검증 구간]' : '[In-Sample 학습 구간]';
              },
              label: function (context) {
                const rawLabel = context.dataset.label || '';
                const isNarrow = context.chart && context.chart.width < 460;
                const label = formatTooltipDatasetLabel(rawLabel, context.datasetIndex, isNarrow);
                const val = context.parsed.y;
                if (isPercentMode) {
                  return `${label}: ${(val >= 0 ? '+' : '')}${val.toFixed(1)}%`;
                }
                const isUsdChart = res.currency === 'USD' || (!res.currency && state.country !== 'KR');
                if (!isUsdChart) {
                  return `${label}: ₩ ${Math.round(val).toLocaleString()}`;
                }
                return `${label}: $ ${Number(val).toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 2 })}`;
              }
            }
          }
        },
        scales: {
          x: {
            grid: {
              color: gridColorX,
              drawBorder: false
            },
            ticks: {
              color: tickColor,
              maxTicksLimit: 8,
              font: { size: 11 }
            }
          },
          y: {
            grid: {
              color: gridColorY,
              drawBorder: false
            },
            ticks: {
              color: tickColor,
              font: { size: 11 },
              callback: function (val) {
                if (isPercentMode) return val + '%';
                const isUsdAxis = res.currency === 'USD' || (!res.currency && state.country !== 'KR');
                if (!isUsdAxis) {
                  if (val >= 1e8) return (val / 1e8).toFixed(1) + '억';
                  if (val >= 1e4) return Math.round(val / 1e4) + '만';
                  return val.toLocaleString();
                }
                if (val >= 1e6) return '$' + (val / 1e6).toFixed(1) + 'M';
                if (val >= 1e3) return '$' + (val / 1e3).toFixed(0) + 'k';
                return '$' + val;
              }
            }
          }
        }
      }
    });
  }

  // ─────────────────────────────────────────────────────────────
  // 10. 전략 UI 동기화 · AI 자연어 전략 빌더 · 내 전략 프리셋
  // ─────────────────────────────────────────────────────────────
  const PRESET_STORAGE_KEY = 'cq_strategy_presets_v1';

  function loadCgApiSettings() {
    try {
      const raw = localStorage.getItem('cgApiSettings');
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          llmProvider: parsed.llmProvider || 'gemini',
          llmApiKey: parsed.llmApiKey || '',
          ...parsed
        };
      }
    } catch (e) {}
    return { llmProvider: 'gemini', llmApiKey: '' };
  }

  function saveCgApiSettings(provider, apiKey) {
    const existing = loadCgApiSettings();
    const updated = {
      ...existing,
      llmProvider: provider || 'gemini',
      llmApiKey: (apiKey || '').trim()
    };
    try {
      localStorage.setItem('cgApiSettings', JSON.stringify(updated));
    } catch (e) {}
    return updated;
  }

  function updateNlModeBadge() {
    if (!dom.nlModeBadge) return;
    const settings = loadCgApiSettings();
    if (settings.llmApiKey) {
      const label = settings.llmProvider === 'openai' ? 'OpenAI 연결됨' : 'Gemini 연결됨';
      dom.nlModeBadge.textContent = label;
      dom.nlModeBadge.classList.add('llm-active');
    } else {
      dom.nlModeBadge.textContent = '로컬 키워드 파서';
      dom.nlModeBadge.classList.remove('llm-active');
    }
  }

  function collectFullStrategyState() {
    const customFilters = [];
    if (dom.filterList) {
      dom.filterList.querySelectorAll('.cq-filter-row').forEach(row => {
        const metricEl = row.querySelector('.cq-filter-metric');
        const opEl = row.querySelector('.cq-filter-op');
        const valEl = row.querySelector('.cq-filter-val');
        if (!metricEl || !opEl || !valEl) return;
        const val = parseFloat(valEl.value);
        if (isNaN(val)) return;
        customFilters.push({
          metric: metricEl.value,
          operator: opEl.value,
          value: val
        });
      });
    }

    const factors = [];
    if (dom.factorPool) {
      dom.factorPool.querySelectorAll('.cq-factor-tag.selected').forEach(tag => {
        factors.push({
          metric: tag.dataset.factor,
          direction: (tag.dataset.direction || DEFAULT_FACTOR_DIRECTIONS[tag.dataset.factor] || 'DESC').toUpperCase()
        });
      });
    }

    const weightCfg = collectWeightConfig();

    return {
      country: normalizeCountryCode(state.country),
      market: state.market || 'ALL',
      industry: dom.industrySelect ? dom.industrySelect.value : 'ALL',
      general_filters: {
        exclude_financials: !!dom.filterNoFinance?.checked,
        exclude_holding: !!dom.filterNoHolding?.checked,
        exclude_administrative: !!dom.filterNoManaged?.checked,
        exclude_loss: !!dom.filterNoDeficitQuarter?.checked,
        exclude_loss_annual: !!dom.filterNoDeficitAnnual?.checked,
        exclude_china: !!dom.filterNoChinese?.checked,
        small_cap_bottom_20: !!dom.filterSmallCapOnly?.checked
      },
      custom_filters: customFilters,
      factors: factors,
      weight_mode: state.weightMethod || 'EQUAL',
      dynamic_weight_config: weightCfg.dynamic_weight_config || null,
      optimize_weight_config: weightCfg.optimize_weight_config || null,
      trading: {
        benchmark: dom.benchmarkSelect ? dom.benchmarkSelect.value : 'AUTO',
        start_date: dom.startDate ? dom.startDate.value : '2018-01-02',
        end_date: dom.endDate ? dom.endDate.value : '',
        initial_capital: dom.initCapital ? parseFloat(dom.initCapital.value) || 10000000 : 10000000,
        rebalance_period: dom.rebalance ? dom.rebalance.value : 'Q',
        top_n: dom.topN ? parseInt(dom.topN.value, 10) || 20 : 20,
        fee_bps: getExecutionCostOptions().fee_bps,
        slippage_bps: getExecutionCostOptions().slippage_bps,
        next_open_execution: getExecutionCostOptions().next_open_execution,
        lookback_days: getAdvancedValidationOptions().lookback_days,
        stop_loss_pct: getAdvancedValidationOptions().stop_loss_pct,
        cost_rate: (getExecutionCostOptions().fee_bps + getExecutionCostOptions().slippage_bps) / 100.0
      }
    };
  }

  function applyStrategyToUI(strategy) {
    if (!strategy || typeof strategy !== 'object') return;

    // 1. Step 1: 국가 & 시장
    const targetCountry = normalizeCountryCode(strategy.country || 'KR');
    if (dom.countryGroup) {
      const cBtn = dom.countryGroup.querySelector(`.cq-pill-btn[data-country="${targetCountry}"]`);
      if (cBtn) cBtn.click();
    }
    const targetMarket = strategy.market || 'ALL';
    if (dom.marketGroup) {
      const mBtn = dom.marketGroup.querySelector(`.cq-pill-btn[data-market="${targetMarket}"]`);
      if (mBtn && mBtn.style.display !== 'none') {
        mBtn.click();
      }
    }

    // 업종
    if (dom.industrySelect && strategy.industry) {
      const optExists = Array.from(dom.industrySelect.options).some(o => o.value === strategy.industry);
      dom.industrySelect.value = optExists ? strategy.industry : 'ALL';
    }

    // 일반 필터
    const gf = strategy.general_filters || {};
    if (dom.filterNoFinance && gf.exclude_financials !== undefined) dom.filterNoFinance.checked = !!gf.exclude_financials;
    if (dom.filterNoHolding && gf.exclude_holding !== undefined) dom.filterNoHolding.checked = !!gf.exclude_holding;
    if (dom.filterNoManaged && gf.exclude_administrative !== undefined) dom.filterNoManaged.checked = !!gf.exclude_administrative;
    if (dom.filterNoDeficitQuarter && gf.exclude_loss !== undefined) dom.filterNoDeficitQuarter.checked = !!gf.exclude_loss;
    if (dom.filterNoDeficitAnnual && gf.exclude_loss_annual !== undefined) dom.filterNoDeficitAnnual.checked = !!gf.exclude_loss_annual;
    if (dom.filterNoChinese && gf.exclude_china !== undefined) dom.filterNoChinese.checked = !!gf.exclude_china;
    if (dom.filterSmallCapOnly && gf.small_cap_bottom_20 !== undefined) dom.filterSmallCapOnly.checked = !!gf.small_cap_bottom_20;

    // 커스텀 필터
    if (dom.filterList && Array.isArray(strategy.custom_filters)) {
      dom.filterList.innerHTML = '';
      const opNorm = { '<=': 'LTE', '>=': 'GTE', '<': 'LT', '>': 'GT', 'range': 'BETWEEN' };
      strategy.custom_filters.forEach(cf => {
        if (!cf || !cf.metric) return;
        const metricKey = String(cf.metric).toUpperCase() === 'DIVIDEND_YIELD' ? 'DIV_YIELD' : String(cf.metric).toUpperCase();
        const opKey = opNorm[cf.operator] || String(cf.operator || 'LTE').toUpperCase();
        const val = cf.value !== undefined && cf.value !== null ? String(cf.value) : '';
        if (val !== '') {
          dom.filterList.appendChild(createFilterRow(metricKey, opKey, val));
        }
      });
    }

    // 2. Step 2: 팩터 선택
    const factorAlias = {
      'DIVIDEND_YIELD': 'DIV_YIELD',
      'MOMENTUM_1M': 'MOM_1M',
      'MOMENTUM_3M': 'MOM_3M',
      'MOMENTUM_6M': 'MOM_6M',
      'MOMENTUM_12M': 'MOM_12M',
      'OPERATING_MARGIN': 'OP_MARGIN'
    };
    if (dom.factorPool && Array.isArray(strategy.factors)) {
      dom.factorPool.querySelectorAll('.cq-factor-tag').forEach(tag => {
        tag.classList.remove('selected');
      });

      let firstSelectedCat = null;
      strategy.factors.forEach(f => {
        const rawKey = (typeof f === 'string' ? f : (f && (f.metric || f.name)) || '').toUpperCase();
        const fKey = factorAlias[rawKey] || rawKey;
        const tag = dom.factorPool.querySelector(`.cq-factor-tag[data-factor="${fKey}"]`);
        if (!tag) return;

        const dir = ((typeof f === 'object' && f.direction) || DEFAULT_FACTOR_DIRECTIONS[fKey] || 'DESC').toUpperCase();
        tag.classList.add('selected');
        tag.dataset.direction = dir;
        const badge = tag.querySelector('.order-badge');
        if (badge) {
          badge.innerHTML = dir === 'ASC' ? '오름차순 &darr;' : '내림차순 &uarr;';
        }
        if (!firstSelectedCat) {
          firstSelectedCat = tag.dataset.cat;
        }
      });

      if (firstSelectedCat && dom.factorCatNav) {
        const catBtn = dom.factorCatNav.querySelector(`.cq-factor-cat-btn[data-cat="${firstSelectedCat}"]`);
        if (catBtn) catBtn.click();
      }
    }

    // 비중 산출 방식
    const targetWeight = String(strategy.weight_mode || 'EQUAL').toUpperCase();
    if (dom.weightGroup) {
      const wBtn = dom.weightGroup.querySelector(`.cq-pill-btn[data-weight="${targetWeight}"]`);
      if (wBtn) wBtn.click();
    }

    if (targetWeight === 'DYNAMIC' && strategy.dynamic_weight_config) {
      const dw = strategy.dynamic_weight_config;
      if (dom.dynamicMethodSelect && dw.method) {
        dom.dynamicMethodSelect.value = dw.method;
        updateDynamicWeightUI();
      }
      if (dom.dynamicLookback && dw.lookback) dom.dynamicLookback.value = dw.lookback;
      if (dom.dynamicUnit && dw.unit) dom.dynamicUnit.value = dw.unit;
      if (dom.dynamicLambda && dw.lambda_val !== undefined) {
        dom.dynamicLambda.value = dw.lambda_val;
        if (dom.dynamicLambdaVal) dom.dynamicLambdaVal.textContent = Number(dw.lambda_val).toFixed(2);
      }
      if (dw.method === 'manual' && dw.manual_weights && dom.manualWeightList) {
        renderManualWeightInputs();
        dom.manualWeightList.querySelectorAll('.cq-manual-weight-input').forEach(inp => {
          const fk = inp.dataset.factor;
          if (fk && dw.manual_weights[fk] !== undefined) {
            inp.value = dw.manual_weights[fk];
          }
        });
        updateManualWeightSum();
      }
    } else if (targetWeight === 'OPTIMIZE' && strategy.optimize_weight_config) {
      const ow = strategy.optimize_weight_config;
      if (dom.optObjectiveSelect && ow.objective) dom.optObjectiveSelect.value = ow.objective;
      if (dom.optLookback && ow.lookback) dom.optLookback.value = ow.lookback;
      if (dom.optMinWeight && ow.min_weight !== undefined) dom.optMinWeight.value = ow.min_weight;
      if (dom.optMaxWeight && ow.max_weight !== undefined) dom.optMaxWeight.value = ow.max_weight;
      if (dom.optLambda && ow.lambda_val !== undefined) {
        dom.optLambda.value = ow.lambda_val;
        if (dom.optLambdaVal) dom.optLambdaVal.textContent = Number(ow.lambda_val).toFixed(2);
      }
      if (dom.optEta && ow.eta_val !== undefined) {
        dom.optEta.value = ow.eta_val;
        if (dom.optEtaVal) dom.optEtaVal.textContent = Number(ow.eta_val).toFixed(2);
      }
      if (dom.optShrinkage && ow.shrinkage !== undefined) dom.optShrinkage.checked = !!ow.shrinkage;
      if (dom.optFlipNegativeIC && ow.flip_negative_ic !== undefined) dom.optFlipNegativeIC.checked = !!ow.flip_negative_ic;
    }

    // 3. Step 3: 트레이딩 설정
    const tr = strategy.trading || {};
    const topNVal = tr.top_n !== undefined ? tr.top_n : strategy.top_n;
    if (dom.topN && topNVal !== undefined) dom.topN.value = topNVal;
    if (dom.benchmarkSelect && tr.benchmark) dom.benchmarkSelect.value = tr.benchmark;
    if (dom.startDate && tr.start_date) dom.startDate.value = tr.start_date;
    if (dom.endDate && tr.end_date) dom.endDate.value = tr.end_date;
    if (dom.initCapital && tr.initial_capital) dom.initCapital.value = tr.initial_capital;
    if (dom.rebalance && tr.rebalance_period) dom.rebalance.value = tr.rebalance_period;
    if (dom.feeBps && tr.fee_bps !== undefined) {
      dom.feeBps.value = tr.fee_bps;
    } else if (dom.feeBps && tr.cost_rate !== undefined && tr.slippage_bps === undefined) {
      // 구 프리셋(cost_rate %만 존재) 복원 시 fee_bps로 환산
      dom.feeBps.value = Math.max(0, Math.round(Number(tr.cost_rate) * 100));
    }
    if (dom.slippageBps && tr.slippage_bps !== undefined) dom.slippageBps.value = tr.slippage_bps;
    if (dom.nextOpenExecution && tr.next_open_execution !== undefined) dom.nextOpenExecution.checked = !!tr.next_open_execution;
    if (dom.lookbackDays && tr.lookback_days !== undefined && tr.lookback_days !== null) {
      dom.lookbackDays.value = tr.lookback_days;
    }
    if (dom.stopLossPct && tr.stop_loss_pct !== undefined) {
      dom.stopLossPct.value = (tr.stop_loss_pct === null || tr.stop_loss_pct === '') ? '' : tr.stop_loss_pct;
    }
    if (dom.costRate && tr.cost_rate !== undefined) dom.costRate.value = tr.cost_rate;
    syncExecutionCostUI();
  }

  function clientFallbackKeywordParser(query) {
    const q = (query || '').toLowerCase();
    let country = 'KR';
    let market = 'ALL';
    if (q.includes('미국') || q.includes('us') || q.includes('s&p')) {
      country = 'US';
      if (q.includes('s&p')) market = 'S&P500';
    } else if (q.includes('일본')) {
      country = 'JP';
    } else if (q.includes('홍콩')) {
      country = 'HK';
    } else if (q.includes('코스피')) {
      market = 'KOSPI';
    } else if (q.includes('코스닥')) {
      market = 'KOSDAQ';
    }

    const customFilters = [];
    const perM = q.match(/per\s*([0-9]+(?:\.[0-9]+)?)\s*(이하|미만|이상|초과)?/);
    if (perM) customFilters.push({ metric: 'PER', operator: perM[2] === '이상' ? 'GTE' : 'LTE', value: parseFloat(perM[1]) });
    const roeM = q.match(/roe\s*([0-9]+(?:\.[0-9]+)?)\s*%?\s*(이하|미만|이상|초과)?/);
    if (roeM) customFilters.push({ metric: 'ROE', operator: roeM[2] === '이하' ? 'LTE' : 'GTE', value: parseFloat(roeM[1]) });
    const fM = q.match(/f[\s\-_]?score\s*([0-9]+(?:\.[0-9]+)?)\s*점?\s*(이하|미만|이상|초과)?/);
    if (fM) customFilters.push({ metric: 'F_SCORE', operator: 'GTE', value: parseFloat(fM[1]) });
    if (q.includes('저부채')) customFilters.push({ metric: 'DEBT_RATIO', operator: 'LTE', value: 100 });
    if (q.includes('고배당')) customFilters.push({ metric: 'DIV_YIELD', operator: 'GTE', value: 3.0 });
    if (q.includes('저pbr') || q.includes('저 pbr')) customFilters.push({ metric: 'PBR', operator: 'LTE', value: 1.2 });

    const factors = [];
    if (q.includes('per') || q.includes('가치')) factors.push({ metric: 'PER', direction: 'ASC' });
    if (q.includes('pbr') || q.includes('가치')) factors.push({ metric: 'PBR', direction: 'ASC' });
    if (q.includes('roe') || q.includes('우량') || q.includes('퀄리티')) factors.push({ metric: 'ROE', direction: 'DESC' });
    if (q.includes('12m') || q.includes('모멘텀')) factors.push({ metric: 'MOM_12M', direction: 'DESC' });
    if (q.includes('배당')) factors.push({ metric: 'DIV_YIELD', direction: 'DESC' });
    if (q.includes('부채')) factors.push({ metric: 'DEBT_RATIO', direction: 'ASC' });
    if (q.includes('f-score') || q.includes('fscore')) factors.push({ metric: 'F_SCORE', direction: 'DESC' });
    if (factors.length === 0) {
      factors.push({ metric: 'PER', direction: 'ASC' }, { metric: 'ROE', direction: 'DESC' });
    }

    return {
      mode: 'local_fallback',
      summary: `${country} · 로컬 키워드 파서 적용`,
      strategy: {
        country,
        market,
        industry: 'ALL',
        general_filters: {
          exclude_financials: true,
          exclude_holding: true,
          exclude_administrative: true,
          exclude_loss: true,
          exclude_loss_annual: false,
          exclude_china: true,
          small_cap_bottom_20: q.includes('소형주')
        },
        custom_filters: customFilters,
        factors,
        weight_mode: 'EQUAL',
        top_n: 20
      }
    };
  }

  async function runNlToStrategy(rawQuery) {
    const query = (rawQuery || (dom.nlInput ? dom.nlInput.value : '') || '').trim();
    if (!query) {
      showStatusBanner('자연어 전략 설명을 입력해 주세요.', 'warning');
      if (dom.nlInput) dom.nlInput.focus();
      return;
    }

    const settings = loadCgApiSettings();
    setButtonLoading(dom.nlBuildBtn, true, '전략 생성 중...');

    let resultData = null;
    try {
      const resp = await fetch('/api/custom_quant/nl_to_strategy', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query,
          llm_provider: settings.llmProvider || 'gemini',
          llm_api_key: settings.llmApiKey || ''
        })
      });
      if (resp.ok) {
        const json = await resp.json();
        if (json.status === 'success' && json.strategy) {
          resultData = json;
        }
      }
    } catch (err) {
      console.warn('[Custom Quant] /nl_to_strategy 요청 실패, 클라이언트 폴백 사용:', err);
    } finally {
      setButtonLoading(dom.nlBuildBtn, false);
    }

    if (!resultData) {
      resultData = clientFallbackKeywordParser(query);
    }

    applyStrategyToUI(resultData.strategy);

    if (dom.nlSummary) {
      const modeTag = resultData.mode === 'llm' ? 'AI LLM' : '로컬 키워드 파서';
      dom.nlSummary.innerHTML = `
        <i class="fa-solid fa-circle-check"></i>
        <span><strong>[${modeTag}]</strong> ${resultData.summary || '전략이 Step 1~3에 반영되었습니다.'}</span>
      `;
      dom.nlSummary.style.display = 'flex';
    }

    await runScreening();
  }

  function setupNlBuilder() {
    const settings = loadCgApiSettings();
    if (dom.nlLlmProvider) dom.nlLlmProvider.value = settings.llmProvider || 'gemini';
    if (dom.nlLlmApiKey) dom.nlLlmApiKey.value = settings.llmApiKey || '';
    updateNlModeBadge();

    if (dom.nlApiToggleBtn && dom.nlApiPanel) {
      dom.nlApiToggleBtn.addEventListener('click', () => {
        const isOpen = dom.nlApiPanel.style.display !== 'none';
        dom.nlApiPanel.style.display = isOpen ? 'none' : 'block';
        dom.nlApiToggleBtn.classList.toggle('active', !isOpen);
      });
    }

    if (dom.nlApiSaveBtn) {
      dom.nlApiSaveBtn.addEventListener('click', () => {
        const prov = dom.nlLlmProvider ? dom.nlLlmProvider.value : 'gemini';
        const key = dom.nlLlmApiKey ? dom.nlLlmApiKey.value : '';
        saveCgApiSettings(prov, key);
        updateNlModeBadge();
        if (dom.nlApiPanel) dom.nlApiPanel.style.display = 'none';
        if (dom.nlApiToggleBtn) dom.nlApiToggleBtn.classList.remove('active');
        showStatusBanner(
          key.trim() ? `LLM API 설정이 저장되었습니다 (${prov.toUpperCase()}).` : 'API 키가 비워져 로컬 키워드 파서 모드로 전환되었습니다.',
          'success'
        );
      });
    }

    if (dom.nlApiClearBtn) {
      dom.nlApiClearBtn.addEventListener('click', () => {
        if (dom.nlLlmApiKey) dom.nlLlmApiKey.value = '';
        const prov = dom.nlLlmProvider ? dom.nlLlmProvider.value : 'gemini';
        saveCgApiSettings(prov, '');
        updateNlModeBadge();
        showStatusBanner('LLM API 키가 초기화되었습니다. (로컬 키워드 파서 사용)', 'success');
      });
    }

    if (dom.nlBuildBtn) {
      dom.nlBuildBtn.addEventListener('click', () => runNlToStrategy());
    }

    if (dom.nlInput) {
      dom.nlInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          runNlToStrategy();
        }
      });
    }

    if (dom.nlChips) {
      dom.nlChips.querySelectorAll('.cq-nl-chip').forEach(chip => {
        chip.addEventListener('click', () => {
          const q = chip.dataset.query || chip.textContent.trim();
          if (dom.nlInput) dom.nlInput.value = q;
          runNlToStrategy(q);
        });
      });
    }
  }

  // ── 내 전략 프리셋 저장/불러오기 (localStorage + window.supabase 동기화 구조) ──
  const PresetStore = {
    loadLocal() {
      try {
        const raw = localStorage.getItem(PRESET_STORAGE_KEY);
        const parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed : [];
      } catch (e) {
        return [];
      }
    },

    saveLocal(presets) {
      try {
        localStorage.setItem(PRESET_STORAGE_KEY, JSON.stringify(presets));
      } catch (e) {}
    },

    async getSupabaseUser() {
      try {
        if (window.supabase && window.supabase.auth && typeof window.supabase.auth.getUser === 'function') {
          const { data } = await window.supabase.auth.getUser();
          return data && data.user ? data.user : null;
        }
      } catch (e) {}
      return null;
    },

    async syncFromCloud() {
      const user = await this.getSupabaseUser();
      if (!user) return { synced: false, presets: this.loadLocal() };
      try {
        const { data, error } = await window.supabase
          .from('custom_quant_presets')
          .select('id, name, config, updated_at')
          .eq('user_id', user.id)
          .order('updated_at', { ascending: false });
        if (!error && Array.isArray(data)) {
          const cloudPresets = data.map(row => ({
            id: row.id,
            name: row.name,
            config: row.config,
            updatedAt: row.updated_at
          }));
          // 로컬과 병합 (클라우드 우선)
          const mergedMap = new Map();
          this.loadLocal().forEach(p => mergedMap.set(p.id, p));
          cloudPresets.forEach(p => mergedMap.set(p.id, p));
          const merged = Array.from(mergedMap.values());
          this.saveLocal(merged);
          return { synced: true, presets: merged };
        }
      } catch (e) {
        console.warn('[Custom Quant] Supabase 프리셋 동기화 대기/건너뜀:', e);
      }
      return { synced: true, presets: this.loadLocal() };
    },

    async pushToCloud(preset) {
      const user = await this.getSupabaseUser();
      if (!user) return false;
      try {
        await window.supabase.from('custom_quant_presets').upsert({
          id: preset.id,
          user_id: user.id,
          name: preset.name,
          config: preset.config,
          updated_at: preset.updatedAt
        });
        return true;
      } catch (e) {
        console.warn('[Custom Quant] Supabase 프리셋 업로드 건너뜀:', e);
        return false;
      }
    },

    async deleteFromCloud(presetId) {
      const user = await this.getSupabaseUser();
      if (!user) return false;
      try {
        await window.supabase
          .from('custom_quant_presets')
          .delete()
          .eq('id', presetId)
          .eq('user_id', user.id);
        return true;
      } catch (e) {
        console.warn('[Custom Quant] Supabase 프리셋 삭제 건너뜀:', e);
        return false;
      }
    }
  };

  let activePresetId = null;

  function renderPresetList(presets) {
    if (!dom.presetList) return;
    if (!presets || presets.length === 0) {
      dom.presetList.innerHTML = `
        <span class="cq-preset-empty">저장된 프리셋이 없습니다. 현재 조건을 이름으로 저장해 원클릭으로 복원하세요.</span>
      `;
      return;
    }

    dom.presetList.innerHTML = '';
    presets.forEach(preset => {
      const chip = document.createElement('div');
      chip.className = `cq-preset-chip${preset.id === activePresetId ? ' active' : ''}`;
      const country = preset.config?.country || 'KR';
      const factorCount = Array.isArray(preset.config?.factors) ? preset.config.factors.length : 0;

      const labelSpan = document.createElement('span');
      labelSpan.textContent = preset.name;

      const metaSpan = document.createElement('span');
      metaSpan.className = 'cq-preset-chip-meta';
      metaSpan.textContent = `${country} · ${factorCount}팩터`;

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'cq-preset-chip-del';
      delBtn.title = '프리셋 삭제';
      delBtn.innerHTML = '<i class="fa-solid fa-xmark"></i>';
      delBtn.addEventListener('click', async (e) => {
        e.stopPropagation();
        const remaining = PresetStore.loadLocal().filter(p => p.id !== preset.id);
        PresetStore.saveLocal(remaining);
        if (activePresetId === preset.id) activePresetId = null;
        renderPresetList(remaining);
        await PresetStore.deleteFromCloud(preset.id);
        showStatusBanner(`프리셋 "${preset.name}"이(가) 삭제되었습니다.`, 'success');
      });

      chip.appendChild(labelSpan);
      chip.appendChild(metaSpan);
      chip.appendChild(delBtn);

      chip.addEventListener('click', () => {
        activePresetId = preset.id;
        applyStrategyToUI(preset.config);
        renderPresetList(PresetStore.loadLocal());
        showStatusBanner(`프리셋 "${preset.name}" 조건을 복원했습니다.`, 'success');
      });

      dom.presetList.appendChild(chip);
    });
  }

  async function setupPresetBar() {
    const initialPresets = PresetStore.loadLocal();
    renderPresetList(initialPresets);

    if (dom.presetSaveBtn) {
      dom.presetSaveBtn.addEventListener('click', async () => {
        const name = (dom.presetNameInput ? dom.presetNameInput.value : '').trim();
        if (!name) {
          showStatusBanner('저장할 프리셋 이름을 입력해 주세요.', 'warning');
          if (dom.presetNameInput) dom.presetNameInput.focus();
          return;
        }

        const now = new Date().toISOString();
        const presets = PresetStore.loadLocal();
        const existingIdx = presets.findIndex(p => p.name === name);
        const presetObj = {
          id: existingIdx >= 0 ? presets[existingIdx].id : `cq_${Date.now()}`,
          name,
          config: collectFullStrategyState(),
          updatedAt: now
        };

        if (existingIdx >= 0) {
          presets[existingIdx] = presetObj;
        } else {
          presets.unshift(presetObj);
        }

        PresetStore.saveLocal(presets);
        activePresetId = presetObj.id;
        if (dom.presetNameInput) dom.presetNameInput.value = '';
        renderPresetList(presets);

        await PresetStore.pushToCloud(presetObj);
        showStatusBanner(`전략 프리셋 "${name}"이(가) 저장되었습니다.`, 'success');
      });
    }

    if (dom.presetNameInput) {
      dom.presetNameInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && dom.presetSaveBtn) {
          e.preventDefault();
          dom.presetSaveBtn.click();
        }
      });
    }

    // Supabase 로그인 상태 확인 및 클라우드 동기화
    const syncRes = await PresetStore.syncFromCloud();
    if (dom.presetSyncBadge) {
      if (syncRes.synced) {
        dom.presetSyncBadge.textContent = '클라우드 동기화';
        dom.presetSyncBadge.classList.add('cloud');
      } else {
        dom.presetSyncBadge.textContent = '로컬 저장';
        dom.presetSyncBadge.classList.remove('cloud');
      }
    }
    if (syncRes.synced) {
      renderPresetList(syncRes.presets);
    }
  }

  // ─────────────────────────────────────────────────────────────
  // 11. 종목별 DART 공시 및 AI 요약 드로어 & 매수 금액 토글
  // ─────────────────────────────────────────────────────────────
  function closeStockInsightDrawer() {
    if (dom.insightDrawer) {
      dom.insightDrawer.classList.remove('open');
      dom.insightDrawer.setAttribute('aria-hidden', 'true');
    }
    if (dom.insightBackdrop) {
      dom.insightBackdrop.style.display = 'none';
    }
  }

  async function openStockInsightDrawer(stock) {
    if (!stock || !dom.insightDrawer) return;
    state.currentInsightStock = stock;

    const ticker = stock.ticker || '-';
    const name = stock.name || ticker;
    const per = stock.per !== undefined ? stock.per : stock.factors?.per;
    const pbr = stock.pbr !== undefined ? stock.pbr : stock.factors?.pbr;
    const roe = stock.roe !== undefined ? stock.roe : stock.factors?.roe;
    const mom12 = stock.momentum_12m !== undefined ? stock.momentum_12m : stock.factors?.momentum_12m;

    if (dom.insightTitle) dom.insightTitle.textContent = name;
    if (dom.insightTicker) dom.insightTicker.textContent = ticker;
    if (dom.insightMetricsStrip) {
      dom.insightMetricsStrip.innerHTML = `
        <div class="cq-insight-metric-pill"><span>PER</span><strong>${formatNumber(per, 1)}</strong></div>
        <div class="cq-insight-metric-pill"><span>PBR</span><strong>${formatNumber(pbr, 2)}</strong></div>
        <div class="cq-insight-metric-pill"><span>ROE</span><strong>${formatPercent(roe)}</strong></div>
        <div class="cq-insight-metric-pill"><span>12M 모멘텀</span><strong>${formatPercent(mom12)}</strong></div>
      `;
    }

    const isKrTicker = normalizeCountryCode(state.country) === 'KR' && (/^\d{6}/.test(ticker) || /\.(KS|KQ)$/i.test(ticker));
    const discHeaderSpan = dom.insightDartMsg
      ? dom.insightDartMsg.closest('.cq-insight-section')?.querySelector('.cq-insight-section-header span')
      : null;
    if (discHeaderSpan) {
      discHeaderSpan.innerHTML = isKrTicker
        ? '<i class="fa-solid fa-file-lines text-primary"></i> 최근 3개월 주요 DART 공시'
        : '<i class="fa-solid fa-landmark text-primary"></i> 최근 3개월 주요 SEC 공시 (미국)';
    }

    if (dom.insightAiList) {
      dom.insightAiList.innerHTML = '<li><i class="fa-solid fa-spinner fa-spin"></i> AI 핵심 요약을 생성하는 중...</li>';
    }
    if (dom.insightDartMsg) {
      dom.insightDartMsg.textContent = isKrTicker
        ? '최근 3개월 DART 공시를 조회하는 중...'
        : '미국 SEC EDGAR 최근 공시를 조회하는 중...';
    }
    if (dom.insightDartList) dom.insightDartList.innerHTML = '';
    if (dom.insightDartKeyBox) dom.insightDartKeyBox.style.display = 'none';

    if (dom.insightBackdrop) dom.insightBackdrop.style.display = 'block';
    dom.insightDrawer.classList.add('open');
    dom.insightDrawer.setAttribute('aria-hidden', 'false');

    const apiSettings = loadCgApiSettings();
    const dartKey = (window.QuantAiChat && typeof window.QuantAiChat.getOpenDartKey === 'function')
      ? window.QuantAiChat.getOpenDartKey()
      : (localStorage.getItem('cg_opendart_api_key') || localStorage.getItem('opendart_api_key') || localStorage.getItem('mq_opendart_api_key') || '');

    const reqSeq = (state.insightReqSeq = (state.insightReqSeq || 0) + 1);
    const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timeoutId = controller ? setTimeout(() => controller.abort(), 15000) : null;

    try {
      const resp = await fetch('/api/custom_quant/stock_insight', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller ? controller.signal : undefined,
        body: JSON.stringify({
          ticker,
          name,
          country: normalizeCountryCode(state.country),
          metrics: { per, pbr, roe, momentum_12m: mom12, f_score: stock.f_score },
          dart_api_key: dartKey,
          llm_provider: apiSettings.llmProvider || 'gemini',
          llm_api_key: apiSettings.llmApiKey || ''
        })
      });
      if (timeoutId) clearTimeout(timeoutId);
      if (reqSeq !== state.insightReqSeq) return;

      const rawText = await resp.text();
      let res = null;
      try {
        res = JSON.parse(rawText);
      } catch (_) {
        throw new Error(`서버 응답 지연 또는 형식 오류 (HTTP ${resp.status})`);
      }
      if (!resp.ok || !res || res.status === 'error') {
        throw new Error((res && res.message) || `서버 오류 (${resp.status})`);
      }

      if (dom.insightAiBadge) {
        const isLlm = res.ai_mode === 'llm';
        dom.insightAiBadge.textContent = isLlm ? 'AI LLM' : '퀀트 요약';
        dom.insightAiBadge.classList.toggle('llm-active', isLlm);
      }

      if (dom.insightAiList) {
        const lines = Array.isArray(res.ai_summary) ? res.ai_summary : [];
        dom.insightAiList.innerHTML = lines.length
          ? lines.map(line => `<li>${line}</li>`).join('')
          : '<li>요약 정보를 생성할 수 없습니다.</li>';
      }

      if (dom.insightDartMsg) {
        dom.insightDartMsg.textContent = res.dart_message || '';
      }

      if (dom.insightDartKeyBox) {
        const hasDisc = Array.isArray(res.disclosures) && res.disclosures.length > 0;
        dom.insightDartKeyBox.style.display = (!hasDisc && res.dart_status === 'no_key') ? 'flex' : 'none';
      }

      if (dom.insightDartList) {
        const discs = Array.isArray(res.disclosures) ? res.disclosures : [];
        let html = '';

        // 미국/해외 종목: AI 공시 핵심 정리 미니 카드 최상단 배치
        if (Array.isArray(res.sec_ai_summary) && res.sec_ai_summary.length > 0) {
          html += `
            <div class="cq-sec-summary-card">
              <div class="cq-sec-summary-title">🤖 AI 공시 핵심 정리</div>
              <ul class="cq-sec-summary-list">
                ${res.sec_ai_summary.map(line => `<li>${line}</li>`).join('')}
              </ul>
            </div>
          `;
        }

        const secKoLabel = {
          '10-K': '연간 실적 보고서',
          '10-Q': '분기 실적 보고서',
          '8-K': '주요 경영사항 공시',
          '4': '내부자 거래',
          '20-F': '해외기업 연간 보고서',
          '6-K': '해외기업 수시 공시'
        };

        const displayDiscs = isKrTicker ? discs : discs.slice(0, 5);
        html += displayDiscs.map((d, dIdx) => {
          const fType = (d.type || d.remark || '').trim();
          const linkUrl = d.url || d.edgarUrl || '#';
          if (!isKrTicker && fType) {
            const koDesc = secKoLabel[fType] || 'SEC 공시';
            const badgeCls = (fType === '10-K' || fType === '20-F')
              ? 'form-10k'
              : (fType === '10-Q' ? 'form-10q' : ((fType === '8-K' || fType === '6-K') ? 'form-8k' : 'form-other'));
            return `
              <div class="cq-drawer-dart-item cq-sec-card" data-sec-idx="${dIdx}">
                <div class="cq-sec-item-top">
                  <span class="cq-sec-badge ${badgeCls}">${fType}</span>
                  <span class="cq-sec-date">${d.date || '-'}</span>
                </div>
                <span class="cq-drawer-dart-title">${fType} (${koDesc})</span>
                <span class="cq-drawer-dart-meta">
                  <span>${d.title || ''}</span>
                </span>
                <div class="cq-sec-actions">
                  <a class="cq-btn-sec-link" href="${linkUrl}" target="_blank" rel="noopener noreferrer">
                    원문 <i class="fa-solid fa-arrow-up-right-from-square"></i>
                  </a>
                  <button type="button" class="cq-btn-sec-ai"
                    data-ticker="${ticker}"
                    data-form-type="${fType}"
                    data-filing-date="${d.date || ''}"
                    data-edgar-url="${linkUrl}">
                    ✨ AI 심층 요약
                  </button>
                </div>
                <div class="sec-ai-detail-box" style="display: none;"></div>
              </div>
            `;
          }
          return `
            <a class="cq-drawer-dart-item" href="${linkUrl}" target="_blank" rel="noopener noreferrer">
              <span class="cq-drawer-dart-title">${d.title}</span>
              <span class="cq-drawer-dart-meta">
                <span>${d.date || '-'}</span>
                <span>${d.submitter || ''} <i class="fa-solid fa-arrow-up-right-from-square"></i></span>
              </span>
            </a>
          `;
        }).join('');

        dom.insightDartList.innerHTML = html;

        dom.insightDartList.querySelectorAll('.cq-btn-sec-ai').forEach(btn => {
          btn.addEventListener('click', async (e) => {
            e.preventDefault();
            e.stopPropagation();

            const card = btn.closest('.cq-sec-card');
            const detailBox = card ? card.querySelector('.sec-ai-detail-box') : null;
            if (!detailBox) return;

            // 이미 로드된 경우 재호출 없이 아코디언 토글만 수행
            if (btn.dataset.loaded === '1') {
              const isOpen = detailBox.style.display !== 'none';
              detailBox.style.display = isOpen ? 'none' : 'block';
              btn.innerHTML = isOpen ? '✨ AI 심층 요약' : '▲ 요약 접기';
              return;
            }

            const origText = '✨ AI 심층 요약';
            btn.disabled = true;
            btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> 분석 중...';
            detailBox.style.display = 'block';
            detailBox.innerHTML = '<div class="cq-sec-ai-loading"><i class="fa-solid fa-spinner fa-spin"></i> SEC 공시 원문을 분석하고 있습니다...</div>';

            try {
              const sumResp = await fetch('/api/sec_filing_summary', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  ticker: btn.dataset.ticker || ticker,
                  form_type: btn.dataset.formType || 'SEC',
                  filing_date: btn.dataset.filingDate || '',
                  edgar_url: btn.dataset.edgarUrl || ''
                })
              });
              const sumRes = await sumResp.json();
              if (!sumResp.ok || !sumRes.ok) {
                throw new Error(sumRes.message || `요약 생성 실패 (${sumResp.status})`);
              }

              const safeHtml = String(sumRes.summary || '')
                .replace(/&/g, '&amp;')
                .replace(/</g, '&lt;')
                .replace(/>/g, '&gt;')
                .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
                .replace(/\n/g, '<br>');

              detailBox.innerHTML = `<div class="cq-sec-ai-content">${safeHtml}</div>`;
              btn.dataset.loaded = '1';
              btn.innerHTML = '▲ 요약 접기';
            } catch (err) {
              detailBox.innerHTML = `<div class="cq-sec-ai-error"><i class="fa-solid fa-triangle-exclamation"></i> ${err.message}</div>`;
              btn.innerHTML = origText;
            } finally {
              btn.disabled = false;
            }
          });
        });
      }
    } catch (err) {
      if (timeoutId) clearTimeout(timeoutId);
      if (reqSeq !== state.insightReqSeq) return;
      const isAbort = err && err.name === 'AbortError';
      const errMsg = isAbort
        ? '요청 시간이 초과되었습니다(15초). 모바일 네트워크 상태를 확인 후 다시 시도해 주세요.'
        : (err && err.message ? err.message : '알 수 없는 오류');
      if (dom.insightAiList) {
        dom.insightAiList.innerHTML = `<li style="color:#fca5a5;">인사이트 조회 실패: ${errMsg}</li>`;
      }
      if (dom.insightDartMsg) {
        dom.insightDartMsg.innerHTML = `공시 정보를 불러오지 못했습니다. <button type="button" id="cqInsightRetryBtn" style="margin-left:8px; padding:4px 10px; border-radius:6px; border:1px solid rgba(56,189,248,0.5); background:rgba(56,189,248,0.15); color:#7dd3fc; font-size:0.75rem; font-weight:700; cursor:pointer;">다시 조회</button>`;
        const retryBtn = document.getElementById('cqInsightRetryBtn');
        if (retryBtn) retryBtn.addEventListener('click', () => openStockInsightDrawer(stock));
      }
    }
  }

  function setupTableEnhancements() {
    if (dom.toggleAllocation) {
      state.showAllocation = !!dom.toggleAllocation.checked;
      dom.toggleAllocation.addEventListener('change', () => {
        state.showAllocation = !!dom.toggleAllocation.checked;
        renderScreeningTable(state.lastScreenedStocks);
      });
    }

    const rerenderAllocIfActive = () => {
      if (state.showAllocation && state.lastScreenedStocks.length > 0) {
        renderScreeningTable(state.lastScreenedStocks);
      }
    };
    if (dom.initCapital) dom.initCapital.addEventListener('input', rerenderAllocIfActive);
    if (dom.topN) dom.topN.addEventListener('input', rerenderAllocIfActive);

    if (dom.insightCloseBtn) dom.insightCloseBtn.addEventListener('click', closeStockInsightDrawer);
    if (dom.insightBackdrop) dom.insightBackdrop.addEventListener('click', closeStockInsightDrawer);
    if (dom.insightDartKeySaveBtn && dom.insightDartKeyInput) {
      dom.insightDartKeySaveBtn.addEventListener('click', () => {
        const key = dom.insightDartKeyInput.value.trim();
        if (!key) return;
        try {
          if (window.QuantAiChat && typeof window.QuantAiChat.setOpenDartKey === 'function') {
            window.QuantAiChat.setOpenDartKey(key, true);
          } else {
            localStorage.setItem('cg_opendart_api_key', key);
          }
        } catch (e) {}
        if (state.currentInsightStock) {
          openStockInsightDrawer(state.currentInsightStock);
        }
      });
    }
  }

  function setupAiChatSubTab() {
    const tabsWrap = document.getElementById('cqTableSubTabs');
    const tablePane = document.getElementById('cqSubPaneTable');
    const aiPane = document.getElementById('cqAiChatContainer');

    if (tabsWrap && tablePane && aiPane) {
      tabsWrap.querySelectorAll('.ai-subtab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          tabsWrap.querySelectorAll('.ai-subtab-btn').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          const mode = btn.dataset.subtab || 'table';
          tablePane.style.display = mode === 'table' ? 'block' : 'none';
          aiPane.style.display = mode === 'ai' ? 'block' : 'none';
        });
      });
    }

    if (window.QuantAiChat && aiPane) {
      window.QuantAiChat.mount(aiPane, {
        tabKey: 'customquant',
        tabName: '마법공식',
        suggestions: [
          '스크리닝 상위 종목 중 핵심 추천 3선과 이유',
          '현재 결과의 핵심 리스크와 MDD 방어법 분석',
          '선택된 팩터 조합의 과최적화 위험 및 개선 제안'
        ],
        getContextSummary: () => {
          const lines = [];
          lines.push(`[유니버스] 국가=${state.country}, 시장=${state.market}, 비중방식=${state.weightMethod}`);
          const factors = collectSelectedFactors().map(f => `${f.metric}(${f.direction})`).join(', ');
          lines.push(`[선택 팩터] ${factors}`);

          if (state.lastBacktestResult && state.lastBacktestResult.metrics) {
            const m = state.lastBacktestResult.metrics;
            lines.push(`[백테스트 성과] CAGR: ${m.cagr}%, MDD: -${Math.abs(m.mdd || 0)}%, Sharpe: ${m.sharpe}, 총수익률: ${m.total_return}%`);
            if (state.lastBacktestResult.validation) {
              const v = state.lastBacktestResult.validation;
              lines.push(`[과최적화 진단] 위험등급: ${v.risk_level}, 과최적화점수: ${v.overfitting_score}/100, IS/OOS분할일: ${v.is_oos_split_date || '-'}`);
              if (Array.isArray(v.warnings) && v.warnings.length > 0) {
                lines.push(`[과최적화 경고] ${v.warnings.join(' / ')}`);
              }
            } else if (state.lastBacktestResult.overfitting_analysis) {
              const oa = state.lastBacktestResult.overfitting_analysis;
              lines.push(`[과최적화 검증] 등급: ${oa.risk_grade}, 성과유지율: ${oa.retention_rate}%`);
            }
          }

          const top20 = (state.lastScreenedStocks || []).slice(0, 20);
          if (top20.length > 0) {
            lines.push(`[스크리닝 선정 상위 ${top20.length}종목]`);
            top20.forEach((s, idx) => {
              const score = s.composite_score !== undefined
                ? (Number(s.composite_score) * 100).toFixed(1)
                : (s.factors?.composite_rank ?? '-');
              const per = s.per ?? s.factors?.per ?? '-';
              const pbr = s.pbr ?? s.factors?.pbr ?? '-';
              const roe = s.roe ?? s.factors?.roe ?? '-';
              const mom = s.momentum_12m ?? s.factors?.momentum_12m ?? '-';
              lines.push(`${idx + 1}. ${s.ticker} (${s.name || ''}) | 점수:${score} | PER:${per} | PBR:${pbr} | ROE:${roe}% | 12M모멘텀:${mom}%`);
            });
          } else {
            lines.push('[스크리닝] 아직 스크리닝이 실행되지 않았습니다.');
          }
          return lines.join('\n');
        }
      });
    }
  }


  // ─────────────────────────────────────────────────────────────
  // 11-B. 실험실 전용 원클릭 프리셋 6종 (카테고리 필터 · 완전 초기화 · 커스텀 감지)
  // ─────────────────────────────────────────────────────────────
  const DEFAULT_LAB_PRESETS = [
    {
      id: 'seasonality_trend',
      name: '계절성 + 200일 추세',
      category: 'seasonality',
      category_label: '계절성·추세',
      icon: 'fa-calendar-days',
      summary: '고정 강세 월(11~4월)과 200일 추세 상회 구간만 익일 시가 진입',
      weak_market_badge: '여름 랠리 소외',
      default_symbols: ['SPY'],
      params: { strong_months: [11, 12, 1, 2, 3, 4], sma_window: 200, start_date: '2023-12-20', end_date: '2026-12-18', rebalance_period: 'M', lookback_days: 200, stop_loss_pct: null },
      sensitivity_keys: ['sma_window'],
      execution_note: '',
      fixed_defaults: { next_open_execution: true, fee_bps: 10, slippage_bps: 5 },
      ui_defaults: { country: 'US', market: 'S&P500', industry: 'ALL', benchmark: 'SPY', top_n: 1, weight_mode: 'EQUAL' }
    },
    {
      id: 'fear_pullback',
      name: '공포·이격도 역발상',
      category: 'technical',
      category_label: '기술적 지표',
      icon: 'fa-wave-square',
      summary: 'RSI(14) 30 미만·20일 이격도 94% 이하 과매도 구간 반등 포착(-7% 손절)',
      weak_market_badge: '하락 추세 물림',
      default_symbols: ['AAPL'],
      params: { rsi_period: 14, rsi_entry: 30.0, rsi_exit: 55.0, sma_window: 20, disparity_max: 0.94, stop_loss_pct: 7.0, start_date: '2023-12-20', end_date: '2026-12-18', rebalance_period: 'M', lookback_days: 20 },
      sensitivity_keys: ['rsi_entry', 'sma_window', 'stop_loss_pct'],
      execution_note: '',
      fixed_defaults: { next_open_execution: true, fee_bps: 10, slippage_bps: 5 },
      ui_defaults: { country: 'US', market: 'S&P500', industry: 'ALL', benchmark: 'SPY', top_n: 1, weight_mode: 'EQUAL' }
    },
    {
      id: 'monthly_5sma_shield',
      name: '월봉 5이평 방어형',
      category: 'seasonality',
      category_label: '계절성·추세',
      icon: 'fa-shield-halved',
      summary: '월말 종가가 월봉 5이평 상회 시 보유, 이탈 시 익월 첫 거래일 시가 현금 대피',
      weak_market_badge: '잦은 횡보 휩소',
      default_symbols: ['SPY'],
      params: { monthly_sma: 5, start_date: '2023-12-20', end_date: '2026-12-18', rebalance_period: 'M', lookback_days: 105, stop_loss_pct: null },
      sensitivity_keys: ['monthly_sma'],
      execution_note: '',
      fixed_defaults: { next_open_execution: true, fee_bps: 10, slippage_bps: 5 },
      ui_defaults: { country: 'US', market: 'S&P500', industry: 'ALL', benchmark: 'SPY', top_n: 1, weight_mode: 'EQUAL' }
    },
    {
      id: 'lw_vol_breakout',
      name: '변동성 돌파 + 추세',
      category: 'technical',
      category_label: '기술적 지표',
      icon: 'fa-bolt',
      summary: '전일 20일선 상회 시 당일 시가+전일변동폭×0.5 돌파 진입, 익일 시가 청산',
      weak_market_badge: '갭하락 장세',
      default_symbols: ['NVDA'],
      params: { k_value: 0.5, trend_sma: 20, start_date: '2023-12-20', end_date: '2026-12-18', rebalance_period: 'M', lookback_days: 20, stop_loss_pct: null },
      sensitivity_keys: ['k_value', 'trend_sma'],
      execution_note: '일봉 근사 백테스트 특성상 장중 체결 순서 불확실성이 존재합니다.',
      fixed_defaults: { next_open_execution: true, fee_bps: 10, slippage_bps: 5 },
      ui_defaults: { country: 'US', market: 'S&P500', industry: 'ALL', benchmark: 'SPY', top_n: 1, weight_mode: 'EQUAL' }
    },
    {
      id: 'trend_template',
      name: '정배열 추세 돌파',
      category: 'technical',
      category_label: '기술적 지표',
      icon: 'fa-arrow-trend-up',
      summary: '50·150·200일 정배열·200일선 상승·52주 고점 -15% 이내·거래량 1.5배 돌파(-8% 손절)',
      weak_market_badge: '급반전·박스권',
      default_symbols: ['NVDA'],
      params: { sma_short: 50, sma_mid: 150, sma_long: 200, sma_slope_days: 20, high_window: 252, max_drawdown_from_high_pct: 15.0, vol_sma: 20, vol_mult: 1.5, stop_loss_pct: 8.0, start_date: '2023-12-20', end_date: '2026-12-18', rebalance_period: 'M', lookback_days: 200 },
      sensitivity_keys: ['sma_short', 'max_drawdown_from_high_pct', 'stop_loss_pct'],
      execution_note: '',
      fixed_defaults: { next_open_execution: true, fee_bps: 10, slippage_bps: 5 },
      ui_defaults: { country: 'US', market: 'S&P500', industry: 'ALL', benchmark: 'SPY', top_n: 1, weight_mode: 'EQUAL' }
    },
    {
      id: 'dual_momentum_etf',
      name: '듀얼 모멘텀 자산배분',
      category: 'allocation',
      category_label: '자산배분',
      icon: 'fa-compass',
      summary: '월말 12개월 수익률 기준 공격자산(SPY·EFA) 1위 vs 안전자산(SHY) 익월 시가 전환',
      weak_market_badge: 'V자 급반등 지연',
      default_symbols: ['SPY', 'EFA', 'SHY'],
      params: { momentum_days: 252, safe_symbol: 'SHY', start_date: '2023-12-20', end_date: '2026-12-18', rebalance_period: 'M', lookback_days: 252, stop_loss_pct: null },
      sensitivity_keys: ['momentum_days'],
      execution_note: '',
      fixed_defaults: { next_open_execution: true, fee_bps: 10, slippage_bps: 5 },
      ui_defaults: { country: 'US', market: 'S&P500', industry: 'ALL', benchmark: 'SPY', top_n: 3, weight_mode: 'EQUAL' }
    }
  ];

  const LEGACY_PRESET_ALIAS = {
    golden_cross: 'seasonality_trend',
    rsi_oversold: 'fear_pullback',
    volatility_breakout: 'lw_vol_breakout',
    dual_momentum: 'dual_momentum_etf'
  };

  function getLabPresetsList() {
    return (Array.isArray(state.labPresets) && state.labPresets.length > 0)
      ? state.labPresets
      : DEFAULT_LAB_PRESETS;
  }

  function getLabPresetById(rawId) {
    const resolvedId = LEGACY_PRESET_ALIAS[rawId] || rawId;
    return getLabPresetsList().find(p => p.id === resolvedId) || null;
  }

  function escapePresetHtml(val) {
    return String(val === null || val === undefined ? '' : val)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /**
   * 프리셋 전환 시 이전 프리셋의 숨겨진 조건(손절선 -7%/-8%, 커스텀 필터, 팩터 등)이
   * 절대 잔존하지 않도록 Step 1~3 전체 폼 상태를 깨끗하게 초기화
   */
  function resetFormToCleanDefaults() {
    const todayStr = new Date().toISOString().split('T')[0];

    // Step 1: 유니버스 & 필터 초기화
    state.country = 'KR';
    state.market = 'ALL';
    if (dom.countryGroup) {
      dom.countryGroup.querySelectorAll('.cq-pill-btn').forEach(btn => {
        btn.classList.toggle('active', normalizeCountryCode(btn.dataset.country) === 'KR');
      });
    }
    if (dom.marketGroup) {
      dom.marketGroup.querySelectorAll('.cq-pill-btn').forEach(btn => {
        const forCountry = btn.dataset.forCountry;
        const mVal = btn.dataset.market || 'ALL';
        btn.style.display = (mVal === 'ALL' || forCountry === 'KR') ? '' : 'none';
        btn.classList.toggle('active', mVal === 'ALL');
      });
    }
    if (dom.industrySelect) dom.industrySelect.value = 'ALL';

    if (dom.filterNoFinance) dom.filterNoFinance.checked = true;
    if (dom.filterNoHolding) dom.filterNoHolding.checked = true;
    if (dom.filterNoManaged) dom.filterNoManaged.checked = true;
    if (dom.filterNoDeficitQuarter) dom.filterNoDeficitQuarter.checked = true;
    if (dom.filterNoDeficitAnnual) dom.filterNoDeficitAnnual.checked = false;
    if (dom.filterNoChinese) dom.filterNoChinese.checked = true;
    if (dom.filterSmallCapOnly) dom.filterSmallCapOnly.checked = false;
    if (dom.filterProfit4Q) dom.filterProfit4Q.checked = false;
    if (dom.filterMaxDebtRatio) dom.filterMaxDebtRatio.value = '';
    if (dom.filterMinTradingValue) dom.filterMinTradingValue.value = '';

    if (dom.filterList) {
      dom.filterList.innerHTML = '';
    }

    // Step 2: 팩터 & 비중 초기화
    if (dom.factorPool) {
      dom.factorPool.querySelectorAll('.cq-factor-chip input[type="checkbox"]').forEach(chk => {
        chk.checked = false;
      });
    }
    state.weightMethod = 'EQUAL';
    if (dom.weightGroup) {
      dom.weightGroup.querySelectorAll('.cq-pill-btn').forEach(btn => {
        btn.classList.toggle('active', (btn.dataset.weight || 'EQUAL') === 'EQUAL');
      });
    }
    updateDynamicWeightUI();

    // Step 3: 트레이딩 & 고급 검증 설정 완전 초기화 (손절선 포함!)
    if (dom.topN) dom.topN.value = '10';
    if (dom.benchmarkSelect) dom.benchmarkSelect.value = 'AUTO';
    if (dom.startDate) dom.startDate.value = '2020-01-01';
    if (dom.endDate) dom.endDate.value = todayStr;
    if (dom.rebalance) dom.rebalance.value = 'M';
    if (dom.feeBps) dom.feeBps.value = '10';
    if (dom.slippageBps) dom.slippageBps.value = '5';
    if (dom.nextOpenExecution) dom.nextOpenExecution.checked = true;
    if (dom.lookbackDays) dom.lookbackDays.value = '60';
    if (dom.stopLossPct) dom.stopLossPct.value = '';
    syncExecutionCostUI();
  }

  function capturePresetFormSnapshot() {
    return JSON.stringify({
      country: state.country,
      market: state.market,
      industry: dom.industrySelect ? dom.industrySelect.value : 'ALL',
      general_filters: collectGeneralFilters(),
      custom_filters: collectCustomFilters(),
      factors: collectSelectedFactors(),
      weight_mode: state.weightMethod,
      benchmark: dom.benchmarkSelect ? dom.benchmarkSelect.value : 'AUTO',
      start_date: dom.startDate ? dom.startDate.value : '',
      end_date: dom.endDate ? dom.endDate.value : '',
      rebalance_period: dom.rebalance ? dom.rebalance.value : 'M',
      top_n: dom.topN ? String(dom.topN.value) : '',
      fee_bps: dom.feeBps ? String(dom.feeBps.value) : '10',
      slippage_bps: dom.slippageBps ? String(dom.slippageBps.value) : '5',
      next_open_execution: dom.nextOpenExecution ? !!dom.nextOpenExecution.checked : true,
      lookback_days: dom.lookbackDays ? String(dom.lookbackDays.value) : '60',
      stop_loss_pct: dom.stopLossPct ? String(dom.stopLossPct.value).trim() : ''
    });
  }

  function syncPresetCustomBar() {
    const bar = dom.presetCustomBar || document.getElementById('cqPresetCustomBar');
    const activeLbl = dom.presetActiveLabel || document.getElementById('cqPresetActiveLabel');
    const badge = dom.presetCustomBadge || document.getElementById('cqPresetCustomBadge');
    const resetBtn = dom.presetResetBtn || document.getElementById('cqPresetResetBtn');
    if (!bar) return;

    if (!state.activePresetId) {
      bar.style.display = 'none';
      if (badge) badge.style.display = 'none';
      if (resetBtn) resetBtn.style.display = 'none';
      return;
    }

    const preset = getLabPresetById(state.activePresetId);
    bar.style.display = 'flex';
    if (activeLbl) {
      activeLbl.textContent = preset ? `적용 중: ${preset.name}` : `적용 중: ${state.activePresetId}`;
    }
    if (badge) badge.style.display = state.presetModified ? 'inline-flex' : 'none';
    if (resetBtn) resetBtn.style.display = state.presetModified ? 'inline-flex' : 'none';
  }

  function checkPresetModification() {
    if (state.isApplyingPreset || !state.activePresetId || !state.activePresetSnapshot) return;
    const currentSnap = capturePresetFormSnapshot();
    const isChanged = currentSnap !== state.activePresetSnapshot;
    if (isChanged !== state.presetModified) {
      state.presetModified = isChanged;
      syncPresetCustomBar();
    }
  }

  function applyLabPresetToForm(presetId) {
    const preset = getLabPresetById(presetId);
    if (!preset) return null;

    state.isApplyingPreset = true;
    try {
      // 1) 이전 프리셋 잔여 조건 완전 초기화
      resetFormToCleanDefaults();

      // 2) 새 프리셋 기본값 적용
      const ui = preset.ui_defaults || {};
      const params = preset.params || {};
      const fixed = preset.fixed_defaults || { next_open_execution: true, fee_bps: 10, slippage_bps: 5 };

      applyStrategyToUI({
        country: ui.country || 'US',
        market: ui.market || 'S&P500',
        industry: ui.industry || 'ALL',
        general_filters: {
          exclude_financials: false,
          exclude_holding: false,
          exclude_administrative: true,
          exclude_loss: false,
          exclude_loss_annual: false,
          exclude_china: false,
          small_cap_bottom_20: false
        },
        custom_filters: [],
        factors: [],
        weight_mode: ui.weight_mode || 'EQUAL',
        trading: {
          benchmark: ui.benchmark || 'SPY',
          start_date: params.start_date || '2023-12-20',
          end_date: params.end_date || '2026-12-18',
          rebalance_period: params.rebalance_period || 'M',
          top_n: ui.top_n || (Array.isArray(preset.default_symbols) ? preset.default_symbols.length : 1),
          fee_bps: fixed.fee_bps !== undefined ? fixed.fee_bps : 10,
          slippage_bps: fixed.slippage_bps !== undefined ? fixed.slippage_bps : 5,
          next_open_execution: fixed.next_open_execution !== undefined ? !!fixed.next_open_execution : true,
          lookback_days: params.lookback_days !== undefined ? params.lookback_days : 60,
          stop_loss_pct: (params.stop_loss_pct !== undefined && params.stop_loss_pct !== null) ? params.stop_loss_pct : null
        }
      });

      state.activePresetId = preset.id;
      state.activePresetKey = preset.id;
      state.presetTickers = Array.isArray(preset.default_symbols) ? preset.default_symbols.slice() : null;
      state.presetModified = false;
      state.activePresetSnapshot = capturePresetFormSnapshot();
    } finally {
      state.isApplyingPreset = false;
    }

    syncPresetCardStates(preset.id, false);
    syncPresetCustomBar();
    renderExecutionNoteBanner(preset.execution_note || '');
    return preset;
  }

  function syncPresetCardStates(activeId, isRunning) {
    const grid = dom.presetCardsGrid || document.getElementById('cqPresetCardsGrid');
    if (!grid) return;
    grid.querySelectorAll('.cq-lab-preset-card').forEach(card => {
      const isMatch = card.dataset.presetId === activeId;
      card.classList.toggle('active', isMatch);
      card.classList.toggle('is-running', isMatch && !!isRunning);
    });
  }

  function renderLabPresetCards() {
    const grid = dom.presetCardsGrid || document.getElementById('cqPresetCardsGrid');
    if (!grid) return;

    const allPresets = getLabPresetsList();
    const cat = state.activePresetCategory || 'all';
    const filtered = cat === 'all' ? allPresets : allPresets.filter(p => p.category === cat);

    const catClassMap = {
      seasonality: 'cat-seasonality',
      technical: 'cat-technical',
      allocation: 'cat-allocation'
    };
    const catLabelMap = {
      seasonality: '계절성·추세',
      technical: '기술적 지표',
      allocation: '자산배분'
    };

    // 카테고리 카운트 동기화
    const tabsWrap = dom.presetCategoryTabs || document.getElementById('cqPresetCategoryTabs');
    if (tabsWrap) {
      tabsWrap.querySelectorAll('.cq-preset-cat-tab').forEach(tab => {
        const tCat = tab.dataset.presetCat || 'all';
        const cntEl = tab.querySelector('.cq-cat-cnt');
        if (cntEl) {
          cntEl.textContent = String(tCat === 'all' ? allPresets.length : allPresets.filter(p => p.category === tCat).length);
        }
      });
    }

    grid.innerHTML = filtered.map(preset => {
      const catCls = catClassMap[preset.category] || 'cat-technical';
      const catLbl = preset.category_label || catLabelMap[preset.category] || preset.category;
      const iconCls = preset.icon || 'fa-bolt';
      const isActive = state.activePresetId === preset.id;
      const symbolsText = Array.isArray(preset.default_symbols) ? preset.default_symbols.join(' · ') : '';
      const hasNote = Boolean(preset.execution_note && String(preset.execution_note).trim());

      return `
        <article class="cq-lab-preset-card cq-preset-card ${catCls}${isActive ? ' active' : ''}" data-preset-id="${escapePresetHtml(preset.id)}" data-preset-cat="${escapePresetHtml(preset.category)}">
          <div class="cq-preset-card-top">
            <div class="cq-preset-cat-group">
              <span class="cq-preset-icon ${catCls}" aria-hidden="true"><i class="fa-solid ${escapePresetHtml(iconCls)}"></i></span>
              <span class="cq-preset-tag ${catCls}">${escapePresetHtml(catLbl)}</span>
            </div>
            <span class="cq-preset-weak-badge" title="이 전략이 상대적으로 불리할 수 있는 취약 장세">
              <i class="fa-solid fa-triangle-exclamation" aria-hidden="true"></i> 취약: ${escapePresetHtml(preset.weak_market_badge)}
            </span>
          </div>

          <div class="cq-preset-card-body">
            <h4 class="cq-qp-title">${escapePresetHtml(preset.name)}</h4>
            <p class="cq-qp-desc">${escapePresetHtml(preset.summary)}</p>
          </div>

          <div class="cq-preset-card-meta-row">
            <span class="cq-preset-symbols"><i class="fa-solid fa-layer-group" aria-hidden="true"></i> ${escapePresetHtml(symbolsText)}</span>
            ${hasNote ? '<span class="cq-preset-note-pill" title="체결 가정 주의 사항 포함"><i class="fa-solid fa-circle-info" aria-hidden="true"></i> 체결 주의</span>' : ''}
          </div>

          <div class="cq-preset-card-actions">
            <button type="button" class="cq-preset-action-btn cq-preset-run-btn" data-preset-action="run" data-preset-id="${escapePresetHtml(preset.id)}">
              <i class="fa-solid fa-play" aria-hidden="true"></i> 바로 실행
            </button>
            <button type="button" class="cq-preset-action-btn cq-preset-load-btn" data-preset-action="load" data-preset-id="${escapePresetHtml(preset.id)}">
              <i class="fa-solid fa-sliders" aria-hidden="true"></i> 설정만 불러오기
            </button>
          </div>
        </article>
      `;
    }).join('');
  }

  async function runQuickPreset(presetId) {
    if (state.isBacktestRunning) return;
    const preset = applyLabPresetToForm(presetId);
    if (!preset) return;

    syncPresetCardStates(preset.id, true);
    try {
      await runBacktest({
        presetId: preset.id,
        presetName: preset.name,
        tickers: preset.default_symbols,
        lookback_days: preset.params ? preset.params.lookback_days : 60,
        stop_loss_pct: preset.params ? preset.params.stop_loss_pct : null
      });
    } finally {
      syncPresetCardStates(preset.id, false);
    }
  }

  function loadQuickPresetOnly(presetId) {
    const preset = applyLabPresetToForm(presetId);
    if (!preset) return;
    showStatusBanner(
      `[${preset.name}] 설정을 불러왔습니다 (기본 종목: ${(preset.default_symbols || []).join(', ')}). 필요 시 세부 값을 조정한 뒤 [전략 백테스트 실행]을 누르세요.`,
      'success'
    );
  }

  async function fetchLabPresetsFromServer() {
    try {
      const resp = await fetch('/api/custom_quant/presets');
      if (!resp.ok) return;
      const data = await resp.json();
      if (data && data.status === 'success' && Array.isArray(data.presets) && data.presets.length > 0) {
        state.labPresets = data.presets;
        renderLabPresetCards();
        syncPresetCustomBar();
      }
    } catch (_) {
      // 오프라인/초기 로드 실패 시 DEFAULT_LAB_PRESETS 유지
    }
  }

  function setupQuickStrategyPresets() {
    state.labPresets = DEFAULT_LAB_PRESETS.slice();
    renderLabPresetCards();
    fetchLabPresetsFromServer();

    const tabsWrap = dom.presetCategoryTabs || document.getElementById('cqPresetCategoryTabs');
    if (tabsWrap) {
      tabsWrap.addEventListener('click', (e) => {
        const btn = e.target.closest('.cq-preset-cat-tab');
        if (!btn) return;
        const cat = btn.dataset.presetCat || 'all';
        state.activePresetCategory = cat;
        tabsWrap.querySelectorAll('.cq-preset-cat-tab').forEach(t => {
          const on = (t.dataset.presetCat || 'all') === cat;
          t.classList.toggle('active', on);
          t.setAttribute('aria-selected', on ? 'true' : 'false');
        });
        renderLabPresetCards();
      });
    }

    const grid = dom.presetCardsGrid || document.getElementById('cqPresetCardsGrid');
    if (grid) {
      grid.addEventListener('click', (e) => {
        const actionBtn = e.target.closest('[data-preset-action]');
        if (!actionBtn) return;
        const action = actionBtn.dataset.presetAction;
        const pid = actionBtn.dataset.presetId;
        if (!pid) return;
        if (action === 'run') {
          runQuickPreset(pid);
        } else if (action === 'load') {
          loadQuickPresetOnly(pid);
        }
      });
    }

    const resetBtn = dom.presetResetBtn || document.getElementById('cqPresetResetBtn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        if (!state.activePresetId) return;
        const restored = applyLabPresetToForm(state.activePresetId);
        if (restored) {
          showStatusBanner(`[${restored.name}] 파라미터가 기본값으로 초기화되었습니다.`, 'success');
        }
      });
    }

    // Step 1~3 입력 변경 감지 -> 프리셋 수정됨(Custom) 배지 자동 표시
    const stepsContainer = document.querySelector('#paneCustomQuant .cq-steps-container');
    if (stepsContainer) {
      stepsContainer.addEventListener('input', () => checkPresetModification());
      stepsContainer.addEventListener('change', () => checkPresetModification());
      stepsContainer.addEventListener('click', (e) => {
        if (e.target.closest('.cq-pill-btn, .cq-btn-icon-del, #cqBtnAddFilter, .cq-factor-chip')) {
          setTimeout(() => checkPresetModification(), 0);
        }
      });
    }

    if (dom.highRiskJumpBtn && dom.overfitCard) {
      dom.highRiskJumpBtn.addEventListener('click', () => {
        dom.overfitCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
  }

  function exportScreeningTableToCSV() {
    const table = document.querySelector('#cqSubPaneTable .cq-table');
    if (!table) return;

    const bodyRows = Array.from(table.querySelectorAll('tbody tr'));
    if (bodyRows.length === 0 || (bodyRows.length === 1 && bodyRows[0].querySelector('td[colspan]'))) {
      alert('다운로드할 스크리닝 종목이 없습니다. 먼저 스크리닝이나 백테스트를 실행해 주세요.');
      return;
    }

    const rows = Array.from(table.querySelectorAll('tr'));
    const csvLines = rows.map(row => {
      const cells = Array.from(row.querySelectorAll('th, td'));
      // 마지막 '분석' 버튼 열 제외 및 숨겨진 열(display: none) 제외
      const exportCells = cells.slice(0, -1).filter(cell => cell.style.display !== 'none');
      return exportCells.map(cell => {
        const text = (cell.innerText || cell.textContent || '').replace(/\s+/g, ' ').trim();
        return `"${text.replace(/"/g, '""')}"`;
      }).join(',');
    });

    const csvContent = '\uFEFF' + csvLines.join('\r\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    const today = new Date().toISOString().slice(0, 10);
    link.href = url;
    link.download = `magic_formula_screening_${state.country || 'KR'}_${today}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  // ─────────────────────────────────────────────────────────────
  // 12. 초기화 실행
  // ─────────────────────────────────────────────────────────────
  function init() {
    initDomReferences();

    // 마법공식 탭의 종료일을 현재 최신 날짜로 자동 설정
    if (dom.endDate) {
      dom.endDate.value = new Date().toISOString().split('T')[0];
    }

    setupCountryAndMarket();
    setupCustomFilters();
    setupFactorSelection();
    setupDynamicWeight();
    setupExecutionCostControls();
    setupNlBuilder();
    setupPresetBar();
    setupTableEnhancements();
    setupAiChatSubTab();
    setupQuickStrategyPresets();

    const btnDiagnoseCq = document.getElementById('btnDiagnoseCustomQuant');
    if (btnDiagnoseCq) {
      btnDiagnoseCq.addEventListener('click', () => {
        if (window.QuantAiChat && typeof window.QuantAiChat.diagnose === 'function') {
          window.QuantAiChat.diagnose('customquant', {
            subTabsId: 'cqTableSubTabs',
            aiContainerId: 'cqAiChatContainer'
          });
        }
      });
    }

    const btnCsvScreening = document.getElementById('cqBtnCsvScreening');
    if (btnCsvScreening) {
      btnCsvScreening.addEventListener('click', exportScreeningTableToCSV);
    }

    if (dom.btnRunScreen) {
      dom.btnRunScreen.addEventListener('click', runScreening);
    }

    if (dom.btnRunBacktest) {
      dom.btnRunBacktest.addEventListener('click', runBacktest);
    }

    if (dom.statusBannerClose) {
      dom.statusBannerClose.addEventListener('click', hideStatusBanner);
    }

    // 다크/라이트 테마 전환 시 활성 Chart.js 인스턴스 색상 자동 동기화
    if (typeof MutationObserver !== 'undefined') {
      let lastLightState = isLightThemeMode();
      const syncChartOnThemeToggle = () => {
        const curLightState = isLightThemeMode();
        if (curLightState !== lastLightState) {
          lastLightState = curLightState;
          if (state.lastBacktestResult) {
            renderBacktestChart(state.lastBacktestResult);
          }
        }
      };
      const themeObserver = new MutationObserver(syncChartOnThemeToggle);
      if (document.body) {
        themeObserver.observe(document.body, { attributes: true, attributeFilter: ['class', 'data-theme'] });
      }
      if (document.documentElement) {
        themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['class', 'data-theme'] });
      }
    }

    // 전역 export (필요시 외부 호출 가능)
    window.customQuant = {
      runScreening,
      runBacktest,
      runQuickPreset,
      loadQuickPresetOnly,
      applyLabPresetToForm,
      resetFormToCleanDefaults,
      renderExecutionNoteBanner,
      runNlToStrategy,
      applyStrategyToUI,
      collectFullStrategyState,
      getExecutionCostOptions,
      getAdvancedValidationOptions,
      renderOverfittingAnalysis,
      renderBacktestChart,
      state
    };
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
