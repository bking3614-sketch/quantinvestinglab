/* ==========================================================================
   My Quant Investing Labs — 다국어(i18n) 코어 엔진 (static/i18n.js)
   최적화: Single-pass TreeWalker · 비활성 탭 스킵 · MutationObserver Batching
   지원 언어: 한국어('ko', 기본값) / 영어('en') / 일본어('ja')
   ========================================================================== */
(function () {
  const STORAGE_KEY = "mq_app_lang";
  const SUPPORTED_LANGS = ["ko", "en", "ja"];

  const KEY_DICT = {
    ko: {
      "settings.title": "환경설정",
      "settings.tab.ai": "🤖 AI API",
      "settings.tab.dart": "🔑 OpenDART",
      "settings.tab.cg": "📈 차트게임\n지표",
      "settings.tab.lang": "🌐 언어",
      "settings.lang.heading": "화면 표시 언어 선택",
      "settings.lang.desc": "선택한 언어가 대시보드 메뉴, 환경설정 및 주요 화면에 즉시 적용됩니다.",
      "settings.lang.ko": "한국어 (Korean)",
      "settings.lang.en": "영어 (English)",
      "settings.lang.ja": "日本語(Japanese)",
      "settings.lang.apply": "적용하기",
      "settings.lang.toast": "언어가 한국어로 변경되었습니다.",
    },
    en: {
      "settings.title": "Settings",
      "settings.tab.ai": "🤖 AI API",
      "settings.tab.dart": "🔑 OpenDART",
      "settings.tab.cg": "📈 Chart\nIndicators",
      "settings.tab.lang": "🌐 Language",
      "settings.lang.heading": "Display Language",
      "settings.lang.desc": "The selected language is applied immediately across the dashboard and settings.",
      "settings.lang.ko": "Korean",
      "settings.lang.en": "English",
      "settings.lang.ja": "Japanese",
      "settings.lang.apply": "Apply",
      "settings.lang.toast": "Language changed to English.",
    },
    ja: {
      "settings.title": "環境設定",
      "settings.tab.ai": "🤖 AI API",
      "settings.tab.dart": "🔑 OpenDART",
      "settings.tab.cg": "📈 チャート\n指標",
      "settings.tab.lang": "🌐 言語",
      "settings.lang.heading": "表示言語の選択",
      "settings.lang.desc": "選択した言語がダッシュボードや設定画面に即時適用されます。",
      "settings.lang.ko": "韓国語 (Korean)",
      "settings.lang.en": "英語 (English)",
      "settings.lang.ja": "日本語 (Japanese)",
      "settings.lang.apply": "適用する",
      "settings.lang.toast": "言語が日本語に変更されました。",
    },
  };

  const KO_TO_EN = {
    // 상단 내비게이션 & 모바일 드로어 & 서브 메뉴
    "HOME": "HOME",
    "실험실": "Lab",
    "계절성": "Seasonality",
    "My dart": "My Dart",
    "My Dart": "My Dart",
    "My Open Dart": "My Open Dart",
    "10-Q": "10-Q",
    "My Dart 공시 분석:": "My Dart Filings:",
    "놀이터": "Playground",
    "퀀트교육연구소": "Quant Edu Lab",
    "초등": "Elementary",
    "중등": "Middle School",
    "퀀트 백테스트 실험실:": "Quant Backtest Lab:",
    "계절성 분석:": "Seasonality:",
    "실전 트레이딩 놀이터:": "Trading Playground:",
    "퀀트교육연구소:": "Quant Edu Lab:",
    "영구 포트폴리오": "Permanent Portfolio",
    "올웨더 포트폴리오": "All Weather Portfolio",
    "올웨더 포트폴리오 (Ray Dalio)": "All Weather Portfolio",
    "동적 자산 배분": "Dynamic Asset Allocation",
    "동적 자산 배분 (Dynamic)": "Dynamic Asset Allocation",
    "마법공식": "Magic Formula",
    "계절별 추천종목": "Seasonal Picks",
    "종목별 계절성": "Stock Seasonality",
    "월별 히트맵": "Monthly Heatmap",
    "차트게임": "Chart Game",
    "🎮 차트게임": "🎮 Chart Game",
    "모의 시뮬레이션": "Paper Trading",
    "📈 모의 시뮬레이션": "📈 Paper Trading",
    "로그인": "Log In",
    "로그아웃": "Log Out",
    "환경설정": "Settings",
    "최신 주가 데이터 새로고침": "Refresh Market Data",
    "Yahoo Finance 데이터 확인 중...": "Checking Yahoo Finance data...",
    "Yahoo Finance 실시간 & 1970년대 합성 데이터 연동": "Yahoo Finance Live & 1970s Synthetic Data",

    // 인트로 게이트
    "5대 퀀트 전략 & 백테스트 터미널": "5 Core Quant Strategies & Backtest Terminal",
    "한·미 기업 펀더멘털 & 공시 AI 분석": "KR/US Fundamentals & Filing AI Analysis",
    "실전 차트 매매 훈련 & 데이터 모드": "Live Chart Trading & Data Mode",
    "Google 계정으로 로그인하고 시작하기": "Continue with Google",
    "건너뛰기 →": "Skip →",
    "비로그인(게스트) 모드로 입장합니다. [놀이터(차트게임·모의 시뮬레이션)]의 계좌·전적 기록이 서버에 저장되지 않으며, 재접속 시 AI·OpenDART API 키와 차트 설정을 매번 다시 입력해야 합니다.": "Entering in Guest Mode. Playground account & trade history will not be saved to the server, and API keys/chart settings will reset on reload.",
    "계속 진행 시": "By continuing, you agree to the",
    "에 동의하게 됩니다.": ".",

    // 환경설정 모달
    "🤖 AI API": "🤖 AI API",
    "🔑 OpenDART": "🔑 OpenDART",
    "📈 차트게임 지표": "📈 Chart Indicators",
    "🌐 언어": "🌐 Language",
    "표시 닉네임 (선택)": "Display Nickname (Optional)",
    "대시보드에 표시할 닉네임": "Nickname to display on dashboard",
    "AI 서비스 제공자": "AI Provider",
    "모델 선택": "Select Model",
    "API Key (브라우저 localStorage 저장)": "API Key (Stored in browser localStorage)",
    "AI API 키를 입력하세요": "Enter your AI API key",
    "설정 저장하기": "Save Settings",
    "🎨 기본 색상 초기화": "🎨 Reset Colors",
    "화면 표시 언어 선택": "Display Language",
    "선택한 언어가 대시보드 메뉴, 환경설정 및 주요 화면에 즉시 적용됩니다.": "The selected language is applied immediately across the dashboard and settings.",
    "한국어 (Korean)": "Korean",
    "영어 (English)": "English",
    "日本語(Japanese)": "Japanese",
    "적용하기": "Apply",
    "닫기": "Close",

    // HOME 대시보드 · 체크리스트 · 수급
    "레버리지·지수 매수/매도 신호등 체크리스트": "Buy / Sell Signal Checklist",
    "매수/매도 신호등 체크리스트": "Buy / Sell Signal Checklist",
    "데이터 불러오는 중...": "Loading data...",
    "실시간 시장 지표 및 공포지수 조회 중...": "Fetching live market & sentiment indicators...",
    "새로고침": "Refresh",
    "조회 중...": "Loading...",
    "최근 갱신": "Last Updated",
    "매수 체크리스트": "Buy Checklist",
    "매도 체크리스트": "Sell Checklist",
    "공포 구간": "Fear Zone",
    "안정 구간": "Stable Zone",
    "극단적 공포": "Extreme Fear",
    "공포": "Fear",
    "중립": "Neutral",
    "탐욕": "Greed",
    "극단적 탐욕": "Extreme Greed",
    "조건 항목": "Condition",
    "기준": "Threshold",
    "현재 수치": "Current Value",
    "신호": "Signal",
    "국내주식 펀더멘털 & 수급 분석": "KR Stock Fundamentals & Supply Flow",
    "해외주식 펀더멘털 분석": "US Stock Fundamentals",
    "투자자별 수급 동향 (외국인·기관·개인)": "Investor Supply Flow (Foreign · Inst · Retail)",
    "외국인": "Foreign",
    "기관": "Institution",
    "개인": "Retail",
    "순매수": "Net Buy",
    "순매도": "Net Sell",
    "최근 1거래일 (주)": "Last 1 Trading Day (sh)",
    "최근 2거래일 (주)": "Last 2 Trading Days (sh)",
    "최근 3거래일 (주)": "Last 3 Trading Days (sh)",
    "최근 4거래일 (주)": "Last 4 Trading Days (sh)",
    "최근 5거래일 (주)": "Last 5 Trading Days (sh)",
    "최근 20거래일 (주)": "Last 20 Trading Days (sh)",
    "전체보기": "View All",

    // 백테스트 & 스크리너 핵심 금융 용어
    "연평균 수익률": "CAGR",
    "연평균 수익률 (CAGR)": "CAGR (Annualized Return)",
    "최대낙폭": "Max Drawdown (MDD)",
    "최대낙폭 (MDD)": "Max Drawdown (MDD)",
    "샤프 지수": "Sharpe Ratio",
    "샤프 지수 (Sharpe Ratio)": "Sharpe Ratio",
    "승률": "Win Rate",
    "리밸런싱 주기": "Rebalancing Frequency",
    "백테스트 실행": "Run Backtest",
    "전략 백테스트 실행": "Run Strategy Backtest",
    "현재 조건 종목 스크리닝": "Screen Matching Stocks",
    "초기 자본금": "Initial Capital",
    "종목명": "Stock Name",
    "현재가": "Price",
    "등락률": "Change %",
    "시가총액": "Market Cap",
    "조회": "Search",
    "매수": "Buy",
    "매도": "Sell",
    "보유 종목": "Holdings",
    "체결 내역": "Order History",
    "내 잔고": "Account Balance",
    "재무제표": "Financials",
    "뉴스 및 시황": "News & Market",

    // 놀이터 (차트게임 & 모의 시뮬레이션)
    "전량매도": "Sell All",
    "전량 매도": "Sell All",
    "다음봉": "Next Bar",
    "다음 봉": "Next Bar",
    "1봉 진행": "Next Bar",
    "자동진행": "Auto Play",
    "자동 진행": "Auto Play",
    "총자산": "Total Equity",
    "총 평가자산": "Total Equity",
    "수익률": "Return",
    "총 수익률(%)": "Total Return (%)",
    "평가손익": "Unrealized P&L",
    "실현손익": "Realized P&L",
    "주문 가능 예수금": "Available Cash",
    "매입금액": "Cost Basis",
    "평가금액": "Market Value",
    "시장가": "Market",
    "지정가": "Limit",
    "주문 단가": "Order Price",
    "주문 수량": "Order Qty",
    "예상 주문금액": "Est. Order Total",
    "매수 주문 실행": "Place Buy Order",
    "매도 주문 실행": "Place Sell Order",
    "전체": "All",
    "뉴스": "News",
    "공시": "Filings",
    "새 게임": "New Game",
    "잔고 리셋": "Reset Balance",
    "크게 보기": "Expand",
    "일봉": "Daily",
    "주봉": "Weekly",
    "월봉": "Monthly",
    "분봉": "Min",
    "초기화": "Reset",

    // 푸터
    "개인정보 처리방침": "Privacy Policy",
    "문의하기": "Contact Us",
    "사이트맵": "Sitemap",
    "참고도서 및 참고사이트": "References",

    // 래리 윌리엄즈 퀀트 시그널
    "래리 윌리엄즈 퀀트 시그널": "Larry Williams Quant Signal",
    "래리 윌리엄즈 퀀트 시그널 (변동성 돌파 · 웁스 · WVF)": "Larry Williams Quant Signal (VB · Oops! · WVF)",
    "분석 실행": "Run Analysis",
    "① 오늘의 조합 자물쇠 상태": "① Setup Lock Status",
    "② 금일 목표가 & 웁스 기준가": "② VB Target & Oops! Level",
    "③ 자금관리 권장 매수 수량": "③ Position Sizing",
    "④ 최근 3년 백테스트 성과": "④ 3Y Backtest Performance",
    "최근 시그널 발생 내역 (First Profitable Open 청산)": "Recent Signals (First Profitable Open)",
    "발생일": "Entry Date",
    "청산일": "Exit Date",
    "전략 유형": "Strategy",
    "진입가": "Entry",
    "청산가": "Exit",
    "순수익률(%)": "Net Return (%)",
    "보유일": "Days",
    "청산 사유": "Exit Reason",

    // 퀀트교육연구소
    "초등 퀀트 탐험대: 숫자와 규칙으로 배우는 슬기로운 경제·데이터 탐험": "Elementary Quant Explorers: Learning Economics & Data with Numbers and Rules",
    "중등 퀀트 팩터 연구소: 데이터 분석과 알고리즘으로 검증하는 투자 원리": "Middle School Quant Factor Lab: Verifying Investing Principles with Data & Algorithms",
    "지금 웹앱에서 실습하기": "Practice in Web App Now",
    "탐구 일지 적으러 돌아가기": "Back to Research Journal",
    "초등 퀀트 탐험대로 돌아가기": "Back to Elementary Quant Explorers",
    "미션 닫기": "Close Mission",
    "2022 개정 교육과정 5차시 수업 로드맵": "2022 Curriculum 5-Lesson Roadmap",
    "⛄ 복리 눈사람 시뮬레이터": "⛄ Compound Snowman Simulator",
    "매달 모으는 용돈": "Monthly Allowance Saved",
    "모으는 기간": "Saving Period",
    "연평균 수익률 (눈사람 굴리기 속도)": "Annual Return (Snowball Speed)",
    "🐷 그냥 저금통에 모았을 때 (원금 합계)": "🐷 Piggy Bank (Total Principal)",
    "⛄ 복리 눈사람으로 굴렸을 때 (최종 자산)": "⛄ Compound Snowman (Final Value)",
    "✨ 불어난 눈덩이 수익": "✨ Snowball Compound Gain",
    "🃏 초등 눈높이 퀀트 용어 플립 카드": "🃏 Quant Term 3D Flip Cards",
    "클릭해서 뒤집기": "Click to Flip",
    "오늘의 초등 퀀트 퀴즈": "Today's Elementary Quant Quiz",
    "다시 풀기": "Retry Quiz",
    "주식": "Stocks",
    "ETF": "ETF",
    "복리": "Compound Interest",
    "분산투자": "Diversification",
    "이동평균선": "Moving Average",
    "백테스트": "Backtest",
    "🤖 초등 맞춤형 AI 퀀트 튜터": "🤖 Elementary AI Quant Tutor",
    "⚖️ 나만의 멀티팩터 가중치 실험기": "⚖️ Multi-Factor Weight Simulator",
    "원클릭 전략 프리셋": "One-Click Strategy Presets",
    "균형 마법공식형 40:40:20": "Balanced Magic Formula 40:40:20",
    "저평가 가치투자형 60:30:10": "Deep Value 60:30:10",
    "성장 모멘텀형 20:30:50": "Growth Momentum 20:30:50",
    "가치 (저PER · 저PBR)": "Value (Low PER · Low PBR)",
    "수익성 (고ROE · 영업이익률)": "Profitability (High ROE · OPM)",
    "모멘텀 (12개월 추세)": "Momentum (12M Trend)",
    "정규화 비중(100%)": "Normalized Weights (100%)",
    "🏆 현재 1위 종목": "🏆 Current #1 Stock",
    "📊 Top 3 평균 PER": "📊 Top 3 Avg PER",
    "💎 Top 3 평균 ROE": "💎 Top 3 Avg ROE",
    "순위": "Rank",
    "기업명 · 업종": "Company · Sector",
    "종합 퀀트 점수": "Quant Score",
    "📝 퀀트 탐구 일지 (수행평가 워크시트)": "📝 Quant Research Journal (Worksheet)",
    "학년·반·번호·이름": "Grade · Class · No · Name",
    "탐구 차시 및 주제": "Lesson & Research Topic",
    "1. 가설 설정 (Hypothesis)": "1. Hypothesis",
    "2. 실험 설계 (사용 지표·대상 종목·리밸런싱 조건)": "2. Experiment Design (Factors · Universe · Rebalancing)",
    "3. 실험 결과 (CAGR, MDD, 승률 등 웹앱 측정 수치)": "3. Results (CAGR, MDD, Win Rate)",
    "4. 데이터 기반 결론 및 한계점 성찰": "4. Data-Driven Conclusion & Reflection",
    "임시저장": "Save Draft",
    "텍스트(.txt) 다운로드": "Download (.txt)",
    "A4 보고서 인쇄 / PDF 저장": "Print A4 / Save PDF",
    "🤖 중등 맞춤형 AI 퀀트 튜터": "🤖 Middle School AI Quant Tutor",
    "전송": "Send",
    "설정": "Settings",
    "답변 복사": "Copy",

    // 공통 버튼·단위·정렬
    "내림차순 ↑": "Desc ↑",
    "오름차순 ↓": "Asc ↓",
    "대기 중": "Waiting",
    "저장": "Save",
    "취소": "Cancel",
    "확인": "Confirm",
    "종목": "Ticker",
    "한국": "KR",
    "미국": "US",
    "국내": "KR",
    "해외": "US/Global",
    "원": "KRW",
    "개월": "mo",
    "실선": "Solid",
    "점선": "Dashed",
    "짧은 점선": "Dotted",
    "선형": "Linear",
    "로그(Log)": "Log",
    "📥 CSV 저장": "📥 Export CSV",
    "🤖 AI에게 이 결과 진단받기": "🤖 Diagnose with AI",
    "✨ AI 분석": "✨ AI Analysis",
    "데이터를 불러오는 중...": "Loading data...",
    "⚠️ 게스트 모드 이용 중: 기록 및 설정이 계정에 저장되지 않습니다 (로그인 시 자동 동기화)": "⚠️ Guest Mode: History & settings are not synced to your account (Log in to sync)",
    "Google 로그인": "Google Log In",

    // HOME 체크리스트 조건 & 상태
    "CNN Fear & Greed 극단적 공포": "CNN Fear & Greed Extreme Fear",
    "CNN Fear & Greed 극단적 탐욕": "CNN Fear & Greed Extreme Greed",
    "VIX 30 돌파 후 1개월(20일) 경과": "VIX > 30 for 1 Month (20D)",
    "RSI(14) 과매도": "RSI(14) Oversold",
    "RSI 70 돌파 후 하향 이탈": "RSI > 70 Breakdown",
    "S&P 500 52주 고점 대비 급락": "S&P 500 Drop vs 52W High",
    "S&P 500 월간 급락 경보": "S&P 500 Monthly Drop Alert",
    "20일 이동평균 과도 낙폭": "20D SMA Oversold Dip",
    "20일 이동평균선 과열 이격": "20D SMA Overheated Spread",
    "20일선·60일선·200일선": "20D · 60D · 200D SMA",
    "200일선·200주선 동시 이탈": "Below 200D & 200W SMA",
    "KOSPI PBR 저평가 진입": "KOSPI PBR Undervalued Zone",
    "삼성전자 PBR 1배 이하 저평가": "Samsung Elec. PBR ≤ 1.0x",
    "삼성전자 PBR 고평가 과열": "Samsung Elec. PBR Overvalued",
    "MACD(12,26,9) 데드크로스": "MACD(12,26,9) Dead Cross",
    "60일 이격도 130 법칙": "60D Disparity 130 Rule",
    "[단기]": "[Short]",
    "월말 종가 기준 5개월 이평선 이탈": "Month-End Close Below 5M SMA",
    "'개미 돈이 몰렸다'는 뉴스를 보았는가?": "Heard news of 'Retail FOMO inflow'?",
    "'이번엔 다르다', 콜 3번 이상 들었는가?": "Heard 'This time is different' 3+ times?",
    "직접 확인 후 체크": "Manual check",
    "심리 확인 후 체크": "Sentiment check",
    "미체크": "Unchecked",
    "체크됨": "Checked",
    "매수 대기": "Buy Watch",
    "매수 주목": "Buy Alert",
    "안정": "Stable",
    "과열 주의": "Overheat Watch",
    "매도 경보": "Sell Alert",
    "비교 벤치마크": "Benchmark",

    // HOME 펀더멘털 & 수급
    "펀더멘털 & 밸류에이션": "Fundamentals & Valuation",
    "펀더멘털 & 질적 성장성": "Fundamentals & Quality Growth",
    "수급 강도 & 기관·공매도 지표": "Institutional & Short Interest",
    "핵심 지표": "Key Metric",
    "현재 값": "Current Value",
    "업종/기준 평가": "Assessment",
    "실제 / 컨센서스": "Actual / Consensus",
    "수급 항목": "Flow Metric",
    "시그널 해석": "Signal",
    "기간": "Period",
    "외국인 순매수": "Foreign Net",
    "기관 순매수": "Inst Net",
    "개인 순매수": "Retail Net",
    "PER (주가수익비율)": "P/E Ratio",
    "PBR (주가순자산비율)": "P/B Ratio",
    "ROE (자기자본이익률)": "ROE",
    "영업이익률 (OPM)": "Operating Margin (OPM)",
    "PEG 비율": "PEG Ratio",
    "매출 성장률 (YoY)": "Revenue Growth (YoY)",
    "월가 평균 목표가 (괴리율)": "Wall St. Target (Upside)",
    "기관 보유 비율": "Institutional Ownership",
    "유통주식 공매도 비율": "Short % of Float",
    "상대 거래량 (RVOL 20일)": "Relative Volume (20D)",
    "추세 수급 (50일 / 200일선)": "Trend (50D / 200D SMA)",
    "펀더멘털 우수": "Strong Fundamentals",
    "고성장·우량 펀더멘털": "High Growth & Quality",
    "외국인·기관 쌍끌이 매수": "Foreign + Inst Net Buying",
    "수급 이탈 / 관망": "Weak Flow / Neutral",
    "저평가 구간": "Undervalued",
    "자산가치 이상 할증": "Priced Above Book",
    "자본효율 우수 (10%+)": "Strong ROE (10%+)",
    "양호한 수익 구조 (10%+)": "Healthy Margin (10%+)",
    "일반 배당": "Standard Dividend",
    "분석 조회": "Analyze",

    // 실험실 (계절성/영구/올웨더/동적/마법공식)
    "전략 파라미터 제어": "Strategy Parameters",
    "계절성 스위칭 vs Buy & Hold 1:1 비교": "Seasonality Switching vs Buy & Hold",
    "매월 첫날 적립금": "Monthly Contribution",
    "백테스트 투자 기간 설정": "Backtest Period",
    "백테스트 기간 설정 (1970~)": "Backtest Period (1970~)",
    "시작 날짜 (Start: 1970~)": "Start Date (1970~)",
    "종료 날짜 (End: 최신)": "End Date (Latest)",
    "자산 배분 비중 (합계 100%)": "Asset Allocation (Total 100%)",
    "4대 자산 배분 비중 (합계 100%)": "4-Asset Allocation (Total 100%)",
    "합계: 100%": "Total: 100%",
    "+ 종목 추가": "+ Add Ticker",
    "✨ 100% 자동 맞춤": "✨ Auto-Balance 100%",
    "강세 계절성 (매수 보유 달)": "Bullish Seasonality (Active Months)",
    "계절성 스위칭 설정 (매수 보유 달)": "Seasonality Switching (Active Months)",
    "🎃 할로윈(11~4월)": "🎃 Halloween (Nov-Apr)",
    "🎅 산타(11~1월)": "🎅 Santa (Nov-Jan)",
    "☀️ 서머(6~8월)": "☀️ Summer (Jun-Aug)",
    "🌱 상반기(1~6)": "🌱 H1 (Jan-Jun)",
    "💎 전체보유": "💎 Hold All",
    "🛡️ 전량파킹": "🛡️ All Cash",
    "💎 전체보유(클래식)": "💎 Classic Hold All",
    "파킹": "Cash",
    "영구보유": "Perm Hold",
    "정기 리밸런싱 주기": "Rebalancing Frequency",
    "1개월(매월)": "1M (Monthly)",
    "3개월(분기)": "3M (Quarterly)",
    "6개월(반기)": "6M (Semi-Annual)",
    "12개월(1년)": "12M (Annual)",
    "36개월(3년)": "36M (3Y)",
    "60개월(5년)": "60M (5Y)",
    "월간(1M)": "Monthly (1M)",
    "분기(3M)": "Quarterly (3M)",
    "반기(6M)": "Semi-Annual (6M)",
    "1년(12M)": "Annual (12M)",
    "거래 비용 & 안전자산 설정": "Trading Cost & Safe Asset",
    "거래 비용 & 벤치마크 설정": "Trading Cost & Benchmark",
    "리밸런싱 편도 거래비용/슬리피지 (%)": "One-way Slippage / Fee (%)",
    "포트폴리오 비중": "Portfolio Allocation",
    "계절성 매수 월": "Active Months",
    "데이터 소스": "Data Source",
    "백테스트 기간": "Backtest Period",
    "백테스트 종합 성과 요약 (Executive Summary)": "Backtest Executive Summary",
    "해당 전략 vs 단순 보유(Buy & Hold) 전략 성과 비교표": "Strategy vs Buy & Hold Performance Matrix",
    "핵심 퀀트 지표 (Key Metrics)": "Key Metrics",
    "계절성 스위칭 전략": "Seasonality Switching",
    "단순 보유 전략 (Buy & Hold)": "Buy & Hold",
    "성과 차이 / 우위 (Alpha)": "Alpha / Difference",
    "TR (총 누적 수익률)": "Total Return (TR)",
    "연평균 CAGR (복리수익률)": "CAGR (Annualized)",
    "전체 기간 MDD (최대 낙폭)": "Max Drawdown (MDD)",
    "최대 낙폭 (전체 MDD)": "Max Drawdown (MDD)",
    "최악의 해의 MDD (Worst Year MDD)": "Worst Year MDD",
    "MAR 비율 (CAGR / |MDD|)": "MAR Ratio (CAGR / |MDD|)",
    "최종 평가 금액": "Final Portfolio Value",
    "최종 자산 평가액": "Final Portfolio Value",
    "순수익 (Net Profit)": "Net Profit",
    "소르티노 지수 (Sortino Ratio)": "Sortino Ratio",
    "월간 승률 (Win Rate)": "Monthly Win Rate",
    "연율화 변동성 (Volatility)": "Annualized Volatility",
    "안전자산 대피 비중": "Safe Asset Ratio",
    "역사적 위기 구간별 방어력 분석 (Crisis Stress Test)": "Crisis Stress Test",
    "위기 국면 (Crisis Period)": "Crisis Period",
    "S&P 500 수익률": "S&P 500 Return",
    "전통 60/40 수익률": "60/40 Return",
    "방어 알파 (vs S&P 500)": "Defense Alpha (vs S&P 500)",
    "포트폴리오 누적 자산 성장 곡선 (Growth of Wealth - Log Scale)": "Growth of Wealth (Log Scale)",
    "언더워터 낙폭 비교 차트 (Underwater Drawdown)": "Underwater Drawdown Comparison",
    "영구 포트폴리오 제어": "Permanent Portfolio Controls",
    "미국 주식 (SPY)": "US Equities (SPY)",
    "장기 국채 (TLT)": "Long-Term Treasuries (TLT)",
    "금 현물 (GLD)": "Gold (GLD)",
    "현금/단기채 (BIL)": "Cash / T-Bills (BIL)",
    "12개월 상시보유": "12M Always Held",
    "안전자산 파킹": "Safe Asset Parking",
    "변동성 주의": "High Volatility",
    "양호": "Good",
    "우위": "Outperform",
    "방어": "Protected",

    // 계절성 탭
    "최근 20년간 상승 확률 상위 종목": "Top Stocks by 20Y Win Rate",
    "최근 20년간 상승 확률 하위 10종목": "Bottom 10 Stocks by 20Y Win Rate",
    "상위 10개만 보기": "Show Top 10",
    "70% 이상 전체 종목 보기": "Show All 70%+",
    "월별 전략 브리핑": "Monthly Strategy Briefing",
    "평균수익률": "Avg Return",
    "상승/기준": "Up / Years",
    "상승확률": "Win Rate",
    "클릭 시 모의 시뮬레이션 이동": "Click to open Paper Trading",

    // 놀이터 (차트게임 & 모의 시뮬레이션)
    "연습 모드": "Practice Mode",
    "데이터 모드": "Career Data Mode",
    "게임 시작하기": "Start Game",
    "리셋": "Reset",
    "트레이딩 성적": "Trading Stats",
    "내 게임 기록 보기": "View My Game History",
    "명예의 전당": "Hall of Fame",
    "도전자 대기 중": "Waiting for Challenger",
    "닉네임 변경": "Edit Nickname",
    "잔고 갱신": "Refresh Balance",
    "보유수량": "Qty Held",
    "가능수량": "Available Qty",
    "매입단가": "Avg Cost",
    "수익률(%)": "Return (%)",
    "분기별 (최근 3년 · 12분기)": "Quarterly (3Y · 12Q)",
    "연간 (최근 3개년)": "Annual (Last 3Y)",
    "전체 지표": "All Metrics",
    "손익·수익성": "Profitability",
    "재무·현금흐름": "Balance & Cash Flow",
    "매출액": "Revenue",
    "영업이익": "Operating Income",
    "당기순이익": "Net Income",
    "영업이익률(%)": "Operating Margin (%)",
    "단위: 조/억원": "Unit: 100M / T KRW",
    "목표 비중": "Target Weight",
    "최대 낙폭 (Worst MDD)": "Worst MDD",
    "샤프 지수 (Sharpe)": "Sharpe Ratio",
    "부채비율 (%)": "Debt Ratio (%)",
    "범위": "Range",
    "가변 비중": "Dynamic Weight",
    "영업이익률": "Operating Margin",
    "거래량": "Volume",
    "참고도서 및 참고사이트": "References",

    // 체크리스트 정확 문구 보완
    "VIX 30 돌파 후 1개월(28일) 경과": "VIX > 30 for 1 Month (28D)",
    "VIX 30 돌파 후 1개월(28일)경과": "VIX > 30 for 1 Month (28D)",
    "20일 이평선 과도 하회": "20D SMA Oversold Dip",
    "20일 이평선 과열 이격": "20D SMA Overheated Spread",
    "'개미 돈이 몰렸다.'는 뉴스를 보았는가?": "Heard news of 'Retail FOMO inflow'?",
    "'이번엔 다르다.'를 3번 이상 들었는가?": "Heard 'This time is different' 3+ times?",
    "대중문화 · 매크로 이색 계절성 지표": "Pop Culture · Macro Alternative Cycle Indicator",
    "🚨 GTA 출시와 글로벌 경제 위기 평행이론": "🚨 GTA Releases & Global Economic Crisis Parallel",
    "역대 GTA 시리즈의 대형 타이틀 출시 연도와 글로벌 거시경제 변곡점이 맞물린 흥미로운 사이클 타임라인입니다.": "An intriguing cycle timeline linking major GTA series launches with global macroeconomic inflection points.",
    "🚨 GTA 평행이론": "🚨 GTA Macro Cycle",
    "GTA 6 예정일": "GTA 6 Target Date",
    "1997년": "1997",
    "1999년": "1999",
    "2001년": "2001",
    "2008년": "2008",
    "2013년": "2013",
    "2021년": "2021",
    "2026년 (예정)": "2026 (Est.)",
    "LIVE 카운트다운": "LIVE Countdown",
    "아시아 외환위기": "Asian Financial Crisis",
    "닷컴 버블 형성 및 과열": "Dot-Com Bubble Formation & Overheating",
    "닷컴 버블 붕괴 · 미국 경기침체": "Dot-Com Crash & U.S. Recession",
    "글로벌 금융위기": "Global Financial Crisis",
    "유럽 재정위기 여파": "European Debt Crisis Aftermath",
    "코로나19 팬데믹 · 글로벌 공급망·경제 충격": "COVID-19 & Global Supply Chain Shock",
    "❓ 다음 매크로 변곡점은?": "❓ Next Macro Inflection Point?",
    "이 지표는 대중문화와 거시경제 변곡점의 흥미로운 상관관계를 보여주는 이색 보조 지표(Meme/Cycle Indicator)이며, 실제 매도 결정은 대시보드의 매도 체크리스트 및 펀더멘털·추세 지표와 함께 종합 판단해야 합니다.": "This is an alternative Meme/Cycle Indicator illustrating pop-culture and macro inflection parallels; actual sell decisions should combine the Sell Checklist, fundamentals, and trend indicators.",
    "📅 GTA6 출시일": "📅 GTA6 Release",
    "📅 10년 주기 끝자리 5년 매수 구간 (1년 전 11월~)": "📅 Decade Year-Ending-in-5 Buy Window (From Nov Prior Year)",
    "끝자리 4년 11월 ~ 끝자리 5년 12월": "Nov (Year ending 4) ~ Dec (Year ending 5)",
    "🎮 GTA 6 출시 2개월(60일) 전 매크로 경계 구간": "🎮 GTA 6 Release Within 2 Months (60 Days) Macro Watch",
    "출시 D-60 ~ D-Day": "D-60 to D-Day",
    "📜 역대 GTA 출시 vs 경제 위기 히스토리 (6회)": "📜 Historical GTA Releases vs Economic Crises (6 Events)",
    "수동 확인 후 체크": "Manual check",
    "VIX ≥ 30 이후 28일+": "VIX ≥ 30 for 28D+",
    "VIX > 30 이후 28일+": "VIX > 30 for 28D+",
    "52주 MDD ≤ -14%": "52W MDD ≤ -14%",
    "종가 ≤ 20일선 × 0.85 (-15%)": "Close ≤ 20D SMA × 0.85 (-15%)",
    "종가 < 200일선 AND < 200주선": "Close < 200D SMA & < 200W SMA",
    "KOSPI PBR ≤ 0.90배": "KOSPI P/B ≤ 0.90x",
    "삼성전자 PBR ≤ 1.00배 (0.9~1.0배 권역)": "Samsung Elec. P/B ≤ 1.00x (0.9~1.0x)",
    "최근 5일 > 70 후 현재 ≤ 70": "5D High > 70, Now ≤ 70",
    "종가 ≥ 20일선 × 1.15 (+15%)": "Close ≥ 20D SMA × 1.15 (+15%)",
    "MACD < Signal 하향 교차": "MACD < Signal Bearish Cross",
    "60일 이격도 ≥ 130 (종가 ≥ 60일선 × 1.30)": "60D Disparity ≥ 130 (Close ≥ 60D × 1.30)",
    "월말 종가 < 5개월 이동평균선 (5M SMA)": "Month-End Close < 5M SMA",
    "일간 수익률 ≤ -1.5%": "Daily Return ≤ -1.5%",
    "삼성전자 PBR ≥ 2.10배": "Samsung Elec. P/B ≥ 2.10x",

    // 실험실 좌측 패널 보완
    "체크된 달:": "Checked:",
    "보유 / 미체크 달:": "Active / Unchecked:",
    "정기 리밸런싱 주기 (Rebalancing)": "Rebalancing Frequency",
    "포트폴리오 자산 비중을 원래 목표치로 재조정하는 주기 (1~360개월). Buy & Hold 및 계절성 보유 구간 모두에 정기 리밸런싱이 적용됩니다.": "Frequency (1–360 months) to rebalance weights back to target. Applies to both Buy & Hold and active seasonal periods.",
    "포트폴리오 자산 비중을 원래 목표치로 재조정하는 주기(1~360개월). Buy & Hold 및 계절성 보유 구간 모두에 정기 리밸런싱이 적용됩니다.": "Frequency (1–360 months) to rebalance weights back to target. Applies to both Buy & Hold and active seasonal periods.",
    "1개월 (매월 리밸런싱)": "1M (Monthly Rebalancing)",

    // 계절성 미국/한국 종목 및 업종 84종
    "에스티로더 (EL)": "Estée Lauder (EL)",
    "방위산업·항공": "Aerospace & Defense",
    "2차전지부품": "Battery Parts",
    "2차전지소재": "Battery Materials",
    "2차전지소재 지주사": "Battery Holding",
    "2차전지소재·화학": "Battery & Chem",
    "2차전지장비": "Battery Equip",
    "IT서비스": "IT Services",
    "건설기계": "Construction Mach",
    "건자재·화학": "Building Mat & Chem",
    "게임": "Gaming",
    "광고": "Advertising",
    "교육": "Education",
    "금융": "Financials",
    "금융지주": "Financial Holding",
    "디스플레이": "Display",
    "디스플레이소재": "Display Materials",
    "레저": "Leisure",
    "로봇": "Robotics",
    "리튬1차전지": "Lithium Battery",
    "미디어 IT": "Media IT",
    "미디어·콘텐츠": "Media & Content",
    "미용의료기기": "Aesthetic MedTech",
    "바이오": "Biotech",
    "바이오·미용의약품": "Bio & Aesthetics",
    "반도체": "Semiconductors",
    "반도체 세정·코팅": "Semi Cleaning",
    "반도체 후공정": "Semi OSAT",
    "반도체기판": "Semi Substrates",
    "반도체부품": "Semi Parts",
    "반도체소재": "Semi Materials",
    "반도체소재·필터": "Semi Mat & Filter",
    "반도체장비": "Semi Equipment",
    "발전소 설계": "Power Engineering",
    "방위산업": "Defense",
    "방위산업·철도": "Defense & Rail",
    "보안서비스": "Security",
    "부동산·레저": "Real Estate & Leisure",
    "비철금속": "Non-Ferrous Metals",
    "생명보험": "Life Insurance",
    "석유화학·섬유": "Petrochem & Textile",
    "손해보험": "P&C Insurance",
    "승강기": "Elevators",
    "시멘트": "Cement",
    "식품": "Food",
    "식품지주": "Food Holding",
    "신재생에너지": "Renewable Energy",
    "에너지": "Energy",
    "엔터테인먼트": "Entertainment",
    "우주항공": "Aerospace",
    "유통": "Retail",
    "의류": "Apparel",
    "의류 OEM": "Apparel OEM",
    "자동차": "Automobiles",
    "자동차부품": "Auto Parts",
    "전력": "Electric Power",
    "전력기기": "Power Equipment",
    "전선": "Power Cables",
    "전자·반도체 검사장비": "Semi Test Equip",
    "전자부품": "Electronics",
    "정유": "Refining",
    "제약": "Pharma",
    "제약지주": "Pharma Holding",
    "조선": "Shipbuilding",
    "조선기자재": "Marine Equip",
    "주류·식품": "Beverage & Food",
    "증권지주": "Securities Holding",
    "지주사": "Holding Co.",
    "지주사·방위산업": "Holding & Defense",
    "철강 포장·부원료": "Steel & Packaging",
    "철강지주": "Steel Holding",
    "타이어": "Tires",
    "통신": "Telecom",
    "통신장비": "Telecom Equip",
    "필수소비재": "Consumer Staples",
    "항공지주": "Airline Holding",
    "해운": "Shipping",
    "화장품": "Cosmetics",
    "화장품 OEM": "Cosmetics OEM",
    "화장품·생활용품": "Cosmetics & HPC",
    "화장품지주": "Cosmetics Holding",
    "화학": "Chemicals",
    "화학·2차전지소재": "Chem & Battery",
    "화학·목재": "Chem & Wood",
    "화학·섬유": "Chem & Fiber",
    "화학·태양광": "Chem & Solar",
  };

  const KO_TO_JA = {
    // 상단 내비게이션 & 모바일 드로어 & 서브 메뉴
    "HOME": "ホーム",
    "실험실": "ラボ",
    "계절성": "季節性",
    "My dart": "My Dart",
    "My Dart": "My Dart",
    "My Open Dart": "My Open Dart",
    "10-Q": "10-Q",
    "My Dart 공시 분석:": "My Dart 開示分析:",
    "놀이터": "プレイグラウンド",
    "퀀트교육연구소": "クオンツ教育研究所",
    "초등": "初等",
    "중등": "中等",
    "퀀트 백테스트 실험실:": "クオンツバックテストラボ:",
    "계절성 분석:": "季節性分析:",
    "실전 트레이딩 놀이터:": "実践トレーディング:",
    "퀀트교육연구소:": "クオンツ教育研究所:",
    "영구 포트폴리오": "パーマネント・ポートフォリオ",
    "올웨더 포트폴리오": "オールウェザー・ポートフォリオ",
    "올웨더 포트폴리오 (Ray Dalio)": "オールウェザー・ポートフォリオ",
    "동적 자산 배분": "動的資産配分",
    "동적 자산 배분 (Dynamic)": "動的資産配分",
    "마법공식": "魔法の公式",
    "계절별 추천종목": "季節別おすすめ銘柄",
    "종목별 계절성": "銘柄別季節性",
    "월별 히트맵": "月別ヒートマップ",
    "차트게임": "チャートゲーム",
    "🎮 차트게임": "🎮 チャートゲーム",
    "모의 시뮬레이션": "模擬トレード",
    "📈 모의 시뮬레이션": "📈 模擬トレード",
    "로그인": "ログイン",
    "로그아웃": "ログアウト",
    "환경설정": "環境設定",
    "최신 주가 데이터 새로고침": "最新株価データを更新",
    "Yahoo Finance 데이터 확인 중...": "Yahoo Finance データ確認中...",
    "Yahoo Finance 실시간 & 1970년대 합성 데이터 연동": "Yahoo Finance リアルタイム & 1970年代合成データ連携",

    // 인트로 게이트
    "5대 퀀트 전략 & 백테스트 터미널": "5大クオンツ戦略＆バックテストターミナル",
    "한·미 기업 펀더멘털 & 공시 AI 분석": "韓米企業ファンダメンタル＆開示AI分析",
    "실전 차트 매매 훈련 & 데이터 모드": "実践チャート売買訓練＆データモード",
    "Google 계정으로 로그인하고 시작하기": "Googleアカウントでログインして開始",
    "건너뛰기 →": "スキップ →",
    "비로그인(게스트) 모드로 입장합니다. [놀이터(차트게임·모의 시뮬레이션)]의 계좌·전적 기록이 서버에 저장되지 않으며, 재접속 시 AI·OpenDART API 키와 차트 설정을 매번 다시 입력해야 합니다.": "ゲストモードで入場します。プレイグラウンドの口座・取引履歴はサーバーに保存されず、再接続時にAPIキーやチャート設定の再入力が必要です。",
    "계속 진행 시": "続行すると、",
    "에 동의하게 됩니다.": "に同意したことになります。",

    // 환경설정 모달
    "🤖 AI API": "🤖 AI API",
    "🔑 OpenDART": "🔑 OpenDART",
    "📈 차트게임 지표": "📈 チャート指標",
    "🌐 언어": "🌐 言語",
    "표시 닉네임 (선택)": "表示ニックネーム (任意)",
    "대시보드에 표시할 닉네임": "ダッシュボードに表示するニックネーム",
    "AI 서비스 제공자": "AIプロバイダー",
    "모델 선택": "モデル選択",
    "API Key (브라우저 localStorage 저장)": "APIキー (ブラウザlocalStorage保存)",
    "AI API 키를 입력하세요": "AI APIキーを入力してください",
    "설정 저장하기": "設定を保存",
    "🎨 기본 색상 초기화": "🎨 デフォルト色に初期化",
    "화면 표시 언어 선택": "表示言語の選択",
    "선택한 언어가 대시보드 메뉴, 환경설정 및 주요 화면에 즉시 적용됩니다.": "選択した言語がダッシュボードや設定画面に即時適用されます。",
    "한국어 (Korean)": "韓国語 (Korean)",
    "영어 (English)": "英語 (English)",
    "日本語(Japanese)": "日本語(Japanese)",
    "적용하기": "適用する",
    "닫기": "閉じる",

    // HOME 대시보드 · 체크리스트 · 수급
    "레버리지·지수 매수/매도 신호등 체크리스트": "買い/売りシグナルチェックリスト",
    "매수/매도 신호등 체크리스트": "買い/売りシグナルチェックリスト",
    "데이터 불러오는 중...": "データ読み込み中...",
    "실시간 시장 지표 및 공포지수 조회 중...": "リアルタイム市場指標・恐怖指数を取得中...",
    "새로고침": "更新",
    "조회 중...": "取得中...",
    "최근 갱신": "最終更新",
    "매수 체크리스트": "買いチェックリスト",
    "매도 체크리스트": "売りチェックリスト",
    "공포 구간": "恐怖ゾーン",
    "안정 구간": "安定ゾーン",
    "극단적 공포": "極端な恐怖",
    "공포": "恐怖",
    "중립": "中立",
    "탐욕": "強欲",
    "극단적 탐욕": "極端な強欲",
    "조건 항목": "条件項目",
    "기준": "基準",
    "현재 수치": "現在値",
    "신호": "シグナル",
    "국내주식 펀더멘털 & 수급 분석": "韓国株ファンダメンタル & 需給分析",
    "해외주식 펀더멘털 분석": "米国株ファンダメンタル分析",
    "투자자별 수급 동향 (외국인·기관·개인)": "投資家別需給動向 (外国人・機関・個人)",
    "외국인": "外国人",
    "기관": "機関",
    "개인": "個人",
    "순매수": "純買い",
    "순매도": "純売り",
    "최근 1거래일 (주)": "直近1営業日 (株)",
    "최근 2거래일 (주)": "直近2営業日 (株)",
    "최근 3거래일 (주)": "直近3営業日 (株)",
    "최근 4거래일 (주)": "直近4営業日 (株)",
    "최근 5거래일 (주)": "直近5営業日 (株)",
    "최근 20거래일 (주)": "直近20営業日 (株)",
    "전체보기": "すべて見る",

    // 백테스트 & 스크리너 핵심 금융 용어
    "연평균 수익률": "年率リターン (CAGR)",
    "연평균 수익률 (CAGR)": "年率リターン (CAGR)",
    "최대낙폭": "最大ドローダウン (MDD)",
    "최대낙폭 (MDD)": "最大ドローダウン (MDD)",
    "샤프 지수": "シャープレシオ",
    "샤프 지수 (Sharpe Ratio)": "シャープレシオ (Sharpe Ratio)",
    "승률": "勝率",
    "리밸런싱 주기": "リバランス周期",
    "백테스트 실행": "バックテスト実行",
    "전략 백테스트 실행": "戦略バックテスト実行",
    "현재 조건 종목 스크리닝": "条件一致銘柄をスクリーニング",
    "초기 자본금": "初期資金",
    "종목명": "銘柄名",
    "현재가": "現在値",
    "등락률": "騰落率",
    "시가총액": "時価総額",
    "조회": "照会",
    "매수": "買い",
    "매도": "売り",
    "보유 종목": "保有銘柄",
    "체결 내역": "約定履歴",
    "내 잔고": "口座残高",
    "재무제표": "財務諸表",
    "뉴스 및 시황": "ニュース・市況",

    // 놀이터 (차트게임 & 모의 시뮬레이션)
    "전량매도": "全売却",
    "전량 매도": "全売却",
    "다음봉": "次の足",
    "다음 봉": "次の足",
    "1봉 진행": "次の足",
    "자동진행": "自動進行",
    "자동 진행": "自動進行",
    "총자산": "総資産",
    "총 평가자산": "総資産",
    "수익률": "収益率",
    "총 수익률(%)": "総収益率 (%)",
    "평가손익": "評価損益",
    "실현손익": "実現損益",
    "주문 가능 예수금": "注文可能現金",
    "매입금액": "買付金額",
    "평가금액": "評価額",
    "시장가": "成行",
    "지정가": "指値",
    "주문 단가": "注文単価",
    "주문 수량": "注文数量",
    "예상 주문금액": "予想注文金額",
    "매수 주문 실행": "買い注文実行",
    "매도 주문 실행": "売り注文実行",
    "전체": "すべて",
    "뉴스": "ニュース",
    "공시": "開示",
    "새 게임": "新規ゲーム",
    "잔고 리셋": "残高リセット",
    "크게 보기": "拡大表示",
    "일봉": "日足",
    "주봉": "週足",
    "월봉": "月足",
    "분봉": "分足",
    "초기화": "リセット",

    // 푸터
    "개인정보 처리방침": "プライバシーポリシー",
    "문의하기": "お問い合わせ",
    "사이트맵": "サイトマップ",
    "참고도서 및 참고사이트": "参考書籍・参考サイト",

    // 래리 윌리엄즈 퀀트 시그널
    "래리 윌리엄즈 퀀트 시그널": "ラリー・ウィリアムズ シグナル",
    "래리 윌리엄즈 퀀트 시그널 (변동성 돌파 · 웁스 · WVF)": "ラリー・ウィリアムズ クオンツシグナル (VB・Oops!・WVF)",
    "분석 실행": "分析実行",
    "① 오늘의 조합 자물쇠 상태": "① 本日のセットアップ条件",
    "② 금일 목표가 & 웁스 기준가": "② ブレイク目標値 & Oops!基準",
    "③ 자금관리 권장 매수 수량": "③ 資金管理 推奨数量",
    "④ 최근 3년 백테스트 성과": "④ 直近3年バックテスト成果",
    "최근 시그널 발생 내역 (First Profitable Open 청산)": "直近シグナル履歴 (First Profitable Open)",
    "발생일": "エントリー日",
    "청산일": "決済日",
    "전략 유형": "戦略タイプ",
    "진입가": "エントリー値",
    "청산가": "決済値",
    "순수익률(%)": "純収益率 (%)",
    "보유일": "保有日数",
    "청산 사유": "決済理由",

    // 퀀트교육연구소
    "초등 퀀트 탐험대: 숫자와 규칙으로 배우는 슬기로운 경제·데이터 탐험": "初等クオンツ探検隊：数字とルールで学ぶ経済・データ探検",
    "중등 퀀트 팩터 연구소: 데이터 분석과 알고리즘으로 검증하는 투자 원리": "中等クオンツファクター研究所：データ分析とアルゴリズムで検証する投資原理",
    "지금 웹앱에서 실습하기": "ウェブアプリで実習する",
    "탐구 일지 적으러 돌아가기": "探究日誌を書きに戻る",
    "초등 퀀트 탐험대로 돌아가기": "初等クオンツ探検隊に戻る",
    "미션 닫기": "ミッションを閉じる",
    "2022 개정 교육과정 5차시 수업 로드맵": "2022改訂教育課程 5時限ロードマップ",
    "⛄ 복리 눈사람 시뮬레이터": "⛄ 複利雪だるまシミュレーター",
    "매달 모으는 용돈": "毎月の積立額",
    "모으는 기간": "積立期間",
    "연평균 수익률 (눈사람 굴리기 속도)": "年平均リターン (雪だるま速度)",
    "🐷 그냥 저금통에 모았을 때 (원금 합계)": "🐷 貯金箱のみ (元本合計)",
    "⛄ 복리 눈사람으로 굴렸을 때 (최종 자산)": "⛄ 複利雪だるま (最終資産)",
    "✨ 불어난 눈덩이 수익": "✨ 複利運用益",
    "🃏 초등 눈높이 퀀트 용어 플립 카드": "🃏 クオンツ用語3Dフリップカード",
    "클릭해서 뒤집기": "クリックして裏返す",
    "오늘의 초등 퀀트 퀴즈": "今日の初等クオンツクイズ",
    "다시 풀기": "やり直す",
    "주식": "株式",
    "ETF": "ETF",
    "복리": "複利",
    "분산투자": "分散投資",
    "이동평균선": "移動平均線",
    "백테스트": "バックテスト",
    "🤖 초등 맞춤형 AI 퀀트 튜터": "🤖 初等向けAIクオンツチューター",
    "⚖️ 나만의 멀티팩터 가중치 실험기": "⚖️ マルチファクター重み付け実験器",
    "원클릭 전략 프리셋": "ワンクリック戦略プリセット",
    "균형 마법공식형 40:40:20": "バランス魔法の公式型 40:40:20",
    "저평가 가치투자형 60:30:10": "割安バリュー投資型 60:30:10",
    "성장 모멘텀형 20:30:50": "成長モメンタム型 20:30:50",
    "가치 (저PER · 저PBR)": "バリュー (低PER・低PBR)",
    "수익성 (고ROE · 영업이익률)": "収益性 (高ROE・営業利益率)",
    "모멘텀 (12개월 추세)": "モメンタム (12ヶ月トレンド)",
    "정규화 비중(100%)": "正規化比率 (100%)",
    "🏆 현재 1위 종목": "🏆 現在の1位銘柄",
    "📊 Top 3 평균 PER": "📊 Top 3 平均PER",
    "💎 Top 3 평균 ROE": "💎 Top 3 平均ROE",
    "순위": "順位",
    "기업명 · 업종": "企業名・業種",
    "종합 퀀트 점수": "総合スコア",
    "📝 퀀트 탐구 일지 (수행평가 워크시트)": "📝 クオンツ探究日誌 (ワークシート)",
    "학년·반·번호·이름": "学年・組・番号・氏名",
    "탐구 차시 및 주제": "探究テーマ",
    "1. 가설 설정 (Hypothesis)": "1. 仮説設定 (Hypothesis)",
    "2. 실험 설계 (사용 지표·대상 종목·리밸런싱 조건)": "2. 実験設計 (指標・対象銘柄・リバランス条件)",
    "3. 실험 결과 (CAGR, MDD, 승률 등 웹앱 측정 수치)": "3. 実験結果 (CAGR・MDD・勝率)",
    "4. 데이터 기반 결론 및 한계점 성찰": "4. データに基づく結論と考察",
    "임시저장": "一時保存",
    "텍스트(.txt) 다운로드": "テキスト(.txt)保存",
    "A4 보고서 인쇄 / PDF 저장": "A4印刷 / PDF保存",
    "🤖 중등 맞춤형 AI 퀀트 튜터": "🤖 中等向けAIクオンツチューター",
    "전송": "送信",
    "설정": "設定",
    "답변 복사": "コピー",

    // 공통 버튼·단위·정렬
    "내림차순 ↑": "降順 ↑",
    "오름차순 ↓": "昇順 ↓",
    "대기 중": "待機中",
    "저장": "保存",
    "취소": "キャンセル",
    "확인": "確認",
    "종목": "銘柄",
    "한국": "韓国",
    "미국": "米国",
    "국내": "韓国",
    "해외": "米国・海外",
    "원": "ウォン",
    "개월": "ヶ月",
    "실선": "実線",
    "점선": "破線",
    "짧은 점선": "点線",
    "선형": "線形",
    "로그(Log)": "対数(Log)",
    "📥 CSV 저장": "📥 CSV保存",
    "🤖 AI에게 이 결과 진단받기": "🤖 AIにこの結果を診断してもらう",
    "✨ AI 분석": "✨ AI分析",
    "데이터를 불러오는 중...": "データを読み込み中...",
    "⚠️ 게스트 모드 이용 중: 기록 및 설정이 계정에 저장되지 않습니다 (로그인 시 자동 동기화)": "⚠️ ゲストモード利用中：履歴や設定はアカウントに保存されません（ログインで自動同期）",
    "Google 로그인": "Googleログイン",

    // HOME 체크리스트 조건 & 상태
    "CNN Fear & Greed 극단적 공포": "CNN Fear & Greed 極端な恐怖",
    "CNN Fear & Greed 극단적 탐욕": "CNN Fear & Greed 極端な強欲",
    "VIX 30 돌파 후 1개월(20일) 경과": "VIX 30突破後 1ヶ月(20日)経過",
    "RSI(14) 과매도": "RSI(14) 売られすぎ",
    "RSI 70 돌파 후 하향 이탈": "RSI 70突破後の下抜け",
    "S&P 500 52주 고점 대비 급락": "S&P 500 52週高値比急落",
    "S&P 500 월간 급락 경보": "S&P 500 月間急落警報",
    "20일 이동평균 과도 낙폭": "20日移動平均 過度な下落",
    "20일 이동평균선 과열 이격": "20日移動平均 過熱乖離",
    "20일선·60일선·200일선": "20日・60日・200日線",
    "200일선·200주선 동시 이탈": "200日線・200週線 同時割れ",
    "KOSPI PBR 저평가 진입": "KOSPI PBR 割安圏入り",
    "삼성전자 PBR 1배 이하 저평가": "サムスン電子 PBR 1倍以下割安",
    "삼성전자 PBR 고평가 과열": "サムスン電子 PBR 割高過熱",
    "MACD(12,26,9) 데드크로스": "MACD(12,26,9) デッドクロス",
    "60일 이격도 130 법칙": "60日乖離率 130ルール",
    "[단기]": "[短期]",
    "월말 종가 기준 5개월 이평선 이탈": "月末終値 5ヶ月移動平均線割れ",
    "'개미 돈이 몰렸다'는 뉴스를 보았는가?": "「個人資金殺到」のニュースを見たか？",
    "'이번엔 다르다', 콜 3번 이상 들었는가?": "「今回は違う」と3回以上聞いたか？",
    "직접 확인 후 체크": "手動確認後チェック",
    "심리 확인 후 체크": "心理確認後チェック",
    "미체크": "未チェック",
    "체크됨": "チェック済",
    "매수 대기": "買い待機",
    "매수 주목": "買い注目",
    "안정": "安定",
    "과열 주의": "過熱注意",
    "매도 경보": "売り警報",
    "비교 벤치마크": "比較ベンチマーク",

    // HOME 펀더멘털 & 수급
    "펀더멘털 & 밸류에이션": "ファンダメンタル＆バリュエーション",
    "펀더멘털 & 질적 성장성": "ファンダメンタル＆質的成長性",
    "수급 강도 & 기관·공매도 지표": "需給強度＆機関・空売り指標",
    "핵심 지표": "主要指標",
    "현재 값": "現在値",
    "업종/기준 평가": "評価",
    "실제 / 컨센서스": "実績 / コンセンサス",
    "수급 항목": "需給項目",
    "시그널 해석": "シグナル解釈",
    "기간": "期間",
    "외국인 순매수": "外国人純買い",
    "기관 순매수": "機関純買い",
    "개인 순매수": "個人純買い",
    "PER (주가수익비율)": "PER (株価収益率)",
    "PBR (주가순자산비율)": "PBR (株価純資産倍率)",
    "ROE (자기자본이익률)": "ROE (自己資本利益率)",
    "영업이익률 (OPM)": "営業利益率 (OPM)",
    "PEG 비율": "PEGレシオ",
    "매출 성장률 (YoY)": "売上成長率 (YoY)",
    "월가 평균 목표가 (괴리율)": "目標株価平均 (乖離率)",
    "기관 보유 비율": "機関保有比率",
    "유통주식 공매도 비율": "浮動株空売り比率",
    "상대 거래량 (RVOL 20일)": "相対出来高 (RVOL 20日)",
    "추세 수급 (50일 / 200일선)": "トレンド需給 (50日/200日線)",
    "펀더멘털 우수": "ファンダメンタル優秀",
    "고성장·우량 펀더멘털": "高成長・優良ファンダメンタル",
    "외국인·기관 쌍끌이 매수": "外国人・機関 同時買い越し",
    "수급 이탈 / 관망": "需給弱含み・様子見",
    "저평가 구간": "割安圏",
    "자산가치 이상 할증": "資産価値以上プレミアム",
    "자본효율 우수 (10%+)": "資本効率優秀 (10%+)",
    "양호한 수익 구조 (10%+)": "良好な収益構造 (10%+)",
    "일반 배당": "通常配当",
    "분석 조회": "分析照会",

    // 실험실 (계절성/영구/올웨더/동적/마법공식)
    "전략 파라미터 제어": "戦略パラメータ制御",
    "계절성 스위칭 vs Buy & Hold 1:1 비교": "季節性スイッチング vs Buy & Hold 比較",
    "매월 첫날 적립금": "毎月積立額",
    "백테스트 투자 기간 설정": "バックテスト期間設定",
    "백테스트 기간 설정 (1970~)": "バックテスト期間設定 (1970~)",
    "시작 날짜 (Start: 1970~)": "開始日 (1970~)",
    "종료 날짜 (End: 최신)": "終了日 (最新)",
    "자산 배분 비중 (합계 100%)": "資産配分比率 (合計100%)",
    "4대 자산 배분 비중 (합계 100%)": "4大資産配分比率 (合計100%)",
    "합계: 100%": "合計: 100%",
    "+ 종목 추가": "+ 銘柄追加",
    "✨ 100% 자동 맞춤": "✨ 100%自動調整",
    "강세 계절성 (매수 보유 달)": "強気季節性 (保有月)",
    "계절성 스위칭 설정 (매수 보유 달)": "季節性スイッチング設定 (保有月)",
    "🎃 할로윈(11~4월)": "🎃 ハロウィン(11~4月)",
    "🎅 산타(11~1월)": "🎅 サンタ(11~1月)",
    "☀️ 서머(6~8월)": "☀️ サマー(6~8月)",
    "🌱 상반기(1~6)": "🌱 上半期(1~6月)",
    "💎 전체보유": "💎 全期間保有",
    "🛡️ 전량파킹": "🛡️ 全額待機",
    "💎 전체보유(클래식)": "💎 全期間保有(クラシック)",
    "파킹": "待機",
    "영구보유": "永久保有",
    "정기 리밸런싱 주기": "定期リバランス周期",
    "1개월(매월)": "1ヶ月(毎月)",
    "3개월(분기)": "3ヶ月(四半期)",
    "6개월(반기)": "6ヶ月(半期)",
    "12개월(1년)": "12ヶ月(1年)",
    "36개월(3년)": "36ヶ月(3年)",
    "60개월(5년)": "60ヶ月(5年)",
    "월간(1M)": "月次(1M)",
    "분기(3M)": "四半期(3M)",
    "반기(6M)": "半期(6M)",
    "1년(12M)": "年次(12M)",
    "거래 비용 & 안전자산 설정": "取引コスト＆安全資産設定",
    "거래 비용 & 벤치마크 설정": "取引コスト＆ベンチマーク設定",
    "리밸런싱 편도 거래비용/슬리피지 (%)": "片道取引コスト/スリッページ (%)",
    "포트폴리오 비중": "ポートフォリオ比率",
    "계절성 매수 월": "季節性買い月",
    "데이터 소스": "データソース",
    "백테스트 기간": "バックテスト期間",
    "백테스트 종합 성과 요약 (Executive Summary)": "バックテスト総合成果要約",
    "해당 전략 vs 단순 보유(Buy & Hold) 전략 성과 비교표": "戦略 vs 単純保有(Buy & Hold) 比較表",
    "핵심 퀀트 지표 (Key Metrics)": "主要指標 (Key Metrics)",
    "계절성 스위칭 전략": "季節性スイッチング戦略",
    "단순 보유 전략 (Buy & Hold)": "単純保有戦略 (Buy & Hold)",
    "성과 차이 / 우위 (Alpha)": "成果差 / 優位 (Alpha)",
    "TR (총 누적 수익률)": "TR (累積リターン)",
    "연평균 CAGR (복리수익률)": "年率 CAGR (複利リターン)",
    "전체 기간 MDD (최대 낙폭)": "全期間 MDD (最大ドローダウン)",
    "최대 낙폭 (전체 MDD)": "最大ドローダウン (MDD)",
    "최악의 해의 MDD (Worst Year MDD)": "最悪年の MDD",
    "MAR 비율 (CAGR / |MDD|)": "MAR比率 (CAGR / |MDD|)",
    "최종 평가 금액": "最終評価額",
    "최종 자산 평가액": "最終資産評価額",
    "순수익 (Net Profit)": "純利益 (Net Profit)",
    "소르티노 지수 (Sortino Ratio)": "ソルティノレシオ",
    "월간 승률 (Win Rate)": "月間勝率 (Win Rate)",
    "연율화 변동성 (Volatility)": "年率ボラティリティ",
    "안전자산 대피 비중": "安全資産退避比率",
    "역사적 위기 구간별 방어력 분석 (Crisis Stress Test)": "歴史的危機別ストレステスト",
    "위기 국면 (Crisis Period)": "危機局面 (Crisis Period)",
    "S&P 500 수익률": "S&P 500 リターン",
    "전통 60/40 수익률": "伝統60/40 リターン",
    "방어 알파 (vs S&P 500)": "防御アルファ (vs S&P 500)",
    "포트폴리오 누적 자산 성장 곡선 (Growth of Wealth - Log Scale)": "累積資産成長曲線 (対数スケール)",
    "언더워터 낙폭 비교 차트 (Underwater Drawdown)": "ドローダウン比較チャート",
    "영구 포트폴리오 제어": "パーマネント・ポートフォリオ制御",
    "미국 주식 (SPY)": "米国株 (SPY)",
    "장기 국채 (TLT)": "長期米国債 (TLT)",
    "금 현물 (GLD)": "金現物 (GLD)",
    "현금/단기채 (BIL)": "現金/短期債 (BIL)",
    "12개월 상시보유": "12ヶ月常時保有",
    "안전자산 파킹": "安全資産待機",
    "변동성 주의": "変動性注意",
    "양호": "良好",
    "우위": "優位",
    "방어": "防御",

    // 계절성 탭
    "최근 20년간 상승 확률 상위 종목": "直近20年 上昇確率上位銘柄",
    "최근 20년간 상승 확률 하위 10종목": "直近20年 上昇確率下位10銘柄",
    "상위 10개만 보기": "上位10件のみ表示",
    "70% 이상 전체 종목 보기": "70%以上全銘柄表示",
    "월별 전략 브리핑": "月別戦略ブリーフィング",
    "평균수익률": "平均リターン",
    "상승/기준": "上昇/年数",
    "상승확률": "上昇確率",
    "클릭 시 모의 시뮬레이션 이동": "クリックで模擬トレードへ",

    // 놀이터 (차트게임 & 모의 시뮬레이션)
    "연습 모드": "練習モード",
    "데이터 모드": "データモード",
    "게임 시작하기": "ゲーム開始",
    "리셋": "リセット",
    "트레이딩 성적": "トレード成績",
    "내 게임 기록 보기": "マイ履歴を見る",
    "명예의 전당": "殿堂入りランキング",
    "도전자 대기 중": "挑戦者待機中",
    "닉네임 변경": "ニックネーム変更",
    "잔고 갱신": "残高更新",
    "보유수량": "保有数量",
    "가능수량": "注文可能数",
    "매입단가": "取得単価",
    "수익률(%)": "収益率(%)",
    "분기별 (최근 3년 · 12분기)": "四半期別 (直近3年・12期)",
    "연간 (최근 3개년)": "年間 (直近3年)",
    "전체 지표": "全指標",
    "손익·수익성": "損益・収益性",
    "재무·현금흐름": "財務・キャッシュフロー",
    "매출액": "売上高",
    "영업이익": "営業利益",
    "당기순이익": "純利益",
    "영업이익률(%)": "営業利益率(%)",
    "단위: 조/억원": "単位: 兆/億ウォン",
    "목표 비중": "目標比率",
    "최대 낙폭 (Worst MDD)": "最大ドローダウン",
    "샤프 지수 (Sharpe)": "シャープレシオ",
    "부채비율 (%)": "負債比率 (%)",
    "범위": "範囲",
    "가변 비중": "可変比率",
    "영업이익률": "営業利益率",
    "거래량": "出来高",
    "참고도서 및 참고사이트": "参考書籍・参考サイト",

    // 체크리스트 정확 문구 보완
    "VIX 30 돌파 후 1개월(28일) 경과": "VIX 30突破後 1ヶ月(28日)経過",
    "VIX 30 돌파 후 1개월(28일)경과": "VIX 30突破後 1ヶ月(28日)経過",
    "20일 이평선 과도 하회": "20日移動平均 過度な下振れ",
    "20일 이평선 과열 이격": "20日移動平均 過熱乖離",
    "'개미 돈이 몰렸다.'는 뉴스를 보았는가?": "「個人資金が殺到」のニュースを見たか？",
    "'이번엔 다르다.'를 3번 이상 들었는가?": "「今回は違う」と3回以上聞いたか？",
    "대중문화 · 매크로 이색 계절성 지표": "ポップカルチャー・マクロ異色サイクル指標",
    "🚨 GTA 출시와 글로벌 경제 위기 평행이론": "🚨 GTA発売と世界経済危機の並行理論",
    "🚨 GTA 평행이론": "🚨 GTA並行理論",
    "GTA 6 예정일": "GTA 6 予定日",
    "📅 GTA6 출시일": "📅 GTA6 発売日",
    "🎮 GTA 6 출시 2개월(60일) 전 매크로 경계 구간": "🎮 GTA 6 発売2ヶ月(60日)前マクロ警戒区間",
    "출시 D-60 ~ D-Day": "発売 D-60 ~ D-Day",
    "수동 확인 후 체크": "手動確認後チェック",
    "VIX ≥ 30 이후 28일+": "VIX ≥ 30 以降 28日+",
    "VIX > 30 이후 28일+": "VIX > 30 以降 28日+",
    "52주 MDD ≤ -14%": "52週 MDD ≤ -14%",
    "종가 ≤ 20일선 × 0.85 (-15%)": "終値 ≤ 20日線 × 0.85 (-15%)",
    "종가 < 200일선 AND < 200주선": "終値 < 200日線 AND < 200週線",
    "KOSPI PBR ≤ 0.90배": "KOSPI PBR ≤ 0.90倍",
    "삼성전자 PBR ≤ 1.00배 (0.9~1.0배 권역)": "サムスン電子 PBR ≤ 1.00倍 (0.9~1.0倍圏)",
    "최근 5일 > 70 후 현재 ≤ 70": "直近5日 > 70 後 現在 ≤ 70",
    "종가 ≥ 20일선 × 1.15 (+15%)": "終値 ≥ 20日線 × 1.15 (+15%)",
    "MACD < Signal 하향 교차": "MACD < Signal デッドクロス",
    "60일 이격도 ≥ 130 (종가 ≥ 60일선 × 1.30)": "60日乖離率 ≥ 130 (終値 ≥ 60日線 × 1.30)",
    "월말 종가 < 5개월 이동평균선 (5M SMA)": "月末終値 < 5ヶ月移動平均線 (5M SMA)",
    "일간 수익률 ≤ -1.5%": "日次リターン ≤ -1.5%",
    "삼성전자 PBR ≥ 2.10배": "サムスン電子 PBR ≥ 2.10倍",

    // 실험실 좌측 패널 보완
    "체크된 달:": "選択月:",
    "보유 / 미체크 달:": "保有 / 未選択月:",
    "정기 리밸런싱 주기 (Rebalancing)": "定期リバランス周期 (Rebalancing)",
    "포트폴리오 자산 비중을 원래 목표치로 재조정하는 주기 (1~360개월). Buy & Hold 및 계절성 보유 구간 모두에 정기 리밸런싱이 적용됩니다.": "資産配分を目標比率に戻す周期(1〜360ヶ月)。Buy & Holdおよび季節性保有区間の双方に定期リバランスが適用されます。",
    "포트폴리오 자산 비중을 원래 목표치로 재조정하는 주기(1~360개월). Buy & Hold 및 계절성 보유 구간 모두에 정기 리밸런싱이 적용됩니다.": "資産配分を目標比率に戻す周期(1〜360ヶ月)。Buy & Holdおよび季節性保有区間の双方に定期リバランスが適用されます。",
    "1개월 (매월 리밸런싱)": "1ヶ月 (毎月リバランス)",

    // 계절성 미국/한국 종목 및 업종 84종
    "에스티로더 (EL)": "エスティローダー (EL)",
    "방위산업·항공": "防衛・航空宇宙",
    "2차전지부품": "二次電池部品",
    "2차전지소재": "二次電池素材",
    "2차전지소재 지주사": "二次電池持株",
    "2차전지소재·화학": "二次電池・化学",
    "2차전지장비": "二次電池装置",
    "IT서비스": "ITサービス",
    "건설기계": "建設機械",
    "건자재·화학": "建材・化学",
    "게임": "ゲーム",
    "광고": "広告",
    "교육": "教育",
    "금융": "金融",
    "금융지주": "金融持株",
    "디스플레이": "ディスプレイ",
    "디스플레이소재": "ディスプレイ素材",
    "레저": "レジャー",
    "로봇": "ロボティクス",
    "리튬1차전지": "リチウム一次電池",
    "미디어 IT": "メディアIT",
    "미디어·콘텐츠": "メディア・コンテンツ",
    "미용의료기기": "美容医療機器",
    "바이오": "バイオ",
    "바이오·미용의약품": "バイオ・美容医薬",
    "반도체": "半導体",
    "반도체 세정·코팅": "半導体洗浄",
    "반도체 후공정": "半導体後工程",
    "반도체기판": "半導体基板",
    "반도체부품": "半導体部品",
    "반도체소재": "半導体素材",
    "반도체소재·필터": "半導体素材・フィルタ",
    "반도체장비": "半導体装置",
    "발전소 설계": "発電所設計",
    "방위산업": "防衛産業",
    "방위산업·철도": "防衛・鉄道",
    "보안서비스": "セキュリティ",
    "부동산·레저": "不動産・レジャー",
    "비철금속": "非鉄金属",
    "생명보험": "生命保険",
    "석유화학·섬유": "石油化学・繊維",
    "손해보험": "損害保険",
    "승강기": "エレベーター",
    "시멘트": "セメント",
    "식품": "食品",
    "식품지주": "食品持株",
    "신재생에너지": "再生可能エネルギー",
    "에너지": "エネルギー",
    "엔터테인먼트": "エンターテインメント",
    "우주항공": "航空宇宙",
    "유통": "小売・流通",
    "의류": "アパレル",
    "의류 OEM": "アパレルOEM",
    "자동차": "自動車",
    "자동차부품": "自動車部品",
    "전력": "電力",
    "전력기기": "電力機器",
    "전선": "電線",
    "전자·반도체 검사장비": "半導体検査装置",
    "전자부품": "電子部品",
    "정유": "石油精製",
    "제약": "製薬",
    "제약지주": "製薬持株",
    "조선": "造船",
    "조선기자재": "造船機材",
    "주류·식품": "酒類・食品",
    "증권지주": "証券持株",
    "지주사": "持株会社",
    "지주사·방위산업": "持株・防衛",
    "철강 포장·부원료": "鉄鋼包装・副原料",
    "철강지주": "鉄鋼持株",
    "타이어": "タイヤ",
    "통신": "通信",
    "통신장비": "通信機器",
    "필수소비재": "生活必需品",
    "항공지주": "航空持株",
    "해운": "海運",
    "화장품": "化粧品",
    "화장품 OEM": "化粧品OEM",
    "화장품·생활용품": "化粧品・日用品",
    "화장품지주": "化粧品持株",
    "화학": "化学",
    "화학·2차전지소재": "化学・電池素材",
    "화학·목재": "化学・木材",
    "화학·섬유": "化学・繊維",
    "화학·태양광": "化学・太陽光",
  };

  const origTextMap = new WeakMap();
  const SKIP_TAGS = new Set(["SCRIPT", "STYLE", "NOSCRIPT", "CODE", "PRE", "TEXTAREA", "CANVAS", "SVG"]);

  let hasEverTranslated = false;
  let isApplying = false;
  let observer = null;
  let observerCooldownTimer = null;
  let batchTimer = null;
  const pendingRoots = new Set();

  function normalizeLang(lang) {
    const code = String(lang || "ko").toLowerCase().trim();
    return SUPPORTED_LANGS.includes(code) ? code : "ko";
  }

  function getLang() {
    try {
      return normalizeLang(localStorage.getItem(STORAGE_KEY) || "ko");
    } catch (_) {
      return "ko";
    }
  }

  function t(key, vars) {
    const lang = getLang();
    const dict = KEY_DICT[lang] || KEY_DICT.ko;
    let str = dict[key] !== undefined ? dict[key] : (KEY_DICT.ko[key] !== undefined ? KEY_DICT.ko[key] : key);
    if (vars && typeof vars === "object") {
      Object.keys(vars).forEach((k) => {
        str = str.replace(new RegExp(`\\{${k}\\}`, "g"), String(vars[k]));
      });
    }
    return str;
  }

  function translateTextString(orig, lang) {
    if (!orig || lang === "ko") return orig;
    const trimmed = orig.replace(/\s+/g, " ").trim();
    if (!trimmed) return orig;
    const dict = lang === "en" ? KO_TO_EN : (lang === "ja" ? KO_TO_JA : null);
    if (!dict) return orig;

    let translated = dict[trimmed];
    if (!translated) {
      // 동적 패턴 매칭 (날짜·월·수치·단위 포함 문구)
      const monthMatch = trimmed.match(/^(\d{1,2})월$/);
      const seasonalTitleMatch = trimmed.match(/^(\d{1,2})월\s+(한국|미국)\s+계절성\s+상승\s+확률\s+상위\s+종목$/);
      const yfLoadMatch = trimmed.match(/^Yahoo Finance 로드 완료\s*\((.+?)\)$/);
      const holdParkMatch = trimmed.match(/^(\d+)개월\s+보유\s*\((\d+)개월\s+파킹\)$/);
      const upYearsMatch = trimmed.match(/^(\d+)\/(\d+)년$/);
      const rankMatch = trimmed.match(/^(\d+)위$/);
      const manWonMatch = trimmed.match(/^([\d,]+)만\s*원$/);
      const wonMatch = trimmed.match(/^([+-]?[\d,]+)원$/);
      const gameCntMatch = trimmed.match(/^(\d+)(게임|회)$/);
      const asOfMatch = trimmed.match(/^기준(?:일)?:?\s*(.+)$/);

      if (trimmed.startsWith("실시간 시장·기술적 지표 연동 완료 · 최근 갱신 ")) {
        const dt = trimmed.replace("실시간 시장·기술적 지표 연동 완료 · 최근 갱신 ", "");
        translated = lang === "en"
          ? `Live Market & Technical Indicators Synced · Last Updated ${dt}`
          : `リアルタイム市場・技術指標連携完了 · 最終更新 ${dt}`;
      } else if (monthMatch) {
        const m = Number(monthMatch[1]);
        const enMonths = ["", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
        translated = lang === "en" ? (enMonths[m] || trimmed) : `${m}月`;
      } else if (seasonalTitleMatch) {
        const m = Number(seasonalTitleMatch[1]);
        const mkt = seasonalTitleMatch[2];
        const enMonths = ["", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
        if (lang === "en") {
          translated = `${enMonths[m] || m} ${mkt === "한국" ? "KR" : "US"} Top Seasonal Win Rate Stocks`;
        } else {
          translated = `${m}月 ${mkt === "한국" ? "韓国" : "米国"} 季節性上昇確率上位銘柄`;
        }
      } else if (yfLoadMatch) {
        translated = lang === "en"
          ? `Yahoo Finance Loaded (${yfLoadMatch[1]})`
          : `Yahoo Finance ロード完了 (${yfLoadMatch[1]})`;
      } else if (holdParkMatch) {
        translated = lang === "en"
          ? `${holdParkMatch[1]}M Active (${holdParkMatch[2]}M Cash)`
          : `${holdParkMatch[1]}ヶ月保有 (${holdParkMatch[2]}ヶ月待機)`;
      } else if (upYearsMatch) {
        translated = lang === "en"
          ? `${upYearsMatch[1]}/${upYearsMatch[2]} yrs`
          : `${upYearsMatch[1]}/${upYearsMatch[2]}年`;
      } else if (rankMatch) {
        translated = lang === "en" ? `#${rankMatch[1]}` : `${rankMatch[1]}位`;
      } else if (manWonMatch) {
        translated = lang === "en" ? `${manWonMatch[1]}0K KRW` : `${manWonMatch[1]}万ウォン`;
      } else if (wonMatch) {
        translated = lang === "en" ? `${wonMatch[1]} KRW` : `${wonMatch[1]}ウォン`;
      } else if (gameCntMatch) {
        translated = lang === "en"
          ? `${gameCntMatch[1]} ${gameCntMatch[2] === "게임" ? "games" : "plays"}`
          : `${gameCntMatch[1]}回`;
      } else if (asOfMatch) {
        translated = lang === "en" ? `As of ${asOfMatch[1]}` : `基準: ${asOfMatch[1]}`;
      } else {
        // 추가 동적 패턴: 배수(1.17배), 체크리스트 수치, N/9 대기·주목·경보, 리밸런싱 라벨
        const baeMatch = trimmed.match(/^([\d.]+)배$/);
        const badgeCntMatch = trimmed.match(/^(\d+\/\d+)\s*·\s*(대기|주목|경보)$/);
        const vixCurMatch = trimmed.match(/^현재\s+([\d.]+)\s*\/\s*경과\s+(\d+)일$/);
        const rsiCurMatch = trimmed.match(/^현재\s+([\d.]+)\s*\(5일\s+최고\s+([\d.]+)\)$/);
        const spreadMatch = trimmed.match(/^(.+?)\s*\(이격\s*([+-]?[\d.]+%)\)$/);
        const disp60Match = trimmed.match(/^이격도\s+([\d.]+)\s*\(종가\s+(.+?)\s*\/\s*60D\s+(.+?)\)$/);
        const ma5mMatch = trimmed.match(/^월말\s+(.+?)\s*\/\s*5M선\s+(.+?)\s*\(([+-]?[\d.]+%)\)\s*(이탈|유지)$/);
        const rebalMatch = trimmed.match(/^(\d+)개월\s*\((매월|분기|반기|연간)\s*리밸런싱\)$/);
        const monUnitMatch = trimmed.match(/^(\d+)개월$/);

        if (baeMatch) {
          translated = lang === "en" ? `${baeMatch[1]}x` : `${baeMatch[1]}倍`;
        } else if (badgeCntMatch) {
          const stMapEn = { "대기": "Watch", "주목": "Alert", "경보": "Warning" };
          const stMapJa = { "대기": "待機", "주목": "注目", "経過": "経過", "경보": "警報" };
          translated = lang === "en"
            ? `${badgeCntMatch[1]} · ${stMapEn[badgeCntMatch[2]] || badgeCntMatch[2]}`
            : `${badgeCntMatch[1]} · ${stMapJa[badgeCntMatch[2]] || badgeCntMatch[2]}`;
        } else if (vixCurMatch) {
          translated = lang === "en"
            ? `Now ${vixCurMatch[1]} / ${vixCurMatch[2]}d elapsed`
            : `現在 ${vixCurMatch[1]} / 経過 ${vixCurMatch[2]}日`;
        } else if (rsiCurMatch) {
          translated = lang === "en"
            ? `Now ${rsiCurMatch[1]} (5D High ${rsiCurMatch[2]})`
            : `現在 ${rsiCurMatch[1]} (5日高値 ${rsiCurMatch[2]})`;
        } else if (spreadMatch) {
          translated = lang === "en"
            ? `${spreadMatch[1]} (Spread ${spreadMatch[2]})`
            : `${spreadMatch[1]} (乖離 ${spreadMatch[2]})`;
        } else if (disp60Match) {
          translated = lang === "en"
            ? `Disp. ${disp60Match[1]} (Close ${disp60Match[2]} / 60D ${disp60Match[3]})`
            : `乖離率 ${disp60Match[1]} (終値 ${disp60Match[2]} / 60D ${disp60Match[3]})`;
        } else if (ma5mMatch) {
          const stEn = ma5mMatch[4] === "이탈" ? "Below" : "Above";
          const stJa = ma5mMatch[4] === "이탈" ? "割れ" : "維持";
          translated = lang === "en"
            ? `ME ${ma5mMatch[1]} / 5M ${ma5mMatch[2]} (${ma5mMatch[3]}) ${stEn}`
            : `月末 ${ma5mMatch[1]} / 5M線 ${ma5mMatch[2]} (${ma5mMatch[3]}) ${stJa}`;
        } else if (rebalMatch) {
          const rMapEn = { "매월": "Monthly", "분기": "Quarterly", "반기": "Semi-Annual", "연간": "Annual" };
          const rMapJa = { "매월": "毎月", "분기": "四半期", "반기": "半期", "연간": "年次" };
          translated = lang === "en"
            ? `${rebalMatch[1]}M (${rMapEn[rebalMatch[2]]} Rebalancing)`
            : `${rebalMatch[1]}ヶ月 (${rMapJa[rebalMatch[2]]}リバランス)`;
        } else if (monUnitMatch) {
          translated = lang === "en" ? `${monUnitMatch[1]}M` : `${monUnitMatch[1]}ヶ月`;
        } else {
          return orig;
        }
      }
    }

    const leadMatch = orig.match(/^\s*/);
    const trailMatch = orig.match(/\s*$/);
    const lead = leadMatch ? leadMatch[0] : "";
    const trail = trailMatch ? trailMatch[0] : "";
    return `${lead}${translated}${trail}`;
  }

  function shouldSkipNode(el) {
    if (!el || el.nodeType !== 1) return false;
    if (SKIP_TAGS.has(el.tagName)) return true;
    if (el.hasAttribute && el.hasAttribute("data-i18n-skip")) return true;
    // 비활성 숨김 탭 패널(.tab-pane { display: none })은 순회 스킵하여 메인 스레드 부하 차단
    if (el.classList && el.classList.contains("tab-pane") && el.style && el.style.display === "none") {
      return true;
    }
    return false;
  }

  function applyElementAttributes(el, lang) {
    if (!el || el.nodeType !== 1) return;

    const i18nKey = el.getAttribute("data-i18n");
    if (i18nKey) {
      const val = t(i18nKey);
      if (el.textContent !== val) el.textContent = val;
    }

    const phKey = el.getAttribute("data-i18n-placeholder");
    if (phKey) {
      el.setAttribute("placeholder", t(phKey));
    } else if (el.hasAttribute("placeholder")) {
      if (el.dataset.mqOrigPlaceholder === undefined) {
        el.dataset.mqOrigPlaceholder = el.getAttribute("placeholder") || "";
      }
      const origPh = el.dataset.mqOrigPlaceholder;
      el.setAttribute("placeholder", lang === "ko" ? origPh : translateTextString(origPh, lang));
    }

    const titleKey = el.getAttribute("data-i18n-title");
    if (titleKey) {
      el.setAttribute("title", t(titleKey));
    } else if (el.hasAttribute("title")) {
      if (el.dataset.mqOrigTitle === undefined) {
        el.dataset.mqOrigTitle = el.getAttribute("title") || "";
      }
      const origTitle = el.dataset.mqOrigTitle;
      el.setAttribute("title", lang === "ko" ? origTitle : translateTextString(origTitle, lang));
    }

    const ariaKey = el.getAttribute("data-i18n-aria");
    if (ariaKey) {
      el.setAttribute("aria-label", t(ariaKey));
    } else if (el.hasAttribute("aria-label")) {
      if (el.dataset.mqOrigAria === undefined) {
        el.dataset.mqOrigAria = el.getAttribute("aria-label") || "";
      }
      const origAria = el.dataset.mqOrigAria;
      el.setAttribute("aria-label", lang === "ko" ? origAria : translateTextString(origAria, lang));
    }
  }

  // 단일 패스(Single-pass) TreeWalker: SHOW_ELEMENT | SHOW_TEXT 동시 처리
  function applyDomTranslations(root) {
    const lang = getLang();
    if (lang === "ko" && !hasEverTranslated) return;

    const targetRoot = root || document.body || document.documentElement;
    if (!targetRoot) return;
    if (lang !== "ko") hasEverTranslated = true;

    isApplying = true;
    try {
      if (targetRoot.nodeType === 1) {
        if (shouldSkipNode(targetRoot)) return;
        applyElementAttributes(targetRoot, lang);
      }

      const walker = document.createTreeWalker(
        targetRoot,
        NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT,
        {
          acceptNode(node) {
            if (node.nodeType === 1) {
              if (shouldSkipNode(node)) return NodeFilter.FILTER_REJECT;
              return NodeFilter.FILTER_ACCEPT;
            }
            if (node.nodeType === 3) {
              if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_SKIP;
              const p = node.parentElement;
              if (!p || SKIP_TAGS.has(p.tagName) || p.hasAttribute("data-i18n")) {
                return NodeFilter.FILTER_SKIP;
              }
              return NodeFilter.FILTER_ACCEPT;
            }
            return NodeFilter.FILTER_SKIP;
          },
        }
      );

      let curr;
      while ((curr = walker.nextNode())) {
        if (curr.nodeType === 1) {
          applyElementAttributes(curr, lang);
        } else {
          if (!origTextMap.has(curr)) {
            origTextMap.set(curr, curr.nodeValue);
          }
          const orig = origTextMap.get(curr);
          const nextVal = lang === "ko" ? orig : translateTextString(orig, lang);
          if (curr.nodeValue !== nextVal) {
            curr.nodeValue = nextVal;
          }
        }
      }
    } finally {
      isApplying = false;
    }
  }

  function flushPendingBatch() {
    batchTimer = null;
    if (pendingRoots.size === 0) return;
    const lang = getLang();
    if (lang === "ko" && !hasEverTranslated) {
      pendingRoots.clear();
      return;
    }
    const items = Array.from(pendingRoots);
    pendingRoots.clear();
    for (let i = 0; i < items.length; i++) {
      if (document.contains(items[i])) {
        applyDomTranslations(items[i]);
      }
    }
  }

  function startObserver() {
    if (!document.body || typeof MutationObserver === "undefined") return;
    if (!observer) {
      observer = new MutationObserver((mutations) => {
        if (isApplying) return;
        const lang = getLang();
        if (lang === "ko" && !hasEverTranslated) return;

        for (let i = 0; i < mutations.length; i++) {
          const m = mutations[i];
          if (m.type === "childList" && m.addedNodes) {
            for (let j = 0; j < m.addedNodes.length; j++) {
              const n = m.addedNodes[j];
              const el = n.nodeType === 1 ? n : n.parentElement;
              if (el && !shouldSkipNode(el)) {
                pendingRoots.add(el);
              }
            }
          }
        }

        if (pendingRoots.size > 0 && !batchTimer) {
          const schedule = typeof requestAnimationFrame === "function"
            ? (fn) => requestAnimationFrame(fn)
            : (fn) => setTimeout(fn, 60);
          batchTimer = schedule(flushPendingBatch);
        }
      });
    }

    observer.observe(document.body, {
      childList: true,
      subtree: true,
    });
  }

  function setLang(lang) {
    const nextLang = normalizeLang(lang);
    try {
      localStorage.setItem(STORAGE_KEY, nextLang);
    } catch (_) {}

    if (document.documentElement) {
      document.documentElement.setAttribute("lang", nextLang);
    }

    // setLang 실행 직후 250ms 동안 observer 감지를 일시 중지해 연쇄 재호출 차단
    if (observer) observer.disconnect();
    if (observerCooldownTimer) clearTimeout(observerCooldownTimer);
    pendingRoots.clear();

    if (nextLang !== "ko") {
      hasEverTranslated = true;
    }

    applyDomTranslations(document.body || document.documentElement);

    window.dispatchEvent(
      new CustomEvent("mq-lang-changed", {
        detail: { lang: nextLang },
      })
    );

    observerCooldownTimer = setTimeout(() => {
      startObserver();
    }, 250);

    return nextLang;
  }

  window.QuantI18n = {
    getLang,
    setLang,
    t,
    applyDomTranslations,
    SUPPORTED_LANGS,
  };

  const initLang = getLang();
  if (document.documentElement) {
    document.documentElement.setAttribute("lang", initLang);
  }

  document.addEventListener("DOMContentLoaded", () => {
    if (initLang !== "ko") {
      hasEverTranslated = true;
      applyDomTranslations(document.body);
    }
    startObserver();

    // 비활성 탭 클릭 전환 시 해당 패널이 보이게 된 직후 가볍게 번역 적용
    document.addEventListener("click", (e) => {
      if (getLang() === "ko") return;
      const trigger = e.target && e.target.closest
        ? e.target.closest(".tab-btn, .mobile-submenu-item, [data-jump-tab], [data-footer-tab]")
        : null;
      if (!trigger) return;
      setTimeout(() => {
        document.querySelectorAll(".tab-pane").forEach((pane) => {
          if (pane.style.display !== "none") {
            applyDomTranslations(pane);
          }
        });
      }, 60);
    });
  });
})();
