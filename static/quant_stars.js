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

  // ── 4종 오리지널 5등신 캐릭터 & AI 전략 성향 ────────────────────────────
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
    { idx: 5, type: "tax", emoji: "💰", name: "퀀트 세금·수수료 정산소", sub: "거래세 정산", bandClass: "special-tax" },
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
    { idx: 17, type: "quant_lab", emoji: "📊", name: "퀀트 팩터 연구소", sub: "팩터 보너스", bandClass: "special-lab" },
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

      _schedulerTick() {
        if (!this.isRunning || !ctx || !this.bgmEnabled) return;
        if (typeof document !== "undefined" && !document.getElementById(ROOT_ID)) {
          this.stopBgm();
          return;
        }
        while (nextStepTime < ctx.currentTime + 0.22) {
          this._scheduleStep(currentStep, nextStepTime);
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
        }
      },
    };

    return audio;
  })();

  // ── 게임 상태 ──────────────────────────────────────────────────────────
  const state = {
    initialized: false,
    screen: "lobby", // 'lobby' | 'playing' | 'finished'
    selectedCharId: "lumi",
    aiCount: 3, // 2명 or 3명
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
    pendingForecast: null,
    lastNewsOutcomeText: "",
    triggeredRoundQuizzes: {},
    reflectionMemo: "",
    players: [],
    logs: [],
    modal: null,
  };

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
    let next = Math.max(MIN_PRICE, Math.round((cur * (1 + pct)) / 10) * 10);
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
    const deltaPct = actualDir * fc.expectedPct;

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
      { dx: 0, dy: 0 },
      { dx: -14, dy: -6 },
      { dx: 14, dy: -6 },
      { dx: -14, dy: 10 },
      { dx: 14, dy: 10 },
    ];
    Object.values(grouped).forEach((idxs) => {
      if (idxs.length === 1) {
        offsets[idxs[0]] = { dx: 0, dy: 4 };
      } else {
        idxs.forEach((pIdx, slot) => {
          offsets[pIdx] = deltas[(slot % (deltas.length - 1)) + 1];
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

  // ── 로비 화면 렌더링 ────────────────────────────────────────────────────
  function renderLobby() {
    const root = document.getElementById(ROOT_ID);
    if (!root) return;

    const charCardsHtml = CHARACTERS.map((c) => {
      const selected = state.selectedCharId === c.id ? "selected" : "";
      return `
        <button type="button" class="qs-char-card ${selected}" data-char-id="${c.id}">
          <div class="qs-char-preview">${getCharacterSvg(c.id, 66)}</div>
          <div class="qs-char-name">${c.fullName}</div>
          <span class="qs-char-role">${c.role}</span>
          <div class="qs-char-perk">${c.perkText}</div>
        </button>
      `;
    }).join("");

    const aiCountChips = [2, 3]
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

    root.innerHTML = `
      <div class="qs-shell" data-i18n-skip="true">
        <div class="qs-lobby-hero">
          <div class="qs-lobby-badge">🌌 초등 4~6학년 순수 주식·퀀트 보드게임 (초기자금 10,000C · 12라운드)</div>
          ${renderTwoLineTitleHtml("center")}
          <p class="qs-lobby-desc">
            부동산은 없이 오직 <strong>6대 우주 상장기업(초기 주가 1,000C)</strong>에 분산 투자하며
            <strong>80% 뉴스 추론 · 배당 현금흐름 · 2:1 액면분할</strong>을 체험하는 순수 주식 보드게임!
          </p>
        </div>

        <div class="qs-char-grid">${charCardsHtml}</div>

        <div class="qs-lobby-start-bar">
          <div style="display:flex;flex-direction:column;gap:6px;">
            <div class="qs-turn-select">
              <span style="font-size:0.84rem;font-weight:800;color:#bae6fd;">🤖 대전 상대 설정:</span>
              ${aiCountChips}
              <span class="qs-pill-badge">총 12라운드</span>
            </div>
            <div style="font-size:0.76rem;color:#94a3b8;">함께 출발하는 라이벌: <strong style="color:#e2e8f0;">${previewRivals}</strong></div>
          </div>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <button type="button" class="qs-btn-sm" id="qsLobbyBgmBtn">
              ${QuantStarsAudio.bgmEnabled ? "🎵 우주 BGM ON" : "🔇 우주 BGM OFF"}
            </button>
            <button type="button" class="qs-btn-sm" id="qsLobbySfxBtn">
              ${QuantStarsAudio.sfxEnabled ? "🔊 효과음 ON" : "🔇 효과음 OFF"}
            </button>
            <button type="button" class="qs-start-cta" id="qsStartGameBtn">
              🎲 12라운드 우주 투자 출발!
            </button>
          </div>
        </div>
      </div>
    `;

    root.querySelectorAll(".qs-char-card").forEach((card) => {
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

    const startBtn = root.querySelector("#qsStartGameBtn");
    if (startBtn) startBtn.addEventListener("click", startNewGame);
  }

  // ── 게임 시작 ──────────────────────────────────────────────────────────
  function startNewGame() {
    const initP = initPrices();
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
    const isHumanTurn = activeP && activeP.isHuman && state.screen === "playing";
    const canRoll = isHumanTurn && !state.isBusy && !state.modal && !state.warpPending;

    const tilesHtml = BOARD_TILES.map((t) => {
      const gp = getGridPos(t.idx);
      const isCompany = t.type === "company";
      const comp = isCompany ? COMPANIES[t.companyId] : null;
      const emoji = isCompany ? comp.emoji : t.emoji;
      const name = isCompany ? comp.name : t.name;
      const bandClass = isCompany ? comp.bandClass : t.bandClass;
      const isWarn = isCompany && state.restructuredFlags[comp.id];
      const bottomLine = isCompany
        ? `<span class="qs-tile-price">${formatCoins(state.prices[comp.id])}C${isWarn ? " 🚨" : ""}</span>`
        : `<span class="qs-tile-sub">${t.sub}</span>`;
      const focusCls = activeP && activeP.pos === t.idx ? "is-current-focus" : "";
      const warnCls = isWarn ? "is-restructured" : "";
      const warpCls = state.warpPending && isCompany ? "warp-selectable" : "";

      return `
        <div class="qs-tile ${focusCls} ${warnCls} ${warpCls}" data-tile-idx="${t.idx}" style="grid-row:${gp.row};grid-column:${gp.col};">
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
        <span class="qs-token-tag" style="border-color:${p.color};">${p.shortName}</span>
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
        return `
          <div class="qs-player-row ${idx === state.activePlayerIdx ? "active" : ""}">
            <div class="qs-player-left">
              <div class="qs-player-mini-svg">${getCharacterSvg(p.charId, 26)}</div>
              <div class="qs-player-meta">
                <span class="qs-player-name">${p.name}</span>
                <span class="qs-player-sub">분산 ${divCnt}종목 · 배당누적 ${formatCoins(p.totalDividends)}C${restBadge}</span>
              </div>
            </div>
            <div class="qs-player-wealth">
              <div class="qs-player-total">${formatCoins(total)}C</div>
              <div class="qs-player-cash">현금 ${formatCoins(p.cash)}C</div>
            </div>
          </div>
        `;
      })
      .join("");

    const human = state.players[0];
    const stocksHtml = Object.values(COMPANIES)
      .map((c) => {
        const price = state.prices[c.id];
        const prev = state.prevPrices[c.id] || INITIAL_STOCK_PRICE;
        const diffPct = prev > 0 ? ((price - prev) / prev) * 100 : 0;
        const diffText = diffPct > 0 ? `+${diffPct.toFixed(0)}%` : `${diffPct.toFixed(0)}%`;
        const qty = human ? human.holdings[c.id] || 0 : 0;
        const isWarn = state.restructuredFlags[c.id];
        const canBuy = isHumanTurn && !state.isBusy && !state.warpPending && human.cash >= price;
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
    const logsHtml = state.logs.map((l) => `<div class="qs-log-item">${l}</div>`).join("");

    root.innerHTML = `
      <div class="qs-shell" data-i18n-skip="true">
        <header class="qs-topbar">
          ${renderTwoLineTitleHtml("")}
          <div class="qs-topbar-actions">
            <span class="qs-pill-badge">🪐 라운드 ${Math.min(state.currentTurn, state.maxTurns)} / ${state.maxTurns}</span>
            <span class="qs-pill-badge">🎯 차례: ${activeP ? activeP.name : "-"}</span>
            <button type="button" class="qs-btn-sm" id="qsToggleBgmBtn">
              ${QuantStarsAudio.bgmEnabled ? "🎵 우주 BGM ON" : "🔇 우주 BGM OFF"}
            </button>
            <button type="button" class="qs-btn-sm" id="qsToggleSfxBtn">
              ${QuantStarsAudio.sfxEnabled ? "🔊 효과음 ON" : "🔇 효과음 OFF"}
            </button>
            <button type="button" class="qs-btn-sm" id="qsBackLobbyBtn">캐릭터 선택</button>
            <button type="button" class="qs-btn-sm primary" id="qsRestartBtn">새 게임</button>
          </div>
        </header>

        <div class="qs-game-layout">
          <div class="qs-board-wrap">
            <div class="qs-board-grid">
              ${tilesHtml}

              <div class="qs-center-plaza">
                <div class="qs-plaza-status">
                  <span>${state.warpPending ? "🌀 보드 위 원하는 기업 칸을 클릭하세요!" : `🛸 ${activeP ? activeP.name : ""}의 턴`}</span>
                  <span style="color:#fde047;">분산투자 ${human ? getDiversifiedCount(human) : 0}/6</span>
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
                  <div class="qs-dice-result-line" id="qsDiceResultText">${state.diceText}</div>
                  <button type="button" class="qs-roll-btn" id="qsRollDiceBtn" ${canRoll ? "" : "disabled"}>
                    🎲 3D 주사위 굴리기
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

    // ── 스마트 주식 주문창 ──
    if (m.type === "company") {
      const comp = COMPANIES[m.companyId];
      const human = state.players[0];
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
      const human = state.players[0];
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
                  <div style="font-weight:800;font-size:0.84rem;">${p.name}</div>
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

      return `
        <div class="qs-modal-backdrop">
          <div class="qs-modal-card" style="max-width:620px;max-height:92vh;overflow-y:auto;">
            <h3 class="qs-modal-title">🏆 퀀트 스타즈 12라운드 어워드 시상식!</h3>
            <p class="qs-modal-desc" style="margin-bottom:8px;">5등신 우주 투자자들이 12라운드 대장정을 마쳤습니다!</p>

            <!-- 5등신 캐릭터 시상대 (2위 - 1위 - 3위) -->
            <div class="qs-ceremony-stage">
              <div class="qs-podium-col">
                ${getCharacterSvg(p2.charId, 46)}
                <div style="font-size:0.76rem;font-weight:800;">${p2.shortName}</div>
                <div class="qs-podium-step p2">🥈 2위<br>${formatCoins(getTotalWealth(p2))}C</div>
              </div>
              <div class="qs-podium-col">
                <div style="font-size:1.1rem;">👑</div>
                ${getCharacterSvg(p1.charId, 54)}
                <div style="font-size:0.82rem;font-weight:900;color:#fde047;">${p1.shortName}</div>
                <div class="qs-podium-step p1">🥇 1위<br>${formatCoins(getTotalWealth(p1))}C</div>
              </div>
              <div class="qs-podium-col">
                ${getCharacterSvg(p3.charId, 44)}
                <div style="font-size:0.76rem;font-weight:800;">${p3.shortName}</div>
                <div class="qs-podium-step p3">🥉 3위<br>${formatCoins(getTotalWealth(p3))}C</div>
              </div>
            </div>

            <div class="qs-podium-list">${listHtml}</div>

            <!-- 4대 특별상 -->
            <div class="qs-awards-grid">
              <div class="qs-award-card">
                <div class="qs-award-title">🏆 최고 수익왕</div>
                <div class="qs-award-winner">${topReturnWinner.name} (${formatCoins(getTotalWealth(topReturnWinner))}C)</div>
              </div>
              <div class="qs-award-card">
                <div class="qs-award-title">🛡️ 최고의 분산투자 퀀트상</div>
                <div class="qs-award-winner">${bestDiversifyWinner.name} (${getDiversifiedCount(bestDiversifyWinner)}종목 보유)</div>
              </div>
              <div class="qs-award-card">
                <div class="qs-award-title">🍯 꾸준한 배당 수집가상</div>
                <div class="qs-award-winner">${bestDivCollectWinner.name} (배당 ${formatCoins(bestDivCollectWinner.totalDividends)}C)</div>
              </div>
              <div class="qs-award-card">
                <div class="qs-award-title">🧮 수학·경제 퀴즈 마스터상</div>
                <div class="qs-award-winner">${quizMasterWinner.name} (${quizMasterWinner.quizCorrectCount}문제 정답)</div>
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
              </div>
              <label for="qsReflectionInput" style="display:block;font-size:0.75rem;font-weight:700;color:#bae6fd;margin-bottom:4px;">✍️ 한 줄 투자 성찰 메모 (수정 가능):</label>
              <textarea id="qsReflectionInput" class="qs-inquiry-memo">${defaultMemo}</textarea>
              <div class="qs-inquiry-actions">
                <button type="button" class="qs-btn-sm" id="qsCopyInquiryBtn">📋 탐구 요약 복사</button>
                <button type="button" class="qs-btn-sm" id="qsPrintInquiryBtn">🖨️ 탐구 카드 인쇄/저장</button>
                <span id="qsCopyStatusMsg" style="font-size:0.74rem;color:#86efac;font-weight:700;"></span>
              </div>
            </section>

            <div class="qs-modal-actions">
              <button type="button" class="qs-btn-sm" id="qsFinishLobbyBtn">캐릭터 선택으로</button>
              <button type="button" class="qs-btn-sm primary" id="qsFinishRestartBtn">다시 플레이</button>
            </div>
          </div>
        </div>
      `;
    }

    return "";
  }

  function bindGameEvents(root) {
    const rollBtn = root.querySelector("#qsRollDiceBtn");
    if (rollBtn) rollBtn.addEventListener("click", handleHumanRoll);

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
        state.screen = "lobby";
        state.modal = null;
        state.isBusy = false;
        renderLobby();
      });
    }

    const restartBtn = root.querySelector("#qsRestartBtn");
    if (restartBtn) restartBtn.addEventListener("click", startNewGame);

    root.querySelectorAll("[data-quick-buy]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const cid = btn.getAttribute("data-quick-buy");
        executeBuy(state.players[0], cid, 1);
        renderGame();
      });
    });
    root.querySelectorAll("[data-quick-sell]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const cid = btn.getAttribute("data-quick-sell");
        executeSell(state.players[0], cid, 1);
        renderGame();
      });
    });

    if (state.warpPending) {
      root.querySelectorAll(".qs-tile.warp-selectable").forEach((tileEl) => {
        tileEl.addEventListener("click", () => {
          handleWarpSelection(Number(tileEl.getAttribute("data-tile-idx")));
        });
      });
    }

    const closeBtn = root.querySelector("#qsModalCloseBtn");
    if (closeBtn) {
      closeBtn.addEventListener("click", () => {
        const resumeHumanRoll = state.modal && state.modal.resumeTurnAfterQuiz;
        state.modal = null;
        if (resumeHumanRoll) {
          state.isBusy = false;
          renderGame();
        } else {
          finishOrExtraRollTurn();
        }
      });
    }

    root.querySelectorAll("[data-qs-buy]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const qty = Number(btn.getAttribute("data-qs-buy")) || 1;
        if (state.modal && state.modal.companyId && qty > 0) {
          executeBuy(state.players[0], state.modal.companyId, qty);
          state.modal = null;
          finishOrExtraRollTurn();
        }
      });
    });

    root.querySelectorAll("[data-qs-sell]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const qty = Number(btn.getAttribute("data-qs-sell")) || 1;
        if (state.modal && state.modal.companyId && qty > 0) {
          executeSell(state.players[0], state.modal.companyId, qty);
          state.modal = null;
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
        state.screen = "lobby";
        state.modal = null;
        renderLobby();
      });
    }

    const finRestart = root.querySelector("#qsFinishRestartBtn");
    if (finRestart) finRestart.addEventListener("click", startNewGame);

    const memoInput = root.querySelector("#qsReflectionInput");
    if (memoInput) {
      memoInput.addEventListener("input", () => {
        state.reflectionMemo = memoInput.value;
      });
    }

    const copyBtn = root.querySelector("#qsCopyInquiryBtn");
    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        const human = state.players[0];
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
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(() => {
            if (statusEl) statusEl.textContent = "✅ 클립보드에 복사되었습니다!";
          }).catch(() => {
            if (statusEl) statusEl.textContent = "✅ 요약 텍스트 생성 완료!";
          });
        } else {
          if (statusEl) statusEl.textContent = "✅ 요약 텍스트가 준비되었습니다!";
        }
      });
    }

    const printBtn = root.querySelector("#qsPrintInquiryBtn");
    if (printBtn) {
      printBtn.addEventListener("click", () => {
        const human = state.players[0];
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
            <p>2022 개정 교육과정 연계 초등 4~6학년 퀀트 탐구 활동 기록 (${human.name})</p>
            <div class="grid">
              <div class="stat"><span>최종 수익률</span><strong>${Number(retPct) >= 0 ? "+" : ""}${retPct}% (${formatCoins(total)}C)</strong></div>
              <div class="stat"><span>분산투자 종목</span><strong>${divCnt} / 6종목</strong></div>
              <div class="stat"><span>수학·사회 정답률</span><strong>${human.quizCorrectCount}/${human.quizAttemptedCount} (${accPct}%)</strong></div>
            </div>
            <div class="memo"><strong>✍️ 한 줄 투자 성찰 메모</strong><p>${memo.replace(/</g, "&lt;")}</p></div>
          </div>
          <script>setTimeout(function(){window.print();}, 200);<\/script></body></html>
        `);
        win.document.close();
      });
    }
  }

  // ── 매수 / 매도 로직 ────────────────────────────────────────────────────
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
    const d1 = Math.floor(Math.random() * 6) + 1;
    const d2 = Math.floor(Math.random() * 6) + 1;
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
        divTotal += qty * COMPANIES[cid].dividend;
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

  // ── 사람 턴 굴리기 (더블 보너스 1회 포함) ───────────────────────────────
  function handleHumanRoll() {
    if (state.isBusy || state.screen !== "playing") return;
    const p = state.players[0];
    if (!p || state.activePlayerIdx !== 0) return;

    state.isBusy = true;

    if (p.restTurns > 0) {
      rollTwo3DDice((d1, d2, sum, isDouble) => {
        if (isDouble) {
          p.restTurns = 0;
          state.extraRollUsedThisTurn = true;
          addLog(`❄️ ${p.name} 더블(${d1},${d2})로 소행성 탈출! ${sum}칸 이동합니다.`);
          movePlayerStepByStep(0, sum, () => handleTileLanding(0, false));
        } else {
          p.restTurns -= 1;
          addLog(`❄️ ${p.name} 서킷브레이커 소행성 휴식 중 (남은 휴식 ${p.restTurns}턴)`);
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
      movePlayerStepByStep(0, sum, () => handleTileLanding(0, bonusRoll));
    });
  }

  // ── 도착 칸 액션 ────────────────────────────────────────────────────────
  function handleTileLanding(pIdx, bonusRollAfter) {
    const player = state.players[pIdx];
    const tile = BOARD_TILES[player.pos];
    player._pendingBonusRoll = Boolean(bonusRollAfter);

    if (tile.type === "start") {
      const res = grantStationSalaryAndDividend(player, pIdx);
      if (player.isHuman) {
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
      } else {
        setTimeout(() => finishOrExtraRollTurn(), 520);
      }
      return;
    }

    if (tile.type === "company") {
      const comp = COMPANIES[tile.companyId];
      if (player.isHuman) {
        state.modal = { type: "company", companyId: comp.id };
        state.isBusy = false;
        renderGame();
      } else {
        runAiCompanyDecision(player, comp.id);
        setTimeout(() => finishOrExtraRollTurn(), 500);
      }
      return;
    }

    if (tile.type === "news") {
      // 뉴스 칸 도착 시 현재 예고된 뉴스 즉시 결과 발동 + 새 80% 예고 공개!
      resolvePendingForecast();
      const outcomeMsg = state.lastNewsOutcomeText;
      state.pendingForecast = pickNextForecast();
      addLog(`📰 [새 예고 뉴스] ${state.pendingForecast.headline}`);

      if (player.isHuman) {
        state.modal = {
          type: "info",
          title: "📰 우주 뉴스 속보 도착!",
          desc: `${outcomeMsg ? `<strong>${outcomeMsg}</strong><br><br>` : ""}📡 <strong>새 속보 입수:</strong><br>${state.pendingForecast.headline}<br><small style="color:#94a3b8;">(소문에 한 번에 올인하지 말고 80% 적중 / 20% 반전 확률을 고려해 분할 매수하세요!)</small>`,
        };
        state.isBusy = false;
        renderGame();
      } else {
        setTimeout(() => finishOrExtraRollTurn(), 520);
      }
      return;
    }

    if (tile.type === "quant_lab") {
      const divCnt = getDiversifiedCount(player);
      const factorBonus = divCnt * 200 + (player.holdings.solarwing || 0) * 80;
      player.cash += factorBonus;
      addLog(`📊 ${player.name} 퀀트 팩터 연구소 보너스 +${formatCoins(factorBonus)}C`);

      if (player.isHuman) {
        const quiz = buildCurriculumMission();
        state.modal = { type: "quiz", quiz, factorBonus, isSurprise: false, resumeTurnAfterQuiz: false };
        state.isBusy = false;
        renderGame();
      } else {
        player.quizAttemptedCount += 1;
        if (Math.random() < 0.7) player.quizCorrectCount += 1;
        setTimeout(() => finishOrExtraRollTurn(), 500);
      }
      return;
    }

    if (tile.type === "asteroid") {
      player.restTurns = 2;
      player._pendingBonusRoll = false;
      QuantStarsAudio.playSfx("circuitBreaker");
      addLog(`❄️ ${player.name} 서킷브레이커 소행성 도착! 2턴 휴식 (더블 시 탈출)`);
      if (player.isHuman) {
        state.modal = {
          type: "info",
          title: "❄️ 서킷브레이커 소행성!",
          desc: "시장 과열을 식히기 위해 2턴 휴식합니다. (다음 턴 더블이 나오면 즉시 탈출!)",
        };
        state.isBusy = false;
        renderGame();
      } else {
        setTimeout(() => finishOrExtraRollTurn(), 500);
      }
      return;
    }

    if (tile.type === "warp") {
      if (player.isHuman) {
        state.warpPending = true;
        state.isBusy = false;
        addLog("🌀 퀀트 워프 게이트! 보드에서 이동하고 싶은 기업 칸을 클릭하세요.");
        renderGame();
      } else {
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
      if (player.isHuman) {
        state.modal = {
          type: "info",
          title: "💰 퀀트 세금·수수료 정산소",
          desc: `보유 주식 규모에 따라 거래세 및 수수료 ${formatCoins(fee)}코인을 정산했습니다.`,
        };
        state.isBusy = false;
        renderGame();
      } else {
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
    } else {
      // diversify
      shouldBuy = (ai.holdings[companyId] || 0) === 0 || ai.cash >= price * 2.2;
    }

    if (shouldBuy && Math.random() < 0.8) {
      const qty = ai.cash >= price * 3.5 && Math.random() < 0.35 ? 2 : 1;
      executeBuy(ai, companyId, qty);
    }
  }

  function handleWarpSelection(targetIdx) {
    if (!state.warpPending) return;
    const tile = BOARD_TILES[targetIdx];
    if (!tile || tile.type !== "company") return;

    state.warpPending = false;
    state.isBusy = true;
    const human = state.players[0];
    human.pos = targetIdx;
    human.facing = getFacingByPos(targetIdx);
    QuantStarsAudio.playSfx("buyStock");
    addLog(`🌀 ${human.name} 워프 게이트로 ${COMPANIES[tile.companyId].name}에 도착했습니다!`);
    renderGame();
    spawnLandRipple(targetIdx);
    setTimeout(() => handleTileLanding(0, human._pendingBonusRoll), 420);
  }

  function handleQuizAnswer(chosenIdx) {
    const m = state.modal;
    if (!m || m.type !== "quiz") return;
    const human = state.players[0];
    human.quizAttemptedCount += 1;
    const correct = chosenIdx === m.quiz.ans;
    let reward = 0;

    if (correct) {
      human.quizCorrectCount += 1;
      reward = 600 + (human.perkType === "quiz_bonus" ? 200 : 0);
      human.cash += reward;
      QuantStarsAudio.playSfx("quizCorrect");
      triggerCelebration(0, true);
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
    renderGame();
  }

  // ── 더블 보너스 굴림 처리 또는 다음 턴 전환 ──────────────────────────────
  function finishOrExtraRollTurn() {
    if (state.screen !== "playing") return;
    const curP = state.players[state.activePlayerIdx];

    if (curP && curP._pendingBonusRoll) {
      curP._pendingBonusRoll = false;
      if (curP.isHuman) {
        state.isBusy = false;
        state.diceText = "✨ 더블 보너스! 3D 주사위를 1회 더 굴리세요!";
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
    }

    const nextIdx = (state.activePlayerIdx + 1) % state.players.length;
    if (nextIdx === 0) {
      if (state.currentTurn >= state.maxTurns) {
        state.screen = "finished";
        state.isBusy = false;
        state.modal = { type: "finished" };
        QuantStarsAudio.playSfx("quizCorrect");
        renderGame();
        return;
      }

      // 새 라운드 시작: 이전 라운드 주가 스냅샷 갱신 -> 80%/20% 뉴스 결과 반영 -> 새 예고 뉴스 발행
      state.prevPrices = { ...state.prices };
      resolvePendingForecast();
      state.currentTurn += 1;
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
        state.modal = { type: "quiz", quiz, factorBonus: 0, isSurprise: true, resumeTurnAfterQuiz: true };
        renderGame();
        return;
      }
    }

    state.activePlayerIdx = nextIdx;
    state.extraRollUsedThisTurn = false;
    const nextP = state.players[nextIdx];
    state.isBusy = !nextP.isHuman;
    renderGame();

    if (!nextP.isHuman) {
      setTimeout(() => runAiTurn(nextIdx), 480);
    }
  }

  function runAiTurn(aiIdx) {
    if (state.screen !== "playing") return;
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

  window.initQuantStarsIfNeeded = function () {
    const root = document.getElementById(ROOT_ID);
    if (!root) return;
    if (typeof root.setAttribute === "function") {
      root.setAttribute("data-i18n-skip", "true");
    }
    const needsRender = !state.initialized || !String(root.innerHTML || "").trim();
    if (!state.initialized) {
      state.initialized = true;
      state.screen = "lobby";
      const initP = initPrices();
      state.prices = initP.p;
      state.prevPrices = initP.prev;
      state.restructuredFlags = initP.warn;
    }
    if (needsRender) {
      if (state.screen === "lobby") {
        renderLobby();
      } else {
        renderGame();
      }
    } else if (state.screen === "playing") {
      requestAnimationFrame(syncTokenPositionsDOM);
    }
  };

  window.QuantStarsGame = {
    init: window.initQuantStarsIfNeeded,
    renderLobby,
    startNewGame,
    audio: QuantStarsAudio,
  };

  window.addEventListener("resize", () => {
    if (state.screen === "playing") {
      syncTokenPositionsDOM();
    }
  });

  window.addEventListener("mq-lang-changed", () => {
    if (state.screen === "playing") {
      requestAnimationFrame(syncTokenPositionsDOM);
    }
  });

  document.addEventListener("DOMContentLoaded", () => {
    if (document.getElementById(ROOT_ID)) {
      window.initQuantStarsIfNeeded();
    }

    const scheduleSync = () => {
      setTimeout(() => {
        if (typeof window.initQuantStarsIfNeeded === "function") {
          window.initQuantStarsIfNeeded();
        }
      }, 30);
    };

    ["tabBtnEduElementary", "elemSubBtnStudy"].forEach((id) => {
      const btn = document.getElementById(id);
      if (btn) btn.addEventListener("click", scheduleSync);
    });
    document.querySelectorAll('[data-target-tab="tabBtnEduElementary"]').forEach((btn) => {
      btn.addEventListener("click", scheduleSync);
    });

    const elemPane = document.getElementById("paneQuantEduElem");
    if (elemPane && typeof MutationObserver === "function") {
      const visObserver = new MutationObserver(() => {
        if (elemPane.style && elemPane.style.display !== "none") {
          scheduleSync();
        }
      });
      visObserver.observe(elemPane, { attributes: true, attributeFilter: ["style"] });
    }
  });
})();
