/* ==========================================================================
   [초등 퀀트 학습 - 학생 학습실] (static/elem_student.js)
   - 단계별 탐험(4개 스테이지) · XP/레벨/배지 · 복리 눈사람 실험실
   - 3D 용어 카드 마스터리 · 힌트/재도전 퀴즈 · 투자 마음 습관 · 한 줄 성찰
   ========================================================================== */
(function () {
  "use strict";

  const LEVELS = [
    { level: 1, name: "새싹 탐험가", emoji: "🌱", minXp: 0 },
    { level: 2, name: "용돈 지킴이", emoji: "🐷", minXp: 80 },
    { level: 3, name: "눈사람 마법사", emoji: "⛄", minXp: 170 },
    { level: 4, name: "분산투자 대장", emoji: "🧺", minXp: 280 },
    { level: 5, name: "전설의 퀀트 마스터", emoji: "👑", minXp: 400 },
  ];

  const STAGES = [
    { id: "missions", num: "1", icon: "🗺️", label: "탐험 로드맵 & 미션" },
    { id: "snowman", num: "2", icon: "⛄", label: "복리 눈사람 실험실" },
    { id: "cards_quiz", num: "3", icon: "🃏", label: "용어 카드 & 퀴즈" },
    { id: "habits_reflect", num: "4", icon: "🛡️", label: "마음 습관 & 한 줄 성찰" },
  ];

  const SNOWMAN_PRESETS = [
    {
      id: "snack",
      label: "🍬 과자 1번 참기",
      desc: "월 1만원 · 10년 · 7%",
      monthly: 10000,
      years: 10,
      rate: 7,
    },
    {
      id: "allowance",
      label: "🐷 용돈 반 모으기",
      desc: "월 3만원 · 15년 · 8%",
      monthly: 30000,
      years: 15,
      rate: 8,
    },
    {
      id: "rocket",
      label: "🚀 우주 장기 탐험",
      desc: "월 5만원 · 20년 · 10%",
      monthly: 50000,
      years: 20,
      rate: 10,
    },
  ];

  const QUIZ_HINTS = {
    q1: "힌트: 과자 1개만 고르지 않고 인기 과자 100개를 한 상자에 담은 선물세트를 떠올려 보세요!",
    q2: "힌트: 눈덩이를 굴리면 붙은 눈 위에 또 눈이 붙어 점점 커지는 원리와 같아요.",
    q3: "힌트: 타임머신을 타고 '과거(Back)'로 돌아가 내 규칙을 '시험(Test)'해 본다는 뜻이에요.",
    tq1: "힌트: 먼저 1,000코인의 10%(=100코인)를 구한 다음, 30%는 10%의 3배로 계산해 보세요!",
    tq2: "힌트: 80%가 맞을 확률이라면, 나머지 20%는 반대로 움직일 수 있다는 점을 잊지 마세요.",
    tq3: "힌트: 내가 간식을 선택하면서 '포기해야 했던 다른 선택지'의 가치를 찾아보세요!",
    tq4: "힌트: 1,000원씩 똑같이 4곳에 넣었으니 각 수익률(+20, +10, -10, +20)을 모두 더해 4로 나누어 보세요.",
  };

  const HABIT_KID_COPY = {
    bias_herd: {
      badge: "소문 조심",
      promise: "친구 말만 듣고 몰빵하지 않고, 회사가 무슨 일을 하는지 먼저 살펴볼래요!",
    },
    bias_overtrade: {
      badge: "기다림 약속",
      promise: "주가가 하루 흔들려도 조급해하지 않고, 내가 정한 이유를 3턴 이상 지켜볼래요!",
    },
    bias_disposition: {
      badge: "원칙 기준",
      promise: "조금 올랐다고 성급히 팔지 않고, 회사의 미래와 추세를 차분히 살펴볼래요!",
    },
    bias_opportunity: {
      badge: "기회비용 생각",
      promise: "이 돈을 지금 쓰면 미래의 복리 눈사람 몇 개를 포기하는지 한 번 더 생각할래요!",
    },
    bias_concentration: {
      badge: "나누어 담기",
      promise: "내가 제일 좋아하는 1개 회사만 사지 않고, 여러 바구니에 나누어 담을래요!",
    },
  };

  const REFLECTION_TAGS = ["복리 눈사람", "용어 마스터", "분산투자", "마음 습관", "자유 성찰"];

  const REFLECTION_STARTERS = [
    "복리는 시간이 길수록 눈사람처럼 어마어마하게 커진다는 걸 알게 됐어요!",
    "달걀을 한 바구니에 담지 말고 여러 회사에 나누어 담으면 더 안전해요!",
    "친구 소문만 듣고 급하게 사지 않고, 3초 멈춰 생각한 뒤 결정할래요!",
    "적중 확률 80% 뉴스라도 20% 반전 위험이 있으니 여유 현금을 남겨 둘래요!",
  ];

  const GAME_SHORTCUTS = [
    { key: "zoostock", emoji: "🐾", name: "주린이 동물원", desc: "숲속 기업 탐험" },
    { key: "richzoo", emoji: "🏰", name: "부자 동물원", desc: "주식·자산 균형" },
    { key: "quantmarble", emoji: "🌐", name: "퀀트 마블", desc: "미래 기업 투자" },
    { key: "quantstars", emoji: "🚀", name: "퀀트 스타즈", desc: "우주 분산투자" },
  ];

  const localState = {
    activeQuizSet: "basic",
    hintsOpen: {},
    wrongSelections: {},
    flippedCards: {},
    tutorOpen: false,
    toastTimer: null,
    snowmanCommitTimer: null,
    isSelfSaving: false,
    boundListener: false,
    lastContainer: null,
    lastShared: null,
  };

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getShared(passed) {
    return passed || window.QuantEduShared || null;
  }

  function normalizeProgress(raw) {
    const p = raw && typeof raw === "object" ? raw : {};
    return {
      xp: Number(p.xp) || 0,
      completedMissions: Array.isArray(p.completedMissions) ? [...p.completedMissions] : [],
      masteredCards: Array.isArray(p.masteredCards) ? [...p.masteredCards] : [],
      quizAnswers: p.quizAnswers && typeof p.quizAnswers === "object" ? { ...p.quizAnswers } : {},
      thinkingAnswers: p.thinkingAnswers && typeof p.thinkingAnswers === "object" ? { ...p.thinkingAnswers } : {},
      snowmanRuns: Number(p.snowmanRuns) || 0,
      lastSnowman:
        p.lastSnowman && typeof p.lastSnowman === "object"
          ? {
              monthly: Number(p.lastSnowman.monthly) || 20000,
              years: Number(p.lastSnowman.years) || 10,
              rate: Number(p.lastSnowman.rate) || 7,
              finalTotal: Number(p.lastSnowman.finalTotal) || 0,
              multiple: Number(p.lastSnowman.multiple) || 1,
            }
          : { monthly: 20000, years: 10, rate: 7, finalTotal: 0, multiple: 1 },
      reflections: Array.isArray(p.reflections) ? [...p.reflections] : [],
      activeStage: STAGES.some((s) => s.id === p.activeStage) ? p.activeStage : "missions",
      updatedAt: p.updatedAt || null,
    };
  }

  function computeXp(progress, biasMap) {
    const missionsXp = progress.completedMissions.length * 25;
    const cardsXp = progress.masteredCards.length * 15;
    const basicCorrect = Object.values(progress.quizAnswers).filter((v) => v === true).length;
    const thinkCorrect = Object.values(progress.thinkingAnswers).filter((v) => v === true).length;
    const quizXp = basicCorrect * 20 + thinkCorrect * 30;
    const snowXp = progress.snowmanRuns > 0 ? (progress.snowmanRuns >= 3 ? 30 : 20) : 0;
    const biasCount = Object.values(biasMap || {}).filter(Boolean).length;
    const biasXp = biasCount * 15;
    const reflCount = progress.reflections.length;
    const reflXp = reflCount > 0 ? Math.min(100, 25 + (reflCount - 1) * 15) : 0;
    return missionsXp + cardsXp + quizXp + snowXp + biasXp + reflXp;
  }

  function getLevelInfo(xp) {
    let current = LEVELS[0];
    let next = LEVELS[1] || null;
    for (let i = 0; i < LEVELS.length; i++) {
      if (xp >= LEVELS[i].minXp) {
        current = LEVELS[i];
        next = LEVELS[i + 1] || null;
      }
    }
    const pct = next
      ? Math.min(100, Math.max(4, Math.round(((xp - current.minXp) / (next.minXp - current.minXp)) * 100)))
      : 100;
    const toNext = next ? Math.max(0, next.minXp - xp) : 0;
    return { current, next, pct, toNext };
  }

  function computeBadges(progress, biasMap) {
    const basicOk = Object.values(progress.quizAnswers).filter((v) => v === true).length;
    const thinkOk = Object.values(progress.thinkingAnswers).filter((v) => v === true).length;
    const biasOk = Object.values(biasMap || {}).filter(Boolean).length;

    return [
      {
        id: "b_mission",
        emoji: "🚀",
        name: "첫 탐험 출발",
        earned: progress.completedMissions.length >= 1,
        hint: "미션 1개 이상 완료",
      },
      {
        id: "b_snowman",
        emoji: "⛄",
        name: "눈사람 실험가",
        earned: progress.snowmanRuns >= 1,
        hint: "복리 눈사람 1회 이상 실험",
      },
      {
        id: "b_cards",
        emoji: "🃏",
        name: "용어 박사",
        earned: progress.masteredCards.length >= 3,
        hint: "용어 카드 3개 이상 외우기",
      },
      {
        id: "b_quiz",
        emoji: "🧠",
        name: "퀴즈 명탐정",
        earned: basicOk + thinkOk >= 4,
        hint: "퀴즈 합산 4문제 이상 정답",
      },
      {
        id: "b_habits",
        emoji: "🛡️",
        name: "마음 지킴이",
        earned: biasOk >= 3,
        hint: "투자 마음 습관 3개 이상 약속",
      },
      {
        id: "b_reflect",
        emoji: "✍️",
        name: "비밀 노트 작가",
        earned: progress.reflections.length >= 1,
        hint: "나만의 한 줄 성찰 작성",
      },
    ];
  }

  function getCardId(card, idx) {
    return card.id || card.term || `card_${idx}`;
  }

  function showCelebrationToast(containerEl, message) {
    if (!containerEl) return;
    let toast = containerEl.querySelector("#qesXpToast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "qesXpToast";
      toast.className = "qes-xp-toast";
      toast.setAttribute("role", "status");
      toast.setAttribute("aria-live", "polite");
      containerEl.appendChild(toast);
    }
    toast.innerHTML = `<span class="qes-xp-toast-icon">🎉</span><span>${esc(message)}</span>`;
    toast.classList.add("show");
    if (localState.toastTimer) clearTimeout(localState.toastTimer);
    localState.toastTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, 3200);
  }

  function saveWithXp(shared, containerEl, patch, toastText) {
    const current = normalizeProgress(shared.getStudentProgress());
    const biasMap = shared.getBiasChecks ? shared.getBiasChecks() : {};
    const prevLevel = getLevelInfo(current.xp).current.level;
    const prevEarnedCount = computeBadges(current, biasMap).filter((b) => b.earned).length;

    const merged = normalizeProgress({ ...current, ...patch });
    merged.xp = computeXp(merged, biasMap);

    localState.isSelfSaving = true;
    try {
      shared.saveStudentProgress({ ...patch, xp: merged.xp });
    } finally {
      localState.isSelfSaving = false;
    }

    const nextLevel = getLevelInfo(merged.xp).current;
    const nextBadges = computeBadges(merged, biasMap);
    const nextEarnedCount = nextBadges.filter((b) => b.earned).length;

    refreshHudInDom(containerEl, shared, merged, biasMap);

    if (nextLevel.level > prevLevel) {
      showCelebrationToast(
        containerEl,
        `레벨 업! Lv.${nextLevel.level} ${nextLevel.emoji} ${nextLevel.name} 달성! (${merged.xp} XP)`
      );
    } else if (nextEarnedCount > prevEarnedCount) {
      const latest = nextBadges.find((b, i) => b.earned && !computeBadges(current, biasMap)[i].earned);
      showCelebrationToast(
        containerEl,
        `새 배지 획득! ${latest ? `${latest.emoji} ${latest.name}` : "멋져요!"} ${toastText ? `(${toastText})` : ""}`
      );
    } else if (toastText) {
      showCelebrationToast(containerEl, toastText);
    }
    return merged;
  }

  function getStageCompletionMap(progress, shared, biasMap) {
    const lessons = shared.ELEM_LESSONS || [];
    const cards = shared.FLIP_CARDS || [];
    const basicQuiz = shared.ELEM_QUIZ || [];
    const thinkQuiz = shared.ELEM_THINKING_QUIZ || [];
    const biases = shared.ELEM_BIAS_CHECKLIST || [];

    const basicOk = Object.values(progress.quizAnswers).filter((v) => v === true).length;
    const thinkOk = Object.values(progress.thinkingAnswers).filter((v) => v === true).length;
    const biasOk = biases.filter((b) => biasMap[b.id]).length;

    return {
      missions: {
        done: progress.completedMissions.length >= 1,
        text: `${progress.completedMissions.length}/${lessons.length}`,
      },
      snowman: {
        done: progress.snowmanRuns >= 1,
        text: progress.snowmanRuns > 0 ? `${progress.snowmanRuns}회 실험` : "도전 전",
      },
      cards_quiz: {
        done: progress.masteredCards.length >= cards.length && basicOk + thinkOk >= basicQuiz.length,
        text: `카드 ${progress.masteredCards.length}/${cards.length} · 퀴즈 ${basicOk + thinkOk}/${
          basicQuiz.length + thinkQuiz.length
        }`,
      },
      habits_reflect: {
        done: biasOk >= 3 && progress.reflections.length >= 1,
        text: `습관 ${biasOk}/${biases.length} · 성찰 ${progress.reflections.length}`,
      },
    };
  }

  function refreshHudInDom(containerEl, shared, progress, biasMap) {
    const lvl = getLevelInfo(progress.xp);
    const badges = computeBadges(progress, biasMap);
    const stageMap = getStageCompletionMap(progress, shared, biasMap);

    const lvlEl = containerEl.querySelector("#qesHudLevel");
    const xpValEl = containerEl.querySelector("#qesHudXpText");
    const xpNextEl = containerEl.querySelector("#qesHudXpNext");
    const xpFillEl = containerEl.querySelector("#qesHudXpFill");
    const badgesEl = containerEl.querySelector("#qesHudBadges");

    if (lvlEl) lvlEl.textContent = `Lv.${lvl.current.level} ${lvl.current.emoji} ${lvl.current.name}`;
    if (xpValEl) xpValEl.textContent = `${progress.xp} XP`;
    if (xpNextEl) {
      xpNextEl.textContent = lvl.next
        ? `다음 레벨(${lvl.next.name})까지 ${lvl.toNext} XP`
        : "최고 레벨 달성! 🏆";
    }
    if (xpFillEl) xpFillEl.style.width = `${lvl.pct}%`;
    if (badgesEl) {
      badgesEl.innerHTML = badges
        .map(
          (b) => `
          <span class="qes-badge-chip ${b.earned ? "is-earned" : ""}" title="${esc(b.hint)}">
            <span>${b.emoji}</span>
            <span>${esc(b.name)}</span>
          </span>
        `
        )
        .join("");
    }

    STAGES.forEach((st) => {
      const btn = containerEl.querySelector(`.qes-stage-btn[data-stage="${st.id}"]`);
      if (!btn) return;
      const meta = stageMap[st.id];
      const badgeEl = btn.querySelector(".qes-stage-meta");
      if (badgeEl && meta) badgeEl.textContent = meta.text;
      btn.classList.toggle("is-complete", Boolean(meta && meta.done));
    });
  }

  function renderHudHtml(progress, shared, biasMap) {
    const lvl = getLevelInfo(progress.xp);
    const badges = computeBadges(progress, biasMap);
    const stageMap = getStageCompletionMap(progress, shared, biasMap);

    return `
      <section class="qes-hud" aria-label="탐험가 진행 현황">
        <div class="qes-hud-top">
          <div class="qes-hud-identity">
            <span class="qes-level-pill" id="qesHudLevel">Lv.${lvl.current.level} ${lvl.current.emoji} ${esc(
      lvl.current.name
    )}</span>
            <h2 class="qes-hud-title">초등 퀀트 탐험대 · 오늘의 모험</h2>
            <p class="qes-hud-sub">하나씩 차근차근 체험하고 <strong>XP와 배지</strong>를 모아 보세요!</p>
          </div>
          <div class="qes-xp-box">
            <div class="qes-xp-meta">
              <strong id="qesHudXpText">${progress.xp} XP</strong>
              <span id="qesHudXpNext">${
                lvl.next ? `다음 레벨(${esc(lvl.next.name)})까지 ${lvl.toNext} XP` : "최고 레벨 달성! 🏆"
              }</span>
            </div>
            <div class="qes-xp-track">
              <div class="qes-xp-fill" id="qesHudXpFill" style="width:${lvl.pct}%;"></div>
            </div>
          </div>
        </div>

        <div class="qes-badges-row" id="qesHudBadges">
          ${badges
            .map(
              (b) => `
              <span class="qes-badge-chip ${b.earned ? "is-earned" : ""}" title="${esc(b.hint)}">
                <span>${b.emoji}</span>
                <span>${esc(b.name)}</span>
              </span>
            `
            )
            .join("")}
        </div>

        <nav class="qes-stage-nav" role="tablist" aria-label="학습 단계 선택">
          ${STAGES.map((st) => {
            const meta = stageMap[st.id];
            const isActive = progress.activeStage === st.id;
            return `
              <button type="button"
                class="qes-stage-btn ${isActive ? "active" : ""} ${meta.done ? "is-complete" : ""}"
                role="tab"
                aria-selected="${isActive ? "true" : "false"}"
                data-stage="${st.id}">
                <span class="qes-stage-num">${st.icon} ${st.num}단계</span>
                <span class="qes-stage-label">${esc(st.label)}</span>
                <span class="qes-stage-meta">${esc(meta.text)}</span>
              </button>
            `;
          }).join("")}
        </nav>
      </section>
    `;
  }

  function renderMissionsStageHtml(progress, shared) {
    const lessons = shared.ELEM_LESSONS || [];
    const cardsHtml = lessons
      .map((item) => {
        const isDone = progress.completedMissions.includes(item.step);
        return `
          <article class="qe-lesson-card qes-mission-card ${isDone ? "is-done" : ""}">
            <div>
              <div class="qe-lesson-top">
                <span class="qe-lesson-badge">${esc(item.step)}</span>
                <span class="qe-lesson-subject">${esc(item.subject)}</span>
              </div>
              <h3 class="qe-lesson-title">${esc(item.title)}</h3>
              <p class="qe-lesson-goal">${esc(item.goal)}</p>
              <div class="qe-lesson-mission"><strong>🎯 오늘의 미션:</strong> ${esc(item.mission)}</div>
            </div>
            <div class="qes-mission-actions">
              <button type="button"
                class="qe-lesson-btn"
                data-qe-jump="${esc(item.targetTabBtn)}"
                data-qe-step="${esc(item.step)}"
                data-qe-title="${esc(item.title)}"
                data-qe-mission="${esc(item.mission)}"
                ${item.scrollSelector ? `data-qe-scroll="${esc(item.scrollSelector)}"` : ""}>
                <i class="fa-solid fa-rocket"></i> 직접 체험하러 가기
              </button>
              <button type="button"
                class="qes-complete-btn ${isDone ? "is-done" : ""}"
                data-mission-step="${esc(item.step)}">
                ${isDone ? "✅ 미션 완료! (취소)" : "☐ 완료 체크 (+25 XP)"}
              </button>
            </div>
          </article>
        `;
      })
      .join("");

    const gamesHtml = GAME_SHORTCUTS.map(
      (g) => `
      <button type="button" class="qes-game-chip" data-game-sub="${g.key}">
        <span class="qes-game-emoji">${g.emoji}</span>
        <span class="qes-game-copy">
          <strong>${esc(g.name)}</strong>
          <small>${esc(g.desc)}</small>
        </span>
        <i class="fa-solid fa-chevron-right" aria-hidden="true"></i>
      </button>
    `
    ).join("");

    return `
      <section class="qe-section qes-stage-panel">
        <div class="qe-section-header">
          <div class="qe-section-title-wrap">
            <span class="qe-section-icon"><i class="fa-solid fa-map-location-dot"></i></span>
            <div>
              <h3 class="qe-section-title">1단계 · 초등 퀀트 탐험 로드맵 (5가지 미션)</h3>
              <p class="qe-section-desc">실제 차트·지표를 체험하고 돌아와 <strong>완료 체크</strong> 버튼을 누르면 XP가 쌓여요!</p>
            </div>
          </div>
        </div>

        <div class="qe-roadmap-grid">${cardsHtml}</div>

        <div class="qes-game-strip-wrap">
          <div class="qes-game-strip-head">
            <strong>🎮 배운 내용을 보드게임으로 신나게 연습해 볼까요?</strong>
            <span>클릭하면 바로 게임 화면으로 이동해요</span>
          </div>
          <div class="qes-game-strip">${gamesHtml}</div>
        </div>

        <div class="qes-next-bar">
          <button type="button" class="qes-next-btn" data-goto-stage="snowman">
            다음 단계: ⛄ 복리 눈사람 실험실로 출발! <i class="fa-solid fa-arrow-right"></i>
          </button>
        </div>
      </section>
    `;
  }

  function renderSnowmanStageHtml(progress) {
    const last = progress.lastSnowman || { monthly: 20000, years: 10, rate: 7 };
    return `
      <section class="qe-section qes-stage-panel">
        <div class="qe-section-header">
          <div class="qe-section-title-wrap">
            <span class="qe-section-icon" style="background: rgba(56, 189, 248, 0.16); color: #38bdf8;"><i class="fa-solid fa-snowman"></i></span>
            <div>
              <h3 class="qe-section-title">2단계 · ⛄ 복리 눈사람 실험실</h3>
              <p class="qe-section-desc">용돈을 얼마나 오래, 어떤 속도로 굴리면 눈사람이 거대해질까요? 버튼을 눌러 실험해 보세요!</p>
            </div>
          </div>
        </div>

        <div class="qes-preset-row">
          <span class="qes-preset-label">⚡ 추천 실험:</span>
          ${SNOWMAN_PRESETS.map(
            (pr) => `
            <button type="button" class="qes-preset-chip"
              data-snow-monthly="${pr.monthly}"
              data-snow-years="${pr.years}"
              data-snow-rate="${pr.rate}">
              <strong>${esc(pr.label)}</strong>
              <small>${esc(pr.desc)}</small>
            </button>
          `
          ).join("")}
        </div>

        <div class="qe-snowman-layout">
          <div class="qe-snowman-controls">
            <div class="qe-control-item">
              <div class="qe-control-header">
                <label class="qe-control-label" for="qeMonthlySlider">매달 모으는 용돈</label>
                <div class="qe-control-num-wrap">
                  <input type="number" id="qeMonthlyInput" class="qe-num-input" min="5000" max="100000" step="1000" value="${last.monthly}">
                  <span class="qe-num-unit">원</span>
                </div>
              </div>
              <input type="range" id="qeMonthlySlider" class="qe-range-slider" min="5000" max="100000" step="5000" value="${last.monthly}">
              <div class="qe-range-hints"><span>5,000원</span><span>100,000원</span></div>
            </div>

            <div class="qe-control-item">
              <div class="qe-control-header">
                <label class="qe-control-label" for="qeYearsSlider">모으는 기간</label>
                <div class="qe-control-num-wrap">
                  <input type="number" id="qeYearsInput" class="qe-num-input" min="1" max="20" step="1" value="${last.years}">
                  <span class="qe-num-unit">년</span>
                </div>
              </div>
              <input type="range" id="qeYearsSlider" class="qe-range-slider" min="1" max="20" step="1" value="${last.years}">
              <div class="qe-range-hints"><span>1년</span><span>20년</span></div>
            </div>

            <div class="qe-control-item">
              <div class="qe-control-header">
                <label class="qe-control-label" for="qeRateSlider">눈사람 굴리기 속도 (연평균 수익률)</label>
                <div class="qe-control-num-wrap">
                  <input type="number" id="qeRateInput" class="qe-num-input" min="2" max="12" step="0.5" value="${last.rate}">
                  <span class="qe-num-unit">%</span>
                </div>
              </div>
              <input type="range" id="qeRateSlider" class="qe-range-slider" min="2" max="12" step="0.5" value="${last.rate}">
              <div class="qe-range-hints"><span>2%</span><span>12%</span></div>
            </div>

            <div class="qes-snowman-scale" id="qesSnowmanScale">
              <div class="qes-snowman-emoji-box" id="qesSnowmanEmoji">⛄</div>
              <div class="qes-snowman-scale-text" id="qesSnowmanScaleText">슬라이더를 움직여 눈사람을 키워 보세요!</div>
            </div>
          </div>

          <div class="qe-snowman-visual">
            <div class="qe-summary-cards">
              <div class="qe-summary-card">
                <span class="qe-sum-label">🐷 그냥 저금통 (원금 합계)</span>
                <span class="qe-sum-value" id="qeSumPrincipal">-</span>
                <span class="qe-sum-sub" id="qeSumPrincipalSub">-</span>
              </div>
              <div class="qe-summary-card highlight-snow">
                <span class="qe-sum-label">⛄ 복리 눈사람 (최종 자산)</span>
                <span class="qe-sum-value" id="qeSumSnowman">-</span>
                <span class="qe-sum-sub" id="qeSumSnowmanSub">-</span>
              </div>
              <div class="qe-summary-card highlight-gain">
                <span class="qe-sum-label">✨ 불어난 눈덩이 수익</span>
                <span class="qe-sum-value" id="qeSumGain">-</span>
                <span class="qe-sum-sub" id="qeSumGainSub">-</span>
              </div>
            </div>
            <div class="qe-chart-box">
              <canvas id="qeSnowmanChart"></canvas>
            </div>
          </div>
        </div>

        <div class="qes-reflect-inline">
          <div class="qes-reflect-inline-head">
            <strong>💡 실험 발견 기록하기</strong>
            <span>방금 눈사람 실험에서 가장 신기했던 점을 하나 골라 성찰 노트에 바로 저장해 보세요!</span>
          </div>
          <div class="qes-reflect-prompts">
            <button type="button" class="qes-prompt-chip" data-quick-reflect="복리 눈사람은 시간이 10년에서 20년으로 길어질수록 폭발적으로 커져요!">
              ⏳ 시간이 길수록 눈덩이가 커져요!
            </button>
            <button type="button" class="qes-prompt-chip" data-quick-reflect="작은 용돈이라도 매달 꾸준히 모으면 큰 자산이 될 수 있다는 걸 알았어요!">
              🐷 작은 용돈도 모으면 거대해져요!
            </button>
            <button type="button" class="qes-prompt-chip" data-quick-reflect="수익률(%)이 몇 퍼센트만 달라져도 오랜 시간이 지나면 큰 차이가 나요!">
              📈 수익률(%) 차이가 큰 차이를 만들어요!
            </button>
          </div>
        </div>

        <div class="qes-next-bar">
          <button type="button" class="qes-next-btn" data-goto-stage="cards_quiz">
            다음 단계: 🃏 용어 카드 &amp; 퀴즈 챌린지! <i class="fa-solid fa-arrow-right"></i>
          </button>
        </div>
      </section>
    `;
  }

  function renderCardsAndQuizStageHtml(progress, shared) {
    const cards = shared.FLIP_CARDS || [];
    const basicQuiz = shared.ELEM_QUIZ || [];
    const thinkQuiz = shared.ELEM_THINKING_QUIZ || [];

    const flipHtml = cards
      .map((c, idx) => {
        const cid = getCardId(c, idx);
        const isMastered = progress.masteredCards.includes(cid);
        const isFlipped = Boolean(localState.flippedCards[cid]);
        return `
          <div class="qes-flip-wrap">
            <div class="qe-flip-card ${isFlipped ? "flipped" : ""}" role="button" tabindex="0" data-card-id="${esc(
          cid
        )}" aria-label="${esc(c.term)} 설명 카드 뒤집기">
              <div class="qe-flip-inner">
                <div class="qe-flip-face qe-flip-front">
                  <div class="qe-flip-emoji">${esc(c.emoji)}</div>
                  <div class="qe-flip-term">${esc(c.term)}</div>
                  <div class="qe-flip-hint"><i class="fa-solid fa-rotate"></i> 눌러서 비밀 보기</div>
                </div>
                <div class="qe-flip-face qe-flip-back">
                  <div class="qe-flip-back-title">${esc(c.emoji)} ${esc(c.term)}</div>
                  <div class="qe-flip-back-metaphor">"${esc(c.metaphor)}"</div>
                  <div class="qe-flip-back-example">${esc(c.example)}</div>
                </div>
              </div>
            </div>
            <button type="button" class="qes-master-btn ${isMastered ? "is-mastered" : ""}" data-master-card="${esc(
          cid
        )}">
              ${isMastered ? "✅ 외웠어요! (마스터 완료)" : "💡 알겠어요! 외웠어요 (+15 XP)"}
            </button>
          </div>
        `;
      })
      .join("");

    const activeSet = localState.activeQuizSet;
    const basicOk = Object.values(progress.quizAnswers).filter((v) => v === true).length;
    const thinkOk = Object.values(progress.thinkingAnswers).filter((v) => v === true).length;

    const basicCardsHtml = basicQuiz
      .map((q) => {
        const ansState = progress.quizAnswers[q.id];
        const answered = ansState !== undefined;
        const isRight = ansState === true;
        const hintOpen = Boolean(localState.hintsOpen[q.id]);
        return `
          <article class="qe-quiz-card" data-qtype="basic" data-qid="${esc(q.id)}">
            <div class="qes-q-top">
              <span class="qes-q-xp">+20 XP</span>
              <button type="button" class="qes-hint-btn" data-hint-id="${esc(q.id)}">
                💡 ${hintOpen ? "힌트 닫기" : "힌트 보기"}
              </button>
            </div>
            <p class="qe-quiz-q">${esc(q.question)}</p>
            ${hintOpen ? `<div class="qes-hint-box">${esc(QUIZ_HINTS[q.id] || "카드를 다시 한 번 살펴보세요!")}</div>` : ""}
            <div class="qe-quiz-options">
              ${q.options
                .map((opt, idx) => {
                  let cls = "";
                  if (answered) {
                    if (isRight && idx === q.answer) cls = "is-correct";
                    else if (!isRight && localState.wrongSelections[q.id] === idx) cls = "is-wrong";
                  }
                  return `<button type="button" class="qe-quiz-opt ${cls}" data-qtype="basic" data-qid="${esc(
                    q.id
                  )}" data-idx="${idx}" ${answered ? "disabled" : ""}>${idx + 1}. ${esc(opt)}</button>`;
                })
                .join("")}
            </div>
            <div class="qe-quiz-feedback ${answered ? `show ${isRight ? "correct" : "wrong"}` : ""}">
              ${
                answered
                  ? isRight
                    ? `<span>✅ ${esc(q.explanation)}</span>`
                    : `<span>💡 아쉬워요! ${esc(QUIZ_HINTS[q.id] || "카드를 다시 살펴보고 한 번 더 도전해 보세요!")}</span>`
                  : ""
              }
            </div>
            ${
              answered && !isRight
                ? `<button type="button" class="qes-retry-q-btn" data-retry-qtype="basic" data-retry-qid="${esc(
                    q.id
                  )}"><i class="fa-solid fa-rotate-left"></i> 이 문제 다시 풀기</button>`
                : ""
            }
          </article>
        `;
      })
      .join("");

    const thinkCardsHtml = thinkQuiz
      .map((q) => {
        const ansState = progress.thinkingAnswers[q.id];
        const answered = ansState !== undefined;
        const isRight = ansState === true;
        const hintOpen = Boolean(localState.hintsOpen[q.id]);
        return `
          <article class="qe-tq-card" data-qtype="thinking" data-qid="${esc(q.id)}">
            <div class="qes-q-top">
              <span class="qe-tq-tag">${esc(q.tag)} · +30 XP</span>
              <button type="button" class="qes-hint-btn" data-hint-id="${esc(q.id)}">
                💡 ${hintOpen ? "힌트 닫기" : "힌트 보기"}
              </button>
            </div>
            <p class="qe-tq-q">${esc(q.question)}</p>
            ${hintOpen ? `<div class="qes-hint-box">${esc(QUIZ_HINTS[q.id] || "차근차근 계산해 보세요!")}</div>` : ""}
            <div class="qe-tq-options">
              ${q.options
                .map((opt, idx) => {
                  let cls = "";
                  if (answered) {
                    if (isRight && idx === q.answer) cls = "is-correct";
                    else if (!isRight && localState.wrongSelections[q.id] === idx) cls = "is-wrong";
                  }
                  return `<button type="button" class="qe-tq-opt ${cls}" data-qtype="thinking" data-qid="${esc(
                    q.id
                  )}" data-idx="${idx}" ${answered ? "disabled" : ""}>${idx + 1}. ${esc(opt)}</button>`;
                })
                .join("")}
            </div>
            <div class="qe-tq-feedback ${answered ? `show ${isRight ? "correct" : "wrong"}` : ""}">
              ${
                answered
                  ? isRight
                    ? `<strong>✅ 정답이에요!</strong> ${esc(q.explanation)}`
                    : `<strong>💡 조금 아쉬워요!</strong> ${esc(QUIZ_HINTS[q.id] || "차근차근 다시 계산해 보세요!")}`
                  : ""
              }
            </div>
            ${
              answered && !isRight
                ? `<button type="button" class="qes-retry-q-btn" data-retry-qtype="thinking" data-retry-qid="${esc(
                    q.id
                  )}"><i class="fa-solid fa-rotate-left"></i> 이 문제 다시 풀기</button>`
                : ""
            }
          </article>
        `;
      })
      .join("");

    return `
      <section class="qe-section qes-stage-panel">
        <div class="qe-section-header">
          <div class="qe-section-title-wrap">
            <span class="qe-section-icon" style="background: rgba(16, 185, 129, 0.16); color: #34d399;"><i class="fa-solid fa-layer-group"></i></span>
            <div>
              <h3 class="qe-section-title">3단계 · 🃏 초등 퀀트 용어 카드 (${progress.masteredCards.length}/${cards.length} 마스터)</h3>
              <p class="qe-section-desc">카드를 눌러 비유를 읽고, 이해했다면 아래 <strong>알겠어요! 외웠어요</strong> 버튼을 눌러 보세요.</p>
            </div>
          </div>
        </div>

        <div class="qe-flip-grid">${flipHtml}</div>

        <div class="qe-quiz-box">
          <div class="qe-quiz-header">
            <div class="qes-quiz-tabs" role="tablist" aria-label="퀴즈 종류 선택">
              <button type="button" class="qes-quiz-tab ${activeSet === "basic" ? "active" : ""}" data-quiz-set="basic">
                ⭐ 기초 용어 퀴즈 (${basicOk}/${basicQuiz.length})
              </button>
              <button type="button" class="qes-quiz-tab ${activeSet === "thinking" ? "active" : ""}" data-quiz-set="thinking">
                🧠 수학·사회 사고력 퀴즈 (${thinkOk}/${thinkQuiz.length})
              </button>
            </div>
            <button type="button" class="qe-quiz-reset-btn" id="qesQuizResetSetBtn">
              <i class="fa-solid fa-rotate-left"></i> 현재 퀴즈 다시 풀기
            </button>
          </div>

          <div class="qes-quiz-pane" style="display:${activeSet === "basic" ? "block" : "none"};">
            <div class="qe-quiz-list">${basicCardsHtml}</div>
          </div>

          <div class="qes-quiz-pane" style="display:${activeSet === "thinking" ? "block" : "none"};">
            <div class="qe-tq-grid">${thinkCardsHtml}</div>
          </div>
        </div>

        <div class="qes-next-bar">
          <button type="button" class="qes-next-btn" data-goto-stage="habits_reflect">
            마지막 단계: 🛡️ 투자 마음 습관 &amp; 한 줄 성찰! <i class="fa-solid fa-arrow-right"></i>
          </button>
        </div>
      </section>
    `;
  }

  function renderHabitsAndReflectStageHtml(progress, shared, biasMap) {
    const biases = shared.ELEM_BIAS_CHECKLIST || [];
    const checkedCount = biases.filter((b) => biasMap[b.id]).length;

    const habitsHtml = biases
      .map((b) => {
        const isDone = Boolean(biasMap[b.id]);
        const kidCopy = HABIT_KID_COPY[b.id] || { badge: "마음 습관", promise: b.guideTip };
        return `
          <article class="qes-habit-card ${isDone ? "is-done" : ""}">
            <div class="qes-habit-head">
              <span class="qes-habit-badge">${esc(kidCopy.badge)}</span>
              <h4>${esc(b.title)}</h4>
            </div>
            <div class="qes-habit-cols">
              <div class="qes-habit-box is-warn">
                <small>⚠️ 이런 실수를 조심해요!</small>
                <p>${esc(b.kidHabit)}</p>
              </div>
              <div class="qes-habit-box is-good">
                <small>🌱 나의 약속</small>
                <p>${esc(kidCopy.promise)}</p>
              </div>
            </div>
            <button type="button" class="qes-habit-btn ${isDone ? "is-done" : ""}" data-bias-toggle="${esc(b.id)}">
              ${isDone ? "✅ 나도 이렇게 약속했어요!" : "🤝 나도 이렇게 할래요! (+15 XP)"}
            </button>
          </article>
        `;
      })
      .join("");

    const reflectionsListHtml =
      progress.reflections.length === 0
        ? `<div class="qes-reflect-empty">아직 작성한 성찰이 없어요. 위 버튼이나 입력창에 오늘 깨달은 퀀트 비밀 한 줄을 남겨 보세요!</div>`
        : progress.reflections
            .slice()
            .reverse()
            .map(
              (r) => `
              <div class="qes-reflect-item">
                <div class="qes-reflect-item-top">
                  <span class="qes-reflect-tag">${esc(r.tag || "자유 성찰")}</span>
                  <span class="qes-reflect-date">${esc(r.date || "")}</span>
                  <button type="button" class="qes-reflect-del" data-del-reflect="${esc(r.id)}" title="성찰 삭제">
                    <i class="fa-solid fa-trash-can"></i>
                  </button>
                </div>
                <p class="qes-reflect-text">${esc(r.text)}</p>
              </div>
            `
            )
            .join("");

    return `
      <section class="qe-section qes-stage-panel">
        <div class="qe-section-header">
          <div class="qe-section-title-wrap">
            <span class="qe-section-icon" style="background: rgba(244, 63, 94, 0.16); color: #fb7185;"><i class="fa-solid fa-shield-heart"></i></span>
            <div>
              <h3 class="qe-section-title">4단계 · 🛡️ 흔들리지 않는 투자 마음 습관 (${checkedCount}/${biases.length})</h3>
              <p class="qe-section-desc">모의투자에서 흔히 빠지는 5가지 마음 함정을 피하는 나만의 약속을 체크해 보세요.</p>
            </div>
          </div>
        </div>

        <div class="qes-habit-grid">${habitsHtml}</div>

        <div class="qes-reflect-card">
          <div class="qes-reflect-head">
            <h4>✍️ 오늘 내가 깨달은 퀀트 비밀 한 줄</h4>
            <p>선생님과 부모님도 내가 무엇을 배웠는지 함께 볼 수 있어요! (저장 시 교사 수업실에 자동 공유)</p>
          </div>

          <div class="qes-reflect-prompts">
            ${REFLECTION_STARTERS.map(
              (st) => `
              <button type="button" class="qes-prompt-chip" data-fill-reflect="${esc(st)}">💬 ${esc(st)}</button>
            `
            ).join("")}
          </div>

          <div class="qes-reflect-form">
            <div class="qes-reflect-tags" role="radiogroup" aria-label="성찰 주제 태그">
              ${REFLECTION_TAGS.map(
                (t, i) => `
                <button type="button" class="qes-tag-pill ${i === 0 ? "active" : ""}" data-reflect-tag="${esc(t)}">#${esc(
                  t
                )}</button>
              `
              ).join("")}
            </div>
            <div class="qes-reflect-input-row">
              <textarea id="qesReflectInput" class="qes-reflect-input" rows="2" maxlength="160"
                placeholder="예: 눈사람 실험을 해보니 작은 용돈도 오래 굴리면 엄청 커진다는 걸 알았어요!"></textarea>
              <button type="button" id="qesReflectSubmitBtn" class="qes-reflect-submit">
                ✨ 비밀 저장하기 (+25 XP)
              </button>
            </div>
          </div>

          <div class="qes-reflect-list">${reflectionsListHtml}</div>
        </div>
      </section>
    `;
  }

  function renderTutorDrawerHtml() {
    return `
      <section class="qe-section qes-tutor-drawer">
        <div class="qes-tutor-bar">
          <div class="qe-section-title-wrap">
            <span class="qe-section-icon" style="background: rgba(139, 92, 246, 0.18); color: #c4b5fd; border-color: rgba(139, 92, 246, 0.35);"><i class="fa-solid fa-robot"></i></span>
            <div>
              <h3 class="qe-section-title">🤖 초등 맞춤형 AI 퀀트 튜터</h3>
              <p class="qe-section-desc">궁금한 용어나 눈사람 실험 결과를 친절하게 물어보세요!</p>
            </div>
          </div>
          <button type="button" class="qes-tutor-toggle" id="qesTutorToggleBtn" aria-expanded="${
            localState.tutorOpen ? "true" : "false"
          }">
            ${localState.tutorOpen ? '<i class="fa-solid fa-chevron-up"></i> 튜터 접기' : '<i class="fa-solid fa-comments"></i> 튜터에게 물어보기'}
          </button>
        </div>
        <div class="qes-tutor-body" id="qesTutorBody" style="display:${localState.tutorOpen ? "block" : "none"};">
          <div id="eduElemAiChatContainer"></div>
        </div>
      </section>
    `;
  }

  function renderSnowmanVisuals(containerEl, shared, commitExperiment) {
    const monthlyEl = containerEl.querySelector("#qeMonthlyInput");
    const yearsEl = containerEl.querySelector("#qeYearsInput");
    const rateEl = containerEl.querySelector("#qeRateInput");
    if (!monthlyEl || !yearsEl || !rateEl) return;

    const monthly = Math.min(100000, Math.max(5000, Number(monthlyEl.value) || 20000));
    const years = Math.min(20, Math.max(1, Number(yearsEl.value) || 10));
    const rate = Math.min(12, Math.max(2, Number(rateEl.value) || 7));

    const data = shared.computeCompoundSeries(monthly, years, rate);

    const prinValEl = containerEl.querySelector("#qeSumPrincipal");
    const prinSubEl = containerEl.querySelector("#qeSumPrincipalSub");
    const snowValEl = containerEl.querySelector("#qeSumSnowman");
    const snowSubEl = containerEl.querySelector("#qeSumSnowmanSub");
    const gainValEl = containerEl.querySelector("#qeSumGain");
    const gainSubEl = containerEl.querySelector("#qeSumGainSub");
    const emojiEl = containerEl.querySelector("#qesSnowmanEmoji");
    const scaleTextEl = containerEl.querySelector("#qesSnowmanScaleText");

    if (prinValEl) prinValEl.textContent = shared.formatWon(data.finalPrincipal);
    if (prinSubEl) prinSubEl.textContent = `${shared.formatWon(monthly)} × ${years * 12}개월 저축`;
    if (snowValEl) snowValEl.textContent = shared.formatWon(data.finalTotal);
    if (snowSubEl) snowSubEl.textContent = `연 ${rate}% 눈사람 굴리기 (${years}년 후)`;
    if (gainValEl) gainValEl.textContent = `+${shared.formatWon(data.gain)}`;
    if (gainSubEl) gainSubEl.textContent = `원금 대비 ${data.multiple.toFixed(2)}배 눈덩이 성장!`;

    if (emojiEl && scaleTextEl) {
      const m = data.multiple;
      let snowCount = 1;
      let rankMsg = "작은 눈덩이가 굴러가기 시작했어요!";
      if (m >= 3.0) {
        snowCount = 4;
        rankMsg = `우와! 원금의 ${m.toFixed(2)}배! 거대한 초대형 눈사람 성이 완성됐어요!`;
      } else if (m >= 2.0) {
        snowCount = 3;
        rankMsg = `멋져요! 원금의 ${m.toFixed(2)}배! 눈덩이가 2배 넘게 불어났어요!`;
      } else if (m >= 1.4) {
        snowCount = 2;
        rankMsg = `쑥쑥 자라는 중! 원금의 ${m.toFixed(2)}배로 눈사람이 커졌어요!`;
      }
      emojiEl.textContent = "⛄".repeat(snowCount);
      scaleTextEl.textContent = rankMsg;
    }

    const canvas = containerEl.querySelector("#qeSnowmanChart");
    if (canvas && typeof Chart !== "undefined") {
      const existing = typeof Chart.getChart === "function" ? Chart.getChart(canvas) : null;
      if (existing) {
        existing.data.labels = data.labels;
        existing.data.datasets[0].data = data.principalSeries;
        existing.data.datasets[1].data = data.compoundSeries;
        existing.update();
      } else {
        new Chart(canvas.getContext("2d"), {
          type: "bar",
          data: {
            labels: data.labels,
            datasets: [
              {
                type: "bar",
                label: "그냥 저금통 (원금 합계)",
                data: data.principalSeries,
                backgroundColor: "rgba(148, 163, 184, 0.45)",
                borderColor: "rgba(148, 163, 184, 0.85)",
                borderWidth: 1,
                borderRadius: 5,
                order: 2,
              },
              {
                type: "line",
                label: "복리 눈사람 (최종 자산)",
                data: data.compoundSeries,
                borderColor: "#38bdf8",
                backgroundColor: "rgba(56, 189, 248, 0.16)",
                borderWidth: 3,
                pointRadius: 3.5,
                pointBackgroundColor: "#6ee7b7",
                fill: true,
                tension: 0.28,
                order: 1,
              },
            ],
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: { mode: "index", intersect: false },
            plugins: {
              legend: {
                labels: { color: "#e2e8f0", font: { size: 12, weight: "600" } },
              },
              tooltip: {
                callbacks: {
                  label: (ctx) => `${ctx.dataset.label}: ${shared.formatWon(ctx.parsed.y)}`,
                },
              },
            },
            scales: {
              x: {
                ticks: { color: "#94a3b8", font: { size: 11 } },
                grid: { color: "rgba(148, 163, 184, 0.08)" },
              },
              y: {
                ticks: {
                  color: "#94a3b8",
                  font: { size: 11 },
                  callback: (v) => {
                    if (v >= 10000) return `${Math.round(v / 10000).toLocaleString("ko-KR")}만원`;
                    return `${v.toLocaleString("ko-KR")}원`;
                  },
                },
                grid: { color: "rgba(148, 163, 184, 0.12)" },
              },
            },
          },
        });
      }
    }

    if (commitExperiment) {
      const p = normalizeProgress(shared.getStudentProgress());
      const nextRuns = p.snowmanRuns + 1;
      saveWithXp(
        shared,
        containerEl,
        {
          snowmanRuns: nextRuns,
          lastSnowman: {
            monthly,
            years,
            rate,
            finalTotal: data.finalTotal,
            multiple: Number(data.multiple.toFixed(2)),
          },
        },
        p.snowmanRuns === 0 ? "눈사람 첫 실험 성공! (+20 XP)" : ""
      );
    }
  }

  function mountTutorIfNeeded(containerEl, shared) {
    const chatHost = containerEl.querySelector("#eduElemAiChatContainer");
    if (!chatHost || typeof shared.mountElemAiTutor !== "function") return;
    if (chatHost.dataset.mounted === "1") return;
    chatHost.dataset.mounted = "1";
    shared.mountElemAiTutor("eduElemAiChatContainer", () => {
      const p = normalizeProgress(shared.getStudentProgress());
      const m = containerEl.querySelector("#qeMonthlyInput")?.value || p.lastSnowman.monthly || "20000";
      const y = containerEl.querySelector("#qeYearsInput")?.value || p.lastSnowman.years || "10";
      const r = containerEl.querySelector("#qeRateInput")?.value || p.lastSnowman.rate || "7";
      const prin = containerEl.querySelector("#qeSumPrincipal")?.textContent || "-";
      const snow = containerEl.querySelector("#qeSumSnowman")?.textContent || "-";
      return [
        "[대상: 초등 4~6학년 학생 탐험가 · 2022 개정 교육과정 연계]",
        "답변 스타일: 초등학생이 이해하기 쉬운 일상 비유(용돈, 과자, 눈사람 등)와 따뜻한 존댓말로 4문장 이내로 설명하세요.",
        `현재 학생 탐험가 레벨/XP: ${p.xp} XP, 완료 미션 ${p.completedMissions.length}개, 외운 카드 ${p.masteredCards.length}개`,
        `복리 눈사람 시뮬레이터 설정: 매월 ${m}원, 기간 ${y}년, 연평균 수익률 ${r}% (저금통 ${prin} vs 눈사람 ${snow})`,
      ].join("\n");
    });
  }

  function bindStageEvents(containerEl, shared) {
    // 1) 스테이지 탭 전환
    containerEl.querySelectorAll(".qes-stage-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextStage = btn.getAttribute("data-stage");
        if (!nextStage) return;
        saveWithXp(shared, containerEl, { activeStage: nextStage }, "");
        render(containerEl, shared);
      });
    });

    // 다음 단계 이동 CTA
    containerEl.querySelectorAll("[data-goto-stage]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextStage = btn.getAttribute("data-goto-stage");
        if (!nextStage) return;
        saveWithXp(shared, containerEl, { activeStage: nextStage }, "");
        render(containerEl, shared);
        containerEl.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });

    // 2) 미션 점프 & 완료 체크
    containerEl.querySelectorAll("[data-qe-jump]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (typeof shared.launchQuantEduMission !== "function") return;
        const tabId = btn.getAttribute("data-qe-jump");
        const scrollSel = btn.getAttribute("data-qe-scroll") || null;
        const stepLabel = btn.getAttribute("data-qe-step") || "";
        const titleText = btn.getAttribute("data-qe-title") || "";
        const missionText = btn.getAttribute("data-qe-mission") || "";
        shared.launchQuantEduMission({
          level: "초등",
          lessonTitle: titleText ? `${stepLabel} | ${titleText}` : stepLabel,
          missionText,
          targetTabId: tabId,
          targetAnchorId: scrollSel,
        });
      });
    });

    containerEl.querySelectorAll("[data-mission-step]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const step = btn.getAttribute("data-mission-step");
        if (!step) return;
        const p = normalizeProgress(shared.getStudentProgress());
        const exists = p.completedMissions.includes(step);
        const nextList = exists
          ? p.completedMissions.filter((s) => s !== step)
          : [...p.completedMissions, step];
        saveWithXp(
          shared,
          containerEl,
          { completedMissions: nextList },
          exists ? "" : `${step} 미션 완료! (+25 XP)`
        );
        render(containerEl, shared);
      });
    });

    // 게임 바로가기
    containerEl.querySelectorAll("[data-game-sub]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.getAttribute("data-game-sub");
        if (key && typeof shared.switchElemSubTab === "function") {
          shared.switchElemSubTab(key);
        }
      });
    });

    // 3) 복리 눈사람 시뮬레이터
    const pairs = [
      ["qeMonthlySlider", "qeMonthlyInput"],
      ["qeYearsSlider", "qeYearsInput"],
      ["qeRateSlider", "qeRateInput"],
    ];
    const scheduleSnowmanCommit = () => {
      if (localState.snowmanCommitTimer) clearTimeout(localState.snowmanCommitTimer);
      localState.snowmanCommitTimer = setTimeout(() => {
        renderSnowmanVisuals(containerEl, shared, true);
      }, 350);
    };

    pairs.forEach(([sliderId, inputId]) => {
      const slider = containerEl.querySelector(`#${sliderId}`);
      const input = containerEl.querySelector(`#${inputId}`);
      if (!slider || !input) return;
      slider.addEventListener("input", () => {
        input.value = slider.value;
        renderSnowmanVisuals(containerEl, shared, false);
        scheduleSnowmanCommit();
      });
      input.addEventListener("input", () => {
        slider.value = input.value;
        renderSnowmanVisuals(containerEl, shared, false);
        scheduleSnowmanCommit();
      });
    });

    containerEl.querySelectorAll(".qes-preset-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        const m = chip.getAttribute("data-snow-monthly");
        const y = chip.getAttribute("data-snow-years");
        const r = chip.getAttribute("data-snow-rate");
        const mIn = containerEl.querySelector("#qeMonthlyInput");
        const mSl = containerEl.querySelector("#qeMonthlySlider");
        const yIn = containerEl.querySelector("#qeYearsInput");
        const ySl = containerEl.querySelector("#qeYearsSlider");
        const rIn = containerEl.querySelector("#qeRateInput");
        const rSl = containerEl.querySelector("#qeRateSlider");
        if (mIn && mSl) mIn.value = mSl.value = m;
        if (yIn && ySl) yIn.value = ySl.value = y;
        if (rIn && rSl) rIn.value = rSl.value = r;
        renderSnowmanVisuals(containerEl, shared, true);
      });
    });

    // 눈사람 빠른 성찰 저장
    containerEl.querySelectorAll("[data-quick-reflect]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const text = btn.getAttribute("data-quick-reflect");
        if (!text) return;
        const p = normalizeProgress(shared.getStudentProgress());
        const already = p.reflections.some((r) => r.text === text);
        if (already) {
          showCelebrationToast(containerEl, "이미 성찰 노트에 기록된 멋진 발견이에요!");
          return;
        }
        const entry = {
          id: `ref_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
          date: new Date().toLocaleDateString("ko-KR"),
          tag: "복리 눈사람",
          text,
        };
        saveWithXp(
          shared,
          containerEl,
          { reflections: [...p.reflections, entry] },
          "성찰 노트에 저장했어요! (+25 XP)"
        );
      });
    });

    // 4) 용어 플립 카드 + 마스터리 토글
    containerEl.querySelectorAll(".qe-flip-card").forEach((card) => {
      const cid = card.getAttribute("data-card-id");
      const toggleFlip = () => {
        const isFlipped = card.classList.toggle("flipped");
        if (cid) localState.flippedCards[cid] = isFlipped;
      };
      card.addEventListener("click", toggleFlip);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggleFlip();
        }
      });
    });

    containerEl.querySelectorAll("[data-master-card]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const cid = btn.getAttribute("data-master-card");
        if (!cid) return;
        const p = normalizeProgress(shared.getStudentProgress());
        const exists = p.masteredCards.includes(cid);
        const nextList = exists
          ? p.masteredCards.filter((id) => id !== cid)
          : [...p.masteredCards, cid];
        saveWithXp(
          shared,
          containerEl,
          { masteredCards: nextList },
          exists ? "" : "용어 카드 마스터! (+15 XP)"
        );
        render(containerEl, shared);
      });
    });

    // 5) 퀴즈 세트 전환, 힌트, 정답 체크, 개별 재도전, 전체 초기화
    containerEl.querySelectorAll("[data-quiz-set]").forEach((tab) => {
      tab.addEventListener("click", () => {
        localState.activeQuizSet = tab.getAttribute("data-quiz-set") || "basic";
        render(containerEl, shared);
      });
    });

    containerEl.querySelectorAll("[data-hint-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const qid = btn.getAttribute("data-hint-id");
        if (!qid) return;
        localState.hintsOpen[qid] = !localState.hintsOpen[qid];
        render(containerEl, shared);
      });
    });

    const handleQuizAnswer = (qType, qId, chosenIdx) => {
      const list = qType === "basic" ? shared.ELEM_QUIZ || [] : shared.ELEM_THINKING_QUIZ || [];
      const item = list.find((q) => q.id === qId);
      if (!item) return;

      const p = normalizeProgress(shared.getStudentProgress());
      const mapKey = qType === "basic" ? "quizAnswers" : "thinkingAnswers";
      const map = { ...p[mapKey] };
      if (map[qId] !== undefined) return;

      const isCorrect = chosenIdx === item.answer;
      if (isCorrect) delete localState.wrongSelections[qId];
      else localState.wrongSelections[qId] = chosenIdx;
      map[qId] = isCorrect;
      const xpReward = qType === "basic" ? 20 : 30;
      saveWithXp(
        shared,
        containerEl,
        { [mapKey]: map },
        isCorrect ? `정답이에요! (+${xpReward} XP)` : "아쉬워요! 풀이를 보고 다시 도전해 봐요!"
      );
      render(containerEl, shared);
    };

    containerEl.querySelectorAll(".qe-quiz-opt, .qe-tq-opt").forEach((optBtn) => {
      optBtn.addEventListener("click", () => {
        const qType = optBtn.getAttribute("data-qtype");
        const qId = optBtn.getAttribute("data-qid");
        const idx = Number(optBtn.getAttribute("data-idx"));
        handleQuizAnswer(qType, qId, idx);
      });
    });

    containerEl.querySelectorAll("[data-retry-qid]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const qType = btn.getAttribute("data-retry-qtype");
        const qId = btn.getAttribute("data-retry-qid");
        const p = normalizeProgress(shared.getStudentProgress());
        const mapKey = qType === "basic" ? "quizAnswers" : "thinkingAnswers";
        const map = { ...p[mapKey] };
        delete map[qId];
        delete localState.wrongSelections[qId];
        saveWithXp(shared, containerEl, { [mapKey]: map }, "");
        render(containerEl, shared);
      });
    });

    const resetSetBtn = containerEl.querySelector("#qesQuizResetSetBtn");
    if (resetSetBtn) {
      resetSetBtn.addEventListener("click", () => {
        const mapKey = localState.activeQuizSet === "basic" ? "quizAnswers" : "thinkingAnswers";
        const qList = localState.activeQuizSet === "basic" ? shared.ELEM_QUIZ || [] : shared.ELEM_THINKING_QUIZ || [];
        qList.forEach((q) => {
          delete localState.wrongSelections[q.id];
          delete localState.hintsOpen[q.id];
        });
        saveWithXp(shared, containerEl, { [mapKey]: {} }, "퀴즈를 처음부터 다시 풀어요!");
        render(containerEl, shared);
      });
    }

    // 6) 투자 마음 습관 (shared biasMap과 연동)
    containerEl.querySelectorAll("[data-bias-toggle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const bid = btn.getAttribute("data-bias-toggle");
        if (!bid || typeof shared.getBiasChecks !== "function" || typeof shared.saveBiasChecks !== "function") return;
        const map = { ...(shared.getBiasChecks() || {}) };
        const nextVal = !map[bid];
        map[bid] = nextVal;
        localState.isSelfSaving = true;
        try {
          shared.saveBiasChecks(map);
        } finally {
          localState.isSelfSaving = false;
        }
        saveWithXp(shared, containerEl, {}, nextVal ? "멋진 투자 마음 습관 약속! (+15 XP)" : "");
        render(containerEl, shared);
      });
    });

    // 7) 나만의 한 줄 성찰 작성/삭제
    let selectedTag = REFLECTION_TAGS[0];
    containerEl.querySelectorAll("[data-reflect-tag]").forEach((pill) => {
      pill.addEventListener("click", () => {
        selectedTag = pill.getAttribute("data-reflect-tag") || REFLECTION_TAGS[0];
        containerEl.querySelectorAll("[data-reflect-tag]").forEach((el) => {
          el.classList.toggle("active", el === pill);
        });
      });
    });

    containerEl.querySelectorAll("[data-fill-reflect]").forEach((chip) => {
      chip.addEventListener("click", () => {
        const input = containerEl.querySelector("#qesReflectInput");
        if (input) {
          input.value = chip.getAttribute("data-fill-reflect") || "";
          input.focus();
        }
      });
    });

    const submitReflectBtn = containerEl.querySelector("#qesReflectSubmitBtn");
    if (submitReflectBtn) {
      submitReflectBtn.addEventListener("click", () => {
        const input = containerEl.querySelector("#qesReflectInput");
        const text = (input ? input.value : "").trim();
        if (!text) {
          showCelebrationToast(containerEl, "깨달은 내용을 한 줄만 입력해 주세요!");
          if (input) input.focus();
          return;
        }
        const p = normalizeProgress(shared.getStudentProgress());
        const entry = {
          id: `ref_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
          date: new Date().toLocaleDateString("ko-KR"),
          tag: selectedTag,
          text,
        };
        saveWithXp(
          shared,
          containerEl,
          { reflections: [...p.reflections, entry] },
          "오늘의 퀀트 비밀 한 줄을 저장했어요! (+25 XP)"
        );
        render(containerEl, shared);
      });
    }

    containerEl.querySelectorAll("[data-del-reflect]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const rid = btn.getAttribute("data-del-reflect");
        const p = normalizeProgress(shared.getStudentProgress());
        const nextList = p.reflections.filter((r) => r.id !== rid);
        saveWithXp(shared, containerEl, { reflections: nextList }, "");
        render(containerEl, shared);
      });
    });

    // 8) AI 튜터 토글
    const tutorToggle = containerEl.querySelector("#qesTutorToggleBtn");
    const tutorBody = containerEl.querySelector("#qesTutorBody");
    if (tutorToggle && tutorBody) {
      tutorToggle.addEventListener("click", () => {
        localState.tutorOpen = !localState.tutorOpen;
        tutorBody.style.display = localState.tutorOpen ? "block" : "none";
        tutorToggle.setAttribute("aria-expanded", localState.tutorOpen ? "true" : "false");
        tutorToggle.innerHTML = localState.tutorOpen
          ? '<i class="fa-solid fa-chevron-up"></i> 튜터 접기'
          : '<i class="fa-solid fa-comments"></i> 튜터에게 물어보기';
        if (localState.tutorOpen) {
          mountTutorIfNeeded(containerEl, shared);
        }
      });
    }
  }

  function render(containerEl, passedShared) {
    if (!containerEl) return;
    const shared = getShared(passedShared);
    if (!shared) return;

    localState.lastContainer = containerEl;
    localState.lastShared = shared;

    if (typeof shared.destroyChart === "function") {
      shared.destroyChart("qeSnowmanChart");
    }
    if (localState.snowmanCommitTimer) {
      clearTimeout(localState.snowmanCommitTimer);
      localState.snowmanCommitTimer = null;
    }

    const progress = normalizeProgress(shared.getStudentProgress());
    const biasMap = typeof shared.getBiasChecks === "function" ? shared.getBiasChecks() || {} : {};
    progress.xp = computeXp(progress, biasMap);

    if (Object.keys(progress.quizAnswers).length === 0 && Object.keys(progress.thinkingAnswers).length === 0) {
      localState.wrongSelections = {};
    }

    let stageHtml = "";
    if (progress.activeStage === "missions") {
      stageHtml = renderMissionsStageHtml(progress, shared);
    } else if (progress.activeStage === "snowman") {
      stageHtml = renderSnowmanStageHtml(progress);
    } else if (progress.activeStage === "cards_quiz") {
      stageHtml = renderCardsAndQuizStageHtml(progress, shared);
    } else {
      stageHtml = renderHabitsAndReflectStageHtml(progress, shared, biasMap);
    }

    containerEl.innerHTML = `
      <div class="qe-container qes-shell">
        ${renderHudHtml(progress, shared, biasMap)}
        ${stageHtml}
        ${renderTutorDrawerHtml()}
      </div>
    `;

    bindStageEvents(containerEl, shared);

    if (progress.activeStage === "snowman") {
      renderSnowmanVisuals(containerEl, shared, false);
    }
    if (localState.tutorOpen) {
      mountTutorIfNeeded(containerEl, shared);
    }

    if (!localState.boundListener) {
      localState.boundListener = true;
      window.addEventListener("qe-student-progress-updated", () => {
        if (localState.isSelfSaving) return;
        const latest = normalizeProgress(
          localState.lastShared && typeof localState.lastShared.getStudentProgress === "function"
            ? localState.lastShared.getStudentProgress()
            : {}
        );
        if (
          latest.xp === 0 &&
          latest.completedMissions.length === 0 &&
          latest.masteredCards.length === 0 &&
          Object.keys(latest.quizAnswers).length === 0 &&
          Object.keys(latest.thinkingAnswers).length === 0 &&
          latest.snowmanRuns === 0 &&
          latest.reflections.length === 0
        ) {
          localState.hintsOpen = {};
          localState.wrongSelections = {};
          localState.flippedCards = {};
        }
        if (localState.lastContainer && document.body.contains(localState.lastContainer)) {
          const style = window.getComputedStyle(localState.lastContainer);
          if (style.display !== "none") {
            render(localState.lastContainer, localState.lastShared);
          }
        }
      });
    }
  }

  window.ElemStudentView = { render };
})();
