/* ==========================================================================
   [퀀트교육연구소 > 초등] 퀀트 마블: 미래 기업 대탐험
   (3D 입체 주사위 + 3.5등신 SD 포물선 점프/방향전환 + 월급날/무인도/세계여행)
   ========================================================================== */
(function () {
  const TOTAL_TILES = 24;
  const SALARY_BONUS = 2000;
  const MIN_STOCK_PRICE = 200;
  const MAX_TURNS = 15;

  const FACE_ROTATIONS = {
    1: { x: 0, y: 0 },
    2: { x: 0, y: -90 },
    3: { x: -90, y: 0 },
    4: { x: 90, y: 0 },
    5: { x: 0, y: 90 },
    6: { x: 0, y: 180 },
  };

  function getGridPos(index) {
    if (index <= 6) return { row: 1, col: index + 1 };
    if (index <= 11) return { row: index - 5, col: 7 };
    if (index <= 18) return { row: 7, col: 7 - (index - 12) };
    return { row: 7 - (index - 18), col: 1 };
  }

  function getFacingByPos(pos) {
    // 상단(0~6)·우측(7~11)은 오른쪽(+1), 하단(12~18)·좌측(19~23)은 왼쪽(-1) 바라보기
    return pos >= 12 ? -1 : 1;
  }

  const QM_PIP_LAYOUT = {
    1: [5],
    2: [1, 9],
    3: [1, 5, 9],
    4: [1, 3, 7, 9],
    5: [1, 3, 5, 7, 9],
    6: [1, 3, 4, 6, 7, 9],
  };

  function renderQmDiceCubeHtml(value, spinCount) {
    const rot = FACE_ROTATIONS[value] || FACE_ROTATIONS[1];
    const baseSpin = (spinCount || 0) * 1080;
    const tx = baseSpin + rot.x;
    const ty = baseSpin + rot.y;
    const facesHtml = [1, 2, 3, 4, 5, 6]
      .map((faceNum) => {
        const activeCells = QM_PIP_LAYOUT[faceNum];
        const cells = [];
        for (let cell = 1; cell <= 9; cell += 1) {
          cells.push(activeCells.includes(cell) ? '<span class="qm-dot"></span>' : "<span></span>");
        }
        return `<div class="qm-face face-${faceNum}">${cells.join("")}</div>`;
      })
      .join("");
    return `
      <div class="qm-dice-cube" id="qmDiceCube" style="transform: rotateX(${tx}deg) rotateY(${ty}deg);">
        ${facesHtml}
      </div>
    `;
  }

  function triggerQmDiceThrow(rolled) {
    quantMarbleState.diceVal = rolled;
    quantMarbleState.spinCount = (quantMarbleState.spinCount || 0) + 1;
    const baseSpin = quantMarbleState.spinCount * 1080;
    const target = FACE_ROTATIONS[rolled] || FACE_ROTATIONS[1];
    quantMarbleState.cubeTransform = `rotateX(${baseSpin + target.x}deg) rotateY(${baseSpin + target.y}deg)`;

    const root = document.getElementById("quantMarbleRoot");
    const bounce = root ? root.querySelector("#qmDiceBounce") : null;
    const slot = root ? root.querySelector("#qmDiceSlot") : null;
    const cube = root ? root.querySelector("#qmDiceCube") : null;
    if (bounce && slot && cube) {
      bounce.classList.remove("is-throwing");
      slot.classList.remove("is-throwing");
      void bounce.offsetWidth;
      bounce.classList.add("is-throwing");
      slot.classList.add("is-throwing");
      cube.style.transform = quantMarbleState.cubeTransform;
    } else {
      renderQuantMarbleUI();
    }
  }

  // 4등신(1:4 비율, viewBox="0 0 80 128") 전신 캐릭터 5종 SVG 일러스트 (머리·몸통·팔·다리)
  function getCharacterSvg(charId, size) {
    const w = size || 44;
    const h = Math.round((w * 128) / 80);

    if (charId === "bitty") {
      return `
        <svg viewBox="0 0 80 128" width="${w}" height="${h}" aria-label="비티">
          <ellipse cx="40" cy="121" rx="22" ry="5" fill="rgba(15,23,42,0.18)"/>
          <ellipse cx="40" cy="118" rx="19" ry="4.5" fill="#93c5fd" stroke="#2563eb" stroke-width="1.6"/>
          <line x1="40" y1="12" x2="40" y2="5" stroke="#64748b" stroke-width="2.4" stroke-linecap="round"/>
          <circle cx="40" cy="4.5" r="3.8" fill="#3b82f6" stroke="#1d4ed8" stroke-width="1.2"/>
          <g class="qm-char-leg-l">
            <rect x="27" y="79" width="10" height="26" rx="3.5" fill="#1e40af"/>
            <rect x="23" y="102" width="16" height="12" rx="5" fill="#1d4ed8" stroke="#1e3a8a" stroke-width="1.4"/>
          </g>
          <g class="qm-char-leg-r">
            <rect x="43" y="79" width="10" height="26" rx="3.5" fill="#1e40af"/>
            <rect x="41" y="102" width="16" height="12" rx="5" fill="#1d4ed8" stroke="#1e3a8a" stroke-width="1.4"/>
          </g>
          <rect x="25" y="42" width="30" height="39" rx="9" fill="#f8fafc" stroke="#64748b" stroke-width="1.6"/>
          <rect x="26" y="55" width="28" height="26" rx="6" fill="#2563eb" stroke="#1d4ed8" stroke-width="1.5"/>
          <rect x="29" y="42" width="5" height="16" rx="2" fill="#3b82f6"/>
          <rect x="46" y="42" width="5" height="16" rx="2" fill="#3b82f6"/>
          <rect x="34" y="61" width="12" height="9" rx="2.5" fill="#60a5fa"/>
          <g class="qm-char-arm-l">
            <rect x="14" y="45" width="10" height="27" rx="5" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>
            <circle cx="19" cy="73" r="4.5" fill="#3b82f6"/>
          </g>
          <g class="qm-char-arm-r">
            <rect x="56" y="45" width="10" height="27" rx="5" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>
            <circle cx="61" cy="73" r="4.5" fill="#3b82f6"/>
          </g>
          <rect x="20" y="11" width="40" height="30" rx="14" fill="#ffffff" stroke="#64748b" stroke-width="1.8"/>
          <rect x="25" y="17" width="30" height="18" rx="8" fill="#0f172a"/>
          <ellipse cx="33" cy="25" rx="3.2" ry="3.6" fill="#38bdf8"/><circle cx="32" cy="23.5" r="1.2" fill="#ffffff"/><ellipse cx="47" cy="25" rx="3.2" ry="3.6" fill="#38bdf8"/><circle cx="46" cy="23.5" r="1.2" fill="#ffffff"/><path d="M27 19 L39 19" stroke="rgba(255,255,255,0.35)" stroke-width="1.6" stroke-linecap="round"/>
          <path d="M35 31 Q40 34 45 31" fill="none" stroke="#38bdf8" stroke-width="1.8" stroke-linecap="round"/>
        </svg>
      `;
    }

    if (charId === "connie") {
      return `
        <svg viewBox="0 0 80 128" width="${w}" height="${h}" aria-label="코니">
          <ellipse cx="40" cy="121" rx="22" ry="5" fill="rgba(15,23,42,0.18)"/>
          <ellipse cx="40" cy="118" rx="19" ry="4.5" fill="#fde047" stroke="#ca8a04" stroke-width="1.6"/>
          <path d="M24 44 L13 86 Q40 93 67 86 L56 44 Z" fill="#fef08a" stroke="#eab308" stroke-width="1.4"/>
          <circle cx="20" cy="72" r="1.8" fill="#ffffff"/>
          <circle cx="60" cy="68" r="1.8" fill="#ffffff"/>
          <g class="qm-char-leg-l">
            <rect x="30" y="80" width="7" height="25" rx="3.5" fill="#fde68a"/>
            <ellipse cx="33" cy="109" rx="7.5" ry="5" fill="#eab308" stroke="#a16207" stroke-width="1.3"/>
          </g>
          <g class="qm-char-leg-r">
            <rect x="43" y="80" width="7" height="25" rx="3.5" fill="#fde68a"/>
            <ellipse cx="47" cy="109" rx="7.5" ry="5" fill="#eab308" stroke="#a16207" stroke-width="1.3"/>
          </g>
          <path d="M27 43 L53 43 L59 83 L21 83 Z" fill="#facc15" stroke="#ca8a04" stroke-width="1.7"/>
          <circle cx="40" cy="54" r="3.5" fill="#fb7185"/>
          <g class="qm-char-arm-l">
            <path d="M26 47 L15 69" stroke="#fde68a" stroke-width="6.5" stroke-linecap="round"/>
          </g>
          <g class="qm-char-arm-r">
            <path d="M54 47 L65 69" stroke="#fde68a" stroke-width="6.5" stroke-linecap="round"/>
          </g>
          <circle cx="40" cy="24" r="16" fill="#a16207"/>
          <circle cx="40" cy="27" r="13.5" fill="#ffedd5" stroke="#d97706" stroke-width="1.4"/>
          <path d="M26 24 Q40 12 54 24 Q48 17 40 19 Q32 17 26 24 Z" fill="#a16207"/>
          <polygon points="53,11 55,16 60,16 56,19 58,24 53,21 48,24 50,19 46,16 51,16" fill="#fde047" stroke="#ca8a04" stroke-width="1"/>
          <ellipse cx="35" cy="27" rx="2.6" ry="3" fill="#1e293b"/><circle cx="34.1" cy="25.8" r="1" fill="#ffffff"/><ellipse cx="45" cy="27" rx="2.6" ry="3" fill="#1e293b"/><circle cx="44.1" cy="25.8" r="1" fill="#ffffff"/><ellipse cx="30" cy="31" rx="2.3" ry="1.3" fill="rgba(244,63,94,0.32)"/><ellipse cx="50" cy="31" rx="2.3" ry="1.3" fill="rgba(244,63,94,0.32)"/>
          <path d="M36 33 Q40 36 44 33" fill="none" stroke="#e11d48" stroke-width="1.7" stroke-linecap="round"/>
        </svg>
      `;
    }

    if (charId === "charty") {
      return `
        <svg viewBox="0 0 80 128" width="${w}" height="${h}" aria-label="차티">
          <ellipse cx="40" cy="121" rx="22" ry="5" fill="rgba(15,23,42,0.18)"/>
          <ellipse cx="40" cy="118" rx="19" ry="4.5" fill="#86efac" stroke="#16a34a" stroke-width="1.6"/>
          <path d="M23 43 L14 84 L64 84 L55 43 Z" fill="#22c55e" stroke="#15803d" stroke-width="1.5"/>
          <g class="qm-char-leg-l">
            <rect x="29" y="79" width="8" height="26" rx="3.5" fill="#334155"/>
            <rect x="25" y="103" width="14" height="10" rx="4.5" fill="#14532d"/>
          </g>
          <g class="qm-char-leg-r">
            <rect x="43" y="79" width="8" height="26" rx="3.5" fill="#334155"/>
            <rect x="41" y="103" width="14" height="10" rx="4.5" fill="#14532d"/>
          </g>
          <rect x="27" y="43" width="26" height="38" rx="8" fill="#16a34a" stroke="#14532d" stroke-width="1.5"/>
          <polygon points="40,43 35,55 45,55" fill="#fef9c3"/>
          <g class="qm-char-arm-l">
            <path d="M27 48 L15 69" stroke="#22c55e" stroke-width="6.5" stroke-linecap="round"/>
          </g>
          <g class="qm-char-arm-r">
            <path d="M53 48 L63 62" stroke="#22c55e" stroke-width="6.5" stroke-linecap="round"/>
            <line x1="63" y1="62" x2="67" y2="51" stroke="#78350f" stroke-width="3.2" stroke-linecap="round"/>
            <circle cx="68" cy="43" r="8.5" fill="#bae6fd" stroke="#475569" stroke-width="2.5"/>
            <path d="M64 40 Q66 37 70 38" fill="none" stroke="#ffffff" stroke-width="1.5" stroke-linecap="round"/>
          </g>
          <circle cx="40" cy="27" r="13.5" fill="#ffedd5" stroke="#d97706" stroke-width="1.4"/>
          <path d="M24 20 Q40 7 56 20 Z" fill="#15803d" stroke="#14532d" stroke-width="1.5"/>
          <ellipse cx="40" cy="20" rx="19" ry="3.8" fill="#16a34a" stroke="#14532d" stroke-width="1.3"/>
          <ellipse cx="35" cy="27" rx="2.5" ry="2.9" fill="#1e293b"/><circle cx="34.2" cy="25.9" r="0.95" fill="#ffffff"/><ellipse cx="45" cy="27" rx="2.5" ry="2.9" fill="#1e293b"/><circle cx="44.2" cy="25.9" r="0.95" fill="#ffffff"/>
          <path d="M36 33 Q40 36 44 33" fill="none" stroke="#9a3412" stroke-width="1.7" stroke-linecap="round"/>
        </svg>
      `;
    }

    if (charId === "magi") {
      return `
        <svg viewBox="0 0 80 128" width="${w}" height="${h}" aria-label="매지">
          <ellipse cx="40" cy="121" rx="22" ry="5" fill="rgba(15,23,42,0.18)"/>
          <ellipse cx="40" cy="118" rx="19" ry="4.5" fill="#c4b5fd" stroke="#7c3aed" stroke-width="1.6"/>
          <g class="qm-char-leg-l">
            <rect x="30" y="82" width="7" height="23" rx="3" fill="#4c1d95"/>
            <ellipse cx="33" cy="109" rx="7.5" ry="5" fill="#5b21b6"/>
          </g>
          <g class="qm-char-leg-r">
            <rect x="43" y="82" width="7" height="23" rx="3" fill="#4c1d95"/>
            <ellipse cx="47" cy="109" rx="7.5" ry="5" fill="#5b21b6"/>
          </g>
          <path d="M26 43 L54 43 L60 88 L20 88 Z" fill="#7c3aed" stroke="#4c1d95" stroke-width="1.7"/>
          <rect x="25" y="61" width="30" height="4.5" fill="#fde047"/>
          <g class="qm-char-arm-l">
            <path d="M26 48 L15 68" stroke="#8b5cf6" stroke-width="6.5" stroke-linecap="round"/>
          </g>
          <g class="qm-char-arm-r">
            <path d="M54 48 L65 62" stroke="#8b5cf6" stroke-width="6.5" stroke-linecap="round"/>
            <line x1="66" y1="88" x2="66" y2="39" stroke="#92400e" stroke-width="3" stroke-linecap="round"/>
            <polygon points="66,29 68,35 74,35 69,38 71,44 66,41 61,44 63,38 58,35 64,35" fill="#fde047" stroke="#ca8a04" stroke-width="1.1"/>
          </g>
          <circle cx="40" cy="29" r="13" fill="#ffedd5" stroke="#d97706" stroke-width="1.4"/>
          <ellipse cx="35.5" cy="29" rx="2.5" ry="2.9" fill="#1e293b"/><circle cx="34.7" cy="27.9" r="0.95" fill="#ffffff"/><ellipse cx="44.5" cy="29" rx="2.5" ry="2.9" fill="#1e293b"/><circle cx="43.7" cy="27.9" r="0.95" fill="#ffffff"/><ellipse cx="31" cy="33" rx="2.2" ry="1.2" fill="rgba(244,63,94,0.28)"/><ellipse cx="49" cy="33" rx="2.2" ry="1.2" fill="rgba(244,63,94,0.28)"/>
          <path d="M36 35 Q40 37 44 35" fill="none" stroke="#9333ea" stroke-width="1.7" stroke-linecap="round"/>
          <ellipse cx="40" cy="19" rx="20" ry="4" fill="#6d28d9" stroke="#4c1d95" stroke-width="1.4"/>
          <path d="M25 19 L40 2 L55 19 Z" fill="#7c3aed" stroke="#4c1d95" stroke-width="1.5"/>
          <circle cx="40" cy="10" r="2" fill="#fde047"/>
          <circle cx="35" cy="15" r="1.5" fill="#fde047"/>
          <circle cx="45" cy="15" r="1.5" fill="#fde047"/>
        </svg>
      `;
    }

    return `
      <svg viewBox="0 0 80 128" width="${w}" height="${h}" aria-label="루나">
        <ellipse cx="40" cy="121" rx="22" ry="5" fill="rgba(15,23,42,0.18)"/>
        <ellipse cx="40" cy="118" rx="19" ry="4.5" fill="#fdba74" stroke="#ea580c" stroke-width="1.6"/>
        <rect x="20" y="43" width="40" height="28" rx="8" fill="#94a3b8" stroke="#475569" stroke-width="1.4"/>
        <g class="qm-char-leg-l">
          <rect x="28" y="79" width="9" height="26" rx="4" fill="#ea580c"/>
          <rect x="24" y="102" width="15" height="11" rx="5" fill="#c2410c" stroke="#7c2d12" stroke-width="1.3"/>
        </g>
        <g class="qm-char-leg-r">
          <rect x="43" y="79" width="9" height="26" rx="4" fill="#ea580c"/>
          <rect x="41" y="102" width="15" height="11" rx="5" fill="#c2410c" stroke="#7c2d12" stroke-width="1.3"/>
        </g>
        <rect x="25" y="42" width="30" height="39" rx="10" fill="#f97316" stroke="#c2410c" stroke-width="1.6"/>
        <rect x="33" y="51" width="14" height="11" rx="3" fill="#e2e8f0" stroke="#64748b" stroke-width="1.2"/>
        <circle cx="37" cy="56.5" r="2" fill="#22c55e"/>
        <circle cx="43" cy="56.5" r="2" fill="#38bdf8"/>
        <g class="qm-char-arm-l">
          <path d="M25 48 L15 69" stroke="#fb923c" stroke-width="6.5" stroke-linecap="round"/>
          <circle cx="15" cy="70" r="4" fill="#f8fafc" stroke="#64748b" stroke-width="1.2"/>
        </g>
        <g class="qm-char-arm-r">
          <path d="M55 48 L66 36" stroke="#fb923c" stroke-width="6.5" stroke-linecap="round"/>
          <circle cx="67" cy="35" r="4" fill="#f8fafc" stroke="#64748b" stroke-width="1.2"/>
        </g>
        <circle cx="40" cy="24" r="13" fill="#ffedd5"/>
        <ellipse cx="35.5" cy="24" rx="2.5" ry="2.9" fill="#1e293b"/><circle cx="34.7" cy="22.9" r="0.95" fill="#ffffff"/><ellipse cx="44.5" cy="24" rx="2.5" ry="2.9" fill="#1e293b"/><circle cx="43.7" cy="22.9" r="0.95" fill="#ffffff"/>
        <path d="M36 30 Q40 33 44 30" fill="none" stroke="#ea580c" stroke-width="1.7" stroke-linecap="round"/>
        <circle cx="40" cy="24" r="18.5" fill="rgba(186,230,253,0.34)" stroke="#f97316" stroke-width="2.2"/>
        <path d="M27 16 Q31 11 37 10" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round"/>
      </svg>
    `;
  }

  const CHARACTER_ROSTER = [
    { id: "bitty", name: "비티 (Bitty)", title: "꼬마 퀀트 로봇", theme: "blue" },
    { id: "connie", name: "코니 (Connie)", title: "코인 요정", theme: "yellow" },
    { id: "charty", name: "차티 (Charty)", title: "차트 탐정", theme: "green" },
    { id: "magi", name: "매지 (Magi)", title: "데이터 마법사", theme: "purple" },
    { id: "luna", name: "루나 (Luna)", title: "우주 개척자", theme: "orange" },
  ];

  const SECTOR_GROUPS = {
    blue: { label: "블루 섹터 (AI·로봇)", tileIds: [1, 3, 5] },
    green: { label: "그린 섹터 (친환경·에너지)", tileIds: [7, 9, 11] },
    yellow: { label: "옐로우 섹터 (우주·모빌리티)", tileIds: [13, 15, 17] },
    pink: { label: "핑크 섹터 (바이오·푸드)", tileIds: [19, 21, 23] },
  };

  // =========================================================================
  // Web Audio API 사운드 매니저 (124 BPM 32마디 ABCA' 퓨전 신스팝/칩튠 + 4종 SFX)
  // =========================================================================
  const QuantMarbleSound = (function () {
    let ctx = null;
    let bgmTimer = null;
    let stepIdx = 0; // 0..127 (32 phrases/bars)
    let bgmEnabled = false;
    let sfxEnabled = true;

    // G Major 8마디 A 파트 플럭 신스 멜로디 (Hz)
    const A_MEL = [
      392.0, 493.88, 587.33, 783.99,  659.25, 587.33, 493.88, 392.0,
      440.0, 523.25, 659.25, 587.33,  587.33, 493.88, 440.0, 392.0,
      392.0, 493.88, 587.33, 783.99,  880.0, 783.99, 659.25, 587.33,
      523.25, 587.33, 659.25, 740.0,  783.99, 0, 783.99, 0,
    ];
    const A_BASS = [
      98.0, 196.0, 98.0, 196.0,   146.83, 293.66, 146.83, 293.66,
      164.81, 329.63, 164.81, 329.63, 130.81, 261.63, 146.83, 293.66,
      98.0, 196.0, 98.0, 196.0,   164.81, 329.63, 130.81, 261.63,
      146.83, 293.66, 146.83, 293.66, 98.0, 0, 146.83, 0,
    ];

    // B 파트 발전부 (아르페지오 분산화음 + 역동적 신스)
    const B_MEL = [
      659.25, 0, 783.99, 880.0,   783.99, 0, 659.25, 587.33,
      523.25, 0, 659.25, 783.99,  659.25, 0, 587.33, 523.25,
      587.33, 740.0, 880.0, 0,    783.99, 659.25, 587.33, 493.88,
      523.25, 587.33, 659.25, 740.0, 783.99, 880.0, 987.77, 0,
    ];
    const B_ARP = [
      329.63, 392.0, 493.88, 659.25,  329.63, 392.0, 493.88, 659.25,
      261.63, 329.63, 392.0, 523.25,  261.63, 329.63, 392.0, 523.25,
      293.66, 369.99, 440.0, 587.33,  293.66, 369.99, 440.0, 587.33,
      392.0, 493.88, 587.33, 783.99,  293.66, 369.99, 440.0, 587.33,
    ];

    // C 파트 브릿지 (E minor -> C Major 몽환적 패드 + 벨)
    const C_MEL = [
      659.25, 783.99, 987.77, 0,  880.0, 783.99, 659.25, 0,
      587.33, 659.25, 783.99, 0,  659.25, 587.33, 493.88, 0,
      523.25, 659.25, 783.99, 0,  1046.5, 987.77, 783.99, 0,
      659.25, 587.33, 523.25, 587.33, 659.25, 0, 740.0, 0,
    ];
    const C_PAD = [
      164.81, 0, 0, 0,  196.0, 0, 0, 0,
      146.83, 0, 0, 0,  164.81, 0, 0, 0,
      130.81, 0, 0, 0,  164.81, 0, 0, 0,
      146.83, 0, 0, 0,  146.83, 0, 196.0, 0,
    ];

    function ensureCtx() {
      if (!ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        ctx = new AC();
      }
      if (ctx.state === "suspended") ctx.resume().catch(() => {});
      return ctx;
    }

    function playPluck(freq, dur, vol) {
      if (!freq) return;
      const c = ensureCtx();
      if (!c) return;
      const now = c.currentTime;
      const osc = c.createOscillator();
      const filter = c.createBiquadFilter();
      const gain = c.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(freq, now);

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(3400, now);
      filter.frequency.exponentialRampToValueAtTime(480, now + dur);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(vol || 0.065, now + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(c.destination);
      osc.start(now);
      osc.stop(now + dur + 0.02);
    }

    function playTone(freq, dur, type, vol, delay) {
      if (!freq) return;
      const c = ensureCtx();
      if (!c) return;
      const now = c.currentTime + (delay || 0);
      const osc = c.createOscillator();
      const gain = c.createGain();
      osc.type = type || "sine";
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(vol || 0.08, now + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      osc.connect(gain);
      gain.connect(c.destination);
      osc.start(now);
      osc.stop(now + dur + 0.02);
    }

    function playHiHat() {
      const c = ensureCtx();
      if (!c) return;
      const bufSize = Math.floor(c.sampleRate * 0.04);
      const buf = c.createBuffer(1, bufSize, c.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < bufSize; i += 1) data[i] = (Math.random() * 2 - 1) * (1 - i / bufSize);
      const srcNode = c.createBufferSource();
      srcNode.buffer = buf;
      const hp = c.createBiquadFilter();
      hp.type = "highpass";
      hp.frequency.setValueAtTime(6500, c.currentTime);
      const gain = c.createGain();
      gain.gain.setValueAtTime(0.045, c.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, c.currentTime + 0.04);
      srcNode.connect(hp);
      hp.connect(gain);
      gain.connect(c.destination);
      srcNode.start();
    }

    let trackIdx = 0;
    const TRACK_NAMES = ["미래도시", "사이버스윙", "퀀트벨", "밸류업랠리"];
    const EXTRA_TRACKS = [
      {
        mel: [349.23, 0, 440, 523.25, 698.46, 0, 587.33, 523.25, 440, 466.16, 587.33, 0, 523.25, 440, 392, 349.23,
              349.23, 440, 523.25, 698.46, 783.99, 698.46, 587.33, 523.25, 466.16, 523.25, 587.33, 659.25, 698.46, 0, 698.46, 0],
        bass: [174.61, 0, 261.63, 0, 146.83, 0, 220, 0, 116.54, 0, 196, 0, 130.81, 0, 174.61, 0,
               174.61, 0, 261.63, 0, 146.83, 0, 220, 0, 116.54, 0, 130.81, 0, 174.61, 0, 174.61, 0]
      },
      {
        mel: [587.33, 659.25, 698.46, 0, 880, 783.99, 698.46, 0, 523.25, 587.33, 659.25, 0, 587.33, 523.25, 440, 0,
              466.16, 587.33, 698.46, 0, 880, 783.99, 659.25, 0, 587.33, 523.25, 440, 523.25, 587.33, 0, 659.25, 0],
        bass: [146.83, 0, 0, 0, 116.54, 0, 0, 0, 130.81, 0, 0, 0, 110, 0, 0, 0,
               116.54, 0, 0, 0, 130.81, 0, 0, 0, 146.83, 0, 0, 0, 110, 0, 146.83, 0]
      },
      {
        mel: [523.25, 659.25, 783.99, 1046.5, 987.77, 880, 783.99, 659.25, 587.33, 659.25, 783.99, 880, 783.99, 0, 659.25, 0,
              523.25, 659.25, 783.99, 1046.5, 1174.66, 1046.5, 987.77, 880, 783.99, 880, 987.77, 1046.5, 1046.5, 0, 1046.5, 0],
        bass: [130.81, 261.63, 130.81, 261.63, 164.81, 329.63, 164.81, 329.63, 146.83, 293.66, 196, 392, 130.81, 261.63, 196, 392,
               130.81, 261.63, 174.61, 349.23, 196, 392, 164.81, 329.63, 146.83, 293.66, 196, 392, 130.81, 0, 130.81, 0]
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
      const pane = document.getElementById("paneQuantMarble");
      if (pane && pane.style.display === "none") return;

      const pos = stepIdx % 128;
      const local = pos % 32;

      if (trackIdx === 0) {
        if (pos < 32) {
          if (A_MEL[local]) playPluck(A_MEL[local], 0.2, 0.06);
          if (A_BASS[local]) playTone(A_BASS[local], 0.19, "triangle", 0.055, 0);
        } else if (pos < 64) {
          if (B_MEL[local]) playPluck(B_MEL[local], 0.18, 0.062);
          if (B_ARP[local]) playTone(B_ARP[local], 0.14, "square", 0.022, 0);
          if (local % 2 === 1) playHiHat();
        } else if (pos < 96) {
          if (C_MEL[local]) {
            playTone(C_MEL[local], 0.42, "sine", 0.065, 0);
            playTone(C_MEL[local] * 2, 0.22, "sine", 0.018, 0);
          }
          if (C_PAD[local]) {
            playTone(C_PAD[local], 0.72, "triangle", 0.045, 0);
            playTone(C_PAD[local] * 1.5, 0.72, "sine", 0.028, 0);
          }
        } else {
          if (A_MEL[local]) {
            playPluck(A_MEL[local], 0.2, 0.062);
            playTone(A_MEL[local] * 2, 0.18, "sine", 0.026, 0);
          }
          if (A_BASS[local]) playTone(A_BASS[local], 0.19, "triangle", 0.06, 0);
          playHiHat();
        }
      } else {
        const tr = EXTRA_TRACKS[trackIdx - 1];
        if (tr.mel[local]) {
          playPluck(tr.mel[local], 0.2, 0.062);
          if (pos >= 64) playTone(tr.mel[local] * 2, 0.16, "sine", 0.022, 0);
        }
        if (tr.bass[local]) playTone(tr.bass[local], 0.2, "triangle", 0.052, 0);
        if (trackIdx === 3 || (trackIdx === 1 && local % 2 === 1)) playHiHat();
      }

      stepIdx = (stepIdx + 1) % 128;
    }

    function startBgm() {
      if (bgmTimer) return;
      ensureCtx();
      bgmEnabled = true;
      // 124 BPM 8분음표 = 60000 / 124 / 2 ≈ 242ms
      bgmTimer = setInterval(tickBgm, 242);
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

    // SFX 1: 3D 주사위 굴러가는 타격음
    function playDice3D() {
      if (!sfxEnabled) return;
      [0, 0.07, 0.15, 0.24, 0.34].forEach((d, i) => {
        playTone(190 + i * 28, 0.045, "triangle", 0.11, d);
      });
    }

    // SFX 2: 전신 캐릭터 점프 효과음
    function playJumpHop() {
      if (!sfxEnabled) return;
      const c = ensureCtx();
      if (!c) return;
      const now = c.currentTime;
      const osc = c.createOscillator();
      const gain = c.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(340, now);
      osc.frequency.exponentialRampToValueAtTime(680, now + 0.09);
      gain.gain.setValueAtTime(0.09, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
      osc.connect(gain);
      gain.connect(c.destination);
      osc.start(now);
      osc.stop(now + 0.11);
    }

    // SFX 3: 주식 매수/매도 체결음 ("삐빅-짤랑!")
    function playTradeDing() {
      if (!sfxEnabled) return;
      playTone(880, 0.06, "square", 0.055, 0);
      playTone(1174.66, 0.06, "square", 0.055, 0.065);
      playTone(1567.98, 0.22, "sine", 0.15, 0.13);
    }

    // SFX 4: 섹터 독점 달성 팡파르
    function playMonopolyFanfare() {
      if (!sfxEnabled) return;
      playTone(392.0, 0.12, "sawtooth", 0.07, 0);
      playTone(493.88, 0.12, "sawtooth", 0.07, 0.1);
      playTone(587.33, 0.14, "sawtooth", 0.07, 0.2);
      playTone(783.99, 0.45, "sine", 0.16, 0.3);
      playTone(987.77, 0.45, "sine", 0.12, 0.3);
    }

    return {
      toggleBgm,
      stopBgm,
      toggleSfx,
      isBgmOn: () => bgmEnabled,
      nextTrack,
      getTrackLabel,
      isSfxOn: () => sfxEnabled,
      playDice3D,
      playJumpHop,
      playTradeDing,
      playMonopolyFanfare,
    };
  })();

  function shuffleQmChoices(correct, wrongs) {
    return [
      { label: correct, isCorrect: true },
      ...wrongs.map((w) => ({ label: w, isCorrect: false })),
    ].sort(() => Math.random() - 0.5);
  }

  // 2022 개정 교육과정(초등 5·6학년 수학·사회) 융합 미션 24종
  const QUANT_QUIZ_BANK = [
    // 1) 초등 수학 - 비와 비율 (백분율) (6종)
    () => ({
      category: "초등 수학 · 비와 비율 (백분율)",
      question: "1,000원짜리 알파로봇 주식이 30% 상승했습니다. 오른 금액은 얼마일까요?",
      choices: shuffleQmChoices("300원", ["130원", "700원"]),
      explanation: "30%는 100분의 30(0.3)이에요! 1,000원 × 0.3 = 300원이 올랐습니다.",
    }),
    () => ({
      category: "초등 수학 · 비와 비율 (백분율)",
      question: "전체 투자금 5,000원 중 1,000원을 바이오 섹터에 투자했다면 투자 비율은 몇 %일까요?",
      choices: shuffleQmChoices("20%", ["10%", "25%"]),
      explanation: "1,000 ÷ 5,000 = 0.2이고, 백분율(%)로 바꾸면 0.2 × 100 = 20%입니다!",
    }),
    () => ({
      category: "초등 수학 · 비와 비율 (백분율)",
      question: "2,000원짜리 에코배터리 주식이 15% 올랐다면 현재 주가는 얼마일까요?",
      choices: shuffleQmChoices("2,300원", ["2,150원", "2,500원"]),
      explanation: "1,000원의 15%가 150원이므로 2,000원의 15%는 300원! 2,000 + 300 = 2,300원이에요.",
    }),
    () => ({
      category: "초등 수학 · 비와 비율 (백분율)",
      question: "기술 이용료 1,000원의 40% 할인 쿠폰을 사용한다면 내야 할 금액은 얼마일까요?",
      choices: shuffleQmChoices("600원", ["400원", "800원"]),
      explanation: "1,000원의 40%인 400원을 할인받으므로 1,000 - 400 = 600원만 내면 돼요!",
    }),
    () => ({
      category: "초등 수학 · 비와 비율 (백분율)",
      question: "전체 자산 10,000원 중 3,500원을 현금으로 남겼다면 현금 비율은 몇 %일까요?",
      choices: shuffleQmChoices("35%", ["30%", "65%"]),
      explanation: "3,500 ÷ 10,000 = 0.35이므로 백분율로 나타내면 35%입니다!",
    }),
    () => ({
      category: "초등 수학 · 비와 비율 (백분율)",
      question: "1,500원짜리 스페이스셔틀 주식이 20% 하락했다면 내린 금액은 얼마일까요?",
      choices: shuffleQmChoices("300원", ["200원", "450원"]),
      explanation: "1,500원의 10%는 150원, 따라서 20%는 150원 × 2 = 300원이 내렸어요.",
    }),

    // 2) 초등 수학 - 평균과 규칙과 대응 (6종)
    () => ({
      category: "초등 수학 · 평균과 규칙과 대응",
      question: "블루 섹터 3개 기업의 주가가 각각 800원, 1,000원, 1,200원입니다. 이 섹터의 평균 주가는 얼마일까요?",
      choices: shuffleQmChoices("1,000원", ["900원", "1,100원"]),
      explanation: "세 주가를 모두 더하면 3,000원! 기업 수 3으로 나누면 3,000 ÷ 3 = 1,000원이에요.",
    }),
    () => ({
      category: "초등 수학 · 평균과 규칙과 대응",
      question: "그린 섹터 3개 기업 주가가 1,100원, 1,300원, 1,500원일 때 평균 주가는 얼마일까요?",
      choices: shuffleQmChoices("1,300원", ["1,200원", "1,400원"]),
      explanation: "1,100 + 1,300 + 1,500 = 3,900원이고, 3으로 나누면 1,300원이 됩니다!",
    }),
    () => ({
      category: "초등 수학 · 평균과 규칙과 대응",
      question: "1라운드에 200원씩 오르는 기업은 5라운드 뒤에 모두 얼마가 오를까요?",
      choices: shuffleQmChoices("1,000원", ["800원", "1,200원"]),
      explanation: "라운드 수 × 200원 규칙이므로 5 × 200원 = 1,000원이 올라요!",
    }),
    () => ({
      category: "초등 수학 · 평균과 규칙과 대응",
      question: "3라운드마다 500원씩 배당을 주는 회사는 9라운드까지 총 얼마의 배당을 줄까요?",
      choices: shuffleQmChoices("1,500원", ["1,000원", "2,000원"]),
      explanation: "9라운드 안에는 3라운드가 3번(9 ÷ 3 = 3) 있으므로 500원 × 3 = 1,500원이에요!",
    }),
    () => ({
      category: "초등 수학 · 평균과 규칙과 대응",
      question: "4명의 플레이어 보유 현금이 1,000원, 2,000원, 3,000원, 2,000원이라면 평균 현금은 얼마일까요?",
      choices: shuffleQmChoices("2,000원", ["2,500원", "1,500원"]),
      explanation: "총합 8,000원을 4명으로 똑같이 나누면 8,000 ÷ 4 = 2,000원이 됩니다!",
    }),
    () => ({
      category: "초등 수학 · 평균과 규칙과 대응",
      question: "1주에 400원인 주식을 x주 샀을 때 내는 돈 y원의 대응 관계식으로 알맞은 것은?",
      choices: shuffleQmChoices("y = 400 × x", ["y = 400 + x", "y = 400 ÷ x"]),
      explanation: "주식 1주가 늘어날 때마다 400원씩 곱해지므로 y = 400 × x가 됩니다!",
    }),

    // 3) 초등 사회 - 경제 주체와 시장 가격 (6종)
    () => ({
      category: "초등 사회 · 경제 주체와 시장 가격",
      question: "기업이 이윤을 얻기 위해 새로운 기술을 개발하는 활동의 이름은 무엇일까요?",
      choices: shuffleQmChoices("기술 혁신 (기업가 정신)", ["단순 소비", "자급자족"]),
      explanation: "기업이 경쟁력을 높이고 새로운 가치를 만들기 위해 기술을 개발하는 것을 '기술 혁신'이라 해요!",
    }),
    () => ({
      category: "초등 사회 · 경제 주체와 시장 가격",
      question: "사고 싶어 하는 양(수요)이 물건의 양(공급)보다 많아지면 가격은 어떻게 변할까요?",
      choices: shuffleQmChoices("가격이 올라간다", ["가격이 내려간다", "변화가 없다"]),
      explanation: "물건보다 사고 싶은 사람이 많으면 서로 사려고 경쟁하기 때문에 가격이 올라가요!",
    }),
    () => ({
      category: "초등 사회 · 경제 주체와 시장 가격",
      question: "물건을 만들어 팔고 가계에 일자리와 월급을 제공하는 경제 주체는 누구일까요?",
      choices: shuffleQmChoices("기업", ["가계", "소비자"]),
      explanation: "기업은 생산 활동을 통해 이윤을 추구하고, 가계에 일자리를 제공하는 역할을 합니다.",
    }),
    () => ({
      category: "초등 사회 · 경제 주체와 시장 가격",
      question: "일해서 소득을 얻고, 그 돈으로 필요한 물건을 소비하는 경제 주체는 누구일까요?",
      choices: shuffleQmChoices("가계", ["기업", "중앙은행"]),
      explanation: "가계는 생산 활동에 참여해 임금을 받고, 생활에 필요한 재화와 서비스를 소비해요.",
    }),
    () => ({
      category: "초등 사회 · 경제 주체와 시장 가격",
      question: "자원은 한정되어 있는데 인간의 욕구는 끝이 없어 선택해야 하는 문제를 무엇이라 할까요?",
      choices: shuffleQmChoices("희소성", ["대량생산", "무상공급"]),
      explanation: "돈과 자원이 한정되어 있어 우선순위를 정해 선택해야 하는 성질이 '희소성'이에요.",
    }),
    () => ({
      category: "초등 사회 · 경제 주체와 시장 가격",
      question: "시장에 물건(공급)이 너무 많이 남아돌아 안 팔릴 때 가격은 보통 어떻게 변할까요?",
      choices: shuffleQmChoices("가격이 내려간다", ["가격이 2배로 뛴다", "가격이 멈춘다"]),
      explanation: "남아도는 물건을 팔기 위해 판매자들이 가격을 낮추면서 시장 가격이 내려가요!",
    }),

    // 4) 초등 사회 - 세계화와 무역 (6종)
    () => ({
      category: "초등 사회 · 세계화와 무역",
      question: "우리나라 로봇 기업이 미국에 로봇을 수출할 때, 달러 환율이 오르면 기업이 원화로 바꾸어 받는 돈은 어떻게 될까요?",
      choices: shuffleQmChoices("더 많아진다", ["더 적어진다", "항상 똑같다"]),
      explanation: "1달러가 1,000원에서 1,200원으로 오르면 같은 1달러를 벌어도 원화로 바꿀 때 더 많은 돈을 받아요!",
    }),
    () => ({
      category: "초등 사회 · 세계화와 무역",
      question: "나라와 나라 사이에 물건이나 서비스를 사고파는 경제 활동을 무엇이라 할까요?",
      choices: shuffleQmChoices("무역", ["저축", "세금"]),
      explanation: "국가 간에 필요한 물건과 기술을 서로 사고파는 활동을 '무역'이라고 합니다.",
    }),
    () => ({
      category: "초등 사회 · 세계화와 무역",
      question: "우리나라가 외국보다 더 잘 만들 수 있는 물건에 집중해 생산하고 서로 교환하면 어떤 점이 좋을까요?",
      choices: shuffleQmChoices("서로 이익을 얻을 수 있다", ["물건 종류가 줄어든다", "모두 손해를 본다"]),
      explanation: "각 나라가 잘 만드는 물건을 전문적으로 생산해 무역하면 서로 더 큰 이익을 얻어요!",
    }),
    () => ({
      category: "초등 사회 · 세계화와 무역",
      question: "외국에서 들어오는 물건에 붙는 세금인 '관세'를 줄이거나 없애는 나라 간 약속은 무엇일까요?",
      choices: shuffleQmChoices("자유무역협정(FTA)", ["거래정지 명령", "보호무역 장벽"]),
      explanation: "FTA를 맺으면 관세가 낮아져 나라 간 무역이 더욱 활발해집니다.",
    }),
    () => ({
      category: "초등 사회 · 세계화와 무역",
      question: "달러 환율이 크게 내려 원화 가치가 높아지면(원화 강세), 해외 여행이나 외국 물건 사기는 어떨까요?",
      choices: shuffleQmChoices("더 유리해진다 (싸진다)", ["더 비싸진다", "불가능해진다"]),
      explanation: "원화의 힘이 세지면 같은 원화로 더 많은 달러를 바꿀 수 있어 수입과 해외여행이 유리해져요!",
    }),
    () => ({
      category: "초등 사회 · 세계화와 무역",
      question: "지구 반대편 나라의 원자재 부족 소식이 우리나라 주가에도 영향을 미치는 이유는 무엇 때문일까요?",
      choices: shuffleQmChoices("세계화로 경제가 연결되어 있어서", ["지구가 자전해서", "세금이 없어져서"]),
      explanation: "세계화로 여러 나라의 무역과 금융 시장이 긴밀하게 연결되어 있기 때문이에요!",
    }),
  ];

  function createQuantQuizInstance() {
    const picked = QUANT_QUIZ_BANK[Math.floor(Math.random() * QUANT_QUIZ_BANK.length)]();
    return {
      ...picked,
      selectedIdx: null,
      isCorrect: null,
      rewardClaimed: false,
    };
  }

  function createInitialMarbleTiles() {
    return [
      { id: 0, type: "corner", sub: "start", icon: "🚩", name: "출발 (월급날)", subText: "월급 +2,000원", price: 0 },
      { id: 1, type: "sector", netDemand: 0, lastDiff: 0, sector: "blue", sectorLabel: "AI·로봇", icon: "🤖", name: "알파로봇", price: 1000 },
      { id: 2, type: "chance", icon: "🔑", name: "황금열쇠", subText: "긴급 속보", price: 0 },
      { id: 3, type: "sector", netDemand: 0, lastDiff: 0, sector: "blue", sectorLabel: "AI·로봇", icon: "🧠", name: "딥마인드랩", price: 1200 },
      { id: 4, type: "exchange", icon: "📈", name: "증권거래소", subText: "자유 매매", price: 0 },
      { id: 5, type: "sector", netDemand: 0, lastDiff: 0, sector: "blue", sectorLabel: "AI·로봇", icon: "☁️", name: "코딩클라우드", price: 1400 },
      { id: 6, type: "corner", sub: "halt", icon: "⏸️", name: "거래정지 (무인도)", subText: "1턴 휴식", price: 0 },

      { id: 7, type: "sector", netDemand: 0, lastDiff: 0, sector: "green", sectorLabel: "친환경·에너지", icon: "☀️", name: "태양광발전소", price: 1100 },
      { id: 8, type: "chance", icon: "🔑", name: "황금열쇠", subText: "긴급 속보", price: 0 },
      { id: 9, type: "sector", netDemand: 0, lastDiff: 0, sector: "green", sectorLabel: "친환경·에너지", icon: "💧", name: "수소드림", price: 1300 },
      { id: 10, type: "tax", icon: "💸", name: "배당세 납부", subText: "-500원", price: 500 },
      { id: 11, type: "sector", netDemand: 0, lastDiff: 0, sector: "green", sectorLabel: "친환경·에너지", icon: "🔋", name: "에코배터리", price: 1500 },

      { id: 12, type: "corner", sub: "quiz", icon: "🧠", name: "퀀트 퀴즈 광장", subText: "보너스 미션", price: 0 },
      { id: 13, type: "sector", netDemand: 0, lastDiff: 0, sector: "yellow", sectorLabel: "우주·모빌리티", icon: "🚀", name: "스페이스셔틀", price: 1400 },
      { id: 14, type: "chance", icon: "🔑", name: "황금열쇠", subText: "긴급 속보", price: 0 },
      { id: 15, type: "sector", netDemand: 0, lastDiff: 0, sector: "yellow", sectorLabel: "우주·모빌리티", icon: "🚁", name: "하늘택시", price: 1600 },
      { id: 16, type: "exchange", icon: "📈", name: "증권거래소", subText: "자유 매매", price: 0 },
      { id: 17, type: "sector", netDemand: 0, lastDiff: 0, sector: "yellow", sectorLabel: "우주·모빌리티", icon: "🚗", name: "자율주행카", price: 1800 },
      { id: 18, type: "corner", sub: "forum", icon: "🌐", name: "글로벌 증시 포럼", subText: "세계여행 찬스", price: 0 },

      { id: 19, type: "sector", netDemand: 0, lastDiff: 0, sector: "pink", sectorLabel: "바이오·푸드", icon: "🌱", name: "스마트팜", price: 1200 },
      { id: 20, type: "chance", icon: "🔑", name: "황금열쇠", subText: "긴급 속보", price: 0 },
      { id: 21, type: "sector", netDemand: 0, lastDiff: 0, sector: "pink", sectorLabel: "바이오·푸드", icon: "💉", name: "미래백신", price: 1500 },
      { id: 22, type: "tax", icon: "💸", name: "배당세 납부", subText: "-500원", price: 500 },
      { id: 23, type: "sector", netDemand: 0, lastDiff: 0, sector: "pink", sectorLabel: "바이오·푸드", icon: "🍱", name: "우주식량연구소", price: 1700 },
    ];
  }

  const MIN_QM_GROUP = 2;
  const MAX_QM_GROUP = 5;

  const quantMarbleState = {
    initialized: false,
    screen: "lobby", // "lobby" | "solo" | "group_lobby" | "group_play"
    selectedSoloCharId: "bitty",
    showSoloPickModal: false,
    tiles: createInitialMarbleTiles(),
    players: [],
    turnIndex: 0,
    round: 1,
    finished: false,
    finishReason: "",
    barAnimReady: false,
    busy: false,
    diceVal: 1,
    spinCount: 0,
    cubeTransform: "rotateX(0deg) rotateY(0deg) rotateZ(0deg)",
    jumpingPlayerId: null,
    noticeBanner: "🎲 내 차례예요! [주사위 굴리기]를 눌러 미래 기업 대탐험을 시작하세요!",
    logs: [],
    activeModal: null, // { mode: "world_travel" }
    modalResolver: null,
    group: {
      code: "",
      isHost: false,
      joined: false,
      copied: false,
      statusMsg: "",
      errorMsg: "",
      members: [],
      channel: null,
      status: "waiting",
    },
  };

  function getAuthUserInfo() {
    const user = window.sbUser || null;
    if (!user) return { loggedIn: false, id: "", name: "나 (꼬마 퀀트)" };
    const meta = user.user_metadata || {};
    const name =
      (meta.full_name && String(meta.full_name).trim()) ||
      (meta.name && String(meta.name).trim()) ||
      (user.email ? String(user.email).split("@")[0] : "나 (꼬마 퀀트)");
    return { loggedIn: true, id: user.id, name };
  }

  function createInitialPlayers() {
    const prof = getAuthUserInfo();
    const myChar = CHARACTER_ROSTER.find((c) => c.id === quantMarbleState.selectedSoloCharId) || CHARACTER_ROSTER[0];
    const others = CHARACTER_ROSTER.filter((c) => c.id !== myChar.id);
    const ordered = [myChar, ...others];
    return ordered.map((ch, idx) => ({
      id: `p${idx + 1}`,
      charId: ch.id,
      theme: ch.theme,
      name: idx === 0 && prof.loggedIn ? `${prof.name} (${ch.name.split(" ")[0]})` : ch.name,
      role: idx === 0 ? `PLAYER · ${ch.title}` : `AI ${idx} · ${ch.title}`,
      isAi: idx !== 0,
      pos: 0,
      facing: 1,
      cash: 10000,
      stocks: {},
      monopolies: {},
      stockVal: 0,
      skipTurns: 0,
      shields: 0,
      quizCorrectCount: 0,
    }));
  }

  function formatWon(n) {
    return Number(n || 0).toLocaleString("ko-KR") + "원";
  }

  function addLog(msg) {
    quantMarbleState.logs.unshift(msg);
    if (quantMarbleState.logs.length > 10) quantMarbleState.logs.length = 10;
  }

  function sleep(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  function recalcAllPlayerStockValues() {
    quantMarbleState.players.forEach((p) => {
      p.stockVal = quantMarbleState.tiles.reduce((sum, t) => {
        if (t.type !== "sector") return sum;
        return sum + Number((p.stocks && p.stocks[t.id]) || 0) * Number(t.price || 0);
      }, 0);
    });
  }

  function getMajorShareholder(tileId) {
    let maxSh = 0;
    let leaders = [];
    quantMarbleState.players.forEach((p) => {
      const sh = Number((p.stocks && p.stocks[tileId]) || 0);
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

  function hasSectorMonopoly(player, sectorKey) {
    if (!player || !sectorKey || !SECTOR_GROUPS[sectorKey]) return false;
    return SECTOR_GROUPS[sectorKey].tileIds.every(
      (tid) => Number((player.stocks && player.stocks[tid]) || 0) >= 1
    );
  }

  function getTechFeeAmount(tile) {
    if (!tile || tile.type !== "sector") return 0;
    const major = getMajorShareholder(tile.id);
    if (!major) return 0;
    const mult = hasSectorMonopoly(major.owner, tile.sector) ? 2 : 1;
    const irMult = tile.irBoostMult ? Number(tile.irBoostMult) : 1;
    return Math.max(100, Math.round((tile.price * 0.3 * mult * irMult) / 100) * 100);
  }

  function isOneAwayFromSectorMonopoly(tile) {
    if (!tile || tile.type !== "sector" || !tile.sector || !SECTOR_GROUPS[tile.sector]) return false;
    const grp = SECTOR_GROUPS[tile.sector].tileIds;
    return quantMarbleState.players.some((p) => {
      if (Number((p.stocks && p.stocks[tile.id]) || 0) > 0) return false;
      const ownedInSector = grp.filter((tid) => Number((p.stocks && p.stocks[tid]) || 0) > 0).length;
      return ownedInSector === grp.length - 1;
    });
  }

  function rollQmDieWithGauge(zone) {
    if (zone === "low" && Math.random() < 0.78) return Math.floor(Math.random() * 2) + 1;
    if (zone === "mid" && Math.random() < 0.78) return Math.floor(Math.random() * 2) + 3;
    if (zone === "high" && Math.random() < 0.78) return Math.floor(Math.random() * 2) + 5;
    return Math.floor(Math.random() * 6) + 1;
  }

  function checkAndTriggerSectorMonopoly(player, sectorKey) {
    if (!player || !sectorKey || player.monopolies[sectorKey]) return;
    if (!hasSectorMonopoly(player, sectorKey)) return;

    player.monopolies[sectorKey] = true;
    const grp = SECTOR_GROUPS[sectorKey];
    grp.tileIds.forEach((tid) => {
      const tl = quantMarbleState.tiles[tid];
      if (tl) {
        tl.price = Math.round((tl.price * 1.2) / 100) * 100;
      }
    });
    recalcAllPlayerStockValues();
    QuantMarbleSound.playMonopolyFanfare();
    addLog(`👑 [섹터 포트폴리오 완성!] ${player.name} → ${grp.label} 주가 +20% 급등 & 기술 이용료 2배!`);
    quantMarbleState.noticeBanner = `🎉 ${player.name}님이 ${grp.label} 포트폴리오 완성! 주가 +20% 급등 & 이용료 2배!`;
  }

  function buyCompanyShares(player, tileId, count) {
    const tile = quantMarbleState.tiles[tileId];
    if (!tile || tile.type !== "sector" || count <= 0) return false;
    const totalCost = tile.price * count;
    if (player.cash < totalCost) return false;

    player.cash -= totalCost;
    player.stocks[tileId] = Number(player.stocks[tileId] || 0) + count;
    tile.netDemand = Number(tile.netDemand || 0) + count;
    if (tile.netDemand >= 2) {
      const surge = Math.floor(tile.netDemand / 2) * 100;
      tile.price += surge;
      tile.lastDiff = surge;
      tile.netDemand = tile.netDemand % 2;
    }
    recalcAllPlayerStockValues();
    if (!player.isAi) QuantMarbleSound.playTradeDing();
    addLog(`📈 ${player.name}: [${tile.name}] ${count}주 매수 (-${formatWon(totalCost)})`);
    checkAndTriggerSectorMonopoly(player, tile.sector);
    return true;
  }

  function sellCompanyShares(player, tileId, count) {
    const tile = quantMarbleState.tiles[tileId];
    if (!tile || tile.type !== "sector" || count <= 0) return false;
    if (Number((player.stocks && player.stocks[tileId]) || 0) < count) return false;

    const proceeds = tile.price * count;
    player.stocks[tileId] -= count;
    player.cash += proceeds;
    tile.netDemand = Number(tile.netDemand || 0) - count;
    if (tile.netDemand <= -2) {
      const drop = Math.floor(Math.abs(tile.netDemand) / 2) * 100;
      const oldP = tile.price;
      tile.price = Math.max(MIN_STOCK_PRICE, oldP - drop);
      tile.lastDiff = tile.price - oldP;
      tile.netDemand = -(Math.abs(tile.netDemand) % 2);
    }
    recalcAllPlayerStockValues();
    if (!player.isAi) QuantMarbleSound.playTradeDing();
    addLog(`💸 ${player.name}: [${tile.name}] ${count}주 매도 (+${formatWon(proceeds)})`);
    return true;
  }

  function adjustSectorPrices(sectorKey, pct) {
    const me = quantMarbleState.players[0];
    let myDropLoss = 0;
    quantMarbleState.tiles.forEach((t) => {
      if (t.type === "sector" && (!sectorKey || t.sector === sectorKey)) {
        const oldP = Number(t.price || 1000);
        const newP = Math.max(MIN_STOCK_PRICE, Math.round((oldP * (1 + pct)) / 100) * 100);
        t.price = newP;
        t.lastDiff = newP - oldP;
        if (pct < 0 && me && Number((me.stocks && me.stocks[t.id]) || 0) > 0) {
          myDropLoss += (oldP - newP) * Number(me.stocks[t.id]);
        }
      }
    });
    if (pct < 0 && myDropLoss > 0 && me && me.shields > 0) {
      me.shields -= 1;
      me.cash += myDropLoss;
      addLog(`🛡️ [주가 하락 방어권 발동!] 하락 손실 ${formatWon(myDropLoss)} 전액 보전! (남은 방어권 ${me.shields}장)`);
    }
    recalcAllPlayerStockValues();
  }

  // 황금열쇠(긴급 증시 속보) 카드 15종
  const GOLDEN_KEY_CARDS = [
    {
      icon: "🤖",
      tone: "up",
      title: "인공지능 로봇 경진대회 대성공!",
      desc: "블루 섹터(AI·로봇) 모든 기업 주가 +30% 상승!",
      apply: () => adjustSectorPrices("blue", 0.3),
    },
    {
      icon: "☀️",
      tone: "down",
      title: "태양풍 경보 발령!",
      desc: "우주·모빌리티(옐로우 섹터) 주가 -20% 일시 하락!",
      apply: () => adjustSectorPrices("yellow", -0.2),
    },
    {
      icon: "🎁",
      tone: "up",
      title: "긴급 배당 발표!",
      desc: "보유한 모든 주식 1주당 150원씩 특별 배당금 지급!",
      apply: (player) => {
        const totalSh = Object.values(player.stocks || {}).reduce((a, b) => a + Number(b || 0), 0);
        const bonus = totalSh * 150;
        player.cash += bonus;
        return `${player.name}님이 ${totalSh}주 × 150원 = +${formatWon(bonus)} 배당금을 받았어요!`;
      },
    },
    {
      icon: "🌱",
      tone: "up",
      title: "친환경 보조금 대폭 확대!",
      desc: "그린 섹터(친환경·에너지) 모든 기업 주가 +25% 상승!",
      apply: () => adjustSectorPrices("green", 0.25),
    },
    {
      icon: "🧬",
      tone: "up",
      title: "차세대 백신 & 우주 식량 개발 성공!",
      desc: "핑크 섹터(바이오·푸드) 모든 기업 주가 +25% 상승!",
      apply: () => adjustSectorPrices("pink", 0.25),
    },
    {
      icon: "🚀",
      tone: "up",
      title: "화성 탐사선 발사 대성공!",
      desc: "우주·모빌리티(옐로우 섹터) 모든 기업 주가 +30% 급등!",
      apply: () => adjustSectorPrices("yellow", 0.3),
    },
    {
      icon: "⚠️",
      tone: "down",
      title: "핵심 부품 공급 지연 소식!",
      desc: "블루 섹터(AI·로봇) 모든 기업 주가 -15% 일시 하락!",
      apply: () => adjustSectorPrices("blue", -0.15),
    },
    {
      icon: "🛢️",
      tone: "down",
      title: "전통 연료 가격 급락으로 투자 주춤!",
      desc: "그린 섹터(친환경·에너지) 주가 -15% 일시 하락!",
      apply: () => adjustSectorPrices("green", -0.15),
    },
    {
      icon: "🌾",
      tone: "up",
      title: "스마트팜 대풍년 뉴스!",
      desc: "핑크 섹터(바이오·푸드) 주가 +15% 상승!",
      apply: () => adjustSectorPrices("pink", 0.15),
    },
    {
      icon: "🎉",
      tone: "up",
      title: "글로벌 증시 대호황!",
      desc: "12개 모든 미래 기업 주가가 일제히 +10% 상승합니다!",
      apply: () => adjustSectorPrices(null, 0.1),
    },
    {
      icon: "📉",
      tone: "down",
      title: "깜짝 기준금리 인상 발표!",
      desc: "12개 모든 기업 주가가 일시적으로 -10% 하락합니다. (200원 하한선 보호)",
      apply: () => adjustSectorPrices(null, -0.1),
    },
    {
      icon: "🎓",
      tone: "up",
      title: "어린이 퀀트 장학금 지급!",
      desc: "모든 플레이어에게 특별 투자 지원금 +800원을 드립니다!",
      apply: () => {
        quantMarbleState.players.forEach((p) => { p.cash += 800; });
      },
    },
    {
      icon: "💎",
      tone: "up",
      title: "저평가 기업 깜짝 호재!",
      desc: "현재 주가가 가장 낮은 기업 1곳의 주가가 +400원 점프합니다!",
      apply: () => {
        const sectors = quantMarbleState.tiles.filter((t) => t.type === "sector").sort((a, b) => a.price - b.price);
        if (sectors[0]) {
          sectors[0].price += 400;
          sectors[0].lastDiff = 400;
          recalcAllPlayerStockValues();
          return `저평가 기업 [${sectors[0].name}] 주가 +400원 급등!`;
        }
      },
    },
    {
      icon: "🧪",
      tone: "down",
      title: "임상 시험 일정 연기 소문!",
      desc: "핑크 섹터(바이오·푸드) 주가가 -15% 하락합니다!",
      apply: () => adjustSectorPrices("pink", -0.15),
    },
    {
      icon: "🪙",
      tone: "up",
      title: "모범 투자자 세금 환급!",
      desc: "황금열쇠를 뽑은 플레이어에게 현금 +1,000원을 지급합니다!",
      apply: (player) => {
        player.cash += 1000;
      },
    },
  ];

  function applyDemandSupplyTick() {
    quantMarbleState.tiles.forEach((t) => {
      if (t.type !== "sector") return;
      const oldP = Number(t.price || 1000);
      const d = Number(t.netDemand || 0);
      let delta = 0;
      if (d > 0) {
        delta = Math.min(300, Math.ceil(d / 2) * 100);
      } else if (d < 0) {
        delta = -Math.min(300, Math.ceil(Math.abs(d) / 2) * 100);
      } else {
        // 거래가 없어도 약간의 시장 변동성(100원 단위)
        const r = Math.random();
        delta = r < 0.35 ? 100 : r < 0.7 ? -100 : 0;
      }
      const newP = Math.max(MIN_STOCK_PRICE, oldP + delta);
      t.price = newP;
      t.lastDiff = newP - oldP;
      t.netDemand = 0;
    });
    recalcAllPlayerStockValues();
  }

  function getQmInviteUrl(code) {
    return `${window.location.origin}/?quant_marble_room=${encodeURIComponent(code)}`;
  }

  function leaveQmGroupChannel() {
    if (quantMarbleState.group.channel && window.sbClient) {
      try { window.sbClient.removeChannel(quantMarbleState.group.channel); } catch (e) {}
    }
    quantMarbleState.group.channel = null;
    quantMarbleState.group.joined = false;
    quantMarbleState.group.members = [];
    quantMarbleState.group.status = "waiting";
    quantMarbleState.group.statusMsg = "";
    quantMarbleState.group.errorMsg = "";
    quantMarbleState.group.copied = false;
  }

  function broadcastQmState(eventName, extra) {
    const g = quantMarbleState.group;
    if (!g.channel) return;
    try {
      g.channel.send({
        type: "broadcast",
        event: eventName,
        payload: {
          status: g.status,
          tiles: quantMarbleState.tiles,
          players: quantMarbleState.players,
          turnIndex: quantMarbleState.turnIndex,
          round: quantMarbleState.round,
          finished: quantMarbleState.finished,
          finishReason: quantMarbleState.finishReason,
          noticeBanner: quantMarbleState.noticeBanner,
          logs: quantMarbleState.logs,
          ...(extra || {}),
        },
      });
    } catch (e) {}
  }

  async function syncQmPresence() {
    const g = quantMarbleState.group;
    const prof = getAuthUserInfo();
    if (!g.channel || !prof.id) return;
    const me = g.members.find((m) => m.userId === prof.id);
    if (!me) return;
    try { await g.channel.track(me); } catch (e) {}
  }

  async function animateRemoteQmDiceAndJump(payload) {
    if (!payload) return;
    const { turnIdx, rolled } = payload;
    const p = quantMarbleState.players[turnIdx];
    if (!p) return;
    quantMarbleState.busy = true;
    QuantMarbleSound.playDice3D();
    triggerQmDiceThrow(rolled);
    await sleep(1020);

    for (let s = 0; s < rolled; s += 1) {
      p.pos = (p.pos + 1) % TOTAL_TILES;
      p.facing = getFacingByPos(p.pos);
      quantMarbleState.jumpingPlayerId = p.id;
      QuantMarbleSound.playJumpHop();
      renderQuantMarbleUI();
      await sleep(230);
    }
    quantMarbleState.jumpingPlayerId = null;
    quantMarbleState.busy = false;
    renderQuantMarbleUI();
  }

  function connectQmRealtimeRoom(rawCode, isHost) {
    const code = String(rawCode || "").trim().toUpperCase();
    if (!code || code.length !== 6) {
      quantMarbleState.group.errorMsg = "6자리 방 코드(예: QM4821)를 정확히 입력해 주세요!";
      renderQuantMarbleUI();
      return;
    }
    const prof = getAuthUserInfo();
    if (!prof.loggedIn || !window.sbClient) {
      try { sessionStorage.setItem("qm_pending_room", code); } catch (e) {}
      quantMarbleState.group.code = code;
      quantMarbleState.group.errorMsg = `방(${code})에 입장하려면 먼저 Google 로그인을 해주세요!`;
      renderQuantMarbleUI();
      return;
    }

    leaveQmGroupChannel();
    const g = quantMarbleState.group;
    g.code = code;
    g.isHost = Boolean(isHost);
    g.joined = true;
    g.status = "waiting";

    const meMem = {
      userId: prof.id,
      nickname: prof.name,
      charId: isHost ? "bitty" : "",
      isReady: false,
      isHost: Boolean(isHost),
      joinedAt: new Date().toISOString(),
    };
    g.members = [meMem];
    g.statusMsg = isHost
      ? `방(${code})이 생성되었어요! QR코드나 링크를 친구들에게 공유해 주세요.`
      : `방(${code})에 입장했어요! 3.5등신 캐릭터를 고르고 [준비 완료]를 눌러 주세요.`;

    try { sessionStorage.removeItem("qm_pending_room"); } catch (e) {}

    const ch = window.sbClient.channel(`quant_marble_live_${code}`, {
      config: { presence: { key: prof.id } },
    });

    ch.on("presence", { event: "sync" }, () => {
      const st = ch.presenceState();
      const list = [];
      Object.keys(st).forEach((k) => {
        if (st[k] && st[k].length) list.push(st[k][0]);
      });
      list.sort((a, b) => String(a.joinedAt || "").localeCompare(String(b.joinedAt || "")));
      if (list.length > MAX_QM_GROUP && !list.slice(0, MAX_QM_GROUP).some((m) => m.userId === prof.id)) {
        leaveQmGroupChannel();
        g.errorMsg = `앗! 정원(최대 ${MAX_QM_GROUP}명)이 가득 찼어요.`;
        renderQuantMarbleUI();
        return;
      }
      if (list.length) {
        g.members = list;
        renderQuantMarbleUI();
      }
    });

    ch.on("broadcast", { event: "qm_state_sync" }, (msg) => {
      const p = msg && msg.payload;
      if (!p) return;
      if (Array.isArray(p.tiles)) quantMarbleState.tiles = p.tiles;
      if (Array.isArray(p.players)) quantMarbleState.players = p.players;
      if (typeof p.turnIndex === "number") quantMarbleState.turnIndex = p.turnIndex;
      if (typeof p.round === "number") quantMarbleState.round = p.round;
      if (typeof p.finished === "boolean") {
        const wasFin = quantMarbleState.finished;
        quantMarbleState.finished = p.finished;
        quantMarbleState.finishReason = p.finishReason || "";
        if (p.finished && !wasFin) triggerQmFinalAnimation();
      }
      if (p.noticeBanner) quantMarbleState.noticeBanner = p.noticeBanner;
      if (Array.isArray(p.logs)) quantMarbleState.logs = p.logs;
      if (p.status === "playing") {
        g.status = "playing";
        quantMarbleState.screen = "group_play";
      }
      renderQuantMarbleUI();
    });

    ch.on("broadcast", { event: "qm_dice_rolled" }, (msg) => {
      if (msg && msg.payload && msg.payload.rollerId !== prof.id) {
        animateRemoteQmDiceAndJump(msg.payload);
      }
    });

    ch.on("broadcast", { event: "qm_request_state" }, () => {
      if (g.isHost && g.status === "playing") broadcastQmState("qm_state_sync");
    });

    ch.subscribe(async (status) => {
      if (status === "SUBSCRIBED") {
        await ch.track(meMem);
        if (!isHost) ch.send({ type: "broadcast", event: "qm_request_state", payload: {} });
      }
    });

    g.channel = ch;
    renderQuantMarbleUI();
  }

  function startGroupQuantMarbleGame() {
    const g = quantMarbleState.group;
    if (!g.isHost || g.members.length < MIN_QM_GROUP || g.members.length > MAX_QM_GROUP) return;
    if (!g.members.every((m) => m.isReady && m.charId)) return;

    quantMarbleState.tiles = createInitialMarbleTiles();
    quantMarbleState.turnIndex = 0;
    quantMarbleState.round = 1;
    quantMarbleState.finished = false;
    quantMarbleState.finishReason = "";
    quantMarbleState.barAnimReady = false;
    quantMarbleState.busy = false;
    quantMarbleState.diceVal = 1;
    quantMarbleState.jumpingPlayerId = null;
    quantMarbleState.activeModal = null;
    quantMarbleState.cubeTransform = "rotateX(0deg) rotateY(0deg) rotateZ(0deg)";

    quantMarbleState.players = g.members.map((m) => {
      const ch = CHARACTER_ROSTER.find((c) => c.id === m.charId) || CHARACTER_ROSTER[0];
      return {
        id: m.userId,
        charId: ch.id,
        theme: ch.theme,
        name: m.nickname,
        role: `${m.isHost ? "방장" : "친구"} · ${ch.title}`,
        isAi: false,
        pos: 0,
        facing: 1,
        cash: 10000,
        stocks: {},
        monopolies: {},
        stockVal: 0,
        skipTurns: 0,
        shields: 0,
        quizCorrectCount: 0,
      };
    });

    const firstP = quantMarbleState.players[0];
    quantMarbleState.noticeBanner = `🎲 ${firstP.name}님 차례예요! 3D 주사위를 굴려 주세요.`;
    quantMarbleState.logs = [`🏁 모둠 퀀트 마블 시작! (${quantMarbleState.players.length}명 실시간 동기화)`];
    g.status = "playing";
    quantMarbleState.screen = "group_play";

    broadcastQmState("qm_state_sync");
    renderQuantMarbleUI();
  }

  function triggerQmFinalAnimation() {
    quantMarbleState.barAnimReady = false;
    QuantMarbleSound.playMonopolyFanfare();
    setTimeout(() => {
      quantMarbleState.barAnimReady = true;
      renderQuantMarbleUI();
    }, 90);
  }

  function checkQmBankruptcy() {
    recalcAllPlayerStockValues();
    const broke = quantMarbleState.players.find((p) => p.cash <= 0 && p.stockVal <= 0);
    if (broke) {
      quantMarbleState.finished = true;
      quantMarbleState.finishReason = `${broke.name}님이 파산하여 게임이 종료되었습니다!`;
      addLog(`💥 ${quantMarbleState.finishReason}`);
      triggerQmFinalAnimation();
      return true;
    }
    return false;
  }

  function finishQmByTurns() {
    quantMarbleState.finished = true;
    quantMarbleState.finishReason = `${MAX_TURNS}턴 미래 기업 대탐험이 모두 종료되었습니다!`;
    addLog(`🏁 ${quantMarbleState.finishReason}`);
    triggerQmFinalAnimation();
  }

  function resetQuantMarble() {
    if (quantMarbleState.modalResolver) {
      quantMarbleState.modalResolver();
      quantMarbleState.modalResolver = null;
    }
    quantMarbleState.activeModal = null;
    quantMarbleState.tiles = createInitialMarbleTiles();
    quantMarbleState.players = createInitialPlayers();
    quantMarbleState.turnIndex = 0;
    quantMarbleState.round = 1;
    quantMarbleState.finished = false;
    quantMarbleState.finishReason = "";
    quantMarbleState.barAnimReady = false;
    quantMarbleState.busy = false;
    quantMarbleState.diceVal = 1;
    quantMarbleState.jumpingPlayerId = null;
    quantMarbleState.cubeTransform = "rotateX(0deg) rotateY(0deg) rotateZ(0deg)";
    quantMarbleState.noticeBanner = "🎲 내 차례예요! [주사위 굴리기]를 눌러 모험을 시작하세요!";
    quantMarbleState.logs = ["🏁 퀀트 마블이 시작되었습니다! 5명의 SD 피규어가 출발 칸에 모였습니다."];
    renderQuantMarbleUI();
  }

  function openMarbleModal(data) {
    return new Promise((resolve) => {
      quantMarbleState.activeModal = data;
      quantMarbleState.modalResolver = resolve;
      renderQuantMarbleUI();
    });
  }

  function closeMarbleModal() {
    quantMarbleState.activeModal = null;
    const res = quantMarbleState.modalResolver;
    quantMarbleState.modalResolver = null;
    if (quantMarbleState.screen === "group_play") broadcastQmState("qm_state_sync");
    renderQuantMarbleUI();
    if (typeof res === "function") res();
  }

  async function handleLanding(player) {
    const tile = quantMarbleState.tiles[player.pos];
    if (!tile) return;

    if (tile.type === "sector") {
      // 1) 다른 플레이어가 최대 주주인 경우 기술 이용료(30%, 섹터 독점 시 2배) 지불
      const major = getMajorShareholder(tile.id);
      if (major && major.owner.id !== player.id) {
        const fee = getTechFeeAmount(tile);
        const paid = Math.min(player.cash, fee);
        player.cash -= paid;
        major.owner.cash += paid;
        const isDouble = hasSectorMonopoly(major.owner, tile.sector);
        addLog(
          `💸 ${player.name}: ${major.owner.name}(👑최대주주)에게 [${tile.name}] 기술 이용료 -${formatWon(paid)}${
            isDouble ? " (독점 2배!)" : ""
          }`
        );
        quantMarbleState.noticeBanner = `💸 ${player.name}님이 ${tile.name} 기술 이용료 ${formatWon(paid)}을 지불했어요!`;
        renderQuantMarbleUI();
      }

      // 2) 주식 매수하기 (1~3주)
      if (!player.isAi) {
        await openMarbleModal({ mode: "buy_stock", tileId: tile.id });
      } else {
        const maxBuy = Math.min(2, Math.floor(Math.max(0, player.cash - 400) / tile.price));
        if (maxBuy >= 1) {
          buyCompanyShares(player, tile.id, maxBuy);
        }
      }
      return;
    }

    if (tile.type === "exchange") {
      if (!player.isAi) {
        await openMarbleModal({ mode: "exchange", tileId: tile.id });
      } else {
        const sectorTiles = quantMarbleState.tiles.filter((t) => t.type === "sector" && t.price + 500 <= player.cash);
        if (sectorTiles.length) {
          const pick = sectorTiles[Math.floor(Math.random() * sectorTiles.length)];
          buyCompanyShares(player, pick.id, 1);
        }
      }
      return;
    }

    if (tile.sub === "halt") {
      player.skipTurns = 1;
      quantMarbleState.noticeBanner = `⏸️ ${player.name}: 거래정지(무인도)에 도착해 다음 1턴 쉬어갑니다!`;
      addLog(`⏸️ ${player.name}: 거래정지(무인도) 도착 → 다음 1턴 휴식`);
    } else if (tile.sub === "forum") {
      const ownedIds = Object.keys(player.stocks || {}).filter((tid) => Number(player.stocks[tid] || 0) > 0).map(Number);
      if (ownedIds.length > 0) {
        const pickId = ownedIds.sort((a, b) => (quantMarbleState.tiles[b]?.price || 0) - (quantMarbleState.tiles[a]?.price || 0))[0];
        if (quantMarbleState.tiles[pickId]) {
          quantMarbleState.tiles[pickId].irBoostMult = 2;
          addLog(`📣 ${player.name}: 글로벌 증시 포럼 IR 데이! [${quantMarbleState.tiles[pickId].name}] 밸류업 ×2배 적용!`);
        }
      }
      quantMarbleState.noticeBanner = `🌐 ${player.name}: 글로벌 증시 포럼(세계여행) 도착! 원하는 칸으로 날아갑니다!`;
      addLog(`🌐 ${player.name}: 글로벌 증시 포럼 도착! 세계여행 찬스 발동!`);
      if (!player.isAi) {
        await openMarbleModal({ mode: "world_travel" });
      } else {
        const dest = Math.floor(Math.random() * TOTAL_TILES);
        player.pos = dest;
        player.facing = getFacingByPos(dest);
        addLog(`✈️ ${player.name}: 세계여행으로 [${quantMarbleState.tiles[dest].name}] 이동!`);
      }
    } else if (tile.type === "tax") {
      const paid = Math.min(player.cash, 500);
      player.cash -= paid;
      quantMarbleState.noticeBanner = `💸 ${player.name}: 배당세 ${formatWon(paid)}을 납부했어요.`;
      addLog(`💸 ${player.name}: 배당세 납부 -${formatWon(paid)}`);
    } else if (tile.sub === "quiz") {
      if (!player.isAi) {
        quantMarbleState.noticeBanner = `🧠 ${player.name}: 퀀트 퀴즈 광장 도착! 융합 미션에 도전하세요!`;
        addLog(`🧠 ${player.name}: 퀀트 퀴즈 광장 미션 도전!`);
        await openMarbleModal({
          mode: "quant_quiz",
          title: "🧠 퀀트 퀴즈 광장 미션",
          quiz: createQuantQuizInstance(),
        });
      } else if (Math.random() < 0.6) {
        player.cash += 1000;
        player.quizCorrectCount = Number(player.quizCorrectCount || 0) + 1;
        addLog(`🧠 ${player.name}: 퀀트 퀴즈 정답! 지원금 +1,000원`);
      }
    } else if (tile.type === "chance") {
      const card = GOLDEN_KEY_CARDS[Math.floor(Math.random() * GOLDEN_KEY_CARDS.length)];
      const extraMsg = card.apply(player);
      addLog(`🔑 [황금열쇠] ${player.name}: ${card.title} (${extraMsg || card.desc})`);
      quantMarbleState.noticeBanner = `🔑 ${card.title} ${card.desc}`;
      if (!player.isAi) {
        await openMarbleModal({
          mode: "golden_key",
          card,
          extraMsg: extraMsg || "",
        });
      }
    } else {
      quantMarbleState.noticeBanner = `${tile.icon} ${player.name}님이 [${tile.name}]에 도착했어요!`;
      addLog(`${tile.icon} ${player.name}: [${tile.name}] 도착`);
    }
  }

  async function runSinglePlayerTurn(idx) {
    const p = quantMarbleState.players[idx];
    if (!p) return;

    if (p.skipTurns > 0) {
      p.skipTurns -= 1;
      quantMarbleState.noticeBanner = `⏸️ ${p.name}님은 거래정지(무인도)에서 1턴 쉬는 중이에요!`;
      addLog(`⏸️ ${p.name}: 거래정지 휴식`);
      renderQuantMarbleUI();
      await sleep(700);
      return;
    }

    // 1. 3D 입체 주사위 던지기 + 바운스 회전
    const rolled = p.isAi ? (Math.floor(Math.random() * 6) + 1) : rollQmDieWithGauge(quantMarbleState.lastGaugeZone || "mid");
    QuantMarbleSound.playDice3D();
    quantMarbleState.noticeBanner = `🎲 ${p.name}님이 3D 주사위를 던지는 중...`;
    triggerQmDiceThrow(rolled);
    await sleep(1020);

    addLog(`🎲 ${p.name}: 3D 주사위 결과 [${rolled}] → ${rolled}칸 점프 이동!`);

    // 2. 한 칸씩 포물선 점프 + 방향 전환(scaleX)
    for (let s = 0; s < rolled; s += 1) {
      p.pos = (p.pos + 1) % TOTAL_TILES;
      p.facing = getFacingByPos(p.pos);
      quantMarbleState.jumpingPlayerId = p.id;
      QuantMarbleSound.playJumpHop();

      if (p.pos === 0) {
        p.cash += SALARY_BONUS;
        quantMarbleState.noticeBanner = `💰 ${p.name}: 월급날! 기본 투자금 ${formatWon(SALARY_BONUS)}을 받았습니다!`;
        addLog(`💰 ${p.name}: 월급날! 기본 투자금 +${formatWon(SALARY_BONUS)} 지급!`);
      }

      renderQuantMarbleUI();
      await sleep(250);
    }
    quantMarbleState.jumpingPlayerId = null;

    // 3. 도착 칸 처리
    await handleLanding(p);
    renderQuantMarbleUI();
    await sleep(450);
  }

  async function handleRoll3DDice() {
    const prof = getAuthUserInfo();
    if (quantMarbleState.screen === "group_play") {
      const curP = quantMarbleState.players[quantMarbleState.turnIndex];
      if (quantMarbleState.busy || !curP || curP.id !== prof.id) return;
      quantMarbleState.busy = true;
      try {
        if (curP.skipTurns > 0) {
          curP.skipTurns -= 1;
          quantMarbleState.noticeBanner = `⏸️ ${curP.name}님은 거래정지(무인도)에서 1턴 휴식 중이에요!`;
          addLog(`⏸️ ${curP.name}: 거래정지 휴식`);
        } else {
          const rolled = rollQmDieWithGauge(quantMarbleState.lastGaugeZone || "mid");
          QuantMarbleSound.playDice3D();
          broadcastQmState("qm_dice_rolled", { rollerId: prof.id, turnIdx: quantMarbleState.turnIndex, rolled });
          triggerQmDiceThrow(rolled);
          await sleep(1020);

          addLog(`🎲 ${curP.name}: 3D 주사위 [${rolled}] → ${rolled}칸 점프!`);
          for (let s = 0; s < rolled; s += 1) {
            curP.pos = (curP.pos + 1) % TOTAL_TILES;
            curP.facing = getFacingByPos(curP.pos);
            quantMarbleState.jumpingPlayerId = curP.id;
            QuantMarbleSound.playJumpHop();
            if (curP.pos === 0) {
              curP.cash += SALARY_BONUS;
              addLog(`💰 ${curP.name}: 월급날! +${formatWon(SALARY_BONUS)}`);
            }
            renderQuantMarbleUI();
            await sleep(240);
          }
          quantMarbleState.jumpingPlayerId = null;
          await handleLanding(curP);
        }

        if (!checkQmBankruptcy()) {
          const nextIdx = (quantMarbleState.turnIndex + 1) % quantMarbleState.players.length;
          if (nextIdx === 0) {
            applyDemandSupplyTick();
            if (quantMarbleState.round >= MAX_TURNS) {
              finishQmByTurns();
            } else {
              quantMarbleState.round += 1;
        QuantMarbleSound.nextTrack();
            QuantMarbleSound.nextTrack();
            }
          }
          if (!quantMarbleState.finished) {
            quantMarbleState.turnIndex = nextIdx;
            const nextP = quantMarbleState.players[nextIdx];
            quantMarbleState.noticeBanner = `🎲 ${nextP.name}님 차례예요!`;
          }
        }
        broadcastQmState("qm_state_sync");
      } finally {
        quantMarbleState.busy = false;
        renderQuantMarbleUI();
      }
      return;
    }

    if (quantMarbleState.busy || quantMarbleState.turnIndex !== 0) return;
    quantMarbleState.busy = true;
    try {
      await runSinglePlayerTurn(0);
      if (!checkQmBankruptcy()) {
        for (let i = 1; i < quantMarbleState.players.length; i += 1) {
          quantMarbleState.turnIndex = i;
          renderQuantMarbleUI();
          await sleep(240);
          await runSinglePlayerTurn(i);
          if (checkQmBankruptcy()) break;
        }
      }

      if (!quantMarbleState.finished) {
        applyDemandSupplyTick();
        if (quantMarbleState.round >= MAX_TURNS) {
          finishQmByTurns();
        } else {
          quantMarbleState.round += 1;
        QuantMarbleSound.nextTrack();
          quantMarbleState.turnIndex = 0;
          if (quantMarbleState.round % 3 === 0) {
            quantMarbleState.noticeBanner = `🧠 ${quantMarbleState.round}라운드 특별 퀀트 퀴즈! 정답 시 1,000원 또는 하락 방어권 지급!`;
            await openMarbleModal({
              mode: "quant_quiz",
              title: `🧠 ${quantMarbleState.round}라운드 특별 퀀트 퀴즈`,
              quiz: createQuantQuizInstance(),
            });
          } else {
            quantMarbleState.noticeBanner = `🎲 ${quantMarbleState.round}라운드! 내 차례예요. [주사위 굴리기]를 눌러 주세요!`;
          }
        }
      }
    } finally {
      quantMarbleState.busy = false;
      renderQuantMarbleUI();
    }
  }

  function renderQuantMarbleBoard(root) {
    if (!root) return;

    const prof = getAuthUserInfo();
    if (!quantMarbleState.players.length) {
      quantMarbleState.players = createInitialPlayers();
    }

    const isGroup = quantMarbleState.screen === "group_play";
    const me = isGroup
      ? quantMarbleState.players.find((p) => p.id === prof.id) || quantMarbleState.players[0]
      : quantMarbleState.players[0];
    const currentTurnP = quantMarbleState.players[quantMarbleState.turnIndex] || me;
    const isMyTurn = isGroup
      ? currentTurnP && currentTurnP.id === prof.id && !quantMarbleState.busy
      : quantMarbleState.turnIndex === 0 && !quantMarbleState.busy;

    const tilesHtml = quantMarbleState.tiles.map((t) => {
      const { row, col } = getGridPos(t.id);
      const sectorCls = t.sector ? `sector-${t.sector}` : "";
      const subCls = t.sub ? `sub-${t.sub}` : "";
      const major = t.type === "sector" ? getMajorShareholder(t.id) : null;
      const majorThemeCls = major ? `major-${major.owner.theme}` : "";
      const isMono = major && hasSectorMonopoly(major.owner, t.sector);
      const isOneAway = !isMono && isOneAwayFromSectorMonopoly(t);
      const isIrBoost = t.irBoostMult === 2;
      const colorBandHtml = t.sector
        ? `<div class="qm-color-band band-${t.sector}">${t.sectorLabel}${isMono ? " ★2x" : ""}</div>`
        : "";
      const majorBadgeHtml = major
        ? `<div class="qm-major-floor theme-${major.owner.theme}">👑 ${major.owner.name.split(" ")[0]} (${major.shares}주)</div>`
        : "";
      const priceOrSub = t.type === "sector" ? formatWon(t.price) : t.subText;
      const figuresHere = quantMarbleState.players.filter((p) => p.pos === t.id);
      const figuresHtml = figuresHere.length
        ? `<div class="qm-tile-figures">${figuresHere
            .map((p) => {
              const isJump = quantMarbleState.jumpingPlayerId === p.id;
              return `
                <span class="qm-figure-wrap ${isJump ? "is-jumping" : ""}" title="${p.name}">
                  <span class="qm-figure-flip" style="transform:scaleX(${p.facing});">
                    <span class="qm-figure-motion">${getCharacterSvg(p.charId, 24)}</span>
                  </span>
                </span>
              `;
            })
            .join("")}</div>`
        : "";

      return `
        <div class="qm-tile type-${t.type} ${sectorCls} ${subCls} ${majorThemeCls}" style="grid-row:${row}; grid-column:${col};">
          ${colorBandHtml}
          <div class="qm-tile-head">
            <span class="qm-tile-idx">${t.id + 1}</span>
            <span class="qm-tile-icon">${t.icon}</span>
          </div>
          <div class="qm-tile-name">${t.name}${isIrBoost ? ` <span class="qm-ir-badge">📣×2밸류업</span>` : ""}${isOneAway ? ` <span class="qm-warn-badge">🔥독점1주전</span>` : ""}</div>
          <div class="qm-tile-sub">${priceOrSub}</div>
          ${majorBadgeHtml}
          ${figuresHtml}
        </div>
      `;
    }).join("");

    const medals = ["🥇", "🥈", "🥉", "4위", "5위"];
    const rankRowsHtml = quantMarbleState.players
      .map((p, idx) => {
        const total = p.cash + p.stockVal;
        const isTurn = idx === quantMarbleState.turnIndex;
        const curTile = quantMarbleState.tiles[p.pos];
        return `
          <div class="qm-rank-card ${p.isMe ? "is-me" : ""} ${isTurn ? "is-turn" : ""}">
            <div class="qm-rank-top">
              <div class="qm-rank-who">
                <span class="qm-rank-medal">${medals[idx]}</span>
                <span class="qm-rank-avatar">${getCharacterSvg(p.charId, 34)}</span>
                <div>
                  <strong>${p.name} ${isTurn ? "⭐" : ""}</strong>
                  <small>${p.role} · ${curTile ? curTile.name : ""}${p.shields > 0 ? ` · 🛡️방어권 ${p.shields}` : ""}</small>
                </div>
              </div>
              <div class="qm-rank-total">
                <small>총자산</small>
                <strong>${formatWon(total)}</strong>
              </div>
            </div>
            <div class="qm-rank-metrics">
              <div><span>🪙 보유 현금</span><strong>${formatWon(p.cash)}</strong></div>
              <div><span>📈 보유 주식 평가액</span><strong>${formatWon(p.stockVal)}</strong></div>
            </div>
          </div>
        `;
      })
      .join("");

    const authHtml = prof.loggedIn
      ? `<span class="qm-auth-pill ok">🟢 ${prof.name}님 로그인 연결됨</span>`
      : `<button type="button" class="qm-auth-btn" id="qmGoogleLoginBtn">🔑 Google 로그인하기</button>`;

    function renderDots(n) {
      return Array.from({ length: n }, () => '<span class="qm-dot"></span>').join("");
    }

    let modalHtml = "";
    const am = quantMarbleState.activeModal;
    if (am && am.mode === "quant_quiz" && am.quiz) {
      const q = am.quiz;
      modalHtml = `
        <div class="qm-modal-backdrop" role="dialog" aria-modal="true">
          <div class="qm-modal-card" style="max-width:490px;">
            <span class="qm-plaza-pill">${am.title} · ${q.category}</span>
            <h3 style="font-size:1.05rem; line-height:1.5;">${q.question}</h3>
            <div class="qm-quiz-choices">
              ${q.choices
                .map((ch, idx) => {
                  let cls = "";
                  if (q.selectedIdx !== null) {
                    if (ch.isCorrect) cls = "is-correct";
                    else if (idx === q.selectedIdx) cls = "is-wrong";
                  }
                  return `
                    <button type="button" class="qm-quiz-btn ${cls}" data-qm-quiz-opt="${idx}" ${
                      q.selectedIdx !== null ? "disabled" : ""
                    }>
                      <span class="qm-qnum">${idx + 1}</span>
                      <span>${ch.label}</span>
                    </button>
                  `;
                })
                .join("")}
            </div>
            ${
              q.selectedIdx !== null
                ? `
                  <div class="qm-explain-box ${q.isCorrect ? "ok" : "no"}">
                    <strong>👩‍🏫 친절한 원리 해설 (${q.isCorrect ? "정답 🎉" : "오답 💡"})</strong>
                    <p>${q.explanation}</p>
                  </div>
                  ${
                    q.isCorrect && !q.rewardClaimed
                      ? `
                        <div class="qm-quiz-rewards">
                          <button type="button" class="qm-roll-btn" style="font-size:0.86rem;" id="qmQuizCashBtn">🪙 투자 지원금 +1,000원</button>
                          <button type="button" class="qm-shield-btn" id="qmQuizShieldBtn">🛡️ 주가 하락 방어권 (1회)</button>
                        </div>
                      `
                      : `<button type="button" class="qm-roll-btn" style="width:100%;" id="qmCloseModalBtn">👍 확인하고 계속하기</button>`
                  }
                `
                : ""
            }
          </div>
        </div>
      `;
    } else if (am && am.mode === "buy_stock") {
      const tile = quantMarbleState.tiles[am.tileId];
      const major = getMajorShareholder(tile.id);
      const mySh = Number((me.stocks && me.stocks[tile.id]) || 0);
      const feeNow = getTechFeeAmount(tile);
      modalHtml = `
        <div class="qm-modal-backdrop" role="dialog" aria-modal="true">
          <div class="qm-modal-card" style="max-width:440px;">
            <span class="qm-plaza-pill">${tile.sectorLabel} · 주식 매수하기</span>
            <div style="font-size:2.4rem; line-height:1;">${tile.icon}</div>
            <h3>${tile.name} (현재 주가 ${formatWon(tile.price)})</h3>
            <p>
              ${
                major
                  ? `현재 👑 최대 주주: <strong>${major.owner.name}</strong> (${major.shares}주 · 기술 이용료 ${formatWon(feeNow)})`
                  : "아직 최대 주주가 없어요! 1주만 사도 👑 최대 주주가 됩니다!"
              }<br>내 현재 보유량: <strong>${mySh}주</strong> · 보유 현금: <strong>${formatWon(me.cash)}</strong>
            </p>
            <div class="qm-buy-qty-row">
              ${[1, 2, 3]
                .map((qty) => {
                  const cost = tile.price * qty;
                  return `
                    <button type="button" class="qm-qty-btn" data-qm-buy-qty="${qty}" ${
                      me.cash >= cost ? "" : "disabled"
                    }>
                      <strong>${qty}주 매수</strong>
                      <small>-${formatWon(cost)}</small>
                    </button>
                  `;
                })
                .join("")}
            </div>
            <button type="button" class="qm-reset-btn" style="width:100%;" id="qmCloseModalBtn">그냥 지나가기</button>
          </div>
        </div>
      `;
    } else if (am && am.mode === "golden_key" && am.card) {
      const c = am.card;
      modalHtml = `
        <div class="qm-modal-backdrop" role="dialog" aria-modal="true">
          <div class="qm-modal-card ${c.tone === "down" ? "tone-alert" : "tone-party"}" style="max-width:440px;">
            <span class="qm-plaza-pill">🔑 황금열쇠 · 긴급 증시 속보</span>
            <div style="font-size:2.8rem; line-height:1;">${c.icon}</div>
            <h3>${c.title}</h3>
            <p>${c.desc}</p>
            ${am.extraMsg ? `<div class="qm-notice-box" style="width:100%;">${am.extraMsg}</div>` : ""}
            <button type="button" class="qm-roll-btn" style="width:100%;" id="qmCloseModalBtn">👍 확인하고 계속하기</button>
          </div>
        </div>
      `;
    } else if (am && am.mode === "exchange") {
      const sectorList = quantMarbleState.tiles.filter((t) => t.type === "sector");
      modalHtml = `
        <div class="qm-modal-backdrop" role="dialog" aria-modal="true">
          <div class="qm-modal-card" style="max-width:620px;">
            <span class="qm-plaza-pill">📈 증권거래소 (12개 기업 전체 시세표)</span>
            <h3>모든 상장 기업 주식을 자유롭게 사고팔 수 있어요!</h3>
            <p>보유 현금: <strong>${formatWon(me.cash)}</strong> · 매수가 많으면 주가 상승, 매도가 많으면 하락 (최저 200원)</p>
            <div class="qm-ex-grid">
              ${sectorList
                .map((tl) => {
                  const sh = Number((me.stocks && me.stocks[tl.id]) || 0);
                  const diff = Number(tl.lastDiff || 0);
                  const diffHtml =
                    diff > 0
                      ? `<span class="qm-diff up">▲+${diff}</span>`
                      : diff < 0
                        ? `<span class="qm-diff down">▼${diff}</span>`
                        : `<span class="qm-diff">-</span>`;
                  const major = getMajorShareholder(tl.id);
                  return `
                    <div class="qm-ex-item">
                      <div>
                        <strong>${tl.icon} ${tl.name} ${diffHtml}</strong>
                        <small>${tl.sectorLabel} · ${formatWon(tl.price)} · 내 ${sh}주 ${major ? `· 👑${major.owner.name.split(" ")[0]}` : ""}</small>
                      </div>
                      <div style="display:flex; gap:4px;">
                        <button type="button" class="qm-ex-buy" data-qm-ex-buy="${tl.id}" ${
                          me.cash >= tl.price ? "" : "disabled"
                        }>+1</button>
                        <button type="button" class="qm-ex-sell" data-qm-ex-sell="${tl.id}" ${
                          sh > 0 ? "" : "disabled"
                        }>-1</button>
                      </div>
                    </div>
                  `;
                })
                .join("")}
            </div>
            <button type="button" class="qm-roll-btn" style="width:100%;" id="qmCloseModalBtn">✅ 거래 완료</button>
          </div>
        </div>
      `;
    } else if (am && am.mode === "world_travel") {
      modalHtml = `
        <div class="qm-modal-backdrop" role="dialog" aria-modal="true">
          <div class="qm-modal-card">
            <span class="qm-plaza-pill">🌐 글로벌 증시 포럼 (세계여행)</span>
            <h3>어디로 날아갈까요?</h3>
            <p>원하는 칸을 클릭하면 즉시 이동합니다!</p>
            <div class="qm-travel-grid">
              ${quantMarbleState.tiles.map(
                (tl) => `
                <button type="button" class="qm-travel-btn" data-qm-travel="${tl.id}">
                  <span>${tl.icon}</span>
                  <strong>${tl.name}</strong>
                </button>
              `
              ).join("")}
            </div>
          </div>
        </div>
      `;
    }

    let finalReportModalHtml = "";
    if (quantMarbleState.finished) {
      const ranked = quantMarbleState.players
        .map((p) => ({
          ...p,
          total: Number(p.cash || 0) + Number(p.stockVal || 0),
        }))
        .sort((a, b) => b.total - a.total);
      const maxTotal = Math.max(1000, ...ranked.map((r) => r.total));
      const medals = ["🥇", "🥈", "🥉", "4등", "5등"];
      const podiumOrder = [1, 0, 2, 3, 4].filter((i) => i < ranked.length);

      const podiumHtml = podiumOrder
        .map((rIdx) => {
          const p = ranked[rIdx];
          const rankNum = rIdx + 1;
          return `
            <div class="qm-podium-slot rank-${rankNum} ${p.id === me.id ? "is-me" : ""}">
              <div class="qm-podium-char">${getCharacterSvg(p.charId, 48)}</div>
              <div class="qm-podium-medal">${medals[rIdx]}</div>
              <strong class="qm-podium-name">${p.name}</strong>
              <span class="qm-podium-total">${formatWon(p.total)}</span>
              <div class="qm-podium-step step-${rankNum}">${rankNum}</div>
            </div>
          `;
        })
        .join("");

      const barsHtml = ranked
        .map((p, idx) => {
          const cw = quantMarbleState.barAnimReady ? Math.round((p.cash / maxTotal) * 100) : 0;
          const sw = quantMarbleState.barAnimReady ? Math.round((p.stockVal / maxTotal) * 100) : 0;
          return `
            <div class="qm-fin-bar-row ${p.id === me.id ? "is-me" : ""}">
              <div class="qm-fin-bar-top">
                <span>${medals[idx]} ${p.name}</span>
                <strong>${formatWon(p.total)}</strong>
              </div>
              <div class="qm-stacked-bar">
                <div class="qm-bar-seg cash" style="width:${cw}%"></div>
                <div class="qm-bar-seg stock" style="width:${sw}%"></div>
              </div>
              <div class="qm-fin-bar-sub">
                <span>🪙 현금 ${formatWon(p.cash)}</span>
                <span>📈 주식 ${formatWon(p.stockVal)}</span>
              </div>
            </div>
          `;
        })
        .join("");

      // 나의 섹터별(블루/그린/옐로우/핑크) 포트폴리오 도넛 차트 계산
      const secVals = { blue: 0, green: 0, yellow: 0, pink: 0 };
      quantMarbleState.tiles.forEach((t) => {
        if (t.type === "sector" && t.sector) {
          secVals[t.sector] += Number((me.stocks && me.stocks[t.id]) || 0) * Number(t.price || 0);
        }
      });
      const secTotal = secVals.blue + secVals.green + secVals.yellow + secVals.pink;
      const pct = {
        blue: secTotal > 0 ? Math.round((secVals.blue / secTotal) * 100) : 0,
        green: secTotal > 0 ? Math.round((secVals.green / secTotal) * 100) : 0,
        yellow: secTotal > 0 ? Math.round((secVals.yellow / secTotal) * 100) : 0,
        pink: secTotal > 0 ? Math.max(0, 100 - (Math.round((secVals.blue / secTotal) * 100) + Math.round((secVals.green / secTotal) * 100) + Math.round((secVals.yellow / secTotal) * 100))) : 0,
      };
      const c1 = pct.blue;
      const c2 = c1 + pct.green;
      const c3 = c2 + pct.yellow;
      const donutBg =
        secTotal > 0
          ? `conic-gradient(#3b82f6 0% ${c1}%, #22c55e ${c1}% ${c2}%, #f59e0b ${c2}% ${c3}%, #ec4899 ${c3}% 100%)`
          : `conic-gradient(#cbd5e1 0% 100%)`;

      // 맞춤 칭호 수여
      const hasAnyMonopoly = Object.values(me.monopolies || {}).some(Boolean);
      const maxQuiz = Math.max(0, ...ranked.map((r) => Number(r.quizCorrectCount || 0)));
      const distinctSectors = Object.values(secVals).filter((v) => v > 0).length;

      let awardTitle = "🌟 미래 경제를 탐험하는 꼬마 투자자상";
      let awardDesc = "15턴 끝까지 침착하게 자산을 지키며 완주했어요!";
      if (hasAnyMonopoly) {
        awardTitle = "👑 산업 생태계의 지배자! 섹터 마스터상";
        awardDesc = "한 산업 섹터의 3개 기업을 모두 모아 강력한 독점 시너지를 달성했어요!";
      } else if (Number(me.quizCorrectCount || 0) > 0 && Number(me.quizCorrectCount || 0) === maxQuiz) {
        awardTitle = "🎓 데이터로 미래를 읽는 꼬마 퀀트 영재상";
        awardDesc = `사회·수학 융합 퀴즈를 가장 많이(${me.quizCorrectCount}회) 맞힌 퀀트 천재예요!`;
      } else if (distinctSectors >= 2) {
        awardTitle = "🛡️ 위기를 기회로 바꾸는 분산 투자의 달인상";
        awardDesc = `${distinctSectors}개 산업 섹터에 골고루 나누어 투자해 위험을 멋지게 줄였어요!`;
      }

      finalReportModalHtml = `
        <div class="qm-modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="qmFinalTitle">
          <div class="qm-modal-card qm-final-modal">
            <span class="qm-plaza-pill">🏆 퀀트 마블 최종 결산 &amp; 투자 리포트</span>
            <h3 id="qmFinalTitle">🎊 ${ranked[0].name} 최종 우승! 🎊</h3>
            <p>${quantMarbleState.finishReason}</p>

            <!-- 1~5등 3.5등신 SD 캐릭터 단상 시상식 -->
            <div class="qm-podium-stage">
              ${podiumHtml}
            </div>

            <!-- 총자산 합산 막대그래프 애니메이션 -->
            <div class="qm-fin-bars-wrap">
              ${barsHtml}
            </div>

            <!-- 나의 섹터 포트폴리오 도넛 차트 + 퀀트 성적표 -->
            <div class="qm-report-grid">
              <div class="qm-donut-box">
                <div class="qm-donut-ring" style="background:${donutBg};">
                  <div class="qm-donut-hole">
                    <small>주식 비중</small>
                    <strong>${secTotal > 0 ? formatWon(secTotal) : "0원"}</strong>
                  </div>
                </div>
                <div class="qm-donut-legend">
                  <span><i style="background:#3b82f6;"></i>블루 ${pct.blue}%</span>
                  <span><i style="background:#22c55e;"></i>그린 ${pct.green}%</span>
                  <span><i style="background:#f59e0b;"></i>옐로우 ${pct.yellow}%</span>
                  <span><i style="background:#ec4899;"></i>핑크 ${pct.pink}%</span>
                </div>
              </div>

              <div class="qm-award-box">
                <span class="qm-plaza-pill">📜 ${me.name}님의 퀀트 성적표</span>
                <h4>${awardTitle}</h4>
                <p>${awardDesc}</p>
                <small>퀴즈 정답 ${me.quizCorrectCount || 0}회 · 보유 현금 ${formatWon(me.cash)} · 주식 ${formatWon(me.stockVal)}</small>
              </div>
            </div>

            <div style="display:grid; grid-template-columns:1.1fr 1fr; gap:8px; width:100%;">
              <button type="button" class="qm-reset-btn" id="qmFinalEduMenuBtn">📚 퀀트교육연구소 메뉴로 돌아가기</button>
              <button type="button" class="qm-roll-btn" id="qmFinalReplayBtn">🔄 다시 하기</button>
            </div>
          </div>
        </div>
      `;
    }

    root.innerHTML = `
      <div class="qm-world">
        <header class="qm-topbar">
          <div class="qm-brand">
            <div class="qm-brand-badge">🌐</div>
            <div>
              <h2 class="qm-brand-title">퀀트 마블: 미래 기업 대탐험</h2>
              <p class="qm-brand-sub">3D 입체 주사위와 3.5등신 SD 피규어 점프로 즐기는 24칸 주식 부루마불</p>
            </div>
          </div>
          <div class="qm-topbar-right" style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
            <span class="qm-plaza-pill">🚩 ${Math.min(quantMarbleState.round, MAX_TURNS)} / ${MAX_TURNS}턴</span>
            <button type="button" class="qm-sound-btn ${QuantMarbleSound.isBgmOn() ? "is-on" : ""}" id="qmBgmBtn">
              ${QuantMarbleSound.isBgmOn() ? `🎵 BGM (${QuantMarbleSound.getTrackLabel()})` : "🎵 BGM 켜기"}
            </button>
            <button type="button" class="qm-sound-btn ${QuantMarbleSound.isSfxOn() ? "is-on" : ""}" id="qmSfxBtn">
              ${QuantMarbleSound.isSfxOn() ? "🔊 효과음 끄기" : "🔇 효과음 켜기"}
            </button>
            ${authHtml}
            <button type="button" class="qm-reset-btn" id="qmBackLobbyBtn">🏠 로비로</button>
            <button type="button" class="qm-reset-btn" id="qmResetBtn" ${quantMarbleState.busy ? "disabled" : ""}>🔄 새 게임</button>
          </div>
        </header>

        <div class="qm-layout">
          <section class="qm-board-wrap" aria-label="퀀트 마블 24칸 보드판">
            <div class="qm-board-grid">
              ${tilesHtml}

              <div class="qm-center-plaza">
                <span class="qm-plaza-pill">현재 차례: ${currentTurnP.name}</span>

                <!-- CSS 3D 입체 던지기 주사위 -->
                <div class="qm-dice-stage">
                  <div class="qm-dice-slot" id="qmDiceSlot">
                    <div class="qm-dice-bounce" id="qmDiceBounce">
                      ${renderQmDiceCubeHtml(quantMarbleState.diceVal, quantMarbleState.spinCount)}
                    </div>
                    <div class="qm-dice-shadow"></div>
                  </div>
                </div>

                <div class="qm-gauge-wrap" title="타이밍에 맞춰 주사위를 굴려 목표 칸 수를 노려보세요">
                  <div class="qm-gauge-labels">
                    <span>단기 매매(1~2)</span><span>균형 추세(3~4)</span><span>장기 모멘텀(5~6)</span>
                  </div>
                  <div class="qm-gauge-track">
                    <div class="qm-gauge-cursor" id="qmGaugeCursor"></div>
                  </div>
                </div>
                <button type="button" class="qm-roll-btn" id="qmRollDiceBtn" ${isMyTurn ? "" : "disabled"}>
                  ${isMyTurn ? "🎲 주사위 굴리기" : `⏳ ${currentTurnP.name} 이동 중...`}
                </button>

                <div class="qm-notice-box">${quantMarbleState.noticeBanner}</div>
              </div>
            </div>
          </section>

          <aside class="qm-side-panel" aria-label="플레이어 총자산 순위표">
            <div class="qm-side-head">
              <h3>🏆 플레이어 총자산 순위표</h3>
              <span>월급 +2,000원</span>
            </div>
            <div class="qm-rank-list">
              ${rankRowsHtml}
            </div>

            <div class="qm-log-box">
              <h4>📜 실시간 탐험 중계</h4>
              <ul>
                ${quantMarbleState.logs.map((l) => `<li>${l}</li>`).join("")}
              </ul>
            </div>
          </aside>
        </div>

        ${modalHtml}
        ${finalReportModalHtml}
      </div>
    `;

    const loginBtn = document.getElementById("qmGoogleLoginBtn");
    if (loginBtn) {
      loginBtn.addEventListener("click", () => {
        if (window.sbAuth && typeof window.sbAuth.signInWithGoogle === "function") {
          window.sbAuth.signInWithGoogle();
        }
      });
    }

    const rollBtn = document.getElementById("qmRollDiceBtn");
    if (rollBtn) {
      rollBtn.addEventListener("click", () => {
        const cur = document.getElementById("qmGaugeCursor");
        if (cur && cur.parentElement) {
          const r = cur.getBoundingClientRect();
          const pr = cur.parentElement.getBoundingClientRect();
          const ratio = pr.width > 0 ? (r.left - pr.left) / pr.width : 0.5;
          quantMarbleState.lastGaugeZone = ratio < 0.34 ? "low" : ratio < 0.67 ? "mid" : "high";
        }
        handleRoll3DDice();
      });
    }

    const qmBgmBtn = document.getElementById("qmBgmBtn");
    if (qmBgmBtn) {
      qmBgmBtn.addEventListener("click", () => {
        QuantMarbleSound.toggleBgm();
        renderQuantMarbleUI();
      });
    }

    const qmSfxBtn = document.getElementById("qmSfxBtn");
    if (qmSfxBtn) {
      qmSfxBtn.addEventListener("click", () => {
        QuantMarbleSound.toggleSfx();
        renderQuantMarbleUI();
      });
    }

    const backLobbyBtn = document.getElementById("qmBackLobbyBtn");
    if (backLobbyBtn) {
      backLobbyBtn.addEventListener("click", () => {
        QuantMarbleSound.stopBgm();
        leaveQmGroupChannel();
        quantMarbleState.screen = "lobby";
        renderQuantMarbleUI();
      });
    }

    const finReplayBtn = document.getElementById("qmFinalReplayBtn");
    if (finReplayBtn) {
      finReplayBtn.addEventListener("click", () => {
        if (quantMarbleState.screen === "group_play") {
          leaveQmGroupChannel();
          quantMarbleState.finished = false;
          quantMarbleState.screen = "group_lobby";
          renderQuantMarbleUI();
        } else {
          resetQuantMarble();
        }
      });
    }

    const finEduMenuBtn = document.getElementById("qmFinalEduMenuBtn");
    if (finEduMenuBtn) {
      finEduMenuBtn.addEventListener("click", () => {
        QuantMarbleSound.stopBgm();
        leaveQmGroupChannel();
        if (quantMarbleState.modalResolver) {
          quantMarbleState.modalResolver();
          quantMarbleState.modalResolver = null;
        }
        quantMarbleState.activeModal = null;
        quantMarbleState.finished = false;
        quantMarbleState.screen = "lobby";
        renderQuantMarbleUI();
        if (typeof window.switchElemEduSubTab === "function") {
          window.switchElemEduSubTab("study");
        }
      });
    }

    const resetBtn = document.getElementById("qmResetBtn");
    if (resetBtn) resetBtn.addEventListener("click", resetQuantMarble);

    root.querySelectorAll("[data-qm-quiz-opt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (!am || am.mode !== "quant_quiz" || !am.quiz || am.quiz.selectedIdx !== null) return;
        const idx = Number(btn.getAttribute("data-qm-quiz-opt"));
        const picked = am.quiz.choices[idx];
        am.quiz.selectedIdx = idx;
        am.quiz.isCorrect = Boolean(picked && picked.isCorrect);
        if (am.quiz.isCorrect) {
          me.quizCorrectCount = Number(me.quizCorrectCount || 0) + 1;
        }
        renderQuantMarbleUI();
      });
    });

    const qCashBtn = document.getElementById("qmQuizCashBtn");
    if (qCashBtn && am && am.quiz) {
      qCashBtn.addEventListener("click", () => {
        me.cash += 1000;
        am.quiz.rewardClaimed = true;
        addLog(`🎉 ${me.name}: 퀀트 퀴즈 정답! 투자 지원금 +1,000원 획득!`);
        quantMarbleState.noticeBanner = "🎉 투자 지원금 +1,000원을 받았어요!";
        closeMarbleModal();
      });
    }

    const qShieldBtn = document.getElementById("qmQuizShieldBtn");
    if (qShieldBtn && am && am.quiz) {
      qShieldBtn.addEventListener("click", () => {
        me.shields += 1;
        am.quiz.rewardClaimed = true;
        addLog(`🛡️ ${me.name}: 퀀트 퀴즈 정답! 주가 하락 방어권 1회 획득!`);
        quantMarbleState.noticeBanner = "🛡️ 주가 하락 방어권(1회)을 받았어요! 다음 하락 시 자동 방어!";
        closeMarbleModal();
      });
    }

    const closeModalBtn = document.getElementById("qmCloseModalBtn");
    if (closeModalBtn) closeModalBtn.addEventListener("click", closeMarbleModal);

    root.querySelectorAll("[data-qm-buy-qty]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (!am || am.mode !== "buy_stock") return;
        const qty = Number(btn.getAttribute("data-qm-buy-qty"));
        if (buyCompanyShares(me, am.tileId, qty)) {
          quantMarbleState.noticeBanner = `📈 [${quantMarbleState.tiles[am.tileId].name}] ${qty}주 매수 완료!`;
        }
        closeMarbleModal();
      });
    });

    root.querySelectorAll("[data-qm-ex-buy]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const tid = Number(btn.getAttribute("data-qm-ex-buy"));
        buyCompanyShares(me, tid, 1);
        renderQuantMarbleUI();
      });
    });

    root.querySelectorAll("[data-qm-ex-sell]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const tid = Number(btn.getAttribute("data-qm-ex-sell"));
        if (sellCompanyShares(me, tid, 1)) {
          renderQuantMarbleUI();
        }
      });
    });

    root.querySelectorAll("[data-qm-travel]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const dest = Number(btn.getAttribute("data-qm-travel"));
        if (!Number.isNaN(dest)) {
          me.pos = dest;
          me.facing = getFacingByPos(dest);
          if (dest === 0) {
            me.cash += SALARY_BONUS;
            addLog(`💰 ${me.name}: 세계여행으로 출발선 도착! +2,000원!`);
          } else {
            addLog(`✈️ ${me.name}: 세계여행으로 [${quantMarbleState.tiles[dest].name}] 이동!`);
          }
          quantMarbleState.noticeBanner = `✈️ [${quantMarbleState.tiles[dest].name}]로 이동 완료!`;
        }
        closeMarbleModal();
      });
    });
  }

  function renderQuantMarbleLobby(root) {
    const prof = getAuthUserInfo();
    const authHtml = prof.loggedIn
      ? `<span class="qm-auth-pill ok">🟢 ${prof.name}님 환영합니다!</span>`
      : `<button type="button" class="qm-auth-btn" id="qmGoogleLoginBtn">🔑 Google 로그인하기</button>`;

    const bigFiguresHtml = CHARACTER_ROSTER.map(
      (ch) => `
      <div class="qm-char-showcase theme-${ch.theme}" style="padding:12px 6px;">
        ${getCharacterSvg(ch.id, 66)}
        <strong style="font-size:0.86rem;">${ch.name}</strong>
        <small>${ch.title}</small>
      </div>
    `
    ).join("");

    const soloModalHtml = quantMarbleState.showSoloPickModal
      ? `
        <div class="qm-modal-backdrop" role="dialog" aria-modal="true">
          <div class="qm-modal-card" style="max-width:560px;">
            <span class="qm-plaza-pill">🎭 내 3.5등신 캐릭터 선택</span>
            <h3>어떤 캐릭터로 미래 기업을 탐험할까요?</h3>
            <p>선택하지 않은 나머지 4개 캐릭터가 AI 라이벌로 함께 참여해요!</p>
            <div class="qm-showcase-row" style="margin:6px 0;">
              ${CHARACTER_ROSTER.map((ch) => {
                const sel = quantMarbleState.selectedSoloCharId === ch.id;
                return `
                  <button type="button" class="qm-char-pick-btn theme-${ch.theme} ${sel ? "is-sel" : ""}" data-qm-solo-char="${ch.id}">
                    ${getCharacterSvg(ch.id, 46)}
                    <strong>${ch.name.split(" ")[0]}</strong>
                    <small>${sel ? "✅ 선택됨" : ch.title}</small>
                  </button>
                `;
              }).join("")}
            </div>
            <div style="display:grid; grid-template-columns:1fr 1.4fr; gap:8px; width:100%;">
              <button type="button" class="qm-reset-btn" id="qmSoloCancelBtn">⬅️ 뒤로</button>
              <button type="button" class="qm-roll-btn" id="qmSoloStartBtn">🚀 이 캐릭터로 시작!</button>
            </div>
          </div>
        </div>
      `
      : "";

    root.innerHTML = `
      <div class="qm-world">
        <header class="qm-topbar">
          <div class="qm-brand">
            <div class="qm-brand-badge">🌐</div>
            <div>
              <h2 class="qm-brand-title">퀀트 마블: 미래 기업 대탐험</h2>
              <p class="qm-brand-sub">3.5등신 SD 피규어 5종 · 3D 입체 주사위 · 100% 미래 기업 주식 보드게임</p>
            </div>
          </div>
          <div class="qm-topbar-right" style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
            <button type="button" class="qm-sound-btn ${QuantMarbleSound.isBgmOn() ? "is-on" : ""}" id="qmBgmBtn">
              ${QuantMarbleSound.isBgmOn() ? "🎵 BGM 끄기" : "🎵 BGM 켜기"}
            </button>
            <button type="button" class="qm-sound-btn ${QuantMarbleSound.isSfxOn() ? "is-on" : ""}" id="qmSfxBtn">
              ${QuantMarbleSound.isSfxOn() ? "🔊 효과음 끄기" : "🔇 효과음 켜기"}
            </button>
            ${authHtml}
          </div>
        </header>

        <section class="qm-lobby-hero">
          <span class="qm-plaza-pill">✨ 5명의 꼬마 퀀트 탐험가를 만나보세요!</span>
          <div class="qm-showcase-row" style="max-width:780px;">
            ${bigFiguresHtml}
          </div>
        </section>

        <section class="qm-lobby-choices">
          <button type="button" class="qm-mode-btn solo" id="qmBtnModeSolo">
            <span style="font-size:2.2rem;">🎮</span>
            <span class="qm-plaza-pill">1인용 싱글 플레이</span>
            <h4>혼자하기 (AI 퀀트 봇들과 대결)</h4>
            <p>내 3.5등신 캐릭터를 고르고 AI 라이벌 4명과 함께 미래 산업 섹터를 선점해요!</p>
            <span class="qm-mode-cta">캐릭터 고르고 시작 →</span>
          </button>

          <button type="button" class="qm-mode-btn group" id="qmBtnModeGroup">
            <span style="font-size:2.2rem;">👨‍👩‍👧‍👦</span>
            <span class="qm-plaza-pill">Supabase 실시간 동기화</span>
            <h4>모둠활동 (우리 반 친구들과 2~5인 실시간 대결)</h4>
            <p>6자리 방 코드와 QR코드로 모여 친구들과 한 말판 위에서 실시간으로 대결해요!</p>
            <span class="qm-mode-cta">모둠 대기실 입장 →</span>
          </button>
        </section>

        ${soloModalHtml}
      </div>
    `;

    const loginBtn = document.getElementById("qmGoogleLoginBtn");
    if (loginBtn) {
      loginBtn.addEventListener("click", () => {
        if (window.sbAuth && typeof window.sbAuth.signInWithGoogle === "function") {
          window.sbAuth.signInWithGoogle();
        }
      });
    }
    const qmBgmBtn = document.getElementById("qmBgmBtn");
    if (qmBgmBtn) qmBgmBtn.addEventListener("click", () => { QuantMarbleSound.toggleBgm(); renderQuantMarbleUI(); });
    const qmSfxBtn = document.getElementById("qmSfxBtn");
    if (qmSfxBtn) qmSfxBtn.addEventListener("click", () => { QuantMarbleSound.toggleSfx(); renderQuantMarbleUI(); });

    const soloBtn = document.getElementById("qmBtnModeSolo");
    if (soloBtn) soloBtn.addEventListener("click", () => { quantMarbleState.showSoloPickModal = true; renderQuantMarbleUI(); });

    const groupBtn = document.getElementById("qmBtnModeGroup");
    if (groupBtn) groupBtn.addEventListener("click", () => { quantMarbleState.screen = "group_lobby"; renderQuantMarbleUI(); });

    root.querySelectorAll("[data-qm-solo-char]").forEach((btn) => {
      btn.addEventListener("click", () => {
        quantMarbleState.selectedSoloCharId = btn.getAttribute("data-qm-solo-char");
        renderQuantMarbleUI();
      });
    });

    const cancelSolo = document.getElementById("qmSoloCancelBtn");
    if (cancelSolo) cancelSolo.addEventListener("click", () => { quantMarbleState.showSoloPickModal = false; renderQuantMarbleUI(); });

    const startSolo = document.getElementById("qmSoloStartBtn");
    if (startSolo) {
      startSolo.addEventListener("click", () => {
        quantMarbleState.showSoloPickModal = false;
        quantMarbleState.screen = "solo";
        resetQuantMarble();
      });
    }
  }

  function renderQuantMarbleGroupLobby(root) {
    const prof = getAuthUserInfo();
    const g = quantMarbleState.group;
    const count = g.members.length;
    const readyCount = g.members.filter((m) => m.isReady && m.charId).length;
    const canStart = g.isHost && count >= MIN_QM_GROUP && count <= MAX_QM_GROUP && readyCount === count;
    const inviteUrl = g.joined ? getQmInviteUrl(g.code) : "";
    const qrUrl = inviteUrl
      ? `https://api.qrserver.com/v1/create-qr-code/?size=200x200&margin=8&data=${encodeURIComponent(inviteUrl)}`
      : "";
    const meMem = g.members.find((m) => prof.id && m.userId === prof.id);

    const charPickHtml = CHARACTER_ROSTER.map((ch) => {
      const owner = g.members.find((m) => m.charId === ch.id);
      const isMine = owner && prof.id && owner.userId === prof.id;
      const isTaken = Boolean(owner && !isMine);
      return `
        <button type="button" class="qm-char-pick-btn theme-${ch.theme} ${isMine ? "is-sel" : ""} ${isTaken ? "is-taken" : ""}"
          data-qm-grp-char="${ch.id}" ${isTaken ? "disabled" : ""}>
          ${getCharacterSvg(ch.id, 48)}
          <strong>${ch.name.split(" ")[0]}</strong>
          <small>${isMine ? "✅ 내 말" : isTaken ? `🔒 ${owner.nickname}` : ch.title}</small>
        </button>
      `;
    }).join("");

    const bodyHtml = g.joined
      ? `
        <div class="qm-grp-wait-grid">
          <div class="qm-grp-qr-box">
            <span class="qm-plaza-pill">방 코드: ${g.code}</span>
            <h3>📱 QR코드로 친구 초대</h3>
            <img src="${qrUrl}" alt="방 ${g.code} QR코드" class="qm-qr-img" />
            <input type="text" readonly class="qm-invite-inp" value="${inviteUrl}" />
            <button type="button" class="qm-copy-btn" id="qmBtnCopyLink">
              ${g.copied ? "✅ 복사 완료!" : "🔗 링크 복사"}
            </button>
          </div>

          <div class="qm-side-panel">
            <div class="qm-side-head">
              <h3>🐾 모둠원 (${count}/${MAX_QM_GROUP}명 · 준비 ${readyCount}/${count})</h3>
              <span>최소 ${MIN_QM_GROUP}명</span>
            </div>
            <div class="qm-rank-list">
              ${g.members
                .map((m) => {
                  const ch = CHARACTER_ROSTER.find((c) => c.id === m.charId);
                  return `
                    <div class="qm-grp-member-row">
                      <span>${ch ? getCharacterSvg(ch.id, 28) : "❔"}</span>
                      <strong>${m.nickname}${m.isHost ? " (방장)" : ""}</strong>
                      <span class="qm-ready-tag ${m.isReady ? "ok" : ""}">${m.isReady ? "✅ 준비" : "⏳ 대기"}</span>
                    </div>
                  `;
                })
                .join("")}
            </div>
            <div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:auto;">
              <button type="button" class="qm-roll-btn" style="flex:1; background:#0284c7; border-color:#0284c7;" id="qmBtnGrpReady">
                ${meMem && meMem.isReady ? "⏸️ 준비 취소" : "✋ 준비 완료"}
              </button>
              ${
                g.isHost
                  ? `<button type="button" class="qm-roll-btn" style="flex:1;" id="qmBtnGrpStart" ${canStart ? "" : "disabled"}>
                      ${canStart ? "🚀 게임 시작!" : `⏳ ${MIN_QM_GROUP}명 이상 준비 필요`}
                    </button>`
                  : ""
              }
              <button type="button" class="qm-reset-btn" id="qmBtnGrpLeave">🚪 나가기</button>
            </div>
          </div>
        </div>

        <div class="qm-side-panel">
          <div class="qm-side-head">
            <h3>🎭 3.5등신 캐릭터 선택 (비티·코니·차티·매지·루나)</h3>
            <span>중복 선택 불가</span>
          </div>
          <div class="qm-showcase-row">${charPickHtml}</div>
        </div>
      `
      : `
        <div class="qm-lobby-choices">
          <div class="qm-mode-btn solo" style="cursor:default;">
            <h4>🏠 새 모둠 방 만들기</h4>
            <p>6자리 방 코드와 QR코드를 만들어 친구들을 초대해요. (2~5명)</p>
            <button type="button" class="qm-roll-btn" id="qmBtnCreateRoom">✨ 6자리 방 만들기</button>
          </div>
          <div class="qm-mode-btn group" style="cursor:default;">
            <h4>🔑 방 코드로 입장하기</h4>
            <p>친구가 공유한 6자리 방 코드를 입력해 입장해요.</p>
            <div style="display:flex; gap:8px; width:100%;">
              <input type="text" id="qmRoomCodeInp" class="qm-code-inp" placeholder="예: QM4821" value="${g.code}" maxlength="6" />
              <button type="button" class="qm-roll-btn" style="padding:0 16px;" id="qmBtnJoinRoom">입장하기</button>
            </div>
          </div>
        </div>
      `;

    root.innerHTML = `
      <div class="qm-world">
        <header class="qm-topbar">
          <div style="display:flex; align-items:center; gap:10px;">
            <button type="button" class="qm-reset-btn" id="qmGrpBackBtn">⬅️ 모드 선택으로</button>
            <h2 class="qm-brand-title" style="font-size:1.15rem;">👨‍👩‍👧‍👦 퀀트 마블 모둠 대기실 (2~5명)</h2>
          </div>
          <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
            ${
              prof.loggedIn
                ? `<span class="qm-auth-pill ok">🟢 ${prof.name}</span>`
                : `<button type="button" class="qm-auth-btn" id="qmGoogleLoginBtn">🔑 Google 로그인하기</button>`
            }
          </div>
        </header>
        ${g.errorMsg ? `<div class="qm-err-banner">${g.errorMsg}</div>` : ""}
        ${g.statusMsg ? `<div class="qm-info-banner">${g.statusMsg}</div>` : ""}
        ${bodyHtml}
      </div>
    `;

    const backBtn = document.getElementById("qmGrpBackBtn");
    if (backBtn) {
      backBtn.addEventListener("click", () => {
        leaveQmGroupChannel();
        quantMarbleState.screen = "lobby";
        renderQuantMarbleUI();
      });
    }
    const loginBtn = document.getElementById("qmGoogleLoginBtn");
    if (loginBtn) {
      loginBtn.addEventListener("click", () => {
        if (window.sbAuth && typeof window.sbAuth.signInWithGoogle === "function") {
          window.sbAuth.signInWithGoogle();
        }
      });
    }
    const createBtn = document.getElementById("qmBtnCreateRoom");
    if (createBtn) {
      createBtn.addEventListener("click", () => {
        const code = "QM" + Math.floor(1000 + Math.random() * 9000);
        connectQmRealtimeRoom(code, true);
      });
    }
    const joinBtn = document.getElementById("qmBtnJoinRoom");
    if (joinBtn) {
      joinBtn.addEventListener("click", () => {
        const inp = document.getElementById("qmRoomCodeInp");
        connectQmRealtimeRoom(inp ? inp.value : "", false);
      });
    }
    const copyBtn = document.getElementById("qmBtnCopyLink");
    if (copyBtn && inviteUrl) {
      copyBtn.addEventListener("click", async () => {
        try { await navigator.clipboard.writeText(inviteUrl); } catch (e) {}
        g.copied = true;
        renderQuantMarbleUI();
      });
    }
    root.querySelectorAll("[data-qm-grp-char]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        if (!meMem) return;
        const cid = btn.getAttribute("data-qm-grp-char");
        if (g.members.some((m) => m.charId === cid && m.userId !== prof.id)) return;
        meMem.charId = cid;
        await syncQmPresence();
        renderQuantMarbleUI();
      });
    });
    const readyBtn = document.getElementById("qmBtnGrpReady");
    if (readyBtn && meMem) {
      readyBtn.addEventListener("click", async () => {
        if (!meMem.charId) {
          g.errorMsg = "먼저 3.5등신 캐릭터를 선택해 주세요!";
          renderQuantMarbleUI();
          return;
        }
        g.errorMsg = "";
        meMem.isReady = !meMem.isReady;
        await syncQmPresence();
        renderQuantMarbleUI();
      });
    }
    const startBtn = document.getElementById("qmBtnGrpStart");
    if (startBtn) startBtn.addEventListener("click", startGroupQuantMarbleGame);
    const leaveBtn = document.getElementById("qmBtnGrpLeave");
    if (leaveBtn) leaveBtn.addEventListener("click", () => { leaveQmGroupChannel(); renderQuantMarbleUI(); });
  }

  function renderQuantMarbleUI() {
    const root = document.getElementById("quantMarbleRoot");
    if (!root) return;
    if (quantMarbleState.screen === "lobby") {
      renderQuantMarbleLobby(root);
    } else if (quantMarbleState.screen === "group_lobby") {
      renderQuantMarbleGroupLobby(root);
    } else {
      renderQuantMarbleBoard(root);
    }
  }

  function checkPendingQmInvite() {
    let pending = "";
    try {
      const params = new URLSearchParams(window.location.search);
      const fromUrl = params.get("quant_marble_room");
      if (fromUrl) {
        pending = fromUrl.trim().toUpperCase();
        sessionStorage.setItem("qm_pending_room", pending);
      } else {
        pending = sessionStorage.getItem("qm_pending_room") || "";
      }
    } catch (e) {}
    if (!pending) return;

    const eduBtn = document.getElementById("tabBtnEduElementary");
    if (eduBtn) eduBtn.click();
    if (typeof window.switchElemEduSubTab === "function") window.switchElemEduSubTab("quantmarble");
    quantMarbleState.screen = "group_lobby";
    quantMarbleState.group.code = pending;
    if (window.sbUser && !quantMarbleState.group.joined) {
      connectQmRealtimeRoom(pending, false);
    } else {
      renderQuantMarbleUI();
    }
  }

  window.initQuantMarbleIfNeeded = function () {
    if (!quantMarbleState.initialized) {
      quantMarbleState.initialized = true;
      quantMarbleState.screen = "lobby";
      quantMarbleState.players = createInitialPlayers();
      quantMarbleState.logs = ["🏁 퀀트 마블이 시작되었습니다! 5명의 SD 피규어가 출발 칸에 모였습니다."];
    }
    renderQuantMarbleUI();
  };

  window.addEventListener("sb-auth-changed", () => {
    if (quantMarbleState.initialized) {
      renderQuantMarbleUI();
    }
    checkPendingQmInvite();
  });

  document.addEventListener("DOMContentLoaded", () => {
    setTimeout(checkPendingQmInvite, 350);
  });
})();
