/* ==========================================================================
   [놀이터] 주린이 동물원: 숲속 주식 대탐험 (턴제 주식 게임 엔진 + UI)
   ========================================================================== */
(function () {
  const INITIAL_CASH = 10000;
  const INITIAL_PRICE = 1000;
  const MIN_PRICE = 200;
  const MAX_ROUNDS = 10;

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

  const ROUND_NEWS_POOL = [
    "숲속 마을에 초고속 도토리 와이파이가 설치되었어요! 동물 친구들이 주식 시장을 유심히 보고 있네요.",
    "곰돌이 제과점에서 새로운 벌꿀 카스텔라를 출시해 긴 줄이 이어졌어요!",
    "토끼 택배가 숲속 전역 당일 배송을 시작하면서 당근 에너지 수요가 늘고 있어요.",
    "북극 펭귄 연구소가 깨끗한 빙하수 발전기를 공개해 큰 관심을 받고 있어요.",
    "숲속 장터에 손님이 북적북적! 사고 싶은 사람이 많으면 주가가 오를 확률이 커져요.",
    "비 오는 날씨가 이어져 다들 우산을 쓰고 집에서 달콤한 간식을 찾고 있어요.",
    "숲속 운동회 시즌! 빠른 씽씽카와 시원한 얼음 음료가 인기 만점이에요.",
    "수요와 공급의 법칙! 내가 많이 사면 인기가 올라가고, 많이 팔면 주가가 내려가기 쉬워요.",
    "마지막 스퍼트! 10라운드 종료 시 총 자산이 가장 높은 친구가 숲속 투자왕이 돼요.",
  ];

  const zooState = {
    initialized: false,
    round: 1,
    finished: false,
    cash: INITIAL_CASH,
    newsText:
      "<strong>[1라운드 시작]</strong> 초기 자본 10,000원으로 숲속 주식 탐험을 시작해요! 모든 기업 주가는 1,000원부터 출발합니다.",
    hintText:
      "💡 <strong>부엉이 선생님의 힌트:</strong> 사고 싶은 주식을 <strong>[1주 사기]</strong>로 담은 뒤 <strong>[다음 라운드로!]</strong>를 눌러 보세요. 많이 산 기업일수록 다음 라운드에 오를 확률이 높아져요!",
    companies: [],
  };

  function createInitialCompanies() {
    return COMPANY_META.map((meta) => ({
      ...meta,
      price: INITIAL_PRICE,
      prevPrice: INITIAL_PRICE,
      diff: 0,
      shares: 0,
      totalCost: 0,
      roundNetDemand: 0,
      mood: "flat", // "up" | "down" | "flat"
    }));
  }

  function resetZooGame() {
    zooState.round = 1;
    zooState.finished = false;
    zooState.cash = INITIAL_CASH;
    zooState.companies = createInitialCompanies();
    zooState.newsText =
      "<strong>[1라운드 시작]</strong> 초기 자본 10,000원으로 숲속 주식 탐험을 시작해요! 모든 기업 주가는 1,000원부터 출발합니다.";
    zooState.hintText =
      "💡 <strong>부엉이 선생님의 힌트:</strong> 사고 싶은 주식을 <strong>[1주 사기]</strong>로 담은 뒤 <strong>[다음 라운드로!]</strong>를 눌러 보세요. 많이 산 기업일수록 다음 라운드에 오를 확률이 높아져요!";
    renderZooBoardUI();
  }

  function formatWon(n) {
    return Number(n || 0).toLocaleString("ko-KR") + "원";
  }

  function getPriceLevel(price) {
    if (price <= 500) return 1;
    if (price <= 800) return 2;
    if (price <= 1200) return 3;
    if (price <= 1600) return 4;
    return 5;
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
    // ice (penguin)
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
    if (zooState.finished) return;
    const comp = zooState.companies.find((c) => c.id === companyId);
    if (!comp) return;
    if (zooState.cash < comp.price) return;

    zooState.cash -= comp.price;
    comp.shares += 1;
    comp.totalCost += comp.price;
    comp.roundNetDemand += 1;
    renderZooBoardUI();
  }

  function sellOneShare(companyId) {
    if (zooState.finished) return;
    const comp = zooState.companies.find((c) => c.id === companyId);
    if (!comp || comp.shares <= 0) return;

    const avgCost = comp.totalCost / comp.shares;
    zooState.cash += comp.price;
    comp.shares -= 1;
    comp.totalCost = comp.shares === 0 ? 0 : Math.max(0, Math.round(comp.totalCost - avgCost));
    comp.roundNetDemand -= 1;
    renderZooBoardUI();
  }

  function endTurn() {
    if (zooState.finished) return;

    const movers = [];
    let dividendTotal = 0;

    zooState.companies.forEach((c) => {
      const oldPrice = c.price;
      // 수요(매수)가 많을수록 상승 확률 증가, 공급(매도)이 많을수록 하락 확률 증가
      const demandShift = Math.max(-0.35, Math.min(0.35, c.roundNetDemand * 0.12));
      const upProb = Math.max(0.12, Math.min(0.88, 0.5 + demandShift));

      const step = c.steps[Math.floor(Math.random() * c.steps.length)];
      const isUp = Math.random() < upProb;
      const rawNew = isUp ? oldPrice + step : oldPrice - step;
      // 최소 200원 하한선 (상장폐지 방지) & 100원 단위 유지
      const newPrice = Math.max(MIN_PRICE, Math.round(rawNew / 100) * 100);

      c.prevPrice = oldPrice;
      c.price = newPrice;
      c.diff = newPrice - oldPrice;
      c.mood = c.diff > 0 ? "up" : c.diff < 0 ? "down" : "flat";

      if (c.id === "honey" && c.shares > 0) {
        dividendTotal += c.shares * 100;
      }

      movers.push({
        name: `${c.emoji} ${c.name}`,
        diff: c.diff,
        demand: c.roundNetDemand,
      });

      c.roundNetDemand = 0;
    });

    if (dividendTotal > 0) {
      zooState.cash += dividendTotal;
    }

    const best = movers.slice().sort((a, b) => b.diff - a.diff)[0];
    const baseNews = ROUND_NEWS_POOL[(zooState.round - 1) % ROUND_NEWS_POOL.length];

    if (zooState.round >= MAX_ROUNDS) {
      zooState.finished = true;
      zooState.newsText = `<strong>[10라운드 종료!]</strong> 모든 탐험이 끝났어요! ${
        dividendTotal > 0 ? `꿀단지푸드 배당금 <strong>+${formatWon(dividendTotal)}</strong>도 받았어요!` : ""
      }`;
      zooState.hintText =
        "🏆 <strong>탐험 완료!</strong> 아래 최종 성적표를 확인하고, <strong>[새 게임 시작]</strong> 버튼으로 다시 도전해 보세요!";
    } else {
      zooState.round += 1;
      const moverNote =
        best && best.diff > 0
          ? `이번 턴엔 <strong>${best.name}</strong>가 <strong>+${formatWon(best.diff)}</strong> 가장 크게 올랐어요!`
          : "이번 라운드는 조용한 숨고르기 장세였어요.";
      const divNote =
        dividendTotal > 0 ? ` 🍯 꿀단지푸드 배당금 <strong>+${formatWon(dividendTotal)}</strong> 입금!` : "";
      zooState.newsText = `<strong>[${zooState.round}라운드 속보]</strong> ${baseNews} ${moverNote}${divNote}`;

      const highDemand = movers.find((m) => m.demand >= 2);
      const highSell = movers.find((m) => m.demand <= -2);
      if (highDemand) {
        zooState.hintText = `💡 <strong>수요 효과:</strong> 지난 라운드에 <strong>${highDemand.name}</strong>를 많이 사서 인기가 높아졌어요!`;
      } else if (highSell) {
        zooState.hintText = `💡 <strong>공급 효과:</strong> 지난 라운드에 <strong>${highSell.name}</strong> 매도가 많아 주가가 약해질 수 있었어요.`;
      } else {
        zooState.hintText =
          "💡 <strong>부엉이 선생님의 힌트:</strong> 주가가 200원 아래로는 떨어지지 않아요. 싼 값에 사서 비쌀 때 파는 타이밍을 노려보세요!";
      }
    }

    renderZooBoardUI();
  }

  function renderZooBoardUI() {
    const root = document.getElementById("zooStockRoot");
    if (!root) return;

    const stockValue = zooState.companies.reduce((sum, c) => sum + c.shares * c.price, 0);
    const totalAssets = zooState.cash + stockValue;
    const profit = totalAssets - INITIAL_CASH;
    const profitSign = profit > 0 ? "+" : "";

    const roundsHtml = Array.from({ length: MAX_ROUNDS }, (_, idx) => {
      const r = idx + 1;
      const cls = r === zooState.round ? "current" : r < zooState.round ? "done" : "";
      return `<div class="zoo-round-step ${cls}">${r}R</div>`;
    }).join("");

    const cardsHtml = zooState.companies
      .map((c) => {
        const canBuy = !zooState.finished && zooState.cash >= c.price;
        const canSell = !zooState.finished && c.shares > 0;
        const diffClass = c.diff > 0 ? "up" : c.diff < 0 ? "down" : "flat";
        const diffText =
          c.diff > 0
            ? `▲ +${formatWon(c.diff)}`
            : c.diff < 0
              ? `▼ -${formatWon(Math.abs(c.diff))}`
              : "― 0원";
        const level = getPriceLevel(c.price);

        return `
          <article class="zoo-stock-card ${c.theme} mood-${c.mood}">
            <div>
              <div class="zoo-card-head">
                <div class="zoo-avatar-svg mood-${c.mood}">${getCompanySvg(c.id, c.mood)}</div>
                <div>
                  <h4 class="zoo-corp-name">${c.emoji} ${c.name}</h4>
                  <span class="zoo-corp-tag">${c.sector} · ${c.trait}</span>
                </div>
              </div>
              <p class="zoo-corp-desc" style="margin-top:10px;">${c.desc}</p>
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
        const avgText =
          c.shares > 0 ? `평균 ${formatWon(Math.round(c.totalCost / c.shares / 100) * 100)}` : "보유 없음";
        return `
          <div class="zoo-holding-row">
            <span>${c.emoji} ${c.name}</span>
            <span style="text-align:center; color:#0284c7;">${c.shares}주</span>
            <span style="text-align:right; color:#0f172a;">${avgText}</span>
          </div>
        `;
      })
      .join("");

    const gradeLabel =
      totalAssets >= 15000
        ? "👑 전설의 숲속 워런 버핏!"
        : totalAssets >= 12000
          ? "🌟 똑똑한 숲속 투자왕!"
          : totalAssets >= 10000
            ? "🌱 성실한 새싹 투자자!"
            : "🐾 다음엔 더 잘할 수 있어요!";

    const finishBannerHtml = zooState.finished
      ? `
        <div class="zoo-finish-banner">
          <div>
            <strong>🎉 10라운드 탐험 완료! — ${gradeLabel}</strong>
            <span>최종 총 자산: <strong>${formatWon(totalAssets)}</strong> (초기 자본 대비 ${profitSign}${formatWon(profit)})</span>
          </div>
          <button type="button" class="zoo-restart-btn" id="zooRestartBtn">🔄 새 게임 시작</button>
        </div>
      `
      : "";

    root.innerHTML = `
      <div class="zoo-world">
        <header class="zoo-top-hud">
          <div class="zoo-brand">
            <div class="zoo-brand-badge">🐾</div>
            <div>
              <h2 class="zoo-brand-title">주린이 동물원: 숲속 주식 대탐험</h2>
              <p class="zoo-brand-sub">100원 단위로 배우는 수요·공급 턴제 주식 보드게임</p>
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
                <span class="zoo-hud-label">보유 현금</span>
                <span class="zoo-hud-val">${formatWon(zooState.cash)}</span>
              </div>
            </div>
            <div class="zoo-hud-pill total">
              <span class="zoo-hud-emoji">🏆</span>
              <div class="zoo-hud-info">
                <span class="zoo-hud-label">총 자산 (${profitSign}${formatWon(profit)})</span>
                <span class="zoo-hud-val">${formatWon(totalAssets)}</span>
              </div>
            </div>
            <button type="button" class="zoo-mini-reset-btn" id="zooHeaderResetBtn" title="처음부터 다시하기">🔄 초기화</button>
          </div>
        </header>

        <div class="zoo-round-track" aria-label="라운드 진행 현황">
          ${roundsHtml}
        </div>

        ${finishBannerHtml}

        <section>
          <div class="zoo-section-label">
            <h3>🌳 숲속 동물 기업 주가 현황판</h3>
            <span class="zoo-section-hint">최저 주가 안전장치 200원 · 계단 위 🚩 깃발이 현재 주가 위치!</span>
          </div>
          <div class="zoo-board-grid">
            ${cardsHtml}
          </div>
        </section>

        <section class="zoo-bottom-grid">
          <div class="zoo-panel-card">
            <h3 class="zoo-panel-title">🎒 내 주식 보유 현황</h3>
            <div class="zoo-holdings-list">
              ${holdingsHtml}
            </div>
          </div>

          <div class="zoo-panel-card">
            <h3 class="zoo-panel-title">🦉 숲속 뉴스 &amp; 힌트 창</h3>
            <div class="zoo-news-bubble">${zooState.newsText}</div>
            <div class="zoo-hint-box">${zooState.hintText}</div>
            <button type="button" class="zoo-end-turn-btn" id="zooEndTurnBtn" ${zooState.finished ? "disabled" : ""}>
              ${zooState.finished ? "🏁 게임 종료!" : `🎲 ${zooState.round}라운드 마치고 다음으로! (턴 종료)`}
            </button>
          </div>
        </section>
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
  }

  window.initZooStockIfNeeded = function () {
    if (!zooState.initialized) {
      zooState.initialized = true;
      zooState.companies = createInitialCompanies();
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
