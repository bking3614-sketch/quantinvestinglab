/* ==========================================================================
   [퀀트교육연구소 > 초등] 퀀트 스타즈: 우주 주식 투자 대모험 (완성형 주식·퀀트 게임 엔진)
   - 2줄 우주 네온 타이틀 + 5등신 캐릭터 4종 + 3D 주사위 2개(더블 보너스)
   - 스마트 주식 주문창(1주/최대 매수, 보유분 매도, 패스, 저평가도·수익성 별점)
   - 출발지 월급(+2,000C)·배당금(50~150C)·3종+ 분산투자 보너스(+500C)
   - 2:1 액면분할(2,500C 이상) & 구조조정 경고(200C 이하) + 80%/20% 확률 뉴스 추론
   - 12라운드 종료 시 5등신 캐릭터 시상대 & 4대 퀀트 어워드 시상식 모달
   ========================================================================== */
(function () {
  "use strict";

  const ROOT_ID = "quantStarsGameRoot";
  const TOTAL_TILES = 24;
  const SALARY_COINS = 2000;
  const DIVERSIFY_BONUS = 500;
  const INITIAL_COINS = 10000;
  const INITIAL_STOCK_PRICE = 1000;
  const SPLIT_THRESHOLD = 2500;
  const WARN_THRESHOLD = 200;
  const MIN_PRICE = 100;
  const MIN_GROUP_PLAYERS = 2;
  const MAX_GROUP_PLAYERS = 5;

  const FACE_ROTATIONS = {
    1: { x: 0, y: 0 },
    2: { x: 0, y: -90 },
    3: { x: -90, y: 0 },
    4: { x: 90, y: 0 },
    5: { x: 0, y: 90 },
    6: { x: 0, y: 180 },
  };

  const PIP_LAYOUT = {
    1: [5],
    2: [1, 9],
    3: [1, 5, 9],
    4: [1, 3, 7, 9],
    5: [1, 3, 5, 7, 9],
    6: [1, 3, 4, 6, 7, 9],
  };

  // ── 5종 오리지널 5등신 캐릭터 & AI 전략 성향 ────────────────────────────
  const CHARACTERS = [
    {
      id: "lumi",
      name: "루미",
      fullName: "🤖 루미 (Lumi)",
      aiTitle: "AI 루미 (가치투자형)",
      aiStyle: "value",
      role: "퍼센트 계산 도우미",
      color: "#38bdf8",
      perkText: "하늘색 안테나 & LED 모니터 꼬마 계산기 로봇 · 퀴즈 정답 시 +200C 보너스",
      perkType: "quiz_bonus",
    },
    {
      id: "astro",
      name: "아스트로",
      fullName: "🚀 아스트로 (Astro)",
      aiTitle: "AI 아스트로 (모멘텀형)",
      aiStyle: "momentum",
      role: "성장주 탐험가",
      color: "#818cf8",
      perkText: "별 무늬 우주 헬멧 & 제트백팩 우주비행사 · 성장주 매수 5% 할인",
      perkType: "growth_discount",
    },
    {
      id: "stella",
      name: "스텔라",
      fullName: "✨ 스텔라 (Stella)",
      aiTitle: "AI 스텔라 (배당수집형)",
      aiStyle: "dividend",
      role: "배당·복리 마법사",
      color: "#f472b6",
      perkText: "초승달 지팡이 & 별빛 망토 요정 · 출발지 배당금 +25% 마법",
      perkType: "div_boost",
    },
    {
      id: "koby",
      name: "코비",
      fullName: "🛸 코비 (Koby)",
      aiTitle: "AI 코비 (분산투자형)",
      aiStyle: "diversify",
      role: "분산투자 연구원",
      color: "#c084fc",
      perkText: "보라색 우주복 & 홀로그램 고글 발명가 · 3종 이상 보유 시 턴당 +150C",
      perkType: "diversify_bonus",
    },
    {
      id: "nova",
      name: "노바",
      fullName: "🌠 노바 (Nova)",
      aiTitle: "AI 노바 (균형성장형)",
      aiStyle: "balanced",
      role: "복리 파일럿",
      color: "#34d399",
      perkText: "에메랄드 파일럿 슈트 & 별빛 윙팩 · 2종 이상 보유 시 턴당 +100C",
      perkType: "pilot_compound",
    },
  ];

  // ── 5등신 전신 SVG 일러스트 (viewBox="0 0 80 160", 머리1 : 상체2 : 하체2) ──
  function getCharacterSvg(charId, widthPx) {
    const w = widthPx || 44;
    const h = Math.round((w * 160) / 80);

    if (charId === "lumi") {
      return `
        <svg viewBox="0 0 80 160" width="${w}" height="${h}" aria-label="루미">
          <ellipse cx="40" cy="154" rx="21" ry="4.5" fill="rgba(56,189,248,0.28)"/>
          <g class="char-leg-l">
            <rect x="27" y="98" width="9" height="38" rx="4" fill="#334155" stroke="#64748b" stroke-width="1.3"/>
            <rect x="23" y="134" width="15" height="16" rx="6" fill="#0284c7" stroke="#38bdf8" stroke-width="1.4"/>
          </g>
          <g class="char-leg-r">
            <rect x="44" y="98" width="9" height="38" rx="4" fill="#334155" stroke="#64748b" stroke-width="1.3"/>
            <rect x="42" y="134" width="15" height="16" rx="6" fill="#0284c7" stroke="#38bdf8" stroke-width="1.4"/>
          </g>
          <g class="char-arm-l">
            <rect x="13" y="45" width="9" height="38" rx="4.5" fill="#cbd5e1" stroke="#64748b" stroke-width="1.3"/>
            <circle cx="17.5" cy="86" r="5" fill="#38bdf8" stroke="#0284c7" stroke-width="1.2"/>
          </g>
          <g class="char-arm-r">
            <rect x="58" y="45" width="9" height="38" rx="4.5" fill="#cbd5e1" stroke="#64748b" stroke-width="1.3"/>
            <circle cx="62.5" cy="86" r="5" fill="#38bdf8" stroke="#0284c7" stroke-width="1.2"/>
          </g>
          <rect x="24" y="40" width="32" height="58" rx="10" fill="#e2e8f0" stroke="#64748b" stroke-width="1.6"/>
          <rect x="28" y="47" width="24" height="18" rx="4" fill="#0f172a" stroke="#38bdf8" stroke-width="1.2"/>
          <text x="40" y="59" text-anchor="middle" font-size="10" font-weight="800" fill="#38bdf8">%</text>
          <rect x="29" y="70" width="6" height="6" rx="1.5" fill="#38bdf8"/>
          <rect x="37" y="70" width="6" height="6" rx="1.5" fill="#fde047"/>
          <rect x="45" y="70" width="6" height="6" rx="1.5" fill="#f472b6"/>
          <rect x="29" y="79" width="6" height="6" rx="1.5" fill="#60a5fa"/>
          <rect x="37" y="79" width="6" height="6" rx="1.5" fill="#34d399"/>
          <rect x="45" y="79" width="6" height="6" rx="1.5" fill="#a78bfa"/>
          <line x1="40" y1="12" x2="40" y2="5" stroke="#38bdf8" stroke-width="2.4" stroke-linecap="round"/>
          <circle cx="40" cy="4.5" r="3.6" fill="#7dd3fc" stroke="#0284c7" stroke-width="1"/>
          <rect x="24" y="12" width="32" height="26" rx="9" fill="#f8fafc" stroke="#38bdf8" stroke-width="1.8"/>
          <rect x="28" y="17" width="24" height="16" rx="5" fill="#0f172a"/>
          <circle cx="34.5" cy="23.5" r="2.5" fill="#38bdf8"/>
          <circle cx="45.5" cy="23.5" r="2.5" fill="#38bdf8"/>
          <path d="M35 28.5 Q40 31.5 45 28.5" fill="none" stroke="#7dd3fc" stroke-width="1.8" stroke-linecap="round"/>
        </svg>
      `;
    }

    if (charId === "astro") {
      return `
        <svg viewBox="0 0 80 160" width="${w}" height="${h}" aria-label="아스트로">
          <ellipse cx="40" cy="154" rx="21" ry="4.5" fill="rgba(129,140,248,0.28)"/>
          <rect x="19" y="42" width="42" height="38" rx="9" fill="#475569" stroke="#94a3b8" stroke-width="1.4"/>
          <polygon points="24,80 28,93 32,80" fill="#fb923c"/>
          <polygon points="48,80 52,93 56,80" fill="#fb923c"/>
          <g class="char-leg-l">
            <rect x="27" y="98" width="9" height="38" rx="4" fill="#e2e8f0" stroke="#64748b" stroke-width="1.3"/>
            <rect x="23" y="134" width="15" height="16" rx="6" fill="#4f46e5" stroke="#818cf8" stroke-width="1.4"/>
          </g>
          <g class="char-leg-r">
            <rect x="44" y="98" width="9" height="38" rx="4" fill="#e2e8f0" stroke="#64748b" stroke-width="1.3"/>
            <rect x="42" y="134" width="15" height="16" rx="6" fill="#4f46e5" stroke="#818cf8" stroke-width="1.4"/>
          </g>
          <g class="char-arm-l">
            <rect x="13" y="44" width="9" height="38" rx="4.5" fill="#f8fafc" stroke="#64748b" stroke-width="1.3"/>
            <circle cx="17.5" cy="84" r="5" fill="#6366f1"/>
          </g>
          <g class="char-arm-r">
            <rect x="58" y="44" width="9" height="38" rx="4.5" fill="#f8fafc" stroke="#64748b" stroke-width="1.3"/>
            <circle cx="62.5" cy="84" r="5" fill="#6366f1"/>
          </g>
          <rect x="24" y="40" width="32" height="58" rx="11" fill="#f8fafc" stroke="#64748b" stroke-width="1.6"/>
          <rect x="24" y="68" width="32" height="9" fill="#4f46e5"/>
          <polygon points="40,46 42,51 47,51 43,54 44.5,59 40,56 35.5,59 37,54 33,51 38,51" fill="#fde047"/>
          <circle cx="40" cy="23" r="16" fill="#ffffff" stroke="#818cf8" stroke-width="2"/>
          <rect x="27" y="14" width="26" height="17" rx="8" fill="#1e293b"/>
          <path d="M30 18 Q35 15 41 16" fill="none" stroke="#bae6fd" stroke-width="1.6" stroke-linecap="round"/>
          <circle cx="35" cy="23" r="2" fill="#fde047"/>
          <circle cx="45" cy="23" r="2" fill="#fde047"/>
          <polygon points="40,6 41.5,9.5 45,9.5 42,11.5 43,15 40,13 37,15 38,11.5 35,9.5 38.5,9.5" fill="#fde047"/>
        </svg>
      `;
    }

    if (charId === "stella") {
      return `
        <svg viewBox="0 0 80 160" width="${w}" height="${h}" aria-label="스텔라">
          <ellipse cx="40" cy="154" rx="21" ry="4.5" fill="rgba(244,114,182,0.28)"/>
          <path d="M25 42 L13 102 Q40 110 67 102 L55 42 Z" fill="#831843" stroke="#f472b6" stroke-width="1.4"/>
          <circle cx="22" cy="78" r="1.8" fill="#fde047"/>
          <circle cx="58" cy="84" r="1.8" fill="#fde047"/>
          <g class="char-leg-l">
            <rect x="28" y="98" width="8" height="38" rx="4" fill="#fde68a" stroke="#f59e0b" stroke-width="1"/>
            <rect x="24" y="134" width="14" height="16" rx="6" fill="#db2777" stroke="#fbcfe8" stroke-width="1.3"/>
          </g>
          <g class="char-leg-r">
            <rect x="44" y="98" width="8" height="38" rx="4" fill="#fde68a" stroke="#f59e0b" stroke-width="1"/>
            <rect x="42" y="134" width="14" height="16" rx="6" fill="#db2777" stroke="#fbcfe8" stroke-width="1.3"/>
          </g>
          <g class="char-arm-l">
            <rect x="14" y="46" width="8" height="36" rx="4" fill="#fed7aa" stroke="#fb923c" stroke-width="1"/>
            <circle cx="18" cy="83" r="4.5" fill="#fbcfe8"/>
          </g>
          <g class="char-arm-r">
            <rect x="58" y="46" width="8" height="36" rx="4" fill="#fed7aa" stroke="#fb923c" stroke-width="1"/>
            <line x1="65" y1="36" x2="65" y2="95" stroke="#fde047" stroke-width="2.4" stroke-linecap="round"/>
            <path d="M65 23 A8 8 0 1 0 73 35 A6 6 0 1 1 65 23 Z" fill="#fde047" stroke="#eab308" stroke-width="1"/>
          </g>
          <path d="M26 40 L54 40 L58 98 L22 98 Z" fill="#ec4899" stroke="#fbcfe8" stroke-width="1.5"/>
          <polygon points="40,51 42.5,57 49,57 44,61 46,67 40,63 34,67 36,61 31,57 37.5,57" fill="#fde047"/>
          <circle cx="40" cy="23" r="14.5" fill="#a21caf"/>
          <circle cx="40" cy="25" r="12.5" fill="#ffedd5" stroke="#f472b6" stroke-width="1.2"/>
          <path d="M27 22 Q40 10 53 22 Q46 16 40 18 Q34 16 27 22 Z" fill="#9333ea"/>
          <circle cx="35.5" cy="25" r="2" fill="#1e293b"/>
          <circle cx="44.5" cy="25" r="2" fill="#1e293b"/>
          <path d="M37 30.5 Q40 33 43 30.5" fill="none" stroke="#e11d48" stroke-width="1.6" stroke-linecap="round"/>
        </svg>
      `;
    }

    if (charId === "nova") {
      return `
        <svg viewBox="0 0 80 160" width="${w}" height="${h}" aria-label="노바">
          <ellipse cx="40" cy="154" rx="21" ry="4.5" fill="rgba(52,211,153,0.28)"/>
          <polygon points="24,52 9,68 24,78" fill="#10b981" stroke="#6ee7b7" stroke-width="1.3"/>
          <polygon points="56,52 71,68 56,78" fill="#10b981" stroke="#6ee7b7" stroke-width="1.3"/>
          <g class="char-leg-l">
            <rect x="27" y="98" width="9" height="38" rx="4" fill="#065f46" stroke="#34d399" stroke-width="1.3"/>
            <rect x="23" y="134" width="15" height="16" rx="6" fill="#047857" stroke="#6ee7b7" stroke-width="1.4"/>
          </g>
          <g class="char-leg-r">
            <rect x="44" y="98" width="9" height="38" rx="4" fill="#065f46" stroke="#34d399" stroke-width="1.3"/>
            <rect x="42" y="134" width="15" height="16" rx="6" fill="#047857" stroke="#6ee7b7" stroke-width="1.4"/>
          </g>
          <g class="char-arm-l">
            <rect x="13" y="45" width="9" height="36" rx="4.5" fill="#10b981" stroke="#6ee7b7" stroke-width="1.3"/>
            <circle cx="17.5" cy="83" r="5" fill="#fde047"/>
          </g>
          <g class="char-arm-r">
            <rect x="58" y="45" width="9" height="36" rx="4.5" fill="#10b981" stroke="#6ee7b7" stroke-width="1.3"/>
            <circle cx="62.5" cy="83" r="5" fill="#fde047"/>
          </g>
          <rect x="24" y="40" width="32" height="58" rx="10" fill="#059669" stroke="#6ee7b7" stroke-width="1.6"/>
          <rect x="24" y="70" width="32" height="7" fill="#fde047"/>
          <polygon points="40,46 42.5,52 48.5,52 43.8,55.5 45.5,61 40,57.5 34.5,61 36.2,55.5 31.5,52 37.5,52" fill="#fde047"/>
          <circle cx="40" cy="23" r="15" fill="#064e3b" stroke="#6ee7b7" stroke-width="1.8"/>
          <rect x="27" y="14" width="26" height="15" rx="7" fill="#0f172a" stroke="#34d399" stroke-width="1.2"/>
          <circle cx="34.5" cy="21.5" r="2.3" fill="#6ee7b7"/>
          <circle cx="45.5" cy="21.5" r="2.3" fill="#6ee7b7"/>
          <path d="M35 30 Q40 33 45 30" fill="none" stroke="#6ee7b7" stroke-width="1.8" stroke-linecap="round"/>
        </svg>
      `;
    }

    return `
      <svg viewBox="0 0 80 160" width="${w}" height="${h}" aria-label="코비">
        <ellipse cx="40" cy="154" rx="21" ry="4.5" fill="rgba(192,132,252,0.28)"/>
        <g class="char-leg-l">
          <rect x="27" y="98" width="9" height="38" rx="4" fill="#6d28d9" stroke="#c084fc" stroke-width="1.3"/>
          <rect x="23" y="134" width="15" height="16" rx="6" fill="#4c1d95" stroke="#a855f7" stroke-width="1.4"/>
        </g>
        <g class="char-leg-r">
          <rect x="44" y="98" width="9" height="38" rx="4" fill="#6d28d9" stroke="#c084fc" stroke-width="1.3"/>
          <rect x="42" y="134" width="15" height="16" rx="6" fill="#4c1d95" stroke="#a855f7" stroke-width="1.4"/>
        </g>
        <g class="char-arm-l">
          <rect x="13" y="45" width="9" height="38" rx="4.5" fill="#7c3aed" stroke="#c084fc" stroke-width="1.3"/>
          <circle cx="17.5" cy="85" r="5" fill="#86efac"/>
        </g>
        <g class="char-arm-r">
          <rect x="58" y="45" width="9" height="38" rx="4.5" fill="#7c3aed" stroke="#c084fc" stroke-width="1.3"/>
          <circle cx="62.5" cy="85" r="5" fill="#86efac"/>
        </g>
        <rect x="24" y="40" width="32" height="58" rx="10" fill="#7c3aed" stroke="#c084fc" stroke-width="1.6"/>
        <rect x="24" y="72" width="32" height="7" fill="#38bdf8"/>
        <circle cx="40" cy="56" r="7" fill="#1e1b4b" stroke="#67e8f9" stroke-width="1.4"/>
        <circle cx="40" cy="56" r="3" fill="#67e8f9"/>
        <line x1="31" y1="14" x2="27" y2="5" stroke="#86efac" stroke-width="2.2" stroke-linecap="round"/>
        <line x1="49" y1="14" x2="53" y2="5" stroke="#86efac" stroke-width="2.2" stroke-linecap="round"/>
        <circle cx="27" cy="5" r="3" fill="#67e8f9"/>
        <circle cx="53" cy="5" r="3" fill="#67e8f9"/>
        <ellipse cx="40" cy="24" rx="14.5" ry="13" fill="#86efac" stroke="#22c55e" stroke-width="1.5"/>
        <rect x="25" y="16" width="30" height="11" rx="5" fill="rgba(56,189,248,0.85)" stroke="#e0f2fe" stroke-width="1.4"/>
        <circle cx="34" cy="21.5" r="2.2" fill="#0f172a"/>
        <circle cx="46" cy="21.5" r="2.2" fill="#0f172a"/>
        <path d="M35 31 Q40 34 45 31" fill="none" stroke="#166534" stroke-width="1.8" stroke-linecap="round"/>
      </svg>
    `;
  }

  // ── 6대 상장 우주 기업 (초기 주가 모두 1,000 코인, 배당 50~150 코인) ─────
  const COMPANIES = {
    starchip: {
      id: "starchip",
      name: "스타칩 반도체",
      emoji: "💎",
      sector: "기술·성장주",
      styleTag: "성장주",
      bandClass: "sector-semi",
      chartColor: "#38bdf8",
      basePrice: INITIAL_STOCK_PRICE,
      dividend: 80,
      baseProfitStars: 5,
    },
    botmaker: {
      id: "botmaker",
      name: "봇메이커 로보틱스",
      emoji: "🤖",
      sector: "성장주",
      styleTag: "성장주",
      bandClass: "sector-robo",
      chartColor: "#a855f7",
      basePrice: INITIAL_STOCK_PRICE,
      dividend: 50,
      baseProfitStars: 4,
    },
    solarwing: {
      id: "solarwing",
      name: "솔라윙 에너지",
      emoji: "☀️",
      sector: "친환경·배당",
      styleTag: "배당·가치주",
      bandClass: "sector-solar",
      chartColor: "#34d399",
      basePrice: INITIAL_STOCK_PRICE,
      dividend: 110,
      baseProfitStars: 4,
    },
    cosmofood: {
      id: "cosmofood",
      name: "코스모 푸드랩",
      emoji: "🍎",
      sector: "필수소비재·고배당",
      styleTag: "배당주",
      bandClass: "sector-food",
      chartColor: "#fb923c",
      basePrice: INITIAL_STOCK_PRICE,
      dividend: 150,
      baseProfitStars: 4,
    },
    galaxy: {
      id: "galaxy",
      name: "갤럭시 우주항공",
      emoji: "🚀",
      sector: "미래산업",
      styleTag: "성장주",
      bandClass: "sector-space",
      chartColor: "#818cf8",
      basePrice: INITIAL_STOCK_PRICE,
      dividend: 60,
      baseProfitStars: 3,
    },
    bioheal: {
      id: "bioheal",
      name: "바이오힐 제약",
      emoji: "🧬",
      sector: "헬스케어",
      styleTag: "가치·성장주",
      bandClass: "sector-bio",
      chartColor: "#f472b6",
      basePrice: INITIAL_STOCK_PRICE,
      dividend: 100,
      baseProfitStars: 4,
    },
  };

  // ── 24칸 순환 보드판 (부동산 0칸) ───────────────────────────────────────
  const BOARD_TILES = [
    { idx: 0, type: "start", emoji: "🛸", name: "우주 정거장", sub: "월급+배당", bandClass: "special-start" },
    { idx: 1, type: "company", companyId: "starchip" },
    { idx: 2, type: "company", companyId: "solarwing" },
    { idx: 3, type: "news", emoji: "📰", name: "우주 뉴스 속보", sub: "80% 예측", bandClass: "special-news" },
    { idx: 4, type: "company", companyId: "botmaker" },
    { idx: 5, type: "coin_challenge", emoji: "🪙", name: "확률 챌린지", sub: "동전 던지기", bandClass: "special-coin" },
    { idx: 6, type: "asteroid", emoji: "❄️", name: "서킷브레이커 소행성", sub: "2턴 휴식", bandClass: "special-asteroid" },
    { idx: 7, type: "company", companyId: "cosmofood" },
    { idx: 8, type: "quant_lab", emoji: "📊", name: "퀀트 팩터 연구소", sub: "저PER·퀴즈", bandClass: "special-lab" },
    { idx: 9, type: "company", companyId: "starchip" },
    { idx: 10, type: "company", companyId: "galaxy" },
    { idx: 11, type: "company", companyId: "bioheal" },
    { idx: 12, type: "tax", emoji: "💰", name: "퀀트 세금·수수료 정산소", sub: "수수료 정산", bandClass: "special-tax" },
    { idx: 13, type: "company", companyId: "botmaker" },
    { idx: 14, type: "company", companyId: "solarwing" },
    { idx: 15, type: "news", emoji: "📰", name: "우주 뉴스 속보", sub: "특종 예측", bandClass: "special-news" },
    { idx: 16, type: "company", companyId: "cosmofood" },
    { idx: 17, type: "festival", emoji: "🎪", name: "퀀트 축제", sub: "배당·상승 ×2", bandClass: "special-festival" },
    { idx: 18, type: "warp", emoji: "🌀", name: "퀀트 워프 게이트", sub: "원하는 기업", bandClass: "special-warp" },
    { idx: 19, type: "company", companyId: "starchip" },
    { idx: 20, type: "company", companyId: "galaxy" },
    { idx: 21, type: "news", emoji: "📰", name: "우주 뉴스 속보", sub: "긴급 정보", bandClass: "special-news" },
    { idx: 22, type: "company", companyId: "botmaker" },
    { idx: 23, type: "company", companyId: "bioheal" },
  ];

  // ── 80% 신뢰도 / 20% 반전 뉴스 예고 덱 (Stockpile 스타일 정보 추론) ───────
  const FORECAST_DECK = [
    {
      companyId: "starchip",
      direction: 1,
      expectedPct: 0.25,
      headline: "다음 라운드에 AI·반도체 수요 폭발 전망! (신뢰도 80%)",
      hitMsg: "AI 데이터센터 대량 주문 확정! 스타칩 반도체 주가가 급등했습니다!",
      missMsg: "반전 루머! AI 칩 주문이 다음 분기로 연기되며 스타칩 반도체가 하락했습니다!",
    },
    {
      companyId: "botmaker",
      direction: 1,
      expectedPct: 0.22,
      headline: "우주 정거장 로봇 도우미 1만 대 계약 임박 전망! (신뢰도 80%)",
      hitMsg: "로봇 대량 계약 체결 성공! 봇메이커 로보틱스가 크게 올랐습니다!",
      missMsg: "반전 루머! 로봇 배터리 재검토 소식에 봇메이커 로보틱스가 조정을 받았습니다!",
    },
    {
      companyId: "solarwing",
      direction: 1,
      expectedPct: 0.20,
      headline: "은하계 친환경 태양광 보조금 확대 예상! (신뢰도 80%)",
      hitMsg: "친환경 보조금 법안 통과! 솔라윙 에너지 주가가 상승했습니다!",
      missMsg: "반전 루머! 보조금 심사가 보류되며 솔라윙 에너지가 소폭 하락했습니다!",
    },
    {
      companyId: "cosmofood",
      direction: 1,
      expectedPct: 0.16,
      headline: "우주 급식 장기 납품 계약 체결 유력! (신뢰도 80%)",
      hitMsg: "안정적 우주 급식 계약 완료! 코스모 푸드랩이 상승했습니다!",
      missMsg: "반전 루머! 우주 식량 원재료 가격 상승으로 코스모 푸드랩이 숨 고르기에 들어갔습니다!",
    },
    {
      companyId: "galaxy",
      direction: -1,
      expectedPct: 0.22,
      headline: "화성 셔틀 연료비 상승으로 우주항공 실적 부진 우려! (신뢰도 80%)",
      hitMsg: "연료비 부담 현실화! 갤럭시 우주항공 주가가 하락했습니다!",
      missMsg: "반전 특종! 신형 초절약 엔진 개발 성공으로 갤럭시 우주항공이 오히려 급등했습니다!",
    },
    {
      companyId: "bioheal",
      direction: 1,
      expectedPct: 0.24,
      headline: "무중력 신약 최종 임상 통과 가능성 높음! (신뢰도 80%)",
      hitMsg: "신약 임상 통과 발표! 바이오힐 제약 주가가 급등했습니다!",
      missMsg: "반전 루머! 추가 자료 제출 요구로 바이오힐 제약 주가가 하락했습니다!",
    },
    {
      companyId: "starchip",
      direction: -1,
      expectedPct: 0.20,
      headline: "반도체 재고 증가로 일시적 가격 하락 예상! (신뢰도 80%)",
      hitMsg: "재고 조정 여파로 스타칩 반도체가 하락했습니다!",
      missMsg: "반전 특종! 재고가 예상보다 빠르게 소진되며 스타칩 반도체가 상승했습니다!",
    },
    {
      companyId: "galaxy",
      direction: 1,
      expectedPct: 0.26,
      headline: "우주 관광 노선 신규 개통 발표 유력! (신뢰도 80%)",
      hitMsg: "우주 관광 티켓 매진 행렬! 갤럭시 우주항공이 급등했습니다!",
      missMsg: "반전 루머! 기상 악화로 개통이 연기되며 갤럭시 우주항공이 하락했습니다!",
    },
  ];

  // ── 2022 개정 교육과정 (초4~6 수학·사회) 동적 퀴즈 생성기 ────────────────
  function buildQuizLineChartSvg(points, compLabel) {
    const w = 320;
    const h = 110;
    const padX = 36;
    const padY = 18;
    const minV = Math.min(...points) - 100;
    const maxV = Math.max(...points) + 100;
    const span = Math.max(100, maxV - minV);
    const coords = points.map((v, i) => {
      const x = padX + (i / (points.length - 1)) * (w - padX * 2);
      const y = h - padY - ((v - minV) / span) * (h - padY * 2);
      return { x, y, v, r: i + 1 };
    });
    const poly = coords.map((c) => `${c.x.toFixed(1)},${c.y.toFixed(1)}`).join(" ");
    const dots = coords
      .map(
        (c) => `
        <circle cx="${c.x.toFixed(1)}" cy="${c.y.toFixed(1)}" r="4.2" fill="#38bdf8" stroke="#ffffff" stroke-width="1.4"/>
        <text x="${c.x.toFixed(1)}" y="${(c.y - 8).toFixed(1)}" text-anchor="middle" font-size="9.5" font-weight="800" fill="#fde047">${c.v}C</text>
        <text x="${c.x.toFixed(1)}" y="${h - 3}" text-anchor="middle" font-size="9" fill="#94a3b8">${c.r}R</text>
      `
      )
      .join("");
    return `
      <div class="qs-quiz-chart-box">
        <div style="font-size:0.74rem;font-weight:800;color:#bae6fd;margin-bottom:4px;">📈 ${compLabel} 라운드별 주가 꺾은선그래프</div>
        <svg viewBox="0 0 ${w} ${h}" width="100%" height="110" aria-label="주가 꺾은선그래프 문제">
          <line x1="${padX}" y1="${h - padY}" x2="${w - padX}" y2="${h - padY}" stroke="rgba(148,163,184,0.35)" stroke-width="1"/>
          <polyline fill="none" stroke="#38bdf8" stroke-width="2.5" stroke-linejoin="round" points="${poly}"/>
          ${dots}
        </svg>
      </div>
    `;
  }

  function buildCurriculumMission(preferredKind) {
    const kinds = ["ratio_pct", "line_graph", "prob_avg", "opp_cost", "diversify_profit"];
    const kind = preferredKind || kinds[Math.floor(Math.random() * kinds.length)];

    if (kind === "ratio_pct") {
      const compList = Object.values(COMPANIES);
      const comp = compList[Math.floor(Math.random() * compList.length)];
      const curP = Math.round((state.prices[comp.id] || INITIAL_STOCK_PRICE) / 100) * 100 || 1000;
      const pctChoices = [10, 20, 30];
      const pct = pctChoices[Math.floor(Math.random() * pctChoices.length)];
      const gain = Math.round((curP * pct) / 100);
      const ansVal = curP + gain;
      const wrong1 = curP + pct;
      const wrong2 = Math.max(100, curP - gain);
      const opts = [
        `${formatCoins(ansVal)} 코인`,
        `${formatCoins(wrong1)} 코인`,
        `${formatCoins(wrong2)} 코인`,
      ];
      return {
        tag: "📐 2022 수학 [비와 비율 / 백분율]",
        q: `현재 ${comp.emoji} ${comp.name}의 주가가 ${formatCoins(curP)}코인에서 ${pct}% 올랐습니다. 지금 1주의 가격은 얼마일까요?`,
        opts,
        ans: 0,
        explain: `${formatCoins(curP)}코인의 ${pct}%는 ${formatCoins(gain)}코인이에요! 따라서 ${formatCoins(curP)} + ${formatCoins(gain)} = ${formatCoins(ansVal)}코인이 됩니다.`,
      };
    }

    if (kind === "line_graph") {
      const compList = Object.values(COMPANIES);
      const comp = compList[Math.floor(Math.random() * compList.length)];
      const hist = state.priceHistory || [];
      let pts = [];
      if (hist.length >= 4) {
        pts = hist.slice(0, 4).map((h) => h.prices[comp.id] || 1000);
      } else {
        pts = [1000, 1100, 1450, 1550];
      }
      // 구간 상승폭 계산 후 동률이면 3번째 구간을 명확히 최대 상승 구간으로 보정
      const deltas = [pts[1] - pts[0], pts[2] - pts[1], pts[3] - pts[2]];
      let maxIdx = 0;
      if (deltas[1] > deltas[maxIdx]) maxIdx = 1;
      if (deltas[2] > deltas[maxIdx]) maxIdx = 2;
      const maxVal = deltas[maxIdx];
      if (deltas.filter((d) => d === maxVal).length > 1 || maxVal <= 0) {
        pts = [1000, 1120, 1520, 1600];
        maxIdx = 1;
      }
      const intervalLabels = ["1라운드 → 2라운드", "2라운드 → 3라운드", "3라운드 → 4라운드"];
      const bestDiff = pts[maxIdx + 1] - pts[maxIdx];
      return {
        tag: "📊 2022 수학 [꺾은선그래프 해석]",
        chartHtml: buildQuizLineChartSvg(pts, `${comp.emoji} ${comp.name}`),
        q: "1라운드부터 4라운드까지 주가가 가장 크게 상승한 구간은 언제인가요?",
        opts: intervalLabels,
        ans: maxIdx,
        explain: `꺾은선그래프의 기울기가 가장 가파른 '${intervalLabels[maxIdx]}' 구간에서 +${formatCoins(bestDiff)}코인 올라 가장 크게 상승했어요!`,
      };
    }

    if (kind === "prob_avg") {
      return {
        tag: "🎲 2022 수학 [평균과 가능성]",
        q: "적중률이 80%인 뉴스가 10번 나온다면, 이 뉴스가 틀릴 가능성은 몇 번 정도일까요?",
        opts: ["약 2번 (20%)", "약 5번 (50%)", "약 8번 (80%)"],
        ans: 0,
        explain: "전체 100% 중 적중률이 80%이므로, 틀릴 가능성은 100% - 80% = 20%예요. 10번 중 20%는 약 2번입니다!",
      };
    }

    if (kind === "opp_cost") {
      return {
        tag: "🏛️ 2022 사회 [합리적 선택과 기회비용]",
        q: "용돈 2,000코인으로 A기업 주식을 샀을 때, 포기해야 하는 다른 선택(예: B기업 주식이나 저축)의 가치를 무엇이라고 할까요?",
        opts: ["기회비용", "배당수익", "액면분할"],
        ans: 0,
        explain: "하나를 선택함으로써 포기해야 하는 다른 대안 중 가장 큰 가치를 '기회비용'이라고 해요!",
      };
    }

    return {
      tag: "🛡️ 2022 사회 [기업의 이윤과 배당 / 위험 분산]",
      q: "한 회사 주식만 100% 사는 것보다 여러 업종의 주식을 나누어 사는(분산투자) 가장 큰 이유는 무엇일까요?",
      opts: [
        "한 기업이 크게 떨어져도 전체 자산의 위험을 줄이고 안정적으로 지킬 수 있어서",
        "주사위 눈금이 항상 6이 나오기 때문에",
        "세금과 수수료를 10배 더 내기 위해서",
      ],
      ans: 0,
      explain: "계란을 한 바구니에 담지 않는 분산투자를 하면, 한 회사가 흔들려도 다른 회사와 배당금이 자산을 지켜줘요!",
    };
  }

  function getGridPos(index) {
    if (index <= 6) return { row: 1, col: index + 1 };
    if (index <= 11) return { row: index - 5, col: 7 };
    if (index <= 18) return { row: 7, col: 7 - (index - 12) };
    return { row: 7 - (index - 18), col: 1 };
  }

  function getFacingByPos(pos) {
    return pos >= 12 ? "face-left" : "face-right";
  }

  // ── 오리지널 우주 신스팝 / 칩튠 바운스 BGM (F Major ↔ D Minor, 118 BPM, 32마디 ABCA') & 6종 효과음 ──
  const QuantStarsAudio = (function () {
    const BPM = 118;
    const STEP_SEC = 60 / BPM / 4; // 16분음표 1스텝
    const BARS = 32;
    const STEPS_PER_BAR = 16;
    const TOTAL_STEPS = BARS * STEPS_PER_BAR; // 512 스텝

    // MIDI 음정 -> 주파수 변환
    const NOTE_BASE = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
    function noteToFreq(note) {
      if (!note) return 0;
      const m = /^([A-G])([#b]?)(\d)$/.exec(note);
      if (!m) return 0;
      let semi = NOTE_BASE[m[1]];
      if (m[2] === "#") semi += 1;
      if (m[2] === "b") semi -= 1;
      const oct = Number(m[3]);
      const midi = (oct + 1) * 12 + semi;
      return 440 * Math.pow(2, (midi - 69) / 12);
    }

    // 마디별 화음·베이스·아르페지오·리드·하모니 설계 (32마디 ABCA')
    const BAR_DEFS = [
      // ── A 파트 (1~8마디 · F Major 밝은 우주 출항 테마) ──
      { bass: "F2", chord: ["F4", "A4", "C5", "E5"], lead: { 0: "F5", 3: "A5", 6: "C6", 8: "A5", 10: "G5", 12: "F5", 14: "A5" } },
      { bass: "E2", chord: ["E4", "G4", "C5", "E5"], lead: { 0: "G5", 3: "E5", 6: "C5", 8: "E5", 10: "G5", 12: "C6", 14: "G5" } },
      { bass: "D2", chord: ["D4", "F4", "A4", "C5"], lead: { 0: "F5", 3: "A5", 6: "D6", 8: "C6", 10: "A5", 12: "F5", 14: "A5" } },
      { bass: "Bb1", chord: ["Bb3", "D4", "F4", "A4"], lead: { 0: "Bb5", 3: "A5", 6: "G5", 8: "F5", 10: "D5", 12: "F5" } },
      { bass: "F2", chord: ["F4", "A4", "C5", "E5"], lead: { 0: "C5", 2: "F5", 4: "A5", 6: "C6", 8: "F6", 10: "E6", 12: "C6", 14: "A5" } },
      { bass: "D2", chord: ["D4", "F4", "A4", "C5"], lead: { 0: "D6", 3: "C6", 6: "A5", 8: "F5", 10: "A5", 12: "D6", 14: "A5" } },
      { bass: "G2", chord: ["G4", "Bb4", "D5", "F5"], lead: { 0: "Bb5", 3: "A5", 6: "G5", 8: "D5", 10: "F5", 12: "G5", 14: "Bb5" } },
      { bass: "C2", chord: ["C4", "E4", "G4", "Bb4"], lead: { 0: "A5", 3: "G5", 6: "E5", 8: "C5", 10: "E5", 12: "G5", 14: "Bb5" } },

      // ── B 파트 (9~16마디 · Bb Major -> C7 데이터 탐험 전개부: 상승 아르페지오) ──
      { bass: "Bb1", chord: ["Bb3", "D4", "F4", "A4"], arp: true, lead: { 0: "D5", 4: "F5", 8: "Bb5", 12: "A5" } },
      { bass: "C2", chord: ["C4", "E4", "G4", "Bb4"], arp: true, lead: { 0: "E5", 4: "G5", 8: "C6", 12: "Bb5" } },
      { bass: "A1", chord: ["A3", "C4", "E4", "G4"], arp: true, lead: { 0: "E5", 3: "G5", 6: "A5", 10: "C6", 13: "B5" } },
      { bass: "D2", chord: ["D4", "F4", "A4", "C5"], arp: true, lead: { 0: "A5", 4: "F5", 8: "D5", 12: "F5" } },
      { bass: "G1", chord: ["G3", "Bb3", "D4", "F4"], arp: true, lead: { 0: "G5", 3: "Bb5", 6: "D6", 10: "C6", 14: "Bb5" } },
      { bass: "C2", chord: ["C4", "E4", "G4", "Bb4"], arp: true, lead: { 0: "A5", 3: "G5", 6: "E5", 10: "G5", 14: "C6" } },
      { bass: "F2", chord: ["F4", "A4", "C5", "E5"], arp: true, lead: { 0: "A5", 4: "C6", 8: "F6", 12: "E6" } },
      { bass: "C2", chord: ["C4", "E4", "G4", "Bb4"], arp: true, lead: { 0: "E6", 3: "D6", 6: "C6", 10: "Bb5", 13: "G5" } },

      // ── C 파트 (17~24마디 · D Minor -> Bb Major 별빛 복리 브릿지: 서정·몽환) ──
      { bass: "D2", chord: ["D4", "F4", "A4", "C5"], dreamy: true, lead: { 0: "A5", 6: "G5", 10: "F5" } },
      { bass: "A1", chord: ["A3", "C4", "E4", "G4"], dreamy: true, lead: { 0: "E5", 6: "D5", 10: "C5" } },
      { bass: "Bb1", chord: ["Bb3", "D4", "F4", "A4"], dreamy: true, lead: { 0: "D5", 4: "F5", 8: "A5", 12: "C6" } },
      { bass: "A1", chord: ["F4", "A4", "C5", "E5"], dreamy: true, lead: { 0: "C6", 6: "A5", 12: "F5" } },
      { bass: "G1", chord: ["G3", "Bb3", "D4", "F4"], dreamy: true, lead: { 0: "Bb5", 6: "A5", 10: "G5" } },
      { bass: "D2", chord: ["D4", "F4", "A4", "C5"], dreamy: true, lead: { 0: "A5", 4: "F5", 8: "D5", 12: "A5" } },
      { bass: "Bb1", chord: ["Bb3", "D4", "F4", "A4"], dreamy: true, lead: { 0: "D6", 6: "C6", 10: "Bb5" } },
      { bass: "C2", chord: ["C4", "E4", "G4", "Bb4"], dreamy: true, lead: { 0: "G5", 4: "A5", 8: "Bb5", 12: "C6" } },

      // ── A' 파트 (25~32마디 · F Major 화려한 재현부 + 화음 + 상승 엔딩 코다) ──
      { bass: "F2", chord: ["F4", "A4", "C5", "E5"], lead: { 0: "F5", 3: "A5", 6: "C6", 8: "A5", 10: "G5", 12: "F5", 14: "A5" }, harm: { 0: "A5", 6: "F6", 12: "A5" } },
      { bass: "E2", chord: ["E4", "G4", "C5", "E5"], lead: { 0: "G5", 3: "E5", 6: "C5", 8: "E5", 10: "G5", 12: "C6", 14: "G5" }, harm: { 0: "C6", 6: "E5", 12: "E6" } },
      { bass: "D2", chord: ["D4", "F4", "A4", "C5"], lead: { 0: "F5", 3: "A5", 6: "D6", 8: "C6", 10: "A5", 12: "F5", 14: "A5" }, harm: { 0: "A5", 6: "F6", 12: "A5" } },
      { bass: "Bb1", chord: ["Bb3", "D4", "F4", "A4"], lead: { 0: "Bb5", 3: "A5", 6: "G5", 8: "F5", 10: "D5", 12: "F5" }, harm: { 0: "D6", 6: "Bb5", 12: "A5" } },
      { bass: "G2", chord: ["G4", "Bb4", "D5", "F5"], lead: { 0: "Bb5", 3: "A5", 6: "G5", 8: "D5", 10: "F5", 12: "G5", 14: "Bb5" }, harm: { 0: "D6", 6: "Bb5", 12: "D6" } },
      { bass: "C2", chord: ["C4", "E4", "G4", "Bb4"], lead: { 0: "A5", 3: "G5", 6: "E5", 8: "G5", 10: "Bb5", 12: "C6", 14: "E6" }, harm: { 0: "C6", 12: "E6" } },
      { bass: "F2", chord: ["F4", "A4", "C5", "E5"], arp: true, lead: { 0: "F5", 2: "A5", 4: "C6", 6: "E6", 8: "F6", 12: "C6" }, harm: { 8: "A5" } },
      { bass: "C2", chord: ["C4", "F4", "G4", "Bb4"], arp: true, lead: { 0: "D6", 2: "E6", 4: "F6", 8: "C6", 12: "E5", 14: "G5" }, harm: { 4: "A5" } },
    ];

    let ctx = null;
    let bgmBus = null;
    let sfxBus = null;
    let noiseBuffer = null;
    let timerId = null;
    let nextStepTime = 0;
    let currentStep = 0;

    const audio = {
      bgmEnabled: true,
      sfxEnabled: true,
      isRunning: false,
      BARS,
      BPM,

      _ensureContext() {
        const AC = typeof window !== "undefined" && (window.AudioContext || window.webkitAudioContext);
        if (!AC) return null;
        if (!ctx) {
          ctx = new AC();
          bgmBus = ctx.createGain();
          bgmBus.gain.value = this.bgmEnabled ? 0.24 : 0.0;
          bgmBus.connect(ctx.destination);

          sfxBus = ctx.createGain();
          sfxBus.gain.value = 0.45;
          sfxBus.connect(ctx.destination);

          const bufLen = Math.floor(ctx.sampleRate * 0.4);
          noiseBuffer = ctx.createBuffer(1, bufLen, ctx.sampleRate);
          const data = noiseBuffer.getChannelData(0);
          for (let i = 0; i < bufLen; i++) {
            data[i] = Math.random() * 2 - 1;
          }
        }
        if (ctx.state === "suspended") {
          ctx.resume().catch(() => {});
        }
        return ctx;
      },

      unlock() {
        const c = this._ensureContext();
        if (!c) return;
        if (this.bgmEnabled && !this.isRunning) {
          this.startBgm();
        }
      },

      setBgmEnabled(flag) {
        this.bgmEnabled = Boolean(flag);
        if (bgmBus && ctx) {
          bgmBus.gain.setTargetAtTime(this.bgmEnabled ? 0.24 : 0.0, ctx.currentTime, 0.04);
        }
        if (this.bgmEnabled) {
          this._ensureContext();
          if (!this.isRunning) this.startBgm();
        } else {
          this.stopBgm();
        }
      },

      setSfxEnabled(flag) {
        this.sfxEnabled = Boolean(flag);
      },

      startBgm() {
        if (!this.bgmEnabled) return;
        const c = this._ensureContext();
        if (!c || this.isRunning) return;
        this.isRunning = true;
        currentStep = 0;
        nextStepTime = c.currentTime + 0.06;
        timerId = setInterval(() => this._schedulerTick(), 55);
      },

      stopBgm() {
        this.isRunning = false;
        if (timerId) {
          clearInterval(timerId);
          timerId = null;
        }
      },

      _playBellPluck(time, freq, dur, vol, isDreamy) {
        if (!ctx || !bgmBus || !freq) return;
        const osc1 = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        const filter = ctx.createBiquadFilter();
        const gain = ctx.createGain();

        osc1.type = isDreamy ? "sine" : "triangle";
        osc2.type = "sine";
        osc1.frequency.setValueAtTime(freq, time);
        osc2.frequency.setValueAtTime(freq * 2, time);

        filter.type = "lowpass";
        filter.frequency.setValueAtTime(isDreamy ? 2200 : 3800, time);

        gain.gain.setValueAtTime(0.001, time);
        gain.gain.linearRampToValueAtTime(vol, time + (isDreamy ? 0.04 : 0.01));
        gain.gain.exponentialRampToValueAtTime(0.001, time + dur);

        const g2 = ctx.createGain();
        g2.gain.value = isDreamy ? 0.16 : 0.28;

        osc1.connect(filter);
        osc2.connect(g2);
        g2.connect(filter);
        filter.connect(gain);
        gain.connect(bgmBus);

        osc1.start(time);
        osc2.start(time);
        osc1.stop(time + dur + 0.03);
        osc2.stop(time + dur + 0.03);
      },

      _playBassNote(time, freq, dur, vol) {
        if (!ctx || !bgmBus || !freq) return;
        const osc = ctx.createOscillator();
        const filter = ctx.createBiquadFilter();
        const gain = ctx.createGain();

        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(freq, time);

        filter.type = "lowpass";
        filter.frequency.setValueAtTime(620, time);
        filter.frequency.exponentialRampToValueAtTime(210, time + dur);

        gain.gain.setValueAtTime(0.001, time);
        gain.gain.linearRampToValueAtTime(vol, time + 0.012);
        gain.gain.exponentialRampToValueAtTime(0.001, time + dur);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(bgmBus);
        osc.start(time);
        osc.stop(time + dur + 0.02);
      },

      _playPadChord(time, chordNotes, dur, vol) {
        if (!ctx || !bgmBus || !chordNotes) return;
        chordNotes.forEach((n) => {
          const freq = noteToFreq(n);
          if (!freq) return;
          const osc = ctx.createOscillator();
          const filter = ctx.createBiquadFilter();
          const gain = ctx.createGain();
          osc.type = "triangle";
          osc.frequency.setValueAtTime(freq, time);
          filter.type = "lowpass";
          filter.frequency.value = 1400;
          gain.gain.setValueAtTime(0.001, time);
          gain.gain.linearRampToValueAtTime(vol, time + 0.09);
          gain.gain.exponentialRampToValueAtTime(0.001, time + dur);
          osc.connect(filter);
          filter.connect(gain);
          gain.connect(bgmBus);
          osc.start(time);
          osc.stop(time + dur + 0.04);
        });
      },

      _playNoiseDrum(time, kind) {
        if (!ctx || !bgmBus || !noiseBuffer) return;
        const src = ctx.createBufferSource();
        src.buffer = noiseBuffer;
        const filter = ctx.createBiquadFilter();
        const gain = ctx.createGain();
        if (kind === "hihat") {
          filter.type = "highpass";
          filter.frequency.value = 7200;
          gain.gain.setValueAtTime(0.045, time);
          gain.gain.exponentialRampToValueAtTime(0.001, time + 0.045);
        } else {
          filter.type = "bandpass";
          filter.frequency.value = 1900;
          gain.gain.setValueAtTime(0.09, time);
          gain.gain.exponentialRampToValueAtTime(0.001, time + 0.11);
        }
        src.connect(filter);
        filter.connect(gain);
        gain.connect(bgmBus);
        src.start(time);
        src.stop(time + 0.12);
      },

      _scheduleStep(stepIdx, time) {
        const barIdx = Math.floor(stepIdx / STEPS_PER_BAR) % BARS;
        const stepInBar = stepIdx % STEPS_PER_BAR;
        const bar = BAR_DEFS[barIdx];
        if (!bar) return;

        if (stepInBar === 0) {
          this._playPadChord(time, bar.chord, STEP_SEC * (bar.dreamy ? 15 : 10), bar.dreamy ? 0.075 : 0.045);
        }
        if (stepInBar % 2 === 0) {
          const baseF = noteToFreq(bar.bass);
          const isOctaveUp = stepInBar % 4 === 2;
          this._playBassNote(time, isOctaveUp ? baseF * 2 : baseF, STEP_SEC * 1.65, bar.dreamy ? 0.11 : 0.16);
        }
        if (bar.arp || stepInBar % 4 === 2) {
          const arpIdx = bar.arp ? stepInBar % bar.chord.length : (stepInBar / 2) % bar.chord.length;
          const arpFreq = noteToFreq(bar.chord[Math.floor(arpIdx)]);
          this._playBellPluck(time, arpFreq, STEP_SEC * 1.4, bar.arp ? 0.085 : 0.045, false);
        }
        const leadNote = bar.lead && bar.lead[stepInBar];
        if (leadNote) {
          this._playBellPluck(time, noteToFreq(leadNote), STEP_SEC * (bar.dreamy ? 4.2 : 2.3), bar.dreamy ? 0.17 : 0.15, Boolean(bar.dreamy));
        }
        const harmNote = bar.harm && bar.harm[stepInBar];
        if (harmNote) {
          this._playBellPluck(time, noteToFreq(harmNote), STEP_SEC * 2.1, 0.095, false);
        }
        if (stepInBar % 2 === 1) {
          this._playNoiseDrum(time, "hihat");
        }
        if (stepInBar === 4 || stepInBar === 12) {
          this._playNoiseDrum(time, "snare");
        }
      },

      trackIdx: 0,
      trackNames: ["우주 네온", "성운 스윙", "오로라 벨", "코스믹 랠리"],
      nextTrack() {
        this.trackIdx = (this.trackIdx + 1) % 4;
        currentStep = 0;
      },
      getTrackLabel() {
        return `${this.trackIdx + 1}/4 ${this.trackNames[this.trackIdx]}`;
      },
      _schedulerTick() {
        if (!this.isRunning || !ctx || !this.bgmEnabled) return;
        if (typeof document !== "undefined" && !document.getElementById(ROOT_ID)) {
          this.stopBgm();
          return;
        }
        while (nextStepTime < ctx.currentTime + 0.22) {
          const shiftedStep = (currentStep + this.trackIdx * 32) % TOTAL_STEPS;
          this._scheduleStep(shiftedStep, nextStepTime);
          if (this.trackIdx === 1 && currentStep % 4 === 2) {
            this._playBellPluck(nextStepTime, 523.25, 0.14, 0.04, false);
          } else if (this.trackIdx === 2 && currentStep % 8 === 0) {
            this._playBellPluck(nextStepTime, 659.25, 0.36, 0.045, true);
          } else if (this.trackIdx === 3 && currentStep % 2 === 0) {
            this._playNoiseDrum(nextStepTime, "hihat");
          }
          nextStepTime += STEP_SEC;
          currentStep = (currentStep + 1) % TOTAL_STEPS;
        }
      },

      _sfxTone(delay, freqStart, freqEnd, dur, type, vol) {
        if (!ctx || !sfxBus) return;
        const t = ctx.currentTime + (delay || 0);
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = type || "sine";
        osc.frequency.setValueAtTime(freqStart, t);
        if (freqEnd && freqEnd !== freqStart) {
          osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), t + dur);
        }
        gain.gain.setValueAtTime(0.001, t);
        gain.gain.linearRampToValueAtTime(vol || 0.16, t + 0.008);
        gain.gain.exponentialRampToValueAtTime(0.001, t + dur);
        osc.connect(gain);
        gain.connect(sfxBus);
        osc.start(t);
        osc.stop(t + dur + 0.02);
      },

      _sfxClickNoise(delay, centerFreq, dur, vol) {
        if (!ctx || !sfxBus || !noiseBuffer) return;
        const t = ctx.currentTime + (delay || 0);
        const src = ctx.createBufferSource();
        src.buffer = noiseBuffer;
        const filter = ctx.createBiquadFilter();
        filter.type = "bandpass";
        filter.frequency.value = centerFreq;
        filter.Q.value = 3.2;
        const gain = ctx.createGain();
        gain.gain.setValueAtTime(vol || 0.18, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + dur);
        src.connect(filter);
        filter.connect(gain);
        gain.connect(sfxBus);
        src.start(t);
        src.stop(t + dur + 0.01);
      },

      playSfx(kind) {
        if (!this.sfxEnabled) return;
        const c = this._ensureContext();
        if (!c) return;

        if (kind === "diceRoll") {
          [0, 0.08, 0.17, 0.27, 0.39, 0.54, 0.72].forEach((d, i) => {
            this._sfxClickNoise(d, 1300 + i * 160, 0.045, 0.22 - i * 0.018);
            this._sfxTone(d, 260 + (i % 3) * 75, 190, 0.045, "triangle", 0.08);
          });
          return;
        }
        if (kind === "stepJump") {
          this._sfxTone(0, 440, 740, 0.09, "sine", 0.14);
          this._sfxTone(0.01, 660, 880, 0.07, "triangle", 0.07);
          return;
        }
        if (kind === "buyStock") {
          [698.46, 880.0, 1046.5, 1396.91].forEach((f, i) => {
            this._sfxTone(i * 0.055, f, f * 1.02, 0.14, "triangle", 0.15);
          });
          return;
        }
        if (kind === "sellProfit") {
          this._sfxTone(0, 1318.5, 1318.5, 0.09, "sine", 0.14);
          this._sfxTone(0.06, 1760.0, 1760.0, 0.16, "sine", 0.16);
          this._sfxTone(0.06, 2637.0, 2637.0, 0.12, "triangle", 0.08);
          return;
        }
        if (kind === "quizCorrect") {
          [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => {
            this._sfxTone(i * 0.075, f, f, i === 4 ? 0.36 : 0.14, "triangle", 0.17);
          });
          return;
        }
        if (kind === "circuitBreaker") {
          this._sfxTone(0, 760, 180, 0.38, "sawtooth", 0.14);
          this._sfxTone(0.18, 420, 130, 0.36, "triangle", 0.14);
          return;
        }
        if (kind === "coinFlip") {
          this._sfxTone(0, 1180, 1860, 0.11, "sine", 0.16);
          this._sfxTone(0.08, 1480, 2240, 0.13, "triangle", 0.12);
          return;
        }
        if (kind === "shieldComplete") {
          [523.25, 659.25, 783.99, 1046.5, 1318.5, 1567.98].forEach((f, i) => {
            this._sfxTone(i * 0.065, f, f * 1.01, i === 5 ? 0.42 : 0.16, "triangle", 0.18);
          });
          return;
        }
        if (kind === "festivalBoost") {
          this._sfxTone(0, 440, 880, 0.18, "sawtooth", 0.1);
          this._sfxTone(0.09, 659.25, 1318.5, 0.22, "triangle", 0.14);
          this._sfxTone(0.18, 1046.5, 1567.98, 0.3, "sine", 0.16);
        }
      },
      playCoinFlip() { this.playSfx("coinFlip"); },
      playShieldComplete() { this.playSfx("shieldComplete"); },
      playFestivalBoost() { this.playSfx("festivalBoost"); },
    };

    return audio;
  })();

  // ── 게임 상태 ──────────────────────────────────────────────────────────
  const state = {
    initialized: false,
    screen: "lobby", // 'lobby' | 'group_lobby' | 'playing' | 'finished'
    playMode: "solo", // 'solo' | 'group'
    showSoloSetupModal: false,
    selectedCharId: "lumi",
    aiCount: 3, // 2명, 3명, 4명
    guestNick: "",
    _guestId: "",
    _remoteAnimUntil: 0,
    _pendingSyncPayload: null,
    remoteActionHint: "",
    group: {
      code: "",
      isHost: false,
      joined: false,
      loading: false,
      status: "waiting", // 'waiting' | 'playing'
      members: [],
      channel: null,
      copied: false,
      codeCopied: false,
      statusMsg: "",
      errorMsg: "",
    },
    maxTurns: 12,
    currentTurn: 1,
    activePlayerIdx: 0,
    isBusy: false,
    warpPending: false,
    extraRollUsedThisTurn: false,
    dice1: 1,
    dice2: 1,
    diceSpinCount: 0,
    diceText: "3D 주사위 2개를 굴려 우주 주식 대모험을 시작하세요!",
    prices: {},
    prevPrices: {},
    priceHistory: [],
    restructuredFlags: {},
    festivalCompanyId: null,
    shieldBannerText: "",
    pendingForecast: null,
    lastNewsOutcomeText: "",
    triggeredRoundQuizzes: {},
    reflectionMemo: "",
    players: [],
    logs: [],
    modal: null,
  };

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getQsIdentity() {
    const user = window.sbUser || null;
    if (user && user.id) {
      const meta = user.user_metadata || {};
      const name =
        (meta.full_name && String(meta.full_name).trim()) ||
        (meta.name && String(meta.name).trim()) ||
        (user.email ? String(user.email).split("@")[0] : "우주탐험가");
      return { loggedIn: true, isGuest: false, id: String(user.id), name };
    }
    let gid = state._guestId || "";
    if (!gid) {
      try {
        gid = sessionStorage.getItem("qs_guest_uid") || "";
        if (!gid) {
          gid = `guest_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
          sessionStorage.setItem("qs_guest_uid", gid);
        }
      } catch (e) {
        gid = `guest_${Math.random().toString(36).slice(2, 9)}`;
      }
      state._guestId = gid;
    }
    let gNick = (state.guestNick || "").trim();
    if (!gNick) {
      try {
        gNick = (sessionStorage.getItem("qs_guest_nick") || localStorage.getItem("qs_guest_nick") || "").trim();
      } catch (e) {}
    }
    if (!gNick) {
      gNick = `우주탐험가_${gid.slice(-3).toUpperCase()}`;
    }
    state.guestNick = gNick;
    return { loggedIn: false, isGuest: true, id: gid, name: gNick };
  }

  function saveGuestNick(val) {
    const clean = String(val || "").trim().slice(0, 14);
    state.guestNick = clean || getQsIdentity().name;
    try {
      sessionStorage.setItem("qs_guest_nick", state.guestNick);
      localStorage.setItem("qs_guest_nick", state.guestNick);
    } catch (e) {}
  }

  function generateRoomCode() {
    return "QS" + Math.floor(1000 + Math.random() * 9000);
  }

  function getQsInviteUrl(code) {
    const origin = (window.location && window.location.origin && window.location.origin !== "null")
      ? window.location.origin
      : "http://localhost:5000";
    return `${origin}/?quant_stars_room=${encodeURIComponent(code)}`;
  }

  function getQsQrUrl(inviteUrl) {
    return `https://api.qrserver.com/v1/create-qr-code/?size=200x200&margin=8&data=${encodeURIComponent(inviteUrl)}`;
  }

  async function copyTextSafe(text) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (e) {}
    }
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand && document.execCommand("copy");
      document.body.removeChild(ta);
      return Boolean(ok);
    } catch (e) {
      return false;
    }
  }

  function getLocalPlayerIndex() {
    if (!state.players.length) return -1;
    if (state.playMode !== "group") {
      const idx = state.players.findIndex((p) => p.isHuman);
      return idx >= 0 ? idx : 0;
    }
    const meId = getQsIdentity().id;
    const idx = state.players.findIndex((p) => p.id === meId);
    return idx >= 0 ? idx : 0;
  }

  function getLocalHumanPlayer() {
    const idx = getLocalPlayerIndex();
    return idx >= 0 ? state.players[idx] : null;
  }

  function isActiveLocalClient() {
    if (state.screen !== "playing") return false;
    const activeP = state.players[state.activePlayerIdx];
    if (!activeP) return false;
    if (state.playMode === "group") {
      return activeP.id === getQsIdentity().id;
    }
    return Boolean(activeP.isHuman);
  }

  function recordRoundPriceSnapshot(roundNum) {
    const snap = { round: roundNum, prices: { ...state.prices } };
    const existingIdx = state.priceHistory.findIndex((h) => h.round === roundNum);
    if (existingIdx >= 0) {
      state.priceHistory[existingIdx] = snap;
    } else {
      state.priceHistory.push(snap);
    }
  }

  function initPrices() {
    const p = {};
    const prev = {};
    const warn = {};
    Object.keys(COMPANIES).forEach((cid) => {
      p[cid] = INITIAL_STOCK_PRICE;
      prev[cid] = INITIAL_STOCK_PRICE;
      warn[cid] = false;
    });
    return { p, prev, warn };
  }

  function createPlayers(humanCharId, aiCount) {
    const chosen = CHARACTERS.find((c) => c.id === humanCharId) || CHARACTERS[0];
    const rivals = CHARACTERS.filter((c) => c.id !== chosen.id).slice(0, aiCount);
    const ordered = [chosen, ...rivals];
    return ordered.map((c, idx) => ({
      id: idx === 0 ? "human" : `ai_${c.id}`,
      isHuman: idx === 0,
      charId: c.id,
      name: idx === 0 ? `${c.name} (나)` : c.aiTitle,
      shortName: c.name,
      role: c.role,
      aiStyle: c.aiStyle,
      perkType: c.perkType,
      color: c.color,
      cash: INITIAL_COINS,
      pos: 0,
      facing: "face-right",
      animState: "is-idle",
      restTurns: 0,
      // 어워드 집계용 지표
      totalDividends: 0,
      diversifyTurns: 0,
      shieldActive: false,
      shieldAchieved: false,
      minCashRatio: 1.0,
      coinStats: { attempts: 0, stops: 0, fails: 0, totalWon: 0 },
      safetyBelt: 0,
      quizCorrectCount: 0,
      quizAttemptedCount: 0,
      holdings: {
        starchip: 0,
        botmaker: 0,
        solarwing: 0,
        cosmofood: 0,
        galaxy: 0,
        bioheal: 0,
      },
    }));
  }

  function getStockValue(player) {
    let sum = 0;
    Object.keys(player.holdings).forEach((cid) => {
      sum += (player.holdings[cid] || 0) * (state.prices[cid] || 0);
    });
    return sum;
  }

  function getTotalWealth(player) {
    return Math.round(player.cash + getStockValue(player));
  }

  function getDiversifiedCount(player) {
    return Object.values(player.holdings).filter((q) => q > 0).length;
  }

  function getValueStars(companyId) {
    const price = state.prices[companyId] || INITIAL_STOCK_PRICE;
    if (price <= 750) return 5;
    if (price <= 950) return 4;
    if (price <= 1250) return 3;
    if (price <= 1700) return 2;
    return 1;
  }

  function renderStarText(count) {
    return "★".repeat(count) + "☆".repeat(Math.max(0, 5 - count));
  }

  function addLog(msg) {
    state.logs.unshift(msg);
    if (state.logs.length > 40) state.logs.length = 40;
  }

  function formatCoins(n) {
    return `${Math.round(n).toLocaleString("ko-KR")}`;
  }

  // ── 주가 변동 + 2:1 액면분할(2,500C+) & 구조조정 경고(200C-) 체크 ───────
  function adjustPrice(companyId, pct) {
    const comp = COMPANIES[companyId];
    if (!comp) return;
    const cur = state.prices[companyId] || INITIAL_STOCK_PRICE;
    let effectivePct = pct;
    if (effectivePct > 0 && state.festivalCompanyId === companyId) {
      effectivePct = effectivePct * 2;
    }
    let next = Math.max(MIN_PRICE, Math.round((cur * (1 + effectivePct)) / 10) * 10);
    state.prices[companyId] = next;

    // 2:1 액면분할 규칙 (2,500코인 이상)
    if (next >= SPLIT_THRESHOLD) {
      const splitPrice = Math.max(MIN_PRICE, Math.round(next / 2 / 10) * 10);
      state.prices[companyId] = splitPrice;
      state.prevPrices[companyId] = splitPrice;
      state.restructuredFlags[companyId] = false;
      state.players.forEach((p) => {
        if ((p.holdings[companyId] || 0) > 0) {
          p.holdings[companyId] *= 2;
        }
      });
      QuantStarsAudio.playSfx("buyStock");
    const _totW = Math.max(1, getTotalWealth(player));
    player.minCashRatio = Math.min(typeof player.minCashRatio === "number" ? player.minCashRatio : 1, player.cash / _totW);
    syncDiversityShield(player, state.players.indexOf(player));
      addLog(`✂️ [2:1 액면분할!] ${comp.emoji} ${comp.name} 주가가 2,500C를 돌파해 주식을 2배로 쪼개고 주가가 ${formatCoins(splitPrice)}C가 되었습니다!`);
    } else if (next <= WARN_THRESHOLD && !state.restructuredFlags[companyId]) {
      // 구조조정 경고 (200코인 이하)
      state.restructuredFlags[companyId] = true;
      addLog(`🚨 [구조조정 경고!] ${comp.emoji} ${comp.name} 주가가 ${formatCoins(next)}C 이하로 급락했습니다! 분산투자의 중요성을 확인하세요.`);
    } else if (next > WARN_THRESHOLD + 80) {
      state.restructuredFlags[companyId] = false;
    }
    recordRoundPriceSnapshot(state.currentTurn);
  }

  // ── 라운드 뉴스 예고 생성 & 80% 적중 / 20% 반전 판정 ────────────────────
  function pickNextForecast() {
    const card = FORECAST_DECK[Math.floor(Math.random() * FORECAST_DECK.length)];
    return { ...card };
  }

  function resolvePendingForecast() {
    const fc = state.pendingForecast;
    if (!fc) return;

    const comp = COMPANIES[fc.companyId];
    const isHit = Math.random() < 0.8; // 80% 적중, 20% 반전(루머)
    const actualDir = isHit ? fc.direction : -fc.direction;
    let deltaPct = actualDir * fc.expectedPct;
    if (deltaPct < 0) {
      const protectedP = state.players.find((p) => p.safetyBelt > 0 && (p.holdings[fc.companyId] || 0) > 0);
      if (protectedP) {
        protectedP.safetyBelt -= 1;
        deltaPct = 0;
        addLog(`🛡️ ${protectedP.name}의 [퀀트 안전벨트] 발동! ${comp.name} 악재 하락을 1회 방어했습니다!`);
      }
    }

    adjustPrice(fc.companyId, deltaPct);

    if (isHit) {
      state.lastNewsOutcomeText = `✅ [적중 80%] ${comp.emoji} ${fc.hitMsg}`;
      addLog(`📰 ${state.lastNewsOutcomeText}`);
    } else {
      state.lastNewsOutcomeText = `⚡ [20% 반전!] ${comp.emoji} ${fc.missMsg}`;
      addLog(`📰 ${state.lastNewsOutcomeText}`);
    }
  }

  // ── 3D 주사위 큐브 HTML 빌더 ──────────────────────────────────────────
  function renderDiceCubeHtml(diceDomId, value, spinCount, isLeft) {
    const rot = FACE_ROTATIONS[value] || FACE_ROTATIONS[1];
    const baseSpin = spinCount * 1080;
    const extraY = isLeft ? baseSpin : -baseSpin;
    const tx = baseSpin + rot.x;
    const ty = extraY + rot.y;
    const facesHtml = [1, 2, 3, 4, 5, 6]
      .map((faceNum) => {
        const activeCells = PIP_LAYOUT[faceNum];
        const cells = [];
        for (let cell = 1; cell <= 9; cell++) {
          cells.push(activeCells.includes(cell) ? '<span class="qs-pip"></span>' : "<span></span>");
        }
        return `<div class="qs-dice-face face-${faceNum}">${cells.join("")}</div>`;
      })
      .join("");

    return `
      <div class="qs-dice-cube" id="${diceDomId}" style="transform: rotateX(${tx}deg) rotateY(${ty}deg);">
        ${facesHtml}
      </div>
    `;
  }

  function getTileCenterPercent(tileIdx) {
    const pos = getGridPos(tileIdx);
    return { xPct: ((pos.col - 0.5) / 7) * 100, yPct: ((pos.row - 0.5) / 7) * 100 };
  }

  function computeTokenOffsets(players) {
    const grouped = {};
    players.forEach((p, idx) => {
      if (!grouped[p.pos]) grouped[p.pos] = [];
      grouped[p.pos].push(idx);
    });
    const offsets = {};
    const deltas = [
      { dx: -15, dy: -8 },
      { dx: 15, dy: -8 },
      { dx: -15, dy: 10 },
      { dx: 15, dy: 10 },
      { dx: 0, dy: 1 },
    ];
    Object.values(grouped).forEach((idxs) => {
      if (idxs.length === 1) {
        offsets[idxs[0]] = { dx: 0, dy: 4 };
      } else {
        idxs.forEach((pIdx, slot) => {
          offsets[pIdx] = deltas[slot % deltas.length];
        });
      }
    });
    return offsets;
  }

  function syncTokenPositionsDOM() {
    const root = document.getElementById(ROOT_ID);
    if (!root) return;
    const grid = root.querySelector(".qs-board-grid");
    const layer = root.querySelector(".qs-token-layer");
    if (!grid || !layer) return;

    const offsets = computeTokenOffsets(state.players);
    const gridRect = grid.getBoundingClientRect();

    state.players.forEach((p, idx) => {
      const tokenEl = layer.querySelector(`.qs-token[data-pidx="${idx}"]`);
      if (!tokenEl) return;

      const tileEl = grid.querySelector(`.qs-tile[data-tile-idx="${p.pos}"]`);
      const off = offsets[idx] || { dx: 0, dy: 0 };

      if (tileEl && gridRect.width > 0 && gridRect.height > 0) {
        tokenEl.style.left = `${tileEl.offsetLeft + tileEl.offsetWidth / 2 + off.dx}px`;
        tokenEl.style.top = `${tileEl.offsetTop + tileEl.offsetHeight * 0.68 + off.dy}px`;
      } else {
        const pct = getTileCenterPercent(p.pos);
        tokenEl.style.left = `calc(${pct.xPct}% + ${off.dx}px)`;
        tokenEl.style.top = `calc(${pct.yPct}% + ${off.dy}px)`;
      }

      tokenEl.classList.remove("is-idle", "is-moving", "is-celebrate", "is-active-turn");
      tokenEl.classList.add(p.animState || "is-idle");
      if (idx === state.activePlayerIdx) tokenEl.classList.add("is-active-turn");

      const facingEl = tokenEl.querySelector(".qs-token-facing");
      if (facingEl) {
        facingEl.classList.remove("face-left", "face-right");
        facingEl.classList.add(p.facing || getFacingByPos(p.pos));
      }
    });
  }

  function spawnLandRipple(tileIdx) {
    const root = document.getElementById(ROOT_ID);
    if (!root) return;
    const grid = root.querySelector(".qs-board-grid");
    const layer = root.querySelector(".qs-token-layer");
    const tileEl = grid ? grid.querySelector(`.qs-tile[data-tile-idx="${tileIdx}"]`) : null;
    if (!layer || !tileEl) return;

    const ripple = document.createElement("div");
    ripple.className = "qs-land-ripple";
    ripple.style.left = `${tileEl.offsetLeft + tileEl.offsetWidth / 2}px`;
    ripple.style.top = `${tileEl.offsetTop + tileEl.offsetHeight * 0.72}px`;
    layer.appendChild(ripple);
    setTimeout(() => {
      if (ripple.parentNode) ripple.parentNode.removeChild(ripple);
    }, 560);
  }

  function triggerCelebration(playerIdx, silentSfx) {
    const p = state.players[playerIdx];
    if (!p) return;
    p.animState = "is-celebrate";
    syncTokenPositionsDOM();
    if (!silentSfx) {
      QuantStarsAudio.playSfx("sellProfit");
    }
    setTimeout(() => {
      if (p.animState === "is-celebrate") {
        p.animState = "is-idle";
        syncTokenPositionsDOM();
      }
    }, 950);
  }

  function renderTwoLineTitleHtml(extraClass) {
    return `
      <div class="qs-title-block ${extraClass || ""}" data-i18n-skip="true">
        <span class="qs-title-main">🚀 퀀트 스타즈</span>
        <span class="qs-title-sub">우주 주식 투자 대모험</span>
      </div>
    `;
  }

  // ── 2~5인 Supabase 실시간 모둠 동기화 엔진 ────────────────────────────
  function leaveQsGroupChannel() {
    if (state.group.channel && window.sbClient) {
      try {
        window.sbClient.removeChannel(state.group.channel);
      } catch (e) {}
    }
    state.group.channel = null;
    state.group.joined = false;
    state.group.loading = false;
    state.group.isHost = false;
    state.group.status = "waiting";
    state.group.members = [];
    state.group.copied = false;
    state.group.codeCopied = false;
    state.group.statusMsg = "";
    state.group.errorMsg = "";
    state.remoteActionHint = "";
    state._pendingSyncPayload = null;
    state._remoteAnimUntil = 0;
  }

  function broadcastQsEvent(eventName, payload) {
    const g = state.group;
    if (!g.channel) return;
    try {
      g.channel.send({
        type: "broadcast",
        event: eventName,
        payload: {
          senderId: getQsIdentity().id,
          ...(payload || {}),
        },
      });
    } catch (e) {}
  }

  function broadcastQsState(extra) {
    if (state.playMode !== "group" || !state.group.channel) return;
    broadcastQsEvent("qs_state_sync", {
      screen: state.screen,
      status: state.group.status,
      round: state.currentTurn,
      maxTurns: state.maxTurns,
      activePlayerIdx: state.activePlayerIdx,
      dice1: state.dice1,
      dice2: state.dice2,
      diceSpinCount: state.diceSpinCount,
      diceText: state.diceText,
      prices: state.prices,
      prevPrices: state.prevPrices,
      priceHistory: state.priceHistory,
      restructuredFlags: state.restructuredFlags,
      pendingForecast: state.pendingForecast,
      lastNewsOutcomeText: state.lastNewsOutcomeText,
      triggeredRoundQuizzes: state.triggeredRoundQuizzes,
      warpPending: state.warpPending,
      extraRollUsedThisTurn: state.extraRollUsedThisTurn,
      remoteActionHint: state.remoteActionHint,
      players: state.players,
      logs: state.logs,
      ...(extra || {}),
    });
  }

  async function syncQsPresence() {
    const g = state.group;
    const prof = getQsIdentity();
    if (!g.channel || !prof.id) return;
    const me = g.members.find((m) => m.userId === prof.id);
    if (!me) return;
    try {
      await g.channel.track(me);
    } catch (e) {}
  }

  function applyIncomingQsSnapshot(p) {
    if (!p) return;
    const myId = getQsIdentity().id;
    if (p.senderId && p.senderId === myId) return;

    if (Date.now() < state._remoteAnimUntil) {
      state._pendingSyncPayload = p;
      return;
    }
    state._pendingSyncPayload = null;

    if (p.prices) state.prices = p.prices;
    if (p.prevPrices) state.prevPrices = p.prevPrices;
    if (Array.isArray(p.priceHistory)) state.priceHistory = p.priceHistory;
    if (p.restructuredFlags) state.restructuredFlags = p.restructuredFlags;
    if (p.pendingForecast) state.pendingForecast = p.pendingForecast;
    if (typeof p.lastNewsOutcomeText === "string") state.lastNewsOutcomeText = p.lastNewsOutcomeText;
    if (p.triggeredRoundQuizzes) state.triggeredRoundQuizzes = p.triggeredRoundQuizzes;
    if (typeof p.round === "number") state.currentTurn = p.round;
    if (typeof p.maxTurns === "number") state.maxTurns = p.maxTurns;
    if (typeof p.activePlayerIdx === "number") state.activePlayerIdx = p.activePlayerIdx;
    if (typeof p.dice1 === "number") state.dice1 = p.dice1;
    if (typeof p.dice2 === "number") state.dice2 = p.dice2;
    if (typeof p.diceSpinCount === "number") state.diceSpinCount = p.diceSpinCount;
    if (typeof p.diceText === "string") state.diceText = p.diceText;
    if (typeof p.warpPending === "boolean") state.warpPending = p.warpPending;
    if (typeof p.extraRollUsedThisTurn === "boolean") state.extraRollUsedThisTurn = p.extraRollUsedThisTurn;
    if (typeof p.remoteActionHint === "string") state.remoteActionHint = p.remoteActionHint;
    if (Array.isArray(p.players)) state.players = p.players;
    if (Array.isArray(p.logs)) state.logs = p.logs;

    state.playMode = "group";
    state.isBusy = false;

    if (p.screen === "finished") {
      state.screen = "finished";
      state.group.status = "playing";
      state.modal = { type: "finished" };
      QuantStarsAudio.playSfx("quizCorrect");
    } else if (p.screen === "playing" || p.status === "playing") {
      state.screen = "playing";
      state.group.status = "playing";
      if (!isActiveLocalClient()) {
        state.modal = null;
      } else if (p.surpriseQuiz) {
        state.modal = {
          type: "quiz",
          quiz: p.surpriseQuiz,
          factorBonus: 0,
          isSurprise: true,
          resumeTurnAfterQuiz: true,
        };
      }
    }
    renderQuantStarsView();
  }

  function animateRemoteDiceAndSteps(payload) {
    if (!payload) return;
    const myId = getQsIdentity().id;
    if (payload.rollerId === myId || payload.senderId === myId) return;
    if (state.screen !== "playing" || state.playMode !== "group") return;

    const pIdx = Number(payload.turnIdx);
    const player = state.players[pIdx];
    if (!player) return;

    const d1 = Number(payload.d1) || 1;
    const d2 = Number(payload.d2) || 1;
    const sum = Number(payload.sum) || d1 + d2;
    const isRestFail = Boolean(payload.isRest && !payload.isDouble);
    const totalMs = 1020 + (isRestFail ? 0 : sum * 290) + 140;

    state._remoteAnimUntil = Date.now() + totalMs;
    state.isBusy = true;
    state.dice1 = d1;
    state.dice2 = d2;
    state.diceSpinCount = Math.max(state.diceSpinCount + 1, Number(payload.spinCount) || 1);
    if (payload.diceText) state.diceText = payload.diceText;

    const root = document.getElementById(ROOT_ID);
    const bounce1 = root ? root.querySelector("#qsDiceBounce1") : null;
    const bounce2 = root ? root.querySelector("#qsDiceBounce2") : null;
    const slot1 = root ? root.querySelector("#qsDiceSlot1") : null;
    const slot2 = root ? root.querySelector("#qsDiceSlot2") : null;
    const cube1 = root ? root.querySelector("#starsDice1") : null;
    const cube2 = root ? root.querySelector("#starsDice2") : null;
    const resLine = root ? root.querySelector("#qsDiceResultText") : null;

    if (resLine) resLine.textContent = `🎲 ${player.name}님이 3D 주사위 2개를 굴립니다...`;
    QuantStarsAudio.playSfx("diceRoll");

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

      const baseSpin = state.diceSpinCount * 1080;
      const r1 = FACE_ROTATIONS[d1];
      const r2 = FACE_ROTATIONS[d2];
      cube1.style.transform = `rotateX(${baseSpin + r1.x}deg) rotateY(${baseSpin + r1.y}deg)`;
      cube2.style.transform = `rotateX(${baseSpin + r2.x}deg) rotateY(${-baseSpin + r2.y}deg)`;
    }

    setTimeout(() => {
      if (resLine) resLine.textContent = payload.diceText || `[${d1}] + [${d2}] = ${sum}칸 이동`;
      if (isRestFail) {
        state._remoteAnimUntil = 0;
        state.isBusy = false;
        if (state._pendingSyncPayload) {
          const pending = state._pendingSyncPayload;
          state._pendingSyncPayload = null;
          applyIncomingQsSnapshot(pending);
        }
        return;
      }

      let remaining = sum;
      function hopRemote() {
        if (remaining <= 0) {
          player.animState = "is-idle";
          state._remoteAnimUntil = 0;
          state.isBusy = false;
          syncTokenPositionsDOM();
          if (state._pendingSyncPayload) {
            const pending = state._pendingSyncPayload;
            state._pendingSyncPayload = null;
            applyIncomingQsSnapshot(pending);
          }
          return;
        }
        remaining -= 1;
        const nextPos = (player.pos + 1) % TOTAL_TILES;
        player.pos = nextPos;
        player.facing = getFacingByPos(nextPos);
        player.animState = "is-moving";
        QuantStarsAudio.playSfx("stepJump");
        syncTokenPositionsDOM();
        spawnLandRipple(nextPos);
        setTimeout(hopRemote, 290);
      }
      hopRemote();
    }, 1020);
  }

  async function connectQsRealtimeRoom(rawCode, isHost) {
    const code = String(rawCode || "").trim().toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 6);
    if (!code || code.length !== 6) {
      state.group.errorMsg = "6자리 방 코드(예: QS4821)를 정확히 입력해 주세요!";
      renderQuantStarsView();
      return;
    }

    if (!window.sbClient && window.sbAuth && typeof window.sbAuth.initSupabaseAuth === "function") {
      state.group.loading = true;
      state.group.errorMsg = "";
      renderQuantStarsView();
      try {
        await window.sbAuth.initSupabaseAuth();
      } catch (e) {}
      state.group.loading = false;
    }

    if (!window.sbClient || typeof window.sbClient.channel !== "function") {
      try { sessionStorage.setItem("qs_pending_room", code); } catch (e) {}
      state.group.code = code;
      state.group.errorMsg = "실시간 서버(Supabase) 연결을 준비할 수 없습니다. 인터넷 연결 확인 후 새로고침해 주세요.";
      renderQuantStarsView();
      return;
    }

    const prof = getQsIdentity();
    leaveQsGroupChannel();
    const g = state.group;
    g.code = code;
    g.isHost = Boolean(isHost);
    g.joined = true;
    g.status = "waiting";
    g.errorMsg = "";

    const meMem = {
      userId: prof.id,
      nickname: prof.name,
      charId: isHost ? (state.selectedCharId || "lumi") : "",
      isReady: false,
      isHost: Boolean(isHost),
      joinedAt: new Date().toISOString(),
    };
    g.members = [meMem];
    g.statusMsg = isHost
      ? `방(${code})이 생성되었어요! 친구들에게 QR코드 또는 초대 링크를 공유해 주세요.`
      : `방(${code})에 입장했어요! 아래 5등신 우주 캐릭터를 고르고 [준비 완료]를 눌러 주세요.`;

    try { sessionStorage.removeItem("qs_pending_room"); } catch (e) {}

    const ch = window.sbClient.channel(`quant_stars_live_${code}`, {
      config: { presence: { key: prof.id } },
    });

    ch.on("presence", { event: "sync" }, () => {
      const st = ch.presenceState();
      const list = [];
      Object.keys(st).forEach((k) => {
        if (st[k] && st[k].length) list.push(st[k][0]);
      });
      list.sort((a, b) => String(a.joinedAt || "").localeCompare(String(b.joinedAt || "")));

      if (list.length > MAX_GROUP_PLAYERS && !list.slice(0, MAX_GROUP_PLAYERS).some((m) => m.userId === prof.id)) {
        leaveQsGroupChannel();
        g.errorMsg = `앗! 정원(최대 ${MAX_GROUP_PLAYERS}명)이 모두 찼습니다.`;
        renderQuantStarsView();
        return;
      }

      if (list.length) {
        g.members = list;
        const myRemote = list.find((m) => m.userId === prof.id);
        if (myRemote) g.isHost = Boolean(myRemote.isHost);
        if (state.screen === "group_lobby") {
          renderQuantStarsView();
        }
      }
    });

    ch.on("broadcast", { event: "qs_state_sync" }, (msg) => {
      if (msg && msg.payload) {
        applyIncomingQsSnapshot(msg.payload);
      }
    });

    ch.on("broadcast", { event: "qs_dice_rolled" }, (msg) => {
      if (msg && msg.payload) {
        animateRemoteDiceAndSteps(msg.payload);
      }
    });

    ch.on("broadcast", { event: "qs_request_state" }, () => {
      if (g.isHost && g.status === "playing") {
        broadcastQsState();
      }
    });

    ch.subscribe(async (status) => {
      if (status === "SUBSCRIBED") {
        await ch.track(meMem);
        if (!isHost) {
          broadcastQsEvent("qs_request_state", {});
        }
      }
    });

    g.channel = ch;
    renderQuantStarsView();
  }

  function startGroupGame() {
    const g = state.group;
    if (!g.isHost || g.members.length < MIN_GROUP_PLAYERS || g.members.length > MAX_GROUP_PLAYERS) return;
    if (!g.members.every((m) => m.isReady && m.charId)) return;

    const initP = initPrices();
    state.playMode = "group";
    state.screen = "playing";
    state.maxTurns = 12;
    state.currentTurn = 1;
    state.activePlayerIdx = 0;
    state.isBusy = false;
    state.warpPending = false;
    state.extraRollUsedThisTurn = false;
    state.dice1 = 1;
    state.dice2 = 1;
    state.diceSpinCount = 0;
    state.prices = initP.p;
    state.prevPrices = initP.prev;
    state.priceHistory = [];
    state.restructuredFlags = initP.warn;
    state.pendingForecast = pickNextForecast();
    state.lastNewsOutcomeText = "";
    state.triggeredRoundQuizzes = {};
    state.reflectionMemo = "";
    state.modal = null;
    state.remoteActionHint = "";

    state.players = g.members.map((m) => {
      const ch = CHARACTERS.find((c) => c.id === m.charId) || CHARACTERS[0];
      const nick = String(m.nickname || ch.name).trim();
      return {
        id: m.userId,
        isHuman: true,
        charId: ch.id,
        name: `${nick}${m.isHost ? " (방장)" : ""}`,
        shortName: nick.slice(0, 6),
        role: ch.role,
        aiStyle: ch.aiStyle,
        perkType: ch.perkType,
        color: ch.color,
        cash: INITIAL_COINS,
        pos: 0,
        facing: "face-right",
        animState: "is-idle",
        restTurns: 0,
        totalDividends: 0,
        diversifyTurns: 0,
      shieldActive: false,
      shieldAchieved: false,
      minCashRatio: 1.0,
      coinStats: { attempts: 0, stops: 0, fails: 0, totalWon: 0 },
      safetyBelt: 0,
        quizCorrectCount: 0,
        quizAttemptedCount: 0,
        holdings: {
          starchip: 0,
          botmaker: 0,
          solarwing: 0,
          cosmofood: 0,
          galaxy: 0,
          bioheal: 0,
        },
      };
    });

    const firstP = state.players[0];
    state.diceText = `🎲 ${firstP.name}님 차례입니다! 3D 주사위 2개를 굴리세요.`;
    recordRoundPriceSnapshot(1);
    state.logs = [
      `🚀 [모둠 1라운드 시작] ${state.players.length}명의 친구가 방 [${g.code}]에서 ${formatCoins(INITIAL_COINS)}C로 출발!`,
      `📰 [예고 뉴스] ${state.pendingForecast.headline}`,
    ];
    g.status = "playing";

    QuantStarsAudio.unlock();
    QuantStarsAudio.playSfx("buyStock");
    broadcastQsState();
    renderQuantStarsView();
  }

  function renderQuantStarsView() {
    if (state.screen === "group_lobby") {
      renderGroupLobby();
    } else if (state.screen === "playing" || state.screen === "finished") {
      renderGame();
    } else {
      renderLobby();
    }
  }

  // ── 로비 화면 렌더링 (혼자하기 vs 모둠활동 모드 선택 + 혼자하기 캐릭터 모달) ──
  function renderLobby() {
    const root = document.getElementById(ROOT_ID);
    if (!root) return;

    const prof = getQsIdentity();
    const authHtml = prof.loggedIn
      ? `<span class="qs-auth-pill">🟢 ${escapeHtml(prof.name)}님</span>`
      : `<button type="button" class="qs-auth-btn" id="qsGoogleLoginBtn">🔑 Google 로그인</button>`;

    const charShowcaseHtml = CHARACTERS.map((c) => `
      <div class="qs-char-card" style="cursor:default;">
        <div class="qs-char-preview">${getCharacterSvg(c.id, 62)}</div>
        <div class="qs-char-name">${c.fullName}</div>
        <span class="qs-char-role">${c.role}</span>
        <div class="qs-char-perk">${c.perkText}</div>
      </div>
    `).join("");

    const soloCharCardsHtml = CHARACTERS.map((c) => {
      const selected = state.selectedCharId === c.id ? "selected" : "";
      return `
        <button type="button" class="qs-char-card ${selected}" data-char-id="${c.id}">
          <div class="qs-char-preview">${getCharacterSvg(c.id, 54)}</div>
          <div class="qs-char-name" style="font-size:0.88rem;">${c.name}</div>
          <span class="qs-char-role" style="font-size:0.68rem;">${selected ? "✅ 선택됨" : c.role}</span>
        </button>
      `;
    }).join("");

    const aiCountChips = [2, 3, 4]
      .map(
        (cnt) =>
          `<button type="button" class="qs-turn-chip ${state.aiCount === cnt ? "active" : ""}" data-ai-cnt="${cnt}">AI 라이벌 ${cnt}명</button>`
      )
      .join("");

    const selectedChar = CHARACTERS.find((c) => c.id === state.selectedCharId) || CHARACTERS[0];
    const previewRivals = CHARACTERS.filter((c) => c.id !== selectedChar.id)
      .slice(0, state.aiCount)
      .map((c) => c.aiTitle)
      .join(" · ");

    const soloModalHtml = state.showSoloSetupModal
      ? `
        <div class="qs-modal-backdrop" role="dialog" aria-modal="true">
          <div class="qs-modal-card" style="max-width:680px;max-height:92vh;overflow-y:auto;">
            <span class="qs-quiz-tag">🎮 혼자하기 · AI 퀀트 봇 대전 설정</span>
            <h3 class="qs-modal-title">5등신 우주 캐릭터 &amp; 라이벌을 선택하세요!</h3>
            <p class="qs-modal-desc" style="margin-bottom:10px;">
              초기자금 <strong>10,000C</strong> · 6대 우주 기업 <strong>1,000C</strong> · 12라운드 대결
            </p>
            <div class="qs-char-grid" style="margin-bottom:12px;">${soloCharCardsHtml}</div>
            <div class="qs-lobby-start-bar" style="margin-bottom:10px;">
              <div style="display:flex;flex-direction:column;gap:6px;">
                <div class="qs-turn-select">
                  <span style="font-size:0.84rem;font-weight:800;color:#bae6fd;">🤖 대전 상대:</span>
                  ${aiCountChips}
                  <span class="qs-pill-badge">총 12라운드</span>
                </div>
                <div style="font-size:0.76rem;color:#94a3b8;">함께 출발하는 라이벌: <strong style="color:#e2e8f0;">${previewRivals}</strong></div>
              </div>
            </div>
            <div class="qs-modal-actions" style="justify-content:space-between;">
              <button type="button" class="qs-btn-sm" id="qsSoloCancelBtn">⬅️ 뒤로</button>
              <button type="button" class="qs-start-cta" id="qsStartGameBtn">🎲 12라운드 우주 투자 출발!</button>
            </div>
          </div>
        </div>
      `
      : "";

    root.innerHTML = `
      <div class="qs-shell" data-i18n-skip="true">
        <header class="qs-topbar">
          ${renderTwoLineTitleHtml("")}
          <div class="qs-topbar-actions">
            <button type="button" class="qs-btn-sm" id="qsLobbyBgmBtn">
              ${QuantStarsAudio.bgmEnabled ? `🎵 BGM (${QuantStarsAudio.getTrackLabel()})` : "🔇 우주 BGM OFF"}
            </button>
            <button type="button" class="qs-btn-sm" id="qsLobbySfxBtn">
              ${QuantStarsAudio.sfxEnabled ? "🔊 효과음 ON" : "🔇 효과음 OFF"}
            </button>
            ${authHtml}
            <button type="button" class="qs-btn-sm" id="qsBackToStudyBtn">⬅️ 초등 학습으로</button>
          </div>
        </header>

        <div class="qs-lobby-hero">
          <div class="qs-lobby-badge">🌌 초등 4~6학년 순수 주식·퀀트 보드게임 (초기자금 10,000C · 12라운드)</div>
          ${renderTwoLineTitleHtml("center")}
          <p class="qs-lobby-desc">
            부동산은 없이 오직 <strong>6대 우주 상장기업(초기 주가 1,000C)</strong>에 분산 투자하며
            <strong>80% 뉴스 추론 · 배당 현금흐름 · 2:1 액면분할</strong>을 체험하는 순수 주식 보드게임!
          </p>
        </div>

        <section class="qs-mode-grid">
          <button type="button" class="qs-mode-card solo" id="qsBtnModeSolo">
            <span style="font-size:2rem;">🎮</span>
            <span class="qs-pill-badge">1인용 싱글 플레이</span>
            <h4>혼자하기 (AI 퀀트 봇들과 대결)</h4>
            <p>루미·아스트로·스텔라·코비·노바 중 내 캐릭터를 고르고 AI 라이벌 2~4명과 함께 우주 주식 대모험을 떠나요!</p>
            <span class="qs-mode-cta">캐릭터 고르고 시작 →</span>
          </button>

          <button type="button" class="qs-mode-card group" id="qsBtnModeGroup">
            <span style="font-size:2rem;">👨‍👩‍👧‍👦</span>
            <span class="qs-pill-badge" style="border-color:rgba(52,211,153,0.55);color:#6ee7b7;background:rgba(16,185,129,0.16);">실시간 멀티플레이</span>
            <h4>모둠활동 (우리 반 친구들과 2~5인 실시간 대결)</h4>
            <p>6자리 방 코드와 QR코드 이미지를 생성해 우리 반 친구들을 초대하고 한 말판 위에서 실시간으로 대결해요!</p>
            <span class="qs-mode-cta">모둠 대기실 입장 →</span>
          </button>
        </section>

        <div class="qs-char-grid">${charShowcaseHtml}</div>
        ${soloModalHtml}
      </div>
    `;

    const loginBtn = root.querySelector("#qsGoogleLoginBtn");
    if (loginBtn) {
      loginBtn.addEventListener("click", () => {
        if (window.sbAuth && typeof window.sbAuth.signInWithGoogle === "function") {
          window.sbAuth.signInWithGoogle();
        }
      });
    }

    const backStudyBtn = root.querySelector("#qsBackToStudyBtn");
    if (backStudyBtn) {
      backStudyBtn.addEventListener("click", () => {
        if (typeof window.switchElemEduSubTab === "function") {
          window.switchElemEduSubTab("study");
        }
      });
    }

    const lobbyBgmBtn = root.querySelector("#qsLobbyBgmBtn");
    if (lobbyBgmBtn) {
      lobbyBgmBtn.addEventListener("click", () => {
        QuantStarsAudio.setBgmEnabled(!QuantStarsAudio.bgmEnabled);
        renderLobby();
      });
    }

    const sfxBtn = root.querySelector("#qsLobbySfxBtn");
    if (sfxBtn) {
      sfxBtn.addEventListener("click", () => {
        QuantStarsAudio.setSfxEnabled(!QuantStarsAudio.sfxEnabled);
        renderLobby();
      });
    }

    const modeSoloBtn = root.querySelector("#qsBtnModeSolo");
    if (modeSoloBtn) {
      modeSoloBtn.addEventListener("click", () => {
        state.showSoloSetupModal = true;
        QuantStarsAudio.playSfx("stepJump");
        renderLobby();
      });
    }

    const modeGroupBtn = root.querySelector("#qsBtnModeGroup");
    if (modeGroupBtn) {
      modeGroupBtn.addEventListener("click", () => {
        state.showSoloSetupModal = false;
        state.screen = "group_lobby";
        QuantStarsAudio.playSfx("stepJump");
        renderGroupLobby();
      });
    }

    root.querySelectorAll("[data-char-id]").forEach((card) => {
      card.addEventListener("click", () => {
        state.selectedCharId = card.getAttribute("data-char-id") || "lumi";
        QuantStarsAudio.playSfx("stepJump");
        renderLobby();
      });
    });

    root.querySelectorAll("[data-ai-cnt]").forEach((chip) => {
      chip.addEventListener("click", () => {
        state.aiCount = Number(chip.getAttribute("data-ai-cnt")) || 3;
        renderLobby();
      });
    });

    const cancelSoloBtn = root.querySelector("#qsSoloCancelBtn");
    if (cancelSoloBtn) {
      cancelSoloBtn.addEventListener("click", () => {
        state.showSoloSetupModal = false;
        renderLobby();
      });
    }

    const startBtn = root.querySelector("#qsStartGameBtn");
    if (startBtn) {
      startBtn.addEventListener("click", () => {
        state.showSoloSetupModal = false;
        startNewGame();
      });
    }
  }

  // ── 모둠활동 실시간 대기실 렌더링 (6자리 방 코드 · QR코드 · 링크 복사) ──
  function renderGroupLobby() {
    const root = document.getElementById(ROOT_ID);
    if (!root) return;

    const prof = getQsIdentity();
    const g = state.group;
    const count = g.members.length;
    const readyCount = g.members.filter((m) => m.isReady && m.charId).length;
    const canStart = g.isHost && count >= MIN_GROUP_PLAYERS && count <= MAX_GROUP_PLAYERS && readyCount === count;
    const inviteUrl = g.joined ? getQsInviteUrl(g.code) : "";
    const qrUrl = inviteUrl ? getQsQrUrl(inviteUrl) : "";
    const meMem = g.members.find((m) => m.userId === prof.id);

    const authHtml = prof.loggedIn
      ? `<span class="qs-auth-pill">🟢 ${escapeHtml(prof.name)}</span>`
      : `<button type="button" class="qs-auth-btn" id="qsGoogleLoginBtn">🔑 Google 로그인</button>`;

    const charPickerHtml = CHARACTERS.map((ch) => {
      const owner = g.members.find((m) => m.charId === ch.id);
      const isMine = owner && owner.userId === prof.id;
      const isTaken = Boolean(owner && !isMine);
      return `
        <button type="button" class="qs-char-card ${isMine ? "selected" : ""} ${isTaken ? "is-taken" : ""}"
          data-qs-grp-char="${ch.id}" ${isTaken ? "disabled" : ""}>
          <div class="qs-char-preview">${getCharacterSvg(ch.id, 52)}</div>
          <div class="qs-char-name" style="font-size:0.9rem;">${ch.name}</div>
          <span class="qs-char-role">${isMine ? "✅ 내 캐릭터" : isTaken ? `🔒 ${escapeHtml(owner.nickname)}` : ch.role}</span>
        </button>
      `;
    }).join("");

    const bodyHtml = g.joined
      ? `
        <div class="qs-grp-wait-grid">
          <div class="qs-qr-card">
            <span class="qs-pill-badge">6자리 방 코드</span>
            <div class="qs-room-code-big" id="qsRoomCodeText">${escapeHtml(g.code)}</div>
            <h3 style="margin:0;font-size:1rem;color:#f8fafc;">📱 QR코드로 친구 초대</h3>
            <img src="${qrUrl}" data-invite="${escapeHtml(inviteUrl)}" alt="방 ${escapeHtml(g.code)} QR코드" class="qs-qr-img"
              onerror="if(!this.dataset.fb){this.dataset.fb='1';this.src='https://quickchart.io/qr?size=200&text='+encodeURIComponent(this.dataset.invite||'');}" />
            <input type="text" readonly class="qs-invite-inp" id="qsInviteUrlInput" value="${escapeHtml(inviteUrl)}" aria-label="방 초대 링크" />
            <div style="display:flex;gap:8px;width:100%;">
              <button type="button" class="qs-btn-sm primary" style="flex:1.4;" id="qsBtnCopyLink">
                ${g.copied ? "✅ 복사 완료!" : "🔗 링크 복사"}
              </button>
              <button type="button" class="qs-btn-sm" style="flex:1;" id="qsBtnCopyCode">
                ${g.codeCopied ? "✅ 코드 복사됨" : "📋 코드 복사"}
              </button>
            </div>
          </div>

          <div class="qs-panel-card" style="display:flex;flex-direction:column;">
            <h3 class="qs-panel-title">
              <span>👨‍🚀 모둠원 현황 (${count}/${MAX_GROUP_PLAYERS}명 · 준비 ${readyCount}/${count})</span>
              <small style="color:#6ee7b7;font-weight:700;">최소 ${MIN_GROUP_PLAYERS}명</small>
            </h3>
            ${
              prof.isGuest
                ? `
                  <div style="display:flex;gap:8px;align-items:center;margin-bottom:10px;">
                    <input type="text" class="qs-nick-inp" id="qsWaitNickInp" value="${escapeHtml(prof.name)}" maxlength="14" placeholder="내 닉네임 입력" />
                    <button type="button" class="qs-btn-sm" id="qsBtnApplyNick">닉네임 변경</button>
                  </div>
                `
                : ""
            }
            <div class="qs-grp-member-list">
              ${g.members
                .map((m) => {
                  const ch = CHARACTERS.find((c) => c.id === m.charId);
                  return `
                    <div class="qs-grp-member-row">
                      <div style="display:flex;align-items:center;gap:8px;">
                        <span>${ch ? getCharacterSvg(ch.id, 24) : "❔"}</span>
                        <strong>${escapeHtml(m.nickname)}${m.isHost ? " (방장)" : ""}${m.userId === prof.id ? " · 나" : ""}</strong>
                      </div>
                      <span class="qs-ready-tag ${m.isReady ? "ok" : ""}">${m.isReady ? "✅ 준비 완료" : "⏳ 대기 중"}</span>
                    </div>
                  `;
                })
                .join("")}
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:auto;">
              <button type="button" class="qs-btn-sm primary" style="flex:1;" id="qsBtnGrpReady">
                ${meMem && meMem.isReady ? "⏸️ 준비 취소" : "✋ 준비 완료"}
              </button>
              ${
                g.isHost
                  ? `<button type="button" class="qs-start-cta" style="flex:1.2;" id="qsBtnGrpStart" ${canStart ? "" : "disabled"}>
                      ${canStart ? "🚀 2~5인 탐험 시작!" : `⏳ ${MIN_GROUP_PLAYERS}명+ 준비 필요`}
                    </button>`
                  : `<span class="qs-pill-badge" style="min-height:44px;">방장이 시작하면 자동 출발!</span>`
              }
              <button type="button" class="qs-btn-sm" id="qsBtnGrpLeave">🚪 방 나가기</button>
            </div>
          </div>
        </div>

        <section class="qs-panel-card">
          <h3 class="qs-panel-title">
            <span>🎭 5등신 우주 캐릭터 선택 (루미·아스트로·스텔라·코비·노바)</span>
            <small style="color:#94a3b8;">중복 선택 불가</small>
          </h3>
          <div class="qs-char-grid" style="margin-bottom:0;">${charPickerHtml}</div>
        </section>
      `
      : `
        ${
          prof.isGuest
            ? `
              <div class="qs-lobby-start-bar" style="margin-bottom:14px;">
                <span style="font-size:0.86rem;font-weight:800;color:#bae6fd;">🧑‍🚀 내 교실 닉네임:</span>
                <input type="text" id="qsLobbyNickInp" class="qs-nick-inp" style="max-width:260px;" value="${escapeHtml(prof.name)}" maxlength="14" placeholder="이름 또는 별명 입력" />
                <span style="font-size:0.78rem;color:#94a3b8;">비로그인 학생도 닉네임으로 바로 참여할 수 있어요!</span>
              </div>
            `
            : ""
        }
        <div class="qs-mode-grid">
          <div class="qs-mode-card solo" style="cursor:default;">
            <span class="qs-pill-badge">HOST · 방 만들기</span>
            <h4>🏠 새 모둠 방 만들기 (6자리 코드 + QR)</h4>
            <p>6자리 방 코드와 QR코드 이미지를 생성해 우리 반 친구들을 2~5명까지 실시간으로 초대해요!</p>
            <button type="button" class="qs-start-cta" style="margin-top:auto;" id="qsBtnCreateRoom" ${g.loading ? "disabled" : ""}>
              ✨ 6자리 방 만들기
            </button>
          </div>

          <div class="qs-mode-card group" style="cursor:default;">
            <span class="qs-pill-badge" style="border-color:rgba(52,211,153,0.55);color:#6ee7b7;background:rgba(16,185,129,0.16);">GUEST · 코드 입장</span>
            <h4>🔑 방 코드로 입장하기</h4>
            <p>친구 화면의 QR코드를 찍거나 6자리 방 코드를 직접 입력해 같은 우주 보드판에 합류해요!</p>
            <div style="display:flex;gap:8px;margin-top:auto;width:100%;">
              <input type="text" id="qsRoomCodeInp" class="qs-code-inp" placeholder="예: QS4821" value="${escapeHtml(g.code)}" maxlength="6" />
              <button type="button" class="qs-btn-sm primary" style="min-width:96px;" id="qsBtnJoinRoom" ${g.loading ? "disabled" : ""}>입장하기</button>
            </div>
          </div>
        </div>
      `;

    root.innerHTML = `
      <div class="qs-shell" data-i18n-skip="true">
        <header class="qs-topbar">
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            <button type="button" class="qs-btn-sm" id="qsGrpBackBtn">⬅️ 모드 선택으로</button>
            ${renderTwoLineTitleHtml("")}
          </div>
          <div class="qs-topbar-actions">
            <span class="qs-pill-badge">👨‍👩‍👧‍👦 모둠 실시간 대기실 (2~5인)</span>
            <button type="button" class="qs-btn-sm" id="qsGrpBgmBtn">
              ${QuantStarsAudio.bgmEnabled ? "🎵 BGM ON" : "🔇 BGM OFF"}
            </button>
            ${authHtml}
          </div>
        </header>
        ${g.errorMsg ? `<div class="qs-banner-err">⚠️ ${escapeHtml(g.errorMsg)}</div>` : ""}
        ${g.statusMsg ? `<div class="qs-banner-info">📡 ${escapeHtml(g.statusMsg)}</div>` : ""}
        ${bodyHtml}
      </div>
    `;

    const backBtn = root.querySelector("#qsGrpBackBtn");
    if (backBtn) {
      backBtn.addEventListener("click", () => {
        leaveQsGroupChannel();
        state.screen = "lobby";
        state.playMode = "solo";
        renderLobby();
      });
    }

    const loginBtn = root.querySelector("#qsGoogleLoginBtn");
    if (loginBtn) {
      loginBtn.addEventListener("click", () => {
        if (window.sbAuth && typeof window.sbAuth.signInWithGoogle === "function") {
          window.sbAuth.signInWithGoogle();
        }
      });
    }

    const grpBgmBtn = root.querySelector("#qsGrpBgmBtn");
    if (grpBgmBtn) {
      grpBgmBtn.addEventListener("click", () => {
        QuantStarsAudio.setBgmEnabled(!QuantStarsAudio.bgmEnabled);
        renderGroupLobby();
      });
    }

    const lobbyNickInp = root.querySelector("#qsLobbyNickInp");
    if (lobbyNickInp) {
      lobbyNickInp.addEventListener("input", () => saveGuestNick(lobbyNickInp.value));
    }

    const waitNickBtn = root.querySelector("#qsBtnApplyNick");
    const waitNickInp = root.querySelector("#qsWaitNickInp");
    if (waitNickBtn && waitNickInp && meMem) {
      waitNickBtn.addEventListener("click", async () => {
        saveGuestNick(waitNickInp.value);
        meMem.nickname = getQsIdentity().name;
        await syncQsPresence();
        renderGroupLobby();
      });
    }

    const createBtn = root.querySelector("#qsBtnCreateRoom");
    if (createBtn) {
      createBtn.addEventListener("click", () => {
        if (lobbyNickInp) saveGuestNick(lobbyNickInp.value);
        connectQsRealtimeRoom(generateRoomCode(), true);
      });
    }

    const codeInp = root.querySelector("#qsRoomCodeInp");
    const joinBtn = root.querySelector("#qsBtnJoinRoom");
    if (joinBtn) {
      joinBtn.addEventListener("click", () => {
        if (lobbyNickInp) saveGuestNick(lobbyNickInp.value);
        connectQsRealtimeRoom(codeInp ? codeInp.value : "", false);
      });
    }
    if (codeInp) {
      codeInp.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          if (lobbyNickInp) saveGuestNick(lobbyNickInp.value);
          connectQsRealtimeRoom(codeInp.value, false);
        }
      });
    }

    const copyBtn = root.querySelector("#qsBtnCopyLink");
    if (copyBtn && inviteUrl) {
      copyBtn.addEventListener("click", async () => {
        await copyTextSafe(inviteUrl);
        g.copied = true;
        renderGroupLobby();
      });
    }

    const copyCodeBtn = root.querySelector("#qsBtnCopyCode");
    if (copyCodeBtn && g.code) {
      copyCodeBtn.addEventListener("click", async () => {
        await copyTextSafe(g.code);
        g.codeCopied = true;
        renderGroupLobby();
      });
    }

    root.querySelectorAll("[data-qs-grp-char]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        if (!meMem) return;
        const cid = btn.getAttribute("data-qs-grp-char");
        if (g.members.some((m) => m.charId === cid && m.userId !== prof.id)) return;
        meMem.charId = cid;
        await syncQsPresence();
        renderGroupLobby();
      });
    });

    const readyBtn = root.querySelector("#qsBtnGrpReady");
    if (readyBtn && meMem) {
      readyBtn.addEventListener("click", async () => {
        if (!meMem.charId) {
          g.errorMsg = "먼저 5등신 우주 캐릭터를 선택해 주세요!";
          renderGroupLobby();
          return;
        }
        g.errorMsg = "";
        meMem.isReady = !meMem.isReady;
        await syncQsPresence();
        renderGroupLobby();
      });
    }

    const startGrpBtn = root.querySelector("#qsBtnGrpStart");
    if (startGrpBtn) startGrpBtn.addEventListener("click", startGroupGame);

    const leaveBtn = root.querySelector("#qsBtnGrpLeave");
    if (leaveBtn) {
      leaveBtn.addEventListener("click", () => {
        leaveQsGroupChannel();
        renderGroupLobby();
      });
    }
  }

  // ── 혼자하기 게임 시작 ──────────────────────────────────────────────────
  function startNewGame() {
    const initP = initPrices();
    state.playMode = "solo";
    state.screen = "playing";
    state.maxTurns = 12;
    state.currentTurn = 1;
    state.activePlayerIdx = 0;
    state.isBusy = false;
    state.warpPending = false;
    state.extraRollUsedThisTurn = false;
    state.dice1 = 1;
    state.dice2 = 1;
    state.diceSpinCount = 0;
    state.diceText = "3D 주사위 2개를 굴려 첫 턴을 시작하세요! (더블 시 1회 추가 굴림)";
    state.prices = initP.p;
    state.prevPrices = initP.prev;
    state.priceHistory = [];
    state.restructuredFlags = initP.warn;
    state.players = createPlayers(state.selectedCharId, state.aiCount);
    state.pendingForecast = pickNextForecast();
    state.lastNewsOutcomeText = "";
    state.triggeredRoundQuizzes = {};
    state.reflectionMemo = "";
    state.remoteActionHint = "";
    recordRoundPriceSnapshot(1);
    state.logs = [
      `🚀 [1라운드 시작] 전원 ${formatCoins(INITIAL_COINS)}C, 6개 기업 ${formatCoins(INITIAL_STOCK_PRICE)}C로 출발!`,
      `📰 [예고 뉴스] ${state.pendingForecast.headline}`,
    ];
    state.modal = null;
    QuantStarsAudio.unlock();
    QuantStarsAudio.playSfx("buyStock");
    renderGame();
  }

  // ── 메인 보드 & 거래소 UI 렌더링 ────────────────────────────────────────
  function renderGame() {
    const root = document.getElementById(ROOT_ID);
    if (!root) return;

    const activeP = state.players[state.activePlayerIdx];
    const human = getLocalHumanPlayer() || state.players[0];
    const isHumanTurn = isActiveLocalClient();
    const canRoll = isHumanTurn && !state.isBusy && !state.modal && !state.warpPending;
    const isGroup = state.playMode === "group";

    const tilesHtml = BOARD_TILES.map((t) => {
      const gp = getGridPos(t.idx);
      const isCompany = t.type === "company";
      const comp = isCompany ? COMPANIES[t.companyId] : null;
      const emoji = isCompany ? comp.emoji : t.emoji;
      const name = isCompany ? comp.name : t.name;
      const bandClass = isCompany ? comp.bandClass : t.bandClass;
      const isWarn = isCompany && state.restructuredFlags[comp.id];
      const isFestTile = isCompany && state.festivalCompanyId === comp.id;
      const isOneAwayTile = isCompany && human && getDiversifiedCount(human) === 2 && !(human.holdings[comp.id] > 0);
      const bottomLine = isCompany
        ? `<span class="qs-tile-price">${formatCoins(state.prices[comp.id])}C${isWarn ? " 🚨" : ""}${isOneAwayTile ? ' <span class="qs-shield-warn">🎯 방패 완성 후보</span>' : ""}</span>`
        : `<span class="qs-tile-sub">${t.sub}</span>`;
      const focusCls = activeP && activeP.pos === t.idx ? "is-current-focus" : "";
      const warnCls = isWarn ? "is-restructured" : "";
      const warpCls = state.warpPending && isHumanTurn && isCompany ? "warp-selectable" : "";
      const oneAwayCls = isOneAwayTile ? "is-one-away" : "";
      const festCls = isFestTile ? "is-festival" : "";

      return `
        <div class="qs-tile ${t.bandClass || ""} ${focusCls} ${warnCls} ${warpCls} ${oneAwayCls} ${festCls}" data-tile-idx="${t.idx}" style="grid-row:${gp.row};grid-column:${gp.col};">
          ${isFestTile ? '<span class="qs-tile-fest-corner" title="배당·상승률 2배 축제!">🔥x2 ⬆</span>' : ""}
          <div class="qs-tile-band ${bandClass}"></div>
          <span class="qs-tile-num">${t.idx}</span>
          <div class="qs-tile-emoji">${emoji}</div>
          <div class="qs-tile-name">${name}</div>
          ${bottomLine}
        </div>
      `;
    }).join("");

    const tokensHtml = state.players
      .map(
        (p, idx) => `
      <div class="qs-token ${p.animState} ${idx === state.activePlayerIdx ? "is-active-turn" : ""}" data-pidx="${idx}">
        <span class="qs-token-tag" style="border-color:${p.color};">${escapeHtml(p.shortName)}</span>
        <div class="qs-token-motion">
          <div class="qs-token-facing ${p.facing}">
            ${getCharacterSvg(p.charId, 40)}
          </div>
        </div>
      </div>
    `
      )
      .join("");

    const playersHtml = state.players
      .map((p, idx) => {
        const total = getTotalWealth(p);
        const divCnt = getDiversifiedCount(p);
        const restBadge = p.restTurns > 0 ? ` · ❄️휴식(${p.restTurns})` : "";
        const isMeTag = human && p.id === human.id && isGroup ? " ⭐" : "";
        return `
          <div class="qs-player-row ${idx === state.activePlayerIdx ? "active" : ""}">
            <div class="qs-player-left">
              <div class="qs-player-mini-svg">${getCharacterSvg(p.charId, 26)}</div>
              <div class="qs-player-meta">
                <span class="qs-player-name">${escapeHtml(p.name)}${isMeTag}</span>
                <span class="qs-player-sub">분산 ${divCnt}종목 · 배당누적 ${formatCoins(p.totalDividends)}C${restBadge}</span>
              </div>
            </div>
            <div class="qs-player-wealth">
              <div class="qs-player-total">${formatCoins(total)}C</div>
              <div class="qs-player-cash">현금 ${formatCoins(p.cash)}C${p.cash < 1000 ? ` <span class="qs-cash-low-warn">⚠️ 예비 현금 부족 (올인 주의!)</span>` : ""}</div>
            </div>
          </div>
        `;
      })
      .join("");

    const stocksHtml = Object.values(COMPANIES)
      .map((c) => {
        const price = state.prices[c.id];
        const prev = state.prevPrices[c.id] || INITIAL_STOCK_PRICE;
        const diffPct = prev > 0 ? ((price - prev) / prev) * 100 : 0;
        const diffText = diffPct > 0 ? `+${diffPct.toFixed(0)}%` : `${diffPct.toFixed(0)}%`;
        const qty = human ? human.holdings[c.id] || 0 : 0;
        const isWarn = state.restructuredFlags[c.id];
        const canBuy = isHumanTurn && !state.isBusy && !state.warpPending && human && human.cash >= price;
        const canSell = isHumanTurn && !state.isBusy && !state.warpPending && qty > 0;
        return `
          <div class="qs-stock-row">
            <div class="qs-stock-info">
              <span class="qs-stock-name">${c.emoji} ${c.name} ${isWarn ? '<span class="qs-warn-badge">구조조정 경고</span>' : ""}</span>
              <span class="qs-stock-meta">${c.styleTag} · 저평가 ${renderStarText(getValueStars(c.id))} · 배당 ${c.dividend}C · 보유 <strong>${qty}주</strong></span>
            </div>
            <div class="qs-stock-actions">
              <span class="qs-stock-price">${formatCoins(price)}C <small style="font-size:0.68rem;color:${diffPct > 0 ? '#fca5a5' : diffPct < 0 ? '#93c5fd' : '#94a3b8'};">(${diffText})</small></span>
              <button type="button" class="qs-trade-btn buy" data-quick-buy="${c.id}" ${canBuy ? "" : "disabled"}>매수</button>
              <button type="button" class="qs-trade-btn sell" data-quick-sell="${c.id}" ${canSell ? "" : "disabled"}>매도</button>
            </div>
          </div>
        `;
      })
      .join("");

    const forecastBanner = state.pendingForecast
      ? `<div class="qs-news-ticker">📰 <strong>이번 라운드 우주 뉴스 예고:</strong> ${state.pendingForecast.headline}</div>`
      : "";

    const centerAnalyticsHtml = renderCenterAnalyticsHtml(human);
    const logsHtml = state.logs.map((l) => `<div class="qs-log-item">${escapeHtml(l)}</div>`).join("");
    const statusLabel = state.warpPending && isHumanTurn
      ? "🌀 보드 위 원하는 기업 칸을 클릭하세요!"
      : !isHumanTurn && isGroup && state.remoteActionHint
        ? escapeHtml(state.remoteActionHint)
        : `🛸 ${activeP ? escapeHtml(activeP.name) : ""}의 턴`;

    root.innerHTML = `
      <div class="qs-shell" data-i18n-skip="true">
        <header class="qs-topbar">
          ${renderTwoLineTitleHtml("")}
          <div class="qs-topbar-actions">
            ${isGroup && state.group.code ? `<span class="qs-pill-badge">🟢 방 ${escapeHtml(state.group.code)} (${state.players.length}인 모둠)</span>` : ""}
            <span class="qs-pill-badge">🪐 라운드 ${Math.min(state.currentTurn, state.maxTurns)} / ${state.maxTurns}</span>
            <span class="qs-pill-badge">🎯 차례: ${activeP ? escapeHtml(activeP.name) : "-"}</span>
            <button type="button" class="qs-btn-sm" id="qsToggleBgmBtn">
              ${QuantStarsAudio.bgmEnabled ? `🎵 BGM (${QuantStarsAudio.getTrackLabel()})` : "🔇 우주 BGM OFF"}
            </button>
            <button type="button" class="qs-btn-sm" id="qsToggleSfxBtn">
              ${QuantStarsAudio.sfxEnabled ? "🔊 효과음 ON" : "🔇 효과음 OFF"}
            </button>
            <button type="button" class="qs-btn-sm" id="qsBackLobbyBtn">${isGroup ? "🚪 모둠 나가기" : "모드 선택"}</button>
            ${(!isGroup || state.group.isHost) ? `<button type="button" class="qs-btn-sm primary" id="qsRestartBtn">새 게임</button>` : ""}
          </div>
        </header>

        <div class="qs-game-layout">
          <div class="qs-board-wrap">
            <div class="qs-board-grid">
              ${tilesHtml}

              <div class="qs-center-plaza">
                <div class="qs-plaza-status">
                  <span>${statusLabel}</span>
                  <span style="color:#fde047;">내 분산 ${human ? getDiversifiedCount(human) : 0}/6${human && getDiversifiedCount(human) === 2 ? ` <em class="qs-div-warn">🛡️ 분산 방패 1섹터 남음!</em>` : ""}${human && human.safetyBelt > 0 ? ` <em class="qs-belt-pill">🛡️벨트×${human.safetyBelt}</em>` : ""}</span>
                </div>

                ${forecastBanner}

                <div class="qs-dice-stage">
                  <div class="qs-dice-pair">
                    <div class="qs-dice-slot" id="qsDiceSlot1">
                      <div class="qs-dice-bounce" id="qsDiceBounce1">
                        ${renderDiceCubeHtml("starsDice1", state.dice1, state.diceSpinCount, true)}
                      </div>
                      <div class="qs-dice-shadow"></div>
                    </div>
                    <div class="qs-dice-slot" id="qsDiceSlot2">
                      <div class="qs-dice-bounce" id="qsDiceBounce2">
                        ${renderDiceCubeHtml("starsDice2", state.dice2, state.diceSpinCount, false)}
                      </div>
                      <div class="qs-dice-shadow"></div>
                    </div>
                  </div>
                  <div class="qs-dice-result-line" id="qsDiceResultText">${escapeHtml(state.diceText)}</div>
                  <div class="qs-gauge-wrap" title="타이밍에 맞춰 주사위를 굴려 목표 칸을 노려보세요">
                    <div class="qs-gauge-labels">
                      <span>단기 스윙(2~5)</span><span>균형 추세(6~8)</span><span>모멘텀 점프(9~12)</span>
                    </div>
                    <div class="qs-gauge-track">
                      <div class="qs-gauge-cursor" id="qsGaugeCursor"></div>
                    </div>
                  </div>
                  <button type="button" class="qs-roll-btn" id="qsRollDiceBtn" ${canRoll ? "" : "disabled"}>
                    ${isHumanTurn ? "🎲 3D 주사위 굴리기" : `⏳ ${activeP ? escapeHtml(activeP.shortName) : "상대"} 차례`}
                  </button>
                </div>

                ${centerAnalyticsHtml}

                <div class="qs-log-box" id="qsLogBox">${logsHtml}</div>
              </div>

              <div class="qs-token-layer">${tokensHtml}</div>
            </div>
          </div>

          <aside class="qs-side-panel">
            <section class="qs-panel-card">
              <h3 class="qs-panel-title"><span>👨‍🚀 우주 탐험대 자산 순위</span><small style="color:#94a3b8;font-weight:600;">부동산 없음 · 100% 주식</small></h3>
              <div class="qs-player-list">${playersHtml}</div>
            </section>

            <section class="qs-panel-card">
              <h3 class="qs-panel-title"><span>📈 우주 증권거래소 (2,500C 액면분할 / 200C 경고)</span></h3>
              <div class="qs-stock-list">${stocksHtml}</div>
            </section>
          </aside>
        </div>

        ${state.shieldBannerText ? `<div class="qs-shield-celebrate-overlay">${state.shieldBannerText}</div>` : ""}
        ${renderModalHtml()}
      </div>
    `;

    bindGameEvents(root);
    requestAnimationFrame(syncTokenPositionsDOM);
  }

  function renderCenterAnalyticsHtml(human) {
    const hist = state.priceHistory && state.priceHistory.length > 0
      ? state.priceHistory
      : [{ round: 1, prices: { ...state.prices } }];
    const w = 240;
    const h = 72;
    const padX = 18;
    const padY = 10;
    const compArr = Object.values(COMPANIES);
    const allVals = [];
    hist.forEach((snap) => {
      compArr.forEach((c) => allVals.push(snap.prices[c.id] || INITIAL_STOCK_PRICE));
    });
    const minP = Math.min(...allVals, 700) - 80;
    const maxP = Math.max(...allVals, 1300) + 80;
    const spanP = Math.max(100, maxP - minP);

    const linesSvg = compArr
      .map((c) => {
        if (hist.length === 1) {
          const v = hist[0].prices[c.id] || INITIAL_STOCK_PRICE;
          const y = h - padY - ((v - minP) / spanP) * (h - padY * 2);
          return `<line x1="${padX}" y1="${y.toFixed(1)}" x2="${w - padX}" y2="${y.toFixed(1)}" stroke="${c.chartColor}" stroke-width="2" opacity="0.88"/>`;
        }
        const pts = hist
          .map((snap, i) => {
            const x = padX + (i / (hist.length - 1)) * (w - padX * 2);
            const v = snap.prices[c.id] || INITIAL_STOCK_PRICE;
            const y = h - padY - ((v - minP) / spanP) * (h - padY * 2);
            return `${x.toFixed(1)},${y.toFixed(1)}`;
          })
          .join(" ");
        return `<polyline fill="none" stroke="${c.chartColor}" stroke-width="1.9" stroke-linejoin="round" points="${pts}"/>`;
      })
      .join("");

    const legendHtml = compArr
      .map((c) => `<span class="qs-legend-dot"><i style="background:${c.chartColor};"></i>${c.emoji}${c.name.slice(0, 2)}</span>`)
      .join("");

    // 내 퀀트 포트폴리오 비중 바 (현금 vs 종목별 %)
    const totalW = human ? Math.max(1, getTotalWealth(human)) : INITIAL_COINS;
    const segments = [];
    if (human) {
      const cashPct = Math.round((human.cash / totalW) * 1000) / 10;
      if (cashPct > 0) {
        segments.push({ label: "현금", pct: cashPct, color: "#64748b" });
      }
      compArr.forEach((c) => {
        const val = (human.holdings[c.id] || 0) * (state.prices[c.id] || 0);
        if (val > 0) {
          segments.push({ label: `${c.emoji}${c.name.slice(0, 2)}`, pct: Math.round((val / totalW) * 1000) / 10, color: c.chartColor });
        }
      });
    }
    const barHtml = segments
      .map((s) => `<div class="qs-alloc-seg" style="width:${s.pct}%;background:${s.color};" title="${s.label} ${s.pct}%"></div>`)
      .join("");
    const chipsHtml = segments
      .map((s) => `<span class="qs-alloc-chip"><i style="width:7px;height:7px;border-radius:50%;background:${s.color};display:inline-block;"></i>${s.label} <strong>${s.pct.toFixed(0)}%</strong></span>`)
      .join("");

    return `
      <div class="qs-plaza-analytics">
        <div class="qs-mini-chart-card">
          <div class="qs-analytics-head">
            <span>📈 6대 기업 실시간 주가 추이</span>
            <span>R1~R${state.currentTurn}</span>
          </div>
          <svg viewBox="0 0 ${w} ${h}" width="100%" height="66" aria-label="6대 기업 주가 꺾은선그래프">
            <line x1="${padX}" y1="${h - padY}" x2="${w - padX}" y2="${h - padY}" stroke="rgba(148,163,184,0.25)" stroke-width="1"/>
            ${linesSvg}
          </svg>
          <div class="qs-chart-legend">${legendHtml}</div>
        </div>
        <div class="qs-alloc-card">
          <div class="qs-analytics-head">
            <span>🥧 내 포트폴리오 비중</span>
            <span>${human ? formatCoins(totalW) : 0}C</span>
          </div>
          <div class="qs-alloc-bar">${barHtml}</div>
          <div class="qs-alloc-chips">${chipsHtml}</div>
        </div>
      </div>
    `;
  }

  function renderModalHtml() {
    const m = state.modal;
    if (!m) return "";
    if (m.type !== "finished" && state.playMode === "group" && !isActiveLocalClient()) {
      return "";
    }

    const human = getLocalHumanPlayer() || state.players[0];

    // ── 스마트 주식 주문창 ──
    if (m.type === "company") {
      const comp = COMPANIES[m.companyId];
      const basePrice = state.prices[comp.id];
      const prev = state.prevPrices[comp.id] || INITIAL_STOCK_PRICE;
      const diffPct = prev > 0 ? ((basePrice - prev) / prev) * 100 : 0;
      const diffCls = diffPct > 0 ? "up" : diffPct < 0 ? "down" : "flat";
      const diffStr = diffPct > 0 ? `+${diffPct.toFixed(1)}%` : `${diffPct.toFixed(1)}%`;

      const isDiscount = human.perkType === "growth_discount" && comp.sector.includes("성장");
      const buyPrice = isDiscount ? Math.round((basePrice * 0.95) / 10) * 10 : basePrice;
      const owned = human.holdings[comp.id] || 0;
      const maxBuyQty = Math.floor(human.cash / buyPrice);
      const valStars = getValueStars(comp.id);
      const profitStars = comp.baseProfitStars;
      const isWarn = state.restructuredFlags[comp.id];

      return `
        <div class="qs-modal-backdrop">
          <div class="qs-modal-card">
            <h3 class="qs-modal-title">${comp.emoji} ${comp.name} · 스마트 주식 주문창</h3>
            <div class="qs-order-box">
              <div class="qs-order-top">
                <div>
                  <span style="font-size:0.78rem;color:#93c5fd;font-weight:700;">${comp.styleTag} (${comp.sector})</span>
                  ${isWarn ? ' <span class="qs-warn-badge">🚨 구조조정 경고</span>' : ""}
                  <div style="font-size:1.25rem;font-weight:900;color:#fde047;font-family:'JetBrains Mono',monospace;">
                    ${formatCoins(basePrice)} 코인
                  </div>
                </div>
                <span class="qs-price-chg ${diffCls}">이전 라운드 대비 ${diffStr}</span>
              </div>
              <div class="qs-star-row">
                <span>저평가도 (낮은 주가일수록 유리)</span>
                <span class="qs-stars">${renderStarText(valStars)} (${valStars}/5)</span>
              </div>
              <div class="qs-star-row">
                <span>수익성 (기업 이익·배당 체력)</span>
                <span class="qs-stars">${renderStarText(profitStars)} (${profitStars}/5)</span>
              </div>
              <div class="qs-star-row">
                <span>출발지 배당금 / 내 보유량</span>
                <strong>${comp.dividend}C/주 · ${owned}주 보유 (현금 ${formatCoins(human.cash)}C)</strong>
              </div>
              ${isDiscount ? `<div style="font-size:0.76rem;color:#38bdf8;font-weight:700;">🚀 아스트로 성장주 특기 적용: 1주당 ${formatCoins(buyPrice)}C (5% 할인)</div>` : ""}
            </div>
            <div class="qs-modal-actions" style="justify-content:flex-start;">
              <button type="button" class="qs-btn-sm primary" data-qs-buy="1" ${maxBuyQty >= 1 ? "" : "disabled"}>1주 매수 (-${formatCoins(buyPrice)}C)</button>
              <button type="button" class="qs-btn-sm primary" data-qs-buy="${maxBuyQty}" ${maxBuyQty >= 1 ? "" : "disabled"}>최대 매수 (${maxBuyQty}주)</button>
              <button type="button" class="qs-btn-sm" data-qs-sell="${owned}" ${owned >= 1 ? "" : "disabled"}>보유분 매도 (${owned}주)</button>
              <button type="button" class="qs-btn-sm" id="qsModalCloseBtn">패스</button>
            </div>
          </div>
        </div>
      `;
    }

    if (m.type === "coin_challenge") {
      const prizes = [300, 600, 1200];
      const nextPrize = prizes[m.step] || 1200;
      const isDone = m.status === "failed" || m.status === "won" || m.step >= 3;
      return `
        <div class="qs-modal-backdrop">
          <div class="qs-modal-card">
            <span class="qs-quiz-tag">🪙 확률 챌린지 · 우주 동전 던지기 (단계 ${Math.min(m.step + 1, 3)}/3)</span>
            <h3 class="qs-modal-title">앞면(성공 50%) vs 뒷면(실패 50%) 도전!</h3>
            <div class="qs-order-box" style="text-align:center;">
              <div class="qs-coin-3d-wrap">
                <div class="qs-coin-3d ${m.lastFlip === "win" ? "flip-win" : m.lastFlip === "fail" ? "flip-fail" : ""}">
                  <div class="qs-coin-face front">🚀<span>로켓 (성공)</span></div>
                  <div class="qs-coin-face back">☄️<span>운석 (실패)</span></div>
                </div>
              </div>
              <div style="font-size:1rem;font-weight:800;color:#fde047;">현재 누적 상금: ${formatCoins(m.prize)} 코인</div>
              <div style="font-size:0.78rem;color:#cbd5e1;margin-top:4px;">
                ${m.status === "failed"
                  ? "아쉽지만 뒷면이 나와 이번 미니게임 상금이 0코인이 되었습니다!"
                  : m.step >= 3
                    ? "🎉 3단계 연속 대성공! 1,200코인을 모두 획득했습니다!"
                    : `다음 단계 성공 시 총 <strong>+${formatCoins(nextPrize)}코인</strong>! (실패 시 0원)`}
              </div>
            </div>
            <div class="qs-modal-actions" style="justify-content:center;">
              ${!isDone
                ? `<button type="button" class="qs-btn-sm primary" id="qsCoinFlipBtn">🪙 동전 던지기 (50%)</button>
                   ${m.prize > 0 ? `<button type="button" class="qs-btn-sm" id="qsCoinStopBtn">✋ 멈추고 ${formatCoins(m.prize)}C 받기</button>` : `<button type="button" class="qs-btn-sm" id="qsModalCloseBtn">도전 포기</button>`}`
                : `<button type="button" class="qs-btn-sm primary" id="qsCoinDoneBtn">확인</button>`}
            </div>
            <p style="margin:8px 0 0;font-size:0.74rem;color:#93c5fd;line-height:1.45;">
              💡 수학 팁: 동전을 3번 연속 맞힐 확률은 1/2 × 1/2 × 1/2 = 1/8 (12.5%)예요! 욕심과 멈춤의 기대값을 계산해 보세요.
            </p>
          </div>
        </div>
      `;
    }

    if (m.type === "festival") {
      const ownedIds = Object.keys(human.holdings).filter((cid) => (human.holdings[cid] || 0) > 0);
      return `
        <div class="qs-modal-backdrop">
          <div class="qs-modal-card">
            <span class="qs-quiz-tag">🎪 퀀트 축제 · 배당·상승률 2배 증폭</span>
            <h3 class="qs-modal-title">🔥 ×2 부스트를 적용할 보유 기업을 고르세요!</h3>
            <p class="qs-modal-desc">선택한 기업은 주가 상승폭과 출발지 배당금이 2배로 적용됩니다.</p>
            <div style="display:flex;flex-direction:column;gap:8px;margin-top:8px;">
              ${ownedIds.map((cid) => {
                const c = COMPANIES[cid];
                return `<button type="button" class="qs-quiz-btn" data-qs-fest-cid="${cid}">${c.emoji} ${c.name} (${human.holdings[cid]}주 보유 · 현재가 ${formatCoins(state.prices[cid])}C)</button>`;
              }).join("")}
            </div>
          </div>
        </div>
      `;
    }

    if (m.type === "swap") {
      const ownedIds = Object.keys(human.holdings).filter((cid) => (human.holdings[cid] || 0) > 0);
      const otherIds = Object.keys(COMPANIES).filter((cid) => !ownedIds.includes(cid) || ownedIds.length > 1);
      const sellCid = m.sellCid || ownedIds[0];
      return `
        <div class="qs-modal-backdrop">
          <div class="qs-modal-card">
            <span class="qs-quiz-tag">🔄 전략 찬스 카드 · 포트폴리오 스왑</span>
            <h3 class="qs-modal-title">내 주식 1주를 다른 기업 1주로 즉시 교체하세요!</h3>
            <p class="qs-modal-desc">현재 시세 차액만 정산해 원하는 기업으로 리밸런싱할 수 있습니다.</p>
            <div style="font-size:0.78rem;color:#93c5fd;margin-bottom:6px;">
              내어줄 주식: <strong>${COMPANIES[sellCid].emoji} ${COMPANIES[sellCid].name}</strong> (${formatCoins(state.prices[sellCid])}C)
            </div>
            <div style="display:flex;flex-direction:column;gap:6px;">
              ${otherIds.filter((cid) => cid !== sellCid).map((cid) => {
                const c = COMPANIES[cid];
                const diff = state.prices[cid] - state.prices[sellCid];
                const diffLabel = diff > 0 ? `-${formatCoins(diff)}C 추가` : diff < 0 ? `+${formatCoins(-diff)}C 환급` : "차액 0C";
                return `<button type="button" class="qs-quiz-btn" data-qs-swap-sell="${sellCid}" data-qs-swap-buy="${cid}">${c.emoji} ${c.name} (${formatCoins(state.prices[cid])}C · ${diffLabel})</button>`;
              }).join("")}
            </div>
            <div class="qs-modal-actions" style="margin-top:10px;">
              <button type="button" class="qs-btn-sm" id="qsModalCloseBtn">교체 안 함 (패스)</button>
            </div>
          </div>
        </div>
      `;
    }

    if (m.type === "info") {
      return `
        <div class="qs-modal-backdrop">
          <div class="qs-modal-card">
            <h3 class="qs-modal-title">${m.title}</h3>
            <p class="qs-modal-desc">${m.desc}</p>
            <div class="qs-modal-actions">
              <button type="button" class="qs-btn-sm primary" id="qsModalCloseBtn">확인</button>
            </div>
          </div>
        </div>
      `;
    }

    if (m.type === "quiz") {
      const qObj = m.quiz;
      const optsHtml = qObj.opts
        .map((opt, i) => `<button type="button" class="qs-quiz-btn" data-qs-quiz-opt="${i}">${i + 1}. ${opt}</button>`)
        .join("");
      return `
        <div class="qs-modal-backdrop">
          <div class="qs-modal-card">
            <span class="qs-quiz-tag">${qObj.tag || "📊 2022 개정 퀀트 미션"}</span>
            <h3 class="qs-modal-title">${m.isSurprise ? "⚡ 돌발 퀀트 장학금 미션 (+600C)!" : "📊 퀀트 팩터 연구소 퀴즈 미션!"}</h3>
            ${qObj.chartHtml || ""}
            <p class="qs-modal-desc">${qObj.q}</p>
            <div>${optsHtml}</div>
          </div>
        </div>
      `;
    }

    // ── 12라운드 종료 시 퀀트 어워드 시상식 모달 ──
    if (m.type === "finished") {
      const ranked = [...state.players].sort((a, b) => getTotalWealth(b) - getTotalWealth(a));
      const p1 = ranked[0];
      const p2 = ranked[1] || ranked[0];
      const p3 = ranked[2] || ranked[0];
      const humanTotal = getTotalWealth(human);
      const humanRetPct = (((humanTotal - INITIAL_COINS) / INITIAL_COINS) * 100).toFixed(1);
      const humanDivCnt = getDiversifiedCount(human);
      const quizAccPct = human.quizAttemptedCount > 0
        ? Math.round((human.quizCorrectCount / human.quizAttemptedCount) * 100)
        : 100;

      // 4대 특별상 산출
      const topReturnWinner = ranked[0];
      const bestDiversifyWinner = [...state.players].sort(
        (a, b) => (b.diversifyTurns + getDiversifiedCount(b) * 2) - (a.diversifyTurns + getDiversifiedCount(a) * 2)
      )[0];
      const bestDivCollectWinner = [...state.players].sort((a, b) => b.totalDividends - a.totalDividends)[0];
      const quizMasterWinner = [...state.players].sort((a, b) => b.quizCorrectCount - a.quizCorrectCount || getTotalWealth(b) - getTotalWealth(a))[0];

      const listHtml = ranked
        .map((p, idx) => {
          const total = getTotalWealth(p);
          const retPct = (((total - INITIAL_COINS) / INITIAL_COINS) * 100).toFixed(1);
          const medal = idx === 0 ? "🥇" : idx === 1 ? "🥈" : idx === 2 ? "🥉" : "🚀";
          return `
            <div class="qs-podium-item ${idx === 0 ? "rank-1" : ""}">
              <div style="display:flex;align-items:center;gap:8px;">
                <span style="font-size:1.15rem;">${medal}</span>
                <div>
                  <div style="font-weight:800;font-size:0.84rem;">${escapeHtml(p.name)}</div>
                  <div style="font-size:0.71rem;color:#94a3b8;">현금 ${formatCoins(p.cash)}C · 주식 ${formatCoins(getStockValue(p))}C · 누적배당 ${formatCoins(p.totalDividends)}C</div>
                </div>
              </div>
              <div style="text-align:right;">
                <div style="color:#fde047;font-weight:900;font-family:'JetBrains Mono',monospace;">${formatCoins(total)}C</div>
                <div style="font-size:0.7rem;color:${Number(retPct) >= 0 ? '#86efac' : '#fca5a5'};">수익률 ${Number(retPct) >= 0 ? '+' : ''}${retPct}%</div>
              </div>
            </div>
          `;
        })
        .join("");

      const defaultMemo = state.reflectionMemo || `나는 ${humanDivCnt}개 기업에 분산투자하며 배당과 뉴스 확률(80%)을 함께 살펴보았다.`;
      const isGroup = state.playMode === "group";

      return `
        <div class="qs-modal-backdrop">
          <div class="qs-modal-card" style="max-width:620px;max-height:92vh;overflow-y:auto;">
            <h3 class="qs-modal-title">🏆 퀀트 스타즈 12라운드 어워드 시상식!</h3>
            <p class="qs-modal-desc" style="margin-bottom:8px;">5등신 우주 투자자들이 12라운드 대장정을 마쳤습니다!</p>

            <!-- 5등신 캐릭터 시상대 (2위 - 1위 - 3위) -->
            <div class="qs-ceremony-stage">
              <div class="qs-podium-col">
                ${getCharacterSvg(p2.charId, 46)}
                <div style="font-size:0.76rem;font-weight:800;">${escapeHtml(p2.shortName)}</div>
                <div class="qs-podium-step p2">🥈 2위<br>${formatCoins(getTotalWealth(p2))}C</div>
              </div>
              <div class="qs-podium-col">
                <div style="font-size:1.1rem;">👑</div>
                ${getCharacterSvg(p1.charId, 54)}
                <div style="font-size:0.82rem;font-weight:900;color:#fde047;">${escapeHtml(p1.shortName)}</div>
                <div class="qs-podium-step p1">🥇 1위<br>${formatCoins(getTotalWealth(p1))}C</div>
              </div>
              <div class="qs-podium-col">
                ${getCharacterSvg(p3.charId, 44)}
                <div style="font-size:0.76rem;font-weight:800;">${escapeHtml(p3.shortName)}</div>
                <div class="qs-podium-step p3">🥉 3위<br>${formatCoins(getTotalWealth(p3))}C</div>
              </div>
            </div>

            <div class="qs-podium-list">${listHtml}</div>

            <!-- 4대 특별상 -->
            <div class="qs-awards-grid">
              <div class="qs-award-card">
                <div class="qs-award-title">🏆 최고 수익왕</div>
                <div class="qs-award-winner">${escapeHtml(topReturnWinner.name)} (${formatCoins(getTotalWealth(topReturnWinner))}C)</div>
              </div>
              <div class="qs-award-card">
                <div class="qs-award-title">🛡️ 최고의 분산투자 퀀트상</div>
                <div class="qs-award-winner">${escapeHtml(bestDiversifyWinner.name)} (${getDiversifiedCount(bestDiversifyWinner)}종목 보유)</div>
              </div>
              <div class="qs-award-card">
                <div class="qs-award-title">🍯 꾸준한 배당 수집가상</div>
                <div class="qs-award-winner">${escapeHtml(bestDivCollectWinner.name)} (배당 ${formatCoins(bestDivCollectWinner.totalDividends)}C)</div>
              </div>
              <div class="qs-award-card">
                <div class="qs-award-title">🧮 수학·경제 퀴즈 마스터상</div>
                <div class="qs-award-winner">${escapeHtml(quizMasterWinner.name)} (${quizMasterWinner.quizCorrectCount}문제 정답)</div>
              </div>
            </div>

            <!-- 나만의 퀀트 탐구 활동 요약 카드 -->
            <section class="qs-inquiry-card" id="qsInquirySummaryCard">
              <div class="qs-inquiry-title">
                <span>📝 나만의 퀀트 탐구 활동 요약 카드</span>
                <small style="color:#94a3b8;font-weight:600;">2022 개정 교육과정 연계</small>
              </div>
              <div class="qs-inquiry-grid">
                <div class="qs-inquiry-stat">
                  <span>최종 수익률</span>
                  <strong>${Number(humanRetPct) >= 0 ? '+' : ''}${humanRetPct}% (${formatCoins(humanTotal)}C)</strong>
                </div>
                <div class="qs-inquiry-stat">
                  <span>분산투자 종목 수</span>
                  <strong>${humanDivCnt} / 6종목</strong>
                </div>
                <div class="qs-inquiry-stat">
                  <span>수학·사회 미션 정답률</span>
                  <strong>${human.quizCorrectCount}/${human.quizAttemptedCount} (${quizAccPct}%)</strong>
                </div>
                <div class="qs-inquiry-stat">
                  <span>3섹터 분산 방패 달성 여부</span>
                  <strong>${(human.shieldAchieved || human.shieldActive || humanDivCnt >= 3) ? "🛡️ 달성 완료!" : "미달성 (2섹터 이하)"}</strong>
                </div>
                <div class="qs-inquiry-stat">
                  <span>최소 현금 유동성 유지율</span>
                  <strong>최저 ${Math.round((typeof human.minCashRatio === "number" ? human.minCashRatio : 1) * 100)}% 유지</strong>
                </div>
                <div class="qs-inquiry-stat">
                  <span>확률 챌린지(동전 던지기) 기록</span>
                  <strong>${human.coinStats && human.coinStats.attempts > 0 ? `${human.coinStats.attempts}회 도전 (${human.coinStats.stops}회 멈춤 · +${formatCoins(human.coinStats.totalWon)}C)` : "미도전"}</strong>
                </div>
              </div>
              <label for="qsReflectionInput" style="display:block;font-size:0.75rem;font-weight:700;color:#bae6fd;margin-bottom:4px;">✍️ 한 줄 투자 성찰 메모 (수정 가능):</label>
              <textarea id="qsReflectionInput" class="qs-inquiry-memo">${escapeHtml(defaultMemo)}</textarea>
              <div class="qs-inquiry-actions">
                <button type="button" class="qs-btn-sm" id="qsCopyInquiryBtn">📋 탐구 요약 복사</button>
                <button type="button" class="qs-btn-sm" id="qsPrintInquiryBtn">🖨️ 탐구 카드 인쇄/저장</button>
                <span id="qsCopyStatusMsg" style="font-size:0.74rem;color:#86efac;font-weight:700;"></span>
              </div>
            </section>

            <div class="qs-modal-actions">
              <button type="button" class="qs-btn-sm" id="qsFinishLobbyBtn">${isGroup ? "모둠 나가기" : "모드 선택으로"}</button>
              ${(!isGroup || state.group.isHost) ? `<button type="button" class="qs-btn-sm primary" id="qsFinishRestartBtn">다시 플레이</button>` : ""}
            </div>
          </div>
        </div>
      `;
    }

    return "";
  }

  function bindGameEvents(root) {
    const rollBtn = root.querySelector("#qsRollDiceBtn");
    if (rollBtn) {
      rollBtn.addEventListener("click", () => {
        const cur = root.querySelector("#qsGaugeCursor");
        if (cur && cur.parentElement) {
          const r = cur.getBoundingClientRect();
          const pr = cur.parentElement.getBoundingClientRect();
          const ratio = pr.width > 0 ? (r.left - pr.left) / pr.width : 0.5;
          state.lastGaugeZone = ratio < 0.34 ? "low" : ratio < 0.67 ? "mid" : "high";
        }
        handleHumanRoll();
      });
    }

    const bgmBtn = root.querySelector("#qsToggleBgmBtn");
    if (bgmBtn) {
      bgmBtn.addEventListener("click", () => {
        QuantStarsAudio.setBgmEnabled(!QuantStarsAudio.bgmEnabled);
        renderGame();
      });
    }

    const sfxBtn = root.querySelector("#qsToggleSfxBtn");
    if (sfxBtn) {
      sfxBtn.addEventListener("click", () => {
        QuantStarsAudio.setSfxEnabled(!QuantStarsAudio.sfxEnabled);
        renderGame();
      });
    }

    const backBtn = root.querySelector("#qsBackLobbyBtn");
    if (backBtn) {
      backBtn.addEventListener("click", () => {
        if (state.playMode === "group") {
          leaveQsGroupChannel();
          state.playMode = "solo";
        }
        state.screen = "lobby";
        state.modal = null;
        state.isBusy = false;
        renderLobby();
      });
    }

    const restartBtn = root.querySelector("#qsRestartBtn");
    if (restartBtn) {
      restartBtn.addEventListener("click", () => {
        if (state.playMode === "group") {
          if (state.group.isHost) startGroupGame();
        } else {
          startNewGame();
        }
      });
    }

    root.querySelectorAll("[data-quick-buy]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (!isActiveLocalClient()) return;
        const human = getLocalHumanPlayer();
        const cid = btn.getAttribute("data-quick-buy");
        if (human && executeBuy(human, cid, 1)) {
          if (state.playMode === "group") broadcastQsState();
          renderGame();
        }
      });
    });
    root.querySelectorAll("[data-quick-sell]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (!isActiveLocalClient()) return;
        const human = getLocalHumanPlayer();
        const cid = btn.getAttribute("data-quick-sell");
        if (human && executeSell(human, cid, 1)) {
          if (state.playMode === "group") broadcastQsState();
          renderGame();
        }
      });
    });

    if (state.warpPending && isActiveLocalClient()) {
      root.querySelectorAll(".qs-tile.warp-selectable").forEach((tileEl) => {
        tileEl.addEventListener("click", () => {
          handleWarpSelection(Number(tileEl.getAttribute("data-tile-idx")));
        });
      });
    }

    const coinFlipBtn = root.querySelector("#qsCoinFlipBtn");
    if (coinFlipBtn) {
      coinFlipBtn.addEventListener("click", () => {
        if (!state.modal || state.modal.type !== "coin_challenge") return;
        QuantStarsAudio.playCoinFlip();
        const prizes = [300, 600, 1200];
        const win = Math.random() < 0.5;
        if (win) {
          state.modal.prize = prizes[state.modal.step] || 1200;
          state.modal.step += 1;
          state.modal.lastFlip = "win";
          QuantStarsAudio.playSfx("quizCorrect");
          if (state.modal.step >= 3) {
            state.modal.status = "won";
          }
        } else {
          state.modal.prize = 0;
          state.modal.status = "failed";
          state.modal.lastFlip = "fail";
          QuantStarsAudio.playSfx("circuitBreaker");
        }
        renderGame();
      });
    }

    const coinStopBtn = root.querySelector("#qsCoinStopBtn");
    if (coinStopBtn) {
      coinStopBtn.addEventListener("click", () => {
        const p = getLocalHumanPlayer() || state.players[state.activePlayerIdx];
        const amt = (state.modal && state.modal.prize) || 0;
        if (p) {
          p.coinStats = p.coinStats || { attempts: 0, stops: 0, fails: 0, totalWon: 0 };
          p.coinStats.attempts += 1;
          p.coinStats.stops += 1;
          p.coinStats.totalWon += amt;
        }
        if (p && amt > 0) {
          p.cash += amt;
          QuantStarsAudio.playSfx("buyStock");
          addLog(`🪙 ${p.name}: 확률 챌린지 멈춤 선택! +${formatCoins(amt)}C 안전 획득!`);
        }
        state.modal = null;
        finishOrExtraRollTurn();
      });
    }

    const coinDoneBtn = root.querySelector("#qsCoinDoneBtn");
    if (coinDoneBtn) {
      coinDoneBtn.addEventListener("click", () => {
        const p = getLocalHumanPlayer() || state.players[state.activePlayerIdx];
        const amt = (state.modal && state.modal.prize) || 0;
        if (p) {
          p.coinStats = p.coinStats || { attempts: 0, stops: 0, fails: 0, totalWon: 0 };
          p.coinStats.attempts += 1;
          if (amt > 0) p.coinStats.totalWon += amt;
          else p.coinStats.fails += 1;
        }
        if (p && amt > 0) {
          p.cash += amt;
          addLog(`🪙 ${p.name}: 확률 챌린지 3단계 완주! +${formatCoins(amt)}C 대성공!`);
        } else if (p) {
          addLog(`🪙 ${p.name}: 확률 챌린지 실패 (상금 0C)`);
        }
        state.modal = null;
        finishOrExtraRollTurn();
      });
    }

    root.querySelectorAll("[data-qs-fest-cid]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const cid = btn.getAttribute("data-qs-fest-cid");
        const p = getLocalHumanPlayer() || state.players[state.activePlayerIdx];
        if (cid && COMPANIES[cid]) {
          state.festivalCompanyId = cid;
          QuantStarsAudio.playFestivalBoost();
          addLog(`🎪 ${p ? p.name : ""}: [${COMPANIES[cid].name}]에 퀀트 축제(🔥×2배) 부스트를 꽂았습니다!`);
        }
        state.modal = null;
        finishOrExtraRollTurn();
      });
    });

    root.querySelectorAll("[data-qs-swap-buy]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const sellCid = btn.getAttribute("data-qs-swap-sell");
        const buyCid = btn.getAttribute("data-qs-swap-buy");
        const p = getLocalHumanPlayer() || state.players[state.activePlayerIdx];
        if (p && sellCid && buyCid && (p.holdings[sellCid] || 0) >= 1) {
          const diff = state.prices[buyCid] - state.prices[sellCid];
          if (p.cash >= diff) {
            p.holdings[sellCid] -= 1;
            p.holdings[buyCid] = (p.holdings[buyCid] || 0) + 1;
            p.cash -= diff;
            QuantStarsAudio.playSfx("buyStock");
            syncDiversityShield(p, state.players.indexOf(p));
            addLog(`🔄 ${p.name}: 포트폴리오 스왑! [${COMPANIES[sellCid].name}] 1주 → [${COMPANIES[buyCid].name}] 1주 교체!`);
          }
        }
        state.modal = null;
        finishOrExtraRollTurn();
      });
    });

    const closeBtn = root.querySelector("#qsModalCloseBtn");
    if (closeBtn) {
      closeBtn.addEventListener("click", () => {
        const resumeHumanRoll = state.modal && state.modal.resumeTurnAfterQuiz;
        state.modal = null;
        state.remoteActionHint = "";
        if (resumeHumanRoll) {
          state.isBusy = false;
          if (state.playMode === "group") broadcastQsState();
          renderGame();
        } else {
          finishOrExtraRollTurn();
        }
      });
    }

    root.querySelectorAll("[data-qs-buy]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const human = getLocalHumanPlayer();
        const qty = Number(btn.getAttribute("data-qs-buy")) || 1;
        if (human && state.modal && state.modal.companyId && qty > 0) {
          executeBuy(human, state.modal.companyId, qty);
          state.modal = null;
          state.remoteActionHint = "";
          finishOrExtraRollTurn();
        }
      });
    });

    root.querySelectorAll("[data-qs-sell]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const human = getLocalHumanPlayer();
        const qty = Number(btn.getAttribute("data-qs-sell")) || 1;
        if (human && state.modal && state.modal.companyId && qty > 0) {
          executeSell(human, state.modal.companyId, qty);
          state.modal = null;
          state.remoteActionHint = "";
          finishOrExtraRollTurn();
        }
      });
    });

    root.querySelectorAll("[data-qs-quiz-opt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        handleQuizAnswer(Number(btn.getAttribute("data-qs-quiz-opt")));
      });
    });

    const finLobby = root.querySelector("#qsFinishLobbyBtn");
    if (finLobby) {
      finLobby.addEventListener("click", () => {
        if (state.playMode === "group") {
          leaveQsGroupChannel();
          state.playMode = "solo";
        }
        state.screen = "lobby";
        state.modal = null;
        renderLobby();
      });
    }

    const finRestart = root.querySelector("#qsFinishRestartBtn");
    if (finRestart) {
      finRestart.addEventListener("click", () => {
        if (state.playMode === "group") {
          if (state.group.isHost) startGroupGame();
        } else {
          startNewGame();
        }
      });
    }

    const memoInput = root.querySelector("#qsReflectionInput");
    if (memoInput) {
      memoInput.addEventListener("input", () => {
        state.reflectionMemo = memoInput.value;
      });
    }

    const copyBtn = root.querySelector("#qsCopyInquiryBtn");
    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        const human = getLocalHumanPlayer() || state.players[0];
        const total = getTotalWealth(human);
        const retPct = (((total - INITIAL_COINS) / INITIAL_COINS) * 100).toFixed(1);
        const divCnt = getDiversifiedCount(human);
        const accPct = human.quizAttemptedCount > 0 ? Math.round((human.quizCorrectCount / human.quizAttemptedCount) * 100) : 100;
        const memo = (root.querySelector("#qsReflectionInput")?.value || "").trim();
        const text = [
          "[퀀트 스타즈: 우주 주식 투자 대모험 · 퀀트 탐구 활동 요약]",
          `- 탐험가: ${human.name}`,
          `- 최종 총자산 / 수익률: ${formatCoins(total)} 코인 (${Number(retPct) >= 0 ? "+" : ""}${retPct}%)`,
          `- 분산투자 종목 수: ${divCnt} / 6종목`,
          `- 수학·사회 미션 정답률: ${human.quizCorrectCount}/${human.quizAttemptedCount} (${accPct}%)`,
          `- 누적 수령 배당금: ${formatCoins(human.totalDividends)} 코인`,
          `- 한 줄 투자 성찰 메모: ${memo}`,
        ].join("\n");

        const statusEl = root.querySelector("#qsCopyStatusMsg");
        copyTextSafe(text).then((ok) => {
          if (statusEl) statusEl.textContent = ok ? "✅ 클립보드에 복사되었습니다!" : "✅ 요약 텍스트가 준비되었습니다!";
        });
      });
    }

    const printBtn = root.querySelector("#qsPrintInquiryBtn");
    if (printBtn) {
      printBtn.addEventListener("click", () => {
        const human = getLocalHumanPlayer() || state.players[0];
        const total = getTotalWealth(human);
        const retPct = (((total - INITIAL_COINS) / INITIAL_COINS) * 100).toFixed(1);
        const divCnt = getDiversifiedCount(human);
        const accPct = human.quizAttemptedCount > 0 ? Math.round((human.quizCorrectCount / human.quizAttemptedCount) * 100) : 100;
        const memo = (root.querySelector("#qsReflectionInput")?.value || "").trim();
        const win = window.open("", "_blank", "width=720,height=640");
        if (!win) {
          window.print();
          return;
        }
        win.document.write(`
          <!DOCTYPE html><html lang="ko"><head><meta charset="UTF-8"><title>퀀트 스타즈 탐구 활동 요약</title>
          <style>
            body{font-family:sans-serif;padding:28px;color:#0f172a;line-height:1.6;}
            .box{border:2px solid #2563eb;border-radius:14px;padding:20px;max-width:600px;margin:0 auto;}
            h1{margin:0 0 6px;font-size:20px;color:#1e3a8a;}
            .grid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:14px 0;}
            .stat{background:#f1f5f9;padding:10px;border-radius:8px;}
            .stat span{display:block;font-size:12px;color:#475569;}
            .stat strong{font-size:16px;color:#0f172a;}
            .memo{background:#eff6ff;padding:12px;border-radius:8px;border:1px solid #bfdbfe;}
          </style></head><body>
          <div class="box">
            <h1>🚀 퀀트 스타즈: 우주 주식 투자 대모험 · 탐구 활동 요약</h1>
            <p>2022 개정 교육과정 연계 초등 4~6학년 퀀트 탐구 활동 기록 (${escapeHtml(human.name)})</p>
            <div class="grid">
              <div class="stat"><span>최종 수익률</span><strong>${Number(retPct) >= 0 ? "+" : ""}${retPct}% (${formatCoins(total)}C)</strong></div>
              <div class="stat"><span>분산투자 종목</span><strong>${divCnt} / 6종목</strong></div>
              <div class="stat"><span>수학·사회 정답률</span><strong>${human.quizCorrectCount}/${human.quizAttemptedCount} (${accPct}%)</strong></div>
            </div>
            <div class="memo"><strong>✍️ 한 줄 투자 성찰 메모</strong><p>${escapeHtml(memo)}</p></div>
          </div>
          <script>setTimeout(function(){window.print();}, 200);<\/script></body></html>
        `);
        win.document.close();
      });
    }
  }

  // ── 매수 / 매도 로직 ────────────────────────────────────────────────────
  function syncDiversityShield(player, pIdx) {
    if (!player) return;
    const cnt = getDiversifiedCount(player);
    if (!player.shieldActive && cnt >= 3) {
      player.shieldActive = true;
      player.shieldAchieved = true;
      QuantStarsAudio.playShieldComplete();
      if (typeof pIdx === "number" && pIdx >= 0) triggerCelebration(pIdx);
      state.shieldBannerText = `✨ ${player.shortName}님 퀀트 분산 방패 완성! 출발지 통과 보너스 +500코인 활성화 ✨`;
      addLog(`🛡️ ${player.name}: 3개 섹터 분산투자 달성! [퀀트 분산 방패] 활성화!`);
      setTimeout(() => {
        if (state.shieldBannerText) {
          state.shieldBannerText = "";
          renderGame();
        }
      }, 2800);
    } else if (player.shieldActive && cnt < 3) {
      player.shieldActive = false;
      addLog(`⚠️ ${player.name}: 보유 업종이 3개 미만으로 줄어 [퀀트 분산 방패]가 해제되었습니다.`);
    }
  }

  function executeBuy(player, companyId, qty) {
    const comp = COMPANIES[companyId];
    if (!comp || qty <= 0) return false;
    const basePrice = state.prices[companyId];
    const isDiscount = player.perkType === "growth_discount" && comp.sector.includes("성장");
    const unitPrice = isDiscount ? Math.round((basePrice * 0.95) / 10) * 10 : basePrice;
    const cost = unitPrice * qty;
    if (player.cash < cost) return false;

    player.cash -= cost;
    player.holdings[companyId] = (player.holdings[companyId] || 0) + qty;
    adjustPrice(companyId, 0.03 * qty);
    QuantStarsAudio.playSfx("buyStock");
    addLog(`📈 ${player.name} ${comp.emoji} ${comp.name} ${qty}주 매수 (현재가 ${formatCoins(state.prices[companyId])}C)`);
    return true;
  }

  function executeSell(player, companyId, qty) {
    const comp = COMPANIES[companyId];
    if (!comp || qty <= 0) return false;
    const owned = player.holdings[companyId] || 0;
    if (owned < qty) return false;

    const unitPrice = state.prices[companyId];
    player.holdings[companyId] = owned - qty;
    player.cash += unitPrice * qty;
    adjustPrice(companyId, -0.025 * qty);
    QuantStarsAudio.playSfx("sellProfit");
    addLog(`📉 ${player.name} ${comp.emoji} ${comp.name} ${qty}주 매도 (+${formatCoins(unitPrice * qty)}C)`);
    return true;
  }

  // ── 3D 주사위 2개 굴리기 & 스텝 이동 ────────────────────────────────────
  function rollTwo3DDice(callback) {
    let d1 = Math.floor(Math.random() * 6) + 1;
    let d2 = Math.floor(Math.random() * 6) + 1;
    if (state.lastGaugeZone === "low" && Math.random() < 0.75) {
      d1 = Math.floor(Math.random() * 3) + 1;
      d2 = Math.floor(Math.random() * 3) + 1;
    } else if (state.lastGaugeZone === "mid" && Math.random() < 0.75) {
      const pairs = [[2,4],[3,3],[3,4],[2,5],[4,4],[3,5],[2,6]];
      const pk = pairs[Math.floor(Math.random() * pairs.length)];
      d1 = pk[0]; d2 = pk[1];
    } else if (state.lastGaugeZone === "high" && Math.random() < 0.75) {
      d1 = Math.floor(Math.random() * 3) + 4;
      d2 = Math.floor(Math.random() * 3) + 4;
    }
    state.dice1 = d1;
    state.dice2 = d2;
    state.diceSpinCount += 1;

    const root = document.getElementById(ROOT_ID);
    const bounce1 = root ? root.querySelector("#qsDiceBounce1") : null;
    const bounce2 = root ? root.querySelector("#qsDiceBounce2") : null;
    const slot1 = root ? root.querySelector("#qsDiceSlot1") : null;
    const slot2 = root ? root.querySelector("#qsDiceSlot2") : null;
    const cube1 = root ? root.querySelector("#starsDice1") : null;
    const cube2 = root ? root.querySelector("#starsDice2") : null;
    const resLine = root ? root.querySelector("#qsDiceResultText") : null;
    const rollBtn = root ? root.querySelector("#qsRollDiceBtn") : null;

    if (rollBtn) rollBtn.disabled = true;
    if (resLine) resLine.textContent = "🎲 3D 주사위 2개가 우주 보드 위에서 굴러갑니다...";
    QuantStarsAudio.unlock();
    QuantStarsAudio.playSfx("diceRoll");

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

      const baseSpin = state.diceSpinCount * 1080;
      const r1 = FACE_ROTATIONS[d1];
      const r2 = FACE_ROTATIONS[d2];
      cube1.style.transform = `rotateX(${baseSpin + r1.x}deg) rotateY(${baseSpin + r1.y}deg)`;
      cube2.style.transform = `rotateX(${baseSpin + r2.x}deg) rotateY(${-baseSpin + r2.y}deg)`;
    }

    setTimeout(() => {
      const sum = d1 + d2;
      const isDouble = d1 === d2;
      state.diceText = `주사위 결과: [${d1}] + [${d2}] = 총 ${sum}칸 이동${isDouble ? " ✨ 더블! (보너스 굴림!)" : ""}`;
      if (resLine) resLine.textContent = state.diceText;
      callback(d1, d2, sum, isDouble);
    }, 1020);
  }

  // ── 출발지(0번) 월급 + 배당 + 3종 분산투자 보너스 ──────────────────────
  function grantStationSalaryAndDividend(player, pIdx) {
    let divTotal = 0;
    Object.keys(player.holdings).forEach((cid) => {
      const qty = player.holdings[cid] || 0;
      if (qty > 0) {
        const festMult = state.festivalCompanyId === cid ? 2 : 1;
        divTotal += qty * COMPANIES[cid].dividend * festMult;
      }
    });
    if (player.perkType === "div_boost") {
      divTotal = Math.round(divTotal * 1.25);
    }

    const divCnt = getDiversifiedCount(player);
    const divBonus = divCnt >= 3 ? DIVERSIFY_BONUS : 0;
    const totalGain = SALARY_COINS + divTotal + divBonus;

    player.cash += totalGain;
    player.totalDividends += divTotal;

    addLog(
      `🛸 ${player.name} 우주 정거장! 월급 +${formatCoins(SALARY_COINS)}C, 배당 +${formatCoins(divTotal)}C${
        divBonus > 0 ? `, [🛡️ 퀀트 분산투자 보너스 +${formatCoins(divBonus)}C]` : ""
      }`
    );
    triggerCelebration(pIdx);
    return { divTotal, divBonus };
  }

  function movePlayerStepByStep(pIdx, steps, onComplete) {
    const player = state.players[pIdx];
    let remaining = steps;

    function stepOnce() {
      if (remaining <= 0) {
        player.animState = "is-idle";
        syncTokenPositionsDOM();
        onComplete();
        return;
      }

      remaining -= 1;
      const nextPos = (player.pos + 1) % TOTAL_TILES;
      player.pos = nextPos;
      player.facing = getFacingByPos(nextPos);
      player.animState = "is-moving";

      QuantStarsAudio.playSfx("stepJump");
      syncTokenPositionsDOM();
      spawnLandRipple(nextPos);

      if (nextPos === 0 && remaining > 0) {
        grantStationSalaryAndDividend(player, pIdx);
      }

      setTimeout(stepOnce, 290);
    }

    stepOnce();
  }

  // ── 사람 턴 굴리기 (더블 보너스 1회 포함 · 멀티플레이 지원) ────────────────
  function handleHumanRoll() {
    if (state.isBusy || state.screen !== "playing") return;
    if (!isActiveLocalClient()) return;
    const pIdx = state.activePlayerIdx;
    const p = state.players[pIdx];
    if (!p) return;

    state.isBusy = true;

    if (p.restTurns > 0) {
      rollTwo3DDice((d1, d2, sum, isDouble) => {
        if (state.playMode === "group") {
          broadcastQsEvent("qs_dice_rolled", {
            rollerId: p.id,
            turnIdx: pIdx,
            d1,
            d2,
            spinCount: state.diceSpinCount,
            isRest: true,
            isDouble,
            sum,
            diceText: state.diceText,
          });
        }
        if (isDouble) {
          p.restTurns = 0;
          state.extraRollUsedThisTurn = true;
          addLog(`❄️ ${p.name} 더블(${d1},${d2})로 소행성 탈출! ${sum}칸 이동합니다.`);
          movePlayerStepByStep(pIdx, sum, () => handleTileLanding(pIdx, false));
        } else {
          p.restTurns -= 1;
          addLog(`❄️ ${p.name} 서킷브레이커 소행성 휴식 중 (남은 휴식 ${p.restTurns}턴)`);
          state.remoteActionHint = `❄️ ${p.shortName}님이 소행성 휴식 알림을 확인 중...`;
          if (state.playMode === "group") broadcastQsState();
          state.modal = {
            type: "info",
            title: "❄️ 서킷브레이커 소행성 휴식",
            desc: `주사위 [${d1}], [${d2}] — 더블이 나오지 않아 이번 턴은 쉬어갑니다. (남은 휴식: ${p.restTurns}턴)`,
          };
          state.isBusy = false;
          renderGame();
        }
      });
      return;
    }

    rollTwo3DDice((d1, d2, sum, isDouble) => {
      const bonusRoll = isDouble && !state.extraRollUsedThisTurn;
      if (bonusRoll) {
        state.extraRollUsedThisTurn = true;
        addLog(`✨ ${p.name} 더블 [${d1},${d2}]! ${sum}칸 이동 후 보너스 주사위 1회 추가!`);
      } else {
        addLog(`🎲 ${p.name} 주사위 [${d1}] + [${d2}] = ${sum}칸 이동!`);
      }
      if (state.playMode === "group") {
        broadcastQsEvent("qs_dice_rolled", {
          rollerId: p.id,
          turnIdx: pIdx,
          d1,
          d2,
          spinCount: state.diceSpinCount,
          isRest: false,
          isDouble,
          sum,
          diceText: state.diceText,
        });
      }
      movePlayerStepByStep(pIdx, sum, () => handleTileLanding(pIdx, bonusRoll));
    });
  }

  // ── 도착 칸 액션 ────────────────────────────────────────────────────────
  function handleTileLanding(pIdx, bonusRollAfter) {
    const player = state.players[pIdx];
    const tile = BOARD_TILES[player.pos];
    player._pendingBonusRoll = Boolean(bonusRollAfter);
    const isController = state.playMode === "group" ? (player.id === getQsIdentity().id) : player.isHuman;

    if (tile.type === "start") {
      const res = grantStationSalaryAndDividend(player, pIdx);
      if (isController) {
        state.remoteActionHint = `🛸 ${player.shortName}님이 우주 정거장 월급·배당을 수령 중...`;
        if (state.playMode === "group") broadcastQsState();
        state.modal = {
          type: "info",
          title: "🛸 우주 정거장 도착!",
          desc: `기본 우주 월급 <strong>+${formatCoins(SALARY_COINS)}C</strong> + 보유 주식 배당금 <strong>+${formatCoins(res.divTotal)}C</strong> 입금!${
            res.divBonus > 0
              ? `<br><span style="color:#86efac;font-weight:800;">🛡️ 3종 이상 분산투자 달성! 퀀트 분산투자 보너스 +${formatCoins(res.divBonus)}C 추가 지급!</span>`
              : `<br><small style="color:#94a3b8;">(팁: 3개 이상 다른 기업 주식을 모으면 분산투자 보너스 +500C!)</small>`
          }`,
        };
        state.isBusy = false;
        renderGame();
      } else if (state.playMode !== "group") {
        setTimeout(() => finishOrExtraRollTurn(), 520);
      }
      return;
    }

    if (tile.type === "company") {
      const comp = COMPANIES[tile.companyId];
      if (isController) {
        state.remoteActionHint = `${comp.emoji} ${player.shortName}님이 [${comp.name}] 주문을 고민 중...`;
        if (state.playMode === "group") broadcastQsState();
        state.modal = { type: "company", companyId: comp.id };
        state.isBusy = false;
        renderGame();
      } else if (state.playMode !== "group") {
        runAiCompanyDecision(player, comp.id);
        setTimeout(() => finishOrExtraRollTurn(), 500);
      }
      return;
    }

    if (tile.type === "coin_challenge") {
      if (isController) {
        state.modal = { type: "coin_challenge", step: 0, prize: 0, status: "ready", lastFlip: null };
        state.isBusy = false;
        renderGame();
      } else if (state.playMode !== "group") {
        if (Math.random() < 0.5) {
          player.cash += 300;
          addLog(`🪙 ${player.name}: 확률 챌린지 1단계 성공 (+300C)!`);
        } else {
          addLog(`🪙 ${player.name}: 확률 챌린지 도전 실패 (0C)`);
        }
        setTimeout(() => finishOrExtraRollTurn(), 480);
      }
      return;
    }

    if (tile.type === "festival") {
      const ownedIds = Object.keys(player.holdings).filter((cid) => (player.holdings[cid] || 0) > 0);
      if (ownedIds.length === 0) {
        player.cash += 200;
        addLog(`🎪 ${player.name}: 퀀트 축제 참가 응원금 +200C!`);
        if (isController) {
          state.modal = { type: "info", title: "🎪 퀀트 축제 도착!", desc: "보유 주식이 아직 없어 축제 응원금 <strong>+200코인</strong>을 받았습니다!" };
          state.isBusy = false;
          renderGame();
        } else if (state.playMode !== "group") {
          setTimeout(() => finishOrExtraRollTurn(), 480);
        }
      } else if (isController) {
        state.modal = { type: "festival" };
        state.isBusy = false;
        renderGame();
      } else if (state.playMode !== "group") {
        state.festivalCompanyId = ownedIds[0];
        addLog(`🎪 ${player.name}: [${COMPANIES[ownedIds[0]].name}]에 퀀트 축제(배당·상승 ×2) 마크 설치!`);
        setTimeout(() => finishOrExtraRollTurn(), 480);
      }
      return;
    }

    if (tile.type === "news") {
      if (Math.random() < 0.45) {
        const ownedIds = Object.keys(player.holdings).filter((cid) => (player.holdings[cid] || 0) > 0);
        const cardRoll = Math.random();
        if (cardRoll < 0.34 && ownedIds.length > 0) {
          if (isController) {
            state.modal = { type: "swap", sellCid: ownedIds[0] };
            state.isBusy = false;
            renderGame();
            return;
          }
        } else if (cardRoll < 0.68) {
          player.safetyBelt = (player.safetyBelt || 0) + 1;
          addLog(`🛡️ ${player.name}: 전략 카드 [퀀트 안전벨트(방어권)] 획득!`);
          if (isController) {
            state.modal = {
              type: "info",
              title: "🛡️ 전략 찬스: 퀀트 안전벨트 획득!",
              desc: "다음번 악재 뉴스 하락이나 서킷브레이커 소행성 충격을 <strong>1회 자동 방어</strong>하는 안전벨트를 얻었습니다!",
            };
            state.isBusy = false;
            renderGame();
            return;
          }
        } else {
          const totalW = Math.max(1, getTotalWealth(player));
          const cashRatio = player.cash / totalW;
          const gotBonus = cashRatio >= 0.2;
          if (gotBonus) player.cash += 400;
          addLog(`💰 ${player.name}: [현금 유동성 체크] 현금 비중 ${Math.round(cashRatio * 100)}% → ${gotBonus ? "+400C 지급!" : "20% 미만 미지급"}`);
          if (isController) {
            state.modal = {
              type: "info",
              title: "💰 전략 찬스: 현금 유동성 보너스!",
              desc: gotBonus
                ? `현재 총자산 중 현금 비중이 <strong>${Math.round(cashRatio * 100)}%</strong>(20% 이상)로 올인을 잘 피해 <strong>+400코인</strong> 보너스를 받았습니다!`
                : `현재 현금 비중이 <strong>${Math.round(cashRatio * 100)}%</strong>로 20% 미만이에요. 항상 비상 현금을 남겨 두는 습관을 길러요!`,
            };
            state.isBusy = false;
            renderGame();
            return;
          }
        }
      }

      resolvePendingForecast();
      const outcomeMsg = state.lastNewsOutcomeText;
      state.pendingForecast = pickNextForecast();
      addLog(`📰 [새 예고 뉴스] ${state.pendingForecast.headline}`);

      if (isController) {
        state.remoteActionHint = `📰 ${player.shortName}님이 우주 뉴스 속보를 확인 중...`;
        if (state.playMode === "group") broadcastQsState();
        state.modal = {
          type: "info",
          title: "📰 우주 뉴스 속보 도착!",
          desc: `${outcomeMsg ? `<strong>${outcomeMsg}</strong><br><br>` : ""}📡 <strong>새 속보 입수:</strong><br>${state.pendingForecast.headline}<br><small style="color:#94a3b8;">(소문에 한 번에 올인하지 말고 80% 적중 / 20% 반전 확률을 고려해 분할 매수하세요!)</small>`,
        };
        state.isBusy = false;
        renderGame();
      } else if (state.playMode !== "group") {
        setTimeout(() => finishOrExtraRollTurn(), 520);
      }
      return;
    }

    if (tile.type === "quant_lab") {
      const divCnt = getDiversifiedCount(player);
      const factorBonus = divCnt * 200 + (player.holdings.solarwing || 0) * 80;
      player.cash += factorBonus;
      addLog(`📊 ${player.name} 퀀트 팩터 연구소 보너스 +${formatCoins(factorBonus)}C`);

      if (isController) {
        const quiz = buildCurriculumMission();
        state.remoteActionHint = `📊 ${player.shortName}님이 퀀트 팩터 연구소 퀴즈를 푸는 중...`;
        if (state.playMode === "group") broadcastQsState();
        state.modal = { type: "quiz", quiz, factorBonus, isSurprise: false, resumeTurnAfterQuiz: false };
        state.isBusy = false;
        renderGame();
      } else if (state.playMode !== "group") {
        player.quizAttemptedCount += 1;
        if (Math.random() < 0.7) player.quizCorrectCount += 1;
        setTimeout(() => finishOrExtraRollTurn(), 500);
      }
      return;
    }

    if (tile.type === "asteroid") {
      if (player.safetyBelt > 0) {
        player.safetyBelt -= 1;
        addLog(`🛡️ ${player.name}: [퀀트 안전벨트] 발동! 서킷브레이커 소행성 휴식을 방어했습니다!`);
        if (isController) {
          state.modal = { type: "info", title: "🛡️ 퀀트 안전벨트 발동!", desc: "보유한 안전벨트로 서킷브레이커 소행성 2턴 휴식을 무사히 방어했습니다!" };
          state.isBusy = false;
          renderGame();
        } else if (state.playMode !== "group") {
          setTimeout(() => finishOrExtraRollTurn(), 480);
        }
        return;
      }
      player.restTurns = 2;
      player._pendingBonusRoll = false;
      QuantStarsAudio.playSfx("circuitBreaker");
      addLog(`❄️ ${player.name} 서킷브레이커 소행성 도착! 2턴 휴식 (더블 시 탈출)`);
      if (isController) {
        state.remoteActionHint = `❄️ ${player.shortName}님이 서킷브레이커 소행성에 착륙!`;
        if (state.playMode === "group") broadcastQsState();
        state.modal = {
          type: "info",
          title: "❄️ 서킷브레이커 소행성!",
          desc: "시장 과열을 식히기 위해 2턴 휴식합니다. (다음 턴 더블이 나오면 즉시 탈출!)",
        };
        state.isBusy = false;
        renderGame();
      } else if (state.playMode !== "group") {
        setTimeout(() => finishOrExtraRollTurn(), 500);
      }
      return;
    }

    if (tile.type === "warp") {
      if (isController) {
        state.warpPending = true;
        state.isBusy = false;
        state.remoteActionHint = `🌀 ${player.shortName}님이 워프 이동할 기업을 고르는 중...`;
        addLog("🌀 퀀트 워프 게이트! 보드에서 이동하고 싶은 기업 칸을 클릭하세요.");
        if (state.playMode === "group") broadcastQsState();
        renderGame();
      } else if (state.playMode !== "group") {
        const companyTiles = BOARD_TILES.filter((t) => t.type === "company");
        const pick = companyTiles[Math.floor(Math.random() * companyTiles.length)];
        player.pos = pick.idx;
        player.facing = getFacingByPos(pick.idx);
        addLog(`🌀 ${player.name} 워프 게이트로 ${COMPANIES[pick.companyId].name} 이동!`);
        syncTokenPositionsDOM();
        spawnLandRipple(pick.idx);
        setTimeout(() => handleTileLanding(pIdx, player._pendingBonusRoll), 420);
      }
      return;
    }

    if (tile.type === "tax") {
      const fee = Math.min(player.cash, Math.max(200, Math.round((getStockValue(player) * 0.04) / 10) * 10));
      player.cash = Math.max(0, player.cash - fee);
      addLog(`💰 ${player.name} 퀀트 세금·수수료 정산소 -${formatCoins(fee)}C`);
      if (isController) {
        state.remoteActionHint = `💰 ${player.shortName}님이 세금·수수료를 정산 중...`;
        if (state.playMode === "group") broadcastQsState();
        state.modal = {
          type: "info",
          title: "💰 퀀트 세금·수수료 정산소",
          desc: `보유 주식 규모에 따라 거래세 및 수수료 ${formatCoins(fee)}코인을 정산했습니다.`,
        };
        state.isBusy = false;
        renderGame();
      } else if (state.playMode !== "group") {
        setTimeout(() => finishOrExtraRollTurn(), 480);
      }
    }
  }

  function runAiCompanyDecision(ai, companyId) {
    const price = state.prices[companyId];
    if (ai.cash < price) return;

    const comp = COMPANIES[companyId];
    const fc = state.pendingForecast;
    let shouldBuy = false;

    if (ai.aiStyle === "value") {
      shouldBuy = price <= 1100 || (fc && fc.companyId === companyId && fc.direction > 0);
    } else if (ai.aiStyle === "momentum") {
      shouldBuy = price >= 1000 || (fc && fc.companyId === companyId && fc.direction > 0);
    } else if (ai.aiStyle === "dividend") {
      shouldBuy = comp.dividend >= 100 || ai.cash >= price * 1.6;
    } else if (ai.aiStyle === "balanced") {
      shouldBuy = price <= 1250 || comp.dividend >= 80 || (fc && fc.companyId === companyId && fc.direction > 0);
    } else {
      shouldBuy = (ai.holdings[companyId] || 0) === 0 || ai.cash >= price * 2.2;
    }

    if (shouldBuy && Math.random() < 0.8) {
      const qty = ai.cash >= price * 3.5 && Math.random() < 0.35 ? 2 : 1;
      executeBuy(ai, companyId, qty);
    }
  }

  function handleWarpSelection(targetIdx) {
    if (!state.warpPending || !isActiveLocalClient()) return;
    const tile = BOARD_TILES[targetIdx];
    if (!tile || tile.type !== "company") return;

    const pIdx = state.activePlayerIdx;
    const human = state.players[pIdx];
    if (!human) return;

    state.warpPending = false;
    state.isBusy = true;
    state.remoteActionHint = "";
    human.pos = targetIdx;
    human.facing = getFacingByPos(targetIdx);
    QuantStarsAudio.playSfx("buyStock");
    addLog(`🌀 ${human.name} 워프 게이트로 ${COMPANIES[tile.companyId].name}에 도착했습니다!`);
    if (state.playMode === "group") broadcastQsState();
    renderGame();
    spawnLandRipple(targetIdx);
    setTimeout(() => handleTileLanding(pIdx, human._pendingBonusRoll), 420);
  }

  function handleQuizAnswer(chosenIdx) {
    const m = state.modal;
    if (!m || m.type !== "quiz") return;
    const pIdx = state.activePlayerIdx;
    const human = state.players[pIdx] || getLocalHumanPlayer();
    if (!human) return;
    human.quizAttemptedCount += 1;
    const correct = chosenIdx === m.quiz.ans;
    let reward = 0;

    if (correct) {
      human.quizCorrectCount += 1;
      reward = 600 + (human.perkType === "quiz_bonus" ? 200 : 0);
      human.cash += reward;
      QuantStarsAudio.playSfx("quizCorrect");
      triggerCelebration(pIdx, true);
      addLog(`🎓 [2022 미션 정답!] ${human.name} 퀀트 장학금 +${formatCoins(reward)}코인 획득!`);
    } else {
      addLog(`📘 [2022 미션 오답] 해설을 읽고 다음 라운드에 다시 도전해요!`);
    }

    const baseInfo = m.factorBonus ? `연구소 보너스 <strong>+${formatCoins(m.factorBonus)}C</strong>` : "";
    const rewardInfo = correct ? `${baseInfo ? " + " : ""}퀀트 장학금 <strong>+${formatCoins(reward)}C</strong>` : "";

    state.modal = {
      type: "info",
      resumeTurnAfterQuiz: Boolean(m.resumeTurnAfterQuiz),
      title: correct ? `🎉 정답입니다! (+${formatCoins(reward)}C 퀀트 장학금)` : "📘 아쉬워요! 풀이 해설을 확인해요",
      desc: `${m.quiz.explain}${baseInfo || rewardInfo ? `<br><br>${baseInfo}${rewardInfo} 지급 완료!` : ""}`,
    };
    if (state.playMode === "group") broadcastQsState();
    renderGame();
  }

  // ── 더블 보너스 굴림 처리 또는 다음 턴 전환 ──────────────────────────────
  function finishOrExtraRollTurn() {
    if (state.screen !== "playing") return;
    const curP = state.players[state.activePlayerIdx];

    if (curP && curP._pendingBonusRoll) {
      curP._pendingBonusRoll = false;
      state.remoteActionHint = "";
      if (state.playMode === "group" || curP.isHuman) {
        state.isBusy = false;
        state.diceText = `✨ ${curP.shortName} 더블 보너스! 3D 주사위를 1회 더 굴리세요!`;
        if (state.playMode === "group") broadcastQsState();
        renderGame();
        return;
      } else {
        setTimeout(() => runAiTurn(state.activePlayerIdx), 480);
        return;
      }
    }

    advanceTurn();
  }

  function advanceTurn() {
    if (state.screen !== "playing") return;

    const endedP = state.players[state.activePlayerIdx];
    if (endedP) {
      if (getDiversifiedCount(endedP) >= 3) {
        endedP.diversifyTurns += 1;
      }
      if (endedP.perkType === "diversify_bonus" && getDiversifiedCount(endedP) >= 3) {
        endedP.cash += 150;
      }
      if (endedP.perkType === "pilot_compound" && getDiversifiedCount(endedP) >= 2) {
        endedP.cash += 100;
      }
    }

    state.remoteActionHint = "";
    const nextIdx = (state.activePlayerIdx + 1) % state.players.length;
    if (nextIdx === 0) {
      if (state.currentTurn >= state.maxTurns) {
        state.screen = "finished";
        state.isBusy = false;
        state.modal = { type: "finished" };
        QuantStarsAudio.playSfx("quizCorrect");
        if (state.playMode === "group") broadcastQsState();
        renderGame();
        return;
      }

      // 새 라운드 시작: 이전 라운드 주가 스냅샷 갱신 -> 80%/20% 뉴스 결과 반영 -> 새 예고 뉴스 발행
      state.prevPrices = { ...state.prices };
      resolvePendingForecast();
      state.currentTurn += 1;
      QuantStarsAudio.nextTrack();
      recordRoundPriceSnapshot(state.currentTurn);
      state.pendingForecast = pickNextForecast();
      addLog(`🪐 [${state.currentTurn}라운드] 새 뉴스: ${state.pendingForecast.headline}`);

      // 3·6·9라운드 전환 시 2022 개정 교육과정 돌발 퀴즈 카드 발동!
      if ((state.currentTurn === 3 || state.currentTurn === 6 || state.currentTurn === 9) && !state.triggeredRoundQuizzes[state.currentTurn]) {
        state.triggeredRoundQuizzes[state.currentTurn] = true;
        const kindByRound = { 3: "ratio_pct", 6: "line_graph", 9: "opp_cost" };
        const quiz = buildCurriculumMission(kindByRound[state.currentTurn]);
        state.activePlayerIdx = nextIdx;
        state.extraRollUsedThisTurn = false;
        state.isBusy = false;
        const firstP = state.players[nextIdx];
        if (state.playMode === "group") {
          state.remoteActionHint = `⚡ ${firstP ? firstP.shortName : ""}님이 ${state.currentTurn}라운드 돌발 퀴즈 미션에 도전 중!`;
          broadcastQsState({ surpriseQuiz: quiz });
          state.modal = isActiveLocalClient()
            ? { type: "quiz", quiz, factorBonus: 0, isSurprise: true, resumeTurnAfterQuiz: true }
            : null;
        } else {
          state.modal = { type: "quiz", quiz, factorBonus: 0, isSurprise: true, resumeTurnAfterQuiz: true };
        }
        renderGame();
        return;
      }
    }

    state.activePlayerIdx = nextIdx;
    state.extraRollUsedThisTurn = false;
    const nextP = state.players[nextIdx];
    state.isBusy = state.playMode === "group" ? false : !nextP.isHuman;
    if (state.playMode === "group") {
      state.diceText = `🎲 ${nextP ? nextP.name : ""}님 차례입니다!`;
      broadcastQsState();
    }
    renderGame();

    if (state.playMode !== "group" && !nextP.isHuman) {
      setTimeout(() => runAiTurn(nextIdx), 480);
    }
  }

  function runAiTurn(aiIdx) {
    if (state.screen !== "playing" || state.playMode === "group") return;
    const ai = state.players[aiIdx];
    if (!ai) return;

    if (ai.restTurns > 0) {
      rollTwo3DDice((d1, d2, sum, isDouble) => {
        if (isDouble) {
          ai.restTurns = 0;
          state.extraRollUsedThisTurn = true;
          addLog(`❄️ ${ai.name} 더블(${d1},${d2})로 소행성 탈출!`);
          movePlayerStepByStep(aiIdx, sum, () => handleTileLanding(aiIdx, false));
        } else {
          ai.restTurns -= 1;
          addLog(`❄️ ${ai.name} 서킷브레이커 소행성 휴식 (${ai.restTurns}턴 남음)`);
          setTimeout(advanceTurn, 420);
        }
      });
      return;
    }

    rollTwo3DDice((d1, d2, sum, isDouble) => {
      const bonusRoll = isDouble && !state.extraRollUsedThisTurn;
      if (bonusRoll) state.extraRollUsedThisTurn = true;
      addLog(`🎲 ${ai.name} 주사위 [${d1}] + [${d2}] = ${sum}칸 이동!${bonusRoll ? " ✨더블!" : ""}`);
      movePlayerStepByStep(aiIdx, sum, () => handleTileLanding(aiIdx, bonusRoll));
    });
  }

  function checkPendingQsInvite() {
    let pending = "";
    try {
      const params = new URLSearchParams(window.location.search);
      const fromUrl = params.get("quant_stars_room");
      if (fromUrl) {
        pending = fromUrl.trim().toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 6);
        sessionStorage.setItem("qs_pending_room", pending);
      } else {
        pending = (sessionStorage.getItem("qs_pending_room") || "").trim().toUpperCase();
      }
    } catch (e) {}
    if (!pending) return;

    const eduBtn = document.getElementById("tabBtnEduElementary");
    if (eduBtn) eduBtn.click();
    if (typeof window.switchElemEduSubTab === "function") {
      window.switchElemEduSubTab("quantstars");
    }
    if (typeof window.initQuantStarsIfNeeded === "function") {
      window.initQuantStarsIfNeeded();
    }

    state.screen = "group_lobby";
    state.group.code = pending;

    const canAutoConnect = Boolean(window.sbClient && (window.sbUser || sessionStorage.getItem("mq_guest_mode") === "1"));
    if (canAutoConnect && !state.group.joined) {
      connectQsRealtimeRoom(pending, false);
    } else {
      renderGroupLobby();
    }
  }

  window.initQuantStarsIfNeeded = function () {
    const root = document.getElementById(ROOT_ID);
    if (!root) return;
    if (typeof root.setAttribute === "function") {
      root.setAttribute("data-i18n-skip", "true");
    }
    const needsRender = !state.initialized || !String(root.innerHTML || "").trim();
    if (!state.initialized) {
      state.initialized = true;
      state.screen = state.screen === "group_lobby" ? "group_lobby" : "lobby";
      const initP = initPrices();
      state.prices = initP.p;
      state.prevPrices = initP.prev;
      state.restructuredFlags = initP.warn;
    }
    if (needsRender) {
      renderQuantStarsView();
    } else if (state.screen === "playing") {
      requestAnimationFrame(syncTokenPositionsDOM);
    }
  };

  window.QuantStarsGame = {
    init: window.initQuantStarsIfNeeded,
    renderLobby,
    renderGroupLobby,
    startNewGame,
    getInviteUrl: getQsInviteUrl,
    audio: QuantStarsAudio,
  };

  window.addEventListener("resize", () => {
    if (state.screen === "playing" || state.screen === "finished") {
      syncTokenPositionsDOM();
    }
  });

  window.addEventListener("mq-lang-changed", () => {
    if (state.screen === "playing" || state.screen === "finished") {
      requestAnimationFrame(syncTokenPositionsDOM);
    }
  });

  window.addEventListener("sb-auth-changed", () => {
    if (state.initialized && (state.screen === "lobby" || state.screen === "group_lobby")) {
      renderQuantStarsView();
    }
    checkPendingQsInvite();
  });

  document.addEventListener("DOMContentLoaded", () => {
    const pane = document.getElementById("paneQuantStars");
    if (pane && pane.style && pane.style.display !== "none") {
      window.initQuantStarsIfNeeded();
    }

    const scheduleSync = () => {
      setTimeout(() => {
        if (typeof window.initQuantStarsIfNeeded === "function") {
          window.initQuantStarsIfNeeded();
        }
      }, 30);
    };

    const qsBtn = document.getElementById("elemSubBtnQuantStars");
    if (qsBtn) qsBtn.addEventListener("click", scheduleSync);

    if (pane && typeof MutationObserver === "function") {
      const visObserver = new MutationObserver(() => {
        if (pane.style && pane.style.display !== "none") {
          scheduleSync();
        }
      });
      visObserver.observe(pane, { attributes: true, attributeFilter: ["style"] });
    }

    setTimeout(checkPendingQsInvite, 350);
  });
})();
