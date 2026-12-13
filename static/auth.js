/**
 * auth.js - 통합 인증 세션 관리 모듈 (로컬 이메일/비밀번호 + Supabase Google OAuth 폴백)
 * - window.sbClient : Supabase 클라이언트 인스턴스 (Google OAuth용)
 * - window.sbUser   : 현재 로그인된 유저 객체 (비로그인 시 null)
 * - CustomEvent 'sb-auth-changed' ({ detail: { user } }) 발행
 */
(function () {
  'use strict';

  const SUPABASE_URL = "https://uajiubjthfwgvndvxhxq.supabase.co";
  const SUPABASE_ANON_KEY = "sb_publishable_pCNdOspjwWg94vT3GFEusQ_mBrB9Vob";

  window.sbClient = window.sbClient || null;
  window.sbUser = window.sbUser || null;
  let lastInitError = null;
  let currentAuthProvider = null; // 'local' | 'supabase' | null

  function isGuestMode() {
    try {
      return sessionStorage.getItem('mq_guest_mode') === '1';
    } catch (e) {
      return false;
    }
  }

  function updateGuestBanners(user) {
    const showGuest = !user;
    ['cgGuestBanner', 'simGuestBanner'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.style.display = showGuest ? 'flex' : 'none';
    });
  }

  function updateAuthGateUI(user) {
    const gate = document.getElementById('appIntroGate');
    const appContainer = document.querySelector('.app-container');
    const introStatusEl = document.getElementById('introAuthStatusMsg');

    if (user) {
      try { sessionStorage.removeItem('mq_guest_mode'); } catch (e) {}
      if (gate) gate.style.display = 'none';
      if (appContainer) appContainer.style.display = '';
      closeLoginModal();

      // 최초 로그인 시 전역 환경설정(#aiSettingsModal) 1회 자동 오픈
      if (user.id) {
        const onboardKey = 'mq_onboarded_' + user.id;
        try {
          if (!localStorage.getItem(onboardKey)) {
            localStorage.setItem(onboardKey, '1');
            setTimeout(() => {
              if (window.QuantAiChat && typeof window.QuantAiChat.openSettingsModal === 'function') {
                window.QuantAiChat.openSettingsModal();
              } else {
                const modal = document.getElementById('aiSettingsModal');
                if (modal) modal.style.display = 'flex';
              }
            }, 300);
          }
        } catch (e) {}
      }
    } else if (isGuestMode()) {
      if (gate) gate.style.display = 'none';
      if (appContainer) appContainer.style.display = '';
      closeLoginModal();
    } else {
      if (gate) gate.style.display = 'flex';
      if (appContainer) appContainer.style.display = 'none';
      if (introStatusEl && lastInitError) {
        introStatusEl.textContent = `연결 오류: ${lastInitError}`;
      }
    }
  }

  function getDisplayNickname(user) {
    if (!user) return '트레이더';
    try {
      const saved = (localStorage.getItem('mq_user_nickname') || '').trim();
      if (saved) return saved;
    } catch (e) {}
    if (user.nickname) return String(user.nickname).trim();
    const meta = user.user_metadata || {};
    if (meta.full_name) return String(meta.full_name).trim();
    if (meta.name) return String(meta.name).trim();
    if (user.email) return String(user.email).split('@')[0];
    return '트레이더';
  }

  function applyAvatarPair(imgEl, fallbackEl, avatarUrl, initialChar) {
    if (!imgEl || !fallbackEl) return;
    if (avatarUrl) {
      imgEl.onload = () => {
        imgEl.style.display = 'block';
        fallbackEl.style.display = 'none';
      };
      imgEl.onerror = () => {
        imgEl.style.display = 'none';
        fallbackEl.style.display = 'inline-flex';
        fallbackEl.textContent = initialChar;
      };
      imgEl.src = avatarUrl;
    } else {
      imgEl.style.display = 'none';
      fallbackEl.style.display = 'inline-flex';
      fallbackEl.textContent = initialChar;
    }
  }

  function updateUserProfileUI(user) {
    const nameEl = document.getElementById('dropdownProfileName');
    const emailEl = document.getElementById('dropdownProfileEmail');
    const navImg = document.getElementById('userProfileAvatarImg');
    const navFb = document.getElementById('userProfileFallback');
    const ddImg = document.getElementById('dropdownProfileAvatarImg');
    const ddFb = document.getElementById('dropdownProfileFallback');
    const profileWrap = document.getElementById('userProfileWrap');
    const guestLoginBtn = document.getElementById('navGuestLoginBtn');

    if (!user) {
      if (profileWrap) profileWrap.style.display = 'none';
      if (guestLoginBtn) guestLoginBtn.style.display = 'inline-flex';
      if (nameEl) nameEl.textContent = '트레이더';
      if (emailEl) emailEl.textContent = '-';
      if (navImg) navImg.style.display = 'none';
      if (ddImg) ddImg.style.display = 'none';
      if (navFb) {
        navFb.style.display = 'inline-flex';
        navFb.innerHTML = '<i class="fa-solid fa-user"></i>';
      }
      if (ddFb) {
        ddFb.style.display = 'inline-flex';
        ddFb.innerHTML = '<i class="fa-solid fa-user"></i>';
      }
      return;
    }

    const displayName = getDisplayNickname(user);
    const email = user.email || '';
    const meta = user.user_metadata || {};
    const avatarUrl = meta.avatar_url || meta.picture || '';
    const initialChar = (displayName || email || 'U').trim().charAt(0).toUpperCase();

    if (profileWrap) profileWrap.style.display = '';
    if (guestLoginBtn) guestLoginBtn.style.display = 'none';
    if (nameEl) nameEl.textContent = displayName;
    if (emailEl) emailEl.textContent = email || user.id || '-';
    applyAvatarPair(navImg, navFb, avatarUrl, initialChar);
    applyAvatarPair(ddImg, ddFb, avatarUrl, initialChar);
  }

  function closeProfileDropdown() {
    const dd = document.getElementById('userProfileDropdown');
    const btn = document.getElementById('userProfileMenuBtn');
    if (dd) dd.style.display = 'none';
    if (btn) btn.setAttribute('aria-expanded', 'false');
  }

  function dispatchAuthChanged(user) {
    window.sbUser = user || null;
    if (!user) {
      currentAuthProvider = null;
    }
    updateAuthModalUI();
    updateUserProfileUI(window.sbUser);
    updateAuthGateUI(window.sbUser);
    updateGuestBanners(window.sbUser);
    window.dispatchEvent(new CustomEvent('sb-auth-changed', {
      detail: { user: window.sbUser }
    }));
  }

  async function fetchLocalSession() {
    try {
      const res = await fetch('/api/auth/me', {
        method: 'GET',
        credentials: 'same-origin',
        headers: { 'Accept': 'application/json' }
      });
      if (!res.ok) return null;
      const data = await res.json();
      if (data && data.ok && data.user) {
        return data.user;
      }
      return null;
    } catch (err) {
      return null;
    }
  }

  async function loginWithEmail(email, password) {
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        credentials: 'same-origin',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data && data.ok && data.user) {
        currentAuthProvider = 'local';
        lastInitError = null;
        dispatchAuthChanged(data.user);
        return { ok: true, user: data.user };
      }
      return {
        ok: false,
        error: (data && data.error) || '이메일 또는 비밀번호를 확인해주세요.',
        code: (data && data.code) || 'LOGIN_FAILED'
      };
    } catch (err) {
      return {
        ok: false,
        error: '서버와 통신할 수 없습니다. 잠시 후 다시 시도해주세요.',
        code: 'NETWORK_ERROR'
      };
    }
  }

  async function registerWithEmail(email, password, nickname) {
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        credentials: 'same-origin',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({ email, password, nickname })
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data && data.ok && data.user) {
        currentAuthProvider = 'local';
        lastInitError = null;
        dispatchAuthChanged(data.user);
        return { ok: true, user: data.user };
      }
      return {
        ok: false,
        error: (data && data.error) || '회원가입에 실패했습니다.',
        code: (data && data.code) || 'REGISTER_FAILED'
      };
    } catch (err) {
      return {
        ok: false,
        error: '서버와 통신할 수 없습니다. 잠시 후 다시 시도해주세요.',
        code: 'NETWORK_ERROR'
      };
    }
  }

  async function refreshLocalSession() {
    const localUser = await fetchLocalSession();
    if (localUser) {
      currentAuthProvider = 'local';
      lastInitError = null;
      dispatchAuthChanged(localUser);
      return localUser;
    }
    if (currentAuthProvider === 'local') {
      currentAuthProvider = null;
      dispatchAuthChanged(null);
    }
    return null;
  }

  function ensureSupabaseClient() {
    if (window.sbClient) return window.sbClient;
    if (!window.supabase || typeof window.supabase.createClient !== 'function') {
      return null;
    }
    try {
      window.sbClient = window.supabase.createClient(SUPABASE_URL.trim(), SUPABASE_ANON_KEY.trim());
      return window.sbClient;
    } catch (err) {
      lastInitError = err && err.message ? err.message : String(err);
      window.sbClient = null;
      return null;
    }
  }

  async function initSupabaseAuth() {
    lastInitError = null;

    // 기존 localStorage에 남아있을 수 있는 잘못된 설정 무시 및 정리
    try {
      localStorage.removeItem('sb_project_config_v1');
    } catch (e) {}

    // 1. 로컬 세션(/api/auth/me) 우선 확인
    const localUser = await fetchLocalSession();
    if (localUser) {
      currentAuthProvider = 'local';
      dispatchAuthChanged(localUser);
      // Google OAuth 클라이언트도 백그라운드에서 준비만 해둠 (세션 덮어쓰기 방지)
      const client = ensureSupabaseClient();
      if (client) {
        client.auth.onAuthStateChange((event, session) => {
          if (event === 'SIGNED_IN' && session && session.user && currentAuthProvider !== 'local') {
            currentAuthProvider = 'supabase';
            dispatchAuthChanged(session.user);
          }
        });
      }
      return true;
    }

    // 2. 로컬 세션이 없으면 Supabase 세션 폴백 확인
    const client = ensureSupabaseClient();
    if (!client) {
      window.sbClient = null;
      dispatchAuthChanged(null);
      return false;
    }

    try {
      const { data, error } = await client.auth.getSession();
      if (error) throw error;

      const currentUser = data && data.session ? data.session.user : null;
      if (currentUser) {
        currentAuthProvider = 'supabase';
      }
      dispatchAuthChanged(currentUser);

      client.auth.onAuthStateChange((_event, session) => {
        if (currentAuthProvider === 'local') return;
        const nextUser = session && session.user ? session.user : null;
        currentAuthProvider = nextUser ? 'supabase' : null;
        dispatchAuthChanged(nextUser);
      });
      return true;
    } catch (err) {
      lastInitError = err && err.message ? err.message : String(err);
      console.warn('[Auth] Supabase 초기화 실패:', lastInitError);
      window.sbClient = null;
      dispatchAuthChanged(null);
      return false;
    }
  }

  function updateAuthModalUI() {
    const statusEl = document.getElementById('sbLoginStatusMsg');
    if (!statusEl) return;

    if (window.sbUser) {
      statusEl.textContent = `로그인됨: ${window.sbUser.email || window.sbUser.id}`;
      statusEl.style.color = '#6ee7b7';
    } else if (lastInitError) {
      statusEl.textContent = `연결 오류: ${lastInitError}`;
      statusEl.style.color = '#fca5a5';
    } else {
      statusEl.textContent = '데이터 모드 기록과 랭킹을 저장하려면 로그인하세요';
      statusEl.style.color = '#94a3b8';
    }
  }

  function openLoginModal() {
    const modal = document.getElementById('sbLoginModal');
    if (modal) {
      updateAuthModalUI();
      modal.classList.add('show');
      modal.style.display = 'flex';
    }
  }

  function closeLoginModal() {
    const modal = document.getElementById('sbLoginModal');
    if (modal) {
      modal.classList.remove('show');
      modal.style.display = 'none';
    }
  }

  async function signInWithGoogle() {
    const statusEl = document.getElementById('sbLoginStatusMsg');

    if (!window.sbClient) {
      ensureSupabaseClient();
    }

    if (!window.sbClient) {
      const errMsg = lastInitError || 'Supabase JS SDK(@supabase/supabase-js@2)가 로드되지 않았습니다.';
      if (statusEl) {
        statusEl.textContent = `Supabase 연결 오류: ${errMsg}`;
        statusEl.style.color = '#fca5a5';
      }
      const introStatusEl = document.getElementById('introAuthStatusMsg');
      if (introStatusEl) introStatusEl.textContent = `Google 로그인 오류: ${errMsg}`;
      return;
    }

    try {
      const { error } = await window.sbClient.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: window.location.origin
        }
      });
      if (error) throw error;
    } catch (err) {
      const msg = err && err.message ? err.message : String(err);
      if (statusEl) {
        statusEl.textContent = `Google 로그인 오류: ${msg}`;
        statusEl.style.color = '#fca5a5';
      }
      const introStatusEl = document.getElementById('introAuthStatusMsg');
      if (introStatusEl) introStatusEl.textContent = `Google 로그인 오류: ${msg}`;
    }
  }

  async function signOut() {
    try {
      await fetch('/api/auth/logout', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Accept': 'application/json' }
      });
    } catch (e) {}

    if (window.sbClient) {
      try {
        await window.sbClient.auth.signOut();
      } catch (e) {}
    }

    currentAuthProvider = null;
    dispatchAuthChanged(null);
  }

  function bindModalEvents() {
    const closeBtn = document.getElementById('sbBtnCloseLoginModal');
    const googleBtn = document.getElementById('sbGoogleLoginBtn');
    const modal = document.getElementById('sbLoginModal');

    if (closeBtn) closeBtn.addEventListener('click', closeLoginModal);
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeLoginModal();
      });
    }
    if (googleBtn) googleBtn.addEventListener('click', signInWithGoogle);
    const introBtn = document.getElementById('introGoogleStartBtn');
    if (introBtn) introBtn.addEventListener('click', signInWithGoogle);

    // 선택적 인라인 로컬 로그인 폼 연동 (존재할 경우)
    const modalLoginForm = document.getElementById('sbLocalLoginForm');
    if (modalLoginForm) {
      modalLoginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const emailEl = document.getElementById('sbLocalEmailInput');
        const pwEl = document.getElementById('sbLocalPasswordInput');
        const errEl = document.getElementById('sbLocalLoginError') || document.getElementById('sbLoginStatusMsg');
        const submitBtn = modalLoginForm.querySelector('button[type="submit"]');
        const email = emailEl ? emailEl.value.trim() : '';
        const password = pwEl ? pwEl.value : '';
        if (submitBtn) submitBtn.disabled = true;
        const result = await loginWithEmail(email, password);
        if (submitBtn) submitBtn.disabled = false;
        if (!result.ok && errEl) {
          errEl.textContent = result.error;
          errEl.style.color = '#fca5a5';
        } else if (result.ok && pwEl) {
          pwEl.value = '';
        }
      });
    }

    const skipBtn = document.getElementById('introSkipGuestBtn');
    const skipWrap = document.querySelector('.intro-skip-wrap');
    const skipIcon = document.querySelector('.intro-skip-info-icon');
    if (skipIcon && skipWrap) {
      skipIcon.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        skipWrap.classList.toggle('tip-open');
      });
      document.addEventListener('click', (e) => {
        if (!skipWrap.contains(e.target)) skipWrap.classList.remove('tip-open');
      });
    }
    if (skipBtn) {
      skipBtn.addEventListener('click', () => {
        try { sessionStorage.setItem('mq_guest_mode', '1'); } catch (e) {}
        dispatchAuthChanged(null);
      });
    }

    const navGuestLoginBtn = document.getElementById('navGuestLoginBtn');
    if (navGuestLoginBtn) {
      navGuestLoginBtn.addEventListener('click', openLoginModal);
    }

    const profileBtn = document.getElementById('userProfileMenuBtn');
    const profileDd = document.getElementById('userProfileDropdown');
    const profileWrap = document.getElementById('userProfileWrap');
    const prefBtn = document.getElementById('menuOpenPreferencesBtn');
    const logoutBtn = document.getElementById('menuLogoutBtn');

    if (profileBtn && profileDd) {
      profileBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpen = profileDd.style.display === 'block';
        profileDd.style.display = isOpen ? 'none' : 'block';
        profileBtn.setAttribute('aria-expanded', String(!isOpen));
      });
    }

    document.addEventListener('click', (e) => {
      if (profileWrap && !profileWrap.contains(e.target)) {
        closeProfileDropdown();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeProfileDropdown();
    });

    if (prefBtn) {
      prefBtn.addEventListener('click', () => {
        closeProfileDropdown();
        if (window.QuantAiChat && typeof window.QuantAiChat.openSettingsModal === 'function') {
          window.QuantAiChat.openSettingsModal();
        } else {
          const modalEl = document.getElementById('aiSettingsModal');
          if (modalEl) modalEl.style.display = 'flex';
        }
      });
    }

    if (logoutBtn) {
      logoutBtn.addEventListener('click', async () => {
        closeProfileDropdown();
        try { sessionStorage.removeItem('mq_guest_mode'); } catch (e) {}
        await signOut();
      });
    }
  }

  window.sbAuth = {
    initSupabaseAuth,
    openLoginModal,
    closeLoginModal,
    signInWithGoogle,
    signOut,
    loginWithEmail,
    registerWithEmail,
    refreshLocalSession,
    refreshProfileUI: () => updateUserProfileUI(window.sbUser),
    isConfigured: () => Boolean(window.sbClient || currentAuthProvider === 'local')
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      bindModalEvents();
      initSupabaseAuth();
    });
  } else {
    bindModalEvents();
    initSupabaseAuth();
  }
})();
