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
      "avgReturn": 0.12,
      "upCount": 16,
      "totalYears": 29,
      "oddAvg": 1.18,
      "evenAvg": -0.87,
      "title": "1월 효과(January Effect)",
      "summary": "연말 절세 매도(Tax-Loss Harvesting) 이후 저가 매수세와 기관 신규 자금 유입이 겹치는 시기.",
      "top10": [
        {
          "ticker": "CAH",
          "name": "Cardinal Health",
          "sector": "Health Care",
          "avgReturn": 4.56,
          "upYears": 18,
          "totalYears": 20,
          "prob": 90
        },
        {
          "ticker": "COR",
          "name": "Cencora",
          "sector": "Health Care",
          "avgReturn": 5.12,
          "upYears": 17,
          "totalYears": 20,
          "prob": 85
        },
        {
          "ticker": "HII",
          "name": "Huntington Ingalls Industries",
          "sector": "Industrials",
          "avgReturn": 4.5,
          "upYears": 12,
          "totalYears": 15,
          "prob": 80
        },
        {
          "ticker": "MCK",
          "name": "McKesson",
          "sector": "Health Care",
          "avgReturn": 3.44,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "PHM",
          "name": "PulteGroup",
          "sector": "Consumer Discretionary",
          "avgReturn": 6.83,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "DPZ",
          "name": "Domino's",
          "sector": "Consumer Discretionary",
          "avgReturn": 5.75,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "VLO",
          "name": "발레로에너지 (VLO)",
          "sector": "정유",
          "avgReturn": 5.55,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "SYK",
          "name": "스트라이커 (SYK)",
          "sector": "의료기기",
          "avgReturn": 3.85,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "RJF",
          "name": "Raymond James Financial",
          "sector": "Financials",
          "avgReturn": 2.72,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "CMG",
          "name": "치폴레 (CMG)",
          "sector": "외식",
          "avgReturn": 2.52,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        }
      ],
      "bottom10": [
        {
          "ticker": "GIS",
          "name": "General Mills",
          "sector": "Consumer Staples",
          "avgReturn": -0.73,
          "upYears": 5,
          "totalYears": 20,
          "prob": 25
        },
        {
          "ticker": "MKC",
          "name": "McCormick & Company",
          "sector": "Consumer Staples",
          "avgReturn": -2.59,
          "upYears": 6,
          "totalYears": 20,
          "prob": 30
        },
        {
          "ticker": "CSGP",
          "name": "CoStar Group",
          "sector": "Real Estate",
          "avgReturn": -2.42,
          "upYears": 6,
          "totalYears": 20,
          "prob": 30
        },
        {
          "ticker": "GRMN",
          "name": "Garmin",
          "sector": "Consumer Discretionary",
          "avgReturn": -2.3,
          "upYears": 6,
          "totalYears": 20,
          "prob": 30
        },
        {
          "ticker": "COP",
          "name": "코노코필립스 (COP)",
          "sector": "에너지",
          "avgReturn": -1.61,
          "upYears": 6,
          "totalYears": 20,
          "prob": 30
        },
        {
          "ticker": "CB",
          "name": "처브 (CB)",
          "sector": "손해보험",
          "avgReturn": -1.6,
          "upYears": 6,
          "totalYears": 20,
          "prob": 30
        },
        {
          "ticker": "ERIE",
          "name": "Erie Indemnity",
          "sector": "Financials",
          "avgReturn": -0.85,
          "upYears": 6,
          "totalYears": 20,
          "prob": 30
        },
        {
          "ticker": "SYY",
          "name": "Sysco",
          "sector": "Consumer Staples",
          "avgReturn": -0.3,
          "upYears": 6,
          "totalYears": 20,
          "prob": 30
        },
        {
          "ticker": "ABBV",
          "name": "애브비 (ABBV)",
          "sector": "제약·바이오",
          "avgReturn": -2.52,
          "upYears": 4,
          "totalYears": 13,
          "prob": 31
        },
        {
          "ticker": "AIG",
          "name": "American International Group",
          "sector": "Financials",
          "avgReturn": -4.65,
          "upYears": 7,
          "totalYears": 20,
          "prob": 35
        }
      ],
      "qualified70Plus": [
        {
          "ticker": "CAH",
          "name": "Cardinal Health",
          "sector": "Health Care",
          "avgReturn": 4.56,
          "upYears": 18,
          "totalYears": 20,
          "prob": 90
        },
        {
          "ticker": "COR",
          "name": "Cencora",
          "sector": "Health Care",
          "avgReturn": 5.12,
          "upYears": 17,
          "totalYears": 20,
          "prob": 85
        },
        {
          "ticker": "HII",
          "name": "Huntington Ingalls Industries",
          "sector": "Industrials",
          "avgReturn": 4.5,
          "upYears": 12,
          "totalYears": 15,
          "prob": 80
        },
        {
          "ticker": "MCK",
          "name": "McKesson",
          "sector": "Health Care",
          "avgReturn": 3.44,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "PHM",
          "name": "PulteGroup",
          "sector": "Consumer Discretionary",
          "avgReturn": 6.83,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "DPZ",
          "name": "Domino's",
          "sector": "Consumer Discretionary",
          "avgReturn": 5.75,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "VLO",
          "name": "발레로에너지 (VLO)",
          "sector": "정유",
          "avgReturn": 5.55,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "SYK",
          "name": "스트라이커 (SYK)",
          "sector": "의료기기",
          "avgReturn": 3.85,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "RJF",
          "name": "Raymond James Financial",
          "sector": "Financials",
          "avgReturn": 2.72,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "CMG",
          "name": "치폴레 (CMG)",
          "sector": "외식",
          "avgReturn": 2.52,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "GOOG",
          "name": "Alphabet Inc. (Class C)",
          "sector": "Communication Services",
          "avgReturn": 2.02,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "GOOGL",
          "name": "알파벳 A (GOOGL)",
          "sector": "인터넷·AI",
          "avgReturn": 1.87,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "ANET",
          "name": "Arista Networks",
          "sector": "Information Technology",
          "avgReturn": 1.85,
          "upYears": 9,
          "totalYears": 12,
          "prob": 75
        },
        {
          "ticker": "FIS",
          "name": "Fidelity National Information Services",
          "sector": "Financials",
          "avgReturn": 1.75,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "HCA",
          "name": "HCA Healthcare",
          "sector": "Health Care",
          "avgReturn": 6.47,
          "upYears": 11,
          "totalYears": 15,
          "prob": 73
        },
        {
          "ticker": "P",
          "name": "Everpure",
          "sector": "Information Technology",
          "avgReturn": 3.78,
          "upYears": 8,
          "totalYears": 11,
          "prob": 73
        },
        {
          "ticker": "MPC",
          "name": "마라톤페트롤리엄 (MPC)",
          "sector": "정유",
          "avgReturn": 3.49,
          "upYears": 11,
          "totalYears": 15,
          "prob": 73
        },
        {
          "ticker": "META",
          "name": "메타 (META)",
          "sector": "소셜·AI",
          "avgReturn": 8.71,
          "upYears": 10,
          "totalYears": 14,
          "prob": 71
        },
        {
          "ticker": "FANG",
          "name": "Diamondback Energy",
          "sector": "Energy",
          "avgReturn": 6.13,
          "upYears": 10,
          "totalYears": 14,
          "prob": 71
        },
        {
          "ticker": "FTNT",
          "name": "포티넷 (FTNT)",
          "sector": "보안",
          "avgReturn": 3.7,
          "upYears": 12,
          "totalYears": 17,
          "prob": 71
        },
        {
          "ticker": "NFLX",
          "name": "넷플릭스 (NFLX)",
          "sector": "미디어·스트리밍",
          "avgReturn": 14.89,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "ILMN",
          "name": "Illumina, Inc.",
          "sector": "Health Care",
          "avgReturn": 8.02,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "DXCM",
          "name": "Dexcom",
          "sector": "Health Care",
          "avgReturn": 5.49,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "NVR",
          "name": "NVR, Inc.",
          "sector": "Consumer Discretionary",
          "avgReturn": 5.37,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "INCY",
          "name": "Incyte",
          "sector": "Health Care",
          "avgReturn": 4.97,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "HWM",
          "name": "Howmet Aerospace",
          "sector": "Industrials",
          "avgReturn": 4.89,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "ticker": "TKO",
          "name": "TKO Group Holdings",
          "sector": "Communication Services",
          "avgReturn": 4.29,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "LEN",
          "name": "Lennar",
          "sector": "Consumer Discretionary",
          "avgReturn": 4.28,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "TDG",
          "name": "TransDigm Group",
          "sector": "Industrials",
          "avgReturn": 4.26,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "DHI",
          "name": "D. R. Horton",
          "sector": "Consumer Discretionary",
          "avgReturn": 4.0,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "VRTX",
          "name": "버텍스파마 (VRTX)",
          "sector": "바이오",
          "avgReturn": 3.45,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "WYNN",
          "name": "Wynn Resorts",
          "sector": "Consumer Discretionary",
          "avgReturn": 2.88,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "MCO",
          "name": "무디스 (MCO)",
          "sector": "신용평가",
          "avgReturn": 2.63,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "HSIC",
          "name": "Henry Schein",
          "sector": "Health Care",
          "avgReturn": 2.55,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "MRVL",
          "name": "마벨테크놀로지 (MRVL)",
          "sector": "반도체",
          "avgReturn": 2.46,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "O",
          "name": "리얼티인컴 (O)",
          "sector": "리츠·배당",
          "avgReturn": 2.19,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "TSCO",
          "name": "Tractor Supply",
          "sector": "Consumer Discretionary",
          "avgReturn": 1.84,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "EQIX",
          "name": "에퀴닉스 (EQIX)",
          "sector": "데이터센터 리츠",
          "avgReturn": 1.72,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "FISV",
          "name": "Fiserv",
          "sector": "Financials",
          "avgReturn": 0.6,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "GPN",
          "name": "Global Payments",
          "sector": "Financials",
          "avgReturn": 0.18,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        }
      ]
    },
    "2": {
      "rank": 10,
      "avgReturn": -0.32,
      "upCount": 14,
      "totalYears": 29,
      "oddAvg": -0.7,
      "evenAvg": 0.03,
      "title": "실적 시즌 후반 & 변동성 장세",
      "summary": "4분기 실적 발표가 마무리되며 금리·물가 지표에 따라 업종별 순환매가 나타나는 달.",
      "top10": [
        {
          "ticker": "ABBV",
          "name": "애브비 (ABBV)",
          "sector": "제약·바이오",
          "avgReturn": 3.79,
          "upYears": 12,
          "totalYears": 14,
          "prob": 86
        },
        {
          "ticker": "FISV",
          "name": "Fiserv",
          "sector": "Financials",
          "avgReturn": 3.0,
          "upYears": 17,
          "totalYears": 20,
          "prob": 85
        },
        {
          "ticker": "FTNT",
          "name": "포티넷 (FTNT)",
          "sector": "보안",
          "avgReturn": 7.21,
          "upYears": 14,
          "totalYears": 17,
          "prob": 82
        },
        {
          "ticker": "DELL",
          "name": "Dell Technologies",
          "sector": "Information Technology",
          "avgReturn": 4.82,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "ticker": "EG",
          "name": "Everest Group",
          "sector": "Financials",
          "avgReturn": 3.1,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "CHD",
          "name": "Church & Dwight",
          "sector": "Consumer Staples",
          "avgReturn": 3.05,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "TJX",
          "name": "TJX (TJX)",
          "sector": "유통",
          "avgReturn": 2.97,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "NOC",
          "name": "노스롭그루먼 (NOC)",
          "sector": "방위산업",
          "avgReturn": 1.7,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "ECHO",
          "name": "EchoStar",
          "sector": "Communication Services",
          "avgReturn": 7.51,
          "upYears": 15,
          "totalYears": 19,
          "prob": 79
        },
        {
          "ticker": "AVGO",
          "name": "브로드컴 (AVGO)",
          "sector": "반도체",
          "avgReturn": 3.9,
          "upYears": 13,
          "totalYears": 17,
          "prob": 76
        }
      ],
      "bottom10": [
        {
          "ticker": "DOC",
          "name": "Healthpeak Properties",
          "sector": "Real Estate",
          "avgReturn": -5.57,
          "upYears": 6,
          "totalYears": 20,
          "prob": 30
        },
        {
          "ticker": "NVR",
          "name": "NVR, Inc.",
          "sector": "Consumer Discretionary",
          "avgReturn": -2.73,
          "upYears": 6,
          "totalYears": 20,
          "prob": 30
        },
        {
          "ticker": "MS",
          "name": "모건스탠리 (MS)",
          "sector": "투자은행",
          "avgReturn": -2.07,
          "upYears": 6,
          "totalYears": 20,
          "prob": 30
        },
        {
          "ticker": "MRK",
          "name": "머크 (MRK)",
          "sector": "제약",
          "avgReturn": -1.66,
          "upYears": 6,
          "totalYears": 20,
          "prob": 30
        },
        {
          "ticker": "EQIX",
          "name": "에퀴닉스 (EQIX)",
          "sector": "데이터센터 리츠",
          "avgReturn": -0.92,
          "upYears": 6,
          "totalYears": 20,
          "prob": 30
        },
        {
          "ticker": "BX",
          "name": "블랙스톤 (BX)",
          "sector": "대체투자",
          "avgReturn": -2.06,
          "upYears": 6,
          "totalYears": 19,
          "prob": 32
        },
        {
          "ticker": "C",
          "name": "씨티그룹 (C)",
          "sector": "금융",
          "avgReturn": -4.45,
          "upYears": 7,
          "totalYears": 20,
          "prob": 35
        },
        {
          "ticker": "INCY",
          "name": "Incyte",
          "sector": "Health Care",
          "avgReturn": -2.6,
          "upYears": 7,
          "totalYears": 20,
          "prob": 35
        },
        {
          "ticker": "PFE",
          "name": "화이자 (PFE)",
          "sector": "제약",
          "avgReturn": -2.2,
          "upYears": 7,
          "totalYears": 20,
          "prob": 35
        },
        {
          "ticker": "DUK",
          "name": "듀크에너지 (DUK)",
          "sector": "전력·유틸리티",
          "avgReturn": -2.17,
          "upYears": 7,
          "totalYears": 20,
          "prob": 35
        }
      ],
      "qualified70Plus": [
        {
          "ticker": "ABBV",
          "name": "애브비 (ABBV)",
          "sector": "제약·바이오",
          "avgReturn": 3.79,
          "upYears": 12,
          "totalYears": 14,
          "prob": 86
        },
        {
          "ticker": "FISV",
          "name": "Fiserv",
          "sector": "Financials",
          "avgReturn": 3.0,
          "upYears": 17,
          "totalYears": 20,
          "prob": 85
        },
        {
          "ticker": "FTNT",
          "name": "포티넷 (FTNT)",
          "sector": "보안",
          "avgReturn": 7.21,
          "upYears": 14,
          "totalYears": 17,
          "prob": 82
        },
        {
          "ticker": "DELL",
          "name": "Dell Technologies",
          "sector": "Information Technology",
          "avgReturn": 4.82,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "ticker": "EG",
          "name": "Everest Group",
          "sector": "Financials",
          "avgReturn": 3.1,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "CHD",
          "name": "Church & Dwight",
          "sector": "Consumer Staples",
          "avgReturn": 3.05,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "TJX",
          "name": "TJX (TJX)",
          "sector": "유통",
          "avgReturn": 2.97,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "NOC",
          "name": "노스롭그루먼 (NOC)",
          "sector": "방위산업",
          "avgReturn": 1.7,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "ECHO",
          "name": "EchoStar",
          "sector": "Communication Services",
          "avgReturn": 7.51,
          "upYears": 15,
          "totalYears": 19,
          "prob": 79
        },
        {
          "ticker": "AVGO",
          "name": "브로드컴 (AVGO)",
          "sector": "반도체",
          "avgReturn": 3.9,
          "upYears": 13,
          "totalYears": 17,
          "prob": 76
        },
        {
          "ticker": "FERG",
          "name": "Ferguson Enterprises",
          "sector": "Industrials",
          "avgReturn": 3.63,
          "upYears": 13,
          "totalYears": 17,
          "prob": 76
        },
        {
          "ticker": "TPL",
          "name": "Texas Pacific Land Corporation",
          "sector": "Energy",
          "avgReturn": 9.57,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "CDNS",
          "name": "케이던스 (CDNS)",
          "sector": "반도체 EDA",
          "avgReturn": 5.59,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "NXPI",
          "name": "NXP반도체 (NXPI)",
          "sector": "차량용 반도체",
          "avgReturn": 5.29,
          "upYears": 12,
          "totalYears": 16,
          "prob": 75
        },
        {
          "ticker": "NVDA",
          "name": "엔비디아 (NVDA)",
          "sector": "반도체",
          "avgReturn": 5.04,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "NFLX",
          "name": "넷플릭스 (NFLX)",
          "sector": "미디어·스트리밍",
          "avgReturn": 3.9,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "URI",
          "name": "유나이티드렌탈스 (URI)",
          "sector": "장비렌탈",
          "avgReturn": 3.84,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "DRI",
          "name": "Darden Restaurants",
          "sector": "Consumer Discretionary",
          "avgReturn": 3.34,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "TDG",
          "name": "TransDigm Group",
          "sector": "Industrials",
          "avgReturn": 2.55,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "ACGL",
          "name": "Arch Capital Group",
          "sector": "Financials",
          "avgReturn": 2.47,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "AZO",
          "name": "오토존 (AZO)",
          "sector": "자동차부품",
          "avgReturn": 2.45,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "FAST",
          "name": "Fastenal",
          "sector": "Industrials",
          "avgReturn": 2.01,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "TDY",
          "name": "Teledyne Technologies",
          "sector": "Information Technology",
          "avgReturn": 1.4,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "XYZ",
          "name": "Block, Inc.",
          "sector": "Financials",
          "avgReturn": 5.92,
          "upYears": 8,
          "totalYears": 11,
          "prob": 73
        },
        {
          "ticker": "APTV",
          "name": "Aptiv",
          "sector": "Consumer Discretionary",
          "avgReturn": 5.04,
          "upYears": 11,
          "totalYears": 15,
          "prob": 73
        },
        {
          "ticker": "HII",
          "name": "Huntington Ingalls Industries",
          "sector": "Industrials",
          "avgReturn": 4.07,
          "upYears": 11,
          "totalYears": 15,
          "prob": 73
        },
        {
          "ticker": "GDDY",
          "name": "GoDaddy",
          "sector": "Information Technology",
          "avgReturn": 0.96,
          "upYears": 8,
          "totalYears": 11,
          "prob": 73
        },
        {
          "ticker": "PANW",
          "name": "팔로알토네트웍스 (PANW)",
          "sector": "사이버보안",
          "avgReturn": 4.23,
          "upYears": 10,
          "totalYears": 14,
          "prob": 71
        },
        {
          "ticker": "HWM",
          "name": "Howmet Aerospace",
          "sector": "Industrials",
          "avgReturn": 8.76,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "ticker": "BKNG",
          "name": "부킹홀딩스 (BKNG)",
          "sector": "여행·플랫폼",
          "avgReturn": 7.43,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "SWKS",
          "name": "Skyworks Solutions",
          "sector": "Information Technology",
          "avgReturn": 5.76,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "TPR",
          "name": "Tapestry, Inc.",
          "sector": "Consumer Discretionary",
          "avgReturn": 5.5,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "MPWR",
          "name": "Monolithic Power Systems",
          "sector": "Information Technology",
          "avgReturn": 5.06,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "ZBRA",
          "name": "Zebra Technologies",
          "sector": "Information Technology",
          "avgReturn": 4.71,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "AON",
          "name": "에이온 (AON)",
          "sector": "보험중개·리스크",
          "avgReturn": 4.05,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "PGR",
          "name": "프로그레시브 (PGR)",
          "sector": "손해보험",
          "avgReturn": 3.75,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "DPZ",
          "name": "Domino's",
          "sector": "Consumer Discretionary",
          "avgReturn": 3.75,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "HAS",
          "name": "Hasbro",
          "sector": "Consumer Discretionary",
          "avgReturn": 3.63,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "HSY",
          "name": "Hershey Company (The)",
          "sector": "Consumer Staples",
          "avgReturn": 3.46,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "LII",
          "name": "Lennox International",
          "sector": "Industrials",
          "avgReturn": 3.37,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "STLD",
          "name": "스틸다이내믹스 (STLD)",
          "sector": "철강",
          "avgReturn": 3.35,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "CME",
          "name": "CME그룹 (CME)",
          "sector": "거래소",
          "avgReturn": 3.21,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "MU",
          "name": "마이크론 (MU)",
          "sector": "메모리 반도체",
          "avgReturn": 3.04,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "ETN",
          "name": "이튼 (ETN)",
          "sector": "전력기기",
          "avgReturn": 2.89,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "CINF",
          "name": "Cincinnati Financial",
          "sector": "Financials",
          "avgReturn": 2.43,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "ROP",
          "name": "Roper Technologies",
          "sector": "Information Technology",
          "avgReturn": 2.3,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "JBL",
          "name": "Jabil",
          "sector": "Information Technology",
          "avgReturn": 2.24,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "WAB",
          "name": "Wabtec",
          "sector": "Industrials",
          "avgReturn": 2.22,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "DIS",
          "name": "월트디즈니 (DIS)",
          "sector": "엔터테인먼트",
          "avgReturn": 2.15,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "ALB",
          "name": "Albemarle Corporation",
          "sector": "Materials",
          "avgReturn": 2.06,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "WSM",
          "name": "Williams-Sonoma, Inc.",
          "sector": "Consumer Discretionary",
          "avgReturn": 1.96,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "BF-B",
          "name": "Brown–Forman",
          "sector": "Consumer Staples",
          "avgReturn": 1.66,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "WRB",
          "name": "W. R. Berkley Corporation",
          "sector": "Financials",
          "avgReturn": 1.39,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "UNP",
          "name": "유니온퍼시픽 (UNP)",
          "sector": "철도·물류",
          "avgReturn": 1.36,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "MO",
          "name": "알트리아 (MO)",
          "sector": "필수소비재",
          "avgReturn": 1.2,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "ALL",
          "name": "Allstate",
          "sector": "Financials",
          "avgReturn": 1.08,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "SNPS",
          "name": "시놉시스 (SNPS)",
          "sector": "반도체 EDA",
          "avgReturn": 0.98,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "GE",
          "name": "GE 에어로스페이스 (GE)",
          "sector": "항공우주·방산",
          "avgReturn": 0.63,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "AJG",
          "name": "Arthur J. Gallagher & Co.",
          "sector": "Financials",
          "avgReturn": 0.23,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "FLEX",
          "name": "Flex Ltd.",
          "sector": "Information Technology",
          "avgReturn": 0.03,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        }
      ]
    },
    "3": {
      "rank": 5,
      "avgReturn": 1.03,
      "upCount": 18,
      "totalYears": 29,
      "oddAvg": 0.72,
      "evenAvg": 1.33,
      "title": "분기 네 마녀의 날 & 1분기 마감",
      "summary": "선물·옵션 동시 만기일과 분기 리밸런싱(윈도 드레싱) 수급이 집중되는 시기.",
      "top10": [
        {
          "ticker": "SRE",
          "name": "셈프라 (SRE)",
          "sector": "에너지·유틸리티",
          "avgReturn": 2.69,
          "upYears": 18,
          "totalYears": 20,
          "prob": 90
        },
        {
          "ticker": "NI",
          "name": "NiSource",
          "sector": "Utilities",
          "avgReturn": 3.78,
          "upYears": 17,
          "totalYears": 20,
          "prob": 85
        },
        {
          "ticker": "WEC",
          "name": "WEC에너지 (WEC)",
          "sector": "전력·유틸리티",
          "avgReturn": 3.54,
          "upYears": 17,
          "totalYears": 20,
          "prob": 85
        },
        {
          "ticker": "CNP",
          "name": "CenterPoint Energy",
          "sector": "Utilities",
          "avgReturn": 2.84,
          "upYears": 17,
          "totalYears": 20,
          "prob": 85
        },
        {
          "ticker": "ROP",
          "name": "Roper Technologies",
          "sector": "Information Technology",
          "avgReturn": 2.69,
          "upYears": 17,
          "totalYears": 20,
          "prob": 85
        },
        {
          "ticker": "ROL",
          "name": "Rollins, Inc.",
          "sector": "Industrials",
          "avgReturn": 2.46,
          "upYears": 17,
          "totalYears": 20,
          "prob": 85
        },
        {
          "ticker": "IT",
          "name": "Gartner",
          "sector": "Information Technology",
          "avgReturn": 2.26,
          "upYears": 17,
          "totalYears": 20,
          "prob": 85
        },
        {
          "ticker": "AWK",
          "name": "아메리칸워터웍스 (AWK)",
          "sector": "수자원·유틸리티",
          "avgReturn": 2.85,
          "upYears": 15,
          "totalYears": 18,
          "prob": 83
        },
        {
          "ticker": "WST",
          "name": "West Pharmaceutical Services",
          "sector": "Health Care",
          "avgReturn": 4.65,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "NEE",
          "name": "넥스트에라에너지 (NEE)",
          "sector": "유틸리티·신재생",
          "avgReturn": 4.27,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        }
      ],
      "bottom10": [
        {
          "ticker": "P",
          "name": "Everpure",
          "sector": "Information Technology",
          "avgReturn": -4.06,
          "upYears": 2,
          "totalYears": 11,
          "prob": 18
        },
        {
          "ticker": "WDAY",
          "name": "워크데이 (WDAY)",
          "sector": "엔터프라이즈 SW",
          "avgReturn": -2.07,
          "upYears": 3,
          "totalYears": 14,
          "prob": 21
        },
        {
          "ticker": "CFG",
          "name": "Citizens Financial Group",
          "sector": "Financials",
          "avgReturn": -7.83,
          "upYears": 3,
          "totalYears": 12,
          "prob": 25
        },
        {
          "ticker": "VTRS",
          "name": "Viatris",
          "sector": "Health Care",
          "avgReturn": -3.11,
          "upYears": 5,
          "totalYears": 20,
          "prob": 25
        },
        {
          "ticker": "NCLH",
          "name": "Norwegian Cruise Line Holdings",
          "sector": "Consumer Discretionary",
          "avgReturn": -7.17,
          "upYears": 4,
          "totalYears": 14,
          "prob": 29
        },
        {
          "ticker": "CF",
          "name": "CF Industries",
          "sector": "Materials",
          "avgReturn": -3.31,
          "upYears": 6,
          "totalYears": 20,
          "prob": 30
        },
        {
          "ticker": "GM",
          "name": "제너럴모터스 (GM)",
          "sector": "자동차",
          "avgReturn": -3.47,
          "upYears": 5,
          "totalYears": 16,
          "prob": 31
        },
        {
          "ticker": "SYF",
          "name": "Synchrony Financial",
          "sector": "Financials",
          "avgReturn": -8.64,
          "upYears": 4,
          "totalYears": 12,
          "prob": 33
        },
        {
          "ticker": "SW",
          "name": "Smurfit Westrock",
          "sector": "Materials",
          "avgReturn": -2.41,
          "upYears": 6,
          "totalYears": 18,
          "prob": 33
        },
        {
          "ticker": "ARES",
          "name": "Ares Management",
          "sector": "Financials",
          "avgReturn": -2.36,
          "upYears": 4,
          "totalYears": 12,
          "prob": 33
        }
      ],
      "qualified70Plus": [
        {
          "ticker": "SRE",
          "name": "셈프라 (SRE)",
          "sector": "에너지·유틸리티",
          "avgReturn": 2.69,
          "upYears": 18,
          "totalYears": 20,
          "prob": 90
        },
        {
          "ticker": "NI",
          "name": "NiSource",
          "sector": "Utilities",
          "avgReturn": 3.78,
          "upYears": 17,
          "totalYears": 20,
          "prob": 85
        },
        {
          "ticker": "WEC",
          "name": "WEC에너지 (WEC)",
          "sector": "전력·유틸리티",
          "avgReturn": 3.54,
          "upYears": 17,
          "totalYears": 20,
          "prob": 85
        },
        {
          "ticker": "CNP",
          "name": "CenterPoint Energy",
          "sector": "Utilities",
          "avgReturn": 2.84,
          "upYears": 17,
          "totalYears": 20,
          "prob": 85
        },
        {
          "ticker": "ROP",
          "name": "Roper Technologies",
          "sector": "Information Technology",
          "avgReturn": 2.69,
          "upYears": 17,
          "totalYears": 20,
          "prob": 85
        },
        {
          "ticker": "ROL",
          "name": "Rollins, Inc.",
          "sector": "Industrials",
          "avgReturn": 2.46,
          "upYears": 17,
          "totalYears": 20,
          "prob": 85
        },
        {
          "ticker": "IT",
          "name": "Gartner",
          "sector": "Information Technology",
          "avgReturn": 2.26,
          "upYears": 17,
          "totalYears": 20,
          "prob": 85
        },
        {
          "ticker": "AWK",
          "name": "아메리칸워터웍스 (AWK)",
          "sector": "수자원·유틸리티",
          "avgReturn": 2.85,
          "upYears": 15,
          "totalYears": 18,
          "prob": 83
        },
        {
          "ticker": "WST",
          "name": "West Pharmaceutical Services",
          "sector": "Health Care",
          "avgReturn": 4.65,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "NEE",
          "name": "넥스트에라에너지 (NEE)",
          "sector": "유틸리티·신재생",
          "avgReturn": 4.27,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "EQIX",
          "name": "에퀴닉스 (EQIX)",
          "sector": "데이터센터 리츠",
          "avgReturn": 4.24,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "FAST",
          "name": "Fastenal",
          "sector": "Industrials",
          "avgReturn": 3.96,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "ED",
          "name": "콘솔리데이티드에디슨 (ED)",
          "sector": "전력·유틸리티",
          "avgReturn": 3.85,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "ATO",
          "name": "Atmos Energy",
          "sector": "Utilities",
          "avgReturn": 3.73,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "CMS",
          "name": "CMS Energy",
          "sector": "Utilities",
          "avgReturn": 3.32,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "EVRG",
          "name": "Evergy",
          "sector": "Utilities",
          "avgReturn": 3.18,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "SO",
          "name": "서던컴퍼니 (SO)",
          "sector": "전력·유틸리티",
          "avgReturn": 3.13,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "T",
          "name": "AT&T (T)",
          "sector": "통신",
          "avgReturn": 2.94,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "PNW",
          "name": "Pinnacle West Capital",
          "sector": "Utilities",
          "avgReturn": 2.91,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "DUK",
          "name": "듀크에너지 (DUK)",
          "sector": "전력·유틸리티",
          "avgReturn": 2.72,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "ETR",
          "name": "Entergy",
          "sector": "Utilities",
          "avgReturn": 2.69,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "VRSN",
          "name": "Verisign",
          "sector": "Information Technology",
          "avgReturn": 2.54,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "STE",
          "name": "Steris",
          "sector": "Health Care",
          "avgReturn": 2.46,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "UPS",
          "name": "UPS (UPS)",
          "sector": "물류",
          "avgReturn": 2.38,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "EOG",
          "name": "EOG리소스 (EOG)",
          "sector": "원유·가스",
          "avgReturn": 2.29,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "VZ",
          "name": "버라이즌 (VZ)",
          "sector": "통신",
          "avgReturn": 2.28,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "CHD",
          "name": "Church & Dwight",
          "sector": "Consumer Staples",
          "avgReturn": 2.23,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "DTE",
          "name": "DTE Energy",
          "sector": "Utilities",
          "avgReturn": 2.22,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "KO",
          "name": "코카콜라 (KO)",
          "sector": "식음료",
          "avgReturn": 1.62,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "MSCI",
          "name": "MSCI",
          "sector": "Financials",
          "avgReturn": 3.78,
          "upYears": 15,
          "totalYears": 19,
          "prob": 79
        },
        {
          "ticker": "AMZN",
          "name": "아마존 (AMZN)",
          "sector": "이커머스·클라우드",
          "avgReturn": 3.82,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "LNT",
          "name": "Alliant Energy",
          "sector": "Utilities",
          "avgReturn": 3.79,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "ASML",
          "name": "ASML (ASML)",
          "sector": "반도체장비",
          "avgReturn": 3.68,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "VLO",
          "name": "발레로에너지 (VLO)",
          "sector": "정유",
          "avgReturn": 2.93,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "EIX",
          "name": "Edison International",
          "sector": "Utilities",
          "avgReturn": 2.83,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "SBAC",
          "name": "SBA Communications",
          "sector": "Real Estate",
          "avgReturn": 2.79,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "CVX",
          "name": "셰브론 (CVX)",
          "sector": "에너지",
          "avgReturn": 2.74,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "MKC",
          "name": "McCormick & Company",
          "sector": "Consumer Staples",
          "avgReturn": 2.69,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "SJM",
          "name": "J.M. Smucker Company (The)",
          "sector": "Consumer Staples",
          "avgReturn": 2.61,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "JKHY",
          "name": "Jack Henry & Associates",
          "sector": "Financials",
          "avgReturn": 2.48,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "PEP",
          "name": "펩시코 (PEP)",
          "sector": "식음료",
          "avgReturn": 2.46,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "LLY",
          "name": "일라이릴리 (LLY)",
          "sector": "제약·바이오",
          "avgReturn": 2.45,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "ORLY",
          "name": "오라일리오토 (ORLY)",
          "sector": "자동차부품",
          "avgReturn": 2.31,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "WRB",
          "name": "W. R. Berkley Corporation",
          "sector": "Financials",
          "avgReturn": 2.25,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "AEP",
          "name": "아메리칸일렉트릭파워 (AEP)",
          "sector": "전력·유틸리티",
          "avgReturn": 2.12,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "STZ",
          "name": "Constellation Brands",
          "sector": "Consumer Staples",
          "avgReturn": 2.06,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "HRL",
          "name": "Hormel Foods",
          "sector": "Consumer Staples",
          "avgReturn": 1.99,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "BG",
          "name": "Bunge Global",
          "sector": "Consumer Staples",
          "avgReturn": 1.86,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "UDR",
          "name": "UDR, Inc.",
          "sector": "Real Estate",
          "avgReturn": 1.81,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "HSY",
          "name": "Hershey Company (The)",
          "sector": "Consumer Staples",
          "avgReturn": 1.75,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "CL",
          "name": "콜게이트 (CL)",
          "sector": "생활용품",
          "avgReturn": 1.48,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "OKE",
          "name": "원오크 (OKE)",
          "sector": "에너지인프라",
          "avgReturn": 1.09,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "TRMB",
          "name": "Trimble Inc.",
          "sector": "Information Technology",
          "avgReturn": 1.04,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "ECL",
          "name": "이콜랩 (ECL)",
          "sector": "화학·수처리",
          "avgReturn": 0.92,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "EL",
          "name": "에스티로더 (EL)",
          "sector": "화장품",
          "avgReturn": -0.19,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "MCHP",
          "name": "Microchip Technology",
          "sector": "Information Technology",
          "avgReturn": -0.4,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "KDP",
          "name": "Keurig Dr Pepper",
          "sector": "Consumer Staples",
          "avgReturn": 3.51,
          "upYears": 13,
          "totalYears": 18,
          "prob": 72
        },
        {
          "ticker": "FSLR",
          "name": "First Solar",
          "sector": "Information Technology",
          "avgReturn": 4.49,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "KR",
          "name": "Kroger",
          "sector": "Consumer Staples",
          "avgReturn": 4.34,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "EXC",
          "name": "엑셀론 (EXC)",
          "sector": "전력·유틸리티",
          "avgReturn": 3.88,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "TSN",
          "name": "Tyson Foods",
          "sector": "Consumer Staples",
          "avgReturn": 3.86,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "PLD",
          "name": "프로로지스 (PLD)",
          "sector": "물류리츠",
          "avgReturn": 3.78,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "INTC",
          "name": "인텔 (INTC)",
          "sector": "반도체",
          "avgReturn": 3.76,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "CMG",
          "name": "치폴레 (CMG)",
          "sector": "외식",
          "avgReturn": 3.74,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "HIG",
          "name": "Hartford (The)",
          "sector": "Financials",
          "avgReturn": 3.67,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "CSGP",
          "name": "CoStar Group",
          "sector": "Real Estate",
          "avgReturn": 3.49,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "ORCL",
          "name": "오라클 (ORCL)",
          "sector": "클라우드·DB",
          "avgReturn": 3.36,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "DLTR",
          "name": "Dollar Tree",
          "sector": "Consumer Staples",
          "avgReturn": 3.22,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "PGR",
          "name": "프로그레시브 (PGR)",
          "sector": "손해보험",
          "avgReturn": 3.07,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "TSCO",
          "name": "Tractor Supply",
          "sector": "Consumer Discretionary",
          "avgReturn": 3.02,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "EW",
          "name": "Edwards Lifesciences",
          "sector": "Health Care",
          "avgReturn": 2.8,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "XEL",
          "name": "엑셀에너지 (XEL)",
          "sector": "전력·유틸리티",
          "avgReturn": 2.61,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "ALL",
          "name": "Allstate",
          "sector": "Financials",
          "avgReturn": 2.52,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "AEE",
          "name": "Ameren",
          "sector": "Utilities",
          "avgReturn": 2.35,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "IBM",
          "name": "IBM (IBM)",
          "sector": "IT·클라우드",
          "avgReturn": 2.31,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "YUM",
          "name": "Yum! Brands",
          "sector": "Consumer Discretionary",
          "avgReturn": 2.31,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "TDY",
          "name": "Teledyne Technologies",
          "sector": "Information Technology",
          "avgReturn": 2.3,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "ES",
          "name": "에버소스 (ES)",
          "sector": "전력·유틸리티",
          "avgReturn": 2.28,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "FE",
          "name": "FirstEnergy",
          "sector": "Utilities",
          "avgReturn": 2.28,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "NFLX",
          "name": "넷플릭스 (NFLX)",
          "sector": "미디어·스트리밍",
          "avgReturn": 2.13,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "D",
          "name": "도미니언에너지 (D)",
          "sector": "전력·유틸리티",
          "avgReturn": 2.09,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "SBUX",
          "name": "스타벅스 (SBUX)",
          "sector": "외식·소비재",
          "avgReturn": 1.93,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "TKO",
          "name": "TKO Group Holdings",
          "sector": "Communication Services",
          "avgReturn": 1.83,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "DRI",
          "name": "Darden Restaurants",
          "sector": "Consumer Discretionary",
          "avgReturn": 1.79,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "WAB",
          "name": "Wabtec",
          "sector": "Industrials",
          "avgReturn": 1.79,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "EXR",
          "name": "Extra Space Storage",
          "sector": "Real Estate",
          "avgReturn": 1.77,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "PSA",
          "name": "퍼블릭스토리지 (PSA)",
          "sector": "리츠",
          "avgReturn": 1.76,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "ESS",
          "name": "Essex Property Trust",
          "sector": "Real Estate",
          "avgReturn": 1.75,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "ZBRA",
          "name": "Zebra Technologies",
          "sector": "Information Technology",
          "avgReturn": 1.52,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "HON",
          "name": "허니웰 (HON)",
          "sector": "산업재",
          "avgReturn": 1.39,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "AME",
          "name": "Ametek",
          "sector": "Industrials",
          "avgReturn": 1.34,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "TRV",
          "name": "트래블러스 (TRV)",
          "sector": "손해보험",
          "avgReturn": 1.31,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "MCD",
          "name": "맥도날드 (MCD)",
          "sector": "외식·소비재",
          "avgReturn": 1.18,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "WTW",
          "name": "Willis Towers Watson",
          "sector": "Financials",
          "avgReturn": 1.17,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "CPRT",
          "name": "Copart",
          "sector": "Industrials",
          "avgReturn": 1.12,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "DHI",
          "name": "D. R. Horton",
          "sector": "Consumer Discretionary",
          "avgReturn": 1.11,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "DGX",
          "name": "Quest Diagnostics",
          "sector": "Health Care",
          "avgReturn": 1.1,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "WELL",
          "name": "Welltower",
          "sector": "Real Estate",
          "avgReturn": 1.03,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "MRK",
          "name": "머크 (MRK)",
          "sector": "제약",
          "avgReturn": 0.97,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "ACGL",
          "name": "Arch Capital Group",
          "sector": "Financials",
          "avgReturn": 0.89,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "CRL",
          "name": "Charles River Laboratories",
          "sector": "Health Care",
          "avgReturn": 0.77,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "CLX",
          "name": "Clorox",
          "sector": "Consumer Staples",
          "avgReturn": 0.77,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "ZBH",
          "name": "Zimmer Biomet",
          "sector": "Health Care",
          "avgReturn": 0.6,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "RSG",
          "name": "리퍼블릭서비시스 (RSG)",
          "sector": "환경·폐기물",
          "avgReturn": 0.5,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "XOM",
          "name": "엑슨모빌 (XOM)",
          "sector": "에너지",
          "avgReturn": 0.44,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "INVH",
          "name": "Invitation Homes",
          "sector": "Real Estate",
          "avgReturn": 0.15,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "ticker": "PCG",
          "name": "PG&E (PCG)",
          "sector": "전력·유틸리티",
          "avgReturn": -0.12,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        }
      ]
    },
    "4": {
      "rank": 1,
      "avgReturn": 1.99,
      "upCount": 21,
      "totalYears": 29,
      "oddAvg": 3.38,
      "evenAvg": 0.7,
      "title": "세금 환급 & 1분기 어닝 시즌",
      "summary": "미국 증시에서 전통적으로 승률과 평균 수익률이 높은 봄철 강세장 구간.",
      "top10": [
        {
          "ticker": "MA",
          "name": "마스터카드 (MA)",
          "sector": "결제·핀테크",
          "avgReturn": 4.92,
          "upYears": 17,
          "totalYears": 20,
          "prob": 85
        },
        {
          "ticker": "MDLZ",
          "name": "몬델리즈 (MDLZ)",
          "sector": "식품",
          "avgReturn": 3.74,
          "upYears": 17,
          "totalYears": 20,
          "prob": 85
        },
        {
          "ticker": "CNP",
          "name": "CenterPoint Energy",
          "sector": "Utilities",
          "avgReturn": 3.68,
          "upYears": 17,
          "totalYears": 20,
          "prob": 85
        },
        {
          "ticker": "SO",
          "name": "서던컴퍼니 (SO)",
          "sector": "전력·유틸리티",
          "avgReturn": 2.47,
          "upYears": 17,
          "totalYears": 20,
          "prob": 85
        },
        {
          "ticker": "XEL",
          "name": "엑셀에너지 (XEL)",
          "sector": "전력·유틸리티",
          "avgReturn": 2.22,
          "upYears": 17,
          "totalYears": 20,
          "prob": 85
        },
        {
          "ticker": "PYPL",
          "name": "페이팔 (PYPL)",
          "sector": "핀테크",
          "avgReturn": 4.31,
          "upYears": 9,
          "totalYears": 11,
          "prob": 82
        },
        {
          "ticker": "EQT",
          "name": "EQT Corporation",
          "sector": "Energy",
          "avgReturn": 10.51,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "AXP",
          "name": "아메리칸익스프레스 (AXP)",
          "sector": "금융·결제",
          "avgReturn": 8.16,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "DELL",
          "name": "Dell Technologies",
          "sector": "Information Technology",
          "avgReturn": 7.99,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "ticker": "WMB",
          "name": "윌리엄스컴퍼니스 (WMB)",
          "sector": "에너지인프라",
          "avgReturn": 6.53,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        }
      ],
      "bottom10": [
        {
          "ticker": "CME",
          "name": "CME그룹 (CME)",
          "sector": "거래소",
          "avgReturn": -1.94,
          "upYears": 4,
          "totalYears": 20,
          "prob": 20
        },
        {
          "ticker": "LITE",
          "name": "Lumentum",
          "sector": "Information Technology",
          "avgReturn": -4.31,
          "upYears": 3,
          "totalYears": 11,
          "prob": 27
        },
        {
          "ticker": "CRL",
          "name": "Charles River Laboratories",
          "sector": "Health Care",
          "avgReturn": -3.03,
          "upYears": 6,
          "totalYears": 20,
          "prob": 30
        },
        {
          "ticker": "COHR",
          "name": "Coherent Corp.",
          "sector": "Information Technology",
          "avgReturn": 0.54,
          "upYears": 6,
          "totalYears": 20,
          "prob": 30
        },
        {
          "ticker": "HCA",
          "name": "HCA Healthcare",
          "sector": "Health Care",
          "avgReturn": 0.71,
          "upYears": 5,
          "totalYears": 16,
          "prob": 31
        },
        {
          "ticker": "IQV",
          "name": "IQVIA",
          "sector": "Health Care",
          "avgReturn": 1.38,
          "upYears": 4,
          "totalYears": 13,
          "prob": 31
        },
        {
          "ticker": "KEYS",
          "name": "Keysight Technologies",
          "sector": "Information Technology",
          "avgReturn": -0.03,
          "upYears": 4,
          "totalYears": 12,
          "prob": 33
        },
        {
          "ticker": "BMY",
          "name": "브리스톨마이어스 (BMY)",
          "sector": "제약",
          "avgReturn": -2.15,
          "upYears": 7,
          "totalYears": 20,
          "prob": 35
        },
        {
          "ticker": "AMGN",
          "name": "암젠 (AMGN)",
          "sector": "바이오",
          "avgReturn": 0.59,
          "upYears": 7,
          "totalYears": 20,
          "prob": 35
        },
        {
          "ticker": "AVGO",
          "name": "브로드컴 (AVGO)",
          "sector": "반도체",
          "avgReturn": 1.24,
          "upYears": 6,
          "totalYears": 17,
          "prob": 35
        }
      ],
      "qualified70Plus": [
        {
          "ticker": "MA",
          "name": "마스터카드 (MA)",
          "sector": "결제·핀테크",
          "avgReturn": 4.92,
          "upYears": 17,
          "totalYears": 20,
          "prob": 85
        },
        {
          "ticker": "MDLZ",
          "name": "몬델리즈 (MDLZ)",
          "sector": "식품",
          "avgReturn": 3.74,
          "upYears": 17,
          "totalYears": 20,
          "prob": 85
        },
        {
          "ticker": "CNP",
          "name": "CenterPoint Energy",
          "sector": "Utilities",
          "avgReturn": 3.68,
          "upYears": 17,
          "totalYears": 20,
          "prob": 85
        },
        {
          "ticker": "SO",
          "name": "서던컴퍼니 (SO)",
          "sector": "전력·유틸리티",
          "avgReturn": 2.47,
          "upYears": 17,
          "totalYears": 20,
          "prob": 85
        },
        {
          "ticker": "XEL",
          "name": "엑셀에너지 (XEL)",
          "sector": "전력·유틸리티",
          "avgReturn": 2.22,
          "upYears": 17,
          "totalYears": 20,
          "prob": 85
        },
        {
          "ticker": "PYPL",
          "name": "페이팔 (PYPL)",
          "sector": "핀테크",
          "avgReturn": 4.31,
          "upYears": 9,
          "totalYears": 11,
          "prob": 82
        },
        {
          "ticker": "EQT",
          "name": "EQT Corporation",
          "sector": "Energy",
          "avgReturn": 10.51,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "AXP",
          "name": "아메리칸익스프레스 (AXP)",
          "sector": "금융·결제",
          "avgReturn": 8.16,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "DELL",
          "name": "Dell Technologies",
          "sector": "Information Technology",
          "avgReturn": 7.99,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "ticker": "WMB",
          "name": "윌리엄스컴퍼니스 (WMB)",
          "sector": "에너지인프라",
          "avgReturn": 6.53,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "SNA",
          "name": "Snap-on",
          "sector": "Industrials",
          "avgReturn": 6.09,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "YUM",
          "name": "Yum! Brands",
          "sector": "Consumer Discretionary",
          "avgReturn": 5.84,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "EQIX",
          "name": "에퀴닉스 (EQIX)",
          "sector": "데이터센터 리츠",
          "avgReturn": 5.41,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "BKNG",
          "name": "부킹홀딩스 (BKNG)",
          "sector": "여행·플랫폼",
          "avgReturn": 4.34,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "DLR",
          "name": "Digital Realty",
          "sector": "Real Estate",
          "avgReturn": 4.33,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "PEG",
          "name": "Public Service Enterprise Group",
          "sector": "Utilities",
          "avgReturn": 3.45,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "IFF",
          "name": "International Flavors & Fragrances",
          "sector": "Materials",
          "avgReturn": 3.44,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "RSG",
          "name": "리퍼블릭서비시스 (RSG)",
          "sector": "환경·폐기물",
          "avgReturn": 3.01,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "LIN",
          "name": "린데 (LIN)",
          "sector": "산업가스·소재",
          "avgReturn": 2.83,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "WEC",
          "name": "WEC에너지 (WEC)",
          "sector": "전력·유틸리티",
          "avgReturn": 2.1,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "ORCL",
          "name": "오라클 (ORCL)",
          "sector": "클라우드·DB",
          "avgReturn": 2.03,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "ED",
          "name": "콘솔리데이티드에디슨 (ED)",
          "sector": "전력·유틸리티",
          "avgReturn": 1.83,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "DG",
          "name": "Dollar General",
          "sector": "Consumer Staples",
          "avgReturn": 3.28,
          "upYears": 13,
          "totalYears": 17,
          "prob": 76
        },
        {
          "ticker": "AMZN",
          "name": "아마존 (AMZN)",
          "sector": "이커머스·클라우드",
          "avgReturn": 8.42,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "WAB",
          "name": "Wabtec",
          "sector": "Industrials",
          "avgReturn": 6.96,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "TT",
          "name": "트레인테크놀로지스 (TT)",
          "sector": "공조·산업재",
          "avgReturn": 6.95,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "HAS",
          "name": "Hasbro",
          "sector": "Consumer Discretionary",
          "avgReturn": 6.62,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "WDC",
          "name": "Western Digital",
          "sector": "Information Technology",
          "avgReturn": 5.8,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "NRG",
          "name": "NRG Energy",
          "sector": "Utilities",
          "avgReturn": 5.75,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "MAR",
          "name": "메리어트 (MAR)",
          "sector": "호텔·레저",
          "avgReturn": 5.46,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "TPL",
          "name": "Texas Pacific Land Corporation",
          "sector": "Energy",
          "avgReturn": 5.06,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "SYF",
          "name": "Synchrony Financial",
          "sector": "Financials",
          "avgReturn": 4.58,
          "upYears": 9,
          "totalYears": 12,
          "prob": 75
        },
        {
          "ticker": "CRH",
          "name": "CRH plc",
          "sector": "Materials",
          "avgReturn": 4.43,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "STZ",
          "name": "Constellation Brands",
          "sector": "Consumer Staples",
          "avgReturn": 3.86,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "MCD",
          "name": "맥도날드 (MCD)",
          "sector": "외식·소비재",
          "avgReturn": 3.35,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "HD",
          "name": "홈디포 (HD)",
          "sector": "유통·건자재",
          "avgReturn": 3.33,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "AIZ",
          "name": "Assurant",
          "sector": "Financials",
          "avgReturn": 3.32,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "DTE",
          "name": "DTE Energy",
          "sector": "Utilities",
          "avgReturn": 3.32,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "GWW",
          "name": "그레인저 (GWW)",
          "sector": "산업유통",
          "avgReturn": 3.23,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "TDG",
          "name": "TransDigm Group",
          "sector": "Industrials",
          "avgReturn": 3.23,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "ATO",
          "name": "Atmos Energy",
          "sector": "Utilities",
          "avgReturn": 2.7,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "AEP",
          "name": "아메리칸일렉트릭파워 (AEP)",
          "sector": "전력·유틸리티",
          "avgReturn": 2.58,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "LHX",
          "name": "L3Harris",
          "sector": "Industrials",
          "avgReturn": 2.35,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "D",
          "name": "도미니언에너지 (D)",
          "sector": "전력·유틸리티",
          "avgReturn": 2.0,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "CMS",
          "name": "CMS Energy",
          "sector": "Utilities",
          "avgReturn": 1.87,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "NI",
          "name": "NiSource",
          "sector": "Utilities",
          "avgReturn": 1.8,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "PM",
          "name": "필립모리스 (PM)",
          "sector": "필수소비재",
          "avgReturn": 1.93,
          "upYears": 14,
          "totalYears": 19,
          "prob": 74
        },
        {
          "ticker": "SHOP",
          "name": "쇼피파이 (SHOP)",
          "sector": "이커머스 SW",
          "avgReturn": 5.84,
          "upYears": 8,
          "totalYears": 11,
          "prob": 73
        },
        {
          "ticker": "XYL",
          "name": "Xylem Inc.",
          "sector": "Industrials",
          "avgReturn": 1.78,
          "upYears": 11,
          "totalYears": 15,
          "prob": 73
        },
        {
          "ticker": "AWK",
          "name": "아메리칸워터웍스 (AWK)",
          "sector": "수자원·유틸리티",
          "avgReturn": 1.03,
          "upYears": 13,
          "totalYears": 18,
          "prob": 72
        },
        {
          "ticker": "DVN",
          "name": "Devon Energy",
          "sector": "Energy",
          "avgReturn": 8.44,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "DHI",
          "name": "D. R. Horton",
          "sector": "Consumer Discretionary",
          "avgReturn": 6.39,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "VST",
          "name": "비스트라 (VST)",
          "sector": "전력·에너지",
          "avgReturn": 5.76,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "ticker": "APH",
          "name": "Amphenol",
          "sector": "Information Technology",
          "avgReturn": 5.59,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "OKE",
          "name": "원오크 (OKE)",
          "sector": "에너지인프라",
          "avgReturn": 5.46,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "EME",
          "name": "Emcor",
          "sector": "Industrials",
          "avgReturn": 5.03,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "CSX",
          "name": "CSX Corporation",
          "sector": "Industrials",
          "avgReturn": 4.92,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "VTR",
          "name": "Ventas",
          "sector": "Real Estate",
          "avgReturn": 4.74,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "AIG",
          "name": "American International Group",
          "sector": "Financials",
          "avgReturn": 4.73,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "SPGI",
          "name": "S&P 글로벌 (SPGI)",
          "sector": "금융데이터",
          "avgReturn": 4.66,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "MET",
          "name": "MetLife",
          "sector": "Financials",
          "avgReturn": 4.57,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "MCO",
          "name": "무디스 (MCO)",
          "sector": "신용평가",
          "avgReturn": 4.55,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "PCG",
          "name": "PG&E (PCG)",
          "sector": "전력·유틸리티",
          "avgReturn": 4.54,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "MSFT",
          "name": "마이크로소프트 (MSFT)",
          "sector": "소프트웨어·AI",
          "avgReturn": 4.5,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "SHW",
          "name": "셔윈윌리엄스 (SHW)",
          "sector": "화학·도료",
          "avgReturn": 4.49,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "CPT",
          "name": "Camden Property Trust",
          "sector": "Real Estate",
          "avgReturn": 4.43,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "ELV",
          "name": "Elevance Health",
          "sector": "Health Care",
          "avgReturn": 4.38,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "UNP",
          "name": "유니온퍼시픽 (UNP)",
          "sector": "철도·물류",
          "avgReturn": 4.25,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "CSGP",
          "name": "CoStar Group",
          "sector": "Real Estate",
          "avgReturn": 3.98,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "IRM",
          "name": "Iron Mountain",
          "sector": "Real Estate",
          "avgReturn": 3.98,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "MNST",
          "name": "Monster Beverage",
          "sector": "Consumer Staples",
          "avgReturn": 3.95,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "NSC",
          "name": "Norfolk Southern",
          "sector": "Industrials",
          "avgReturn": 3.83,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "ECL",
          "name": "이콜랩 (ECL)",
          "sector": "화학·수처리",
          "avgReturn": 3.79,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "WELL",
          "name": "Welltower",
          "sector": "Real Estate",
          "avgReturn": 3.57,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "ETN",
          "name": "이튼 (ETN)",
          "sector": "전력기기",
          "avgReturn": 3.53,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "VMC",
          "name": "벌컨머티리얼즈 (VMC)",
          "sector": "건자재",
          "avgReturn": 3.22,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "EL",
          "name": "에스티로더 (EL)",
          "sector": "화장품",
          "avgReturn": 3.18,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "CCI",
          "name": "Crown Castle",
          "sector": "Real Estate",
          "avgReturn": 3.15,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "ALL",
          "name": "Allstate",
          "sector": "Financials",
          "avgReturn": 3.14,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "TSN",
          "name": "Tyson Foods",
          "sector": "Consumer Staples",
          "avgReturn": 3.12,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "BSX",
          "name": "보스턴사이언티픽 (BSX)",
          "sector": "의료기기",
          "avgReturn": 3.09,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "PLD",
          "name": "프로로지스 (PLD)",
          "sector": "물류리츠",
          "avgReturn": 3.06,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "ROST",
          "name": "Ross Stores",
          "sector": "Consumer Discretionary",
          "avgReturn": 2.99,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "EMR",
          "name": "에머슨일렉트릭 (EMR)",
          "sector": "자동화·산업재",
          "avgReturn": 2.97,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "TYL",
          "name": "Tyler Technologies",
          "sector": "Information Technology",
          "avgReturn": 2.88,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "BR",
          "name": "Broadridge Financial Solutions",
          "sector": "Industrials",
          "avgReturn": 2.72,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "MLM",
          "name": "마틴마리에타 (MLM)",
          "sector": "건자재",
          "avgReturn": 2.64,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "ETR",
          "name": "Entergy",
          "sector": "Utilities",
          "avgReturn": 2.56,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "WMT",
          "name": "월마트 (WMT)",
          "sector": "유통·필수소비재",
          "avgReturn": 2.45,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "WM",
          "name": "웨이스트매니지먼트 (WM)",
          "sector": "환경·폐기물",
          "avgReturn": 2.45,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "IDXX",
          "name": "Idexx Laboratories",
          "sector": "Health Care",
          "avgReturn": 2.44,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "APD",
          "name": "에어프로덕츠 (APD)",
          "sector": "산업가스",
          "avgReturn": 2.39,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "ALB",
          "name": "Albemarle Corporation",
          "sector": "Materials",
          "avgReturn": 2.39,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "TSM",
          "name": "TSMC (TSM)",
          "sector": "파운드리 반도체",
          "avgReturn": 2.11,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "COST",
          "name": "코스트코 (COST)",
          "sector": "유통·소비재",
          "avgReturn": 2.05,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "CB",
          "name": "처브 (CB)",
          "sector": "손해보험",
          "avgReturn": 2.04,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "EXPD",
          "name": "Expeditors International",
          "sector": "Industrials",
          "avgReturn": 1.94,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "KO",
          "name": "코카콜라 (KO)",
          "sector": "식음료",
          "avgReturn": 1.93,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "EVRG",
          "name": "Evergy",
          "sector": "Utilities",
          "avgReturn": 1.91,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "EIX",
          "name": "Edison International",
          "sector": "Utilities",
          "avgReturn": 1.81,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "DUK",
          "name": "듀크에너지 (DUK)",
          "sector": "전력·유틸리티",
          "avgReturn": 1.76,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "DVA",
          "name": "DaVita",
          "sector": "Health Care",
          "avgReturn": 1.71,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "NEE",
          "name": "넥스트에라에너지 (NEE)",
          "sector": "유틸리티·신재생",
          "avgReturn": 1.69,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "MO",
          "name": "알트리아 (MO)",
          "sector": "필수소비재",
          "avgReturn": 1.64,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "TSCO",
          "name": "Tractor Supply",
          "sector": "Consumer Discretionary",
          "avgReturn": 1.54,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "DLTR",
          "name": "Dollar Tree",
          "sector": "Consumer Staples",
          "avgReturn": 1.53,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "CMCSA",
          "name": "컴캐스트 (CMCSA)",
          "sector": "미디어·통신",
          "avgReturn": 1.5,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "AEE",
          "name": "Ameren",
          "sector": "Utilities",
          "avgReturn": 1.29,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "CL",
          "name": "콜게이트 (CL)",
          "sector": "생활용품",
          "avgReturn": 0.83,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        }
      ]
    },
    "5": {
      "rank": 7,
      "avgReturn": 0.6,
      "upCount": 20,
      "totalYears": 29,
      "oddAvg": 1.15,
      "evenAvg": 0.09,
      "title": "셀 인 메이(Sell in May and Go Away)",
      "summary": "상반기 강세 이후 여름철 비수기로 접어들며 방어주·퀄리티주 비중 점검이 필요한 달.",
      "top10": [
        {
          "ticker": "FLEX",
          "name": "Flex Ltd.",
          "sector": "Information Technology",
          "avgReturn": 7.7,
          "upYears": 17,
          "totalYears": 20,
          "prob": 85
        },
        {
          "ticker": "LYV",
          "name": "Live Nation Entertainment",
          "sector": "Communication Services",
          "avgReturn": 7.12,
          "upYears": 17,
          "totalYears": 20,
          "prob": 85
        },
        {
          "ticker": "TTWO",
          "name": "Take-Two Interactive",
          "sector": "Communication Services",
          "avgReturn": 6.4,
          "upYears": 17,
          "totalYears": 20,
          "prob": 85
        },
        {
          "ticker": "MCK",
          "name": "McKesson",
          "sector": "Health Care",
          "avgReturn": 5.6,
          "upYears": 17,
          "totalYears": 20,
          "prob": 85
        },
        {
          "ticker": "AVGO",
          "name": "브로드컴 (AVGO)",
          "sector": "반도체",
          "avgReturn": 7.75,
          "upYears": 14,
          "totalYears": 17,
          "prob": 82
        },
        {
          "ticker": "DELL",
          "name": "Dell Technologies",
          "sector": "Information Technology",
          "avgReturn": 16.64,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "ticker": "HWM",
          "name": "Howmet Aerospace",
          "sector": "Industrials",
          "avgReturn": 6.18,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "ticker": "ON",
          "name": "ON Semiconductor",
          "sector": "Information Technology",
          "avgReturn": 6.11,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "FFIV",
          "name": "F5, Inc.",
          "sector": "Information Technology",
          "avgReturn": 5.63,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "MPWR",
          "name": "Monolithic Power Systems",
          "sector": "Information Technology",
          "avgReturn": 3.25,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        }
      ],
      "bottom10": [
        {
          "ticker": "O",
          "name": "리얼티인컴 (O)",
          "sector": "리츠·배당",
          "avgReturn": -2.25,
          "upYears": 4,
          "totalYears": 20,
          "prob": 20
        },
        {
          "ticker": "HII",
          "name": "Huntington Ingalls Industries",
          "sector": "Industrials",
          "avgReturn": -3.56,
          "upYears": 4,
          "totalYears": 16,
          "prob": 25
        },
        {
          "ticker": "WY",
          "name": "Weyerhaeuser",
          "sector": "Real Estate",
          "avgReturn": -2.49,
          "upYears": 5,
          "totalYears": 20,
          "prob": 25
        },
        {
          "ticker": "DOC",
          "name": "Healthpeak Properties",
          "sector": "Real Estate",
          "avgReturn": -1.17,
          "upYears": 5,
          "totalYears": 20,
          "prob": 25
        },
        {
          "ticker": "REG",
          "name": "Regency Centers",
          "sector": "Real Estate",
          "avgReturn": -2.29,
          "upYears": 6,
          "totalYears": 20,
          "prob": 30
        },
        {
          "ticker": "OMC",
          "name": "Omnicom Group",
          "sector": "Communication Services",
          "avgReturn": -2.01,
          "upYears": 6,
          "totalYears": 20,
          "prob": 30
        },
        {
          "ticker": "ES",
          "name": "에버소스 (ES)",
          "sector": "전력·유틸리티",
          "avgReturn": -1.75,
          "upYears": 6,
          "totalYears": 20,
          "prob": 30
        },
        {
          "ticker": "SO",
          "name": "서던컴퍼니 (SO)",
          "sector": "전력·유틸리티",
          "avgReturn": -1.53,
          "upYears": 6,
          "totalYears": 20,
          "prob": 30
        },
        {
          "ticker": "BRK-B",
          "name": "버크셔 해서웨이 B (BRK-B)",
          "sector": "금융·지주",
          "avgReturn": -1.22,
          "upYears": 6,
          "totalYears": 20,
          "prob": 30
        },
        {
          "ticker": "ERIE",
          "name": "Erie Indemnity",
          "sector": "Financials",
          "avgReturn": -0.49,
          "upYears": 6,
          "totalYears": 20,
          "prob": 30
        }
      ],
      "qualified70Plus": [
        {
          "ticker": "FLEX",
          "name": "Flex Ltd.",
          "sector": "Information Technology",
          "avgReturn": 7.7,
          "upYears": 17,
          "totalYears": 20,
          "prob": 85
        },
        {
          "ticker": "LYV",
          "name": "Live Nation Entertainment",
          "sector": "Communication Services",
          "avgReturn": 7.12,
          "upYears": 17,
          "totalYears": 20,
          "prob": 85
        },
        {
          "ticker": "TTWO",
          "name": "Take-Two Interactive",
          "sector": "Communication Services",
          "avgReturn": 6.4,
          "upYears": 17,
          "totalYears": 20,
          "prob": 85
        },
        {
          "ticker": "MCK",
          "name": "McKesson",
          "sector": "Health Care",
          "avgReturn": 5.6,
          "upYears": 17,
          "totalYears": 20,
          "prob": 85
        },
        {
          "ticker": "AVGO",
          "name": "브로드컴 (AVGO)",
          "sector": "반도체",
          "avgReturn": 7.75,
          "upYears": 14,
          "totalYears": 17,
          "prob": 82
        },
        {
          "ticker": "DELL",
          "name": "Dell Technologies",
          "sector": "Information Technology",
          "avgReturn": 16.64,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "ticker": "HWM",
          "name": "Howmet Aerospace",
          "sector": "Industrials",
          "avgReturn": 6.18,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "ticker": "ON",
          "name": "ON Semiconductor",
          "sector": "Information Technology",
          "avgReturn": 6.11,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "FFIV",
          "name": "F5, Inc.",
          "sector": "Information Technology",
          "avgReturn": 5.63,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "MPWR",
          "name": "Monolithic Power Systems",
          "sector": "Information Technology",
          "avgReturn": 3.25,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "VEEV",
          "name": "Veeva Systems",
          "sector": "Health Care",
          "avgReturn": 6.33,
          "upYears": 10,
          "totalYears": 13,
          "prob": 77
        },
        {
          "ticker": "WDC",
          "name": "Western Digital",
          "sector": "Information Technology",
          "avgReturn": 5.32,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "ADI",
          "name": "아날로그디바이스 (ADI)",
          "sector": "반도체",
          "avgReturn": 4.44,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "TER",
          "name": "Teradyne",
          "sector": "Information Technology",
          "avgReturn": 4.22,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "JBL",
          "name": "Jabil",
          "sector": "Information Technology",
          "avgReturn": 4.06,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "TXN",
          "name": "텍사스인스트루먼트 (TXN)",
          "sector": "반도체",
          "avgReturn": 3.35,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "NXPI",
          "name": "NXP반도체 (NXPI)",
          "sector": "차량용 반도체",
          "avgReturn": 3.17,
          "upYears": 12,
          "totalYears": 16,
          "prob": 75
        },
        {
          "ticker": "CDNS",
          "name": "케이던스 (CDNS)",
          "sector": "반도체 EDA",
          "avgReturn": 2.76,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "ORCL",
          "name": "오라클 (ORCL)",
          "sector": "클라우드·DB",
          "avgReturn": 2.71,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "MCHP",
          "name": "Microchip Technology",
          "sector": "Information Technology",
          "avgReturn": 2.52,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "CTAS",
          "name": "Cintas",
          "sector": "Industrials",
          "avgReturn": 2.24,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "BR",
          "name": "Broadridge Financial Solutions",
          "sector": "Industrials",
          "avgReturn": 1.48,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "TEL",
          "name": "TE Connectivity",
          "sector": "Information Technology",
          "avgReturn": 0.82,
          "upYears": 14,
          "totalYears": 19,
          "prob": 74
        },
        {
          "ticker": "APTV",
          "name": "Aptiv",
          "sector": "Consumer Discretionary",
          "avgReturn": 3.38,
          "upYears": 11,
          "totalYears": 15,
          "prob": 73
        },
        {
          "ticker": "PANW",
          "name": "팔로알토네트웍스 (PANW)",
          "sector": "사이버보안",
          "avgReturn": 6.79,
          "upYears": 10,
          "totalYears": 14,
          "prob": 71
        },
        {
          "ticker": "MU",
          "name": "마이크론 (MU)",
          "sector": "메모리 반도체",
          "avgReturn": 9.73,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "NVDA",
          "name": "엔비디아 (NVDA)",
          "sector": "반도체",
          "avgReturn": 8.63,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "MRVL",
          "name": "마벨테크놀로지 (MRVL)",
          "sector": "반도체",
          "avgReturn": 7.0,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "TMUS",
          "name": "T모바일 (TMUS)",
          "sector": "통신",
          "avgReturn": 6.24,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "VST",
          "name": "비스트라 (VST)",
          "sector": "전력·에너지",
          "avgReturn": 4.89,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "ticker": "FICO",
          "name": "Fair Isaac",
          "sector": "Information Technology",
          "avgReturn": 4.59,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "TDG",
          "name": "TransDigm Group",
          "sector": "Industrials",
          "avgReturn": 4.48,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "QCOM",
          "name": "퀄컴 (QCOM)",
          "sector": "반도체",
          "avgReturn": 3.96,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "NTAP",
          "name": "NetApp",
          "sector": "Information Technology",
          "avgReturn": 3.84,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "ADBE",
          "name": "어도비 (ADBE)",
          "sector": "소프트웨어",
          "avgReturn": 3.53,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "STX",
          "name": "Seagate Technology",
          "sector": "Information Technology",
          "avgReturn": 3.49,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "AMAT",
          "name": "어플라이드머티리얼즈 (AMAT)",
          "sector": "반도체장비",
          "avgReturn": 3.4,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "FIS",
          "name": "Fidelity National Information Services",
          "sector": "Financials",
          "avgReturn": 3.32,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "RVTY",
          "name": "Revvity",
          "sector": "Health Care",
          "avgReturn": 2.86,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "AMT",
          "name": "아메리칸타워 (AMT)",
          "sector": "인프라리츠",
          "avgReturn": 2.84,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "GOOG",
          "name": "Alphabet Inc. (Class C)",
          "sector": "Communication Services",
          "avgReturn": 2.71,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "REGN",
          "name": "리제네론 (REGN)",
          "sector": "바이오",
          "avgReturn": 2.66,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "ELV",
          "name": "Elevance Health",
          "sector": "Health Care",
          "avgReturn": 2.33,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "EQIX",
          "name": "에퀴닉스 (EQIX)",
          "sector": "데이터센터 리츠",
          "avgReturn": 2.07,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "DGX",
          "name": "Quest Diagnostics",
          "sector": "Health Care",
          "avgReturn": 1.85,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "UHS",
          "name": "Universal Health Services",
          "sector": "Health Care",
          "avgReturn": 1.85,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "FDS",
          "name": "FactSet",
          "sector": "Financials",
          "avgReturn": 1.75,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "BLK",
          "name": "블랙록 (BLK)",
          "sector": "자산운용",
          "avgReturn": 1.71,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "PGR",
          "name": "프로그레시브 (PGR)",
          "sector": "손해보험",
          "avgReturn": 1.58,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "PWR",
          "name": "Quanta Services",
          "sector": "Industrials",
          "avgReturn": 1.47,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "EW",
          "name": "Edwards Lifesciences",
          "sector": "Health Care",
          "avgReturn": 1.26,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "MRK",
          "name": "머크 (MRK)",
          "sector": "제약",
          "avgReturn": 1.14,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "MCO",
          "name": "무디스 (MCO)",
          "sector": "신용평가",
          "avgReturn": 1.12,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "ACN",
          "name": "액센츄어 (ACN)",
          "sector": "IT컨설팅",
          "avgReturn": 1.1,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "UNH",
          "name": "유나이티드헬스 (UNH)",
          "sector": "헬스케어",
          "avgReturn": 1.09,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "PKG",
          "name": "Packaging Corporation of America",
          "sector": "Materials",
          "avgReturn": 0.98,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "GD",
          "name": "제너럴다이내믹스 (GD)",
          "sector": "방위산업",
          "avgReturn": 0.85,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "WRB",
          "name": "W. R. Berkley Corporation",
          "sector": "Financials",
          "avgReturn": 0.83,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "LMT",
          "name": "록히드마틴 (LMT)",
          "sector": "방위산업",
          "avgReturn": 0.62,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "COST",
          "name": "코스트코 (COST)",
          "sector": "유통·소비재",
          "avgReturn": 0.58,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "MMM",
          "name": "3M (MMM)",
          "sector": "산업재",
          "avgReturn": -0.08,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        }
      ]
    },
    "6": {
      "rank": 8,
      "avgReturn": 0.19,
      "upCount": 16,
      "totalYears": 29,
      "oddAvg": 1.22,
      "evenAvg": -0.77,
      "title": "러셀 지수 리밸런싱 & 반기 결산",
      "summary": "러셀 2000/1000 정기 리밸런싱과 반기 말 기관 포트폴리오 조정이 이루어지는 시기.",
      "top10": [
        {
          "ticker": "VRSK",
          "name": "Verisk Analytics",
          "sector": "Industrials",
          "avgReturn": 1.81,
          "upYears": 14,
          "totalYears": 17,
          "prob": 82
        },
        {
          "ticker": "CVNA",
          "name": "Carvana",
          "sector": "Consumer Discretionary",
          "avgReturn": 28.3,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "ticker": "PODD",
          "name": "Insulet Corporation",
          "sector": "Health Care",
          "avgReturn": 4.89,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "EW",
          "name": "Edwards Lifesciences",
          "sector": "Health Care",
          "avgReturn": 4.63,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "INVH",
          "name": "Invitation Homes",
          "sector": "Real Estate",
          "avgReturn": 1.55,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "ticker": "VEEV",
          "name": "Veeva Systems",
          "sector": "Health Care",
          "avgReturn": 5.25,
          "upYears": 10,
          "totalYears": 13,
          "prob": 77
        },
        {
          "ticker": "CDW",
          "name": "CDW Corporation",
          "sector": "Information Technology",
          "avgReturn": 2.51,
          "upYears": 10,
          "totalYears": 13,
          "prob": 77
        },
        {
          "ticker": "DXCM",
          "name": "Dexcom",
          "sector": "Health Care",
          "avgReturn": 7.78,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "ILMN",
          "name": "Illumina, Inc.",
          "sector": "Health Care",
          "avgReturn": 5.06,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "SYF",
          "name": "Synchrony Financial",
          "sector": "Financials",
          "avgReturn": 1.42,
          "upYears": 9,
          "totalYears": 12,
          "prob": 75
        }
      ],
      "bottom10": [
        {
          "ticker": "WYNN",
          "name": "Wynn Resorts",
          "sector": "Consumer Discretionary",
          "avgReturn": -4.41,
          "upYears": 5,
          "totalYears": 20,
          "prob": 25
        },
        {
          "ticker": "ZBH",
          "name": "Zimmer Biomet",
          "sector": "Health Care",
          "avgReturn": -1.4,
          "upYears": 5,
          "totalYears": 20,
          "prob": 25
        },
        {
          "ticker": "LVS",
          "name": "Las Vegas Sands",
          "sector": "Consumer Discretionary",
          "avgReturn": -4.17,
          "upYears": 6,
          "totalYears": 20,
          "prob": 30
        },
        {
          "ticker": "HST",
          "name": "Host Hotels & Resorts",
          "sector": "Real Estate",
          "avgReturn": -3.65,
          "upYears": 6,
          "totalYears": 20,
          "prob": 30
        },
        {
          "ticker": "ON",
          "name": "ON Semiconductor",
          "sector": "Information Technology",
          "avgReturn": -2.53,
          "upYears": 6,
          "totalYears": 20,
          "prob": 30
        },
        {
          "ticker": "VTRS",
          "name": "Viatris",
          "sector": "Health Care",
          "avgReturn": -2.09,
          "upYears": 6,
          "totalYears": 20,
          "prob": 30
        },
        {
          "ticker": "GPN",
          "name": "Global Payments",
          "sector": "Financials",
          "avgReturn": -2.02,
          "upYears": 6,
          "totalYears": 20,
          "prob": 30
        },
        {
          "ticker": "NUE",
          "name": "뉴코 (NUE)",
          "sector": "철강",
          "avgReturn": -2.01,
          "upYears": 6,
          "totalYears": 20,
          "prob": 30
        },
        {
          "ticker": "LHX",
          "name": "L3Harris",
          "sector": "Industrials",
          "avgReturn": -1.96,
          "upYears": 6,
          "totalYears": 20,
          "prob": 30
        },
        {
          "ticker": "QCOM",
          "name": "퀄컴 (QCOM)",
          "sector": "반도체",
          "avgReturn": -1.54,
          "upYears": 6,
          "totalYears": 20,
          "prob": 30
        }
      ],
      "qualified70Plus": [
        {
          "ticker": "VRSK",
          "name": "Verisk Analytics",
          "sector": "Industrials",
          "avgReturn": 1.81,
          "upYears": 14,
          "totalYears": 17,
          "prob": 82
        },
        {
          "ticker": "CVNA",
          "name": "Carvana",
          "sector": "Consumer Discretionary",
          "avgReturn": 28.3,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "ticker": "PODD",
          "name": "Insulet Corporation",
          "sector": "Health Care",
          "avgReturn": 4.89,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "EW",
          "name": "Edwards Lifesciences",
          "sector": "Health Care",
          "avgReturn": 4.63,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "INVH",
          "name": "Invitation Homes",
          "sector": "Real Estate",
          "avgReturn": 1.55,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "ticker": "VEEV",
          "name": "Veeva Systems",
          "sector": "Health Care",
          "avgReturn": 5.25,
          "upYears": 10,
          "totalYears": 13,
          "prob": 77
        },
        {
          "ticker": "CDW",
          "name": "CDW Corporation",
          "sector": "Information Technology",
          "avgReturn": 2.51,
          "upYears": 10,
          "totalYears": 13,
          "prob": 77
        },
        {
          "ticker": "DXCM",
          "name": "Dexcom",
          "sector": "Health Care",
          "avgReturn": 7.78,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "ILMN",
          "name": "Illumina, Inc.",
          "sector": "Health Care",
          "avgReturn": 5.06,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "SYF",
          "name": "Synchrony Financial",
          "sector": "Financials",
          "avgReturn": 1.42,
          "upYears": 9,
          "totalYears": 12,
          "prob": 75
        },
        {
          "ticker": "LIN",
          "name": "린데 (LIN)",
          "sector": "산업가스·소재",
          "avgReturn": 1.22,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "HUM",
          "name": "Humana",
          "sector": "Health Care",
          "avgReturn": 0.71,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "XYZ",
          "name": "Block, Inc.",
          "sector": "Financials",
          "avgReturn": 4.76,
          "upYears": 8,
          "totalYears": 11,
          "prob": 73
        },
        {
          "ticker": "P",
          "name": "Everpure",
          "sector": "Information Technology",
          "avgReturn": 3.91,
          "upYears": 8,
          "totalYears": 11,
          "prob": 73
        },
        {
          "ticker": "META",
          "name": "메타 (META)",
          "sector": "소셜·AI",
          "avgReturn": 2.6,
          "upYears": 11,
          "totalYears": 15,
          "prob": 73
        },
        {
          "ticker": "IQV",
          "name": "IQVIA",
          "sector": "Health Care",
          "avgReturn": 3.44,
          "upYears": 10,
          "totalYears": 14,
          "prob": 71
        },
        {
          "ticker": "FTNT",
          "name": "포티넷 (FTNT)",
          "sector": "보안",
          "avgReturn": 3.16,
          "upYears": 12,
          "totalYears": 17,
          "prob": 71
        },
        {
          "ticker": "TWLO",
          "name": "Twilio",
          "sector": "Information Technology",
          "avgReturn": 3.45,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "ticker": "LLY",
          "name": "일라이릴리 (LLY)",
          "sector": "제약·바이오",
          "avgReturn": 3.08,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "FIX",
          "name": "Comfort Systems USA",
          "sector": "Industrials",
          "avgReturn": 2.89,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "LII",
          "name": "Lennox International",
          "sector": "Industrials",
          "avgReturn": 2.44,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "AZO",
          "name": "오토존 (AZO)",
          "sector": "자동차부품",
          "avgReturn": 1.91,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "MRSH",
          "name": "Marsh McLennan",
          "sector": "Financials",
          "avgReturn": 1.13,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        }
      ]
    },
    "7": {
      "rank": 4,
      "avgReturn": 1.18,
      "upCount": 19,
      "totalYears": 29,
      "oddAvg": 1.35,
      "evenAvg": 1.03,
      "title": "서머 랠리(Summer Rally)",
      "summary": "2분기 어닝 서프라이즈 기대감과 빅테크 중심의 여름철 반등 흐름이 자주 나타나는 달.",
      "top10": [
        {
          "ticker": "ARES",
          "name": "Ares Management",
          "sector": "Financials",
          "avgReturn": 9.39,
          "upYears": 13,
          "totalYears": 13,
          "prob": 100
        },
        {
          "ticker": "XYZ",
          "name": "Block, Inc.",
          "sector": "Financials",
          "avgReturn": 11.02,
          "upYears": 10,
          "totalYears": 11,
          "prob": 91
        },
        {
          "ticker": "AAPL",
          "name": "애플 (AAPL)",
          "sector": "빅테크·하드웨어",
          "avgReturn": 6.31,
          "upYears": 18,
          "totalYears": 20,
          "prob": 90
        },
        {
          "ticker": "RMD",
          "name": "ResMed",
          "sector": "Health Care",
          "avgReturn": 5.22,
          "upYears": 18,
          "totalYears": 20,
          "prob": 90
        },
        {
          "ticker": "ARE",
          "name": "Alexandria Real Estate Equities",
          "sector": "Real Estate",
          "avgReturn": 4.53,
          "upYears": 18,
          "totalYears": 20,
          "prob": 90
        },
        {
          "ticker": "TJX",
          "name": "TJX (TJX)",
          "sector": "유통",
          "avgReturn": 3.51,
          "upYears": 18,
          "totalYears": 20,
          "prob": 90
        },
        {
          "ticker": "KKR",
          "name": "KKR (KKR)",
          "sector": "사모펀드·운용",
          "avgReturn": 7.14,
          "upYears": 14,
          "totalYears": 16,
          "prob": 88
        },
        {
          "ticker": "MPC",
          "name": "마라톤페트롤리엄 (MPC)",
          "sector": "정유",
          "avgReturn": 5.73,
          "upYears": 14,
          "totalYears": 16,
          "prob": 88
        },
        {
          "ticker": "IQV",
          "name": "IQVIA",
          "sector": "Health Care",
          "avgReturn": 9.54,
          "upYears": 12,
          "totalYears": 14,
          "prob": 86
        },
        {
          "ticker": "ZTS",
          "name": "조에티스 (ZTS)",
          "sector": "동물의약품",
          "avgReturn": 3.37,
          "upYears": 12,
          "totalYears": 14,
          "prob": 86
        }
      ],
      "bottom10": [
        {
          "ticker": "MU",
          "name": "마이크론 (MU)",
          "sector": "메모리 반도체",
          "avgReturn": -2.97,
          "upYears": 6,
          "totalYears": 20,
          "prob": 30
        },
        {
          "ticker": "STZ",
          "name": "Constellation Brands",
          "sector": "Consumer Staples",
          "avgReturn": -0.27,
          "upYears": 7,
          "totalYears": 20,
          "prob": 35
        },
        {
          "ticker": "IBKR",
          "name": "Interactive Brokers",
          "sector": "Financials",
          "avgReturn": 0.88,
          "upYears": 7,
          "totalYears": 20,
          "prob": 35
        },
        {
          "ticker": "EOG",
          "name": "EOG리소스 (EOG)",
          "sector": "원유·가스",
          "avgReturn": -1.08,
          "upYears": 8,
          "totalYears": 20,
          "prob": 40
        },
        {
          "ticker": "PODD",
          "name": "Insulet Corporation",
          "sector": "Health Care",
          "avgReturn": -1.03,
          "upYears": 8,
          "totalYears": 20,
          "prob": 40
        },
        {
          "ticker": "XOM",
          "name": "엑슨모빌 (XOM)",
          "sector": "에너지",
          "avgReturn": -0.07,
          "upYears": 8,
          "totalYears": 20,
          "prob": 40
        },
        {
          "ticker": "TPL",
          "name": "Texas Pacific Land Corporation",
          "sector": "Energy",
          "avgReturn": 0.22,
          "upYears": 8,
          "totalYears": 20,
          "prob": 40
        },
        {
          "ticker": "DELL",
          "name": "Dell Technologies",
          "sector": "Information Technology",
          "avgReturn": 0.44,
          "upYears": 4,
          "totalYears": 10,
          "prob": 40
        },
        {
          "ticker": "CME",
          "name": "CME그룹 (CME)",
          "sector": "거래소",
          "avgReturn": 0.57,
          "upYears": 8,
          "totalYears": 20,
          "prob": 40
        },
        {
          "ticker": "NFLX",
          "name": "넷플릭스 (NFLX)",
          "sector": "미디어·스트리밍",
          "avgReturn": 0.93,
          "upYears": 8,
          "totalYears": 20,
          "prob": 40
        }
      ],
      "qualified70Plus": [
        {
          "ticker": "ARES",
          "name": "Ares Management",
          "sector": "Financials",
          "avgReturn": 9.39,
          "upYears": 13,
          "totalYears": 13,
          "prob": 100
        },
        {
          "ticker": "XYZ",
          "name": "Block, Inc.",
          "sector": "Financials",
          "avgReturn": 11.02,
          "upYears": 10,
          "totalYears": 11,
          "prob": 91
        },
        {
          "ticker": "AAPL",
          "name": "애플 (AAPL)",
          "sector": "빅테크·하드웨어",
          "avgReturn": 6.31,
          "upYears": 18,
          "totalYears": 20,
          "prob": 90
        },
        {
          "ticker": "RMD",
          "name": "ResMed",
          "sector": "Health Care",
          "avgReturn": 5.22,
          "upYears": 18,
          "totalYears": 20,
          "prob": 90
        },
        {
          "ticker": "ARE",
          "name": "Alexandria Real Estate Equities",
          "sector": "Real Estate",
          "avgReturn": 4.53,
          "upYears": 18,
          "totalYears": 20,
          "prob": 90
        },
        {
          "ticker": "TJX",
          "name": "TJX (TJX)",
          "sector": "유통",
          "avgReturn": 3.51,
          "upYears": 18,
          "totalYears": 20,
          "prob": 90
        },
        {
          "ticker": "KKR",
          "name": "KKR (KKR)",
          "sector": "사모펀드·운용",
          "avgReturn": 7.14,
          "upYears": 14,
          "totalYears": 16,
          "prob": 88
        },
        {
          "ticker": "MPC",
          "name": "마라톤페트롤리엄 (MPC)",
          "sector": "정유",
          "avgReturn": 5.73,
          "upYears": 14,
          "totalYears": 16,
          "prob": 88
        },
        {
          "ticker": "IQV",
          "name": "IQVIA",
          "sector": "Health Care",
          "avgReturn": 9.54,
          "upYears": 12,
          "totalYears": 14,
          "prob": 86
        },
        {
          "ticker": "ZTS",
          "name": "조에티스 (ZTS)",
          "sector": "동물의약품",
          "avgReturn": 3.37,
          "upYears": 12,
          "totalYears": 14,
          "prob": 86
        },
        {
          "ticker": "TMO",
          "name": "써모피셔 (TMO)",
          "sector": "바이오장비",
          "avgReturn": 5.91,
          "upYears": 17,
          "totalYears": 20,
          "prob": 85
        },
        {
          "ticker": "APD",
          "name": "에어프로덕츠 (APD)",
          "sector": "산업가스",
          "avgReturn": 4.71,
          "upYears": 17,
          "totalYears": 20,
          "prob": 85
        },
        {
          "ticker": "WELL",
          "name": "Welltower",
          "sector": "Real Estate",
          "avgReturn": 3.84,
          "upYears": 17,
          "totalYears": 20,
          "prob": 85
        },
        {
          "ticker": "MA",
          "name": "마스터카드 (MA)",
          "sector": "결제·핀테크",
          "avgReturn": 3.74,
          "upYears": 17,
          "totalYears": 20,
          "prob": 85
        },
        {
          "ticker": "CASY",
          "name": "Casey's",
          "sector": "Consumer Staples",
          "avgReturn": 3.42,
          "upYears": 17,
          "totalYears": 20,
          "prob": 85
        },
        {
          "ticker": "SJM",
          "name": "J.M. Smucker Company (The)",
          "sector": "Consumer Staples",
          "avgReturn": 2.89,
          "upYears": 17,
          "totalYears": 20,
          "prob": 85
        },
        {
          "ticker": "PEP",
          "name": "펩시코 (PEP)",
          "sector": "식음료",
          "avgReturn": 2.3,
          "upYears": 17,
          "totalYears": 20,
          "prob": 85
        },
        {
          "ticker": "CPAY",
          "name": "Corpay",
          "sector": "Financials",
          "avgReturn": 3.57,
          "upYears": 13,
          "totalYears": 16,
          "prob": 81
        },
        {
          "ticker": "AMGN",
          "name": "암젠 (AMGN)",
          "sector": "바이오",
          "avgReturn": 6.75,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "AMZN",
          "name": "아마존 (AMZN)",
          "sector": "이커머스·클라우드",
          "avgReturn": 6.65,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "FITB",
          "name": "Fifth Third Bancorp",
          "sector": "Financials",
          "avgReturn": 5.97,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "GOOG",
          "name": "Alphabet Inc. (Class C)",
          "sector": "Communication Services",
          "avgReturn": 5.88,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "CTAS",
          "name": "Cintas",
          "sector": "Industrials",
          "avgReturn": 5.76,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "CF",
          "name": "CF Industries",
          "sector": "Materials",
          "avgReturn": 5.68,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "NDAQ",
          "name": "Nasdaq, Inc.",
          "sector": "Financials",
          "avgReturn": 5.59,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "IDXX",
          "name": "Idexx Laboratories",
          "sector": "Health Care",
          "avgReturn": 5.11,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "TGT",
          "name": "타겟 (TGT)",
          "sector": "유통",
          "avgReturn": 4.8,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "GS",
          "name": "골드만삭스 (GS)",
          "sector": "투자은행",
          "avgReturn": 4.47,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "MCO",
          "name": "무디스 (MCO)",
          "sector": "신용평가",
          "avgReturn": 4.43,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "COF",
          "name": "Capital One",
          "sector": "Financials",
          "avgReturn": 4.01,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "BXP",
          "name": "BXP, Inc.",
          "sector": "Real Estate",
          "avgReturn": 4.0,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "JPM",
          "name": "JP모건 체이스 (JPM)",
          "sector": "금융",
          "avgReturn": 3.94,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "PAYX",
          "name": "Paychex",
          "sector": "Industrials",
          "avgReturn": 3.83,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "HPQ",
          "name": "HP Inc.",
          "sector": "Information Technology",
          "avgReturn": 3.75,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "ABT",
          "name": "애보트 (ABT)",
          "sector": "의료기기",
          "avgReturn": 3.25,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "FISV",
          "name": "Fiserv",
          "sector": "Financials",
          "avgReturn": 3.2,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "FRT",
          "name": "Federal Realty Investment Trust",
          "sector": "Real Estate",
          "avgReturn": 3.09,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "SPG",
          "name": "사이먼프로퍼티 (SPG)",
          "sector": "리츠·부동산",
          "avgReturn": 2.81,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "ATO",
          "name": "Atmos Energy",
          "sector": "Utilities",
          "avgReturn": 2.57,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "ESS",
          "name": "Essex Property Trust",
          "sector": "Real Estate",
          "avgReturn": 2.56,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "MDT",
          "name": "Medtronic",
          "sector": "Health Care",
          "avgReturn": 2.23,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "CDW",
          "name": "CDW Corporation",
          "sector": "Information Technology",
          "avgReturn": 4.07,
          "upYears": 11,
          "totalYears": 14,
          "prob": 79
        },
        {
          "ticker": "LYB",
          "name": "LyondellBasell",
          "sector": "Materials",
          "avgReturn": 2.96,
          "upYears": 13,
          "totalYears": 17,
          "prob": 76
        },
        {
          "ticker": "REGN",
          "name": "리제네론 (REGN)",
          "sector": "바이오",
          "avgReturn": 8.39,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "EBAY",
          "name": "eBay Inc.",
          "sector": "Consumer Discretionary",
          "avgReturn": 6.04,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "GOOGL",
          "name": "알파벳 A (GOOGL)",
          "sector": "인터넷·AI",
          "avgReturn": 6.02,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "PKG",
          "name": "Packaging Corporation of America",
          "sector": "Materials",
          "avgReturn": 5.74,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "DHI",
          "name": "D. R. Horton",
          "sector": "Consumer Discretionary",
          "avgReturn": 4.89,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "CTSH",
          "name": "Cognizant",
          "sector": "Information Technology",
          "avgReturn": 4.81,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "BLK",
          "name": "블랙록 (BLK)",
          "sector": "자산운용",
          "avgReturn": 4.75,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "NSC",
          "name": "Norfolk Southern",
          "sector": "Industrials",
          "avgReturn": 4.74,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "USB",
          "name": "U.S. Bancorp",
          "sector": "Financials",
          "avgReturn": 4.38,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "WAB",
          "name": "Wabtec",
          "sector": "Industrials",
          "avgReturn": 4.2,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "SHOP",
          "name": "쇼피파이 (SHOP)",
          "sector": "이커머스 SW",
          "avgReturn": 4.16,
          "upYears": 9,
          "totalYears": 12,
          "prob": 75
        },
        {
          "ticker": "UNP",
          "name": "유니온퍼시픽 (UNP)",
          "sector": "철도·물류",
          "avgReturn": 4.02,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "SPGI",
          "name": "S&P 글로벌 (SPGI)",
          "sector": "금융데이터",
          "avgReturn": 3.98,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "ADP",
          "name": "Automatic Data Processing",
          "sector": "Industrials",
          "avgReturn": 3.87,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "ON",
          "name": "ON Semiconductor",
          "sector": "Information Technology",
          "avgReturn": 3.59,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "ADBE",
          "name": "어도비 (ADBE)",
          "sector": "소프트웨어",
          "avgReturn": 3.43,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "KIM",
          "name": "Kimco Realty",
          "sector": "Real Estate",
          "avgReturn": 3.39,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "BDX",
          "name": "Becton Dickinson",
          "sector": "Health Care",
          "avgReturn": 3.07,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "O",
          "name": "리얼티인컴 (O)",
          "sector": "리츠·배당",
          "avgReturn": 2.98,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "ITW",
          "name": "일리노이툴웍스 (ITW)",
          "sector": "산업재",
          "avgReturn": 2.74,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "COST",
          "name": "코스트코 (COST)",
          "sector": "유통·소비재",
          "avgReturn": 2.64,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "AMT",
          "name": "아메리칸타워 (AMT)",
          "sector": "인프라리츠",
          "avgReturn": 2.57,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "CPT",
          "name": "Camden Property Trust",
          "sector": "Real Estate",
          "avgReturn": 2.56,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "WEC",
          "name": "WEC에너지 (WEC)",
          "sector": "전력·유틸리티",
          "avgReturn": 2.55,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "IT",
          "name": "Gartner",
          "sector": "Information Technology",
          "avgReturn": 2.47,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "CSCO",
          "name": "시스코 (CSCO)",
          "sector": "네트워크·통신",
          "avgReturn": 2.46,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "WMT",
          "name": "월마트 (WMT)",
          "sector": "유통·필수소비재",
          "avgReturn": 2.43,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "PH",
          "name": "파커하니핀 (PH)",
          "sector": "산업재",
          "avgReturn": 2.26,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "SNPS",
          "name": "시놉시스 (SNPS)",
          "sector": "반도체 EDA",
          "avgReturn": 2.22,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "EXPD",
          "name": "Expeditors International",
          "sector": "Industrials",
          "avgReturn": 2.15,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "JKHY",
          "name": "Jack Henry & Associates",
          "sector": "Financials",
          "avgReturn": 2.12,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "ICE",
          "name": "인터컨티넨탈익스체인지 (ICE)",
          "sector": "거래소",
          "avgReturn": 0.84,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "MELI",
          "name": "메르카도리브레 (MELI)",
          "sector": "이커머스·핀테크",
          "avgReturn": 5.08,
          "upYears": 14,
          "totalYears": 19,
          "prob": 74
        },
        {
          "ticker": "PM",
          "name": "필립모리스 (PM)",
          "sector": "필수소비재",
          "avgReturn": 3.69,
          "upYears": 14,
          "totalYears": 19,
          "prob": 74
        },
        {
          "ticker": "AWK",
          "name": "아메리칸워터웍스 (AWK)",
          "sector": "수자원·유틸리티",
          "avgReturn": 2.8,
          "upYears": 14,
          "totalYears": 19,
          "prob": 74
        },
        {
          "ticker": "V",
          "name": "비자 (V)",
          "sector": "결제·핀테크",
          "avgReturn": 2.31,
          "upYears": 14,
          "totalYears": 19,
          "prob": 74
        },
        {
          "ticker": "TWLO",
          "name": "Twilio",
          "sector": "Information Technology",
          "avgReturn": 3.82,
          "upYears": 8,
          "totalYears": 11,
          "prob": 73
        },
        {
          "ticker": "PSX",
          "name": "필립스66 (PSX)",
          "sector": "정유·화학",
          "avgReturn": 3.77,
          "upYears": 11,
          "totalYears": 15,
          "prob": 73
        },
        {
          "ticker": "NOW",
          "name": "서비스나우 (NOW)",
          "sector": "엔터프라이즈 SW",
          "avgReturn": 3.53,
          "upYears": 11,
          "totalYears": 15,
          "prob": 73
        },
        {
          "ticker": "HPE",
          "name": "Hewlett Packard Enterprise",
          "sector": "Information Technology",
          "avgReturn": 3.21,
          "upYears": 8,
          "totalYears": 11,
          "prob": 73
        },
        {
          "ticker": "GNRC",
          "name": "Generac",
          "sector": "Industrials",
          "avgReturn": 6.29,
          "upYears": 12,
          "totalYears": 17,
          "prob": 71
        },
        {
          "ticker": "CHTR",
          "name": "Charter Communications",
          "sector": "Communication Services",
          "avgReturn": 3.06,
          "upYears": 12,
          "totalYears": 17,
          "prob": 71
        },
        {
          "ticker": "VRSK",
          "name": "Verisk Analytics",
          "sector": "Industrials",
          "avgReturn": 3.05,
          "upYears": 12,
          "totalYears": 17,
          "prob": 71
        },
        {
          "ticker": "FTNT",
          "name": "포티넷 (FTNT)",
          "sector": "보안",
          "avgReturn": 3.01,
          "upYears": 12,
          "totalYears": 17,
          "prob": 71
        },
        {
          "ticker": "CVNA",
          "name": "Carvana",
          "sector": "Consumer Discretionary",
          "avgReturn": 16.06,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "ticker": "EXPE",
          "name": "Expedia Group",
          "sector": "Consumer Discretionary",
          "avgReturn": 6.91,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "FFIV",
          "name": "F5, Inc.",
          "sector": "Information Technology",
          "avgReturn": 5.65,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "CMI",
          "name": "Cummins",
          "sector": "Industrials",
          "avgReturn": 5.62,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "BX",
          "name": "블랙스톤 (BX)",
          "sector": "대체투자",
          "avgReturn": 5.55,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "WYNN",
          "name": "Wynn Resorts",
          "sector": "Consumer Discretionary",
          "avgReturn": 5.03,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "HUBB",
          "name": "Hubbell Incorporated",
          "sector": "Industrials",
          "avgReturn": 4.91,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "STT",
          "name": "State Street Corporation",
          "sector": "Financials",
          "avgReturn": 4.91,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "BKNG",
          "name": "부킹홀딩스 (BKNG)",
          "sector": "여행·플랫폼",
          "avgReturn": 4.57,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "SWKS",
          "name": "Skyworks Solutions",
          "sector": "Information Technology",
          "avgReturn": 4.39,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "IR",
          "name": "Ingersoll Rand",
          "sector": "Industrials",
          "avgReturn": 4.23,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "ticker": "TEL",
          "name": "TE Connectivity",
          "sector": "Information Technology",
          "avgReturn": 4.1,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "ROK",
          "name": "Rockwell Automation",
          "sector": "Industrials",
          "avgReturn": 4.08,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "ILMN",
          "name": "Illumina, Inc.",
          "sector": "Health Care",
          "avgReturn": 4.07,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "ORLY",
          "name": "오라일리오토 (ORLY)",
          "sector": "자동차부품",
          "avgReturn": 4.02,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "ACN",
          "name": "액센츄어 (ACN)",
          "sector": "IT컨설팅",
          "avgReturn": 3.91,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "PLD",
          "name": "프로로지스 (PLD)",
          "sector": "물류리츠",
          "avgReturn": 3.8,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "SNA",
          "name": "Snap-on",
          "sector": "Industrials",
          "avgReturn": 3.74,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "FICO",
          "name": "Fair Isaac",
          "sector": "Information Technology",
          "avgReturn": 3.66,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "MSI",
          "name": "Motorola Solutions",
          "sector": "Information Technology",
          "avgReturn": 3.56,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "DHR",
          "name": "다나허 (DHR)",
          "sector": "생명과학",
          "avgReturn": 3.42,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "FDS",
          "name": "FactSet",
          "sector": "Financials",
          "avgReturn": 3.4,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "JCI",
          "name": "Johnson Controls",
          "sector": "Industrials",
          "avgReturn": 3.27,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "VTR",
          "name": "Ventas",
          "sector": "Real Estate",
          "avgReturn": 3.25,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "JBL",
          "name": "Jabil",
          "sector": "Information Technology",
          "avgReturn": 3.24,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "OKTA",
          "name": "Okta, Inc.",
          "sector": "Information Technology",
          "avgReturn": 3.23,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "ticker": "EMR",
          "name": "에머슨일렉트릭 (EMR)",
          "sector": "자동화·산업재",
          "avgReturn": 3.2,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "SBUX",
          "name": "스타벅스 (SBUX)",
          "sector": "외식·소비재",
          "avgReturn": 3.16,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "SBAC",
          "name": "SBA Communications",
          "sector": "Real Estate",
          "avgReturn": 3.11,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "WFC",
          "name": "웰스파고 (WFC)",
          "sector": "금융",
          "avgReturn": 3.03,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "STE",
          "name": "Steris",
          "sector": "Health Care",
          "avgReturn": 3.03,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "MDLZ",
          "name": "몬델리즈 (MDLZ)",
          "sector": "식품",
          "avgReturn": 3.01,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "GPN",
          "name": "Global Payments",
          "sector": "Financials",
          "avgReturn": 3.01,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "CSX",
          "name": "CSX Corporation",
          "sector": "Industrials",
          "avgReturn": 2.97,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "CMCSA",
          "name": "컴캐스트 (CMCSA)",
          "sector": "미디어·통신",
          "avgReturn": 2.95,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "XEL",
          "name": "엑셀에너지 (XEL)",
          "sector": "전력·유틸리티",
          "avgReturn": 2.94,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "TECH",
          "name": "Bio-Techne",
          "sector": "Health Care",
          "avgReturn": 2.94,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "EFX",
          "name": "Equifax",
          "sector": "Industrials",
          "avgReturn": 2.9,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "GL",
          "name": "Globe Life",
          "sector": "Financials",
          "avgReturn": 2.79,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "PCAR",
          "name": "Paccar",
          "sector": "Industrials",
          "avgReturn": 2.76,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "AEE",
          "name": "Ameren",
          "sector": "Utilities",
          "avgReturn": 2.75,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "GD",
          "name": "제너럴다이내믹스 (GD)",
          "sector": "방위산업",
          "avgReturn": 2.69,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "ES",
          "name": "에버소스 (ES)",
          "sector": "전력·유틸리티",
          "avgReturn": 2.66,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "C",
          "name": "씨티그룹 (C)",
          "sector": "금융",
          "avgReturn": 2.6,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "AFL",
          "name": "Aflac",
          "sector": "Financials",
          "avgReturn": 2.57,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "CMG",
          "name": "치폴레 (CMG)",
          "sector": "외식",
          "avgReturn": 2.54,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "ED",
          "name": "콘솔리데이티드에디슨 (ED)",
          "sector": "전력·유틸리티",
          "avgReturn": 2.47,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "PNC",
          "name": "PNC Financial Services",
          "sector": "Financials",
          "avgReturn": 2.38,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "SO",
          "name": "서던컴퍼니 (SO)",
          "sector": "전력·유틸리티",
          "avgReturn": 2.32,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "HD",
          "name": "홈디포 (HD)",
          "sector": "유통·건자재",
          "avgReturn": 2.13,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "KO",
          "name": "코카콜라 (KO)",
          "sector": "식음료",
          "avgReturn": 2.03,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "LNT",
          "name": "Alliant Energy",
          "sector": "Utilities",
          "avgReturn": 1.9,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "VMRK",
          "name": "Vivmark Residential",
          "sector": "Real Estate",
          "avgReturn": 1.85,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "REG",
          "name": "Regency Centers",
          "sector": "Real Estate",
          "avgReturn": 1.62,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "VRTX",
          "name": "버텍스파마 (VRTX)",
          "sector": "바이오",
          "avgReturn": 1.57,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "AIZ",
          "name": "Assurant",
          "sector": "Financials",
          "avgReturn": 1.56,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "D",
          "name": "도미니언에너지 (D)",
          "sector": "전력·유틸리티",
          "avgReturn": 1.41,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "BRO",
          "name": "Brown & Brown",
          "sector": "Financials",
          "avgReturn": 1.39,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "FIS",
          "name": "Fidelity National Information Services",
          "sector": "Financials",
          "avgReturn": 1.36,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "CNP",
          "name": "CenterPoint Energy",
          "sector": "Utilities",
          "avgReturn": 1.34,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "MCD",
          "name": "맥도날드 (MCD)",
          "sector": "외식·소비재",
          "avgReturn": 1.29,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "YUM",
          "name": "Yum! Brands",
          "sector": "Consumer Discretionary",
          "avgReturn": 1.23,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "FE",
          "name": "FirstEnergy",
          "sector": "Utilities",
          "avgReturn": 0.37,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        }
      ]
    },
    "8": {
      "rank": 11,
      "avgReturn": -0.34,
      "upCount": 16,
      "totalYears": 29,
      "oddAvg": -1.11,
      "evenAvg": 0.37,
      "title": "여름 휴가철 거래량 감소 구간",
      "summary": "거래량 축소와 잭슨홀 미팅 등 매크로 이벤트로 단기 변동성이 확대되기 쉬운 달.",
      "top10": [
        {
          "ticker": "WDAY",
          "name": "워크데이 (WDAY)",
          "sector": "엔터프라이즈 SW",
          "avgReturn": 8.12,
          "upYears": 12,
          "totalYears": 14,
          "prob": 86
        },
        {
          "ticker": "NVDA",
          "name": "엔비디아 (NVDA)",
          "sector": "반도체",
          "avgReturn": 6.18,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "SHOP",
          "name": "쇼피파이 (SHOP)",
          "sector": "이커머스 SW",
          "avgReturn": 6.51,
          "upYears": 9,
          "totalYears": 12,
          "prob": 75
        },
        {
          "ticker": "PODD",
          "name": "Insulet Corporation",
          "sector": "Health Care",
          "avgReturn": 6.24,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "BR",
          "name": "Broadridge Financial Solutions",
          "sector": "Industrials",
          "avgReturn": 4.91,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "NFLX",
          "name": "넷플릭스 (NFLX)",
          "sector": "미디어·스트리밍",
          "avgReturn": 4.41,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "KEYS",
          "name": "Keysight Technologies",
          "sector": "Information Technology",
          "avgReturn": 2.76,
          "upYears": 9,
          "totalYears": 12,
          "prob": 75
        },
        {
          "ticker": "TJX",
          "name": "TJX (TJX)",
          "sector": "유통",
          "avgReturn": 2.69,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "BRO",
          "name": "Brown & Brown",
          "sector": "Financials",
          "avgReturn": 2.12,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "NDAQ",
          "name": "Nasdaq, Inc.",
          "sector": "Financials",
          "avgReturn": 1.87,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        }
      ],
      "bottom10": [
        {
          "ticker": "F",
          "name": "포드 (F)",
          "sector": "자동차",
          "avgReturn": -3.87,
          "upYears": 6,
          "totalYears": 20,
          "prob": 30
        },
        {
          "ticker": "AMAT",
          "name": "어플라이드머티리얼즈 (AMAT)",
          "sector": "반도체장비",
          "avgReturn": -3.26,
          "upYears": 6,
          "totalYears": 20,
          "prob": 30
        },
        {
          "ticker": "CSX",
          "name": "CSX Corporation",
          "sector": "Industrials",
          "avgReturn": -2.92,
          "upYears": 6,
          "totalYears": 20,
          "prob": 30
        },
        {
          "ticker": "TROW",
          "name": "T. Rowe Price",
          "sector": "Financials",
          "avgReturn": -2.13,
          "upYears": 6,
          "totalYears": 20,
          "prob": 30
        },
        {
          "ticker": "KLAC",
          "name": "KLA (KLAC)",
          "sector": "반도체장비",
          "avgReturn": -2.07,
          "upYears": 6,
          "totalYears": 20,
          "prob": 30
        },
        {
          "ticker": "HAL",
          "name": "할리버튼 (HAL)",
          "sector": "에너지장비",
          "avgReturn": -2.0,
          "upYears": 6,
          "totalYears": 20,
          "prob": 30
        },
        {
          "ticker": "NUE",
          "name": "뉴코 (NUE)",
          "sector": "철강",
          "avgReturn": -1.73,
          "upYears": 6,
          "totalYears": 20,
          "prob": 30
        },
        {
          "ticker": "IBM",
          "name": "IBM (IBM)",
          "sector": "IT·클라우드",
          "avgReturn": -1.69,
          "upYears": 6,
          "totalYears": 20,
          "prob": 30
        },
        {
          "ticker": "EXC",
          "name": "엑셀론 (EXC)",
          "sector": "전력·유틸리티",
          "avgReturn": -1.55,
          "upYears": 6,
          "totalYears": 20,
          "prob": 30
        },
        {
          "ticker": "CVX",
          "name": "셰브론 (CVX)",
          "sector": "에너지",
          "avgReturn": -1.51,
          "upYears": 6,
          "totalYears": 20,
          "prob": 30
        }
      ],
      "qualified70Plus": [
        {
          "ticker": "WDAY",
          "name": "워크데이 (WDAY)",
          "sector": "엔터프라이즈 SW",
          "avgReturn": 8.12,
          "upYears": 12,
          "totalYears": 14,
          "prob": 86
        },
        {
          "ticker": "NVDA",
          "name": "엔비디아 (NVDA)",
          "sector": "반도체",
          "avgReturn": 6.18,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "SHOP",
          "name": "쇼피파이 (SHOP)",
          "sector": "이커머스 SW",
          "avgReturn": 6.51,
          "upYears": 9,
          "totalYears": 12,
          "prob": 75
        },
        {
          "ticker": "PODD",
          "name": "Insulet Corporation",
          "sector": "Health Care",
          "avgReturn": 6.24,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "BR",
          "name": "Broadridge Financial Solutions",
          "sector": "Industrials",
          "avgReturn": 4.91,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "NFLX",
          "name": "넷플릭스 (NFLX)",
          "sector": "미디어·스트리밍",
          "avgReturn": 4.41,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "KEYS",
          "name": "Keysight Technologies",
          "sector": "Information Technology",
          "avgReturn": 2.76,
          "upYears": 9,
          "totalYears": 12,
          "prob": 75
        },
        {
          "ticker": "TJX",
          "name": "TJX (TJX)",
          "sector": "유통",
          "avgReturn": 2.69,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "BRO",
          "name": "Brown & Brown",
          "sector": "Financials",
          "avgReturn": 2.12,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "NDAQ",
          "name": "Nasdaq, Inc.",
          "sector": "Financials",
          "avgReturn": 1.87,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "CINF",
          "name": "Cincinnati Financial",
          "sector": "Financials",
          "avgReturn": 1.45,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "MELI",
          "name": "메르카도리브레 (MELI)",
          "sector": "이커머스·핀테크",
          "avgReturn": 3.92,
          "upYears": 14,
          "totalYears": 19,
          "prob": 74
        },
        {
          "ticker": "P",
          "name": "Everpure",
          "sector": "Information Technology",
          "avgReturn": 9.78,
          "upYears": 8,
          "totalYears": 11,
          "prob": 73
        },
        {
          "ticker": "PANW",
          "name": "팔로알토네트웍스 (PANW)",
          "sector": "사이버보안",
          "avgReturn": 4.55,
          "upYears": 11,
          "totalYears": 15,
          "prob": 73
        },
        {
          "ticker": "FTV",
          "name": "Fortive",
          "sector": "Industrials",
          "avgReturn": 1.27,
          "upYears": 8,
          "totalYears": 11,
          "prob": 73
        },
        {
          "ticker": "ZTS",
          "name": "조에티스 (ZTS)",
          "sector": "동물의약품",
          "avgReturn": 0.91,
          "upYears": 10,
          "totalYears": 14,
          "prob": 71
        },
        {
          "ticker": "CVNA",
          "name": "Carvana",
          "sector": "Consumer Discretionary",
          "avgReturn": 15.01,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "ticker": "DXCM",
          "name": "Dexcom",
          "sector": "Health Care",
          "avgReturn": 7.7,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "SNPS",
          "name": "시놉시스 (SNPS)",
          "sector": "반도체 EDA",
          "avgReturn": 4.23,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "HUM",
          "name": "Humana",
          "sector": "Health Care",
          "avgReturn": 3.66,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "AAPL",
          "name": "애플 (AAPL)",
          "sector": "빅테크·하드웨어",
          "avgReturn": 3.58,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "ACGL",
          "name": "Arch Capital Group",
          "sector": "Financials",
          "avgReturn": 2.46,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "DELL",
          "name": "Dell Technologies",
          "sector": "Information Technology",
          "avgReturn": 2.39,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "ticker": "TRMB",
          "name": "Trimble Inc.",
          "sector": "Information Technology",
          "avgReturn": 2.17,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "ECL",
          "name": "이콜랩 (ECL)",
          "sector": "화학·수처리",
          "avgReturn": 1.93,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "CHRW",
          "name": "C.H. Robinson",
          "sector": "Industrials",
          "avgReturn": 1.72,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "WELL",
          "name": "Welltower",
          "sector": "Real Estate",
          "avgReturn": 1.49,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "ADP",
          "name": "Automatic Data Processing",
          "sector": "Industrials",
          "avgReturn": 1.36,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "IRM",
          "name": "Iron Mountain",
          "sector": "Real Estate",
          "avgReturn": 1.2,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "EG",
          "name": "Everest Group",
          "sector": "Financials",
          "avgReturn": 0.97,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "SPGI",
          "name": "S&P 글로벌 (SPGI)",
          "sector": "금융데이터",
          "avgReturn": 0.19,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        }
      ]
    },
    "9": {
      "rank": 12,
      "avgReturn": -1.01,
      "upCount": 15,
      "totalYears": 29,
      "oddAvg": -0.92,
      "evenAvg": -1.1,
      "title": "9월 효과(September Effect)",
      "summary": "미국 증시 역사상 연중 평균 수익률이 가장 부진한 달로 리스크 관리가 최우선인 구간.",
      "top10": [
        {
          "ticker": "DELL",
          "name": "Dell Technologies",
          "sector": "Information Technology",
          "avgReturn": 4.79,
          "upYears": 10,
          "totalYears": 11,
          "prob": 91
        },
        {
          "ticker": "AIZ",
          "name": "Assurant",
          "sector": "Financials",
          "avgReturn": 1.1,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "ULTA",
          "name": "Ulta Beauty",
          "sector": "Consumer Discretionary",
          "avgReturn": 8.61,
          "upYears": 14,
          "totalYears": 19,
          "prob": 74
        },
        {
          "ticker": "VST",
          "name": "비스트라 (VST)",
          "sector": "전력·에너지",
          "avgReturn": 4.37,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "ticker": "ALL",
          "name": "Allstate",
          "sector": "Financials",
          "avgReturn": 1.14,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "ROST",
          "name": "Ross Stores",
          "sector": "Consumer Discretionary",
          "avgReturn": 0.67,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "GLW",
          "name": "Corning Inc.",
          "sector": "Information Technology",
          "avgReturn": 0.51,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        }
      ],
      "bottom10": [
        {
          "ticker": "INVH",
          "name": "Invitation Homes",
          "sector": "Real Estate",
          "avgReturn": -4.35,
          "upYears": 1,
          "totalYears": 10,
          "prob": 10
        },
        {
          "ticker": "AMCR",
          "name": "Amcor",
          "sector": "Materials",
          "avgReturn": -2.45,
          "upYears": 3,
          "totalYears": 15,
          "prob": 20
        },
        {
          "ticker": "WDAY",
          "name": "워크데이 (WDAY)",
          "sector": "엔터프라이즈 SW",
          "avgReturn": -3.12,
          "upYears": 3,
          "totalYears": 14,
          "prob": 21
        },
        {
          "ticker": "VEEV",
          "name": "Veeva Systems",
          "sector": "Health Care",
          "avgReturn": -2.35,
          "upYears": 3,
          "totalYears": 13,
          "prob": 23
        },
        {
          "ticker": "LII",
          "name": "Lennox International",
          "sector": "Industrials",
          "avgReturn": -3.4,
          "upYears": 5,
          "totalYears": 20,
          "prob": 25
        },
        {
          "ticker": "KHC",
          "name": "Kraft Heinz",
          "sector": "Consumer Staples",
          "avgReturn": -3.39,
          "upYears": 3,
          "totalYears": 12,
          "prob": 25
        },
        {
          "ticker": "ARE",
          "name": "Alexandria Real Estate Equities",
          "sector": "Real Estate",
          "avgReturn": -2.9,
          "upYears": 5,
          "totalYears": 20,
          "prob": 25
        },
        {
          "ticker": "BRO",
          "name": "Brown & Brown",
          "sector": "Financials",
          "avgReturn": -2.27,
          "upYears": 5,
          "totalYears": 20,
          "prob": 25
        },
        {
          "ticker": "PPL",
          "name": "PPL Corporation",
          "sector": "Utilities",
          "avgReturn": -2.14,
          "upYears": 5,
          "totalYears": 20,
          "prob": 25
        },
        {
          "ticker": "KEY",
          "name": "KeyCorp",
          "sector": "Financials",
          "avgReturn": -1.38,
          "upYears": 5,
          "totalYears": 20,
          "prob": 25
        }
      ],
      "qualified70Plus": [
        {
          "ticker": "DELL",
          "name": "Dell Technologies",
          "sector": "Information Technology",
          "avgReturn": 4.79,
          "upYears": 10,
          "totalYears": 11,
          "prob": 91
        },
        {
          "ticker": "AIZ",
          "name": "Assurant",
          "sector": "Financials",
          "avgReturn": 1.1,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "ULTA",
          "name": "Ulta Beauty",
          "sector": "Consumer Discretionary",
          "avgReturn": 8.61,
          "upYears": 14,
          "totalYears": 19,
          "prob": 74
        },
        {
          "ticker": "VST",
          "name": "비스트라 (VST)",
          "sector": "전력·에너지",
          "avgReturn": 4.37,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "ticker": "ALL",
          "name": "Allstate",
          "sector": "Financials",
          "avgReturn": 1.14,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "ROST",
          "name": "Ross Stores",
          "sector": "Consumer Discretionary",
          "avgReturn": 0.67,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "GLW",
          "name": "Corning Inc.",
          "sector": "Information Technology",
          "avgReturn": 0.51,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        }
      ]
    },
    "10": {
      "rank": 3,
      "avgReturn": 1.61,
      "upCount": 18,
      "totalYears": 29,
      "oddAvg": 3.29,
      "evenAvg": 0.03,
      "title": "핼러윈 전략 매수 진입기",
      "summary": "9~10월 초 변동성을 소화한 뒤 연말 강세장(11~4월)을 겨냥한 저점 매수 기회.",
      "top10": [
        {
          "ticker": "MPC",
          "name": "마라톤페트롤리엄 (MPC)",
          "sector": "정유",
          "avgReturn": 5.82,
          "upYears": 14,
          "totalYears": 16,
          "prob": 88
        },
        {
          "ticker": "HII",
          "name": "Huntington Ingalls Industries",
          "sector": "Industrials",
          "avgReturn": 4.65,
          "upYears": 14,
          "totalYears": 16,
          "prob": 88
        },
        {
          "ticker": "XEL",
          "name": "엑셀에너지 (XEL)",
          "sector": "전력·유틸리티",
          "avgReturn": 2.26,
          "upYears": 17,
          "totalYears": 20,
          "prob": 85
        },
        {
          "ticker": "STLD",
          "name": "스틸다이내믹스 (STLD)",
          "sector": "철강",
          "avgReturn": 5.87,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "ETR",
          "name": "Entergy",
          "sector": "Utilities",
          "avgReturn": 3.97,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "RJF",
          "name": "Raymond James Financial",
          "sector": "Financials",
          "avgReturn": 3.75,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "AEP",
          "name": "아메리칸일렉트릭파워 (AEP)",
          "sector": "전력·유틸리티",
          "avgReturn": 2.72,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "DE",
          "name": "디어앤컴퍼니 (DE)",
          "sector": "농기계",
          "avgReturn": 2.55,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "APH",
          "name": "Amphenol",
          "sector": "Information Technology",
          "avgReturn": 2.47,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "CMS",
          "name": "CMS Energy",
          "sector": "Utilities",
          "avgReturn": 1.42,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        }
      ],
      "bottom10": [
        {
          "ticker": "MCHP",
          "name": "Microchip Technology",
          "sector": "Information Technology",
          "avgReturn": -2.66,
          "upYears": 5,
          "totalYears": 20,
          "prob": 25
        },
        {
          "ticker": "CVNA",
          "name": "Carvana",
          "sector": "Consumer Discretionary",
          "avgReturn": -7.42,
          "upYears": 3,
          "totalYears": 10,
          "prob": 30
        },
        {
          "ticker": "NEM",
          "name": "뉴몬트 (NEM)",
          "sector": "금광업",
          "avgReturn": -2.67,
          "upYears": 6,
          "totalYears": 20,
          "prob": 30
        },
        {
          "ticker": "EBAY",
          "name": "eBay Inc.",
          "sector": "Consumer Discretionary",
          "avgReturn": -2.67,
          "upYears": 6,
          "totalYears": 20,
          "prob": 30
        },
        {
          "ticker": "INVH",
          "name": "Invitation Homes",
          "sector": "Real Estate",
          "avgReturn": -2.6,
          "upYears": 3,
          "totalYears": 10,
          "prob": 30
        },
        {
          "ticker": "CMG",
          "name": "치폴레 (CMG)",
          "sector": "외식",
          "avgReturn": -2.11,
          "upYears": 6,
          "totalYears": 20,
          "prob": 30
        },
        {
          "ticker": "MELI",
          "name": "메르카도리브레 (MELI)",
          "sector": "이커머스·핀테크",
          "avgReturn": -0.15,
          "upYears": 6,
          "totalYears": 20,
          "prob": 30
        },
        {
          "ticker": "KMI",
          "name": "킨더모건 (KMI)",
          "sector": "에너지인프라",
          "avgReturn": -0.1,
          "upYears": 5,
          "totalYears": 16,
          "prob": 31
        },
        {
          "ticker": "META",
          "name": "메타 (META)",
          "sector": "소셜·AI",
          "avgReturn": -3.63,
          "upYears": 5,
          "totalYears": 15,
          "prob": 33
        },
        {
          "ticker": "AMD",
          "name": "AMD (AMD)",
          "sector": "반도체",
          "avgReturn": -4.09,
          "upYears": 7,
          "totalYears": 20,
          "prob": 35
        }
      ],
      "qualified70Plus": [
        {
          "ticker": "MPC",
          "name": "마라톤페트롤리엄 (MPC)",
          "sector": "정유",
          "avgReturn": 5.82,
          "upYears": 14,
          "totalYears": 16,
          "prob": 88
        },
        {
          "ticker": "HII",
          "name": "Huntington Ingalls Industries",
          "sector": "Industrials",
          "avgReturn": 4.65,
          "upYears": 14,
          "totalYears": 16,
          "prob": 88
        },
        {
          "ticker": "XEL",
          "name": "엑셀에너지 (XEL)",
          "sector": "전력·유틸리티",
          "avgReturn": 2.26,
          "upYears": 17,
          "totalYears": 20,
          "prob": 85
        },
        {
          "ticker": "STLD",
          "name": "스틸다이내믹스 (STLD)",
          "sector": "철강",
          "avgReturn": 5.87,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "ETR",
          "name": "Entergy",
          "sector": "Utilities",
          "avgReturn": 3.97,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "RJF",
          "name": "Raymond James Financial",
          "sector": "Financials",
          "avgReturn": 3.75,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "AEP",
          "name": "아메리칸일렉트릭파워 (AEP)",
          "sector": "전력·유틸리티",
          "avgReturn": 2.72,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "DE",
          "name": "디어앤컴퍼니 (DE)",
          "sector": "농기계",
          "avgReturn": 2.55,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "APH",
          "name": "Amphenol",
          "sector": "Information Technology",
          "avgReturn": 2.47,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "CMS",
          "name": "CMS Energy",
          "sector": "Utilities",
          "avgReturn": 1.42,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "PCG",
          "name": "PG&E (PCG)",
          "sector": "전력·유틸리티",
          "avgReturn": 1.37,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "V",
          "name": "비자 (V)",
          "sector": "결제·핀테크",
          "avgReturn": 3.53,
          "upYears": 15,
          "totalYears": 19,
          "prob": 79
        },
        {
          "ticker": "HLT",
          "name": "힐튼 (HLT)",
          "sector": "호텔·레저",
          "avgReturn": 3.03,
          "upYears": 10,
          "totalYears": 13,
          "prob": 77
        },
        {
          "ticker": "GM",
          "name": "제너럴모터스 (GM)",
          "sector": "자동차",
          "avgReturn": 8.27,
          "upYears": 12,
          "totalYears": 16,
          "prob": 75
        },
        {
          "ticker": "TRV",
          "name": "트래블러스 (TRV)",
          "sector": "손해보험",
          "avgReturn": 4.59,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "ODFL",
          "name": "Old Dominion",
          "sector": "Industrials",
          "avgReturn": 3.82,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "AXON",
          "name": "Axon Enterprise",
          "sector": "Industrials",
          "avgReturn": 3.81,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "KR",
          "name": "Kroger",
          "sector": "Consumer Staples",
          "avgReturn": 3.11,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "NEE",
          "name": "넥스트에라에너지 (NEE)",
          "sector": "유틸리티·신재생",
          "avgReturn": 2.99,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "CRM",
          "name": "세일즈포스 (CRM)",
          "sector": "클라우드·SW",
          "avgReturn": 2.51,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "DUK",
          "name": "듀크에너지 (DUK)",
          "sector": "전력·유틸리티",
          "avgReturn": 2.24,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "USB",
          "name": "U.S. Bancorp",
          "sector": "Financials",
          "avgReturn": 2.12,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "PNC",
          "name": "PNC Financial Services",
          "sector": "Financials",
          "avgReturn": 1.0,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "CBOE",
          "name": "Cboe Global Markets",
          "sector": "Financials",
          "avgReturn": 5.87,
          "upYears": 12,
          "totalYears": 17,
          "prob": 71
        },
        {
          "ticker": "GNRC",
          "name": "Generac",
          "sector": "Industrials",
          "avgReturn": 4.63,
          "upYears": 12,
          "totalYears": 17,
          "prob": 71
        },
        {
          "ticker": "MSTR",
          "name": "마이크로스트래티지 (MSTR)",
          "sector": "SW·비트코인",
          "avgReturn": 6.45,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "TYL",
          "name": "Tyler Technologies",
          "sector": "Information Technology",
          "avgReturn": 6.1,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "CB",
          "name": "처브 (CB)",
          "sector": "손해보험",
          "avgReturn": 4.45,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "AAPL",
          "name": "애플 (AAPL)",
          "sector": "빅테크·하드웨어",
          "avgReturn": 4.08,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "MSFT",
          "name": "마이크로소프트 (MSFT)",
          "sector": "소프트웨어·AI",
          "avgReturn": 4.01,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "ICE",
          "name": "인터컨티넨탈익스체인지 (ICE)",
          "sector": "거래소",
          "avgReturn": 3.94,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "MA",
          "name": "마스터카드 (MA)",
          "sector": "결제·핀테크",
          "avgReturn": 3.61,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "LDOS",
          "name": "Leidos",
          "sector": "Industrials",
          "avgReturn": 3.61,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "UNH",
          "name": "유나이티드헬스 (UNH)",
          "sector": "헬스케어",
          "avgReturn": 3.5,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "NDAQ",
          "name": "Nasdaq, Inc.",
          "sector": "Financials",
          "avgReturn": 3.44,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "ACGL",
          "name": "Arch Capital Group",
          "sector": "Financials",
          "avgReturn": 3.27,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "CPRT",
          "name": "Copart",
          "sector": "Industrials",
          "avgReturn": 3.26,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "EME",
          "name": "Emcor",
          "sector": "Industrials",
          "avgReturn": 3.15,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "MO",
          "name": "알트리아 (MO)",
          "sector": "필수소비재",
          "avgReturn": 3.13,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "WRB",
          "name": "W. R. Berkley Corporation",
          "sector": "Financials",
          "avgReturn": 3.12,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "BLK",
          "name": "블랙록 (BLK)",
          "sector": "자산운용",
          "avgReturn": 2.89,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "MS",
          "name": "모건스탠리 (MS)",
          "sector": "투자은행",
          "avgReturn": 2.88,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "FDX",
          "name": "페덱스 (FDX)",
          "sector": "물류",
          "avgReturn": 2.8,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "SNA",
          "name": "Snap-on",
          "sector": "Industrials",
          "avgReturn": 2.77,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "WFC",
          "name": "웰스파고 (WFC)",
          "sector": "금융",
          "avgReturn": 2.49,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "PH",
          "name": "파커하니핀 (PH)",
          "sector": "산업재",
          "avgReturn": 2.44,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "AMT",
          "name": "아메리칸타워 (AMT)",
          "sector": "인프라리츠",
          "avgReturn": 2.41,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "ED",
          "name": "콘솔리데이티드에디슨 (ED)",
          "sector": "전력·유틸리티",
          "avgReturn": 2.07,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "COF",
          "name": "Capital One",
          "sector": "Financials",
          "avgReturn": 2.07,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "SRE",
          "name": "셈프라 (SRE)",
          "sector": "에너지·유틸리티",
          "avgReturn": 2.03,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "COR",
          "name": "Cencora",
          "sector": "Health Care",
          "avgReturn": 1.95,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "EVRG",
          "name": "Evergy",
          "sector": "Utilities",
          "avgReturn": 1.88,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "AEE",
          "name": "Ameren",
          "sector": "Utilities",
          "avgReturn": 1.66,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "ETN",
          "name": "이튼 (ETN)",
          "sector": "전력기기",
          "avgReturn": 1.63,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "SO",
          "name": "서던컴퍼니 (SO)",
          "sector": "전력·유틸리티",
          "avgReturn": 1.52,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "DTE",
          "name": "DTE Energy",
          "sector": "Utilities",
          "avgReturn": 1.5,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "ES",
          "name": "에버소스 (ES)",
          "sector": "전력·유틸리티",
          "avgReturn": 1.49,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "PKG",
          "name": "Packaging Corporation of America",
          "sector": "Materials",
          "avgReturn": 1.49,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "TSM",
          "name": "TSMC (TSM)",
          "sector": "파운드리 반도체",
          "avgReturn": 1.47,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "FE",
          "name": "FirstEnergy",
          "sector": "Utilities",
          "avgReturn": 1.16,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "CNP",
          "name": "CenterPoint Energy",
          "sector": "Utilities",
          "avgReturn": 1.11,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "IFF",
          "name": "International Flavors & Fragrances",
          "sector": "Materials",
          "avgReturn": 0.99,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "TMO",
          "name": "써모피셔 (TMO)",
          "sector": "바이오장비",
          "avgReturn": 0.27,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "AIG",
          "name": "American International Group",
          "sector": "Financials",
          "avgReturn": 0.07,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "PRU",
          "name": "Prudential Financial",
          "sector": "Financials",
          "avgReturn": -0.34,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        }
      ]
    },
    "11": {
      "rank": 2,
      "avgReturn": 1.91,
      "upCount": 20,
      "totalYears": 29,
      "oddAvg": 2.16,
      "evenAvg": 1.68,
      "title": "추수감사절 & 연말 소비 랠리",
      "summary": "미국 대선·중간선거 이후 불확실성 해소와 연말 쇼핑 시즌으로 연중 최상위 강세를 보이는 달.",
      "top10": [
        {
          "ticker": "PH",
          "name": "파커하니핀 (PH)",
          "sector": "산업재",
          "avgReturn": 6.45,
          "upYears": 20,
          "totalYears": 20,
          "prob": 100
        },
        {
          "ticker": "COST",
          "name": "코스트코 (COST)",
          "sector": "유통·소비재",
          "avgReturn": 4.64,
          "upYears": 19,
          "totalYears": 20,
          "prob": 95
        },
        {
          "ticker": "DGX",
          "name": "Quest Diagnostics",
          "sector": "Health Care",
          "avgReturn": 2.93,
          "upYears": 19,
          "totalYears": 20,
          "prob": 95
        },
        {
          "ticker": "ALLE",
          "name": "Allegion",
          "sector": "Industrials",
          "avgReturn": 3.42,
          "upYears": 12,
          "totalYears": 13,
          "prob": 92
        },
        {
          "ticker": "FTV",
          "name": "Fortive",
          "sector": "Industrials",
          "avgReturn": 4.97,
          "upYears": 10,
          "totalYears": 11,
          "prob": 91
        },
        {
          "ticker": "IR",
          "name": "Ingersoll Rand",
          "sector": "Industrials",
          "avgReturn": 8.81,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "ticker": "VMC",
          "name": "벌컨머티리얼즈 (VMC)",
          "sector": "건자재",
          "avgReturn": 5.72,
          "upYears": 18,
          "totalYears": 20,
          "prob": 90
        },
        {
          "ticker": "SHW",
          "name": "셔윈윌리엄스 (SHW)",
          "sector": "화학·도료",
          "avgReturn": 5.33,
          "upYears": 18,
          "totalYears": 20,
          "prob": 90
        },
        {
          "ticker": "AFL",
          "name": "Aflac",
          "sector": "Financials",
          "avgReturn": 4.54,
          "upYears": 18,
          "totalYears": 20,
          "prob": 90
        },
        {
          "ticker": "IEX",
          "name": "IDEX Corporation",
          "sector": "Industrials",
          "avgReturn": 4.21,
          "upYears": 18,
          "totalYears": 20,
          "prob": 90
        }
      ],
      "bottom10": [
        {
          "ticker": "EQT",
          "name": "EQT Corporation",
          "sector": "Energy",
          "avgReturn": -0.9,
          "upYears": 6,
          "totalYears": 20,
          "prob": 30
        },
        {
          "ticker": "SWKS",
          "name": "Skyworks Solutions",
          "sector": "Information Technology",
          "avgReturn": -0.91,
          "upYears": 8,
          "totalYears": 20,
          "prob": 40
        },
        {
          "ticker": "WYNN",
          "name": "Wynn Resorts",
          "sector": "Consumer Discretionary",
          "avgReturn": 0.18,
          "upYears": 8,
          "totalYears": 20,
          "prob": 40
        },
        {
          "ticker": "AMT",
          "name": "아메리칸타워 (AMT)",
          "sector": "인프라리츠",
          "avgReturn": 0.52,
          "upYears": 8,
          "totalYears": 20,
          "prob": 40
        },
        {
          "ticker": "REG",
          "name": "Regency Centers",
          "sector": "Real Estate",
          "avgReturn": 0.54,
          "upYears": 8,
          "totalYears": 20,
          "prob": 40
        },
        {
          "ticker": "XOM",
          "name": "엑슨모빌 (XOM)",
          "sector": "에너지",
          "avgReturn": 0.56,
          "upYears": 8,
          "totalYears": 20,
          "prob": 40
        },
        {
          "ticker": "KLAC",
          "name": "KLA (KLAC)",
          "sector": "반도체장비",
          "avgReturn": 0.67,
          "upYears": 8,
          "totalYears": 20,
          "prob": 40
        },
        {
          "ticker": "COP",
          "name": "코노코필립스 (COP)",
          "sector": "에너지",
          "avgReturn": 0.93,
          "upYears": 8,
          "totalYears": 20,
          "prob": 40
        },
        {
          "ticker": "P",
          "name": "Everpure",
          "sector": "Information Technology",
          "avgReturn": -2.85,
          "upYears": 5,
          "totalYears": 12,
          "prob": 42
        },
        {
          "ticker": "NWSA",
          "name": "News Corp (Class A)",
          "sector": "Communication Services",
          "avgReturn": 2.61,
          "upYears": 6,
          "totalYears": 14,
          "prob": 43
        }
      ],
      "qualified70Plus": [
        {
          "ticker": "PH",
          "name": "파커하니핀 (PH)",
          "sector": "산업재",
          "avgReturn": 6.45,
          "upYears": 20,
          "totalYears": 20,
          "prob": 100
        },
        {
          "ticker": "COST",
          "name": "코스트코 (COST)",
          "sector": "유통·소비재",
          "avgReturn": 4.64,
          "upYears": 19,
          "totalYears": 20,
          "prob": 95
        },
        {
          "ticker": "DGX",
          "name": "Quest Diagnostics",
          "sector": "Health Care",
          "avgReturn": 2.93,
          "upYears": 19,
          "totalYears": 20,
          "prob": 95
        },
        {
          "ticker": "ALLE",
          "name": "Allegion",
          "sector": "Industrials",
          "avgReturn": 3.42,
          "upYears": 12,
          "totalYears": 13,
          "prob": 92
        },
        {
          "ticker": "FTV",
          "name": "Fortive",
          "sector": "Industrials",
          "avgReturn": 4.97,
          "upYears": 10,
          "totalYears": 11,
          "prob": 91
        },
        {
          "ticker": "IR",
          "name": "Ingersoll Rand",
          "sector": "Industrials",
          "avgReturn": 8.81,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "ticker": "VMC",
          "name": "벌컨머티리얼즈 (VMC)",
          "sector": "건자재",
          "avgReturn": 5.72,
          "upYears": 18,
          "totalYears": 20,
          "prob": 90
        },
        {
          "ticker": "SHW",
          "name": "셔윈윌리엄스 (SHW)",
          "sector": "화학·도료",
          "avgReturn": 5.33,
          "upYears": 18,
          "totalYears": 20,
          "prob": 90
        },
        {
          "ticker": "AFL",
          "name": "Aflac",
          "sector": "Financials",
          "avgReturn": 4.54,
          "upYears": 18,
          "totalYears": 20,
          "prob": 90
        },
        {
          "ticker": "IEX",
          "name": "IDEX Corporation",
          "sector": "Industrials",
          "avgReturn": 4.21,
          "upYears": 18,
          "totalYears": 20,
          "prob": 90
        },
        {
          "ticker": "ITW",
          "name": "일리노이툴웍스 (ITW)",
          "sector": "산업재",
          "avgReturn": 3.65,
          "upYears": 18,
          "totalYears": 20,
          "prob": 90
        },
        {
          "ticker": "ANET",
          "name": "Arista Networks",
          "sector": "Information Technology",
          "avgReturn": 9.03,
          "upYears": 11,
          "totalYears": 13,
          "prob": 85
        },
        {
          "ticker": "DECK",
          "name": "Deckers Brands",
          "sector": "Consumer Discretionary",
          "avgReturn": 7.58,
          "upYears": 17,
          "totalYears": 20,
          "prob": 85
        },
        {
          "ticker": "TPR",
          "name": "Tapestry, Inc.",
          "sector": "Consumer Discretionary",
          "avgReturn": 6.58,
          "upYears": 17,
          "totalYears": 20,
          "prob": 85
        },
        {
          "ticker": "HLT",
          "name": "힐튼 (HLT)",
          "sector": "호텔·레저",
          "avgReturn": 5.69,
          "upYears": 11,
          "totalYears": 13,
          "prob": 85
        },
        {
          "ticker": "A",
          "name": "Agilent Technologies",
          "sector": "Health Care",
          "avgReturn": 5.61,
          "upYears": 17,
          "totalYears": 20,
          "prob": 85
        },
        {
          "ticker": "TDG",
          "name": "TransDigm Group",
          "sector": "Industrials",
          "avgReturn": 5.53,
          "upYears": 17,
          "totalYears": 20,
          "prob": 85
        },
        {
          "ticker": "FDX",
          "name": "페덱스 (FDX)",
          "sector": "물류",
          "avgReturn": 5.26,
          "upYears": 17,
          "totalYears": 20,
          "prob": 85
        },
        {
          "ticker": "ODFL",
          "name": "Old Dominion",
          "sector": "Industrials",
          "avgReturn": 4.3,
          "upYears": 17,
          "totalYears": 20,
          "prob": 85
        },
        {
          "ticker": "AOS",
          "name": "A. O. Smith",
          "sector": "Industrials",
          "avgReturn": 4.19,
          "upYears": 17,
          "totalYears": 20,
          "prob": 85
        },
        {
          "ticker": "LII",
          "name": "Lennox International",
          "sector": "Industrials",
          "avgReturn": 4.16,
          "upYears": 17,
          "totalYears": 20,
          "prob": 85
        },
        {
          "ticker": "CINF",
          "name": "Cincinnati Financial",
          "sector": "Financials",
          "avgReturn": 4.09,
          "upYears": 17,
          "totalYears": 20,
          "prob": 85
        },
        {
          "ticker": "AON",
          "name": "에이온 (AON)",
          "sector": "보험중개·리스크",
          "avgReturn": 4.04,
          "upYears": 17,
          "totalYears": 20,
          "prob": 85
        },
        {
          "ticker": "ORLY",
          "name": "오라일리오토 (ORLY)",
          "sector": "자동차부품",
          "avgReturn": 3.77,
          "upYears": 17,
          "totalYears": 20,
          "prob": 85
        },
        {
          "ticker": "ARES",
          "name": "Ares Management",
          "sector": "Financials",
          "avgReturn": 3.43,
          "upYears": 11,
          "totalYears": 13,
          "prob": 85
        },
        {
          "ticker": "NDAQ",
          "name": "Nasdaq, Inc.",
          "sector": "Financials",
          "avgReturn": 2.64,
          "upYears": 17,
          "totalYears": 20,
          "prob": 85
        },
        {
          "ticker": "GM",
          "name": "제너럴모터스 (GM)",
          "sector": "자동차",
          "avgReturn": 4.11,
          "upYears": 13,
          "totalYears": 16,
          "prob": 81
        },
        {
          "ticker": "XYL",
          "name": "Xylem Inc.",
          "sector": "Industrials",
          "avgReturn": 3.27,
          "upYears": 13,
          "totalYears": 16,
          "prob": 81
        },
        {
          "ticker": "CVNA",
          "name": "Carvana",
          "sector": "Consumer Discretionary",
          "avgReturn": 6.36,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "ticker": "DLTR",
          "name": "Dollar Tree",
          "sector": "Consumer Staples",
          "avgReturn": 6.21,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "RL",
          "name": "Ralph Lauren Corporation",
          "sector": "Consumer Discretionary",
          "avgReturn": 6.11,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "MTD",
          "name": "Mettler Toledo",
          "sector": "Health Care",
          "avgReturn": 6.04,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "LUV",
          "name": "Southwest Airlines",
          "sector": "Industrials",
          "avgReturn": 5.84,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "MCK",
          "name": "McKesson",
          "sector": "Health Care",
          "avgReturn": 5.59,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "VTRS",
          "name": "Viatris",
          "sector": "Health Care",
          "avgReturn": 5.31,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "ROK",
          "name": "Rockwell Automation",
          "sector": "Industrials",
          "avgReturn": 5.2,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "AME",
          "name": "Ametek",
          "sector": "Industrials",
          "avgReturn": 5.01,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "CPRT",
          "name": "Copart",
          "sector": "Industrials",
          "avgReturn": 4.72,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "MLM",
          "name": "마틴마리에타 (MLM)",
          "sector": "건자재",
          "avgReturn": 4.66,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "AMP",
          "name": "Ameriprise Financial",
          "sector": "Financials",
          "avgReturn": 4.46,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "ALGN",
          "name": "Align Technology",
          "sector": "Health Care",
          "avgReturn": 4.45,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "SBUX",
          "name": "스타벅스 (SBUX)",
          "sector": "외식·소비재",
          "avgReturn": 4.44,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "FISV",
          "name": "Fiserv",
          "sector": "Financials",
          "avgReturn": 4.31,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "MAS",
          "name": "Masco",
          "sector": "Industrials",
          "avgReturn": 4.31,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "COR",
          "name": "Cencora",
          "sector": "Health Care",
          "avgReturn": 4.15,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "CBRE",
          "name": "CBRE Group",
          "sector": "Real Estate",
          "avgReturn": 4.13,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "TSCO",
          "name": "Tractor Supply",
          "sector": "Consumer Discretionary",
          "avgReturn": 3.83,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "BRK-B",
          "name": "버크셔 해서웨이 B (BRK-B)",
          "sector": "금융·지주",
          "avgReturn": 3.54,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "PHM",
          "name": "PulteGroup",
          "sector": "Consumer Discretionary",
          "avgReturn": 3.46,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "CRH",
          "name": "CRH plc",
          "sector": "Materials",
          "avgReturn": 3.4,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "AZO",
          "name": "오토존 (AZO)",
          "sector": "자동차부품",
          "avgReturn": 3.38,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "ECL",
          "name": "이콜랩 (ECL)",
          "sector": "화학·수처리",
          "avgReturn": 3.34,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "ROP",
          "name": "Roper Technologies",
          "sector": "Information Technology",
          "avgReturn": 3.24,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "CASY",
          "name": "Casey's",
          "sector": "Consumer Staples",
          "avgReturn": 3.23,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "DPZ",
          "name": "Domino's",
          "sector": "Consumer Discretionary",
          "avgReturn": 3.2,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "CI",
          "name": "Cigna",
          "sector": "Health Care",
          "avgReturn": 3.19,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "HON",
          "name": "허니웰 (HON)",
          "sector": "산업재",
          "avgReturn": 3.16,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "CSGP",
          "name": "CoStar Group",
          "sector": "Real Estate",
          "avgReturn": 3.15,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "PPG",
          "name": "PPG인더스트리스 (PPG)",
          "sector": "화학·도료",
          "avgReturn": 3.09,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "FDS",
          "name": "FactSet",
          "sector": "Financials",
          "avgReturn": 3.05,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "TRV",
          "name": "트래블러스 (TRV)",
          "sector": "손해보험",
          "avgReturn": 2.8,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "RMD",
          "name": "ResMed",
          "sector": "Health Care",
          "avgReturn": 2.6,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "MCD",
          "name": "맥도날드 (MCD)",
          "sector": "외식·소비재",
          "avgReturn": 2.51,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "TXN",
          "name": "텍사스인스트루먼트 (TXN)",
          "sector": "반도체",
          "avgReturn": 2.51,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "CL",
          "name": "콜게이트 (CL)",
          "sector": "생활용품",
          "avgReturn": 2.5,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "SYK",
          "name": "스트라이커 (SYK)",
          "sector": "의료기기",
          "avgReturn": 2.25,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "LIN",
          "name": "린데 (LIN)",
          "sector": "산업가스·소재",
          "avgReturn": 2.03,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "KO",
          "name": "코카콜라 (KO)",
          "sector": "식음료",
          "avgReturn": 1.98,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "ABBV",
          "name": "애브비 (ABBV)",
          "sector": "제약·바이오",
          "avgReturn": 5.41,
          "upYears": 11,
          "totalYears": 14,
          "prob": 79
        },
        {
          "ticker": "VRSK",
          "name": "Verisk Analytics",
          "sector": "Industrials",
          "avgReturn": 3.82,
          "upYears": 14,
          "totalYears": 18,
          "prob": 78
        },
        {
          "ticker": "CFG",
          "name": "Citizens Financial Group",
          "sector": "Financials",
          "avgReturn": 8.03,
          "upYears": 10,
          "totalYears": 13,
          "prob": 77
        },
        {
          "ticker": "SYF",
          "name": "Synchrony Financial",
          "sector": "Financials",
          "avgReturn": 6.64,
          "upYears": 10,
          "totalYears": 13,
          "prob": 77
        },
        {
          "ticker": "KEYS",
          "name": "Keysight Technologies",
          "sector": "Information Technology",
          "avgReturn": 6.16,
          "upYears": 10,
          "totalYears": 13,
          "prob": 77
        },
        {
          "ticker": "FERG",
          "name": "Ferguson Enterprises",
          "sector": "Industrials",
          "avgReturn": 4.87,
          "upYears": 13,
          "totalYears": 17,
          "prob": 76
        },
        {
          "ticker": "CBOE",
          "name": "Cboe Global Markets",
          "sector": "Financials",
          "avgReturn": 3.91,
          "upYears": 13,
          "totalYears": 17,
          "prob": 76
        },
        {
          "ticker": "SHOP",
          "name": "쇼피파이 (SHOP)",
          "sector": "이커머스 SW",
          "avgReturn": 9.6,
          "upYears": 9,
          "totalYears": 12,
          "prob": 75
        },
        {
          "ticker": "ZBRA",
          "name": "Zebra Technologies",
          "sector": "Information Technology",
          "avgReturn": 5.64,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "CNC",
          "name": "Centene Corporation",
          "sector": "Health Care",
          "avgReturn": 4.8,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "CPAY",
          "name": "Corpay",
          "sector": "Financials",
          "avgReturn": 4.69,
          "upYears": 12,
          "totalYears": 16,
          "prob": 75
        },
        {
          "ticker": "OMC",
          "name": "Omnicom Group",
          "sector": "Communication Services",
          "avgReturn": 4.67,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "FFIV",
          "name": "F5, Inc.",
          "sector": "Information Technology",
          "avgReturn": 4.53,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "LOW",
          "name": "로우스 (LOW)",
          "sector": "유통·건자재",
          "avgReturn": 4.45,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "BEN",
          "name": "Franklin Resources",
          "sector": "Financials",
          "avgReturn": 4.11,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "TT",
          "name": "트레인테크놀로지스 (TT)",
          "sector": "공조·산업재",
          "avgReturn": 4.09,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "ULTA",
          "name": "Ulta Beauty",
          "sector": "Consumer Discretionary",
          "avgReturn": 4.08,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "PNC",
          "name": "PNC Financial Services",
          "sector": "Financials",
          "avgReturn": 4.05,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "WMT",
          "name": "월마트 (WMT)",
          "sector": "유통·필수소비재",
          "avgReturn": 4.03,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "MNST",
          "name": "Monster Beverage",
          "sector": "Consumer Staples",
          "avgReturn": 3.99,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "NTRS",
          "name": "Northern Trust",
          "sector": "Financials",
          "avgReturn": 3.92,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "UPS",
          "name": "UPS (UPS)",
          "sector": "물류",
          "avgReturn": 3.82,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "FITB",
          "name": "Fifth Third Bancorp",
          "sector": "Financials",
          "avgReturn": 3.79,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "YUM",
          "name": "Yum! Brands",
          "sector": "Consumer Discretionary",
          "avgReturn": 3.75,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "HD",
          "name": "홈디포 (HD)",
          "sector": "유통·건자재",
          "avgReturn": 3.73,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "MA",
          "name": "마스터카드 (MA)",
          "sector": "결제·핀테크",
          "avgReturn": 3.7,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "TXT",
          "name": "Textron",
          "sector": "Industrials",
          "avgReturn": 3.7,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "STT",
          "name": "State Street Corporation",
          "sector": "Financials",
          "avgReturn": 3.63,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "SNA",
          "name": "Snap-on",
          "sector": "Industrials",
          "avgReturn": 3.45,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "USB",
          "name": "U.S. Bancorp",
          "sector": "Financials",
          "avgReturn": 3.43,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "TRMB",
          "name": "Trimble Inc.",
          "sector": "Information Technology",
          "avgReturn": 3.41,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "MMM",
          "name": "3M (MMM)",
          "sector": "산업재",
          "avgReturn": 3.4,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "DRI",
          "name": "Darden Restaurants",
          "sector": "Consumer Discretionary",
          "avgReturn": 3.38,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "PAYX",
          "name": "Paychex",
          "sector": "Industrials",
          "avgReturn": 3.31,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "JBHT",
          "name": "J.B. Hunt",
          "sector": "Industrials",
          "avgReturn": 3.29,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "DOV",
          "name": "Dover Corporation",
          "sector": "Industrials",
          "avgReturn": 3.27,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "WAT",
          "name": "Waters Corporation",
          "sector": "Health Care",
          "avgReturn": 3.24,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "NVR",
          "name": "NVR, Inc.",
          "sector": "Consumer Discretionary",
          "avgReturn": 3.13,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "CHRW",
          "name": "C.H. Robinson",
          "sector": "Industrials",
          "avgReturn": 3.11,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "CHD",
          "name": "Church & Dwight",
          "sector": "Consumer Staples",
          "avgReturn": 3.0,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "GPC",
          "name": "Genuine Parts Company",
          "sector": "Consumer Discretionary",
          "avgReturn": 2.99,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "SWK",
          "name": "Stanley Black & Decker",
          "sector": "Industrials",
          "avgReturn": 2.92,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "RSG",
          "name": "리퍼블릭서비시스 (RSG)",
          "sector": "환경·폐기물",
          "avgReturn": 2.9,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "KMB",
          "name": "Kimberly-Clark",
          "sector": "Consumer Staples",
          "avgReturn": 2.82,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "BALL",
          "name": "Ball Corporation",
          "sector": "Materials",
          "avgReturn": 2.73,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "GL",
          "name": "Globe Life",
          "sector": "Financials",
          "avgReturn": 2.71,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "ACN",
          "name": "액센츄어 (ACN)",
          "sector": "IT컨설팅",
          "avgReturn": 2.51,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "PTC",
          "name": "PTC Inc.",
          "sector": "Information Technology",
          "avgReturn": 2.4,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "MKC",
          "name": "McCormick & Company",
          "sector": "Consumer Staples",
          "avgReturn": 2.27,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "AVY",
          "name": "Avery Dennison",
          "sector": "Materials",
          "avgReturn": 2.26,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "TEL",
          "name": "TE Connectivity",
          "sector": "Information Technology",
          "avgReturn": 2.25,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "AMZN",
          "name": "아마존 (AMZN)",
          "sector": "이커머스·클라우드",
          "avgReturn": 2.08,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "NDSN",
          "name": "Nordson Corporation",
          "sector": "Industrials",
          "avgReturn": 2.07,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "PFG",
          "name": "Principal Financial Group",
          "sector": "Financials",
          "avgReturn": 1.98,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "SNPS",
          "name": "시놉시스 (SNPS)",
          "sector": "반도체 EDA",
          "avgReturn": 1.84,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "MSI",
          "name": "Motorola Solutions",
          "sector": "Information Technology",
          "avgReturn": 1.73,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "LVS",
          "name": "Las Vegas Sands",
          "sector": "Consumer Discretionary",
          "avgReturn": -0.64,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "MSCI",
          "name": "MSCI",
          "sector": "Financials",
          "avgReturn": 3.5,
          "upYears": 14,
          "totalYears": 19,
          "prob": 74
        },
        {
          "ticker": "V",
          "name": "비자 (V)",
          "sector": "결제·핀테크",
          "avgReturn": 2.59,
          "upYears": 14,
          "totalYears": 19,
          "prob": 74
        },
        {
          "ticker": "AVGO",
          "name": "브로드컴 (AVGO)",
          "sector": "반도체",
          "avgReturn": 4.72,
          "upYears": 13,
          "totalYears": 18,
          "prob": 72
        },
        {
          "ticker": "CDW",
          "name": "CDW Corporation",
          "sector": "Information Technology",
          "avgReturn": 3.7,
          "upYears": 10,
          "totalYears": 14,
          "prob": 71
        },
        {
          "ticker": "LYB",
          "name": "LyondellBasell",
          "sector": "Materials",
          "avgReturn": 2.21,
          "upYears": 12,
          "totalYears": 17,
          "prob": 71
        },
        {
          "ticker": "DAL",
          "name": "Delta Air Lines",
          "sector": "Industrials",
          "avgReturn": 5.55,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "CMG",
          "name": "치폴레 (CMG)",
          "sector": "외식",
          "avgReturn": 5.24,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "COHR",
          "name": "Coherent Corp.",
          "sector": "Information Technology",
          "avgReturn": 5.24,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "MRVL",
          "name": "마벨테크놀로지 (MRVL)",
          "sector": "반도체",
          "avgReturn": 4.9,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "RF",
          "name": "Regions Financial Corporation",
          "sector": "Financials",
          "avgReturn": 4.7,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "WAB",
          "name": "Wabtec",
          "sector": "Industrials",
          "avgReturn": 4.7,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "CAH",
          "name": "Cardinal Health",
          "sector": "Health Care",
          "avgReturn": 4.56,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "EFX",
          "name": "Equifax",
          "sector": "Industrials",
          "avgReturn": 4.33,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "DHI",
          "name": "D. R. Horton",
          "sector": "Consumer Discretionary",
          "avgReturn": 4.32,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "BLK",
          "name": "블랙록 (BLK)",
          "sector": "자산운용",
          "avgReturn": 4.23,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "IBKR",
          "name": "Interactive Brokers",
          "sector": "Financials",
          "avgReturn": 4.22,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "TROW",
          "name": "T. Rowe Price",
          "sector": "Financials",
          "avgReturn": 4.15,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "UHS",
          "name": "Universal Health Services",
          "sector": "Health Care",
          "avgReturn": 4.15,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "F",
          "name": "포드 (F)",
          "sector": "자동차",
          "avgReturn": 4.08,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "ADP",
          "name": "Automatic Data Processing",
          "sector": "Industrials",
          "avgReturn": 3.92,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "NSC",
          "name": "Norfolk Southern",
          "sector": "Industrials",
          "avgReturn": 3.87,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "REGN",
          "name": "리제네론 (REGN)",
          "sector": "바이오",
          "avgReturn": 3.86,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "CAT",
          "name": "캐터필러 (CAT)",
          "sector": "건설기계",
          "avgReturn": 3.85,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "FAST",
          "name": "Fastenal",
          "sector": "Industrials",
          "avgReturn": 3.8,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "VRSN",
          "name": "Verisign",
          "sector": "Information Technology",
          "avgReturn": 3.74,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "DIS",
          "name": "월트디즈니 (DIS)",
          "sector": "엔터테인먼트",
          "avgReturn": 3.7,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "KR",
          "name": "Kroger",
          "sector": "Consumer Staples",
          "avgReturn": 3.67,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "WDC",
          "name": "Western Digital",
          "sector": "Information Technology",
          "avgReturn": 3.52,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "UNP",
          "name": "유니온퍼시픽 (UNP)",
          "sector": "철도·물류",
          "avgReturn": 3.45,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "ETN",
          "name": "이튼 (ETN)",
          "sector": "전력기기",
          "avgReturn": 3.38,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "PNR",
          "name": "Pentair",
          "sector": "Industrials",
          "avgReturn": 3.38,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "BNY",
          "name": "BNY Mellon",
          "sector": "Financials",
          "avgReturn": 3.36,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "TJX",
          "name": "TJX (TJX)",
          "sector": "유통",
          "avgReturn": 3.28,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "EL",
          "name": "에스티로더 (EL)",
          "sector": "화장품",
          "avgReturn": 3.27,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "KEY",
          "name": "KeyCorp",
          "sector": "Financials",
          "avgReturn": 3.23,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "IT",
          "name": "Gartner",
          "sector": "Information Technology",
          "avgReturn": 3.17,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "WFC",
          "name": "웰스파고 (WFC)",
          "sector": "금융",
          "avgReturn": 3.14,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "NKE",
          "name": "나이키 (NKE)",
          "sector": "의류·소비재",
          "avgReturn": 3.08,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "BF-B",
          "name": "Brown–Forman",
          "sector": "Consumer Staples",
          "avgReturn": 3.08,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "ICE",
          "name": "인터컨티넨탈익스체인지 (ICE)",
          "sector": "거래소",
          "avgReturn": 3.07,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "INVH",
          "name": "Invitation Homes",
          "sector": "Real Estate",
          "avgReturn": 3.07,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "ticker": "HRL",
          "name": "Hormel Foods",
          "sector": "Consumer Staples",
          "avgReturn": 3.04,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "APD",
          "name": "에어프로덕츠 (APD)",
          "sector": "산업가스",
          "avgReturn": 2.91,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "DHR",
          "name": "다나허 (DHR)",
          "sector": "생명과학",
          "avgReturn": 2.9,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "ON",
          "name": "ON Semiconductor",
          "sector": "Information Technology",
          "avgReturn": 2.85,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "LLY",
          "name": "일라이릴리 (LLY)",
          "sector": "제약·바이오",
          "avgReturn": 2.79,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "EW",
          "name": "Edwards Lifesciences",
          "sector": "Health Care",
          "avgReturn": 2.78,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "STZ",
          "name": "Constellation Brands",
          "sector": "Consumer Staples",
          "avgReturn": 2.67,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "HBAN",
          "name": "Huntington Bancshares",
          "sector": "Financials",
          "avgReturn": 2.63,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "BRO",
          "name": "Brown & Brown",
          "sector": "Financials",
          "avgReturn": 2.55,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "MRSH",
          "name": "Marsh McLennan",
          "sector": "Financials",
          "avgReturn": 2.53,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "PKG",
          "name": "Packaging Corporation of America",
          "sector": "Materials",
          "avgReturn": 2.52,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "APH",
          "name": "Amphenol",
          "sector": "Information Technology",
          "avgReturn": 2.47,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "PG",
          "name": "프록터앤갬블 (PG)",
          "sector": "필수소비재",
          "avgReturn": 2.46,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "BDX",
          "name": "Becton Dickinson",
          "sector": "Health Care",
          "avgReturn": 2.41,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "HUBB",
          "name": "Hubbell Incorporated",
          "sector": "Industrials",
          "avgReturn": 2.41,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "LEN",
          "name": "Lennar",
          "sector": "Consumer Discretionary",
          "avgReturn": 2.34,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "ISRG",
          "name": "인튜이티브서지컬 (ISRG)",
          "sector": "의료로봇",
          "avgReturn": 2.29,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "IVZ",
          "name": "Invesco",
          "sector": "Financials",
          "avgReturn": 2.23,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "SYY",
          "name": "Sysco",
          "sector": "Consumer Staples",
          "avgReturn": 2.2,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "LH",
          "name": "Labcorp",
          "sector": "Health Care",
          "avgReturn": 2.18,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "ERIE",
          "name": "Erie Indemnity",
          "sector": "Financials",
          "avgReturn": 2.1,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "LNT",
          "name": "Alliant Energy",
          "sector": "Utilities",
          "avgReturn": 2.08,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "STX",
          "name": "Seagate Technology",
          "sector": "Information Technology",
          "avgReturn": 2.02,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "MTB",
          "name": "M&T Bank",
          "sector": "Financials",
          "avgReturn": 2.0,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "GILD",
          "name": "길리어드사이언스 (GILD)",
          "sector": "바이오",
          "avgReturn": 1.99,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "GRMN",
          "name": "Garmin",
          "sector": "Consumer Discretionary",
          "avgReturn": 1.65,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "AMGN",
          "name": "암젠 (AMGN)",
          "sector": "바이오",
          "avgReturn": 1.2,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "ACGL",
          "name": "Arch Capital Group",
          "sector": "Financials",
          "avgReturn": 1.12,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        }
      ]
    },
    "12": {
      "rank": 6,
      "avgReturn": 0.87,
      "upCount": 20,
      "totalYears": 28,
      "oddAvg": 1.86,
      "evenAvg": -0.11,
      "title": "산타 랠리(Santa Claus Rally)",
      "summary": "연말 마지막 5거래일~신년 첫 2거래일 상승 모멘텀과 배당·세금 리밸런싱이 겹치는 시기.",
      "top10": [
        {
          "ticker": "TER",
          "name": "Teradyne",
          "sector": "Information Technology",
          "avgReturn": 5.58,
          "upYears": 15,
          "totalYears": 19,
          "prob": 79
        },
        {
          "ticker": "EL",
          "name": "에스티로더 (EL)",
          "sector": "화장품",
          "avgReturn": 4.01,
          "upYears": 15,
          "totalYears": 19,
          "prob": 79
        },
        {
          "ticker": "KLAC",
          "name": "KLA (KLAC)",
          "sector": "반도체장비",
          "avgReturn": 3.37,
          "upYears": 15,
          "totalYears": 19,
          "prob": 79
        },
        {
          "ticker": "BDX",
          "name": "Becton Dickinson",
          "sector": "Health Care",
          "avgReturn": 1.75,
          "upYears": 15,
          "totalYears": 19,
          "prob": 79
        },
        {
          "ticker": "RTX",
          "name": "RTX (RTX)",
          "sector": "방위산업·항공",
          "avgReturn": 1.45,
          "upYears": 15,
          "totalYears": 19,
          "prob": 79
        },
        {
          "ticker": "ZBH",
          "name": "Zimmer Biomet",
          "sector": "Health Care",
          "avgReturn": 1.42,
          "upYears": 15,
          "totalYears": 19,
          "prob": 79
        },
        {
          "ticker": "ANET",
          "name": "Arista Networks",
          "sector": "Information Technology",
          "avgReturn": 0.59,
          "upYears": 9,
          "totalYears": 12,
          "prob": 75
        },
        {
          "ticker": "ON",
          "name": "ON Semiconductor",
          "sector": "Information Technology",
          "avgReturn": 5.03,
          "upYears": 14,
          "totalYears": 19,
          "prob": 74
        },
        {
          "ticker": "VTRS",
          "name": "Viatris",
          "sector": "Health Care",
          "avgReturn": 4.21,
          "upYears": 14,
          "totalYears": 19,
          "prob": 74
        },
        {
          "ticker": "CRH",
          "name": "CRH plc",
          "sector": "Materials",
          "avgReturn": 3.65,
          "upYears": 14,
          "totalYears": 19,
          "prob": 74
        }
      ],
      "bottom10": [
        {
          "ticker": "VEEV",
          "name": "Veeva Systems",
          "sector": "Health Care",
          "avgReturn": -8.04,
          "upYears": 2,
          "totalYears": 13,
          "prob": 15
        },
        {
          "ticker": "GILD",
          "name": "길리어드사이언스 (GILD)",
          "sector": "바이오",
          "avgReturn": -1.28,
          "upYears": 5,
          "totalYears": 19,
          "prob": 26
        },
        {
          "ticker": "FDX",
          "name": "페덱스 (FDX)",
          "sector": "물류",
          "avgReturn": -3.36,
          "upYears": 6,
          "totalYears": 19,
          "prob": 32
        },
        {
          "ticker": "BBY",
          "name": "Best Buy",
          "sector": "Consumer Discretionary",
          "avgReturn": -2.47,
          "upYears": 6,
          "totalYears": 19,
          "prob": 32
        },
        {
          "ticker": "HAS",
          "name": "Hasbro",
          "sector": "Consumer Discretionary",
          "avgReturn": -2.37,
          "upYears": 6,
          "totalYears": 19,
          "prob": 32
        },
        {
          "ticker": "AOS",
          "name": "A. O. Smith",
          "sector": "Industrials",
          "avgReturn": -1.54,
          "upYears": 6,
          "totalYears": 19,
          "prob": 32
        },
        {
          "ticker": "KMB",
          "name": "Kimberly-Clark",
          "sector": "Consumer Staples",
          "avgReturn": -0.94,
          "upYears": 6,
          "totalYears": 19,
          "prob": 32
        },
        {
          "ticker": "XYL",
          "name": "Xylem Inc.",
          "sector": "Industrials",
          "avgReturn": -0.62,
          "upYears": 5,
          "totalYears": 15,
          "prob": 33
        },
        {
          "ticker": "KEYS",
          "name": "Keysight Technologies",
          "sector": "Information Technology",
          "avgReturn": 0.25,
          "upYears": 4,
          "totalYears": 12,
          "prob": 33
        },
        {
          "ticker": "XYZ",
          "name": "Block, Inc.",
          "sector": "Financials",
          "avgReturn": -4.08,
          "upYears": 4,
          "totalYears": 11,
          "prob": 36
        }
      ],
      "qualified70Plus": [
        {
          "ticker": "TER",
          "name": "Teradyne",
          "sector": "Information Technology",
          "avgReturn": 5.58,
          "upYears": 15,
          "totalYears": 19,
          "prob": 79
        },
        {
          "ticker": "EL",
          "name": "에스티로더 (EL)",
          "sector": "화장품",
          "avgReturn": 4.01,
          "upYears": 15,
          "totalYears": 19,
          "prob": 79
        },
        {
          "ticker": "KLAC",
          "name": "KLA (KLAC)",
          "sector": "반도체장비",
          "avgReturn": 3.37,
          "upYears": 15,
          "totalYears": 19,
          "prob": 79
        },
        {
          "ticker": "BDX",
          "name": "Becton Dickinson",
          "sector": "Health Care",
          "avgReturn": 1.75,
          "upYears": 15,
          "totalYears": 19,
          "prob": 79
        },
        {
          "ticker": "RTX",
          "name": "RTX (RTX)",
          "sector": "방위산업·항공",
          "avgReturn": 1.45,
          "upYears": 15,
          "totalYears": 19,
          "prob": 79
        },
        {
          "ticker": "ZBH",
          "name": "Zimmer Biomet",
          "sector": "Health Care",
          "avgReturn": 1.42,
          "upYears": 15,
          "totalYears": 19,
          "prob": 79
        },
        {
          "ticker": "ANET",
          "name": "Arista Networks",
          "sector": "Information Technology",
          "avgReturn": 0.59,
          "upYears": 9,
          "totalYears": 12,
          "prob": 75
        },
        {
          "ticker": "ON",
          "name": "ON Semiconductor",
          "sector": "Information Technology",
          "avgReturn": 5.03,
          "upYears": 14,
          "totalYears": 19,
          "prob": 74
        },
        {
          "ticker": "VTRS",
          "name": "Viatris",
          "sector": "Health Care",
          "avgReturn": 4.21,
          "upYears": 14,
          "totalYears": 19,
          "prob": 74
        },
        {
          "ticker": "CRH",
          "name": "CRH plc",
          "sector": "Materials",
          "avgReturn": 3.65,
          "upYears": 14,
          "totalYears": 19,
          "prob": 74
        },
        {
          "ticker": "NVR",
          "name": "NVR, Inc.",
          "sector": "Consumer Discretionary",
          "avgReturn": 3.18,
          "upYears": 14,
          "totalYears": 19,
          "prob": 74
        },
        {
          "ticker": "ALL",
          "name": "Allstate",
          "sector": "Financials",
          "avgReturn": 3.12,
          "upYears": 14,
          "totalYears": 19,
          "prob": 74
        },
        {
          "ticker": "EFX",
          "name": "Equifax",
          "sector": "Industrials",
          "avgReturn": 2.73,
          "upYears": 14,
          "totalYears": 19,
          "prob": 74
        },
        {
          "ticker": "BLK",
          "name": "블랙록 (BLK)",
          "sector": "자산운용",
          "avgReturn": 2.7,
          "upYears": 14,
          "totalYears": 19,
          "prob": 74
        },
        {
          "ticker": "MCHP",
          "name": "Microchip Technology",
          "sector": "Information Technology",
          "avgReturn": 2.27,
          "upYears": 14,
          "totalYears": 19,
          "prob": 74
        },
        {
          "ticker": "GOOG",
          "name": "Alphabet Inc. (Class C)",
          "sector": "Communication Services",
          "avgReturn": 1.8,
          "upYears": 14,
          "totalYears": 19,
          "prob": 74
        },
        {
          "ticker": "GOOGL",
          "name": "알파벳 A (GOOGL)",
          "sector": "인터넷·AI",
          "avgReturn": 1.78,
          "upYears": 14,
          "totalYears": 19,
          "prob": 74
        },
        {
          "ticker": "ES",
          "name": "에버소스 (ES)",
          "sector": "전력·유틸리티",
          "avgReturn": 1.69,
          "upYears": 14,
          "totalYears": 19,
          "prob": 74
        },
        {
          "ticker": "CB",
          "name": "처브 (CB)",
          "sector": "손해보험",
          "avgReturn": 1.37,
          "upYears": 14,
          "totalYears": 19,
          "prob": 74
        },
        {
          "ticker": "HUBB",
          "name": "Hubbell Incorporated",
          "sector": "Industrials",
          "avgReturn": 0.83,
          "upYears": 14,
          "totalYears": 19,
          "prob": 74
        },
        {
          "ticker": "HPE",
          "name": "Hewlett Packard Enterprise",
          "sector": "Information Technology",
          "avgReturn": 1.72,
          "upYears": 8,
          "totalYears": 11,
          "prob": 73
        },
        {
          "ticker": "V",
          "name": "비자 (V)",
          "sector": "결제·핀테크",
          "avgReturn": 1.74,
          "upYears": 13,
          "totalYears": 18,
          "prob": 72
        },
        {
          "ticker": "PM",
          "name": "필립모리스 (PM)",
          "sector": "필수소비재",
          "avgReturn": 0.01,
          "upYears": 13,
          "totalYears": 18,
          "prob": 72
        },
        {
          "ticker": "AVGO",
          "name": "브로드컴 (AVGO)",
          "sector": "반도체",
          "avgReturn": 7.24,
          "upYears": 12,
          "totalYears": 17,
          "prob": 71
        }
      ]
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


/* ============================================================================
 * [계절성 -> 종목별 계절성] Yahoo Finance Seasonality 동일 엔진
 * ============================================================================ */
(function () {
  'use strict';

  let ssInitialized = false;
  let ssPayload = null;
  let ssMinYear = 2016;
  let ssMaxYear = 2026;
  let ssActivePreset = '10';
  let ssChart = null;
  let ssSuggestTimer = null;

  const MONTHS_EN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  function esc(v) {
    return String(v ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function fmtPrice(val, currency) {
    if (val === null || val === undefined || isNaN(Number(val))) return '-';
    const n = Number(val);
    if (currency === 'KRW') return `${Math.round(n).toLocaleString('ko-KR')}원`;
    return `$${n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  }

  function fmtPct2(val) {
    if (val === null || val === undefined || isNaN(Number(val))) return '-';
    const n = Number(val);
    return `${n >= 0 ? '+' : ''}${n.toFixed(2)}%`;
  }

  function median(arr) {
    if (!arr.length) return null;
    const s = [...arr].sort((a, b) => a - b);
    const mid = Math.floor(s.length / 2);
    return s.length % 2 !== 0 ? s[mid] : (s[mid - 1] + s[mid]) / 2;
  }

  function getHeatBg(val) {
    if (val === null || val === undefined || isNaN(Number(val))) return 'transparent';
    const v = Number(val);
    const intensity = Math.min(0.55, Math.max(0.10, Math.abs(v) / 25.0));
    return v >= 0
      ? `rgba(16, 185, 129, ${intensity.toFixed(2)})`
      : `rgba(239, 68, 68, ${intensity.toFixed(2)})`;
  }

  function applyPreset(presetVal) {
    if (!ssPayload) return;
    ssActivePreset = String(presetVal);
    const maxY = Number(ssPayload.max_year);
    const minY = Number(ssPayload.min_year);
    ssMaxYear = maxY;
    if (presetVal === 'all') {
      ssMinYear = minY;
    } else {
      const span = Math.max(1, Number(presetVal) - 1);
      ssMinYear = Math.max(minY, maxY - span);
    }
    const minSl = document.getElementById('ssYearMinSlider');
    const maxSl = document.getElementById('ssYearMaxSlider');
    if (minSl) minSl.value = String(ssMinYear);
    if (maxSl) maxSl.value = String(ssMaxYear);
    document.querySelectorAll('#ssPeriodTabs .ss-period-btn').forEach((b) => {
      b.classList.toggle('active', b.getAttribute('data-years') === ssActivePreset);
    });
    renderFilteredViews();
  }

  function computeMonthlyStats(rows) {
    const stats = {};
    for (let m = 1; m <= 12; m++) {
      const vals = [];
      let up = 0;
      let dn = 0;
      rows.forEach((r) => {
        const v = r.months ? r.months[String(m)] : undefined;
        if (v !== undefined && v !== null && !isNaN(Number(v))) {
          const num = Number(v);
          vals.push(num);
          if (num >= 0) up++;
          else dn++;
        }
      });
      const avg = vals.length ? vals.reduce((a, b) => a + b, 0) / vals.length : null;
      const med = median(vals);
      const winRate = vals.length ? Math.round((up / vals.length) * 100) : null;
      stats[m] = { up, dn, winRate, avg, med };
    }
    return stats;
  }

  function renderFilteredViews() {
    if (!ssPayload) return;
    const rows = (ssPayload.years_matrix || []).filter((r) => r.year >= ssMinYear && r.year <= ssMaxYear);
    const rangeEl = document.getElementById('ssRangeLabel');
    if (rangeEl) rangeEl.textContent = `${ssMinYear} - ${ssMaxYear}`;
    const subEl = document.getElementById('ssChartSubtitle');
    if (subEl) subEl.textContent = `${ssMinYear}년 ~ ${ssMaxYear}년 (${rows.length}개년) 월별 평균 수익률`;

    const stats = computeMonthlyStats(rows);

    // 1) Bar Chart (양수 에메랄드 그린 / 음수 코랄 레드 + 상·하단 수치 라벨)
    const canvas = document.getElementById('ssBarChart');
    if (canvas && typeof Chart !== 'undefined') {
      const labels = MONTHS_EN.map((en, i) => `${en}(${i + 1}월)`);
      const dataVals = Array.from({ length: 12 }, (_, i) => {
        const a = stats[i + 1].avg;
        return a !== null ? Number(a.toFixed(2)) : 0;
      });
      const bgColors = dataVals.map((v) => (v >= 0 ? 'rgba(16, 185, 129, 0.85)' : 'rgba(244, 63, 94, 0.85)'));
      const borderColors = dataVals.map((v) => (v >= 0 ? '#10b981' : '#f43f5e'));

      if (ssChart) {
        ssChart.destroy();
        ssChart = null;
      }

      const barLabelPlugin = {
        id: 'ssBarValueLabels',
        afterDatasetsDraw(chart) {
          const { ctx } = chart;
          const meta = chart.getDatasetMeta(0);
          if (!meta || !meta.data) return;
          ctx.save();
          ctx.font = '700 11px Inter, sans-serif';
          ctx.textAlign = 'center';
          meta.data.forEach((bar, index) => {
            const val = dataVals[index];
            ctx.fillStyle = val >= 0 ? '#6ee7b7' : '#fda4af';
            const yPos = val >= 0 ? bar.y - 6 : bar.y + 13;
            ctx.fillText(`${val >= 0 ? '+' : ''}${val.toFixed(2)}%`, bar.x, yPos);
          });
          ctx.restore();
        },
      };

      ssChart = new Chart(canvas.getContext('2d'), {
        type: 'bar',
        data: {
          labels,
          datasets: [{
            label: '월별 평균 수익률(%)',
            data: dataVals,
            backgroundColor: bgColors,
            borderColor: borderColors,
            borderWidth: 1.5,
            borderRadius: 6,
          }],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          layout: { padding: { top: 22, bottom: 20 } },
          plugins: {
            legend: { display: false },
            tooltip: {
              backgroundColor: '#0f172a',
              callbacks: { label: (ctx) => `평균 수익률: ${fmtPct2(ctx.parsed.y)}` },
            },
          },
          scales: {
            x: { grid: { display: false }, ticks: { color: '#cbd5e1', font: { size: 11, weight: '600' } } },
            y: { grid: { color: 'rgba(148,163,184,0.12)' }, ticks: { color: '#94a3b8', callback: (v) => `${v}%` } },
          },
        },
        plugins: [barLabelPlugin],
      });
    }

    // 2) Heatmap Matrix Table
    const thead = document.getElementById('ssMatrixHead');
    const tbody = document.getElementById('ssMatrixBody');
    if (thead && tbody) {
      thead.innerHTML = `
        <tr>
          <th class="ss-sticky-col">연도/지표</th>
          ${MONTHS_EN.map((en, i) => `<th>${en}<br><span style="font-size:0.68rem;opacity:0.75;">(${i + 1}월)</span></th>`).join('')}
          <th>Year</th>
        </tr>
      `;

      const yrVals = rows.map((r) => r.year_return).filter((v) => v !== null && v !== undefined && !isNaN(Number(v))).map(Number);
      const yrUp = yrVals.filter((v) => v >= 0).length;
      const yrDn = yrVals.filter((v) => v < 0).length;
      const yrWin = yrVals.length ? Math.round((yrUp / yrVals.length) * 100) : null;
      const yrAvg = yrVals.length ? yrVals.reduce((a, b) => a + b, 0) / yrVals.length : null;
      const yrMed = median(yrVals);

      const summaryRowsHtml = `
        <tr class="ss-summary-row">
          <td class="ss-sticky-col">Up/Down</td>
          ${Array.from({ length: 12 }, (_, i) => {
            const st = stats[i + 1];
            return `<td><span class="ss-up-txt">▲${st.up}</span> <span class="ss-dn-txt">▼${st.dn}</span></td>`;
          }).join('')}
          <td><span class="ss-up-txt">▲${yrUp}</span> <span class="ss-dn-txt">▼${yrDn}</span></td>
        </tr>
        <tr class="ss-summary-row">
          <td class="ss-sticky-col">Win Rate</td>
          ${Array.from({ length: 12 }, (_, i) => {
            const w = stats[i + 1].winRate;
            return `<td>${w !== null ? `${w}%` : '-'}</td>`;
          }).join('')}
          <td>${yrWin !== null ? `${yrWin}%` : '-'}</td>
        </tr>
        <tr class="ss-summary-row">
          <td class="ss-sticky-col">Average</td>
          ${Array.from({ length: 12 }, (_, i) => {
            const a = stats[i + 1].avg;
            const cls = a === null ? '' : a >= 0 ? 'ss-up-txt' : 'ss-dn-txt';
            return `<td class="${cls}">${fmtPct2(a)}</td>`;
          }).join('')}
          <td class="${yrAvg !== null && yrAvg >= 0 ? 'ss-up-txt' : 'ss-dn-txt'}">${fmtPct2(yrAvg)}</td>
        </tr>
        <tr class="ss-summary-row ss-summary-divider">
          <td class="ss-sticky-col">Median</td>
          ${Array.from({ length: 12 }, (_, i) => {
            const m = stats[i + 1].med;
            const cls = m === null ? '' : m >= 0 ? 'ss-up-txt' : 'ss-dn-txt';
            return `<td class="${cls}">${fmtPct2(m)}</td>`;
          }).join('')}
          <td class="${yrMed !== null && yrMed >= 0 ? 'ss-up-txt' : 'ss-dn-txt'}">${fmtPct2(yrMed)}</td>
        </tr>
      `;

      const yearRowsHtml = rows.map((r) => {
        const yRet = r.year_return;
        const yBg = getHeatBg(yRet);
        return `
          <tr>
            <td class="ss-sticky-col">${r.year}</td>
            ${Array.from({ length: 12 }, (_, i) => {
              const v = r.months ? r.months[String(i + 1)] : undefined;
              const bg = getHeatBg(v);
              return `<td style="background:${bg};color:#f8fafc;">${fmtPct2(v)}</td>`;
            }).join('')}
            <td style="background:${yBg};font-weight:700;color:#ffffff;">${fmtPct2(yRet)}</td>
          </tr>
        `;
      }).join('');

      tbody.innerHTML = summaryRowsHtml + yearRowsHtml;
    }
  }

  function renderRelatedTickers(list) {
    const grid = document.getElementById('ssRelatedGrid');
    if (!grid) return;
    const arr = Array.isArray(list) ? list : [];
    if (arr.length === 0) {
      grid.innerHTML = '<div class="sp-muted" style="font-size:0.82rem;">연관 종목 정보가 없습니다.</div>';
      return;
    }
    grid.innerHTML = arr.map((it) => {
      const chg = it.change_pct;
      const cls = chg === null || chg === undefined ? '' : (Number(chg) >= 0 ? 'pos' : 'neg');
      const chgStr = chg !== null && chg !== undefined ? fmtPct2(chg) : '-';
      return `
        <div class="ss-related-item" data-ticker="${esc(it.ticker)}">
          <div class="ss-rel-top">
            <span class="ss-rel-ticker">${esc(it.ticker)}</span>
            <span class="ss-quote-change ${cls}" style="font-size:0.78rem;">${chgStr}</span>
          </div>
          <div class="ss-rel-name">${esc(it.name)}</div>
          <div class="ss-rel-price">${fmtPrice(it.price, it.currency)}</div>
        </div>
      `;
    }).join('');

    grid.querySelectorAll('.ss-related-item').forEach((card) => {
      card.addEventListener('click', () => {
        const tk = card.getAttribute('data-ticker');
        if (tk) fetchStockSeasonality(tk);
      });
    });
  }

  async function fetchStockSeasonality(query) {
    const q = String(query || '').trim();
    if (!q) return;

    const statusEl = document.getElementById('ssStatusMsg');
    const resultEl = document.getElementById('ssResultArea');
    const suggestEl = document.getElementById('ssSuggestList');
    const inputEl = document.getElementById('ssSearchInput');
    if (inputEl) inputEl.value = q;
    if (suggestEl) suggestEl.style.display = 'none';
    if (statusEl) {
      statusEl.style.display = 'block';
      statusEl.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> '${esc(q)}' Yahoo Finance 월별 계절성 데이터를 조회하고 있습니다...`;
    }

    const spCtrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const spTimer = spCtrl ? setTimeout(() => spCtrl.abort(), 20000) : null;
    try {
      const resp = await fetch(`/api/stock-seasonality?q=${encodeURIComponent(q)}`, spCtrl ? { signal: spCtrl.signal } : undefined);
      if (spTimer) clearTimeout(spTimer);
      const rawTxt = await resp.text();
      let data = {};
      try {
        data = JSON.parse(rawTxt);
      } catch (_) {
        throw new Error(`서버 응답 오류 (${resp.status})`);
      }
      if (!resp.ok || data.status !== 'success') {
        throw new Error(data.message || '종목 계절성 조회에 실패했습니다.');
      }

      ssPayload = data;
      if (statusEl) statusEl.style.display = 'none';
      if (resultEl) resultEl.style.display = 'block';

      const qt = data.quote || {};
      const nameEl = document.getElementById('ssQuoteName');
      const tkEl = document.getElementById('ssQuoteTicker');
      const mktEl = document.getElementById('ssQuoteMarket');
      const pxEl = document.getElementById('ssQuotePrice');
      const chgEl = document.getElementById('ssQuoteChange');

      if (nameEl) nameEl.textContent = qt.name || qt.ticker || q;
      if (tkEl) tkEl.textContent = qt.ticker || '-';
      if (mktEl) mktEl.textContent = `${qt.market_name || '-'} · ${qt.currency || 'USD'}`;
      if (pxEl) pxEl.textContent = fmtPrice(qt.price, qt.currency);
      if (chgEl) {
        const c = qt.change;
        const cp = qt.change_pct;
        if (cp !== null && cp !== undefined && !isNaN(Number(cp))) {
          const isPos = Number(cp) >= 0;
          chgEl.className = `ss-quote-change ${isPos ? 'pos' : 'neg'}`;
          const diffTxt = c !== null && c !== undefined ? (qt.currency === 'KRW' ? `${c >= 0 ? '+' : ''}${Math.round(c).toLocaleString('ko-KR')}원` : `${c >= 0 ? '+' : ''}${Number(c).toFixed(2)}`) : '';
          chgEl.textContent = `${diffTxt ? diffTxt + ' ' : ''}(${fmtPct2(cp)})`;
        } else {
          chgEl.className = 'ss-quote-change';
          chgEl.textContent = '';
        }
      }

      const minSl = document.getElementById('ssYearMinSlider');
      const maxSl = document.getElementById('ssYearMaxSlider');
      if (minSl && maxSl) {
        minSl.min = String(data.min_year);
        minSl.max = String(data.max_year);
        maxSl.min = String(data.min_year);
        maxSl.max = String(data.max_year);
      }

      applyPreset(ssActivePreset || '10');
      renderRelatedTickers(data.related_tickers);
    } catch (err) {
      if (statusEl) {
        statusEl.style.display = 'block';
        statusEl.innerHTML = `<span style="color:#f87171;"><i class="fa-solid fa-circle-exclamation"></i> ${esc(err.message)}</span>`;
      }
    }
  }

  async function loadSuggestions(q) {
    const listEl = document.getElementById('ssSuggestList');
    if (!listEl) return;
    const trimmed = (q || '').trim();
    if (trimmed.length < 1) {
      listEl.style.display = 'none';
      return;
    }
    try {
      let arr = [];
      try {
        const r = await fetch(`/api/stock-seasonality/suggest?q=${encodeURIComponent(trimmed)}`);
        const d = await r.json();
        arr = Array.isArray(d.suggestions) ? d.suggestions : [];
      } catch (_) {}
      // 실험실(/api/search_ticker) 자동완성 폴백
      if (!arr.length) {
        try {
          const r2 = await fetch(`/api/search_ticker?q=${encodeURIComponent(trimmed)}`);
          const d2 = await r2.json();
          if (d2 && d2.status === 'success' && Array.isArray(d2.results)) {
            arr = d2.results.map((it) => ({
              ticker: it.symbol,
              code: (it.symbol || '').split('.')[0],
              name: it.name || it.symbol,
              market: (it.symbol || '').endsWith('.KS') || (it.symbol || '').endsWith('.KQ') ? 'KR' : 'US',
              market_label: it.category || ''
            }));
          }
        } catch (_) {}
      }
      if (!arr.length) {
        arr = [{ ticker: trimmed, code: trimmed, name: `직접 조회: ${trimmed}`, market: '', market_label: '직접입력' }];
      }
      listEl.innerHTML = arr.map((it) => {
        const codeStr = it.code || it.ticker || '';
        const mktLbl = it.market_label || it.market || '';
        const subMeta = mktLbl ? `${codeStr} · ${mktLbl}` : codeStr;
        return `
        <div class="ss-suggest-item" data-tk="${esc(it.ticker)}">
          <span><strong>${esc(it.name)}</strong> <span style="font-size:0.78rem;color:#94a3b8;">(${esc(subMeta)})</span></span>
          <span class="ss-ticker-pill">${esc(it.ticker)}</span>
        </div>`;
      }).join('');
      listEl.style.display = 'block';
      listEl.querySelectorAll('.ss-suggest-item').forEach((row) => {
        row.addEventListener('click', () => {
          const tk = row.getAttribute('data-tk');
          if (tk) fetchStockSeasonality(tk);
        });
      });
    } catch (e) {
      listEl.style.display = 'none';
    }
  }

  window.initStockSeasonalityIfNeeded = function () {
    if (ssInitialized) return;
    ssInitialized = true;

    const inp = document.getElementById('ssSearchInput');
    const btn = document.getElementById('ssSearchBtn');
    const minSl = document.getElementById('ssYearMinSlider');
    const maxSl = document.getElementById('ssYearMaxSlider');

    if (btn && inp) {
      btn.addEventListener('click', () => fetchStockSeasonality(inp.value));
      inp.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          fetchStockSeasonality(inp.value);
        }
      });
      inp.addEventListener('input', () => {
        if (ssSuggestTimer) clearTimeout(ssSuggestTimer);
        ssSuggestTimer = setTimeout(() => loadSuggestions(inp.value), 180);
      });
    }

    document.addEventListener('click', (e) => {
      const box = document.getElementById('ssSuggestList');
      if (box && !e.target.closest('.ss-input-group')) {
        box.style.display = 'none';
      }
    });

    document.querySelectorAll('#ssPopularChips .ss-chip-btn').forEach((chip) => {
      chip.addEventListener('click', () => {
        const q = chip.getAttribute('data-query');
        if (q) fetchStockSeasonality(q);
      });
    });

    document.querySelectorAll('#ssPeriodTabs .ss-period-btn').forEach((pbtn) => {
      pbtn.addEventListener('click', () => {
        applyPreset(pbtn.getAttribute('data-years') || '10');
      });
    });

    if (minSl && maxSl) {
      const onSlider = () => {
        let a = Number(minSl.value);
        let b = Number(maxSl.value);
        if (a > b) { const tmp = a; a = b; b = tmp; }
        ssMinYear = a;
        ssMaxYear = b;
        document.querySelectorAll('#ssPeriodTabs .ss-period-btn').forEach((btn2) => btn2.classList.remove('active'));
        renderFilteredViews();
      };
      minSl.addEventListener('input', onSlider);
      maxSl.addEventListener('input', onSlider);
    }
  };


  // =========================================================================
  // 🚨 GTA 6 출시 카운트다운 & 매도 체크리스트 신호 계산
  // =========================================================================
  const GTA_DATE_KEY = 'mq_gta6_release_date_v1';

  function updateGtaCountdown() {
    const inp = document.getElementById('gtaReleaseDateInput');
    const ddayEl = document.getElementById('gtaDDayText');
    const monthsEl = document.getElementById('gtaMonthsText');
    const badgeEl = document.getElementById('gtaSignalBadge');
    const cardSubEl = document.getElementById('gtaCardStatusSub');
    if (!inp || !ddayEl || !monthsEl || !badgeEl) return;

    const rawVal = inp.value || '2026-11-19';
    const parts = rawVal.split('-').map(Number);
    if (parts.length !== 3 || parts.some(Number.isNaN)) return;

    const target = new Date(parts[0], parts[1] - 1, parts[2]);
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const diffDays = Math.ceil((target.getTime() - today.getTime()) / 86400000);
    const monthsLeft = (diffDays / 30.4375).toFixed(1);

    if (diffDays > 0) {
      ddayEl.textContent = `D-${diffDays}일`;
      monthsEl.textContent = `(약 ${monthsLeft}개월 남음)`;
    } else if (diffDays === 0) {
      ddayEl.textContent = 'D-Day (오늘 출시!)';
      monthsEl.textContent = '(0.0개월)';
    } else {
      ddayEl.textContent = `출시 +${Math.abs(diffDays)}일 경과`;
      monthsEl.textContent = '(출시일 이후 구간)';
    }

    if (diffDays <= 60) {
      badgeEl.className = 'sp-gta-signal-badge is-active';
      badgeEl.textContent = '🟢 매도 체크리스트 신호 활성 (출시 2개월 이내 구간 진입!)';
      if (cardSubEl) cardSubEl.textContent = '🟢 출시 2개월 이내 변곡점 경계 구간';
    } else {
      badgeEl.className = 'sp-gta-signal-badge';
      badgeEl.textContent = `⚪ 대기 중 (출시 D-${diffDays}일 전)`;
      if (cardSubEl) cardSubEl.textContent = `⚪ 대기 중 (D-${diffDays}일 전)`;
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    if (typeof window.initStockSeasonalityIfNeeded === 'function') window.initStockSeasonalityIfNeeded();
    const inp = document.getElementById('gtaReleaseDateInput');
    if (!inp) return;
    try {
      const saved = localStorage.getItem(GTA_DATE_KEY);
      if (saved && /^\d{4}-\d{2}-\d{2}$/.test(saved)) inp.value = saved;
    } catch (_) {}
    inp.addEventListener('change', () => {
      try { localStorage.setItem(GTA_DATE_KEY, inp.value); } catch (_) {}
      updateGtaCountdown();
    });
    updateGtaCountdown();

    // 인포그래픽 라이트박스 확대 보기 바인딩
    const openBtn = document.getElementById('gtaInfographicOpenBtn');
    const modal = document.getElementById('gtaLightboxModal');
    const closeBtn = document.getElementById('gtaLightboxCloseBtn');
    if (openBtn && modal) {
      openBtn.addEventListener('click', () => {
        modal.style.display = 'flex';
      });
    }
    if (closeBtn && modal) {
      closeBtn.addEventListener('click', () => {
        modal.style.display = 'none';
      });
    }
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.style.display = 'none';
      });
    }
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal && modal.style.display === 'flex') {
        modal.style.display = 'none';
      }
    });
  });
})();
