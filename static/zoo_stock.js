/* ==========================================================================
   [놀이터] 주린이 동물원: 숲속 주식 대탐험 (UI 프로토타입 모듈)
   ========================================================================== */
(function () {
  const zooState = {
    initialized: false,
  };

  const ZOO_COMPANIES = [
    {
      id: "acorn",
      emoji: "🐿️",
      name: "도토리테크",
      sector: "IT / 기술주",
      trait: "변동성 큼 ⚡",
      desc: "최신 도토리 AI 칩을 만드는 숲속 IT 대장주! 오를 때도 내릴 때도 화끈해요.",
      theme: "theme-acorn",
      price: "12,000원",
      diffText: "▲ +1,500원",
      diffClass: "up",
      level: 4,
      shares: 2,
      avgPrice: "10,500원",
      svg: `
        <svg viewBox="0 0 64 64" width="44" height="44" aria-hidden="true">
          <circle cx="32" cy="34" r="22" fill="#ffedd5"/>
          <path d="M20 26c0-7 5-12 12-12s12 5 12 12H20z" fill="#b45309"/>
          <rect x="29" y="10" width="6" height="6" rx="2" fill="#78350f"/>
          <ellipse cx="32" cy="37" rx="13" ry="14" fill="#d97706"/>
          <rect x="24" y="32" width="16" height="10" rx="2" fill="#38bdf8" stroke="#fff" stroke-width="1.5"/>
        </svg>
      `,
    },
    {
      id: "honey",
      emoji: "🐻",
      name: "꿀단지푸드",
      sector: "필수소비재",
      trait: "안정적 · 배당금 지급 🍯",
      desc: "매일 먹는 맛있는 꿀과 빵을 팔아요. 흔들림이 적고 보너스 배당금을 줘요!",
      theme: "theme-honey",
      price: "10,000원",
      diffText: "▲ +300원",
      diffClass: "up",
      level: 3,
      shares: 3,
      avgPrice: "9,700원",
      svg: `
        <svg viewBox="0 0 64 64" width="44" height="44" aria-hidden="true">
          <circle cx="20" cy="20" r="7" fill="#92400e"/>
          <circle cx="44" cy="20" r="7" fill="#92400e"/>
          <circle cx="32" cy="34" r="18" fill="#b45309"/>
          <ellipse cx="32" cy="39" rx="9" ry="7" fill="#fef3c7"/>
          <circle cx="26" cy="31" r="2.2" fill="#1e293b"/>
          <circle cx="38" cy="31" r="2.2" fill="#1e293b"/>
          <circle cx="32" cy="37" r="2.5" fill="#451a03"/>
        </svg>
      `,
    },
    {
      id: "carrot",
      emoji: "🐰",
      name: "당근모빌리티",
      sector: "운송 / 에너지",
      trait: "유행에 민감 🚀",
      desc: "친환경 당근 로켓과 씽씽카를 만들어요. 숲속 유행을 타면 엄청나게 빨라져요!",
      theme: "theme-carrot",
      price: "8,500원",
      diffText: "▼ -500원",
      diffClass: "down",
      level: 2,
      shares: 1,
      avgPrice: "9,000원",
      svg: `
        <svg viewBox="0 0 64 64" width="44" height="44" aria-hidden="true">
          <ellipse cx="25" cy="18" rx="5" ry="13" fill="#fbcfe8" stroke="#f472b6" stroke-width="2"/>
          <ellipse cx="39" cy="18" rx="5" ry="13" fill="#fbcfe8" stroke="#f472b6" stroke-width="2"/>
          <circle cx="32" cy="38" r="16" fill="#fff1f2" stroke="#f9a8d4" stroke-width="2"/>
          <circle cx="27" cy="36" r="2.2" fill="#1e293b"/>
          <circle cx="37" cy="36" r="2.2" fill="#1e293b"/>
          <ellipse cx="32" cy="41" rx="2.8" ry="2" fill="#fb7185"/>
        </svg>
      `,
    },
    {
      id: "ice",
      emoji: "🐧",
      name: "얼음물산",
      sector: "친환경 / 자원",
      trait: "이벤트 급등락 ❄️",
      desc: "깨끗한 빙하수와 시원한 바람 에너지를 팔아요. 날씨 뉴스에 따라 크게 움직여요!",
      theme: "theme-ice",
      price: "11,000원",
      diffText: "― 0원",
      diffClass: "flat",
      level: 3,
      shares: 0,
      avgPrice: "-",
      svg: `
        <svg viewBox="0 0 64 64" width="44" height="44" aria-hidden="true">
          <ellipse cx="32" cy="36" rx="18" ry="20" fill="#0284c7"/>
          <ellipse cx="32" cy="40" rx="12" ry="14" fill="#f8fafc"/>
          <circle cx="27" cy="30" r="2.2" fill="#0f172a"/>
          <circle cx="37" cy="30" r="2.2" fill="#0f172a"/>
          <polygon points="32,33 28,38 36,38" fill="#f59e0b"/>
        </svg>
      `,
    },
  ];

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

  function renderZooBoardUI() {
    const root = document.getElementById("zooStockRoot");
    if (!root) return;

    const roundsHtml = Array.from({ length: 10 }, (_, idx) => {
      const r = idx + 1;
      return `<div class="zoo-round-step ${r === 1 ? "current" : ""}">${r}R</div>`;
    }).join("");

    const cardsHtml = ZOO_COMPANIES.map(
      (c) => `
      <article class="zoo-stock-card ${c.theme}">
        <div>
          <div class="zoo-card-head">
            <div class="zoo-avatar-svg">${c.svg}</div>
            <div>
              <h4 class="zoo-corp-name">${c.emoji} ${c.name}</h4>
              <span class="zoo-corp-tag">${c.sector} · ${c.trait}</span>
            </div>
          </div>
          <p class="zoo-corp-desc" style="margin-top:10px;">${c.desc}</p>
        </div>

        ${buildStairTrack(c.level)}

        <div>
          <div class="zoo-price-row" style="margin-bottom:10px;">
            <span class="zoo-price-val">${c.price}</span>
            <span class="zoo-price-diff ${c.diffClass}">${c.diffText}</span>
          </div>
          <div class="zoo-card-actions">
            <button type="button" class="zoo-btn-buy">🛒 1주 사기</button>
            <button type="button" class="zoo-btn-sell">💸 1주 팔기</button>
          </div>
        </div>
      </article>
    `
    ).join("");

    const holdingsHtml = ZOO_COMPANIES.map(
      (c) => `
      <div class="zoo-holding-row">
        <span>${c.emoji} ${c.name}</span>
        <span style="text-align:center; color:#0284c7;">${c.shares}주</span>
        <span style="text-align:right; color:#0f172a;">평균 ${c.avgPrice}</span>
      </div>
    `
    ).join("");

    root.innerHTML = `
      <div class="zoo-world">
        <!-- 1. 상단 HUD -->
        <header class="zoo-top-hud">
          <div class="zoo-brand">
            <div class="zoo-brand-badge">🐾</div>
            <div>
              <h2 class="zoo-brand-title">주린이 동물원: 숲속 주식 대탐험</h2>
              <p class="zoo-brand-sub">초등 4~6학년을 위한 턴제 숲속 경제·투자 보드게임</p>
            </div>
          </div>

          <div class="zoo-hud-pills">
            <div class="zoo-hud-pill round">
              <span class="zoo-hud-emoji">🚩</span>
              <div class="zoo-hud-info">
                <span class="zoo-hud-label">현재 라운드</span>
                <span class="zoo-hud-val">1 / 10 라운드</span>
              </div>
            </div>
            <div class="zoo-hud-pill cash">
              <span class="zoo-hud-emoji">🪙</span>
              <div class="zoo-hud-info">
                <span class="zoo-hud-label">보유 현금</span>
                <span class="zoo-hud-val">41,500원</span>
              </div>
            </div>
            <div class="zoo-hud-pill total">
              <span class="zoo-hud-emoji">🏆</span>
              <div class="zoo-hud-info">
                <span class="zoo-hud-label">총 자산</span>
                <span class="zoo-hud-val">104,000원</span>
              </div>
            </div>
          </div>
        </header>

        <!-- 10라운드 진행 트랙 -->
        <div class="zoo-round-track" aria-label="라운드 진행 현황">
          ${roundsHtml}
        </div>

        <!-- 2. 중앙: 4개 동물 기업 주가 현황판 -->
        <section>
          <div class="zoo-section-label">
            <h3>🌳 숲속 동물 기업 주가 현황판</h3>
            <span class="zoo-section-hint">계단 위 🚩 깃발이 현재 주가 위치예요!</span>
          </div>
          <div class="zoo-board-grid">
            ${cardsHtml}
          </div>
        </section>

        <!-- 3. 하단: 내 주식 보유 현황 + 뉴스/힌트 + 턴 종료 버튼 -->
        <section class="zoo-bottom-grid">
          <div class="zoo-panel-card">
            <h3 class="zoo-panel-title">🎒 내 주식 보유 현황</h3>
            <div class="zoo-holdings-list">
              ${holdingsHtml}
            </div>
          </div>

          <div class="zoo-panel-card">
            <h3 class="zoo-panel-title">🦉 숲속 뉴스 &amp; 힌트 창</h3>
            <div class="zoo-news-bubble">
              <strong>[1라운드 속보]</strong> 숲속 마을에 초고속 도토리 와이파이가 설치되었어요! 다람쥐들이 도토리테크 노트북을 줄 서서 사고 있대요.
            </div>
            <div class="zoo-hint-box">
              💡 <strong>부엉이 선생님의 힌트:</strong> 한 회사에만 몰빵하지 말고, 안정적인 <strong>꿀단지푸드</strong>와 성장하는 <strong>도토리테크</strong>를 골고루 담아 보세요!
            </div>
            <button type="button" class="zoo-end-turn-btn">
              🎲 다음 라운드로! (턴 종료)
            </button>
          </div>
        </section>
      </div>
    `;
  }

  window.initZooStockIfNeeded = function () {
    if (!zooState.initialized) {
      zooState.initialized = true;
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
