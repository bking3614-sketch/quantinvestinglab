/**
 * signup.js - Local Email/Password Signup & Login UI Controller
 * Communicates with /api/auth/register, /api/auth/login, /api/auth/me,
 * /api/auth/logout, and /api/auth/check-email using same-origin credentials.
 */
(function () {
  'use strict';

  const tabBtnSignup = document.getElementById('tabBtnSignup');
  const tabBtnLogin = document.getElementById('tabBtnLogin');
  const signupPanel = document.getElementById('signupPanel');
  const loginPanel = document.getElementById('loginPanel');

  const alreadyLoggedInBox = document.getElementById('alreadyLoggedInBox');
  const authFormsContainer = document.getElementById('authFormsContainer');
  const sessionUserNickname = document.getElementById('sessionUserNickname');
  const sessionUserEmail = document.getElementById('sessionUserEmail');
  const btnSessionLogout = document.getElementById('btnSessionLogout');

  const signupForm = document.getElementById('signupForm');
  const signupEmail = document.getElementById('signupEmail');
  const btnCheckEmail = document.getElementById('btnCheckEmail');
  const emailCheckMsg = document.getElementById('emailCheckMsg');
  const signupNickname = document.getElementById('signupNickname');
  const nicknameCheckMsg = document.getElementById('nicknameCheckMsg');
  const signupPassword = document.getElementById('signupPassword');
  const signupPasswordConfirm = document.getElementById('signupPasswordConfirm');
  const pwConfirmMsg = document.getElementById('pwConfirmMsg');
  const signupAgreeTerms = document.getElementById('signupAgreeTerms');
  const btnSignupSubmit = document.getElementById('btnSignupSubmit');
  const signupErrorBox = document.getElementById('signupErrorBox');
  const signupSuccessBox = document.getElementById('signupSuccessBox');

  const pwStrengthFill = document.getElementById('pwStrengthFill');
  const pwStrengthLabel = document.getElementById('pwStrengthLabel');
  const ruleLen = document.getElementById('ruleLen');
  const ruleLetter = document.getElementById('ruleLetter');
  const ruleNumSym = document.getElementById('ruleNumSym');

  const loginForm = document.getElementById('loginForm');
  const loginEmail = document.getElementById('loginEmail');
  const loginPassword = document.getElementById('loginPassword');
  const btnLoginSubmit = document.getElementById('btnLoginSubmit');
  const loginErrorBox = document.getElementById('loginErrorBox');
  const loginSuccessBox = document.getElementById('loginSuccessBox');

  const topbarGuestBtn = document.getElementById('topbarGuestBtn');
  const guestExploreBtn = document.getElementById('guestExploreBtn');

  let emailCheckedValue = '';
  let emailIsAvailable = false;

  function setAlert(el, message) {
    if (!el) return;
    if (!message) {
      el.textContent = '';
      el.hidden = true;
      return;
    }
    el.textContent = message;
    el.hidden = false;
  }

  function setLoading(button, loading) {
    if (!button) return;
    button.disabled = loading;
    const label = button.querySelector('.btn-label');
    const spinner = button.querySelector('.btn-spinner');
    if (label) label.style.opacity = loading ? '0.7' : '1';
    if (spinner) spinner.hidden = !loading;
  }

  function switchTab(mode) {
    const isLogin = mode === 'login';
    if (tabBtnSignup && tabBtnLogin) {
      tabBtnSignup.classList.toggle('active', !isLogin);
      tabBtnSignup.setAttribute('aria-selected', String(!isLogin));
      tabBtnLogin.classList.toggle('active', isLogin);
      tabBtnLogin.setAttribute('aria-selected', String(isLogin));
    }
    if (signupPanel) signupPanel.hidden = isLogin;
    if (loginPanel) loginPanel.hidden = !isLogin;
    setAlert(signupErrorBox, '');
    setAlert(loginErrorBox, '');
  }

  function evaluatePassword(pw) {
    const lenOk = pw.length >= 8 && pw.length <= 128;
    const letterOk = /[A-Za-z]/.test(pw);
    const numSymOk = /[\d!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?`~]/.test(pw);

    updateRuleItem(ruleLen, lenOk);
    updateRuleItem(ruleLetter, letterOk);
    updateRuleItem(ruleNumSym, numSymOk);

    let score = 0;
    if (pw.length >= 8) score += 1;
    if (pw.length >= 12) score += 1;
    if (letterOk) score += 1;
    if (numSymOk) score += 1;
    if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) score += 1;

    if (!pw) {
      if (pwStrengthFill) {
        pwStrengthFill.style.width = '0%';
        pwStrengthFill.style.backgroundColor = 'transparent';
      }
      if (pwStrengthLabel) pwStrengthLabel.textContent = '비밀번호 강도: 입력 전';
    } else if (!lenOk || !letterOk || !numSymOk) {
      if (pwStrengthFill) {
        pwStrengthFill.style.width = '30%';
        pwStrengthFill.style.backgroundColor = '#ef4444';
      }
      if (pwStrengthLabel) pwStrengthLabel.textContent = '비밀번호 강도: 약함 (필수 조건 미충족)';
    } else if (score <= 3) {
      if (pwStrengthFill) {
        pwStrengthFill.style.width = '65%';
        pwStrengthFill.style.backgroundColor = '#f59e0b';
      }
      if (pwStrengthLabel) pwStrengthLabel.textContent = '비밀번호 강도: 보통';
    } else {
      if (pwStrengthFill) {
        pwStrengthFill.style.width = '100%';
        pwStrengthFill.style.backgroundColor = '#10b981';
      }
      if (pwStrengthLabel) pwStrengthLabel.textContent = '비밀번호 강도: 안전';
    }

    return lenOk && letterOk && numSymOk;
  }

  function updateRuleItem(el, met) {
    if (!el) return;
    el.classList.toggle('met', met);
    const icon = el.querySelector('i');
    if (icon) {
      icon.className = met ? 'fa-solid fa-circle-check' : 'fa-regular fa-circle';
    }
  }

  function validatePasswordMatch() {
    if (!signupPassword || !signupPasswordConfirm || !pwConfirmMsg) return false;
    const pw = signupPassword.value;
    const confirm = signupPasswordConfirm.value;
    if (!confirm) {
      pwConfirmMsg.textContent = '';
      pwConfirmMsg.className = 'field-hint';
      return false;
    }
    if (pw === confirm) {
      pwConfirmMsg.textContent = '비밀번호가 일치합니다.';
      pwConfirmMsg.className = 'field-hint ok';
      return true;
    }
    pwConfirmMsg.textContent = '비밀번호가 일치하지 않습니다.';
    pwConfirmMsg.className = 'field-hint err';
    return false;
  }

  async function checkEmailAvailability() {
    const email = (signupEmail.value || '').trim();
    if (!email) {
      emailCheckMsg.textContent = '이메일을 먼저 입력해 주세요.';
      emailCheckMsg.className = 'field-hint warn';
      emailIsAvailable = false;
      return false;
    }

    btnCheckEmail.disabled = true;
    emailCheckMsg.textContent = '확인 중...';
    emailCheckMsg.className = 'field-hint';

    try {
      const res = await fetch(`/api/auth/check-email?email=${encodeURIComponent(email)}`, {
        method: 'GET',
        credentials: 'same-origin'
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        emailCheckMsg.textContent = data.error || '이메일 확인 중 오류가 발생했습니다.';
        emailCheckMsg.className = 'field-hint err';
        emailIsAvailable = false;
        return false;
      }

      emailCheckedValue = email.toLowerCase();
      if (!data.valid) {
        emailCheckMsg.textContent = data.message || '올바른 이메일 형식이 아닙니다.';
        emailCheckMsg.className = 'field-hint err';
        emailIsAvailable = false;
        return false;
      }

      if (data.available) {
        emailCheckMsg.textContent = data.message || '사용 가능한 이메일입니다.';
        emailCheckMsg.className = 'field-hint ok';
        emailIsAvailable = true;
        return true;
      }

      emailCheckMsg.textContent = data.message || '이미 가입된 이메일입니다.';
      emailCheckMsg.className = 'field-hint err';
      emailIsAvailable = false;
      return false;
    } catch (err) {
      emailCheckMsg.textContent = '서버와 통신할 수 없습니다. 잠시 후 다시 시도해 주세요.';
      emailCheckMsg.className = 'field-hint err';
      emailIsAvailable = false;
      return false;
    } finally {
      btnCheckEmail.disabled = false;
    }
  }

  async function handleSignupSubmit(e) {
    e.preventDefault();
    setAlert(signupErrorBox, '');
    setAlert(signupSuccessBox, '');

    const email = (signupEmail.value || '').trim();
    const nickname = (signupNickname.value || '').trim();
    const password = signupPassword.value || '';

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setAlert(signupErrorBox, '올바른 이메일 주소를 입력해 주세요.');
      signupEmail.focus();
      return;
    }

    if (nickname.length < 2 || nickname.length > 24 || /[<>]/.test(nickname)) {
      setAlert(signupErrorBox, '닉네임은 2~24자 이내이며 <, > 문자를 사용할 수 없습니다.');
      signupNickname.focus();
      return;
    }

    if (!evaluatePassword(password)) {
      setAlert(signupErrorBox, '비밀번호는 8자 이상이며 영문과 숫자 또는 특수문자를 포함해야 합니다.');
      signupPassword.focus();
      return;
    }

    if (!validatePasswordMatch()) {
      setAlert(signupErrorBox, '비밀번호 확인이 일치하지 않습니다.');
      signupPasswordConfirm.focus();
      return;
    }

    if (!signupAgreeTerms.checked) {
      setAlert(signupErrorBox, '개인정보 처리방침 및 이용약관에 동의해 주세요.');
      signupAgreeTerms.focus();
      return;
    }

    if (emailCheckedValue !== email.toLowerCase() || !emailIsAvailable) {
      const ok = await checkEmailAvailability();
      if (!ok) {
        setAlert(signupErrorBox, emailCheckMsg.textContent || '사용 가능한 이메일을 입력해 주세요.');
        signupEmail.focus();
        return;
      }
    }

    setLoading(btnSignupSubmit, true);
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, nickname })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        setAlert(signupErrorBox, data.error || '회원가입에 실패했습니다.');
        return;
      }

      try {
        sessionStorage.removeItem('mq_guest_mode');
      } catch (err) {}

      setAlert(signupSuccessBox, '회원가입이 완료되었습니다! 대시보드로 이동합니다...');
      setTimeout(() => {
        window.location.href = '/';
      }, 450);
    } catch (err) {
      setAlert(signupErrorBox, '네트워크 오류가 발생했습니다. 다시 시도해 주세요.');
    } finally {
      setLoading(btnSignupSubmit, false);
    }
  }

  async function handleLoginSubmit(e) {
    e.preventDefault();
    setAlert(loginErrorBox, '');
    setAlert(loginSuccessBox, '');

    const email = (loginEmail.value || '').trim();
    const password = loginPassword.value || '';

    if (!email || !password) {
      setAlert(loginErrorBox, '이메일과 비밀번호를 모두 입력해 주세요.');
      return;
    }

    setLoading(btnLoginSubmit, true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        setAlert(loginErrorBox, data.error || '이메일 또는 비밀번호가 올바르지 않습니다.');
        return;
      }

      try {
        sessionStorage.removeItem('mq_guest_mode');
      } catch (err) {}

      setAlert(loginSuccessBox, '로그인되었습니다! 대시보드로 이동합니다...');
      setTimeout(() => {
        window.location.href = '/';
      }, 350);
    } catch (err) {
      setAlert(loginErrorBox, '네트워크 오류가 발생했습니다. 다시 시도해 주세요.');
    } finally {
      setLoading(btnLoginSubmit, false);
    }
  }

  async function checkExistingSession() {
    try {
      const res = await fetch('/api/auth/me', {
        method: 'GET',
        credentials: 'same-origin'
      });
      if (!res.ok) return;
      const data = await res.json().catch(() => ({}));
      if (data && data.ok && data.user) {
        if (sessionUserNickname) {
          sessionUserNickname.textContent = data.user.nickname || (data.user.user_metadata && data.user.user_metadata.full_name) || '트레이더';
        }
        if (sessionUserEmail) {
          sessionUserEmail.textContent = data.user.email || '';
        }
        if (authFormsContainer) authFormsContainer.hidden = true;
        if (alreadyLoggedInBox) alreadyLoggedInBox.hidden = false;
      }
    } catch (err) {}
  }

  async function handleSessionLogout() {
    try {
      await fetch('/api/auth/logout', {
        method: 'POST',
        credentials: 'same-origin'
      });
    } catch (err) {}
    if (alreadyLoggedInBox) alreadyLoggedInBox.hidden = true;
    if (authFormsContainer) authFormsContainer.hidden = false;
  }

  function enterAsGuest() {
    try {
      sessionStorage.setItem('mq_guest_mode', '1');
    } catch (err) {}
    window.location.href = '/';
  }

  function bindEvents() {
    if (tabBtnSignup) tabBtnSignup.addEventListener('click', () => switchTab('signup'));
    if (tabBtnLogin) tabBtnLogin.addEventListener('click', () => switchTab('login'));

    document.querySelectorAll('.toggle-pw-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetId = btn.getAttribute('data-target');
        const input = document.getElementById(targetId);
        if (!input) return;
        const isPw = input.type === 'password';
        input.type = isPw ? 'text' : 'password';
        const icon = btn.querySelector('i');
        if (icon) {
          icon.className = isPw ? 'fa-regular fa-eye-slash' : 'fa-regular fa-eye';
        }
      });
    });

    if (signupEmail) {
      signupEmail.addEventListener('input', () => {
        if (emailCheckedValue !== signupEmail.value.trim().toLowerCase()) {
          emailIsAvailable = false;
          emailCheckMsg.textContent = '';
          emailCheckMsg.className = 'field-hint';
        }
      });
    }

    if (btnCheckEmail) {
      btnCheckEmail.addEventListener('click', checkEmailAvailability);
    }

    if (signupNickname && nicknameCheckMsg) {
      signupNickname.addEventListener('input', () => {
        const val = signupNickname.value.trim();
        if (!val) {
          nicknameCheckMsg.textContent = '대시보드와 랭킹에 표시될 이름입니다 (2~24자).';
          nicknameCheckMsg.className = 'field-hint';
        } else if (val.length < 2 || val.length > 24 || /[<>]/.test(val)) {
          nicknameCheckMsg.textContent = '2~24자 이내, < > 기호 제외로 입력해 주세요.';
          nicknameCheckMsg.className = 'field-hint err';
        } else {
          nicknameCheckMsg.textContent = '사용 가능한 닉네임 형식입니다.';
          nicknameCheckMsg.className = 'field-hint ok';
        }
      });
    }

    if (signupPassword) {
      signupPassword.addEventListener('input', () => {
        evaluatePassword(signupPassword.value);
        if (signupPasswordConfirm && signupPasswordConfirm.value) {
          validatePasswordMatch();
        }
      });
    }

    if (signupPasswordConfirm) {
      signupPasswordConfirm.addEventListener('input', validatePasswordMatch);
    }

    if (signupForm) signupForm.addEventListener('submit', handleSignupSubmit);
    if (loginForm) loginForm.addEventListener('submit', handleLoginSubmit);
    if (btnSessionLogout) btnSessionLogout.addEventListener('click', handleSessionLogout);
    if (topbarGuestBtn) topbarGuestBtn.addEventListener('click', enterAsGuest);
    if (guestExploreBtn) guestExploreBtn.addEventListener('click', enterAsGuest);
  }

  function init() {
    const params = new URLSearchParams(window.location.search);
    const mode = params.get('mode') || params.get('tab');
    if (mode === 'login' || window.location.hash === '#login') {
      switchTab('login');
    } else {
      switchTab('signup');
    }
    bindEvents();
    checkExistingSession();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
