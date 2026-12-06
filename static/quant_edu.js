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


  // ==========================================================================
  // [초등 연구 허브 데이터] 12차시 표준 수업 지도안 · 4대 사고력 퀴즈 · 5대 행동편향
  // ==========================================================================
  const ELEM_BIAS_STORAGE_KEY = "mq_edu_elem_bias_checks_v1";

  const ELEM_CURRICULUM_12 = [
    {
      step: "1차시",
      unit: "기초 경제",
      title: "용돈의 세 가지 길 (소비 · 저축 · 투자)",
      standards: ["[4사08-01] 현명한 선택과 소비", "[6수01-10] 백분율과 비율의 이해"],
      activity: "내 한 달 용돈을 '쓰기(소비)·모으기(저축)·불리기(투자)' 바구니에 비율(%)로 나누어 보고, 저축과 투자의 차이를 이야기합니다.",
      gameMission: "퀀트 스타즈 로비에서 내 캐릭터의 시작 자본금(10,000 코인)을 확인하고, 소비 vs 투자 비중 목표를 정해 봅니다.",
      teacherTip: "소비를 무조건 나쁘다고 하기보다 '꼭 필요한 소비'와 '미래를 위해 아끼는 투자'의 균형을 강조해 주세요.",
    },
    {
      step: "2차시",
      unit: "기업 소유권",
      title: "나는 작은 동업자! 주식과 기업 소유권",
      standards: ["[6사06-01] 경제 주체와 기업의 역할", "[6수04-01] 비와 비율"],
      activity: "좋아하는 과자·로봇·우주 회사의 주식을 사면 단순 소비자가 아니라 '작은 주인(동업자)'이 된다는 소유권 철학을 배웁니다.",
      gameMission: "퀀트 스타즈 보드에서 원하는 섹터(우주·AI·친환경·바이오 등) 기업 1주를 매수해 첫 주주 딱지를 붙여 보세요.",
      teacherTip: "존리의부자학교·EBS 교수법처럼 '사고 싶은 물건의 회사 주인이 되어 보는' 질문으로 동업자 관점을 심어 줍니다.",
    },
    {
      step: "3차시",
      unit: "시장 가격",
      title: "가격을 움직이는 힘 — 수요와 공급",
      standards: ["[6사06-02] 시장 가격의 결정 원리", "[5수02-01] 규칙과 대응"],
      activity: "사고 싶은 사람(수요)이 많으면 가격이 오르고, 팔려는 사람(공급)이 많으면 가격이 내리는 시소 원리를 실험합니다.",
      gameMission: "게임 중 다른 친구들과 같은 인기 기업 주식을 연속 매수할 때 주가가 어떻게 상승하는지 관찰합니다.",
      teacherTip: "인기 포켓몬 카드나 한정판 운동화 가격 사례를 들면 초등 4~6학년도 수요·공급 법칙을 직관적으로 이해합니다.",
    },
    {
      step: "4차시",
      unit: "백분율 계산",
      title: "주가 등락과 백분율(%) 읽기",
      standards: ["[6수04-03] 백분율의 계산과 활용", "[6수01-08] 소수와 분수의 곱셈"],
      activity: "1,000원짜리 주식이 +20%, +30% 오르거나 -10% 내릴 때 실제 금액이 얼마 변하는지 암산과 계산식으로 익힙니다.",
      gameMission: "퀀트 스타즈 퀴즈 칸에서 '주가 상승·하락 백분율 계산' 미션을 풀어 보너스 코인을 획득해 보세요.",
      teacherTip: "10%를 먼저 구한 뒤(÷10), 20%·30%는 2배·3배로 계산하는 암산 전략을 알려주면 수학 자신감이 크게 올라갑니다.",
    },
    {
      step: "5차시",
      unit: "확률적 사고",
      title: "뉴스 속보의 진실 — 확률과 80% 추론",
      standards: ["[6수05-03] 가능성과 확률", "[6사06-03] 정보와 합리적 의사결정"],
      activity: "'적중 확률 80%' 호재 뉴스라도 20%의 반전 가능성이 남아 있음을 배우고, 소문에 휩쓸리지 않는 태도를 기릅니다.",
      gameMission: "퀀트 스타즈 '뉴스 속보' 이벤트 발생 시 몰빵하지 않고 20% 반전 리스크에 대비해 현금을 남겨 둡니다.",
      teacherTip: "일기예보의 강수 확률(80%) 비유를 사용하면 '무조건 오른다'는 오개념을 자연스럽게 교정할 수 있습니다.",
    },
    {
      step: "6차시",
      unit: "그래프 해독",
      title: "꺾은선그래프와 계절성 추세 읽기",
      standards: ["[4수05-02] 꺾은선그래프 해석", "[6수05-02] 자료의 평균과 비교"],
      activity: "주가 꺾은선그래프의 기울기와 고점·저점을 읽고, 특정 시기마다 반복되는 계절성 패턴을 찾아봅니다.",
      gameMission: "대시보드 '계절성 스위칭' 또는 '차트게임'에서 이동평균선과 꺾은선 추세를 보고 매수·관망을 결정합니다.",
      teacherTip: "하루하루의 작은 흔들림(노이즈)보다 큰 방향(추세선)을 보는 눈을 길러 주는 것이 핵심입니다.",
    },
    {
      step: "7차시",
      unit: "위험 관리",
      title: "계란을 여러 바구니에 — 분산투자의 마법",
      standards: ["[6수05-02] 평균 구하기", "[6사06-02] 합리적 선택과 위험 분산"],
      activity: "한 종목에 100% 몰빵했을 때와 4개 업종에 25%씩 나누어 담았을 때의 평균 수익률과 안정성을 직접 계산 비교합니다.",
      gameMission: "퀀트 스타즈 보드게임에서 서로 다른 3개 이상 업종 주식을 보유해 '분산투자 보너스(+500C)'를 달성합니다.",
      teacherTip: "한 바구니가 떨어져도 다른 바구니가 지켜준다는 비유와 함께 평균 계산으로 수학적 근거를 확인시켜 주세요.",
    },
    {
      step: "8차시",
      unit: "복리의 원리",
      title: "복리 눈사람 — 시간과 이자의 힘",
      standards: ["[5수02-01] 규칙과 대응", "[6수04-03] 비율의 누적"],
      activity: "복리 눈사람 시뮬레이터로 저금통(단리)과 눈사람(복리)의 10년·20년 뒤 자산 격차를 그래프로 확인합니다.",
      gameMission: "출발 칸을 지날 때마다 받는 월급(+2,000C)과 보유 주식 배당금을 재투자해 눈사람을 키워 봅니다.",
      teacherTip: "시간이 길어질수록 곡선이 가팔라지는 이유를 '이자에 이자가 붙는다'는 눈덩이 그림으로 짚어 주세요.",
    },
    {
      step: "9차시",
      unit: "경제적 선택",
      title: "기회비용과 합리적 선택",
      standards: ["[4사08-01] 희소성과 선택의 문제", "[6사06-01] 합리적 소비와 기회비용"],
      activity: "한정된 코인으로 A를 선택하면 B를 포기해야 하는 '기회비용' 개념을 이해하고 우선순위 표를 작성합니다.",
      gameMission: "현재 현금으로 비싼 주도주 1주를 살지, 저평가 성장주 2주를 나눠 살지 기회비용을 따져 선택합니다.",
      teacherTip: "'내가 선택한 것 말고, 포기한 것 중 가장 아까운 가치'가 기회비용이라는 정의를 명확히 짚어 주세요.",
    },
    {
      step: "10차시",
      unit: "행동재무학",
      title: "뇌동매매 · 루머 몰빵 피하기 (감정 조절)",
      standards: ["[6사06-03] 건전한 경제 윤리와 태도", "[6실04-02] 합리적 문제 해결"],
      activity: "남들이 산다고 따라 사는 군집 행동(뇌동매매)과 손실을 못 참고 파는 심리적 함정을 역할극으로 점검합니다.",
      gameMission: "PragerU Kids·PBS Biz Kid$ 식 리스크 경고 워크북을 참고해 나만의 '매수 전 3초 원칙'을 세우고 턴을 진행합니다.",
      teacherTip: "모의투자에서 일부러 작은 실패를 경험한 뒤 '왜 그런 선택을 했는지' 돌아보는 것이 행동편향 예방접종의 핵심입니다.",
    },
    {
      step: "11차시",
      unit: "모둠 실전",
      title: "퀀트 스타즈 실전 모둠 탐험 (배당 · 액면분할)",
      standards: ["[6수04-01] 비와 비율 종합", "[6사06-04] 기업 성장과 배당"],
      activity: "모둠 친구들과 2~5인 실시간 대결을 펼치며 주가 2,500C 이상 액면분할과 200C 이하 구조조정 경고를 체험합니다.",
      gameMission: "12라운드 동안 현금 흐름(월급·배당)과 분산투자 보너스, 퀴즈 보상을 균형 있게 관리합니다.",
      teacherTip: "액면분할 시 주식 수는 2배, 주가는 절반이 되어 총가치는 같지만 거래가 쉬워진다는 점을 자연스럽게 설명합니다.",
    },
    {
      step: "12차시",
      unit: "성찰·시상",
      title: "퀀트 어워드 시상식 및 탐구 발표",
      standards: ["[6수05-01] 자료 정리 및 발표", "[6사06-04] 경제 활동 성찰"],
      activity: "게임 종료 후 최종 자산 포트폴리오 도넛 차트와 나의 투자 성향(가치·배당·분산)을 친구들 앞에서 발표합니다.",
      gameMission: "퀀트 스타즈 시상대에서 4대 퀀트 어워드를 수여받고, '내가 가장 잘한 선택과 아쉬운 선택 1가지'를 발표합니다.",
      teacherTip: "수익률 1등만 칭찬하기보다 '분산투자상', '퀴즈 영재상', '감정조절상' 등 다양한 강점을 격려해 주세요.",
    },
  ];

  const ELEM_THINKING_QUIZ = [
    {
      id: "tq1",
      tag: "① 백분율 · 주가 상승 계산",
      question: "현재 주가가 1,000코인인 '스페이스 로보틱스' 주식이 호재로 인해 30% 상승했습니다. 오른 금액과 새로운 주가는 각각 얼마일까요?",
      options: [
        "오른 금액 30코인 / 새 주가 1,030코인",
        "오른 금액 300코인 / 새 주가 1,300코인",
        "오른 금액 330코인 / 새 주가 1,330코인",
        "오른 금액 3,000코인 / 새 주가 4,000코인",
      ],
      answer: 1,
      explanation: "1,000코인의 10%는 100코인입니다. 30%는 10%의 3배이므로 오른 금액은 100 × 3 = 300코인이고, 새 주가는 1,000 + 300 = 1,300코인입니다!",
    },
    {
      id: "tq2",
      tag: "② 80% 뉴스 속보와 확률적 사고",
      question: "퀀트 뉴스 속보에서 '적중 확률 80%로 친환경 에너지 주가 상승 예상!'이 떴습니다. 가장 현명한 퀀트 탐험가의 태도는 무엇일까요?",
      options: [
        "80%면 거의 100%니까 가진 돈을 전부 한 종목에 몰빵한다.",
        "20% 확률로 반전 하락할 수 있으므로 여유 현금과 다른 업종 주식을 함께 둔다.",
        "100%가 아니므로 모든 주식을 무조건 다 팔아버린다.",
        "뉴스 내용은 확인하지 않고 친구가 사는 종목만 따라 산다.",
      ],
      answer: 1,
      explanation: "확률 80%는 10번 중 2번(20%)은 반대로 움직일 수 있다는 뜻입니다. 가능성을 활용하되 몰빵을 피하고 분산투자로 리스크에 대비하는 것이 핵심입니다.",
    },
    {
      id: "tq3",
      tag: "③ 기회비용과 합리적 선택",
      question: "내가 가진 2,000코인으로 '매달 배당금을 주는 A주식(기대 수익 +300코인)'을 살 수 있었는데, 고민 끝에 'B 간식 세트'를 사 먹었습니다. 이때의 기회비용은 무엇일까요?",
      options: [
        "B 간식을 먹으면서 느낀 즐거움",
        "간식을 사고 남은 동전 0원",
        "포기한 A주식 투자의 가치(원금 2,000코인 + 기대 수익 300코인)",
        "다음 달에 받을 용돈 전체",
      ],
      answer: 2,
      explanation: "기회비용은 여러 선택지 중 하나를 골랐을 때 포기해야 하는 다른 대안의 가장 큰 가치입니다. 지금 당장의 소비가 미래의 수익 기회를 포기한 비용임을 기억해요!",
    },
    {
      id: "tq4",
      tag: "④ 4개 업종 분산투자 수익률 계산",
      question: "4,000원을 4개 업종에 1,000원씩 똑같이 나누어 투자했습니다. 한 턴 뒤 수익률이 각각 +20%, +10%, -10%, +20%였다면 전체 포트폴리오의 총수익률은 몇 %일까요?",
      options: [
        "+5% (총 4,200원)",
        "+10% (총 4,400원)",
        "+20% (총 4,800원)",
        "+40% (총 5,600원)",
      ],
      answer: 1,
      explanation: "각 업종의 손익은 +200원, +100원, -100원, +200원으로 모두 더하면 총 +400원입니다. 4,000원 중 +400원이므로 전체 평균 수익률은 (+20+10-10+20) ÷ 4 = +10%입니다!",
    },
  ];

  const ELEM_BIAS_CHECKLIST = [
    {
      id: "bias_herd",
      title: "1. 루머 추종 몰빵 (군집 행동)",
      kidHabit: '"친구가 이거 무조건 2배 간대요!"라며 근거 없이 남들을 따라 전 재산을 한 번에 넣으려 함.',
      guideTip: "매수 전 '이 회사가 무슨 일을 해서 돈을 버는지' 한 문장으로 말해 보게 하고, 뉴스의 20% 반전 가능성을 함께 짚어 주세요.",
    },
    {
      id: "bias_overtrade",
      title: "2. 과잉 거래 (뇌동매매)",
      kidHabit: "한 턴만 주가가 흔들려도 조급해져서 매수와 매도를 너무 자주 반복해 수수료·기회를 낭비함.",
      guideTip: "'한 번 사면 최소 3턴은 보유 이유를 지켜보기' 같은 아이만의 기다림 규칙을 정하게 해 주세요.",
    },
    {
      id: "bias_disposition",
      title: "3. 처분 효과 (이익 조기 매도 · 손실 버티기)",
      kidHabit: "조금만 오르면(+5%) 불안해서 바로 팔고, 크게 떨어진 종목은 본전 생각에 끝까지 들고 있음.",
      guideTip: "과거 매수가가 아니라 '지금 이 회사의 미래 가치와 추세가 여전히 좋은가?'를 기준으로 판단하도록 질문해 주세요.",
    },
    {
      id: "bias_opportunity",
      title: "4. 기회비용 망각",
      kidHabit: "현금이 남을 때마다 목적 없이 소비하거나, 더 좋은 분산투자 기회를 놓친 채 무작정 대기만 함.",
      guideTip: "'지금 이 돈을 쓰면 미래의 복리 눈사람 몇 개를 포기하는 걸까?'를 눈사람 시뮬레이터로 직접 비교해 보게 하세요.",
    },
    {
      id: "bias_concentration",
      title: "5. 단일 종목 집중 (올인 편향)",
      kidHabit: "가장 좋아하는 캐릭터나 브랜드 1개 기업에만 100% 투자해 하락장 한 번에 큰 타격을 입음.",
      guideTip: "서로 다른 성격의 3~4개 업종(예: AI·친환경·바이오·소비재)을 과자 종합선물세트처럼 고루 담았는지 점검해 주세요.",
    },
  ];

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

    // 1) 학술 근거 & 교수법 요약 카드 접기/펼치기 + 탭 전환
    const insightToggleBtn = root.querySelector("#qeInsightToggleBtn");
    const insightBody = root.querySelector("#qeInsightBody");
    if (insightToggleBtn && insightBody) {
      insightToggleBtn.addEventListener("click", () => {
        const isOpen = insightBody.style.display !== "none";
        insightBody.style.display = isOpen ? "none" : "block";
        insightToggleBtn.innerHTML = isOpen
          ? '<i class="fa-solid fa-chevron-down"></i> 연구 근거 펼치기'
          : '<i class="fa-solid fa-chevron-up"></i> 접기';
      });
    }
    root.querySelectorAll("[data-qe-insight-tab]").forEach((tabBtn) => {
      tabBtn.addEventListener("click", () => {
        const target = tabBtn.getAttribute("data-qe-insight-tab");
        root.querySelectorAll("[data-qe-insight-tab]").forEach((b) => {
          b.classList.toggle("active", b === tabBtn);
        });
        root.querySelectorAll("[data-qe-insight-pane]").forEach((pane) => {
          pane.style.display = pane.getAttribute("data-qe-insight-pane") === target ? "block" : "none";
        });
        if (insightBody && insightBody.style.display === "none") {
          insightBody.style.display = "block";
          if (insightToggleBtn) insightToggleBtn.innerHTML = '<i class="fa-solid fa-chevron-up"></i> 접기';
        }
      });
    });

    // 2) 12차시 표준 수업 지도안 아코디언 & 전체 펼침/접기 & 인쇄
    root.querySelectorAll(".qe-c12-head").forEach((head) => {
      head.addEventListener("click", () => {
        const row = head.closest(".qe-c12-item");
        if (!row) return;
        row.classList.toggle("is-open");
      });
    });
    const expandAllBtn = root.querySelector("#qeC12ExpandAllBtn");
    const collapseAllBtn = root.querySelector("#qeC12CollapseAllBtn");
    const printC12Btn = root.querySelector("#qeC12PrintBtn");
    if (expandAllBtn) {
      expandAllBtn.addEventListener("click", () => {
        root.querySelectorAll(".qe-c12-item").forEach((el) => el.classList.add("is-open"));
      });
    }
    if (collapseAllBtn) {
      collapseAllBtn.addEventListener("click", () => {
        root.querySelectorAll(".qe-c12-item").forEach((el) => el.classList.remove("is-open"));
      });
    }
    if (printC12Btn) {
      printC12Btn.addEventListener("click", () => {
        const win = window.open("", "_blank", "width=960,height=780");
        if (!win) {
          window.print();
          return;
        }
        const rowsHtml = ELEM_CURRICULUM_12.map(
          (c) => `
            <tr>
              <td style="font-weight:700;white-space:nowrap;">${c.step}<br><small style="color:#475569;">${c.unit}</small></td>
              <td><strong>${c.title}</strong><br><small style="color:#1e40af;">${c.standards.join(" · ")}</small></td>
              <td>${c.activity}<br><small style="color:#047857;"><strong>🎯 보드게임 미션:</strong> ${c.gameMission}</small></td>
            </tr>
          `
        ).join("");
        win.document.write(`<!DOCTYPE html><html lang="ko"><head><meta charset="utf-8"><title>초등 4~6학년 12차시 표준 수업 지도안</title>
          <style>
            body{font-family:'Malgun Gothic','Apple SD Gothic Neo',sans-serif;padding:24px;color:#0f172a;line-height:1.5;}
            h1{font-size:20px;margin:0 0 6px;} p{font-size:12px;color:#475569;margin:0 0 16px;}
            table{width:100%;border-collapse:collapse;font-size:12px;}
            th,td{border:1px solid #cbd5e1;padding:8px 10px;vertical-align:top;text-align:left;}
            th{background:#f1f5f9;font-weight:700;}
            @media print{body{padding:0;}}
          </style></head><body>
          <h1>2022 개정 교육과정 연계 초등 4~6학년 12차시 주식·퀀트 표준 수업 지도안</h1>
          <p>My Quant Investing Labs · 초등 퀀트 탐험대 & 퀀트 스타즈 보드게임 연계</p>
          <table><thead><tr><th style="width:90px;">차시</th><th style="width:260px;">수업 주제 및 성취기준</th><th>주요 활동 및 퀀트 스타즈 미션</th></tr></thead><tbody>${rowsHtml}</tbody></table>
          </body></html>`);
        win.document.close();
        win.focus();
        setTimeout(() => win.print(), 250);
      });
    }

    // 3) 4대 형성평가 & 사고력 퀴즈 연습장
    const tqSolved = {};
    function updateTqScore() {
      const badge = root.querySelector("#qeTqScoreBadge");
      if (!badge) return;
      const done = Object.keys(tqSolved).length;
      const ok = Object.values(tqSolved).filter(Boolean).length;
      badge.textContent = `완료 ${done} / ${ELEM_THINKING_QUIZ.length} (정답 ${ok}문항)`;
    }
    root.querySelectorAll(".qe-tq-opt").forEach((btn) => {
      btn.addEventListener("click", () => {
        const qId = btn.getAttribute("data-tqid");
        const chosen = Number(btn.getAttribute("data-idx"));
        const qObj = ELEM_THINKING_QUIZ.find((q) => q.id === qId);
        if (!qObj || tqSolved[qId] !== undefined) return;
        const isRight = chosen === qObj.answer;
        tqSolved[qId] = isRight;
        const card = btn.closest(".qe-tq-card");
        if (card) {
          card.querySelectorAll(".qe-tq-opt").forEach((b, idx) => {
            b.disabled = true;
            if (idx === qObj.answer) b.classList.add("is-correct");
            else if (idx === chosen && !isRight) b.classList.add("is-wrong");
          });
          const fb = card.querySelector(".qe-tq-feedback");
          if (fb) {
            fb.innerHTML = `<strong>${isRight ? "✅ 정답입니다!" : "💡 다시 한 번 원리를 확인해 볼까요?"}</strong> ${qObj.explanation}`;
            fb.classList.add("show", isRight ? "correct" : "wrong");
          }
        }
        updateTqScore();
      });
    });
    const tqResetBtn = root.querySelector("#qeTqResetBtn");
    if (tqResetBtn) {
      tqResetBtn.addEventListener("click", () => {
        Object.keys(tqSolved).forEach((k) => delete tqSolved[k]);
        root.querySelectorAll(".qe-tq-card").forEach((card) => {
          card.querySelectorAll(".qe-tq-opt").forEach((b) => {
            b.disabled = false;
            b.classList.remove("is-correct", "is-wrong");
          });
          const fb = card.querySelector(".qe-tq-feedback");
          if (fb) {
            fb.innerHTML = "";
            fb.classList.remove("show", "correct", "wrong");
          }
        });
        updateTqScore();
      });
    }

    // 4) 학부모·교사용 행동재무학 5대 편향 체크리스트 (localStorage 유지)
    function updateBiasCount() {
      const badge = root.querySelector("#qeBiasCountBadge");
      if (!badge) return;
      const checked = root.querySelectorAll(".qe-bias-chk:checked").length;
      badge.textContent = `점검 완료 ${checked} / ${ELEM_BIAS_CHECKLIST.length}`;
    }
    root.querySelectorAll(".qe-bias-chk").forEach((chk) => {
      chk.addEventListener("change", () => {
        const saved = {};
        root.querySelectorAll(".qe-bias-chk").forEach((c) => {
          saved[c.getAttribute("data-bias-id")] = c.checked;
          const card = c.closest(".qe-bias-card");
          if (card) card.classList.toggle("is-checked", c.checked);
        });
        try {
          localStorage.setItem(ELEM_BIAS_STORAGE_KEY, JSON.stringify(saved));
        } catch (e) {}
        updateBiasCount();
      });
    });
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

    let savedBiasMap = {};
    try {
      savedBiasMap = JSON.parse(localStorage.getItem(ELEM_BIAS_STORAGE_KEY) || "{}") || {};
    } catch (e) {
      savedBiasMap = {};
    }
    const checkedBiasTotal = ELEM_BIAS_CHECKLIST.filter((b) => savedBiasMap[b.id]).length;

    const curriculum12Html = ELEM_CURRICULUM_12.map(
      (c, idx) => `
      <div class="qe-c12-item ${idx < 2 ? "is-open" : ""}">
        <button type="button" class="qe-c12-head">
          <span class="qe-c12-step">${c.step}</span>
          <span class="qe-c12-unit">${c.unit}</span>
          <span class="qe-c12-title">${c.title}</span>
          <span class="qe-c12-std-preview">${c.standards[0]}</span>
          <i class="fa-solid fa-chevron-down qe-c12-arrow" aria-hidden="true"></i>
        </button>
        <div class="qe-c12-body">
          <div class="qe-c12-tags">
            ${c.standards.map((st) => `<span class="qe-ach-tag">${st}</span>`).join("")}
          </div>
          <div class="qe-c12-cols">
            <div class="qe-c12-box">
              <strong>📘 주요 수업 활동</strong>
              <p>${c.activity}</p>
            </div>
            <div class="qe-c12-box is-mission">
              <strong>🚀 퀀트 스타즈 보드게임 미션</strong>
              <p>${c.gameMission}</p>
            </div>
          </div>
          <div class="qe-c12-tip">💡 <strong>교사·학부모 발문 팁:</strong> ${c.teacherTip}</div>
        </div>
      </div>
    `
    ).join("");

    const thinkingQuizHtml = ELEM_THINKING_QUIZ.map(
      (q) => `
      <article class="qe-tq-card">
        <div class="qe-tq-tag">${q.tag}</div>
        <p class="qe-tq-q">${q.question}</p>
        <div class="qe-tq-options">
          ${q.options
            .map(
              (opt, idx) =>
                `<button type="button" class="qe-tq-opt" data-tqid="${q.id}" data-idx="${idx}">${idx + 1}. ${opt}</button>`
            )
            .join("")}
        </div>
        <div class="qe-tq-feedback"></div>
      </article>
    `
    ).join("");

    const biasChecklistHtml = ELEM_BIAS_CHECKLIST.map((b) => {
      const isChecked = Boolean(savedBiasMap[b.id]);
      return `
        <article class="qe-bias-card ${isChecked ? "is-checked" : ""}">
          <div class="qe-bias-head">
            <h4>${b.title}</h4>
            <label class="qe-bias-check-label">
              <input type="checkbox" class="qe-bias-chk" data-bias-id="${b.id}" ${isChecked ? "checked" : ""}>
              <span>지도 완료</span>
            </label>
          </div>
          <div class="qe-bias-compare">
            <div class="qe-bias-col is-habit">
              <small>⚠️ 모의투자 시 흔한 실수</small>
              <p>${b.kidHabit}</p>
            </div>
            <div class="qe-bias-col is-guide">
              <small>🌱 가정·학교 지도 팁</small>
              <p>${b.guideTip}</p>
            </div>
          </div>
        </article>
      `;
    }).join("");

    root.innerHTML = `
      <div class="qe-container">
        <header class="qe-hero-banner">
          <div class="qe-hero-top-row">
            <span class="qe-hero-badge"><i class="fa-solid fa-seedling"></i> 2022 개정 교육과정 연계 · 초등 4~6학년 연구 허브</span>
            <div class="qe-hero-meta-tags">
              <span class="qe-meta-chip"><i class="fa-solid fa-user-graduate"></i> 대상: 초등 4~6학년</span>
              <span class="qe-meta-chip"><i class="fa-solid fa-book"></i> 연계 교과: 수학 · 사회 · 실과</span>
            </div>
          </div>
          <h1 class="qe-hero-title">초등 퀀트 탐험대: 숫자와 규칙으로 배우는 슬기로운 경제·데이터 탐험</h1>
          <p class="qe-hero-subtitle">용돈 관리에서 출발해 퍼센트·그래프 읽기, 12차시 표준 수업 지도안, 형성평가 퀴즈, 행동재무학 편향 예방까지 한곳에 담은 교육과정·수업 설계 허브입니다.</p>
        </header>

        <!-- 모듈 1: 왜 초등 4~6학년부터 퀀트·주식 교육인가? (학술 근거 & 글로벌 교수법 요약 카드) -->
        <section class="qe-section qe-insight-banner">
          <div class="qe-insight-header">
            <div class="qe-section-title-wrap">
              <span class="qe-section-icon" style="background: rgba(245, 158, 11, 0.16); color: #fbbf24; border-color: rgba(245, 158, 11, 0.35);"><i class="fa-solid fa-graduation-cap"></i></span>
              <div>
                <h2 class="qe-section-title">왜 초등 4~6학년부터 퀀트·주식 교육인가?</h2>
                <p class="qe-section-desc">초등 4~6학년 주식·금융 투자 교육 심층 연구 보고서의 학술 실증과 국내외 교수법을 요약했습니다.</p>
              </div>
            </div>
            <button type="button" class="qe-btn-mini" id="qeInsightToggleBtn">
              <i class="fa-solid fa-chevron-up"></i> 접기
            </button>
          </div>

          <div class="qe-insight-tabs" role="tablist">
            <button type="button" class="qe-insight-tab active" data-qe-insight-tab="evidence">📊 학술 실증 (SMG RCT &amp; 행동재무학)</button>
            <button type="button" class="qe-insight-tab" data-qe-insight-tab="pedagogy">🎬 국내외 키즈 금융 유튜브 교수법 가이드</button>
          </div>

          <div class="qe-insight-body" id="qeInsightBody">
            <div class="qe-insight-pane" data-qe-insight-pane="evidence">
              <div class="qe-insight-grid">
                <div class="qe-evidence-card">
                  <span class="qe-ev-badge">SMG 무작위 대조 실험 (RCT)</span>
                  <h3>초등 4~6학년 수학 성취도 유의미 상승</h3>
                  <p class="qe-ev-stat">통계적 유의성 <strong>p &lt; 0.01</strong> · 효과크기 <strong>d = 0.46</strong></p>
                  <p class="qe-ev-desc">모의 주식 시뮬레이션을 수업에 적용한 집단이 일반 수학 수업 집단보다 백분율·평균·그래프 해석 성취도가 뚜렷하게 높았습니다.</p>
                  <div class="qe-bar-group">
                    <div class="qe-bar-row">
                      <span>모의투자 시뮬레이션 수업</span>
                      <div class="qe-bar-track"><div class="qe-bar-fill is-primary" style="width: 82%;">효과크기 d = 0.46</div></div>
                    </div>
                    <div class="qe-bar-row">
                      <span>기존 단순 암기식 수업</span>
                      <div class="qe-bar-track"><div class="qe-bar-fill is-muted" style="width: 48%;">기준선 (Baseline)</div></div>
                    </div>
                  </div>
                </div>

                <div class="qe-evidence-card">
                  <span class="qe-ev-badge is-green">행동재무학 예방접종 효과</span>
                  <h3>안전한 실패 경험으로 편향 사전 차단</h3>
                  <p class="qe-ev-desc">가짜 코인(모의투자) 환경에서 작은 실수를 직접 겪고 성찰하면 성인이 되기 전 3대 투자 편향이 크게 줄어듭니다.</p>
                  <div class="qe-bar-group">
                    <div class="qe-bar-row">
                      <span>루머 몰빵 감소</span>
                      <div class="qe-bar-track"><div class="qe-bar-fill is-emerald" style="width: 85%;">높은 억제 효과</div></div>
                    </div>
                    <div class="qe-bar-row">
                      <span>뇌동매매·과잉거래 억제</span>
                      <div class="qe-bar-track"><div class="qe-bar-fill is-cyan" style="width: 78%;">충동 조절 향상</div></div>
                    </div>
                    <div class="qe-bar-row">
                      <span>단일종목 집중 완화</span>
                      <div class="qe-bar-track"><div class="qe-bar-fill is-amber" style="width: 88%;">분산투자 습관화</div></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div class="qe-insight-pane" data-qe-insight-pane="pedagogy" style="display: none;">
              <div class="qe-pedagogy-intro">
                <span><strong>🇰🇷 한국형 교수법</strong> (존리의부자학교 · EBS: 기업 소유권·동업자 철학)</span>
                <span><strong>➕</strong></span>
                <span><strong>🇺🇸 영미권 교수법</strong> (PragerU Kids · PBS Biz Kid$: 워크북 연계 · 리스크 경고 스토리텔링)</span>
              </div>
              <div class="qe-loop-grid">
                <div class="qe-loop-card">
                  <span class="qe-loop-step">STEP 1</span>
                  <h4>기업 소유권(동업자) 깨치기</h4>
                  <p>소비를 줄이고 좋아하는 기업의 '작은 주인'이 되는 동업자 관점을 일상 사례로 도입합니다.</p>
                </div>
                <div class="qe-loop-card">
                  <span class="qe-loop-step">STEP 2</span>
                  <h4>리스크 경고 스토리텔링</h4>
                  <p>주가 하락·소문 반전 등 위험 상황을 동화적 스토리로 먼저 경고해 과신을 예방합니다.</p>
                </div>
                <div class="qe-loop-card">
                  <span class="qe-loop-step">STEP 3</span>
                  <h4>퀀트 스타즈·시뮬레이터 체험</h4>
                  <p>실제 주가·배당·분산투자 보너스 규칙이 담긴 보드게임과 눈사람 시뮬레이터를 실습합니다.</p>
                </div>
                <div class="qe-loop-card">
                  <span class="qe-loop-step">STEP 4</span>
                  <h4>워크북 성찰 &amp; 수식 검증</h4>
                  <p>형성평가 퀴즈와 체크리스트로 자신의 선택을 수학(백분율·평균)으로 점검합니다.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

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

        <!-- 모듈 2: 2022 개정 교육과정 연계 초등 4~6학년 12차시 표준 수업 지도안 -->
        <section class="qe-section">
          <div class="qe-section-header qe-c12-header-row">
            <div class="qe-section-title-wrap">
              <span class="qe-section-icon" style="background: rgba(99, 102, 241, 0.16); color: #818cf8;"><i class="fa-solid fa-table-list"></i></span>
              <div>
                <h2 class="qe-section-title">2022 개정 교육과정 연계 「초등 4~6학년 12차시 표준 수업 지도안」</h2>
                <p class="qe-section-desc">1차시(용돈의 세 가지 길)부터 12차시(퀀트 어워드 시상식)까지 각 차시를 눌러 수업 주제·성취기준·퀀트 스타즈 미션을 확인하세요.</p>
              </div>
            </div>
            <div class="qe-c12-actions">
              <button type="button" class="qe-btn-mini" id="qeC12ExpandAllBtn">모두 펼치기</button>
              <button type="button" class="qe-btn-mini" id="qeC12CollapseAllBtn">모두 접기</button>
              <button type="button" class="qe-btn-mini is-print" id="qeC12PrintBtn"><i class="fa-solid fa-print"></i> 지도안 인쇄</button>
            </div>
          </div>
          <div class="qe-c12-list">${curriculum12Html}</div>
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

        <!-- 모듈 3: 초등 4~6학년 수학·사회 융합 형성평가 & 사고력 퀴즈 연습장 -->
        <section class="qe-section">
          <div class="qe-section-header qe-c12-header-row">
            <div class="qe-section-title-wrap">
              <span class="qe-section-icon" style="background: rgba(56, 189, 248, 0.16); color: #38bdf8;"><i class="fa-solid fa-pen-ruler"></i></span>
              <div>
                <h2 class="qe-section-title">📝 수학·사회 융합 「형성평가 &amp; 사고력 퀴즈 연습장」</h2>
                <p class="qe-section-desc">4대 대표 문항을 직접 눌러 풀어 보고, 정답과 단계별 친절한 풀이를 확인해 보세요.</p>
              </div>
            </div>
            <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
              <span class="qe-quiz-score-badge" id="qeTqScoreBadge">완료 0 / 4 (정답 0문항)</span>
              <button type="button" class="qe-quiz-reset-btn" id="qeTqResetBtn"><i class="fa-solid fa-rotate-left"></i> 다시 풀기</button>
            </div>
          </div>
          <div class="qe-tq-grid">${thinkingQuizHtml}</div>
        </section>

        <!-- 모듈 4: 학부모·교사용 행동재무학 5대 편향 교정 체크리스트 -->
        <section class="qe-section">
          <div class="qe-section-header qe-c12-header-row">
            <div class="qe-section-title-wrap">
              <span class="qe-section-icon" style="background: rgba(244, 63, 94, 0.16); color: #fb7185;"><i class="fa-solid fa-clipboard-check"></i></span>
              <div>
                <h2 class="qe-section-title">🛡️ 학부모·교사용 「행동재무학 5대 편향 교정 체크리스트」</h2>
                <p class="qe-section-desc">아이가 모의투자 중 흔히 빠지는 5가지 심리 편향을 점검하고 가정·학교 지도 팁을 체크해 보세요.</p>
              </div>
            </div>
            <span class="qe-quiz-score-badge" id="qeBiasCountBadge">점검 완료 ${checkedBiasTotal} / 5</span>
          </div>
          <div class="qe-bias-list">${biasChecklistHtml}</div>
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

  const MID_RUBRIC_STORAGE_KEY = "mq_edu_mid_rubric_v1";

  const MID_CURRICULUM_12 = [
    {
      phase: "1~3차시",
      badge: "PHASE 1 · 기초 자산과 물가",
      title: "금융 자산 스펙트럼과 인플레이션 방어",
      standards: ["[9사(일사)04-01] 자산 관리와 금융 생활", "[9수01-03] 정수와 유리수의 연산"],
      question: "현금만 모아두면 왜 실질 구매력이 줄어들며, 예금·채권·주식·ETF는 어떤 위험-수익 스펙트럼을 가질까?",
      guide: "연 3% 물가상승률(인플레이션)이 10년간 누적될 때 실질 가치 하락을 복리식으로 계산하고, 복리·계절성 시뮬레이터에서 자산별 수익률 분포를 비교합니다.",
    },
    {
      phase: "4~6차시",
      badge: "PHASE 2 · 기업 가치 해부",
      title: "PER · PBR · ROE 3대 가치평가 지표 해부",
      standards: ["[9수02-01] 문자와 식 · 비례식", "[9사(일사)04-02] 시장경제와 기업의 이윤"],
      question: "주가가 비싼 기업과 싼 기업을 숫자로 어떻게 구별하고, 자본 효율(ROE)이 높은 우량주는 어떻게 찾을까?",
      guide: "국내·해외 펀더멘털 분석기에서 동일 업종 2개 기업의 PER(주가수익비율)·PBR(주가순자산비율)·ROE(자기자본이익률)를 대조해 저평가 우량주를 선별합니다.",
    },
    {
      phase: "7~9차시",
      badge: "PHASE 3 · 알고리즘 & 리스크",
      title: "멀티팩터 가중치 실험과 MDD 상관관계 탐구",
      standards: ["[9정03-02] 데이터 분석과 시각화", "[9수05-02] 대푯값과 산포도(변동성)"],
      question: "가치·수익성·모멘텀 가중치를 바꿀 때 포트폴리오의 연평균 수익률(CAGR)과 최대 낙폭(MDD)은 어떻게 달라질까?",
      guide: "아래 멀티팩터 가중치 실험기와 마법공식 스크리너·백테스트 탭에서 가중치 조합을 변경하며 Top 3 종목 변화와 MDD 방어력을 기록합니다.",
    },
    {
      phase: "10~12차시",
      badge: "PHASE 4 · 포트폴리오 발표",
      title: "나만의 퀀트 포트폴리오 제안서 및 발표",
      standards: ["[9수05-03] 자료의 해석과 추론", "[9정04-01] 알고리즘 설계와 성찰"],
      question: "내가 세운 사전 3대 투자 원칙을 끝까지 지켰을 때, 데이터는 어떤 성적표(기대값·승률)를 보여주는가?",
      guide: "A4 퀀트 탐구 일지에 가설·실험 조건·CAGR/MDD·한계점을 정리하고, 4단계 수행평가 루브릭 자기평가를 완료해 발표합니다.",
    },
  ];

  const MID_RUBRIC_AREAS = [
    {
      id: "r_metrics",
      name: "① 퀀트 지표 및 데이터 해석",
      levels: [
        { label: "매우 우수", score: 25, desc: "PER·PBR·ROE·CAGR의 수식과 의미를 정확히 해석하고, 다수 기업의 상대적 저평가 여부를 데이터로 논증함." },
        { label: "우수", score: 20, desc: "주요 퀀트 지표의 의미를 올바르게 이해하고 기업 비교에 적절히 활용함." },
        { label: "보통", score: 15, desc: "지표 수치를 읽을 수 있으나 지표 간 관계나 업종 특성을 반영한 해석이 다소 부족함." },
        { label: "노력 요함", score: 10, desc: "단편적인 주가 등락만 보고 지표의 의미와 계산 근거를 설명하지 못함." },
      ],
    },
    {
      id: "r_risk",
      name: "② 분산투자 및 위험(MDD) 관리",
      levels: [
        { label: "매우 우수", score: 25, desc: "최대 낙폭(MDD)과 변동성의 상관관계를 분석하고, 이질적 업종·자산 분산으로 손실 방어 전략을 구체화함." },
        { label: "우수", score: 20, desc: "분산투자의 필요성을 이해하고 3개 이상 섹터·팩터로 위험을 적절히 나누어 설계함." },
        { label: "보통", score: 15, desc: "분산투자를 시도했으나 특정 종목·섹터 편중이 남아 있거나 MDD 해석이 피상적임." },
        { label: "노력 요함", score: 10, desc: "단일 종목에 집중 투자하거나 최대 낙폭(MDD) 위험에 대한 대비책이 없음." },
      ],
    },
    {
      id: "r_discipline",
      name: "③ 원칙 기반 의사결정 일관성",
      levels: [
        { label: "매우 우수", score: 25, desc: "사전 설정한 매수·손절·리밸런싱 3대 원칙을 실험 전 과정에서 일관되게 준수하고 감정적 매매를 배제함." },
        { label: "우수", score: 20, desc: "대체로 사전 원칙을 따랐으며, 예외 발생 시 그 이유를 데이터로 명확히 소명함." },
        { label: "보통", score: 15, desc: "원칙을 세웠으나 단기 변동성에 흔들려 일부 임의 매매를 진행함." },
        { label: "노력 요함", score: 10, desc: "사전 원칙 없이 뉴스·감정에 의존해 충동적으로 매수·매도를 반복함." },
      ],
    },
    {
      id: "r_report",
      name: "④ 탐구 보고서 논리성 및 성찰",
      levels: [
        { label: "매우 우수", score: 25, desc: "가설-실험-결과-성찰 구조가 체계적이며, 거래비용·생존편향 등 데이터 한계까지 깊이 있게 성찰함." },
        { label: "우수", score: 20, desc: "탐구 일지의 각 항목을 구체적 수치와 함께 충실히 작성하고 합리적 결론을 도출함." },
        { label: "보통", score: 15, desc: "탐구 일지를 작성했으나 수치 근거가 부족하거나 한계점 성찰이 단순함." },
        { label: "노력 요함", score: 10, desc: "탐구 과정의 기록이 누락되었거나 가설과 결론 사이의 논리적 연결이 약함." },
      ],
    },
  ];

  function getMidRubricFeedback(totalScore) {
    if (totalScore >= 90) {
      return {
        tier: "🏆 최우수 퀀트 연구원",
        text: "지표 해석·위험(MDD) 관리·원칙 준수·보고서 논리성이 모두 탁월합니다! 거래비용과 다양한 시장 국면까지 확장 탐구해 보세요.",
      };
    }
    if (totalScore >= 75) {
      return {
        tier: "🥇 우수 퀀트 탐구자",
        text: "데이터에 근거한 합리적 의사결정 역량이 우수합니다. 상대적으로 점수가 낮은 1개 영역의 수치 근거를 보완하면 완벽합니다.",
      };
    }
    if (totalScore >= 55) {
      return {
        tier: "📘 성장 중인 데이터 도전자",
        text: "기본 개념은 이해했으나 원칙 일관성 또는 분산투자 근거를 조금 더 구체화할 필요가 있습니다. 멀티팩터 실험기로 다시 검증해 보세요.",
      };
    }
    return {
      tier: "🌱 기초 다지기 단계",
      text: "감정적 선택 대신 PER·ROE·MDD 숫자를 먼저 확인하는 습관부터 시작해 보세요. 1~6차시 핵심 지표를 복습하면 금방 성장할 수 있습니다!",
    };
  }

  function getSavedMidRubric() {
    const def = { r_metrics: 25, r_risk: 20, r_discipline: 20, r_report: 20 };
    try {
      const raw = JSON.parse(localStorage.getItem(MID_RUBRIC_STORAGE_KEY) || "null");
      if (raw && typeof raw === "object") return { ...def, ...raw };
    } catch (_) {}
    return def;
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
      ${(() => {
        const rub = getSavedMidRubric();
        const tot = Object.values(rub).reduce((a, b) => a + Number(b || 0), 0);
        return `
          <div class="qe-a4-block">
            <h4>5. 수행평가 4단계 루브릭 자기평가 (예상 총점: ${tot} / 100점)</h4>
            <table style="width:100%;border-collapse:collapse;font-size:12px;margin-top:6px;">
              <thead><tr style="background:#e2e8f0;"><th style="border:1px solid #cbd5e1;padding:5px;text-align:left;">평가 영역</th><th style="border:1px solid #cbd5e1;padding:5px;width:90px;">자기평가</th><th style="border:1px solid #cbd5e1;padding:5px;width:80px;">교사 확인</th></tr></thead>
              <tbody>
                ${MID_RUBRIC_AREAS.map((a) => `<tr><td style="border:1px solid #cbd5e1;padding:5px;">${a.name}</td><td style="border:1px solid #cbd5e1;padding:5px;text-align:center;"><strong>${rub[a.id] || 20}점</strong> / 25점</td><td style="border:1px solid #cbd5e1;padding:5px;text-align:center;">[ &nbsp; ] / 25점</td></tr>`).join("")}
              </tbody>
            </table>
          </div>
          <div class="qe-a4-block">
            <h4>6. 사전 설정 3대 투자 원칙 준수 여부 점검표</h4>
            <p style="margin:4px 0;">☐ <strong>원칙 1 (진입·청산 기준):</strong> 매수·손절·리밸런싱 기준 수치를 사전에 정하고 그대로 실행했는가?</p>
            <p style="margin:4px 0;">☐ <strong>원칙 2 (분산·MDD 방어):</strong> 단일 종목 몰빵을 피하고 3개 이상 종목·섹터로 위험을 분산했는가?</p>
            <p style="margin:4px 0;">☐ <strong>원칙 3 (감정 배제):</strong> 단기 루머나 일시적 공포에 흔들려 충동 매매(뇌동매매)를 하지 않았는가?</p>
          </div>
        `;
      })()}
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
        ${(() => {
          const rub = getSavedMidRubric();
          const tot = Object.values(rub).reduce((a, b) => a + Number(b || 0), 0);
          return `
            <div class="sec">
              <h3>5. 수행평가 4단계 루브릭 자기평가 (예상 총점: ${tot} / 100점)</h3>
              <table style="width:100%;border-collapse:collapse;font-size:12px;margin-top:6px;">
                <thead><tr style="background:#e2e8f0;"><th style="border:1px solid #94a3b8;padding:6px;text-align:left;">평가 영역 (각 25점)</th><th style="border:1px solid #94a3b8;padding:6px;width:95px;">자기평가</th><th style="border:1px solid #94a3b8;padding:6px;width:85px;">교사 확인</th></tr></thead>
                <tbody>
                  ${MID_RUBRIC_AREAS.map((a) => `<tr><td style="border:1px solid #94a3b8;padding:6px;">${a.name}</td><td style="border:1px solid #94a3b8;padding:6px;text-align:center;"><strong>${rub[a.id] || 20}점</strong></td><td style="border:1px solid #94a3b8;padding:6px;text-align:center;">[ &nbsp;&nbsp; ]점</td></tr>`).join("")}
                </tbody>
              </table>
            </div>
            <div class="sec">
              <h3>6. 사전 설정 3대 투자 원칙 준수 여부 점검표</h3>
              <p style="margin:4px 0;">☐ <strong>원칙 1 (수치 기준 준수):</strong> 매수·손절·리밸런싱 기준을 사전에 정하고 그대로 실행했는가?</p>
              <p style="margin:4px 0;">☐ <strong>원칙 2 (분산·MDD 방어):</strong> 단일 종목 집중을 피하고 3개 이상 업종·팩터로 위험을 분산했는가?</p>
              <p style="margin:4px 0;">☐ <strong>원칙 3 (감정 배제):</strong> 단기 루머나 공포에 흔들려 충동 매매(뇌동매매)를 하지 않았는가?</p>
            </div>
          `;
        })()}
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

    // 중등 수행평가 4단계 루브릭 인터랙티브 자가진단 바인딩
    function refreshMidRubricUI() {
      const rub = getSavedMidRubric();
      const total = MID_RUBRIC_AREAS.reduce((acc, a) => acc + Number(rub[a.id] || 0), 0);
      const fb = getMidRubricFeedback(total);
      const scoreEl = root.querySelector("#qeMidRubricTotal");
      const tierEl = root.querySelector("#qeMidRubricTier");
      const msgEl = root.querySelector("#qeMidRubricMsg");
      if (scoreEl) scoreEl.textContent = `${total} / 100점`;
      if (tierEl) tierEl.textContent = fb.tier;
      if (msgEl) msgEl.textContent = fb.text;
    }

    root.querySelectorAll(".qe-rubric-cell").forEach((btn) => {
      btn.addEventListener("click", () => {
        const areaId = btn.getAttribute("data-rubric-area");
        const score = Number(btn.getAttribute("data-rubric-score"));
        if (!areaId || Number.isNaN(score)) return;
        const rub = getSavedMidRubric();
        rub[areaId] = score;
        try {
          localStorage.setItem(MID_RUBRIC_STORAGE_KEY, JSON.stringify(rub));
        } catch (_) {}
        root.querySelectorAll(`.qe-rubric-cell[data-rubric-area="${areaId}"]`).forEach((b) => {
          b.classList.toggle("is-selected", Number(b.getAttribute("data-rubric-score")) === score);
        });
        refreshMidRubricUI();
      });
    });
    refreshMidRubricUI();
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
                <h2 class="qe-section-title">2022 개정 교육과정 5차시 핵심 실습 로드맵</h2>
                <p class="qe-section-desc">수식·알고리즘 요약과 함께 실제 대시보드 실습 화면으로 바로 이동할 수 있습니다.</p>
              </div>
            </div>
          </div>
          <div class="qe-roadmap-grid">${lessonsHtml}</div>
        </section>

        <!-- 신규 모듈 1: 중등 12차시 퀀트 탐구 커리큘럼 타임라인 -->
        <section class="qe-section">
          <div class="qe-section-header">
            <div class="qe-section-title-wrap">
              <span class="qe-section-icon" style="background:rgba(56,189,248,0.16); color:#38bdf8;"><i class="fa-solid fa-timeline"></i></span>
              <div>
                <h2 class="qe-section-title">2022 개정 교육과정(수학·사회·정보) 연계 「중등 12차시 퀀트 탐구 커리큘럼」</h2>
                <p class="qe-section-desc">금융 자산 스펙트럼부터 PER·PBR·ROE, 멀티팩터·MDD 탐구, 포트폴리오 제안서 발표까지 4단계 타임라인으로 구성했습니다.</p>
              </div>
            </div>
          </div>
          <div class="qe-mid-timeline">
            ${MID_CURRICULUM_12.map(
              (p) => `
              <article class="qe-mid-phase-card">
                <div class="qe-mid-phase-top">
                  <span class="qe-mid-phase-step">${p.phase}</span>
                  <span class="qe-mid-phase-badge">${p.badge}</span>
                </div>
                <h3 class="qe-mid-phase-title">${p.title}</h3>
                <div class="qe-lesson-tags">${p.standards.map((s) => `<span class="qe-ach-tag">${s}</span>`).join("")}</div>
                <div class="qe-mid-q"><strong>❓ 핵심 탐구 질문:</strong> ${p.question}</div>
                <div class="qe-mid-guide"><strong>🧪 실습 가이드:</strong> ${p.guide}</div>
              </article>
            `
            ).join("")}
          </div>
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

        <!-- 신규 모듈 2: 수행평가 4단계 채점 루브릭 (100점 만점) 인터랙티브 자가진단표 -->
        <section class="qe-section">
          <div class="qe-section-header qe-c12-header-row">
            <div class="qe-section-title-wrap">
              <span class="qe-section-icon" style="background:rgba(245,158,11,0.16); color:#fbbf24;"><i class="fa-solid fa-award"></i></span>
              <div>
                <h2 class="qe-section-title">📊 교사·학생 공용 「수행평가 4단계 채점 루브릭 (100점 만점)」 자가진단</h2>
                <p class="qe-section-desc">각 영역에서 내 탐구 수준에 해당하는 등급을 클릭하면 예상 총점과 맞춤형 피드백이 계산되며, A4 탐구 일지 인쇄 시 자동 반영됩니다.</p>
              </div>
            </div>
            <div class="qe-rubric-score-pill">
              <span>예상 총점</span>
              <strong id="qeMidRubricTotal">85 / 100점</strong>
            </div>
          </div>

          <div class="qe-rubric-table-wrap">
            <table class="qe-rubric-table">
              <thead>
                <tr>
                  <th>평가 영역 (25점 만점)</th>
                  <th>매우 우수 (25점)</th>
                  <th>우수 (20점)</th>
                  <th>보통 (15점)</th>
                  <th>노력 요함 (10점)</th>
                </tr>
              </thead>
              <tbody>
                ${(() => {
                  const rub = getSavedMidRubric();
                  return MID_RUBRIC_AREAS.map(
                    (area) => `
                    <tr>
                      <td class="qe-rubric-area-name">${area.name}</td>
                      ${area.levels
                        .map((lv) => {
                          const isSel = Number(rub[area.id]) === lv.score;
                          return `
                            <td>
                              <button type="button" class="qe-rubric-cell ${isSel ? "is-selected" : ""}" data-rubric-area="${area.id}" data-rubric-score="${lv.score}">
                                <span class="qe-rubric-lv">${lv.label} (${lv.score}점)</span>
                                <span class="qe-rubric-desc">${lv.desc}</span>
                              </button>
                            </td>
                          `;
                        })
                        .join("")}
                    </tr>
                  `
                  ).join("");
                })()}
              </tbody>
            </table>
          </div>

          <div class="qe-rubric-feedback-box">
            <span class="qe-rubric-tier" id="qeMidRubricTier">-</span>
            <p id="qeMidRubricMsg">-</p>
          </div>
        </section>

        <!-- 신규 모듈 3: 중등 심화 학술 인사이트 & 글로벌 데이터 교육 레퍼런스 -->
        <section class="qe-section">
          <div class="qe-section-header">
            <div class="qe-section-title-wrap">
              <span class="qe-section-icon" style="background:rgba(168,85,247,0.18); color:#d8b4fe;"><i class="fa-solid fa-microscope"></i></span>
              <div>
                <h2 class="qe-section-title">📚 중등 심화 학술 인사이트 &amp; 글로벌 데이터 교육 레퍼런스</h2>
                <p class="qe-section-desc">금융 리터러시·비인지 역량 연구와 Khan Academy · 단계별 재무제표 분석 모델의 핵심 개념을 정리했습니다.</p>
              </div>
            </div>
          </div>

          <div class="qe-insight-grid" style="margin-bottom:14px;">
            <article class="qe-evidence-card">
              <span class="qe-ev-badge">Van Rooij &amp; Lusardi</span>
              <h3>심화 금융 리터러시: 분산투자·변동성 원리 이해</h3>
              <p class="qe-ev-desc">단순 이자 계산(기초 리터러시)을 넘어 <strong>분산투자의 위험 감소 원리와 자산 가격 변동성</strong>을 이해한 학생일수록 장기 주식 시장 참여율과 합리적 자산 배분 수준이 현저히 높게 나타납니다.</p>
            </article>
            <article class="qe-evidence-card">
              <span class="qe-ev-badge is-green">Choi &amp; Laschever (2024)</span>
              <h3>비인지 역량(성실성·원칙 준수)과 장기 자산 형성</h3>
              <p class="qe-ev-desc">지능이나 단기 예측력보다 <strong>성실성·자기통제력·사전 원칙 준수</strong> 같은 비인지 역량이 저축률과 장기 복리 자산 형성에 결정적인 영향을 미친다는 실증 결과를 보여줍니다.</p>
            </article>
          </div>

          <div class="qe-glossary-grid">
            <article class="qe-glossary-card">
              <span class="qe-gl-badge">Khan Academy · 재무 모델</span>
              <h4>CAGR (연평균 복리 수익률)</h4>
              <p>여러 해 동안의 투자 성과를 매년 똑같은 비율로 자랐다고 가정해 환산한 연간 평균 성장률입니다.</p>
              <code>(최종 자산 ÷ 초기 자산)^(1 ÷ 연수) - 1</code>
            </article>
            <article class="qe-glossary-card">
              <span class="qe-gl-badge">리스크 측정 지표</span>
              <h4>MDD (최대 낙폭)</h4>
              <p>투자 기간 중 최고점에서 최저점까지 떨어진 최대 하락폭(%)으로, 전략의 심리적·재무적 위험 크기를 뜻합니다.</p>
              <code>(저점 자산 - 직전 고점) ÷ 직전 고점 × 100</code>
            </article>
            <article class="qe-glossary-card">
              <span class="qe-gl-badge">전략 일관성 지표</span>
              <h4>승률 (Win Rate)</h4>
              <p>전체 매매 또는 리밸런싱 기간 중 수익(+)을 기록한 횟수의 비율로, 전략이 얼마나 자주 이기는지를 보여줍니다.</p>
              <code>수익 거래 횟수 ÷ 전체 거래 횟수 × 100</code>
            </article>
            <article class="qe-glossary-card">
              <span class="qe-gl-badge">확률·통계 모델</span>
              <h4>기대값 (Expected Value)</h4>
              <p>승률과 평균 손익을 결합해 한 번의 규칙 실행당 평균적으로 기대할 수 있는 수학적 수익입니다.</p>
              <code>(승률 × 평균 이익) - (패율 × 평균 손실)</code>
            </article>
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
