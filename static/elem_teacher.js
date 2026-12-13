/* ==========================================================================
   [퀀트교육연구소 - 초등] 교사 · 학부모 수업 워크벤치 (static/elem_teacher.js)
   Exposes: window.ElemTeacherView = { render(containerEl, shared) }
   ========================================================================== */
(function () {
  const LESSON_META_BY_STEP = {
    "1차시": {
      subjects: ["사회", "수학"],
      goal: "한 달 용돈을 소비·저축·투자의 비율(%)로 나누며 저축과 투자의 목적 차이를 이해한다.",
      promptQuestion: "이번 달 용돈 10,000원이 생긴다면 소비·저축·투자에 각각 몇 %씩 나누고 싶나요? 그렇게 나눈 이유는 무엇인가요?",
    },
    "2차시": {
      subjects: ["사회", "수학"],
      goal: "주식을 사면 소비자가 아니라 기업의 '작은 동업자(주인)'가 된다는 소유권 개념을 설명한다.",
      promptQuestion: "내가 매일 사 먹는 과자나 좋아하는 로봇 회사의 '작은 주인'이 된다면, 그 회사가 어떤 일을 잘하길 바랄까요?",
    },
    "3차시": {
      subjects: ["사회", "수학"],
      goal: "수요(사고 싶은 사람)와 공급(팔려는 사람)의 균형 변화가 시장 가격을 움직이는 원리를 탐구한다.",
      promptQuestion: "인기 포켓몬 카드나 한정판 운동화를 사고 싶은 친구가 갑자기 많아지면 가격은 왜 올라갈까요?",
    },
    "4차시": {
      subjects: ["수학"],
      goal: "주가의 +20%, +30%, -10% 등락을 백분율(%)과 10% 기준 암산 전략으로 정확히 계산한다.",
      promptQuestion: "1,000원짜리 주식이 +30% 오르려면 먼저 10%인 100원을 어떻게 활용하면 빠르게 암산할 수 있을까요?",
    },
    "5차시": {
      subjects: ["수학", "사회"],
      goal: "'적중 확률 80%' 정보에도 20%의 반전 가능성이 있음을 이해하고 현금 비중을 남기는 습관을 기른다.",
      promptQuestion: "일기예보에서 비 올 확률이 80%라고 할 때, 왜 100%라고 말하지 않을까요? 투자에서도 20% 반전에 대비하려면 어떻게 해야 할까요?",
    },
    "6차시": {
      subjects: ["수학"],
      goal: "꺾은선그래프의 기울기와 고점·저점을 읽고 반복되는 계절성 추세를 데이터로 확인한다.",
      promptQuestion: "하루하루 오르내리는 작은 흔들림과 한 달 전체의 큰 방향(추세선) 중 어떤 것을 보고 판단하는 게 더 안정적일까요?",
    },
    "7차시": {
      subjects: ["수학", "사회"],
      goal: "한 종목 몰빵과 4개 업종 25% 분산투자의 평균 수익률과 위험 감소 효과를 비교한다.",
      promptQuestion: "달걀을 한 바구니에만 담았을 때와 네 바구니에 나누어 담았을 때, 한 바구니가 떨어지면 어떤 차이가 생길까요?",
    },
    "8차시": {
      subjects: ["수학"],
      goal: "단리 저금통과 복리 눈사람의 시간 경과에 따른 자산 격차를 그래프와 비율 누적으로 설명한다.",
      promptQuestion: "눈사람을 10년 굴릴 때보다 20년 굴릴 때 하늘색 곡선이 훨씬 가파르게 커지는 이유는 무엇일까요?",
    },
    "9차시": {
      subjects: ["사회"],
      goal: "한정된 자원으로 하나를 선택할 때 포기해야 하는 '기회비용'을 따져 합리적으로 결정한다.",
      promptQuestion: "지금 당장 2,000원으로 간식을 사 먹으면, 미래의 어떤 기회비용을 포기하게 되는 걸까요?",
    },
    "10차시": {
      subjects: ["사회", "실과", "창체"],
      goal: "군집 행동(뇌동매매)과 조급함 같은 행동재무학 편향을 점검하고 '매수 전 3초 원칙'을 세운다.",
      promptQuestion: "친구가 '이 주식 무조건 오른대!'라고 말할 때, 바로 따라 사기 전에 스스로에게 던져야 할 1가지 질문은 무엇일까요?",
    },
    "11차시": {
      subjects: ["수학", "사회", "창체"],
      goal: "모둠 활동에서 현금 흐름(월급·배당), 액면분할, 분산투자 보너스를 균형 있게 운용한다.",
      promptQuestion: "주가 2,500C 주식이 액면분할되어 주가가 절반, 주식 수가 2배가 되면 내 총자산 가치는 변할까요?",
    },
    "12차시": {
      subjects: ["수학", "사회", "창체"],
      goal: "최종 포트폴리오 결과를 자료로 정리해 발표하고 가장 잘한 선택과 아쉬운 선택을 성찰한다.",
      promptQuestion: "이번 탐험에서 수익률보다 더 자랑하고 싶은 나의 '원칙 지킨 선택' 한 가지는 무엇인가요?",
    },
  };

  const SUBJECT_FILTERS = [
    { key: "all", label: "전체 (12차시)" },
    { key: "수학", label: "📐 수학" },
    { key: "사회", label: "🏛️ 사회" },
    { key: "실과", label: "💻 실과" },
    { key: "창체", label: "🌱 창체·실전" },
  ];

  const state = {
    containerEl: null,
    shared: null,
    subjectFilter: "all",
    searchQuery: "",
    openSteps: new Set(["1차시", "2차시"]),
    insightOpen: false,
    insightTab: "evidence",
    timerTotalSec: 600,
    timerRemainSec: 600,
    timerRunning: false,
    timerFinished: false,
    timerIntervalId: null,
    confirmResetPending: false,
    progressNotice: "",
    modalLessons: [],
    modalTitle: "",
    modalOpen: false,
    progressEventBound: false,
  };

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function clearTimerInterval() {
    if (state.timerIntervalId !== null) {
      clearInterval(state.timerIntervalId);
      state.timerIntervalId = null;
    }
  }

  function playGentleChime() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(587.33, ctx.currentTime);
      osc.frequency.setValueAtTime(880, ctx.currentTime + 0.16);
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.48);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.5);
    } catch (_) {}
  }

  function formatTimerMMSS(totalSec) {
    const safe = Math.max(0, Math.floor(totalSec));
    const m = Math.floor(safe / 60);
    const s = safe % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function isAnswerCorrect(val) {
    if (val === true) return true;
    if (val && typeof val === "object" && val.correct === true) return true;
    return false;
  }

  function getLessonMeta(item) {
    const fallback = LESSON_META_BY_STEP[item.step] || {};
    const subjects = fallback.subjects ? fallback.subjects.slice() : [];
    if (subjects.length === 0 && Array.isArray(item.standards)) {
      const joined = item.standards.join(" ");
      if (joined.includes("수")) subjects.push("수학");
      if (joined.includes("사")) subjects.push("사회");
      if (joined.includes("실")) subjects.push("실과");
    }
    if (subjects.length === 0) subjects.push("창체");
    return {
      subjects,
      goal: fallback.goal || item.activity,
      promptQuestion: fallback.promptQuestion || item.teacherTip,
    };
  }

  function getFilteredCurriculum(shared) {
    const list = Array.isArray(shared.ELEM_CURRICULUM_12) ? shared.ELEM_CURRICULUM_12 : [];
    const q = state.searchQuery.trim().toLowerCase();
    return list.filter((item) => {
      const meta = getLessonMeta(item);
      if (state.subjectFilter !== "all" && !meta.subjects.includes(state.subjectFilter)) {
        return false;
      }
      if (!q) return true;
      const haystack = [
        item.step,
        item.unit,
        item.title,
        meta.goal,
        meta.promptQuestion,
        ...(item.standards || []),
        item.activity,
        item.gameMission,
        item.teacherTip,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }

  function buildLessonMarkdown(item) {
    const meta = getLessonMeta(item);
    return [
      `### ${item.step} [${item.unit}] ${item.title}`,
      `- **교과 연계**: ${meta.subjects.join(" · ")}`,
      `- **학습 목표**: ${meta.goal}`,
      `- **2022 개정 성취기준**: ${(item.standards || []).join(", ")}`,
      `- **주요 수업 활동**: ${item.activity}`,
      `- **퀀트 스타즈 보드게임 미션**: ${item.gameMission}`,
      `- **추천 발문 질문**: "${meta.promptQuestion}"`,
      `- **교사·학부모 발문 팁**: ${item.teacherTip}`,
    ].join("\n");
  }

  function buildCurriculumMarkdown(lessons, headingTitle) {
    const header = [
      `# ${headingTitle || "2022 개정 교육과정 초등 4~6학년 퀀트 수업 지도안"}`,
      `> 생성일: ${new Date().toLocaleDateString("ko-KR")} | 대상: 초등 4~6학년`,
      "",
    ];
    return header.concat(lessons.map(buildLessonMarkdown)).join("\n\n---\n\n");
  }

  function copyTextToClipboard(text, btnEl, labelWhenCopied) {
    const done = () => {
      if (!btnEl) return;
      if (!btnEl.dataset.origHtml) {
        btnEl.dataset.origHtml = btnEl.innerHTML;
      }
      btnEl.innerHTML = `<i class="fa-solid fa-check"></i> ${labelWhenCopied || "복사됨!"}`;
      btnEl.classList.add("is-copied");
      clearTimeout(Number(btnEl.dataset.copyTimerId || 0));
      const tid = setTimeout(() => {
        if (btnEl.dataset.origHtml) {
          btnEl.innerHTML = btnEl.dataset.origHtml;
        }
        btnEl.classList.remove("is-copied");
      }, 1600);
      btnEl.dataset.copyTimerId = String(tid);
    };

    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, done));
    } else {
      fallbackCopy(text, done);
    }
  }

  function fallbackCopy(text, onDone) {
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      ta.style.left = "-9999px";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      if (onDone) onDone();
    } catch (_) {}
  }

  function getLevelInfo(xp) {
    const safeXp = Math.max(0, Number(xp) || 0);
    if (safeXp >= 400) return { level: 5, title: "전설의 퀀트 마스터" };
    if (safeXp >= 280) return { level: 4, title: "분산투자 대장" };
    if (safeXp >= 170) return { level: 3, title: "눈사람 마법사" };
    if (safeXp >= 80) return { level: 2, title: "용돈 지킴이" };
    return { level: 1, title: "새싹 탐험가" };
  }

  function renderStudentProgressBody(shared) {
    const progress = (shared.getStudentProgress && shared.getStudentProgress()) || {};
    const biasMap = (shared.getBiasChecks && shared.getBiasChecks()) || {};
    const xp = Number(progress.xp) || 0;
    const lvl = getLevelInfo(xp);

    const missionsDone = Array.isArray(progress.completedMissions) ? progress.completedMissions.length : 0;
    const totalMissions = Array.isArray(shared.ELEM_LESSONS) ? shared.ELEM_LESSONS.length : 5;

    const cardsDone = Array.isArray(progress.masteredCards) ? progress.masteredCards.length : 0;
    const totalCards = Array.isArray(shared.FLIP_CARDS) ? shared.FLIP_CARDS.length : 6;

    const quizAnswers = progress.quizAnswers && typeof progress.quizAnswers === "object" ? progress.quizAnswers : {};
    const quizTotal = Array.isArray(shared.ELEM_QUIZ) ? shared.ELEM_QUIZ.length : 3;
    const quizAnswered = Object.keys(quizAnswers).length;
    const quizCorrect = Object.values(quizAnswers).filter(isAnswerCorrect).length;

    const thinkingAnswers =
      progress.thinkingAnswers && typeof progress.thinkingAnswers === "object" ? progress.thinkingAnswers : {};
    const tqTotal = Array.isArray(shared.ELEM_THINKING_QUIZ) ? shared.ELEM_THINKING_QUIZ.length : 4;
    const tqAnswered = Object.keys(thinkingAnswers).length;
    const tqCorrect = Object.values(thinkingAnswers).filter(isAnswerCorrect).length;

    const snowmanRuns = Number(progress.snowmanRuns) || 0;
    const lastSnow = progress.lastSnowman || null;
    const snowDesc =
      lastSnow && lastSnow.finalTotal
        ? `최근: 월 ${shared.formatWon(lastSnow.monthly || 20000)} · ${lastSnow.years || 10}년 · 연 ${lastSnow.rate || 7}% → ${shared.formatWon(lastSnow.finalTotal)}`
        : "아직 학생 모드에서 시뮬레이터 실험 기록이 없습니다.";

    const biasList = Array.isArray(shared.ELEM_BIAS_CHECKLIST) ? shared.ELEM_BIAS_CHECKLIST : [];
    const biasChecked = biasList.filter((b) => biasMap[b.id]).length;

    const reflections = Array.isArray(progress.reflections) ? progress.reflections : [];

    const reflectionsHtml =
      reflections.length > 0
        ? reflections
            .slice()
            .reverse()
            .map(
              (r) => `
              <div class="qe-t-reflection-item">
                <div class="qe-t-reflection-meta">
                  <span class="qe-t-reflection-tag">${esc(r.tag || "오늘의 깨달음")}</span>
                  <span class="qe-t-reflection-date">${esc(r.date || "")}</span>
                </div>
                <p class="qe-t-reflection-text">${esc(r.text || "")}</p>
              </div>
            `
            )
            .join("")
        : `<div class="qe-t-empty-note">아직 학생이 남긴 한 줄 성찰이 없습니다. <strong>학생 학습실 &gt; 4단계</strong>에서 성찰을 작성하면 이곳에 즉시 표시됩니다.</div>`;

    return `
      <div class="qe-t-kpi-grid">
        <div class="qe-summary-card highlight-snow">
          <span class="qe-sum-label">🏅 탐험가 레벨 · XP</span>
          <span class="qe-sum-value" id="qeTchStatXp">Lv.${lvl.level} (${xp} XP)</span>
          <span class="qe-sum-sub">${esc(lvl.title)}${progress.updatedAt ? ` · 최근 활동: ${esc(progress.updatedAt)}` : ""}</span>
        </div>
        <div class="qe-summary-card">
          <span class="qe-sum-label">🗺️ 미션 &amp; 용어 숙달</span>
          <span class="qe-sum-value" id="qeTchStatMastery">미션 ${missionsDone}/${totalMissions} · 카드 ${cardsDone}/${totalCards}</span>
          <span class="qe-sum-sub">플립 카드 '알겠어요' 체크 기준</span>
        </div>
        <div class="qe-summary-card highlight-gain">
          <span class="qe-sum-label">📝 기본 퀴즈 &amp; 사고력</span>
          <span class="qe-sum-value" id="qeTchStatQuiz">기본 ${quizCorrect}/${quizTotal} · 사고력 ${tqCorrect}/${tqTotal}</span>
          <span class="qe-sum-sub">응답 완료: 기본 ${quizAnswered}/${quizTotal}, 사고력 ${tqAnswered}/${tqTotal}</span>
        </div>
        <div class="qe-summary-card">
          <span class="qe-sum-label">⛄ 눈사람 실험 &amp; 편향 점검</span>
          <span class="qe-sum-value" id="qeTchStatSim">실험 ${snowmanRuns}회 · 편향 ${biasChecked}/${biasList.length || 5}</span>
          <span class="qe-sum-sub">${esc(snowDesc)}</span>
        </div>
      </div>

      <div class="qe-t-reflection-box">
        <div class="qe-t-reflection-head">
          <h4>💬 학생 한 줄 성찰 모아보기 (${reflections.length}건)</h4>
          <button type="button" class="qe-btn-mini" id="qeTchCopyReflectionsBtn" ${reflections.length === 0 ? "disabled" : ""}>
            <i class="fa-solid fa-copy"></i> 성찰 목록 복사
          </button>
        </div>
        <div class="qe-t-reflection-list" id="qeTchReflectionList">${reflectionsHtml}</div>
      </div>

      <div class="qe-t-progress-footer">
        <label class="qe-bias-check-label">
          <input type="checkbox" id="qeTchResetIncludeBias" checked>
          <span>편향 교정 체크리스트도 함께 초기화</span>
        </label>
        <div class="qe-t-reset-actions">
          ${
            state.confirmResetPending
              ? `
                <div class="qe-t-confirm-inline" id="qeTchResetConfirmBar">
                  <span>다음 수업을 위해 학생 기록을 초기화할까요?</span>
                  <button type="button" class="qe-btn-mini qe-t-btn-danger" id="qeTchResetConfirmBtn">초기화 확인</button>
                  <button type="button" class="qe-btn-mini" id="qeTchResetCancelBtn">취소</button>
                </div>
              `
              : `
                <button type="button" class="qe-btn-mini qe-t-btn-danger-outline" id="qeTchResetProgressBtn">
                  <i class="fa-solid fa-rotate-left"></i> 다음 수업용 데모 초기화
                </button>
              `
          }
          ${state.progressNotice ? `<span class="qe-t-notice" id="qeTchProgressNotice">${esc(state.progressNotice)}</span>` : ""}
        </div>
      </div>
    `;
  }

  function buildPrintableSheetHtml(lessons, title) {
    const rowsHtml = lessons
      .map((c) => {
        const meta = getLessonMeta(c);
        return `
          <tr>
            <td style="font-weight:700;white-space:nowrap;">${esc(c.step)}<br><small style="color:#475569;">${esc(c.unit)}</small><br><small style="color:#0369a1;">${esc(meta.subjects.join("·"))}</small></td>
            <td>
              <strong>${esc(c.title)}</strong>
              <div style="margin-top:4px;font-size:11px;color:#1e40af;">${(c.standards || []).map(esc).join(" · ")}</div>
              <div style="margin-top:5px;font-size:11.5px;color:#0f172a;"><strong>목표:</strong> ${esc(meta.goal)}</div>
            </td>
            <td>
              <div><strong>📘 활동:</strong> ${esc(c.activity)}</div>
              <div style="margin-top:4px;color:#047857;"><strong>🚀 보드게임 미션:</strong> ${esc(c.gameMission)}</div>
              <div style="margin-top:4px;color:#92400e;"><strong>💬 발문:</strong> "${esc(meta.promptQuestion)}" (${esc(c.teacherTip)})</div>
            </td>
          </tr>
        `;
      })
      .join("");

    return `
      <h2>${esc(title || "2022 개정 교육과정 연계 초등 4~6학년 퀀트 수업 지도안")}</h2>
      <div class="qe-a4-meta">
        My Quant Investing Labs · 초등 퀀트 탐험대 교사 수업실 &nbsp;|&nbsp; 포함 차시: ${lessons.length}개 &nbsp;|&nbsp; 출력일: ${esc(new Date().toLocaleDateString("ko-KR"))}
      </div>
      <table class="qe-t-print-table">
        <thead>
          <tr>
            <th style="width:92px;">차시 · 교과</th>
            <th style="width:250px;">주제 · 성취기준 · 학습 목표</th>
            <th>주요 활동 · 보드게임 미션 · 교사 발문</th>
          </tr>
        </thead>
        <tbody>${rowsHtml}</tbody>
      </table>
    `;
  }

  function openPrintPreview(lessons, title) {
    state.modalLessons = lessons;
    state.modalTitle = title;
    state.modalOpen = true;
    const backdrop = state.containerEl?.querySelector("#qeTchPrintModalBackdrop");
    const sheet = state.containerEl?.querySelector("#qeTchPrintSheetBody");
    if (backdrop && sheet) {
      sheet.innerHTML = buildPrintableSheetHtml(lessons, title);
      backdrop.classList.add("open");
    }
  }

  function executeExternalPrint(lessons, title) {
    const win = window.open("", "_blank", "width=980,height=820");
    if (!win) {
      window.print();
      return;
    }
    const inner = buildPrintableSheetHtml(lessons, title);
    win.document.write(`<!DOCTYPE html><html lang="ko"><head><meta charset="utf-8"><title>${esc(title)}</title>
      <style>
        @page{size:A4;margin:14mm;}
        body{font-family:'Malgun Gothic','Apple SD Gothic Neo',sans-serif;padding:20px;color:#0f172a;line-height:1.5;}
        h2{font-size:18px;margin:0 0 6px;}
        .qe-a4-meta{font-size:12px;color:#475569;margin:0 0 14px;padding-bottom:8px;border-bottom:1px solid #cbd5e1;}
        .qe-t-print-table{width:100%;border-collapse:collapse;font-size:12px;}
        .qe-t-print-table th,.qe-t-print-table td{border:1px solid #cbd5e1;padding:8px 10px;vertical-align:top;text-align:left;}
        .qe-t-print-table th{background:#f1f5f9;font-weight:700;}
        @media print{body{padding:0;}}
      </style></head><body>${inner}</body></html>`);
    win.document.close();
    win.focus();
    setTimeout(() => win.print(), 250);
  }

  function downloadMarkdownFile(lessons, title) {
    const md = buildCurriculumMarkdown(lessons, title);
    const blob = new Blob([md], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `초등_퀀트_수업지도안_${lessons.length}차시.md`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function updateTimerDom() {
    if (!state.containerEl) return;
    const disp = state.containerEl.querySelector("#qeTchTimerDisplay");
    const status = state.containerEl.querySelector("#qeTchTimerStatus");
    const fill = state.containerEl.querySelector("#qeTchTimerProgressFill");
    const startBtn = state.containerEl.querySelector("#qeTchTimerStartBtn");
    const card = state.containerEl.querySelector(".qe-t-timer-card");

    if (disp) disp.textContent = formatTimerMMSS(state.timerRemainSec);
    if (status) {
      if (state.timerFinished) status.textContent = "🔔 활동 시간 종료!";
      else if (state.timerRunning) status.textContent = "⏳ 모둠 활동 진행 중";
      else if (state.timerRemainSec < state.timerTotalSec) status.textContent = "⏸️ 일시정지";
      else status.textContent = "준비 완료";
    }
    if (fill) {
      const pct = state.timerTotalSec > 0 ? Math.max(0, Math.min(100, (state.timerRemainSec / state.timerTotalSec) * 100)) : 0;
      fill.style.width = `${pct.toFixed(1)}%`;
    }
    if (startBtn) {
      startBtn.innerHTML = state.timerRunning
        ? '<i class="fa-solid fa-pause"></i> 일시정지'
        : `<i class="fa-solid fa-play"></i> ${state.timerRemainSec < state.timerTotalSec && !state.timerFinished ? "계속" : "시작"}`;
    }
    if (card) {
      card.classList.toggle("is-running", state.timerRunning);
      card.classList.toggle("is-finished", state.timerFinished);
    }
  }

  function setTimerMinutes(minutes) {
    clearTimerInterval();
    const safeMin = Math.max(1, Math.min(90, Math.round(Number(minutes) || 10)));
    state.timerTotalSec = safeMin * 60;
    state.timerRemainSec = safeMin * 60;
    state.timerRunning = false;
    state.timerFinished = false;
    if (state.containerEl) {
      state.containerEl.querySelectorAll("[data-qe-timer-min]").forEach((b) => {
        b.classList.toggle("active", Number(b.getAttribute("data-qe-timer-min")) === safeMin);
      });
      const customInp = state.containerEl.querySelector("#qeTchTimerCustomMin");
      if (customInp) customInp.value = String(safeMin);
    }
    updateTimerDom();
  }

  function toggleTimerRunning() {
    if (state.timerRunning) {
      clearTimerInterval();
      state.timerRunning = false;
      updateTimerDom();
      return;
    }
    if (state.timerRemainSec <= 0) {
      state.timerRemainSec = state.timerTotalSec;
    }
    state.timerFinished = false;
    state.timerRunning = true;
    clearTimerInterval();
    state.timerIntervalId = setInterval(() => {
      if (!state.containerEl || !document.body.contains(state.containerEl)) {
        clearTimerInterval();
        state.timerRunning = false;
        return;
      }
      if (state.timerRemainSec > 1) {
        state.timerRemainSec -= 1;
        updateTimerDom();
      } else {
        state.timerRemainSec = 0;
        state.timerRunning = false;
        state.timerFinished = true;
        clearTimerInterval();
        playGentleChime();
        updateTimerDom();
      }
    }, 1000);
    updateTimerDom();
  }

  function renderCurriculumList(root, shared) {
    const filtered = getFilteredCurriculum(shared);
    const listEl = root.querySelector("#qeTchC12List");
    const badgeEl = root.querySelector("#qeTchC12CountBadge");
    if (badgeEl) badgeEl.textContent = `${filtered.length}개 차시 표시 중`;
    if (!listEl) return;

    if (filtered.length === 0) {
      listEl.innerHTML = `<div class="qe-t-empty-note">검색 조건에 맞는 차시가 없습니다. 교과 필터를 '전체'로 바꾸거나 다른 키워드를 입력해 보세요.</div>`;
      return;
    }

    listEl.innerHTML = filtered
      .map((c) => {
        const meta = getLessonMeta(c);
        const isOpen = state.openSteps.has(c.step);
        return `
          <div class="qe-c12-item ${isOpen ? "is-open" : ""}" data-qe-step-card="${esc(c.step)}">
            <button type="button" class="qe-c12-head" data-qe-toggle-step="${esc(c.step)}">
              <span class="qe-c12-step">${esc(c.step)}</span>
              <span class="qe-c12-unit">${esc(c.unit)}</span>
              <span class="qe-t-subj-chip">${esc(meta.subjects.join(" · "))}</span>
              <span class="qe-c12-title">${esc(c.title)}</span>
              <span class="qe-c12-std-preview">${esc((c.standards && c.standards[0]) || "")}</span>
              <i class="fa-solid fa-chevron-down qe-c12-arrow" aria-hidden="true"></i>
            </button>
            <div class="qe-c12-body">
              <div class="qe-t-goal-box">
                <strong>🎯 학습 목표:</strong> ${esc(meta.goal)}
              </div>
              <div class="qe-c12-tags">
                ${(c.standards || []).map((st) => `<span class="qe-ach-tag">${esc(st)}</span>`).join("")}
              </div>
              <div class="qe-c12-cols">
                <div class="qe-c12-box">
                  <strong>📘 주요 수업 활동</strong>
                  <p>${esc(c.activity)}</p>
                </div>
                <div class="qe-c12-box is-mission">
                  <strong>🚀 퀀트 스타즈 보드게임 미션</strong>
                  <p>${esc(c.gameMission)}</p>
                </div>
              </div>
              <div class="qe-c12-tip">
                <div><strong>💬 추천 발문 질문:</strong> "${esc(meta.promptQuestion)}"</div>
                <div style="margin-top:4px;"><strong>💡 교사·학부모 지도 팁:</strong> ${esc(c.teacherTip)}</div>
              </div>
              <div class="qe-t-card-actions">
                <button type="button" class="qe-btn-mini" data-qe-copy-prompt="${esc(c.step)}">
                  <i class="fa-solid fa-comment-dots"></i> 발문 복사
                </button>
                <button type="button" class="qe-btn-mini" data-qe-copy-lesson="${esc(c.step)}">
                  <i class="fa-solid fa-clipboard"></i> 수업안 복사
                </button>
                <button type="button" class="qe-btn-mini is-print" data-qe-print-lesson="${esc(c.step)}">
                  <i class="fa-solid fa-print"></i> 이 차시 인쇄
                </button>
              </div>
            </div>
          </div>
        `;
      })
      .join("");

    listEl.querySelectorAll("[data-qe-toggle-step]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const step = btn.getAttribute("data-qe-toggle-step");
        const card = btn.closest(".qe-c12-item");
        if (!step || !card) return;
        const willOpen = !card.classList.contains("is-open");
        card.classList.toggle("is-open", willOpen);
        if (willOpen) state.openSteps.add(step);
        else state.openSteps.delete(step);
      });
    });

    const allLessons = Array.isArray(shared.ELEM_CURRICULUM_12) ? shared.ELEM_CURRICULUM_12 : [];

    listEl.querySelectorAll("[data-qe-copy-prompt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const step = btn.getAttribute("data-qe-copy-prompt");
        const lesson = allLessons.find((l) => l.step === step);
        if (!lesson) return;
        const meta = getLessonMeta(lesson);
        const text = `[${lesson.step} · ${lesson.title}]\n질문: ${meta.promptQuestion}\n지도 팁: ${lesson.teacherTip}`;
        copyTextToClipboard(text, btn, "발문 복사됨!");
      });
    });

    listEl.querySelectorAll("[data-qe-copy-lesson]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const step = btn.getAttribute("data-qe-copy-lesson");
        const lesson = allLessons.find((l) => l.step === step);
        if (!lesson) return;
        copyTextToClipboard(buildLessonMarkdown(lesson), btn, "수업안 복사됨!");
      });
    });

    listEl.querySelectorAll("[data-qe-print-lesson]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const step = btn.getAttribute("data-qe-print-lesson");
        const lesson = allLessons.find((l) => l.step === step);
        if (!lesson) return;
        openPrintPreview([lesson], `${lesson.step} 수업 지도안 — ${lesson.title}`);
      });
    });
  }

  function refreshStudentProgressSection() {
    if (!state.containerEl || !state.shared) return;
    const body = state.containerEl.querySelector("#qeTchProgressBody");
    if (!body) return;
    body.innerHTML = renderStudentProgressBody(state.shared);
    bindStudentProgressEvents(state.containerEl, state.shared);
  }

  function bindStudentProgressEvents(root, shared) {
    const copyRefBtn = root.querySelector("#qeTchCopyReflectionsBtn");
    if (copyRefBtn) {
      copyRefBtn.addEventListener("click", () => {
        const progress = (shared.getStudentProgress && shared.getStudentProgress()) || {};
        const refs = Array.isArray(progress.reflections) ? progress.reflections : [];
        if (refs.length === 0) return;
        const lines = refs.map((r, i) => `${i + 1}. [${r.tag || "성찰"}] ${r.text} (${r.date || ""})`);
        copyTextToClipboard(lines.join("\n"), copyRefBtn, "성찰 복사됨!");
      });
    }

    const resetBtn = root.querySelector("#qeTchResetProgressBtn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        state.confirmResetPending = true;
        state.progressNotice = "";
        refreshStudentProgressSection();
      });
    }

    const cancelBtn = root.querySelector("#qeTchResetCancelBtn");
    if (cancelBtn) {
      cancelBtn.addEventListener("click", () => {
        state.confirmResetPending = false;
        refreshStudentProgressSection();
      });
    }

    const confirmBtn = root.querySelector("#qeTchResetConfirmBtn");
    if (confirmBtn) {
      confirmBtn.addEventListener("click", () => {
        const includeBias = Boolean(root.querySelector("#qeTchResetIncludeBias")?.checked);
        if (typeof shared.resetStudentProgress === "function") {
          shared.resetStudentProgress({ includeBias });
        }
        state.confirmResetPending = false;
        state.progressNotice = includeBias
          ? "학생 학습·성찰 및 편향 체크리스트가 초기화되었습니다."
          : "학생 학습·성찰 기록이 초기화되었습니다.";
        refreshStudentProgressSection();
        if (includeBias) {
          renderBiasChecklist(root, shared);
        }
      });
    }
  }

  function renderBiasChecklist(root, shared) {
    const wrap = root.querySelector("#qeTchBiasList");
    const badge = root.querySelector("#qeTchBiasCountBadge");
    if (!wrap) return;
    const list = Array.isArray(shared.ELEM_BIAS_CHECKLIST) ? shared.ELEM_BIAS_CHECKLIST : [];
    const biasMap = (shared.getBiasChecks && shared.getBiasChecks()) || {};
    const checkedCount = list.filter((b) => biasMap[b.id]).length;
    if (badge) badge.textContent = `점검 완료 ${checkedCount} / ${list.length}`;

    wrap.innerHTML = list
      .map((b) => {
        const isChecked = Boolean(biasMap[b.id]);
        return `
          <article class="qe-bias-card ${isChecked ? "is-checked" : ""}">
            <div class="qe-bias-head">
              <h4>${esc(b.title)}</h4>
              <label class="qe-bias-check-label">
                <input type="checkbox" class="qe-bias-chk" data-qe-bias-id="${esc(b.id)}" ${isChecked ? "checked" : ""}>
                <span>지도 완료</span>
              </label>
            </div>
            <div class="qe-bias-compare">
              <div class="qe-bias-col is-habit">
                <small>⚠️ 모의투자 시 흔한 실수</small>
                <p>${esc(b.kidHabit)}</p>
              </div>
              <div class="qe-bias-col is-guide">
                <small>🌱 가정·학교 지도 팁</small>
                <p>${esc(b.guideTip)}</p>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    wrap.querySelectorAll(".qe-bias-chk").forEach((chk) => {
      chk.addEventListener("change", () => {
        const nextMap = {};
        wrap.querySelectorAll(".qe-bias-chk").forEach((c) => {
          const id = c.getAttribute("data-qe-bias-id");
          if (id) nextMap[id] = c.checked;
          const card = c.closest(".qe-bias-card");
          if (card) card.classList.toggle("is-checked", c.checked);
        });
        if (typeof shared.saveBiasChecks === "function") {
          shared.saveBiasChecks(nextMap);
        }
        const totalDone = Object.values(nextMap).filter(Boolean).length;
        if (badge) badge.textContent = `점검 완료 ${totalDone} / ${list.length}`;
        refreshStudentProgressSection();
      });
    });
  }

  function bindTeacherEvents(root, shared) {
    const previewStudentBtn = root.querySelector("#qeTchPreviewStudentBtn");
    if (previewStudentBtn) {
      previewStudentBtn.addEventListener("click", () => {
        if (typeof shared.setElemRole === "function") {
          shared.setElemRole("student");
        }
      });
    }

    const allLessons = Array.isArray(shared.ELEM_CURRICULUM_12) ? shared.ELEM_CURRICULUM_12 : [];

    const printAllBtn = root.querySelector("#qeTchPrintAllBtn");
    if (printAllBtn) {
      printAllBtn.addEventListener("click", () => {
        openPrintPreview(allLessons, "2022 개정 교육과정 초등 4~6학년 12차시 전체 지도안");
      });
    }

    const copyAllMdBtn = root.querySelector("#qeTchCopyAllMdBtn");
    if (copyAllMdBtn) {
      copyAllMdBtn.addEventListener("click", () => {
        const md = buildCurriculumMarkdown(allLessons, "2022 개정 교육과정 초등 4~6학년 12차시 전체 지도안");
        copyTextToClipboard(md, copyAllMdBtn, "전체 복사됨!");
      });
    }

    // Timer controls
    root.querySelectorAll("[data-qe-timer-min]").forEach((btn) => {
      btn.addEventListener("click", () => {
        setTimerMinutes(Number(btn.getAttribute("data-qe-timer-min")));
      });
    });

    const customSetBtn = root.querySelector("#qeTchTimerSetCustomBtn");
    const customInput = root.querySelector("#qeTchTimerCustomMin");
    if (customSetBtn && customInput) {
      customSetBtn.addEventListener("click", () => setTimerMinutes(customInput.value));
      customInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          setTimerMinutes(customInput.value);
        }
      });
    }

    const startBtn = root.querySelector("#qeTchTimerStartBtn");
    if (startBtn) startBtn.addEventListener("click", toggleTimerRunning);

    const timerResetBtn = root.querySelector("#qeTchTimerResetBtn");
    if (timerResetBtn) {
      timerResetBtn.addEventListener("click", () => {
        clearTimerInterval();
        state.timerRunning = false;
        state.timerFinished = false;
        state.timerRemainSec = state.timerTotalSec;
        updateTimerDom();
      });
    }

    // Mission Briefing Launcher
    root.querySelectorAll("[data-qe-launch-lesson]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-qe-launch-lesson"));
        const lesson = Array.isArray(shared.ELEM_LESSONS) ? shared.ELEM_LESSONS[idx] : null;
        if (!lesson || typeof shared.launchQuantEduMission !== "function") return;
        shared.launchQuantEduMission({
          level: "초등",
          lessonTitle: `${lesson.step} | ${lesson.title}`,
          missionText: lesson.mission,
          targetTabId: lesson.targetTabBtn,
          targetAnchorId: lesson.scrollSelector || null,
        });
      });
    });

    root.querySelectorAll("[data-qe-launch-sub]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const subKey = btn.getAttribute("data-qe-launch-sub");
        if (subKey && typeof shared.switchElemSubTab === "function") {
          shared.switchElemSubTab(subKey);
        }
      });
    });

    // Curriculum filters & search
    root.querySelectorAll("[data-qe-subject]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.subjectFilter = btn.getAttribute("data-qe-subject") || "all";
        root.querySelectorAll("[data-qe-subject]").forEach((b) => b.classList.toggle("active", b === btn));
        renderCurriculumList(root, shared);
      });
    });

    const searchInput = root.querySelector("#qeTchCurriculumSearch");
    if (searchInput) {
      searchInput.addEventListener("input", () => {
        state.searchQuery = searchInput.value || "";
        renderCurriculumList(root, shared);
      });
    }

    const expandAllBtn = root.querySelector("#qeTchExpandAllBtn");
    if (expandAllBtn) {
      expandAllBtn.addEventListener("click", () => {
        getFilteredCurriculum(shared).forEach((c) => state.openSteps.add(c.step));
        renderCurriculumList(root, shared);
      });
    }

    const collapseAllBtn = root.querySelector("#qeTchCollapseAllBtn");
    if (collapseAllBtn) {
      collapseAllBtn.addEventListener("click", () => {
        state.openSteps.clear();
        renderCurriculumList(root, shared);
      });
    }

    const printFilteredBtn = root.querySelector("#qeTchPrintFilteredBtn");
    if (printFilteredBtn) {
      printFilteredBtn.addEventListener("click", () => {
        const filtered = getFilteredCurriculum(shared);
        if (filtered.length === 0) return;
        const label = state.subjectFilter === "all" ? "전체" : state.subjectFilter;
        openPrintPreview(filtered, `초등 4~6학년 퀀트 수업 지도안 (${label} · ${filtered.length}차시)`);
      });
    }

    const exportMdBtn = root.querySelector("#qeTchExportMdBtn");
    if (exportMdBtn) {
      exportMdBtn.addEventListener("click", () => {
        const filtered = getFilteredCurriculum(shared);
        if (filtered.length === 0) return;
        const md = buildCurriculumMarkdown(filtered, "2022 개정 교육과정 초등 4~6학년 퀀트 수업 지도안");
        copyTextToClipboard(md, exportMdBtn, "Markdown 복사됨!");
      });
    }

    // Insight collapsible & tabs
    const insightToggleBtn = root.querySelector("#qeTchInsightToggleBtn");
    const insightBody = root.querySelector("#qeTchInsightBody");
    if (insightToggleBtn && insightBody) {
      insightToggleBtn.addEventListener("click", () => {
        state.insightOpen = !state.insightOpen;
        insightBody.style.display = state.insightOpen ? "block" : "none";
        insightToggleBtn.innerHTML = state.insightOpen
          ? '<i class="fa-solid fa-chevron-up"></i> 접기'
          : '<i class="fa-solid fa-chevron-down"></i> 연구 근거 펼치기';
      });
    }

    root.querySelectorAll("[data-qe-t-insight-tab]").forEach((tabBtn) => {
      tabBtn.addEventListener("click", () => {
        state.insightTab = tabBtn.getAttribute("data-qe-t-insight-tab") || "evidence";
        state.insightOpen = true;
        if (insightBody) insightBody.style.display = "block";
        if (insightToggleBtn) insightToggleBtn.innerHTML = '<i class="fa-solid fa-chevron-up"></i> 접기';
        root.querySelectorAll("[data-qe-t-insight-tab]").forEach((b) => b.classList.toggle("active", b === tabBtn));
        root.querySelectorAll("[data-qe-t-insight-pane]").forEach((pane) => {
          pane.style.display = pane.getAttribute("data-qe-t-insight-pane") === state.insightTab ? "block" : "none";
        });
      });
    });

    // Print modal controls
    const backdrop = root.querySelector("#qeTchPrintModalBackdrop");
    const closeBtn = root.querySelector("#qeTchPrintModalCloseBtn");
    const execPrintBtn = root.querySelector("#qeTchExecPrintBtn");
    const modalCopyMdBtn = root.querySelector("#qeTchModalCopyMdBtn");
    const modalDownloadMdBtn = root.querySelector("#qeTchModalDownloadMdBtn");

    const closeModal = () => {
      state.modalOpen = false;
      if (backdrop) backdrop.classList.remove("open");
    };
    if (closeBtn) closeBtn.addEventListener("click", closeModal);
    if (backdrop) {
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) closeModal();
      });
    }
    if (execPrintBtn) {
      execPrintBtn.addEventListener("click", () => {
        executeExternalPrint(state.modalLessons, state.modalTitle);
      });
    }
    if (modalCopyMdBtn) {
      modalCopyMdBtn.addEventListener("click", () => {
        const md = buildCurriculumMarkdown(state.modalLessons, state.modalTitle);
        copyTextToClipboard(md, modalCopyMdBtn, "Markdown 복사됨!");
      });
    }
    if (modalDownloadMdBtn) {
      modalDownloadMdBtn.addEventListener("click", () => {
        downloadMarkdownFile(state.modalLessons, state.modalTitle);
      });
    }

    if (!state.progressEventBound) {
      state.progressEventBound = true;
      window.addEventListener("qe-student-progress-updated", () => {
        if (state.containerEl && document.body.contains(state.containerEl)) {
          refreshStudentProgressSection();
        }
      });
    }
  }

  function render(containerEl, shared) {
    if (!containerEl || !shared) return;
    clearTimerInterval();
    state.timerRunning = false;
    state.containerEl = containerEl;
    state.shared = shared;

    const lessons = Array.isArray(shared.ELEM_LESSONS) ? shared.ELEM_LESSONS : [];
    const activePresetMin = Math.round(state.timerTotalSec / 60);

    const missionButtonsHtml = lessons
      .map(
        (l, idx) => `
        <button type="button" class="qe-t-launcher-btn" data-qe-launch-lesson="${idx}">
          <span class="qe-t-launcher-step">${esc(l.step)}</span>
          <span class="qe-t-launcher-title">${esc(l.title)}</span>
          <i class="fa-solid fa-arrow-up-right-from-square"></i>
        </button>
      `
      )
      .join("");

    const subjectTabsHtml = SUBJECT_FILTERS.map(
      (f) => `
      <button type="button" class="qe-t-filter-pill ${state.subjectFilter === f.key ? "active" : ""}" data-qe-subject="${esc(f.key)}">
        ${esc(f.label)}
      </button>
    `
    ).join("");

    containerEl.innerHTML = `
      <div class="qe-container qe-teacher-container">
        <header class="qe-hero-banner qe-teacher-hero">
          <div class="qe-hero-top-row">
            <span class="qe-hero-badge qe-teacher-badge"><i class="fa-solid fa-chalkboard-user"></i> 교사 · 학부모 수업 워크벤치</span>
            <div class="qe-hero-meta-tags">
              <span class="qe-meta-chip"><i class="fa-solid fa-book-open-reader"></i> 2022 개정 교육과정 12차시</span>
              <span class="qe-meta-chip"><i class="fa-solid fa-stopwatch"></i> 교실 타이머 · 학생 현황</span>
            </div>
          </div>
          <div class="qe-t-hero-main">
            <div>
              <h1 class="qe-hero-title">초등 퀀트 수업 설계 &amp; 교실 운영 워크벤치</h1>
              <p class="qe-hero-subtitle">12차시 성취기준·발문 팁 검색부터 수업 타이머, 대시보드 미션 브리핑, 학생 성찰·진행 현황 확인과 수업안 인쇄까지 한 화면에서 준비하세요.</p>
            </div>
            <div class="qe-t-hero-actions">
              <button type="button" class="qe-action-btn primary" id="qeTchPreviewStudentBtn">
                <i class="fa-solid fa-user-graduate"></i> 학생 학습실 미리보기
              </button>
              <button type="button" class="qe-action-btn" id="qeTchPrintAllBtn">
                <i class="fa-solid fa-print"></i> 전체 지도안 인쇄
              </button>
              <button type="button" class="qe-action-btn success" id="qeTchCopyAllMdBtn">
                <i class="fa-solid fa-file-lines"></i> Markdown 복사
              </button>
            </div>
          </div>
        </header>

        <!-- 1. 교실 수업 도우미 (수업 타이머 + 미션 브리핑 런처) -->
        <section class="qe-section">
          <div class="qe-section-header">
            <div class="qe-section-title-wrap">
              <span class="qe-section-icon" style="background: rgba(56, 189, 248, 0.16); color: #38bdf8;"><i class="fa-solid fa-person-chalkboard"></i></span>
              <div>
                <h2 class="qe-section-title">교실 수업 도우미 (Live Classroom Tools)</h2>
                <p class="qe-section-desc">모둠 활동 시간을 재거나 대시보드·보드게임 실습 화면으로 바로 안내할 수 있습니다.</p>
              </div>
            </div>
          </div>

          <div class="qe-t-tools-grid">
            <div class="qe-t-tool-card qe-t-timer-card ${state.timerFinished ? "is-finished" : ""}">
              <div class="qe-t-tool-head">
                <h3><i class="fa-solid fa-hourglass-half"></i> 모둠 활동 타이머</h3>
                <span class="qe-t-timer-status" id="qeTchTimerStatus">준비 완료</span>
              </div>
              <div class="qe-t-timer-presets">
                <button type="button" class="qe-btn-mini ${activePresetMin === 5 ? "active" : ""}" data-qe-timer-min="5">5분</button>
                <button type="button" class="qe-btn-mini ${activePresetMin === 10 ? "active" : ""}" data-qe-timer-min="10">10분</button>
                <button type="button" class="qe-btn-mini ${activePresetMin === 15 ? "active" : ""}" data-qe-timer-min="15">15분</button>
                <div class="qe-t-timer-custom">
                  <input type="number" id="qeTchTimerCustomMin" class="qe-num-input" min="1" max="90" value="${activePresetMin}" aria-label="커스텀 분 입력">
                  <span class="qe-num-unit">분</span>
                  <button type="button" class="qe-btn-mini" id="qeTchTimerSetCustomBtn">적용</button>
                </div>
              </div>
              <div class="qe-t-timer-display" id="qeTchTimerDisplay">${formatTimerMMSS(state.timerRemainSec)}</div>
              <div class="qe-t-timer-bar"><div class="qe-t-timer-bar-fill" id="qeTchTimerProgressFill" style="width:100%;"></div></div>
              <div class="qe-t-timer-controls">
                <button type="button" class="qe-action-btn primary" id="qeTchTimerStartBtn">
                  <i class="fa-solid fa-play"></i> 시작
                </button>
                <button type="button" class="qe-action-btn" id="qeTchTimerResetBtn">
                  <i class="fa-solid fa-rotate-left"></i> 리셋
                </button>
              </div>
            </div>

            <div class="qe-t-tool-card qe-t-launcher-card">
              <div class="qe-t-tool-head">
                <h3><i class="fa-solid fa-rocket"></i> 오늘의 미션 브리핑 런처</h3>
                <span class="qe-t-launcher-hint">대시보드 · 게임 즉시 실행</span>
              </div>
              <div class="qe-t-launcher-list">${missionButtonsHtml}</div>
              <div class="qe-t-game-shortcuts">
                <button type="button" class="qe-btn-mini" data-qe-launch-sub="quantstars">🚀 퀀트 스타즈</button>
                <button type="button" class="qe-btn-mini" data-qe-launch-sub="quantmarble">🌐 퀀트 마블</button>
                <button type="button" class="qe-btn-mini" data-qe-launch-sub="zoostock">🐾 주린이 동물원</button>
                <button type="button" class="qe-btn-mini" data-qe-launch-sub="richzoo">🏰 부자 동물원</button>
              </div>
            </div>
          </div>
        </section>

        <!-- 2. 학생 학습 · 성찰 현황 뷰 -->
        <section class="qe-section" id="qeTchStudentProgressSection">
          <div class="qe-section-header">
            <div class="qe-section-title-wrap">
              <span class="qe-section-icon" style="background: rgba(16, 185, 129, 0.16); color: #34d399;"><i class="fa-solid fa-chart-line"></i></span>
              <div>
                <h2 class="qe-section-title">학생 학습 · 성찰 현황 (실시간 연동)</h2>
                <p class="qe-section-desc">학생 학습실에서 완료한 미션·카드·퀴즈·눈사람 실험·한 줄 성찰 기록을 교사 화면에서 확인합니다.</p>
              </div>
            </div>
          </div>
          <div id="qeTchProgressBody">${renderStudentProgressBody(shared)}</div>
        </section>

        <!-- 3. 수업 설계 & 12차시 표준 수업 지도안 대시보드 -->
        <section class="qe-section">
          <div class="qe-section-header qe-c12-header-row">
            <div class="qe-section-title-wrap">
              <span class="qe-section-icon" style="background: rgba(99, 102, 241, 0.16); color: #818cf8;"><i class="fa-solid fa-table-list"></i></span>
              <div>
                <h2 class="qe-section-title">수업 설계 &amp; 12차시 표준 지도안 대시보드</h2>
                <p class="qe-section-desc">교과(수학·사회·실과·창체) 필터와 검색으로 원하는 차시를 찾고, 발문·수업안을 원클릭 복사하거나 인쇄하세요.</p>
              </div>
            </div>
            <div class="qe-c12-actions">
              <button type="button" class="qe-btn-mini" id="qeTchExpandAllBtn">모두 펼치기</button>
              <button type="button" class="qe-btn-mini" id="qeTchCollapseAllBtn">모두 접기</button>
              <button type="button" class="qe-btn-mini is-print" id="qeTchPrintFilteredBtn"><i class="fa-solid fa-print"></i> 선택 지도안 인쇄</button>
              <button type="button" class="qe-btn-mini" id="qeTchExportMdBtn"><i class="fa-solid fa-code"></i> Markdown 복사</button>
            </div>
          </div>

          <div class="qe-t-filter-bar">
            <div class="qe-t-filter-pills" role="tablist" aria-label="교과별 차시 필터">${subjectTabsHtml}</div>
            <div class="qe-t-search-wrap">
              <i class="fa-solid fa-magnifying-glass"></i>
              <input type="search" id="qeTchCurriculumSearch" class="qe-t-search-input" value="${esc(state.searchQuery)}" placeholder="차시, 주제, 성취기준, 키워드 검색...">
              <span class="qe-quiz-score-badge" id="qeTchC12CountBadge">12개 차시 표시 중</span>
            </div>
          </div>

          <div class="qe-c12-list" id="qeTchC12List"></div>
        </section>

        <!-- 4. 교사·학부모 행동재무학 5대 편향 교정 체크리스트 -->
        <section class="qe-section">
          <div class="qe-section-header qe-c12-header-row">
            <div class="qe-section-title-wrap">
              <span class="qe-section-icon" style="background: rgba(244, 63, 94, 0.16); color: #fb7185;"><i class="fa-solid fa-clipboard-check"></i></span>
              <div>
                <h2 class="qe-section-title">행동재무학 5대 편향 교정 체크리스트 (교사 · 학부모용)</h2>
                <p class="qe-section-desc">모의투자 수업 중 아이들이 자주 보이는 심리 편향을 관찰하고 지도 완료 여부를 체크해 두세요.</p>
              </div>
            </div>
            <span class="qe-quiz-score-badge" id="qeTchBiasCountBadge">점검 완료 0 / 5</span>
          </div>
          <div class="qe-bias-list" id="qeTchBiasList"></div>
        </section>

        <!-- 5. 학술 근거 & 글로벌 교수법 요약 (접이식) -->
        <section class="qe-section qe-insight-banner">
          <div class="qe-insight-header">
            <div class="qe-section-title-wrap">
              <span class="qe-section-icon" style="background: rgba(245, 158, 11, 0.16); color: #fbbf24; border-color: rgba(245, 158, 11, 0.35);"><i class="fa-solid fa-graduation-cap"></i></span>
              <div>
                <h2 class="qe-section-title">수업 근거: 왜 초등 4~6학년부터 퀀트 교육인가?</h2>
                <p class="qe-section-desc">SMG 무작위 대조 실험(RCT) 실증 데이터와 국내외 키즈 금융 교수법(존리의부자학교·EBS·PragerU Kids·PBS Biz Kid$)을 요약했습니다.</p>
              </div>
            </div>
            <button type="button" class="qe-btn-mini" id="qeTchInsightToggleBtn">
              <i class="fa-solid ${state.insightOpen ? "fa-chevron-up" : "fa-chevron-down"}"></i> ${state.insightOpen ? "접기" : "연구 근거 펼치기"}
            </button>
          </div>

          <div class="qe-insight-tabs" role="tablist">
            <button type="button" class="qe-insight-tab ${state.insightTab === "evidence" ? "active" : ""}" data-qe-t-insight-tab="evidence">📊 학술 실증 (SMG RCT &amp; 행동재무학)</button>
            <button type="button" class="qe-insight-tab ${state.insightTab === "pedagogy" ? "active" : ""}" data-qe-t-insight-tab="pedagogy">🎬 국내외 키즈 금융 교수법 가이드</button>
          </div>

          <div class="qe-insight-body" id="qeTchInsightBody" style="display:${state.insightOpen ? "block" : "none"};">
            <div class="qe-insight-pane" data-qe-t-insight-pane="evidence" style="display:${state.insightTab === "evidence" ? "block" : "none"};">
              <div class="qe-insight-grid">
                <div class="qe-evidence-card">
                  <span class="qe-ev-badge">SMG 무작위 대조 실험 (RCT)</span>
                  <h3>초등 4~6학년 수학 성취도 유의미 상승</h3>
                  <p class="qe-ev-stat">통계적 유의성 <strong>p &lt; 0.01</strong> · 효과크기 <strong>d = 0.46</strong></p>
                  <p class="qe-ev-desc">모의 주식 시뮬레이션을 수업에 적용한 집단이 일반 수학 수업 집단보다 백분율·평균·그래프 해석 성취도가 뚜렷하게 높았습니다.</p>
                </div>
                <div class="qe-evidence-card">
                  <span class="qe-ev-badge is-green">행동재무학 예방접종 효과</span>
                  <h3>안전한 실패 경험으로 편향 사전 차단</h3>
                  <p class="qe-ev-desc">모의투자 환경에서 작은 실수를 직접 겪고 성찰하면 루머 몰빵·뇌동매매·단일종목 집중 편향을 사전에 완화할 수 있습니다.</p>
                </div>
              </div>
            </div>

            <div class="qe-insight-pane" data-qe-t-insight-pane="pedagogy" style="display:${state.insightTab === "pedagogy" ? "block" : "none"};">
              <div class="qe-pedagogy-intro">
                <span><strong>🇰🇷 한국형 교수법</strong> (존리의부자학교 · EBS: 기업 소유권·동업자 철학)</span>
                <span><strong>➕</strong></span>
                <span><strong>🇺🇸 영미권 교수법</strong> (PragerU Kids · PBS Biz Kid$: 워크북 연계 · 리스크 경고 스토리텔링)</span>
              </div>
              <div class="qe-loop-grid">
                <div class="qe-loop-card"><span class="qe-loop-step">STEP 1</span><h4>기업 소유권(동업자) 깨치기</h4><p>좋아하는 기업의 '작은 주인'이 되는 동업자 관점을 일상 사례로 도입합니다.</p></div>
                <div class="qe-loop-card"><span class="qe-loop-step">STEP 2</span><h4>리스크 경고 스토리텔링</h4><p>주가 하락·소문 반전 등 위험 상황을 먼저 경고해 과신을 예방합니다.</p></div>
                <div class="qe-loop-card"><span class="qe-loop-step">STEP 3</span><h4>보드게임 · 시뮬레이터 체험</h4><p>배당·분산투자 규칙이 담긴 퀀트 스타즈와 복리 눈사람을 실습합니다.</p></div>
                <div class="qe-loop-card"><span class="qe-loop-step">STEP 4</span><h4>워크북 성찰 &amp; 수식 검증</h4><p>학생 한 줄 성찰과 백분율·평균 퀴즈로 선택의 근거를 점검합니다.</p></div>
              </div>
            </div>
          </div>
        </section>
      </div>

      <!-- 수업 지도안 인쇄 / 내보내기 모달 -->
      <div class="qe-print-modal-backdrop" id="qeTchPrintModalBackdrop" role="dialog" aria-modal="true" aria-label="초등 수업 지도안 인쇄 미리보기">
        <div class="qe-print-modal">
          <div class="qe-print-modal-toolbar">
            <strong style="font-size:1rem; color:#0f172a;"><i class="fa-solid fa-file-pdf"></i> 초등 수업 지도안 인쇄 · 내보내기</strong>
            <div style="display:flex; gap:8px; flex-wrap:wrap;">
              <button type="button" id="qeTchExecPrintBtn" class="qe-t-modal-btn is-primary">인쇄 / PDF 저장</button>
              <button type="button" id="qeTchModalCopyMdBtn" class="qe-t-modal-btn">Markdown 복사</button>
              <button type="button" id="qeTchModalDownloadMdBtn" class="qe-t-modal-btn">.md 저장</button>
              <button type="button" id="qeTchPrintModalCloseBtn" class="qe-t-modal-btn">닫기</button>
            </div>
          </div>
          <div class="qe-a4-sheet" id="qeTchPrintSheetBody"></div>
        </div>
      </div>
    `;

    renderCurriculumList(containerEl, shared);
    renderBiasChecklist(containerEl, shared);
    bindStudentProgressEvents(containerEl, shared);
    bindTeacherEvents(containerEl, shared);
    updateTimerDom();
  }

  window.ElemTeacherView = { render };
})();
