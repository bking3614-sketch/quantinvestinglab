/* ==========================================================================
   [퀀트교육연구소] 초등·중등 퀀트 교육 모듈 (static/quant_edu.js)
   ========================================================================== */
(function () {
  const eduState = {
    elemInitialized: false,
    snowmanChart: null,
    quizAnswers: {},
    prevMfRanks: {},
    activeMissionLevel: '중등',
  };

  const ELEM_LESSONS = [
    {
      step: "1차시",
      subject: "사회 · 실과",
      title: "용돈과 가격의 비밀: 물가와 기업",
      tags: ["[6사02-01] 경제생활과 합리적 선택", "[6실02-02] 용돈 관리"],
      goal: "우리가 매일 소비하는 브랜드와 대표 기업이 어떻게 가치를 만들고 투자자들의 관심을 받는지 실제 기업 데이터로 살펴봅니다.",
      mission: "내가 아는 대표 기업(삼성전자 등)을 검색해 주가와 외국인·기관 수급을 확인해 보세요!",
      targetTabBtn: "tabBtnChecklist",
      scrollSelector: "#homeKrAnalysisSection",
    },
    {
      step: "2차시",
      subject: "수학",
      title: "퍼센트(%)와 시장 온도계 읽기",
      tags: ["[6수04-02] 비와 비율·백분율", "[6수05-01] 꺾은선그래프 해석"],
      goal: "백분율(%)과 꺾은선그래프의 흐름을 읽으며 시장의 심리 온도가 공포인지 탐욕인지 숫자로 판단해 봅니다.",
      mission: "CNN 공포·탐욕 지수와 VIX 그래프를 보고 시장이 공포 구간인지 안정 구간인지 찾아보세요!",
      targetTabBtn: "tabBtnChecklist",
      scrollSelector: "#clFgChart",
    },
    {
      step: "3차시",
      subject: "수학",
      title: "계절 따라 움직이는 시장의 리듬",
      tags: ["[6수03-01] 규칙성과 대응"],
      goal: "계절이 바뀌듯 주식 시장에도 월별로 잘 오르는 규칙이 있는지 과거 데이터에서 반복되는 대응 관계를 탐구합니다.",
      mission: "계절별 강세 업종과 월별 승률(%) 데이터를 살펴보고 계절의 규칙을 찾아보세요!",
      targetTabBtn: "tabBtnSeasonalPicks",
      scrollSelector: null,
    },
    {
      step: "4차시",
      subject: "실과",
      title: "나만의 '만약에(IF)' 투자 규칙 만들기",
      tags: ["[6실04-02] 소프트웨어와 알고리즘·선택 구조"],
      goal: "기분대로 사고팔지 않고, 조건문(IF-THEN) 알고리즘 규칙을 정해 차트를 보며 일관되게 실행하는 연습을 합니다.",
      mission: "감정 대신 '20일선 위에 있을 때만 매수한다' 같은 IF-THEN 규칙 1가지를 정해 차트게임을 플레이해 보세요!",
      targetTabBtn: "tabBtnChartGame",
      scrollSelector: null,
    },
    {
      step: "5차시",
      subject: "수학 · 사회",
      title: "달걀을 한 바구니에 담지 마라!",
      tags: ["[6수05-02] 평균과 가능성", "[6사02-02] 위험 분산"],
      goal: "주식·채권·금·현금에 25%씩 나누어 담는 분산투자 전략이 위기 속에서 어떻게 자산을 지키는지 확인합니다.",
      mission: "주식·채권·금·현금을 25%씩 나누어 담는 영구 포트폴리오의 연평균 수익률과 최대낙폭을 확인해 보세요!",
      targetTabBtn: "tabBtnPermanent",
      scrollSelector: null,
    },
  ];

  const FLIP_CARDS = [
    {
      emoji: "🍪",
      term: "주식",
      metaphor: "맛있는 과자 회사의 주인 조각",
      example: "내가 좋아하는 과자 회사의 주식을 1주 가지면, 나도 그 회사의 작은 주인이 되어 회사가 성장할 때 함께 기뻐할 수 있어요.",
    },
    {
      emoji: "🎁",
      term: "ETF",
      metaphor: "인기 과자 종합선물세트",
      example: "과자 1개만 고르기 어려울 때 인기 과자 100개를 한 상자에 담은 선물세트처럼, 여러 회사를 한 번에 담는 바구니예요.",
    },
    {
      emoji: "⛄",
      term: "복리",
      metaphor: "눈사람 굴리기 마법",
      example: "작은 눈덩이를 굴리면 붙은 눈 위에 또 눈이 붙어 점점 커지듯, 원금에 붙은 이자가 다시 새로운 이자를 낳는 마법이에요.",
    },
    {
      emoji: "🧺",
      term: "분산투자",
      metaphor: "달걀 여러 바구니에 나누기",
      example: "한 바구니를 떨어뜨려도 다른 바구니의 달걀은 무사하도록, 주식·채권·금·현금에 나누어 담아 위험을 줄이는 방법이에요.",
    },
    {
      emoji: "📏",
      term: "이동평균선",
      metaphor: "최근 며칠간의 평균 키재기",
      example: "하루하루 들쭉날쭉한 주가 대신 최근 20일·60일 평균 가격을 선으로 이어서 전체적인 방향(오르막/내리막)을 봐요.",
    },
    {
      emoji: "⏱️",
      term: "백테스트",
      metaphor: "타임머신 타고 내 규칙 시험하기",
      example: "내가 만든 투자 규칙이 실제로 잘 통할지, 타임머신을 타고 과거 10년·20년 전 데이터에 먼저 적용해 시험해 보는 거예요.",
    },
  ];

  const ELEM_QUIZ = [
    {
      id: "q1",
      question: "Q1. 한 회사만 사기 불안할 때 인기 회사 여러 개를 한 상자에 담아 살 수 있는 '종합선물세트' 같은 상품은 무엇일까요?",
      options: ["ETF (상장지수펀드)", "단리 저금통", "용돈 기입장"],
      answer: 0,
      explanation: "정답! ETF는 여러 기업의 주식이나 채권을 한 바구니에 담아 종합선물세트처럼 쉽게 분산투자할 수 있는 상품이에요.",
    },
    {
      id: "q2",
      question: "Q2. 눈사람을 굴릴수록 더 빠르게 커지는 것처럼, '이자에 이자가 계속 붙어' 자산이 불어나는 원리는 무엇일까요?",
      options: ["물가 하락", "복리 (눈덩이 효과)", "충동 소비"],
      answer: 1,
      explanation: "정답! 복리는 원금뿐만 아니라 그동안 쌓인 수익에도 다시 수익이 붙기 때문에 시간이 길어질수록 차이가 엄청나게 커져요.",
    },
    {
      id: "q3",
      question: "Q3. 내 투자 규칙이 과거에 실제로 잘 통했는지 데이터로 미리 시험해 보는 과정은 무엇일까요?",
      options: ["깜깜이 투자", "백테스트 (Backtest)", "영수증 모으기"],
      answer: 1,
      explanation: "정답! 백테스트는 타임머신처럼 과거 데이터를 이용해 내 규칙의 수익률과 위험도를 미리 점검해 보는 퀀트의 핵심 도구예요.",
    },
  ];

  function formatWon(val) {
    return `${Math.round(val).toLocaleString("ko-KR")}원`;
  }

  function bindMissionBannerControls() {
    const banner = document.getElementById("eduMissionBanner");
    const backBtn = document.getElementById("eduMissionBackBtn");
    const closeBtn = document.getElementById("eduMissionCloseBtn");
    if (closeBtn && !closeBtn.dataset.bound) {
      closeBtn.dataset.bound = "1";
      closeBtn.addEventListener("click", () => {
        if (banner) banner.style.display = "none";
      });
    }
    if (backBtn && !backBtn.dataset.bound) {
      backBtn.dataset.bound = "1";
      backBtn.addEventListener("click", () => {
        if (banner) banner.style.display = "none";
        const isElem = eduState.activeMissionLevel === "초등";
        const targetBtnId = isElem ? "tabBtnEduElementary" : "tabBtnEduMiddle";
        const targetBtn = document.getElementById(targetBtnId);
        if (targetBtn) targetBtn.click();
        setTimeout(() => {
          if (!isElem) {
            const journalEl = document.getElementById("qeMiddleJournalSection");
            if (journalEl) {
              journalEl.scrollIntoView({ behavior: "smooth", block: "start" });
              return;
            }
          }
          window.scrollTo({ top: 0, behavior: "smooth" });
        }, 120);
      });
    }
  }

  window.launchQuantEduMission = function ({
    level = "중등",
    lessonTitle = "",
    missionText = "",
    targetTabId = "tabBtnChecklist",
    targetAnchorId = null,
  } = {}) {
    eduState.activeMissionLevel = level;
    bindMissionBannerControls();

    const btn = targetTabId ? document.getElementById(targetTabId) : null;
    if (btn) btn.click();

    const banner = document.getElementById("eduMissionBanner");
    const titleEl = document.getElementById("eduMissionTitle");
    const textEl = document.getElementById("eduMissionText");
    const backBtn = document.getElementById("eduMissionBackBtn");
    if (titleEl) titleEl.textContent = `[${level}] ${lessonTitle}`;
    if (textEl) textEl.textContent = missionText;
    if (backBtn) {
      backBtn.innerHTML =
        level === "초등"
          ? '<i class="fa-solid fa-arrow-rotate-left"></i> 초등 퀀트 탐험대로 돌아가기'
          : '<i class="fa-solid fa-pen-to-square"></i> 탐구 일지 적으러 돌아가기';
    }
    if (banner) banner.style.display = "block";

    if (targetAnchorId) {
      setTimeout(() => {
        const selector = targetAnchorId.startsWith("#") ? targetAnchorId : `#${targetAnchorId}`;
        const target = document.querySelector(selector);
        if (target) {
          target.scrollIntoView({ behavior: "smooth", block: "center" });
        } else {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      }, 170);
    } else {
      setTimeout(() => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }, 50);
    }
  };

  function jumpToDashboardTarget(tabBtnId, scrollSelector, stepLabel, missionText, level, lessonTitle) {
    window.launchQuantEduMission({
      level: level || "초등",
      lessonTitle: lessonTitle ? `${stepLabel} | ${lessonTitle}` : stepLabel,
      missionText: missionText || "",
      targetTabId: tabBtnId,
      targetAnchorId: scrollSelector || null,
    });
  }

  function computeCompoundSeries(monthlyWon, years, annualRatePct) {
    const r = annualRatePct / 100 / 12;
    const labels = [];
    const principalSeries = [];
    const compoundSeries = [];

    for (let y = 1; y <= years; y++) {
      const m = y * 12;
      const principal = monthlyWon * m;
      let total = principal;
      if (r > 0) {
        total = monthlyWon * ((Math.pow(1 + r, m) - 1) / r) * (1 + r);
      }
      labels.push(`${y}년차`);
      principalSeries.push(Math.round(principal));
      compoundSeries.push(Math.round(total));
    }

    const finalPrincipal = principalSeries[principalSeries.length - 1] || 0;
    const finalTotal = compoundSeries[compoundSeries.length - 1] || 0;
    const gain = Math.max(0, finalTotal - finalPrincipal);
    const multiple = finalPrincipal > 0 ? finalTotal / finalPrincipal : 1;

    return {
      labels,
      principalSeries,
      compoundSeries,
      finalPrincipal,
      finalTotal,
      gain,
      multiple,
    };
  }

  function updateSnowmanSimulator() {
    const monthlyEl = document.getElementById("qeMonthlyInput");
    const yearsEl = document.getElementById("qeYearsInput");
    const rateEl = document.getElementById("qeRateInput");
    if (!monthlyEl || !yearsEl || !rateEl) return;

    const monthly = Math.min(100000, Math.max(5000, Number(monthlyEl.value) || 20000));
    const years = Math.min(20, Math.max(1, Number(yearsEl.value) || 10));
    const rate = Math.min(12, Math.max(2, Number(rateEl.value) || 7));

    const data = computeCompoundSeries(monthly, years, rate);

    const prinValEl = document.getElementById("qeSumPrincipal");
    const prinSubEl = document.getElementById("qeSumPrincipalSub");
    const snowValEl = document.getElementById("qeSumSnowman");
    const snowSubEl = document.getElementById("qeSumSnowmanSub");
    const gainValEl = document.getElementById("qeSumGain");
    const gainSubEl = document.getElementById("qeSumGainSub");

    if (prinValEl) prinValEl.textContent = formatWon(data.finalPrincipal);
    if (prinSubEl) prinSubEl.textContent = `${formatWon(monthly)} × ${years * 12}개월 저축`;
    if (snowValEl) snowValEl.textContent = formatWon(data.finalTotal);
    if (snowSubEl) snowSubEl.textContent = `연 ${rate}% 눈사람 굴리기 (${years}년 후)`;
    if (gainValEl) gainValEl.textContent = `+${formatWon(data.gain)}`;
    if (gainSubEl) {
      gainSubEl.textContent = `원금 대비 ${data.multiple.toFixed(2)}배 눈덩이 성장!`;
    }

    const canvas = document.getElementById("qeSnowmanChart");
    if (!canvas || typeof Chart === "undefined") return;

    if (eduState.snowmanChart) {
      eduState.snowmanChart.data.labels = data.labels;
      eduState.snowmanChart.data.datasets[0].data = data.principalSeries;
      eduState.snowmanChart.data.datasets[1].data = data.compoundSeries;
      eduState.snowmanChart.update();
      return;
    }

    eduState.snowmanChart = new Chart(canvas.getContext("2d"), {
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
              label: (ctx) => `${ctx.dataset.label}: ${formatWon(ctx.parsed.y)}`,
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

  function renderQuizScore() {
    const badge = document.getElementById("qeQuizScoreBadge");
    if (!badge) return;
    const answeredCount = Object.keys(eduState.quizAnswers).length;
    const correctCount = Object.values(eduState.quizAnswers).filter(Boolean).length;
    const stars = "⭐".repeat(correctCount) + "☆".repeat(Math.max(0, ELEM_QUIZ.length - correctCount));
    if (answeredCount === 0) {
      badge.textContent = `획득 별점: ☆☆☆ (0 / ${ELEM_QUIZ.length})`;
    } else if (answeredCount === ELEM_QUIZ.length) {
      badge.textContent = `완료! 획득 별점: ${stars} (${correctCount} / ${ELEM_QUIZ.length} 정답)`;
    } else {
      badge.textContent = `획득 별점: ${stars} (${correctCount} / ${ELEM_QUIZ.length} 진행 중)`;
    }
  }

  function bindElemInteractions(root) {
    root.querySelectorAll("[data-qe-jump]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const tabId = btn.getAttribute("data-qe-jump");
        const scrollSel = btn.getAttribute("data-qe-scroll") || null;
        const stepLabel = btn.getAttribute("data-qe-step") || "";
        const titleText = btn.getAttribute("data-qe-title") || "";
        const missionText = btn.getAttribute("data-qe-mission") || "";
        jumpToDashboardTarget(tabId, scrollSel, stepLabel, missionText, "초등", titleText);
      });
    });

    const pairs = [
      ["qeMonthlySlider", "qeMonthlyInput"],
      ["qeYearsSlider", "qeYearsInput"],
      ["qeRateSlider", "qeRateInput"],
    ];
    pairs.forEach(([sliderId, inputId]) => {
      const slider = document.getElementById(sliderId);
      const input = document.getElementById(inputId);
      if (!slider || !input) return;
      slider.addEventListener("input", () => {
        input.value = slider.value;
        updateSnowmanSimulator();
      });
      input.addEventListener("input", () => {
        slider.value = input.value;
        updateSnowmanSimulator();
      });
    });

    root.querySelectorAll(".qe-flip-card").forEach((card) => {
      card.addEventListener("click", () => {
        card.classList.toggle("flipped");
      });
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          card.classList.toggle("flipped");
        }
      });
    });

    root.querySelectorAll(".qe-quiz-opt").forEach((optBtn) => {
      optBtn.addEventListener("click", () => {
        const qId = optBtn.getAttribute("data-qid");
        const chosenIdx = Number(optBtn.getAttribute("data-idx"));
        const quizItem = ELEM_QUIZ.find((q) => q.id === qId);
        if (!quizItem || eduState.quizAnswers[qId] !== undefined) return;

        const isCorrect = chosenIdx === quizItem.answer;
        eduState.quizAnswers[qId] = isCorrect;

        const card = optBtn.closest(".qe-quiz-card");
        if (card) {
          card.querySelectorAll(".qe-quiz-opt").forEach((b, idx) => {
            b.disabled = true;
            if (idx === quizItem.answer) b.classList.add("is-correct");
            else if (idx === chosenIdx && !isCorrect) b.classList.add("is-wrong");
          });
          const fb = card.querySelector(".qe-quiz-feedback");
          if (fb) {
            fb.textContent = isCorrect
              ? quizItem.explanation
              : `아쉬워요! ${quizItem.explanation}`;
            fb.classList.add("show", isCorrect ? "correct" : "wrong");
          }
        }
        renderQuizScore();
      });
    });

    const resetBtn = document.getElementById("qeQuizResetBtn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        eduState.quizAnswers = {};
        root.querySelectorAll(".qe-quiz-card").forEach((card) => {
          card.querySelectorAll(".qe-quiz-opt").forEach((b) => {
            b.disabled = false;
            b.classList.remove("is-correct", "is-wrong");
          });
          const fb = card.querySelector(".qe-quiz-feedback");
          if (fb) {
            fb.textContent = "";
            fb.classList.remove("show", "correct", "wrong");
          }
        });
        renderQuizScore();
      });
    }
  }

  function renderElemHub() {
    const root = document.getElementById("quantEduElemRoot");
    if (!root) return;

    const lessonsHtml = ELEM_LESSONS.map(
      (item) => `
      <article class="qe-lesson-card">
        <div>
          <div class="qe-lesson-top">
            <span class="qe-lesson-badge">${item.step}</span>
            <span class="qe-lesson-subject">${item.subject}</span>
          </div>
          <h3 class="qe-lesson-title">${item.title}</h3>
          <div class="qe-lesson-tags">
            ${item.tags.map((t) => `<span class="qe-ach-tag">${t}</span>`).join("")}
          </div>
          <p class="qe-lesson-goal">${item.goal}</p>
          <div class="qe-lesson-mission"><strong>🎯 미션:</strong> ${item.mission}</div>
        </div>
        <button type="button" class="qe-lesson-btn" data-qe-jump="${item.targetTabBtn}" data-qe-step="${item.step}" data-qe-title="${item.title.replace(/"/g, '&quot;')}" data-qe-mission="${item.mission.replace(/"/g, '&quot;')}" ${
          item.scrollSelector ? `data-qe-scroll="${item.scrollSelector}"` : ""
        }>
          <i class="fa-solid fa-rocket"></i> 지금 웹앱에서 실습하기
        </button>
      </article>
    `
    ).join("");

    const flipCardsHtml = FLIP_CARDS.map(
      (c) => `
      <div class="qe-flip-card" role="button" tabindex="0" aria-label="${c.term} 설명 보기">
        <div class="qe-flip-inner">
          <div class="qe-flip-face qe-flip-front">
            <div class="qe-flip-emoji">${c.emoji}</div>
            <div class="qe-flip-term">${c.term}</div>
            <div class="qe-flip-hint"><i class="fa-solid fa-rotate"></i> 클릭해서 뒤집기</div>
          </div>
          <div class="qe-flip-face qe-flip-back">
            <div class="qe-flip-back-title">${c.emoji} ${c.term}</div>
            <div class="qe-flip-back-metaphor">"${c.metaphor}"</div>
            <div class="qe-flip-back-example">${c.example}</div>
          </div>
        </div>
      </div>
    `
    ).join("");

    const quizHtml = ELEM_QUIZ.map(
      (q) => `
      <div class="qe-quiz-card">
        <p class="qe-quiz-q">${q.question}</p>
        <div class="qe-quiz-options">
          ${q.options
            .map(
              (opt, idx) =>
                `<button type="button" class="qe-quiz-opt" data-qid="${q.id}" data-idx="${idx}">${idx + 1}. ${opt}</button>`
            )
            .join("")}
        </div>
        <div class="qe-quiz-feedback"></div>
      </div>
    `
    ).join("");

    root.innerHTML = `
      <div class="qe-container">
        <div id="quantStarsGameRoot" data-i18n-skip="true"></div>
        <header class="qe-hero-banner">
          <div class="qe-hero-top-row">
            <span class="qe-hero-badge"><i class="fa-solid fa-seedling"></i> 2022 개정 교육과정 연계 · 초등 커리큘럼</span>
            <div class="qe-hero-meta-tags">
              <span class="qe-meta-chip"><i class="fa-solid fa-user-graduate"></i> 대상: 초등 5~6학년</span>
              <span class="qe-meta-chip"><i class="fa-solid fa-book"></i> 연계 교과: 수학 · 사회 · 실과</span>
            </div>
          </div>
          <h1 class="qe-hero-title">초등 퀀트 탐험대: 숫자와 규칙으로 배우는 슬기로운 경제·데이터 탐험</h1>
          <p class="qe-hero-subtitle">용돈 관리에서 출발해 퍼센트·그래프 읽기, 계절성 규칙, IF 알고리즘, 분산투자까지 대시보드 실전 교구와 함께 체험하는 5차시 탐험 코스입니다.</p>
        </header>

        <!-- 5차시 수업 로드맵 -->
        <section class="qe-section">
          <div class="qe-section-header">
            <div class="qe-section-title-wrap">
              <span class="qe-section-icon"><i class="fa-solid fa-map-location-dot"></i></span>
              <div>
                <h2 class="qe-section-title">2022 개정 교육과정 5차시 수업 로드맵</h2>
                <p class="qe-section-desc">각 차시의 '실습 화면 바로가기'를 누르면 실제 데이터 화면으로 즉시 이동합니다.</p>
              </div>
            </div>
          </div>
          <div class="qe-roadmap-grid">${lessonsHtml}</div>
        </section>

        <!-- 인터랙티브 교구 ①: 복리 눈사람 시뮬레이터 -->
        <section class="qe-section">
          <div class="qe-section-header">
            <div class="qe-section-title-wrap">
              <span class="qe-section-icon" style="background: rgba(56, 189, 248, 0.16); color: #38bdf8;"><i class="fa-solid fa-snowman"></i></span>
              <div>
                <h2 class="qe-section-title">⛄ 복리 눈사람 시뮬레이터</h2>
                <p class="qe-section-desc">매달 모으는 용돈과 시간, 수익률을 조절해 복리 눈덩이가 얼마나 커지는지 직접 확인해 보세요.</p>
              </div>
            </div>
          </div>

          <div class="qe-snowman-layout">
            <div class="qe-snowman-controls">
              <div class="qe-control-item">
                <div class="qe-control-header">
                  <label class="qe-control-label" for="qeMonthlySlider">매달 모으는 용돈</label>
                  <div class="qe-control-num-wrap">
                    <input type="number" id="qeMonthlyInput" class="qe-num-input" min="5000" max="100000" step="1000" value="20000">
                    <span class="qe-num-unit">원</span>
                  </div>
                </div>
                <input type="range" id="qeMonthlySlider" class="qe-range-slider" min="5000" max="100000" step="5000" value="20000">
                <div class="qe-range-hints"><span>5,000원</span><span>100,000원</span></div>
              </div>

              <div class="qe-control-item">
                <div class="qe-control-header">
                  <label class="qe-control-label" for="qeYearsSlider">모으는 기간</label>
                  <div class="qe-control-num-wrap">
                    <input type="number" id="qeYearsInput" class="qe-num-input" min="1" max="20" step="1" value="10">
                    <span class="qe-num-unit">년</span>
                  </div>
                </div>
                <input type="range" id="qeYearsSlider" class="qe-range-slider" min="1" max="20" step="1" value="10">
                <div class="qe-range-hints"><span>1년</span><span>20년</span></div>
              </div>

              <div class="qe-control-item">
                <div class="qe-control-header">
                  <label class="qe-control-label" for="qeRateSlider">연평균 수익률 (눈사람 굴리기 속도)</label>
                  <div class="qe-control-num-wrap">
                    <input type="number" id="qeRateInput" class="qe-num-input" min="2" max="12" step="0.5" value="7">
                    <span class="qe-num-unit">%</span>
                  </div>
                </div>
                <input type="range" id="qeRateSlider" class="qe-range-slider" min="2" max="12" step="0.5" value="7">
                <div class="qe-range-hints"><span>2%</span><span>12%</span></div>
              </div>

              <div class="qe-snowman-tip">
                💡 <strong>탐구 팁:</strong> 기간을 10년에서 20년으로 늘리면 하늘색 선(복리 눈사람)이 회색 막대(저금통)보다 얼마나 가파르게 솟아오르는지 관찰해 보세요!
              </div>
            </div>

            <div class="qe-snowman-visual">
              <div class="qe-summary-cards">
                <div class="qe-summary-card">
                  <span class="qe-sum-label">🐷 그냥 저금통에 모았을 때 (원금 합계)</span>
                  <span class="qe-sum-value" id="qeSumPrincipal">-</span>
                  <span class="qe-sum-sub" id="qeSumPrincipalSub">-</span>
                </div>
                <div class="qe-summary-card highlight-snow">
                  <span class="qe-sum-label">⛄ 복리 눈사람으로 굴렸을 때 (최종 자산)</span>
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
        </section>

        <!-- 인터랙티브 교구 ②: 용어 플립 카드 6종 & 미니 퀴즈 -->
        <section class="qe-section">
          <div class="qe-section-header">
            <div class="qe-section-title-wrap">
              <span class="qe-section-icon" style="background: rgba(16, 185, 129, 0.16); color: #34d399;"><i class="fa-solid fa-layer-group"></i></span>
              <div>
                <h2 class="qe-section-title">🃏 초등 눈높이 퀀트 용어 플립 카드</h2>
                <p class="qe-section-desc">카드를 클릭하면 초등학생 눈높이의 비유와 실생활 예시가 나타납니다.</p>
              </div>
            </div>
          </div>

          <div class="qe-flip-grid">${flipCardsHtml}</div>

          <div class="qe-quiz-box">
            <div class="qe-quiz-header">
              <h3 class="qe-quiz-title"><i class="fa-solid fa-circle-question text-primary"></i> 오늘의 초등 퀀트 퀴즈</h3>
              <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                <span class="qe-quiz-score-badge" id="qeQuizScoreBadge">획득 별점: ☆☆☆ (0 / 3)</span>
                <button type="button" class="qe-quiz-reset-btn" id="qeQuizResetBtn"><i class="fa-solid fa-rotate-left"></i> 다시 풀기</button>
              </div>
            </div>
            <div class="qe-quiz-list">${quizHtml}</div>
          </div>
        </section>

        <!-- 초등 맞춤형 AI 퀀트 튜터 -->
        <section class="qe-section">
          <div class="qe-section-header">
            <div class="qe-section-title-wrap">
              <span class="qe-section-icon" style="background: rgba(139, 92, 246, 0.18); color: #c4b5fd; border-color: rgba(139, 92, 246, 0.35);"><i class="fa-solid fa-robot"></i></span>
              <div>
                <h2 class="qe-section-title">🤖 초등 맞춤형 AI 퀀트 튜터</h2>
                <p class="qe-section-desc">어려운 경제·투자 용어나 눈사람 시뮬레이터 결과를 초등학생 눈높이로 친절하게 물어보세요.</p>
              </div>
            </div>
          </div>
          <div id="eduElemAiChatContainer"></div>
        </section>
      </div>
    `;

    bindElemInteractions(root);
    updateSnowmanSimulator();
    if (typeof window.initQuantStarsIfNeeded === "function") {
      window.initQuantStarsIfNeeded();
    }
    if (window.QuantAiChat && typeof window.QuantAiChat.mount === "function") {
      window.QuantAiChat.mount("eduElemAiChatContainer", {
        tabKey: "edu_elem",
        tabName: "초등 AI 퀀트 튜터",
        suggestions: [
          "복리가 왜 눈사람 굴리기와 비슷한가요?",
          "ETF를 과자 종합선물세트로 쉽게 설명해 주세요!",
          "달걀을 한 바구니에 담지 말라는 뜻이 무엇인가요?",
        ],
        getContextSummary: () => {
          const m = document.getElementById("qeMonthlyInput")?.value || "20000";
          const y = document.getElementById("qeYearsInput")?.value || "10";
          const r = document.getElementById("qeRateInput")?.value || "7";
          const prin = document.getElementById("qeSumPrincipal")?.textContent || "-";
          const snow = document.getElementById("qeSumSnowman")?.textContent || "-";
          return [
            "[대상: 초등 5~6학년 퀀트 탐험대 · 2022 개정 교육과정 연계]",
            "답변 스타일: 초등학생이 이해하기 쉬운 일상 비유(용돈, 과자, 눈사람 등)와 따뜻한 존댓말로 설명하세요.",
            `현재 복리 눈사람 시뮬레이터 설정: 매월 ${m}원, 기간 ${y}년, 연평균 수익률 ${r}%`,
            `시뮬레이션 결과: 저금통 원금 ${prin} vs 복리 눈사람 최종 자산 ${snow}`,
          ].join("\n");
        },
      });
    }
  }

  // ==========================================================================
  // [중등] 퀀트 팩터 연구소 모듈
  // ==========================================================================
  const MIDDLE_JOURNAL_STORAGE_KEY = "mq_edu_middle_journal_v1";

  const MIDDLE_LESSONS = [
    {
      step: "1차시",
      subject: "수학 · 사회",
      title: "기업의 성적표 해독: PER·PBR·ROE",
      tags: ["[9수02-01] 문자와 식·비례식", "[9사(일사)04-02] 시장경제와 기업"],
      formula: "PER = 시가총액 ÷ 순이익  |  PBR = 시가총액 ÷ 자본  |  ROE = (순이익 ÷ 자본) × 100",
      goal: "이익 대비 주가(PER), 자산 대비 주가(PBR), 자기자본이익률(ROE)의 비례 관계를 계산해 저평가 우량 기업을 판별합니다.",
      mission: "국내·해외 펀더멘털 분석기에서 동일 업종 두 기업의 PER·PBR·ROE를 비교해 저평가 우량주를 판별해 보세요!",
      targetTabBtn: "tabBtnChecklist",
      scrollSelector: "#homeKrAnalysisSection",
    },
    {
      step: "2차시",
      subject: "수학",
      title: "이동평균선과 통계적 추세 분석",
      tags: ["[9수03-01] 함수와 그래프", "[9수04-01] 대푯값과 산포도"],
      formula: "SMA(n) = (P₁ + P₂ + … + Pₙ) ÷ n  |  이격도 = (현재가 ÷ SMA) × 100",
      goal: "일별 가격 변동(노이즈)을 이동평균 함수로 정제하고, 20일·60일선 이격도와 RSI의 통계적 위치를 해석합니다.",
      mission: "매수·매도 체크리스트에서 20일선·60일선 이격도와 RSI 지표를 확인해 추세의 통계적 위치를 해석해 보세요!",
      targetTabBtn: "tabBtnChecklist",
      scrollSelector: null,
    },
    {
      step: "3차시",
      subject: "정보",
      title: "마법공식과 다중 조건 팩터 스크리닝",
      tags: ["[9정02-03] 데이터 수집·전처리·조건 필터링"],
      formula: "종합 점수 = w₁·가치(저PER·PBR) + w₂·수익성(고ROE) + w₃·모멘텀(12M)",
      goal: "재무 데이터를 구조화하고 가치(PER)·수익성(ROE)·F-Score 조건을 조합해 상위 종목을 추출하는 필터링 알고리즘을 실습합니다.",
      mission: "마법공식에서 가치(PER)·수익성(ROE)·F-Score 조건을 조합해 조건 필터링 알고리즘의 결과를 확인해 보세요!",
      targetTabBtn: "tabBtnCustomQuant",
      scrollSelector: null,
    },
    {
      step: "4차시",
      subject: "정보 · 수학",
      title: "과거 데이터로 전략 검증하기: 백테스트",
      tags: ["[9정03-02] 알고리즘 설계와 시뮬레이션", "[9수04-02] 확률과 통계"],
      formula: "CAGR = (최종자산 ÷ 초기자산)^(1/n) - 1  |  승률 = (수익 구간 ÷ 전체 구간) × 100",
      goal: "설계한 투자 알고리즘을 과거 데이터 시뮬레이션에 적용해 리밸런싱 주기와 자산군에 따른 CAGR과 MDD 변화를 검증합니다.",
      mission: "리밸런싱 주기와 자산군을 변경하며 CAGR(연평균 수익률)과 MDD(최대낙폭)가 어떻게 달라지는지 실험해 보세요!",
      targetTabBtn: "tabBtnDynamic",
      scrollSelector: null,
    },
    {
      step: "5차시",
      subject: "사회 · 정보",
      title: "행동재무학과 리스크(MDD·손익비) 관리 실전",
      tags: ["[9사(일사)05-01] 금융생활과 의사결정", "[9정04-02] 데이터 기반 판단"],
      formula: "MDD = (저점 - 직전 고점) ÷ 직전 고점  |  손익비 = 평균 이익 ÷ 평균 손실",
      goal: "심리적 편향을 줄이고 3종목 이상 분산 포트폴리오와 손절·비중 원칙을 지키는 데이터 기반 의사결정을 훈련합니다.",
      mission: "모의 시뮬레이션에서 3종목 이상 분산 포트폴리오를 구성하고 손절·비중 원칙을 지켜 매매해 보세요!",
      targetTabBtn: "tabBtnSimTrading",
      scrollSelector: null,
    },
  ];

  // 교육용 대표 기업 8종 (반도체·AI·플랫폼·소비재·금융·바이오·배당가치주)
  const SAMPLE_FACTORS_DATA = [
    { ticker: "005930.KS", name: "삼성전자", sector: "반도체 · 하드웨어", per: 13.5, pbr: 1.15, roe: 9.8, opm: 12.4, mom12m: 14.2 },
    { ticker: "000660.KS", name: "SK하이닉스", sector: "반도체 · AI 메모리", per: 9.8, pbr: 1.85, roe: 21.5, opm: 26.8, mom12m: 42.5 },
    { ticker: "NVDA", name: "NVIDIA", sector: "AI · GPU 반도체", per: 44.2, pbr: 28.4, roe: 68.5, opm: 56.2, mom12m: 78.4 },
    { ticker: "035420.KS", name: "NAVER", sector: "플랫폼 · 인터넷", per: 19.4, pbr: 1.28, roe: 8.6, opm: 17.5, mom12m: 8.5 },
    { ticker: "105560.KS", name: "KB금융", sector: "금융 · 배당가치", per: 6.8, pbr: 0.58, roe: 10.4, opm: 31.2, mom12m: 29.4 },
    { ticker: "068270.KS", name: "셀트리온", sector: "바이오 · 헬스케어", per: 34.6, pbr: 2.65, roe: 9.2, opm: 22.8, mom12m: 19.7 },
    { ticker: "005380.KS", name: "현대차", sector: "모빌리티 · 가치주", per: 5.4, pbr: 0.62, roe: 13.2, opm: 9.1, mom12m: 11.0 },
    { ticker: "033780.KS", name: "KT&G", sector: "필수소비재 · 배당가치", per: 11.2, pbr: 1.05, roe: 11.8, opm: 20.4, mom12m: 18.6 },
  ];

  const MF_PRESETS = {
    magic: { label: "균형 마법공식형 40:40:20", value: 40, quality: 40, momentum: 20 },
    value: { label: "저평가 가치투자형 60:30:10", value: 60, quality: 30, momentum: 10 },
    growth: { label: "성장 모멘텀형 20:30:50", value: 20, quality: 30, momentum: 50 },
  };

  function minMaxNorm(val, min, max, invert = false) {
    if (max === min) return 50;
    const ratio = (val - min) / (max - min);
    const clamped = Math.max(0, Math.min(1, ratio));
    return (invert ? 1 - clamped : clamped) * 100;
  }

  function computeMultiFactorRankings(wValRaw, wQualRaw, wMomRaw) {
    const sum = wValRaw + wQualRaw + wMomRaw;
    const wVal = sum > 0 ? wValRaw / sum : 1 / 3;
    const wQual = sum > 0 ? wQualRaw / sum : 1 / 3;
    const wMom = sum > 0 ? wMomRaw / sum : 1 / 3;

    const pers = SAMPLE_FACTORS_DATA.map((d) => d.per);
    const pbrs = SAMPLE_FACTORS_DATA.map((d) => d.pbr);
    const roes = SAMPLE_FACTORS_DATA.map((d) => d.roe);
    const opms = SAMPLE_FACTORS_DATA.map((d) => d.opm);
    const moms = SAMPLE_FACTORS_DATA.map((d) => d.mom12m);

    const minPer = Math.min(...pers), maxPer = Math.max(...pers);
    const minPbr = Math.min(...pbrs), maxPbr = Math.max(...pbrs);
    const minRoe = Math.min(...roes), maxRoe = Math.max(...roes);
    const minOpm = Math.min(...opms), maxOpm = Math.max(...opms);
    const minMom = Math.min(...moms), maxMom = Math.max(...moms);

    const scored = SAMPLE_FACTORS_DATA.map((item) => {
      const valueScore =
        minMaxNorm(item.per, minPer, maxPer, true) * 0.55 +
        minMaxNorm(item.pbr, minPbr, maxPbr, true) * 0.45;
      const qualityScore =
        minMaxNorm(item.roe, minRoe, maxRoe, false) * 0.6 +
        minMaxNorm(item.opm, minOpm, maxOpm, false) * 0.4;
      const momentumScore = minMaxNorm(item.mom12m, minMom, maxMom, false);

      const totalScore = valueScore * wVal + qualityScore * wQual + momentumScore * wMom;
      return {
        ...item,
        valueScore,
        qualityScore,
        momentumScore,
        totalScore,
      };
    });

    scored.sort((a, b) => b.totalScore - a.totalScore);
    return {
      weights: {
        valuePct: Math.round(wVal * 100),
        qualityPct: Math.round(wQual * 100),
        momentumPct: Math.max(0, 100 - Math.round(wVal * 100) - Math.round(wQual * 100)),
      },
      rows: scored,
    };
  }

  function updateMultiFactorLab() {
    const valInput = document.getElementById("qeMfValInput");
    const qualInput = document.getElementById("qeMfQualInput");
    const momInput = document.getElementById("qeMfMomInput");
    if (!valInput || !qualInput || !momInput) return;

    const wVal = Math.max(0, Math.min(100, Number(valInput.value) || 0));
    const wQual = Math.max(0, Math.min(100, Number(qualInput.value) || 0));
    const wMom = Math.max(0, Math.min(100, Number(momInput.value) || 0));

    const { weights, rows } = computeMultiFactorRankings(wVal, wQual, wMom);

    const normEl = document.getElementById("qeMfNormPills");
    if (normEl) {
      normEl.textContent = `가치 ${weights.valuePct}% · 수익성 ${weights.qualityPct}% · 모멘텀 ${weights.momentumPct}%`;
    }

    const top3 = rows.slice(0, 3);
    const avgPer = top3.reduce((acc, r) => acc + r.per, 0) / top3.length;
    const avgRoe = top3.reduce((acc, r) => acc + r.roe, 0) / top3.length;

    const top1El = document.getElementById("qeMfTop1");
    const top1SubEl = document.getElementById("qeMfTop1Sub");
    const avgPerEl = document.getElementById("qeMfTop3Per");
    const avgRoeEl = document.getElementById("qeMfTop3Roe");

    if (top1El && rows[0]) top1El.textContent = `${rows[0].name} (${rows[0].totalScore.toFixed(1)}점)`;
    if (top1SubEl && rows[0]) top1SubEl.textContent = `Top 3: ${top3.map((r) => r.name).join(" · ")}`;
    if (avgPerEl) avgPerEl.textContent = `${avgPer.toFixed(1)}배`;
    if (avgRoeEl) avgRoeEl.textContent = `${avgRoe.toFixed(1)}%`;

    const tbody = document.getElementById("qeMfTableBody");
    if (!tbody) return;
    const hasPrev = Object.keys(eduState.prevMfRanks).length > 0;
    const nextRanks = {};
    tbody.innerHTML = rows
      .map((r, idx) => {
        const rank = idx + 1;
        nextRanks[r.ticker] = rank;
        const rankCls = rank <= 3 ? `rank-${rank}` : "";
        const rowCls = rank <= 3 ? "is-top3" : "";
        let deltaHtml = '<span class="qe-rank-delta flat">-</span>';
        if (hasPrev && eduState.prevMfRanks[r.ticker] !== undefined) {
          const diff = eduState.prevMfRanks[r.ticker] - rank;
          if (diff > 0) deltaHtml = `<span class="qe-rank-delta up">▲${diff}</span>`;
          else if (diff < 0) deltaHtml = `<span class="qe-rank-delta down">▼${Math.abs(diff)}</span>`;
        }
        return `
          <tr class="${rowCls}">
            <td><div class="qe-rank-cell"><span class="qe-rank-badge ${rankCls}">${rank}</span>${deltaHtml}</div></td>
            <td>
              <strong>${r.name}</strong>
              <span class="qe-sector-tag">${r.ticker} · ${r.sector}</span>
            </td>
            <td>
              <div class="qe-score-bar-wrap">
                <span style="font-family:'JetBrains Mono',monospace; font-weight:700; min-width:42px;">${r.totalScore.toFixed(1)}</span>
                <div class="qe-score-bar-track">
                  <div class="qe-score-bar-fill" style="width:${Math.min(100, Math.max(5, r.totalScore)).toFixed(1)}%;"></div>
                </div>
              </div>
            </td>
            <td style="font-family:'JetBrains Mono',monospace;">${r.per.toFixed(1)}</td>
            <td style="font-family:'JetBrains Mono',monospace;">${r.pbr.toFixed(2)}</td>
            <td style="font-family:'JetBrains Mono',monospace; color:#6ee7b7;">${r.roe.toFixed(1)}%</td>
            <td style="font-family:'JetBrains Mono',monospace; color:#93c5fd;">+${r.mom12m.toFixed(1)}%</td>
          </tr>
        `;
      })
      .join("");
    eduState.prevMfRanks = nextRanks;
  }

  function getJournalDataFromForm() {
    return {
      student: (document.getElementById("qeMidStudentInfo")?.value || "").trim(),
      topic: (document.getElementById("qeMidTopic")?.value || "").trim(),
      hypothesis: (document.getElementById("qeMidHypothesis")?.value || "").trim(),
      conditions: (document.getElementById("qeMidConditions")?.value || "").trim(),
      results: (document.getElementById("qeMidResults")?.value || "").trim(),
      conclusion: (document.getElementById("qeMidConclusion")?.value || "").trim(),
      savedAt: new Date().toLocaleString("ko-KR"),
    };
  }

  function restoreMiddleJournal() {
    try {
      const raw = localStorage.getItem(MIDDLE_JOURNAL_STORAGE_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw);
      if (document.getElementById("qeMidStudentInfo")) document.getElementById("qeMidStudentInfo").value = saved.student || "";
      if (document.getElementById("qeMidTopic")) document.getElementById("qeMidTopic").value = saved.topic || "";
      if (document.getElementById("qeMidHypothesis")) document.getElementById("qeMidHypothesis").value = saved.hypothesis || "";
      if (document.getElementById("qeMidConditions")) document.getElementById("qeMidConditions").value = saved.conditions || "";
      if (document.getElementById("qeMidResults")) document.getElementById("qeMidResults").value = saved.results || "";
      if (document.getElementById("qeMidConclusion")) document.getElementById("qeMidConclusion").value = saved.conclusion || "";
      const statusEl = document.getElementById("qeJournalStatus");
      if (statusEl && saved.savedAt) {
        statusEl.textContent = `임시저장 불러옴 (${saved.savedAt})`;
      }
    } catch (_) {}
  }

  function escapeHtmlText(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function openPrintPreviewModal() {
    const data = getJournalDataFromForm();
    const modal = document.getElementById("qePrintModalBackdrop");
    const sheet = document.getElementById("qeA4SheetBody");
    if (!modal || !sheet) return;

    sheet.innerHTML = `
      <h2>[중등 퀀트교육연구소] 퀀트 탐구 일지 (수행평가 보고서)</h2>
      <div class="qe-a4-meta">
        <strong>학번·이름:</strong> ${escapeHtmlText(data.student || "(미입력)")} &nbsp;|&nbsp;
        <strong>탐구 주제:</strong> ${escapeHtmlText(data.topic || "(미입력)")} &nbsp;|&nbsp;
        <strong>작성일시:</strong> ${escapeHtmlText(data.savedAt)}
      </div>
      <div class="qe-a4-block">
        <h4>1. 가설 설정 (Hypothesis)</h4>
        <p>${escapeHtmlText(data.hypothesis || "작성된 내용이 없습니다.")}</p>
      </div>
      <div class="qe-a4-block">
        <h4>2. 실험 조건 (사용 지표 · 기간 · 리밸런싱)</h4>
        <p>${escapeHtmlText(data.conditions || "작성된 내용이 없습니다.")}</p>
      </div>
      <div class="qe-a4-block">
        <h4>3. 실험 결과 (CAGR · MDD · 승률)</h4>
        <p>${escapeHtmlText(data.results || "작성된 내용이 없습니다.")}</p>
      </div>
      <div class="qe-a4-block">
        <h4>4. 데이터 기반 결론 및 한계점 성찰</h4>
        <p>${escapeHtmlText(data.conclusion || "작성된 내용이 없습니다.")}</p>
      </div>
    `;
    modal.classList.add("open");
  }

  function printJournalPopup() {
    const data = getJournalDataFromForm();
    const printWin = window.open("", "_blank", "width=840,height=920");
    if (!printWin) {
      window.print();
      return;
    }
    printWin.document.write(`
      <!DOCTYPE html>
      <html lang="ko">
      <head>
        <meta charset="UTF-8">
        <title>퀀트 탐구 일지 - ${escapeHtmlText(data.student || "학생")}</title>
        <style>
          @page { size: A4; margin: 18mm; }
          body { font-family: 'Malgun Gothic', 'Apple SD Gothic Neo', sans-serif; color: #0f172a; line-height: 1.6; }
          h1 { font-size: 20px; margin-bottom: 6px; border-bottom: 2px solid #0f172a; padding-bottom: 8px; }
          .meta { font-size: 13px; color: #475569; margin-bottom: 18px; }
          .sec { border: 1px solid #cbd5e1; border-radius: 6px; padding: 12px 14px; margin-bottom: 14px; background: #f8fafc; }
          .sec h3 { margin: 0 0 6px; font-size: 14px; color: #1e293b; }
          .sec p { margin: 0; font-size: 13px; white-space: pre-wrap; }
        </style>
      </head>
      <body>
        <h1>[중등 퀀트교육연구소] 퀀트 탐구 일지</h1>
        <div class="meta"><strong>학번·이름:</strong> ${escapeHtmlText(data.student || "-")} &nbsp;|&nbsp; <strong>탐구 주제:</strong> ${escapeHtmlText(data.topic || "-")} &nbsp;|&nbsp; <strong>작성일:</strong> ${escapeHtmlText(data.savedAt)}</div>
        <div class="sec"><h3>1. 가설 설정 (Hypothesis)</h3><p>${escapeHtmlText(data.hypothesis || "-")}</p></div>
        <div class="sec"><h3>2. 실험 조건 (사용 지표 · 기간 · 리밸런싱)</h3><p>${escapeHtmlText(data.conditions || "-")}</p></div>
        <div class="sec"><h3>3. 실험 결과 (CAGR · MDD · 승률)</h3><p>${escapeHtmlText(data.results || "-")}</p></div>
        <div class="sec"><h3>4. 데이터 기반 결론 및 한계점 성찰</h3><p>${escapeHtmlText(data.conclusion || "-")}</p></div>
      </body>
      </html>
    `);
    printWin.document.close();
    printWin.focus();
    setTimeout(() => printWin.print(), 250);
  }

  function downloadJournalTxt() {
    const data = getJournalDataFromForm();
    const lines = [
      "==================================================",
      "[중등 퀀트교육연구소] 퀀트 탐구 일지 (수행평가 워크시트)",
      "==================================================",
      `학번·이름: ${data.student || "(미입력)"}`,
      `탐구 주제: ${data.topic || "(미입력)"}`,
      `작성일시: ${data.savedAt}`,
      "",
      "[1. 가설 설정 (Hypothesis)]",
      data.hypothesis || "-",
      "",
      "[2. 실험 조건 (사용 지표 · 기간 · 리밸런싱)]",
      data.conditions || "-",
      "",
      "[3. 실험 결과 (CAGR · MDD · 승률)]",
      data.results || "-",
      "",
      "[4. 데이터 기반 결론 및 한계점 성찰]",
      data.conclusion || "-",
      "",
    ];
    const blob = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    const safeName = (data.student || "학생").replace(/[^가-힣a-zA-Z0-9_-]/g, "_");
    a.href = url;
    a.download = `퀀트_탐구일지_${safeName}.txt`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function bindMiddleInteractions(root) {
    root.querySelectorAll("[data-qe-jump]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const tabId = btn.getAttribute("data-qe-jump");
        const scrollSel = btn.getAttribute("data-qe-scroll") || null;
        jumpToDashboardTarget(tabId, scrollSel);
      });
    });

    const mfPairs = [
      ["qeMfValSlider", "qeMfValInput"],
      ["qeMfQualSlider", "qeMfQualInput"],
      ["qeMfMomSlider", "qeMfMomInput"],
    ];
    mfPairs.forEach(([sId, iId]) => {
      const s = document.getElementById(sId);
      const i = document.getElementById(iId);
      if (!s || !i) return;
      s.addEventListener("input", () => {
        i.value = s.value;
        root.querySelectorAll(".qe-preset-btn").forEach((b) => b.classList.remove("active"));
        updateMultiFactorLab();
      });
      i.addEventListener("input", () => {
        s.value = i.value;
        root.querySelectorAll(".qe-preset-btn").forEach((b) => b.classList.remove("active"));
        updateMultiFactorLab();
      });
    });

    root.querySelectorAll(".qe-preset-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.getAttribute("data-mf-preset");
        const preset = MF_PRESETS[key];
        if (!preset) return;
        root.querySelectorAll(".qe-preset-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");

        document.getElementById("qeMfValSlider").value = preset.value;
        document.getElementById("qeMfValInput").value = preset.value;
        document.getElementById("qeMfQualSlider").value = preset.quality;
        document.getElementById("qeMfQualInput").value = preset.quality;
        document.getElementById("qeMfMomSlider").value = preset.momentum;
        document.getElementById("qeMfMomInput").value = preset.momentum;
        updateMultiFactorLab();
      });
    });

    const saveBtn = document.getElementById("qeJournalSaveBtn");
    if (saveBtn) {
      saveBtn.addEventListener("click", () => {
        const data = getJournalDataFromForm();
        localStorage.setItem(MIDDLE_JOURNAL_STORAGE_KEY, JSON.stringify(data));
        const statusEl = document.getElementById("qeJournalStatus");
        if (statusEl) statusEl.textContent = `✓ 임시저장 완료 (${data.savedAt})`;
      });
    }

    const txtBtn = document.getElementById("qeJournalTxtBtn");
    if (txtBtn) {
      txtBtn.addEventListener("click", downloadJournalTxt);
    }

    const previewBtn = document.getElementById("qeJournalPreviewBtn");
    if (previewBtn) {
      previewBtn.addEventListener("click", openPrintPreviewModal);
    }

    const closeModalBtn = document.getElementById("qePrintModalCloseBtn");
    const backdrop = document.getElementById("qePrintModalBackdrop");
    if (closeModalBtn && backdrop) {
      closeModalBtn.addEventListener("click", () => backdrop.classList.remove("open"));
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) backdrop.classList.remove("open");
      });
    }

    const execPrintBtn = document.getElementById("qeExecPrintBtn");
    if (execPrintBtn) {
      execPrintBtn.addEventListener("click", printJournalPopup);
    }
  }

  function renderMiddleHub() {
    const root = document.getElementById("quantEduMiddleRoot");
    if (!root) return;

    const lessonsHtml = MIDDLE_LESSONS.map(
      (item) => `
      <article class="qe-lesson-card">
        <div>
          <div class="qe-lesson-top">
            <span class="qe-lesson-badge" style="background:rgba(99,102,241,0.22); border-color:rgba(129,140,248,0.45); color:#c7d2fe;">${item.step}</span>
            <span class="qe-lesson-subject">${item.subject}</span>
          </div>
          <h3 class="qe-lesson-title">${item.title}</h3>
          <div class="qe-lesson-tags">
            ${item.tags.map((t) => `<span class="qe-ach-tag">${t}</span>`).join("")}
          </div>
          <div class="qe-formula-box">${item.formula}</div>
          <p class="qe-lesson-goal">${item.goal}</p>
          <div class="qe-lesson-mission"><strong>🎯 미션:</strong> ${item.mission}</div>
        </div>
        <button type="button" class="qe-lesson-btn" data-qe-jump="${item.targetTabBtn}" data-qe-step="${item.step}" data-qe-title="${item.title.replace(/"/g, '&quot;')}" data-qe-mission="${item.mission.replace(/"/g, '&quot;')}" ${
          item.scrollSelector ? `data-qe-scroll="${item.scrollSelector}"` : ""
        }>
          <i class="fa-solid fa-flask"></i> 지금 웹앱에서 실습하기
        </button>
      </article>
    `
    ).join("");

    root.innerHTML = `
      <div class="qe-container">
        <header class="qe-hero-banner qe-middle-hero">
          <div class="qe-hero-top-row">
            <span class="qe-hero-badge qe-middle-badge"><i class="fa-solid fa-book-open"></i> 2022 개정 교육과정 연계 · 중등 커리큘럼</span>
            <div class="qe-hero-meta-tags">
              <span class="qe-meta-chip"><i class="fa-solid fa-user-graduate"></i> 대상: 중학교 1~3학년</span>
              <span class="qe-meta-chip"><i class="fa-solid fa-square-root-variable"></i> 연계 교과: 수학 · 정보 · 사회</span>
            </div>
          </div>
          <h1 class="qe-hero-title">중등 퀀트 팩터 연구소: 데이터 분석과 알고리즘으로 검증하는 투자 원리</h1>
          <p class="qe-hero-subtitle">재무비율(PER·PBR·ROE)과 이동평균선 통계부터 마법공식 팩터 스크리닝, 백테스트, 리스크 관리(MDD·샤프지수)까지 직접 실험하고 탐구 일지로 정리합니다.</p>
        </header>

        <!-- 5차시 수업 로드맵 -->
        <section class="qe-section">
          <div class="qe-section-header">
            <div class="qe-section-title-wrap">
              <span class="qe-section-icon" style="background:rgba(99,102,241,0.18); color:#a5b4fc; border-color:rgba(129,140,248,0.35);"><i class="fa-solid fa-compass-drafting"></i></span>
              <div>
                <h2 class="qe-section-title">2022 개정 교육과정 5차시 수업 로드맵</h2>
                <p class="qe-section-desc">수식·알고리즘 요약과 함께 실제 대시보드 실습 화면으로 바로 이동할 수 있습니다.</p>
              </div>
            </div>
          </div>
          <div class="qe-roadmap-grid">${lessonsHtml}</div>
        </section>

        <!-- 인터랙티브 교구 ①: 나만의 멀티팩터 가중치 실험기 -->
        <section class="qe-section">
          <div class="qe-section-header">
            <div class="qe-section-title-wrap">
              <span class="qe-section-icon" style="background:rgba(56,189,248,0.16); color:#38bdf8;"><i class="fa-solid fa-scale-balanced"></i></span>
              <div>
                <h2 class="qe-section-title">⚖️ 나만의 멀티팩터 가중치 실험기</h2>
                <p class="qe-section-desc">가치·수익성·모멘텀 팩터 가중치를 조절하면 대표 기업 8종의 종합 퀀트 점수와 순위가 실시간 재정렬됩니다.</p>
              </div>
            </div>
          </div>

          <div class="qe-mf-layout">
            <div class="qe-mf-controls">
              <div>
                <div style="font-size:0.78rem; font-weight:700; color:#cbd5e1; margin-bottom:8px;">원클릭 전략 프리셋</div>
                <div class="qe-mf-presets">
                  <button type="button" class="qe-preset-btn active" data-mf-preset="magic">균형 마법공식형 40:40:20</button>
                  <button type="button" class="qe-preset-btn" data-mf-preset="value">저평가 가치투자형 60:30:10</button>
                  <button type="button" class="qe-preset-btn" data-mf-preset="growth">성장 모멘텀형 20:30:50</button>
                </div>
              </div>

              <div class="qe-control-item">
                <div class="qe-control-header">
                  <label class="qe-control-label" for="qeMfValSlider">가치 (저PER · 저PBR)</label>
                  <div class="qe-control-num-wrap">
                    <input type="number" id="qeMfValInput" class="qe-num-input" min="0" max="100" step="5" value="40">
                    <span class="qe-num-unit">%</span>
                  </div>
                </div>
                <input type="range" id="qeMfValSlider" class="qe-range-slider" min="0" max="100" step="5" value="40">
              </div>

              <div class="qe-control-item">
                <div class="qe-control-header">
                  <label class="qe-control-label" for="qeMfQualSlider">수익성 (고ROE · 영업이익률)</label>
                  <div class="qe-control-num-wrap">
                    <input type="number" id="qeMfQualInput" class="qe-num-input" min="0" max="100" step="5" value="40">
                    <span class="qe-num-unit">%</span>
                  </div>
                </div>
                <input type="range" id="qeMfQualSlider" class="qe-range-slider" min="0" max="100" step="5" value="40">
              </div>

              <div class="qe-control-item">
                <div class="qe-control-header">
                  <label class="qe-control-label" for="qeMfMomSlider">모멘텀 (12개월 추세)</label>
                  <div class="qe-control-num-wrap">
                    <input type="number" id="qeMfMomInput" class="qe-num-input" min="0" max="100" step="5" value="20">
                    <span class="qe-num-unit">%</span>
                  </div>
                </div>
                <input type="range" id="qeMfMomSlider" class="qe-range-slider" min="0" max="100" step="5" value="20">
              </div>

              <div class="qe-mf-norm-bar">
                <span>정규화 비중(100%)</span>
                <span class="qe-mf-norm-pills" id="qeMfNormPills">가치 40% · 수익성 40% · 모멘텀 20%</span>
              </div>

              <div class="qe-snowman-tip">
                💡 <strong>탐구 질문:</strong> 가치 비중을 높일 때와 모멘텀 비중을 높일 때, Top 3 포트폴리오의 평균 PER과 평균 ROE가 어떻게 달라지는지 비교해 보세요.
              </div>
            </div>

            <div>
              <div class="qe-mf-kpis">
                <div class="qe-summary-card highlight-snow">
                  <span class="qe-sum-label">🏆 현재 1위 종목</span>
                  <span class="qe-sum-value" id="qeMfTop1" style="font-size:1.05rem;">-</span>
                  <span class="qe-sum-sub" id="qeMfTop1Sub">-</span>
                </div>
                <div class="qe-summary-card">
                  <span class="qe-sum-label">📊 Top 3 평균 PER</span>
                  <span class="qe-sum-value" id="qeMfTop3Per">-</span>
                  <span class="qe-sum-sub">낮을수록 저평가 가치 특성</span>
                </div>
                <div class="qe-summary-card highlight-gain">
                  <span class="qe-sum-label">💎 Top 3 평균 ROE</span>
                  <span class="qe-sum-value" id="qeMfTop3Roe">-</span>
                  <span class="qe-sum-sub">높을수록 자본 수익 효율 우수</span>
                </div>
              </div>

              <div class="qe-mf-table-wrap">
                <table class="qe-mf-table">
                  <thead>
                    <tr>
                      <th>순위</th>
                      <th>기업명 · 업종</th>
                      <th>종합 퀀트 점수</th>
                      <th>PER(배)</th>
                      <th>PBR(배)</th>
                      <th>ROE(%)</th>
                      <th>12M 모멘텀</th>
                    </tr>
                  </thead>
                  <tbody id="qeMfTableBody"></tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        <!-- 인터랙티브 교구 ②: 퀀트 탐구 일지 (수행평가 워크시트) -->
        <section class="qe-section" id="qeMiddleJournalSection">
          <div class="qe-section-header">
            <div class="qe-section-title-wrap">
              <span class="qe-section-icon" style="background:rgba(16,185,129,0.16); color:#34d399;"><i class="fa-solid fa-file-pen"></i></span>
              <div>
                <h2 class="qe-section-title">📝 퀀트 탐구 일지 (수행평가 워크시트)</h2>
                <p class="qe-section-desc">수업 중 진행한 가설·실험 조건·결과를 정리해 A4 PDF로 인쇄하거나 텍스트 파일로 저장할 수 있습니다.</p>
              </div>
            </div>
          </div>

          <div class="qe-journal-grid">
            <div class="qe-journal-field">
              <label for="qeMidStudentInfo">학년·반·번호·이름</label>
              <input type="text" id="qeMidStudentInfo" class="qe-journal-input" placeholder="예: 2학년 3반 15번 김퀀트">
            </div>
            <div class="qe-journal-field">
              <label for="qeMidTopic">탐구 차시 및 주제</label>
              <input type="text" id="qeMidTopic" class="qe-journal-input" placeholder="예: 저PER + 고ROE 마법공식 vs 모멘텀 전략 비교">
            </div>
            <div class="qe-journal-field full-width">
              <label for="qeMidHypothesis">1. 가설 설정 (Hypothesis)</label>
              <textarea id="qeMidHypothesis" class="qe-journal-textarea" placeholder="예: 가치(저PER)와 수익성(고ROE)에 균형 가중치를 주면 하락장에서도 MDD를 방어하며 안정적인 수익률을 낼 것이다."></textarea>
            </div>
            <div class="qe-journal-field">
              <label for="qeMidConditions">2. 실험 설계 (사용 지표·대상 종목·리밸런싱 조건)</label>
              <textarea id="qeMidConditions" class="qe-journal-textarea" placeholder="예: 2018~2026년, KOSPI/S&P500 유니버스, 분기별 리밸런싱, 상위 20종목 동일 비중"></textarea>
            </div>
            <div class="qe-journal-field">
              <label for="qeMidResults">3. 실험 결과 (CAGR, MDD, 승률 등 웹앱 측정 수치)</label>
              <textarea id="qeMidResults" class="qe-journal-textarea" placeholder="예: 연평균 수익률(CAGR) +11.4%, 최대 낙폭(MDD) -24.2%, 샤프지수 0.72, 승률 64.5%"></textarea>
            </div>
            <div class="qe-journal-field full-width">
              <label for="qeMidConclusion">4. 데이터 기반 결론 및 한계점 성찰</label>
              <textarea id="qeMidConclusion" class="qe-journal-textarea" placeholder="예: 데이터 검증 결과 가설이 대체로 성립했으나, 거래비용과 특정 시기 대형주 쏠림 현상에 대한 추가 검증이 필요하다."></textarea>
            </div>
          </div>

          <div class="qe-journal-actions">
            <div class="qe-journal-btn-group">
              <button type="button" class="qe-action-btn primary" id="qeJournalPreviewBtn">
                <i class="fa-solid fa-print"></i> A4 보고서 인쇄 / PDF 저장
              </button>
              <button type="button" class="qe-action-btn" id="qeJournalTxtBtn">
                <i class="fa-solid fa-file-arrow-down"></i> 텍스트(.txt) 다운로드
              </button>
              <button type="button" class="qe-action-btn success" id="qeJournalSaveBtn">
                <i class="fa-solid fa-floppy-disk"></i> 임시저장
              </button>
            </div>
            <span class="qe-journal-status" id="qeJournalStatus"></span>
          </div>
        </section>

        <!-- 중등 맞춤형 AI 퀀트 튜터 -->
        <section class="qe-section">
          <div class="qe-section-header">
            <div class="qe-section-title-wrap">
              <span class="qe-section-icon" style="background: rgba(139, 92, 246, 0.18); color: #c4b5fd; border-color: rgba(139, 92, 246, 0.35);"><i class="fa-solid fa-robot"></i></span>
              <div>
                <h2 class="qe-section-title">🤖 중등 맞춤형 AI 퀀트 튜터</h2>
                <p class="qe-section-desc">PER·PBR·ROE, CAGR·MDD, 멀티팩터 가중치 실험과 탐구 일지 작성에 대해 질문해 보세요.</p>
              </div>
            </div>
          </div>
          <div id="eduMiddleAiChatContainer"></div>
        </section>
      </div>

      <!-- A4 인쇄 미리보기 모달 -->
      <div class="qe-print-modal-backdrop" id="qePrintModalBackdrop" role="dialog" aria-modal="true" aria-label="탐구 일지 인쇄 미리보기">
        <div class="qe-print-modal">
          <div class="qe-print-modal-toolbar">
            <strong style="font-size:1rem; color:#0f172a;"><i class="fa-solid fa-file-pdf"></i> A4 탐구 일지 미리보기</strong>
            <div style="display:flex; gap:8px;">
              <button type="button" id="qeExecPrintBtn" style="padding:7px 14px; border-radius:8px; border:none; background:#2563eb; color:#fff; font-weight:700; cursor:pointer;">인쇄 / PDF 저장</button>
              <button type="button" id="qePrintModalCloseBtn" style="padding:7px 12px; border-radius:8px; border:1px solid #cbd5e1; background:#f1f5f9; color:#334155; font-weight:700; cursor:pointer;">닫기</button>
            </div>
          </div>
          <div class="qe-a4-sheet" id="qeA4SheetBody"></div>
        </div>
      </div>
    `;

    bindMiddleInteractions(root);
    updateMultiFactorLab();
    restoreMiddleJournal();
    if (window.QuantAiChat && typeof window.QuantAiChat.mount === "function") {
      window.QuantAiChat.mount("eduMiddleAiChatContainer", {
        tabKey: "edu_middle",
        tabName: "중등 AI 퀀트 튜터",
        suggestions: [
          "PER과 PBR이 모두 낮으면 무조건 좋은 주식인가요?",
          "CAGR과 MDD의 관계를 수학적으로 설명해 주세요.",
          "마법공식에서 ROE와 이익수익률을 함께 쓰는 이유는 무엇인가요?",
        ],
        getContextSummary: () => {
          const norm = document.getElementById("qeMfNormPills")?.textContent || "-";
          const top1 = document.getElementById("qeMfTop1")?.textContent || "-";
          const top3Per = document.getElementById("qeMfTop3Per")?.textContent || "-";
          const top3Roe = document.getElementById("qeMfTop3Roe")?.textContent || "-";
          const topic = document.getElementById("qeMidTopic")?.value || "";
          return [
            "[대상: 중학교 1~3학년 퀀트 팩터 연구소 · 2022 개정 교육과정(수학·정보·사회) 연계]",
            "답변 스타일: 중학생 수준에 맞게 수학적 공식의 의미와 데이터 기반 논리를 명확하고 친절하게 설명하세요.",
            `현재 멀티팩터 가중치: ${norm}`,
            `현재 1위 종목: ${top1}, Top 3 평균 PER: ${top3Per}, Top 3 평균 ROE: ${top3Roe}`,
            topic ? `학생 탐구 주제: ${topic}` : "",
          ].filter(Boolean).join("\n");
        },
      });
    }
  }

  window.initQuantEduElemIfNeeded = function () {
    if (!eduState.elemInitialized) {
      eduState.elemInitialized = true;
      renderElemHub();
    } else if (eduState.snowmanChart) {
      eduState.snowmanChart.resize();
    }
  };

  window.initQuantEduMiddleIfNeeded = function () {
    if (!eduState.middleInitialized) {
      eduState.middleInitialized = true;
      renderMiddleHub();
    }
  };

  window.addEventListener("mq-lang-changed", () => {
    if (eduState.elemInitialized) {
      if (eduState.snowmanChart) {
        eduState.snowmanChart.destroy();
        eduState.snowmanChart = null;
      }
      renderElemHub();
      if (window.QuantI18n) {
        window.QuantI18n.applyDomTranslations(document.getElementById("paneQuantEduElem"));
      }
    }
    if (eduState.middleInitialized) {
      const savedJournal = getJournalDataFromForm();
      const valPct = document.getElementById("qeMfValInput")?.value;
      const qualPct = document.getElementById("qeMfQualInput")?.value;
      const momPct = document.getElementById("qeMfMomInput")?.value;
      renderMiddleHub();
      if (valPct !== undefined && document.getElementById("qeMfValInput")) {
        document.getElementById("qeMfValInput").value = valPct;
        document.getElementById("qeMfValSlider").value = valPct;
        document.getElementById("qeMfQualInput").value = qualPct;
        document.getElementById("qeMfQualSlider").value = qualPct;
        document.getElementById("qeMfMomInput").value = momPct;
        document.getElementById("qeMfMomSlider").value = momPct;
        updateMultiFactorLab();
      }
      if (savedJournal) {
        if (document.getElementById("qeMidStudentInfo")) document.getElementById("qeMidStudentInfo").value = savedJournal.student;
        if (document.getElementById("qeMidTopic")) document.getElementById("qeMidTopic").value = savedJournal.topic;
        if (document.getElementById("qeMidHypothesis")) document.getElementById("qeMidHypothesis").value = savedJournal.hypothesis;
        if (document.getElementById("qeMidConditions")) document.getElementById("qeMidConditions").value = savedJournal.conditions;
        if (document.getElementById("qeMidResults")) document.getElementById("qeMidResults").value = savedJournal.results;
        if (document.getElementById("qeMidConclusion")) document.getElementById("qeMidConclusion").value = savedJournal.conclusion;
      }
      if (window.QuantI18n) {
        window.QuantI18n.applyDomTranslations(document.getElementById("paneQuantEduMiddle"));
      }
    }
  });

  document.addEventListener("DOMContentLoaded", () => {
    const elemPane = document.getElementById("paneQuantEduElem");
    if (elemPane && elemPane.style.display !== "none") {
      window.initQuantEduElemIfNeeded();
    }
    const midPane = document.getElementById("paneQuantEduMiddle");
    if (midPane && midPane.style.display !== "none") {
      window.initQuantEduMiddleIfNeeded();
    }
  });
})();
