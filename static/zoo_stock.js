/* ==========================================================================
   [놀이터] 주린이 동물원: 숲속 주식 대탐험
   (2022 개정 초등 5·6학년 수학 미션 + 메인 로비 + Supabase + AI 라이벌 + 10R 시상식)
   ========================================================================== */
(function () {
  const INITIAL_CASH = 10000;
  const INITIAL_PRICE = 1000;
  const MIN_PRICE = 200;
  const MAX_ROUNDS = 10;
  const NEWS_ACCURACY = 0.8;

  const COMPANY_META = [
    {
      id: "acorn",
      emoji: "🐿️",
      name: "도토리테크",
      sector: "IT / 기술주",
      trait: "변동성 큼 ⚡",
      desc: "최신 도토리 AI 칩을 만드는 숲속 IT 대장주! 오를 때도 내릴 때도 화끈해요.",
      theme: "theme-acorn",
      steps: [100, 200, 300, 400],
    },
    {
      id: "honey",
      emoji: "🐻",
      name: "꿀단지푸드",
      sector: "필수소비재",
      trait: "안정적 · 주당 100원 배당 🍯",
      desc: "매일 먹는 맛있는 꿀과 빵을 팔아요. 흔들림이 적고 라운드마다 배당금을 줘요!",
      theme: "theme-honey",
      steps: [100, 100, 200],
    },
    {
      id: "carrot",
      emoji: "🐰",
      name: "당근모빌리티",
      sector: "운송 / 에너지",
      trait: "유행에 민감 🚀",
      desc: "친환경 당근 로켓과 씽씽카를 만들어요. 숲속 유행을 타면 엄청나게 빨라져요!",
      theme: "theme-carrot",
      steps: [100, 200, 300],
    },
    {
      id: "ice",
      emoji: "🐧",
      name: "얼음물산",
      sector: "친환경 / 자원",
      trait: "이벤트 급등락 ❄️",
      desc: "깨끗한 빙하수와 시원한 바람 에너지를 팔아요. 날씨 뉴스에 따라 크게 움직여요!",
      theme: "theme-ice",
      steps: [100, 200, 300, 400],
    },
  ];

  // 기업별 긍정(5) + 부정(5) = 총 40개 초등학생 눈높이 뉴스 데이터
  const NEWS_DECK = {
    acorn: {
      pos: [
        "도토리테크가 신형 스마트 도토리 껍질을 발명했습니다!",
        "숲속 초등학교 전체에 도토리테크 태블릿을 1대씩 공급한다는 소식이에요!",
        "다람쥐 유튜버들이 도토리 AI 워치를 극찬하며 품절 대란이 일어났어요.",
        "도토리테크의 신작 숲속 VR 게임이 역대 최고 예약 판매를 기록했어요!",
        "이웃 숲나라와 대규모 도토리 반도체 수출 계약을 맺었대요.",
      ],
      neg: [
        "도토리테크 신제품 소프트웨어에서 깜짝 버그가 발견되어 수리에 들어갔어요.",
        "경쟁 회사가 더 싼 가격의 알밤 컴퓨터를 출시한다는 소문이 돌고 있어요.",
        "도토리 공장 전기가 잠깐 끊겨서 오늘 생산량이 줄어들었대요.",
        "다람쥐들이 신제품 가격이 너무 비싸다며 지갑을 닫고 있어요.",
        "도토리테크의 핵심 발명가 다람쥐가 겨울잠을 자러 휴가를 떠났대요.",
      ],
    },
    honey: {
      pos: [
        "숲속 꽃들이 활짝 피어서 올해 최고급 아카시아 꿀이 대풍년이에요!",
        "꿀단지푸드의 신제품 '초코 벌꿀 빵'이 아이들 간식 1위로 뽑혔어요.",
        "숲속 운동회 공식 간식으로 꿀단지푸드 음료수가 선정되었어요!",
        "곰돌이 셰프의 꿀 레시피가 숲속 TV 요리 대회에서 금메달을 땄어요.",
        "겨울을 앞두고 동물들이 달콤한 꿀단지를 미리 사재기하고 있어요.",
      ],
      neg: [
        "속보! 숲속에 큰 가뭄이 들어 꿀 수확량이 줄어들 전망입니다.",
        "설탕 가격이 갑자기 올라서 빵 만드는 비용이 비싸졌대요.",
        "꿀단지 뚜껑이 잘 안 열린다는 손님들의 불만이 늘고 있어요.",
        "숲속에 다이어트 열풍이 불어 달콤한 간식 인기가 시들해졌어요.",
        "벌꿀 창고에 비가 새서 일부 재고를 다시 점검해야 한대요.",
      ],
    },
    carrot: {
      pos: [
        "번개처럼 빠른 신형 '슈퍼 당근 씽씽카'가 숲속 최고 유행템이 되었어요!",
        "숲속 도로가 넓어지면서 당근 로켓 택시 이용자가 두 배로 늘었어요.",
        "당근 연료 가격이 뚝 떨어져서 운송 회사가 큰 돈을 벌게 되었어요!",
        "인기 아이돌 토끼가 광고한 당근 스쿠터가 예약 주문으로 꽉 찼어요.",
        "다른 숲으로 가는 고속 당근 터널이 드디어 개통되었어요!",
      ],
      neg: [
        "당근모빌리티의 바퀴에 결함이 발견되었다는 소문이 돕니다.",
        "태풍이 다가와서 당근 로켓과 씽씽카 운행이 잠시 멈출 거래요.",
        "당근 밭에 두더지가 나타나 연료용 당근 값이 크게 올랐어요.",
        "새로운 킥보드 규정이 생겨서 씽씽카 속도를 줄여야 한대요.",
        "비싼 배달비 때문에 손님들이 걸어 다니기 시작했다는 소식이에요.",
      ],
    },
    ice: {
      pos: [
        "기록적인 무더위가 찾아와 시원한 얼음물산 빙하수 주문이 폭주하고 있어요!",
        "남극 펭귄 연구소와 손잡고 친환경 얼음 에어컨 개발에 성공했어요.",
        "숲속 축제마다 얼음물산의 무지개 빙수 부스가 대박을 터뜨리고 있어요!",
        "깨끗한 빙하수가 건강에 좋다는 연구 결과가 나와 인기가 급상승했어요.",
        "얼음물산이 바람 에너지 발전소 3곳을 새로 열어서 수익이 늘 전망이에요.",
      ],
      neg: [
        "갑작스러운 이상 난동으로 눈과 얼음이 빨리 녹아 걱정이 커졌어요.",
        "차가운 날씨가 이어져서 시원한 얼음 음료가 잘 안 팔리고 있어요.",
        "빙하수 운반 트럭이 진흙탕에 빠져 배송이 늦어지고 있대요.",
        "얼음 냉장고 전기 요금이 올라서 비용 부담이 커졌다는 소식이에요.",
        "이웃 마을에 무료 약수터가 생겨서 빙하수 손님이 줄어들 조짐이에요.",
      ],
    },
  };

  // =========================================================================
  // Web Audio API 사운드 매니저 (외부 오디오 파일 없는 순수 코드 합성)
  // =========================================================================
  const ZooSound = (function () {
    let ctx = null;
    let bgmTimer = null;
    let stepIdx = 0;
    let bgmEnabled = false;

    // 밝고 통통 튀는 동화풍 마림바/실로폰 루프 멜로디 (Hz)
    const MELODY = [
      523.25, 659.25, 783.99, 880.0,
      783.99, 659.25, 587.33, 698.46,
      659.25, 523.25, 392.0, 523.25,
      587.33, 659.25, 783.99, 1046.5,
    ];

    function ensureCtx() {
      if (!ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        ctx = new AC();
      }
      if (ctx.state === "suspended") {
        ctx.resume().catch(() => {});
      }
      return ctx;
    }

    function playTone(freq, duration, type, volume, startDelay) {
      const c = ensureCtx();
      if (!c) return;
      const now = c.currentTime + (startDelay || 0);
      const osc = c.createOscillator();
      const gain = c.createGain();
      osc.type = type || "sine";
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(volume || 0.14, now + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(gain);
      gain.connect(c.destination);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    }

    function playMarimbaNote(freq) {
      playTone(freq, 0.24, "sine", 0.075, 0);
      playTone(freq * 2, 0.12, "triangle", 0.02, 0);
    }

    function startBgm() {
      if (bgmTimer) return;
      ensureCtx();
      bgmEnabled = true;
      bgmTimer = setInterval(() => {
        if (!bgmEnabled) return;
        const pane = document.getElementById("paneZooStock");
        if (pane && pane.style.display === "none") return;
        const f = MELODY[stepIdx % MELODY.length];
        playMarimbaNote(f);
        stepIdx += 1;
      }, 240);
    }

    function stopBgm() {
      bgmEnabled = false;
      if (bgmTimer) {
        clearInterval(bgmTimer);
        bgmTimer = null;
      }
    }

    function toggleBgm() {
      if (bgmEnabled) {
        stopBgm();
      } else {
        startBgm();
      }
      return bgmEnabled;
    }

    function isBgmOn() {
      return bgmEnabled;
    }

    // 효과음 1: 매수/매도 동전 소리 ("짤랑!")
    function playCoin() {
      playTone(987.77, 0.1, "sine", 0.16, 0);
      playTone(1318.51, 0.22, "sine", 0.18, 0.07);
    }

    // 효과음 2: 주가 상승 밝은 화음 ("띠링~")
    function playUp() {
      playTone(523.25, 0.14, "triangle", 0.13, 0);
      playTone(659.25, 0.14, "triangle", 0.13, 0.07);
      playTone(783.99, 0.16, "triangle", 0.14, 0.14);
      playTone(1046.5, 0.3, "sine", 0.16, 0.21);
    }

    // 효과음 3: 주가 하락 유머러스한 소리 ("띠용~")
    function playDown() {
      const c = ensureCtx();
      if (!c) return;
      const now = c.currentTime;
      const osc = c.createOscillator();
      const gain = c.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(440, now);
      osc.frequency.exponentialRampToValueAtTime(320, now + 0.12);
      osc.frequency.exponentialRampToValueAtTime(196, now + 0.36);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(0.16, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.38);

      osc.connect(gain);
      gain.connect(c.destination);
      osc.start(now);
      osc.stop(now + 0.4);
    }

    // 효과음 4: 수학 미션 정답 팡파르
    function playFanfare() {
      playTone(523.25, 0.14, "triangle", 0.16, 0);
      playTone(659.25, 0.14, "triangle", 0.16, 0.1);
      playTone(783.99, 0.14, "triangle", 0.16, 0.2);
      playTone(1046.5, 0.45, "sine", 0.2, 0.3);
      playTone(783.99, 0.42, "sine", 0.1, 0.3);
      playTone(659.25, 0.42, "sine", 0.1, 0.3);
    }

    return {
      toggleBgm,
      isBgmOn,
      playCoin,
      playUp,
      playDown,
      playFanfare,
    };
  })();

  // 2022 개정 교육과정 초등 5·6학년 4대 성취기준 수학 미션 문제 생성기
  function buildShuffledChoices(correctLabel, wrongLabels) {
    const arr = [
      { label: correctLabel, isCorrect: true },
      ...wrongLabels.map((w) => ({ label: w, isCorrect: false })),
    ];
    return arr.sort(() => Math.random() - 0.5);
  }

  const MATH_UNIT_OPTIONS = [
    { id: "g5_1", label: "5학년 1학기", title: "약수와 배수 · 규칙과 대응", icon: "📘" },
    { id: "g5_2", label: "5학년 2학기", title: "평균과 가능성", icon: "📗" },
    { id: "g6_1", label: "6학년 1학기", title: "비와 비율 (백분율)", icon: "📙" },
    { id: "g6_2", label: "6학년 2학기", title: "비례식과 비례배분", icon: "📕" },
  ];

  function shouldTriggerMathRound(roundNum) {
    // 3~4턴마다(3, 6, 9라운드) 수학 미션 출제
    return roundNum === 3 || roundNum === 6 || roundNum === 9;
  }

  function generateMathMission(roundNum, selectedUnits) {
    const bank = [
      // 1. [5학년 1학기 - 약수와 배수 / 규칙과 대응]
      () => ({
        unitId: "g5_1",
        standard: "5학년 1학기 · 규칙과 대응",
        question:
          "도토리테크 주식이 2라운드마다 300원씩 오른다면, 6라운드 뒤에는 모두 얼마가 오를까요?",
        choices: buildShuffledChoices("900원", ["600원", "1,200원"]),
        explanation:
          "6라운드 안에는 2라운드가 3번(6 ÷ 2 = 3) 들어가요! 따라서 300원 × 3 = 900원이 오릅니다.",
      }),
      () => ({
        unitId: "g5_1",
        standard: "5학년 1학기 · 약수와 배수",
        question:
          "도토리테크는 2라운드마다, 꿀단지푸드는 3라운드마다 보너스를 줍니다. 처음으로 두 회사가 동시에 보너스를 주는 라운드는 몇 라운드일까요?",
        choices: buildShuffledChoices("6라운드", ["5라운드", "9라운드"]),
        explanation:
          "2의 배수(2, 4, 6...)와 3의 배수(3, 6, 9...) 중 가장 작은 공배수(최소공배수)는 6입니다!",
      }),
      () => ({
        unitId: "g5_1",
        standard: "5학년 1학기 · 규칙과 대응",
        question:
          "당근모빌리티 주식을 1주 살 때마다 스티커 4장을 줍니다. 스티커 20장을 모으려면 주식을 몇 주 사야 할까요?",
        choices: buildShuffledChoices("5주", ["4주", "6주"]),
        explanation:
          "주식 수 × 4 = 스티커 수이므로, 20 ÷ 4 = 5주를 사야 합니다!",
      }),

      // 2. [5학년 2학기 - 평균과 가능성]
      () => ({
        unitId: "g5_2",
        standard: "5학년 2학기 · 평균과 가능성",
        question:
          "최근 3일간 꿀단지푸드의 주가가 800원, 1,000원, 1,200원이었습니다. 평균 주가는 얼마일까요?",
        choices: buildShuffledChoices("1,000원", ["900원", "1,100원"]),
        explanation:
          "세 주가를 모두 더하면 800 + 1,000 + 1,200 = 3,000원! 자료 수 3으로 나누면 3,000 ÷ 3 = 1,000원이에요.",
      }),
      () => ({
        unitId: "g5_2",
        standard: "5학년 2학기 · 평균과 가능성",
        question:
          "최근 4일간 얼음물산의 주가가 600원, 800원, 1,000원, 1,200원이었습니다. 평균 주가는 얼마일까요?",
        choices: buildShuffledChoices("900원", ["800원", "1,000원"]),
        explanation:
          "모두 더하면 600 + 800 + 1,000 + 1,200 = 3,600원이고, 4일로 나누면 3,600 ÷ 4 = 900원입니다!",
      }),
      () => ({
        unitId: "g5_2",
        standard: "5학년 2학기 · 평균과 가능성",
        question:
          "이벤트 주머니에 '황금 카드' 3장, '돌풍 카드' 1장이 들어 있습니다. 눈을 감고 1장을 뽑을 때 황금 카드가 나올 가능성은?",
        choices: buildShuffledChoices("4분의 3 (75%)", ["2분의 1 (50%)", "4분의 1 (25%)"]),
        explanation:
          "전체 카드 4장 중 황금 카드가 3장이므로 나올 가능성은 4분의 3(75%)으로 '매우 높음'이에요!",
      }),

      // 3. [6학년 1학기 - 비와 비율 (백분율)]
      () => ({
        unitId: "g6_1",
        standard: "6학년 1학기 · 비와 비율 (백분율)",
        question:
          "1,000원짜리 당근모빌리티 주식이 20% 상승했습니다. 오른 금액은 얼마일까요?",
        choices: buildShuffledChoices("200원", ["120원", "300원"]),
        explanation:
          "20%는 100분의 20(0.2)이에요! 1,000원 × 0.2 = 200원이 올랐습니다.",
      }),
      () => ({
        unitId: "g6_1",
        standard: "6학년 1학기 · 비와 비율 (백분율)",
        question:
          "전체 자산 10,000원 중 2,500원을 투자했다면 투자 비율은 몇 %일까요?",
        choices: buildShuffledChoices("25%", ["20%", "40%"]),
        explanation:
          "전체에 대한 비율은 2,500 ÷ 10,000 = 0.25이고, 백분율(%)로 바꾸면 0.25 × 100 = 25%입니다!",
      }),
      () => ({
        unitId: "g6_1",
        standard: "6학년 1학기 · 비와 비율 (백분율)",
        question:
          "2,000원짜리 도토리테크 주식이 15% 올랐습니다. 오른 금액은 얼마일까요?",
        choices: buildShuffledChoices("300원", ["150원", "400원"]),
        explanation:
          "1,000원의 15%가 150원이므로, 2,000원의 15%는 150원 × 2 = 300원이에요!",
      }),

      // 4. [6학년 2학기 - 비례식과 비례배분]
      () => ({
        unitId: "g6_2",
        standard: "6학년 2학기 · 비례식과 비례배분",
        question:
          "대주주 배당금 1,000원을 지분 비율 3:2로 나누어 가질 때, 더 많이 받는 사람은 얼마를 받을까요?",
        choices: buildShuffledChoices("600원", ["400원", "700원"]),
        explanation:
          "전체 비는 3 + 2 = 5! 더 많이 받는 사람은 전체의 5분의 3을 가지므로 1,000원 × (3/5) = 600원을 받아요.",
      }),
      () => ({
        unitId: "g6_2",
        standard: "6학년 2학기 · 비례식과 비례배분",
        question:
          "특별 상금 1,500원을 여우와 거북이가 2:1로 비례배분한다면, 거북이는 얼마를 받을까요?",
        choices: buildShuffledChoices("500원", ["750원", "1,000원"]),
        explanation:
          "전체 비는 2 + 1 = 3이고 거북이는 3분의 1을 받아요! 1,500원 × (1/3) = 500원입니다.",
      }),
      () => ({
        unitId: "g6_2",
        standard: "6학년 2학기 · 비례식과 비례배분",
        question:
          "도토리테크와 얼음물산 주가의 비가 2:3입니다. 도토리테크가 800원일 때 얼음물산 주가는 얼마일까요?",
        choices: buildShuffledChoices("1,200원", ["1,000원", "1,400원"]),
        explanation:
          "2:3 = 800:□ 에서 전항 2가 800이 되려면 400을 곱했어요. 후항 3에도 400을 곱하면 3 × 400 = 1,200원!",
      }),
    ];

    const allItems = bank.map((fn) => fn());
    const activeSet =
      Array.isArray(selectedUnits) && selectedUnits.length
        ? new Set(selectedUnits)
        : new Set(MATH_UNIT_OPTIONS.map((u) => u.id));
    const filtered = allItems.filter((item) => activeSet.has(item.unitId));
    const pool = filtered.length ? filtered : allItems;
    const picked = pool[Math.floor(Math.random() * pool.length)];
    return {
      round: roundNum,
      standard: picked.standard,
      question: picked.question,
      choices: picked.choices,
      explanation: picked.explanation,
      selectedIdx: null,
      isCorrect: null,
      rewardClaimed: false,
      rewardText: "",
    };
  }

  function emptyHoldings() {
    return { acorn: 0, honey: 0, carrot: 0, ice: 0 };
  }

  function createInitialPlayerStats() {
    return {
      totalBuys: 0,
      totalSells: 0,
      buysByCompany: emptyHoldings(),
      majorWinsCount: 0,
      mathCorrectCount: 0,
      mathAskedCount: 0,
    };
  }

  const zooState = {
    initialized: false,
    screen: "lobby", // "lobby" | "solo" | "group_lobby"
    round: 1,
    finished: false,
    showFinalModal: false,
    companies: [],
    participants: [],
    playerStats: createInitialPlayerStats(),
    roundHints: [],
    lastTurnReport: "",
    majorBonusReport: "",
    hintText: "",
    activeEvent: null,
    activeMathMission: null,
    showMathSetupModal: false,
    selectedMathUnits: ["g5_1", "g5_2", "g6_1", "g6_2"],
    groupRoom: {
      code: "",
      mode: "db", // "db" | "realtime"
      roomData: null,
      prevPrices: { acorn: 1000, honey: 1000, carrot: 1000, ice: 1000 },
      isHost: false,
      joined: false,
      loading: false,
      errorMsg: "",
      statusMsg: "",
      copied: false,
      members: [],
      channel: null,
      roundTimeLeft: 60,
      timerHandle: null,
      advancingRound: false,
      lastSeenRound: 0,
      mathMission: null,
      showFinalModal: false,
    },
  };

  function getAuthProfile() {
    const user = window.sbUser || null;
    if (!user) {
      return { loggedIn: false, name: "꼬마 투자자", email: "", avatar: "" };
    }
    const meta = user.user_metadata || {};
    const name =
      (meta.full_name && String(meta.full_name).trim()) ||
      (meta.name && String(meta.name).trim()) ||
      (user.email ? String(user.email).split("@")[0] : "꼬마 투자자");
    const avatar = meta.avatar_url || meta.picture || "";
    return { loggedIn: true, name, email: user.email || "", avatar, id: user.id };
  }

  function createInitialParticipants() {
    const prof = getAuthProfile();
    return [
      {
        id: "player",
        emoji: "🧑‍🌾",
        name: prof.loggedIn ? `${prof.name} (나)` : "나 (플레이어)",
        shortName: prof.loggedIn ? prof.name : "나",
        style: "직접 투자",
        isAi: false,
        cash: INITIAL_CASH,
        holdings: emptyHoldings(),
        totalCost: emptyHoldings(),
      },
      {
        id: "fox",
        emoji: "🦊",
        name: "여우 투자왕",
        shortName: "여우",
        style: "공격적 추세 추종",
        isAi: true,
        cash: INITIAL_CASH,
        holdings: emptyHoldings(),
        totalCost: emptyHoldings(),
      },
      {
        id: "turtle",
        emoji: "🐢",
        name: "거북이 현자",
        shortName: "거북이",
        style: "안정적 가치 투자",
        isAi: true,
        cash: INITIAL_CASH,
        holdings: emptyHoldings(),
        totalCost: emptyHoldings(),
      },
    ];
  }

  function createInitialCompanies() {
    return COMPANY_META.map((meta) => ({
      ...meta,
      price: INITIAL_PRICE,
      prevPrice: INITIAL_PRICE,
      diff: 0,
      roundNetDemand: 0,
      mood: "flat",
    }));
  }

  function pickRoundHints() {
    const shuffled = COMPANY_META.slice().sort(() => Math.random() - 0.5);
    return shuffled.slice(0, 2).map((meta) => {
      const sentiment = Math.random() < 0.5 ? "pos" : "neg";
      const pool = NEWS_DECK[meta.id][sentiment];
      const text = pool[Math.floor(Math.random() * pool.length)];
      return {
        companyId: meta.id,
        emoji: meta.emoji,
        name: meta.name,
        sentiment,
        text,
        isSecret: false,
      };
    });
  }

  function grantSecretHint() {
    const existingIds = new Set(zooState.roundHints.map((h) => h.companyId));
    const candidates = COMPANY_META.filter((m) => !existingIds.has(m.id));
    const meta = candidates.length
      ? candidates[Math.floor(Math.random() * candidates.length)]
      : COMPANY_META[Math.floor(Math.random() * COMPANY_META.length)];
    const sentiment = Math.random() < 0.5 ? "pos" : "neg";
    const pool = NEWS_DECK[meta.id][sentiment];
    const text = pool[Math.floor(Math.random() * pool.length)];

    zooState.roundHints.push({
      companyId: meta.id,
      emoji: meta.emoji,
      name: meta.name,
      sentiment,
      text,
      isSecret: true,
    });

    return `${meta.emoji} ${meta.name} 비밀 정보 힌트가 숲속 신문사에 추가되었어요!`;
  }

  function formatWon(n) {
    return Number(n || 0).toLocaleString("ko-KR") + "원";
  }

  function getPlayer() {
    return zooState.participants[0];
  }

  function getTotalAssets(participant) {
    const stockVal = zooState.companies.reduce(
      (sum, c) => sum + (participant.holdings[c.id] || 0) * c.price,
      0
    );
    return participant.cash + stockVal;
  }

  function buildPlayerReportCard(playerTotal) {
    const stats = zooState.playerStats;
    const totalTrades = stats.totalBuys + stats.totalSells;
    const buyCounts = Object.values(stats.buysByCompany);
    const totalBuys = stats.totalBuys;
    const distinctBought = buyCounts.filter((cnt) => cnt > 0).length;
    const maxSingleBuys = Math.max(0, ...buyCounts);
    const maxShareRatio = totalBuys > 0 ? maxSingleBuys / totalBuys : 0;
    const profit = playerTotal - INITIAL_CASH;
    const profitPct = Math.round((profit / INITIAL_CASH) * 100);

    let badge = "🐻";
    let typeTitle = "든든한 곰돌이형 균형 투자자!";
    let comment =
      "안정과 수익의 균형을 차분하게 맞추는 투자자예요. 다음엔 대주주 왕관도 더 노려보세요!";

    if (totalTrades <= 2) {
      badge = "🦥";
      typeTitle = "신중한 나무늘보형 투자자!";
      comment =
        "돌다리도 두드려 보고 건너는 아주 신중한 스타일이에요! 다음엔 숲속 신문사 힌트를 믿고 조금 더 과감하게 도전해 보세요.";
    } else if (distinctBought === 1 || maxShareRatio >= 0.75) {
      badge = "🦁";
      typeTitle = "용감한 사자형 투자자!";
      comment =
        "한 기업에 믿음을 갖고 집중하는 용감한 사자형 투자자! 하지만 한 바구니에 담으면 위험할 수 있으니 분산 투자도 중요해요.";
    } else if (distinctBought >= 3 && maxShareRatio < 0.6) {
      badge = "🦉";
      typeTitle = "지혜로운 부엉이형 투자자!";
      comment =
        "여러 기업을 골고루 담아 위험을 아주 잘 분산했네요! 기본기가 탄탄한 모범 숲속 투자자입니다.";
    } else if (stats.totalSells >= 4) {
      badge = "🦊";
      typeTitle = "재빠른 여우형 스윙 투자자!";
      comment =
        "시장 흐름을 빠르게 읽고 사고팔 줄 아는 민첩한 투자자예요! 매매 타이밍 감각이 뛰어나네요.";
    }

    return {
      badge,
      typeTitle,
      comment,
      totalTrades,
      distinctBought,
      profit,
      profitPct,
      majorWinsCount: stats.majorWinsCount,
      mathCorrectCount: stats.mathCorrectCount,
      mathAskedCount: stats.mathAskedCount,
    };
  }

  function triggerEvenRoundEvent(roundNum) {
    const events = [
      {
        id: "festival",
        tone: "party",
        icon: "🎉",
        title: "숲속 축제 개최!",
        desc: "온 숲속 동물들이 모여 신나는 축제를 열었어요! 모든 투자자에게 축제 용돈 1,000원을 나눠 줍니다.",
        apply: () => {
          zooState.participants.forEach((p) => {
            p.cash += 1000;
          });
          return "모든 참가자(나 · 🦊여우 · 🐢거북이) 현금 +1,000원 지급!";
        },
      },
      {
        id: "tax",
        tone: "alert",
        icon: "🚨",
        title: "세금 징수의 날",
        desc: "숲속 마을 발전기금을 모으는 날이에요! 현재 총 자산 1등인 플레이어는 보유 현금의 15%를 세금으로 냅니다.",
        apply: () => {
          const leader = zooState.participants
            .slice()
            .sort((a, b) => getTotalAssets(b) - getTotalAssets(a))[0];
          const tax = Math.round((leader.cash * 0.15) / 100) * 100;
          leader.cash = Math.max(0, leader.cash - tax);
          return `현재 1등 ${leader.emoji} ${leader.name}: 세금 -${formatWon(tax)} 납부!`;
        },
      },
      {
        id: "bonus_share",
        tone: "party",
        icon: "🎁",
        title: "무상증자 이벤트!",
        desc: "기분 좋은 소식! 무작위로 뽑힌 1개 기업의 주식을 가진 모든 사람에게 공짜 주식 1주를 선물합니다.",
        apply: () => {
          const target = zooState.companies[Math.floor(Math.random() * zooState.companies.length)];
          const winners = [];
          zooState.participants.forEach((p) => {
            if ((p.holdings[target.id] || 0) > 0) {
              p.holdings[target.id] += 1;
              winners.push(`${p.emoji}${p.shortName}`);
            }
          });
          return winners.length
            ? `대상 기업: ${target.emoji} ${target.name} → ${winners.join(", ")}에게 +1주 공짜 지급!`
            : `대상 기업: ${target.emoji} ${target.name} (아쉽게도 보유자가 없어 통과!)`;
        },
      },
      {
        id: "crisis",
        tone: "alert",
        icon: "📉",
        title: "경제 위기 경보!",
        desc: "갑작스러운 찬바람이 불어왔어요! 모든 기업의 주가가 일시적으로 20% 하락합니다. (최저 200원 안전장치 적용)",
        apply: () => {
          zooState.companies.forEach((c) => {
            const oldP = c.price;
            const newP = Math.max(MIN_PRICE, Math.round((oldP * 0.8) / 100) * 100);
            c.prevPrice = oldP;
            c.price = newP;
            c.diff = newP - oldP;
            c.mood = c.diff < 0 ? "down" : "flat";
          });
          return "4개 기업 주가 모두 약 20% 하락! (200원 하한선 보호)";
        },
      },
      {
        id: "boom",
        tone: "party",
        icon: "🚀",
        title: "숲속 대박 호황!",
        desc: "숲속 경제에 훈풍이 불어 장사가 너무 잘돼요! 모든 기업의 주가가 일제히 20% 상승합니다!",
        apply: () => {
          zooState.companies.forEach((c) => {
            const oldP = c.price;
            const newP = Math.max(oldP + 100, Math.round((oldP * 1.2) / 100) * 100);
            c.prevPrice = oldP;
            c.price = newP;
            c.diff = newP - oldP;
            c.mood = "up";
          });
          return "4개 기업 주가 모두 20% 점프 상승! (최소 +100원)";
        },
      },
      {
        id: "interest",
        tone: "party",
        icon: "🏦",
        title: "숲속 은행 이자 지급",
        desc: "현금을 아껴 둔 성실한 저축왕에게 보너스를 줘요! 현금 5,000원 이상 보유자에게 이자 500원을 지급합니다.",
        apply: () => {
          const savers = [];
          zooState.participants.forEach((p) => {
            if (p.cash >= 5000) {
              p.cash += 500;
              savers.push(`${p.emoji}${p.shortName}`);
            }
          });
          return savers.length
            ? `저축왕 ${savers.join(", ")}에게 현금 +500원 이자 지급!`
            : "현금 5,000원 이상 보유자가 없어 이자가 지급되지 않았어요.";
        },
      },
      {
        id: "diversify",
        tone: "party",
        icon: "🌈",
        title: "모범 분산투자 상금!",
        desc: "계란을 한 바구니에 담지 않은 똑똑한 투자자를 찾아요! 2개 이상 기업 주식을 보유한 참가자에게 상금 600원을 드립니다.",
        apply: () => {
          const winners = [];
          zooState.participants.forEach((p) => {
            const count = zooState.companies.filter((c) => (p.holdings[c.id] || 0) > 0).length;
            if (count >= 2) {
              p.cash += 600;
              winners.push(`${p.emoji}${p.shortName}`);
            }
          });
          return winners.length
            ? `분산투자 성공: ${winners.join(", ")}에게 상금 +600원!`
            : "2개 이상 기업을 가진 참가자가 아직 없어요!";
        },
      },
      {
        id: "storm",
        tone: "alert",
        icon: "🌪️",
        title: "돌풍 주의보 발령!",
        desc: "갑작스러운 태풍이 숲속 한 회사에 불어닥쳤어요! 무작위 1개 기업의 주가가 300원 하락합니다.",
        apply: () => {
          const target = zooState.companies[Math.floor(Math.random() * zooState.companies.length)];
          const oldP = target.price;
          const newP = Math.max(MIN_PRICE, oldP - 300);
          target.prevPrice = oldP;
          target.price = newP;
          target.diff = newP - oldP;
          target.mood = target.diff < 0 ? "down" : "flat";
          return `${target.emoji} ${target.name} 주가 ${formatWon(oldP)} → ${formatWon(newP)}!`;
        },
      },
    ];

    const picked = events[Math.floor(Math.random() * events.length)];
    const resultText = picked.apply();
    zooState.activeEvent = {
      round: roundNum,
      tone: picked.tone,
      icon: picked.icon,
      title: picked.title,
      desc: picked.desc,
      resultText,
    };
  }

  function resetZooGame() {
    zooState.round = 1;
    zooState.finished = false;
    zooState.showFinalModal = false;
    zooState.companies = createInitialCompanies();
    zooState.participants = createInitialParticipants();
    zooState.playerStats = createInitialPlayerStats();
    zooState.roundHints = pickRoundHints();
    zooState.lastTurnReport = "";
    zooState.majorBonusReport = "";
    zooState.activeEvent = null;
    zooState.activeMathMission = null;
    zooState.hintText =
      "💡 <strong>부엉이 선생님의 힌트:</strong> 3·6·9라운드마다 <strong>📐 숲속 수학 미션</strong>이 찾아와요! 맞히면 보너스 500원 또는 비밀 힌트를 받을 수 있어요.";
    renderZooView();
  }

  const MIN_GROUP_PLAYERS = 4;
  const MAX_GROUP_PLAYERS = 5;
  const GROUP_CHARACTERS = [
    {
      id: "fox",
      emoji: "🦊",
      name: "여우 투자왕",
      label: "🦊 여우 투자왕",
      ability: "매 라운드 상승 주식 예측 힌트 1개 추가 획득",
    },
    {
      id: "turtle",
      emoji: "🐢",
      name: "거북이 현자",
      label: "🐢 거북이 현자",
      ability: "3, 6, 9라운드 배당금 10% 추가 보너스",
    },
    {
      id: "owl",
      emoji: "🦉",
      name: "부엉이 분석가",
      label: "🦉 부엉이 분석가",
      ability: "수학 미션 정답 시 보너스 상금 2배",
    },
    {
      id: "squirrel",
      emoji: "🐿️",
      name: "다람쥐 수집가",
      label: "🐿️ 다람쥐 수집가",
      ability: "주식 매수 시 100원 캐시백 할인",
    },
    {
      id: "lion",
      emoji: "🦁",
      name: "사자 승부사",
      label: "🦁 사자 승부사",
      ability: "한 번에 3주 이상 매수 시 주가 상승폭 추가",
    },
  ];

  function isMissingTableError(err) {
    const msg = String((err && (err.message || err.details || err.hint)) || err || "").toLowerCase();
    return (
      msg.includes("schema cache") ||
      msg.includes("does not exist") ||
      msg.includes("pgrst205") ||
      msg.includes("42p01") ||
      msg.includes("could not find the table")
    );
  }

  function broadcastRealtimeState() {
    const gr = zooState.groupRoom;
    if (gr.mode !== "realtime" || !gr.channel) return;
    try {
      gr.channel.send({
        type: "broadcast",
        event: "room_sync",
        payload: {
          roomData: gr.roomData,
        },
      });
    } catch (e) {}
  }

  async function syncMyPresence() {
    const gr = zooState.groupRoom;
    const prof = getAuthProfile();
    if (gr.mode !== "realtime" || !gr.channel || !prof.id) return;
    const me = gr.members.find((m) => m.user_id === prof.id);
    if (!me) return;
    try {
      await gr.channel.track(me);
    } catch (e) {}
  }

  function subscribeRealtimeBroadcastRoom(code, isHost) {
    const prof = getAuthProfile();
    const gr = zooState.groupRoom;
    gr.mode = "realtime";
    gr.code = code;
    gr.isHost = Boolean(isHost);
    gr.joined = true;
    gr.errorMsg = "";

    const meInit = {
      room_id: code,
      user_id: prof.id,
      nickname: prof.name,
      character_role: "미선택",
      cash: INITIAL_CASH,
      portfolio: emptyHoldings(),
      is_ready: false,
      turn_finished: false,
      created_at: new Date().toISOString(),
    };

    if (isHost) {
      gr.roomData = {
        id: code,
        host_id: prof.id,
        status: "waiting",
        current_round: 1,
        stock_prices: { acorn: 1000, honey: 1000, carrot: 1000, ice: 1000 },
        current_news: [],
      };
      gr.members = [meInit];
      gr.statusMsg = `방(${code})이 실시간 채널로 생성되었어요! QR코드나 초대 링크를 친구들에게 공유하세요.`;
    } else {
      gr.roomData = gr.roomData || {
        id: code,
        host_id: null,
        status: "waiting",
        current_round: 1,
        stock_prices: { acorn: 1000, honey: 1000, carrot: 1000, ice: 1000 },
        current_news: [],
      };
      gr.members = [meInit];
      gr.statusMsg = `실시간 모둠 방(${code})에 입장했습니다! 나만의 투자자 캐릭터를 선택해 주세요.`;
    }

    if (gr.channel && window.sbClient) {
      try {
        window.sbClient.removeChannel(gr.channel);
      } catch (e) {}
    }

    if (window.sbClient && typeof window.sbClient.channel === "function") {
      const ch = window.sbClient.channel(`zoo_live_${code}`, {
        config: { presence: { key: prof.id } },
      });

      ch.on("presence", { event: "sync" }, () => {
        const st = ch.presenceState();
        const list = [];
        Object.keys(st).forEach((k) => {
          if (st[k] && st[k].length) list.push(st[k][0]);
        });
        list.sort((a, b) => String(a.created_at || "").localeCompare(String(b.created_at || "")));
        if (list.length) {
          gr.members = list;
          if (
            gr.isHost &&
            gr.roomData &&
            gr.roomData.status === "playing" &&
            !gr.advancingRound &&
            gr.members.every((m) => Boolean(m.turn_finished))
          ) {
            hostAdvanceGroupRound();
          }
          renderZooView();
        }
      });

      ch.on("broadcast", { event: "room_sync" }, (msg) => {
        if (msg && msg.payload && msg.payload.roomData) {
          const incoming = msg.payload.roomData;
          gr.isHost = incoming.host_id === prof.id;
          handleRoomRowSync(incoming);
        }
      });

      ch.on("broadcast", { event: "request_state" }, () => {
        if (gr.isHost && gr.roomData) {
          broadcastRealtimeState();
        }
      });

      ch.on("broadcast", { event: "round_reset_players" }, async (msg) => {
        const me = gr.members.find((m) => m.user_id === prof.id);
        if (!me || !msg || !msg.payload || !msg.payload.updates) return;
        const upd = msg.payload.updates[prof.id];
        if (upd) {
          me.cash = upd.cash;
          me.portfolio = upd.portfolio;
          me.turn_finished = false;
          await syncMyPresence();
          renderZooView();
        }
      });

      ch.subscribe(async (status) => {
        if (status === "SUBSCRIBED") {
          await ch.track(meInit);
          if (isHost) {
            broadcastRealtimeState();
          } else {
            ch.send({ type: "broadcast", event: "request_state", payload: {} });
          }
        }
      });

      gr.channel = ch;
    }

    renderZooView();
  }

  function getInviteUrl(code) {
    return `${window.location.origin}/?zoo_room=${encodeURIComponent(code)}`;
  }

  function stopGroupTimer() {
    if (zooState.groupRoom.timerHandle) {
      clearInterval(zooState.groupRoom.timerHandle);
      zooState.groupRoom.timerHandle = null;
    }
  }

  function leaveGroupChannel() {
    stopGroupTimer();
    if (zooState.groupRoom.channel && window.sbClient) {
      try {
        window.sbClient.removeChannel(zooState.groupRoom.channel);
      } catch (e) {}
    }
    zooState.groupRoom.channel = null;
    zooState.groupRoom.joined = false;
    zooState.groupRoom.roomData = null;
    zooState.groupRoom.members = [];
    zooState.groupRoom.statusMsg = "";
    zooState.groupRoom.errorMsg = "";
    zooState.groupRoom.copied = false;
  }

  async function refreshRoomMembers(code) {
    if (!window.sbClient || !code) return;
    const { data: players, error } = await window.sbClient
      .from("zoo_players")
      .select("*")
      .eq("room_id", code)
      .order("created_at", { ascending: true });
    if (!error && Array.isArray(players)) {
      zooState.groupRoom.members = players;
      renderZooView();
    }
  }

  function startGroupRoundTimer() {
    stopGroupTimer();
    zooState.groupRoom.roundTimeLeft = 60;
    zooState.groupRoom.timerHandle = setInterval(() => {
      const gr = zooState.groupRoom;
      if (zooState.screen !== "group_play" || !gr.roomData || gr.roomData.status !== "playing") {
        stopGroupTimer();
        return;
      }
      if (gr.roundTimeLeft > 0) {
        gr.roundTimeLeft -= 1;
        const timerEl = document.getElementById("zooGroupTimerVal");
        if (timerEl) timerEl.textContent = `${gr.roundTimeLeft}초`;
        if (gr.roundTimeLeft === 0 && gr.isHost) {
          hostAdvanceGroupRound();
        }
      }
    }, 1000);
  }

  function handleRoomRowSync(newRoom) {
    const gr = zooState.groupRoom;
    const oldRoom = gr.roomData;
    const oldRound = oldRoom ? Number(oldRoom.current_round || 1) : 0;
    const newRound = Number(newRoom.current_round || 1);

    if (oldRoom && oldRoom.stock_prices && newRound > oldRound) {
      gr.prevPrices = { ...oldRoom.stock_prices };
      const net = COMPANY_META.reduce(
        (sum, c) => sum + ((newRoom.stock_prices[c.id] || 1000) - (gr.prevPrices[c.id] || 1000)),
        0
      );
      if (net > 0) ZooSound.playUp();
      else if (net < 0) ZooSound.playDown();
    }

    gr.roomData = newRoom;

    if (newRoom.status === "playing") {
      if (zooState.screen !== "group_play") {
        zooState.screen = "group_play";
        gr.lastSeenRound = 0;
      }
      if (gr.lastSeenRound !== newRound) {
        gr.lastSeenRound = newRound;
        gr.advancingRound = false;
        const roomUnits =
          (newRoom.stock_prices && newRoom.stock_prices._math_units) || zooState.selectedMathUnits;
        gr.mathMission = shouldTriggerMathRound(newRound)
          ? generateMathMission(newRound, roomUnits)
          : null;
        startGroupRoundTimer();
      }
    } else if (newRoom.status === "finished") {
      stopGroupTimer();
      zooState.screen = "group_play";
      gr.mathMission = null;
      if (!gr.showFinalModal) {
        ZooSound.playFanfare();
      }
      gr.showFinalModal = true;
    }
    renderZooView();
  }

  function subscribeRoomRealtime(code) {
    if (!window.sbClient || typeof window.sbClient.channel !== "function") return;
    if (zooState.groupRoom.channel) {
      try {
        window.sbClient.removeChannel(zooState.groupRoom.channel);
      } catch (e) {}
    }

    const ch = window.sbClient
      .channel(`zoo_db_${code}`)
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "zoo_players", filter: `room_id=eq.${code}` },
        async () => {
          await refreshRoomMembers(code);
          const gr = zooState.groupRoom;
          if (
            gr.isHost &&
            gr.roomData &&
            gr.roomData.status === "playing" &&
            !gr.advancingRound &&
            gr.members.length > 0 &&
            gr.members.every((m) => Boolean(m.turn_finished))
          ) {
            hostAdvanceGroupRound();
          }
        }
      )
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "zoo_rooms", filter: `id=eq.${code}` },
        (payload) => {
          if (payload && payload.new) {
            handleRoomRowSync(payload.new);
          }
        }
      )
      .subscribe();

    zooState.groupRoom.channel = ch;
  }

  async function createSupabaseRoom() {
    const prof = getAuthProfile();
    if (!prof.loggedIn || !window.sbClient) {
      zooState.groupRoom.errorMsg = "방 만들기는 Google 로그인 후 이용할 수 있어요!";
      renderZooView();
      return;
    }

    const code = "ZOO" + Math.floor(100 + Math.random() * 900);
    zooState.groupRoom.loading = true;
    zooState.groupRoom.errorMsg = "";
    renderZooView();

    try {
      const { data: roomRow, error: roomErr } = await window.sbClient
        .from("zoo_rooms")
        .insert({
          id: code,
          host_id: prof.id,
          status: "waiting",
          current_round: 1,
          stock_prices: { acorn: 1000, honey: 1000, carrot: 1000, ice: 1000 },
          current_news: [],
        })
        .select()
        .single();
      if (roomErr) throw roomErr;

      const { error: playerErr } = await window.sbClient
        .from("zoo_players")
        .insert({
          room_id: code,
          user_id: prof.id,
          nickname: prof.name,
          character_role: "미선택",
          cash: INITIAL_CASH,
          portfolio: emptyHoldings(),
          is_ready: false,
          turn_finished: false,
        });
      if (playerErr) throw playerErr;

      zooState.groupRoom.code = code;
      zooState.groupRoom.roomData = roomRow;
      zooState.groupRoom.isHost = true;
      zooState.groupRoom.joined = true;
      zooState.groupRoom.statusMsg = `방(${code})이 생성되었어요! 캐릭터를 고르고 [준비 완료]를 눌러주세요.`;
      await refreshRoomMembers(code);
      subscribeRoomRealtime(code);
    } catch (err) {
      if (isMissingTableError(err)) {
        subscribeRealtimeBroadcastRoom(code, true);
      } else {
        zooState.groupRoom.errorMsg = `방 생성 오류: ${err && err.message ? err.message : String(err)}`;
      }
    } finally {
      zooState.groupRoom.loading = false;
      renderZooView();
    }
  }

  async function joinSupabaseRoom(rawCode) {
    const code = String(rawCode || "").trim().toUpperCase();
    if (!code || code.length !== 6) {
      zooState.groupRoom.errorMsg = "6자리 방 코드(예: ZOO777)를 정확히 입력해 주세요!";
      renderZooView();
      return;
    }

    const prof = getAuthProfile();
    if (!prof.loggedIn || !window.sbClient) {
      try {
        sessionStorage.setItem("zoo_pending_room", code);
      } catch (e) {}
      zooState.groupRoom.code = code;
      zooState.groupRoom.errorMsg = `방(${code})에 입장하려면 먼저 Google 로그인을 해주세요!`;
      renderZooView();
      return;
    }

    zooState.groupRoom.loading = true;
    zooState.groupRoom.errorMsg = "";
    renderZooView();

    try {
      const { data: roomRow, error: roomErr } = await window.sbClient
        .from("zoo_rooms")
        .select("*")
        .eq("id", code)
        .single();
      if (roomErr || !roomRow) {
        throw new Error("존재하지 않는 방 코드입니다. 다시 확인해 주세요.");
      }

      const { data: existingPlayers, error: listErr } = await window.sbClient
        .from("zoo_players")
        .select("*")
        .eq("room_id", code)
        .order("created_at", { ascending: true });
      if (listErr) throw listErr;

      const players = existingPlayers || [];
      const alreadyIn = players.find((p) => p.user_id === prof.id);

      if (!alreadyIn) {
        if (roomRow.status !== "waiting") {
          throw new Error("이미 게임이 시작된 방입니다.");
        }
        if (players.length >= MAX_GROUP_PLAYERS) {
          throw new Error(`앗! 이 방은 정원(최대 ${MAX_GROUP_PLAYERS}명)이 가득 찼어요.`);
        }

        const { error: joinErr } = await window.sbClient
          .from("zoo_players")
          .insert({
            room_id: code,
            user_id: prof.id,
            nickname: prof.name,
            character_role: "미선택",
            cash: INITIAL_CASH,
            portfolio: emptyHoldings(),
            is_ready: false,
            turn_finished: false,
          });
        if (joinErr) throw joinErr;
      }

      try {
        sessionStorage.removeItem("zoo_pending_room");
      } catch (e) {}

      zooState.groupRoom.code = code;
      zooState.groupRoom.roomData = roomRow;
      zooState.groupRoom.isHost = roomRow.host_id === prof.id;
      zooState.groupRoom.joined = true;
      zooState.groupRoom.statusMsg = `모둠 방(${code})에 입장했습니다! 나만의 투자자 캐릭터를 선택해 주세요.`;
      await refreshRoomMembers(code);
      subscribeRoomRealtime(code);
    } catch (err) {
      if (isMissingTableError(err)) {
        subscribeRealtimeBroadcastRoom(code, false);
      } else {
        zooState.groupRoom.errorMsg = err && err.message ? err.message : String(err);
      }
    } finally {
      zooState.groupRoom.loading = false;
      renderZooView();
    }
  }

  async function selectGroupCharacter(roleLabel, customNick) {
    const prof = getAuthProfile();
    const gr = zooState.groupRoom;
    if (!prof.loggedIn || !window.sbClient || !gr.joined) return;

    const takenByOther = gr.members.find(
      (m) => m.character_role === roleLabel && m.user_id !== prof.id
    );
    if (takenByOther) {
      gr.errorMsg = `이미 ${takenByOther.nickname}님이 '${roleLabel}' 캐릭터를 선택했어요!`;
      renderZooView();
      return;
    }

    gr.errorMsg = "";
    const nick = String(customNick || prof.name).trim() || prof.name;
    if (gr.mode === "realtime") {
      const me = gr.members.find((m) => m.user_id === prof.id);
      if (me) {
        me.character_role = roleLabel;
        me.nickname = nick;
        await syncMyPresence();
        renderZooView();
      }
      return;
    }
    await window.sbClient
      .from("zoo_players")
      .update({ character_role: roleLabel, nickname: nick })
      .eq("room_id", gr.code)
      .eq("user_id", prof.id);
    await refreshRoomMembers(gr.code);
  }

  async function toggleGroupReady(customNick) {
    const prof = getAuthProfile();
    const gr = zooState.groupRoom;
    if (!prof.loggedIn || !window.sbClient || !gr.joined) return;
    const me = gr.members.find((m) => m.user_id === prof.id);
    if (!me) return;

    const hasValidChar = GROUP_CHARACTERS.some((ch) => ch.label === me.character_role);
    if (!me.is_ready && !hasValidChar) {
      gr.errorMsg = "준비 완료를 누르기 전에 5가지 투자자 캐릭터 중 1개를 먼저 선택해 주세요!";
      renderZooView();
      return;
    }

    gr.errorMsg = "";
    const nick = String(customNick || me.nickname || prof.name).trim() || prof.name;
    if (gr.mode === "realtime") {
      me.is_ready = !me.is_ready;
      me.nickname = nick;
      await syncMyPresence();
      renderZooView();
      return;
    }
    await window.sbClient
      .from("zoo_players")
      .update({ is_ready: !me.is_ready, nickname: nick })
      .eq("room_id", gr.code)
      .eq("user_id", prof.id);
    await refreshRoomMembers(gr.code);
  }

  async function startGroupGameByHost() {
    const gr = zooState.groupRoom;
    if (!window.sbClient || !gr.joined || !gr.isHost) return;
    const allReady =
      gr.members.length >= MIN_GROUP_PLAYERS &&
      gr.members.length <= MAX_GROUP_PLAYERS &&
      gr.members.every((m) => m.is_ready && GROUP_CHARACTERS.some((ch) => ch.label === m.character_role));
    if (!allReady) return;
    const hints = pickRoundHints();
    const initPrices = {
      acorn: 1000,
      honey: 1000,
      carrot: 1000,
      ice: 1000,
      _math_units: zooState.selectedMathUnits.slice(),
    };
    if (gr.mode === "realtime") {
      gr.roomData = {
        ...gr.roomData,
        status: "playing",
        current_round: 1,
        stock_prices: initPrices,
        current_news: hints,
      };
      broadcastRealtimeState();
      handleRoomRowSync(gr.roomData);
      return;
    }
    const { data: updated } = await window.sbClient
      .from("zoo_rooms")
      .update({ status: "playing", current_round: 1, stock_prices: initPrices, current_news: hints })
      .eq("id", gr.code)
      .select()
      .single();
    if (updated) {
      handleRoomRowSync(updated);
    }
  }

  async function groupBuyOne(companyId) {
    const prof = getAuthProfile();
    const gr = zooState.groupRoom;
    if (!prof.loggedIn || !window.sbClient || !gr.roomData || gr.roomData.status !== "playing") return;
    const me = gr.members.find((m) => m.user_id === prof.id);
    if (!me || me.turn_finished) return;

    const prices = gr.roomData.stock_prices || {};
    const price = Number(prices[companyId] || 1000);
    const isSquirrel = me.character_role === "🐿️ 다람쥐 수집가";
    const cost = isSquirrel ? Math.max(100, price - 100) : price;
    if (me.cash < cost) return;

    const pf = { acorn: 0, honey: 0, carrot: 0, ice: 0, ...(me.portfolio || {}) };
    const delta = { acorn: 0, honey: 0, carrot: 0, ice: 0, ...(pf._round_delta || {}) };
    const stats = { mathCorrect: 0, buys: { acorn: 0, honey: 0, carrot: 0, ice: 0 }, ...(pf._stats || {}) };
    stats.buys = { acorn: 0, honey: 0, carrot: 0, ice: 0, ...(stats.buys || {}) };
    pf[companyId] = (pf[companyId] || 0) + 1;
    delta[companyId] = (delta[companyId] || 0) + 1;
    stats.buys[companyId] = (stats.buys[companyId] || 0) + 1;
    pf._round_delta = delta;
    pf._stats = stats;

    me.cash -= cost;
    me.portfolio = pf;
    ZooSound.playCoin();
    renderZooView();

    if (gr.mode === "realtime") {
      await syncMyPresence();
      return;
    }
    await window.sbClient
      .from("zoo_players")
      .update({ cash: me.cash, portfolio: pf })
      .eq("room_id", gr.code)
      .eq("user_id", prof.id);
  }

  async function groupSellOne(companyId) {
    const prof = getAuthProfile();
    const gr = zooState.groupRoom;
    if (!prof.loggedIn || !window.sbClient || !gr.roomData || gr.roomData.status !== "playing") return;
    const me = gr.members.find((m) => m.user_id === prof.id);
    if (!me || me.turn_finished) return;

    const pf = { acorn: 0, honey: 0, carrot: 0, ice: 0, ...(me.portfolio || {}) };
    if ((pf[companyId] || 0) <= 0) return;

    const prices = gr.roomData.stock_prices || {};
    const price = Number(prices[companyId] || 1000);
    const delta = { acorn: 0, honey: 0, carrot: 0, ice: 0, ...(pf._round_delta || {}) };
    pf[companyId] -= 1;
    delta[companyId] = (delta[companyId] || 0) - 1;
    pf._round_delta = delta;

    me.cash += price;
    me.portfolio = pf;
    ZooSound.playCoin();
    renderZooView();

    if (gr.mode === "realtime") {
      await syncMyPresence();
      return;
    }
    await window.sbClient
      .from("zoo_players")
      .update({ cash: me.cash, portfolio: pf })
      .eq("room_id", gr.code)
      .eq("user_id", prof.id);
  }

  async function groupFinishMyTurn() {
    const prof = getAuthProfile();
    const gr = zooState.groupRoom;
    if (!prof.loggedIn || !window.sbClient || !gr.roomData || gr.roomData.status !== "playing") return;
    const me = gr.members.find((m) => m.user_id === prof.id);
    if (!me || me.turn_finished) return;

    me.turn_finished = true;
    renderZooView();

    if (gr.mode === "realtime") {
      await syncMyPresence();
      if (gr.isHost && !gr.advancingRound && gr.members.every((m) => Boolean(m.turn_finished))) {
        hostAdvanceGroupRound();
      }
      return;
    }

    await window.sbClient
      .from("zoo_players")
      .update({ turn_finished: true })
      .eq("room_id", gr.code)
      .eq("user_id", prof.id);

    await refreshRoomMembers(gr.code);
    if (
      gr.isHost &&
      !gr.advancingRound &&
      gr.members.length > 0 &&
      gr.members.every((m) => Boolean(m.turn_finished))
    ) {
      hostAdvanceGroupRound();
    }
  }

  async function hostAdvanceGroupRound() {
    const gr = zooState.groupRoom;
    if (!gr.isHost || gr.advancingRound || !gr.roomData || gr.roomData.status !== "playing") return;
    gr.advancingRound = true;
    stopGroupTimer();

    try {
      await refreshRoomMembers(gr.code);
      const room = gr.roomData;
      const curRound = Number(room.current_round || 1);
      const oldPrices = { acorn: 1000, honey: 1000, carrot: 1000, ice: 1000, ...(room.stock_prices || {}) };
      const newsList = Array.isArray(room.current_news) ? room.current_news : [];
      const hintByComp = {};
      newsList.forEach((h) => {
        if (!hintByComp[h.companyId]) hintByComp[h.companyId] = h;
      });

      // 1) 모둠원 전체의 라운드 수요·공급(_round_delta) 합산 및 사자 승부사(3주 이상 매수) 체크
      const groupNetDemand = emptyHoldings();
      const lionSurge = emptyHoldings();
      gr.members.forEach((m) => {
        const delta = (m.portfolio && m.portfolio._round_delta) || {};
        COMPANY_META.forEach((c) => {
          const d = Number(delta[c.id] || 0);
          groupNetDemand[c.id] += d;
          if (m.character_role === "🦁 사자 승부사" && d >= 3) {
            lionSurge[c.id] += 100;
          }
        });
      });

      // 2) 다음 라운드 주가 계산 (뉴스 80% + 모둠 수요·공급 반영 + 200원 하한선)
      const newPrices = { _math_units: (oldPrices && oldPrices._math_units) || zooState.selectedMathUnits.slice() };
      COMPANY_META.forEach((c) => {
        const oldP = Number(oldPrices[c.id] || 1000);
        const demand = groupNetDemand[c.id];
        const hint = hintByComp[c.id];

        let isUp;
        if (hint) {
          const hit = Math.random() < NEWS_ACCURACY;
          isUp = hint.sentiment === "pos" ? hit : !hit;
        } else {
          const shift = Math.max(-0.4, Math.min(0.4, demand * 0.1));
          isUp = Math.random() < Math.max(0.1, Math.min(0.9, 0.5 + shift));
        }

        const baseStep = c.steps[Math.floor(Math.random() * c.steps.length)];
        const demandBonus = Math.min(300, Math.floor(Math.abs(demand) / 2) * 100);
        const rawNew = isUp
          ? oldP + baseStep + (demand > 0 ? demandBonus : 0) + lionSurge[c.id]
          : oldP - baseStep - (demand < 0 ? demandBonus : 0);

        newPrices[c.id] = Math.max(MIN_PRICE, Math.round(rawNew / 100) * 100);
      });

      // 3) 3, 6, 9라운드 대주주 보너스 & 꿀단지 배당금 지급 + turn_finished / _round_delta 초기화
      const isMajorRound = curRound === 3 || curRound === 6 || curRound === 9;
      const majorOwnerByComp = {};
      if (isMajorRound) {
        COMPANY_META.forEach((c) => {
          let maxSh = 0;
          let leaders = [];
          gr.members.forEach((m) => {
            const sh = Number((m.portfolio && m.portfolio[c.id]) || 0);
            if (sh > maxSh) {
              maxSh = sh;
              leaders = [m.user_id];
            } else if (sh === maxSh && sh > 0) {
              leaders.push(m.user_id);
            }
          });
          if (leaders.length === 1 && maxSh > 0) {
            majorOwnerByComp[c.id] = { userId: leaders[0], shares: maxSh };
          }
        });
      }

      const rtUpdates = {};
      for (const m of gr.members) {
        const pf = { acorn: 0, honey: 0, carrot: 0, ice: 0, ...(m.portfolio || {}) };
        let bonusCash = (pf.honey || 0) * 100; // 꿀단지 기본 배당
        if (isMajorRound) {
          COMPANY_META.forEach((c) => {
            const mj = majorOwnerByComp[c.id];
            if (mj && mj.userId === m.user_id) {
              let amt = mj.shares * 200;
              if (m.character_role === "🐢 거북이 현자") {
                amt += Math.max(100, Math.round((amt * 0.1) / 100) * 100);
              }
              bonusCash += amt;
            }
          });
        }
        pf._round_delta = emptyHoldings();
        if (gr.mode === "realtime") {
          rtUpdates[m.user_id] = { cash: m.cash + bonusCash, portfolio: pf };
          m.cash += bonusCash;
          m.portfolio = pf;
          m.turn_finished = false;
        } else {
          await window.sbClient
            .from("zoo_players")
            .update({
              cash: m.cash + bonusCash,
              portfolio: pf,
              turn_finished: false,
            })
            .eq("room_id", gr.code)
            .eq("user_id", m.user_id);
        }
      }

      // 4) zoo_rooms 업데이트 -> 모든 참가자 화면 동시 전환!
      const nextStatus = curRound >= MAX_ROUNDS ? "finished" : "playing";
      const nextRound = curRound >= MAX_ROUNDS ? MAX_ROUNDS : curRound + 1;
      const nextNews = nextStatus === "playing" ? pickRoundHints() : [];

      if (gr.mode === "realtime") {
        await syncMyPresence();
        if (gr.channel) {
          gr.channel.send({
            type: "broadcast",
            event: "round_reset_players",
            payload: { updates: rtUpdates },
          });
        }
        const nextRoom = {
          ...room,
          status: nextStatus,
          current_round: nextRound,
          stock_prices: newPrices,
          current_news: nextNews,
        };
        gr.roomData = nextRoom;
        broadcastRealtimeState();
        handleRoomRowSync(nextRoom);
        return;
      }

      const { data: updatedRoom } = await window.sbClient
        .from("zoo_rooms")
        .update({
          status: nextStatus,
          current_round: nextRound,
          stock_prices: newPrices,
          current_news: nextNews,
        })
        .eq("id", gr.code)
        .select()
        .single();

      if (updatedRoom) {
        await refreshRoomMembers(gr.code);
        handleRoomRowSync(updatedRoom);
      }
    } catch (e) {
      gr.advancingRound = false;
    }
  }

  async function leaveSupabaseRoom() {
    const prof = getAuthProfile();
    const gr = zooState.groupRoom;
    const isWaiting = !gr.roomData || gr.roomData.status === "waiting";
    if (isWaiting && prof.loggedIn && window.sbClient && gr.code) {
      try {
        await window.sbClient
          .from("zoo_players")
          .delete()
          .eq("room_id", gr.code)
          .eq("user_id", prof.id);
      } catch (e) {}
    }
    leaveGroupChannel();
    gr.code = "";
    gr.showFinalModal = false;
    gr.mathMission = null;
    renderZooView();
  }

  function getPriceLevel(price) {
    if (price <= 500) return 1;
    if (price <= 800) return 2;
    if (price <= 1200) return 3;
    if (price <= 1600) return 4;
    return 5;
  }

  function getMajorShareholder(companyId) {
    let maxShares = 0;
    let leaders = [];
    zooState.participants.forEach((p) => {
      const sh = p.holdings[companyId] || 0;
      if (sh > maxShares) {
        maxShares = sh;
        leaders = [p];
      } else if (sh === maxShares && sh > 0) {
        leaders.push(p);
      }
    });
    if (maxShares <= 0) return { owner: null, shares: 0, tied: false };
    if (leaders.length === 1) return { owner: leaders[0], shares: maxShares, tied: false };
    return { owner: null, shares: maxShares, tied: true };
  }

  function getCompanySvg(id, mood) {
    const isUp = mood === "up";
    const isDown = mood === "down";

    const eyesAndMouth = (cx1, cx2, cy, mouthY) => {
      if (isUp) {
        return `
          <path d="M${cx1 - 3} ${cy + 1} Q${cx1} ${cy - 3} ${cx1 + 3} ${cy + 1}" fill="none" stroke="#1e293b" stroke-width="2.2" stroke-linecap="round"/>
          <path d="M${cx2 - 3} ${cy + 1} Q${cx2} ${cy - 3} ${cx2 + 3} ${cy + 1}" fill="none" stroke="#1e293b" stroke-width="2.2" stroke-linecap="round"/>
          <circle cx="${cx1 - 4}" cy="${cy + 5}" r="2.6" fill="#fda4af" opacity="0.85"/>
          <circle cx="${cx2 + 4}" cy="${cy + 5}" r="2.6" fill="#fda4af" opacity="0.85"/>
          <path d="M27 ${mouthY} Q32 ${mouthY + 6} 37 ${mouthY}" fill="none" stroke="#be123c" stroke-width="2.2" stroke-linecap="round"/>
          <text x="48" y="16" font-size="11">✨</text>
        `;
      }
      if (isDown) {
        return `
          <path d="M${cx1 - 3} ${cy - 1} L${cx1 + 2} ${cy + 1}" stroke="#1e293b" stroke-width="2" stroke-linecap="round"/>
          <path d="M${cx2 + 3} ${cy - 1} L${cx2 - 2} ${cy + 1}" stroke="#1e293b" stroke-width="2" stroke-linecap="round"/>
          <circle cx="${cx1}" cy="${cy + 2}" r="1.9" fill="#1e293b"/>
          <circle cx="${cx2}" cy="${cy + 2}" r="1.9" fill="#1e293b"/>
          <path d="M${cx1 - 1} ${cy + 5} Q${cx1 - 3} ${cy + 10} ${cx1 - 1} ${cy + 12} Q${cx1 + 1} ${cy + 10} ${cx1 - 1} ${cy + 5} Z" fill="#38bdf8"/>
          <path d="M${cx2 + 1} ${cy + 5} Q${cx2 - 1} ${cy + 10} ${cx2 + 1} ${cy + 12} Q${cx2 + 3} ${cy + 10} ${cx2 + 1} ${cy + 5} Z" fill="#38bdf8"/>
          <path d="M28 ${mouthY + 4} Q32 ${mouthY - 1} 36 ${mouthY + 4}" fill="none" stroke="#1d4ed8" stroke-width="2" stroke-linecap="round"/>
        `;
      }
      return `
        <circle cx="${cx1}" cy="${cy}" r="2.2" fill="#1e293b"/>
        <circle cx="${cx2}" cy="${cy}" r="2.2" fill="#1e293b"/>
        <path d="M29 ${mouthY + 1} Q32 ${mouthY + 4} 35 ${mouthY + 1}" fill="none" stroke="#475569" stroke-width="1.8" stroke-linecap="round"/>
      `;
    };

    if (id === "acorn") {
      return `
        <svg viewBox="0 0 64 64" width="46" height="46" aria-hidden="true">
          <circle cx="32" cy="34" r="22" fill="#ffedd5"/>
          <path d="M20 24c0-7 5-12 12-12s12 5 12 12H20z" fill="#b45309"/>
          <rect x="29" y="8" width="6" height="6" rx="2" fill="#78350f"/>
          <ellipse cx="32" cy="38" rx="14" ry="14" fill="#d97706"/>
          <ellipse cx="32" cy="43" rx="10" ry="7" fill="#fef3c7"/>
          ${eyesAndMouth(26, 38, 34, 42)}
        </svg>
      `;
    }
    if (id === "honey") {
      return `
        <svg viewBox="0 0 64 64" width="46" height="46" aria-hidden="true">
          <circle cx="19" cy="19" r="7" fill="#92400e"/>
          <circle cx="45" cy="19" r="7" fill="#92400e"/>
          <circle cx="32" cy="35" r="18" fill="#b45309"/>
          <ellipse cx="32" cy="41" rx="9" ry="7" fill="#fef3c7"/>
          <circle cx="32" cy="37" r="2.3" fill="#451a03"/>
          ${eyesAndMouth(25, 39, 31, 41)}
        </svg>
      `;
    }
    if (id === "carrot") {
      return `
        <svg viewBox="0 0 64 64" width="46" height="46" aria-hidden="true">
          <ellipse cx="25" cy="17" rx="5" ry="13" fill="#fbcfe8" stroke="#f472b6" stroke-width="2"/>
          <ellipse cx="39" cy="17" rx="5" ry="13" fill="#fbcfe8" stroke="#f472b6" stroke-width="2"/>
          <circle cx="32" cy="39" r="16" fill="#fff1f2" stroke="#f9a8d4" stroke-width="2"/>
          <ellipse cx="32" cy="39" rx="2.4" ry="1.8" fill="#fb7185"/>
          ${eyesAndMouth(26, 38, 34, 42)}
        </svg>
      `;
    }
    return `
      <svg viewBox="0 0 64 64" width="46" height="46" aria-hidden="true">
        <ellipse cx="32" cy="36" rx="18" ry="20" fill="#0284c7"/>
        <ellipse cx="32" cy="41" rx="12" ry="14" fill="#f8fafc"/>
        <polygon points="32,33 28,38 36,38" fill="#f59e0b"/>
        ${eyesAndMouth(26, 38, 30, 41)}
      </svg>
    `;
  }

  function buildStairTrack(activeLevel) {
    const heights = [18, 26, 34, 42, 50];
    return `
      <div class="zoo-stair-track">
        <div class="zoo-stair-bars">
          ${heights
            .map((h, idx) => {
              const stepNum = idx + 1;
              const isAct = stepNum === activeLevel;
              const isFilled = stepNum < activeLevel;
              return `
                <div class="zoo-stair-step ${isAct ? "active" : isFilled ? "filled" : ""}" style="height:${h}px;">
                  ${isAct ? '<span class="zoo-stair-pin">🚩</span>' : ""}
                </div>
              `;
            })
            .join("")}
        </div>
      </div>
    `;
  }

  function buyOneShare(companyId) {
    if (zooState.finished || zooState.activeEvent || zooState.activeMathMission) return;
    const player = getPlayer();
    const comp = zooState.companies.find((c) => c.id === companyId);
    if (!comp || player.cash < comp.price) return;

    player.cash -= comp.price;
    player.holdings[companyId] += 1;
    player.totalCost[companyId] += comp.price;
    comp.roundNetDemand += 1;

    zooState.playerStats.totalBuys += 1;
    zooState.playerStats.buysByCompany[companyId] += 1;
    ZooSound.playCoin();
    renderZooView();
  }

  function sellOneShare(companyId) {
    if (zooState.finished || zooState.activeEvent || zooState.activeMathMission) return;
    const player = getPlayer();
    const comp = zooState.companies.find((c) => c.id === companyId);
    if (!comp || player.holdings[companyId] <= 0) return;

    const avgCost = player.totalCost[companyId] / player.holdings[companyId];
    player.cash += comp.price;
    player.holdings[companyId] -= 1;
    player.totalCost[companyId] =
      player.holdings[companyId] === 0
        ? 0
        : Math.max(0, Math.round(player.totalCost[companyId] - avgCost));
    comp.roundNetDemand -= 1;

    zooState.playerStats.totalSells += 1;
    ZooSound.playCoin();
    renderZooView();
  }

  function runAiTurns() {
    const fox = zooState.participants.find((p) => p.id === "fox");
    const turtle = zooState.participants.find((p) => p.id === "turtle");

    if (fox) {
      zooState.companies.forEach((c) => {
        if (c.diff < 0 && fox.holdings[c.id] > 0) {
          fox.cash += c.price;
          fox.holdings[c.id] -= 1;
          c.roundNetDemand -= 1;
        }
      });
      const rising = zooState.companies
        .filter((c) => c.diff > 0)
        .sort((a, b) => b.diff - a.diff);
      const targets = rising.length
        ? rising
        : zooState.companies.filter((c) => c.id === "acorn" || c.id === "carrot");

      let bought = 0;
      for (const c of targets) {
        while (bought < 2 && fox.cash >= c.price) {
          fox.cash -= c.price;
          fox.holdings[c.id] += 1;
          c.roundNetDemand += 1;
          bought += 1;
        }
      }
    }

    if (turtle) {
      zooState.companies.forEach((c) => {
        if (c.price >= 1600 && turtle.holdings[c.id] >= 2) {
          turtle.cash += c.price;
          turtle.holdings[c.id] -= 1;
          c.roundNetDemand -= 1;
        }
      });
      const cheapList = zooState.companies.slice().sort((a, b) => a.price - b.price);

      let bought = 0;
      for (const c of cheapList) {
        if (c.price <= 1100 || bought === 0) {
          while (bought < 2 && turtle.cash >= c.price) {
            turtle.cash -= c.price;
            turtle.holdings[c.id] += 1;
            c.roundNetDemand += 1;
            bought += 1;
          }
        }
      }
    }
  }

  function endTurn() {
    if (zooState.finished || zooState.activeEvent || zooState.activeMathMission) return;

    runAiTurns();

    const isMajorBonusRound = zooState.round === 3 || zooState.round === 6 || zooState.round === 9;
    const majorBonusLogs = [];
    if (isMajorBonusRound) {
      zooState.companies.forEach((c) => {
        const { owner, shares } = getMajorShareholder(c.id);
        if (owner && shares > 0) {
          const bonus = shares * 200;
          owner.cash += bonus;
          if (owner.id === "player") zooState.playerStats.majorWinsCount += 1;
          majorBonusLogs.push(`${c.emoji}${c.name}→${owner.emoji}${owner.shortName}(+${formatWon(bonus)})`);
        }
      });
      zooState.majorBonusReport = majorBonusLogs.length
        ? `👑 <strong>[${zooState.round}R 대주주 특별 배당!]</strong> ${majorBonusLogs.join(" · ")}`
        : `👑 <strong>[${zooState.round}R 대주주 특별 배당]</strong> 단독 대주주가 없어 특별 배당이 보류되었어요.`;
    } else {
      zooState.majorBonusReport = "";
    }

    const hintByCompany = {};
    zooState.roundHints.forEach((h) => {
      if (!hintByCompany[h.companyId]) {
        hintByCompany[h.companyId] = h;
      }
    });

    const newsOutcomes = [];
    let playerHoneyDividend = 0;

    zooState.companies.forEach((c) => {
      const oldPrice = c.price;
      const hint = hintByCompany[c.id];
      let isUp;

      if (hint) {
        const hit = Math.random() < NEWS_ACCURACY;
        isUp = hint.sentiment === "pos" ? hit : !hit;
        newsOutcomes.push({
          name: `${c.emoji} ${c.name}`,
          hit,
        });
      } else {
        const demandShift = Math.max(-0.35, Math.min(0.35, c.roundNetDemand * 0.12));
        const upProb = Math.max(0.12, Math.min(0.88, 0.5 + demandShift));
        isUp = Math.random() < upProb;
      }

      const step = c.steps[Math.floor(Math.random() * c.steps.length)];
      const rawNew = isUp ? oldPrice + step : oldPrice - step;
      const newPrice = Math.max(MIN_PRICE, Math.round(rawNew / 100) * 100);

      c.prevPrice = oldPrice;
      c.price = newPrice;
      c.diff = newPrice - oldPrice;
      c.mood = c.diff > 0 ? "up" : c.diff < 0 ? "down" : "flat";

      if (c.id === "honey") {
        zooState.participants.forEach((p) => {
          const sh = p.holdings.honey || 0;
          if (sh > 0) {
            const div = sh * 100;
            p.cash += div;
            if (p.id === "player") playerHoneyDividend += div;
          }
        });
      }

      c.roundNetDemand = 0;
    });

    const netMarketDiff = zooState.companies.reduce((acc, c) => acc + c.diff, 0);
    if (netMarketDiff > 0) {
      ZooSound.playUp();
    } else if (netMarketDiff < 0) {
      ZooSound.playDown();
    }

    const hitSummary = newsOutcomes
      .map((o) => `${o.name}(${o.hit ? "적중 ✅" : "예측 빗나감 ⚡"})`)
      .join(", ");
    const divNote =
      playerHoneyDividend > 0 ? ` · 🍯 내 꿀단지 배당 +${formatWon(playerHoneyDividend)}` : "";
    zooState.lastTurnReport = `지난 ${zooState.round}라운드 결과: ${hitSummary}${divNote}`;

    if (zooState.round >= MAX_ROUNDS) {
      zooState.finished = true;
      zooState.showFinalModal = true;
      zooState.roundHints = [];
      zooState.activeMathMission = null;
      zooState.hintText =
        "🏆 <strong>10라운드 탐험 완료!</strong> 시상식과 투자 성향 성적표를 확인하고, <strong>[다시 하기]</strong>로 새 게임에 도전해 보세요!";
    } else {
      zooState.round += 1;
      zooState.roundHints = pickRoundHints();

      if (zooState.round === 2 || zooState.round === 4 || zooState.round === 6 || zooState.round === 8) {
        triggerEvenRoundEvent(zooState.round);
      } else if (shouldTriggerMathRound(zooState.round)) {
        zooState.activeMathMission = generateMathMission(zooState.round, zooState.selectedMathUnits);
        zooState.playerStats.mathAskedCount += 1;
      }

      if (zooState.round === 3 || zooState.round === 6 || zooState.round === 9) {
        zooState.hintText = `💡 <strong>이번 ${zooState.round}라운드는 대주주 배당 라운드!</strong> 턴을 마치면 각 기업의 단독 <strong>👑 대주주</strong>에게 주당 200원 보너스가 지급됩니다!`;
      } else {
        const hasMiss = newsOutcomes.some((o) => !o.hit);
        zooState.hintText = hasMiss
          ? "💡 <strong>리스크 학습!</strong> 방금처럼 20% 확률로 뉴스가 빗나갈 수도 있어요. 분산 투자로 리스크를 줄여 보세요!"
          : "💡 <strong>부엉이 선생님의 힌트:</strong> 신문사 속보(적중률 80%)를 참고해 여우·거북이보다 먼저 대주주 자리를 선점해 보세요!";
      }
    }

    renderZooView();
  }

  function renderLobbyScreen(root) {
    const prof = getAuthProfile();
    const userBannerHtml = prof.loggedIn
      ? `
        <div class="zoo-lobby-profile is-logged-in">
          <div class="zoo-lobby-user-left">
            ${
              prof.avatar
                ? `<img src="${prof.avatar}" alt="${prof.name}" class="zoo-lobby-avatar-img">`
                : `<span class="zoo-lobby-avatar-fb">${prof.name.charAt(0)}</span>`
            }
            <div>
              <div class="zoo-lobby-welcome">✨ 반가워요, <strong>${prof.name}</strong>님! 오늘도 숲속 주식 탐험을 떠나볼까요?</div>
              <div class="zoo-lobby-user-sub">구글 계정 연동 완료 · 모둠활동과 개인 기록에 닉네임이 사용돼요.</div>
            </div>
          </div>
          <div class="zoo-lobby-right-tools">${renderSoundToggleBtnHtml()}<span class="zoo-lobby-auth-badge">🟢 Google 로그인됨</span></div>
        </div>
      `
      : `
        <div class="zoo-lobby-profile is-guest">
          <div class="zoo-lobby-user-left">
            <span class="zoo-lobby-avatar-fb">🐾</span>
            <div>
              <div class="zoo-lobby-welcome">안녕, 꼬마 투자자님! 숲속 친구들이 기다리고 있어요.</div>
              <div class="zoo-lobby-user-sub">구글 로그인을 하면 내 이름과 프로필로 모둠활동에 참여할 수 있어요!</div>
            </div>
          </div>
          <div class="zoo-lobby-right-tools">
            ${renderSoundToggleBtnHtml()}
            <button type="button" class="zoo-lobby-google-btn" id="zooLobbyGoogleLoginBtn">
              🔑 Google 로그인하기
            </button>
          </div>
        </div>
      `;

    const mathSetupModalHtml = zooState.showMathSetupModal
      ? `
        <div class="zoo-event-backdrop" id="zooMathSetupBackdrop" role="dialog" aria-modal="true" aria-labelledby="zooMathSetupTitle">
          <div class="zoo-math-modal zoo-setup-modal">
            <div class="zoo-math-top-pill">📚 2022 개정 교육과정 단원 선택</div>
            <h3 class="zoo-math-question" id="zooMathSetupTitle" style="text-align:center;">
              탐험 중(3·6·9라운드)에 풀고 싶은<br>수학 학년·단원을 골라 보세요!
            </h3>

            <div class="zoo-unit-pick-list">
              ${MATH_UNIT_OPTIONS.map((u) => {
                const checked = zooState.selectedMathUnits.includes(u.id);
                return `
                  <button type="button" class="zoo-unit-pick-btn ${checked ? "is-selected" : ""}" data-zoo-unit="${u.id}">
                    <span class="zoo-unit-icon">${u.icon}</span>
                    <div class="zoo-unit-meta">
                      <strong>${u.label}</strong>
                      <span>${u.title}</span>
                    </div>
                    <span class="zoo-unit-check">${checked ? "✅ 선택됨" : "선택"}</span>
                  </button>
                `;
              }).join("")}
            </div>

            <div class="zoo-final-actions" style="margin-top:4px;">
              <button type="button" class="zoo-final-close-btn" id="zooMathSetupCancelBtn">⬅️ 뒤로</button>
              <button type="button" class="zoo-final-restart-btn" id="zooMathSetupStartBtn">🚀 선택한 단원으로 시작!</button>
            </div>
          </div>
        </div>
      `
      : "";

    root.innerHTML = `
      <div class="zoo-world zoo-lobby-world">
        ${userBannerHtml}

        <section class="zoo-lobby-hero">
          <div class="zoo-lobby-pill">🌳 2022 개정 초등 5·6학년 수학 &amp; 경제 융합 보드게임</div>
          <div class="zoo-lobby-illus" aria-hidden="true">
            <svg viewBox="0 0 420 150" width="100%" style="max-width:420px; height:auto;">
              <rect x="8" y="10" width="404" height="130" rx="26" fill="#ecfdf5" stroke="#86efac" stroke-width="3"/>
              <circle cx="72" cy="42" r="18" fill="#fef08a"/>
              <path d="M12 122 Q110 88 210 112 T408 118 L408 138 L12 138 Z" fill="#bbf7d0"/>
              <text x="58" y="104" font-size="38">🐿️</text>
              <text x="145" y="96" font-size="40">🐻</text>
              <text x="235" y="102" font-size="38">🐰</text>
              <text x="318" y="98" font-size="38">🐧</text>
              <text x="192" y="48" font-size="24">🚩📈</text>
            </svg>
          </div>
          <h1 class="zoo-lobby-title">🐾 주린이 동물원: 숲속 주식 대탐험</h1>
          <p class="zoo-lobby-desc">
            10,000원으로 4개의 귀여운 동물 기업에 투자하고,<br>
            매 라운드 <strong>수학 미션</strong>과 <strong>신문사 힌트</strong>를 풀어 숲속 투자왕이 되어 보세요!
          </p>
        </section>

        <section class="zoo-lobby-choices">
          <button type="button" class="zoo-mode-card solo" id="zooBtnGoSolo">
            <div class="zoo-mode-emoji">🎮</div>
            <div class="zoo-mode-body">
              <span class="zoo-mode-tag">1인용 싱글 플레이</span>
              <h3>혼자하기</h3>
              <p>🦊 여우 투자왕, 🐢 거북이 현자 AI 봇과 함께 10라운드 대결을 바로 시작해요!</p>
            </div>
            <span class="zoo-mode-cta">바로 시작하기 →</span>
          </button>

          <button type="button" class="zoo-mode-card group" id="zooBtnGoGroup">
            <div class="zoo-mode-emoji">👨‍👩‍👧‍👦</div>
            <div class="zoo-mode-body">
              <span class="zoo-mode-tag">Supabase 실시간 연동</span>
              <h3>모둠활동</h3>
              <p>우리 반 친구들과 같은 방 코드로 모여 실시간으로 함께 즐기는 모둠 대기실로 이동해요!</p>
            </div>
            <span class="zoo-mode-cta">모둠 대기실 입장 →</span>
          </button>
        </section>
        ${mathSetupModalHtml}
      </div>
    `;

    const loginBtn = document.getElementById("zooLobbyGoogleLoginBtn");
    if (loginBtn) {
      loginBtn.addEventListener("click", () => {
        if (window.sbAuth && typeof window.sbAuth.signInWithGoogle === "function") {
          window.sbAuth.signInWithGoogle();
        }
      });
    }

    const soloBtn = document.getElementById("zooBtnGoSolo");
    if (soloBtn) {
      soloBtn.addEventListener("click", () => {
        zooState.showMathSetupModal = true;
        renderZooView();
      });
    }

    root.querySelectorAll("[data-zoo-unit]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const uid = btn.getAttribute("data-zoo-unit");
        const cur = zooState.selectedMathUnits.slice();
        if (cur.includes(uid)) {
          if (cur.length > 1) {
            zooState.selectedMathUnits = cur.filter((x) => x !== uid);
          }
        } else {
          cur.push(uid);
          zooState.selectedMathUnits = cur;
        }
        renderZooView();
      });
    });

    const cancelSetupBtn = document.getElementById("zooMathSetupCancelBtn");
    if (cancelSetupBtn) {
      cancelSetupBtn.addEventListener("click", () => {
        zooState.showMathSetupModal = false;
        renderZooView();
      });
    }

    const startSetupBtn = document.getElementById("zooMathSetupStartBtn");
    if (startSetupBtn) {
      startSetupBtn.addEventListener("click", () => {
        zooState.showMathSetupModal = false;
        zooState.screen = "solo";
        resetZooGame();
      });
    }

    const groupBtn = document.getElementById("zooBtnGoGroup");
    if (groupBtn) {
      groupBtn.addEventListener("click", () => {
        zooState.screen = "group_lobby";
        renderZooView();
      });
    }
  }

  function renderGroupLobbyScreen(root) {
    const prof = getAuthProfile();
    const gr = zooState.groupRoom;
    const count = gr.members.length;
    const readyCount = gr.members.filter(
      (m) => m.is_ready && GROUP_CHARACTERS.some((ch) => ch.label === m.character_role)
    ).length;
    const allReady = count >= MIN_GROUP_PLAYERS && count <= MAX_GROUP_PLAYERS && readyCount === count;
    const canStart = gr.isHost && allReady;

    const inviteUrl = gr.joined ? getInviteUrl(gr.code) : "";
    const qrUrl = inviteUrl
      ? `https://api.qrserver.com/v1/create-qr-code/?size=200x200&margin=8&data=${encodeURIComponent(inviteUrl)}`
      : "";

    const meRow = gr.members.find((m) => prof.id && m.user_id === prof.id);
    const myNick = (meRow && meRow.nickname) || prof.name;

    const charPickerHtml = GROUP_CHARACTERS.map((ch) => {
      const owner = gr.members.find((m) => m.character_role === ch.label);
      const isMine = owner && prof.id && owner.user_id === prof.id;
      const isTakenByOther = Boolean(owner && !isMine);
      return `
        <button type="button"
          class="zoo-char-pick-card ${isMine ? "is-mine" : ""} ${isTakenByOther ? "is-taken" : ""}"
          data-zoo-pick-char="${ch.label}"
          ${isTakenByOther ? "disabled" : ""}>
          <div class="zoo-char-pick-top">
            <span class="zoo-char-pick-emoji">${ch.emoji}</span>
            <strong class="zoo-char-pick-name">${ch.name}</strong>
            <span class="zoo-char-pick-status">
              ${isMine ? "✅ 내 캐릭터" : isTakenByOther ? `🔒 ${owner.nickname} 선택됨` : "선택 가능"}
            </span>
          </div>
          <p class="zoo-char-pick-ability">✨ ${ch.ability}</p>
        </button>
      `;
    }).join("");

    const membersHtml = count
      ? gr.members
          .map(
            (m) => `
            <div class="zoo-group-member">
              <span>${m.character_role && m.character_role !== "미선택" ? m.character_role : "❔ 캐릭터 미선택"}</span>
              <strong>${m.nickname}${gr.roomData && m.user_id === gr.roomData.host_id ? " (방장)" : ""}</strong>
              <span class="zoo-member-ready ${m.is_ready ? "ready" : "wait"}">
                ${m.is_ready ? "✅ 준비 완료" : "⏳ 대기 중"}
              </span>
            </div>
          `
          )
          .join("")
      : `<div class="zoo-news-bubble">아직 입장한 방이 없어요. 왼쪽에서 6자리 방을 만들거나 오른쪽에서 방 코드를 입력해 입장해 보세요!</div>`;

    const waitingRoomHtml = gr.joined
      ? `
        <section class="zoo-qr-waiting-grid">
          <div class="zoo-qr-card">
            <span class="zoo-news-badge">방 코드: ${gr.code}</span>
            <h3>📱 QR코드로 바로 입장하기</h3>
            <div class="zoo-qr-frame">
              <img src="${qrUrl}" alt="모둠 방 ${gr.code} QR코드" class="zoo-qr-img" />
            </div>
            <div class="zoo-invite-box">
              <input type="text" readonly class="zoo-invite-url-input" value="${inviteUrl}" aria-label="초대 링크" />
              <button type="button" class="zoo-copy-link-btn" id="zooBtnCopyInvite">
                ${gr.copied ? "✅ 복사 완료!" : "🔗 초대 링크 복사하기"}
              </button>
            </div>
          </div>

          <div class="zoo-panel-card">
            <div class="zoo-news-panel-head">
              <h3 class="zoo-panel-title">🐾 대기실 참가자 목록</h3>
              <span class="zoo-capacity-pill ${allReady ? "ok" : ""}">
                👥 ${count}/${MAX_GROUP_PLAYERS}명 · 준비 ${readyCount}/${count}명 (최소 ${MIN_GROUP_PLAYERS}명)
              </span>
            </div>

            <div class="zoo-nick-edit-row">
              <label for="zooGroupNicknameInput">내 별명:</label>
              <input type="text" id="zooGroupNicknameInput" class="zoo-nick-input" value="${myNick}" maxlength="16" placeholder="별명 입력" />
            </div>

            <div class="zoo-holdings-list">${membersHtml}</div>

            <div class="zoo-group-action-bar">
              <button type="button" class="zoo-ready-toggle-btn ${meRow && meRow.is_ready ? "is-ready" : ""}" id="zooBtnToggleReady">
                ${meRow && meRow.is_ready ? "⏸️ 준비 취소" : "✋ 준비 완료"}
              </button>
              ${
                gr.isHost
                  ? `<button type="button" class="zoo-end-turn-btn" id="zooBtnStartGroupGame" ${canStart ? "" : "disabled"}>
                      ${
                        canStart
                          ? "🚀 모둠 게임 시작!"
                          : `⏳ 4명 이상 전원 준비 필요 (${readyCount}/${Math.max(MIN_GROUP_PLAYERS, count)})`
                      }
                    </button>`
                  : `<span class="zoo-wait-host-pill">👑 방장이 게임을 시작할 때까지 기다려 주세요!</span>`
              }
              <button type="button" class="zoo-mini-reset-btn" id="zooBtnLeaveRoom">🚪 방 나가기</button>
            </div>
          </div>
        </section>

        ${
          gr.isHost
            ? `
            <section class="zoo-panel-card">
              <div class="zoo-news-panel-head">
                <h3 class="zoo-panel-title">📚 모둠 수학 미션 단원 설정 (방장 전용 · 3·6·9R 출제)</h3>
                <span class="zoo-section-hint">원하는 학년·단원만 골라 출제할 수 있어요!</span>
              </div>
              <div class="zoo-unit-pick-grid">
                ${MATH_UNIT_OPTIONS.map((u) => {
                  const checked = zooState.selectedMathUnits.includes(u.id);
                  return `
                    <button type="button" class="zoo-unit-pick-btn ${checked ? "is-selected" : ""}" data-grp-unit="${u.id}">
                      <span class="zoo-unit-icon">${u.icon}</span>
                      <div class="zoo-unit-meta">
                        <strong>${u.label}</strong>
                        <span>${u.title}</span>
                      </div>
                      <span class="zoo-unit-check">${checked ? "✅" : "선택"}</span>
                    </button>
                  `;
                }).join("")}
              </div>
            </section>
          `
            : ""
        }

        <section class="zoo-panel-card">
          <div class="zoo-news-panel-head">
            <h3 class="zoo-panel-title">🎭 나만의 투자자 캐릭터 선택 (중복 선택 불가)</h3>
            <span class="zoo-section-hint">다른 친구가 고른 캐릭터는 실시간으로 비활성화돼요!</span>
          </div>
          <div class="zoo-char-pick-grid">
            ${charPickerHtml}
          </div>
        </section>
      `
      : `
        <section class="zoo-lobby-choices">
          <div class="zoo-group-box">
            <h3>🏠 새 모둠 방 만들기</h3>
            <p>방장이 6자리 방 코드(예: ZOO777)와 초대 QR코드를 생성합니다. (4~5명 권장, 최대 5명)</p>
            <button type="button" class="zoo-end-turn-btn" id="zooBtnCreateRoom" ${gr.loading ? "disabled" : ""}>
              ${gr.loading ? "⏳ 방 만드는 중..." : "✨ 6자리 방 만들기"}
            </button>
          </div>

          <div class="zoo-group-box">
            <h3>🔑 방 코드로 입장하기</h3>
            <p>친구가 알려 준 6자리 방 코드를 입력해 모둠 대기실에 들어가요.</p>
            <div class="zoo-room-join-row">
              <input type="text" id="zooRoomCodeInput" class="zoo-room-input" placeholder="예: ZOO777" value="${gr.code}" maxlength="6" />
              <button type="button" class="zoo-restart-btn" id="zooBtnJoinRoom" ${gr.loading ? "disabled" : ""}>입장하기</button>
            </div>
          </div>
        </section>
      `;

    root.innerHTML = `
      <div class="zoo-world zoo-lobby-world">
        <div class="zoo-group-topbar">
          <button type="button" class="zoo-back-lobby-btn" id="zooBtnBackToMainLobby">⬅️ 메인 로비로</button>
          <div class="zoo-lobby-right-tools">
            ${renderSoundToggleBtnHtml()}
            ${
              prof.loggedIn
                ? `<span class="zoo-lobby-auth-badge">🟢 ${prof.name}님 연결됨</span>`
                : `<button type="button" class="zoo-lobby-google-btn" id="zooGroupGoogleLoginBtn">🔑 Google 로그인하기</button>`
            }
          </div>
        </div>

        <section class="zoo-lobby-hero" style="padding:18px 16px;">
          <h2 class="zoo-lobby-title" style="font-size:1.5rem;">👨‍👩‍👧‍👦 숲속 모둠 대기실 (4~5명)</h2>
          <p class="zoo-lobby-desc">5가지 투자자 캐릭터 중 하나를 고르고 [준비 완료]를 눌러 주세요!</p>
        </section>

        ${gr.errorMsg ? `<div class="zoo-group-error">${gr.errorMsg}</div>` : ""}
        ${gr.statusMsg ? `<div class="zoo-major-bonus-banner">${gr.statusMsg}</div>` : ""}

        ${waitingRoomHtml}
      </div>
    `;

    const backBtn = document.getElementById("zooBtnBackToMainLobby");
    if (backBtn) {
      backBtn.addEventListener("click", () => {
        leaveSupabaseRoom();
        zooState.screen = "lobby";
        renderZooView();
      });
    }

    const gLoginBtn = document.getElementById("zooGroupGoogleLoginBtn");
    if (gLoginBtn) {
      gLoginBtn.addEventListener("click", () => {
        if (window.sbAuth && typeof window.sbAuth.signInWithGoogle === "function") {
          window.sbAuth.signInWithGoogle();
        }
      });
    }

    const createBtn = document.getElementById("zooBtnCreateRoom");
    if (createBtn) createBtn.addEventListener("click", createSupabaseRoom);

    const joinBtn = document.getElementById("zooBtnJoinRoom");
    if (joinBtn) {
      joinBtn.addEventListener("click", () => {
        const inp = document.getElementById("zooRoomCodeInput");
        joinSupabaseRoom(inp ? inp.value : "");
      });
    }

    const copyBtn = document.getElementById("zooBtnCopyInvite");
    if (copyBtn && inviteUrl) {
      copyBtn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(inviteUrl);
        } catch (e) {}
        zooState.groupRoom.copied = true;
        renderZooView();
      });
    }

    root.querySelectorAll("[data-zoo-pick-char]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nickInp = document.getElementById("zooGroupNicknameInput");
        selectGroupCharacter(btn.getAttribute("data-zoo-pick-char"), nickInp ? nickInp.value : "");
      });
    });

    const readyBtn = document.getElementById("zooBtnToggleReady");
    if (readyBtn) {
      readyBtn.addEventListener("click", () => {
        const nickInp = document.getElementById("zooGroupNicknameInput");
        toggleGroupReady(nickInp ? nickInp.value : "");
      });
    }

    root.querySelectorAll("[data-grp-unit]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const uid = btn.getAttribute("data-grp-unit");
        const cur = zooState.selectedMathUnits.slice();
        if (cur.includes(uid)) {
          if (cur.length > 1) zooState.selectedMathUnits = cur.filter((x) => x !== uid);
        } else {
          cur.push(uid);
          zooState.selectedMathUnits = cur;
        }
        renderZooView();
      });
    });

    const startGroupBtn = document.getElementById("zooBtnStartGroupGame");
    if (startGroupBtn) startGroupBtn.addEventListener("click", startGroupGameByHost);

    const leaveBtn = document.getElementById("zooBtnLeaveRoom");
    if (leaveBtn) leaveBtn.addEventListener("click", leaveSupabaseRoom);
  }

  function renderZooBoardUI(root) {
    const player = getPlayer();
    const playerTotal = getTotalAssets(player);
    const profit = playerTotal - INITIAL_CASH;
    const profitSign = profit > 0 ? "+" : "";

    const ranked = zooState.participants
      .map((p) => {
        const stockVal = zooState.companies.reduce(
          (sum, c) => sum + (p.holdings[c.id] || 0) * c.price,
          0
        );
        return {
          ...p,
          stockVal,
          totalAssets: p.cash + stockVal,
        };
      })
      .sort((a, b) => b.totalAssets - a.totalAssets);

    const rankMedals = ["🥇", "🥈", "🥉"];
    const leaderboardHtml = ranked
      .map((p, idx) => {
        const diff = p.totalAssets - INITIAL_CASH;
        const diffStr = `${diff > 0 ? "+" : ""}${formatWon(diff)}`;
        return `
          <div class="zoo-rank-row ${p.id === "player" ? "is-player" : ""}">
            <span class="zoo-rank-medal">${rankMedals[idx] || `${idx + 1}위`}</span>
            <div class="zoo-rank-who">
              <strong>${p.emoji} ${p.name}</strong>
              <span>${p.style} · 현금 ${formatWon(p.cash)}</span>
            </div>
            <div class="zoo-rank-assets">
              <strong>${formatWon(p.totalAssets)}</strong>
              <span class="${diff > 0 ? "up" : diff < 0 ? "down" : ""}">${diffStr}</span>
            </div>
          </div>
        `;
      })
      .join("");

    const roundsHtml = Array.from({ length: MAX_ROUNDS }, (_, idx) => {
      const r = idx + 1;
      const cls = r === zooState.round ? "current" : r < zooState.round ? "done" : "";
      const isBonus = r === 3 || r === 6 || r === 9;
      const isDice = r === 2 || r === 4 || r === 6 || r === 8;
      return `<div class="zoo-round-step ${cls} ${isBonus ? "bonus-round" : ""}">${r}R${isDice ? "🎲" : ""}${isBonus ? "👑" : ""}</div>`;
    }).join("");

    const cardsHtml = zooState.companies
      .map((c) => {
        const canBuy = !zooState.finished && player.cash >= c.price;
        const canSell = !zooState.finished && player.holdings[c.id] > 0;
        const diffClass = c.diff > 0 ? "up" : c.diff < 0 ? "down" : "flat";
        const diffText =
          c.diff > 0
            ? `▲ +${formatWon(c.diff)}`
            : c.diff < 0
              ? `▼ -${formatWon(Math.abs(c.diff))}`
              : "― 0원";
        const level = getPriceLevel(c.price);
        const major = getMajorShareholder(c.id);
        const majorBadgeHtml = major.owner
          ? `<span class="zoo-major-badge ${major.owner.id === "player" ? "is-me" : ""}">👑 대주주: ${major.owner.emoji} ${major.owner.shortName} (${major.shares}주)</span>`
          : major.tied
            ? `<span class="zoo-major-badge is-tied">🤝 공동 1위 (${major.shares}주)</span>`
            : `<span class="zoo-major-badge is-none">👑 대주주 공석</span>`;

        return `
          <article class="zoo-stock-card ${c.theme} mood-${c.mood}">
            <div>
              <div class="zoo-card-head">
                <div class="zoo-avatar-svg mood-${c.mood}">${getCompanySvg(c.id, c.mood)}</div>
                <div style="min-width:0; flex:1;">
                  <div class="zoo-corp-title-row">
                    <h4 class="zoo-corp-name">${c.emoji} ${c.name}</h4>
                  </div>
                  <span class="zoo-corp-tag">${c.sector} · ${c.trait}</span>
                </div>
              </div>
              <div class="zoo-major-row">${majorBadgeHtml}</div>
              <p class="zoo-corp-desc">${c.desc}</p>
            </div>

            ${buildStairTrack(level)}

            <div>
              <div class="zoo-price-row" style="margin-bottom:10px;">
                <span class="zoo-price-val">${formatWon(c.price)}</span>
                <span class="zoo-price-diff ${diffClass}">${diffText}</span>
              </div>
              <div class="zoo-card-actions">
                <button type="button" class="zoo-btn-buy" data-zoo-buy="${c.id}" ${canBuy ? "" : "disabled"}>
                  🛒 1주 사기
                </button>
                <button type="button" class="zoo-btn-sell" data-zoo-sell="${c.id}" ${canSell ? "" : "disabled"}>
                  💸 1주 팔기
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    const holdingsHtml = zooState.companies
      .map((c) => {
        const mySh = player.holdings[c.id] || 0;
        const avgText =
          mySh > 0
            ? `평균 ${formatWon(Math.round(player.totalCost[c.id] / mySh / 100) * 100)}`
            : "보유 없음";
        const aiText = `🦊${zooState.participants[1].holdings[c.id]} · 🐢${zooState.participants[2].holdings[c.id]}`;
        return `
          <div class="zoo-holding-row">
            <span>${c.emoji} ${c.name}</span>
            <span style="text-align:center; color:#0284c7;">나 ${mySh}주 <small style="color:#64748b; font-weight:600;">(${aiText})</small></span>
            <span style="text-align:right; color:#0f172a;">${avgText}</span>
          </div>
        `;
      })
      .join("");

    const newsListHtml = zooState.roundHints.length
      ? zooState.roundHints
          .map(
            (h, idx) => `
            <div class="zoo-news-item ${h.isSecret ? "is-secret" : ""}">
              <div class="zoo-news-item-head">
                <span class="zoo-news-badge ${h.isSecret ? "secret" : ""}">${h.isSecret ? "🕵️ 비밀 힌트" : `속보 ${idx + 1}`}</span>
                <span class="zoo-news-corp">${h.emoji} ${h.name}</span>
              </div>
              <p class="zoo-news-text">${h.text}</p>
            </div>
          `
          )
          .join("")
      : `<div class="zoo-news-bubble">모든 라운드의 뉴스가 발행 완료되었어요!</div>`;

    const winner = ranked[0];
    const finishBannerHtml = zooState.finished
      ? `
        <div class="zoo-finish-banner">
          <div>
            <strong>🎉 10라운드 탐험 완료! — 최종 1위: ${winner.emoji} ${winner.name} (${formatWon(winner.totalAssets)})</strong>
            <span>나의 최종 자산: <strong>${formatWon(playerTotal)}</strong> (초기 자본 대비 ${profitSign}${formatWon(profit)})</span>
          </div>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button type="button" class="zoo-show-result-btn" id="zooShowFinalBtn">🏆 시상식 다시 보기</button>
            <button type="button" class="zoo-restart-btn" id="zooRestartBtn">🔄 다시 하기</button>
          </div>
        </div>
      `
      : "";

    const ev = zooState.activeEvent;
    const eventModalHtml = ev
      ? `
        <div class="zoo-event-backdrop" id="zooEventBackdrop" role="dialog" aria-modal="true" aria-labelledby="zooEventTitle">
          <div class="zoo-event-card tone-${ev.tone}">
            ${
              ev.tone === "party"
                ? `<div class="zoo-confetti-burst" aria-hidden="true"><span>🎉</span><span>✨</span><span>🌟</span><span>🎊</span><span>🎈</span></div>`
                : `<div class="zoo-alert-pulse" aria-hidden="true"><span>⚠️</span><span>🚨</span><span>⚠️</span></div>`
            }
            <div class="zoo-event-pill">🎲 ${ev.round}라운드 행운의 숲속 돌발 이벤트</div>
            <div class="zoo-event-icon">${ev.icon}</div>
            <h3 class="zoo-event-title" id="zooEventTitle">${ev.title}</h3>
            <p class="zoo-event-desc">${ev.desc}</p>
            <div class="zoo-event-result">${ev.resultText}</div>
            <button type="button" class="zoo-event-confirm-btn" id="zooEventConfirmBtn">
              ${shouldTriggerMathRound(ev.round) ? `👍 확인하고 ${ev.round}라운드 수학 미션으로!` : `👍 확인하고 ${ev.round}라운드 시작!`}
            </button>
          </div>
        </div>
      `
      : "";

    const mm = zooState.activeMathMission;
    const mathModalHtml =
      !ev && mm
        ? `
        <div class="zoo-event-backdrop zoo-math-backdrop" id="zooMathBackdrop" role="dialog" aria-modal="true" aria-labelledby="zooMathTitle">
          <div class="zoo-math-modal">
            <div class="zoo-math-top-pill">📐 ${mm.round}라운드 · 오늘의 숲속 수학 미션</div>
            <div class="zoo-math-standard">${mm.standard}</div>
            <h3 class="zoo-math-question" id="zooMathTitle">${mm.question}</h3>

            <div class="zoo-math-choices">
              ${mm.choices
                .map((ch, idx) => {
                  let cls = "";
                  if (mm.selectedIdx !== null) {
                    if (ch.isCorrect) cls = "is-correct";
                    else if (idx === mm.selectedIdx) cls = "is-wrong";
                  }
                  return `
                    <button type="button" class="zoo-math-choice-btn ${cls}" data-math-choice="${idx}" ${
                      mm.selectedIdx !== null ? "disabled" : ""
                    }>
                      <span class="zoo-choice-num">${idx + 1}</span>
                      <span>${ch.label}</span>
                    </button>
                  `;
                })
                .join("")}
            </div>

            ${
              mm.selectedIdx !== null
                ? `
                  <div class="zoo-math-feedback ${mm.isCorrect ? "ok" : "no"}">
                    <strong>${mm.isCorrect ? "🎉 정답이에요! 수학 실력이 대단해요!" : "💡 아쉽지만 오답이에요! 풀이를 같이 볼까요?"}</strong>
                    <p>${mm.explanation}</p>
                  </div>
                  ${
                    mm.isCorrect && !mm.rewardClaimed
                      ? `
                        <div class="zoo-math-reward-pick">
                          <span>🎁 아래 보상 중 1가지를 골라 받으세요!</span>
                          <div class="zoo-math-reward-btns">
                            <button type="button" class="zoo-reward-cash-btn" id="zooClaimCashBtn">🪙 보너스 투자금 +500원</button>
                            <button type="button" class="zoo-reward-hint-btn" id="zooClaimHintBtn">🕵️ 비밀 정보 힌트 1개</button>
                          </div>
                        </div>
                      `
                      : `
                        ${mm.rewardText ? `<div class="zoo-event-result">${mm.rewardText}</div>` : ""}
                        <button type="button" class="zoo-event-confirm-btn" id="zooMathContinueBtn">
                          🚀 ${mm.round}라운드 주식 거래 시작!
                        </button>
                      `
                  }
                `
                : ""
            }
          </div>
        </div>
      `
        : "";

    let finalModalHtml = "";
    if (zooState.finished && zooState.showFinalModal) {
      const report = buildPlayerReportCard(playerTotal);
      const podiumHtml = ranked
        .map((p, idx) => {
          const rankNum = idx + 1;
          const diff = p.totalAssets - INITIAL_CASH;
          const diffLabel = `${diff > 0 ? "+" : ""}${formatWon(diff)}`;
          return `
            <div class="zoo-podium-item rank-${rankNum} ${p.id === "player" ? "is-player" : ""}">
              <div class="zoo-podium-medal">${rankMedals[idx]} ${rankNum}등</div>
              <div class="zoo-podium-name">${p.emoji} ${p.name}</div>
              <div class="zoo-podium-total">${formatWon(p.totalAssets)}</div>
              <div class="zoo-podium-breakdown">
                현금 ${formatWon(p.cash)} + 주식 ${formatWon(p.stockVal)}
                <span class="${diff >= 0 ? "up" : "down"}">(${diffLabel})</span>
              </div>
            </div>
          `;
        })
        .join("");

      finalModalHtml = `
        <div class="zoo-event-backdrop" id="zooFinalBackdrop" role="dialog" aria-modal="true" aria-labelledby="zooFinalTitle">
          <div class="zoo-final-modal">
            <div class="zoo-confetti-burst" aria-hidden="true"><span>🏆</span><span>🎉</span><span>👑</span><span>✨</span><span>🎊</span></div>
            <h2 class="zoo-final-title" id="zooFinalTitle">🎊 숲속 주식 대탐험 최종 시상식 🎊</h2>
            <p class="zoo-final-sub">10라운드 동안 모은 현금과 주식 평가액을 모두 합산한 최종 순위예요!</p>

            <div class="zoo-podium-grid">
              ${podiumHtml}
            </div>

            <div class="zoo-report-card">
              <div class="zoo-report-head">
                <span class="zoo-report-badge">${report.badge}</span>
                <div>
                  <span class="zoo-report-label">📋 나의 투자 성향 성적표</span>
                  <h3 class="zoo-report-type">${report.typeTitle}</h3>
                </div>
              </div>
              <p class="zoo-report-comment">${report.comment}</p>
              <div class="zoo-report-metrics">
                <div><span>수익률</span><strong>${report.profitPct >= 0 ? "+" : ""}${report.profitPct}%</strong></div>
                <div><span>총 거래</span><strong>${report.totalTrades}회</strong></div>
                <div><span>수학 정답</span><strong>${report.mathCorrectCount} / ${Math.max(1, report.mathAskedCount)}</strong></div>
                <div><span>대주주 배당</span><strong>${report.majorWinsCount}회</strong></div>
              </div>
            </div>

            <div class="zoo-final-actions">
              <button type="button" class="zoo-final-close-btn" id="zooFinalCloseBtn">👀 게임판 구경하기</button>
              <button type="button" class="zoo-final-restart-btn" id="zooFinalRestartBtn">🔄 다시 하기 (새 게임)</button>
            </div>
          </div>
        </div>
      `;
    }

    root.innerHTML = `
      <div class="zoo-world">
        <header class="zoo-top-hud">
          <div class="zoo-brand">
            <div class="zoo-brand-badge">🐾</div>
            <div>
              <h2 class="zoo-brand-title">주린이 동물원: 숲속 주식 대탐험</h2>
              <p class="zoo-brand-sub">초등 5·6학년 수학 미션📐 · AI 라이벌 · 대주주👑 배당 보드게임</p>
            </div>
          </div>

          <div class="zoo-hud-pills">
            <div class="zoo-hud-pill round">
              <span class="zoo-hud-emoji">🚩</span>
              <div class="zoo-hud-info">
                <span class="zoo-hud-label">현재 라운드</span>
                <span class="zoo-hud-val">${zooState.round} / ${MAX_ROUNDS} 라운드</span>
              </div>
            </div>
            <div class="zoo-hud-pill cash">
              <span class="zoo-hud-emoji">🪙</span>
              <div class="zoo-hud-info">
                <span class="zoo-hud-label">내 보유 현금</span>
                <span class="zoo-hud-val">${formatWon(player.cash)}</span>
              </div>
            </div>
            <div class="zoo-hud-pill total">
              <span class="zoo-hud-emoji">🏆</span>
              <div class="zoo-hud-info">
                <span class="zoo-hud-label">내 총 자산 (${profitSign}${formatWon(profit)})</span>
                <span class="zoo-hud-val">${formatWon(playerTotal)}</span>
              </div>
            </div>
            ${renderSoundToggleBtnHtml()}<button type="button" class="zoo-mini-reset-btn" id="zooBtnBackLobby" title="메인 로비로 돌아가기">🏠 로비로</button>
            <button type="button" class="zoo-mini-reset-btn" id="zooHeaderResetBtn" title="처음부터 다시하기">🔄 초기화</button>
          </div>
        </header>

        <section class="zoo-leaderboard-card" aria-label="실시간 총 자산 순위표">
          <div class="zoo-leaderboard-head">
            <h3>🏆 실시간 총 자산 순위표</h3>
            <span>📐 매 라운드 수학 미션 · 🎲 2·4·6·8R 돌발 이벤트 · 👑 3·6·9R 대주주 배당</span>
          </div>
          <div class="zoo-leaderboard-grid">
            ${leaderboardHtml}
          </div>
        </section>

        <div class="zoo-round-track" aria-label="라운드 진행 현황">
          ${roundsHtml}
        </div>

        ${finishBannerHtml}

        <section>
          <div class="zoo-section-label">
            <h3>🌳 숲속 동물 기업 주가 현황판</h3>
            <span class="zoo-section-hint">최저 주가 안전장치 200원 · 👑 대주주 마크는 실시간 반영!</span>
          </div>
          <div class="zoo-board-grid">
            ${cardsHtml}
          </div>
        </section>

        <section class="zoo-bottom-grid">
          <div class="zoo-panel-card">
            <h3 class="zoo-panel-title">🎒 내 주식 보유 현황 (라이벌 보유량 비교)</h3>
            <div class="zoo-holdings-list">
              ${holdingsHtml}
            </div>
          </div>

          <div class="zoo-panel-card">
            <div class="zoo-news-panel-head">
              <h3 class="zoo-panel-title">📰 숲속 신문사 (다음 라운드 힌트)</h3>
              <span class="zoo-accuracy-pill">적중률 80%</span>
            </div>
            ${zooState.majorBonusReport ? `<div class="zoo-major-bonus-banner">${zooState.majorBonusReport}</div>` : ""}
            ${zooState.lastTurnReport ? `<div class="zoo-turn-recap">${zooState.lastTurnReport}</div>` : ""}
            <div class="zoo-news-list">${newsListHtml}</div>
            <div class="zoo-hint-box">${zooState.hintText}</div>
            <button type="button" class="zoo-end-turn-btn" id="zooEndTurnBtn" ${zooState.finished ? "disabled" : ""}>
              ${zooState.finished ? "🏁 게임 종료!" : `🎲 ${zooState.round}라운드 마치고 다음으로! (턴 종료)`}
            </button>
          </div>
        </section>

        ${eventModalHtml}
        ${mathModalHtml}
        ${finalModalHtml}
      </div>
    `;

    root.querySelectorAll("[data-zoo-buy]").forEach((btn) => {
      btn.addEventListener("click", () => buyOneShare(btn.getAttribute("data-zoo-buy")));
    });
    root.querySelectorAll("[data-zoo-sell]").forEach((btn) => {
      btn.addEventListener("click", () => sellOneShare(btn.getAttribute("data-zoo-sell")));
    });
    const endBtn = document.getElementById("zooEndTurnBtn");
    if (endBtn) endBtn.addEventListener("click", endTurn);

    const backLobbyBtn = document.getElementById("zooBtnBackLobby");
    if (backLobbyBtn) {
      backLobbyBtn.addEventListener("click", () => {
        zooState.screen = "lobby";
        renderZooView();
      });
    }

    const restartBtn = document.getElementById("zooRestartBtn");
    if (restartBtn) restartBtn.addEventListener("click", resetZooGame);

    const headerResetBtn = document.getElementById("zooHeaderResetBtn");
    if (headerResetBtn) headerResetBtn.addEventListener("click", resetZooGame);

    const showFinalBtn = document.getElementById("zooShowFinalBtn");
    if (showFinalBtn) {
      showFinalBtn.addEventListener("click", () => {
        zooState.showFinalModal = true;
        renderZooView();
      });
    }

    const finalCloseBtn = document.getElementById("zooFinalCloseBtn");
    if (finalCloseBtn) {
      finalCloseBtn.addEventListener("click", () => {
        zooState.showFinalModal = false;
        renderZooView();
      });
    }

    const finalRestartBtn = document.getElementById("zooFinalRestartBtn");
    if (finalRestartBtn) finalRestartBtn.addEventListener("click", resetZooGame);

    const evConfirm = document.getElementById("zooEventConfirmBtn");
    if (evConfirm) {
      evConfirm.addEventListener("click", () => {
        const evRound = zooState.activeEvent ? zooState.activeEvent.round : zooState.round;
        zooState.activeEvent = null;
        if (shouldTriggerMathRound(evRound)) {
          zooState.activeMathMission = generateMathMission(evRound, zooState.selectedMathUnits);
          zooState.playerStats.mathAskedCount += 1;
        }
        renderZooView();
      });
    }

    root.querySelectorAll("[data-math-choice]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (!zooState.activeMathMission || zooState.activeMathMission.selectedIdx !== null) return;
        const idx = Number(btn.getAttribute("data-math-choice"));
        const picked = zooState.activeMathMission.choices[idx];
        zooState.activeMathMission.selectedIdx = idx;
        zooState.activeMathMission.isCorrect = Boolean(picked && picked.isCorrect);
        if (zooState.activeMathMission.isCorrect) {
          zooState.playerStats.mathCorrectCount += 1;
          ZooSound.playFanfare();
        } else {
          ZooSound.playDown();
        }
        renderZooView();
      });
    });

    const claimCashBtn = document.getElementById("zooClaimCashBtn");
    if (claimCashBtn) {
      claimCashBtn.addEventListener("click", () => {
        if (!zooState.activeMathMission || zooState.activeMathMission.rewardClaimed) return;
        getPlayer().cash += 500;
        zooState.activeMathMission.rewardClaimed = true;
        zooState.activeMathMission.rewardText = "🪙 보너스 투자금 +500원이 지급되었습니다!";
        renderZooView();
      });
    }

    const claimHintBtn = document.getElementById("zooClaimHintBtn");
    if (claimHintBtn) {
      claimHintBtn.addEventListener("click", () => {
        if (!zooState.activeMathMission || zooState.activeMathMission.rewardClaimed) return;
        const msg = grantSecretHint();
        zooState.activeMathMission.rewardClaimed = true;
        zooState.activeMathMission.rewardText = `🕵️ ${msg}`;
        renderZooView();
      });
    }

    const mathContinueBtn = document.getElementById("zooMathContinueBtn");
    if (mathContinueBtn) {
      mathContinueBtn.addEventListener("click", () => {
        zooState.activeMathMission = null;
        renderZooView();
      });
    }
  }

  function renderGroupPlayScreen(root) {
    const prof = getAuthProfile();
    const gr = zooState.groupRoom;
    const room = gr.roomData || { current_round: 1, stock_prices: {}, current_news: [], status: "playing" };
    const prices = { acorn: 1000, honey: 1000, carrot: 1000, ice: 1000, ...(room.stock_prices || {}) };
    const prevPrices = gr.prevPrices || prices;
    const curRound = Number(room.current_round || 1);
    const isFinished = room.status === "finished";
    const me = gr.members.find((m) => prof.id && m.user_id === prof.id) || gr.members[0];
    const myPf = (me && me.portfolio) || emptyHoldings();

    function calcMemberAssets(m) {
      const pf = m.portfolio || {};
      const st = COMPANY_META.reduce((s, c) => s + Number(pf[c.id] || 0) * Number(prices[c.id] || 1000), 0);
      return Number(m.cash || 0) + st;
    }

    const ranked = gr.members
      .map((m) => ({ ...m, totalAssets: calcMemberAssets(m) }))
      .sort((a, b) => b.totalAssets - a.totalAssets);

    const medals = ["🥇", "🥈", "🥉", "4위", "5위"];
    const boardMembersHtml = ranked
      .map((m, idx) => {
        const isMe = prof.id && m.user_id === prof.id;
        return `
          <div class="zoo-rank-row ${isMe ? "is-player" : ""}">
            <span class="zoo-rank-medal">${medals[idx] || `${idx + 1}위`}</span>
            <div class="zoo-rank-who">
              <strong>${m.nickname} (${m.character_role})</strong>
              <span class="zoo-turn-status-pill ${m.turn_finished ? "done" : "wait"}">
                ${m.turn_finished ? "거래 완료 ✅" : "고민 중 ⏳"}
              </span>
            </div>
            <div class="zoo-rank-assets">
              <strong>${formatWon(m.totalAssets)}</strong>
              <span>현금 ${formatWon(m.cash)}</span>
            </div>
          </div>
        `;
      })
      .join("");

    const cardsHtml = COMPANY_META.map((c) => {
      const p = Number(prices[c.id] || 1000);
      const oldP = Number(prevPrices[c.id] || p);
      const diff = p - oldP;
      const mood = diff > 0 ? "up" : diff < 0 ? "down" : "flat";
      const diffText =
        diff > 0 ? `▲ +${formatWon(diff)}` : diff < 0 ? `▼ -${formatWon(Math.abs(diff))}` : "― 0원";

      const isSquirrel = me && me.character_role === "🐿️ 다람쥐 수집가";
      const buyCost = isSquirrel ? Math.max(100, p - 100) : p;
      const mySh = Number(myPf[c.id] || 0);
      const canBuy = !isFinished && me && !me.turn_finished && me.cash >= buyCost;
      const canSell = !isFinished && me && !me.turn_finished && mySh > 0;

      return `
        <article class="zoo-stock-card ${c.theme} mood-${mood}">
          <div>
            <div class="zoo-card-head">
              <div class="zoo-avatar-svg mood-${mood}">${getCompanySvg(c.id, mood)}</div>
              <div style="min-width:0; flex:1;">
                <h4 class="zoo-corp-name">${c.emoji} ${c.name}</h4>
                <span class="zoo-corp-tag">${c.sector} · 내 보유 ${mySh}주</span>
              </div>
            </div>
          </div>
          ${buildStairTrack(getPriceLevel(p))}
          <div>
            <div class="zoo-price-row" style="margin-bottom:10px;">
              <span class="zoo-price-val">${formatWon(p)}</span>
              <span class="zoo-price-diff ${mood}">${diffText}</span>
            </div>
            <div class="zoo-card-actions">
              <button type="button" class="zoo-btn-buy" data-grp-buy="${c.id}" ${canBuy ? "" : "disabled"}>
                🛒 1주 사기 ${isSquirrel ? `(${formatWon(buyCost)})` : ""}
              </button>
              <button type="button" class="zoo-btn-sell" data-grp-sell="${c.id}" ${canSell ? "" : "disabled"}>
                💸 1주 팔기
              </button>
            </div>
          </div>
        </article>
      `;
    }).join("");

    const newsItems = Array.isArray(room.current_news) ? room.current_news : [];
    const newsHtml = newsItems.length
      ? newsItems
          .map(
            (h, i) => `
            <div class="zoo-news-item">
              <div class="zoo-news-item-head">
                <span class="zoo-news-badge">속보 ${i + 1}</span>
                <span class="zoo-news-corp">${h.emoji} ${h.name}</span>
              </div>
              <p class="zoo-news-text">${h.text}</p>
            </div>
          `
          )
          .join("")
      : `<div class="zoo-news-bubble">모둠 게임이 종료되었습니다!</div>`;

    const mm = gr.mathMission;
    const mathModalHtml =
      !isFinished && mm
        ? `
        <div class="zoo-event-backdrop" id="zooGrpMathBackdrop" role="dialog" aria-modal="true">
          <div class="zoo-math-modal">
            <div class="zoo-math-top-pill">📐 ${mm.round}라운드 · 모둠 수학 미션</div>
            <div class="zoo-math-standard">${mm.standard}</div>
            <h3 class="zoo-math-question">${mm.question}</h3>
            <div class="zoo-math-choices">
              ${mm.choices
                .map((ch, idx) => {
                  let cls = "";
                  if (mm.selectedIdx !== null) {
                    if (ch.isCorrect) cls = "is-correct";
                    else if (idx === mm.selectedIdx) cls = "is-wrong";
                  }
                  return `
                    <button type="button" class="zoo-math-choice-btn ${cls}" data-grp-math="${idx}" ${
                      mm.selectedIdx !== null ? "disabled" : ""
                    }>
                      <span class="zoo-choice-num">${idx + 1}</span>
                      <span>${ch.label}</span>
                    </button>
                  `;
                })
                .join("")}
            </div>
            ${
              mm.selectedIdx !== null
                ? `
                  <div class="zoo-math-feedback ${mm.isCorrect ? "ok" : "no"}">
                    <strong>${mm.isCorrect ? "🎉 정답!" : "💡 아쉽지만 오답!"}</strong>
                    <p>${mm.explanation}</p>
                  </div>
                  ${mm.rewardText ? `<div class="zoo-event-result">${mm.rewardText}</div>` : ""}
                  <button type="button" class="zoo-event-confirm-btn" id="zooGrpMathCloseBtn">🚀 거래 시작하기!</button>
                `
                : ""
            }
          </div>
        </div>
      `
        : "";

    function computeGroupAwards(list) {
      let maxMath = 0;
      let mathWinnerId = null;
      let maxCash = -1;
      let cashWinnerId = null;

      list.forEach((m) => {
        const st = (m.portfolio && m.portfolio._stats) || {};
        const mc = Number(st.mathCorrect || 0);
        if (mc > maxMath) {
          maxMath = mc;
          mathWinnerId = m.user_id;
        }
        if (Number(m.cash || 0) > maxCash) {
          maxCash = Number(m.cash || 0);
          cashWinnerId = m.user_id;
        }
      });

      const awards = {};
      list.forEach((m) => {
        const pf = m.portfolio || {};
        const st = pf._stats || {};
        const buys = st.buys || {};
        const buyVals = COMPANY_META.map((c) => Number(buys[c.id] || pf[c.id] || 0));
        const totalB = buyVals.reduce((a, b) => a + b, 0);
        const distinctB = buyVals.filter((v) => v > 0).length;
        const maxB = Math.max(0, ...buyVals);

        if (m.user_id === mathWinnerId && maxMath > 0) {
          awards[m.user_id] = {
            title: "🏅 숲속의 아인슈타인상",
            desc: `수학 미션 최다 정답 (${maxMath}회)`,
          };
        } else if (totalB > 0 && (distinctB <= 1 || maxB / totalB >= 0.7)) {
          awards[m.user_id] = {
            title: "🔨 뚝심 있는 장인상",
            desc: "한 종목에 우직하게 집중 투자!",
          };
        } else if (distinctB >= 3) {
          awards[m.user_id] = {
            title: "🛡️ 위기관리 마스터상",
            desc: `${distinctB}개 기업에 골고루 분산 투자!`,
          };
        } else if (m.user_id === cashWinnerId) {
          awards[m.user_id] = {
            title: "🏦 안전제일 저축왕상",
            desc: `가장 많은 현금(${formatWon(m.cash)}) 보유!`,
          };
        } else {
          awards[m.user_id] = {
            title: "🌟 성실한 숲속 탐험가상",
            desc: "10라운드 끝까지 멋진 완주!",
          };
        }
      });
      return awards;
    }

    const awardsByUser = isFinished ? computeGroupAwards(ranked) : {};
    const finishedHtml = isFinished
      ? `
        <div class="zoo-finish-banner">
          <div>
            <strong>🏆 모둠 대탐험 10라운드 종료! — 1등: ${ranked[0] ? `${ranked[0].nickname} (${formatWon(ranked[0].totalAssets)})` : ""}</strong>
            <span>1~5등 단상 시상식과 나의 특별 상장을 확인해 보세요!</span>
          </div>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button type="button" class="zoo-show-result-btn" id="zooGrpShowPodiumBtn">🏆 시상식 보기</button>
            <button type="button" class="zoo-restart-btn" id="zooGrpBackLobbyBtn">🏠 로비로 돌아가기</button>
          </div>
        </div>
      `
      : "";

    let groupFinalModalHtml = "";
    if (isFinished && gr.showFinalModal) {
      const podiumOrder = [1, 0, 2, 3, 4].filter((i) => i < ranked.length);
      const podiumCardsHtml = podiumOrder
        .map((rankIdx) => {
          const m = ranked[rankIdx];
          const rankNum = rankIdx + 1;
          const isMe = prof.id && m.user_id === prof.id;
          const aw = awardsByUser[m.user_id] || { title: "🌟 탐험가상", desc: "" };
          const stockVal = COMPANY_META.reduce(
            (s, c) => s + Number((m.portfolio && m.portfolio[c.id]) || 0) * Number(prices[c.id] || 1000),
            0
          );
          return `
            <div class="zoo-grp-podium-slot rank-${rankNum} ${isMe ? "is-player" : ""}">
              <div class="zoo-grp-podium-avatar">${(m.character_role || "🐾").split(" ")[0]}</div>
              <div class="zoo-grp-podium-rank">${medals[rankIdx] || `${rankNum}등`} ${rankNum}등</div>
              <div class="zoo-grp-podium-nick">${m.nickname}</div>
              <div class="zoo-grp-podium-total">${formatWon(m.totalAssets)}</div>
              <div class="zoo-grp-podium-sub">현금 ${formatWon(m.cash)} + 주식 ${formatWon(stockVal)}</div>
              <div class="zoo-grp-award-badge">
                <strong>${aw.title}</strong>
                <span>${aw.desc}</span>
              </div>
              <div class="zoo-grp-step step-${rankNum}">${rankNum}</div>
            </div>
          `;
        })
        .join("");

      const myAward = me && awardsByUser[me.user_id];
      groupFinalModalHtml = `
        <div class="zoo-event-backdrop" id="zooGrpFinalBackdrop" role="dialog" aria-modal="true">
          <div class="zoo-final-modal zoo-grp-final-modal">
            <div class="zoo-confetti-burst" aria-hidden="true"><span>🏆</span><span>🎉</span><span>👑</span><span>✨</span><span>🎊</span></div>
            <h2 class="zoo-final-title">🎊 모둠 대탐험 10라운드 최종 시상식 🎊</h2>
            <p class="zoo-final-sub">1등부터 ${ranked.length}등까지 모두 수고했어요! 각자의 특별 상장을 확인해 보세요.</p>

            <div class="zoo-grp-podium-stage">
              ${podiumCardsHtml}
            </div>

            ${
              myAward
                ? `
                <div class="zoo-report-card">
                  <div class="zoo-report-head">
                    <span class="zoo-report-badge">📜</span>
                    <div>
                      <span class="zoo-report-label">${me.nickname}님의 맞춤형 특별 상장</span>
                      <h3 class="zoo-report-type">${myAward.title}</h3>
                    </div>
                  </div>
                  <p class="zoo-report-comment">${myAward.desc} — 정말 멋진 10라운드 투자였어요!</p>
                </div>
              `
                : ""
            }

            <div class="zoo-final-actions">
              <button type="button" class="zoo-final-close-btn" id="zooGrpClosePodiumBtn">👀 결과판 구경하기</button>
              <button type="button" class="zoo-final-restart-btn" id="zooGrpModalBackLobbyBtn">🏠 로비로 돌아가기</button>
            </div>
          </div>
        </div>
      `;
    }

    root.innerHTML = `
      <div class="zoo-world">
        <header class="zoo-top-hud">
          <div class="zoo-brand">
            <div class="zoo-brand-badge">👨‍👩‍👧‍👦</div>
            <div>
              <h2 class="zoo-brand-title">모둠 대탐험 (방 ${gr.code})</h2>
              <p class="zoo-brand-sub">${me ? `${me.nickname} · ${me.character_role}` : ""}</p>
            </div>
          </div>
          <div class="zoo-hud-pills">
            <div class="zoo-hud-pill round">
              <span class="zoo-hud-emoji">🚩</span>
              <div class="zoo-hud-info">
                <span class="zoo-hud-label">현재 라운드</span>
                <span class="zoo-hud-val">${curRound} / ${MAX_ROUNDS} R</span>
              </div>
            </div>
            <div class="zoo-hud-pill cash">
              <span class="zoo-hud-emoji">⏱️</span>
              <div class="zoo-hud-info">
                <span class="zoo-hud-label">남은 시간</span>
                <span class="zoo-hud-val" id="zooGroupTimerVal">${gr.roundTimeLeft}초</span>
              </div>
            </div>
            <div class="zoo-hud-pill total">
              <span class="zoo-hud-emoji">🪙</span>
              <div class="zoo-hud-info">
                <span class="zoo-hud-label">내 현금</span>
                <span class="zoo-hud-val">${formatWon(me ? me.cash : 0)}</span>
              </div>
            </div>
            ${renderSoundToggleBtnHtml()}
            <button type="button" class="zoo-mini-reset-btn" id="zooGrpLeavePlayBtn">🚪 나가기</button>
          </div>
        </header>

        <section class="zoo-leaderboard-card">
          <div class="zoo-leaderboard-head">
            <h3>🏆 실시간 모둠원 현황판 &amp; 순위</h3>
            <span>모두 [거래 완료]를 누르거나 60초가 지나면 다음 라운드로 넘어가요!</span>
          </div>
          <div class="zoo-leaderboard-grid zoo-group-board-grid">
            ${boardMembersHtml}
          </div>
        </section>

        ${finishedHtml}

        <section class="zoo-board-grid">
          ${cardsHtml}
        </section>

        <section class="zoo-panel-card">
          <div class="zoo-news-panel-head">
            <h3 class="zoo-panel-title">📰 숲속 신문사 (이번 라운드 힌트)</h3>
            <span class="zoo-accuracy-pill">모둠 수요·공급 반영</span>
          </div>
          <div class="zoo-news-list">${newsHtml}</div>
          <button type="button" class="zoo-end-turn-btn" id="zooGrpFinishTurnBtn" ${
            isFinished || (me && me.turn_finished) ? "disabled" : ""
          }>
            ${
              isFinished
                ? "🏁 게임 종료"
                : me && me.turn_finished
                  ? "⏳ 거래 완료! 다른 친구들을 기다리는 중..."
                  : "✅ 이번 턴 거래 완료"
            }
          </button>
        </section>

        ${mathModalHtml}
        ${groupFinalModalHtml}
      </div>
    `;

    root.querySelectorAll("[data-grp-buy]").forEach((btn) => {
      btn.addEventListener("click", () => groupBuyOne(btn.getAttribute("data-grp-buy")));
    });
    root.querySelectorAll("[data-grp-sell]").forEach((btn) => {
      btn.addEventListener("click", () => groupSellOne(btn.getAttribute("data-grp-sell")));
    });
    const finishTurnBtn = document.getElementById("zooGrpFinishTurnBtn");
    if (finishTurnBtn) finishTurnBtn.addEventListener("click", groupFinishMyTurn);

    const leavePlayBtn = document.getElementById("zooGrpLeavePlayBtn");
    if (leavePlayBtn) {
      leavePlayBtn.addEventListener("click", () => {
        leaveSupabaseRoom();
        zooState.screen = "lobby";
        renderZooView();
      });
    }

    const backLobbyEnd = document.getElementById("zooGrpBackLobbyBtn");
    if (backLobbyEnd) {
      backLobbyEnd.addEventListener("click", () => {
        leaveSupabaseRoom();
        zooState.screen = "lobby";
        renderZooView();
      });
    }

    const showGrpPodiumBtn = document.getElementById("zooGrpShowPodiumBtn");
    if (showGrpPodiumBtn) {
      showGrpPodiumBtn.addEventListener("click", () => {
        gr.showFinalModal = true;
        renderZooView();
      });
    }

    const closeGrpPodiumBtn = document.getElementById("zooGrpClosePodiumBtn");
    if (closeGrpPodiumBtn) {
      closeGrpPodiumBtn.addEventListener("click", () => {
        gr.showFinalModal = false;
        renderZooView();
      });
    }

    const modalBackLobbyBtn = document.getElementById("zooGrpModalBackLobbyBtn");
    if (modalBackLobbyBtn) {
      modalBackLobbyBtn.addEventListener("click", () => {
        leaveSupabaseRoom();
        zooState.screen = "lobby";
        renderZooView();
      });
    }

    root.querySelectorAll("[data-grp-math]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        if (!gr.mathMission || gr.mathMission.selectedIdx !== null) return;
        const idx = Number(btn.getAttribute("data-grp-math"));
        const picked = gr.mathMission.choices[idx];
        gr.mathMission.selectedIdx = idx;
        gr.mathMission.isCorrect = Boolean(picked && picked.isCorrect);
        if (gr.mathMission.isCorrect && me) {
          const isOwl = me.character_role === "🦉 부엉이 분석가";
          const prize = isOwl ? 1000 : 500;
          me.cash += prize;
          gr.mathMission.rewardText = `🪙 보너스 +${formatWon(prize)} 지급!${isOwl ? " (🦉 부엉이 2배 보너스)" : ""}`;
          ZooSound.playFanfare();
          const pf = { acorn: 0, honey: 0, carrot: 0, ice: 0, ...(me.portfolio || {}) };
          const stats = { mathCorrect: 0, buys: { acorn: 0, honey: 0, carrot: 0, ice: 0 }, ...(pf._stats || {}) };
          stats.mathCorrect = Number(stats.mathCorrect || 0) + 1;
          pf._stats = stats;
          me.portfolio = pf;
          if (gr.mode === "realtime") {
            await syncMyPresence();
          } else if (window.sbClient && prof.id) {
            await window.sbClient
              .from("zoo_players")
              .update({ cash: me.cash, portfolio: pf })
              .eq("room_id", gr.code)
              .eq("user_id", prof.id);
          }
        } else {
          ZooSound.playDown();
        }
        renderZooView();
      });
    });

    const closeMathBtn = document.getElementById("zooGrpMathCloseBtn");
    if (closeMathBtn) {
      closeMathBtn.addEventListener("click", () => {
        gr.mathMission = null;
        renderZooView();
      });
    }
  }

  function renderSoundToggleBtnHtml() {
    const on = ZooSound.isBgmOn();
    return `<button type="button" class="zoo-sound-toggle-btn ${on ? "is-on" : ""}" id="zooSoundToggleBtn">${
      on ? "🔊 배경음 끄기" : "🔇 배경음 켜기"
    }</button>`;
  }

  function renderZooView() {
    const root = document.getElementById("zooStockRoot");
    if (!root) return;
    if (zooState.screen === "lobby") {
      renderLobbyScreen(root);
    } else if (zooState.screen === "group_lobby") {
      renderGroupLobbyScreen(root);
    } else if (zooState.screen === "group_play") {
      renderGroupPlayScreen(root);
    } else {
      renderZooBoardUI(root);
    }
    const soundBtn = document.getElementById("zooSoundToggleBtn");
    if (soundBtn) {
      soundBtn.addEventListener("click", () => {
        ZooSound.toggleBgm();
        renderZooView();
      });
    }
  }

  window.initZooStockIfNeeded = function () {
    if (!zooState.initialized) {
      zooState.initialized = true;
      zooState.screen = "lobby";
      zooState.companies = createInitialCompanies();
      zooState.participants = createInitialParticipants();
      zooState.playerStats = createInitialPlayerStats();
      zooState.roundHints = pickRoundHints();
    }
    renderZooView();
  };

  function checkPendingInviteRoom() {
    let pending = "";
    try {
      const urlParams = new URLSearchParams(window.location.search);
      const fromUrl = urlParams.get("zoo_room");
      if (fromUrl) {
        pending = fromUrl.trim().toUpperCase();
        sessionStorage.setItem("zoo_pending_room", pending);
      } else {
        pending = sessionStorage.getItem("zoo_pending_room") || "";
      }
    } catch (e) {}

    if (!pending) return;

    // 퀀트교육연구소 > 초등 > 주린이 동물원 탭으로 자동 이동 후 모둠 대기실 열기
    const eduBtn = document.getElementById("tabBtnEduElementary");
    if (eduBtn) eduBtn.click();
    if (typeof window.switchElemEduSubTab === "function") window.switchElemEduSubTab("zoostock");
    zooState.screen = "group_lobby";
    zooState.groupRoom.code = pending;
    if (window.sbUser && !zooState.groupRoom.joined) {
      joinSupabaseRoom(pending);
    } else {
      renderZooView();
    }
  }

  window.addEventListener("sb-auth-changed", () => {
    if (zooState.initialized) {
      const prof = getAuthProfile();
      if (zooState.participants.length && zooState.participants[0]) {
        zooState.participants[0].name = prof.loggedIn ? `${prof.name} (나)` : "나 (플레이어)";
        zooState.participants[0].shortName = prof.loggedIn ? prof.name : "나";
      }
      renderZooView();
    }
    checkPendingInviteRoom();
  });

  document.addEventListener("DOMContentLoaded", () => {
    const pane = document.getElementById("paneZooStock");
    if (pane && pane.style.display !== "none") {
      window.initZooStockIfNeeded();
    }
    setTimeout(checkPendingInviteRoom, 250);
  });
})();
