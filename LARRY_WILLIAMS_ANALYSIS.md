# 래리 윌리엄즈 퀀트 시그널 비교 분석

> 분석 대상: `[실험실] > [래리 윌리엄즈 퀀트 시그널]` 탭 전체 구현  
> 기준 파일: [larry_williams.py](file:///d:/투자/Quant/etf-seasonality-dashboard/larry_williams.py) · [larry_williams.js](file:///d:/투자/Quant/etf-seasonality-dashboard/static/larry_williams.js) · [app.py](file:///d:/투자/Quant/etf-seasonality-dashboard/app.py#L5838-L5898) · [index.html](file:///d:/투자/Quant/etf-seasonality-dashboard/static/index.html#L3880-L3883)

---

## 1. 전체 구조 및 기능 구성

`[래리 윌리엄즈 퀀트 시그널]` 탭은 크게 **상세 분석기(단일 종목 심층 분석·3년 백테스트)** 와 **조건부 종목 스크리너(국내·해외 유니버스 병렬 스캔)** 두 축으로 구성되어 있습니다.

| 계층 | 파일 / 엔드포인트 | 주요 역할 |
|---|---|---|
| 화면 마운트 | `static/index.html` (`#tab-larry-williams` → `#larryWilliamsRoot`) | 탭 컨테이너 제공 |
| 프론트엔드 UI | `static/larry_williams.js` | 상단 컨트롤 패널, 종목 검색·자동완성, 스크리너, 4열 KPI 카드, 캔들/WVF/%R 차트, 매매 내역 테이블, 체크리스트 |
| 백엔드 API | `POST/GET /api/larry-williams/analyze` (`app.py`) | 단일 종목 조건 평가, 자금관리 수량, 3년 미니 백테스트 반환 |
| 백엔드 API | `POST/GET /api/larry-williams/screener` (`app.py`) | 유니버스 병렬 스캔, 4대 조건 정렬 점수 및 진입·손절·수량 반환 |
| 코어 엔진 | `larry_williams.py` | 통합 OHLCV 로더, 지표 산출, 백테스트, Optimal f, 스크리너 캐시·병렬 실행 |

### 1.1 지원 시장 및 데이터/캐시 전략

| 구분 | 대상 | 데이터 소스 | 캐시 경로 및 정책 | 기본 왕복 비용 |
|---|---|---|---|---|
| 국내 개별주 (6자리) | 코스피 상위 100 / 코스닥 상위 100 / 직접 입력 | `naver_stock.py` + `cache.py` (실패 시 `yfinance` `.KS`/`.KQ` 폴백) | `LW_{code6}_{count}` | `0.25%` |
| 국내 ETF (6자리) | `KR_ETF_25` (25개) 등 ETF 코드·브랜드 매칭 | 동일 | 동일 | `0.12%` |
| 미국 주식/ETF | `US_INDEX_ETF_20` (20개), `US_TECH_SP500_50` (50개), 직접 입력 | `yfinance` (`period="3y"`, `auto_adjust=True`) | `quant_cache/lw_unified_{tk}_{period}_{today}.json` (당일 캐시) | `0.08%` |
| 스크리너 결과 | `KR_ETF`, `KOSPI`, `KOSDAQ`, `US_INDEX_ETF`, `US_TECH_SP500` (`WATCHLIST` 제외) | 위 통합 로더(`ThreadPoolExecutor(max_workers=8)`) | `quant_cache/lw_screener_{uni}_{today}.json` (당일 캐시) | 종목별 자동 산출 |

- **유니버스 규모**: 총 **295개** 고정 종목 (`KR_ETF_25` 25 + `KOSPI_TOP_100` 100 + `KOSDAQ_TOP_100` 100 + `US_INDEX_ETF_20` 20 + `US_TECH_SP500_50` 50) + 사용자 입력 `WATCHLIST`.
  - 참고: 코드 내 alias에는 구명칭 `ETF20`이 남아 있으나 실제 `KR_ETF_25`는 **25개**입니다.

---

## 2. 상세 분석기 vs 조건부 종목 스크리너 비교

두 모듈 모두 **"4대 조건 충족 여부"** 와 **ATR 기반 손절/수량 계산**을 사용하지만, 실제 계산식과 기본값이 다릅니다.

| 비교 항목 | 상세 분석기 (`analyze_larry_williams`) | 조건부 종목 스크리너 (`evaluate_screener_ticker`) | 차이점 / 시사점 |
|---|---|---|---|
| **핵심 목적** | 단일 종목의 시그널·차트·3년 백테스트 검증 | 다수 종목을 병렬 스캔하여 진입 후보 추출 | 스크리너에서 종목 클릭 시 상단 분석기로 연동됨 |
| **히스토리 길이** | KR `count=950` / US `period="3y"` (최소 `130`일) | KR `count=1000` / US `period="3y"` (최소 `130`일) | KR 기준 50일 차이 (실질 지표 영향은 미미) |
| **① 추세 조건** | `prev_close > prev_sma20` *(SMA120은 차트·API에는 포함되나 자물쇠 판정에서는 미사용)* | `prev_close > prev_sma20` **AND** `sma120_now >= sma120_prev5` **AND** `prev_close > prev_sma120` | 스크리너가 **장기 추세 정렬까지 요구**하므로 더 엄격함 |
| **② 변동성 수축 / 수급 조건** | **NR 수축** (`NR4`/`NR5`/`NR7`/미사용 중 선택, 기본 `NR7`) | **상대강도(RS) + 수급** (20일 수익률 > 벤치마크 `KODEX 200`/`SPY` **AND** (5일/20일 거래량≥`1.15배` **OR** `OBV > OBV_SMA20`)) | 동일하게 "②번 조건"으로 표시되지만 **측정 개념 자체가 다름** |
| **③ 갭 / 계절성 조건** | **과열 갭 필터** (`gap_pct < max_gap_pct`, 기본 `2.5%`) | **계절성·사이클** (당월 과거 평균 수익률 > `0%` **OR** WVF 공포 후 진정) | 상세 분석기는 **당일 시가 과열 방지**, 스크리너는 **월별 계절성·공포 진정** 평가 |
| **④ 바닥 / 트리거 조건** | **WVF 바닥** (`fear_spike_now` **OR** `double_bottom_signal`) | **가격·변동성 트리거** (`NR4/5/7` **OR** `Oops! 발생/대기` **OR** `%R(14) -80` 상향 탈출) | 상세 분석기의 ④번은 공포 극단/반전, 스크리너의 ④번은 단기 셋업 전체 |
| **K값 산정** | `dynamic`(20일 평균 노이즈, `0.35~0.70`) 또는 `manual` 선택 가능 | `dynamic_k` 고정 (`0.35~0.70`) | 스크리너는 수동 K 미지원 |
| **과열 갭 필터** | 적용 (`max_gap_pct` 기본 `2.5%`) | **미적용** | 스크리너 통과 종목이 실제 시가 갭 과열일 수 있음 |
| **진입가 우선순위** | Track A(`vb_target`) 우선 → 미발생 시 Track B(`prev_low`) | `oops_fired` 또는 `oops_pending`이면 **`prev_low`(Oops!) 우선** → 아니면 `vb_target` | **우선순위가 반대**여서 같은 종목·같은 날 다른 진입가가 표시될 수 있음 |
| **WVF 공포 후 진정 윈도우** | `double_bottom_signal`: 최근 **5거래일(당일 포함)** 내 공포 + `wvf < prev_wvf` + `%R14` `-80` 돌파 | `wvf_calming`: 전일 이전 **7거래일(`iloc[-8:-1]`, 당일 제외)** 내 공포 + `wvf < prev_wvf` | 공포 탐색 기간과 `%R14` 결합 여부가 다름 |
| **기본 허용 리스크(`risk_pct`)** | **`1.0%`** | **`1.5%`** | 스크리너 행 클릭 시 상단 `lwRiskInput`을 스크리너 값으로 덮어씀 |
| **기본 시드머니** | KR `10,000,000원` / US `$10,000` | KR `10,000,000원` / US `$10,000` | 동일 (단, 혼합 관심종목 주의 — 5장 참고) |
| **손절 기준** | `진입가 − prev_atr14 × 1.5` | `진입가 − prev_atr14 × 1.5` | 동일 |

> **핵심 요약**: 같은 `4대 조건 정렬`이라는 이름을 쓰지만, **상세 분석기의 4개 칩과 스크리너의 4개 컬럼 정의가 서로 다릅니다.** 따라서 스크리너에서 `4/4 PASS`로 선정된 종목을 클릭해도 상단 상세 분석기에서는 `1/4` 또는 `2/4 관망/대기`로 표시될 수 있습니다.

---

## 3. 전략 엔진 세부 로직 비교 (Track A · Track B · WVF 이중 바닥)

| 전략 / 모듈 | 진입(또는 포착) 조건 | 기준 가격 | 미래 참조 방지 | 백테스트 반영 여부 |
|---|---|---|---|---|
| **Track A: 변동성 돌파** | `prev_close > prev_sma20` AND `gap_pct < max_gap_pct` AND `high >= vb_target` | `open + prev_range × used_k` | 전일 종가·이평·변동폭·동적 K 모두 `shift(1)` 적용 | **반영 (1순위)** |
| **Track B: 한국형 Oops!** | `prev_wr10 <= -75.0` AND `open < prev_low` AND `high > prev_low` | `prev_low` | 전일 `%R(10)`·전일 저가 모두 `shift(1)` 적용 | **반영 (2순위)** |
| **③ WVF + %R(14) 이중 바닥** | 최근 5거래일 내 `fear_spike` AND `wvf < prev_wvf` AND `prev_wr14 <= -80.0` AND `wr14 > -80.0` | 종가 기준 보조 시그널 | 당일 종가·저가로 확정되는 보조 지표 | **미반영** (차트 마커 및 자물쇠 칩에만 표시) |

### 3.1 미니 백테스트 규칙 (`최근 3년`, 최대 `756`거래일)
- **청산 우선순위** (보유 중 다음 날부터 일별 평가):
  1. **ATR 손절**: `low <= stop_price` → 시가가 손절가보다 낮으면 `open`, 아니면 `stop_price`로 체결 (갭 하락 보수적 반영).
  2. **First Profitable Open**: `open > entry_price × (1 + fee_rate)` → 시가 즉시 익절.
  3. **만기 청산**: `hold_days >= 3` → 3거래일째 종가 청산.
- **성과 지표**: 누적 수익률(`cum_return_pct`), `CAGR`, `MDD`, 승률(`win_rate_pct`), 손익비(`profit_factor`), Ralph Vince `Optimal f` (`f ∈ [0.01, 0.99]` 그리드 탐색으로 TWR 최대화; 거래 `< 3회`이면 `0.0`, 손실 거래 없음이면 `0.5`).
- **중요 특성**:
  - `analyze_larry_williams()`는 `nr_period`를 계산해 `setup.is_nr`에 노출하지만, **백테스트의 `track_a_trigger` 조건에는 `is_nr`을 걸지 않습니다.** 즉 `NR4`/`NR5`/`NR7`을 바꿔도 백테스트 수익률은 변하지 않고 상단 자물쇠 점수(`is_nr` 칩)만 바뀝니다.

---

## 4. 파라미터·UI·백엔드 정합성 비교

| 항목 | 프론트엔드 UI (`larry_williams.js`) | 백엔드 (`larry_williams.py` / `app.py`) | 비고 |
|---|---|---|---|
| `manual_k` 범위 | `min=0.40`, `max=0.65`, `step=0.05` | `0.10 ~ 1.50` 클램프 | UI 제한이 더 좁음 |
| `max_gap_pct` 범위 | `min=0.5`, `max=10`, `step=0.5` | `0.1 ~ 15.0` 클램프 | UI 제한이 더 좁음 |
| `risk_pct` 범위 | 분석기 `min=0.2, max=5.0` / 스크리너 `min=0.2, max=5` | `0.1 ~ 10.0` 클램프 | 기본값은 분석기 `1.0%`, 스크리너 `1.5%` |
| `fee_pct` | 입력 UI 없음 (자동 비용 표시만) | API 파라미터 지원 (`0.0 ~ 2.0%`) | 사용자 커스텀 수수료 미노출 |
| `force_refresh` | 입력 UI 없음 | API 파라미터 지원 | 당일 캐시 강제 갱신 버튼 없음 |
| `min_score` (스크리너) | API에 항상 `0` 전송 후 클라이언트 필터링 (`3` / `0`) | API 기본값 `3` (`0 ~ 4`) | 탭 전환 재조회 없이 필터링되어 UX 유리 |
| `equity_curve` | **렌더링하는 차트 없음** | ~180포인트 샘플링해 JSON 반환 | 백엔드 연산 결과가 화면에 미활용 |
| `recent_trades` | 최근 20건 테이블 표시 | 최근 20건 역순 반환 | 정상 연동 |

---

## 5. 확인된 주요 이슈 및 개선 우선순위

### 🔴 높음 (정확도·일관성 영향)
1. **스크리너 당일 캐시가 시드머니·리스크% 변경을 무시함** ([larry_williams.py](file:///d:/투자/Quant/etf-seasonality-dashboard/larry_williams.py#L1106-L1127))
   - 캐시 파일명이 `lw_screener_{uni_key}_{today_str}.json`이라, 같은 날 `seed_money`나 `risk_pct`를 바꿔 다시 스캔해도 캐시된 이전 `recommended_qty`, `recommended_amount`, `max_loss_amount`가 그대로 반환됩니다.
   - **개선안**: 캐시에는 지표·조건·진입가·손절가만 저장하고, 응답 반환 시 현재 요청의 `seed_money`/`risk_pct`로 수량을 재계산.
2. **상세 분석기의 `is_nr` 필터가 백테스트 진입 조건에서 빠져 있음** ([larry_williams.py](file:///d:/투자/Quant/etf-seasonality-dashboard/larry_williams.py#L424-L429))
   - 사용자가 `NR4`/`NR5`/`NR7`/`미사용`을 변경해도 `track_a_trigger`에 `df["is_nr"]`가 포함되지 않아 백테스트 결과가 동일합니다.
   - **개선안**: `track_a_trigger`에 `df["is_nr"]` 반영 여부를 옵션화하거나, UI 라벨에 "자물쇠 표시 전용"임을 명확히 안내.
3. **백테스트 자산 곡선(`equity`)이 100% 비중 복리로 계산됨** ([larry_williams.py](file:///d:/투자/Quant/etf-seasonality-dashboard/larry_williams.py#L516-L518))
   - KPI ③에서는 ATR 기반 `recommended_shares`를 계산하지만, KPI ④의 누적 수익률/CAGR/MDD는 리스크 비중이 아닌 **전액 투입 복리** 기준입니다.
   - **개선안**: 백테스트 설명에 "전액 투입 기준"을 명시하거나, 리스크 기반 포지션 사이징 모드 토글 추가.

### 🟡 중간 (UX·해석 혼선)
4. **상세 분석기 vs 스크리너의 "4대 조건" 정의 및 진입가 우선순위 불일치**
   - 두 영역의 체크 항목 정의와 Oops!/변동성 돌파 우선순위를 통일하거나, UI에서 각 영역의 기준 차이를 툴팁/배지로 명확히 구분할 필요가 있습니다.
5. **관심종목(`WATCHLIST`) 한·미 혼합 시 통화 단위 혼선** ([larry_williams.py](file:///d:/투자/Quant/etf-seasonality-dashboard/larry_williams.py#L1058-L1059))
   - 단일 `seed_money` 숫자가 KRW 종목과 USD 종목에 동시에 적용됩니다(예: `10,000,000`을 넣으면 미국 종목은 `$10,000,000` 기준으로 수량 계산).
   - **개선안**: `/api/fx_rate` 환율을 활용해 종목 통화별로 시드머니를 환산.
6. **메인 차트 마커가 하루에 하나만 표시됨** ([larry_williams.js](file:///d:/투자/Quant/etf-seasonality-dashboard/static/larry_williams.js#L606-L614))
   - `if (d.track_a) ... else if (d.oops) ... else if (d.bottom)` 구조라 같은 날 복수 시그널이 발생하면 `VB`만 보이고 `Oops`/`WVF`는 가려집니다.

### 🟢 낮음 (활용성·확장성)
7. **백엔드에서 반환하는 `equity_curve` 시각화 추가**: 3년 전략 자산 곡선 vs Buy & Hold 벤치마크 비교 차트를 추가하면 백테스트 직관성이 크게 높아집니다.
8. **`fee_pct` 입력란 및 `force_refresh` 버튼 노출**: 이미 백엔드에 구현된 파라미터를 UI에 연결.
9. **구명칭/문구 정리**: `ETF20` alias 주석·코드 정비, `Optimal f` 산출값이 참고용(실제 백테스트 미적용)임을 배지 툴팁에 표기.
10. **보안 위생**: `larry_williams.js`의 `suggestBox` 렌더링(319~320행)에 `esc()` 이스케이프를 일관되게 적용(스크리너 측은 이미 `esc()` 적용 완료).
