/* ==========================================================================
   [놀이터] 부자 동물원: 주식 & 부동산 대모험
   (24칸 순환 보드 + 주사위 2개 + 부동산 매수/3단계 업그레이드/통행료/1.5배 인수)
   ========================================================================== */
(function () {
  const SALARY_BONUS = 2000;
  const TOTAL_TILES = 24;
  const MAX_TURNS = 15;

  const STOCK_CORPS = [
    { id: "acorn", emoji: "🐿️", name: "도토리테크" },
    { id: "honey", emoji: "🐻", name: "꿀단지푸드" },
    { id: "carrot", emoji: "🐰", name: "당근모빌리티" },
    { id: "ice", emoji: "🐧", name: "얼음물산" },
  ];

  function createInitialStockPrices() {
    return { acorn: 1000, honey: 1000, carrot: 1000, ice: 1000 };
  }

  function createEmptyStocks() {
    return { acorn: 0, honey: 0, carrot: 0, ice: 0 };
  }

  // =========================================================================
  // Web Audio API 사운드 매니저 (32마디 ABCA' 작곡 BGM + 5종 효과음)
  // =========================================================================
  const RichZooSound = (function () {
    let ctx = null;
    let bgmTimer = null;
    let stepIdx = 0; // 0..127 (4 steps/bar * 32 bars)
    let bgmEnabled = false;
    let sfxEnabled = true;

    // 8마디 A 파트 메인 멜로디 (32 스텝, C Major)
    const A_MELODY = [
      523.25, 659.25, 783.99, 659.25,  880.0, 783.99, 659.25, 523.25,
      587.33, 698.46, 880.0, 698.46,   783.99, 659.25, 587.33, 392.0,
      523.25, 659.25, 783.99, 1046.5,  880.0, 783.99, 659.25, 523.25,
      587.33, 659.25, 783.99, 587.33,  523.25, 0, 523.25, 0,
    ];
    const A_BASS = [
      130.81, 0, 196.0, 0,  174.61, 0, 130.81, 0,
      146.83, 0, 196.0, 0,  196.0, 0, 130.81, 0,
      130.81, 0, 196.0, 0,  220.0, 0, 174.61, 0,
      196.0, 0, 146.83, 0,  130.81, 0, 196.0, 0,
    ];

    // 8마디 B 파트 발전부 (32 스텝, 긴장감 있는 리듬 + 베이스 라인)
    const B_MELODY = [
      587.33, 0, 698.46, 783.99,  880.0, 0, 783.99, 698.46,
      659.25, 0, 783.99, 880.0,   987.77, 0, 880.0, 783.99,
      698.46, 783.99, 880.0, 0,   783.99, 698.46, 659.25, 587.33,
      659.25, 587.33, 523.25, 587.33, 783.99, 0, 783.99, 0,
    ];
    const B_BASS = [
      146.83, 146.83, 220.0, 146.83,  174.61, 174.61, 261.63, 174.61,
      164.81, 164.81, 246.94, 164.81, 196.0, 196.0, 293.66, 196.0,
      174.61, 174.61, 261.63, 174.61, 146.83, 146.83, 220.0, 146.83,
      196.0, 246.94, 293.66, 246.94,  196.0, 0, 196.0, 0,
    ];

    // 8마디 C 파트 브릿지 (32 스텝, A minor -> F Major 몽환적 오르골)
    const C_MELODY = [
      440.0, 523.25, 659.25, 880.0,   783.99, 659.25, 523.25, 440.0,
      493.88, 587.33, 783.99, 659.25, 523.25, 0, 440.0, 0,
      349.23, 440.0, 523.25, 698.46,  659.25, 523.25, 440.0, 349.23,
      392.0, 493.88, 587.33, 783.99,  659.25, 587.33, 523.25, 0,
    ];
    const C_BASS = [
      220.0, 0, 0, 0,  196.0, 0, 0, 0,
      164.81, 0, 0, 0, 220.0, 0, 0, 0,
      174.61, 0, 0, 0, 130.81, 0, 0, 0,
      196.0, 0, 0, 0,  196.0, 0, 246.94, 0,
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
      if (!freq) return;
      const c = ensureCtx();
      if (!c) return;
      const now = c.currentTime + (startDelay || 0);
      const osc = c.createOscillator();
      const gain = c.createGain();
      osc.type = type || "sine";
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(volume || 0.12, now + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(gain);
      gain.connect(c.destination);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    }

    function playMarimba(freq, vol) {
      playTone(freq, 0.24, "sine", vol || 0.07, 0);
      playTone(freq * 2, 0.11, "triangle", (vol || 0.07) * 0.28, 0);
    }

    function playMusicBox(freq) {
      playTone(freq, 0.48, "sine", 0.06, 0);
      playTone(freq * 3, 0.22, "sine", 0.015, 0);
    }

    function playPercTick() {
      const c = ensureCtx();
      if (!c) return;
      const now = c.currentTime;
      const osc = c.createOscillator();
      const gain = c.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(1100, now);
      osc.frequency.exponentialRampToValueAtTime(420, now + 0.03);
      gain.gain.setValueAtTime(0.035, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.035);
      osc.connect(gain);
      gain.connect(c.destination);
      osc.start(now);
      osc.stop(now + 0.04);
    }

    function getCurrentSectionLabel() {
      const s = stepIdx % 128;
      if (s < 32) return "A";
      if (s < 64) return "B";
      if (s < 96) return "C";
      return "A'";
    }

    let trackIdx = 0;
    const TRACK_NAMES = ["숲속 마림바", "도토리 스윙", "달빛 전략", "호황 페스티벌"];
    const EXTRA_TRACKS = [
      // Track 1: G Major 스윙
      {
        mel: [392, 0, 493.88, 587.33, 659.25, 0, 587.33, 493.88, 440, 523.25, 659.25, 0, 587.33, 493.88, 440, 392,
              392, 493.88, 587.33, 783.99, 740, 659.25, 587.33, 493.88, 523.25, 587.33, 659.25, 740, 783.99, 0, 783.99, 0],
        bass: [196, 0, 293.66, 0, 164.81, 0, 246.94, 0, 146.83, 0, 220, 0, 196, 0, 146.83, 0,
               196, 0, 293.66, 0, 164.81, 0, 261.63, 0, 146.83, 0, 220, 0, 196, 0, 196, 0],
        wave: "triangle"
      },
      // Track 2: A minor 전략 패드
      {
        mel: [440, 523.25, 659.25, 0, 587.33, 523.25, 493.88, 0, 392, 493.88, 587.33, 0, 523.25, 493.88, 440, 0,
              349.23, 440, 523.25, 659.25, 587.33, 523.25, 440, 392, 329.63, 392, 493.88, 587.33, 659.25, 0, 440, 0],
        bass: [110, 0, 0, 0, 130.81, 0, 0, 0, 98, 0, 0, 0, 110, 0, 0, 0,
               87.31, 0, 0, 0, 130.81, 0, 0, 0, 82.41, 0, 0, 0, 110, 0, 0, 0],
        wave: "sine"
      },
      // Track 3: D Major 호황 페스티벌
      {
        mel: [587.33, 739.99, 880, 0, 987.77, 880, 739.99, 587.33, 659.25, 783.99, 987.77, 0, 880, 739.99, 659.25, 587.33,
              587.33, 0, 739.99, 880, 1174.66, 0, 987.77, 880, 739.99, 659.25, 587.33, 659.25, 739.99, 880, 1174.66, 0],
        bass: [146.83, 293.66, 146.83, 293.66, 196, 392, 196, 392, 164.81, 329.63, 164.81, 329.63, 146.83, 293.66, 220, 440,
               146.83, 293.66, 196, 392, 220, 440, 196, 392, 146.83, 293.66, 220, 440, 146.83, 0, 146.83, 0],
        wave: "sawtooth"
      }
    ];

    function nextTrack() {
      trackIdx = (trackIdx + 1) % 4;
      stepIdx = 0;
    }

    function getTrackLabel() {
      return `${trackIdx + 1}/4 ${TRACK_NAMES[trackIdx]}`;
    }

    function tickBgm() {
      if (!bgmEnabled) return;
      const pane = document.getElementById("paneRichZoo");
      if (pane && pane.style.display === "none") return;

      const pos = stepIdx % 128;
      const local = pos % 32;

      if (trackIdx === 0) {
        if (pos < 32) {
          if (A_MELODY[local]) playMarimba(A_MELODY[local], 0.07);
          if (A_BASS[local]) playTone(A_BASS[local], 0.26, "triangle", 0.045, 0);
        } else if (pos < 64) {
          if (B_MELODY[local]) playMarimba(B_MELODY[local], 0.072);
          if (B_BASS[local]) playTone(B_BASS[local], 0.16, "sawtooth", 0.024, 0);
          if (local % 2 === 1) playPercTick();
        } else if (pos < 96) {
          if (C_MELODY[local]) playMusicBox(C_MELODY[local]);
          if (C_BASS[local]) playTone(C_BASS[local], 0.55, "sine", 0.04, 0);
        } else {
          if (A_MELODY[local]) {
            playMarimba(A_MELODY[local], 0.075);
            playTone(A_MELODY[local] * 1.25, 0.22, "sine", 0.035, 0);
          }
          if (A_BASS[local]) playTone(A_BASS[local], 0.22, "triangle", 0.052, 0);
          if (local % 2 === 0) playPercTick();
        }
      } else {
        const tr = EXTRA_TRACKS[trackIdx - 1];
        if (tr.mel[local]) {
          playMarimba(tr.mel[local], 0.068);
          if (pos >= 64) playTone(tr.mel[local] * 1.5, 0.16, tr.wave, 0.02, 0);
        }
        if (tr.bass[local]) playTone(tr.bass[local], 0.24, "triangle", 0.048, 0);
        if (trackIdx === 3 && local % 2 === 0) playPercTick();
      }

      stepIdx = (stepIdx + 1) % 128;
    }

    function startBgm() {
      if (bgmTimer) return;
      ensureCtx();
      bgmEnabled = true;
      bgmTimer = setInterval(tickBgm, 220);
    }

    function stopBgm() {
      bgmEnabled = false;
      if (bgmTimer) {
        clearInterval(bgmTimer);
        bgmTimer = null;
      }
    }

    function toggleBgm() {
      if (bgmEnabled) stopBgm();
      else startBgm();
      return bgmEnabled;
    }

    function toggleSfx() {
      sfxEnabled = !sfxEnabled;
      if (sfxEnabled) ensureCtx();
      return sfxEnabled;
    }

    function isBgmOn() { return bgmEnabled; }
    function isSfxOn() { return sfxEnabled; }

    function playDiceRoll() {
      if (!sfxEnabled) return;
      [0, 0.055, 0.11, 0.165, 0.22].forEach((d, i) => {
        playTone(220 + i * 35, 0.04, "triangle", 0.11, d);
      });
    }

    function playStepHop() {
      if (!sfxEnabled) return;
      playTone(620, 0.05, "sine", 0.1, 0);
      playTone(880, 0.04, "sine", 0.06, 0.02);
    }

    function playEstateFanfare() {
      if (!sfxEnabled) return;
      playTone(523.25, 0.12, "triangle", 0.14, 0);
      playTone(659.25, 0.12, "triangle", 0.14, 0.09);
      playTone(783.99, 0.14, "triangle", 0.14, 0.18);
      playTone(1046.5, 0.42, "sine", 0.18, 0.27);
      playTone(783.99, 0.38, "sine", 0.09, 0.27);
    }

    function playCoin() {
      if (!sfxEnabled) return;
      playTone(987.77, 0.09, "sine", 0.15, 0);
      playTone(1318.51, 0.2, "sine", 0.17, 0.065);
    }

    function playQuizBell() {
      if (!sfxEnabled) return;
      playTone(659.25, 0.16, "sine", 0.15, 0);
      playTone(830.61, 0.16, "sine", 0.15, 0.12);
      playTone(987.77, 0.18, "sine", 0.15, 0.24);
      playTone(1318.51, 0.45, "sine", 0.18, 0.36);
    }

    return {
      toggleBgm,
      stopBgm,
      toggleSfx,
      isBgmOn,
      isSfxOn,
      getCurrentSectionLabel,
      playDiceRoll,
      playStepHop,
      playEstateFanfare,
      playCoin,
      playQuizBell,
    };
  })();

  function shuffleChoices(correct, wrongs) {
    return [
      { label: correct, isCorrect: true },
      ...wrongs.map((w) => ({ label: w, isCorrect: false })),
    ].sort(() => Math.random() - 0.5);
  }

  // 2022 개정 교육과정(초등 5·6학년 사회·수학) 융합 미션 카드 20종
  const QUIZ_MISSION_BANK = [
    // 1) 초등 사회 - 경제 주체와 합리적 선택 (5종)
    () => ({
      category: "초등 사회 · 수요와 공급",
      question: "사과 흉년으로 시장의 사과 공급이 크게 줄어들면 사과 가격은 어떻게 변할까요?",
      choices: shuffleChoices("올라간다", ["내려간다", "변하지 않는다"]),
      explanation: "사고 싶은 사람은 많은데 물건(공급)이 귀해지면 가격은 자연스럽게 올라가요!",
    }),
    () => ({
      category: "초등 사회 · 희소성과 선택",
      question: "용돈이 1,000원뿐이라 아이스크림과 공책 중 하나만 골라야 하는 이유는 자원의 어떤 성질 때문일까요?",
      choices: shuffleChoices("희소성", ["무한성", "공짜성"]),
      explanation: "우리의 욕구에 비해 돈이나 자원이 한정되어 있는 성질을 '희소성'이라고 해요.",
    }),
    () => ({
      category: "초등 사회 · 경제 주체",
      question: "물건이나 서비스를 만들어 팔고, 가계에 일자리와 월급을 주는 경제 주체는 누구일까요?",
      choices: shuffleChoices("기업", ["가계", "소비자"]),
      explanation: "가계는 일하고 소비하는 주체, 기업은 물건을 생산해 판매하는 주체예요!",
    }),
    () => ({
      category: "초등 사회 · 합리적 선택",
      question: "물건을 살 때 가격·품질·필요성을 꼼꼼히 따져 가장 만족이 큰 것을 고르는 것을 무엇이라 할까요?",
      choices: shuffleChoices("합리적 선택", ["충동구매", "모방소비"]),
      explanation: "비용은 줄이고 만족은 높이는 똑똑한 소비가 바로 '합리적 선택'이에요.",
    }),
    () => ({
      category: "초등 사회 · 수요 증가",
      question: "인기 장난감을 사고 싶은 친구들(수요)이 갑자기 두 배로 늘어났다면 장난감 가격은 어떻게 될까요?",
      choices: shuffleChoices("오른다", ["내린다", "무료가 된다"]),
      explanation: "원하는 사람이 많아질수록(수요 증가) 물건의 가치가 높아져 가격이 오릅니다!",
    }),

    // 2) 초등 사회 - 세계화와 무역 (5종)
    () => ({
      category: "초등 사회 · 환율과 수출",
      question: "원·달러 환율이 1,000원에서 1,200원으로 오르면(원화 가치 하락), 외국에 물건을 파는 수출 기업은 보통 어떨까요?",
      choices: shuffleChoices("수출에 유리해진다", ["수출이 무조건 중단된다", "외국 물건이 반값이 된다"]),
      explanation: "같은 1달러를 팔아도 1,000원 대신 1,200원을 받게 되어 수출 기업에 유리해져요!",
    }),
    () => ({
      category: "초등 사회 · 무역의 개념",
      question: "우리나라가 잘 만드는 반도체를 외국에 팔고, 부족한 원유를 사 오는 나라 간 거래를 무엇이라 할까요?",
      choices: shuffleChoices("무역", ["저축", "기부"]),
      explanation: "서로 잘 만드는 물건을 사고팔며 이익을 얻는 나라 간의 거래가 '무역'이에요.",
    }),
    () => ({
      category: "초등 사회 · 자유무역",
      question: "나라 사이에 세금(관세)을 줄이거나 없애고 물건을 자유롭게 거래하도록 맺는 약속은 무엇일까요?",
      choices: shuffleChoices("자유무역협정(FTA)", ["무인도 휴식", "독점 금지법"]),
      explanation: "자유무역협정(FTA)을 맺으면 외국 물건도 더 싸고 다양하게 만날 수 있어요.",
    }),
    () => ({
      category: "초등 사회 · 환율 하락과 수입",
      question: "원화 가치가 크게 올라 환율이 내려가면(1,200원→1,000원), 외국에서 물건을 들여오는 수입 가격은 어떻게 될까요?",
      choices: shuffleChoices("수입 물품 가격이 싸진다", ["수입 물품이 2배 비싸진다", "국내 월급이 사라진다"]),
      explanation: "원화 힘이 세지면 적은 원화로도 외국 물건을 살 수 있어 수입 가격이 내려가요!",
    }),
    () => ({
      category: "초등 사회 · 세계화",
      question: "교통과 통신의 발달로 세계 여러 나라가 경제·문화적으로 하나의 지구촌처럼 연결되는 현상은?",
      choices: shuffleChoices("세계화", ["고립화", "자급자족"]),
      explanation: "오늘날 우리나라는 세계와 연결되어 다양한 물건과 정보를 빠르게 주고받고 있어요.",
    }),

    // 3) 초등 수학 - 비와 비율 / 백분율 (5종)
    () => ({
      category: "초등 수학 · 비와 비율(백분율)",
      question: "2,000원짜리 주식이 25% 올랐을 때 현재 주가는 얼마일까요?",
      choices: shuffleChoices("2,500원", ["2,250원", "3,000원"]),
      explanation: "2,000원의 25%(4분의 1)는 500원! 원래 주가 2,000원 + 500원 = 2,500원이에요.",
    }),
    () => ({
      category: "초등 수학 · 백분율 할인",
      question: "통행료 1,200원의 50% 할인 쿠폰을 쓰면 얼마를 낼까요?",
      choices: shuffleChoices("600원", ["500원", "800원"]),
      explanation: "50%는 전체의 절반(2분의 1)이에요! 1,200원 ÷ 2 = 600원을 내면 됩니다.",
    }),
    () => ({
      category: "초등 수학 · 백분율 계산",
      question: "1,000원짜리 도토리 주식이 30% 올랐다면 오른 금액은 얼마일까요?",
      choices: shuffleChoices("300원", ["130원", "700원"]),
      explanation: "30%는 100분의 30(0.3)이므로 1,000원 × 0.3 = 300원이 올랐어요!",
    }),
    () => ({
      category: "초등 수학 · 비율을 백분율로",
      question: "전체 자산 10,000원 중 4,000원을 부동산에 투자했다면, 부동산 투자 비율은 몇 %일까요?",
      choices: shuffleChoices("40%", ["25%", "60%"]),
      explanation: "4,000 ÷ 10,000 = 0.4이고, 100을 곱해 백분율로 바꾸면 40%가 됩니다!",
    }),
    () => ({
      category: "초등 수학 · 비와 소수",
      question: "원래 2,000원인 땅을 1.5배 가격으로 인수하려면 얼마를 내야 할까요?",
      choices: shuffleChoices("3,000원", ["2,500원", "3,500원"]),
      explanation: "2,000원의 1배는 2,000원, 0.5배(절반)는 1,000원! 합치면 3,000원이에요.",
    }),

    // 4) 초등 수학 - 평균과 규칙과 대응 (5종)
    () => ({
      category: "초등 수학 · 평균 구하기",
      question: "4개 기업의 주가가 800원, 1,000원, 1,200원, 1,400원일 때 평균 주가는 얼마일까요?",
      choices: shuffleChoices("1,100원", ["1,000원", "1,200원"]),
      explanation: "모두 더하면 4,400원이고, 기업 수 4로 나누면 4,400 ÷ 4 = 1,100원이에요!",
    }),
    () => ({
      category: "초등 수학 · 규칙과 대응",
      question: "1바퀴째 월급이 2,000원이고 매 바퀴마다 500원씩 늘어난다면, 4바퀴째 월급은 얼마일까요?",
      choices: shuffleChoices("3,500원", ["3,000원", "4,000원"]),
      explanation: "1바퀴(2,000) → 2바퀴(2,500) → 3바퀴(3,000) → 4바퀴째는 3,500원이 됩니다!",
    }),
    () => ({
      category: "초등 수학 · 평균 구하기",
      question: "3개 부동산의 통행료가 400원, 600원, 800원일 때 평균 통행료는 얼마일까요?",
      choices: shuffleChoices("600원", ["500원", "700원"]),
      explanation: "400 + 600 + 800 = 1,800원! 3으로 나누면 1,800 ÷ 3 = 600원이에요.",
    }),
    () => ({
      category: "초등 수학 · 규칙과 대응",
      question: "2라운드마다 300원씩 주가가 오르는 회사는 8라운드 뒤에 모두 얼마가 오를까요?",
      choices: shuffleChoices("1,200원", ["900원", "1,500원"]),
      explanation: "8라운드에는 2라운드가 4번(8 ÷ 2 = 4) 들어가므로 300원 × 4 = 1,200원이 올라요!",
    }),
    () => ({
      category: "초등 수학 · 평균 구하기",
      question: "4마리 동물의 현금이 1,000원, 2,000원, 3,000원, 2,000원이라면 한 사람당 평균 현금은?",
      choices: shuffleChoices("2,000원", ["2,500원", "1,500원"]),
      explanation: "전체 합계 8,000원을 4명으로 똑같이 나누면 8,000 ÷ 4 = 2,000원입니다!",
    }),
  ];

  function createRandomQuizMission() {
    const picked = QUIZ_MISSION_BANK[Math.floor(Math.random() * QUIZ_MISSION_BANK.length)]();
    return {
      ...picked,
      selectedIdx: null,
      isCorrect: null,
      rewardClaimed: false,
    };
  }

  const BUILDING_LEVELS = {
    1: { icon: "⛺", label: "1단계: 텐트" },
    2: { icon: "🏡", label: "2단계: 통나무집" },
    3: { icon: "🏢", label: "3단계: 랜드마크 빌딩" },
  };

  function createInitialTiles() {
    return [
      { id: 0, type: "corner", sub: "start", icon: "🚩", name: "출발 (월급날)", price: "월급 +2,000원", cost: 0 },
      { id: 1, type: "estate", corpId: "carrot", icon: "🥕", name: "당근밭", price: "1,200원", cost: 1200, ownerId: null, level: 0 },
      { id: 2, type: "stock", icon: "📈", name: "숲속 거래소", price: "주식 매매", cost: 0 },
      { id: 3, type: "estate", corpId: "acorn", icon: "🌰", name: "도토리 빌딩", price: "1,800원", cost: 1800, ownerId: null, level: 0 },
      { id: 4, type: "chance", icon: "🔑", name: "황금열쇠", price: "찬스 카드", cost: 0 },
      { id: 5, type: "estate", corpId: "honey", icon: "🍯", name: "꿀단지 공장", price: "2,000원", cost: 2000, ownerId: null, level: 0 },
      { id: 6, type: "corner", sub: "island", icon: "🏝️", name: "무인도 (휴식)", price: "1턴 쉬기", cost: 0 },

      { id: 7, type: "estate", corpId: "ice", icon: "❄️", name: "얼음 리조트", price: "2,200원", cost: 2200, ownerId: null, level: 0 },
      { id: 8, type: "tax", icon: "💸", name: "마을 세금", price: "-500원", cost: 500 },
      { id: 9, type: "stock", icon: "📈", name: "도토리 거래소", price: "주식 매매", cost: 0 },
      { id: 10, type: "chance", icon: "🔑", name: "황금열쇠", price: "찬스 카드", cost: 0 },
      { id: 11, type: "estate", corpId: "acorn", icon: "🌻", name: "해바라기 농장", price: "1,500원", cost: 1500, ownerId: null, level: 0 },

      { id: 12, type: "corner", sub: "quiz", icon: "🧠", name: "경제 퀴즈 광장", price: "정답 보너스", cost: 0 },
      { id: 13, type: "estate", corpId: "honey", icon: "🍰", name: "곰돌이 베이커리", price: "1,600원", cost: 1600, ownerId: null, level: 0 },
      { id: 14, type: "tax", icon: "🤝", name: "숲속 사랑 기부", price: "-300원", cost: 300 },
      { id: 15, type: "stock", icon: "📈", name: "당근 거래소", price: "주식 매매", cost: 0 },
      { id: 16, type: "chance", icon: "🔑", name: "황금열쇠", price: "찬스 카드", cost: 0 },
      { id: 17, type: "estate", corpId: "carrot", icon: "🚂", name: "토끼 기차역", price: "2,400원", cost: 2400, ownerId: null, level: 0 },
      { id: 18, type: "corner", sub: "forum", icon: "🌐", name: "세계 경제 포럼", price: "이동 찬스", cost: 0 },

      { id: 19, type: "estate", corpId: "ice", icon: "🏔️", name: "펭귄 스키장", price: "2,600원", cost: 2600, ownerId: null, level: 0 },
      { id: 20, type: "tax", icon: "💸", name: "환경 보호 세금", price: "-400원", cost: 400 },
      { id: 21, type: "stock", icon: "📈", name: "빙하 거래소", price: "주식 매매", cost: 0 },
      { id: 22, type: "chance", icon: "🔑", name: "황금열쇠", price: "찬스 카드", cost: 0 },
      { id: 23, type: "tax", icon: "🤝", name: "숲속 장학금 기부", price: "-300원", cost: 300 },
    ];
  }

  const RZ_FACE_ROTATIONS = {
    1: { x: 0, y: 0 },
    2: { x: 0, y: -90 },
    3: { x: -90, y: 0 },
    4: { x: 90, y: 0 },
    5: { x: 0, y: 90 },
    6: { x: 0, y: 180 },
  };

  const RZ_PIP_LAYOUT = {
    1: [5],
    2: [1, 9],
    3: [1, 5, 9],
    4: [1, 3, 7, 9],
    5: [1, 3, 5, 7, 9],
    6: [1, 3, 4, 6, 7, 9],
  };

  function getRzFacingByPos(pos) {
    return pos >= 12 ? -1 : 1;
  }

  function renderRzDiceCubeHtml(diceDomId, value, spinCount, isLeft) {
    const rot = RZ_FACE_ROTATIONS[value] || RZ_FACE_ROTATIONS[1];
    const baseSpin = (spinCount || 1) * 1080;
    const extraY = isLeft ? baseSpin : -baseSpin;
    const tx = baseSpin + rot.x;
    const ty = extraY + rot.y;
    const facesHtml = [1, 2, 3, 4, 5, 6]
      .map((faceNum) => {
        const activeCells = RZ_PIP_LAYOUT[faceNum];
        const cells = [];
        for (let cell = 1; cell <= 9; cell += 1) {
          cells.push(activeCells.includes(cell) ? '<span class="rz-pip"></span>' : "<span></span>");
        }
        return `<div class="rz-dice-face face-${faceNum}">${cells.join("")}</div>`;
      })
      .join("");
    return `
      <div class="rz-dice-cube" id="${diceDomId}" style="transform: rotateX(${tx}deg) rotateY(${ty}deg);">
        ${facesHtml}
      </div>
    `;
  }

  function triggerRzDiceThrow(d1, d2) {
    richZooState.dice = [d1, d2];
    richZooState.diceSpinCount = (richZooState.diceSpinCount || 1) + 1;
    richZooState.rolling = true;
    const root = document.getElementById("richZooRoot");
    const bounce1 = root ? root.querySelector("#rzDiceBounce1") : null;
    const bounce2 = root ? root.querySelector("#rzDiceBounce2") : null;
    const slot1 = root ? root.querySelector("#rzDiceSlot1") : null;
    const slot2 = root ? root.querySelector("#rzDiceSlot2") : null;
    const cube1 = root ? root.querySelector("#rzDiceCube1") : null;
    const cube2 = root ? root.querySelector("#rzDiceCube2") : null;
    const sumEl = root ? root.querySelector("#rzDiceSumPill") : null;

    if (bounce1 && bounce2 && slot1 && slot2 && cube1 && cube2) {
      bounce1.classList.remove("rolling-a");
      bounce2.classList.remove("rolling-b");
      slot1.classList.remove("rolling-a");
      slot2.classList.remove("rolling-b");
      void bounce1.offsetWidth;
      bounce1.classList.add("rolling-a");
      bounce2.classList.add("rolling-b");
      slot1.classList.add("rolling-a");
      slot2.classList.add("rolling-b");

      const baseSpin = richZooState.diceSpinCount * 1080;
      const r1 = RZ_FACE_ROTATIONS[d1] || RZ_FACE_ROTATIONS[1];
      const r2 = RZ_FACE_ROTATIONS[d2] || RZ_FACE_ROTATIONS[1];
      cube1.style.transform = `rotateX(${baseSpin + r1.x}deg) rotateY(${baseSpin + r1.y}deg)`;
      cube2.style.transform = `rotateX(${baseSpin + r2.x}deg) rotateY(${-baseSpin + r2.y}deg)`;
      if (sumEl) sumEl.innerHTML = `= <strong>${d1 + d2}칸</strong>`;
    } else {
      renderRichZooUI();
    }
  }

  // 4등신(1:4 비율, viewBox="0 0 80 128") 전신 동물 캐릭터 SVG 5종 (머리·몸통·팔·다리)
  function getRzCharacterSvg(tokenId, widthPx) {
    const w = widthPx || 36;
    const h = Math.round((w * 128) / 80);

    if (tokenId === "fox") {
      return `
        <svg viewBox="0 0 80 128" width="${w}" height="${h}" aria-label="여우">
          <ellipse cx="40" cy="121" rx="22" ry="5" fill="rgba(15,23,42,0.2)"/>
          <ellipse cx="40" cy="118" rx="18" ry="4" fill="#fed7aa" stroke="#ea580c" stroke-width="1.5"/>
          <path d="M53 68 Q71 62 67 84 Q60 92 49 81 Z" fill="#f97316" stroke="#c2410c" stroke-width="1.4"/>
          <path d="M62 68 Q67 66 66 76 Q61 77 58 72 Z" fill="#fff7ed"/>
          <g class="rz-char-leg-l">
            <rect x="28" y="79" width="10" height="27" rx="4.5" fill="#c2410c"/>
            <rect x="24" y="102" width="15" height="12" rx="5.5" fill="#1e293b" stroke="#0f172a" stroke-width="1.3"/>
          </g>
          <g class="rz-char-leg-r">
            <rect x="42" y="79" width="10" height="27" rx="4.5" fill="#c2410c"/>
            <rect x="41" y="102" width="15" height="12" rx="5.5" fill="#1e293b" stroke="#0f172a" stroke-width="1.3"/>
          </g>
          <rect x="24" y="42" width="32" height="40" rx="12" fill="#fb923c" stroke="#c2410c" stroke-width="1.6"/>
          <ellipse cx="40" cy="63" rx="10" ry="15" fill="#fff7ed"/>
          <rect x="25" y="42" width="30" height="7" rx="3.5" fill="#38bdf8"/>
          <g class="rz-char-arm-l">
            <rect x="13" y="46" width="11" height="26" rx="5.5" fill="#f97316" stroke="#c2410c" stroke-width="1.4"/>
            <circle cx="18.5" cy="72" r="4.5" fill="#fff7ed" stroke="#c2410c" stroke-width="1.2"/>
          </g>
          <g class="rz-char-arm-r">
            <rect x="56" y="46" width="11" height="26" rx="5.5" fill="#f97316" stroke="#c2410c" stroke-width="1.4"/>
            <circle cx="61.5" cy="72" r="4.5" fill="#fff7ed" stroke="#c2410c" stroke-width="1.2"/>
          </g>
          <polygon points="22,22 17,6 32,14" fill="#f97316" stroke="#c2410c" stroke-width="1.5"/>
          <polygon points="58,22 63,6 48,14" fill="#f97316" stroke="#c2410c" stroke-width="1.5"/>
          <polygon points="21,19 20,10 29,15" fill="#fed7aa"/>
          <polygon points="59,19 60,10 51,15" fill="#fed7aa"/>
          <ellipse cx="40" cy="26" rx="16.5" ry="14" fill="#f97316" stroke="#c2410c" stroke-width="1.6"/>
          <path d="M25 28 Q40 41 55 28 Q47 39 40 39 Q33 39 25 28 Z" fill="#fff7ed"/>
          <ellipse cx="34" cy="24" rx="2.7" ry="3.1" fill="#0f172a"/><circle cx="33" cy="22.8" r="1" fill="#ffffff"/><circle cx="35" cy="25.2" r="0.6" fill="#ffffff"/><ellipse cx="46" cy="24" rx="2.7" ry="3.1" fill="#0f172a"/><circle cx="45" cy="22.8" r="1" fill="#ffffff"/><circle cx="47" cy="25.2" r="0.6" fill="#ffffff"/><ellipse cx="29" cy="28" rx="2.5" ry="1.4" fill="rgba(244,63,94,0.35)"/><ellipse cx="51" cy="28" rx="2.5" ry="1.4" fill="rgba(244,63,94,0.35)"/>
          <polygon points="38,29 42,29 40,32" fill="#0f172a"/>
          <path d="M37 34 Q40 37 43 34" fill="none" stroke="#9a3412" stroke-width="1.6" stroke-linecap="round"/>
        </svg>
      `;
    }

    if (tokenId === "bear") {
      return `
        <svg viewBox="0 0 80 128" width="${w}" height="${h}" aria-label="곰">
          <ellipse cx="40" cy="121" rx="22" ry="5" fill="rgba(15,23,42,0.2)"/>
          <ellipse cx="40" cy="118" rx="18" ry="4" fill="#fde68a" stroke="#92400e" stroke-width="1.5"/>
          <g class="rz-char-leg-l">
            <rect x="27" y="79" width="11" height="27" rx="5" fill="#1e40af"/>
            <rect x="23" y="102" width="16" height="12" rx="5.5" fill="#78350f" stroke="#451a03" stroke-width="1.3"/>
          </g>
          <g class="rz-char-leg-r">
            <rect x="42" y="79" width="11" height="27" rx="5" fill="#1e40af"/>
            <rect x="41" y="102" width="16" height="12" rx="5.5" fill="#78350f" stroke="#451a03" stroke-width="1.3"/>
          </g>
          <rect x="23" y="42" width="34" height="40" rx="12" fill="#a16207" stroke="#78350f" stroke-width="1.6"/>
          <rect x="25" y="54" width="30" height="28" rx="9" fill="#2563eb" stroke="#1e40af" stroke-width="1.4"/>
          <rect x="29" y="42" width="5" height="14" rx="2" fill="#3b82f6"/>
          <rect x="46" y="42" width="5" height="14" rx="2" fill="#3b82f6"/>
          <circle cx="40" cy="65" r="4.5" fill="#fde047"/>
          <g class="rz-char-arm-l">
            <rect x="12" y="46" width="11" height="26" rx="5.5" fill="#a16207" stroke="#78350f" stroke-width="1.4"/>
            <circle cx="17.5" cy="72" r="4.5" fill="#fde68a" stroke="#78350f" stroke-width="1.2"/>
          </g>
          <g class="rz-char-arm-r">
            <rect x="57" y="46" width="11" height="26" rx="5.5" fill="#a16207" stroke="#78350f" stroke-width="1.4"/>
            <circle cx="62.5" cy="72" r="4.5" fill="#fde68a" stroke="#78350f" stroke-width="1.2"/>
          </g>
          <circle cx="24" cy="14" r="6.5" fill="#a16207" stroke="#78350f" stroke-width="1.5"/>
          <circle cx="56" cy="14" r="6.5" fill="#a16207" stroke="#78350f" stroke-width="1.5"/>
          <circle cx="24" cy="14" r="3.2" fill="#fde68a"/>
          <circle cx="56" cy="14" r="3.2" fill="#fde68a"/>
          <ellipse cx="40" cy="26" rx="16.5" ry="14" fill="#b45309" stroke="#78350f" stroke-width="1.6"/>
          <ellipse cx="40" cy="31" rx="7.5" ry="5.5" fill="#fef3c7"/>
          <ellipse cx="33.5" cy="23.5" rx="2.7" ry="3.1" fill="#0f172a"/><circle cx="32.6" cy="22.3" r="1" fill="#ffffff"/><ellipse cx="46.5" cy="23.5" rx="2.7" ry="3.1" fill="#0f172a"/><circle cx="45.6" cy="22.3" r="1" fill="#ffffff"/><ellipse cx="28.5" cy="28" rx="2.5" ry="1.4" fill="rgba(244,63,94,0.32)"/><ellipse cx="51.5" cy="28" rx="2.5" ry="1.4" fill="rgba(244,63,94,0.32)"/>
          <ellipse cx="40" cy="29.5" rx="3" ry="2" fill="#451a03"/>
          <path d="M37 33 Q40 36 43 33" fill="none" stroke="#451a03" stroke-width="1.5" stroke-linecap="round"/>
        </svg>
      `;
    }

    if (tokenId === "rabbit") {
      return `
        <svg viewBox="0 0 80 128" width="${w}" height="${h}" aria-label="토끼">
          <ellipse cx="40" cy="121" rx="22" ry="5" fill="rgba(15,23,42,0.2)"/>
          <ellipse cx="40" cy="118" rx="18" ry="4" fill="#fbcfe8" stroke="#db2777" stroke-width="1.5"/>
          <g class="rz-char-leg-l">
            <rect x="29" y="80" width="9" height="26" rx="4.5" fill="#fff1f2" stroke="#f472b6" stroke-width="1.2"/>
            <ellipse cx="32.5" cy="109" rx="7.5" ry="5" fill="#ec4899" stroke="#be185d" stroke-width="1.3"/>
          </g>
          <g class="rz-char-leg-r">
            <rect x="42" y="80" width="9" height="26" rx="4.5" fill="#fff1f2" stroke="#f472b6" stroke-width="1.2"/>
            <ellipse cx="47.5" cy="109" rx="7.5" ry="5" fill="#ec4899" stroke="#be185d" stroke-width="1.3"/>
          </g>
          <path d="M26 44 L54 44 L59 82 L21 82 Z" fill="#f472b6" stroke="#db2777" stroke-width="1.6"/>
          <circle cx="40" cy="54" r="4" fill="#fde047"/>
          <g class="rz-char-arm-l">
            <rect x="13" y="47" width="10" height="25" rx="5" fill="#ffffff" stroke="#ec4899" stroke-width="1.3"/>
            <circle cx="18" cy="72" r="4.2" fill="#fbcfe8"/>
          </g>
          <g class="rz-char-arm-r">
            <rect x="57" y="47" width="10" height="25" rx="5" fill="#ffffff" stroke="#ec4899" stroke-width="1.3"/>
            <circle cx="62" cy="72" r="4.2" fill="#fbcfe8"/>
          </g>
          <rect x="26" y="4" width="9" height="22" rx="4.5" fill="#ffffff" stroke="#ec4899" stroke-width="1.5"/>
          <rect x="45" y="4" width="9" height="22" rx="4.5" fill="#ffffff" stroke="#ec4899" stroke-width="1.5"/>
          <rect x="28.5" y="7" width="4" height="14" rx="2" fill="#fbcfe8"/>
          <rect x="47.5" y="7" width="4" height="14" rx="2" fill="#fbcfe8"/>
          <ellipse cx="40" cy="30" rx="15.5" ry="13.5" fill="#ffffff" stroke="#ec4899" stroke-width="1.6"/>
          <circle cx="31" cy="33" r="3" fill="#fbcfe8"/>
          <circle cx="49" cy="33" r="3" fill="#fbcfe8"/>
          <ellipse cx="34.5" cy="29" rx="2.7" ry="3.1" fill="#0f172a"/><circle cx="33.6" cy="27.8" r="1" fill="#ffffff"/><ellipse cx="45.5" cy="29" rx="2.7" ry="3.1" fill="#0f172a"/><circle cx="44.6" cy="27.8" r="1" fill="#ffffff"/>
          <ellipse cx="40" cy="33" rx="2.2" ry="1.6" fill="#ec4899"/>
          <path d="M37 36 Q40 39 43 36" fill="none" stroke="#db2777" stroke-width="1.5" stroke-linecap="round"/>
        </svg>
      `;
    }

    if (tokenId === "penguin") {
      return `
        <svg viewBox="0 0 80 128" width="${w}" height="${h}" aria-label="펭귄">
          <ellipse cx="40" cy="121" rx="22" ry="5" fill="rgba(15,23,42,0.2)"/>
          <ellipse cx="40" cy="118" rx="18" ry="4" fill="#bae6fd" stroke="#0284c7" stroke-width="1.5"/>
          <g class="rz-char-leg-l">
            <rect x="29" y="81" width="9" height="24" rx="4" fill="#1e293b"/>
            <ellipse cx="32" cy="108" rx="8.5" ry="5" fill="#f97316" stroke="#c2410c" stroke-width="1.3"/>
          </g>
          <g class="rz-char-leg-r">
            <rect x="42" y="81" width="9" height="24" rx="4" fill="#1e293b"/>
            <ellipse cx="48" cy="108" rx="8.5" ry="5" fill="#f97316" stroke="#c2410c" stroke-width="1.3"/>
          </g>
          <rect x="23" y="42" width="34" height="41" rx="14" fill="#1e293b" stroke="#0f172a" stroke-width="1.6"/>
          <ellipse cx="40" cy="64" rx="12" ry="16" fill="#f8fafc"/>
          <rect x="24" y="41" width="32" height="8" rx="4" fill="#38bdf8" stroke="#0284c7" stroke-width="1.2"/>
          <g class="rz-char-arm-l">
            <path d="M23 47 Q10 58 16 74 Q22 72 24 58 Z" fill="#1e293b" stroke="#0f172a" stroke-width="1.3"/>
          </g>
          <g class="rz-char-arm-r">
            <path d="M57 47 Q70 58 64 74 Q58 72 56 58 Z" fill="#1e293b" stroke="#0f172a" stroke-width="1.3"/>
          </g>
          <circle cx="40" cy="26" r="15.5" fill="#1e293b" stroke="#0f172a" stroke-width="1.6"/>
          <path d="M28 24 Q34 19 40 24 Q46 19 52 24 Q52 38 40 39 Q28 38 28 24 Z" fill="#ffffff"/>
          <circle cx="34.5" cy="26" r="2.2" fill="#0f172a"/>
          <circle cx="45.5" cy="26" r="2.2" fill="#0f172a"/>
          <polygon points="36,30 44,30 40,35" fill="#f59e0b" stroke="#b45309" stroke-width="1.1"/>
        </svg>
      `;
    }

    // tiger
    return `
      <svg viewBox="0 0 80 128" width="${w}" height="${h}" aria-label="호랑이">
        <ellipse cx="40" cy="121" rx="22" ry="5" fill="rgba(15,23,42,0.2)"/>
        <ellipse cx="40" cy="118" rx="18" ry="4" fill="#fde047" stroke="#ca8a04" stroke-width="1.5"/>
        <path d="M53 71 Q70 67 66 86" fill="none" stroke="#f59e0b" stroke-width="5.5" stroke-linecap="round"/>
        <g class="rz-char-leg-l">
          <rect x="28" y="79" width="10" height="27" rx="4.5" fill="#d97706"/>
          <rect x="24" y="102" width="15" height="12" rx="5.5" fill="#dc2626" stroke="#991b1b" stroke-width="1.3"/>
        </g>
        <g class="rz-char-leg-r">
          <rect x="42" y="79" width="10" height="27" rx="4.5" fill="#d97706"/>
          <rect x="41" y="102" width="15" height="12" rx="5.5" fill="#dc2626" stroke="#991b1b" stroke-width="1.3"/>
        </g>
        <rect x="24" y="42" width="32" height="40" rx="12" fill="#f59e0b" stroke="#b45309" stroke-width="1.6"/>
        <rect x="26" y="44" width="28" height="28" rx="8" fill="#fef08a"/>
        <path d="M27 52 L35 52 M45 52 L53 52 M27 60 L34 60 M46 60 L53 60" stroke="#78350f" stroke-width="2" stroke-linecap="round"/>
        <g class="rz-char-arm-l">
          <rect x="13" y="46" width="11" height="26" rx="5.5" fill="#f59e0b" stroke="#b45309" stroke-width="1.4"/>
          <circle cx="18.5" cy="72" r="4.5" fill="#fef3c7" stroke="#b45309" stroke-width="1.2"/>
        </g>
        <g class="rz-char-arm-r">
          <rect x="56" y="46" width="11" height="26" rx="5.5" fill="#f59e0b" stroke="#b45309" stroke-width="1.4"/>
          <circle cx="61.5" cy="72" r="4.5" fill="#fef3c7" stroke="#b45309" stroke-width="1.2"/>
        </g>
        <circle cx="25" cy="14" r="6" fill="#f59e0b" stroke="#b45309" stroke-width="1.5"/>
        <circle cx="55" cy="14" r="6" fill="#f59e0b" stroke="#b45309" stroke-width="1.5"/>
        <ellipse cx="40" cy="26" rx="16.5" ry="14" fill="#f59e0b" stroke="#b45309" stroke-width="1.6"/>
        <path d="M36 14 L44 14 M38 18 L42 18 M25 24 L30 24 M50 24 L55 24" stroke="#78350f" stroke-width="2" stroke-linecap="round"/>
        <ellipse cx="40" cy="32" rx="8" ry="5.5" fill="#fffbeb"/>
        <circle cx="34" cy="24" r="2.2" fill="#0f172a"/>
        <circle cx="46" cy="24" r="2.2" fill="#0f172a"/>
        <polygon points="38,29 42,29 40,32" fill="#dc2626"/>
        <path d="M36 34 Q40 37 44 34" fill="none" stroke="#78350f" stroke-width="1.6" stroke-linecap="round"/>
      </svg>
    `;
  }

  const GROUP_TOKENS = [
    { id: "fox", emoji: "🦊", name: "여우", colorClass: "token-fox", flagClass: "flag-fox", flagColorName: "코랄주황 깃발" },
    { id: "bear", emoji: "🐻", name: "곰", colorClass: "token-bear", flagClass: "flag-bear", flagColorName: "초코갈색 깃발" },
    { id: "rabbit", emoji: "🐰", name: "토끼", colorClass: "token-rabbit", flagClass: "flag-rabbit", flagColorName: "분홍 깃발" },
    { id: "penguin", emoji: "🐧", name: "펭귄", colorClass: "token-penguin", flagClass: "flag-penguin", flagColorName: "하늘파랑 깃발" },
    { id: "tiger", emoji: "🐯", name: "호랑이", colorClass: "token-tiger", flagClass: "flag-tiger", flagColorName: "황금주황 깃발" },
  ];

  const MIN_RZ_GROUP = 2;
  const MAX_RZ_GROUP = 5;

  const richZooState = {
    initialized: false,
    screen: "lobby", // "lobby" | "solo" | "group_lobby" | "group_play"
    selectedSoloTokenId: "fox",
    showSoloCharModal: false,
    tiles: createInitialTiles(),
    stockPrices: createInitialStockPrices(),
    stockDiffs: createEmptyStocks(),
    turnIndex: 0,
    round: 1,
    finished: false,
    finishReason: "",
    barAnimReady: false,
    busy: false,
    rolling: false,
    dice: [1, 1],
    diceSpinCount: 1,
    hoppingPlayerId: null,
    noticeBanner: "🎲 내 차례예요! 주사위를 굴려 숲속 부자 마을을 탐험해 보세요.",
    logs: [],
    players: [],
    activeModal: null,
    modalResolver: null,
    group: {
      code: "",
      isHost: false,
      joined: false,
      copied: false,
      statusMsg: "",
      errorMsg: "",
      members: [], // [{ userId, nickname, tokenId, isReady, joinedAt }]
      channel: null,
      status: "waiting", // "waiting" | "playing"
    },
  };

  function getRzInviteUrl(code) {
    return `${window.location.origin}/?rich_zoo_room=${encodeURIComponent(code)}`;
  }

  function leaveRzGroupChannel() {
    if (richZooState.group.channel && window.sbClient) {
      try {
        window.sbClient.removeChannel(richZooState.group.channel);
      } catch (e) {}
    }
    richZooState.group.channel = null;
    richZooState.group.joined = false;
    richZooState.group.members = [];
    richZooState.group.status = "waiting";
    richZooState.group.statusMsg = "";
    richZooState.group.errorMsg = "";
    richZooState.group.copied = false;
  }

  function broadcastRzState(eventType, extraPayload) {
    const g = richZooState.group;
    if (!g.channel) return;
    try {
      g.channel.send({
        type: "broadcast",
        event: eventType,
        payload: {
          status: g.status,
          tiles: richZooState.tiles,
          stockPrices: richZooState.stockPrices,
          stockDiffs: richZooState.stockDiffs,
          players: richZooState.players,
          turnIndex: richZooState.turnIndex,
          round: richZooState.round,
          finished: richZooState.finished,
          finishReason: richZooState.finishReason,
          noticeBanner: richZooState.noticeBanner,
          logs: richZooState.logs,
          ...(extraPayload || {}),
        },
      });
    } catch (e) {}
  }

  async function syncRzPresence() {
    const g = richZooState.group;
    const prof = getAuthUserInfo();
    if (!g.channel || !prof.id) return;
    const me = g.members.find((m) => m.userId === prof.id);
    if (!me) return;
    try {
      await g.channel.track(me);
    } catch (e) {}
  }

  function applyIncomingBoardSnapshot(p) {
    if (!p) return;
    if (Array.isArray(p.tiles)) richZooState.tiles = p.tiles;
    if (p.stockPrices) richZooState.stockPrices = p.stockPrices;
    if (p.stockDiffs) richZooState.stockDiffs = p.stockDiffs;
    if (Array.isArray(p.players)) richZooState.players = p.players;
    if (typeof p.turnIndex === "number") richZooState.turnIndex = p.turnIndex;
    if (typeof p.round === "number") richZooState.round = p.round;
    if (typeof p.finished === "boolean") {
      const wasFinished = richZooState.finished;
      richZooState.finished = p.finished;
      richZooState.finishReason = p.finishReason || "";
      if (p.finished && !wasFinished) {
        triggerFinalBarAnimation();
      }
    }
    if (p.noticeBanner) richZooState.noticeBanner = p.noticeBanner;
    if (Array.isArray(p.logs)) richZooState.logs = p.logs;
    if (p.status === "playing") {
      richZooState.group.status = "playing";
      richZooState.screen = "group_play";
    }
    renderRichZooUI();
  }

  async function animateRemoteDiceAndHop(payload) {
    if (!payload) return;
    const { turnIdx, d1, d2 } = payload;
    const p = richZooState.players[turnIdx];
    if (!p) return;
    richZooState.busy = true;
    RichZooSound.playDiceRoll();
    triggerRzDiceThrow(d1, d2);
    await sleep(1020);
    richZooState.rolling = false;
    richZooState.hoppingPlayerId = p.id;
    const steps = d1 + d2;
    for (let s = 0; s < steps; s += 1) {
      p.pos = (p.pos + 1) % TOTAL_TILES;
      p.facing = getRzFacingByPos(p.pos);
      RichZooSound.playStepHop();
      renderRichZooUI();
      await sleep(210);
    }
    richZooState.hoppingPlayerId = null;
    richZooState.busy = false;
    renderRichZooUI();
  }

  function connectRzRealtimeRoom(code, isHost) {
    const cleanCode = String(code || "").trim().toUpperCase();
    if (!cleanCode || cleanCode.length !== 6) {
      richZooState.group.errorMsg = "6자리 방 코드(예: RZ4821)를 입력해 주세요!";
      renderRichZooUI();
      return;
    }

    const prof = getAuthUserInfo();
    if (!prof.loggedIn || !window.sbClient) {
      try {
        sessionStorage.setItem("rich_zoo_pending_room", cleanCode);
      } catch (e) {}
      richZooState.group.code = cleanCode;
      richZooState.group.errorMsg = `방(${cleanCode})에 입장하려면 먼저 Google 로그인을 해주세요!`;
      renderRichZooUI();
      return;
    }

    leaveRzGroupChannel();
    const g = richZooState.group;
    g.code = cleanCode;
    g.isHost = Boolean(isHost);
    g.joined = true;
    g.status = "waiting";

    const meMember = {
      userId: prof.id,
      nickname: prof.name,
      tokenId: isHost ? "fox" : "",
      isReady: false,
      isHost: Boolean(isHost),
      joinedAt: new Date().toISOString(),
    };
    g.members = [meMember];
    g.statusMsg = isHost
      ? `방(${cleanCode})이 열렸어요! QR코드나 링크를 친구들에게 공유해 주세요.`
      : `방(${cleanCode})에 입장했어요! 동물 말을 고르고 [준비 완료]를 눌러 주세요.`;

    try {
      sessionStorage.removeItem("rich_zoo_pending_room");
    } catch (e) {}

    const ch = window.sbClient.channel(`rich_zoo_live_${cleanCode}`, {
      config: { presence: { key: prof.id } },
    });

    ch.on("presence", { event: "sync" }, () => {
      const st = ch.presenceState();
      const list = [];
      Object.keys(st).forEach((k) => {
        if (st[k] && st[k].length) list.push(st[k][0]);
      });
      list.sort((a, b) => String(a.joinedAt || "").localeCompare(String(b.joinedAt || "")));
      if (list.length > MAX_RZ_GROUP && !list.slice(0, MAX_RZ_GROUP).some((m) => m.userId === prof.id)) {
        leaveRzGroupChannel();
        g.errorMsg = `앗! 이 방은 최대 ${MAX_RZ_GROUP}명까지만 입장할 수 있어요.`;
        renderRichZooUI();
        return;
      }
      if (list.length) {
        g.members = list;
        renderRichZooUI();
      }
    });

    ch.on("broadcast", { event: "rz_state_sync" }, (msg) => {
      if (msg && msg.payload) {
        applyIncomingBoardSnapshot(msg.payload);
      }
    });

    ch.on("broadcast", { event: "rz_dice_rolled" }, (msg) => {
      if (msg && msg.payload && msg.payload.rollerId !== prof.id) {
        animateRemoteDiceAndHop(msg.payload);
      }
    });

    ch.on("broadcast", { event: "rz_request_state" }, () => {
      if (g.isHost && g.status === "playing") {
        broadcastRzState("rz_state_sync");
      }
    });

    ch.subscribe(async (status) => {
      if (status === "SUBSCRIBED") {
        await ch.track(meMember);
        if (!isHost) {
          ch.send({ type: "broadcast", event: "rz_request_state", payload: {} });
        }
      }
    });

    g.channel = ch;
    renderRichZooUI();
  }

  async function startGroupRichZooGame() {
    const g = richZooState.group;
    if (!g.isHost || g.members.length < MIN_RZ_GROUP || g.members.length > MAX_RZ_GROUP) return;
    const allReady = g.members.every((m) => m.isReady && m.tokenId);
    if (!allReady) return;

    richZooState.tiles = createInitialTiles();
    richZooState.stockPrices = createInitialStockPrices();
    richZooState.stockDiffs = createEmptyStocks();
    richZooState.turnIndex = 0;
    richZooState.round = 1;
    richZooState.finished = false;
    richZooState.finishReason = "";
    richZooState.barAnimReady = false;
    richZooState.busy = false;
    richZooState.rolling = false;
    richZooState.dice = [1, 1];
    richZooState.hoppingPlayerId = null;
    richZooState.activeModal = null;

    richZooState.players = g.members.map((m) => {
      const tok = GROUP_TOKENS.find((t) => t.id === m.tokenId) || GROUP_TOKENS[0];
      return {
        id: m.userId,
        tokenId: tok.id,
        facing: 1,
        emoji: tok.emoji,
        name: m.nickname,
        badge: m.isHost ? "방장" : "친구",
        isAi: false,
        colorClass: tok.colorClass,
        flagClass: tok.flagClass,
        flagColorName: tok.flagColorName,
        pos: 0,
        cash: 10000,
        estateValue: 0,
        estateCount: 0,
        stocks: createEmptyStocks(),
        stockValue: 0,
        skipTurns: 0,
        teleportTickets: 0,
        quizCorrectCount: 0,
      };
    });

    const firstP = richZooState.players[0];
    richZooState.noticeBanner = `🎲 ${firstP.emoji} ${firstP.name}님 차례예요! 주사위를 굴려 주세요.`;
    richZooState.logs = [`🏁 모둠 대모험 시작! (${richZooState.players.length}명 참가)`];
    g.status = "playing";
    richZooState.screen = "group_play";

    broadcastRzState("rz_state_sync");
    renderRichZooUI();
  }

  function getGridPos(index) {
    if (index <= 6) return { row: 1, col: index + 1 };
    if (index <= 11) return { row: index - 5, col: 7 };
    if (index <= 18) return { row: 7, col: 7 - (index - 12) };
    return { row: 7 - (index - 18), col: 1 };
  }

  function getAuthUserInfo() {
    const user = window.sbUser || null;
    if (!user) return { loggedIn: false, id: "", name: "나 (꼬마 부자)", avatar: "" };
    const meta = user.user_metadata || {};
    const name =
      (meta.full_name && String(meta.full_name).trim()) ||
      (meta.name && String(meta.name).trim()) ||
      (user.email ? String(user.email).split("@")[0] : "나 (꼬마 부자)");
    return {
      loggedIn: true,
      id: user.id,
      name,
      avatar: meta.avatar_url || meta.picture || "",
    };
  }

  function createInitialPlayers(chosenTokenId) {
    const prof = getAuthUserInfo();
    const pickId = chosenTokenId || richZooState.selectedSoloTokenId || "fox";
    const myTok = GROUP_TOKENS.find((t) => t.id === pickId) || GROUP_TOKENS[0];
    const aiPool = GROUP_TOKENS.filter((t) => t.id !== myTok.id).sort(() => Math.random() - 0.5).slice(0, 3);

    const buildPlayer = (id, tok, name, badge, isAi) => ({
      id,
      tokenId: tok.id,
      facing: 1,
      emoji: tok.emoji,
      name,
      badge,
      isAi,
      colorClass: tok.colorClass,
      flagClass: tok.flagClass,
      flagColorName: tok.flagColorName,
      pos: 0,
      cash: 10000,
      estateValue: 0,
      estateCount: 0,
      stocks: createEmptyStocks(),
      stockValue: 0,
      skipTurns: 0,
      teleportTickets: 0,
      quizCorrectCount: 0,
    });

    return [
      buildPlayer("p1", myTok, prof.loggedIn ? `${prof.name} (나)` : `${myTok.name} (나)`, "PLAYER", false),
      ...aiPool.map((tok, idx) => buildPlayer(`p${idx + 2}`, tok, tok.name, `AI ${idx + 1}`, true)),
    ];
  }

  function getUpgradeCost(tile) {
    return Math.max(300, Math.round((tile.cost * 0.5) / 100) * 100);
  }

  function getTollAmount(tile) {
    const mult = tile.level === 3 ? 1.0 : tile.level === 2 ? 0.6 : 0.3;
    const fest = tile.festivalMult ? Number(tile.festivalMult) : 1;
    return Math.max(200, Math.round((tile.cost * mult * fest) / 100) * 100);
  }

  function rollDiceWithGauge(zone) {
    // zone: "low" (단기 스윙 2~5), "mid" (균형 추세 6~8), "high" (모멘텀 점프 9~12)
    if (zone === "low" && Math.random() < 0.75) {
      return [Math.floor(Math.random() * 3) + 1, Math.floor(Math.random() * 3) + 1];
    }
    if (zone === "mid" && Math.random() < 0.75) {
      const pairs = [[2,4],[3,3],[3,4],[2,5],[4,4],[3,5],[2,6]];
      return pairs[Math.floor(Math.random() * pairs.length)];
    }
    if (zone === "high" && Math.random() < 0.75) {
      return [Math.floor(Math.random() * 3) + 4, Math.floor(Math.random() * 3) + 4];
    }
    return [Math.floor(Math.random() * 6) + 1, Math.floor(Math.random() * 6) + 1];
  }

  function getTakeoverCost(tile) {
    return Math.round((tile.cost * 1.5) / 100) * 100;
  }

  function getTileAssetValue(tile) {
    if (!tile || !tile.ownerId || tile.level <= 0) return 0;
    const upg = getUpgradeCost(tile);
    return tile.cost + (tile.level - 1) * upg;
  }

  function recalcAllStockStats() {
    richZooState.players.forEach((p) => {
      const st = p.stocks || createEmptyStocks();
      p.stockValue = STOCK_CORPS.reduce(
        (sum, c) => sum + Number(st[c.id] || 0) * Number(richZooState.stockPrices[c.id] || 1000),
        0
      );
    });
  }

  function getMajorStockHolder(corpId) {
    let maxSh = 0;
    let leaders = [];
    richZooState.players.forEach((p) => {
      const sh = Number((p.stocks && p.stocks[corpId]) || 0);
      if (sh > maxSh) {
        maxSh = sh;
        leaders = [p];
      } else if (sh === maxSh && sh > 0) {
        leaders.push(p);
      }
    });
    if (maxSh <= 0 || leaders.length !== 1) return null;
    return { owner: leaders[0], shares: maxSh };
  }

  // 어콰이어 시너지: 연관 부동산 매수/업그레이드 시 해당 기업 주가 10~20% 상승
  function triggerAcquireSynergy(tile, reasonLabel) {
    if (!tile || !tile.corpId) return;
    const corp = STOCK_CORPS.find((c) => c.id === tile.corpId);
    if (!corp) return;
    const oldP = Number(richZooState.stockPrices[corp.id] || 1000);
    const pct = 0.1 + Math.random() * 0.1; // 10~20%
    const rise = Math.max(100, Math.round((oldP * pct) / 100) * 100);
    richZooState.stockPrices[corp.id] = oldP + rise;
    richZooState.stockDiffs[corp.id] = rise;
    recalcAllStockStats();
    addLog(`📈 [어콰이어 시너지!] ${tile.name} ${reasonLabel} → ${corp.emoji} ${corp.name} 주가 +${formatWon(rise)}!`);
  }

  // 누군가 출발(0번) 칸 통과 시 각 기업 최대 주주에게 (보유 주식 수 × 200원) 배당 지급
  function payMajorShareholderDividends(passerName) {
    const payouts = [];
    STOCK_CORPS.forEach((c) => {
      const major = getMajorStockHolder(c.id);
      if (major && major.owner) {
        const div = major.shares * 200;
        major.owner.cash += div;
        payouts.push(`${c.emoji}${c.name}→${major.owner.emoji}(+${formatWon(div)})`);
      }
    });
    if (payouts.length) {
      addLog(`👑 [출발선 배당!] ${passerName} 통과 → ${payouts.join(", ")}`);
    }
  }

  function buyStockForPlayer(player, corpId) {
    const price = Number(richZooState.stockPrices[corpId] || 1000);
    if (!player || player.cash < price) return false;
    player.cash -= price;
    player.stocks[corpId] = Number(player.stocks[corpId] || 0) + 1;
    recalcAllStockStats();
    if (!player.isAi) RichZooSound.playCoin();
    return true;
  }

  function sellStockForPlayer(player, corpId) {
    const price = Number(richZooState.stockPrices[corpId] || 1000);
    if (!player || Number(player.stocks[corpId] || 0) <= 0) return false;
    player.stocks[corpId] -= 1;
    player.cash += price;
    recalcAllStockStats();
    if (!player.isAi) RichZooSound.playCoin();
    return true;
  }

  function recalcAllEstateStats() {
    richZooState.players.forEach((p) => {
      const owned = richZooState.tiles.filter((t) => t.type === "estate" && t.ownerId === p.id);
      p.estateCount = owned.length;
      p.estateValue = owned.reduce((sum, t) => sum + getTileAssetValue(t), 0);
    });
  }

  function triggerFinalBarAnimation() {
    richZooState.barAnimReady = false;
    RichZooSound.playEstateFanfare();
    setTimeout(() => {
      richZooState.barAnimReady = true;
      renderRichZooUI();
    }, 90);
  }

  function checkBankruptcy() {
    recalcAllEstateStats();
    recalcAllStockStats();
    const bankrupt = richZooState.players.find(
      (p) => p.cash <= 0 && p.estateCount === 0 && p.stockValue === 0
    );
    if (bankrupt) {
      richZooState.finished = true;
      richZooState.finishReason = `${bankrupt.emoji} ${bankrupt.name}님이 파산하여 게임이 종료되었습니다!`;
      addLog(`💥 ${richZooState.finishReason}`);
      triggerFinalBarAnimation();
      return true;
    }
    return false;
  }

  function finishByMaxTurns() {
    richZooState.finished = true;
    richZooState.finishReason = `${MAX_TURNS}턴 모험이 모두 종료되었습니다! 최종 자산을 결산합니다.`;
    addLog(`🏁 ${richZooState.finishReason}`);
    triggerFinalBarAnimation();
  }

  function resetRichZooGame() {
    if (richZooState.modalResolver) {
      richZooState.modalResolver();
      richZooState.modalResolver = null;
    }
    richZooState.activeModal = null;
    richZooState.tiles = createInitialTiles();
    richZooState.stockPrices = createInitialStockPrices();
    richZooState.stockDiffs = createEmptyStocks();
    richZooState.turnIndex = 0;
    richZooState.round = 1;
    richZooState.finished = false;
    richZooState.finishReason = "";
    richZooState.barAnimReady = false;
    richZooState.busy = false;
    richZooState.rolling = false;
    richZooState.dice = [1, 1];
    richZooState.hoppingPlayerId = null;
    richZooState.players = createInitialPlayers();
    richZooState.noticeBanner = "🎲 내 차례예요! 주사위를 굴려 숲속 부자 마을을 탐험해 보세요.";
    richZooState.logs = ["🏁 부자 동물원 대모험이 시작되었습니다! 모두 현금 10,000원으로 출발합니다."];
    renderRichZooUI();
  }

  function formatWon(n) {
    return Number(n || 0).toLocaleString("ko-KR") + "원";
  }

  function addLog(msg) {
    richZooState.logs.unshift(msg);
    if (richZooState.logs.length > 12) {
      richZooState.logs.length = 12;
    }
  }

  function sleep(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  function diceFaceEmoji(val) {
    const faces = ["", "⚀", "⚁", "⚂", "⚃", "⚄", "⚅"];
    return faces[val] || "🎲";
  }

  function openActionModal(modalData) {
    return new Promise((resolve) => {
      richZooState.activeModal = modalData;
      richZooState.modalResolver = resolve;
      renderRichZooUI();
    });
  }

  function closeActionModal() {
    richZooState.activeModal = null;
    const res = richZooState.modalResolver;
    richZooState.modalResolver = null;
    renderRichZooUI();
    if (typeof res === "function") res();
  }

  async function handleEstateLanding(player, tile) {
    // 1. 빈 땅인 경우
    if (!tile.ownerId) {
      if (!player.isAi) {
        await openActionModal({
          mode: "buy",
          tileId: tile.id,
        });
      } else if (player.cash >= tile.cost + 400) {
        player.cash -= tile.cost;
        tile.ownerId = player.id;
        tile.level = 1;
        recalcAllEstateStats();
        addLog(`🏠 ${player.emoji} ${player.name}: [${tile.name}] 매입 완료! (⛺ 1단계)`);
        triggerAcquireSynergy(tile, "매입");
        richZooState.noticeBanner = `🏠 ${player.emoji} ${player.name}님이 ${tile.name}을 사서 깃발을 꽂았어요!`;
      } else {
        addLog(`${player.emoji} ${player.name}: ${tile.name} 도착 (매수 보류)`);
      }
      return;
    }

    // 2. 본인 소유의 땅인 경우 -> 건물 업그레이드
    if (tile.ownerId === player.id) {
      if (tile.level >= 3) {
        addLog(`🏢 ${player.emoji} ${player.name}: 내 랜드마크 [${tile.name}]에 도착!`);
        richZooState.noticeBanner = `🏢 ${player.emoji} ${player.name}님의 멋진 랜드마크 ${tile.name}이에요!`;
        return;
      }
      const upgCost = getUpgradeCost(tile);
      if (!player.isAi) {
        await openActionModal({
          mode: "upgrade",
          tileId: tile.id,
        });
      } else if (player.cash >= upgCost + 400) {
        player.cash -= upgCost;
        tile.level += 1;
        recalcAllEstateStats();
        const b = BUILDING_LEVELS[tile.level];
        addLog(`🔨 ${player.emoji} ${player.name}: [${tile.name}] → ${b.icon} ${b.label} 업그레이드!`);
        triggerAcquireSynergy(tile, `${b.label} 업그레이드`);
        richZooState.noticeBanner = `🔨 ${player.emoji} ${player.name}님이 ${tile.name}을 ${b.label}로 업그레이드했어요!`;
      }
      return;
    }

    // 3. 다른 플레이어 소유의 땅인 경우 -> 통행료 지불 후 1.5배 인수 가능
    const owner = richZooState.players.find((p) => p.id === tile.ownerId);
    const toll = getTollAmount(tile);
    const paid = Math.min(player.cash, toll);
    player.cash -= paid;
    if (owner) owner.cash += paid;

    addLog(
      `💸 ${player.emoji} ${player.name}: ${owner ? owner.emoji + owner.name : ""}의 [${tile.name}](${
        BUILDING_LEVELS[tile.level].icon
      }) 통행료 -${formatWon(paid)} 지불!`
    );
    richZooState.noticeBanner = `💸 ${player.emoji} ${player.name}님이 ${tile.name} 통행료 ${formatWon(paid)}을 냈어요!`;
    renderRichZooUI();

    const takeoverCost = getTakeoverCost(tile);
    if (!player.isAi) {
      await openActionModal({
        mode: "takeover",
        tileId: tile.id,
        tollPaid: paid,
        ownerName: owner ? `${owner.emoji} ${owner.name}` : "상대방",
      });
    } else if (player.cash >= takeoverCost + 1200 && Math.random() < 0.4) {
      player.cash -= takeoverCost;
      if (owner) owner.cash += takeoverCost;
      tile.ownerId = player.id;
      recalcAllEstateStats();
      addLog(`🤝 ${player.emoji} ${player.name}: [${tile.name}] 1.5배(${formatWon(takeoverCost)})로 인수!`);
      richZooState.noticeBanner = `🤝 ${player.emoji} ${player.name}님이 ${tile.name}을 인수해 깃발을 바꿨어요!`;
    }
  }

  async function handleTileLanding(player) {
    const tile = richZooState.tiles[player.pos];
    if (!tile) return;

    if (tile.type === "estate") {
      await handleEstateLanding(player, tile);
      return;
    }

    if (tile.type === "tax" && tile.cost > 0) {
      const paid = Math.min(player.cash, tile.cost);
      player.cash -= paid;
      addLog(`${player.emoji} ${player.name}: [${tile.name}] 도착! -${formatWon(paid)} 납부`);
      richZooState.noticeBanner = `${player.emoji} ${player.name}님이 ${tile.name}에 도착해 ${formatWon(paid)}을 냈어요.`;
    } else if (tile.sub === "island") {
      player.skipTurns = 1;
      addLog(`${player.emoji} ${player.name}: 🏝️ 무인도 도착! 다음 1턴 휴식합니다.`);
      richZooState.noticeBanner = `🏝️ ${player.emoji} ${player.name}님이 무인도에 도착해 다음 턴을 쉬어요.`;
    } else if (tile.sub === "forum") {
      const myOwned = richZooState.tiles.filter((tl) => tl.type === "estate" && tl.ownerId === player.id);
      if (myOwned.length > 0) {
        const best = myOwned.sort((a, b) => b.cost - a.cost)[0];
        best.festivalMult = 2;
        addLog(`🎪 ${player.emoji} ${player.name}: 세계 경제 포럼! [${best.name}] 상권 호황 페스티벌(통행료 ×2) 개최!`);
        richZooState.noticeBanner = `🎪 [${best.name}]에 상권 호황 페스티벌(임대수익 ×2배)이 열렸어요!`;
      } else {
        addLog(`${player.emoji} ${player.name}: 🌐 세계 경제 포럼 도착!`);
        richZooState.noticeBanner = `🌐 ${player.emoji} ${player.name}님이 세계 경제 포럼에 참석했어요!`;
      }
    } else if (tile.sub === "quiz" || tile.type === "chance") {
      const label = tile.sub === "quiz" ? "🧠 경제 퀴즈 광장" : "🔑 황금열쇠 미션";
      if (!player.isAi) {
        addLog(`${player.emoji} ${player.name}: ${label} 도착! 융합 미션에 도전합니다!`);
        richZooState.noticeBanner = `${label}! 문제를 맞히면 상금 1,000원 또는 순간이동 티켓을 받아요!`;
        await openActionModal({
          mode: "quiz_mission",
          tileId: tile.id,
          title: label,
          quiz: createRandomQuizMission(),
        });
      } else {
        const aiWin = Math.random() < 0.6;
        if (aiWin) {
          player.cash += 1000;
          addLog(`${player.emoji} ${player.name}: ${label} 정답! 상금 +1,000원!`);
        } else {
          addLog(`${player.emoji} ${player.name}: ${label} 도전 (아쉽게 통과)`);
        }
      }
    } else if (tile.type === "stock") {
      addLog(`${player.emoji} ${player.name}: 📈 ${tile.name}에 도착!`);
      richZooState.noticeBanner = `📈 ${player.emoji} ${player.name}님이 ${tile.name}에 도착해 주식을 거래해요!`;
      if (!player.isAi) {
        await openActionModal({ mode: "stock_exchange", tileId: tile.id });
      } else {
        const pick = STOCK_CORPS[Math.floor(Math.random() * STOCK_CORPS.length)];
        if (player.cash >= (richZooState.stockPrices[pick.id] || 1000) + 500 && buyStockForPlayer(player, pick.id)) {
          addLog(`📈 ${player.emoji} ${player.name}: ${pick.emoji} ${pick.name} 1주 매수!`);
        }
      }
    } else {
      addLog(`${player.emoji} ${player.name}: 🚩 출발 칸에 도착!`);
    }
  }

  async function runSingleTurn(playerIdx) {
    const p = richZooState.players[playerIdx];
    if (!p) return;

    if (p.skipTurns > 0) {
      p.skipTurns -= 1;
      richZooState.noticeBanner = `🏝️ ${p.emoji} ${p.name}님은 무인도에서 1턴 휴식 중이에요!`;
      addLog(`${p.emoji} ${p.name}: 무인도 휴식`);
      renderRichZooUI();
      await sleep(700);
      return;
    }

    const d1 = Math.floor(Math.random() * 6) + 1;
    const d2 = Math.floor(Math.random() * 6) + 1;
    const steps = d1 + d2;
    RichZooSound.playDiceRoll();
    richZooState.noticeBanner = `🎲 ${p.emoji} ${p.name}님이 3D 주사위를 던지는 중...`;
    triggerRzDiceThrow(d1, d2);
    await sleep(1020);
    richZooState.rolling = false;
    addLog(`🎲 ${p.emoji} ${p.name}: 주사위 ${d1} + ${d2} = ${steps}칸 이동!`);
    renderRichZooUI();
    await sleep(160);

    richZooState.hoppingPlayerId = p.id;
    for (let s = 0; s < steps; s += 1) {
      p.pos = (p.pos + 1) % TOTAL_TILES;
      p.facing = getRzFacingByPos(p.pos);
      RichZooSound.playStepHop();
      if (p.pos === 0) {
        p.cash += SALARY_BONUS;
        richZooState.noticeBanner = `🎉 ${p.emoji} ${p.name}: 월급날입니다! 기본 소득 ${formatWon(SALARY_BONUS)}을 받았습니다!`;
        addLog(`💰 ${p.emoji} ${p.name}: 월급날입니다! 기본 소득 +${formatWon(SALARY_BONUS)} 지급!`);
        payMajorShareholderDividends(`${p.emoji} ${p.name}`);
      }
      renderRichZooUI();
      await sleep(190);
    }
    richZooState.hoppingPlayerId = null;

    await handleTileLanding(p);
    renderRichZooUI();
    await sleep(480);
  }

  async function handlePlayerRollDice() {
    const prof = getAuthUserInfo();
    if (richZooState.screen === "group_play") {
      const curP = richZooState.players[richZooState.turnIndex];
      if (richZooState.busy || !curP || curP.id !== prof.id) return;
      richZooState.busy = true;
      try {
        if (curP.skipTurns > 0) {
          curP.skipTurns -= 1;
          richZooState.noticeBanner = `🏝️ ${curP.emoji} ${curP.name}님은 무인도 휴식 중이에요!`;
          addLog(`${curP.emoji} ${curP.name}: 무인도 1턴 휴식`);
        } else {
          const [d1, d2] = rollDiceWithGauge(richZooState.lastGaugeZone || "mid");
          RichZooSound.playDiceRoll();
          broadcastRzState("rz_dice_rolled", { rollerId: prof.id, turnIdx: richZooState.turnIndex, d1, d2 });
          triggerRzDiceThrow(d1, d2);
          await sleep(1020);
          richZooState.rolling = false;
          addLog(`🎲 ${curP.emoji} ${curP.name}: 주사위 ${d1} + ${d2} = ${d1 + d2}칸 이동!`);
          richZooState.hoppingPlayerId = curP.id;
          for (let s = 0; s < d1 + d2; s += 1) {
            curP.pos = (curP.pos + 1) % TOTAL_TILES;
            curP.facing = getRzFacingByPos(curP.pos);
            RichZooSound.playStepHop();
            if (curP.pos === 0) {
              curP.cash += SALARY_BONUS;
              addLog(`💰 ${curP.emoji} ${curP.name}: 월급날! +${formatWon(SALARY_BONUS)}`);
              payMajorShareholderDividends(`${curP.emoji} ${curP.name}`);
            }
            renderRichZooUI();
            await sleep(190);
          }
          richZooState.hoppingPlayerId = null;
          await handleTileLanding(curP);
        }

        if (!checkBankruptcy()) {
          const nextIdx = (richZooState.turnIndex + 1) % richZooState.players.length;
          if (nextIdx === 0) {
            if (richZooState.round >= MAX_TURNS) {
              finishByMaxTurns();
            } else {
              richZooState.round += 1;
          RichZooSound.nextTrack();
              RichZooSound.nextTrack();
            }
          }
          if (!richZooState.finished) {
            richZooState.turnIndex = nextIdx;
            const nextP = richZooState.players[nextIdx];
            richZooState.noticeBanner = `🎲 ${nextP.emoji} ${nextP.name}님 차례예요!`;
          }
        }
        broadcastRzState("rz_state_sync");
      } finally {
        richZooState.busy = false;
        renderRichZooUI();
      }
      return;
    }

    if (richZooState.busy || richZooState.turnIndex !== 0) return;
    richZooState.busy = true;

    try {
      await runSingleTurn(0);
      if (!checkBankruptcy()) {
        for (let idx = 1; idx < richZooState.players.length; idx += 1) {
          richZooState.turnIndex = idx;
          renderRichZooUI();
          await sleep(260);
          await runSingleTurn(idx);
          if (checkBankruptcy()) break;
        }
      }

      if (!richZooState.finished) {
        if (richZooState.round >= MAX_TURNS) {
          finishByMaxTurns();
        } else {
          richZooState.round += 1;
          RichZooSound.nextTrack();
          richZooState.turnIndex = 0;
          richZooState.noticeBanner = `🎲 ${richZooState.round}라운드! 내 차례예요. [주사위 굴리기]를 눌러 주세요!`;
        }
      }
    } finally {
      richZooState.busy = false;
      renderRichZooUI();
    }
  }

  function renderRichZooBoard(root) {
    if (!root) return;

    const prof = getAuthUserInfo();
    if (!richZooState.players.length) {
      richZooState.players = createInitialPlayers();
    }

    const isGroup = richZooState.screen === "group_play";
    const me = isGroup
      ? richZooState.players.find((p) => p.id === prof.id) || richZooState.players[0]
      : richZooState.players[0];
    const currentTurnPlayer = richZooState.players[richZooState.turnIndex] || me;
    const isMyTurn = isGroup
      ? currentTurnPlayer && currentTurnPlayer.id === prof.id && !richZooState.busy
      : richZooState.turnIndex === 0 && !richZooState.busy;

    const tilesHtml = richZooState.tiles
      .map((t) => {
        const { row, col } = getGridPos(t.id);
        const owner = t.ownerId ? richZooState.players.find((p) => p.id === t.ownerId) : null;
        const bInfo = t.level > 0 ? BUILDING_LEVELS[t.level] : null;
        const ownerBadgeHtml = owner
          ? `<div class="rz-owner-flag ${owner.flagClass}" title="${owner.name} 소유 (${bInfo ? bInfo.label : ""})">
               <span>🚩</span><span>${bInfo ? bInfo.icon : ""}</span>
             </div>`
          : "";

        const tokensHere = richZooState.players.filter((p) => p.pos === t.id);
        const tokensHtml = tokensHere.length
          ? `<div class="rz-tile-tokens">${tokensHere
              .map((p) => {
                const tokId = p.tokenId || (GROUP_TOKENS.find((tk) => tk.colorClass === p.colorClass) || GROUP_TOKENS[0]).id;
                const isHop = richZooState.hoppingPlayerId === p.id;
                return `<span class="rz-token ${p.colorClass} ${isHop ? "is-hopping" : ""}" title="${p.name}">
                  <span class="rz-token-flip" style="transform:scaleX(${p.facing || 1});">
                    <span class="rz-token-motion">${getRzCharacterSvg(tokId, 24)}</span>
                  </span>
                </span>`;
              })
              .join("")}</div>`
          : "";

        return `
          <div class="rz-tile type-${t.type} ${t.sub ? `sub-${t.sub}` : ""} ${owner ? `owned-${owner.flagClass}` : ""}"
               style="grid-row:${row}; grid-column:${col};">
            <div class="rz-tile-top">
              <span class="rz-tile-idx">${t.id + 1}</span>
              ${ownerBadgeHtml || `<span class="rz-tile-icon">${t.icon}</span>`}
            </div>
            <div class="rz-tile-name">${owner ? `${t.icon} ` : ""}${t.name}${t.festivalMult === 2 ? ` <span class="rz-fest-badge">×2호황</span>` : ""}</div>
            <div class="rz-tile-price">${
              owner ? `통행료 ${formatWon(getTollAmount(t))}` : t.price
            }</div>
            ${tokensHtml}
          </div>
        `;
      })
      .join("");

    const playerCardsHtml = richZooState.players
      .map((p, idx) => {
        const total = p.cash + p.estateValue + p.stockValue;
        const isActive = idx === richZooState.turnIndex;
        const curTile = richZooState.tiles[p.pos];
        return `
          <div class="rz-player-card ${p.id === "p1" ? "is-me" : ""} ${isActive ? "is-active-turn" : ""}">
            <div class="rz-player-head">
              <div class="rz-player-identity">
                <span class="rz-player-token ${p.colorClass}">${getRzCharacterSvg(p.tokenId || (GROUP_TOKENS.find((tk) => tk.colorClass === p.colorClass) || GROUP_TOKENS[0]).id, 28)}</span>
                <div>
                  <strong>${p.name} ${isActive ? "⭐" : ""}</strong>
                  <span class="rz-player-role">${p.badge} (${p.flagColorName}) · ${curTile ? `${curTile.icon} ${curTile.name}` : "출발"}</span>
                </div>
              </div>
              <div class="rz-player-total">
                <small>총자산</small>
                <strong>${formatWon(total)}</strong>
              </div>
            </div>
            <div class="rz-player-metrics">
              <div><span>🪙 현금</span><strong>${formatWon(p.cash)}</strong></div>
              <div><span>🏠 부동산 (${p.estateCount})</span><strong>${formatWon(p.estateValue)}</strong></div>
              <div><span>📈 주식</span><strong>${formatWon(p.stockValue)}</strong></div>
            </div>
          </div>
        `;
      })
      .join("");

    const authStripHtml = prof.loggedIn
      ? `<span class="rz-auth-pill ok">🟢 ${prof.name}님 로그인 연결됨</span>`
      : `<button type="button" class="rz-auth-login-btn" id="rzGoogleLoginBtn">🔑 Google 로그인하기</button>`;

    const diceSum = richZooState.dice[0] + richZooState.dice[1];

    // 부동산 매수 / 업그레이드 / 인수 모달
    let modalHtml = "";
    const m = richZooState.activeModal;
    if (m) {
      const tile = richZooState.tiles[m.tileId];
      if (m.mode === "buy" && tile) {
        const canAfford = me.cash >= tile.cost;
        modalHtml = `
          <div class="rz-modal-backdrop" role="dialog" aria-modal="true">
            <div class="rz-modal-card">
              <div class="rz-modal-pill">🏠 빈 땅 매수 기회</div>
              <div class="rz-modal-icon">${tile.icon}</div>
              <h3 class="rz-modal-title">${tile.name}</h3>
              <p class="rz-modal-desc">주인이 없는 땅이에요! 땅을 사면 <strong>1단계: ⛺ 텐트</strong>가 세워지고, 연관 주식 주가도 함께 오릅니다!</p>
              <div class="rz-modal-price-box">
                <span>매입 가격: <strong>${formatWon(tile.cost)}</strong></span>
                <span>내 보유 현금: <strong>${formatWon(me.cash)}</strong></span>
              </div>
              <div class="rz-modal-actions">
                <button type="button" class="rz-btn-pass" id="rzModalPassBtn">그냥 지나가기</button>
                <button type="button" class="rz-btn-confirm" id="rzModalBuyBtn" ${canAfford ? "" : "disabled"}>
                  ${canAfford ? `🛒 땅 사기 (-${formatWon(tile.cost)})` : "현금 부족"}
                </button>
              </div>
            </div>
          </div>
        `;
      } else if (m.mode === "upgrade" && tile) {
        const nextLevel = tile.level + 1;
        const upgCost = getUpgradeCost(tile);
        const curB = BUILDING_LEVELS[tile.level];
        const nextB = BUILDING_LEVELS[nextLevel];
        const canAfford = me.cash >= upgCost;
        modalHtml = `
          <div class="rz-modal-backdrop" role="dialog" aria-modal="true">
            <div class="rz-modal-card">
              <div class="rz-modal-pill">🔨 내 건물 업그레이드</div>
              <div class="rz-modal-icon">${nextB.icon}</div>
              <h3 class="rz-modal-title">${tile.name} 업그레이드!</h3>
              <p class="rz-modal-desc">
                현재 <strong>${curB.icon} ${curB.label}</strong>에서<br>
                <strong>${nextB.icon} ${nextB.label}</strong>으로 키우면 통행료가 크게 올라가요!
              </p>
              <div class="rz-modal-price-box">
                <span>업그레이드 비용: <strong>${formatWon(upgCost)}</strong></span>
                <span>내 보유 현금: <strong>${formatWon(me.cash)}</strong></span>
              </div>
              <div class="rz-modal-actions">
                <button type="button" class="rz-btn-pass" id="rzModalPassBtn">유지하기</button>
                <button type="button" class="rz-btn-confirm" id="rzModalUpgBtn" ${canAfford ? "" : "disabled"}>
                  ${canAfford ? `✨ 업그레이드 (-${formatWon(upgCost)})` : "현금 부족"}
                </button>
              </div>
            </div>
          </div>
        `;
      } else if (m.mode === "stock_exchange" && tile) {
        modalHtml = `
          <div class="rz-modal-backdrop" role="dialog" aria-modal="true">
            <div class="rz-modal-card" style="max-width:480px;">
              <div class="rz-modal-pill">📈 ${tile.name}</div>
              <h3 class="rz-modal-title">숲속 증권거래소 창구</h3>
              <p class="rz-modal-desc">보유 현금: <strong>${formatWon(me.cash)}</strong> · 출발선 통과 시 최대 주주에게 주당 200원 배당!</p>
              <div class="rz-mini-ex-grid" style="width:100%;">
                ${STOCK_CORPS.map((c) => {
                  const p = Number(richZooState.stockPrices[c.id] || 1000);
                  const mySh = Number((me.stocks && me.stocks[c.id]) || 0);
                  return `
                    <div class="rz-mini-stock-item">
                      <div class="rz-mini-stock-top">
                        <span>${c.emoji} ${c.name}</span>
                        <strong>${formatWon(p)}</strong>
                      </div>
                      <div class="rz-mini-stock-sub"><span>보유 ${mySh}주</span></div>
                      <div class="rz-mini-stock-btns">
                        <button type="button" data-rz-modal-buy-stock="${c.id}" ${me.cash >= p ? "" : "disabled"}>+1주 사기</button>
                        <button type="button" data-rz-modal-sell-stock="${c.id}" ${mySh > 0 ? "" : "disabled"}>-1주 팔기</button>
                      </div>
                    </div>
                  `;
                }).join("")}
              </div>
              <div class="rz-modal-actions" style="grid-template-columns:1fr;">
                <button type="button" class="rz-btn-confirm" id="rzModalPassBtn">✅ 거래 마치고 계속하기</button>
              </div>
            </div>
          </div>
        `;
      } else if (m.mode === "quiz_mission" && m.quiz) {
        const q = m.quiz;
        modalHtml = `
          <div class="rz-modal-backdrop" role="dialog" aria-modal="true">
            <div class="rz-modal-card rz-quiz-modal">
              <div class="rz-modal-pill">${m.title} · ${q.category}</div>
              <h3 class="rz-modal-title" style="font-size:1.05rem; line-height:1.5;">${q.question}</h3>
              <div class="rz-quiz-choices">
                ${q.choices
                  .map((ch, idx) => {
                    let cls = "";
                    if (q.selectedIdx !== null) {
                      if (ch.isCorrect) cls = "is-correct";
                      else if (idx === q.selectedIdx) cls = "is-wrong";
                    }
                    return `
                      <button type="button" class="rz-quiz-choice-btn ${cls}" data-rz-quiz-choice="${idx}" ${
                        q.selectedIdx !== null ? "disabled" : ""
                      }>
                        <span class="rz-choice-num">${idx + 1}</span>
                        <span>${ch.label}</span>
                      </button>
                    `;
                  })
                  .join("")}
              </div>
              ${
                q.selectedIdx !== null
                  ? `
                    <div class="rz-teacher-explain ${q.isCorrect ? "ok" : "no"}">
                      <strong>👩‍🏫 선생님의 친절한 해설 (${q.isCorrect ? "정답 🎉" : "아쉬워요 💡"})</strong>
                      <p>${q.explanation}</p>
                    </div>
                    ${
                      q.isCorrect && !q.rewardClaimed
                        ? `
                          <div class="rz-quiz-rewards">
                            <button type="button" class="rz-btn-confirm" id="rzQuizRewardCashBtn">🪙 보너스 상금 +1,000원</button>
                            <button type="button" class="rz-btn-teleport" id="rzQuizRewardTpBtn">✈️ 순간이동 티켓 1장</button>
                          </div>
                        `
                        : `<div class="rz-modal-actions" style="grid-template-columns:1fr;">
                            <button type="button" class="rz-btn-confirm" id="rzModalPassBtn">👍 확인하고 계속하기</button>
                          </div>`
                    }
                  `
                  : ""
              }
            </div>
          </div>
        `;
      } else if (m.mode === "teleport_pick") {
        modalHtml = `
          <div class="rz-modal-backdrop" role="dialog" aria-modal="true">
            <div class="rz-modal-card rz-quiz-modal" style="max-width:540px;">
              <div class="rz-modal-pill">✈️ 원하는 칸으로 순간이동!</div>
              <h3 class="rz-modal-title">어디로 날아갈까요?</h3>
              <p class="rz-modal-desc">이동하고 싶은 말판 칸을 하나 선택하면 즉시 날아가서 도착 이벤트를 실행해요!</p>
              <div class="rz-tp-grid">
                ${richZooState.tiles
                  .map(
                    (tl) => `
                    <button type="button" class="rz-tp-tile-btn" data-rz-tp-tile="${tl.id}">
                      <span>${tl.icon}</span>
                      <strong>${tl.name}</strong>
                    </button>
                  `
                  )
                  .join("")}
              </div>
              <div class="rz-modal-actions" style="grid-template-columns:1fr;">
                <button type="button" class="rz-btn-pass" id="rzModalPassBtn">취소 (티켓 아끼기)</button>
              </div>
            </div>
          </div>
        `;
      } else if (m.mode === "takeover" && tile) {
        const takeoverCost = getTakeoverCost(tile);
        const canAfford = me.cash >= takeoverCost;
        modalHtml = `
          <div class="rz-modal-backdrop" role="dialog" aria-modal="true">
            <div class="rz-modal-card tone-takeover">
              <div class="rz-modal-pill">🤝 부동산 강제 인수 찬스!</div>
              <div class="rz-modal-icon">${tile.icon}</div>
              <h3 class="rz-modal-title">${tile.name} (${m.ownerName} 소유)</h3>
              <p class="rz-modal-desc">
                통행료 <strong>${formatWon(m.tollPaid)}</strong>을 지불했습니다.<br>
                원래 땅값의 <strong>1.5배(${formatWon(takeoverCost)})</strong>를 내고 이 땅을 내 소유로 인수할까요?
              </p>
              <div class="rz-modal-price-box">
                <span>인수 비용 (1.5배): <strong>${formatWon(takeoverCost)}</strong></span>
                <span>내 남은 현금: <strong>${formatWon(me.cash)}</strong></span>
              </div>
              <div class="rz-modal-actions">
                <button type="button" class="rz-btn-pass" id="rzModalPassBtn">그냥 지나가기</button>
                <button type="button" class="rz-btn-takeover" id="rzModalTakeoverBtn" ${canAfford ? "" : "disabled"}>
                  ${canAfford ? `🤝 인수하기 (-${formatWon(takeoverCost)})` : "현금 부족"}
                </button>
              </div>
            </div>
          </div>
        `;
      }
    }

    let finalModalHtml = "";
    if (richZooState.finished) {
      const ranked = richZooState.players
        .map((p) => ({
          ...p,
          total: Number(p.cash || 0) + Number(p.estateValue || 0) + Number(p.stockValue || 0),
        }))
        .sort((a, b) => b.total - a.total);

      const maxTotal = Math.max(1000, ...ranked.map((r) => r.total));
      const medals = ["🥇", "🥈", "🥉", "4위", "5위"];

      const barsHtml = ranked
        .map((p, idx) => {
          const cashW = richZooState.barAnimReady ? Math.round((p.cash / maxTotal) * 100) : 0;
          const estW = richZooState.barAnimReady ? Math.round((p.estateValue / maxTotal) * 100) : 0;
          const stkW = richZooState.barAnimReady ? Math.round((p.stockValue / maxTotal) * 100) : 0;
          return `
            <div class="rz-final-rank-row ${p.id === me.id ? "is-me" : ""}">
              <div class="rz-final-rank-top">
                <span><strong>${medals[idx] || `${idx + 1}등`}</strong> ${p.emoji} ${p.name}</span>
                <strong>${formatWon(p.total)}</strong>
              </div>
              <div class="rz-stacked-bar">
                <div class="rz-bar-seg cash" style="width:${cashW}%" title="현금 ${formatWon(p.cash)}"></div>
                <div class="rz-bar-seg estate" style="width:${estW}%" title="부동산 ${formatWon(p.estateValue)}"></div>
                <div class="rz-bar-seg stock" style="width:${stkW}%" title="주식 ${formatWon(p.stockValue)}"></div>
              </div>
              <div class="rz-final-rank-sub">
                <span>🪙 현금 ${formatWon(p.cash)}</span>
                <span>🏠 부동산 ${formatWon(p.estateValue)}</span>
                <span>📈 주식 ${formatWon(p.stockValue)}</span>
              </div>
            </div>
          `;
        })
        .join("");

      // 투자 스타일 & 교과 학습 성적표
      const myQ = Number(me.quizCorrectCount || 0);
      let styleBadge = "🌟";
      let styleTitle = "균형 잡힌 숲속의 스마트 투자자!";
      let styleDesc = "현금, 부동산, 주식을 고르게 활용하며 침착하게 자산을 키웠어요.";

      if (myQ >= 2) {
        styleBadge = "🎓";
        styleTitle = "지식과 부를 모두 거머쥔 숲속의 경제학자!";
        styleDesc = `사회·수학 융합 퀴즈를 ${myQ}번이나 맞히며 지식과 자산을 동시에 키웠어요!`;
      } else if (me.estateValue > me.stockValue && me.estateValue > 0) {
        styleBadge = "🏢";
        styleTitle = "든든한 건물주! 안정적 현금흐름의 달인";
        styleDesc = "부동산 매입과 건물 업그레이드로 탄탄한 통행료 수익 구조를 만들었어요!";
      } else if (me.stockValue > me.estateValue && me.stockValue > 0) {
        styleBadge = "📈";
        styleTitle = "미래를 내다보는 혜안! 벤처 투자의 귀재";
        styleDesc = "주식 시장의 흐름과 배당 기회를 읽어 금융 자산을 멋지게 불렸어요!";
      }

      const myFinalTotal = Number(me.cash || 0) + Number(me.estateValue || 0) + Number(me.stockValue || 0);

      finalModalHtml = `
        <div class="rz-modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="rzFinalTitle">
          <div class="rz-modal-card rz-final-card">
            <div class="rz-modal-pill">🏆 부자 동물원 최종 결산 &amp; 시상식</div>
            <h3 class="rz-modal-title" id="rzFinalTitle">🎊 ${ranked[0].emoji} ${ranked[0].name} 우승! 🎊</h3>
            <p class="rz-modal-desc">${richZooState.finishReason}</p>

            <div class="rz-bar-legend">
              <span><i class="dot cash"></i>보유 현금</span>
              <span><i class="dot estate"></i>부동산 가치</span>
              <span><i class="dot stock"></i>주식 평가액</span>
            </div>

            <div class="rz-final-bars">
              ${barsHtml}
            </div>

            <div class="rz-style-report">
              <div class="rz-style-head">
                <span class="rz-style-badge">${styleBadge}</span>
                <div>
                  <small>📋 ${me.name}님의 투자 스타일 &amp; 교과 학습 성적표</small>
                  <h4>${styleTitle}</h4>
                </div>
              </div>
              <p>${styleDesc}</p>
              <div class="rz-style-stats">
                <span>총자산 <strong>${formatWon(myFinalTotal)}</strong></span>
                <span>퀴즈 정답 <strong>${myQ}회</strong></span>
                <span>보유 땅 <strong>${me.estateCount}곳</strong></span>
              </div>
            </div>

            <div class="rz-modal-actions">
              <button type="button" class="rz-btn-pass" id="rzFinalMenuBtn">🏠 놀이터 메뉴로 돌아가기</button>
              <button type="button" class="rz-btn-confirm" id="rzFinalReplayBtn">🔄 다시 하기</button>
            </div>
          </div>
        </div>
      `;
    }

    root.innerHTML = `
      <div class="rz-world">
        <header class="rz-topbar">
          <div class="rz-brand">
            <div class="rz-brand-badge">🏰</div>
            <div>
              <h2 class="rz-brand-title">부자 동물원: 주식 &amp; 부동산 대모험</h2>
              <p class="rz-brand-sub">24칸 순환형 말판을 돌며 월급·부동산·통행료·인수로 부자가 되어 보세요!</p>
            </div>
          </div>
          <div class="rz-topbar-right" style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
            <span class="rz-round-pill">🚩 ${Math.min(richZooState.round, MAX_TURNS)} / ${MAX_TURNS}턴</span>
            <button type="button" class="rz-sound-btn ${RichZooSound.isBgmOn() ? "is-on" : ""}" id="rzBgmToggleBtn">
              ${RichZooSound.isBgmOn() ? `🎵 BGM (${RichZooSound.getTrackLabel()})` : "🎵 BGM 켜기"}
            </button>
            <button type="button" class="rz-sound-btn ${RichZooSound.isSfxOn() ? "is-on" : ""}" id="rzSfxToggleBtn">
              ${RichZooSound.isSfxOn() ? "🔊 효과음 끄기" : "🔇 효과음 켜기"}
            </button>
            ${authStripHtml}
            <button type="button" class="rz-reset-btn" id="rzBackToLobbyBtn">🏠 로비로</button>
            <button type="button" class="rz-reset-btn" id="rzResetBtn" ${richZooState.busy ? "disabled" : ""}>🔄 새 게임</button>
          </div>
        </header>

        <div class="rz-main-layout">
          <section class="rz-board-wrap" aria-label="24칸 순환형 게임 보드판">
            <div class="rz-board-grid">
              ${tilesHtml}

              <div class="rz-center-plaza">
                <div class="rz-plaza-pill">
                  현재 차례: ${currentTurnPlayer.emoji} ${currentTurnPlayer.name}
                </div>

                <div class="rz-dice-pair ${richZooState.rolling ? "is-rolling" : ""}">
                  <div class="rz-dice-slot" id="rzDiceSlot1">
                    <div class="rz-dice-bounce" id="rzDiceBounce1">
                      ${renderRzDiceCubeHtml("rzDiceCube1", richZooState.dice[0], richZooState.diceSpinCount, true)}
                    </div>
                    <div class="rz-dice-shadow"></div>
                  </div>
                  <span class="rz-dice-plus">+</span>
                  <div class="rz-dice-slot" id="rzDiceSlot2">
                    <div class="rz-dice-bounce" id="rzDiceBounce2">
                      ${renderRzDiceCubeHtml("rzDiceCube2", richZooState.dice[1], richZooState.diceSpinCount, false)}
                    </div>
                    <div class="rz-dice-shadow"></div>
                  </div>
                  <div class="rz-dice-sum" id="rzDiceSumPill">= <strong>${diceSum}칸</strong></div>
                </div>

                <div class="rz-gauge-wrap" title="타이밍에 맞춰 주사위를 굴려 목표 거리를 노려보세요">
                  <div class="rz-gauge-labels">
                    <span>단기 스윙(2~5)</span><span>균형 추세(6~8)</span><span>모멘텀 점프(9~12)</span>
                  </div>
                  <div class="rz-gauge-track">
                    <div class="rz-gauge-cursor" id="rzGaugeCursor"></div>
                  </div>
                </div>
                <div style="display:flex; gap:8px; flex-wrap:wrap; justify-content:center;">
                  <button type="button" class="rz-roll-btn" id="rzRollDiceBtn" ${isMyTurn ? "" : "disabled"}>
                  ${
                    richZooState.rolling
                      ? "🎲 주사위 데굴데굴..."
                      : richZooState.busy
                        ? `⏳ ${currentTurnPlayer.emoji} ${currentTurnPlayer.name} 진행 중...`
                        : "🎲 주사위 굴리기"
                  }
                  </button>
                  ${
                    me.teleportTickets > 0
                      ? `<button type="button" class="rz-teleport-btn" id="rzUseTeleportBtn" ${
                          isMyTurn ? "" : "disabled"
                        }>✈️ 순간이동 (${me.teleportTickets}장)</button>`
                      : ""
                  }
                </div>

                <div class="rz-notice-box">${richZooState.noticeBanner}</div>

                <!-- 말판 중앙 하단 미니 증권거래소 (내 턴 주사위 굴리기 전 언제든 거래) -->
                <div class="rz-mini-exchange">
                  <div class="rz-mini-ex-head">
                    <span>📈 미니 증권거래소</span>
                    <small>${isMyTurn ? "지금 바로 매매 가능!" : "내 턴에만 거래 가능"}</small>
                  </div>
                  <div class="rz-mini-ex-grid">
                    ${STOCK_CORPS.map((c) => {
                      const p = Number(richZooState.stockPrices[c.id] || 1000);
                      const diff = Number(richZooState.stockDiffs[c.id] || 0);
                      const mySh = Number((me.stocks && me.stocks[c.id]) || 0);
                      const major = getMajorStockHolder(c.id);
                      const canB = isMyTurn && me.cash >= p;
                      const canS = isMyTurn && mySh > 0;
                      return `
                        <div class="rz-mini-stock-item">
                          <div class="rz-mini-stock-top">
                            <span>${c.emoji} ${c.name}</span>
                            <strong>${formatWon(p)} ${diff > 0 ? `<em class="up">+${diff}</em>` : ""}</strong>
                          </div>
                          <div class="rz-mini-stock-sub">
                            <span>내 ${mySh}주</span>
                            <span>${major ? `👑${major.owner.emoji}` : "👑공석"}</span>
                          </div>
                          <div class="rz-mini-stock-btns">
                            <button type="button" data-rz-buy-stock="${c.id}" ${canB ? "" : "disabled"}>+1주</button>
                            <button type="button" data-rz-sell-stock="${c.id}" ${canS ? "" : "disabled"}>-1주</button>
                          </div>
                        </div>
                      `;
                    }).join("")}
                  </div>
                </div>
              </div>
            </div>
          </section>

          <aside class="rz-side-panel" aria-label="플레이어 자산 현황판">
            <div class="rz-side-head">
              <h3>💼 플레이어 총자산 현황판</h3>
              <span>⛺→🏡→🏢 3단계</span>
            </div>
            <div class="rz-players-list">
              ${playerCardsHtml}
            </div>

            <div class="rz-log-card">
              <h4>📜 실시간 게임 중계</h4>
              <ul class="rz-log-list">
                ${richZooState.logs.map((l) => `<li>${l}</li>`).join("")}
              </ul>
            </div>
          </aside>
        </div>

        ${modalHtml}
        ${finalModalHtml}
      </div>
    `;

    const loginBtn = document.getElementById("rzGoogleLoginBtn");
    if (loginBtn) {
      loginBtn.addEventListener("click", () => {
        if (window.sbAuth && typeof window.sbAuth.signInWithGoogle === "function") {
          window.sbAuth.signInWithGoogle();
        }
      });
    }

    const rollBtn = document.getElementById("rzRollDiceBtn");
    if (rollBtn) {
      rollBtn.addEventListener("click", () => {
        const cur = document.getElementById("rzGaugeCursor");
        if (cur && cur.parentElement) {
          const r = cur.getBoundingClientRect();
          const pr = cur.parentElement.getBoundingClientRect();
          const ratio = pr.width > 0 ? (r.left - pr.left) / pr.width : 0.5;
          richZooState.lastGaugeZone = ratio < 0.34 ? "low" : ratio < 0.67 ? "mid" : "high";
        }
        handlePlayerRollDice();
      });
    }

    const bgmBtn = document.getElementById("rzBgmToggleBtn");
    if (bgmBtn) {
      bgmBtn.addEventListener("click", () => {
        RichZooSound.toggleBgm();
        renderRichZooUI();
      });
    }

    const sfxBtn = document.getElementById("rzSfxToggleBtn");
    if (sfxBtn) {
      sfxBtn.addEventListener("click", () => {
        RichZooSound.toggleSfx();
        renderRichZooUI();
      });
    }

    const backLobbyBtn = document.getElementById("rzBackToLobbyBtn");
    if (backLobbyBtn) {
      backLobbyBtn.addEventListener("click", () => {
        RichZooSound.stopBgm();
        leaveRzGroupChannel();
        richZooState.screen = "lobby";
        renderRichZooUI();
      });
    }

    const finalReplayBtn = document.getElementById("rzFinalReplayBtn");
    if (finalReplayBtn) {
      finalReplayBtn.addEventListener("click", () => {
        if (richZooState.screen === "group_play") {
          leaveRzGroupChannel();
          richZooState.screen = "group_lobby";
          renderRichZooUI();
        } else {
          resetRichZooGame();
        }
      });
    }

    const finalMenuBtn = document.getElementById("rzFinalMenuBtn");
    if (finalMenuBtn) {
      finalMenuBtn.addEventListener("click", () => {
        RichZooSound.stopBgm();
        leaveRzGroupChannel();
        if (richZooState.modalResolver) {
          richZooState.modalResolver();
          richZooState.modalResolver = null;
        }
        richZooState.activeModal = null;
        richZooState.finished = false;
        richZooState.screen = "lobby";
        renderRichZooUI();
      });
    }

    const resetBtn = document.getElementById("rzResetBtn");
    if (resetBtn) resetBtn.addEventListener("click", resetRichZooGame);

    root.querySelectorAll("[data-rz-buy-stock]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const curP = richZooState.players[richZooState.turnIndex];
        if (richZooState.busy || (richZooState.screen === 'group_play' ? (!curP || curP.id !== prof.id) : richZooState.turnIndex !== 0)) return;
        const cid = btn.getAttribute("data-rz-buy-stock");
        const corp = STOCK_CORPS.find((c) => c.id === cid);
        if (buyStockForPlayer(me, cid) && corp) {
          addLog(`📈 ${me.emoji} ${me.name}: ${corp.emoji} ${corp.name} 1주 매수!`);
          if (richZooState.screen === 'group_play') broadcastRzState('rz_state_sync');
          renderRichZooUI();
        }
      });
    });

    root.querySelectorAll("[data-rz-sell-stock]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const curP = richZooState.players[richZooState.turnIndex];
        if (richZooState.busy || (richZooState.screen === 'group_play' ? (!curP || curP.id !== prof.id) : richZooState.turnIndex !== 0)) return;
        const cid = btn.getAttribute("data-rz-sell-stock");
        const corp = STOCK_CORPS.find((c) => c.id === cid);
        if (sellStockForPlayer(me, cid) && corp) {
          addLog(`💸 ${me.emoji} ${me.name}: ${corp.emoji} ${corp.name} 1주 매도!`);
          if (richZooState.screen === 'group_play') broadcastRzState('rz_state_sync');
          renderRichZooUI();
        }
      });
    });

    root.querySelectorAll("[data-rz-modal-buy-stock]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const cid = btn.getAttribute("data-rz-modal-buy-stock");
        const corp = STOCK_CORPS.find((c) => c.id === cid);
        if (buyStockForPlayer(me, cid) && corp) {
          addLog(`📈 ${me.emoji} ${me.name}: 거래소에서 ${corp.emoji} ${corp.name} 1주 매수!`);
          renderRichZooUI();
        }
      });
    });

    root.querySelectorAll("[data-rz-modal-sell-stock]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const cid = btn.getAttribute("data-rz-modal-sell-stock");
        const corp = STOCK_CORPS.find((c) => c.id === cid);
        if (sellStockForPlayer(me, cid) && corp) {
          addLog(`💸 ${me.emoji} ${me.name}: 거래소에서 ${corp.emoji} ${corp.name} 1주 매도!`);
          renderRichZooUI();
        }
      });
    });

    root.querySelectorAll("[data-rz-quiz-choice]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (!m || m.mode !== "quiz_mission" || !m.quiz || m.quiz.selectedIdx !== null) return;
        const idx = Number(btn.getAttribute("data-rz-quiz-choice"));
        const picked = m.quiz.choices[idx];
        m.quiz.selectedIdx = idx;
        m.quiz.isCorrect = Boolean(picked && picked.isCorrect);
        if (m.quiz.isCorrect) {
          RichZooSound.playQuizBell();
          me.quizCorrectCount = Number(me.quizCorrectCount || 0) + 1;
        }
        renderRichZooUI();
      });
    });

    const rewardCashBtn = document.getElementById("rzQuizRewardCashBtn");
    if (rewardCashBtn && m && m.quiz) {
      rewardCashBtn.addEventListener("click", () => {
        me.cash += 1000;
        m.quiz.rewardClaimed = true;
        addLog(`🎉 ${me.emoji} ${me.name}: 융합 미션 정답! 보너스 상금 +1,000원 획득!`);
        richZooState.noticeBanner = "🎉 정답 보너스 +1,000원을 받았어요!";
        closeActionModal();
      });
    }

    const rewardTpBtn = document.getElementById("rzQuizRewardTpBtn");
    if (rewardTpBtn && m && m.quiz) {
      rewardTpBtn.addEventListener("click", () => {
        me.teleportTickets += 1;
        m.quiz.rewardClaimed = true;
        addLog(`✈️ ${me.emoji} ${me.name}: 융합 미션 정답! 순간이동 티켓 1장 획득!`);
        richZooState.noticeBanner = "✈️ 원하는 칸으로 갈 수 있는 순간이동 티켓을 받았어요!";
        closeActionModal();
      });
    }

    const useTpBtn = document.getElementById("rzUseTeleportBtn");
    if (useTpBtn) {
      useTpBtn.addEventListener("click", () => {
        if (richZooState.busy || richZooState.turnIndex !== 0 || me.teleportTickets <= 0) return;
        openActionModal({ mode: "teleport_pick" });
      });
    }

    root.querySelectorAll("[data-rz-tp-tile]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const targetId = Number(btn.getAttribute("data-rz-tp-tile"));
        if (me.teleportTickets <= 0 || Number.isNaN(targetId)) return;
        me.teleportTickets -= 1;
        me.pos = targetId;
        const targetTile = richZooState.tiles[targetId];
        addLog(`✈️ ${me.emoji} ${me.name}: 순간이동 티켓으로 [${targetTile.name}] 이동!`);
        richZooState.activeModal = null;
        richZooState.modalResolver = null;
        richZooState.busy = true;
        renderRichZooUI();
        try {
          if (targetId === 0) {
            me.cash += SALARY_BONUS;
            addLog(`💰 ${me.emoji} ${me.name}: 출발 칸 순간이동 월급 +2,000원!`);
            payMajorShareholderDividends(`${me.emoji} ${me.name}`);
          } else {
            await handleTileLanding(me);
          }
        } finally {
          richZooState.busy = false;
          renderRichZooUI();
        }
      });
    });

    const passBtn = document.getElementById("rzModalPassBtn");
    if (passBtn) passBtn.addEventListener("click", closeActionModal);

    const buyBtn = document.getElementById("rzModalBuyBtn");
    if (buyBtn && m) {
      buyBtn.addEventListener("click", () => {
        const tile = richZooState.tiles[m.tileId];
        if (tile && !tile.ownerId && me.cash >= tile.cost) {
          me.cash -= tile.cost;
          tile.ownerId = me.id;
          tile.level = 1;
          recalcAllEstateStats();
          addLog(`🏠 ${me.emoji} ${me.name}: [${tile.name}] 매입 완료! (⛺ 1단계)`);
          triggerAcquireSynergy(tile, "매입");
          richZooState.noticeBanner = `🏠 [${tile.name}]을 내 땅으로 만들었어요!`;
        }
        closeActionModal();
      });
    }

    const upgBtn = document.getElementById("rzModalUpgBtn");
    if (upgBtn && m) {
      upgBtn.addEventListener("click", () => {
        const tile = richZooState.tiles[m.tileId];
        if (tile && tile.ownerId === me.id && tile.level < 3) {
          const upgCost = getUpgradeCost(tile);
          if (me.cash >= upgCost) {
            me.cash -= upgCost;
            tile.level += 1;
            recalcAllEstateStats();
            const b = BUILDING_LEVELS[tile.level];
            addLog(`🔨 ${me.emoji} ${me.name}: [${tile.name}] → ${b.icon} ${b.label} 업그레이드!`);
            triggerAcquireSynergy(tile, `${b.label} 업그레이드`);
            richZooState.noticeBanner = `🔨 [${tile.name}]을 ${b.label}로 업그레이드했어요!`;
          }
        }
        closeActionModal();
      });
    }

    const takeoverBtn = document.getElementById("rzModalTakeoverBtn");
    if (takeoverBtn && m) {
      takeoverBtn.addEventListener("click", () => {
        const tile = richZooState.tiles[m.tileId];
        if (tile && tile.ownerId && tile.ownerId !== me.id) {
          const takeoverCost = getTakeoverCost(tile);
          if (me.cash >= takeoverCost) {
            const oldOwner = richZooState.players.find((p) => p.id === tile.ownerId);
            me.cash -= takeoverCost;
            if (oldOwner) oldOwner.cash += takeoverCost;
            tile.ownerId = me.id;
            recalcAllEstateStats();
            addLog(`🤝 ${me.emoji} ${me.name}: [${tile.name}]을 ${formatWon(takeoverCost)}에 강제 인수!`);
            richZooState.noticeBanner = `🤝 [${tile.name}]을 인수해 내 깃발을 꽂았어요!`;
            RichZooSound.playEstateFanfare();
          }
        }
        closeActionModal();
      });
    }
  }

  function renderRichZooLobby(root) {
    const prof = getAuthUserInfo();
    const authHtml = prof.loggedIn
      ? `<span class="rz-auth-pill ok">🟢 ${prof.name}님 환영합니다!</span>`
      : `<button type="button" class="rz-auth-login-btn" id="rzGoogleLoginBtn">🔑 Google 로그인하기</button>`;

    const soloCharModalHtml = richZooState.showSoloCharModal
      ? `
        <div class="rz-modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="rzSoloPickTitle">
          <div class="rz-modal-card" style="max-width:540px;">
            <div class="rz-modal-pill">🎭 내 동물 말 선택 (5종 중 택 1)</div>
            <h3 class="rz-modal-title" id="rzSoloPickTitle">함께 모험할 내 캐릭터를 골라 보세요!</h3>
            <p class="rz-modal-desc">선택하지 않은 나머지 캐릭터 중 3명이 AI 라이벌로 자동 참여해요.</p>
            <div class="rz-token-pick-grid" style="width:100%;">
              ${GROUP_TOKENS.map((tok) => {
                const isSel = richZooState.selectedSoloTokenId === tok.id;
                return `
                  <button type="button" class="rz-token-pick-btn ${isSel ? "is-mine" : ""}" data-rz-solo-tok="${tok.id}">
                    <span class="rz-pick-svg">${getRzCharacterSvg(tok.id, 42)}</span>
                    <strong>${tok.name}</strong>
                    <small>${tok.flagColorName}</small>
                  </button>
                `;
              }).join("")}
            </div>
            <div class="rz-modal-actions">
              <button type="button" class="rz-btn-pass" id="rzSoloPickCancelBtn">⬅️ 뒤로</button>
              <button type="button" class="rz-btn-confirm" id="rzSoloPickStartBtn">🚀 이 말로 탐험 시작!</button>
            </div>
          </div>
        </div>
      `
      : "";

    root.innerHTML = `
      <div class="rz-world">
        <header class="rz-topbar">
          <div class="rz-brand">
            <div class="rz-brand-badge">🏰</div>
            <div>
              <h2 class="rz-brand-title">부자 동물원: 주식 &amp; 부동산 대모험</h2>
              <p class="rz-brand-sub">혼자서 AI와 대결하거나, 친구들과 2~5인 실시간 보드게임을 즐겨 보세요!</p>
            </div>
          </div>
          <div class="rz-topbar-right" style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
            <button type="button" class="rz-sound-btn ${RichZooSound.isBgmOn() ? "is-on" : ""}" id="rzBgmToggleBtn">
              ${RichZooSound.isBgmOn() ? "🎵 BGM 끄기" : "🎵 BGM 켜기"}
            </button>
            <button type="button" class="rz-sound-btn ${RichZooSound.isSfxOn() ? "is-on" : ""}" id="rzSfxToggleBtn">
              ${RichZooSound.isSfxOn() ? "🔊 효과음 끄기" : "🔇 효과음 켜기"}
            </button>
            ${authHtml}
          </div>
        </header>

        <div class="rz-lobby-hero">
          <div class="rz-plaza-pill">🎲 24칸 순환 말판 · 부동산 3단계 · 어콰이어 주식 · 20종 융합 퀴즈</div>
          <div class="rz-lobby-tokens">🦊 🐻 🐰 🐧 🐯</div>
          <h3>어떤 모드로 모험을 떠날까요?</h3>
          <p>구글 로그인을 하면 친구들과 같은 방에서 실시간으로 말판을 공유할 수 있어요!</p>
        </div>

        <div class="rz-lobby-grid">
          <button type="button" class="rz-lobby-card solo" id="rzBtnModeSolo">
            <span class="rz-lobby-icon">🎮</span>
            <span class="rz-lobby-tag">1인용 싱글 플레이</span>
            <h4>혼자하기 (AI 동물 친구들과 대결)</h4>
            <p>곰돌이·토끼·펭귄 AI 라이벌과 함께 24칸 부자 마을을 탐험해요!</p>
            <span class="rz-lobby-cta">바로 시작하기 →</span>
          </button>

          <button type="button" class="rz-lobby-card group" id="rzBtnModeGroup">
            <span class="rz-lobby-icon">👨‍👩‍👧‍👦</span>
            <span class="rz-lobby-tag">Supabase 실시간 동기화</span>
            <h4>모둠활동 (우리 반 친구들과 2~5인 실시간 대결)</h4>
            <p>6자리 방 코드와 QR코드로 모여 실시간으로 주사위와 말판을 함께 공유해요!</p>
            <span class="rz-lobby-cta">모둠 대기실 이동 →</span>
          </button>
        </div>
        ${soloCharModalHtml}
      </div>
    `;

    const loginBtn = document.getElementById("rzGoogleLoginBtn");
    if (loginBtn) {
      loginBtn.addEventListener("click", () => {
        if (window.sbAuth && typeof window.sbAuth.signInWithGoogle === "function") {
          window.sbAuth.signInWithGoogle();
        }
      });
    }

    const bgmBtn = document.getElementById("rzBgmToggleBtn");
    if (bgmBtn) bgmBtn.addEventListener("click", () => { RichZooSound.toggleBgm(); renderRichZooUI(); });

    const sfxBtn = document.getElementById("rzSfxToggleBtn");
    if (sfxBtn) sfxBtn.addEventListener("click", () => { RichZooSound.toggleSfx(); renderRichZooUI(); });

    const soloBtn = document.getElementById("rzBtnModeSolo");
    if (soloBtn) {
      soloBtn.addEventListener("click", () => {
        richZooState.showSoloCharModal = true;
        renderRichZooUI();
      });
    }

    root.querySelectorAll("[data-rz-solo-tok]").forEach((btn) => {
      btn.addEventListener("click", () => {
        richZooState.selectedSoloTokenId = btn.getAttribute("data-rz-solo-tok");
        renderRichZooUI();
      });
    });

    const soloCancelBtn = document.getElementById("rzSoloPickCancelBtn");
    if (soloCancelBtn) {
      soloCancelBtn.addEventListener("click", () => {
        richZooState.showSoloCharModal = false;
        renderRichZooUI();
      });
    }

    const soloStartBtn = document.getElementById("rzSoloPickStartBtn");
    if (soloStartBtn) {
      soloStartBtn.addEventListener("click", () => {
        richZooState.showSoloCharModal = false;
        richZooState.screen = "solo";
        resetRichZooGame();
      });
    }

    const groupBtn = document.getElementById("rzBtnModeGroup");
    if (groupBtn) {
      groupBtn.addEventListener("click", () => {
        richZooState.screen = "group_lobby";
        renderRichZooUI();
      });
    }
  }

  function renderRichZooGroupLobby(root) {
    const prof = getAuthUserInfo();
    const g = richZooState.group;
    const count = g.members.length;
    const readyCount = g.members.filter((m) => m.isReady && m.tokenId).length;
    const canStart = g.isHost && count >= MIN_RZ_GROUP && count <= MAX_RZ_GROUP && readyCount === count;
    const inviteUrl = g.joined ? getRzInviteUrl(g.code) : "";
    const qrUrl = inviteUrl
      ? `https://api.qrserver.com/v1/create-qr-code/?size=200x200&margin=8&data=${encodeURIComponent(inviteUrl)}`
      : "";
    const meMember = g.members.find((m) => prof.id && m.userId === prof.id);

    const tokenPickerHtml = GROUP_TOKENS.map((tok) => {
      const owner = g.members.find((m) => m.tokenId === tok.id);
      const isMine = owner && prof.id && owner.userId === prof.id;
      const isTaken = Boolean(owner && !isMine);
      return `
        <button type="button" class="rz-token-pick-btn ${isMine ? "is-mine" : ""} ${isTaken ? "is-taken" : ""}"
          data-rz-pick-tok="${tok.id}" ${isTaken ? "disabled" : ""}>
          <span class="rz-pick-svg">${getRzCharacterSvg(tok.id, 42)}</span>
          <strong>${tok.name}</strong>
          <small>${isMine ? "✅ 내 말" : isTaken ? `🔒 ${owner.nickname}` : tok.flagColorName}</small>
        </button>
      `;
    }).join("");

    const bodyHtml = g.joined
      ? `
        <div class="rz-grp-wait-grid">
          <div class="rz-grp-qr-box">
            <span class="rz-plaza-pill">방 코드: ${g.code}</span>
            <h3>📱 QR코드로 친구 초대</h3>
            <img src="${qrUrl}" alt="방 ${g.code} QR코드" class="rz-qr-img" />
            <input type="text" readonly class="rz-invite-inp" value="${inviteUrl}" />
            <button type="button" class="rz-copy-btn" id="rzBtnCopyLink">
              ${g.copied ? "✅ 복사 완료!" : "🔗 링크 복사"}
            </button>
          </div>

          <div class="rz-side-panel">
            <div class="rz-side-head">
              <h3>🐾 모둠원 (${count}/${MAX_RZ_GROUP}명 · 준비 ${readyCount}/${count})</h3>
              <span>최소 ${MIN_RZ_GROUP}명</span>
            </div>
            <div class="rz-players-list">
              ${g.members
                .map((m) => {
                  const tok = GROUP_TOKENS.find((t) => t.id === m.tokenId);
                  return `
                    <div class="rz-grp-member-row">
                      <span>${tok ? `${tok.emoji} ${tok.name}` : "❔ 말 미선택"}</span>
                      <strong>${m.nickname}${m.isHost ? " (방장)" : ""}</strong>
                      <span class="rz-ready-tag ${m.isReady ? "ok" : ""}">${m.isReady ? "✅ 준비 완료" : "⏳ 대기"}</span>
                    </div>
                  `;
                })
                .join("")}
            </div>
            <div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:auto;">
              <button type="button" class="rz-btn-confirm" style="flex:1; padding:0 12px;" id="rzBtnGrpReady">
                ${meMember && meMember.isReady ? "⏸️ 준비 취소" : "✋ 준비 완료"}
              </button>
              ${
                g.isHost
                  ? `<button type="button" class="rz-roll-btn" style="flex:1;" id="rzBtnGrpStart" ${canStart ? "" : "disabled"}>
                      ${canStart ? "🚀 게임 시작!" : `⏳ ${MIN_RZ_GROUP}명 이상 준비 필요`}
                    </button>`
                  : ""
              }
              <button type="button" class="rz-reset-btn" id="rzBtnGrpLeave">🚪 나가기</button>
            </div>
          </div>
        </div>

        <div class="rz-side-panel">
          <div class="rz-side-head">
            <h3>🎭 동물 말 선택 (여우 · 곰 · 토끼 · 펭귄 · 호랑이)</h3>
            <span>중복 선택 불가</span>
          </div>
          <div class="rz-token-pick-grid">${tokenPickerHtml}</div>
        </div>
      `
      : `
        <div class="rz-lobby-grid">
          <div class="rz-lobby-card solo" style="cursor:default;">
            <h4>🏠 새 모둠 방 만들기</h4>
            <p>6자리 방 코드와 초대 QR코드를 만들어 친구들을 초대해요. (2~5명)</p>
            <button type="button" class="rz-roll-btn" id="rzBtnCreateRoom">✨ 6자리 방 만들기</button>
          </div>
          <div class="rz-lobby-card group" style="cursor:default;">
            <h4>🔑 방 코드로 입장하기</h4>
            <p>친구가 알려 준 6자리 방 코드를 입력해 입장해요.</p>
            <div style="display:flex; gap:8px; width:100%;">
              <input type="text" id="rzRoomCodeInp" class="rz-code-inp" placeholder="예: RZ4821" value="${g.code}" maxlength="6" />
              <button type="button" class="rz-btn-confirm" style="padding:0 16px;" id="rzBtnJoinRoom">입장하기</button>
            </div>
          </div>
        </div>
      `;

    root.innerHTML = `
      <div class="rz-world">
        <header class="rz-topbar">
          <div style="display:flex; align-items:center; gap:10px;">
            <button type="button" class="rz-reset-btn" id="rzGrpBackLobbyBtn">⬅️ 모드 선택으로</button>
            <h2 class="rz-brand-title" style="font-size:1.15rem;">👨‍👩‍👧‍👦 부자 동물원 모둠 대기실 (2~5명)</h2>
          </div>
          <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
            <button type="button" class="rz-sound-btn ${RichZooSound.isBgmOn() ? "is-on" : ""}" id="rzBgmToggleBtn">
              ${RichZooSound.isBgmOn() ? "🎵 BGM 끄기" : "🎵 BGM 켜기"}
            </button>
            ${
              prof.loggedIn
                ? `<span class="rz-auth-pill ok">🟢 ${prof.name}</span>`
                : `<button type="button" class="rz-auth-login-btn" id="rzGoogleLoginBtn">🔑 Google 로그인하기</button>`
            }
          </div>
        </header>
        ${g.errorMsg ? `<div class="rz-err-banner">${g.errorMsg}</div>` : ""}
        ${g.statusMsg ? `<div class="rz-info-banner">${g.statusMsg}</div>` : ""}
        ${bodyHtml}
      </div>
    `;

    const backBtn = document.getElementById("rzGrpBackLobbyBtn");
    if (backBtn) {
      backBtn.addEventListener("click", () => {
        RichZooSound.stopBgm();
        leaveRzGroupChannel();
        richZooState.screen = "lobby";
        renderRichZooUI();
      });
    }
    const loginBtn = document.getElementById("rzGoogleLoginBtn");
    if (loginBtn) {
      loginBtn.addEventListener("click", () => {
        if (window.sbAuth && typeof window.sbAuth.signInWithGoogle === "function") {
          window.sbAuth.signInWithGoogle();
        }
      });
    }
    const bgmBtn = document.getElementById("rzBgmToggleBtn");
    if (bgmBtn) bgmBtn.addEventListener("click", () => { RichZooSound.toggleBgm(); renderRichZooUI(); });

    const createBtn = document.getElementById("rzBtnCreateRoom");
    if (createBtn) {
      createBtn.addEventListener("click", () => {
        const code = "RZ" + Math.floor(1000 + Math.random() * 9000);
        connectRzRealtimeRoom(code, true);
      });
    }
    const joinBtn = document.getElementById("rzBtnJoinRoom");
    if (joinBtn) {
      joinBtn.addEventListener("click", () => {
        const inp = document.getElementById("rzRoomCodeInp");
        connectRzRealtimeRoom(inp ? inp.value : "", false);
      });
    }
    const copyBtn = document.getElementById("rzBtnCopyLink");
    if (copyBtn && inviteUrl) {
      copyBtn.addEventListener("click", async () => {
        try { await navigator.clipboard.writeText(inviteUrl); } catch (e) {}
        g.copied = true;
        renderRichZooUI();
      });
    }
    root.querySelectorAll("[data-rz-pick-tok]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        if (!meMember) return;
        const tid = btn.getAttribute("data-rz-pick-tok");
        if (g.members.some((m) => m.tokenId === tid && m.userId !== prof.id)) return;
        meMember.tokenId = tid;
        await syncRzPresence();
        renderRichZooUI();
      });
    });
    const readyBtn = document.getElementById("rzBtnGrpReady");
    if (readyBtn && meMember) {
      readyBtn.addEventListener("click", async () => {
        if (!meMember.tokenId) {
          g.errorMsg = "먼저 동물 말을 선택해 주세요!";
          renderRichZooUI();
          return;
        }
        g.errorMsg = "";
        meMember.isReady = !meMember.isReady;
        await syncRzPresence();
        renderRichZooUI();
      });
    }
    const startBtn = document.getElementById("rzBtnGrpStart");
    if (startBtn) startBtn.addEventListener("click", startGroupRichZooGame);

    const leaveBtn = document.getElementById("rzBtnGrpLeave");
    if (leaveBtn) {
      leaveBtn.addEventListener("click", () => {
        leaveRzGroupChannel();
        renderRichZooUI();
      });
    }
  }

  function renderRichZooUI() {
    const root = document.getElementById("richZooRoot");
    if (!root) return;
    if (richZooState.screen === "lobby") {
      renderRichZooLobby(root);
    } else if (richZooState.screen === "group_lobby") {
      renderRichZooGroupLobby(root);
    } else {
      renderRichZooBoard(root);
    }
  }

  function checkPendingRzInvite() {
    let pending = "";
    try {
      const params = new URLSearchParams(window.location.search);
      const fromUrl = params.get("rich_zoo_room");
      if (fromUrl) {
        pending = fromUrl.trim().toUpperCase();
        sessionStorage.setItem("rich_zoo_pending_room", pending);
      } else {
        pending = sessionStorage.getItem("rich_zoo_pending_room") || "";
      }
    } catch (e) {}
    if (!pending) return;
    const eduBtn = document.getElementById("tabBtnEduElementary");
    if (eduBtn) eduBtn.click();
    if (typeof window.switchElemEduSubTab === "function") window.switchElemEduSubTab("richzoo");
    richZooState.screen = "group_lobby";
    richZooState.group.code = pending;
    if (window.sbUser && !richZooState.group.joined) {
      connectRzRealtimeRoom(pending, false);
    } else {
      renderRichZooUI();
    }
  }

  window.initRichZooIfNeeded = function () {
    if (!richZooState.initialized) {
      richZooState.initialized = true;
      richZooState.screen = "lobby";
      richZooState.tiles = createInitialTiles();
      richZooState.players = createInitialPlayers();
      richZooState.logs = ["🏁 부자 동물원 대모험이 시작되었습니다! 모두 현금 10,000원으로 출발합니다."];
    }
    renderRichZooUI();
  };

  window.addEventListener("sb-auth-changed", () => {
    if (richZooState.initialized) {
      const prof = getAuthUserInfo();
      if (richZooState.screen === "solo" && richZooState.players.length && richZooState.players[0]) {
        richZooState.players[0].name = prof.loggedIn ? `${prof.name} (나)` : "여우 (나)";
      }
      renderRichZooUI();
    }
    checkPendingRzInvite();
  });

  document.addEventListener("DOMContentLoaded", () => {
    const pane = document.getElementById("paneRichZoo");
    if (pane && pane.style.display !== "none") {
      window.initRichZooIfNeeded();
    }
    setTimeout(checkPendingRzInvite, 300);
  });
})();
