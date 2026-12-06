/* ==========================================================================
   [놀이터] 주린이 동물원: 숲속 주식 대탐험
   (10R 최종 시상식 + 투자 성향 성적표 + 짝수R 돌발 이벤트 + AI 라이벌 + 대주주 👑 + 40개 뉴스)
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

  function emptyHoldings() {
    return { acorn: 0, honey: 0, carrot: 0, ice: 0 };
  }

  function createInitialPlayerStats() {
    return {
      totalBuys: 0,
      totalSells: 0,
      buysByCompany: emptyHoldings(),
      majorWinsCount: 0,
    };
  }

  const zooState = {
    initialized: false,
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
  };

  function createInitialParticipants() {
    return [
      {
        id: "player",
        emoji: "🧑‍🌾",
        name: "나 (플레이어)",
        shortName: "나",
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
      };
    });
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

  // 플레이어 투자 성향 성적표 분석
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
    };
  }

  // 짝수 라운드(2, 4, 6, 8) 시작 시 8가지 돌발 이벤트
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
    zooState.hintText =
      "💡 <strong>부엉이 선생님의 힌트:</strong> 짝수 라운드(2·4·6·8R)엔 <strong>🎲 돌발 이벤트 카드</strong>가 뽑히고, 3·6·9R 종료 시엔 <strong>👑 대주주 특별 배당</strong>이 지급돼요!";
    renderZooBoardUI();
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
    if (zooState.finished || zooState.activeEvent) return;
    const player = getPlayer();
    const comp = zooState.companies.find((c) => c.id === companyId);
    if (!comp || player.cash < comp.price) return;

    player.cash -= comp.price;
    player.holdings[companyId] += 1;
    player.totalCost[companyId] += comp.price;
    comp.roundNetDemand += 1;

    zooState.playerStats.totalBuys += 1;
    zooState.playerStats.buysByCompany[companyId] += 1;
    renderZooBoardUI();
  }

  function sellOneShare(companyId) {
    if (zooState.finished || zooState.activeEvent) return;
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
    renderZooBoardUI();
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
    if (zooState.finished || zooState.activeEvent) return;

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
      hintByCompany[h.companyId] = h;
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
      zooState.hintText =
        "🏆 <strong>10라운드 탐험 완료!</strong> 시상식과 투자 성향 성적표를 확인하고, <strong>[다시 하기]</strong>로 새 게임에 도전해 보세요!";
    } else {
      zooState.round += 1;
      zooState.roundHints = pickRoundHints();

      if (zooState.round === 2 || zooState.round === 4 || zooState.round === 6 || zooState.round === 8) {
        triggerEvenRoundEvent(zooState.round);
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

    renderZooBoardUI();
  }

  function renderZooBoardUI() {
    const root = document.getElementById("zooStockRoot");
    if (!root) return;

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
            <div class="zoo-news-item">
              <div class="zoo-news-item-head">
                <span class="zoo-news-badge">속보 ${idx + 1}</span>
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
              👍 확인하고 ${ev.round}라운드 시작!
            </button>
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
                <div><span>투자 기업</span><strong>${report.distinctBought} / 4곳</strong></div>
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
              <p class="zoo-brand-sub">돌발 이벤트🎲 · AI 라이벌 · 대주주👑 배당이 어우러진 턴제 보드게임</p>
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
            <button type="button" class="zoo-mini-reset-btn" id="zooHeaderResetBtn" title="처음부터 다시하기">🔄 초기화</button>
          </div>
        </header>

        <section class="zoo-leaderboard-card" aria-label="실시간 총 자산 순위표">
          <div class="zoo-leaderboard-head">
            <h3>🏆 실시간 총 자산 순위표</h3>
            <span>🎲 2·4·6·8R 돌발 이벤트 · 👑 3·6·9R 대주주 특별 배당</span>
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
              <h3 class="zoo-panel-title">📰 숲속 신문사 (다음 라운드 힌트 2개)</h3>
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

    const restartBtn = document.getElementById("zooRestartBtn");
    if (restartBtn) restartBtn.addEventListener("click", resetZooGame);

    const headerResetBtn = document.getElementById("zooHeaderResetBtn");
    if (headerResetBtn) headerResetBtn.addEventListener("click", resetZooGame);

    const showFinalBtn = document.getElementById("zooShowFinalBtn");
    if (showFinalBtn) {
      showFinalBtn.addEventListener("click", () => {
        zooState.showFinalModal = true;
        renderZooBoardUI();
      });
    }

    const finalCloseBtn = document.getElementById("zooFinalCloseBtn");
    if (finalCloseBtn) {
      finalCloseBtn.addEventListener("click", () => {
        zooState.showFinalModal = false;
        renderZooBoardUI();
      });
    }

    const finalRestartBtn = document.getElementById("zooFinalRestartBtn");
    if (finalRestartBtn) finalRestartBtn.addEventListener("click", resetZooGame);

    const evConfirm = document.getElementById("zooEventConfirmBtn");
    if (evConfirm) {
      evConfirm.addEventListener("click", () => {
        zooState.activeEvent = null;
        renderZooBoardUI();
      });
    }
  }

  window.initZooStockIfNeeded = function () {
    if (!zooState.initialized) {
      zooState.initialized = true;
      zooState.companies = createInitialCompanies();
      zooState.participants = createInitialParticipants();
      zooState.playerStats = createInitialPlayerStats();
      zooState.roundHints = pickRoundHints();
      zooState.hintText =
        "💡 <strong>부엉이 선생님의 힌트:</strong> 짝수 라운드(2·4·6·8R)엔 <strong>🎲 돌발 이벤트 카드</strong>가 뽑히고, 3·6·9R 종료 시엔 <strong>👑 대주주 특별 배당</strong>이 지급돼요!";
      renderZooBoardUI();
    }
  };

  document.addEventListener("DOMContentLoaded", () => {
    const pane = document.getElementById("paneZooStock");
    if (pane && pane.style.display !== "none") {
      window.initZooStockIfNeeded();
    }
  });
})();
