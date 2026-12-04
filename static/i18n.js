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
      "settings.tab.ai": "🤖 AI API 설정",
      "settings.tab.dart": "🔑 OpenDART 설정",
      "settings.tab.cg": "📈 차트게임 지표 설정",
      "settings.tab.lang": "🌐 언어설정",
      "settings.lang.heading": "화면 표시 언어 선택",
      "settings.lang.desc": "선택한 언어가 대시보드 메뉴, 환경설정 및 주요 화면에 즉시 적용됩니다.",
      "settings.lang.ko": "한국어 (Korean)",
      "settings.lang.en": "영어 (English)",
      "settings.lang.ja": "일본어 (Japanese)",
      "settings.lang.apply": "적용하기",
      "settings.lang.toast": "언어가 한국어로 변경되었습니다.",
    },
    en: {
      "settings.title": "Settings",
      "settings.tab.ai": "🤖 AI API",
      "settings.tab.dart": "🔑 OpenDART",
      "settings.tab.cg": "📈 Chart Indicators",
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
      "settings.tab.ai": "🤖 AI API設定",
      "settings.tab.dart": "🔑 OpenDART設定",
      "settings.tab.cg": "📈 チャート指標設定",
      "settings.tab.lang": "🌐 言語設定",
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
    "🤖 AI API 설정": "🤖 AI API",
    "🔑 OpenDART 설정": "🔑 OpenDART",
    "📈 차트게임 지표 설정": "📈 Chart Indicators",
    "🌐 언어설정": "🌐 Language",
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
    "일본어 (Japanese)": "Japanese",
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
  };

  const KO_TO_JA = {
    // 상단 내비게이션 & 모바일 드로어 & 서브 메뉴
    "HOME": "ホーム",
    "실험실": "ラボ",
    "계절성": "季節性",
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
    "🤖 AI API 설정": "🤖 AI API設定",
    "🔑 OpenDART 설정": "🔑 OpenDART設定",
    "📈 차트게임 지표 설정": "📈 チャート指標設定",
    "🌐 언어설정": "🌐 言語設定",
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
    "일본어 (Japanese)": "日本語 (Japanese)",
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
    const trimmed = orig.trim();
    if (!trimmed) return orig;
    const dict = lang === "en" ? KO_TO_EN : (lang === "ja" ? KO_TO_JA : null);
    if (!dict) return orig;

    let translated = dict[trimmed];
    if (!translated) {
      if (trimmed.startsWith("실시간 시장·기술적 지표 연동 완료 · 최근 갱신 ")) {
        const dt = trimmed.replace("실시간 시장·기술적 지표 연동 완료 · 최근 갱신 ", "");
        translated = lang === "en"
          ? `Live Market & Technical Indicators Synced · Last Updated ${dt}`
          : `リアルタイム市場・技術指標連携完了 · 最終更新 ${dt}`;
      } else {
        return orig;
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
