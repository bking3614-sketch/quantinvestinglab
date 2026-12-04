/**
 * ai_chat.js - 공통 AI 퀀트 애널리스트 채팅 컴포넌트 & 전역 API 설정 모달
 * - Gemini, OpenAI (ChatGPT), Anthropic (Claude) 지원
 * - localStorage ('quant_ai_settings_v1') 기반 전역 설정 공유
 * - 탭별 독립 대화 이력 유지 + 마크다운 렌더링 + 추천 질문 칩
 */
(function () {
  'use strict';

  const STORAGE_KEY = 'quant_ai_settings_v1';

  const PROVIDER_MODELS = {
    gemini: [
      { value: 'gemini-4-hydrogen', label: 'Gemini 4 Hydrogen (최신 기본 추천)' },
      { value: 'gemini-4-neon', label: 'Gemini 4 Neon (고성능 에이전트)' },
      { value: 'gemini-4-carbon', label: 'Gemini 4 Carbon (최상위 심층 추론)' },
      { value: 'gemini-4-argon', label: 'Gemini 4 Argon (고속 추론)' },
      { value: 'gemini-3.8-flash', label: 'Gemini 3.8 Flash (빠른 응답)' },
      { value: 'gemini-3.5-flash-lite', label: 'Gemini 3.5 Flash-Lite (초경량/무료 한도 여유)' },
      { value: 'custom', label: '직접 모델 ID 입력...' }
    ],
    openai: [
      { value: 'gpt-4o-mini', label: 'GPT-4o mini' },
      { value: 'gpt-4o', label: 'GPT-4o' },
      { value: 'custom', label: '직접 모델 ID 입력...' }
    ],
    anthropic: [
      { value: 'claude-3-5-sonnet-latest', label: 'Claude 3.5 Sonnet' },
      { value: 'claude-3-5-haiku-latest', label: 'Claude 3.5 Haiku' },
      { value: 'custom', label: '직접 모델 ID 입력...' }
    ]
  };

  const DEFAULT_SUGGESTIONS = [
    '현재 결과의 핵심 리스크와 MDD 방어법 분석',
    '수익률 대비 샤프지수를 높일 비중 조정 제안',
    '스크리닝 상위 종목 중 핵심 추천 3선'
  ];

  const histories = {};
  const mountedInstances = [];

  function loadSettings() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.provider && PROVIDER_MODELS[parsed.provider]) {
          return {
            provider: parsed.provider,
            model: parsed.model || PROVIDER_MODELS[parsed.provider][0].value,
            apiKey: parsed.apiKey || ''
          };
        }
      }
    } catch (e) {}
    return {
      provider: 'gemini',
      model: 'gemini-4-hydrogen',
      apiKey: ''
    };
  }

  function saveSettings(settings) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch (e) {}
    refreshAllModelBadges();
  }

  function getModelLabel(provider, modelValue) {
    const list = PROVIDER_MODELS[provider] || PROVIDER_MODELS.gemini;
    const found = list.find(m => m.value === modelValue);
    return found ? found.label : (modelValue || list[0].label);
  }

  function refreshAllModelBadges() {
    const s = loadSettings();
    const label = getModelLabel(s.provider, s.model);
    document.querySelectorAll('.ai-model-badge').forEach(el => {
      el.textContent = label;
    });
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function formatInlineMd(text) {
    return escapeHtml(text)
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  }

  function renderMarkdown(mdText) {
    const lines = String(mdText || '').split(/\r?\n/);
    let html = '';
    let inUl = false;
    let inOl = false;
    let tableRows = [];

    function flushLists() {
      if (inUl) { html += '</ul>'; inUl = false; }
      if (inOl) { html += '</ol>'; inOl = false; }
    }

    function flushTable() {
      if (tableRows.length === 0) return;
      const parsed = tableRows.map(r =>
        r.replace(/^\|/, '').replace(/\|$/, '').split('|').map(c => c.trim())
      );
      html += '<div class="ai-md-table-wrap"><table class="ai-md-table">';
      parsed.forEach((cells, idx) => {
        if (idx === 1 && cells.every(c => /^:?-{2,}:?$/.test(c))) return;
        const tag = idx === 0 ? 'th' : 'td';
        html += '<tr>' + cells.map(c => `<${tag}>${formatInlineMd(c)}</${tag}>`).join('') + '</tr>';
      });
      html += '</table></div>';
      tableRows = [];
    }

    lines.forEach(rawLine => {
      const line = rawLine.trimEnd();
      if (/^\s*\|.+\|\s*$/.test(line)) {
        flushLists();
        tableRows.push(line.trim());
        return;
      }
      flushTable();

      const ulMatch = line.match(/^\s*[-*•]\s+(.+)/);
      const olMatch = line.match(/^\s*\d+\.\s+(.+)/);
      if (ulMatch) {
        if (inOl) { html += '</ol>'; inOl = false; }
        if (!inUl) { html += '<ul>'; inUl = true; }
        html += `<li>${formatInlineMd(ulMatch[1])}</li>`;
      } else if (olMatch) {
        if (inUl) { html += '</ul>'; inUl = false; }
        if (!inOl) { html += '<ol>'; inOl = true; }
        html += `<li>${formatInlineMd(olMatch[1])}</li>`;
      } else {
        flushLists();
        if (line.trim() === '') {
          html += '<br>';
        } else {
          html += `<div>${formatInlineMd(line)}</div>`;
        }
      }
    });

    flushLists();
    flushTable();
    return `<div class="ai-md-body">${html}</div>`;
  }

  function getOrCreateCustomModelInput() {
    let customInp = document.getElementById('aiCustomModelInput');
    if (!customInp) {
      const modelSel = document.getElementById('aiModelSelect');
      if (modelSel && modelSel.parentNode) {
        customInp = document.createElement('input');
        customInp.type = 'text';
        customInp.id = 'aiCustomModelInput';
        customInp.className = 'ai-settings-input';
        customInp.placeholder = '예: gemini-4-hydrogen 또는 신규 모델 ID 입력';
        customInp.style.marginTop = '8px';
        customInp.style.display = 'none';
        modelSel.parentNode.appendChild(customInp);
      }
    }
    return customInp;
  }

  function toggleCustomModelInput() {
    const modelSel = document.getElementById('aiModelSelect');
    const customInp = getOrCreateCustomModelInput();
    if (!modelSel || !customInp) return;
    const isCustom = modelSel.value === 'custom';
    customInp.style.display = isCustom ? 'block' : 'none';
    if (isCustom && !customInp.value) {
      customInp.focus();
    }
  }

  // ── 전역 설정 모달 제어 ──
  function syncModalFields(providerOverride = null) {
    const s = loadSettings();
    const prov = providerOverride || s.provider;
    const modal = document.getElementById('aiSettingsModal');
    if (!modal) return;

    modal.querySelectorAll('.ai-provider-radio').forEach(lbl => {
      const inp = lbl.querySelector('input[name="aiProviderRadio"]');
      const checked = inp && inp.value === prov;
      if (inp) inp.checked = checked;
      lbl.classList.toggle('active', checked);
    });

    const modelSel = document.getElementById('aiModelSelect');
    const customInp = getOrCreateCustomModelInput();
    if (modelSel) {
      const options = PROVIDER_MODELS[prov] || PROVIDER_MODELS.gemini;
      modelSel.innerHTML = options.map(m => `<option value="${m.value}">${m.label}</option>`).join('');
      const presetValues = options.filter(m => m.value !== 'custom').map(m => m.value);

      if (!providerOverride && s.model) {
        if (presetValues.includes(s.model)) {
          modelSel.value = s.model;
          if (customInp) customInp.value = '';
        } else {
          modelSel.value = 'custom';
          if (customInp) customInp.value = s.model;
        }
      } else {
        modelSel.value = options[0].value;
        if (customInp) customInp.value = '';
      }
      toggleCustomModelInput();
    }

    const keyInp = document.getElementById('aiApiKeyInput');
    if (keyInp && !providerOverride) {
      keyInp.value = s.apiKey || '';
    }
  }

  const CG_PREFS_KEY = 'cg_hts_indicator_prefs_v1';
  const DEFAULT_CG_PREFS = {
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
      span2On: true, span2Color: '#f59e0b', spanB: 52,
      lagOn: true, lagColor: '#a855f7'
    }
  };

  function cloneDefaultCgPrefs() {
    return JSON.parse(JSON.stringify(DEFAULT_CG_PREFS));
  }

  function loadCgIndicatorPrefs() {
    let raw = null;
    try {
      const str = localStorage.getItem(CG_PREFS_KEY);
      if (str) raw = JSON.parse(str);
    } catch (e) {}

    if (!raw && window.sbUser && window.sbUser.user_metadata && window.sbUser.user_metadata.cg_hts_indicator_prefs) {
      raw = window.sbUser.user_metadata.cg_hts_indicator_prefs;
    }

    const base = cloneDefaultCgPrefs();
    if (!raw || typeof raw !== 'object') return base;

    return {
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

  function applyCgPrefsToInputs(prefs) {
    const p = prefs || loadCgIndicatorPrefs();
    const setChk = (id, val) => { const el = document.getElementById(id); if (el) el.checked = !!val; };
    const setVal = (id, val) => { const el = document.getElementById(id); if (el) el.value = val; };

    setChk('htsOnMa', p.enabled.ma);
    setChk('htsOnVol', p.enabled.vol);
    setChk('htsOnRsi', p.enabled.rsi);
    setChk('htsOnEnv', p.enabled.env);
    setChk('htsOnSt', p.enabled.st);
    setChk('htsOnIchi', p.enabled.ichimoku);

    [1, 2, 3, 4, 5].forEach((n, idx) => {
      const line = p.ma[idx] || DEFAULT_CG_PREFS.ma[idx];
      setChk(`htsMa${n}On`, line.on);
      setVal(`htsMa${n}Color`, line.color);
      setVal(`htsMa${n}Period`, line.period);
    });

    setVal('htsVolUpColor', p.vol.upColor);
    setVal('htsVolDownColor', p.vol.downColor);
    setChk('htsVolMaOn', p.vol.maOn);
    setVal('htsVolMaColor', p.vol.maColor);
    setVal('htsVolMaPeriod', p.vol.maPeriod);

    setVal('htsRsiColor', p.rsi.color);
    setVal('htsRsiPeriod', p.rsi.period);
    setVal('htsRsiObColor', p.rsi.obColor);
    setVal('htsRsiOb', p.rsi.overbought);
    setVal('htsRsiOsColor', p.rsi.osColor);
    setVal('htsRsiOs', p.rsi.oversold);

    const ev = p.envelope || DEFAULT_CG_PREFS.envelope;
    setVal('htsEnvPeriod', ev.period);
    setVal('htsEnvRatio', ev.percent ?? ev.ratio ?? 10);
    setChk('htsEnvShowUpper', ev.showUpper !== false);
    setVal('htsEnvUpperColor', ev.upperColor || '#ef4444');
    setVal('htsEnvUpperStyle', ev.upperStyle || 'solid');
    setVal('htsEnvUpperWidth', String(ev.upperWidth ?? 1.5));
    setChk('htsEnvShowMid', ev.showMiddle !== false);
    setVal('htsEnvMidColor', ev.middleColor || ev.midColor || '#f59e0b');
    setVal('htsEnvMidStyle', ev.middleStyle || 'solid');
    setVal('htsEnvMidWidth', String(ev.middleWidth ?? 1.5));
    setChk('htsEnvShowLower', ev.showLower !== false);
    setVal('htsEnvLowerColor', ev.lowerColor || '#3b82f6');
    setVal('htsEnvLowerStyle', ev.lowerStyle || 'solid');
    setVal('htsEnvLowerWidth', String(ev.lowerWidth ?? 1.5));

    setVal('htsStUpColor', p.st.upColor);
    setVal('htsStDownColor', p.st.downColor);
    setVal('htsStPeriod', p.st.period);
    setVal('htsStMult', p.st.multiplier);

    setChk('htsIchiConvOn', p.ichimoku.convOn);
    setVal('htsIchiConvColor', p.ichimoku.convColor);
    setVal('htsIchiConvPeriod', p.ichimoku.conversion);
    setChk('htsIchiBaseOn', p.ichimoku.baseOn);
    setVal('htsIchiBaseColor', p.ichimoku.baseColor);
    setVal('htsIchiBasePeriod', p.ichimoku.base);
    setChk('htsIchiSpan1On', p.ichimoku.span1On);
    setVal('htsIchiSpan1Color', p.ichimoku.span1Color);
    setChk('htsIchiSpan2On', p.ichimoku.span2On);
    setVal('htsIchiSpan2Color', p.ichimoku.span2Color);
    setVal('htsIchiSpanBPeriod', p.ichimoku.spanB);
    setChk('htsIchiLagOn', p.ichimoku.lagOn);
    setVal('htsIchiLagColor', p.ichimoku.lagColor);
  }

  function collectCgPrefsFromInputs() {
    const getChk = (id, def) => { const el = document.getElementById(id); return el ? !!el.checked : def; };
    const getStr = (id, def) => { const el = document.getElementById(id); return (el && el.value) ? el.value : def; };
    const getNum = (id, def) => { const el = document.getElementById(id); const v = el ? parseFloat(el.value) : NaN; return Number.isFinite(v) && v > 0 ? v : def; };

    return {
      enabled: {
        ma: getChk('htsOnMa', true),
        vol: getChk('htsOnVol', true),
        rsi: getChk('htsOnRsi', true),
        env: getChk('htsOnEnv', false),
        st: getChk('htsOnSt', false),
        ichimoku: getChk('htsOnIchi', false)
      },
      ma: [1, 2, 3, 4, 5].map((n, idx) => {
        const d = DEFAULT_CG_PREFS.ma[idx];
        return {
          on: getChk(`htsMa${n}On`, d.on),
          color: getStr(`htsMa${n}Color`, d.color),
          period: Math.round(getNum(`htsMa${n}Period`, d.period))
        };
      }),
      vol: {
        upColor: getStr('htsVolUpColor', '#ef4444'),
        downColor: getStr('htsVolDownColor', '#3b82f6'),
        maOn: getChk('htsVolMaOn', true),
        maColor: getStr('htsVolMaColor', '#f59e0b'),
        maPeriod: Math.round(getNum('htsVolMaPeriod', 20))
      },
      rsi: {
        color: getStr('htsRsiColor', '#a855f7'),
        period: Math.round(getNum('htsRsiPeriod', 14)),
        obColor: getStr('htsRsiObColor', '#ef4444'),
        overbought: Math.round(getNum('htsRsiOb', 70)),
        osColor: getStr('htsRsiOsColor', '#3b82f6'),
        oversold: Math.round(getNum('htsRsiOs', 30))
      },
      envelope: {
        period: Math.round(getNum('htsEnvPeriod', 20)),
        percent: getNum('htsEnvRatio', 10),
        showUpper: getChk('htsEnvShowUpper', true),
        upperColor: getStr('htsEnvUpperColor', '#ef4444'),
        upperStyle: getStr('htsEnvUpperStyle', 'solid'),
        upperWidth: getNum('htsEnvUpperWidth', 1.5),
        showMiddle: getChk('htsEnvShowMid', true),
        middleColor: getStr('htsEnvMidColor', '#f59e0b'),
        middleStyle: getStr('htsEnvMidStyle', 'solid'),
        middleWidth: getNum('htsEnvMidWidth', 1.5),
        showLower: getChk('htsEnvShowLower', true),
        lowerColor: getStr('htsEnvLowerColor', '#3b82f6'),
        lowerStyle: getStr('htsEnvLowerStyle', 'solid'),
        lowerWidth: getNum('htsEnvLowerWidth', 1.5)
      },
      st: {
        upColor: getStr('htsStUpColor', '#10b981'),
        downColor: getStr('htsStDownColor', '#ef4444'),
        period: Math.round(getNum('htsStPeriod', 10)),
        multiplier: getNum('htsStMult', 3.0)
      },
      ichimoku: {
        convOn: getChk('htsIchiConvOn', true),
        convColor: getStr('htsIchiConvColor', '#ef4444'),
        conversion: Math.round(getNum('htsIchiConvPeriod', 9)),
        baseOn: getChk('htsIchiBaseOn', true),
        baseColor: getStr('htsIchiBaseColor', '#3b82f6'),
        base: Math.round(getNum('htsIchiBasePeriod', 26)),
        span1On: getChk('htsIchiSpan1On', true),
        span1Color: getStr('htsIchiSpan1Color', '#10b981'),
        span2On: getChk('htsIchiSpan2On', true),
        span2Color: getStr('htsIchiSpan2Color', '#f59e0b'),
        spanB: Math.round(getNum('htsIchiSpanBPeriod', 52)),
        lagOn: getChk('htsIchiLagOn', true),
        lagColor: getStr('htsIchiLagColor', '#a855f7')
      }
    };
  }

  const DART_KEYS = ['cg_opendart_api_key', 'opendart_api_key', 'mq_opendart_api_key'];

  function getOpenDartKey() {
    for (const k of DART_KEYS) {
      try {
        const v = (localStorage.getItem(k) || '').trim();
        if (v) return v;
      } catch (e) {}
    }
    if (window.sbUser && window.sbUser.user_metadata && window.sbUser.user_metadata.opendart_api_key) {
      return String(window.sbUser.user_metadata.opendart_api_key).trim();
    }
    return '';
  }

  function syncGlobalDartModalUI(keyVal) {
    const k = keyVal !== undefined ? String(keyVal).trim() : getOpenDartKey();
    const inp = document.getElementById('globalDartApiKeyInput');
    const badge = document.getElementById('globalDartStatusBadge');
    if (inp) inp.value = k;
    if (badge) {
      if (k) {
        badge.textContent = '연동됨 (키 등록 완료)';
        badge.className = 'dart-status-badge connected';
      } else {
        badge.textContent = '미설정 - 기본 요약 데이터 사용';
        badge.className = 'dart-status-badge disconnected';
      }
    }
  }

  function setOpenDartKey(rawKey, syncRemote = true) {
    const key = String(rawKey || '').trim();
    DART_KEYS.forEach(k => {
      try {
        if (key) localStorage.setItem(k, key);
        else localStorage.removeItem(k);
      } catch (e) {}
    });
    syncGlobalDartModalUI(key);
    window.dispatchEvent(new CustomEvent('opendart-key-updated', { detail: { apiKey: key } }));
    if (syncRemote && window.sbClient && window.sbUser && window.sbClient.auth && typeof window.sbClient.auth.updateUser === 'function') {
      window.sbClient.auth.updateUser({ data: { opendart_api_key: key || null } }).catch(() => {});
    }
  }

  function openSettingsModal() {
    const modal = document.getElementById('aiSettingsModal');
    if (!modal) return;
    syncModalFields();
    applyCgPrefsToInputs(loadCgIndicatorPrefs());
    syncGlobalDartModalUI();
    const nickInp = document.getElementById('userNicknameInput');
    if (nickInp) {
      let savedNick = '';
      try { savedNick = localStorage.getItem('mq_user_nickname') || ''; } catch (e) {}
      if (!savedNick && window.sbUser) {
        const meta = window.sbUser.user_metadata || {};
        savedNick = meta.full_name || meta.name || (window.sbUser.email || '').split('@')[0] || '';
      }
      nickInp.value = savedNick;
    }
    modal.classList.add('show');
    modal.style.display = 'flex';
  }

  function closeSettingsModal() {
    const modal = document.getElementById('aiSettingsModal');
    if (!modal) return;
    modal.classList.remove('show');
    modal.style.display = 'none';
  }

  function bindGlobalSettingsModal() {
    const modal = document.getElementById('aiSettingsModal');
    if (!modal) return;

    const closeBtn = document.getElementById('aiBtnCloseSettings');
    const saveBtn = document.getElementById('aiSaveSettingsBtn');
    const eyeBtn = document.getElementById('aiToggleKeyVisBtn');
    const keyInp = document.getElementById('aiApiKeyInput');

    if (closeBtn) closeBtn.addEventListener('click', closeSettingsModal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeSettingsModal();
    });

    modal.querySelectorAll('.ai-provider-radio').forEach(lbl => {
      lbl.addEventListener('click', () => {
        const inp = lbl.querySelector('input[name="aiProviderRadio"]');
        if (inp) syncModalFields(inp.value);
      });
    });

    if (eyeBtn && keyInp) {
      eyeBtn.addEventListener('click', () => {
        const isPwd = keyInp.type === 'password';
        keyInp.type = isPwd ? 'text' : 'password';
        eyeBtn.innerHTML = isPwd ? '<i class="fa-regular fa-eye-slash"></i>' : '<i class="fa-regular fa-eye"></i>';
      });
    }

    const modelSel = document.getElementById('aiModelSelect');
    if (modelSel) {
      modelSel.addEventListener('change', toggleCustomModelInput);
    }

    if (saveBtn) {
      saveBtn.addEventListener('click', () => {
        const checkedRadio = modal.querySelector('input[name="aiProviderRadio"]:checked');
        const provider = checkedRadio ? checkedRadio.value : 'gemini';
        const customInp = getOrCreateCustomModelInput();
        let model = modelSel ? modelSel.value : PROVIDER_MODELS[provider][0].value;
        if (model === 'custom') {
          const customVal = customInp ? customInp.value.trim() : '';
          model = customVal || PROVIDER_MODELS[provider][0].value;
        }
        const apiKey = keyInp ? keyInp.value.trim() : '';
        const nickInp = document.getElementById('userNicknameInput');
        if (nickInp) {
          try {
            const nickVal = nickInp.value.trim();
            if (nickVal) localStorage.setItem('mq_user_nickname', nickVal);
            else localStorage.removeItem('mq_user_nickname');
          } catch (e) {}
          if (window.sbAuth && typeof window.sbAuth.refreshProfileUI === 'function') {
            window.sbAuth.refreshProfileUI();
          }
        }
        saveSettings({ provider, model, apiKey });
        closeSettingsModal();
      });
    }

    // 환경설정 모달 탭 전환 (AI API 설정 <-> 차트게임 지표 설정)
    const tabBtns = modal.querySelectorAll('.settings-tab-btn');
    const paneAi = document.getElementById('settingsPaneAi');
    const paneDart = document.getElementById('settingsPaneDart');
    const paneCg = document.getElementById('settingsPaneCg');
    const paneLang = document.getElementById('settingsPaneLang');
    tabBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-settings-tab') || 'ai';
        tabBtns.forEach(b => {
          const active = b === btn;
          b.classList.toggle('active', active);
          b.setAttribute('aria-selected', String(active));
        });
        if (paneAi) paneAi.style.display = target === 'ai' ? 'block' : 'none';
        if (paneDart) paneDart.style.display = target === 'dart' ? 'block' : 'none';
        if (paneCg) paneCg.style.display = target === 'cg' ? 'block' : 'none';
        if (paneLang) paneLang.style.display = target === 'lang' ? 'block' : 'none';
      });
    });

    function showI18nToast(msg) {
      let toast = document.getElementById('i18nLangToast');
      if (!toast) {
        toast = document.createElement('div');
        toast.id = 'i18nLangToast';
        toast.className = 'i18n-toast';
        document.body.appendChild(toast);
      }
      toast.textContent = msg;
      toast.classList.add('show');
      clearTimeout(toast._timer);
      toast._timer = setTimeout(() => toast.classList.remove('show'), 3000);
    }

    function syncLangCardsUI(langCode) {
      const cards = document.querySelectorAll('#langRadioGrid .lang-radio-card');
      cards.forEach(card => {
        const val = card.getAttribute('data-lang-opt');
        const radio = card.querySelector('input[type="radio"]');
        const isSel = val === langCode;
        card.classList.toggle('active', isSel);
        if (radio) radio.checked = isSel;
      });
    }

    if (window.QuantI18n) {
      syncLangCardsUI(window.QuantI18n.getLang());
    }

    document.querySelectorAll('#langRadioGrid .lang-radio-card').forEach(card => {
      card.addEventListener('click', () => {
        const chosen = card.getAttribute('data-lang-opt') || 'ko';
        syncLangCardsUI(chosen);
        if (window.QuantI18n) {
          window.QuantI18n.setLang(chosen);
        }
      });
    });

    const langApplyBtn = document.getElementById('langSettingsApplyBtn');
    if (langApplyBtn) {
      langApplyBtn.addEventListener('click', () => {
        const checked = document.querySelector('input[name="appLangRadio"]:checked');
        const chosen = checked ? checked.value : 'ko';
        if (window.QuantI18n) {
          window.QuantI18n.setLang(chosen);
          showI18nToast(window.QuantI18n.t('settings.lang.toast'));
        }
      });
    }

    const dartEyeBtn = document.getElementById('globalDartToggleVisBtn');
    const dartInp = document.getElementById('globalDartApiKeyInput');
    const dartSaveBtn = document.getElementById('globalDartSaveBtn');
    const dartDelBtn = document.getElementById('globalDartDeleteBtn');

    if (dartEyeBtn && dartInp) {
      dartEyeBtn.addEventListener('click', () => {
        const isPwd = dartInp.type === 'password';
        dartInp.type = isPwd ? 'text' : 'password';
        dartEyeBtn.innerHTML = isPwd ? '<i class="fa-regular fa-eye-slash"></i>' : '<i class="fa-regular fa-eye"></i>';
      });
    }

    if (dartSaveBtn && dartInp) {
      dartSaveBtn.addEventListener('click', () => {
        const val = dartInp.value.trim();
        if (!val) {
          alert('OpenDART API 인증키를 입력해 주세요.');
          return;
        }
        setOpenDartKey(val, true);
        alert('OpenDART API 키가 저장되어 전체 서비스에 즉시 연동됩니다.');
      });
    }

    if (dartDelBtn) {
      dartDelBtn.addEventListener('click', () => {
        if (confirm('등록된 OpenDART API 인증키를 삭제하시겠습니까?')) {
          setOpenDartKey('', true);
          alert('OpenDART API 키가 삭제되었습니다.');
        }
      });
    }

    window.addEventListener('sb-auth-changed', () => {
      const k = getOpenDartKey();
      if (k) {
        DART_KEYS.forEach(dk => { try { localStorage.setItem(dk, k); } catch (e) {} });
      }
      syncGlobalDartModalUI(k);
    });

    window.addEventListener('opendart-key-updated', (e) => {
      syncGlobalDartModalUI(e && e.detail ? e.detail.apiKey : undefined);
    });

    const cgResetBtn = document.getElementById('cgPrefResetBtn');
    if (cgResetBtn) {
      cgResetBtn.addEventListener('click', () => {
        applyCgPrefsToInputs(cloneDefaultCgPrefs());
      });
    }

    const htsSubTabs = modal.querySelectorAll('.hts-subtab-btn');
    htsSubTabs.forEach(sbtn => {
      sbtn.addEventListener('click', () => {
        const target = sbtn.getAttribute('data-hts-tab');
        htsSubTabs.forEach(b => b.classList.toggle('active', b === sbtn));
        modal.querySelectorAll('.hts-subpane').forEach(p => {
          p.style.display = p.id === `htsPane_${target}` ? 'flex' : 'none';
        });
      });
    });

    const cgSaveBtn = document.getElementById('cgPrefSaveBtn');
    if (cgSaveBtn) {
      cgSaveBtn.addEventListener('click', () => {
        const prefs = collectCgPrefsFromInputs();
        try {
          localStorage.setItem(CG_PREFS_KEY, JSON.stringify(prefs));
        } catch (e) {}
        window.dispatchEvent(new CustomEvent('cg-indicator-prefs-updated', { detail: prefs }));
        if (window.sbClient && window.sbUser && window.sbClient.auth && typeof window.sbClient.auth.updateUser === 'function') {
          window.sbClient.auth.updateUser({ data: { cg_hts_indicator_prefs: prefs } }).catch(() => {});
        }
        closeSettingsModal();
      });
    }
  }

  // ── 탭별 채팅 UI 마운트 ──
  function mount(containerOrId, options = {}) {
    const container = typeof containerOrId === 'string'
      ? document.getElementById(containerOrId)
      : containerOrId;
    if (!container) return null;

    const tabKey = options.tabKey || 'default';
    const tabName = options.tabName || '퀀트 대시보드';
    const suggestions = Array.isArray(options.suggestions) && options.suggestions.length > 0
      ? options.suggestions.slice(0, 3)
      : DEFAULT_SUGGESTIONS;
    const getContextSummary = typeof options.getContextSummary === 'function'
      ? options.getContextSummary
      : () => '';

    if (!histories[tabKey]) histories[tabKey] = [];

    const s = loadSettings();
    const badgeLabel = getModelLabel(s.provider, s.model);

    container.innerHTML = `
      <div class="ai-chat-card" data-ai-tab="${tabKey}">
        <div class="ai-chat-header">
          <div class="ai-chat-title-wrap">
            <span class="ai-chat-title-icon"><i class="fa-solid fa-sparkles"></i></span>
            <h3 class="ai-chat-title">AI 퀀트 애널리스트 (${escapeHtml(tabName)})</h3>
          </div>
          <div class="ai-chat-header-actions">
            <span class="ai-model-badge">${escapeHtml(badgeLabel)}</span>
            <button type="button" class="ai-header-btn ai-btn-reset" title="대화 초기화">
              <i class="fa-solid fa-rotate-left"></i> 초기화
            </button>
            <button type="button" class="ai-header-btn ai-btn-settings" title="AI API 설정">
              <i class="fa-solid fa-gear"></i> 설정
            </button>
          </div>
        </div>
        <div class="ai-chat-messages"></div>
        <div class="ai-chat-input-bar">
          <textarea class="ai-chat-textarea" rows="1" placeholder="현재 전략 수치에 대해 질문하세요... (Enter 전송, Shift+Enter 줄바꿈)"></textarea>
          <button type="button" class="ai-chat-send-btn">
            <i class="fa-solid fa-paper-plane"></i> 전송
          </button>
        </div>
      </div>
    `;

    const msgBox = container.querySelector('.ai-chat-messages');
    const textarea = container.querySelector('.ai-chat-textarea');
    const sendBtn = container.querySelector('.ai-chat-send-btn');
    const resetBtn = container.querySelector('.ai-btn-reset');
    const settingsBtn = container.querySelector('.ai-btn-settings');

    let isSending = false;

    function renderMessages() {
      const msgs = histories[tabKey] || [];
      if (msgs.length === 0) {
        msgBox.innerHTML = `
          <div class="ai-empty-state">
            <p class="ai-empty-desc">
              현재 <strong>${escapeHtml(tabName)}</strong> 탭의 실제 백테스트·스크리닝 결과를 기반으로 질문할 수 있습니다.
            </p>
            <div class="ai-suggestions">
              ${suggestions.map(q => `<button type="button" class="ai-suggestion-chip">${escapeHtml(q)}</button>`).join('')}
            </div>
          </div>
        `;
        msgBox.querySelectorAll('.ai-suggestion-chip').forEach(chip => {
          chip.addEventListener('click', () => sendMessage(chip.textContent));
        });
        return;
      }

      msgBox.innerHTML = '';
      msgs.forEach(m => {
        const row = document.createElement('div');
        row.className = `ai-msg-row ${m.role}`;
        const bubble = document.createElement('div');
        bubble.className = `ai-bubble ${m.role}${m.isError ? ' error' : ''}`;

        if (m.role === 'user') {
          bubble.innerHTML = escapeHtml(m.content).replace(/\n/g, '<br>');
        } else {
          bubble.innerHTML = renderMarkdown(m.content) + `
            <div class="ai-bubble-actions">
              <button type="button" class="ai-copy-btn"><i class="fa-regular fa-copy"></i> 답변 복사</button>
            </div>
          `;
          const copyBtn = bubble.querySelector('.ai-copy-btn');
          if (copyBtn) {
            copyBtn.addEventListener('click', async () => {
              try {
                await navigator.clipboard.writeText(m.content);
                copyBtn.innerHTML = '<i class="fa-solid fa-check"></i> 복사됨';
                setTimeout(() => {
                  copyBtn.innerHTML = '<i class="fa-regular fa-copy"></i> 답변 복사';
                }, 1500);
              } catch (e) {}
            });
          }
        }
        row.appendChild(bubble);
        msgBox.appendChild(row);
      });

      msgBox.scrollTop = msgBox.scrollHeight;
    }

    async function sendMessage(rawText) {
      const text = String(rawText !== undefined ? rawText : textarea.value).trim();
      if (!text || isSending) return;

      const cfg = loadSettings();
      histories[tabKey].push({ role: 'user', content: text });
      if (rawText === undefined) {
        textarea.value = '';
        textarea.style.height = 'auto';
      }
      renderMessages();

      isSending = true;
      sendBtn.disabled = true;

      const loadingRow = document.createElement('div');
      loadingRow.className = 'ai-msg-row assistant';
      loadingRow.innerHTML = '<div class="ai-bubble assistant"><i class="fa-solid fa-spinner fa-spin"></i> AI 애널리스트가 분석 중입니다...</div>';
      msgBox.appendChild(loadingRow);
      msgBox.scrollTop = msgBox.scrollHeight;

      try {
        const appLang = window.QuantI18n ? window.QuantI18n.getLang() : 'ko';
        const langInstruction =
          appLang === 'en'
            ? '[RESPONSE LANGUAGE: ENGLISH] Please respond exclusively in clear, natural English.'
            : appLang === 'ja'
              ? '[RESPONSE LANGUAGE: JAPANESE] 必ず自然で分かりやすい日本語のみで回答してください。'
              : '';
        const rawContext = String(getContextSummary() || '').trim();
        const contextSummary = langInstruction
          ? (rawContext ? `${langInstruction}\n${rawContext}` : langInstruction)
          : rawContext;
        const resp = await fetch('/api/ai_analyst_chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            provider: cfg.provider,
            model: cfg.model,
            api_key: cfg.apiKey,
            tab_name: tabName,
            lang: appLang,
            context_summary: contextSummary,
            messages: histories[tabKey].filter(m => !m.isError).map(m => ({ role: m.role, content: m.content }))
          })
        });
        const res = await resp.json();
        if (!resp.ok || !res.ok) {
          histories[tabKey].push({
            role: 'assistant',
            content: res.error || `요청 실패 (${resp.status})`,
            isError: true
          });
        } else {
          histories[tabKey].push({ role: 'assistant', content: res.reply || '' });
        }
      } catch (err) {
        histories[tabKey].push({
          role: 'assistant',
          content: `네트워크 오류: ${err.message}`,
          isError: true
        });
      } finally {
        isSending = false;
        sendBtn.disabled = false;
        renderMessages();
      }
    }

    sendBtn.addEventListener('click', () => sendMessage());
    textarea.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        sendMessage();
      }
    });
    textarea.addEventListener('input', () => {
      textarea.style.height = 'auto';
      textarea.style.height = `${Math.min(110, textarea.scrollHeight)}px`;
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        histories[tabKey] = [];
        renderMessages();
      });
    }
    if (settingsBtn) {
      settingsBtn.addEventListener('click', openSettingsModal);
    }

    renderMessages();
    const inst = { tabKey, renderMessages, sendMessage };
    mountedInstances.push(inst);
    return inst;
  }

  const DEFAULT_DIAGNOSE_PROMPT =
    '방금 실행한 포트폴리오/스크리닝 결과의 핵심 강점과 가장 주의해야 할 리스크, 그리고 수익률 대비 MDD를 개선할 구체적인 전략을 분석해 줘.';

  function diagnose(tabKey, opts = {}) {
    const { subTabsId, aiContainerId, prompt } = opts;

    if (subTabsId) {
      const tabsEl = document.getElementById(subTabsId);
      if (tabsEl) {
        const aiTabBtn = tabsEl.querySelector('.ai-subtab-btn[data-subtab="ai"]');
        if (aiTabBtn) aiTabBtn.click();
      }
    }

    const targetEl = (aiContainerId && document.getElementById(aiContainerId))
      || document.querySelector(`.ai-chat-card[data-ai-tab="${tabKey}"]`);
    if (targetEl) {
      requestAnimationFrame(() => {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }

    const cfg = loadSettings();
    if (!cfg.apiKey || !String(cfg.apiKey).trim()) {
      openSettingsModal();
      const hintEl = document.getElementById('aiDiagnoseModalHint');
      if (hintEl) {
        hintEl.style.display = 'block';
      } else {
        const modalBody = document.querySelector('#aiSettingsModal .ai-modal-body');
        if (modalBody) {
          const notice = document.createElement('div');
          notice.id = 'aiDiagnoseModalHint';
          notice.className = 'ai-diagnose-modal-hint';
          notice.textContent = 'AI 진단을 시작하려면 먼저 사용할 AI 제공자의 API 키를 입력하고 저장해 주세요.';
          modalBody.insertBefore(notice, modalBody.firstChild);
        }
      }
      return false;
    }

    const hintEl = document.getElementById('aiDiagnoseModalHint');
    if (hintEl) hintEl.style.display = 'none';

    const inst = mountedInstances.find(i => i.tabKey === tabKey);
    if (inst && typeof inst.sendMessage === 'function') {
      inst.sendMessage(prompt || DEFAULT_DIAGNOSE_PROMPT);
      return true;
    }
    return false;
  }

  window.QuantAiChat = {
    mount,
    diagnose,
    openSettingsModal,
    closeSettingsModal,
    getSettings: loadSettings,
    getOpenDartKey,
    setOpenDartKey
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      bindGlobalSettingsModal();
      refreshAllModelBadges();
    });
  } else {
    bindGlobalSettingsModal();
    refreshAllModelBadges();
  }
})();
