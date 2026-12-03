/**
 * auth.js - Supabase Auth 전역 세션 관리 및 Google 로그인 모듈
 * - window.sbClient : Supabase 클라이언트 인스턴스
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
    updateAuthModalUI();
    updateUserProfileUI(window.sbUser);
    updateAuthGateUI(window.sbUser);
    updateGuestBanners(window.sbUser);
    window.dispatchEvent(new CustomEvent('sb-auth-changed', {
      detail: { user: window.sbUser }
    }));
  }

  async function initSupabaseAuth() {
    lastInitError = null;

    // 기존 localStorage에 남아있을 수 있는 잘못된 설정 무시 및 정리
    try {
      localStorage.removeItem('sb_project_config_v1');
    } catch (e) {}

    if (!window.supabase || typeof window.supabase.createClient !== 'function') {
      lastInitError = 'Supabase JS SDK(@supabase/supabase-js@2)가 로드되지 않았습니다.';
      window.sbClient = null;
      dispatchAuthChanged(null);
      return false;
    }

    try {
      const url = SUPABASE_URL.trim();
      const anonKey = SUPABASE_ANON_KEY.trim();
      window.sbClient = window.supabase.createClient(url, anonKey);

      const { data, error } = await window.sbClient.auth.getSession();
      if (error) throw error;

      const currentUser = data && data.session ? data.session.user : null;
      dispatchAuthChanged(currentUser);

      window.sbClient.auth.onAuthStateChange((_event, session) => {
        const nextUser = session && session.user ? session.user : null;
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
      statusEl.textContent = `Supabase 연결 오류: ${lastInitError}`;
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
      await initSupabaseAuth();
    }

    if (!window.sbClient) {
      if (statusEl) {
        statusEl.textContent = `Supabase 연결 오류: ${lastInitError || '클라이언트 초기화에 실패했습니다.'}`;
        statusEl.style.color = '#fca5a5';
      }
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
    if (!window.sbClient) return;
    try {
      await window.sbClient.auth.signOut();
    } catch (e) {}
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
          const modal = document.getElementById('aiSettingsModal');
          if (modal) modal.style.display = 'flex';
        }
      });
    }

    if (logoutBtn) {
      logoutBtn.addEventListener('click', async () => {
        closeProfileDropdown();
        try { sessionStorage.removeItem('mq_guest_mode'); } catch (e) {}
        await signOut();
        dispatchAuthChanged(null);
      });
    }
  }

  window.sbAuth = {
    initSupabaseAuth,
    openLoginModal,
    closeLoginModal,
    signInWithGoogle,
    signOut,
    refreshProfileUI: () => updateUserProfileUI(window.sbUser),
    isConfigured: () => Boolean(window.sbClient)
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
