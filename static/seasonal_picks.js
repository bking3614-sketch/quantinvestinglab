/**
 * seasonal_picks.js - [🧪 실험실 -> 계절별 추천종목] 대시보드 데이터(KR/US), 렌더링 및 인터랙션 엔진
 */
window.SEASONAL_PICKS_DATA = {
  "KR": {
    "1": {
      "rank": 2,
      "avgReturn": 2.54,
      "upCount": 17,
      "oddAvg": 3.47,
      "evenAvg": 1.61,
      "title": "1월 효과(January Effect)",
      "summary": "연말 세금 이슈 매도 물량 소화 및 기관의 새해 포트폴리오 재편으로 강한 상승 모멘텀이 형성되는 달.",
      "top10": [
        {
          "name": "두산밥캣",
          "sector": "건설기계",
          "avgReturn": 1.29,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "SFA반도체",
          "sector": "반도체 후공정",
          "avgReturn": 11.92,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "name": "티씨케이",
          "sector": "반도체소재",
          "avgReturn": 11.05,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "name": "파크시스템스",
          "sector": "반도체장비",
          "avgReturn": 11.23,
          "upYears": 8,
          "totalYears": 11,
          "prob": 73
        },
        {
          "name": "쎄트렉아이",
          "sector": "우주항공",
          "avgReturn": 22.12,
          "upYears": 13,
          "totalYears": 18,
          "prob": 72
        },
        {
          "name": "한국콜마",
          "sector": "화장품 OEM",
          "avgReturn": 3.55,
          "upYears": 10,
          "totalYears": 14,
          "prob": 71
        },
        {
          "name": "SK",
          "sector": "지주사",
          "avgReturn": 6.58,
          "upYears": 12,
          "totalYears": 17,
          "prob": 71
        },
        {
          "name": "인텔리안테크",
          "sector": "통신장비",
          "avgReturn": 11.08,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "다우데이타",
          "sector": "IT서비스",
          "avgReturn": 10.19,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "name": "삼성바이오로직스",
          "sector": "바이오",
          "avgReturn": 4.18,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        }
      ],
      "bottom10": [
        {
          "name": "씨에스윈드",
          "sector": "신재생에너지",
          "avgReturn": -3.78,
          "upYears": 2,
          "totalYears": 12,
          "prob": 17
        },
        {
          "name": "한미사이언스",
          "sector": "제약지주",
          "avgReturn": -3.4,
          "upYears": 5,
          "totalYears": 20,
          "prob": 25
        },
        {
          "name": "TKG휴켐스",
          "sector": "화학",
          "avgReturn": -1.81,
          "upYears": 5,
          "totalYears": 20,
          "prob": 25
        },
        {
          "name": "신성델타테크",
          "sector": "2차전지부품",
          "avgReturn": -0.03,
          "upYears": 5,
          "totalYears": 20,
          "prob": 25
        },
        {
          "name": "덕산네오룩스",
          "sector": "디스플레이소재",
          "avgReturn": -4.74,
          "upYears": 3,
          "totalYears": 11,
          "prob": 27
        },
        {
          "name": "대상",
          "sector": "식품",
          "avgReturn": -3.66,
          "upYears": 6,
          "totalYears": 20,
          "prob": 30
        },
        {
          "name": "에스원",
          "sector": "보안서비스",
          "avgReturn": -2.23,
          "upYears": 6,
          "totalYears": 20,
          "prob": 30
        },
        {
          "name": "대웅제약",
          "sector": "제약",
          "avgReturn": -1.77,
          "upYears": 6,
          "totalYears": 20,
          "prob": 30
        },
        {
          "name": "아모레퍼시픽",
          "sector": "화장품",
          "avgReturn": -1.49,
          "upYears": 6,
          "totalYears": 20,
          "prob": 30
        },
        {
          "name": "미원상사",
          "sector": "화학",
          "avgReturn": -1.38,
          "upYears": 6,
          "totalYears": 20,
          "prob": 30
        }
      ]
    },
    "2": {
      "rank": 9,
      "avgReturn": -0.3,
      "upCount": 15,
      "oddAvg": -0.9,
      "evenAvg": 0.3,
      "title": "투자 혹한기 대비",
      "summary": "거래일수 부족과 설 연휴, 전년도 4분기 실적 발표가 겹치며 변동성이 커지고 홀수해에도 약세를 보이는 구간.",
      "top10": [
        {
          "name": "OCI홀딩스",
          "sector": "화학·태양광",
          "avgReturn": 10.02,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "name": "한국타이어앤테크놀로지",
          "sector": "타이어",
          "avgReturn": 5.13,
          "upYears": 11,
          "totalYears": 14,
          "prob": 79
        },
        {
          "name": "아이티센글로벌",
          "sector": "IT서비스",
          "avgReturn": 6.97,
          "upYears": 10,
          "totalYears": 13,
          "prob": 77
        },
        {
          "name": "젬백스",
          "sector": "바이오",
          "avgReturn": 12.12,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "name": "한국카본",
          "sector": "조선기자재",
          "avgReturn": 7.25,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "name": "SOOP",
          "sector": "미디어·콘텐츠",
          "avgReturn": 6.32,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "name": "유진테크",
          "sector": "반도체장비",
          "avgReturn": 5.09,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "name": "에코프로",
          "sector": "2차전지소재 지주사",
          "avgReturn": 13.87,
          "upYears": 14,
          "totalYears": 19,
          "prob": 74
        },
        {
          "name": "덕산네오룩스",
          "sector": "디스플레이소재",
          "avgReturn": 9.08,
          "upYears": 8,
          "totalYears": 11,
          "prob": 73
        },
        {
          "name": "LG이노텍",
          "sector": "전자부품",
          "avgReturn": 5.97,
          "upYears": 13,
          "totalYears": 18,
          "prob": 72
        }
      ],
      "bottom10": [
        {
          "name": "HL만도",
          "sector": "자동차부품",
          "avgReturn": -4.67,
          "upYears": 2,
          "totalYears": 12,
          "prob": 17
        },
        {
          "name": "HD현대마린엔진",
          "sector": "조선기자재",
          "avgReturn": -5.62,
          "upYears": 4,
          "totalYears": 17,
          "prob": 24
        },
        {
          "name": "펩트론",
          "sector": "바이오",
          "avgReturn": -4.19,
          "upYears": 3,
          "totalYears": 11,
          "prob": 27
        },
        {
          "name": "RFHIC",
          "sector": "반도체부품",
          "avgReturn": -0.41,
          "upYears": 3,
          "totalYears": 11,
          "prob": 27
        },
        {
          "name": "파크시스템스",
          "sector": "반도체장비",
          "avgReturn": 0.66,
          "upYears": 3,
          "totalYears": 11,
          "prob": 27
        },
        {
          "name": "현대엘리베이터",
          "sector": "승강기",
          "avgReturn": -3.28,
          "upYears": 6,
          "totalYears": 20,
          "prob": 30
        },
        {
          "name": "에스티팜",
          "sector": "제약",
          "avgReturn": -2.63,
          "upYears": 3,
          "totalYears": 10,
          "prob": 30
        },
        {
          "name": "케이엠더블유",
          "sector": "통신장비",
          "avgReturn": -3.19,
          "upYears": 7,
          "totalYears": 20,
          "prob": 35
        },
        {
          "name": "NC",
          "sector": "게임",
          "avgReturn": -2.38,
          "upYears": 7,
          "totalYears": 20,
          "prob": 35
        },
        {
          "name": "LG생활건강",
          "sector": "화장품·생활용품",
          "avgReturn": -2.35,
          "upYears": 7,
          "totalYears": 20,
          "prob": 35
        }
      ]
    },
    "3": {
      "rank": 6,
      "avgReturn": 1.1,
      "upCount": 16,
      "oddAvg": 2,
      "evenAvg": 0.2,
      "title": "네 마녀의 날 & 정기 주주총회",
      "summary": "분기 선물·옵션 동시 만기일과 3월 말 정기 주주총회·결산 배당 확정 및 주주환원 정책 변화에 주목해야 하는 시기.",
      "top10": [
        {
          "name": "한화에어로스페이스",
          "sector": "방위산업",
          "avgReturn": 5.99,
          "upYears": 18,
          "totalYears": 20,
          "prob": 90
        },
        {
          "name": "펩트론",
          "sector": "바이오",
          "avgReturn": 6.71,
          "upYears": 9,
          "totalYears": 11,
          "prob": 82
        },
        {
          "name": "대주전자재료",
          "sector": "2차전지소재",
          "avgReturn": 10.11,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "name": "NC",
          "sector": "게임",
          "avgReturn": 5.62,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "name": "현대로템",
          "sector": "방위산업·철도",
          "avgReturn": 3.15,
          "upYears": 10,
          "totalYears": 13,
          "prob": 77
        },
        {
          "name": "코스맥스",
          "sector": "화장품 OEM",
          "avgReturn": 4.27,
          "upYears": 9,
          "totalYears": 12,
          "prob": 75
        },
        {
          "name": "현대백화점",
          "sector": "유통",
          "avgReturn": 2.5,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "name": "컴투스",
          "sector": "게임",
          "avgReturn": 3.99,
          "upYears": 14,
          "totalYears": 19,
          "prob": 74
        },
        {
          "name": "로보스타",
          "sector": "로봇",
          "avgReturn": 3.74,
          "upYears": 11,
          "totalYears": 15,
          "prob": 73
        },
        {
          "name": "인카금융서비스",
          "sector": "금융",
          "avgReturn": 7.63,
          "upYears": 8,
          "totalYears": 11,
          "prob": 73
        }
      ],
      "bottom10": [
        {
          "name": "넥슨게임즈",
          "sector": "게임",
          "avgReturn": 0.2,
          "upYears": 2,
          "totalYears": 11,
          "prob": 18
        },
        {
          "name": "한국타이어앤테크놀로지",
          "sector": "타이어",
          "avgReturn": -6.65,
          "upYears": 3,
          "totalYears": 14,
          "prob": 21
        },
        {
          "name": "와이씨",
          "sector": "반도체장비",
          "avgReturn": -4.46,
          "upYears": 3,
          "totalYears": 11,
          "prob": 27
        },
        {
          "name": "HD현대마린엔진",
          "sector": "조선기자재",
          "avgReturn": -2.71,
          "upYears": 5,
          "totalYears": 17,
          "prob": 29
        },
        {
          "name": "태광산업",
          "sector": "석유화학·섬유",
          "avgReturn": -4.43,
          "upYears": 6,
          "totalYears": 20,
          "prob": 30
        },
        {
          "name": "한국전력",
          "sector": "전력",
          "avgReturn": -4.21,
          "upYears": 6,
          "totalYears": 20,
          "prob": 30
        },
        {
          "name": "한국가스공사",
          "sector": "에너지",
          "avgReturn": -3.2,
          "upYears": 6,
          "totalYears": 20,
          "prob": 30
        },
        {
          "name": "코스메카코리아",
          "sector": "화장품 OEM",
          "avgReturn": -3.06,
          "upYears": 3,
          "totalYears": 10,
          "prob": 30
        },
        {
          "name": "제주반도체",
          "sector": "반도체",
          "avgReturn": -2.4,
          "upYears": 6,
          "totalYears": 20,
          "prob": 30
        },
        {
          "name": "한화생명",
          "sector": "생명보험",
          "avgReturn": -4.27,
          "upYears": 5,
          "totalYears": 16,
          "prob": 31
        }
      ]
    },
    "4": {
      "rank": 4,
      "avgReturn": 2.1,
      "upCount": 17,
      "oddAvg": 5.3,
      "evenAvg": -1.1,
      "title": "증시 봄바람 & 1분기 실적 시즌",
      "summary": "홀수해 평균 +5.3%로 강세가 뚜렷하며, 1분기 실적 발표가 본격화되어 실적 모멘텀 종목이 부각되는 달.",
      "top10": [
        {
          "name": "성광벤드",
          "sector": "조선기자재",
          "avgReturn": 10.64,
          "upYears": 18,
          "totalYears": 20,
          "prob": 90
        },
        {
          "name": "아모레퍼시픽홀딩스",
          "sector": "화장품지주",
          "avgReturn": 10.17,
          "upYears": 18,
          "totalYears": 20,
          "prob": 90
        },
        {
          "name": "에스티팜",
          "sector": "제약",
          "avgReturn": 7.27,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "한국금융지주",
          "sector": "증권지주",
          "avgReturn": 6.52,
          "upYears": 18,
          "totalYears": 20,
          "prob": 90
        },
        {
          "name": "세아제강지주",
          "sector": "철강지주",
          "avgReturn": 9.95,
          "upYears": 17,
          "totalYears": 20,
          "prob": 85
        },
        {
          "name": "오리온홀딩스",
          "sector": "식품지주",
          "avgReturn": 7.71,
          "upYears": 17,
          "totalYears": 20,
          "prob": 85
        },
        {
          "name": "LG생활건강",
          "sector": "화장품·생활용품",
          "avgReturn": 6.39,
          "upYears": 17,
          "totalYears": 20,
          "prob": 85
        },
        {
          "name": "삼성카드",
          "sector": "금융",
          "avgReturn": 4.06,
          "upYears": 16,
          "totalYears": 19,
          "prob": 84
        },
        {
          "name": "씨에스윈드",
          "sector": "신재생에너지",
          "avgReturn": 5.12,
          "upYears": 10,
          "totalYears": 12,
          "prob": 83
        },
        {
          "name": "파마리서치",
          "sector": "바이오",
          "avgReturn": 9.6,
          "upYears": 9,
          "totalYears": 11,
          "prob": 82
        }
      ],
      "bottom10": [
        {
          "name": "시노펙스",
          "sector": "반도체소재·필터",
          "avgReturn": -1.19,
          "upYears": 6,
          "totalYears": 20,
          "prob": 30
        },
        {
          "name": "현대바이오",
          "sector": "바이오",
          "avgReturn": 4.77,
          "upYears": 6,
          "totalYears": 20,
          "prob": 30
        },
        {
          "name": "네오위즈",
          "sector": "게임",
          "avgReturn": -2.08,
          "upYears": 6,
          "totalYears": 19,
          "prob": 32
        },
        {
          "name": "로보스타",
          "sector": "로봇",
          "avgReturn": 1.79,
          "upYears": 5,
          "totalYears": 15,
          "prob": 33
        },
        {
          "name": "셀트리온제약",
          "sector": "제약",
          "avgReturn": 0.05,
          "upYears": 7,
          "totalYears": 20,
          "prob": 35
        },
        {
          "name": "롯데케미칼",
          "sector": "화학",
          "avgReturn": 0.85,
          "upYears": 7,
          "totalYears": 20,
          "prob": 35
        },
        {
          "name": "웹젠",
          "sector": "게임",
          "avgReturn": 1.75,
          "upYears": 7,
          "totalYears": 20,
          "prob": 35
        },
        {
          "name": "대웅",
          "sector": "제약지주",
          "avgReturn": 2.75,
          "upYears": 7,
          "totalYears": 20,
          "prob": 35
        },
        {
          "name": "후성",
          "sector": "2차전지소재·화학",
          "avgReturn": 5.93,
          "upYears": 7,
          "totalYears": 20,
          "prob": 35
        },
        {
          "name": "펩트론",
          "sector": "바이오",
          "avgReturn": 2.54,
          "upYears": 4,
          "totalYears": 11,
          "prob": 36
        }
      ]
    },
    "5": {
      "rank": 10,
      "avgReturn": -0.5,
      "upCount": 14,
      "oddAvg": 2.6,
      "evenAvg": -3.7,
      "title": "셀 인 메이(Sell in May) 점검",
      "summary": "11월~4월 대비 5월~10월 계절성이 전환되는 분기점. 짝수해 약세가 크고 홀수해는 선방하며 업종별 차별화가 두드러짐.",
      "top10": [
        {
          "name": "인텔리안테크",
          "sector": "통신장비",
          "avgReturn": 8.95,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "심텍",
          "sector": "반도체기판",
          "avgReturn": 6.66,
          "upYears": 8,
          "totalYears": 11,
          "prob": 73
        },
        {
          "name": "LG이노텍",
          "sector": "전자부품",
          "avgReturn": 15.13,
          "upYears": 13,
          "totalYears": 18,
          "prob": 72
        },
        {
          "name": "SK",
          "sector": "지주사",
          "avgReturn": 9.7,
          "upYears": 12,
          "totalYears": 17,
          "prob": 71
        },
        {
          "name": "코오롱인더",
          "sector": "화학·섬유",
          "avgReturn": 1.9,
          "upYears": 12,
          "totalYears": 17,
          "prob": 71
        },
        {
          "name": "코미코",
          "sector": "반도체 세정·코팅",
          "avgReturn": 8.57,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "HLB",
          "sector": "바이오",
          "avgReturn": 8.56,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "name": "동진쎄미켐",
          "sector": "반도체소재",
          "avgReturn": 8.23,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "name": "에스엘",
          "sector": "자동차부품",
          "avgReturn": 7.56,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "name": "한온시스템",
          "sector": "자동차부품",
          "avgReturn": 5.29,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        }
      ],
      "bottom10": [
        {
          "name": "이마트",
          "sector": "유통",
          "avgReturn": -5.19,
          "upYears": 2,
          "totalYears": 15,
          "prob": 13
        },
        {
          "name": "SFA넥셀",
          "sector": "2차전지장비",
          "avgReturn": -3.16,
          "upYears": 2,
          "totalYears": 11,
          "prob": 18
        },
        {
          "name": "차바이오텍",
          "sector": "바이오",
          "avgReturn": -3.75,
          "upYears": 4,
          "totalYears": 20,
          "prob": 20
        },
        {
          "name": "쏠리드",
          "sector": "통신장비",
          "avgReturn": -1.78,
          "upYears": 4,
          "totalYears": 20,
          "prob": 20
        },
        {
          "name": "HD현대마린엔진",
          "sector": "조선기자재",
          "avgReturn": -13.9,
          "upYears": 4,
          "totalYears": 17,
          "prob": 24
        },
        {
          "name": "유진로봇",
          "sector": "로봇",
          "avgReturn": -3.44,
          "upYears": 5,
          "totalYears": 20,
          "prob": 25
        },
        {
          "name": "POSCO홀딩스",
          "sector": "철강지주",
          "avgReturn": -2.15,
          "upYears": 5,
          "totalYears": 20,
          "prob": 25
        },
        {
          "name": "와이씨",
          "sector": "반도체장비",
          "avgReturn": -1.97,
          "upYears": 3,
          "totalYears": 11,
          "prob": 27
        },
        {
          "name": "휴젤",
          "sector": "바이오·미용의약품",
          "avgReturn": -1.47,
          "upYears": 3,
          "totalYears": 11,
          "prob": 27
        },
        {
          "name": "한전기술",
          "sector": "발전소 설계",
          "avgReturn": -2.85,
          "upYears": 5,
          "totalYears": 17,
          "prob": 29
        }
      ]
    },
    "6": {
      "rank": 8,
      "avgReturn": 0.7,
      "upCount": 14,
      "oddAvg": 2.9,
      "evenAvg": -1.6,
      "title": "한 해의 반환점 & 상반기 결산",
      "summary": "상반기 결산 회계 마감과 하반기 실적 추정치 전환이 이루어지며 반도체소재·미용의료기기 섹터가 강세를 보이는 시기.",
      "top10": [
        {
          "name": "클래시스",
          "sector": "미용의료기기",
          "avgReturn": 1.27,
          "upYears": 9,
          "totalYears": 12,
          "prob": 75
        },
        {
          "name": "휴젤",
          "sector": "바이오·미용의약품",
          "avgReturn": 8.64,
          "upYears": 8,
          "totalYears": 11,
          "prob": 73
        },
        {
          "name": "하나머티리얼즈",
          "sector": "반도체소재",
          "avgReturn": 7.16,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "카카오",
          "sector": "미디어 IT",
          "avgReturn": 5.19,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "name": "알테오젠",
          "sector": "바이오",
          "avgReturn": 9.55,
          "upYears": 8,
          "totalYears": 12,
          "prob": 67
        },
        {
          "name": "삼성물산",
          "sector": "지주사",
          "avgReturn": 2.76,
          "upYears": 8,
          "totalYears": 12,
          "prob": 67
        },
        {
          "name": "LG이노텍",
          "sector": "전자부품",
          "avgReturn": 2.19,
          "upYears": 12,
          "totalYears": 18,
          "prob": 67
        },
        {
          "name": "티씨케이",
          "sector": "반도체소재",
          "avgReturn": 6.73,
          "upYears": 13,
          "totalYears": 20,
          "prob": 65
        },
        {
          "name": "SK하이닉스",
          "sector": "반도체",
          "avgReturn": 4.2,
          "upYears": 13,
          "totalYears": 20,
          "prob": 65
        },
        {
          "name": "시노펙스",
          "sector": "반도체소재·필터",
          "avgReturn": 4.1,
          "upYears": 13,
          "totalYears": 20,
          "prob": 65
        }
      ],
      "bottom10": [
        {
          "name": "CJ",
          "sector": "지주사",
          "avgReturn": -3.49,
          "upYears": 3,
          "totalYears": 20,
          "prob": 15
        },
        {
          "name": "메가스터디교육",
          "sector": "교육",
          "avgReturn": -6.89,
          "upYears": 2,
          "totalYears": 12,
          "prob": 17
        },
        {
          "name": "씨젠",
          "sector": "바이오",
          "avgReturn": -4.62,
          "upYears": 3,
          "totalYears": 16,
          "prob": 19
        },
        {
          "name": "이마트",
          "sector": "유통",
          "avgReturn": -4.23,
          "upYears": 3,
          "totalYears": 15,
          "prob": 20
        },
        {
          "name": "에스티팜",
          "sector": "제약",
          "avgReturn": -4.11,
          "upYears": 2,
          "totalYears": 10,
          "prob": 20
        },
        {
          "name": "롯데케미칼",
          "sector": "화학",
          "avgReturn": -2.97,
          "upYears": 4,
          "totalYears": 20,
          "prob": 20
        },
        {
          "name": "강원랜드",
          "sector": "레저",
          "avgReturn": -2.61,
          "upYears": 4,
          "totalYears": 20,
          "prob": 20
        },
        {
          "name": "브이티",
          "sector": "화장품",
          "avgReturn": -0.43,
          "upYears": 4,
          "totalYears": 20,
          "prob": 20
        },
        {
          "name": "위메이드",
          "sector": "게임",
          "avgReturn": -2.95,
          "upYears": 4,
          "totalYears": 17,
          "prob": 24
        },
        {
          "name": "포스코엠텍",
          "sector": "철강 포장·부원료",
          "avgReturn": -5.68,
          "upYears": 5,
          "totalYears": 20,
          "prob": 25
        }
      ]
    },
    "7": {
      "rank": 5,
      "avgReturn": 1.8,
      "upCount": 18,
      "oddAvg": 3.1,
      "evenAvg": 0.5,
      "title": "서머 랠리(Summer Rally)",
      "summary": "2분기 실적 기대감과 펀드매니저들의 휴가 전 포트폴리오 세팅 매수세가 겹치며 28년 중 최다 상승 횟수(18회)를 기록한 달.",
      "top10": [
        {
          "name": "한화",
          "sector": "지주사·방위산업",
          "avgReturn": 4.8,
          "upYears": 17,
          "totalYears": 20,
          "prob": 85
        },
        {
          "name": "원익IPS",
          "sector": "반도체장비",
          "avgReturn": 3.6,
          "upYears": 9,
          "totalYears": 11,
          "prob": 82
        },
        {
          "name": "메리츠금융지주",
          "sector": "금융지주",
          "avgReturn": 4.72,
          "upYears": 13,
          "totalYears": 16,
          "prob": 81
        },
        {
          "name": "풍산",
          "sector": "비철금속",
          "avgReturn": 5.84,
          "upYears": 14,
          "totalYears": 18,
          "prob": 78
        },
        {
          "name": "POSCO홀딩스",
          "sector": "철강지주",
          "avgReturn": 8.64,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "name": "엘앤에프",
          "sector": "2차전지소재",
          "avgReturn": 8.45,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "name": "롯데정밀화학",
          "sector": "화학",
          "avgReturn": 6.64,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "name": "신한지주",
          "sector": "금융지주",
          "avgReturn": 5.39,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "name": "S-Oil",
          "sector": "정유",
          "avgReturn": 4.69,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "name": "DN오토모티브",
          "sector": "자동차부품",
          "avgReturn": 4.06,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        }
      ],
      "bottom10": [
        {
          "name": "하림지주",
          "sector": "식품지주",
          "avgReturn": -4.36,
          "upYears": 1,
          "totalYears": 10,
          "prob": 10
        },
        {
          "name": "인텔리안테크",
          "sector": "통신장비",
          "avgReturn": -5.17,
          "upYears": 2,
          "totalYears": 10,
          "prob": 20
        },
        {
          "name": "위메이드",
          "sector": "게임",
          "avgReturn": -1.75,
          "upYears": 4,
          "totalYears": 17,
          "prob": 24
        },
        {
          "name": "롯데쇼핑",
          "sector": "유통",
          "avgReturn": -3.94,
          "upYears": 5,
          "totalYears": 20,
          "prob": 25
        },
        {
          "name": "미스토홀딩스",
          "sector": "지주사",
          "avgReturn": -3.47,
          "upYears": 4,
          "totalYears": 16,
          "prob": 25
        },
        {
          "name": "데브시스터즈",
          "sector": "게임",
          "avgReturn": -2.6,
          "upYears": 3,
          "totalYears": 12,
          "prob": 25
        },
        {
          "name": "한화엔진",
          "sector": "조선기자재",
          "avgReturn": -1.1,
          "upYears": 4,
          "totalYears": 16,
          "prob": 25
        },
        {
          "name": "로보스타",
          "sector": "로봇",
          "avgReturn": -6.44,
          "upYears": 4,
          "totalYears": 15,
          "prob": 27
        },
        {
          "name": "삼양식품",
          "sector": "식품",
          "avgReturn": -5.16,
          "upYears": 6,
          "totalYears": 20,
          "prob": 30
        },
        {
          "name": "JYP Ent.",
          "sector": "엔터테인먼트",
          "avgReturn": -2.8,
          "upYears": 6,
          "totalYears": 20,
          "prob": 30
        }
      ]
    },
    "8": {
      "rank": 11,
      "avgReturn": -0.9,
      "upCount": 12,
      "oddAvg": -1.7,
      "evenAvg": -0.1,
      "title": "무더위보다 경계해야 할 8월 증시",
      "summary": "28년간 상승 횟수(12회)가 가장 적고 홀수해에도 약세를 보인 대표적 리스크 관리 구간.",
      "top10": [
        {
          "name": "에스티팜",
          "sector": "제약",
          "avgReturn": 7.09,
          "upYears": 9,
          "totalYears": 11,
          "prob": 82
        },
        {
          "name": "포스코퓨처엠",
          "sector": "2차전지소재",
          "avgReturn": 10.32,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "name": "덕산네오룩스",
          "sector": "디스플레이소재",
          "avgReturn": 6.95,
          "upYears": 9,
          "totalYears": 12,
          "prob": 75
        },
        {
          "name": "리가켐바이오",
          "sector": "바이오",
          "avgReturn": 3.15,
          "upYears": 10,
          "totalYears": 14,
          "prob": 71
        },
        {
          "name": "인텔리안테크",
          "sector": "통신장비",
          "avgReturn": 5.38,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "NC",
          "sector": "게임",
          "avgReturn": 2.68,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "name": "LG",
          "sector": "지주사",
          "avgReturn": 1.83,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "name": "코스맥스",
          "sector": "화장품 OEM",
          "avgReturn": 7.54,
          "upYears": 9,
          "totalYears": 13,
          "prob": 69
        },
        {
          "name": "파마리서치",
          "sector": "바이오",
          "avgReturn": 8.03,
          "upYears": 8,
          "totalYears": 12,
          "prob": 67
        },
        {
          "name": "피엔티",
          "sector": "2차전지장비",
          "avgReturn": 7.74,
          "upYears": 10,
          "totalYears": 15,
          "prob": 67
        }
      ],
      "bottom10": [
        {
          "name": "비츠로셀",
          "sector": "리튬1차전지",
          "avgReturn": -1.9,
          "upYears": 3,
          "totalYears": 17,
          "prob": 18
        },
        {
          "name": "원익IPS",
          "sector": "반도체장비",
          "avgReturn": -4.3,
          "upYears": 2,
          "totalYears": 11,
          "prob": 18
        },
        {
          "name": "네이처셀",
          "sector": "바이오",
          "avgReturn": -8.11,
          "upYears": 4,
          "totalYears": 20,
          "prob": 20
        },
        {
          "name": "감성코퍼레이션",
          "sector": "의류",
          "avgReturn": -6.84,
          "upYears": 4,
          "totalYears": 20,
          "prob": 20
        },
        {
          "name": "하나머티리얼즈",
          "sector": "반도체소재",
          "avgReturn": -5.8,
          "upYears": 2,
          "totalYears": 10,
          "prob": 20
        },
        {
          "name": "HD건설기계",
          "sector": "건설기계",
          "avgReturn": -5.7,
          "upYears": 2,
          "totalYears": 10,
          "prob": 20
        },
        {
          "name": "삼표시멘트",
          "sector": "시멘트",
          "avgReturn": -4.89,
          "upYears": 4,
          "totalYears": 20,
          "prob": 20
        },
        {
          "name": "한국전력",
          "sector": "전력",
          "avgReturn": -3.74,
          "upYears": 4,
          "totalYears": 20,
          "prob": 20
        },
        {
          "name": "삼성전자",
          "sector": "반도체",
          "avgReturn": -3.35,
          "upYears": 4,
          "totalYears": 20,
          "prob": 20
        },
        {
          "name": "하림지주",
          "sector": "식품지주",
          "avgReturn": -2.9,
          "upYears": 2,
          "totalYears": 10,
          "prob": 20
        }
      ]
    },
    "9": {
      "rank": 12,
      "avgReturn": -1,
      "upCount": 16,
      "oddAvg": -0.3,
      "evenAvg": -1.7,
      "title": "과거 성적은 12위, 그러나 상승 횟수는 절반 이상",
      "summary": "28년 평균 수익률은 -1.0%로 최하위지만 상승 횟수(16회)는 절반 이상이며, 통신·지주·가치주가 높은 방어력을 보임.",
      "top10": [
        {
          "name": "SK텔레콤",
          "sector": "통신",
          "avgReturn": 2.84,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "name": "두산",
          "sector": "지주사",
          "avgReturn": 5.54,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "name": "제일기획",
          "sector": "광고",
          "avgReturn": 4.79,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "name": "KCC",
          "sector": "건자재·화학",
          "avgReturn": 3.32,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "name": "S-Oil",
          "sector": "정유",
          "avgReturn": 2.84,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "name": "현대모비스",
          "sector": "자동차부품",
          "avgReturn": 2.31,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "name": "삼성화재",
          "sector": "손해보험",
          "avgReturn": 2.05,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "name": "서부T&D",
          "sector": "부동산·레저",
          "avgReturn": 1.53,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "name": "현대차",
          "sector": "자동차",
          "avgReturn": 0.99,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "name": "SK",
          "sector": "지주사",
          "avgReturn": 1.22,
          "upYears": 11,
          "totalYears": 16,
          "prob": 69
        }
      ],
      "bottom10": [
        {
          "name": "나노신소재",
          "sector": "2차전지소재",
          "avgReturn": -11.5,
          "upYears": 2,
          "totalYears": 15,
          "prob": 13
        },
        {
          "name": "에스앤에스텍",
          "sector": "반도체소재",
          "avgReturn": -5.94,
          "upYears": 3,
          "totalYears": 17,
          "prob": 18
        },
        {
          "name": "HD현대마린엔진",
          "sector": "조선기자재",
          "avgReturn": 1.16,
          "upYears": 3,
          "totalYears": 17,
          "prob": 18
        },
        {
          "name": "클래시스",
          "sector": "미용의료기기",
          "avgReturn": -4.79,
          "upYears": 2,
          "totalYears": 11,
          "prob": 18
        },
        {
          "name": "와이씨",
          "sector": "반도체장비",
          "avgReturn": -3.4,
          "upYears": 2,
          "totalYears": 10,
          "prob": 20
        },
        {
          "name": "SFA넥셀",
          "sector": "2차전지장비",
          "avgReturn": -2.5,
          "upYears": 2,
          "totalYears": 10,
          "prob": 20
        },
        {
          "name": "쏠리드",
          "sector": "통신장비",
          "avgReturn": -4.84,
          "upYears": 5,
          "totalYears": 20,
          "prob": 25
        },
        {
          "name": "한진칼",
          "sector": "항공지주",
          "avgReturn": -2.7,
          "upYears": 3,
          "totalYears": 12,
          "prob": 25
        },
        {
          "name": "삼표시멘트",
          "sector": "시멘트",
          "avgReturn": -2.55,
          "upYears": 5,
          "totalYears": 20,
          "prob": 25
        },
        {
          "name": "DN오토모티브",
          "sector": "자동차부품",
          "avgReturn": 0.08,
          "upYears": 5,
          "totalYears": 20,
          "prob": 25
        }
      ]
    },
    "10": {
      "rank": 7,
      "avgReturn": 0.7,
      "upCount": 13,
      "oddAvg": 3.4,
      "evenAvg": -1.9,
      "title": "시장을 떠난 투자자들이 돌아오는 핼러윈 전략",
      "summary": "10월 말 저점 매수 후 이듬해 5월 매도하는 '핼러윈 전략'의 매수 시점이자 3분기 실적 발표가 본격화되는 달.",
      "top10": [
        {
          "name": "KB금융",
          "sector": "금융지주",
          "avgReturn": 2.93,
          "upYears": 12,
          "totalYears": 17,
          "prob": 71
        },
        {
          "name": "SKC",
          "sector": "화학·2차전지소재",
          "avgReturn": 1.59,
          "upYears": 13,
          "totalYears": 20,
          "prob": 65
        },
        {
          "name": "영원무역",
          "sector": "의류 OEM",
          "avgReturn": 1.83,
          "upYears": 11,
          "totalYears": 17,
          "prob": 65
        },
        {
          "name": "HL만도",
          "sector": "자동차부품",
          "avgReturn": 4.11,
          "upYears": 7,
          "totalYears": 11,
          "prob": 64
        },
        {
          "name": "삼성물산",
          "sector": "지주사",
          "avgReturn": 3.42,
          "upYears": 7,
          "totalYears": 11,
          "prob": 64
        },
        {
          "name": "메가스터디교육",
          "sector": "교육",
          "avgReturn": 3.28,
          "upYears": 7,
          "totalYears": 11,
          "prob": 64
        },
        {
          "name": "한화생명",
          "sector": "생명보험",
          "avgReturn": 2.27,
          "upYears": 10,
          "totalYears": 16,
          "prob": 63
        },
        {
          "name": "한진칼",
          "sector": "항공지주",
          "avgReturn": -1.97,
          "upYears": 8,
          "totalYears": 13,
          "prob": 62
        },
        {
          "name": "유진테크",
          "sector": "반도체장비",
          "avgReturn": 3.96,
          "upYears": 12,
          "totalYears": 20,
          "prob": 60
        },
        {
          "name": "고려아연",
          "sector": "비철금속",
          "avgReturn": 2.12,
          "upYears": 12,
          "totalYears": 20,
          "prob": 60
        }
      ],
      "bottom10": [
        {
          "name": "케어젠",
          "sector": "바이오",
          "avgReturn": -9.75,
          "upYears": 1,
          "totalYears": 10,
          "prob": 10
        },
        {
          "name": "주성엔지니어링",
          "sector": "반도체장비",
          "avgReturn": -8.06,
          "upYears": 2,
          "totalYears": 20,
          "prob": 10
        },
        {
          "name": "한온시스템",
          "sector": "자동차부품",
          "avgReturn": -3.93,
          "upYears": 3,
          "totalYears": 20,
          "prob": 15
        },
        {
          "name": "팬오션",
          "sector": "해운",
          "avgReturn": -6.13,
          "upYears": 3,
          "totalYears": 19,
          "prob": 16
        },
        {
          "name": "넥슨게임즈",
          "sector": "게임",
          "avgReturn": -3.3,
          "upYears": 2,
          "totalYears": 11,
          "prob": 18
        },
        {
          "name": "아이쓰리시스템",
          "sector": "반도체",
          "avgReturn": -2.89,
          "upYears": 2,
          "totalYears": 11,
          "prob": 18
        },
        {
          "name": "코스모화학",
          "sector": "화학",
          "avgReturn": -9.48,
          "upYears": 4,
          "totalYears": 20,
          "prob": 20
        },
        {
          "name": "제룡전기",
          "sector": "전력기기",
          "avgReturn": -7.6,
          "upYears": 4,
          "totalYears": 20,
          "prob": 20
        },
        {
          "name": "한화오션",
          "sector": "조선",
          "avgReturn": -6.1,
          "upYears": 4,
          "totalYears": 20,
          "prob": 20
        },
        {
          "name": "롯데정밀화학",
          "sector": "화학",
          "avgReturn": -4.69,
          "upYears": 4,
          "totalYears": 20,
          "prob": 20
        }
      ]
    },
    "11": {
      "rank": 1,
      "avgReturn": 3.3,
      "upCount": 17,
      "oddAvg": 2.9,
      "evenAvg": 3.7,
      "title": "일년 중 수익률 1위! 연말 소비 시즌",
      "summary": "12개월 중 압도적 1위 수익률(+3.3%)을 기록하며 홀수·짝수해 모두 강세. 미 블랙프라이데이 및 바이오·디스플레이 강세.",
      "top10": [
        {
          "name": "인카금융서비스",
          "sector": "금융",
          "avgReturn": 21.84,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "리가켐바이오",
          "sector": "바이오",
          "avgReturn": 9.62,
          "upYears": 11,
          "totalYears": 13,
          "prob": 85
        },
        {
          "name": "LG디스플레이",
          "sector": "디스플레이",
          "avgReturn": 3.38,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "name": "펩트론",
          "sector": "바이오",
          "avgReturn": 10.71,
          "upYears": 8,
          "totalYears": 11,
          "prob": 73
        },
        {
          "name": "알테오젠",
          "sector": "바이오",
          "avgReturn": 7.93,
          "upYears": 8,
          "totalYears": 11,
          "prob": 73
        },
        {
          "name": "덕산네오룩스",
          "sector": "디스플레이소재",
          "avgReturn": 5.82,
          "upYears": 8,
          "totalYears": 11,
          "prob": 73
        },
        {
          "name": "고영",
          "sector": "전자·반도체 검사장비",
          "avgReturn": 6.74,
          "upYears": 13,
          "totalYears": 18,
          "prob": 72
        },
        {
          "name": "케어젠",
          "sector": "바이오",
          "avgReturn": 9.53,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "영풍",
          "sector": "비철금속",
          "avgReturn": 8.89,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "name": "NC",
          "sector": "게임",
          "avgReturn": 5.5,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        }
      ],
      "bottom10": [
        {
          "name": "OCI홀딩스",
          "sector": "화학·태양광",
          "avgReturn": -4.46,
          "upYears": 4,
          "totalYears": 20,
          "prob": 20
        },
        {
          "name": "코스맥스",
          "sector": "화장품 OEM",
          "avgReturn": -5.09,
          "upYears": 3,
          "totalYears": 12,
          "prob": 25
        },
        {
          "name": "에코프로",
          "sector": "2차전지소재 지주사",
          "avgReturn": -4.69,
          "upYears": 5,
          "totalYears": 19,
          "prob": 26
        },
        {
          "name": "SFA넥셀",
          "sector": "2차전지장비",
          "avgReturn": 0.07,
          "upYears": 3,
          "totalYears": 11,
          "prob": 27
        },
        {
          "name": "비츠로셀",
          "sector": "리튬1차전지",
          "avgReturn": -1.7,
          "upYears": 5,
          "totalYears": 17,
          "prob": 29
        },
        {
          "name": "하이트진로",
          "sector": "주류·식품",
          "avgReturn": -1.19,
          "upYears": 5,
          "totalYears": 17,
          "prob": 29
        },
        {
          "name": "젬백스",
          "sector": "바이오",
          "avgReturn": -3.53,
          "upYears": 6,
          "totalYears": 20,
          "prob": 30
        },
        {
          "name": "동화기업",
          "sector": "화학·목재",
          "avgReturn": -2.75,
          "upYears": 6,
          "totalYears": 20,
          "prob": 30
        },
        {
          "name": "대한전선",
          "sector": "전선",
          "avgReturn": -1.7,
          "upYears": 6,
          "totalYears": 20,
          "prob": 30
        },
        {
          "name": "팬오션",
          "sector": "해운",
          "avgReturn": -4.81,
          "upYears": 6,
          "totalYears": 19,
          "prob": 32
        }
      ]
    },
    "12": {
      "rank": 3,
      "avgReturn": 2.4,
      "upCount": 17,
      "oddAvg": 3.2,
      "evenAvg": 1.6,
      "title": "산타 랠리(Santa Claus Rally)",
      "summary": "12월 마지막 5거래일~이듬해 첫 2거래일 '산타 랠리'가 기대되는 연중 3위 수익률의 달. 반도체장비·바이오 강세.",
      "top10": [
        {
          "name": "RFHIC",
          "sector": "반도체부품",
          "avgReturn": 11.17,
          "upYears": 9,
          "totalYears": 11,
          "prob": 82
        },
        {
          "name": "알테오젠",
          "sector": "바이오",
          "avgReturn": 9.36,
          "upYears": 9,
          "totalYears": 11,
          "prob": 82
        },
        {
          "name": "와이씨",
          "sector": "반도체장비",
          "avgReturn": 10.9,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "파크시스템스",
          "sector": "반도체장비",
          "avgReturn": 8.82,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "에스티팜",
          "sector": "제약",
          "avgReturn": 8.2,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "휴젤",
          "sector": "바이오·미용의약품",
          "avgReturn": 8.07,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "쎄트렉아이",
          "sector": "우주항공",
          "avgReturn": 6.73,
          "upYears": 14,
          "totalYears": 18,
          "prob": 78
        },
        {
          "name": "원익홀딩스",
          "sector": "지주사",
          "avgReturn": 11.33,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "name": "씨에스윈드",
          "sector": "신재생에너지",
          "avgReturn": 8.41,
          "upYears": 9,
          "totalYears": 12,
          "prob": 75
        },
        {
          "name": "대웅",
          "sector": "제약지주",
          "avgReturn": 8.16,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        }
      ],
      "bottom10": [
        {
          "name": "브이티",
          "sector": "화장품",
          "avgReturn": -7.17,
          "upYears": 3,
          "totalYears": 20,
          "prob": 15
        },
        {
          "name": "인카금융서비스",
          "sector": "금융",
          "avgReturn": -7.92,
          "upYears": 2,
          "totalYears": 11,
          "prob": 18
        },
        {
          "name": "넥슨게임즈",
          "sector": "게임",
          "avgReturn": 0.46,
          "upYears": 2,
          "totalYears": 11,
          "prob": 18
        },
        {
          "name": "KT&G",
          "sector": "필수소비재",
          "avgReturn": -3.99,
          "upYears": 4,
          "totalYears": 20,
          "prob": 20
        },
        {
          "name": "위메이드맥스",
          "sector": "게임",
          "avgReturn": -6.94,
          "upYears": 4,
          "totalYears": 17,
          "prob": 24
        },
        {
          "name": "SK",
          "sector": "지주사",
          "avgReturn": -2.72,
          "upYears": 4,
          "totalYears": 17,
          "prob": 24
        },
        {
          "name": "대한전선",
          "sector": "전선",
          "avgReturn": -7.25,
          "upYears": 5,
          "totalYears": 20,
          "prob": 25
        },
        {
          "name": "동화기업",
          "sector": "화학·목재",
          "avgReturn": -4.29,
          "upYears": 5,
          "totalYears": 20,
          "prob": 25
        },
        {
          "name": "젬백스",
          "sector": "바이오",
          "avgReturn": -3.87,
          "upYears": 5,
          "totalYears": 20,
          "prob": 25
        },
        {
          "name": "하이트진로",
          "sector": "주류·식품",
          "avgReturn": -3.14,
          "upYears": 5,
          "totalYears": 17,
          "prob": 29
        }
      ]
    }
  },
  "US": {
    "1": {
      "rank": 9,
      "avgReturn": 0.04,
      "upCount": 17,
      "totalYears": 29,
      "oddAvg": 0.91,
      "evenAvg": -0.77,
      "title": "1월 효과(January Effect)",
      "summary": "연말 절세 매도(Tax-Loss Harvesting) 이후 저가 매수세와 기관 신규 자금 유입이 겹치는 시기.",
      "top10": [],
      "bottom10": [],
      "qualified70Plus": []
    },
    "2": {
      "rank": 11,
      "avgReturn": -0.86,
      "upCount": 13,
      "totalYears": 29,
      "oddAvg": -1.29,
      "evenAvg": -0.46,
      "title": "실적 시즌 후반 & 변동성 장세",
      "summary": "4분기 실적 발표가 마무리되며 금리·물가 지표에 따라 업종별 순환매가 나타나는 달.",
      "top10": [],
      "bottom10": [],
      "qualified70Plus": []
    },
    "3": {
      "rank": 5,
      "avgReturn": 0.88,
      "upCount": 19,
      "totalYears": 29,
      "oddAvg": 1.13,
      "evenAvg": 0.65,
      "title": "분기 네 마녀의 날 & 1분기 마감",
      "summary": "선물·옵션 동시 만기일과 분기 리밸런싱(윈도 드레싱) 수급이 집중되는 시기.",
      "top10": [],
      "bottom10": [],
      "qualified70Plus": []
    },
    "4": {
      "rank": 2,
      "avgReturn": 1.7,
      "upCount": 19,
      "totalYears": 29,
      "oddAvg": 3.07,
      "evenAvg": 0.43,
      "title": "세금 환급 & 1분기 어닝 시즌",
      "summary": "미국 증시에서 전통적으로 승률과 평균 수익률이 높은 봄철 강세장 구간.",
      "top10": [],
      "bottom10": [],
      "qualified70Plus": []
    },
    "5": {
      "rank": 7,
      "avgReturn": 0.29,
      "upCount": 16,
      "totalYears": 29,
      "oddAvg": 0.97,
      "evenAvg": -0.35,
      "title": "셀 인 메이(Sell in May and Go Away)",
      "summary": "상반기 강세 이후 여름철 비수기로 접어들며 방어주·퀄리티주 비중 점검이 필요한 달.",
      "top10": [],
      "bottom10": [],
      "qualified70Plus": []
    },
    "6": {
      "rank": 8,
      "avgReturn": 0.2,
      "upCount": 14,
      "totalYears": 29,
      "oddAvg": 0.97,
      "evenAvg": -0.52,
      "title": "러셀 지수 리밸런싱 & 반기 결산",
      "summary": "러셀 2000/1000 정기 리밸런싱과 반기 말 기관 포트폴리오 조정이 이루어지는 시기.",
      "top10": [],
      "bottom10": [],
      "qualified70Plus": []
    },
    "7": {
      "rank": 6,
      "avgReturn": 0.83,
      "upCount": 18,
      "totalYears": 29,
      "oddAvg": 0.89,
      "evenAvg": 0.77,
      "title": "서머 랠리(Summer Rally)",
      "summary": "2분기 어닝 서프라이즈 기대감과 빅테크 중심의 여름철 반등 흐름이 자주 나타나는 달.",
      "top10": [],
      "bottom10": [],
      "qualified70Plus": []
    },
    "8": {
      "rank": 10,
      "avgReturn": -0.2,
      "upCount": 16,
      "totalYears": 29,
      "oddAvg": -1.07,
      "evenAvg": 0.61,
      "title": "여름 휴가철 거래량 감소 구간",
      "summary": "거래량 축소와 잭슨홀 미팅 등 매크로 이벤트로 단기 변동성이 확대되기 쉬운 달.",
      "top10": [],
      "bottom10": [],
      "qualified70Plus": []
    },
    "9": {
      "rank": 12,
      "avgReturn": -1.18,
      "upCount": 16,
      "totalYears": 29,
      "oddAvg": -0.61,
      "evenAvg": -1.72,
      "title": "9월 효과(September Effect)",
      "summary": "미국 증시 역사상 연중 평균 수익률이 가장 부진한 달로 리스크 관리가 최우선인 구간.",
      "top10": [],
      "bottom10": [],
      "qualified70Plus": []
    },
    "10": {
      "rank": 3,
      "avgReturn": 1.58,
      "upCount": 18,
      "totalYears": 29,
      "oddAvg": 3.35,
      "evenAvg": -0.08,
      "title": "핼러윈 전략 매수 진입기",
      "summary": "9~10월 초 변동성을 소화한 뒤 연말 강세장(11~4월)을 겨냥한 저점 매수 기회.",
      "top10": [],
      "bottom10": [],
      "qualified70Plus": []
    },
    "11": {
      "rank": 1,
      "avgReturn": 1.86,
      "upCount": 19,
      "totalYears": 29,
      "oddAvg": 2.16,
      "evenAvg": 1.57,
      "title": "추수감사절 & 연말 소비 랠리",
      "summary": "미국 대선·중간선거 이후 불확실성 해소와 연말 쇼핑 시즌으로 연중 최상위 강세를 보이는 달.",
      "top10": [],
      "bottom10": [],
      "qualified70Plus": []
    },
    "12": {
      "rank": 4,
      "avgReturn": 1.08,
      "upCount": 21,
      "totalYears": 28,
      "oddAvg": 1.81,
      "evenAvg": 0.34,
      "title": "산타 랠리(Santa Claus Rally)",
      "summary": "연말 마지막 5거래일~신년 첫 2거래일 상승 모멘텀과 배당·세금 리밸런싱이 겹치는 시기.",
      "top10": [],
      "bottom10": [],
      "qualified70Plus": []
    }
  }
};

(function () {
  'use strict';

  let initialized = false;
  let selectedCountry = 'KR';
  let selectedMonth = getKstCurrentMonth();
  let searchQuery = '';
  let topViewMode = 'top10'; // 'top10' | 'all70'
  let verifyReport = null;
  let chartInstance = null;

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getMonthData(month) {
    const store = window.SEASONAL_PICKS_DATA || {};
    const countryStore = store[selectedCountry] || store;
    return countryStore[month] || countryStore[String(month)] || null;
  }

  function formatPct(val, decimals = 2) {
    if (val === null || val === undefined || isNaN(Number(val))) return '-';
    const n = Number(val);
    return `${n >= 0 ? '+' : ''}${n.toFixed(decimals)}%`;
  }

  function openInSimTrading(symbolOrName) {
    const target = String(symbolOrName || '').trim();
    if (!target) return;

    const simTabBtn = document.getElementById('tabBtnSimTrading');
    const pgGroupBtn = document.getElementById('tabBtnPlaygroundGroup');
    if (simTabBtn) {
      simTabBtn.click();
    } else if (pgGroupBtn) {
      pgGroupBtn.click();
    }

    setTimeout(() => {
      const symInp = document.getElementById('simSymbolInput') || document.getElementById('simSearchInput');
      if (symInp) symInp.value = target;
      if (typeof window.openSimTradingSymbol === 'function') {
        window.openSimTradingSymbol(target);
      } else {
        const searchBtn = document.getElementById('simSearchBtn');
        if (searchBtn) searchBtn.click();
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 60);
  }

  function renderMonthSelectorBar() {
    const bar = document.getElementById('spMonthBar');
    if (!bar) return;

    const buttonsHtml = [];
    for (let m = 1; m <= 12; m++) {
      const md = getMonthData(m);
      const rawAvg = md ? (md.avgReturn ?? md.kospi_avg) : null;
      const avg = rawAvg !== null && rawAvg !== undefined ? Number(rawAvg) : null;
      const badgeText = avg !== null && !isNaN(avg) ? formatPct(avg, 1) : '--';
      const badgeCls = avg === null ? 'neutral' : avg >= 0 ? 'pos' : 'neg';
      const activeCls = m === selectedMonth ? 'active' : '';
      buttonsHtml.push(`
        <button type="button" class="sp-month-btn ${activeCls}" data-month="${m}">
          <span class="sp-month-name">${m}월</span>
          <span class="sp-mini-badge ${badgeCls}">${badgeText}</span>
        </button>
      `);
    }
    bar.innerHTML = buttonsHtml.join('');

    bar.querySelectorAll('.sp-month-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedMonth = Number(btn.getAttribute('data-month')) || 1;
        renderAll();
      });
    });
  }

  function renderSummaryAndBriefing() {
    const md = getMonthData(selectedMonth) || {};
    const rankEl = document.getElementById('spKpiRank');
    const avgEl = document.getElementById('spKpiAvg');
    const upCntEl = document.getElementById('spKpiUpCount');
    const oddEvenEl = document.getElementById('spKpiOddEven');
    const briefingEl = document.getElementById('spBriefingText');
    const titleMonthEl = document.getElementById('spSelectedMonthTitle');

    if (titleMonthEl) titleMonthEl.textContent = `${selectedMonth}월`;
    const mainH2 = document.querySelector('#paneSeasonalPicks .sp-header-row h2');
    if (mainH2) {
      mainH2.innerHTML = selectedCountry === 'US'
        ? `<i class="fa-solid fa-calendar-days text-primary"></i> <span id="spSelectedMonthTitle">${selectedMonth}월</span> 계절별 추천종목 &amp; 미국 S&amp;P 500 시즈널리티`
        : `<i class="fa-solid fa-calendar-days text-primary"></i> <span id="spSelectedMonthTitle">${selectedMonth}월</span> 계절별 추천종목 &amp; 코스피 시즈널리티`;
    }
    const subEl = document.querySelector('#paneSeasonalPicks .sp-subtitle');
    if (subEl) {
      subEl.textContent = selectedCountry === 'US'
        ? '최근 28년 미국 S&P 500(^GSPC) 월별 계절성과 미국 주요 종목 상승 확률 상·하위 10종목을 비교합니다.'
        : '최근 28년 코스피 월별 계절성과 최근 20년 상승 확률 상·하위 종목을 한눈에 비교합니다.';
    }
    const chartTitleEl = document.querySelector('#paneSeasonalPicks .sp-chart-head h3');
    if (chartTitleEl) {
      chartTitleEl.innerHTML = selectedCountry === 'US'
        ? '<i class="fa-solid fa-chart-column text-primary"></i> 1월~12월 미국 S&amp;P 500 계절성 평균 수익률'
        : '<i class="fa-solid fa-chart-column text-primary"></i> 1월~12월 코스피 계절성 평균 수익률';
    }

    if (rankEl) {
      rankEl.textContent = md.rank ? `${md.rank}위 / 12개월` : '-위 / 12개월';
    }
    if (avgEl) {
      const rawAvg = md.avgReturn ?? md.kospi_avg;
      const avg = rawAvg !== undefined && rawAvg !== null ? Number(rawAvg) : null;
      avgEl.textContent = avg !== null && !isNaN(avg) ? formatPct(avg, 2) : '-';
      avgEl.className = 'sp-kpi-val ' + (avg === null ? '' : avg >= 0 ? 'pos' : 'neg');
    }
    if (upCntEl) {
      const totalYrs = md.totalYears || md.total_years || 28;
      const upCnt = md.upCount ?? md.up_count;
      upCntEl.textContent = upCnt !== undefined ? `${upCnt}회 / ${totalYrs}년` : `-회 / ${totalYrs}년`;
    }
    if (oddEvenEl) {
      const rawOdd = md.oddAvg ?? md.odd_avg;
      const rawEven = md.evenAvg ?? md.even_avg;
      const odd = rawOdd !== undefined ? formatPct(rawOdd, 2) : '-';
      const even = rawEven !== undefined ? formatPct(rawEven, 2) : '-';
      oddEvenEl.textContent = `홀수 ${odd} · 짝수 ${even}`;
    }
    if (briefingEl) {
      if (md.title && md.summary) {
        briefingEl.innerHTML = `<strong>[${escapeHtml(md.title)}]</strong> ${escapeHtml(md.summary)}`;
      } else if (md.briefing || md.summary) {
        briefingEl.textContent = md.briefing || md.summary;
      } else {
        briefingEl.textContent = `${selectedMonth}월 코스피 계절성 데이터와 최근 20년 상승 확률 상·하위 종목을 확인할 수 있습니다.`;
      }
    }
  }

  function renderSeasonalityChart() {
    const canvas = document.getElementById('spSeasonChart');
    if (!canvas || typeof Chart === 'undefined') return;

    const labels = [];
    const values = [];
    const bgColors = [];
    const borderColors = [];

    for (let m = 1; m <= 12; m++) {
      labels.push(`${m}월`);
      const md = getMonthData(m);
      const rawAvg = md ? (md.avgReturn ?? md.kospi_avg) : null;
      const v = rawAvg !== null && rawAvg !== undefined ? Number(rawAvg) : 0;
      values.push(v);
      const isSelected = m === selectedMonth;
      if (v >= 0) {
        bgColors.push(isSelected ? 'rgba(16, 185, 129, 0.9)' : 'rgba(16, 185, 129, 0.42)');
        borderColors.push('#10b981');
      } else {
        bgColors.push(isSelected ? 'rgba(239, 68, 68, 0.9)' : 'rgba(239, 68, 68, 0.42)');
        borderColors.push('#ef4444');
      }
    }

    if (chartInstance) {
      chartInstance.destroy();
      chartInstance = null;
    }

    chartInstance = new Chart(canvas.getContext('2d'), {
      type: 'bar',
      data: {
        labels,
        datasets: [
          {
            label: '코스피 28년 평균 수익률 (%)',
            data: values,
            backgroundColor: bgColors,
            borderColor: borderColors,
            borderWidth: 1.5,
            borderRadius: 6,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        onClick: (_evt, elements) => {
          if (elements && elements.length > 0) {
            const idx = elements[0].index;
            selectedMonth = idx + 1;
            renderAll();
          }
        },
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: '#0f172a',
            titleColor: '#f8fafc',
            bodyColor: '#cbd5e1',
            borderColor: '#334155',
            borderWidth: 1,
            callbacks: {
              label: (ctx) => `평균 수익률: ${formatPct(ctx.parsed.y, 2)}`,
            },
          },
        },
        scales: {
          x: {
            grid: { display: false },
            ticks: { color: '#cbd5e1', font: { size: 12, weight: '600' } },
          },
          y: {
            grid: { color: 'rgba(148, 163, 184, 0.12)' },
            ticks: {
              color: '#94a3b8',
              callback: (v) => `${v}%`,
            },
          },
        },
      },
    });
  }

  function filterStocks(list, limit = 10) {
    const arr = Array.isArray(list) ? list : [];
    const q = searchQuery.trim().toLowerCase();
    const filtered = !q
      ? arr
      : arr.filter((item) => {
          const name = String(item.name || '').toLowerCase();
          const ticker = String(item.ticker || '').toLowerCase();
          const ind = String(item.sector || item.industry || '').toLowerCase();
          return name.includes(q) || ticker.includes(q) || ind.includes(q);
        });
    return limit ? filtered.slice(0, limit) : filtered;
  }

  function getStockVerifyTag(name, st) {
    if (!verifyReport) return '';
    const mods = Array.isArray(verifyReport.stock_modifications) ? verifyReport.stock_modifications : [];
    const mod = mods.find((m) => Number(m.month) === selectedMonth && m.name === name);
    if (mod && mod.before && mod.after) {
      const b = mod.before;
      const a = mod.after;
      const tip = `이전: ${b.upYears ?? '-'}/${b.totalYears ?? '-'}년 (${b.prob ?? '-'}%) → 최신: ${a.upYears ?? '-'}/${a.totalYears ?? '-'}년 (${a.prob ?? '-'}%)`;
      return `<span class="sp-diff-tag corrected" title="${escapeHtml(tip)}">검증 보정</span>`;
    }
    const prefix = selectedCountry === 'US' ? 'us' : 'kr';
    const countryAddedMap = verifyReport[`${prefix}_added_above_70`] || {};
    const legacyAddedMap = verifyReport.newly_qualified_70plus || {};
    const newList = Array.isArray(countryAddedMap[String(selectedMonth)])
      ? countryAddedMap[String(selectedMonth)]
      : (Array.isArray(legacyAddedMap[String(selectedMonth)]) ? legacyAddedMap[String(selectedMonth)] : []);
    const tickerKey = st && st.ticker ? String(st.ticker) : '';
    if (newList.includes(name) || (tickerKey && newList.includes(tickerKey))) {
      const upCnt = st.upYears ?? st.up_count ?? '-';
      const totYrs = st.totalYears ?? st.years ?? 20;
      const prob = st.prob ?? '-';
      const tip = `신규 70%+ 스크리닝 편입 (${upCnt}/${totYrs}년, ${prob}%)`;
      return `<span class="sp-diff-tag added" title="${escapeHtml(tip)}">신규 편입</span>`;
    }
    return '';
  }

  function renderStockTable(tbodyId, list, isTop, limit = 10) {
    const tbody = document.getElementById(tbodyId);
    if (!tbody) return;

    const filtered = filterStocks(list, limit);
    if (filtered.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="5" class="sp-table-empty">
            ${searchQuery ? `'${escapeHtml(searchQuery)}'에 일치하는 종목이 없습니다.` : `${selectedMonth}월 추천 종목 데이터가 아직 로드되지 않았습니다.`}
          </td>
        </tr>`;
      return;
    }

    tbody.innerHTML = filtered
      .map((st, idx) => {
        const rank = st.rank || idx + 1;
        const name = st.name || '-';
        const ticker = st.ticker || name;
        const ind = st.sector || st.industry || '기타';
        const avgRet = Number(st.avgReturn ?? st.avg_return ?? 0);
        const retCls = avgRet >= 0 ? 'pos' : 'neg';
        const upCnt = st.upYears ?? st.up_count ?? st.upCount ?? '-';
        const baseYrs = st.totalYears ?? st.years ?? st.base_years ?? 20;
        const prob = Math.max(0, Math.min(100, Number(st.prob ?? st.win_rate ?? 0)));
        const barCls = isTop ? 'top' : 'bottom';

        const tickerBadge = (selectedCountry === 'US' && st.ticker) ? `<span class="sp-ticker-badge">${escapeHtml(st.ticker)}</span>` : '';
        return `
          <tr class="sp-clickable-row" data-symbol="${escapeHtml(ticker)}" data-name="${escapeHtml(name)}" title="클릭 시 모의 시뮬레이션 차트로 이동">
            <td class="center"><strong>${rank}</strong></td>
            <td>
              <div class="sp-stock-wrap">
                ${tickerBadge}
                <span class="sp-stock-name">${escapeHtml(name)}</span>
                <span class="sp-industry-tag">${escapeHtml(ind)}</span>
                ${isTop && prob >= 70 ? '<span class="sp-hot70-badge">🔥 70%+ 돌파</span>' : ''}
                ${getStockVerifyTag(name, st)}
              </div>
            </td>
            <td class="num"><strong class="sp-ret ${retCls}">${formatPct(avgRet, 2)}</strong></td>
            <td class="center sp-muted">${upCnt}/${baseYrs}년</td>
            <td>
              <div class="sp-prob-wrap">
                <div class="sp-prob-track">
                  <div class="sp-prob-fill ${barCls}" style="width: ${prob}%;"></div>
                </div>
                <span class="sp-prob-text">${prob.toFixed(0)}%</span>
              </div>
            </td>
          </tr>
        `;
      })
      .join('');

    tbody.querySelectorAll('.sp-clickable-row').forEach((row) => {
      row.addEventListener('click', () => {
        const sym = selectedCountry === 'US' ? (row.getAttribute('data-symbol') || row.getAttribute('data-name')) : (row.getAttribute('data-name') || row.getAttribute('data-symbol'));
        openInSimTrading(sym);
      });
    });
  }

  function getActiveTopList(md) {
    if (topViewMode === 'all70') {
      if (Array.isArray(md.qualified70Plus) && md.qualified70Plus.length > 0) {
        return { list: md.qualified70Plus, limit: null };
      }
      const base = md.top10 || md.top || [];
      return { list: base.filter((x) => Number(x.prob ?? x.win_rate ?? 0) >= 70), limit: null };
    }
    return { list: md.top10 || md.top || [], limit: 10 };
  }

  function collectCountryDelta(mapObj) {
    const entries = [];
    let total = 0;
    if (!mapObj || typeof mapObj !== 'object') return { total: 0, summaryText: '' };
    for (let m = 1; m <= 12; m++) {
      const list = Array.isArray(mapObj[String(m)]) ? mapObj[String(m)] : [];
      if (list.length > 0) {
        entries.push(`${m}월: ${list.join(', ')}`);
        total += list.length;
      }
    }
    return { total, summaryText: entries.join(' / ') };
  }

  function updateVerifyBadge() {
    const badge = document.getElementById('spVerifyDateBadge');
    if (!badge) return;
    const dt = verifyReport && verifyReport.updated_at ? verifyReport.updated_at.slice(0, 10) : null;
    const baseText = dt
      ? `Yahoo Finance · 네이버 증권 실데이터 검증 완료 (${escapeHtml(dt)})`
      : `Yahoo Finance · 네이버 증권 실데이터 검증 완료`;

    if (!verifyReport) {
      badge.innerHTML = `<i class="fa-solid fa-circle-check"></i> ${baseText}`;
      badge.removeAttribute('title');
      return;
    }

    const prefix = selectedCountry === 'US' ? 'us' : 'kr';
    const countryLabel = selectedCountry === 'US' ? '미국(US)' : '한국(KR)';
    const addedInfo = collectCountryDelta(verifyReport[`${prefix}_added_above_70`]);
    const droppedInfo = collectCountryDelta(verifyReport[`${prefix}_dropped_below_70`]);

    const tipParts = [];
    if (addedInfo.total > 0) tipParts.push(`[${countryLabel} 신규 70% 돌파 편입] ${addedInfo.summaryText}`);
    if (droppedInfo.total > 0) tipParts.push(`[${countryLabel} 70% 미달 제외] ${droppedInfo.summaryText}`);
    const tooltipText = tipParts.length > 0
      ? tipParts.join('\n')
      : `${countryLabel} 최근 월말 검증(Open→Close) 기준 70% 편입·탈락 변동 종목 없음`;

    badge.setAttribute('title', tooltipText);
    badge.innerHTML = `<i class="fa-solid fa-circle-check"></i> ${baseText} <span class="sp-verify-delta" title="${escapeHtml(tooltipText)}">· 최근 월말 검증 기준(Open→Close): 신규 70% 돌파 편입 <strong>${addedInfo.total}종목</strong> / 70% 미달 제외 <strong>${droppedInfo.total}종목</strong></span>`;
  }

  async function loadVerifyReport() {
    if (verifyReport) return;
    try {
      const resp = await fetch('/api/seasonal_picks/report');
      if (!resp.ok) return;
      const data = await resp.json();
      if (data && data.status === 'success' && data.report) {
        verifyReport = data.report;
        updateVerifyBadge();
        renderAll();
      }
    } catch (e) {}
  }

  function renderAll() {
    const md = getMonthData(selectedMonth) || {};
    const topInfo = getActiveTopList(md);
    updateVerifyBadge();
    renderMonthSelectorBar();
    renderSummaryAndBriefing();
    renderSeasonalityChart();
    renderStockTable('spTopTableBody', topInfo.list, true, topInfo.limit);
    renderStockTable('spBottomTableBody', md.bottom10 || md.bottom || [], false, 10);
  }

  function getKstCurrentMonth() {
    const now = new Date();
    const kstMs = now.getTime() + (now.getTimezoneOffset() + 540) * 60000;
    return new Date(kstMs).getMonth() + 1;
  }

  function openSeasonalPicksView(countryCode, month) {
    selectedCountry = countryCode === 'US' ? 'US' : 'KR';
    selectedMonth = Number(month) || getKstCurrentMonth();
    document.querySelectorAll('#spCountryTabs .country-seg-btn').forEach((b) => {
      const isMatch = b.getAttribute('data-country') === selectedCountry;
      b.classList.toggle('active', isMatch);
      b.setAttribute('aria-selected', isMatch ? 'true' : 'false');
    });
    const tabBtn = document.getElementById('tabBtnSeasonalPicks');
    if (tabBtn) {
      tabBtn.click();
    } else if (typeof window.initSeasonalPicksIfNeeded === 'function') {
      window.initSeasonalPicksIfNeeded();
    }
    renderAll();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function triggerHomeFundamentalAnalysis(countryCode, item) {
    const isUs = countryCode === 'US';
    const inputEl = document.getElementById(isUs ? 'usTickerInput' : 'krTickerInput');
    const btnEl = document.getElementById(isUs ? 'btnRunUsAnalysis' : 'btnRunKrAnalysis');
    const secEl = document.getElementById(isUs ? 'homeUsAnalysisSection' : 'homeKrAnalysisSection');
    const targetVal = isUs
      ? String(item.ticker || item.name || '').trim()
      : String(item.ticker || item.name || '').trim();
    if (inputEl && targetVal) {
      inputEl.value = targetVal;
      inputEl.dispatchEvent(new Event('input', { bubbles: true }));
    }
    if (btnEl) {
      btnEl.click();
    }
    if (secEl) {
      secEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function renderHomeCountryCard(countryCode, currentMonth) {
    const isUs = countryCode === 'US';
    const flagEl = document.getElementById(isUs ? 'homeUsSeasonalFlag' : 'homeKrSeasonalFlag');
    const titleEl = document.getElementById(isUs ? 'homeUsSeasonalTitle' : 'homeKrSeasonalTitle');
    const bodyEl = document.getElementById(isUs ? 'homeUsSeasonalBody' : 'homeKrSeasonalBody');
    const allBtn = document.getElementById(isUs ? 'homeUsSeasonalAllBtn' : 'homeKrSeasonalAllBtn');
    if (!bodyEl) return;

    if (flagEl && typeof window.renderFlagSvg === 'function') {
      flagEl.innerHTML = window.renderFlagSvg(countryCode);
    }
    if (titleEl) {
      titleEl.textContent = isUs
        ? `${currentMonth}월 미국 계절성 상승 확률 상위 종목`
        : `${currentMonth}월 한국 계절성 상승 확률 상위 종목`;
    }
    if (allBtn && !allBtn.dataset.spBound) {
      allBtn.dataset.spBound = '1';
      allBtn.addEventListener('click', () => {
        openSeasonalPicksView(countryCode, getKstCurrentMonth());
      });
    }

    const store = (window.SEASONAL_PICKS_DATA && window.SEASONAL_PICKS_DATA[countryCode]) || {};
    const md = store[currentMonth] || store[String(currentMonth)] || {};
    const list = Array.isArray(md.top10) ? md.top10.slice(0, 10) : [];

    if (list.length === 0) {
      bodyEl.innerHTML = `<tr><td colspan="5" class="cl-empty-cell">${currentMonth}월 ${isUs ? '미국' : '한국'} 계절성 데이터가 아직 로드되지 않았습니다.</td></tr>`;
      return;
    }

    bodyEl.innerHTML = list.map((st, idx) => {
      const rank = st.rank || idx + 1;
      const name = st.name || '-';
      const ticker = st.ticker || '';
      const sector = st.sector || st.industry || '기타';
      const avgRet = Number(st.avgReturn ?? st.avg_return ?? 0);
      const retCls = avgRet >= 0 ? 'pos' : 'neg';
      const upCnt = st.upYears ?? st.up_count ?? '-';
      const totYrs = st.totalYears ?? st.years ?? 20;
      const prob = Math.max(0, Math.min(100, Number(st.prob ?? st.win_rate ?? 0)));
      const tickerPill = (isUs && ticker) ? `<span class="home-sp-ticker-pill">${escapeHtml(ticker)}</span>` : '';
      const hotCls = prob >= 70 ? 'hot70' : '';
      const probLabel = prob >= 70 ? `🔥 ${prob.toFixed(0)}%` : `${prob.toFixed(0)}%`;

      return `
        <tr class="home-sp-row" data-idx="${idx}" title="클릭 시 아래 ${isUs ? '해외주식' : '국내주식'} 펀더멘털 &amp; 수급 분석으로 조회">
          <td class="center"><strong>${rank}</strong></td>
          <td>
            <div class="home-sp-stock-cell">
              ${tickerPill}
              <span class="home-sp-stock-name">${escapeHtml(name)}</span>
              <span class="home-sp-sector-tag">${escapeHtml(sector)}</span>
            </div>
          </td>
          <td class="num"><strong class="sp-ret ${retCls}">${formatPct(avgRet, 2)}</strong></td>
          <td class="center sp-muted">${upCnt}/${totYrs}년</td>
          <td class="center"><span class="home-sp-prob-pill ${hotCls}">${probLabel}</span></td>
        </tr>
      `;
    }).join('');

    bodyEl.querySelectorAll('.home-sp-row').forEach((row) => {
      row.addEventListener('click', () => {
        const idx = Number(row.getAttribute('data-idx'));
        const item = list[idx];
        if (item) triggerHomeFundamentalAnalysis(countryCode, item);
      });
    });
  }

  function renderHomeSeasonalPicks() {
    const currentMonth = getKstCurrentMonth();
    renderHomeCountryCard('KR', currentMonth);
    renderHomeCountryCard('US', currentMonth);
  }

  window.getKstCurrentMonth = getKstCurrentMonth;
  window.openSeasonalPicksView = openSeasonalPicksView;
  window.renderHomeSeasonalPicks = renderHomeSeasonalPicks;
  window.renderSeasonalPicks = renderAll;

  window.initSeasonalPicksIfNeeded = function () {
    const pane = document.getElementById('paneSeasonalPicks');
    if (!pane) return;

    if (!initialized) {
      initialized = true;
      const searchInp = document.getElementById('spSearchInput');
      if (searchInp) {
        searchInp.addEventListener('input', () => {
          searchQuery = searchInp.value || '';
          const md = getMonthData(selectedMonth) || {};
          const topInfo = getActiveTopList(md);
          renderStockTable('spTopTableBody', topInfo.list, true, topInfo.limit);
          renderStockTable('spBottomTableBody', md.bottom10 || md.bottom || [], false, 10);
        });
      }
      document.querySelectorAll('#spCountryTabs .country-seg-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          document.querySelectorAll('#spCountryTabs .country-seg-btn').forEach((b) => {
            b.classList.remove('active');
            b.setAttribute('aria-selected', 'false');
          });
          btn.classList.add('active');
          btn.setAttribute('aria-selected', 'true');
          selectedCountry = btn.getAttribute('data-country') || 'KR';
          renderAll();
        });
      });
      document.querySelectorAll('#spTopViewToggle .sp-toggle-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          document.querySelectorAll('#spTopViewToggle .sp-toggle-btn').forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');
          topViewMode = btn.getAttribute('data-mode') || 'top10';
          const md = getMonthData(selectedMonth) || {};
          const topInfo = getActiveTopList(md);
          renderStockTable('spTopTableBody', topInfo.list, true, topInfo.limit);
        });
      });
    }
    renderAll();
    loadVerifyReport();
  };
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      if (document.getElementById('homeSeasonalPicksDualGrid')) {
        renderHomeSeasonalPicks();
      }
      if (document.getElementById('paneSeasonalPicks')) {
        renderMonthSelectorBar();
        renderSummaryAndBriefing();
        const md = getMonthData(selectedMonth) || {};
        renderStockTable('spTopTableBody', md.top10 || [], true);
        renderStockTable('spBottomTableBody', md.bottom10 || [], false);
      }
    });
  } else {
    if (document.getElementById('homeSeasonalPicksDualGrid')) {
      renderHomeSeasonalPicks();
    }
    if (document.getElementById('paneSeasonalPicks')) {
      renderMonthSelectorBar();
      renderSummaryAndBriefing();
      const md = getMonthData(selectedMonth) || {};
      renderStockTable('spTopTableBody', md.top10 || [], true);
      renderStockTable('spBottomTableBody', md.bottom10 || [], false);
    }
  }
})();
