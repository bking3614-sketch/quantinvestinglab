/**
 * seasonal_picks.js - [🧪 실험실 -> 계절별 추천종목] 대시보드 데이터(KR/US), 렌더링 및 인터랙션 엔진
 */
window.SEASONAL_PICKS_DATA = {
  "KR": {
    "1": {
      "rank": 1,
      "avgReturn": 3.0,
      "upCount": 17,
      "oddAvg": 3.02,
      "evenAvg": 2.98,
      "title": "1월 효과(January Effect)",
      "summary": "연말 세금 이슈 매도 물량 소화 및 기관의 새해 포트폴리오 재편으로 강한 상승 모멘텀이 형성되는 달.",
      "top10": [
        {
          "name": "세코닉스",
          "ticker": "053450",
          "sector": "KRX",
          "avgReturn": 10.93,
          "upYears": 10,
          "totalYears": 10,
          "prob": 100
        },
        {
          "name": "유비온",
          "ticker": "084440",
          "sector": "KRX",
          "avgReturn": 15.61,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "SFA반도체",
          "ticker": "036540",
          "sector": "반도체 후공정",
          "avgReturn": 15.35,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "NE능률",
          "ticker": "053290",
          "sector": "KRX",
          "avgReturn": 8.4,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "HLB이노베이션",
          "ticker": "024850",
          "sector": "KRX",
          "avgReturn": 8.04,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "미래생명자원",
          "ticker": "218150",
          "sector": "KRX",
          "avgReturn": 7.81,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "엘컴텍",
          "ticker": "037950",
          "sector": "KRX",
          "avgReturn": 7.27,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "아세아시멘트",
          "ticker": "183190",
          "sector": "KRX",
          "avgReturn": 6.61,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "아가방컴퍼니",
          "ticker": "013990",
          "sector": "KRX",
          "avgReturn": 5.86,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "선광",
          "ticker": "003100",
          "sector": "KRX",
          "avgReturn": 5.26,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        }
      ],
      "bottom10": [
        {
          "name": "대산F&B",
          "ticker": "065150",
          "sector": "KRX",
          "avgReturn": -5.42,
          "upYears": 0,
          "totalYears": 10,
          "prob": 0
        },
        {
          "name": "큐엠씨",
          "ticker": "136660",
          "sector": "KRX",
          "avgReturn": -13.2,
          "upYears": 1,
          "totalYears": 10,
          "prob": 10
        },
        {
          "name": "엔케이젠바이오텍코리아",
          "ticker": "182400",
          "sector": "KRX",
          "avgReturn": -10.84,
          "upYears": 1,
          "totalYears": 10,
          "prob": 10
        },
        {
          "name": "넥스트아이",
          "ticker": "137940",
          "sector": "KRX",
          "avgReturn": -7.71,
          "upYears": 1,
          "totalYears": 10,
          "prob": 10
        },
        {
          "name": "홈캐스트",
          "ticker": "064240",
          "sector": "KRX",
          "avgReturn": -7.69,
          "upYears": 1,
          "totalYears": 10,
          "prob": 10
        },
        {
          "name": "에이전트AI",
          "ticker": "060900",
          "sector": "KRX",
          "avgReturn": -6.97,
          "upYears": 1,
          "totalYears": 10,
          "prob": 10
        },
        {
          "name": "강스템바이오텍",
          "ticker": "217730",
          "sector": "KRX",
          "avgReturn": -6.63,
          "upYears": 1,
          "totalYears": 10,
          "prob": 10
        },
        {
          "name": "동양고속",
          "ticker": "084670",
          "sector": "KRX",
          "avgReturn": -6.38,
          "upYears": 1,
          "totalYears": 10,
          "prob": 10
        },
        {
          "name": "롤링스톤",
          "ticker": "214610",
          "sector": "KRX",
          "avgReturn": -4.42,
          "upYears": 1,
          "totalYears": 10,
          "prob": 10
        },
        {
          "name": "삼진제약",
          "ticker": "005500",
          "sector": "KRX",
          "avgReturn": -4.23,
          "upYears": 1,
          "totalYears": 10,
          "prob": 10
        }
      ],
      "totalYears": 29,
      "qualified70Plus": [
        {
          "name": "세코닉스",
          "ticker": "053450",
          "sector": "KRX",
          "avgReturn": 10.93,
          "upYears": 10,
          "totalYears": 10,
          "prob": 100
        },
        {
          "name": "유비온",
          "ticker": "084440",
          "sector": "KRX",
          "avgReturn": 15.61,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "SFA반도체",
          "ticker": "036540",
          "sector": "반도체 후공정",
          "avgReturn": 15.35,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "NE능률",
          "ticker": "053290",
          "sector": "KRX",
          "avgReturn": 8.4,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "HLB이노베이션",
          "ticker": "024850",
          "sector": "KRX",
          "avgReturn": 8.04,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "미래생명자원",
          "ticker": "218150",
          "sector": "KRX",
          "avgReturn": 7.81,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "엘컴텍",
          "ticker": "037950",
          "sector": "KRX",
          "avgReturn": 7.27,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "아세아시멘트",
          "ticker": "183190",
          "sector": "KRX",
          "avgReturn": 6.61,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "아가방컴퍼니",
          "ticker": "013990",
          "sector": "KRX",
          "avgReturn": 5.86,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "선광",
          "ticker": "003100",
          "sector": "KRX",
          "avgReturn": 5.26,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "대동기어",
          "ticker": "008830",
          "sector": "KRX",
          "avgReturn": 4.38,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "케이에스피",
          "ticker": "073010",
          "sector": "KRX",
          "avgReturn": 2.66,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "모베이스전자",
          "ticker": "012860",
          "sector": "KRX",
          "avgReturn": 30.36,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "제주반도체",
          "ticker": "080220",
          "sector": "KRX",
          "avgReturn": 26.73,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "한컴위드",
          "ticker": "054920",
          "sector": "KRX",
          "avgReturn": 26.51,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "현대비앤지스틸",
          "ticker": "004560",
          "sector": "KRX",
          "avgReturn": 19.79,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "비에이치아이",
          "ticker": "083650",
          "sector": "KRX",
          "avgReturn": 19.26,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "유니테크노",
          "ticker": "241690",
          "sector": "KRX",
          "avgReturn": 19.11,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "모나리자",
          "ticker": "012690",
          "sector": "KRX",
          "avgReturn": 18.35,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "미래에셋증권",
          "ticker": "006800",
          "sector": "KRX",
          "avgReturn": 15.58,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "삼화전기",
          "ticker": "009470",
          "sector": "KRX",
          "avgReturn": 15.46,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "에코앤드림",
          "ticker": "101360",
          "sector": "KRX",
          "avgReturn": 14.25,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "한화투자증권",
          "ticker": "003530",
          "sector": "KRX",
          "avgReturn": 14.12,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "오킨스전자",
          "ticker": "080580",
          "sector": "KRX",
          "avgReturn": 13.97,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "폴라리스세원",
          "ticker": "234100",
          "sector": "KRX",
          "avgReturn": 13.7,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "미코",
          "ticker": "059090",
          "sector": "KRX",
          "avgReturn": 12.98,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "GST",
          "ticker": "083450",
          "sector": "KRX",
          "avgReturn": 12.28,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "피제이전자",
          "ticker": "006140",
          "sector": "KRX",
          "avgReturn": 11.02,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "이니텍",
          "ticker": "053350",
          "sector": "KRX",
          "avgReturn": 10.8,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "성호전자",
          "ticker": "043260",
          "sector": "KRX",
          "avgReturn": 10.52,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "유진테크",
          "ticker": "084370",
          "sector": "KRX",
          "avgReturn": 10.05,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "제이티",
          "ticker": "089790",
          "sector": "KRX",
          "avgReturn": 9.98,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "엘티씨",
          "ticker": "170920",
          "sector": "KRX",
          "avgReturn": 9.89,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "해성디에스",
          "ticker": "195870",
          "sector": "KRX",
          "avgReturn": 9.8,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "글로벌에스엠",
          "ticker": "900070",
          "sector": "KRX",
          "avgReturn": 9.64,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "제너셈",
          "ticker": "217190",
          "sector": "KRX",
          "avgReturn": 9.51,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "뷰웍스",
          "ticker": "100120",
          "sector": "KRX",
          "avgReturn": 9.31,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "케이아이엔엑스",
          "ticker": "093320",
          "sector": "KRX",
          "avgReturn": 9.3,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "한국금융지주",
          "ticker": "071050",
          "sector": "KRX",
          "avgReturn": 9.26,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "어보브반도체",
          "ticker": "102120",
          "sector": "KRX",
          "avgReturn": 9.09,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "파크시스템스",
          "ticker": "140860",
          "sector": "반도체장비",
          "avgReturn": 8.97,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "삼화전자공업",
          "ticker": "011230",
          "sector": "KRX",
          "avgReturn": 8.95,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "디와이",
          "ticker": "013570",
          "sector": "KRX",
          "avgReturn": 8.87,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "한양디지텍",
          "ticker": "078350",
          "sector": "KRX",
          "avgReturn": 8.77,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "에스코넥",
          "ticker": "096630",
          "sector": "KRX",
          "avgReturn": 8.57,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "메가엠디",
          "ticker": "133750",
          "sector": "KRX",
          "avgReturn": 8.49,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "칩스앤미디어",
          "ticker": "094360",
          "sector": "KRX",
          "avgReturn": 8.3,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "LS네트웍스",
          "ticker": "000680",
          "sector": "KRX",
          "avgReturn": 8.18,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "엑셈",
          "ticker": "205100",
          "sector": "KRX",
          "avgReturn": 8.12,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "엔텔스",
          "ticker": "069410",
          "sector": "KRX",
          "avgReturn": 8.1,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "현우산업",
          "ticker": "092300",
          "sector": "KRX",
          "avgReturn": 8.0,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "케이씨씨",
          "ticker": "002380",
          "sector": "KRX",
          "avgReturn": 7.92,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "우림피티에스",
          "ticker": "101170",
          "sector": "KRX",
          "avgReturn": 7.9,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "동방선기",
          "ticker": "099410",
          "sector": "KRX",
          "avgReturn": 7.85,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "DB증권",
          "ticker": "016610",
          "sector": "KRX",
          "avgReturn": 7.68,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "삼화콘덴서공업",
          "ticker": "001820",
          "sector": "KRX",
          "avgReturn": 7.67,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "에이치시티",
          "ticker": "072990",
          "sector": "KRX",
          "avgReturn": 7.56,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "흥국에프엔비",
          "ticker": "189980",
          "sector": "KRX",
          "avgReturn": 7.35,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "푸른로보틱스",
          "ticker": "094940",
          "sector": "KRX",
          "avgReturn": 7.16,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "영우디에스피",
          "ticker": "143540",
          "sector": "KRX",
          "avgReturn": 7.13,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "티에스이",
          "ticker": "131290",
          "sector": "KRX",
          "avgReturn": 6.87,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "APS이노베이션",
          "ticker": "079810",
          "sector": "KRX",
          "avgReturn": 6.86,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "국순당",
          "ticker": "043650",
          "sector": "KRX",
          "avgReturn": 6.66,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "지에이이노더스",
          "ticker": "076340",
          "sector": "KRX",
          "avgReturn": 6.59,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "하이즈항공",
          "ticker": "221840",
          "sector": "KRX",
          "avgReturn": 6.5,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "현대글로비스",
          "ticker": "086280",
          "sector": "KRX",
          "avgReturn": 6.47,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "화신",
          "ticker": "010690",
          "sector": "KRX",
          "avgReturn": 6.46,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "엠케이전자",
          "ticker": "033160",
          "sector": "KRX",
          "avgReturn": 6.45,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "하나금융지주",
          "ticker": "086790",
          "sector": "KRX",
          "avgReturn": 6.23,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "가비아",
          "ticker": "079940",
          "sector": "KRX",
          "avgReturn": 5.92,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "알루코",
          "ticker": "001780",
          "sector": "KRX",
          "avgReturn": 5.84,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "성우전자",
          "ticker": "081580",
          "sector": "KRX",
          "avgReturn": 5.73,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "한국비엔씨",
          "ticker": "256840",
          "sector": "KRX",
          "avgReturn": 5.72,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "아세아제지",
          "ticker": "002310",
          "sector": "KRX",
          "avgReturn": 5.62,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "KB금융",
          "ticker": "105560",
          "sector": "KRX",
          "avgReturn": 5.61,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "중앙에너비스",
          "ticker": "000440",
          "sector": "KRX",
          "avgReturn": 5.57,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "기산텔레콤",
          "ticker": "035460",
          "sector": "KRX",
          "avgReturn": 5.26,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "우주일렉트로",
          "ticker": "065680",
          "sector": "KRX",
          "avgReturn": 5.18,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "케이피티유",
          "ticker": "054410",
          "sector": "KRX",
          "avgReturn": 5.1,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "NHN",
          "ticker": "181710",
          "sector": "KRX",
          "avgReturn": 4.88,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "디에스엠",
          "ticker": "104040",
          "sector": "KRX",
          "avgReturn": 4.86,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "DN오토모티브",
          "ticker": "007340",
          "sector": "KRX",
          "avgReturn": 4.55,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "동화기업",
          "ticker": "025900",
          "sector": "KRX",
          "avgReturn": 4.52,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "한양증권",
          "ticker": "001750",
          "sector": "KRX",
          "avgReturn": 4.52,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "매커스",
          "ticker": "093520",
          "sector": "KRX",
          "avgReturn": 4.35,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "누리플렉스",
          "ticker": "040160",
          "sector": "KRX",
          "avgReturn": 4.31,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "신한지주",
          "ticker": "055550",
          "sector": "KRX",
          "avgReturn": 4.29,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "한빛소프트",
          "ticker": "047080",
          "sector": "KRX",
          "avgReturn": 3.73,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "빛샘전자",
          "ticker": "072950",
          "sector": "KRX",
          "avgReturn": 3.67,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "휴스틸",
          "ticker": "005010",
          "sector": "KRX",
          "avgReturn": 3.63,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "프리티",
          "ticker": "006490",
          "sector": "KRX",
          "avgReturn": 3.39,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "에코플라스틱",
          "ticker": "038110",
          "sector": "KRX",
          "avgReturn": 2.98,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "신대양제지",
          "ticker": "016590",
          "sector": "KRX",
          "avgReturn": 2.82,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "이화산업",
          "ticker": "000760",
          "sector": "KRX",
          "avgReturn": 2.72,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "이마트",
          "ticker": "139480",
          "sector": "KRX",
          "avgReturn": 2.52,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "윌비스",
          "ticker": "008600",
          "sector": "KRX",
          "avgReturn": 1.82,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "참엔지니어링",
          "ticker": "009310",
          "sector": "KRX",
          "avgReturn": 1.2,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "기업은행",
          "ticker": "024110",
          "sector": "KRX",
          "avgReturn": 0.85,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "고려제강",
          "ticker": "002240",
          "sector": "KRX",
          "avgReturn": 0.77,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "씨이랩",
          "ticker": "189330",
          "sector": "KRX",
          "avgReturn": 31.79,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "쎄트렉아이",
          "ticker": "099320",
          "sector": "우주항공",
          "avgReturn": 29.99,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "비큐AI",
          "ticker": "148780",
          "sector": "KRX",
          "avgReturn": 29.6,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "러셀",
          "ticker": "217500",
          "sector": "KRX",
          "avgReturn": 22.78,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "제주은행",
          "ticker": "006220",
          "sector": "KRX",
          "avgReturn": 20.84,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "디와이디",
          "ticker": "219550",
          "sector": "KRX",
          "avgReturn": 19.89,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "SFA넥셀",
          "ticker": "222080",
          "sector": "KRX",
          "avgReturn": 18.69,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "평화홀딩스",
          "ticker": "010770",
          "sector": "KRX",
          "avgReturn": 18.07,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "아진엑스텍",
          "ticker": "059120",
          "sector": "KRX",
          "avgReturn": 16.56,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "평화산업",
          "ticker": "090080",
          "sector": "KRX",
          "avgReturn": 16.19,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "제이케이시냅스",
          "ticker": "060230",
          "sector": "KRX",
          "avgReturn": 15.94,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "티엔엔터테인먼트",
          "ticker": "131100",
          "sector": "KRX",
          "avgReturn": 15.59,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "엠로",
          "ticker": "058970",
          "sector": "KRX",
          "avgReturn": 15.45,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "아이에이",
          "ticker": "038880",
          "sector": "KRX",
          "avgReturn": 15.31,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "다우데이타",
          "ticker": "032190",
          "sector": "IT서비스",
          "avgReturn": 15.12,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "프로텍",
          "ticker": "053610",
          "sector": "KRX",
          "avgReturn": 14.71,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "디지캡",
          "ticker": "197140",
          "sector": "KRX",
          "avgReturn": 14.36,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "에프에스티",
          "ticker": "036810",
          "sector": "KRX",
          "avgReturn": 14.29,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "링크제니시스",
          "ticker": "219420",
          "sector": "KRX",
          "avgReturn": 14.19,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "리노공업",
          "ticker": "058470",
          "sector": "KRX",
          "avgReturn": 13.41,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한미반도체",
          "ticker": "042700",
          "sector": "KRX",
          "avgReturn": 13.33,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "큐렉소",
          "ticker": "060280",
          "sector": "KRX",
          "avgReturn": 13.25,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "동방",
          "ticker": "004140",
          "sector": "KRX",
          "avgReturn": 13.24,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "넥써쓰",
          "ticker": "205500",
          "sector": "KRX",
          "avgReturn": 13.15,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "티웨이홀딩스",
          "ticker": "004870",
          "sector": "KRX",
          "avgReturn": 13.12,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "인터엠",
          "ticker": "017250",
          "sector": "KRX",
          "avgReturn": 13.09,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "아이크래프트",
          "ticker": "052460",
          "sector": "KRX",
          "avgReturn": 12.96,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "감성코퍼레이션",
          "ticker": "036620",
          "sector": "KRX",
          "avgReturn": 12.86,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "로체시스템즈",
          "ticker": "071280",
          "sector": "KRX",
          "avgReturn": 12.83,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "에스피지",
          "ticker": "058610",
          "sector": "KRX",
          "avgReturn": 12.71,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "피에스케이홀딩스",
          "ticker": "031980",
          "sector": "KRX",
          "avgReturn": 12.58,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "대영포장",
          "ticker": "014160",
          "sector": "KRX",
          "avgReturn": 12.58,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "유니셈",
          "ticker": "036200",
          "sector": "KRX",
          "avgReturn": 12.38,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "유니트론텍",
          "ticker": "142210",
          "sector": "KRX",
          "avgReturn": 12.02,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "TPC로보틱스",
          "ticker": "048770",
          "sector": "KRX",
          "avgReturn": 11.84,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "케이사인",
          "ticker": "192250",
          "sector": "KRX",
          "avgReturn": 11.77,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "와이지-원",
          "ticker": "019210",
          "sector": "KRX",
          "avgReturn": 11.69,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "조이시티",
          "ticker": "067000",
          "sector": "KRX",
          "avgReturn": 11.56,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "픽셀플러스",
          "ticker": "087600",
          "sector": "KRX",
          "avgReturn": 11.5,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "파워로직스",
          "ticker": "047310",
          "sector": "KRX",
          "avgReturn": 11.49,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "세원물산",
          "ticker": "024830",
          "sector": "KRX",
          "avgReturn": 11.49,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "와이씨",
          "ticker": "232140",
          "sector": "KRX",
          "avgReturn": 11.39,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한울소재과학",
          "ticker": "091440",
          "sector": "KRX",
          "avgReturn": 11.39,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "iMBC",
          "ticker": "052220",
          "sector": "KRX",
          "avgReturn": 11.13,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "인텍플러스",
          "ticker": "064290",
          "sector": "KRX",
          "avgReturn": 11.08,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "인텔리안테크",
          "ticker": "189300",
          "sector": "통신장비",
          "avgReturn": 11.01,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "데브시스터즈",
          "ticker": "194480",
          "sector": "KRX",
          "avgReturn": 11.01,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "케이프",
          "ticker": "064820",
          "sector": "KRX",
          "avgReturn": 10.98,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "비츠로셀",
          "ticker": "082920",
          "sector": "KRX",
          "avgReturn": 10.94,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "깨끗한나라",
          "ticker": "004540",
          "sector": "KRX",
          "avgReturn": 10.9,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "갤럭시아에스엠",
          "ticker": "011420",
          "sector": "KRX",
          "avgReturn": 10.49,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "KS인더스트리",
          "ticker": "101000",
          "sector": "KRX",
          "avgReturn": 10.25,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한컴",
          "ticker": "030520",
          "sector": "KRX",
          "avgReturn": 10.11,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "SK증권",
          "ticker": "001510",
          "sector": "KRX",
          "avgReturn": 10.07,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "금호석유화학",
          "ticker": "011780",
          "sector": "KRX",
          "avgReturn": 10.05,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "팜스코",
          "ticker": "036580",
          "sector": "KRX",
          "avgReturn": 9.99,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "에이디테크놀로지",
          "ticker": "200710",
          "sector": "KRX",
          "avgReturn": 9.78,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "아진산업",
          "ticker": "013310",
          "sector": "KRX",
          "avgReturn": 9.56,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "SHD",
          "ticker": "001770",
          "sector": "KRX",
          "avgReturn": 9.54,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "에이팩트",
          "ticker": "200470",
          "sector": "KRX",
          "avgReturn": 9.35,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "KTcs",
          "ticker": "058850",
          "sector": "KRX",
          "avgReturn": 9.34,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "제우스",
          "ticker": "079370",
          "sector": "KRX",
          "avgReturn": 9.33,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한국전자인증",
          "ticker": "041460",
          "sector": "KRX",
          "avgReturn": 9.18,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "키움증권",
          "ticker": "039490",
          "sector": "KRX",
          "avgReturn": 9.17,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "삼표시멘트",
          "ticker": "038500",
          "sector": "KRX",
          "avgReturn": 9.13,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "아고스",
          "ticker": "175140",
          "sector": "KRX",
          "avgReturn": 9.11,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "현대건설",
          "ticker": "000720",
          "sector": "KRX",
          "avgReturn": 9.11,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "갤럭시아머니트리",
          "ticker": "094480",
          "sector": "KRX",
          "avgReturn": 9.08,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "퍼스텍",
          "ticker": "010820",
          "sector": "KRX",
          "avgReturn": 9.05,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "아이텍",
          "ticker": "119830",
          "sector": "KRX",
          "avgReturn": 9.02,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "코스모화학",
          "ticker": "005420",
          "sector": "KRX",
          "avgReturn": 9.01,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "휴마시스",
          "ticker": "205470",
          "sector": "KRX",
          "avgReturn": 8.94,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "지엔씨에너지",
          "ticker": "119850",
          "sector": "KRX",
          "avgReturn": 8.77,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "코아시아",
          "ticker": "045970",
          "sector": "KRX",
          "avgReturn": 8.76,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "성창오토텍",
          "ticker": "080470",
          "sector": "KRX",
          "avgReturn": 8.74,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "클래시스",
          "ticker": "214150",
          "sector": "KRX",
          "avgReturn": 8.72,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "화인베스틸",
          "ticker": "133820",
          "sector": "KRX",
          "avgReturn": 8.71,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "아진전자부품",
          "ticker": "009320",
          "sector": "KRX",
          "avgReturn": 8.68,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "위메이드맥스",
          "ticker": "101730",
          "sector": "KRX",
          "avgReturn": 8.66,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한국석유공업",
          "ticker": "004090",
          "sector": "KRX",
          "avgReturn": 8.61,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한화",
          "ticker": "000880",
          "sector": "KRX",
          "avgReturn": 8.58,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "인성정보",
          "ticker": "033230",
          "sector": "KRX",
          "avgReturn": 8.54,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "삼보모터스",
          "ticker": "053700",
          "sector": "KRX",
          "avgReturn": 8.51,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "로보로보",
          "ticker": "215100",
          "sector": "KRX",
          "avgReturn": 8.46,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "신화프리텍",
          "ticker": "095190",
          "sector": "KRX",
          "avgReturn": 8.34,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "에스엘",
          "ticker": "005850",
          "sector": "KRX",
          "avgReturn": 8.25,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "세진중공업",
          "ticker": "075580",
          "sector": "KRX",
          "avgReturn": 8.08,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "유진증권",
          "ticker": "001200",
          "sector": "KRX",
          "avgReturn": 8.06,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "희림",
          "ticker": "037440",
          "sector": "KRX",
          "avgReturn": 8.05,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "엠씨넥스",
          "ticker": "097520",
          "sector": "KRX",
          "avgReturn": 7.84,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "SNT모티브",
          "ticker": "064960",
          "sector": "KRX",
          "avgReturn": 7.78,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "모아텍",
          "ticker": "033200",
          "sector": "KRX",
          "avgReturn": 7.78,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "알톤",
          "ticker": "123750",
          "sector": "KRX",
          "avgReturn": 7.74,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "보성파워텍",
          "ticker": "006910",
          "sector": "KRX",
          "avgReturn": 7.71,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "서플러스글로벌",
          "ticker": "140070",
          "sector": "KRX",
          "avgReturn": 7.65,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "세원정공",
          "ticker": "021820",
          "sector": "KRX",
          "avgReturn": 7.65,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "아스트",
          "ticker": "067390",
          "sector": "KRX",
          "avgReturn": 7.64,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "SY동아",
          "ticker": "041930",
          "sector": "KRX",
          "avgReturn": 7.56,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "링크드",
          "ticker": "193250",
          "sector": "KRX",
          "avgReturn": 7.52,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "주성엔지니어링",
          "ticker": "036930",
          "sector": "KRX",
          "avgReturn": 7.49,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "피앤씨테크",
          "ticker": "237750",
          "sector": "KRX",
          "avgReturn": 7.47,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "뉴인텍",
          "ticker": "012340",
          "sector": "KRX",
          "avgReturn": 7.32,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "아바코",
          "ticker": "083930",
          "sector": "KRX",
          "avgReturn": 7.25,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "비츠로테크",
          "ticker": "042370",
          "sector": "KRX",
          "avgReturn": 7.25,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "대한전선",
          "ticker": "001440",
          "sector": "KRX",
          "avgReturn": 7.22,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "기아",
          "ticker": "000270",
          "sector": "KRX",
          "avgReturn": 7.2,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "이미지스",
          "ticker": "115610",
          "sector": "KRX",
          "avgReturn": 7.16,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "NHN KCP",
          "ticker": "060250",
          "sector": "KRX",
          "avgReturn": 7.16,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "대주전자재료",
          "ticker": "078600",
          "sector": "KRX",
          "avgReturn": 7.09,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "슈프리마에이치큐",
          "ticker": "094840",
          "sector": "KRX",
          "avgReturn": 7.07,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "우양피앤엘",
          "ticker": "002420",
          "sector": "KRX",
          "avgReturn": 7.05,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "와이엔텍",
          "ticker": "067900",
          "sector": "KRX",
          "avgReturn": 6.94,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "인티큐브",
          "ticker": "070590",
          "sector": "KRX",
          "avgReturn": 6.94,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "동일금속",
          "ticker": "109860",
          "sector": "KRX",
          "avgReturn": 6.92,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "태광산업",
          "ticker": "003240",
          "sector": "KRX",
          "avgReturn": 6.91,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "신세계I&C",
          "ticker": "035510",
          "sector": "KRX",
          "avgReturn": 6.9,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "원익피앤이",
          "ticker": "217820",
          "sector": "KRX",
          "avgReturn": 6.88,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "뉴파워프라즈마",
          "ticker": "144960",
          "sector": "KRX",
          "avgReturn": 6.87,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "세방",
          "ticker": "004360",
          "sector": "KRX",
          "avgReturn": 6.87,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "메가스터디교육",
          "ticker": "215200",
          "sector": "KRX",
          "avgReturn": 6.82,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "듀켐바이오",
          "ticker": "176750",
          "sector": "KRX",
          "avgReturn": 6.74,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "GRT",
          "ticker": "900290",
          "sector": "KRX",
          "avgReturn": 6.66,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "PKC",
          "ticker": "001340",
          "sector": "KRX",
          "avgReturn": 6.61,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "퀀텀레일",
          "ticker": "070300",
          "sector": "KRX",
          "avgReturn": 6.53,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "네패스",
          "ticker": "033640",
          "sector": "KRX",
          "avgReturn": 6.48,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "티에이치엔",
          "ticker": "019180",
          "sector": "KRX",
          "avgReturn": 6.46,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "대양전기공업",
          "ticker": "108380",
          "sector": "KRX",
          "avgReturn": 6.45,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "SK",
          "ticker": "034730",
          "sector": "지주사",
          "avgReturn": 6.39,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "포시에스",
          "ticker": "189690",
          "sector": "KRX",
          "avgReturn": 6.26,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "대원전선",
          "ticker": "006340",
          "sector": "KRX",
          "avgReturn": 6.16,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "흥아해운",
          "ticker": "003280",
          "sector": "KRX",
          "avgReturn": 6.15,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "아이앤씨",
          "ticker": "052860",
          "sector": "KRX",
          "avgReturn": 6.13,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "특수건설",
          "ticker": "026150",
          "sector": "KRX",
          "avgReturn": 6.13,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "NH투자증권",
          "ticker": "005940",
          "sector": "KRX",
          "avgReturn": 6.0,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "베뉴지",
          "ticker": "019010",
          "sector": "KRX",
          "avgReturn": 5.98,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "폴라리스오피스",
          "ticker": "041020",
          "sector": "KRX",
          "avgReturn": 5.87,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "삼영",
          "ticker": "003720",
          "sector": "KRX",
          "avgReturn": 5.86,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "지엠비코리아",
          "ticker": "013870",
          "sector": "KRX",
          "avgReturn": 5.79,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "인피니트헬스케어",
          "ticker": "071200",
          "sector": "KRX",
          "avgReturn": 5.77,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "블루산업개발",
          "ticker": "006740",
          "sector": "KRX",
          "avgReturn": 5.72,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "성우테크론",
          "ticker": "045300",
          "sector": "KRX",
          "avgReturn": 5.6,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "SNT다이내믹스",
          "ticker": "003570",
          "sector": "KRX",
          "avgReturn": 5.51,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "비엠티",
          "ticker": "086670",
          "sector": "KRX",
          "avgReturn": 5.48,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "모두투어",
          "ticker": "080160",
          "sector": "KRX",
          "avgReturn": 5.37,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "스퀘어텍",
          "ticker": "148250",
          "sector": "KRX",
          "avgReturn": 5.36,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "이상네트웍스",
          "ticker": "080010",
          "sector": "KRX",
          "avgReturn": 5.31,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "대한항공",
          "ticker": "003490",
          "sector": "KRX",
          "avgReturn": 5.28,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "캠시스",
          "ticker": "050110",
          "sector": "KRX",
          "avgReturn": 5.27,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "삼성물산",
          "ticker": "028260",
          "sector": "KRX",
          "avgReturn": 5.26,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "오리엔탈정공",
          "ticker": "014940",
          "sector": "KRX",
          "avgReturn": 5.26,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "하이스틸",
          "ticker": "071090",
          "sector": "KRX",
          "avgReturn": 5.2,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "NI스틸",
          "ticker": "008260",
          "sector": "KRX",
          "avgReturn": 5.19,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "HLB제약",
          "ticker": "047920",
          "sector": "KRX",
          "avgReturn": 5.14,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "삼진엘앤디",
          "ticker": "054090",
          "sector": "KRX",
          "avgReturn": 5.12,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "케이바이오랩스",
          "ticker": "038530",
          "sector": "KRX",
          "avgReturn": 5.12,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "인지소프트",
          "ticker": "100030",
          "sector": "KRX",
          "avgReturn": 5.04,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "MDS스피어",
          "ticker": "009810",
          "sector": "KRX",
          "avgReturn": 5.02,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "유성티엔에스",
          "ticker": "024800",
          "sector": "KRX",
          "avgReturn": 4.98,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "포스코퓨처엠",
          "ticker": "003670",
          "sector": "KRX",
          "avgReturn": 4.97,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "디에스케이",
          "ticker": "109740",
          "sector": "KRX",
          "avgReturn": 4.91,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한미글로벌",
          "ticker": "053690",
          "sector": "KRX",
          "avgReturn": 4.86,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "동원시스템즈",
          "ticker": "014820",
          "sector": "KRX",
          "avgReturn": 4.85,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "디에이피",
          "ticker": "066900",
          "sector": "KRX",
          "avgReturn": 4.81,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "일진전기",
          "ticker": "103590",
          "sector": "KRX",
          "avgReturn": 4.78,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "삼천리",
          "ticker": "004690",
          "sector": "KRX",
          "avgReturn": 4.78,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "페이퍼코리아",
          "ticker": "001020",
          "sector": "KRX",
          "avgReturn": 4.78,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "피델릭스",
          "ticker": "032580",
          "sector": "KRX",
          "avgReturn": 4.77,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "엠에스오토텍",
          "ticker": "123040",
          "sector": "KRX",
          "avgReturn": 4.76,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "삼목에스폼",
          "ticker": "018310",
          "sector": "KRX",
          "avgReturn": 4.76,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "위메이드",
          "ticker": "112040",
          "sector": "KRX",
          "avgReturn": 4.72,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "디와이파워",
          "ticker": "210540",
          "sector": "KRX",
          "avgReturn": 4.7,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "신영증권",
          "ticker": "001720",
          "sector": "KRX",
          "avgReturn": 4.59,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "자비스",
          "ticker": "254120",
          "sector": "KRX",
          "avgReturn": 4.58,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "KX하이텍",
          "ticker": "052900",
          "sector": "KRX",
          "avgReturn": 4.55,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "네이블",
          "ticker": "153460",
          "sector": "KRX",
          "avgReturn": 4.54,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "서연",
          "ticker": "007860",
          "sector": "KRX",
          "avgReturn": 4.53,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "성도이엔지",
          "ticker": "037350",
          "sector": "KRX",
          "avgReturn": 4.5,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "서연이화",
          "ticker": "200880",
          "sector": "KRX",
          "avgReturn": 4.46,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "안랩",
          "ticker": "053800",
          "sector": "KRX",
          "avgReturn": 4.45,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "대림제지",
          "ticker": "017650",
          "sector": "KRX",
          "avgReturn": 4.42,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "덕신이피씨",
          "ticker": "090410",
          "sector": "KRX",
          "avgReturn": 4.36,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "대동스틸",
          "ticker": "048470",
          "sector": "KRX",
          "avgReturn": 4.34,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "대한해운",
          "ticker": "005880",
          "sector": "KRX",
          "avgReturn": 4.33,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "원림",
          "ticker": "005820",
          "sector": "KRX",
          "avgReturn": 4.33,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "오이솔루션",
          "ticker": "138080",
          "sector": "KRX",
          "avgReturn": 4.32,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "삼성전기",
          "ticker": "009150",
          "sector": "KRX",
          "avgReturn": 4.28,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "두올",
          "ticker": "016740",
          "sector": "KRX",
          "avgReturn": 4.18,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "삼성바이오로직스",
          "ticker": "207940",
          "sector": "바이오",
          "avgReturn": 4.14,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "풍산",
          "ticker": "103140",
          "sector": "KRX",
          "avgReturn": 4.11,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "iM금융지주",
          "ticker": "139130",
          "sector": "KRX",
          "avgReturn": 4.09,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "디엔에프",
          "ticker": "092070",
          "sector": "KRX",
          "avgReturn": 4.03,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "제로투세븐",
          "ticker": "159580",
          "sector": "KRX",
          "avgReturn": 3.98,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "세아제강지주",
          "ticker": "003030",
          "sector": "KRX",
          "avgReturn": 3.96,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "SNT에너지",
          "ticker": "100840",
          "sector": "KRX",
          "avgReturn": 3.92,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "웹스",
          "ticker": "196700",
          "sector": "KRX",
          "avgReturn": 3.87,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "흥국화재",
          "ticker": "000540",
          "sector": "KRX",
          "avgReturn": 3.75,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "티이엠씨씨엔에스",
          "ticker": "241790",
          "sector": "KRX",
          "avgReturn": 3.71,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "오디텍",
          "ticker": "080520",
          "sector": "KRX",
          "avgReturn": 3.71,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한일단조",
          "ticker": "024740",
          "sector": "KRX",
          "avgReturn": 3.69,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "미투온",
          "ticker": "201490",
          "sector": "KRX",
          "avgReturn": 3.61,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "미래에셋생명",
          "ticker": "085620",
          "sector": "KRX",
          "avgReturn": 3.51,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "YG PLUS",
          "ticker": "037270",
          "sector": "KRX",
          "avgReturn": 3.49,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "에이스테크",
          "ticker": "088800",
          "sector": "KRX",
          "avgReturn": 3.47,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "LB세미콘",
          "ticker": "061970",
          "sector": "KRX",
          "avgReturn": 3.44,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "LX세미콘",
          "ticker": "108320",
          "sector": "KRX",
          "avgReturn": 3.39,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "우리넷",
          "ticker": "115440",
          "sector": "KRX",
          "avgReturn": 3.37,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "우리엔터프라이즈",
          "ticker": "037400",
          "sector": "KRX",
          "avgReturn": 3.36,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한탑",
          "ticker": "002680",
          "sector": "KRX",
          "avgReturn": 3.33,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "코리안리",
          "ticker": "003690",
          "sector": "KRX",
          "avgReturn": 3.3,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "대호특수강",
          "ticker": "021040",
          "sector": "KRX",
          "avgReturn": 3.25,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "슈피겐코리아",
          "ticker": "192440",
          "sector": "KRX",
          "avgReturn": 3.21,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "이루온",
          "ticker": "065440",
          "sector": "KRX",
          "avgReturn": 3.2,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "대신증권",
          "ticker": "003540",
          "sector": "KRX",
          "avgReturn": 3.2,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "NICE평가정보",
          "ticker": "030190",
          "sector": "KRX",
          "avgReturn": 3.19,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "서울전자통신",
          "ticker": "027040",
          "sector": "KRX",
          "avgReturn": 3.19,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "하나투어",
          "ticker": "039130",
          "sector": "KRX",
          "avgReturn": 3.15,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "바텍",
          "ticker": "043150",
          "sector": "KRX",
          "avgReturn": 3.13,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "남해화학",
          "ticker": "025860",
          "sector": "KRX",
          "avgReturn": 3.07,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한일철강",
          "ticker": "002220",
          "sector": "KRX",
          "avgReturn": 3.05,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "대창",
          "ticker": "012800",
          "sector": "KRX",
          "avgReturn": 3.04,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "알서포트",
          "ticker": "131370",
          "sector": "KRX",
          "avgReturn": 3.03,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한솔로지스틱스",
          "ticker": "009180",
          "sector": "KRX",
          "avgReturn": 2.95,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "엘디티",
          "ticker": "096870",
          "sector": "KRX",
          "avgReturn": 2.9,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "넵튠",
          "ticker": "217270",
          "sector": "KRX",
          "avgReturn": 2.88,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "큐에스아이",
          "ticker": "066310",
          "sector": "KRX",
          "avgReturn": 2.86,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "DXVX",
          "ticker": "180400",
          "sector": "KRX",
          "avgReturn": 2.85,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "아시아경제",
          "ticker": "127710",
          "sector": "KRX",
          "avgReturn": 2.77,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "참좋은여행",
          "ticker": "094850",
          "sector": "KRX",
          "avgReturn": 2.75,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "SNT홀딩스",
          "ticker": "036530",
          "sector": "KRX",
          "avgReturn": 2.67,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "우성",
          "ticker": "006980",
          "sector": "KRX",
          "avgReturn": 2.64,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "오픈베이스",
          "ticker": "049480",
          "sector": "KRX",
          "avgReturn": 2.6,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한화솔루션",
          "ticker": "009830",
          "sector": "KRX",
          "avgReturn": 2.59,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "심텍홀딩스",
          "ticker": "036710",
          "sector": "KRX",
          "avgReturn": 2.54,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "동아지질",
          "ticker": "028100",
          "sector": "KRX",
          "avgReturn": 2.53,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "화천기계",
          "ticker": "010660",
          "sector": "KRX",
          "avgReturn": 2.47,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "현대공업",
          "ticker": "170030",
          "sector": "KRX",
          "avgReturn": 2.43,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "LG화학",
          "ticker": "051910",
          "sector": "KRX",
          "avgReturn": 2.42,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "케이씨티시",
          "ticker": "009070",
          "sector": "KRX",
          "avgReturn": 2.35,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "청보",
          "ticker": "013720",
          "sector": "KRX",
          "avgReturn": 2.29,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "CJ프레시웨이",
          "ticker": "051500",
          "sector": "KRX",
          "avgReturn": 2.28,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "에스에이엠티",
          "ticker": "031330",
          "sector": "KRX",
          "avgReturn": 2.26,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한화생명",
          "ticker": "088350",
          "sector": "KRX",
          "avgReturn": 2.25,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "지에스이",
          "ticker": "053050",
          "sector": "KRX",
          "avgReturn": 2.23,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "휴니드테크놀러지스",
          "ticker": "005870",
          "sector": "KRX",
          "avgReturn": 2.21,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "이구산업",
          "ticker": "025820",
          "sector": "KRX",
          "avgReturn": 1.97,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "누리플랜",
          "ticker": "069140",
          "sector": "KRX",
          "avgReturn": 1.96,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "바른손이앤에이",
          "ticker": "035620",
          "sector": "KRX",
          "avgReturn": 1.94,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한국수출포장공업",
          "ticker": "002200",
          "sector": "KRX",
          "avgReturn": 1.9,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "엠투엔",
          "ticker": "033310",
          "sector": "KRX",
          "avgReturn": 1.89,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "TJ미디어",
          "ticker": "032540",
          "sector": "KRX",
          "avgReturn": 1.89,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "네오리진",
          "ticker": "094860",
          "sector": "KRX",
          "avgReturn": 1.83,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "조선선재",
          "ticker": "120030",
          "sector": "KRX",
          "avgReturn": 1.82,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "태양",
          "ticker": "053620",
          "sector": "KRX",
          "avgReturn": 1.79,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "화천기공",
          "ticker": "000850",
          "sector": "KRX",
          "avgReturn": 1.75,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "삼영무역",
          "ticker": "002810",
          "sector": "KRX",
          "avgReturn": 1.75,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "세우글로벌",
          "ticker": "013000",
          "sector": "KRX",
          "avgReturn": 1.58,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "캐스텍코리아",
          "ticker": "071850",
          "sector": "KRX",
          "avgReturn": 1.38,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "KSS해운",
          "ticker": "044450",
          "sector": "KRX",
          "avgReturn": 1.38,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "HLB펩",
          "ticker": "196300",
          "sector": "KRX",
          "avgReturn": 1.23,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "유니온머티리얼",
          "ticker": "047400",
          "sector": "KRX",
          "avgReturn": 1.23,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "대성홀딩스",
          "ticker": "016710",
          "sector": "KRX",
          "avgReturn": 1.07,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "샘표",
          "ticker": "007540",
          "sector": "KRX",
          "avgReturn": 0.78,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "무림페이퍼",
          "ticker": "009200",
          "sector": "KRX",
          "avgReturn": 0.74,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "넥센타이어",
          "ticker": "002350",
          "sector": "KRX",
          "avgReturn": 0.53,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "후성",
          "ticker": "093370",
          "sector": "KRX",
          "avgReturn": 0.49,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "롯데관광개발",
          "ticker": "032350",
          "sector": "KRX",
          "avgReturn": 0.33,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "동일고무벨트",
          "ticker": "163560",
          "sector": "KRX",
          "avgReturn": 0.2,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "신흥",
          "ticker": "004080",
          "sector": "KRX",
          "avgReturn": 0.17,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "고려산업",
          "ticker": "002140",
          "sector": "KRX",
          "avgReturn": 0.08,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "삼성화재해상보험",
          "ticker": "000810",
          "sector": "KRX",
          "avgReturn": -0.21,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "현대엘리베이터",
          "ticker": "017800",
          "sector": "KRX",
          "avgReturn": -0.48,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "아센디오",
          "ticker": "012170",
          "sector": "KRX",
          "avgReturn": -0.5,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "PI첨단소재",
          "ticker": "178920",
          "sector": "KRX",
          "avgReturn": -0.71,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한국자산신탁",
          "ticker": "123890",
          "sector": "KRX",
          "avgReturn": -1.1,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        }
      ]
    },
    "2": {
      "rank": 7,
      "avgReturn": 0.5,
      "upCount": 15,
      "oddAvg": -0.76,
      "evenAvg": 1.67,
      "title": "투자 혹한기 대비",
      "summary": "거래일수 부족과 설 연휴, 전년도 4분기 실적 발표가 겹치며 변동성이 커지고 홀수해에도 약세를 보이는 구간.",
      "top10": [
        {
          "name": "아이마켓코리아",
          "ticker": "122900",
          "sector": "KRX",
          "avgReturn": 4.78,
          "upYears": 10,
          "totalYears": 10,
          "prob": 100
        },
        {
          "name": "에코프로",
          "ticker": "086520",
          "sector": "2차전지소재 지주사",
          "avgReturn": 22.52,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "삼천당제약",
          "ticker": "000250",
          "sector": "KRX",
          "avgReturn": 17.34,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "블루탑",
          "ticker": "191600",
          "sector": "KRX",
          "avgReturn": 16.22,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "데이터스트림즈",
          "ticker": "199150",
          "sector": "KRX",
          "avgReturn": 13.63,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "블루콤",
          "ticker": "033560",
          "sector": "KRX",
          "avgReturn": 12.65,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "매커스",
          "ticker": "093520",
          "sector": "KRX",
          "avgReturn": 10.76,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "에이블씨엔씨",
          "ticker": "078520",
          "sector": "KRX",
          "avgReturn": 9.44,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "비상교육",
          "ticker": "100220",
          "sector": "KRX",
          "avgReturn": 7.45,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "무림페이퍼",
          "ticker": "009200",
          "sector": "KRX",
          "avgReturn": 5.93,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        }
      ],
      "bottom10": [
        {
          "name": "파인텍",
          "ticker": "131760",
          "sector": "KRX",
          "avgReturn": -8.22,
          "upYears": 0,
          "totalYears": 10,
          "prob": 0
        },
        {
          "name": "우리바이오",
          "ticker": "082850",
          "sector": "KRX",
          "avgReturn": -8.17,
          "upYears": 0,
          "totalYears": 10,
          "prob": 0
        },
        {
          "name": "아이에이",
          "ticker": "038880",
          "sector": "KRX",
          "avgReturn": -7.2,
          "upYears": 0,
          "totalYears": 10,
          "prob": 0
        },
        {
          "name": "인바이츠바이오코아",
          "ticker": "216400",
          "sector": "KRX",
          "avgReturn": -6.37,
          "upYears": 0,
          "totalYears": 10,
          "prob": 0
        },
        {
          "name": "정원엔시스",
          "ticker": "045510",
          "sector": "KRX",
          "avgReturn": -3.61,
          "upYears": 0,
          "totalYears": 10,
          "prob": 0
        },
        {
          "name": "루트K",
          "ticker": "195990",
          "sector": "KRX",
          "avgReturn": -13.01,
          "upYears": 1,
          "totalYears": 10,
          "prob": 10
        },
        {
          "name": "넥써쓰",
          "ticker": "205500",
          "sector": "KRX",
          "avgReturn": -11.02,
          "upYears": 1,
          "totalYears": 10,
          "prob": 10
        },
        {
          "name": "에이루트",
          "ticker": "096690",
          "sector": "KRX",
          "avgReturn": -9.96,
          "upYears": 1,
          "totalYears": 10,
          "prob": 10
        },
        {
          "name": "엘앤케이바이오",
          "ticker": "156100",
          "sector": "KRX",
          "avgReturn": -9.59,
          "upYears": 1,
          "totalYears": 10,
          "prob": 10
        },
        {
          "name": "에이프로젠",
          "ticker": "007460",
          "sector": "KRX",
          "avgReturn": -9.35,
          "upYears": 1,
          "totalYears": 10,
          "prob": 10
        }
      ],
      "totalYears": 29,
      "qualified70Plus": [
        {
          "name": "아이마켓코리아",
          "ticker": "122900",
          "sector": "KRX",
          "avgReturn": 4.78,
          "upYears": 10,
          "totalYears": 10,
          "prob": 100
        },
        {
          "name": "에코프로",
          "ticker": "086520",
          "sector": "2차전지소재 지주사",
          "avgReturn": 22.52,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "삼천당제약",
          "ticker": "000250",
          "sector": "KRX",
          "avgReturn": 17.34,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "블루탑",
          "ticker": "191600",
          "sector": "KRX",
          "avgReturn": 16.22,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "데이터스트림즈",
          "ticker": "199150",
          "sector": "KRX",
          "avgReturn": 13.63,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "블루콤",
          "ticker": "033560",
          "sector": "KRX",
          "avgReturn": 12.65,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "매커스",
          "ticker": "093520",
          "sector": "KRX",
          "avgReturn": 10.76,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "에이블씨엔씨",
          "ticker": "078520",
          "sector": "KRX",
          "avgReturn": 9.44,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "비상교육",
          "ticker": "100220",
          "sector": "KRX",
          "avgReturn": 7.45,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "무림페이퍼",
          "ticker": "009200",
          "sector": "KRX",
          "avgReturn": 5.93,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "파세코",
          "ticker": "037070",
          "sector": "KRX",
          "avgReturn": 5.85,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "카카오",
          "ticker": "035720",
          "sector": "KRX",
          "avgReturn": 5.38,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "빙그레",
          "ticker": "005180",
          "sector": "KRX",
          "avgReturn": 4.97,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "글로벌텍스프리",
          "ticker": "204620",
          "sector": "KRX",
          "avgReturn": 4.11,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "맥쿼리인프라",
          "ticker": "088980",
          "sector": "KRX",
          "avgReturn": 2.11,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "이엠티",
          "ticker": "232530",
          "sector": "KRX",
          "avgReturn": 39.86,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "엠에스오토텍",
          "ticker": "123040",
          "sector": "KRX",
          "avgReturn": 14.79,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "젬백스",
          "ticker": "082270",
          "sector": "바이오",
          "avgReturn": 13.16,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "아이케이세미콘",
          "ticker": "149010",
          "sector": "KRX",
          "avgReturn": 9.99,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "모헨즈",
          "ticker": "006920",
          "sector": "KRX",
          "avgReturn": 9.32,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "미원상사",
          "ticker": "002840",
          "sector": "KRX",
          "avgReturn": 8.94,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "쇼박스",
          "ticker": "086980",
          "sector": "KRX",
          "avgReturn": 8.81,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "삼부토건",
          "ticker": "001470",
          "sector": "KRX",
          "avgReturn": 8.65,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "DB손해보험",
          "ticker": "005830",
          "sector": "KRX",
          "avgReturn": 7.4,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "롯데케미칼",
          "ticker": "011170",
          "sector": "KRX",
          "avgReturn": 7.05,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "아이티센글로벌",
          "ticker": "124500",
          "sector": "IT서비스",
          "avgReturn": 6.73,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "제이엠아이",
          "ticker": "033050",
          "sector": "KRX",
          "avgReturn": 6.68,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "KG에코솔루션",
          "ticker": "151860",
          "sector": "KRX",
          "avgReturn": 6.67,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "인바디",
          "ticker": "041830",
          "sector": "KRX",
          "avgReturn": 6.39,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "쎄트렉아이",
          "ticker": "099320",
          "sector": "KRX",
          "avgReturn": 6.21,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "제너셈",
          "ticker": "217190",
          "sector": "KRX",
          "avgReturn": 5.98,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "세보엠이씨",
          "ticker": "011560",
          "sector": "KRX",
          "avgReturn": 5.93,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "한국타이어앤테크놀로지",
          "ticker": "161390",
          "sector": "타이어",
          "avgReturn": 5.45,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "현대퓨처넷",
          "ticker": "126560",
          "sector": "KRX",
          "avgReturn": 5.18,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "KPX케미칼",
          "ticker": "025000",
          "sector": "KRX",
          "avgReturn": 4.96,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "SIMPAC",
          "ticker": "009160",
          "sector": "KRX",
          "avgReturn": 4.83,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "삼영무역",
          "ticker": "002810",
          "sector": "KRX",
          "avgReturn": 4.68,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "한국금융지주",
          "ticker": "071050",
          "sector": "KRX",
          "avgReturn": 4.65,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "신영증권",
          "ticker": "001720",
          "sector": "KRX",
          "avgReturn": 4.16,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "에이스침대",
          "ticker": "003800",
          "sector": "KRX",
          "avgReturn": 4.15,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "삼성카드",
          "ticker": "029780",
          "sector": "KRX",
          "avgReturn": 4.11,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "신일전자",
          "ticker": "002700",
          "sector": "KRX",
          "avgReturn": 4.03,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "동성화인텍",
          "ticker": "033500",
          "sector": "KRX",
          "avgReturn": 3.95,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "나이스정보통신",
          "ticker": "036800",
          "sector": "KRX",
          "avgReturn": 3.88,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "한국알콜",
          "ticker": "017890",
          "sector": "KRX",
          "avgReturn": 3.83,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "한국철강",
          "ticker": "104700",
          "sector": "KRX",
          "avgReturn": 3.64,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "신송홀딩스",
          "ticker": "006880",
          "sector": "KRX",
          "avgReturn": 3.39,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "호텔신라",
          "ticker": "008770",
          "sector": "KRX",
          "avgReturn": 3.32,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "사조대림",
          "ticker": "003960",
          "sector": "KRX",
          "avgReturn": 2.96,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "원풍",
          "ticker": "008370",
          "sector": "KRX",
          "avgReturn": 2.63,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "한국기업평가",
          "ticker": "034950",
          "sector": "KRX",
          "avgReturn": 2.44,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "대성홀딩스",
          "ticker": "016710",
          "sector": "KRX",
          "avgReturn": 2.35,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "KG케미칼",
          "ticker": "001390",
          "sector": "KRX",
          "avgReturn": 2.32,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "대덕",
          "ticker": "008060",
          "sector": "KRX",
          "avgReturn": 2.2,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "삼천리",
          "ticker": "004690",
          "sector": "KRX",
          "avgReturn": 2.12,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "마니커",
          "ticker": "027740",
          "sector": "KRX",
          "avgReturn": 2.09,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "세방",
          "ticker": "004360",
          "sector": "KRX",
          "avgReturn": 1.86,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "아세아",
          "ticker": "002030",
          "sector": "KRX",
          "avgReturn": 1.71,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "삼아제약",
          "ticker": "009300",
          "sector": "KRX",
          "avgReturn": 1.43,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "한솔제지",
          "ticker": "213500",
          "sector": "KRX",
          "avgReturn": 1.15,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "한솔홀딩스",
          "ticker": "004150",
          "sector": "KRX",
          "avgReturn": 1.04,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "DSC인베스트먼트",
          "ticker": "241520",
          "sector": "KRX",
          "avgReturn": 29.13,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "알테오젠",
          "ticker": "196170",
          "sector": "KRX",
          "avgReturn": 16.16,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "팬오션",
          "ticker": "028670",
          "sector": "KRX",
          "avgReturn": 15.32,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "디젠스",
          "ticker": "113810",
          "sector": "KRX",
          "avgReturn": 15.14,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "머니무브",
          "ticker": "179720",
          "sector": "KRX",
          "avgReturn": 13.03,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "TS인베스트먼트",
          "ticker": "246690",
          "sector": "KRX",
          "avgReturn": 12.13,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "제이에스코퍼레이션",
          "ticker": "194370",
          "sector": "KRX",
          "avgReturn": 12.04,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "코스모화학",
          "ticker": "005420",
          "sector": "KRX",
          "avgReturn": 11.82,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "F&F 홀딩스",
          "ticker": "007700",
          "sector": "KRX",
          "avgReturn": 11.63,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "코나아이",
          "ticker": "052400",
          "sector": "KRX",
          "avgReturn": 10.51,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "SOOP",
          "ticker": "067160",
          "sector": "미디어·콘텐츠",
          "avgReturn": 9.89,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "에프앤가이드",
          "ticker": "064850",
          "sector": "KRX",
          "avgReturn": 8.85,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한진칼",
          "ticker": "180640",
          "sector": "KRX",
          "avgReturn": 8.77,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "가온그룹",
          "ticker": "078890",
          "sector": "KRX",
          "avgReturn": 8.67,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "세아베스틸지주",
          "ticker": "001430",
          "sector": "KRX",
          "avgReturn": 8.55,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "현대지에프홀딩스",
          "ticker": "005440",
          "sector": "KRX",
          "avgReturn": 8.16,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "SFA넥셀",
          "ticker": "222080",
          "sector": "KRX",
          "avgReturn": 8.06,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "FSN",
          "ticker": "214270",
          "sector": "KRX",
          "avgReturn": 7.89,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "브리지텍",
          "ticker": "064480",
          "sector": "KRX",
          "avgReturn": 7.86,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한화오션",
          "ticker": "042660",
          "sector": "KRX",
          "avgReturn": 7.34,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "이지홀딩스",
          "ticker": "035810",
          "sector": "KRX",
          "avgReturn": 7.34,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "키다리스튜디오",
          "ticker": "020120",
          "sector": "KRX",
          "avgReturn": 7.12,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "포스코퓨처엠",
          "ticker": "003670",
          "sector": "KRX",
          "avgReturn": 7.09,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "미래에셋증권",
          "ticker": "006800",
          "sector": "KRX",
          "avgReturn": 7.02,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "OCI홀딩스",
          "ticker": "010060",
          "sector": "화학·태양광",
          "avgReturn": 6.84,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "LIG디펜스앤에어로스페이스",
          "ticker": "079550",
          "sector": "KRX",
          "avgReturn": 6.83,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "GMI벤처",
          "ticker": "019570",
          "sector": "KRX",
          "avgReturn": 6.67,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "SM Life Design",
          "ticker": "063440",
          "sector": "KRX",
          "avgReturn": 6.64,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "삼일제약",
          "ticker": "000520",
          "sector": "KRX",
          "avgReturn": 6.47,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "예스티",
          "ticker": "122640",
          "sector": "KRX",
          "avgReturn": 6.31,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "LG이노텍",
          "ticker": "011070",
          "sector": "전자부품",
          "avgReturn": 6.31,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "대한제강",
          "ticker": "084010",
          "sector": "KRX",
          "avgReturn": 6.2,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "모두투어",
          "ticker": "080160",
          "sector": "KRX",
          "avgReturn": 6.07,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한국가구",
          "ticker": "004590",
          "sector": "KRX",
          "avgReturn": 6.01,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한국콜마",
          "ticker": "161890",
          "sector": "KRX",
          "avgReturn": 5.97,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "동국홀딩스",
          "ticker": "001230",
          "sector": "KRX",
          "avgReturn": 5.94,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "아이에스동서",
          "ticker": "010780",
          "sector": "KRX",
          "avgReturn": 5.92,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "메리츠금융지주",
          "ticker": "138040",
          "sector": "KRX",
          "avgReturn": 5.78,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "옵투스제약",
          "ticker": "131030",
          "sector": "KRX",
          "avgReturn": 5.76,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "NHN",
          "ticker": "181710",
          "sector": "KRX",
          "avgReturn": 5.71,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "피엔티",
          "ticker": "137400",
          "sector": "KRX",
          "avgReturn": 5.58,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "참좋은여행",
          "ticker": "094850",
          "sector": "KRX",
          "avgReturn": 5.57,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "대한해운",
          "ticker": "005880",
          "sector": "KRX",
          "avgReturn": 5.52,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "백산",
          "ticker": "035150",
          "sector": "KRX",
          "avgReturn": 5.5,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "사조동아원",
          "ticker": "008040",
          "sector": "KRX",
          "avgReturn": 5.46,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "영원무역홀딩스",
          "ticker": "009970",
          "sector": "KRX",
          "avgReturn": 5.45,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "태양금속공업",
          "ticker": "004100",
          "sector": "KRX",
          "avgReturn": 5.36,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "무림P&P",
          "ticker": "009580",
          "sector": "KRX",
          "avgReturn": 5.33,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "현대해상",
          "ticker": "001450",
          "sector": "KRX",
          "avgReturn": 5.22,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "신세계",
          "ticker": "004170",
          "sector": "KRX",
          "avgReturn": 5.17,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "아세아텍",
          "ticker": "050860",
          "sector": "KRX",
          "avgReturn": 5.15,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "대창",
          "ticker": "012800",
          "sector": "KRX",
          "avgReturn": 4.82,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "광주신세계",
          "ticker": "037710",
          "sector": "KRX",
          "avgReturn": 4.8,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "NE능률",
          "ticker": "053290",
          "sector": "KRX",
          "avgReturn": 4.7,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "우성",
          "ticker": "006980",
          "sector": "KRX",
          "avgReturn": 4.67,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "DXVX",
          "ticker": "180400",
          "sector": "KRX",
          "avgReturn": 4.65,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "하나투어",
          "ticker": "039130",
          "sector": "KRX",
          "avgReturn": 4.54,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "피제이메탈",
          "ticker": "128660",
          "sector": "KRX",
          "avgReturn": 4.54,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "애경케미칼",
          "ticker": "161000",
          "sector": "KRX",
          "avgReturn": 4.48,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "CG인바이츠",
          "ticker": "083790",
          "sector": "KRX",
          "avgReturn": 4.47,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "신세계인터내셔날",
          "ticker": "031430",
          "sector": "KRX",
          "avgReturn": 4.41,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "HDC",
          "ticker": "012630",
          "sector": "KRX",
          "avgReturn": 4.41,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "고려제강",
          "ticker": "002240",
          "sector": "KRX",
          "avgReturn": 4.41,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한국카본",
          "ticker": "017960",
          "sector": "조선기자재",
          "avgReturn": 4.38,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "케이씨",
          "ticker": "029460",
          "sector": "KRX",
          "avgReturn": 4.37,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "심텍홀딩스",
          "ticker": "036710",
          "sector": "KRX",
          "avgReturn": 4.32,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "GST",
          "ticker": "083450",
          "sector": "KRX",
          "avgReturn": 4.31,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "콜마홀딩스",
          "ticker": "024720",
          "sector": "KRX",
          "avgReturn": 4.3,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "AK홀딩스",
          "ticker": "006840",
          "sector": "KRX",
          "avgReturn": 4.19,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "대상홀딩스",
          "ticker": "084690",
          "sector": "KRX",
          "avgReturn": 3.99,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "금강철강",
          "ticker": "053260",
          "sector": "KRX",
          "avgReturn": 3.91,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "방림",
          "ticker": "003610",
          "sector": "KRX",
          "avgReturn": 3.9,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "케이엔더블유",
          "ticker": "105330",
          "sector": "KRX",
          "avgReturn": 3.86,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "POSCO홀딩스",
          "ticker": "005490",
          "sector": "KRX",
          "avgReturn": 3.76,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "우리손에프앤지",
          "ticker": "073560",
          "sector": "KRX",
          "avgReturn": 3.65,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "디아이동일",
          "ticker": "001530",
          "sector": "KRX",
          "avgReturn": 3.62,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "제이스코홀딩스",
          "ticker": "023440",
          "sector": "KRX",
          "avgReturn": 3.54,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "신대양제지",
          "ticker": "016590",
          "sector": "KRX",
          "avgReturn": 3.51,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "KISCO홀딩스",
          "ticker": "001940",
          "sector": "KRX",
          "avgReturn": 3.5,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "현대에이치티",
          "ticker": "039010",
          "sector": "KRX",
          "avgReturn": 3.48,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "서연이화",
          "ticker": "200880",
          "sector": "KRX",
          "avgReturn": 3.38,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "CJ프레시웨이",
          "ticker": "051500",
          "sector": "KRX",
          "avgReturn": 3.38,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "현대공업",
          "ticker": "170030",
          "sector": "KRX",
          "avgReturn": 3.35,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "DN오토모티브",
          "ticker": "007340",
          "sector": "KRX",
          "avgReturn": 3.35,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "테스",
          "ticker": "095610",
          "sector": "KRX",
          "avgReturn": 3.26,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "원익IPS",
          "ticker": "240810",
          "sector": "KRX",
          "avgReturn": 3.12,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "대화제약",
          "ticker": "067080",
          "sector": "KRX",
          "avgReturn": 2.95,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "태림포장",
          "ticker": "011280",
          "sector": "KRX",
          "avgReturn": 2.92,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "현대바이오랜드",
          "ticker": "052260",
          "sector": "KRX",
          "avgReturn": 2.9,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "도이치모터스",
          "ticker": "067990",
          "sector": "KRX",
          "avgReturn": 2.89,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "기업은행",
          "ticker": "024110",
          "sector": "KRX",
          "avgReturn": 2.81,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "폴라리스우노",
          "ticker": "114630",
          "sector": "KRX",
          "avgReturn": 2.79,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "조흥",
          "ticker": "002600",
          "sector": "KRX",
          "avgReturn": 2.74,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "유한양행",
          "ticker": "000100",
          "sector": "KRX",
          "avgReturn": 2.7,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "오상자이엘",
          "ticker": "053980",
          "sector": "KRX",
          "avgReturn": 2.69,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "아바코",
          "ticker": "083930",
          "sector": "KRX",
          "avgReturn": 2.66,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "KSS해운",
          "ticker": "044450",
          "sector": "KRX",
          "avgReturn": 2.43,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "롯데칠성음료",
          "ticker": "005300",
          "sector": "KRX",
          "avgReturn": 2.4,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "서울전자통신",
          "ticker": "027040",
          "sector": "KRX",
          "avgReturn": 2.32,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "메가스터디",
          "ticker": "072870",
          "sector": "KRX",
          "avgReturn": 2.28,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "JW생명과학",
          "ticker": "234080",
          "sector": "KRX",
          "avgReturn": 2.26,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "라온로보틱스",
          "ticker": "232680",
          "sector": "KRX",
          "avgReturn": 2.25,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "오파스넷",
          "ticker": "173130",
          "sector": "KRX",
          "avgReturn": 2.25,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "엔피씨",
          "ticker": "004250",
          "sector": "KRX",
          "avgReturn": 2.25,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "디씨엠",
          "ticker": "024090",
          "sector": "KRX",
          "avgReturn": 2.17,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "무학",
          "ticker": "033920",
          "sector": "KRX",
          "avgReturn": 2.16,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한일홀딩스",
          "ticker": "003300",
          "sector": "KRX",
          "avgReturn": 2.13,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "미원화학",
          "ticker": "134380",
          "sector": "KRX",
          "avgReturn": 2.1,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "신화콘텍",
          "ticker": "187270",
          "sector": "KRX",
          "avgReturn": 2.07,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "대원산업",
          "ticker": "005710",
          "sector": "KRX",
          "avgReturn": 1.95,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "인포바인",
          "ticker": "115310",
          "sector": "KRX",
          "avgReturn": 1.93,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "오리콤",
          "ticker": "010470",
          "sector": "KRX",
          "avgReturn": 1.9,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "티씨케이",
          "ticker": "064760",
          "sector": "KRX",
          "avgReturn": 1.89,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "다우기술",
          "ticker": "023590",
          "sector": "KRX",
          "avgReturn": 1.89,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "리노공업",
          "ticker": "058470",
          "sector": "KRX",
          "avgReturn": 1.77,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "퍼시스",
          "ticker": "016800",
          "sector": "KRX",
          "avgReturn": 1.68,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "하이록코리아",
          "ticker": "013030",
          "sector": "KRX",
          "avgReturn": 1.68,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "창해에탄올",
          "ticker": "004650",
          "sector": "KRX",
          "avgReturn": 1.66,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "와이엠씨",
          "ticker": "155650",
          "sector": "KRX",
          "avgReturn": 1.64,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "네오팜",
          "ticker": "092730",
          "sector": "KRX",
          "avgReturn": 1.59,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "에스원",
          "ticker": "012750",
          "sector": "KRX",
          "avgReturn": 1.57,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한국앤컴퍼니",
          "ticker": "000240",
          "sector": "KRX",
          "avgReturn": 1.57,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "현대코퍼레이션홀딩스",
          "ticker": "227840",
          "sector": "KRX",
          "avgReturn": 1.56,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "대한약품",
          "ticker": "023910",
          "sector": "KRX",
          "avgReturn": 1.5,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "에스에이엠티",
          "ticker": "031330",
          "sector": "KRX",
          "avgReturn": 1.39,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "동일산업",
          "ticker": "004890",
          "sector": "KRX",
          "avgReturn": 1.37,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "씨큐브",
          "ticker": "101240",
          "sector": "KRX",
          "avgReturn": 1.35,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "세이브존I&C",
          "ticker": "067830",
          "sector": "KRX",
          "avgReturn": 1.35,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "경방",
          "ticker": "000050",
          "sector": "KRX",
          "avgReturn": 1.35,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "셀트리온",
          "ticker": "068270",
          "sector": "KRX",
          "avgReturn": 1.32,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "에스앤에스텍",
          "ticker": "101490",
          "sector": "KRX",
          "avgReturn": 1.28,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "멀티캠퍼스",
          "ticker": "067280",
          "sector": "KRX",
          "avgReturn": 1.24,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "서울도시가스",
          "ticker": "017390",
          "sector": "KRX",
          "avgReturn": 1.06,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "삼성에스디에스",
          "ticker": "018260",
          "sector": "KRX",
          "avgReturn": 0.86,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "삼원강재",
          "ticker": "023000",
          "sector": "KRX",
          "avgReturn": 0.82,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "에스에이티",
          "ticker": "060540",
          "sector": "KRX",
          "avgReturn": 0.67,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "메디아나",
          "ticker": "041920",
          "sector": "KRX",
          "avgReturn": 0.62,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "아이티센엔텍",
          "ticker": "010280",
          "sector": "KRX",
          "avgReturn": 0.46,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "삼진제약",
          "ticker": "005500",
          "sector": "KRX",
          "avgReturn": 0.45,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "하림",
          "ticker": "136480",
          "sector": "KRX",
          "avgReturn": 0.24,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "디티앤씨",
          "ticker": "187220",
          "sector": "KRX",
          "avgReturn": 0.2,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "SK가스",
          "ticker": "018670",
          "sector": "KRX",
          "avgReturn": 0.19,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "유신",
          "ticker": "054930",
          "sector": "KRX",
          "avgReturn": 0.13,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "BGF",
          "ticker": "027410",
          "sector": "KRX",
          "avgReturn": 0.11,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한양이엔지",
          "ticker": "045100",
          "sector": "KRX",
          "avgReturn": 0.06,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "동아제약",
          "ticker": "000640",
          "sector": "KRX",
          "avgReturn": 0.01,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "케이에스피",
          "ticker": "073010",
          "sector": "KRX",
          "avgReturn": -0.27,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "ES큐브",
          "ticker": "050120",
          "sector": "KRX",
          "avgReturn": -1.13,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "남화토건",
          "ticker": "091590",
          "sector": "KRX",
          "avgReturn": -1.17,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        }
      ]
    },
    "3": {
      "rank": 9,
      "avgReturn": 0.07,
      "upCount": 16,
      "oddAvg": 1.98,
      "evenAvg": -1.71,
      "title": "네 마녀의 날 & 정기 주주총회",
      "summary": "분기 선물·옵션 동시 만기일과 3월 말 정기 주주총회·결산 배당 확정 및 주주환원 정책 변화에 주목해야 하는 시기.",
      "top10": [
        {
          "name": "케이엠더블유",
          "ticker": "032500",
          "sector": "KRX",
          "avgReturn": 10.45,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "대양금속",
          "ticker": "009190",
          "sector": "KRX",
          "avgReturn": 8.87,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "가비아",
          "ticker": "079940",
          "sector": "KRX",
          "avgReturn": 7.07,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "펩트론",
          "ticker": "087010",
          "sector": "바이오",
          "avgReturn": 6.8,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "아인스팩씨엔에스",
          "ticker": "206400",
          "sector": "KRX",
          "avgReturn": 6.52,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "현대엘리베이터",
          "ticker": "017800",
          "sector": "KRX",
          "avgReturn": 6.29,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "삼성E&A",
          "ticker": "028050",
          "sector": "KRX",
          "avgReturn": 5.56,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "웰크론한텍",
          "ticker": "076080",
          "sector": "KRX",
          "avgReturn": 5.2,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "서호전기",
          "ticker": "065710",
          "sector": "KRX",
          "avgReturn": 4.2,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "티에스이",
          "ticker": "131290",
          "sector": "KRX",
          "avgReturn": 3.52,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        }
      ],
      "bottom10": [
        {
          "name": "아이톡시",
          "ticker": "052770",
          "sector": "KRX",
          "avgReturn": -11.63,
          "upYears": 0,
          "totalYears": 10,
          "prob": 0
        },
        {
          "name": "CNT85",
          "ticker": "056730",
          "sector": "KRX",
          "avgReturn": -8.14,
          "upYears": 0,
          "totalYears": 10,
          "prob": 0
        },
        {
          "name": "경창산업",
          "ticker": "024910",
          "sector": "KRX",
          "avgReturn": -6.79,
          "upYears": 0,
          "totalYears": 10,
          "prob": 0
        },
        {
          "name": "딥커머스",
          "ticker": "900110",
          "sector": "KRX",
          "avgReturn": -6.48,
          "upYears": 0,
          "totalYears": 10,
          "prob": 0
        },
        {
          "name": "블루탑",
          "ticker": "191600",
          "sector": "KRX",
          "avgReturn": -17.2,
          "upYears": 1,
          "totalYears": 10,
          "prob": 10
        },
        {
          "name": "오가닉티코스메틱",
          "ticker": "900300",
          "sector": "KRX",
          "avgReturn": -14.11,
          "upYears": 1,
          "totalYears": 10,
          "prob": 10
        },
        {
          "name": "삼부토건",
          "ticker": "001470",
          "sector": "KRX",
          "avgReturn": -13.31,
          "upYears": 1,
          "totalYears": 10,
          "prob": 10
        },
        {
          "name": "아스트",
          "ticker": "067390",
          "sector": "KRX",
          "avgReturn": -13.1,
          "upYears": 1,
          "totalYears": 10,
          "prob": 10
        },
        {
          "name": "시지메드텍",
          "ticker": "056090",
          "sector": "KRX",
          "avgReturn": -11.38,
          "upYears": 1,
          "totalYears": 10,
          "prob": 10
        },
        {
          "name": "헝셩그룹",
          "ticker": "900270",
          "sector": "KRX",
          "avgReturn": -10.18,
          "upYears": 1,
          "totalYears": 10,
          "prob": 10
        }
      ],
      "totalYears": 29,
      "qualified70Plus": [
        {
          "name": "케이엠더블유",
          "ticker": "032500",
          "sector": "KRX",
          "avgReturn": 10.45,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "대양금속",
          "ticker": "009190",
          "sector": "KRX",
          "avgReturn": 8.87,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "가비아",
          "ticker": "079940",
          "sector": "KRX",
          "avgReturn": 7.07,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "펩트론",
          "ticker": "087010",
          "sector": "바이오",
          "avgReturn": 6.8,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "아인스팩씨엔에스",
          "ticker": "206400",
          "sector": "KRX",
          "avgReturn": 6.52,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "현대엘리베이터",
          "ticker": "017800",
          "sector": "KRX",
          "avgReturn": 6.29,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "삼성E&A",
          "ticker": "028050",
          "sector": "KRX",
          "avgReturn": 5.56,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "웰크론한텍",
          "ticker": "076080",
          "sector": "KRX",
          "avgReturn": 5.2,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "서호전기",
          "ticker": "065710",
          "sector": "KRX",
          "avgReturn": 4.2,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "티에스이",
          "ticker": "131290",
          "sector": "KRX",
          "avgReturn": 3.52,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "SYTS",
          "ticker": "002170",
          "sector": "KRX",
          "avgReturn": 3.02,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "글로벌텍스프리",
          "ticker": "204620",
          "sector": "KRX",
          "avgReturn": 1.57,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "마니커",
          "ticker": "027740",
          "sector": "KRX",
          "avgReturn": 1.5,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "대주이엔티",
          "ticker": "114920",
          "sector": "KRX",
          "avgReturn": 20.57,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "디에이치엑스컴퍼니",
          "ticker": "031860",
          "sector": "KRX",
          "avgReturn": 19.76,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "자연과환경",
          "ticker": "043910",
          "sector": "KRX",
          "avgReturn": 19.31,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "남선알미늄",
          "ticker": "008350",
          "sector": "KRX",
          "avgReturn": 16.08,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "제룡산업",
          "ticker": "147830",
          "sector": "KRX",
          "avgReturn": 13.93,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "킵스파마",
          "ticker": "256940",
          "sector": "KRX",
          "avgReturn": 13.8,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "모아라이프플러스",
          "ticker": "142760",
          "sector": "KRX",
          "avgReturn": 13.07,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "신대양제지",
          "ticker": "016590",
          "sector": "KRX",
          "avgReturn": 12.23,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "대호에이엘",
          "ticker": "069460",
          "sector": "KRX",
          "avgReturn": 11.96,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "강스템바이오텍",
          "ticker": "217730",
          "sector": "KRX",
          "avgReturn": 11.8,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "루트K",
          "ticker": "195990",
          "sector": "KRX",
          "avgReturn": 9.11,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "지어소프트",
          "ticker": "051160",
          "sector": "KRX",
          "avgReturn": 8.73,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "케이피엠테크",
          "ticker": "042040",
          "sector": "KRX",
          "avgReturn": 8.49,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "씨이랩",
          "ticker": "189330",
          "sector": "KRX",
          "avgReturn": 8.21,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "시공테크",
          "ticker": "020710",
          "sector": "KRX",
          "avgReturn": 8.17,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "에이프로젠",
          "ticker": "007460",
          "sector": "KRX",
          "avgReturn": 7.76,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "알테오젠",
          "ticker": "196170",
          "sector": "KRX",
          "avgReturn": 7.57,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "태경케미컬",
          "ticker": "006890",
          "sector": "KRX",
          "avgReturn": 7.52,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "마크로젠",
          "ticker": "038290",
          "sector": "KRX",
          "avgReturn": 7.19,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "우리기술",
          "ticker": "032820",
          "sector": "KRX",
          "avgReturn": 6.52,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한양디지텍",
          "ticker": "078350",
          "sector": "KRX",
          "avgReturn": 6.45,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "서전기전",
          "ticker": "189860",
          "sector": "KRX",
          "avgReturn": 5.86,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "동국산업",
          "ticker": "005160",
          "sector": "KRX",
          "avgReturn": 5.84,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "멤레이비티",
          "ticker": "072770",
          "sector": "KRX",
          "avgReturn": 5.79,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "신세계인터내셔날",
          "ticker": "031430",
          "sector": "KRX",
          "avgReturn": 5.76,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "신성이엔지",
          "ticker": "011930",
          "sector": "KRX",
          "avgReturn": 5.3,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "웰크론",
          "ticker": "065950",
          "sector": "KRX",
          "avgReturn": 5.23,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "신일전자",
          "ticker": "002700",
          "sector": "KRX",
          "avgReturn": 5.21,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "코스맥스",
          "ticker": "192820",
          "sector": "화장품 OEM",
          "avgReturn": 4.25,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "삼진엘앤디",
          "ticker": "054090",
          "sector": "KRX",
          "avgReturn": 4.01,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "대주전자재료",
          "ticker": "078600",
          "sector": "2차전지소재",
          "avgReturn": 3.86,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "쎄니트",
          "ticker": "037760",
          "sector": "KRX",
          "avgReturn": 3.86,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "농심",
          "ticker": "004370",
          "sector": "KRX",
          "avgReturn": 3.25,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "우진",
          "ticker": "105840",
          "sector": "KRX",
          "avgReturn": 3.21,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "콜마홀딩스",
          "ticker": "024720",
          "sector": "KRX",
          "avgReturn": 3.18,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "디오",
          "ticker": "039840",
          "sector": "KRX",
          "avgReturn": 3.16,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "옴니시스템",
          "ticker": "057540",
          "sector": "KRX",
          "avgReturn": 3.05,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "엘앤에프",
          "ticker": "066970",
          "sector": "KRX",
          "avgReturn": 2.81,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "LS마린솔루션",
          "ticker": "060370",
          "sector": "KRX",
          "avgReturn": 2.79,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "뷰웍스",
          "ticker": "100120",
          "sector": "KRX",
          "avgReturn": 2.69,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "모나리자",
          "ticker": "012690",
          "sector": "KRX",
          "avgReturn": 2.58,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한양이엔지",
          "ticker": "045100",
          "sector": "KRX",
          "avgReturn": 2.45,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "테스",
          "ticker": "095610",
          "sector": "KRX",
          "avgReturn": 2.43,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "인텍플러스",
          "ticker": "064290",
          "sector": "KRX",
          "avgReturn": 2.29,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "클래시스",
          "ticker": "214150",
          "sector": "KRX",
          "avgReturn": 2.21,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "하림",
          "ticker": "136480",
          "sector": "KRX",
          "avgReturn": 1.99,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "3S",
          "ticker": "060310",
          "sector": "KRX",
          "avgReturn": 1.99,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "맵스리얼티",
          "ticker": "094800",
          "sector": "KRX",
          "avgReturn": 1.83,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "에스넷",
          "ticker": "038680",
          "sector": "KRX",
          "avgReturn": 1.73,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "신라젠",
          "ticker": "215600",
          "sector": "KRX",
          "avgReturn": 1.7,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "인바이오젠",
          "ticker": "101140",
          "sector": "KRX",
          "avgReturn": 1.66,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "PI첨단소재",
          "ticker": "178920",
          "sector": "KRX",
          "avgReturn": 1.46,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "비츠로테크",
          "ticker": "042370",
          "sector": "KRX",
          "avgReturn": 1.33,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "코텍",
          "ticker": "052330",
          "sector": "KRX",
          "avgReturn": 1.19,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "유니켐",
          "ticker": "011330",
          "sector": "KRX",
          "avgReturn": 0.99,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "하이트진로",
          "ticker": "000080",
          "sector": "KRX",
          "avgReturn": 0.85,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "현대공업",
          "ticker": "170030",
          "sector": "KRX",
          "avgReturn": 0.8,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "코스맥스비티아이",
          "ticker": "044820",
          "sector": "KRX",
          "avgReturn": 0.71,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한라IMS",
          "ticker": "092460",
          "sector": "KRX",
          "avgReturn": 0.7,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "인포바인",
          "ticker": "115310",
          "sector": "KRX",
          "avgReturn": 0.43,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "에이프로젠바이오로직스",
          "ticker": "003060",
          "sector": "KRX",
          "avgReturn": 0.33,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "이엘씨",
          "ticker": "041520",
          "sector": "KRX",
          "avgReturn": 0.31,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한올바이오파마",
          "ticker": "009420",
          "sector": "KRX",
          "avgReturn": 0.24,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "에스씨디",
          "ticker": "042110",
          "sector": "KRX",
          "avgReturn": 0.1,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "오뚜기",
          "ticker": "007310",
          "sector": "KRX",
          "avgReturn": 0.0,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "현대로템",
          "ticker": "064350",
          "sector": "방위산업·철도",
          "avgReturn": -0.08,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "상상인증권",
          "ticker": "001290",
          "sector": "KRX",
          "avgReturn": -0.37,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "티비에이치글로벌",
          "ticker": "084870",
          "sector": "KRX",
          "avgReturn": -0.6,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "이지홀딩스",
          "ticker": "035810",
          "sector": "KRX",
          "avgReturn": -1.08,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "에스티아이",
          "ticker": "039440",
          "sector": "KRX",
          "avgReturn": -1.7,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "예선테크",
          "ticker": "250930",
          "sector": "KRX",
          "avgReturn": -3.13,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        }
      ]
    },
    "4": {
      "rank": 2,
      "avgReturn": 2.83,
      "upCount": 18,
      "oddAvg": 5.31,
      "evenAvg": 0.51,
      "title": "증시 봄바람 & 1분기 실적 시즌",
      "summary": "홀수해 평균 +5.3%로 강세가 뚜렷하며, 1분기 실적 발표가 본격화되어 실적 모멘텀 종목이 부각되는 달.",
      "top10": [
        {
          "name": "팜스토리",
          "ticker": "027710",
          "sector": "KRX",
          "avgReturn": 15.81,
          "upYears": 10,
          "totalYears": 10,
          "prob": 100
        },
        {
          "name": "인화정공",
          "ticker": "101930",
          "sector": "KRX",
          "avgReturn": 14.77,
          "upYears": 10,
          "totalYears": 10,
          "prob": 100
        },
        {
          "name": "대창",
          "ticker": "012800",
          "sector": "KRX",
          "avgReturn": 13.5,
          "upYears": 10,
          "totalYears": 10,
          "prob": 100
        },
        {
          "name": "파수AI",
          "ticker": "150900",
          "sector": "KRX",
          "avgReturn": 12.75,
          "upYears": 10,
          "totalYears": 10,
          "prob": 100
        },
        {
          "name": "NICE",
          "ticker": "034310",
          "sector": "KRX",
          "avgReturn": 8.62,
          "upYears": 10,
          "totalYears": 10,
          "prob": 100
        },
        {
          "name": "빙그레",
          "ticker": "005180",
          "sector": "KRX",
          "avgReturn": 6.89,
          "upYears": 10,
          "totalYears": 10,
          "prob": 100
        },
        {
          "name": "KISCO홀딩스",
          "ticker": "001940",
          "sector": "KRX",
          "avgReturn": 5.87,
          "upYears": 10,
          "totalYears": 10,
          "prob": 100
        },
        {
          "name": "농심홀딩스",
          "ticker": "072710",
          "sector": "KRX",
          "avgReturn": 3.64,
          "upYears": 10,
          "totalYears": 10,
          "prob": 100
        },
        {
          "name": "세명전기",
          "ticker": "017510",
          "sector": "KRX",
          "avgReturn": 27.58,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "오가닉티코스메틱",
          "ticker": "900300",
          "sector": "KRX",
          "avgReturn": 27.32,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        }
      ],
      "bottom10": [
        {
          "name": "판도라티비",
          "ticker": "202960",
          "sector": "KRX",
          "avgReturn": -12.81,
          "upYears": 1,
          "totalYears": 10,
          "prob": 10
        },
        {
          "name": "CG인바이츠",
          "ticker": "083790",
          "sector": "KRX",
          "avgReturn": -9.75,
          "upYears": 1,
          "totalYears": 10,
          "prob": 10
        },
        {
          "name": "씨씨에스",
          "ticker": "066790",
          "sector": "KRX",
          "avgReturn": -5.26,
          "upYears": 1,
          "totalYears": 10,
          "prob": 10
        },
        {
          "name": "일월지엠엘",
          "ticker": "178780",
          "sector": "KRX",
          "avgReturn": -4.01,
          "upYears": 1,
          "totalYears": 10,
          "prob": 10
        },
        {
          "name": "엠젠솔루션",
          "ticker": "032790",
          "sector": "KRX",
          "avgReturn": -3.51,
          "upYears": 1,
          "totalYears": 10,
          "prob": 10
        },
        {
          "name": "대산F&B",
          "ticker": "065150",
          "sector": "KRX",
          "avgReturn": -0.7,
          "upYears": 1,
          "totalYears": 10,
          "prob": 10
        },
        {
          "name": "비츠로시스",
          "ticker": "054220",
          "sector": "KRX",
          "avgReturn": 0.27,
          "upYears": 1,
          "totalYears": 10,
          "prob": 10
        },
        {
          "name": "질경이",
          "ticker": "233990",
          "sector": "KRX",
          "avgReturn": -10.69,
          "upYears": 2,
          "totalYears": 10,
          "prob": 20
        },
        {
          "name": "제노텍",
          "ticker": "066830",
          "sector": "KRX",
          "avgReturn": -7.04,
          "upYears": 2,
          "totalYears": 10,
          "prob": 20
        },
        {
          "name": "썬테크",
          "ticker": "217320",
          "sector": "KRX",
          "avgReturn": -7.04,
          "upYears": 2,
          "totalYears": 10,
          "prob": 20
        }
      ],
      "totalYears": 29,
      "qualified70Plus": [
        {
          "name": "팜스토리",
          "ticker": "027710",
          "sector": "KRX",
          "avgReturn": 15.81,
          "upYears": 10,
          "totalYears": 10,
          "prob": 100
        },
        {
          "name": "인화정공",
          "ticker": "101930",
          "sector": "KRX",
          "avgReturn": 14.77,
          "upYears": 10,
          "totalYears": 10,
          "prob": 100
        },
        {
          "name": "대창",
          "ticker": "012800",
          "sector": "KRX",
          "avgReturn": 13.5,
          "upYears": 10,
          "totalYears": 10,
          "prob": 100
        },
        {
          "name": "파수AI",
          "ticker": "150900",
          "sector": "KRX",
          "avgReturn": 12.75,
          "upYears": 10,
          "totalYears": 10,
          "prob": 100
        },
        {
          "name": "NICE",
          "ticker": "034310",
          "sector": "KRX",
          "avgReturn": 8.62,
          "upYears": 10,
          "totalYears": 10,
          "prob": 100
        },
        {
          "name": "빙그레",
          "ticker": "005180",
          "sector": "KRX",
          "avgReturn": 6.89,
          "upYears": 10,
          "totalYears": 10,
          "prob": 100
        },
        {
          "name": "KISCO홀딩스",
          "ticker": "001940",
          "sector": "KRX",
          "avgReturn": 5.87,
          "upYears": 10,
          "totalYears": 10,
          "prob": 100
        },
        {
          "name": "농심홀딩스",
          "ticker": "072710",
          "sector": "KRX",
          "avgReturn": 3.64,
          "upYears": 10,
          "totalYears": 10,
          "prob": 100
        },
        {
          "name": "세명전기",
          "ticker": "017510",
          "sector": "KRX",
          "avgReturn": 27.58,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "오가닉티코스메틱",
          "ticker": "900300",
          "sector": "KRX",
          "avgReturn": 27.32,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "한일사료",
          "ticker": "005860",
          "sector": "KRX",
          "avgReturn": 26.68,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "GS글로벌",
          "ticker": "001250",
          "sector": "KRX",
          "avgReturn": 24.8,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "엘에스일렉트릭",
          "ticker": "010120",
          "sector": "KRX",
          "avgReturn": 22.16,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "한화엔진",
          "ticker": "082740",
          "sector": "KRX",
          "avgReturn": 20.91,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "디아이",
          "ticker": "003160",
          "sector": "KRX",
          "avgReturn": 19.39,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "케이에스피",
          "ticker": "073010",
          "sector": "KRX",
          "avgReturn": 17.57,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "HL D&I",
          "ticker": "014790",
          "sector": "KRX",
          "avgReturn": 17.27,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "LS",
          "ticker": "006260",
          "sector": "KRX",
          "avgReturn": 16.46,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "오리엔탈정공",
          "ticker": "014940",
          "sector": "KRX",
          "avgReturn": 16.11,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "우진비앤지",
          "ticker": "018620",
          "sector": "KRX",
          "avgReturn": 15.4,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "NI스틸",
          "ticker": "008260",
          "sector": "KRX",
          "avgReturn": 14.63,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "유진증권",
          "ticker": "001200",
          "sector": "KRX",
          "avgReturn": 13.82,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "화인베스틸",
          "ticker": "133820",
          "sector": "KRX",
          "avgReturn": 13.63,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "유니드",
          "ticker": "014830",
          "sector": "KRX",
          "avgReturn": 13.51,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "피제이메탈",
          "ticker": "128660",
          "sector": "KRX",
          "avgReturn": 13.18,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "세진중공업",
          "ticker": "075580",
          "sector": "KRX",
          "avgReturn": 12.84,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "대한제강",
          "ticker": "084010",
          "sector": "KRX",
          "avgReturn": 12.58,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "동일고무벨트",
          "ticker": "163560",
          "sector": "KRX",
          "avgReturn": 12.2,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "조일알미늄",
          "ticker": "018470",
          "sector": "KRX",
          "avgReturn": 11.98,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "성광벤드",
          "ticker": "014620",
          "sector": "조선기자재",
          "avgReturn": 11.84,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "세아제강지주",
          "ticker": "003030",
          "sector": "철강지주",
          "avgReturn": 11.67,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "SUN&L",
          "ticker": "002820",
          "sector": "KRX",
          "avgReturn": 11.52,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "한일홀딩스",
          "ticker": "003300",
          "sector": "KRX",
          "avgReturn": 11.42,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "재영솔루텍",
          "ticker": "049630",
          "sector": "KRX",
          "avgReturn": 11.3,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "옴니시스템",
          "ticker": "057540",
          "sector": "KRX",
          "avgReturn": 11.28,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "파마리서치",
          "ticker": "214450",
          "sector": "바이오",
          "avgReturn": 11.03,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "세화피앤씨",
          "ticker": "252500",
          "sector": "KRX",
          "avgReturn": 11.02,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "엑셈",
          "ticker": "205100",
          "sector": "KRX",
          "avgReturn": 11.01,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "디아이씨",
          "ticker": "092200",
          "sector": "KRX",
          "avgReturn": 10.75,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "클래시스",
          "ticker": "214150",
          "sector": "KRX",
          "avgReturn": 10.26,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "일지테크",
          "ticker": "019540",
          "sector": "KRX",
          "avgReturn": 10.24,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "HD한국조선해양",
          "ticker": "009540",
          "sector": "KRX",
          "avgReturn": 9.61,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "하이록코리아",
          "ticker": "013030",
          "sector": "KRX",
          "avgReturn": 9.3,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "이지홀딩스",
          "ticker": "035810",
          "sector": "KRX",
          "avgReturn": 9.22,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "에스에이엠티",
          "ticker": "031330",
          "sector": "KRX",
          "avgReturn": 8.79,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "한세실업",
          "ticker": "105630",
          "sector": "KRX",
          "avgReturn": 8.64,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "DB증권",
          "ticker": "016610",
          "sector": "KRX",
          "avgReturn": 8.21,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "삼호개발",
          "ticker": "010960",
          "sector": "KRX",
          "avgReturn": 8.09,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "풍산홀딩스",
          "ticker": "005810",
          "sector": "KRX",
          "avgReturn": 8.03,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "세방전지",
          "ticker": "004490",
          "sector": "KRX",
          "avgReturn": 8.0,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "매일홀딩스",
          "ticker": "005990",
          "sector": "KRX",
          "avgReturn": 7.89,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "한창산업",
          "ticker": "079170",
          "sector": "KRX",
          "avgReturn": 7.79,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "대신증권",
          "ticker": "003540",
          "sector": "KRX",
          "avgReturn": 7.7,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "하림",
          "ticker": "136480",
          "sector": "KRX",
          "avgReturn": 7.58,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "한국제지",
          "ticker": "027970",
          "sector": "KRX",
          "avgReturn": 7.2,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "대성에너지",
          "ticker": "117580",
          "sector": "KRX",
          "avgReturn": 7.19,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "한국가스공사",
          "ticker": "036460",
          "sector": "KRX",
          "avgReturn": 7.18,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "일신방직",
          "ticker": "003200",
          "sector": "KRX",
          "avgReturn": 7.18,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "대창단조",
          "ticker": "015230",
          "sector": "KRX",
          "avgReturn": 7.02,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "LG생활건강",
          "ticker": "051900",
          "sector": "화장품·생활용품",
          "avgReturn": 6.93,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "엔키AX",
          "ticker": "134580",
          "sector": "KRX",
          "avgReturn": 6.75,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "진도",
          "ticker": "088790",
          "sector": "KRX",
          "avgReturn": 6.58,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "에스티팜",
          "ticker": "237690",
          "sector": "제약",
          "avgReturn": 6.56,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "진성티이씨",
          "ticker": "036890",
          "sector": "KRX",
          "avgReturn": 6.39,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "LF",
          "ticker": "093050",
          "sector": "KRX",
          "avgReturn": 6.26,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "대륙제관",
          "ticker": "004780",
          "sector": "KRX",
          "avgReturn": 6.24,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "NH투자증권",
          "ticker": "005940",
          "sector": "KRX",
          "avgReturn": 6.09,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "MH에탄올",
          "ticker": "023150",
          "sector": "KRX",
          "avgReturn": 5.94,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "KPX홀딩스",
          "ticker": "092230",
          "sector": "KRX",
          "avgReturn": 5.72,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "사조대림",
          "ticker": "003960",
          "sector": "KRX",
          "avgReturn": 5.72,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "넥센",
          "ticker": "005720",
          "sector": "KRX",
          "avgReturn": 5.46,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "대원산업",
          "ticker": "005710",
          "sector": "KRX",
          "avgReturn": 5.43,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "삼양케이씨아이",
          "ticker": "036670",
          "sector": "KRX",
          "avgReturn": 5.3,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "삼화왕관",
          "ticker": "004450",
          "sector": "KRX",
          "avgReturn": 5.07,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "에스제이엠홀딩스",
          "ticker": "025530",
          "sector": "KRX",
          "avgReturn": 3.14,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "듀오백",
          "ticker": "073190",
          "sector": "KRX",
          "avgReturn": 3.13,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "대원제약",
          "ticker": "003220",
          "sector": "KRX",
          "avgReturn": 2.99,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "SB성보",
          "ticker": "003080",
          "sector": "KRX",
          "avgReturn": 2.92,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "상지건설",
          "ticker": "042940",
          "sector": "KRX",
          "avgReturn": 96.32,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "에스앤디",
          "ticker": "260970",
          "sector": "KRX",
          "avgReturn": 33.38,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "비큐AI",
          "ticker": "148780",
          "sector": "KRX",
          "avgReturn": 33.28,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "KBI메탈",
          "ticker": "024840",
          "sector": "KRX",
          "avgReturn": 30.57,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "KG스틸",
          "ticker": "016380",
          "sector": "KRX",
          "avgReturn": 29.09,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "STX엔진",
          "ticker": "077970",
          "sector": "KRX",
          "avgReturn": 28.48,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "가온전선",
          "ticker": "000500",
          "sector": "KRX",
          "avgReturn": 27.37,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "블루탑",
          "ticker": "191600",
          "sector": "KRX",
          "avgReturn": 22.39,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "씨아이테크",
          "ticker": "004920",
          "sector": "KRX",
          "avgReturn": 20.63,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "한국종합기술",
          "ticker": "023350",
          "sector": "KRX",
          "avgReturn": 19.22,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "동방선기",
          "ticker": "099410",
          "sector": "KRX",
          "avgReturn": 18.84,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "TCC스틸",
          "ticker": "002710",
          "sector": "KRX",
          "avgReturn": 18.55,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "현대비앤지스틸",
          "ticker": "004560",
          "sector": "KRX",
          "avgReturn": 18.43,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "KBI동양철관",
          "ticker": "008970",
          "sector": "KRX",
          "avgReturn": 18.3,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "타이거일렉",
          "ticker": "219130",
          "sector": "KRX",
          "avgReturn": 17.83,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "대우건설",
          "ticker": "047040",
          "sector": "KRX",
          "avgReturn": 17.38,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "고려산업",
          "ticker": "002140",
          "sector": "KRX",
          "avgReturn": 17.28,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "체시스",
          "ticker": "033250",
          "sector": "KRX",
          "avgReturn": 16.95,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "일진전기",
          "ticker": "103590",
          "sector": "KRX",
          "avgReturn": 16.91,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "대호특수강",
          "ticker": "021040",
          "sector": "KRX",
          "avgReturn": 16.87,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "제이에스링크",
          "ticker": "127120",
          "sector": "KRX",
          "avgReturn": 16.31,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "크라운해태홀딩스",
          "ticker": "005740",
          "sector": "KRX",
          "avgReturn": 16.09,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "코스모신소재",
          "ticker": "005070",
          "sector": "KRX",
          "avgReturn": 15.25,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "흥구석유",
          "ticker": "024060",
          "sector": "KRX",
          "avgReturn": 14.31,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "한국알콜",
          "ticker": "017890",
          "sector": "KRX",
          "avgReturn": 14.18,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "삼아알미늄",
          "ticker": "006110",
          "sector": "KRX",
          "avgReturn": 14.07,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "삼현철강",
          "ticker": "017480",
          "sector": "KRX",
          "avgReturn": 14.01,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "문배철강",
          "ticker": "008420",
          "sector": "KRX",
          "avgReturn": 13.95,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "피앤씨테크",
          "ticker": "237750",
          "sector": "KRX",
          "avgReturn": 13.89,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "이수화학",
          "ticker": "005950",
          "sector": "KRX",
          "avgReturn": 13.61,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "인텍플러스",
          "ticker": "064290",
          "sector": "KRX",
          "avgReturn": 13.24,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "아이로보틱스",
          "ticker": "066430",
          "sector": "KRX",
          "avgReturn": 13.18,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "대한제당",
          "ticker": "001790",
          "sector": "KRX",
          "avgReturn": 13.14,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "제닉",
          "ticker": "123330",
          "sector": "KRX",
          "avgReturn": 12.89,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "금호건설",
          "ticker": "002990",
          "sector": "KRX",
          "avgReturn": 12.82,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "덕산하이메탈",
          "ticker": "077360",
          "sector": "KRX",
          "avgReturn": 12.8,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "일진홀딩스",
          "ticker": "015860",
          "sector": "KRX",
          "avgReturn": 12.78,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "우리손에프앤지",
          "ticker": "073560",
          "sector": "KRX",
          "avgReturn": 12.73,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "동국홀딩스",
          "ticker": "001230",
          "sector": "KRX",
          "avgReturn": 12.34,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "신송홀딩스",
          "ticker": "006880",
          "sector": "KRX",
          "avgReturn": 11.91,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "LS마린솔루션",
          "ticker": "060370",
          "sector": "KRX",
          "avgReturn": 11.88,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "한일철강",
          "ticker": "002220",
          "sector": "KRX",
          "avgReturn": 11.58,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "신라에스지",
          "ticker": "025870",
          "sector": "KRX",
          "avgReturn": 11.48,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "GS건설",
          "ticker": "006360",
          "sector": "KRX",
          "avgReturn": 11.38,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "유성티엔에스",
          "ticker": "024800",
          "sector": "KRX",
          "avgReturn": 11.25,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "금강철강",
          "ticker": "053260",
          "sector": "KRX",
          "avgReturn": 11.16,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "DRB동일",
          "ticker": "004840",
          "sector": "KRX",
          "avgReturn": 11.12,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "대양금속",
          "ticker": "009190",
          "sector": "KRX",
          "avgReturn": 11.09,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "아이앤씨",
          "ticker": "052860",
          "sector": "KRX",
          "avgReturn": 11.02,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "씨앤에스링크",
          "ticker": "245450",
          "sector": "KRX",
          "avgReturn": 10.77,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "삼지전자",
          "ticker": "037460",
          "sector": "KRX",
          "avgReturn": 10.7,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "LS네트웍스",
          "ticker": "000680",
          "sector": "KRX",
          "avgReturn": 10.62,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "비에이치",
          "ticker": "090460",
          "sector": "KRX",
          "avgReturn": 10.5,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "선진",
          "ticker": "136490",
          "sector": "KRX",
          "avgReturn": 10.39,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "테크윙",
          "ticker": "089030",
          "sector": "KRX",
          "avgReturn": 10.35,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "네패스",
          "ticker": "033640",
          "sector": "KRX",
          "avgReturn": 10.26,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "인카금융서비스",
          "ticker": "211050",
          "sector": "KRX",
          "avgReturn": 9.95,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "한화오션",
          "ticker": "042660",
          "sector": "KRX",
          "avgReturn": 9.94,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "에이블씨엔씨",
          "ticker": "078520",
          "sector": "KRX",
          "avgReturn": 9.93,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "태웅",
          "ticker": "044490",
          "sector": "KRX",
          "avgReturn": 9.89,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "대동스틸",
          "ticker": "048470",
          "sector": "KRX",
          "avgReturn": 9.87,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "지엘팜텍",
          "ticker": "204840",
          "sector": "KRX",
          "avgReturn": 9.86,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "한국카본",
          "ticker": "017960",
          "sector": "KRX",
          "avgReturn": 9.79,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "한국선재",
          "ticker": "025550",
          "sector": "KRX",
          "avgReturn": 9.74,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "두산밥캣",
          "ticker": "241560",
          "sector": "KRX",
          "avgReturn": 9.69,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "한진중공업홀딩스",
          "ticker": "003480",
          "sector": "KRX",
          "avgReturn": 9.64,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "샘표",
          "ticker": "007540",
          "sector": "KRX",
          "avgReturn": 9.59,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "코스맥스비티아이",
          "ticker": "044820",
          "sector": "KRX",
          "avgReturn": 9.53,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "코스맥스엔비티",
          "ticker": "222040",
          "sector": "KRX",
          "avgReturn": 9.51,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "쿠쿠홀딩스",
          "ticker": "192400",
          "sector": "KRX",
          "avgReturn": 9.51,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "보락",
          "ticker": "002760",
          "sector": "KRX",
          "avgReturn": 9.48,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "한국화장품제조",
          "ticker": "003350",
          "sector": "KRX",
          "avgReturn": 9.46,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "휴비스",
          "ticker": "079980",
          "sector": "KRX",
          "avgReturn": 9.39,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "태양금속공업",
          "ticker": "004100",
          "sector": "KRX",
          "avgReturn": 9.28,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "삼영엠텍",
          "ticker": "054540",
          "sector": "KRX",
          "avgReturn": 9.11,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "아모레퍼시픽",
          "ticker": "090430",
          "sector": "KRX",
          "avgReturn": 9.02,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "뉴프렉스",
          "ticker": "085670",
          "sector": "KRX",
          "avgReturn": 8.94,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "대양전기공업",
          "ticker": "108380",
          "sector": "KRX",
          "avgReturn": 8.83,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "일신바이오",
          "ticker": "068330",
          "sector": "KRX",
          "avgReturn": 8.75,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "사조씨푸드",
          "ticker": "014710",
          "sector": "KRX",
          "avgReturn": 8.49,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "태광",
          "ticker": "023160",
          "sector": "KRX",
          "avgReturn": 8.49,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "계양전기",
          "ticker": "012200",
          "sector": "KRX",
          "avgReturn": 8.47,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "WISCOM",
          "ticker": "024070",
          "sector": "KRX",
          "avgReturn": 8.42,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "HDC랩스",
          "ticker": "039570",
          "sector": "KRX",
          "avgReturn": 8.35,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "현대제철",
          "ticker": "004020",
          "sector": "KRX",
          "avgReturn": 8.33,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "와토스코리아",
          "ticker": "079000",
          "sector": "KRX",
          "avgReturn": 8.32,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "한솔제지",
          "ticker": "213500",
          "sector": "KRX",
          "avgReturn": 8.26,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "신세계인터내셔날",
          "ticker": "031430",
          "sector": "KRX",
          "avgReturn": 8.16,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "코리아나",
          "ticker": "027050",
          "sector": "KRX",
          "avgReturn": 8.13,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "경동나비엔",
          "ticker": "009450",
          "sector": "KRX",
          "avgReturn": 8.07,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "한라IMS",
          "ticker": "092460",
          "sector": "KRX",
          "avgReturn": 8.0,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "중앙백신",
          "ticker": "072020",
          "sector": "KRX",
          "avgReturn": 7.92,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "예림당",
          "ticker": "036000",
          "sector": "KRX",
          "avgReturn": 7.89,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "라이온켐텍",
          "ticker": "171120",
          "sector": "KRX",
          "avgReturn": 7.86,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "와이엠씨",
          "ticker": "155650",
          "sector": "KRX",
          "avgReturn": 7.78,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "HS화성",
          "ticker": "002460",
          "sector": "KRX",
          "avgReturn": 7.74,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "현우산업",
          "ticker": "092300",
          "sector": "KRX",
          "avgReturn": 7.58,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "세아홀딩스",
          "ticker": "058650",
          "sector": "KRX",
          "avgReturn": 7.52,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "도이치모터스",
          "ticker": "067990",
          "sector": "KRX",
          "avgReturn": 7.5,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "현대백화점",
          "ticker": "069960",
          "sector": "KRX",
          "avgReturn": 7.45,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "자비스",
          "ticker": "254120",
          "sector": "KRX",
          "avgReturn": 7.43,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "교보증권",
          "ticker": "030610",
          "sector": "KRX",
          "avgReturn": 7.43,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "정다운",
          "ticker": "208140",
          "sector": "KRX",
          "avgReturn": 7.34,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "동성케미컬",
          "ticker": "102260",
          "sector": "KRX",
          "avgReturn": 7.31,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "성도이엔지",
          "ticker": "037350",
          "sector": "KRX",
          "avgReturn": 7.28,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "현대코퍼레이션홀딩스",
          "ticker": "227840",
          "sector": "KRX",
          "avgReturn": 7.15,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "태영건설",
          "ticker": "009410",
          "sector": "KRX",
          "avgReturn": 7.12,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "HS애드",
          "ticker": "035000",
          "sector": "KRX",
          "avgReturn": 7.11,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "코텍",
          "ticker": "052330",
          "sector": "KRX",
          "avgReturn": 7.07,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "서원",
          "ticker": "021050",
          "sector": "KRX",
          "avgReturn": 7.03,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "피엔티",
          "ticker": "137400",
          "sector": "KRX",
          "avgReturn": 6.94,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "한일화학",
          "ticker": "007770",
          "sector": "KRX",
          "avgReturn": 6.88,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "방림",
          "ticker": "003610",
          "sector": "KRX",
          "avgReturn": 6.86,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "고영",
          "ticker": "098460",
          "sector": "KRX",
          "avgReturn": 6.81,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "나이스정보통신",
          "ticker": "036800",
          "sector": "KRX",
          "avgReturn": 6.75,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "뉴보텍",
          "ticker": "060260",
          "sector": "KRX",
          "avgReturn": 6.71,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "CJ씨푸드",
          "ticker": "011150",
          "sector": "KRX",
          "avgReturn": 6.7,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "한양디지텍",
          "ticker": "078350",
          "sector": "KRX",
          "avgReturn": 6.65,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "대성산업",
          "ticker": "128820",
          "sector": "KRX",
          "avgReturn": 6.62,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "엔피씨",
          "ticker": "004250",
          "sector": "KRX",
          "avgReturn": 6.61,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "한솔아이원스",
          "ticker": "114810",
          "sector": "KRX",
          "avgReturn": 6.6,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "아이컴포넌트",
          "ticker": "059100",
          "sector": "KRX",
          "avgReturn": 6.54,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "E1",
          "ticker": "017940",
          "sector": "KRX",
          "avgReturn": 6.4,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "한화투자증권",
          "ticker": "003530",
          "sector": "KRX",
          "avgReturn": 6.39,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "대동기어",
          "ticker": "008830",
          "sector": "KRX",
          "avgReturn": 6.33,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "하나금융지주",
          "ticker": "086790",
          "sector": "KRX",
          "avgReturn": 6.27,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "한세예스24홀딩스",
          "ticker": "016450",
          "sector": "KRX",
          "avgReturn": 6.25,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "오리온홀딩스",
          "ticker": "001800",
          "sector": "식품지주",
          "avgReturn": 6.24,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "하이즈항공",
          "ticker": "221840",
          "sector": "KRX",
          "avgReturn": 6.15,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "원일특강",
          "ticker": "012620",
          "sector": "KRX",
          "avgReturn": 6.12,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "F&F 홀딩스",
          "ticker": "007700",
          "sector": "KRX",
          "avgReturn": 6.05,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "대림바스",
          "ticker": "005750",
          "sector": "KRX",
          "avgReturn": 5.97,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "노루홀딩스",
          "ticker": "000320",
          "sector": "KRX",
          "avgReturn": 5.97,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "글로벌텍스프리",
          "ticker": "204620",
          "sector": "KRX",
          "avgReturn": 5.93,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "한솔로지스틱스",
          "ticker": "009180",
          "sector": "KRX",
          "avgReturn": 5.92,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "동원개발",
          "ticker": "013120",
          "sector": "KRX",
          "avgReturn": 5.89,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "창해에탄올",
          "ticker": "004650",
          "sector": "KRX",
          "avgReturn": 5.7,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "동국알앤에스",
          "ticker": "075970",
          "sector": "KRX",
          "avgReturn": 5.67,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "얼라인드",
          "ticker": "238120",
          "sector": "KRX",
          "avgReturn": 5.64,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "동우팜투테이블",
          "ticker": "088910",
          "sector": "KRX",
          "avgReturn": 5.61,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "큐로홀딩스",
          "ticker": "051780",
          "sector": "KRX",
          "avgReturn": 5.61,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "롯데손해보험",
          "ticker": "000400",
          "sector": "KRX",
          "avgReturn": 5.61,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "포시에스",
          "ticker": "189690",
          "sector": "KRX",
          "avgReturn": 5.47,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "무림P&P",
          "ticker": "009580",
          "sector": "KRX",
          "avgReturn": 5.44,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "삼양사",
          "ticker": "145990",
          "sector": "KRX",
          "avgReturn": 5.34,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "SGC에너지",
          "ticker": "005090",
          "sector": "KRX",
          "avgReturn": 5.34,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "코스모화학",
          "ticker": "005420",
          "sector": "KRX",
          "avgReturn": 5.21,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "이글루",
          "ticker": "067920",
          "sector": "KRX",
          "avgReturn": 5.2,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "금화피에스시",
          "ticker": "036190",
          "sector": "KRX",
          "avgReturn": 5.09,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "와이엠티",
          "ticker": "251370",
          "sector": "KRX",
          "avgReturn": 5.06,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "사조오양",
          "ticker": "006090",
          "sector": "KRX",
          "avgReturn": 5.06,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "SK디스커버리",
          "ticker": "006120",
          "sector": "KRX",
          "avgReturn": 5.04,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "한농화성",
          "ticker": "011500",
          "sector": "KRX",
          "avgReturn": 5.03,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "한화생명",
          "ticker": "088350",
          "sector": "KRX",
          "avgReturn": 5.0,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "KSS해운",
          "ticker": "044450",
          "sector": "KRX",
          "avgReturn": 4.85,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "바텍",
          "ticker": "043150",
          "sector": "KRX",
          "avgReturn": 4.79,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "동국산업",
          "ticker": "005160",
          "sector": "KRX",
          "avgReturn": 4.72,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "인베니아",
          "ticker": "079950",
          "sector": "KRX",
          "avgReturn": 4.7,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "엘디티",
          "ticker": "096870",
          "sector": "KRX",
          "avgReturn": 4.62,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "금호타이어",
          "ticker": "073240",
          "sector": "KRX",
          "avgReturn": 4.62,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "KB금융",
          "ticker": "105560",
          "sector": "KRX",
          "avgReturn": 4.6,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "BNK금융지주",
          "ticker": "138930",
          "sector": "KRX",
          "avgReturn": 4.58,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "INVENI",
          "ticker": "015360",
          "sector": "KRX",
          "avgReturn": 4.57,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "비아트론",
          "ticker": "141000",
          "sector": "KRX",
          "avgReturn": 4.56,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "대한제분",
          "ticker": "001130",
          "sector": "KRX",
          "avgReturn": 4.47,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "DSR제강",
          "ticker": "069730",
          "sector": "KRX",
          "avgReturn": 4.43,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "리드코프",
          "ticker": "012700",
          "sector": "KRX",
          "avgReturn": 4.42,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "지에스이",
          "ticker": "053050",
          "sector": "KRX",
          "avgReturn": 4.26,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "삼진제약",
          "ticker": "005500",
          "sector": "KRX",
          "avgReturn": 4.24,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "파라다이스",
          "ticker": "034230",
          "sector": "KRX",
          "avgReturn": 4.23,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "화천기공",
          "ticker": "000850",
          "sector": "KRX",
          "avgReturn": 4.19,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "기업은행",
          "ticker": "024110",
          "sector": "KRX",
          "avgReturn": 4.18,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "조선선재",
          "ticker": "120030",
          "sector": "KRX",
          "avgReturn": 4.12,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "신한지주",
          "ticker": "055550",
          "sector": "KRX",
          "avgReturn": 3.95,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "네오티스",
          "ticker": "085910",
          "sector": "KRX",
          "avgReturn": 3.91,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "에스텍",
          "ticker": "069510",
          "sector": "KRX",
          "avgReturn": 3.78,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "제일기획",
          "ticker": "030000",
          "sector": "KRX",
          "avgReturn": 3.75,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "세이브존I&C",
          "ticker": "067830",
          "sector": "KRX",
          "avgReturn": 3.73,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "태경케미컬",
          "ticker": "006890",
          "sector": "KRX",
          "avgReturn": 3.64,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "제주항공",
          "ticker": "089590",
          "sector": "KRX",
          "avgReturn": 3.57,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "에스엘",
          "ticker": "005850",
          "sector": "KRX",
          "avgReturn": 3.49,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "시알홀딩스",
          "ticker": "000480",
          "sector": "KRX",
          "avgReturn": 3.43,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "캐스텍코리아",
          "ticker": "071850",
          "sector": "KRX",
          "avgReturn": 3.42,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "태경산업",
          "ticker": "015890",
          "sector": "KRX",
          "avgReturn": 3.18,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "이엠넷",
          "ticker": "123570",
          "sector": "KRX",
          "avgReturn": 3.15,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "한양이엔지",
          "ticker": "045100",
          "sector": "KRX",
          "avgReturn": 2.85,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "삼성카드",
          "ticker": "029780",
          "sector": "금융",
          "avgReturn": 2.84,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "대한화섬",
          "ticker": "003830",
          "sector": "KRX",
          "avgReturn": 2.84,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "맥쿼리인프라",
          "ticker": "088980",
          "sector": "KRX",
          "avgReturn": 2.81,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "모다이노칩",
          "ticker": "080420",
          "sector": "KRX",
          "avgReturn": 2.77,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "사람인",
          "ticker": "143240",
          "sector": "KRX",
          "avgReturn": 2.7,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "진양홀딩스",
          "ticker": "100250",
          "sector": "KRX",
          "avgReturn": 2.52,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "케이디켐",
          "ticker": "221980",
          "sector": "KRX",
          "avgReturn": 2.48,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "대한약품",
          "ticker": "023910",
          "sector": "KRX",
          "avgReturn": 2.41,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "광주신세계",
          "ticker": "037710",
          "sector": "KRX",
          "avgReturn": 2.37,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "유한양행",
          "ticker": "000100",
          "sector": "KRX",
          "avgReturn": 2.23,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "SP삼화",
          "ticker": "000390",
          "sector": "KRX",
          "avgReturn": 2.03,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "인천도시가스",
          "ticker": "034590",
          "sector": "KRX",
          "avgReturn": 1.35,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "삼아제약",
          "ticker": "009300",
          "sector": "KRX",
          "avgReturn": 1.21,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "유나이티드",
          "ticker": "033270",
          "sector": "KRX",
          "avgReturn": -1.33,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "대성홀딩스",
          "ticker": "016710",
          "sector": "KRX",
          "avgReturn": -2.13,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "대원전선",
          "ticker": "006340",
          "sector": "KRX",
          "avgReturn": 35.39,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "이브이첨단소재",
          "ticker": "131400",
          "sector": "KRX",
          "avgReturn": 31.92,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "포스코스틸리온",
          "ticker": "058430",
          "sector": "KRX",
          "avgReturn": 24.82,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "육일씨엔에쓰",
          "ticker": "191410",
          "sector": "KRX",
          "avgReturn": 22.49,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "휴온스글로벌",
          "ticker": "084110",
          "sector": "KRX",
          "avgReturn": 20.68,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "이구산업",
          "ticker": "025820",
          "sector": "KRX",
          "avgReturn": 20.59,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "CSA 코스믹",
          "ticker": "083660",
          "sector": "KRX",
          "avgReturn": 20.3,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "리더스코스메틱",
          "ticker": "016100",
          "sector": "KRX",
          "avgReturn": 19.36,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "대한광통신",
          "ticker": "010170",
          "sector": "KRX",
          "avgReturn": 19.34,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "하이스틸",
          "ticker": "071090",
          "sector": "KRX",
          "avgReturn": 18.7,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "제룡전기",
          "ticker": "033100",
          "sector": "KRX",
          "avgReturn": 17.31,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "지엔씨에너지",
          "ticker": "119850",
          "sector": "KRX",
          "avgReturn": 16.98,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "희림",
          "ticker": "037440",
          "sector": "KRX",
          "avgReturn": 15.93,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "TP",
          "ticker": "007980",
          "sector": "KRX",
          "avgReturn": 15.85,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "선바이오",
          "ticker": "067370",
          "sector": "KRX",
          "avgReturn": 15.57,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "수산세보틱스",
          "ticker": "017550",
          "sector": "KRX",
          "avgReturn": 15.57,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "대주산업",
          "ticker": "003310",
          "sector": "KRX",
          "avgReturn": 15.22,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "도화엔지니어링",
          "ticker": "002150",
          "sector": "KRX",
          "avgReturn": 15.17,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "남광토건",
          "ticker": "001260",
          "sector": "KRX",
          "avgReturn": 14.78,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "크리스탈신소재",
          "ticker": "900250",
          "sector": "KRX",
          "avgReturn": 14.51,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한국석유공업",
          "ticker": "004090",
          "sector": "KRX",
          "avgReturn": 14.34,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "위월드",
          "ticker": "140660",
          "sector": "KRX",
          "avgReturn": 14.28,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "계룡건설산업",
          "ticker": "013580",
          "sector": "KRX",
          "avgReturn": 14.0,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "웨이브일렉트로",
          "ticker": "095270",
          "sector": "KRX",
          "avgReturn": 13.79,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "티에스이",
          "ticker": "131290",
          "sector": "KRX",
          "avgReturn": 13.69,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "기산텔레콤",
          "ticker": "035460",
          "sector": "KRX",
          "avgReturn": 13.41,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "세종텔레콤",
          "ticker": "036630",
          "sector": "KRX",
          "avgReturn": 13.2,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "엔투텍",
          "ticker": "227950",
          "sector": "KRX",
          "avgReturn": 13.1,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "호텔신라",
          "ticker": "008770",
          "sector": "KRX",
          "avgReturn": 12.87,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "제룡산업",
          "ticker": "147830",
          "sector": "KRX",
          "avgReturn": 12.74,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "동아지질",
          "ticker": "028100",
          "sector": "KRX",
          "avgReturn": 12.71,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한익스프레스",
          "ticker": "014130",
          "sector": "KRX",
          "avgReturn": 12.68,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "토니모리",
          "ticker": "214420",
          "sector": "KRX",
          "avgReturn": 12.66,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "엠투엔",
          "ticker": "033310",
          "sector": "KRX",
          "avgReturn": 12.66,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "HLB펩",
          "ticker": "196300",
          "sector": "KRX",
          "avgReturn": 12.46,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "디와이덕양",
          "ticker": "024900",
          "sector": "KRX",
          "avgReturn": 12.4,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "슈프리마에이치큐",
          "ticker": "094840",
          "sector": "KRX",
          "avgReturn": 12.3,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "자화전자",
          "ticker": "033240",
          "sector": "KRX",
          "avgReturn": 12.15,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "미래엔에듀파트너",
          "ticker": "208890",
          "sector": "KRX",
          "avgReturn": 12.1,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "마니커",
          "ticker": "027740",
          "sector": "KRX",
          "avgReturn": 12.08,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "나노엔텍",
          "ticker": "039860",
          "sector": "KRX",
          "avgReturn": 12.01,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한국주철관공업",
          "ticker": "000970",
          "sector": "KRX",
          "avgReturn": 11.75,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "현대건설",
          "ticker": "000720",
          "sector": "KRX",
          "avgReturn": 11.73,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "미스터블루",
          "ticker": "207760",
          "sector": "KRX",
          "avgReturn": 11.64,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "THE E&M",
          "ticker": "089230",
          "sector": "KRX",
          "avgReturn": 11.52,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "OCI홀딩스",
          "ticker": "010060",
          "sector": "KRX",
          "avgReturn": 11.51,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "남해화학",
          "ticker": "025860",
          "sector": "KRX",
          "avgReturn": 11.5,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "삼영",
          "ticker": "003720",
          "sector": "KRX",
          "avgReturn": 11.49,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "HLB이노베이션",
          "ticker": "024850",
          "sector": "KRX",
          "avgReturn": 11.42,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "에코심플렉스",
          "ticker": "038870",
          "sector": "KRX",
          "avgReturn": 11.41,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "동양에스텍",
          "ticker": "060380",
          "sector": "KRX",
          "avgReturn": 11.31,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "비나텍",
          "ticker": "126340",
          "sector": "KRX",
          "avgReturn": 11.27,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "LX하우시스",
          "ticker": "108670",
          "sector": "KRX",
          "avgReturn": 11.24,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "삼성전기",
          "ticker": "009150",
          "sector": "KRX",
          "avgReturn": 11.23,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "모비스",
          "ticker": "250060",
          "sector": "KRX",
          "avgReturn": 11.08,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "화신",
          "ticker": "010690",
          "sector": "KRX",
          "avgReturn": 11.07,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "에스폴리텍",
          "ticker": "050760",
          "sector": "KRX",
          "avgReturn": 10.99,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한미반도체",
          "ticker": "042700",
          "sector": "KRX",
          "avgReturn": 10.94,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "이건홀딩스",
          "ticker": "039020",
          "sector": "KRX",
          "avgReturn": 10.8,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "휴메딕스",
          "ticker": "200670",
          "sector": "KRX",
          "avgReturn": 10.71,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "신진에스엠",
          "ticker": "138070",
          "sector": "KRX",
          "avgReturn": 10.71,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "동일스틸럭스",
          "ticker": "023790",
          "sector": "KRX",
          "avgReturn": 10.71,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "현대코퍼레이션",
          "ticker": "011760",
          "sector": "KRX",
          "avgReturn": 10.65,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "KG케미칼",
          "ticker": "001390",
          "sector": "KRX",
          "avgReturn": 10.64,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "KB오토시스",
          "ticker": "024120",
          "sector": "KRX",
          "avgReturn": 10.52,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "제이브이엠",
          "ticker": "054950",
          "sector": "KRX",
          "avgReturn": 10.47,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "더블유게임즈",
          "ticker": "192080",
          "sector": "KRX",
          "avgReturn": 10.39,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "사조동아원",
          "ticker": "008040",
          "sector": "KRX",
          "avgReturn": 10.31,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "두산",
          "ticker": "000150",
          "sector": "KRX",
          "avgReturn": 10.29,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "바이오스마트",
          "ticker": "038460",
          "sector": "KRX",
          "avgReturn": 10.24,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "스틱인베스트먼트",
          "ticker": "026890",
          "sector": "KRX",
          "avgReturn": 10.18,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "더라미",
          "ticker": "032860",
          "sector": "KRX",
          "avgReturn": 10.14,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "아비코전자",
          "ticker": "036010",
          "sector": "KRX",
          "avgReturn": 10.06,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "화성밸브",
          "ticker": "039610",
          "sector": "KRX",
          "avgReturn": 10.06,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "롯데지주",
          "ticker": "004990",
          "sector": "KRX",
          "avgReturn": 10.03,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "고려제강",
          "ticker": "002240",
          "sector": "KRX",
          "avgReturn": 9.98,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "부국철강",
          "ticker": "026940",
          "sector": "KRX",
          "avgReturn": 9.84,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "아세아시멘트",
          "ticker": "183190",
          "sector": "KRX",
          "avgReturn": 9.81,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "삼보산업",
          "ticker": "009620",
          "sector": "KRX",
          "avgReturn": 9.78,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "오로라",
          "ticker": "039830",
          "sector": "KRX",
          "avgReturn": 9.75,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "동아엘텍",
          "ticker": "088130",
          "sector": "KRX",
          "avgReturn": 9.74,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "SH에너지화학",
          "ticker": "002360",
          "sector": "KRX",
          "avgReturn": 9.72,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "아이진",
          "ticker": "185490",
          "sector": "KRX",
          "avgReturn": 9.68,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "넥써쓰",
          "ticker": "205500",
          "sector": "KRX",
          "avgReturn": 9.68,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "이스타코",
          "ticker": "015020",
          "sector": "KRX",
          "avgReturn": 9.68,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "에코플라스틱",
          "ticker": "038110",
          "sector": "KRX",
          "avgReturn": 9.59,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "대창스틸",
          "ticker": "140520",
          "sector": "KRX",
          "avgReturn": 9.57,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "인지컨트롤스",
          "ticker": "023800",
          "sector": "KRX",
          "avgReturn": 9.51,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한국화장품",
          "ticker": "123690",
          "sector": "KRX",
          "avgReturn": 9.5,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "휴비츠",
          "ticker": "065510",
          "sector": "KRX",
          "avgReturn": 9.47,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "와이엠",
          "ticker": "007530",
          "sector": "KRX",
          "avgReturn": 9.35,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "삼양홀딩스",
          "ticker": "000070",
          "sector": "KRX",
          "avgReturn": 9.32,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "영흥",
          "ticker": "012160",
          "sector": "KRX",
          "avgReturn": 9.18,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "유안타증권",
          "ticker": "003470",
          "sector": "KRX",
          "avgReturn": 9.18,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "루멘스바이오스",
          "ticker": "038060",
          "sector": "KRX",
          "avgReturn": 9.14,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "싸이맥스",
          "ticker": "160980",
          "sector": "KRX",
          "avgReturn": 9.06,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "유신",
          "ticker": "054930",
          "sector": "KRX",
          "avgReturn": 9.05,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "HDC",
          "ticker": "012630",
          "sector": "KRX",
          "avgReturn": 9.05,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "블루산업개발",
          "ticker": "006740",
          "sector": "KRX",
          "avgReturn": 9.05,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "대원미디어",
          "ticker": "048910",
          "sector": "KRX",
          "avgReturn": 9.04,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "광명전기",
          "ticker": "017040",
          "sector": "KRX",
          "avgReturn": 9.02,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "풀무원",
          "ticker": "017810",
          "sector": "KRX",
          "avgReturn": 8.99,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "보성파워텍",
          "ticker": "006910",
          "sector": "KRX",
          "avgReturn": 8.99,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "신세계",
          "ticker": "004170",
          "sector": "KRX",
          "avgReturn": 8.99,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "GC메디아이",
          "ticker": "032620",
          "sector": "KRX",
          "avgReturn": 8.95,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "누리플랜",
          "ticker": "069140",
          "sector": "KRX",
          "avgReturn": 8.87,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "소프트센",
          "ticker": "032680",
          "sector": "KRX",
          "avgReturn": 8.76,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "인터지스",
          "ticker": "129260",
          "sector": "KRX",
          "avgReturn": 8.73,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한국철강",
          "ticker": "104700",
          "sector": "KRX",
          "avgReturn": 8.72,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "케이씨티시",
          "ticker": "009070",
          "sector": "KRX",
          "avgReturn": 8.72,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "HLB",
          "ticker": "028300",
          "sector": "KRX",
          "avgReturn": 8.69,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "디에이치엑스컴퍼니",
          "ticker": "031860",
          "sector": "KRX",
          "avgReturn": 8.68,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "유니온머티리얼",
          "ticker": "047400",
          "sector": "KRX",
          "avgReturn": 8.67,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "AJ네트웍스",
          "ticker": "095570",
          "sector": "KRX",
          "avgReturn": 8.65,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "라온로보틱스",
          "ticker": "232680",
          "sector": "KRX",
          "avgReturn": 8.57,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한일단조",
          "ticker": "024740",
          "sector": "KRX",
          "avgReturn": 8.51,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "티이엠씨씨엔에스",
          "ticker": "241790",
          "sector": "KRX",
          "avgReturn": 8.48,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "AK홀딩스",
          "ticker": "006840",
          "sector": "KRX",
          "avgReturn": 8.47,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "인디에프",
          "ticker": "014990",
          "sector": "KRX",
          "avgReturn": 8.47,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "SK증권",
          "ticker": "001510",
          "sector": "KRX",
          "avgReturn": 8.43,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "경인양행",
          "ticker": "012610",
          "sector": "KRX",
          "avgReturn": 8.41,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "잇츠한불",
          "ticker": "226320",
          "sector": "KRX",
          "avgReturn": 8.4,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "프리티",
          "ticker": "006490",
          "sector": "KRX",
          "avgReturn": 8.39,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "골프존홀딩스",
          "ticker": "121440",
          "sector": "KRX",
          "avgReturn": 8.36,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "CJ CGV",
          "ticker": "079160",
          "sector": "KRX",
          "avgReturn": 8.33,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "케이프",
          "ticker": "064820",
          "sector": "KRX",
          "avgReturn": 8.3,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "조광페인트",
          "ticker": "004910",
          "sector": "KRX",
          "avgReturn": 8.26,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한국내화",
          "ticker": "010040",
          "sector": "KRX",
          "avgReturn": 8.2,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "SIMPAC",
          "ticker": "009160",
          "sector": "KRX",
          "avgReturn": 8.2,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "NICE인프라",
          "ticker": "063570",
          "sector": "KRX",
          "avgReturn": 8.19,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "예스24",
          "ticker": "053280",
          "sector": "KRX",
          "avgReturn": 8.14,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "PKC",
          "ticker": "001340",
          "sector": "KRX",
          "avgReturn": 8.12,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "아모레퍼시픽홀딩스",
          "ticker": "002790",
          "sector": "화장품지주",
          "avgReturn": 8.05,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "에프엔씨엔터",
          "ticker": "173940",
          "sector": "KRX",
          "avgReturn": 8.0,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "파이오링크",
          "ticker": "170790",
          "sector": "KRX",
          "avgReturn": 7.96,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "아이티센엔텍",
          "ticker": "010280",
          "sector": "KRX",
          "avgReturn": 7.92,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "세아베스틸지주",
          "ticker": "001430",
          "sector": "KRX",
          "avgReturn": 7.92,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "서희건설",
          "ticker": "035890",
          "sector": "KRX",
          "avgReturn": 7.83,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "코아스",
          "ticker": "071950",
          "sector": "KRX",
          "avgReturn": 7.77,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "클리오",
          "ticker": "237880",
          "sector": "KRX",
          "avgReturn": 7.74,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "KCC건설",
          "ticker": "021320",
          "sector": "KRX",
          "avgReturn": 7.74,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "우진플라임",
          "ticker": "049800",
          "sector": "KRX",
          "avgReturn": 7.71,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "디와이디",
          "ticker": "219550",
          "sector": "KRX",
          "avgReturn": 7.7,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "레이언스",
          "ticker": "228850",
          "sector": "KRX",
          "avgReturn": 7.69,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "쎄니트",
          "ticker": "037760",
          "sector": "KRX",
          "avgReturn": 7.67,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한국금융지주",
          "ticker": "071050",
          "sector": "증권지주",
          "avgReturn": 7.62,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "이글벳",
          "ticker": "044960",
          "sector": "KRX",
          "avgReturn": 7.59,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "강남제비스코",
          "ticker": "000860",
          "sector": "KRX",
          "avgReturn": 7.5,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "현대차증권",
          "ticker": "001500",
          "sector": "KRX",
          "avgReturn": 7.49,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "일진다이아",
          "ticker": "081000",
          "sector": "KRX",
          "avgReturn": 7.37,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "파세코",
          "ticker": "037070",
          "sector": "KRX",
          "avgReturn": 7.31,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "이수페타시스",
          "ticker": "007660",
          "sector": "KRX",
          "avgReturn": 7.3,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "브이티",
          "ticker": "018290",
          "sector": "KRX",
          "avgReturn": 7.3,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "마이크로컨텍솔",
          "ticker": "098120",
          "sector": "KRX",
          "avgReturn": 7.29,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "아이즈비전",
          "ticker": "031310",
          "sector": "KRX",
          "avgReturn": 7.28,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "무림페이퍼",
          "ticker": "009200",
          "sector": "KRX",
          "avgReturn": 7.28,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "판타지오",
          "ticker": "032800",
          "sector": "KRX",
          "avgReturn": 7.26,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "동화약품",
          "ticker": "000020",
          "sector": "KRX",
          "avgReturn": 7.23,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "쏠리드",
          "ticker": "050890",
          "sector": "KRX",
          "avgReturn": 7.2,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "형지I&C",
          "ticker": "011080",
          "sector": "KRX",
          "avgReturn": 7.19,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "레드캡투어",
          "ticker": "038390",
          "sector": "KRX",
          "avgReturn": 7.16,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한화",
          "ticker": "000880",
          "sector": "KRX",
          "avgReturn": 7.15,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "무학",
          "ticker": "033920",
          "sector": "KRX",
          "avgReturn": 7.14,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "화승인더스트리",
          "ticker": "006060",
          "sector": "KRX",
          "avgReturn": 7.14,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "우리이앤엘하루틴",
          "ticker": "153490",
          "sector": "KRX",
          "avgReturn": 7.12,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "성창기업지주",
          "ticker": "000180",
          "sector": "KRX",
          "avgReturn": 7.1,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "화승코퍼레이션",
          "ticker": "013520",
          "sector": "KRX",
          "avgReturn": 7.09,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "에이비온",
          "ticker": "203400",
          "sector": "KRX",
          "avgReturn": 7.08,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "포스코인터내셔널",
          "ticker": "047050",
          "sector": "KRX",
          "avgReturn": 7.05,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "와이지-원",
          "ticker": "019210",
          "sector": "KRX",
          "avgReturn": 6.97,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "광진실업",
          "ticker": "026910",
          "sector": "KRX",
          "avgReturn": 6.95,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "대한과학",
          "ticker": "131220",
          "sector": "KRX",
          "avgReturn": 6.91,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "영화금속",
          "ticker": "012280",
          "sector": "KRX",
          "avgReturn": 6.91,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "유진기업",
          "ticker": "023410",
          "sector": "KRX",
          "avgReturn": 6.89,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "우성",
          "ticker": "006980",
          "sector": "KRX",
          "avgReturn": 6.84,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "이수앱지스",
          "ticker": "086890",
          "sector": "KRX",
          "avgReturn": 6.81,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "삼양식품",
          "ticker": "003230",
          "sector": "KRX",
          "avgReturn": 6.81,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "대림제지",
          "ticker": "017650",
          "sector": "KRX",
          "avgReturn": 6.79,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "영보화학",
          "ticker": "014440",
          "sector": "KRX",
          "avgReturn": 6.74,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "ES큐브",
          "ticker": "050120",
          "sector": "KRX",
          "avgReturn": 6.68,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "에이치케이",
          "ticker": "044780",
          "sector": "KRX",
          "avgReturn": 6.68,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "경농",
          "ticker": "002100",
          "sector": "KRX",
          "avgReturn": 6.64,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "SNT에너지",
          "ticker": "100840",
          "sector": "KRX",
          "avgReturn": 6.62,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "현대이지웰",
          "ticker": "090850",
          "sector": "KRX",
          "avgReturn": 6.58,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "이월드",
          "ticker": "084680",
          "sector": "KRX",
          "avgReturn": 6.55,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "이미지스",
          "ticker": "115610",
          "sector": "KRX",
          "avgReturn": 6.51,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "테라젠이텍스",
          "ticker": "066700",
          "sector": "KRX",
          "avgReturn": 6.48,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "사조산업",
          "ticker": "007160",
          "sector": "KRX",
          "avgReturn": 6.45,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "알티캐스트",
          "ticker": "085810",
          "sector": "KRX",
          "avgReturn": 6.41,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "노루페인트",
          "ticker": "090350",
          "sector": "KRX",
          "avgReturn": 6.39,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "전방",
          "ticker": "000950",
          "sector": "KRX",
          "avgReturn": 6.38,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "흥국에프엔비",
          "ticker": "189980",
          "sector": "KRX",
          "avgReturn": 6.37,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "아미노로직스",
          "ticker": "074430",
          "sector": "KRX",
          "avgReturn": 6.34,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "빅솔론",
          "ticker": "093190",
          "sector": "KRX",
          "avgReturn": 6.28,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "비케이홀딩스",
          "ticker": "050090",
          "sector": "KRX",
          "avgReturn": 6.28,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "코스리거글로벌",
          "ticker": "043710",
          "sector": "KRX",
          "avgReturn": 6.28,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "화승엔터프라이즈",
          "ticker": "241590",
          "sector": "KRX",
          "avgReturn": 6.25,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "콜마홀딩스",
          "ticker": "024720",
          "sector": "KRX",
          "avgReturn": 6.25,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "KX",
          "ticker": "122450",
          "sector": "KRX",
          "avgReturn": 6.22,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "베뉴지",
          "ticker": "019010",
          "sector": "KRX",
          "avgReturn": 6.22,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "서호전기",
          "ticker": "065710",
          "sector": "KRX",
          "avgReturn": 6.18,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한국컴퓨터",
          "ticker": "054040",
          "sector": "KRX",
          "avgReturn": 6.18,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "서플러스글로벌",
          "ticker": "140070",
          "sector": "KRX",
          "avgReturn": 6.13,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "케이비아이동국실업",
          "ticker": "001620",
          "sector": "KRX",
          "avgReturn": 6.11,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "까뮤이앤씨",
          "ticker": "013700",
          "sector": "KRX",
          "avgReturn": 6.09,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "넥슨게임즈",
          "ticker": "225570",
          "sector": "KRX",
          "avgReturn": 6.04,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한전산업",
          "ticker": "130660",
          "sector": "KRX",
          "avgReturn": 6.02,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "헝셩그룹",
          "ticker": "900270",
          "sector": "KRX",
          "avgReturn": 6.0,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "인선이엔티",
          "ticker": "060150",
          "sector": "KRX",
          "avgReturn": 5.99,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "유수홀딩스",
          "ticker": "000700",
          "sector": "KRX",
          "avgReturn": 5.99,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "그린플러스",
          "ticker": "186230",
          "sector": "KRX",
          "avgReturn": 5.98,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "제일연마",
          "ticker": "001560",
          "sector": "KRX",
          "avgReturn": 5.98,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "DB",
          "ticker": "012030",
          "sector": "KRX",
          "avgReturn": 5.98,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "에이치엘사이언스",
          "ticker": "239610",
          "sector": "KRX",
          "avgReturn": 5.95,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "피에이치에이",
          "ticker": "043370",
          "sector": "KRX",
          "avgReturn": 5.94,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "KZ정밀",
          "ticker": "036560",
          "sector": "KRX",
          "avgReturn": 5.87,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "지역난방공사",
          "ticker": "071320",
          "sector": "KRX",
          "avgReturn": 5.84,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "이스트소프트",
          "ticker": "047560",
          "sector": "KRX",
          "avgReturn": 5.82,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "디알텍",
          "ticker": "214680",
          "sector": "KRX",
          "avgReturn": 5.77,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "원익머트리얼즈",
          "ticker": "104830",
          "sector": "KRX",
          "avgReturn": 5.73,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "현대글로비스",
          "ticker": "086280",
          "sector": "KRX",
          "avgReturn": 5.69,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한국콜마",
          "ticker": "161890",
          "sector": "KRX",
          "avgReturn": 5.63,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "코데즈컴바인",
          "ticker": "047770",
          "sector": "KRX",
          "avgReturn": 5.63,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "지란지교시큐리티",
          "ticker": "208350",
          "sector": "KRX",
          "avgReturn": 5.62,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "미스토홀딩스",
          "ticker": "081660",
          "sector": "KRX",
          "avgReturn": 5.62,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "대동금속",
          "ticker": "020400",
          "sector": "KRX",
          "avgReturn": 5.59,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "동신건설",
          "ticker": "025950",
          "sector": "KRX",
          "avgReturn": 5.58,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "금강공업",
          "ticker": "014280",
          "sector": "KRX",
          "avgReturn": 5.57,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "디오",
          "ticker": "039840",
          "sector": "KRX",
          "avgReturn": 5.54,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "엠에스씨",
          "ticker": "009780",
          "sector": "KRX",
          "avgReturn": 5.54,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "바디텍메드",
          "ticker": "206640",
          "sector": "KRX",
          "avgReturn": 5.53,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "구영테크",
          "ticker": "053270",
          "sector": "KRX",
          "avgReturn": 5.49,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "제이에스티나",
          "ticker": "026040",
          "sector": "KRX",
          "avgReturn": 5.49,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "대현",
          "ticker": "016090",
          "sector": "KRX",
          "avgReturn": 5.41,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한국전력공사",
          "ticker": "015760",
          "sector": "KRX",
          "avgReturn": 5.38,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "동성화인텍",
          "ticker": "033500",
          "sector": "KRX",
          "avgReturn": 5.37,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "BGF",
          "ticker": "027410",
          "sector": "KRX",
          "avgReturn": 5.36,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "KG에코솔루션",
          "ticker": "151860",
          "sector": "KRX",
          "avgReturn": 5.32,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "삼보판지",
          "ticker": "023600",
          "sector": "KRX",
          "avgReturn": 5.31,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "티에이치엔",
          "ticker": "019180",
          "sector": "KRX",
          "avgReturn": 5.27,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "씨에스윈드",
          "ticker": "112610",
          "sector": "신재생에너지",
          "avgReturn": 5.25,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "원익",
          "ticker": "032940",
          "sector": "KRX",
          "avgReturn": 5.25,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "iM금융지주",
          "ticker": "139130",
          "sector": "KRX",
          "avgReturn": 5.24,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "샘표식품",
          "ticker": "248170",
          "sector": "KRX",
          "avgReturn": 5.23,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "에이치시티",
          "ticker": "072990",
          "sector": "KRX",
          "avgReturn": 5.22,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "나노신소재",
          "ticker": "121600",
          "sector": "KRX",
          "avgReturn": 5.2,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "다올투자증권",
          "ticker": "030210",
          "sector": "KRX",
          "avgReturn": 5.19,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "극동유화",
          "ticker": "014530",
          "sector": "KRX",
          "avgReturn": 5.19,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "NH농우바이오",
          "ticker": "054050",
          "sector": "KRX",
          "avgReturn": 5.18,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "대상",
          "ticker": "001680",
          "sector": "KRX",
          "avgReturn": 5.17,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "우양피앤엘",
          "ticker": "002420",
          "sector": "KRX",
          "avgReturn": 5.15,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "대원강업",
          "ticker": "000430",
          "sector": "KRX",
          "avgReturn": 5.13,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "코리아에프티",
          "ticker": "123410",
          "sector": "KRX",
          "avgReturn": 5.12,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "무림SP",
          "ticker": "001810",
          "sector": "KRX",
          "avgReturn": 5.12,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "고려신용정보",
          "ticker": "049720",
          "sector": "KRX",
          "avgReturn": 5.09,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "삼익악기",
          "ticker": "002450",
          "sector": "KRX",
          "avgReturn": 5.0,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "종근당바이오",
          "ticker": "063160",
          "sector": "KRX",
          "avgReturn": 4.99,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "네오팜",
          "ticker": "092730",
          "sector": "KRX",
          "avgReturn": 4.95,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "형지엘리트",
          "ticker": "093240",
          "sector": "KRX",
          "avgReturn": 4.94,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "아진산업",
          "ticker": "013310",
          "sector": "KRX",
          "avgReturn": 4.92,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한섬",
          "ticker": "020000",
          "sector": "KRX",
          "avgReturn": 4.92,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "미원홀딩스",
          "ticker": "107590",
          "sector": "KRX",
          "avgReturn": 4.89,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "파루",
          "ticker": "043200",
          "sector": "KRX",
          "avgReturn": 4.87,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "CJ",
          "ticker": "001040",
          "sector": "KRX",
          "avgReturn": 4.83,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "팬젠",
          "ticker": "222110",
          "sector": "KRX",
          "avgReturn": 4.81,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "디에이피",
          "ticker": "066900",
          "sector": "KRX",
          "avgReturn": 4.81,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "에스티오",
          "ticker": "098660",
          "sector": "KRX",
          "avgReturn": 4.8,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "두산테스나",
          "ticker": "131970",
          "sector": "KRX",
          "avgReturn": 4.74,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "퓨쳐켐",
          "ticker": "220100",
          "sector": "KRX",
          "avgReturn": 4.72,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한국맥널티",
          "ticker": "222980",
          "sector": "KRX",
          "avgReturn": 4.71,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "엔브이에이치코리아",
          "ticker": "067570",
          "sector": "KRX",
          "avgReturn": 4.71,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "영원무역",
          "ticker": "111770",
          "sector": "KRX",
          "avgReturn": 4.7,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "조비",
          "ticker": "001550",
          "sector": "KRX",
          "avgReturn": 4.69,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "현대자동차",
          "ticker": "005380",
          "sector": "KRX",
          "avgReturn": 4.69,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한솔홀딩스",
          "ticker": "004150",
          "sector": "KRX",
          "avgReturn": 4.59,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "원림",
          "ticker": "005820",
          "sector": "KRX",
          "avgReturn": 4.58,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "신도리코",
          "ticker": "029530",
          "sector": "KRX",
          "avgReturn": 4.57,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "엠로",
          "ticker": "058970",
          "sector": "KRX",
          "avgReturn": 4.56,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "케이피티유",
          "ticker": "054410",
          "sector": "KRX",
          "avgReturn": 4.5,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "인터로조",
          "ticker": "119610",
          "sector": "KRX",
          "avgReturn": 4.41,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "GKL",
          "ticker": "114090",
          "sector": "KRX",
          "avgReturn": 4.36,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "웅진씽크빅",
          "ticker": "095720",
          "sector": "KRX",
          "avgReturn": 4.34,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한화에어로스페이스",
          "ticker": "012450",
          "sector": "KRX",
          "avgReturn": 4.33,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "JW신약",
          "ticker": "067290",
          "sector": "KRX",
          "avgReturn": 4.3,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한국캐피탈",
          "ticker": "023760",
          "sector": "KRX",
          "avgReturn": 4.28,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "골프존",
          "ticker": "215000",
          "sector": "KRX",
          "avgReturn": 4.27,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "삼영전자공업",
          "ticker": "005680",
          "sector": "KRX",
          "avgReturn": 4.26,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "미창석유공업",
          "ticker": "003650",
          "sector": "KRX",
          "avgReturn": 4.24,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "포니링크",
          "ticker": "064800",
          "sector": "KRX",
          "avgReturn": 4.19,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "대봉엘에스",
          "ticker": "078140",
          "sector": "KRX",
          "avgReturn": 4.18,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한국쉘석유",
          "ticker": "002960",
          "sector": "KRX",
          "avgReturn": 4.18,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "서산",
          "ticker": "079650",
          "sector": "KRX",
          "avgReturn": 4.16,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "대원화성",
          "ticker": "024890",
          "sector": "KRX",
          "avgReturn": 4.13,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "LG유플러스",
          "ticker": "032640",
          "sector": "KRX",
          "avgReturn": 4.12,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "KPX케미칼",
          "ticker": "025000",
          "sector": "KRX",
          "avgReturn": 4.05,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "윈스테크넷",
          "ticker": "136540",
          "sector": "KRX",
          "avgReturn": 4.03,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "디지아이",
          "ticker": "043360",
          "sector": "KRX",
          "avgReturn": 4.01,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "엠게임",
          "ticker": "058630",
          "sector": "KRX",
          "avgReturn": 3.99,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "에스엠",
          "ticker": "041510",
          "sector": "KRX",
          "avgReturn": 3.92,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "유아이엘",
          "ticker": "049520",
          "sector": "KRX",
          "avgReturn": 3.85,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "파버나인",
          "ticker": "177830",
          "sector": "KRX",
          "avgReturn": 3.83,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "파커스",
          "ticker": "065690",
          "sector": "KRX",
          "avgReturn": 3.83,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "성우전자",
          "ticker": "081580",
          "sector": "KRX",
          "avgReturn": 3.81,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "코스맥스",
          "ticker": "192820",
          "sector": "KRX",
          "avgReturn": 3.79,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "삼성물산",
          "ticker": "028260",
          "sector": "KRX",
          "avgReturn": 3.75,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "GH신소재",
          "ticker": "130500",
          "sector": "KRX",
          "avgReturn": 3.74,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "일진파워",
          "ticker": "094820",
          "sector": "KRX",
          "avgReturn": 3.73,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "GS리테일",
          "ticker": "007070",
          "sector": "KRX",
          "avgReturn": 3.68,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "대성미생물",
          "ticker": "036480",
          "sector": "KRX",
          "avgReturn": 3.68,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "삼원강재",
          "ticker": "023000",
          "sector": "KRX",
          "avgReturn": 3.67,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "현대지에프홀딩스",
          "ticker": "005440",
          "sector": "KRX",
          "avgReturn": 3.67,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "파인디지털",
          "ticker": "038950",
          "sector": "KRX",
          "avgReturn": 3.66,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "삼성생명",
          "ticker": "032830",
          "sector": "KRX",
          "avgReturn": 3.65,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "상신브레이크",
          "ticker": "041650",
          "sector": "KRX",
          "avgReturn": 3.65,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "호전실업",
          "ticker": "111110",
          "sector": "KRX",
          "avgReturn": 3.64,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "인지디스플레",
          "ticker": "037330",
          "sector": "KRX",
          "avgReturn": 3.64,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "모나미",
          "ticker": "005360",
          "sector": "KRX",
          "avgReturn": 3.64,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "새로닉스",
          "ticker": "042600",
          "sector": "KRX",
          "avgReturn": 3.61,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "삼성증권",
          "ticker": "016360",
          "sector": "KRX",
          "avgReturn": 3.61,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "아세아",
          "ticker": "002030",
          "sector": "KRX",
          "avgReturn": 3.61,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "인바디",
          "ticker": "041830",
          "sector": "KRX",
          "avgReturn": 3.58,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "휴젤",
          "ticker": "145020",
          "sector": "KRX",
          "avgReturn": 3.57,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "이노션",
          "ticker": "214320",
          "sector": "KRX",
          "avgReturn": 3.55,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "SG&G",
          "ticker": "040610",
          "sector": "KRX",
          "avgReturn": 3.55,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "케이티앤지",
          "ticker": "033780",
          "sector": "KRX",
          "avgReturn": 3.55,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한국타이어앤테크놀로지",
          "ticker": "161390",
          "sector": "KRX",
          "avgReturn": 3.52,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "환인제약",
          "ticker": "016580",
          "sector": "KRX",
          "avgReturn": 3.51,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "대동",
          "ticker": "000490",
          "sector": "KRX",
          "avgReturn": 3.49,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "쇼박스",
          "ticker": "086980",
          "sector": "KRX",
          "avgReturn": 3.46,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "크레버스",
          "ticker": "096240",
          "sector": "KRX",
          "avgReturn": 3.43,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "현대해상",
          "ticker": "001450",
          "sector": "KRX",
          "avgReturn": 3.43,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "서부T&D",
          "ticker": "006730",
          "sector": "KRX",
          "avgReturn": 3.37,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "웰크론한텍",
          "ticker": "076080",
          "sector": "KRX",
          "avgReturn": 3.33,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "HL홀딩스",
          "ticker": "060980",
          "sector": "KRX",
          "avgReturn": 3.27,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "HC홈센타",
          "ticker": "060560",
          "sector": "KRX",
          "avgReturn": 3.2,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "유니테크노",
          "ticker": "241690",
          "sector": "KRX",
          "avgReturn": 3.17,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "신일전자",
          "ticker": "002700",
          "sector": "KRX",
          "avgReturn": 3.09,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "동일산업",
          "ticker": "004890",
          "sector": "KRX",
          "avgReturn": 3.05,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "코렌텍",
          "ticker": "104540",
          "sector": "KRX",
          "avgReturn": 3.02,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "해성산업",
          "ticker": "034810",
          "sector": "KRX",
          "avgReturn": 2.88,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "삼성바이오로직스",
          "ticker": "207940",
          "sector": "KRX",
          "avgReturn": 2.79,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "디티씨",
          "ticker": "066670",
          "sector": "KRX",
          "avgReturn": 2.78,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "수산아이앤티",
          "ticker": "050960",
          "sector": "KRX",
          "avgReturn": 2.76,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "현대바이오랜드",
          "ticker": "052260",
          "sector": "KRX",
          "avgReturn": 2.67,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한국기업평가",
          "ticker": "034950",
          "sector": "KRX",
          "avgReturn": 2.66,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "신풍제약",
          "ticker": "019170",
          "sector": "KRX",
          "avgReturn": 2.63,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "동방아그로",
          "ticker": "007590",
          "sector": "KRX",
          "avgReturn": 2.62,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "흥국화재",
          "ticker": "000540",
          "sector": "KRX",
          "avgReturn": 2.62,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "인텔리안테크",
          "ticker": "189300",
          "sector": "KRX",
          "avgReturn": 2.57,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "메가스터디",
          "ticker": "072870",
          "sector": "KRX",
          "avgReturn": 2.57,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "금비",
          "ticker": "008870",
          "sector": "KRX",
          "avgReturn": 2.54,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "동아제약",
          "ticker": "000640",
          "sector": "KRX",
          "avgReturn": 2.53,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "국일신동",
          "ticker": "060480",
          "sector": "KRX",
          "avgReturn": 2.51,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "JW홀딩스",
          "ticker": "096760",
          "sector": "KRX",
          "avgReturn": 2.51,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "모토닉",
          "ticker": "009680",
          "sector": "KRX",
          "avgReturn": 2.43,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "경동제약",
          "ticker": "011040",
          "sector": "KRX",
          "avgReturn": 2.42,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "미래나노텍",
          "ticker": "095500",
          "sector": "KRX",
          "avgReturn": 2.31,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "HRS",
          "ticker": "036640",
          "sector": "KRX",
          "avgReturn": 2.2,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "농심",
          "ticker": "004370",
          "sector": "KRX",
          "avgReturn": 1.91,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "아세아텍",
          "ticker": "050860",
          "sector": "KRX",
          "avgReturn": 1.8,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "엘컴텍",
          "ticker": "037950",
          "sector": "KRX",
          "avgReturn": 1.8,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "일성아이에스",
          "ticker": "003120",
          "sector": "KRX",
          "avgReturn": 1.73,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "영진약품",
          "ticker": "003520",
          "sector": "KRX",
          "avgReturn": 1.68,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "신화콘텍",
          "ticker": "187270",
          "sector": "KRX",
          "avgReturn": 1.67,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "부국증권",
          "ticker": "001270",
          "sector": "KRX",
          "avgReturn": 1.67,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "나이스디앤비",
          "ticker": "130580",
          "sector": "KRX",
          "avgReturn": 1.6,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "진로발효",
          "ticker": "018120",
          "sector": "KRX",
          "avgReturn": 1.59,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "셀바스헬스케어",
          "ticker": "208370",
          "sector": "KRX",
          "avgReturn": 1.43,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한솔케미칼",
          "ticker": "014680",
          "sector": "KRX",
          "avgReturn": 1.1,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "유유제약",
          "ticker": "000220",
          "sector": "KRX",
          "avgReturn": 1.08,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "쎌바이오텍",
          "ticker": "049960",
          "sector": "KRX",
          "avgReturn": 1.0,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "JW생명과학",
          "ticker": "234080",
          "sector": "KRX",
          "avgReturn": 0.98,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한국비엔씨",
          "ticker": "256840",
          "sector": "KRX",
          "avgReturn": 0.96,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "KTcs",
          "ticker": "058850",
          "sector": "KRX",
          "avgReturn": 0.91,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "케이아이이",
          "ticker": "009140",
          "sector": "KRX",
          "avgReturn": 0.88,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "BYC",
          "ticker": "001460",
          "sector": "KRX",
          "avgReturn": 0.7,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "폴라리스AI파마",
          "ticker": "041910",
          "sector": "KRX",
          "avgReturn": 0.62,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "디씨엠",
          "ticker": "024090",
          "sector": "KRX",
          "avgReturn": 0.47,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "푸른저축은행",
          "ticker": "007330",
          "sector": "KRX",
          "avgReturn": 0.44,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "선광",
          "ticker": "003100",
          "sector": "KRX",
          "avgReturn": 0.36,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "세방",
          "ticker": "004360",
          "sector": "KRX",
          "avgReturn": -1.33,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        }
      ]
    },
    "5": {
      "rank": 8,
      "avgReturn": 0.28,
      "upCount": 16,
      "oddAvg": 2.21,
      "evenAvg": -1.52,
      "title": "셀 인 메이(Sell in May) 점검",
      "summary": "11월~4월 대비 5월~10월 계절성이 전환되는 분기점. 짝수해 약세가 크고 홀수해는 선방하며 업종별 차별화가 두드러짐.",
      "top10": [
        {
          "name": "LG이노텍",
          "ticker": "011070",
          "sector": "전자부품",
          "avgReturn": 20.86,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "대양금속",
          "ticker": "009190",
          "sector": "KRX",
          "avgReturn": 20.32,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "아이크래프트",
          "ticker": "052460",
          "sector": "KRX",
          "avgReturn": 12.8,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "대한광통신",
          "ticker": "010170",
          "sector": "KRX",
          "avgReturn": 11.22,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "삼성공조",
          "ticker": "006660",
          "sector": "KRX",
          "avgReturn": 10.94,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "베뉴지",
          "ticker": "019010",
          "sector": "KRX",
          "avgReturn": 5.21,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "대한뉴팜",
          "ticker": "054670",
          "sector": "KRX",
          "avgReturn": 2.62,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "에스에이엠티",
          "ticker": "031330",
          "sector": "KRX",
          "avgReturn": 16.98,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "한진칼",
          "ticker": "180640",
          "sector": "KRX",
          "avgReturn": 15.96,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "혜인",
          "ticker": "003010",
          "sector": "KRX",
          "avgReturn": 15.55,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        }
      ],
      "bottom10": [
        {
          "name": "더라미",
          "ticker": "032860",
          "sector": "KRX",
          "avgReturn": -14.67,
          "upYears": 0,
          "totalYears": 10,
          "prob": 0
        },
        {
          "name": "선바이오",
          "ticker": "067370",
          "sector": "KRX",
          "avgReturn": -13.42,
          "upYears": 0,
          "totalYears": 10,
          "prob": 0
        },
        {
          "name": "아이티센피엔에스",
          "ticker": "232830",
          "sector": "KRX",
          "avgReturn": -10.2,
          "upYears": 0,
          "totalYears": 10,
          "prob": 0
        },
        {
          "name": "알파칩스",
          "ticker": "117670",
          "sector": "KRX",
          "avgReturn": -6.74,
          "upYears": 0,
          "totalYears": 10,
          "prob": 0
        },
        {
          "name": "일월지엠엘",
          "ticker": "178780",
          "sector": "KRX",
          "avgReturn": -5.52,
          "upYears": 0,
          "totalYears": 10,
          "prob": 0
        },
        {
          "name": "엑시온그룹",
          "ticker": "069920",
          "sector": "KRX",
          "avgReturn": -12.01,
          "upYears": 1,
          "totalYears": 10,
          "prob": 10
        },
        {
          "name": "리튬포어스",
          "ticker": "073570",
          "sector": "KRX",
          "avgReturn": -11.37,
          "upYears": 1,
          "totalYears": 10,
          "prob": 10
        },
        {
          "name": "에스아이리소스",
          "ticker": "065420",
          "sector": "KRX",
          "avgReturn": -10.65,
          "upYears": 1,
          "totalYears": 10,
          "prob": 10
        },
        {
          "name": "프리티",
          "ticker": "006490",
          "sector": "KRX",
          "avgReturn": -10.29,
          "upYears": 1,
          "totalYears": 10,
          "prob": 10
        },
        {
          "name": "KG모빌리티",
          "ticker": "003620",
          "sector": "KRX",
          "avgReturn": -9.95,
          "upYears": 1,
          "totalYears": 10,
          "prob": 10
        }
      ],
      "totalYears": 29,
      "qualified70Plus": [
        {
          "name": "LG이노텍",
          "ticker": "011070",
          "sector": "전자부품",
          "avgReturn": 20.86,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "대양금속",
          "ticker": "009190",
          "sector": "KRX",
          "avgReturn": 20.32,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "아이크래프트",
          "ticker": "052460",
          "sector": "KRX",
          "avgReturn": 12.8,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "대한광통신",
          "ticker": "010170",
          "sector": "KRX",
          "avgReturn": 11.22,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "삼성공조",
          "ticker": "006660",
          "sector": "KRX",
          "avgReturn": 10.94,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "베뉴지",
          "ticker": "019010",
          "sector": "KRX",
          "avgReturn": 5.21,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "대한뉴팜",
          "ticker": "054670",
          "sector": "KRX",
          "avgReturn": 2.62,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "에스에이엠티",
          "ticker": "031330",
          "sector": "KRX",
          "avgReturn": 16.98,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "한진칼",
          "ticker": "180640",
          "sector": "KRX",
          "avgReturn": 15.96,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "혜인",
          "ticker": "003010",
          "sector": "KRX",
          "avgReturn": 15.55,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "성문전자",
          "ticker": "014910",
          "sector": "KRX",
          "avgReturn": 14.39,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "가온전선",
          "ticker": "000500",
          "sector": "KRX",
          "avgReturn": 9.63,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "심텍",
          "ticker": "222800",
          "sector": "반도체기판",
          "avgReturn": 8.84,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "빅텐츠",
          "ticker": "210120",
          "sector": "KRX",
          "avgReturn": 7.74,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "에스엠",
          "ticker": "041510",
          "sector": "KRX",
          "avgReturn": 7.46,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "엘에스일렉트릭",
          "ticker": "010120",
          "sector": "KRX",
          "avgReturn": 7.39,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "신화인터텍",
          "ticker": "056700",
          "sector": "KRX",
          "avgReturn": 6.8,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "아이텍",
          "ticker": "119830",
          "sector": "KRX",
          "avgReturn": 6.75,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "제일테크노스",
          "ticker": "038010",
          "sector": "KRX",
          "avgReturn": 5.88,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "삼목에스폼",
          "ticker": "018310",
          "sector": "KRX",
          "avgReturn": 5.45,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "영원무역홀딩스",
          "ticker": "009970",
          "sector": "KRX",
          "avgReturn": 4.82,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "E1",
          "ticker": "017940",
          "sector": "KRX",
          "avgReturn": 4.01,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "성우테크론",
          "ticker": "045300",
          "sector": "KRX",
          "avgReturn": 3.84,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "일진파워",
          "ticker": "094820",
          "sector": "KRX",
          "avgReturn": 3.65,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "한탑",
          "ticker": "002680",
          "sector": "KRX",
          "avgReturn": 3.57,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "가온그룹",
          "ticker": "078890",
          "sector": "KRX",
          "avgReturn": 3.54,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "우림피티에스",
          "ticker": "101170",
          "sector": "KRX",
          "avgReturn": 3.37,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "유성기업",
          "ticker": "002920",
          "sector": "KRX",
          "avgReturn": 3.13,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "뉴인텍",
          "ticker": "012340",
          "sector": "KRX",
          "avgReturn": 2.98,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "한양증권",
          "ticker": "001750",
          "sector": "KRX",
          "avgReturn": 2.38,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "마니커",
          "ticker": "027740",
          "sector": "KRX",
          "avgReturn": 2.19,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "맥쿼리인프라",
          "ticker": "088980",
          "sector": "KRX",
          "avgReturn": 1.96,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "현대글로비스",
          "ticker": "086280",
          "sector": "KRX",
          "avgReturn": 1.61,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "대림통상",
          "ticker": "006570",
          "sector": "KRX",
          "avgReturn": 1.48,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "진양홀딩스",
          "ticker": "100250",
          "sector": "KRX",
          "avgReturn": 1.09,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "LX인터내셔널",
          "ticker": "001120",
          "sector": "KRX",
          "avgReturn": 0.61,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "씨유메디칼",
          "ticker": "115480",
          "sector": "KRX",
          "avgReturn": 0.34,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "수프로",
          "ticker": "185190",
          "sector": "KRX",
          "avgReturn": 24.28,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "삼성전기",
          "ticker": "009150",
          "sector": "KRX",
          "avgReturn": 17.2,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "인카금융서비스",
          "ticker": "211050",
          "sector": "KRX",
          "avgReturn": 16.52,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "원익",
          "ticker": "032940",
          "sector": "KRX",
          "avgReturn": 14.16,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "LG전자",
          "ticker": "066570",
          "sector": "KRX",
          "avgReturn": 13.79,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "두산테스나",
          "ticker": "131970",
          "sector": "KRX",
          "avgReturn": 11.8,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "녹십자엠에스",
          "ticker": "142280",
          "sector": "KRX",
          "avgReturn": 11.79,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "화천기계",
          "ticker": "010660",
          "sector": "KRX",
          "avgReturn": 11.15,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "3S",
          "ticker": "060310",
          "sector": "KRX",
          "avgReturn": 10.9,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "엘엠에스",
          "ticker": "073110",
          "sector": "KRX",
          "avgReturn": 10.78,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "진원생명과학",
          "ticker": "011000",
          "sector": "KRX",
          "avgReturn": 10.61,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한솔테크닉스",
          "ticker": "004710",
          "sector": "KRX",
          "avgReturn": 10.38,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "에스엘",
          "ticker": "005850",
          "sector": "자동차부품",
          "avgReturn": 10.19,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "플레이위드",
          "ticker": "023770",
          "sector": "KRX",
          "avgReturn": 9.69,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "파마리서치",
          "ticker": "214450",
          "sector": "KRX",
          "avgReturn": 9.55,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "체시스",
          "ticker": "033250",
          "sector": "KRX",
          "avgReturn": 9.47,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "오텍",
          "ticker": "067170",
          "sector": "KRX",
          "avgReturn": 9.33,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "인텔리안테크",
          "ticker": "189300",
          "sector": "통신장비",
          "avgReturn": 9.28,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "코미코",
          "ticker": "183300",
          "sector": "반도체 세정·코팅",
          "avgReturn": 8.84,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "네오위즈",
          "ticker": "095660",
          "sector": "KRX",
          "avgReturn": 8.69,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "KX하이텍",
          "ticker": "052900",
          "sector": "KRX",
          "avgReturn": 8.64,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "비에이치",
          "ticker": "090460",
          "sector": "KRX",
          "avgReturn": 8.57,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한성크린텍",
          "ticker": "066980",
          "sector": "KRX",
          "avgReturn": 8.55,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "ISC",
          "ticker": "095340",
          "sector": "KRX",
          "avgReturn": 8.37,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "씨젠",
          "ticker": "096530",
          "sector": "KRX",
          "avgReturn": 8.33,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "동방선기",
          "ticker": "099410",
          "sector": "KRX",
          "avgReturn": 8.2,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "PKC",
          "ticker": "001340",
          "sector": "KRX",
          "avgReturn": 8.07,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "디에스엠",
          "ticker": "104040",
          "sector": "KRX",
          "avgReturn": 8.02,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "흥국",
          "ticker": "010240",
          "sector": "KRX",
          "avgReturn": 8.0,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "유바이오로직스",
          "ticker": "206650",
          "sector": "KRX",
          "avgReturn": 7.7,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "파루",
          "ticker": "043200",
          "sector": "KRX",
          "avgReturn": 7.6,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "선진",
          "ticker": "136490",
          "sector": "KRX",
          "avgReturn": 7.59,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "티에스이",
          "ticker": "131290",
          "sector": "KRX",
          "avgReturn": 7.56,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "샘표",
          "ticker": "007540",
          "sector": "KRX",
          "avgReturn": 7.52,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "화신정공",
          "ticker": "126640",
          "sector": "KRX",
          "avgReturn": 7.36,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "넥써쓰",
          "ticker": "205500",
          "sector": "KRX",
          "avgReturn": 7.12,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "이루온",
          "ticker": "065440",
          "sector": "KRX",
          "avgReturn": 7.04,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "러셀",
          "ticker": "217500",
          "sector": "KRX",
          "avgReturn": 6.84,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "와이어블",
          "ticker": "065530",
          "sector": "KRX",
          "avgReturn": 6.58,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한국금융지주",
          "ticker": "071050",
          "sector": "KRX",
          "avgReturn": 6.32,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "THE E&M",
          "ticker": "089230",
          "sector": "KRX",
          "avgReturn": 6.14,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "비나텍",
          "ticker": "126340",
          "sector": "KRX",
          "avgReturn": 6.08,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "세중",
          "ticker": "039310",
          "sector": "KRX",
          "avgReturn": 5.99,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한성기업",
          "ticker": "003680",
          "sector": "KRX",
          "avgReturn": 5.93,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "대원전선",
          "ticker": "006340",
          "sector": "KRX",
          "avgReturn": 5.93,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "아이컴포넌트",
          "ticker": "059100",
          "sector": "KRX",
          "avgReturn": 5.79,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "영원무역",
          "ticker": "111770",
          "sector": "KRX",
          "avgReturn": 5.74,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "서진시스템",
          "ticker": "178320",
          "sector": "KRX",
          "avgReturn": 5.64,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "코아스",
          "ticker": "071950",
          "sector": "KRX",
          "avgReturn": 5.53,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "메이슨캐피탈",
          "ticker": "021880",
          "sector": "KRX",
          "avgReturn": 5.29,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "현대자동차",
          "ticker": "005380",
          "sector": "KRX",
          "avgReturn": 5.27,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "예스24",
          "ticker": "053280",
          "sector": "KRX",
          "avgReturn": 5.17,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "HDC랩스",
          "ticker": "039570",
          "sector": "KRX",
          "avgReturn": 5.13,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "우진",
          "ticker": "105840",
          "sector": "KRX",
          "avgReturn": 5.13,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "롯데관광개발",
          "ticker": "032350",
          "sector": "KRX",
          "avgReturn": 5.0,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "일양약품",
          "ticker": "007570",
          "sector": "KRX",
          "avgReturn": 4.85,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "루멘스바이오스",
          "ticker": "038060",
          "sector": "KRX",
          "avgReturn": 4.81,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "휴비츠",
          "ticker": "065510",
          "sector": "KRX",
          "avgReturn": 4.8,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "삼지전자",
          "ticker": "037460",
          "sector": "KRX",
          "avgReturn": 4.63,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한진중공업홀딩스",
          "ticker": "003480",
          "sector": "KRX",
          "avgReturn": 4.57,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "유니테스트",
          "ticker": "086390",
          "sector": "KRX",
          "avgReturn": 4.49,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "아바텍",
          "ticker": "149950",
          "sector": "KRX",
          "avgReturn": 4.43,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "메디쎄이",
          "ticker": "200580",
          "sector": "KRX",
          "avgReturn": 4.29,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "이글벳",
          "ticker": "044960",
          "sector": "KRX",
          "avgReturn": 4.25,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "아이티센코어",
          "ticker": "243870",
          "sector": "KRX",
          "avgReturn": 4.19,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "케이피에프",
          "ticker": "024880",
          "sector": "KRX",
          "avgReturn": 4.15,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "동일기연",
          "ticker": "032960",
          "sector": "KRX",
          "avgReturn": 4.11,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "SDN",
          "ticker": "099220",
          "sector": "KRX",
          "avgReturn": 4.02,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "오스코텍",
          "ticker": "039200",
          "sector": "KRX",
          "avgReturn": 3.91,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "에치에프알",
          "ticker": "230240",
          "sector": "KRX",
          "avgReturn": 3.9,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "광전자",
          "ticker": "017900",
          "sector": "KRX",
          "avgReturn": 3.85,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "삼진",
          "ticker": "032750",
          "sector": "KRX",
          "avgReturn": 3.76,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "현대위아",
          "ticker": "011210",
          "sector": "KRX",
          "avgReturn": 3.7,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "백금T&A",
          "ticker": "046310",
          "sector": "KRX",
          "avgReturn": 3.59,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "NC",
          "ticker": "036570",
          "sector": "KRX",
          "avgReturn": 3.53,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "비츠로테크",
          "ticker": "042370",
          "sector": "KRX",
          "avgReturn": 3.4,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "NICE평가정보",
          "ticker": "030190",
          "sector": "KRX",
          "avgReturn": 3.38,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "승일",
          "ticker": "049830",
          "sector": "KRX",
          "avgReturn": 3.27,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "일진홀딩스",
          "ticker": "015860",
          "sector": "KRX",
          "avgReturn": 3.25,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "농심",
          "ticker": "004370",
          "sector": "KRX",
          "avgReturn": 3.18,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "동원수산",
          "ticker": "030720",
          "sector": "KRX",
          "avgReturn": 3.13,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한양이엔지",
          "ticker": "045100",
          "sector": "KRX",
          "avgReturn": 3.06,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "다우기술",
          "ticker": "023590",
          "sector": "KRX",
          "avgReturn": 3.06,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "매일홀딩스",
          "ticker": "005990",
          "sector": "KRX",
          "avgReturn": 3.01,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "우리엔터프라이즈",
          "ticker": "037400",
          "sector": "KRX",
          "avgReturn": 2.94,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "농심홀딩스",
          "ticker": "072710",
          "sector": "KRX",
          "avgReturn": 2.83,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "쎄니트",
          "ticker": "037760",
          "sector": "KRX",
          "avgReturn": 2.65,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "SFA",
          "ticker": "056190",
          "sector": "KRX",
          "avgReturn": 2.64,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "케이피티유",
          "ticker": "054410",
          "sector": "KRX",
          "avgReturn": 2.58,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "HL홀딩스",
          "ticker": "060980",
          "sector": "KRX",
          "avgReturn": 2.56,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "경농",
          "ticker": "002100",
          "sector": "KRX",
          "avgReturn": 2.44,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "삼영전자공업",
          "ticker": "005680",
          "sector": "KRX",
          "avgReturn": 2.37,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "삼아알미늄",
          "ticker": "006110",
          "sector": "KRX",
          "avgReturn": 2.36,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "HL만도",
          "ticker": "204320",
          "sector": "KRX",
          "avgReturn": 2.27,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "빛샘전자",
          "ticker": "072950",
          "sector": "KRX",
          "avgReturn": 2.22,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "NH투자증권",
          "ticker": "005940",
          "sector": "KRX",
          "avgReturn": 2.18,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "GS리테일",
          "ticker": "007070",
          "sector": "KRX",
          "avgReturn": 2.1,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "태경비케이",
          "ticker": "014580",
          "sector": "KRX",
          "avgReturn": 2.1,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "삼천당제약",
          "ticker": "000250",
          "sector": "KRX",
          "avgReturn": 2.09,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "케이아이이",
          "ticker": "009140",
          "sector": "KRX",
          "avgReturn": 2.05,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "푸른저축은행",
          "ticker": "007330",
          "sector": "KRX",
          "avgReturn": 2.02,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "키움증권",
          "ticker": "039490",
          "sector": "KRX",
          "avgReturn": 1.98,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "SK텔레콤",
          "ticker": "017670",
          "sector": "KRX",
          "avgReturn": 1.96,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "디에이피",
          "ticker": "066900",
          "sector": "KRX",
          "avgReturn": 1.86,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "구영테크",
          "ticker": "053270",
          "sector": "KRX",
          "avgReturn": 1.6,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "로지시스",
          "ticker": "067730",
          "sector": "KRX",
          "avgReturn": 1.42,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "진바이오텍",
          "ticker": "086060",
          "sector": "KRX",
          "avgReturn": 1.37,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "이엔에프테크놀로지",
          "ticker": "102710",
          "sector": "KRX",
          "avgReturn": 1.36,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "HS화성",
          "ticker": "002460",
          "sector": "KRX",
          "avgReturn": 1.35,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "에코플라스틱",
          "ticker": "038110",
          "sector": "KRX",
          "avgReturn": 1.29,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "신한지주",
          "ticker": "055550",
          "sector": "KRX",
          "avgReturn": 1.26,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "슈프리마",
          "ticker": "236200",
          "sector": "KRX",
          "avgReturn": 1.18,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "사조동아원",
          "ticker": "008040",
          "sector": "KRX",
          "avgReturn": 1.05,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "이상네트웍스",
          "ticker": "080010",
          "sector": "KRX",
          "avgReturn": 1.0,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "인디에프",
          "ticker": "014990",
          "sector": "KRX",
          "avgReturn": 0.98,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "동국제약",
          "ticker": "086450",
          "sector": "KRX",
          "avgReturn": 0.87,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "코오롱인더",
          "ticker": "120110",
          "sector": "화학·섬유",
          "avgReturn": 0.85,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "리노공업",
          "ticker": "058470",
          "sector": "KRX",
          "avgReturn": 0.78,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "원풍",
          "ticker": "008370",
          "sector": "KRX",
          "avgReturn": 0.75,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "알루코",
          "ticker": "001780",
          "sector": "KRX",
          "avgReturn": 0.74,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "피에스텍",
          "ticker": "002230",
          "sector": "KRX",
          "avgReturn": 0.72,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "SK가스",
          "ticker": "018670",
          "sector": "KRX",
          "avgReturn": 0.5,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "에프앤가이드",
          "ticker": "064850",
          "sector": "KRX",
          "avgReturn": 0.28,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "BNK금융지주",
          "ticker": "138930",
          "sector": "KRX",
          "avgReturn": 0.19,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "삼성카드",
          "ticker": "029780",
          "sector": "KRX",
          "avgReturn": 0.06,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "KEC",
          "ticker": "092220",
          "sector": "KRX",
          "avgReturn": -0.04,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "녹십자",
          "ticker": "006280",
          "sector": "KRX",
          "avgReturn": -0.15,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "SG&G",
          "ticker": "040610",
          "sector": "KRX",
          "avgReturn": -0.19,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "쎌바이오텍",
          "ticker": "049960",
          "sector": "KRX",
          "avgReturn": -0.45,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "경동제약",
          "ticker": "011040",
          "sector": "KRX",
          "avgReturn": -0.45,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "티피씨글로벌",
          "ticker": "130740",
          "sector": "KRX",
          "avgReturn": -0.47,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "서연탑메탈",
          "ticker": "019770",
          "sector": "KRX",
          "avgReturn": -0.57,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "우진비앤지",
          "ticker": "018620",
          "sector": "KRX",
          "avgReturn": -0.77,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "DXVX",
          "ticker": "180400",
          "sector": "KRX",
          "avgReturn": -4.47,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "케이에스피",
          "ticker": "073010",
          "sector": "KRX",
          "avgReturn": -8.85,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        }
      ]
    },
    "6": {
      "rank": 6,
      "avgReturn": 0.67,
      "upCount": 14,
      "oddAvg": 2.88,
      "evenAvg": -1.39,
      "title": "한 해의 반환점 & 상반기 결산",
      "summary": "상반기 결산 회계 마감과 하반기 실적 추정치 전환이 이루어지며 반도체소재·미용의료기기 섹터가 강세를 보이는 시기.",
      "top10": [
        {
          "name": "휴젤",
          "ticker": "145020",
          "sector": "바이오·미용의약품",
          "avgReturn": 10.04,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "SK하이닉스",
          "ticker": "000660",
          "sector": "반도체",
          "avgReturn": 10.09,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "하나머티리얼즈",
          "ticker": "166090",
          "sector": "반도체소재",
          "avgReturn": 7.53,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "SKC",
          "ticker": "011790",
          "sector": "KRX",
          "avgReturn": 7.46,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "한화오션",
          "ticker": "042660",
          "sector": "KRX",
          "avgReturn": 6.79,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "뉴보텍",
          "ticker": "060260",
          "sector": "KRX",
          "avgReturn": 6.17,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "삼성전기",
          "ticker": "009150",
          "sector": "KRX",
          "avgReturn": 4.87,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "삼성전자",
          "ticker": "005930",
          "sector": "KRX",
          "avgReturn": 1.97,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "피에스케이홀딩스",
          "ticker": "031980",
          "sector": "KRX",
          "avgReturn": 16.65,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "에코앤드림",
          "ticker": "101360",
          "sector": "KRX",
          "avgReturn": 16.16,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        }
      ],
      "bottom10": [
        {
          "name": "유니온",
          "ticker": "000910",
          "sector": "KRX",
          "avgReturn": -11.54,
          "upYears": 0,
          "totalYears": 10,
          "prob": 0
        },
        {
          "name": "웰킵스하이텍",
          "ticker": "043590",
          "sector": "KRX",
          "avgReturn": -10.63,
          "upYears": 0,
          "totalYears": 10,
          "prob": 0
        },
        {
          "name": "한탑",
          "ticker": "002680",
          "sector": "KRX",
          "avgReturn": -9.43,
          "upYears": 0,
          "totalYears": 10,
          "prob": 0
        },
        {
          "name": "세우글로벌",
          "ticker": "013000",
          "sector": "KRX",
          "avgReturn": -8.01,
          "upYears": 0,
          "totalYears": 10,
          "prob": 0
        },
        {
          "name": "이엠앤아이",
          "ticker": "083470",
          "sector": "KRX",
          "avgReturn": -7.45,
          "upYears": 0,
          "totalYears": 10,
          "prob": 0
        },
        {
          "name": "비츠로시스",
          "ticker": "054220",
          "sector": "KRX",
          "avgReturn": -7.18,
          "upYears": 0,
          "totalYears": 10,
          "prob": 0
        },
        {
          "name": "태림포장",
          "ticker": "011280",
          "sector": "KRX",
          "avgReturn": -6.86,
          "upYears": 0,
          "totalYears": 10,
          "prob": 0
        },
        {
          "name": "케이엠",
          "ticker": "083550",
          "sector": "KRX",
          "avgReturn": -6.78,
          "upYears": 0,
          "totalYears": 10,
          "prob": 0
        },
        {
          "name": "SBS",
          "ticker": "034120",
          "sector": "KRX",
          "avgReturn": -6.12,
          "upYears": 0,
          "totalYears": 10,
          "prob": 0
        },
        {
          "name": "아이디스",
          "ticker": "143160",
          "sector": "KRX",
          "avgReturn": -5.77,
          "upYears": 0,
          "totalYears": 10,
          "prob": 0
        }
      ],
      "totalYears": 29,
      "qualified70Plus": [
        {
          "name": "휴젤",
          "ticker": "145020",
          "sector": "바이오·미용의약품",
          "avgReturn": 10.04,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "SK하이닉스",
          "ticker": "000660",
          "sector": "반도체",
          "avgReturn": 10.09,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "하나머티리얼즈",
          "ticker": "166090",
          "sector": "반도체소재",
          "avgReturn": 7.53,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "SKC",
          "ticker": "011790",
          "sector": "KRX",
          "avgReturn": 7.46,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "한화오션",
          "ticker": "042660",
          "sector": "KRX",
          "avgReturn": 6.79,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "뉴보텍",
          "ticker": "060260",
          "sector": "KRX",
          "avgReturn": 6.17,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "삼성전기",
          "ticker": "009150",
          "sector": "KRX",
          "avgReturn": 4.87,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "삼성전자",
          "ticker": "005930",
          "sector": "KRX",
          "avgReturn": 1.97,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "피에스케이홀딩스",
          "ticker": "031980",
          "sector": "KRX",
          "avgReturn": 16.65,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "에코앤드림",
          "ticker": "101360",
          "sector": "KRX",
          "avgReturn": 16.16,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "미래엔에듀파트너",
          "ticker": "208890",
          "sector": "KRX",
          "avgReturn": 15.87,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "세진중공업",
          "ticker": "075580",
          "sector": "KRX",
          "avgReturn": 13.74,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "엄지하우스",
          "ticker": "224810",
          "sector": "KRX",
          "avgReturn": 9.86,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "코세스",
          "ticker": "089890",
          "sector": "KRX",
          "avgReturn": 9.6,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "시노펙스",
          "ticker": "025320",
          "sector": "반도체소재·필터",
          "avgReturn": 6.48,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "엘에스일렉트릭",
          "ticker": "010120",
          "sector": "KRX",
          "avgReturn": 6.22,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "피제이전자",
          "ticker": "006140",
          "sector": "KRX",
          "avgReturn": 5.92,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "케이에스피",
          "ticker": "073010",
          "sector": "KRX",
          "avgReturn": 5.75,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "비에이치아이",
          "ticker": "083650",
          "sector": "KRX",
          "avgReturn": 5.54,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한양디지텍",
          "ticker": "078350",
          "sector": "KRX",
          "avgReturn": 5.43,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "티씨케이",
          "ticker": "064760",
          "sector": "반도체소재",
          "avgReturn": 5.33,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "포시에스",
          "ticker": "189690",
          "sector": "KRX",
          "avgReturn": 4.92,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "SK디스커버리",
          "ticker": "006120",
          "sector": "KRX",
          "avgReturn": 4.88,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "금호타이어",
          "ticker": "073240",
          "sector": "KRX",
          "avgReturn": 4.65,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "DB하이텍",
          "ticker": "000990",
          "sector": "KRX",
          "avgReturn": 4.58,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "케이아이엔엑스",
          "ticker": "093320",
          "sector": "KRX",
          "avgReturn": 4.28,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "리노공업",
          "ticker": "058470",
          "sector": "KRX",
          "avgReturn": 4.0,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "원익QnC",
          "ticker": "074600",
          "sector": "KRX",
          "avgReturn": 3.86,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "금호에이치티",
          "ticker": "214330",
          "sector": "KRX",
          "avgReturn": 3.85,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "월덱스",
          "ticker": "101160",
          "sector": "KRX",
          "avgReturn": 3.82,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "미스토홀딩스",
          "ticker": "081660",
          "sector": "KRX",
          "avgReturn": 3.65,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "SNT홀딩스",
          "ticker": "036530",
          "sector": "KRX",
          "avgReturn": 3.59,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "삼성물산",
          "ticker": "028260",
          "sector": "지주사",
          "avgReturn": 3.45,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "SNT다이내믹스",
          "ticker": "003570",
          "sector": "KRX",
          "avgReturn": 2.99,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "삼성중공업",
          "ticker": "010140",
          "sector": "KRX",
          "avgReturn": 2.93,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "LG이노텍",
          "ticker": "011070",
          "sector": "전자부품",
          "avgReturn": 2.91,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "삼성화재해상보험",
          "ticker": "000810",
          "sector": "KRX",
          "avgReturn": 2.87,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "이오테크닉스",
          "ticker": "039030",
          "sector": "KRX",
          "avgReturn": 2.8,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "삼화전기",
          "ticker": "009470",
          "sector": "KRX",
          "avgReturn": 2.63,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "주성엔지니어링",
          "ticker": "036930",
          "sector": "KRX",
          "avgReturn": 2.62,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "다산솔루에타",
          "ticker": "154040",
          "sector": "KRX",
          "avgReturn": 2.46,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "SNT모티브",
          "ticker": "064960",
          "sector": "KRX",
          "avgReturn": 2.35,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "나노신소재",
          "ticker": "121600",
          "sector": "KRX",
          "avgReturn": 2.09,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "에스엘",
          "ticker": "005850",
          "sector": "KRX",
          "avgReturn": 1.88,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "대주전자재료",
          "ticker": "078600",
          "sector": "KRX",
          "avgReturn": 1.86,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "아진전자부품",
          "ticker": "009320",
          "sector": "KRX",
          "avgReturn": 1.45,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "미원에스씨",
          "ticker": "268280",
          "sector": "KRX",
          "avgReturn": 1.44,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "지엔씨에너지",
          "ticker": "119850",
          "sector": "KRX",
          "avgReturn": 1.19,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "엔케이",
          "ticker": "085310",
          "sector": "KRX",
          "avgReturn": 1.19,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "클래시스",
          "ticker": "214150",
          "sector": "미용의료기기",
          "avgReturn": 1.15,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "미원상사",
          "ticker": "002840",
          "sector": "KRX",
          "avgReturn": 1.13,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "이퓨쳐",
          "ticker": "134060",
          "sector": "KRX",
          "avgReturn": 1.12,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "태광",
          "ticker": "023160",
          "sector": "KRX",
          "avgReturn": 0.88,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "KPX케미칼",
          "ticker": "025000",
          "sector": "KRX",
          "avgReturn": 0.75,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "성도이엔지",
          "ticker": "037350",
          "sector": "KRX",
          "avgReturn": 0.65,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "위닉스",
          "ticker": "044340",
          "sector": "KRX",
          "avgReturn": 0.55,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "윈스테크넷",
          "ticker": "136540",
          "sector": "KRX",
          "avgReturn": 0.49,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "세아홀딩스",
          "ticker": "058650",
          "sector": "KRX",
          "avgReturn": 0.16,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "인터플렉스",
          "ticker": "051370",
          "sector": "KRX",
          "avgReturn": 0.14,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "삼화왕관",
          "ticker": "004450",
          "sector": "KRX",
          "avgReturn": 0.0,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "E1",
          "ticker": "017940",
          "sector": "KRX",
          "avgReturn": -0.03,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "유니셈",
          "ticker": "036200",
          "sector": "KRX",
          "avgReturn": -0.36,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한양증권",
          "ticker": "001750",
          "sector": "KRX",
          "avgReturn": -0.41,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "서암기계공업",
          "ticker": "100660",
          "sector": "KRX",
          "avgReturn": -0.54,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "옵티시스",
          "ticker": "109080",
          "sector": "KRX",
          "avgReturn": -1.66,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "LG디스플레이",
          "ticker": "034220",
          "sector": "KRX",
          "avgReturn": -1.72,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "동일금속",
          "ticker": "109860",
          "sector": "KRX",
          "avgReturn": -2.62,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        }
      ]
    },
    "7": {
      "rank": 5,
      "avgReturn": 0.93,
      "upCount": 18,
      "oddAvg": 2.95,
      "evenAvg": -0.95,
      "title": "서머 랠리(Summer Rally)",
      "summary": "2분기 실적 기대감과 펀드매니저들의 휴가 전 포트폴리오 세팅 매수세가 겹치며 28년 중 최다 상승 횟수(18회)를 기록한 달.",
      "top10": [
        {
          "name": "에코프로",
          "ticker": "086520",
          "sector": "KRX",
          "avgReturn": 18.93,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "엘앤에프",
          "ticker": "066970",
          "sector": "2차전지소재",
          "avgReturn": 7.8,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "아이센스",
          "ticker": "099190",
          "sector": "KRX",
          "avgReturn": 7.78,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "케이바이오랩스",
          "ticker": "038530",
          "sector": "KRX",
          "avgReturn": 7.18,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "대주전자재료",
          "ticker": "078600",
          "sector": "KRX",
          "avgReturn": 7.05,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "디엔에프",
          "ticker": "092070",
          "sector": "KRX",
          "avgReturn": 6.02,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "원익IPS",
          "ticker": "240810",
          "sector": "반도체장비",
          "avgReturn": 2.45,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "CJ제일제당",
          "ticker": "097950",
          "sector": "KRX",
          "avgReturn": 1.98,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "후성",
          "ticker": "093370",
          "sector": "KRX",
          "avgReturn": -0.5,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "한국비엔씨",
          "ticker": "256840",
          "sector": "KRX",
          "avgReturn": 18.75,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        }
      ],
      "bottom10": [
        {
          "name": "와이투솔루션",
          "ticker": "011690",
          "sector": "KRX",
          "avgReturn": -11.72,
          "upYears": 0,
          "totalYears": 10,
          "prob": 0
        },
        {
          "name": "위메이드",
          "ticker": "112040",
          "sector": "게임",
          "avgReturn": -11.51,
          "upYears": 0,
          "totalYears": 10,
          "prob": 0
        },
        {
          "name": "포시에스",
          "ticker": "189690",
          "sector": "KRX",
          "avgReturn": -10.15,
          "upYears": 0,
          "totalYears": 10,
          "prob": 0
        },
        {
          "name": "대산F&B",
          "ticker": "065150",
          "sector": "KRX",
          "avgReturn": -9.19,
          "upYears": 0,
          "totalYears": 10,
          "prob": 0
        },
        {
          "name": "KS인더스트리",
          "ticker": "101000",
          "sector": "KRX",
          "avgReturn": -9.05,
          "upYears": 0,
          "totalYears": 10,
          "prob": 0
        },
        {
          "name": "서연",
          "ticker": "007860",
          "sector": "KRX",
          "avgReturn": -8.88,
          "upYears": 0,
          "totalYears": 10,
          "prob": 0
        },
        {
          "name": "케스피온",
          "ticker": "079190",
          "sector": "KRX",
          "avgReturn": -7.21,
          "upYears": 0,
          "totalYears": 10,
          "prob": 0
        },
        {
          "name": "하림",
          "ticker": "136480",
          "sector": "KRX",
          "avgReturn": -7.12,
          "upYears": 0,
          "totalYears": 10,
          "prob": 0
        },
        {
          "name": "하나투어",
          "ticker": "039130",
          "sector": "KRX",
          "avgReturn": -7.03,
          "upYears": 0,
          "totalYears": 10,
          "prob": 0
        },
        {
          "name": "CNT85",
          "ticker": "056730",
          "sector": "KRX",
          "avgReturn": -6.78,
          "upYears": 0,
          "totalYears": 10,
          "prob": 0
        }
      ],
      "totalYears": 29,
      "qualified70Plus": [
        {
          "name": "에코프로",
          "ticker": "086520",
          "sector": "KRX",
          "avgReturn": 18.93,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "엘앤에프",
          "ticker": "066970",
          "sector": "2차전지소재",
          "avgReturn": 7.8,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "아이센스",
          "ticker": "099190",
          "sector": "KRX",
          "avgReturn": 7.78,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "케이바이오랩스",
          "ticker": "038530",
          "sector": "KRX",
          "avgReturn": 7.18,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "대주전자재료",
          "ticker": "078600",
          "sector": "KRX",
          "avgReturn": 7.05,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "디엔에프",
          "ticker": "092070",
          "sector": "KRX",
          "avgReturn": 6.02,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "원익IPS",
          "ticker": "240810",
          "sector": "반도체장비",
          "avgReturn": 2.45,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "CJ제일제당",
          "ticker": "097950",
          "sector": "KRX",
          "avgReturn": 1.98,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "후성",
          "ticker": "093370",
          "sector": "KRX",
          "avgReturn": -0.5,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "한국비엔씨",
          "ticker": "256840",
          "sector": "KRX",
          "avgReturn": 18.75,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "APS이노베이션",
          "ticker": "079810",
          "sector": "KRX",
          "avgReturn": 15.79,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "에이디테크놀로지",
          "ticker": "200710",
          "sector": "KRX",
          "avgReturn": 12.85,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "POSCO홀딩스",
          "ticker": "005490",
          "sector": "철강지주",
          "avgReturn": 10.1,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "엠로",
          "ticker": "058970",
          "sector": "KRX",
          "avgReturn": 9.77,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "월덱스",
          "ticker": "101160",
          "sector": "KRX",
          "avgReturn": 7.76,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "삼천당제약",
          "ticker": "000250",
          "sector": "KRX",
          "avgReturn": 7.61,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "미코",
          "ticker": "059090",
          "sector": "KRX",
          "avgReturn": 7.09,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "디아이동일",
          "ticker": "001530",
          "sector": "KRX",
          "avgReturn": 6.74,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "예스24",
          "ticker": "053280",
          "sector": "KRX",
          "avgReturn": 6.63,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "국도화학",
          "ticker": "007690",
          "sector": "KRX",
          "avgReturn": 6.08,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "S-Oil",
          "ticker": "010950",
          "sector": "정유",
          "avgReturn": 5.76,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "NAVER",
          "ticker": "035420",
          "sector": "KRX",
          "avgReturn": 5.42,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "에이치시티",
          "ticker": "072990",
          "sector": "KRX",
          "avgReturn": 5.36,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "엘오티베큠",
          "ticker": "083310",
          "sector": "KRX",
          "avgReturn": 5.28,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "DB손해보험",
          "ticker": "005830",
          "sector": "KRX",
          "avgReturn": 4.69,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "정원엔시스",
          "ticker": "045510",
          "sector": "KRX",
          "avgReturn": 4.65,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "유한양행",
          "ticker": "000100",
          "sector": "KRX",
          "avgReturn": 4.63,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "바디텍메드",
          "ticker": "206640",
          "sector": "KRX",
          "avgReturn": 4.55,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "경동나비엔",
          "ticker": "009450",
          "sector": "KRX",
          "avgReturn": 4.55,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "DN오토모티브",
          "ticker": "007340",
          "sector": "자동차부품",
          "avgReturn": 4.51,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "동화기업",
          "ticker": "025900",
          "sector": "KRX",
          "avgReturn": 4.12,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "에스피지",
          "ticker": "058610",
          "sector": "KRX",
          "avgReturn": 4.06,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "두산테스나",
          "ticker": "131970",
          "sector": "KRX",
          "avgReturn": 4.01,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "부국증권",
          "ticker": "001270",
          "sector": "KRX",
          "avgReturn": 3.93,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "DXVX",
          "ticker": "180400",
          "sector": "KRX",
          "avgReturn": 3.82,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "제이브이엠",
          "ticker": "054950",
          "sector": "KRX",
          "avgReturn": 3.55,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "현대제철",
          "ticker": "004020",
          "sector": "KRX",
          "avgReturn": 3.31,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "현대해상",
          "ticker": "001450",
          "sector": "KRX",
          "avgReturn": 3.17,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "엑시온그룹",
          "ticker": "069920",
          "sector": "KRX",
          "avgReturn": 3.11,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "상신이디피",
          "ticker": "091580",
          "sector": "KRX",
          "avgReturn": 3.08,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "듀오백",
          "ticker": "073190",
          "sector": "KRX",
          "avgReturn": 2.92,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "비엠티",
          "ticker": "086670",
          "sector": "KRX",
          "avgReturn": 2.81,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "현대글로비스",
          "ticker": "086280",
          "sector": "KRX",
          "avgReturn": 2.76,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "JB금융지주",
          "ticker": "175330",
          "sector": "KRX",
          "avgReturn": 2.53,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "대웅제약",
          "ticker": "069620",
          "sector": "KRX",
          "avgReturn": 2.4,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "롯데에너지머티리얼즈",
          "ticker": "020150",
          "sector": "KRX",
          "avgReturn": 2.38,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "나무가",
          "ticker": "190510",
          "sector": "KRX",
          "avgReturn": 2.28,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "백금T&A",
          "ticker": "046310",
          "sector": "KRX",
          "avgReturn": 2.28,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "이엠텍",
          "ticker": "091120",
          "sector": "KRX",
          "avgReturn": 2.19,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "새론오토모티브",
          "ticker": "075180",
          "sector": "KRX",
          "avgReturn": 1.89,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한국쉘석유",
          "ticker": "002960",
          "sector": "KRX",
          "avgReturn": 1.69,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "케이티알파",
          "ticker": "036030",
          "sector": "KRX",
          "avgReturn": 1.59,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "KB금융",
          "ticker": "105560",
          "sector": "KRX",
          "avgReturn": 1.56,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "SNT모티브",
          "ticker": "064960",
          "sector": "KRX",
          "avgReturn": 1.4,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "SP삼화",
          "ticker": "000390",
          "sector": "KRX",
          "avgReturn": 1.32,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "강남제비스코",
          "ticker": "000860",
          "sector": "KRX",
          "avgReturn": 1.25,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "세진티에스",
          "ticker": "067770",
          "sector": "KRX",
          "avgReturn": 0.92,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "강원랜드",
          "ticker": "035250",
          "sector": "KRX",
          "avgReturn": 0.52,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "SK네트웍스",
          "ticker": "001740",
          "sector": "KRX",
          "avgReturn": 0.27,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "삼성전기",
          "ticker": "009150",
          "sector": "KRX",
          "avgReturn": -2.53,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "삼화콘덴서공업",
          "ticker": "001820",
          "sector": "KRX",
          "avgReturn": -3.65,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        }
      ]
    },
    "8": {
      "rank": 11,
      "avgReturn": -0.6,
      "upCount": 13,
      "oddAvg": -1.86,
      "evenAvg": 0.58,
      "title": "무더위보다 경계해야 할 8월 증시",
      "summary": "28년간 상승 횟수(12회)가 가장 적고 홀수해에도 약세를 보인 대표적 리스크 관리 구간.",
      "top10": [
        {
          "name": "포스코퓨처엠",
          "ticker": "003670",
          "sector": "2차전지소재",
          "avgReturn": 16.52,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "삼성SDI",
          "ticker": "006400",
          "sector": "KRX",
          "avgReturn": 10.09,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "파라다이스",
          "ticker": "034230",
          "sector": "KRX",
          "avgReturn": 7.82,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "상아프론테크",
          "ticker": "089980",
          "sector": "KRX",
          "avgReturn": 7.77,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "GRT",
          "ticker": "900290",
          "sector": "KRX",
          "avgReturn": 7.49,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "DXVX",
          "ticker": "180400",
          "sector": "KRX",
          "avgReturn": 5.96,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "맵스리얼티",
          "ticker": "094800",
          "sector": "KRX",
          "avgReturn": 3.48,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "이크레더블",
          "ticker": "092130",
          "sector": "KRX",
          "avgReturn": 2.0,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "정상제이엘에스",
          "ticker": "040420",
          "sector": "KRX",
          "avgReturn": 1.12,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "비나텍",
          "ticker": "126340",
          "sector": "KRX",
          "avgReturn": 18.78,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        }
      ],
      "bottom10": [
        {
          "name": "디와이디",
          "ticker": "219550",
          "sector": "KRX",
          "avgReturn": -17.14,
          "upYears": 0,
          "totalYears": 10,
          "prob": 0
        },
        {
          "name": "파세코",
          "ticker": "037070",
          "sector": "KRX",
          "avgReturn": -14.97,
          "upYears": 0,
          "totalYears": 10,
          "prob": 0
        },
        {
          "name": "신일전자",
          "ticker": "002700",
          "sector": "KRX",
          "avgReturn": -11.57,
          "upYears": 0,
          "totalYears": 10,
          "prob": 0
        },
        {
          "name": "파이온엑스",
          "ticker": "900100",
          "sector": "KRX",
          "avgReturn": -5.11,
          "upYears": 0,
          "totalYears": 10,
          "prob": 0
        },
        {
          "name": "옴니시스템",
          "ticker": "057540",
          "sector": "KRX",
          "avgReturn": -11.35,
          "upYears": 1,
          "totalYears": 10,
          "prob": 10
        },
        {
          "name": "디에이치엑스컴퍼니",
          "ticker": "031860",
          "sector": "KRX",
          "avgReturn": -9.79,
          "upYears": 1,
          "totalYears": 10,
          "prob": 10
        },
        {
          "name": "에넥스",
          "ticker": "011090",
          "sector": "KRX",
          "avgReturn": -8.75,
          "upYears": 1,
          "totalYears": 10,
          "prob": 10
        },
        {
          "name": "태경케미컬",
          "ticker": "006890",
          "sector": "KRX",
          "avgReturn": -8.39,
          "upYears": 1,
          "totalYears": 10,
          "prob": 10
        },
        {
          "name": "삼부토건",
          "ticker": "001470",
          "sector": "KRX",
          "avgReturn": -8.31,
          "upYears": 1,
          "totalYears": 10,
          "prob": 10
        },
        {
          "name": "위닉스",
          "ticker": "044340",
          "sector": "KRX",
          "avgReturn": -8.27,
          "upYears": 1,
          "totalYears": 10,
          "prob": 10
        }
      ],
      "totalYears": 29,
      "qualified70Plus": [
        {
          "name": "포스코퓨처엠",
          "ticker": "003670",
          "sector": "2차전지소재",
          "avgReturn": 16.52,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "삼성SDI",
          "ticker": "006400",
          "sector": "KRX",
          "avgReturn": 10.09,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "파라다이스",
          "ticker": "034230",
          "sector": "KRX",
          "avgReturn": 7.82,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "상아프론테크",
          "ticker": "089980",
          "sector": "KRX",
          "avgReturn": 7.77,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "GRT",
          "ticker": "900290",
          "sector": "KRX",
          "avgReturn": 7.49,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "DXVX",
          "ticker": "180400",
          "sector": "KRX",
          "avgReturn": 5.96,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "맵스리얼티",
          "ticker": "094800",
          "sector": "KRX",
          "avgReturn": 3.48,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "이크레더블",
          "ticker": "092130",
          "sector": "KRX",
          "avgReturn": 2.0,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "정상제이엘에스",
          "ticker": "040420",
          "sector": "KRX",
          "avgReturn": 1.12,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "비나텍",
          "ticker": "126340",
          "sector": "KRX",
          "avgReturn": 18.78,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "우리바이오",
          "ticker": "082850",
          "sector": "KRX",
          "avgReturn": 16.34,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "피엔티",
          "ticker": "137400",
          "sector": "2차전지장비",
          "avgReturn": 13.68,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "파마리서치",
          "ticker": "214450",
          "sector": "바이오",
          "avgReturn": 13.42,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "한올바이오파마",
          "ticker": "009420",
          "sector": "KRX",
          "avgReturn": 12.87,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "퓨쳐켐",
          "ticker": "220100",
          "sector": "KRX",
          "avgReturn": 11.78,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "한미약품",
          "ticker": "128940",
          "sector": "KRX",
          "avgReturn": 11.21,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "펩트론",
          "ticker": "087010",
          "sector": "KRX",
          "avgReturn": 10.37,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "디아이동일",
          "ticker": "001530",
          "sector": "KRX",
          "avgReturn": 10.32,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "유바이오로직스",
          "ticker": "206650",
          "sector": "KRX",
          "avgReturn": 9.45,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "한미사이언스",
          "ticker": "008930",
          "sector": "KRX",
          "avgReturn": 9.41,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "덕산네오룩스",
          "ticker": "213420",
          "sector": "디스플레이소재",
          "avgReturn": 8.72,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "방림",
          "ticker": "003610",
          "sector": "KRX",
          "avgReturn": 8.42,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "에스티팜",
          "ticker": "237690",
          "sector": "제약",
          "avgReturn": 8.24,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "쏠리드",
          "ticker": "050890",
          "sector": "KRX",
          "avgReturn": 8.21,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "일진다이아",
          "ticker": "081000",
          "sector": "KRX",
          "avgReturn": 7.83,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "휴온스글로벌",
          "ticker": "084110",
          "sector": "KRX",
          "avgReturn": 7.51,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "메리츠금융지주",
          "ticker": "138040",
          "sector": "KRX",
          "avgReturn": 7.45,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "알테오젠",
          "ticker": "196170",
          "sector": "KRX",
          "avgReturn": 6.91,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "인포바인",
          "ticker": "115310",
          "sector": "KRX",
          "avgReturn": 6.74,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "에이텍모빌리티",
          "ticker": "224110",
          "sector": "KRX",
          "avgReturn": 6.33,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "나무가",
          "ticker": "190510",
          "sector": "KRX",
          "avgReturn": 6.32,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "인텔리안테크",
          "ticker": "189300",
          "sector": "통신장비",
          "avgReturn": 5.91,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "동아제약",
          "ticker": "000640",
          "sector": "KRX",
          "avgReturn": 5.55,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "알티캐스트",
          "ticker": "085810",
          "sector": "KRX",
          "avgReturn": 5.33,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "이랜시스",
          "ticker": "264850",
          "sector": "KRX",
          "avgReturn": 3.82,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "진양제약",
          "ticker": "007370",
          "sector": "KRX",
          "avgReturn": 3.46,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "SGA솔루션즈",
          "ticker": "184230",
          "sector": "KRX",
          "avgReturn": 3.31,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "아세아",
          "ticker": "002030",
          "sector": "KRX",
          "avgReturn": 3.25,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "헥토이노베이션",
          "ticker": "214180",
          "sector": "KRX",
          "avgReturn": 3.22,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "케이티앤지",
          "ticker": "033780",
          "sector": "KRX",
          "avgReturn": 3.19,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "엘브이엠씨",
          "ticker": "900140",
          "sector": "KRX",
          "avgReturn": 2.94,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "무림SP",
          "ticker": "001810",
          "sector": "KRX",
          "avgReturn": 2.3,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "티플랙스",
          "ticker": "081150",
          "sector": "KRX",
          "avgReturn": 2.17,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "KTcs",
          "ticker": "058850",
          "sector": "KRX",
          "avgReturn": 2.14,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "조광피혁",
          "ticker": "004700",
          "sector": "KRX",
          "avgReturn": 1.99,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "신라젠",
          "ticker": "215600",
          "sector": "KRX",
          "avgReturn": 0.26,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "한국비엔씨",
          "ticker": "256840",
          "sector": "KRX",
          "avgReturn": 21.65,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "블루탑",
          "ticker": "191600",
          "sector": "KRX",
          "avgReturn": 20.68,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "HLB",
          "ticker": "028300",
          "sector": "KRX",
          "avgReturn": 17.68,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한국화장품제조",
          "ticker": "003350",
          "sector": "KRX",
          "avgReturn": 17.38,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "신풍제약",
          "ticker": "019170",
          "sector": "KRX",
          "avgReturn": 17.16,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "HLB제넥스",
          "ticker": "187420",
          "sector": "KRX",
          "avgReturn": 16.82,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "제이에스링크",
          "ticker": "127120",
          "sector": "KRX",
          "avgReturn": 16.26,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "HLB제약",
          "ticker": "047920",
          "sector": "KRX",
          "avgReturn": 15.21,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "HLB펩",
          "ticker": "196300",
          "sector": "KRX",
          "avgReturn": 14.82,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "제닉",
          "ticker": "123330",
          "sector": "KRX",
          "avgReturn": 14.57,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "에코프로",
          "ticker": "086520",
          "sector": "KRX",
          "avgReturn": 13.14,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "HLB생명과학",
          "ticker": "067630",
          "sector": "KRX",
          "avgReturn": 12.07,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "SK오션플랜트",
          "ticker": "100090",
          "sector": "KRX",
          "avgReturn": 11.89,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "에스티큐브",
          "ticker": "052020",
          "sector": "KRX",
          "avgReturn": 11.69,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "디알텍",
          "ticker": "214680",
          "sector": "KRX",
          "avgReturn": 11.43,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "상신이디피",
          "ticker": "091580",
          "sector": "KRX",
          "avgReturn": 10.44,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "메지온",
          "ticker": "140410",
          "sector": "KRX",
          "avgReturn": 10.43,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "아이진",
          "ticker": "185490",
          "sector": "KRX",
          "avgReturn": 10.17,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "에스티오",
          "ticker": "098660",
          "sector": "KRX",
          "avgReturn": 10.13,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "바이넥스",
          "ticker": "053030",
          "sector": "KRX",
          "avgReturn": 10.09,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "큐리언트",
          "ticker": "115180",
          "sector": "KRX",
          "avgReturn": 10.01,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "아이티센피엔에스",
          "ticker": "232830",
          "sector": "KRX",
          "avgReturn": 9.87,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "대웅",
          "ticker": "003090",
          "sector": "KRX",
          "avgReturn": 9.86,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "에이티넘인베스트",
          "ticker": "021080",
          "sector": "KRX",
          "avgReturn": 9.39,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "씨티씨바이오",
          "ticker": "060590",
          "sector": "KRX",
          "avgReturn": 9.34,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "녹십자",
          "ticker": "006280",
          "sector": "KRX",
          "avgReturn": 8.76,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "코스모신소재",
          "ticker": "005070",
          "sector": "KRX",
          "avgReturn": 8.59,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "메가엠디",
          "ticker": "133750",
          "sector": "KRX",
          "avgReturn": 8.26,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "에이텍",
          "ticker": "045660",
          "sector": "KRX",
          "avgReturn": 8.14,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "우리이앤엘하루틴",
          "ticker": "153490",
          "sector": "KRX",
          "avgReturn": 8.11,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "케이알엠",
          "ticker": "093640",
          "sector": "KRX",
          "avgReturn": 7.58,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "이수화학",
          "ticker": "005950",
          "sector": "KRX",
          "avgReturn": 7.58,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "네오위즈",
          "ticker": "095660",
          "sector": "KRX",
          "avgReturn": 7.43,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "대정화금",
          "ticker": "120240",
          "sector": "KRX",
          "avgReturn": 7.41,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "아이컴포넌트",
          "ticker": "059100",
          "sector": "KRX",
          "avgReturn": 7.32,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "리가켐바이오",
          "ticker": "141080",
          "sector": "바이오",
          "avgReturn": 7.3,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한온시스템",
          "ticker": "018880",
          "sector": "KRX",
          "avgReturn": 7.22,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "오스코텍",
          "ticker": "039200",
          "sector": "KRX",
          "avgReturn": 7.16,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "에이비온",
          "ticker": "203400",
          "sector": "KRX",
          "avgReturn": 7.15,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "와이지엔터테인먼트",
          "ticker": "122870",
          "sector": "KRX",
          "avgReturn": 7.15,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "미래에셋생명",
          "ticker": "085620",
          "sector": "KRX",
          "avgReturn": 7.01,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "후성",
          "ticker": "093370",
          "sector": "KRX",
          "avgReturn": 6.89,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "에이프로젠",
          "ticker": "007460",
          "sector": "KRX",
          "avgReturn": 6.86,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "HLB테라퓨틱스",
          "ticker": "115450",
          "sector": "KRX",
          "avgReturn": 6.64,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "이원컴포텍",
          "ticker": "088290",
          "sector": "KRX",
          "avgReturn": 6.61,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "쿠쿠홀딩스",
          "ticker": "192400",
          "sector": "KRX",
          "avgReturn": 6.54,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한국선재",
          "ticker": "025550",
          "sector": "KRX",
          "avgReturn": 6.54,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "삼영",
          "ticker": "003720",
          "sector": "KRX",
          "avgReturn": 6.1,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "티비에이치글로벌",
          "ticker": "084870",
          "sector": "KRX",
          "avgReturn": 6.08,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "엑사이엔씨",
          "ticker": "054940",
          "sector": "KRX",
          "avgReturn": 6.06,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "포톤",
          "ticker": "208710",
          "sector": "KRX",
          "avgReturn": 6.04,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "TP",
          "ticker": "007980",
          "sector": "KRX",
          "avgReturn": 5.95,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "에치에프알",
          "ticker": "230240",
          "sector": "KRX",
          "avgReturn": 5.84,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "국일신동",
          "ticker": "060480",
          "sector": "KRX",
          "avgReturn": 5.72,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "디케이락",
          "ticker": "105740",
          "sector": "KRX",
          "avgReturn": 5.7,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "YG PLUS",
          "ticker": "037270",
          "sector": "KRX",
          "avgReturn": 5.63,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "성창오토텍",
          "ticker": "080470",
          "sector": "KRX",
          "avgReturn": 5.18,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "와이엠티",
          "ticker": "251370",
          "sector": "KRX",
          "avgReturn": 5.16,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "모다이노칩",
          "ticker": "080420",
          "sector": "KRX",
          "avgReturn": 5.13,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "비에이치",
          "ticker": "090460",
          "sector": "KRX",
          "avgReturn": 5.07,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "롯데에너지머티리얼즈",
          "ticker": "020150",
          "sector": "KRX",
          "avgReturn": 4.97,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "정원엔시스",
          "ticker": "045510",
          "sector": "KRX",
          "avgReturn": 4.95,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "오르비텍",
          "ticker": "046120",
          "sector": "KRX",
          "avgReturn": 4.93,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "대웅제약",
          "ticker": "069620",
          "sector": "KRX",
          "avgReturn": 4.92,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "제이에스코퍼레이션",
          "ticker": "194370",
          "sector": "KRX",
          "avgReturn": 4.81,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "프리티",
          "ticker": "006490",
          "sector": "KRX",
          "avgReturn": 4.72,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "모나리자",
          "ticker": "012690",
          "sector": "KRX",
          "avgReturn": 4.67,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "티엔엔터테인먼트",
          "ticker": "131100",
          "sector": "KRX",
          "avgReturn": 4.64,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "쎄트렉아이",
          "ticker": "099320",
          "sector": "KRX",
          "avgReturn": 4.5,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "신영증권",
          "ticker": "001720",
          "sector": "KRX",
          "avgReturn": 4.24,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "바이오톡스텍",
          "ticker": "086040",
          "sector": "KRX",
          "avgReturn": 4.13,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "우리손에프앤지",
          "ticker": "073560",
          "sector": "KRX",
          "avgReturn": 4.09,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한국카본",
          "ticker": "017960",
          "sector": "KRX",
          "avgReturn": 3.56,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "현대바이오",
          "ticker": "048410",
          "sector": "KRX",
          "avgReturn": 3.5,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "BYC",
          "ticker": "001460",
          "sector": "KRX",
          "avgReturn": 3.5,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한솔아이원스",
          "ticker": "114810",
          "sector": "KRX",
          "avgReturn": 3.43,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "스틱인베스트먼트",
          "ticker": "026890",
          "sector": "KRX",
          "avgReturn": 3.34,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "신성이엔지",
          "ticker": "011930",
          "sector": "KRX",
          "avgReturn": 3.26,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "삼보모터스",
          "ticker": "053700",
          "sector": "KRX",
          "avgReturn": 3.14,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한라IMS",
          "ticker": "092460",
          "sector": "KRX",
          "avgReturn": 3.13,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "엔케이",
          "ticker": "085310",
          "sector": "KRX",
          "avgReturn": 3.06,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "서울도시가스",
          "ticker": "017390",
          "sector": "KRX",
          "avgReturn": 3.04,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "아바코",
          "ticker": "083930",
          "sector": "KRX",
          "avgReturn": 2.99,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "케이엔더블유",
          "ticker": "105330",
          "sector": "KRX",
          "avgReturn": 2.98,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "빅텍",
          "ticker": "065450",
          "sector": "KRX",
          "avgReturn": 2.71,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한양증권",
          "ticker": "001750",
          "sector": "KRX",
          "avgReturn": 2.71,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "노루페인트",
          "ticker": "090350",
          "sector": "KRX",
          "avgReturn": 2.62,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "이글벳",
          "ticker": "044960",
          "sector": "KRX",
          "avgReturn": 2.54,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "웰크론한텍",
          "ticker": "076080",
          "sector": "KRX",
          "avgReturn": 2.53,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "HC보광산업",
          "ticker": "225530",
          "sector": "KRX",
          "avgReturn": 2.48,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "사조대림",
          "ticker": "003960",
          "sector": "KRX",
          "avgReturn": 2.44,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "참좋은여행",
          "ticker": "094850",
          "sector": "KRX",
          "avgReturn": 2.38,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "파라텍",
          "ticker": "033540",
          "sector": "KRX",
          "avgReturn": 2.16,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "로보로보",
          "ticker": "215100",
          "sector": "KRX",
          "avgReturn": 2.08,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한국항공우주",
          "ticker": "047810",
          "sector": "KRX",
          "avgReturn": 1.88,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "GS리테일",
          "ticker": "007070",
          "sector": "KRX",
          "avgReturn": 1.82,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "녹십자홀딩스",
          "ticker": "005250",
          "sector": "KRX",
          "avgReturn": 1.76,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "KISCO홀딩스",
          "ticker": "001940",
          "sector": "KRX",
          "avgReturn": 1.67,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "호텔신라",
          "ticker": "008770",
          "sector": "KRX",
          "avgReturn": 1.66,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "에이치케이",
          "ticker": "044780",
          "sector": "KRX",
          "avgReturn": 1.57,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "동일제강",
          "ticker": "002690",
          "sector": "KRX",
          "avgReturn": 1.27,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "SK가스",
          "ticker": "018670",
          "sector": "KRX",
          "avgReturn": 1.13,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "아진전자부품",
          "ticker": "009320",
          "sector": "KRX",
          "avgReturn": 1.1,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "삼성공조",
          "ticker": "006660",
          "sector": "KRX",
          "avgReturn": 1.0,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "코오롱생명과학",
          "ticker": "102940",
          "sector": "KRX",
          "avgReturn": 0.8,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "DSR제강",
          "ticker": "069730",
          "sector": "KRX",
          "avgReturn": 0.51,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "아이디스홀딩스",
          "ticker": "054800",
          "sector": "KRX",
          "avgReturn": 0.31,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "INVENI",
          "ticker": "015360",
          "sector": "KRX",
          "avgReturn": -0.09,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "레드캡투어",
          "ticker": "038390",
          "sector": "KRX",
          "avgReturn": -0.34,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "디모아",
          "ticker": "016670",
          "sector": "KRX",
          "avgReturn": -0.75,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "우진플라임",
          "ticker": "049800",
          "sector": "KRX",
          "avgReturn": -1.63,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        }
      ]
    },
    "9": {
      "rank": 12,
      "avgReturn": -0.96,
      "upCount": 16,
      "oddAvg": -0.39,
      "evenAvg": -1.5,
      "title": "과거 성적은 12위, 그러나 상승 횟수는 절반 이상",
      "summary": "28년 평균 수익률은 -1.0%로 최하위지만 상승 횟수(16회)는 절반 이상이며, 통신·지주·가치주가 높은 방어력을 보임.",
      "top10": [
        {
          "name": "진양폴리우레탄",
          "ticker": "010640",
          "sector": "KRX",
          "avgReturn": 4.65,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "HLB",
          "ticker": "028300",
          "sector": "KRX",
          "avgReturn": 11.63,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "흥구석유",
          "ticker": "024060",
          "sector": "KRX",
          "avgReturn": 10.31,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "중앙에너비스",
          "ticker": "000440",
          "sector": "KRX",
          "avgReturn": 8.26,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "나이벡",
          "ticker": "138610",
          "sector": "KRX",
          "avgReturn": 4.35,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "안지오랩",
          "ticker": "251280",
          "sector": "KRX",
          "avgReturn": 4.28,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "에스원",
          "ticker": "012750",
          "sector": "KRX",
          "avgReturn": 1.85,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "SK",
          "ticker": "034730",
          "sector": "지주사",
          "avgReturn": 1.71,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "KB금융",
          "ticker": "105560",
          "sector": "KRX",
          "avgReturn": 1.07,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "아이티센코어",
          "ticker": "243870",
          "sector": "KRX",
          "avgReturn": 19.1,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        }
      ],
      "bottom10": [
        {
          "name": "에이프로젠",
          "ticker": "007460",
          "sector": "KRX",
          "avgReturn": -19.79,
          "upYears": 0,
          "totalYears": 10,
          "prob": 0
        },
        {
          "name": "딥커머스",
          "ticker": "900110",
          "sector": "KRX",
          "avgReturn": -16.12,
          "upYears": 0,
          "totalYears": 10,
          "prob": 0
        },
        {
          "name": "키네마스터",
          "ticker": "139670",
          "sector": "KRX",
          "avgReturn": -13.26,
          "upYears": 0,
          "totalYears": 10,
          "prob": 0
        },
        {
          "name": "보라티알",
          "ticker": "250000",
          "sector": "KRX",
          "avgReturn": -12.28,
          "upYears": 0,
          "totalYears": 10,
          "prob": 0
        },
        {
          "name": "유니온머티리얼",
          "ticker": "047400",
          "sector": "KRX",
          "avgReturn": -10.21,
          "upYears": 0,
          "totalYears": 10,
          "prob": 0
        },
        {
          "name": "신진에스엠",
          "ticker": "138070",
          "sector": "KRX",
          "avgReturn": -10.15,
          "upYears": 0,
          "totalYears": 10,
          "prob": 0
        },
        {
          "name": "인산가",
          "ticker": "277410",
          "sector": "KRX",
          "avgReturn": -9.45,
          "upYears": 0,
          "totalYears": 10,
          "prob": 0
        },
        {
          "name": "포니링크",
          "ticker": "064800",
          "sector": "KRX",
          "avgReturn": -9.12,
          "upYears": 0,
          "totalYears": 10,
          "prob": 0
        },
        {
          "name": "안트로젠",
          "ticker": "065660",
          "sector": "KRX",
          "avgReturn": -8.99,
          "upYears": 0,
          "totalYears": 10,
          "prob": 0
        },
        {
          "name": "NHN벅스",
          "ticker": "104200",
          "sector": "KRX",
          "avgReturn": -8.47,
          "upYears": 0,
          "totalYears": 10,
          "prob": 0
        }
      ],
      "totalYears": 29,
      "qualified70Plus": [
        {
          "name": "진양폴리우레탄",
          "ticker": "010640",
          "sector": "KRX",
          "avgReturn": 4.65,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "HLB",
          "ticker": "028300",
          "sector": "KRX",
          "avgReturn": 11.63,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "흥구석유",
          "ticker": "024060",
          "sector": "KRX",
          "avgReturn": 10.31,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "중앙에너비스",
          "ticker": "000440",
          "sector": "KRX",
          "avgReturn": 8.26,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "나이벡",
          "ticker": "138610",
          "sector": "KRX",
          "avgReturn": 4.35,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "안지오랩",
          "ticker": "251280",
          "sector": "KRX",
          "avgReturn": 4.28,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "에스원",
          "ticker": "012750",
          "sector": "KRX",
          "avgReturn": 1.85,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "SK",
          "ticker": "034730",
          "sector": "지주사",
          "avgReturn": 1.71,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "KB금융",
          "ticker": "105560",
          "sector": "KRX",
          "avgReturn": 1.07,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "아이티센코어",
          "ticker": "243870",
          "sector": "KRX",
          "avgReturn": 19.1,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한양디지텍",
          "ticker": "078350",
          "sector": "KRX",
          "avgReturn": 15.28,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "HLB생명과학",
          "ticker": "067630",
          "sector": "KRX",
          "avgReturn": 13.88,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "씨앤에스링크",
          "ticker": "245450",
          "sector": "KRX",
          "avgReturn": 11.96,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "화천기계",
          "ticker": "010660",
          "sector": "KRX",
          "avgReturn": 11.56,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "삼일제약",
          "ticker": "000520",
          "sector": "KRX",
          "avgReturn": 11.0,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "진양화학",
          "ticker": "051630",
          "sector": "KRX",
          "avgReturn": 8.9,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "대성에너지",
          "ticker": "117580",
          "sector": "KRX",
          "avgReturn": 8.25,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "동일스틸럭스",
          "ticker": "023790",
          "sector": "KRX",
          "avgReturn": 8.12,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "아바텍",
          "ticker": "149950",
          "sector": "KRX",
          "avgReturn": 6.64,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "두산",
          "ticker": "000150",
          "sector": "지주사",
          "avgReturn": 6.36,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "HLB테라퓨틱스",
          "ticker": "115450",
          "sector": "KRX",
          "avgReturn": 6.34,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "디에스케이",
          "ticker": "109740",
          "sector": "KRX",
          "avgReturn": 5.19,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "진양산업",
          "ticker": "003780",
          "sector": "KRX",
          "avgReturn": 5.12,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "오스코텍",
          "ticker": "039200",
          "sector": "KRX",
          "avgReturn": 5.07,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "제룡전기",
          "ticker": "033100",
          "sector": "KRX",
          "avgReturn": 5.06,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "티피씨글로벌",
          "ticker": "130740",
          "sector": "KRX",
          "avgReturn": 4.63,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "DB손해보험",
          "ticker": "005830",
          "sector": "KRX",
          "avgReturn": 4.07,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "경남스틸",
          "ticker": "039240",
          "sector": "KRX",
          "avgReturn": 3.96,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "CJ",
          "ticker": "001040",
          "sector": "KRX",
          "avgReturn": 3.86,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "보성파워텍",
          "ticker": "006910",
          "sector": "KRX",
          "avgReturn": 3.78,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "원풍",
          "ticker": "008370",
          "sector": "KRX",
          "avgReturn": 3.28,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "HLB제넥스",
          "ticker": "187420",
          "sector": "KRX",
          "avgReturn": 3.1,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "신세계",
          "ticker": "004170",
          "sector": "KRX",
          "avgReturn": 2.9,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "비츠로테크",
          "ticker": "042370",
          "sector": "KRX",
          "avgReturn": 2.83,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "맵스리얼티",
          "ticker": "094800",
          "sector": "KRX",
          "avgReturn": 2.75,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "S-Oil",
          "ticker": "010950",
          "sector": "정유",
          "avgReturn": 2.53,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "인디에프",
          "ticker": "014990",
          "sector": "KRX",
          "avgReturn": 2.4,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "에스엠",
          "ticker": "041510",
          "sector": "KRX",
          "avgReturn": 2.35,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "파라다이스",
          "ticker": "034230",
          "sector": "KRX",
          "avgReturn": 2.2,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "유니트론텍",
          "ticker": "142210",
          "sector": "KRX",
          "avgReturn": 2.2,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "경동도시가스",
          "ticker": "267290",
          "sector": "KRX",
          "avgReturn": 1.82,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "파크시스템스",
          "ticker": "140860",
          "sector": "KRX",
          "avgReturn": 1.78,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한국주강",
          "ticker": "025890",
          "sector": "KRX",
          "avgReturn": 1.7,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "BNK금융지주",
          "ticker": "138930",
          "sector": "KRX",
          "avgReturn": 1.32,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "GKL",
          "ticker": "114090",
          "sector": "KRX",
          "avgReturn": 1.24,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "INVENI",
          "ticker": "015360",
          "sector": "KRX",
          "avgReturn": 1.03,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "인천도시가스",
          "ticker": "034590",
          "sector": "KRX",
          "avgReturn": 1.01,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "LIG디펜스앤에어로스페이스",
          "ticker": "079550",
          "sector": "KRX",
          "avgReturn": 0.82,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "SK이노베이션",
          "ticker": "096770",
          "sector": "KRX",
          "avgReturn": 0.32,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "누리플랜",
          "ticker": "069140",
          "sector": "KRX",
          "avgReturn": -0.52,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한국가구",
          "ticker": "004590",
          "sector": "KRX",
          "avgReturn": -1.05,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "아세아",
          "ticker": "002030",
          "sector": "KRX",
          "avgReturn": -2.11,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        }
      ]
    },
    "10": {
      "rank": 10,
      "avgReturn": 0.06,
      "upCount": 13,
      "oddAvg": 3.44,
      "evenAvg": -3.09,
      "title": "시장을 떠난 투자자들이 돌아오는 핼러윈 전략",
      "summary": "10월 말 저점 매수 후 이듬해 5월 매도하는 '핼러윈 전략'의 매수 시점이자 3분기 실적 발표가 본격화되는 달.",
      "top10": [
        {
          "name": "에프엔씨엔터",
          "ticker": "173940",
          "sector": "KRX",
          "avgReturn": 6.64,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "한중엔시에스",
          "ticker": "107640",
          "sector": "KRX",
          "avgReturn": 20.54,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "진양폴리우레탄",
          "ticker": "010640",
          "sector": "KRX",
          "avgReturn": 5.93,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "삼성SDI",
          "ticker": "006400",
          "sector": "KRX",
          "avgReturn": 7.18,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "진양산업",
          "ticker": "003780",
          "sector": "KRX",
          "avgReturn": 6.62,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "상신전자",
          "ticker": "263810",
          "sector": "KRX",
          "avgReturn": 5.8,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "삼성바이오로직스",
          "ticker": "207940",
          "sector": "KRX",
          "avgReturn": 5.39,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "메가스터디교육",
          "ticker": "215200",
          "sector": "교육",
          "avgReturn": 3.97,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한미반도체",
          "ticker": "042700",
          "sector": "KRX",
          "avgReturn": 2.57,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "파세코",
          "ticker": "037070",
          "sector": "KRX",
          "avgReturn": 2.45,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        }
      ],
      "bottom10": [
        {
          "name": "썬테크",
          "ticker": "217320",
          "sector": "KRX",
          "avgReturn": -14.52,
          "upYears": 0,
          "totalYears": 10,
          "prob": 0
        },
        {
          "name": "시지메드텍",
          "ticker": "056090",
          "sector": "KRX",
          "avgReturn": -10.83,
          "upYears": 0,
          "totalYears": 10,
          "prob": 0
        },
        {
          "name": "엠엑스로보틱스",
          "ticker": "007820",
          "sector": "KRX",
          "avgReturn": -10.51,
          "upYears": 0,
          "totalYears": 10,
          "prob": 0
        },
        {
          "name": "화성밸브",
          "ticker": "039610",
          "sector": "KRX",
          "avgReturn": -9.87,
          "upYears": 0,
          "totalYears": 10,
          "prob": 0
        },
        {
          "name": "일월지엠엘",
          "ticker": "178780",
          "sector": "KRX",
          "avgReturn": -8.87,
          "upYears": 0,
          "totalYears": 10,
          "prob": 0
        },
        {
          "name": "SK시그넷",
          "ticker": "260870",
          "sector": "KRX",
          "avgReturn": -8.73,
          "upYears": 0,
          "totalYears": 10,
          "prob": 0
        },
        {
          "name": "비츠로시스",
          "ticker": "054220",
          "sector": "KRX",
          "avgReturn": -7.97,
          "upYears": 0,
          "totalYears": 10,
          "prob": 0
        },
        {
          "name": "깨끗한나라",
          "ticker": "004540",
          "sector": "KRX",
          "avgReturn": -7.97,
          "upYears": 0,
          "totalYears": 10,
          "prob": 0
        },
        {
          "name": "누리플랜",
          "ticker": "069140",
          "sector": "KRX",
          "avgReturn": -7.95,
          "upYears": 0,
          "totalYears": 10,
          "prob": 0
        },
        {
          "name": "황금에스티",
          "ticker": "032560",
          "sector": "KRX",
          "avgReturn": -7.72,
          "upYears": 0,
          "totalYears": 10,
          "prob": 0
        }
      ],
      "totalYears": 29,
      "qualified70Plus": [
        {
          "name": "에프엔씨엔터",
          "ticker": "173940",
          "sector": "KRX",
          "avgReturn": 6.64,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "한중엔시에스",
          "ticker": "107640",
          "sector": "KRX",
          "avgReturn": 20.54,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "진양폴리우레탄",
          "ticker": "010640",
          "sector": "KRX",
          "avgReturn": 5.93,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "삼성SDI",
          "ticker": "006400",
          "sector": "KRX",
          "avgReturn": 7.18,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "진양산업",
          "ticker": "003780",
          "sector": "KRX",
          "avgReturn": 6.62,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "상신전자",
          "ticker": "263810",
          "sector": "KRX",
          "avgReturn": 5.8,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "삼성바이오로직스",
          "ticker": "207940",
          "sector": "KRX",
          "avgReturn": 5.39,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "메가스터디교육",
          "ticker": "215200",
          "sector": "교육",
          "avgReturn": 3.97,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한미반도체",
          "ticker": "042700",
          "sector": "KRX",
          "avgReturn": 2.57,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "파세코",
          "ticker": "037070",
          "sector": "KRX",
          "avgReturn": 2.45,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "위닉스",
          "ticker": "044340",
          "sector": "KRX",
          "avgReturn": 2.36,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "HLB테라퓨틱스",
          "ticker": "115450",
          "sector": "KRX",
          "avgReturn": 2.25,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "유니온머티리얼",
          "ticker": "047400",
          "sector": "KRX",
          "avgReturn": 1.88,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "미원상사",
          "ticker": "002840",
          "sector": "KRX",
          "avgReturn": 1.29,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "유진테크",
          "ticker": "084370",
          "sector": "반도체장비",
          "avgReturn": 1.16,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "신일전자",
          "ticker": "002700",
          "sector": "KRX",
          "avgReturn": 0.95,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "녹십자",
          "ticker": "006280",
          "sector": "KRX",
          "avgReturn": 0.87,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "미창석유공업",
          "ticker": "003650",
          "sector": "KRX",
          "avgReturn": 0.52,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "이오테크닉스",
          "ticker": "039030",
          "sector": "KRX",
          "avgReturn": 0.46,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한진칼",
          "ticker": "180640",
          "sector": "항공지주",
          "avgReturn": 0.25,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "네오티스",
          "ticker": "085910",
          "sector": "KRX",
          "avgReturn": -0.05,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "아이크래프트",
          "ticker": "052460",
          "sector": "KRX",
          "avgReturn": -0.18,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "크레버스",
          "ticker": "096240",
          "sector": "KRX",
          "avgReturn": -0.23,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "메가스터디",
          "ticker": "072870",
          "sector": "KRX",
          "avgReturn": -0.42,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "신풍",
          "ticker": "002870",
          "sector": "KRX",
          "avgReturn": -1.15,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        }
      ]
    },
    "11": {
      "rank": 3,
      "avgReturn": 2.61,
      "upCount": 18,
      "oddAvg": 2.46,
      "evenAvg": 2.75,
      "title": "일년 중 수익률 1위! 연말 소비 시즌",
      "summary": "12개월 중 압도적 1위 수익률(+3.3%)을 기록하며 홀수·짝수해 모두 강세. 미 블랙프라이데이 및 바이오·디스플레이 강세.",
      "top10": [
        {
          "name": "HS애드",
          "ticker": "035000",
          "sector": "KRX",
          "avgReturn": 3.89,
          "upYears": 10,
          "totalYears": 10,
          "prob": 100
        },
        {
          "name": "동운아나텍",
          "ticker": "094170",
          "sector": "KRX",
          "avgReturn": 21.43,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "NHN",
          "ticker": "181710",
          "sector": "KRX",
          "avgReturn": 12.68,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "인카금융서비스",
          "ticker": "211050",
          "sector": "금융",
          "avgReturn": 10.67,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "엠게임",
          "ticker": "058630",
          "sector": "KRX",
          "avgReturn": 10.51,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "리가켐바이오",
          "ticker": "141080",
          "sector": "바이오",
          "avgReturn": 10.44,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "셀바스헬스케어",
          "ticker": "208370",
          "sector": "KRX",
          "avgReturn": 10.12,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "GST",
          "ticker": "083450",
          "sector": "KRX",
          "avgReturn": 9.12,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "보령",
          "ticker": "003850",
          "sector": "KRX",
          "avgReturn": 9.12,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "SK디스커버리",
          "ticker": "006120",
          "sector": "KRX",
          "avgReturn": 8.22,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        }
      ],
      "bottom10": [
        {
          "name": "이렘",
          "ticker": "009730",
          "sector": "KRX",
          "avgReturn": -16.0,
          "upYears": 1,
          "totalYears": 10,
          "prob": 10
        },
        {
          "name": "테크엘",
          "ticker": "064520",
          "sector": "KRX",
          "avgReturn": -9.65,
          "upYears": 1,
          "totalYears": 10,
          "prob": 10
        },
        {
          "name": "오가닉티코스메틱",
          "ticker": "900300",
          "sector": "KRX",
          "avgReturn": -9.62,
          "upYears": 1,
          "totalYears": 10,
          "prob": 10
        },
        {
          "name": "한창산업",
          "ticker": "079170",
          "sector": "KRX",
          "avgReturn": -9.04,
          "upYears": 1,
          "totalYears": 10,
          "prob": 10
        },
        {
          "name": "이엠앤아이",
          "ticker": "083470",
          "sector": "KRX",
          "avgReturn": -8.05,
          "upYears": 1,
          "totalYears": 10,
          "prob": 10
        },
        {
          "name": "지에스이",
          "ticker": "053050",
          "sector": "KRX",
          "avgReturn": -7.67,
          "upYears": 1,
          "totalYears": 10,
          "prob": 10
        },
        {
          "name": "서흥",
          "ticker": "008490",
          "sector": "KRX",
          "avgReturn": -7.45,
          "upYears": 1,
          "totalYears": 10,
          "prob": 10
        },
        {
          "name": "CSA 코스믹",
          "ticker": "083660",
          "sector": "KRX",
          "avgReturn": -6.85,
          "upYears": 1,
          "totalYears": 10,
          "prob": 10
        },
        {
          "name": "KC산업",
          "ticker": "112190",
          "sector": "KRX",
          "avgReturn": -6.24,
          "upYears": 1,
          "totalYears": 10,
          "prob": 10
        },
        {
          "name": "메디쎄이",
          "ticker": "200580",
          "sector": "KRX",
          "avgReturn": -5.79,
          "upYears": 1,
          "totalYears": 10,
          "prob": 10
        }
      ],
      "totalYears": 29,
      "qualified70Plus": [
        {
          "name": "HS애드",
          "ticker": "035000",
          "sector": "KRX",
          "avgReturn": 3.89,
          "upYears": 10,
          "totalYears": 10,
          "prob": 100
        },
        {
          "name": "동운아나텍",
          "ticker": "094170",
          "sector": "KRX",
          "avgReturn": 21.43,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "NHN",
          "ticker": "181710",
          "sector": "KRX",
          "avgReturn": 12.68,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "인카금융서비스",
          "ticker": "211050",
          "sector": "금융",
          "avgReturn": 10.67,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "엠게임",
          "ticker": "058630",
          "sector": "KRX",
          "avgReturn": 10.51,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "리가켐바이오",
          "ticker": "141080",
          "sector": "바이오",
          "avgReturn": 10.44,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "셀바스헬스케어",
          "ticker": "208370",
          "sector": "KRX",
          "avgReturn": 10.12,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "GST",
          "ticker": "083450",
          "sector": "KRX",
          "avgReturn": 9.12,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "보령",
          "ticker": "003850",
          "sector": "KRX",
          "avgReturn": 9.12,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "SK디스커버리",
          "ticker": "006120",
          "sector": "KRX",
          "avgReturn": 8.22,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "삼표시멘트",
          "ticker": "038500",
          "sector": "KRX",
          "avgReturn": 7.74,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "삼성증권",
          "ticker": "016360",
          "sector": "KRX",
          "avgReturn": 7.38,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "비트컴퓨터",
          "ticker": "032850",
          "sector": "KRX",
          "avgReturn": 7.17,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "삼익악기",
          "ticker": "002450",
          "sector": "KRX",
          "avgReturn": 5.71,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "삼일기업공사",
          "ticker": "002290",
          "sector": "KRX",
          "avgReturn": 5.64,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "CJ CGV",
          "ticker": "079160",
          "sector": "KRX",
          "avgReturn": 5.54,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "영보화학",
          "ticker": "014440",
          "sector": "KRX",
          "avgReturn": 5.15,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "태경산업",
          "ticker": "015890",
          "sector": "KRX",
          "avgReturn": 4.7,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "HDC랩스",
          "ticker": "039570",
          "sector": "KRX",
          "avgReturn": 3.84,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "KTis",
          "ticker": "058860",
          "sector": "KRX",
          "avgReturn": 3.05,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "정상제이엘에스",
          "ticker": "040420",
          "sector": "KRX",
          "avgReturn": 2.2,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "큐브엔터",
          "ticker": "182360",
          "sector": "KRX",
          "avgReturn": 21.99,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "에스알바이오텍",
          "ticker": "270210",
          "sector": "KRX",
          "avgReturn": 19.36,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "LIG아큐버",
          "ticker": "073490",
          "sector": "KRX",
          "avgReturn": 18.46,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "셀바스AI",
          "ticker": "108860",
          "sector": "KRX",
          "avgReturn": 17.99,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "갤럭시아머니트리",
          "ticker": "094480",
          "sector": "KRX",
          "avgReturn": 17.48,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "한올바이오파마",
          "ticker": "009420",
          "sector": "KRX",
          "avgReturn": 14.96,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "케어젠",
          "ticker": "214370",
          "sector": "바이오",
          "avgReturn": 14.92,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "나무가",
          "ticker": "190510",
          "sector": "KRX",
          "avgReturn": 13.76,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "코리아써키트",
          "ticker": "007810",
          "sector": "KRX",
          "avgReturn": 13.71,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "신원종합개발",
          "ticker": "017000",
          "sector": "KRX",
          "avgReturn": 13.61,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "일동제약",
          "ticker": "249420",
          "sector": "KRX",
          "avgReturn": 12.94,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "엠로",
          "ticker": "058970",
          "sector": "KRX",
          "avgReturn": 12.92,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "콜마바이오텍",
          "ticker": "215380",
          "sector": "KRX",
          "avgReturn": 12.86,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "에치에프알",
          "ticker": "230240",
          "sector": "KRX",
          "avgReturn": 12.72,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "깨끗한나라",
          "ticker": "004540",
          "sector": "KRX",
          "avgReturn": 12.49,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "넵튠",
          "ticker": "217270",
          "sector": "KRX",
          "avgReturn": 12.36,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "신성델타테크",
          "ticker": "065350",
          "sector": "KRX",
          "avgReturn": 12.22,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "금호건설",
          "ticker": "002990",
          "sector": "KRX",
          "avgReturn": 11.85,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "신라젠",
          "ticker": "215600",
          "sector": "KRX",
          "avgReturn": 11.74,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "큐리언트",
          "ticker": "115180",
          "sector": "KRX",
          "avgReturn": 11.36,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "우원개발",
          "ticker": "046940",
          "sector": "KRX",
          "avgReturn": 11.01,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "TYM",
          "ticker": "002900",
          "sector": "KRX",
          "avgReturn": 10.99,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "하나투어",
          "ticker": "039130",
          "sector": "KRX",
          "avgReturn": 10.37,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "DSC인베스트먼트",
          "ticker": "241520",
          "sector": "KRX",
          "avgReturn": 9.59,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "제일파마홀딩스",
          "ticker": "002620",
          "sector": "KRX",
          "avgReturn": 9.59,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "제주항공",
          "ticker": "089590",
          "sector": "KRX",
          "avgReturn": 9.52,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "메디아나",
          "ticker": "041920",
          "sector": "KRX",
          "avgReturn": 9.07,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "이씨에스",
          "ticker": "067010",
          "sector": "KRX",
          "avgReturn": 9.01,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "대상홀딩스",
          "ticker": "084690",
          "sector": "KRX",
          "avgReturn": 8.8,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "참좋은여행",
          "ticker": "094850",
          "sector": "KRX",
          "avgReturn": 8.5,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "포스코퓨처엠",
          "ticker": "003670",
          "sector": "KRX",
          "avgReturn": 8.44,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "영풍",
          "ticker": "000670",
          "sector": "비철금속",
          "avgReturn": 8.4,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "아진엑스텍",
          "ticker": "059120",
          "sector": "KRX",
          "avgReturn": 8.22,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "펩트론",
          "ticker": "087010",
          "sector": "바이오",
          "avgReturn": 8.18,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "셀트리온",
          "ticker": "068270",
          "sector": "KRX",
          "avgReturn": 8.15,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "조이시티",
          "ticker": "067000",
          "sector": "KRX",
          "avgReturn": 8.11,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "위메이드",
          "ticker": "112040",
          "sector": "KRX",
          "avgReturn": 8.04,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "미래나노텍",
          "ticker": "095500",
          "sector": "KRX",
          "avgReturn": 7.99,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "아이티센엔텍",
          "ticker": "010280",
          "sector": "KRX",
          "avgReturn": 7.92,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "디지털대성",
          "ticker": "068930",
          "sector": "KRX",
          "avgReturn": 7.86,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "삼천리",
          "ticker": "004690",
          "sector": "KRX",
          "avgReturn": 7.84,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "KG파이낸셜",
          "ticker": "046440",
          "sector": "KRX",
          "avgReturn": 7.78,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "희림",
          "ticker": "037440",
          "sector": "KRX",
          "avgReturn": 7.68,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "아이티센씨티에스",
          "ticker": "031820",
          "sector": "KRX",
          "avgReturn": 7.65,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "녹십자홀딩스",
          "ticker": "005250",
          "sector": "KRX",
          "avgReturn": 7.63,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "케이씨에스",
          "ticker": "115500",
          "sector": "KRX",
          "avgReturn": 7.23,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "피엔에이치테크",
          "ticker": "239890",
          "sector": "KRX",
          "avgReturn": 7.18,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "일신바이오",
          "ticker": "068330",
          "sector": "KRX",
          "avgReturn": 7.08,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "GS건설",
          "ticker": "006360",
          "sector": "KRX",
          "avgReturn": 6.99,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "옴니시스템",
          "ticker": "057540",
          "sector": "KRX",
          "avgReturn": 6.75,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "GC메디아이",
          "ticker": "032620",
          "sector": "KRX",
          "avgReturn": 6.46,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "오로라",
          "ticker": "039830",
          "sector": "KRX",
          "avgReturn": 6.36,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "이엘씨",
          "ticker": "041520",
          "sector": "KRX",
          "avgReturn": 6.3,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "엄지하우스",
          "ticker": "224810",
          "sector": "KRX",
          "avgReturn": 6.16,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "얼라인드",
          "ticker": "238120",
          "sector": "KRX",
          "avgReturn": 6.03,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "디아이동일",
          "ticker": "001530",
          "sector": "KRX",
          "avgReturn": 5.79,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "금호타이어",
          "ticker": "073240",
          "sector": "KRX",
          "avgReturn": 5.7,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "CJ",
          "ticker": "001040",
          "sector": "KRX",
          "avgReturn": 5.67,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "NEW",
          "ticker": "160550",
          "sector": "KRX",
          "avgReturn": 5.66,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "NICE평가정보",
          "ticker": "030190",
          "sector": "KRX",
          "avgReturn": 5.59,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "아가방컴퍼니",
          "ticker": "013990",
          "sector": "KRX",
          "avgReturn": 5.53,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "JW중외제약",
          "ticker": "001060",
          "sector": "KRX",
          "avgReturn": 5.5,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "진양제약",
          "ticker": "007370",
          "sector": "KRX",
          "avgReturn": 5.4,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "디모아",
          "ticker": "016670",
          "sector": "KRX",
          "avgReturn": 5.4,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "디알텍",
          "ticker": "214680",
          "sector": "KRX",
          "avgReturn": 5.31,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "SK",
          "ticker": "034730",
          "sector": "KRX",
          "avgReturn": 5.27,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "동성화인텍",
          "ticker": "033500",
          "sector": "KRX",
          "avgReturn": 5.17,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "케이디켐",
          "ticker": "221980",
          "sector": "KRX",
          "avgReturn": 5.1,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "이지홀딩스",
          "ticker": "035810",
          "sector": "KRX",
          "avgReturn": 5.03,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "진양홀딩스",
          "ticker": "100250",
          "sector": "KRX",
          "avgReturn": 4.99,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "케이탑리츠",
          "ticker": "145270",
          "sector": "KRX",
          "avgReturn": 4.95,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "삼성출판사",
          "ticker": "068290",
          "sector": "KRX",
          "avgReturn": 4.9,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "삼성카드",
          "ticker": "029780",
          "sector": "KRX",
          "avgReturn": 4.81,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "삼진제약",
          "ticker": "005500",
          "sector": "KRX",
          "avgReturn": 4.8,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "이엘피",
          "ticker": "063760",
          "sector": "KRX",
          "avgReturn": 4.79,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "한신공영",
          "ticker": "004960",
          "sector": "KRX",
          "avgReturn": 4.66,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "한국경제TV",
          "ticker": "039340",
          "sector": "KRX",
          "avgReturn": 4.49,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "현대지에프홀딩스",
          "ticker": "005440",
          "sector": "KRX",
          "avgReturn": 4.48,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "슈프리마에이치큐",
          "ticker": "094840",
          "sector": "KRX",
          "avgReturn": 4.45,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "이루온",
          "ticker": "065440",
          "sector": "KRX",
          "avgReturn": 4.39,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "하림지주",
          "ticker": "003380",
          "sector": "KRX",
          "avgReturn": 4.33,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "교보증권",
          "ticker": "030610",
          "sector": "KRX",
          "avgReturn": 4.32,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "KG에코솔루션",
          "ticker": "151860",
          "sector": "KRX",
          "avgReturn": 4.3,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "다우기술",
          "ticker": "023590",
          "sector": "KRX",
          "avgReturn": 4.14,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "효성 ITX",
          "ticker": "094280",
          "sector": "KRX",
          "avgReturn": 4.09,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "소프트센",
          "ticker": "032680",
          "sector": "KRX",
          "avgReturn": 3.87,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "서린바이오",
          "ticker": "038070",
          "sector": "KRX",
          "avgReturn": 3.86,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "SKC",
          "ticker": "011790",
          "sector": "KRX",
          "avgReturn": 3.84,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "고려제약",
          "ticker": "014570",
          "sector": "KRX",
          "avgReturn": 3.82,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "휴온스글로벌",
          "ticker": "084110",
          "sector": "KRX",
          "avgReturn": 3.81,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "폴라리스AI",
          "ticker": "039980",
          "sector": "KRX",
          "avgReturn": 3.78,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "인선이엔티",
          "ticker": "060150",
          "sector": "KRX",
          "avgReturn": 3.75,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "한일철강",
          "ticker": "002220",
          "sector": "KRX",
          "avgReturn": 3.7,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "케이티앤지",
          "ticker": "033780",
          "sector": "KRX",
          "avgReturn": 3.65,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "JB금융지주",
          "ticker": "175330",
          "sector": "KRX",
          "avgReturn": 3.58,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "아즈텍WB",
          "ticker": "032080",
          "sector": "KRX",
          "avgReturn": 3.51,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "케이티",
          "ticker": "030200",
          "sector": "KRX",
          "avgReturn": 3.47,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "우리기술",
          "ticker": "032820",
          "sector": "KRX",
          "avgReturn": 3.26,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "미원화학",
          "ticker": "134380",
          "sector": "KRX",
          "avgReturn": 3.24,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "JW생명과학",
          "ticker": "234080",
          "sector": "KRX",
          "avgReturn": 3.23,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "KG케미칼",
          "ticker": "001390",
          "sector": "KRX",
          "avgReturn": 3.23,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "푸른로보틱스",
          "ticker": "094940",
          "sector": "KRX",
          "avgReturn": 3.18,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "SK텔레콤",
          "ticker": "017670",
          "sector": "KRX",
          "avgReturn": 3.12,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "현대코퍼레이션홀딩스",
          "ticker": "227840",
          "sector": "KRX",
          "avgReturn": 2.99,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "신진에스엠",
          "ticker": "138070",
          "sector": "KRX",
          "avgReturn": 2.94,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "한국토지신탁",
          "ticker": "034830",
          "sector": "KRX",
          "avgReturn": 2.82,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "삼성E&A",
          "ticker": "028050",
          "sector": "KRX",
          "avgReturn": 2.63,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "신일전자",
          "ticker": "002700",
          "sector": "KRX",
          "avgReturn": 2.56,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "안트로젠",
          "ticker": "065660",
          "sector": "KRX",
          "avgReturn": 2.53,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "하이퍼코퍼레이션",
          "ticker": "065650",
          "sector": "KRX",
          "avgReturn": 2.49,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "강원랜드",
          "ticker": "035250",
          "sector": "KRX",
          "avgReturn": 2.39,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "레드캡투어",
          "ticker": "038390",
          "sector": "KRX",
          "avgReturn": 2.26,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "삼천리자전거",
          "ticker": "024950",
          "sector": "KRX",
          "avgReturn": 2.17,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "서한",
          "ticker": "011370",
          "sector": "KRX",
          "avgReturn": 1.92,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "DXVX",
          "ticker": "180400",
          "sector": "KRX",
          "avgReturn": 1.9,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "유화증권",
          "ticker": "003460",
          "sector": "KRX",
          "avgReturn": 1.79,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "대현",
          "ticker": "016090",
          "sector": "KRX",
          "avgReturn": 1.69,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "한솔홀딩스",
          "ticker": "004150",
          "sector": "KRX",
          "avgReturn": 1.66,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "에이텍모빌리티",
          "ticker": "224110",
          "sector": "KRX",
          "avgReturn": 1.29,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "모토닉",
          "ticker": "009680",
          "sector": "KRX",
          "avgReturn": 1.02,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "인천도시가스",
          "ticker": "034590",
          "sector": "KRX",
          "avgReturn": 1.01,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "에스에이엠티",
          "ticker": "031330",
          "sector": "KRX",
          "avgReturn": 0.93,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "삼영무역",
          "ticker": "002810",
          "sector": "KRX",
          "avgReturn": 0.8,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "제이에스링크",
          "ticker": "127120",
          "sector": "KRX",
          "avgReturn": 0.19,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "조비",
          "ticker": "001550",
          "sector": "KRX",
          "avgReturn": 0.09,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "루트K",
          "ticker": "195990",
          "sector": "KRX",
          "avgReturn": 29.73,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "컴투스홀딩스",
          "ticker": "063080",
          "sector": "KRX",
          "avgReturn": 23.88,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "엔키AX",
          "ticker": "134580",
          "sector": "KRX",
          "avgReturn": 19.11,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "세종텔레콤",
          "ticker": "036630",
          "sector": "KRX",
          "avgReturn": 18.22,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "폴라리스오피스",
          "ticker": "041020",
          "sector": "KRX",
          "avgReturn": 16.89,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "GH신소재",
          "ticker": "130500",
          "sector": "KRX",
          "avgReturn": 16.75,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "파수AI",
          "ticker": "150900",
          "sector": "KRX",
          "avgReturn": 16.52,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "파인텍",
          "ticker": "131760",
          "sector": "KRX",
          "avgReturn": 14.89,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "휴림로봇",
          "ticker": "090710",
          "sector": "KRX",
          "avgReturn": 14.78,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "네오위즈홀딩스",
          "ticker": "042420",
          "sector": "KRX",
          "avgReturn": 13.72,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "에스피지",
          "ticker": "058610",
          "sector": "KRX",
          "avgReturn": 13.57,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "에스씨디",
          "ticker": "042110",
          "sector": "KRX",
          "avgReturn": 13.31,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "에스티팜",
          "ticker": "237690",
          "sector": "KRX",
          "avgReturn": 13.0,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "라온로보틱스",
          "ticker": "232680",
          "sector": "KRX",
          "avgReturn": 12.96,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "덱스터",
          "ticker": "206560",
          "sector": "KRX",
          "avgReturn": 12.24,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "액토즈소프트",
          "ticker": "052790",
          "sector": "KRX",
          "avgReturn": 12.11,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "케이엠더블유",
          "ticker": "032500",
          "sector": "KRX",
          "avgReturn": 12.08,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "페이퍼코리아",
          "ticker": "001020",
          "sector": "KRX",
          "avgReturn": 11.99,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "오스코텍",
          "ticker": "039200",
          "sector": "KRX",
          "avgReturn": 11.74,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "에스텍",
          "ticker": "069510",
          "sector": "KRX",
          "avgReturn": 11.72,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "그린생명과학",
          "ticker": "114450",
          "sector": "KRX",
          "avgReturn": 11.61,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한컴",
          "ticker": "030520",
          "sector": "KRX",
          "avgReturn": 11.49,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "태경케미컬",
          "ticker": "006890",
          "sector": "KRX",
          "avgReturn": 10.95,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "인트론바이오",
          "ticker": "048530",
          "sector": "KRX",
          "avgReturn": 10.94,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "에스와이",
          "ticker": "109610",
          "sector": "KRX",
          "avgReturn": 10.9,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "제주반도체",
          "ticker": "080220",
          "sector": "KRX",
          "avgReturn": 10.86,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "에브리봇",
          "ticker": "270660",
          "sector": "KRX",
          "avgReturn": 10.22,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "미래컴퍼니",
          "ticker": "049950",
          "sector": "KRX",
          "avgReturn": 10.07,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "스튜디오드래곤",
          "ticker": "253450",
          "sector": "KRX",
          "avgReturn": 9.93,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "태림포장",
          "ticker": "011280",
          "sector": "KRX",
          "avgReturn": 9.88,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "코세스",
          "ticker": "089890",
          "sector": "KRX",
          "avgReturn": 9.65,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "피씨디렉트",
          "ticker": "051380",
          "sector": "KRX",
          "avgReturn": 9.48,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "파이오링크",
          "ticker": "170790",
          "sector": "KRX",
          "avgReturn": 9.42,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "세방전지",
          "ticker": "004490",
          "sector": "KRX",
          "avgReturn": 9.28,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "멕아이씨에스",
          "ticker": "058110",
          "sector": "KRX",
          "avgReturn": 9.25,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한국공항",
          "ticker": "005430",
          "sector": "KRX",
          "avgReturn": 9.19,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "슈프리마",
          "ticker": "236200",
          "sector": "KRX",
          "avgReturn": 9.16,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한국맥널티",
          "ticker": "222980",
          "sector": "KRX",
          "avgReturn": 9.12,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "리노공업",
          "ticker": "058470",
          "sector": "KRX",
          "avgReturn": 8.77,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "디앤씨미디어",
          "ticker": "263720",
          "sector": "KRX",
          "avgReturn": 8.7,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "기산텔레콤",
          "ticker": "035460",
          "sector": "KRX",
          "avgReturn": 8.55,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한화엔진",
          "ticker": "082740",
          "sector": "KRX",
          "avgReturn": 8.52,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "카카오",
          "ticker": "035720",
          "sector": "KRX",
          "avgReturn": 8.48,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "바이오톡스텍",
          "ticker": "086040",
          "sector": "KRX",
          "avgReturn": 8.46,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "키움증권",
          "ticker": "039490",
          "sector": "KRX",
          "avgReturn": 8.4,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "헬릭스미스",
          "ticker": "084990",
          "sector": "KRX",
          "avgReturn": 8.4,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "롯데에너지머티리얼즈",
          "ticker": "020150",
          "sector": "KRX",
          "avgReturn": 8.22,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "강스템바이오텍",
          "ticker": "217730",
          "sector": "KRX",
          "avgReturn": 8.19,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "금강공업",
          "ticker": "014280",
          "sector": "KRX",
          "avgReturn": 8.19,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한컴위드",
          "ticker": "054920",
          "sector": "KRX",
          "avgReturn": 8.11,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "신세계",
          "ticker": "004170",
          "sector": "KRX",
          "avgReturn": 8.04,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한미약품",
          "ticker": "128940",
          "sector": "KRX",
          "avgReturn": 7.99,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "태양기계",
          "ticker": "116100",
          "sector": "KRX",
          "avgReturn": 7.96,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "클래시스",
          "ticker": "214150",
          "sector": "KRX",
          "avgReturn": 7.91,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "NHN KCP",
          "ticker": "060250",
          "sector": "KRX",
          "avgReturn": 7.8,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "대한항공",
          "ticker": "003490",
          "sector": "KRX",
          "avgReturn": 7.79,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "테라젠이텍스",
          "ticker": "066700",
          "sector": "KRX",
          "avgReturn": 7.56,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "쎄트렉아이",
          "ticker": "099320",
          "sector": "KRX",
          "avgReturn": 7.51,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "링네트",
          "ticker": "042500",
          "sector": "KRX",
          "avgReturn": 7.48,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "가온전선",
          "ticker": "000500",
          "sector": "KRX",
          "avgReturn": 7.47,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "태양금속공업",
          "ticker": "004100",
          "sector": "KRX",
          "avgReturn": 7.45,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "프럼파스트",
          "ticker": "035200",
          "sector": "KRX",
          "avgReturn": 7.29,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "모두투어",
          "ticker": "080160",
          "sector": "KRX",
          "avgReturn": 7.26,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "경보제약",
          "ticker": "214390",
          "sector": "KRX",
          "avgReturn": 7.24,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "서진시스템",
          "ticker": "178320",
          "sector": "KRX",
          "avgReturn": 7.14,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "세동",
          "ticker": "053060",
          "sector": "KRX",
          "avgReturn": 7.05,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "위메이드플레이",
          "ticker": "123420",
          "sector": "KRX",
          "avgReturn": 7.02,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "세아베스틸지주",
          "ticker": "001430",
          "sector": "KRX",
          "avgReturn": 7.02,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "와이엠씨",
          "ticker": "155650",
          "sector": "KRX",
          "avgReturn": 7.01,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한창제지",
          "ticker": "009460",
          "sector": "KRX",
          "avgReturn": 6.97,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "콘텐트리중앙",
          "ticker": "036420",
          "sector": "KRX",
          "avgReturn": 6.94,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "에이티넘인베스트",
          "ticker": "021080",
          "sector": "KRX",
          "avgReturn": 6.92,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "SBI인베스트먼트",
          "ticker": "019550",
          "sector": "KRX",
          "avgReturn": 6.9,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한국전력공사",
          "ticker": "015760",
          "sector": "KRX",
          "avgReturn": 6.78,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "DB증권",
          "ticker": "016610",
          "sector": "KRX",
          "avgReturn": 6.71,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "다산네트웍스",
          "ticker": "039560",
          "sector": "KRX",
          "avgReturn": 6.7,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "덕신이피씨",
          "ticker": "090410",
          "sector": "KRX",
          "avgReturn": 6.68,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "스맥",
          "ticker": "099440",
          "sector": "KRX",
          "avgReturn": 6.68,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한국수출포장공업",
          "ticker": "002200",
          "sector": "KRX",
          "avgReturn": 6.64,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한일홀딩스",
          "ticker": "003300",
          "sector": "KRX",
          "avgReturn": 6.63,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "부광약품",
          "ticker": "003000",
          "sector": "KRX",
          "avgReturn": 6.59,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "대원산업",
          "ticker": "005710",
          "sector": "KRX",
          "avgReturn": 6.58,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "백금T&A",
          "ticker": "046310",
          "sector": "KRX",
          "avgReturn": 6.56,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "BGF",
          "ticker": "027410",
          "sector": "KRX",
          "avgReturn": 6.51,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "메디포스트",
          "ticker": "078160",
          "sector": "KRX",
          "avgReturn": 6.51,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "고영",
          "ticker": "098460",
          "sector": "전자·반도체 검사장비",
          "avgReturn": 6.44,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "현대바이오",
          "ticker": "048410",
          "sector": "KRX",
          "avgReturn": 6.43,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "서부T&D",
          "ticker": "006730",
          "sector": "KRX",
          "avgReturn": 6.41,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "아우딘퓨쳐스",
          "ticker": "227610",
          "sector": "KRX",
          "avgReturn": 6.39,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "브리지텍",
          "ticker": "064480",
          "sector": "KRX",
          "avgReturn": 6.39,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "테이팩스",
          "ticker": "055490",
          "sector": "KRX",
          "avgReturn": 6.38,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한국타이어앤테크놀로지",
          "ticker": "161390",
          "sector": "KRX",
          "avgReturn": 6.38,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "쎌바이오텍",
          "ticker": "049960",
          "sector": "KRX",
          "avgReturn": 6.38,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "링크드",
          "ticker": "193250",
          "sector": "KRX",
          "avgReturn": 6.36,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "SBS",
          "ticker": "034120",
          "sector": "KRX",
          "avgReturn": 6.31,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "인포뱅크",
          "ticker": "039290",
          "sector": "KRX",
          "avgReturn": 6.3,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "도화엔지니어링",
          "ticker": "002150",
          "sector": "KRX",
          "avgReturn": 6.25,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "현대백화점",
          "ticker": "069960",
          "sector": "KRX",
          "avgReturn": 6.25,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "파버나인",
          "ticker": "177830",
          "sector": "KRX",
          "avgReturn": 6.18,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "코리아에프티",
          "ticker": "123410",
          "sector": "KRX",
          "avgReturn": 6.13,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "에프엔에스테크",
          "ticker": "083500",
          "sector": "KRX",
          "avgReturn": 6.1,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "NC",
          "ticker": "036570",
          "sector": "게임",
          "avgReturn": 6.07,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "CJ ENM",
          "ticker": "035760",
          "sector": "KRX",
          "avgReturn": 6.06,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "제일테크노스",
          "ticker": "038010",
          "sector": "KRX",
          "avgReturn": 5.9,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "대림바스",
          "ticker": "005750",
          "sector": "KRX",
          "avgReturn": 5.87,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "선바이오",
          "ticker": "067370",
          "sector": "KRX",
          "avgReturn": 5.85,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "원익QnC",
          "ticker": "074600",
          "sector": "KRX",
          "avgReturn": 5.84,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "진양산업",
          "ticker": "003780",
          "sector": "KRX",
          "avgReturn": 5.84,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "신도리코",
          "ticker": "029530",
          "sector": "KRX",
          "avgReturn": 5.73,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "삼양식품",
          "ticker": "003230",
          "sector": "KRX",
          "avgReturn": 5.71,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "BGF에코머티리얼즈",
          "ticker": "126600",
          "sector": "KRX",
          "avgReturn": 5.64,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "AJ네트웍스",
          "ticker": "095570",
          "sector": "KRX",
          "avgReturn": 5.62,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "제일약품",
          "ticker": "271980",
          "sector": "KRX",
          "avgReturn": 5.58,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "씨젠",
          "ticker": "096530",
          "sector": "KRX",
          "avgReturn": 5.58,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "AK홀딩스",
          "ticker": "006840",
          "sector": "KRX",
          "avgReturn": 5.51,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "에스엠",
          "ticker": "041510",
          "sector": "KRX",
          "avgReturn": 5.5,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "헥토이노베이션",
          "ticker": "214180",
          "sector": "KRX",
          "avgReturn": 5.48,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "GS리테일",
          "ticker": "007070",
          "sector": "KRX",
          "avgReturn": 5.43,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "감성코퍼레이션",
          "ticker": "036620",
          "sector": "KRX",
          "avgReturn": 5.42,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "파인테크닉스",
          "ticker": "106240",
          "sector": "KRX",
          "avgReturn": 5.38,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "ES큐브",
          "ticker": "050120",
          "sector": "KRX",
          "avgReturn": 5.38,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "알에스오토메이션",
          "ticker": "140670",
          "sector": "KRX",
          "avgReturn": 5.35,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "디씨엠",
          "ticker": "024090",
          "sector": "KRX",
          "avgReturn": 5.35,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "방림",
          "ticker": "003610",
          "sector": "KRX",
          "avgReturn": 5.32,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "와이엔텍",
          "ticker": "067900",
          "sector": "KRX",
          "avgReturn": 5.29,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "인터지스",
          "ticker": "129260",
          "sector": "KRX",
          "avgReturn": 5.28,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "큐렉소",
          "ticker": "060280",
          "sector": "KRX",
          "avgReturn": 5.26,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "옵트론텍",
          "ticker": "082210",
          "sector": "KRX",
          "avgReturn": 5.25,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "안랩",
          "ticker": "053800",
          "sector": "KRX",
          "avgReturn": 5.22,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "디와이",
          "ticker": "013570",
          "sector": "KRX",
          "avgReturn": 5.19,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "HL D&I",
          "ticker": "014790",
          "sector": "KRX",
          "avgReturn": 5.15,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "차바이오텍",
          "ticker": "085660",
          "sector": "KRX",
          "avgReturn": 5.12,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "이화산업",
          "ticker": "000760",
          "sector": "KRX",
          "avgReturn": 5.11,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "지역난방공사",
          "ticker": "071320",
          "sector": "KRX",
          "avgReturn": 5.03,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "동아제약",
          "ticker": "000640",
          "sector": "KRX",
          "avgReturn": 4.99,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한국앤컴퍼니",
          "ticker": "000240",
          "sector": "KRX",
          "avgReturn": 4.99,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한국금융지주",
          "ticker": "071050",
          "sector": "KRX",
          "avgReturn": 4.95,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "엘디티",
          "ticker": "096870",
          "sector": "KRX",
          "avgReturn": 4.93,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "쇼박스",
          "ticker": "086980",
          "sector": "KRX",
          "avgReturn": 4.93,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "CJ대한통운",
          "ticker": "000120",
          "sector": "KRX",
          "avgReturn": 4.92,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "동아에스티",
          "ticker": "170900",
          "sector": "KRX",
          "avgReturn": 4.9,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "와이지-원",
          "ticker": "019210",
          "sector": "KRX",
          "avgReturn": 4.89,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "다스코",
          "ticker": "058730",
          "sector": "KRX",
          "avgReturn": 4.88,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "선광",
          "ticker": "003100",
          "sector": "KRX",
          "avgReturn": 4.85,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "로보스타",
          "ticker": "090360",
          "sector": "KRX",
          "avgReturn": 4.83,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "웹젠",
          "ticker": "069080",
          "sector": "KRX",
          "avgReturn": 4.74,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "LG유플러스",
          "ticker": "032640",
          "sector": "KRX",
          "avgReturn": 4.72,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "메디앙스",
          "ticker": "014100",
          "sector": "KRX",
          "avgReturn": 4.7,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "코오롱",
          "ticker": "002020",
          "sector": "KRX",
          "avgReturn": 4.68,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "아시아경제",
          "ticker": "127710",
          "sector": "KRX",
          "avgReturn": 4.66,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "비씨월드제약",
          "ticker": "200780",
          "sector": "KRX",
          "avgReturn": 4.66,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "LS마린솔루션",
          "ticker": "060370",
          "sector": "KRX",
          "avgReturn": 4.63,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "HS화성",
          "ticker": "002460",
          "sector": "KRX",
          "avgReturn": 4.6,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한국전자홀딩스",
          "ticker": "006200",
          "sector": "KRX",
          "avgReturn": 4.59,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "에스에이티",
          "ticker": "060540",
          "sector": "KRX",
          "avgReturn": 4.55,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "유안타증권",
          "ticker": "003470",
          "sector": "KRX",
          "avgReturn": 4.51,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "대한화섬",
          "ticker": "003830",
          "sector": "KRX",
          "avgReturn": 4.5,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "KNN",
          "ticker": "058400",
          "sector": "KRX",
          "avgReturn": 4.49,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "케이티알파",
          "ticker": "036030",
          "sector": "KRX",
          "avgReturn": 4.49,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "일성건설",
          "ticker": "013360",
          "sector": "KRX",
          "avgReturn": 4.46,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "디지캡",
          "ticker": "197140",
          "sector": "KRX",
          "avgReturn": 4.44,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "유비쿼스홀딩스",
          "ticker": "078070",
          "sector": "KRX",
          "avgReturn": 4.41,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "메디톡스",
          "ticker": "086900",
          "sector": "KRX",
          "avgReturn": 4.4,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "인텔리안테크",
          "ticker": "189300",
          "sector": "KRX",
          "avgReturn": 4.34,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "인크로스",
          "ticker": "216050",
          "sector": "KRX",
          "avgReturn": 4.34,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "윈하이텍",
          "ticker": "192390",
          "sector": "KRX",
          "avgReturn": 4.27,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "경동제약",
          "ticker": "011040",
          "sector": "KRX",
          "avgReturn": 4.27,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "대덕",
          "ticker": "008060",
          "sector": "KRX",
          "avgReturn": 4.25,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "골프존",
          "ticker": "215000",
          "sector": "KRX",
          "avgReturn": 4.24,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "LK삼양",
          "ticker": "225190",
          "sector": "KRX",
          "avgReturn": 4.21,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "미스토홀딩스",
          "ticker": "081660",
          "sector": "KRX",
          "avgReturn": 4.2,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "에스티아이",
          "ticker": "039440",
          "sector": "KRX",
          "avgReturn": 4.18,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "큐에스아이",
          "ticker": "066310",
          "sector": "KRX",
          "avgReturn": 4.11,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "대한제당",
          "ticker": "001790",
          "sector": "KRX",
          "avgReturn": 4.11,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "월덱스",
          "ticker": "101160",
          "sector": "KRX",
          "avgReturn": 4.06,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "JW신약",
          "ticker": "067290",
          "sector": "KRX",
          "avgReturn": 3.95,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "보락",
          "ticker": "002760",
          "sector": "KRX",
          "avgReturn": 3.95,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "우리이앤엘하루틴",
          "ticker": "153490",
          "sector": "KRX",
          "avgReturn": 3.94,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한솔케미칼",
          "ticker": "014680",
          "sector": "KRX",
          "avgReturn": 3.94,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "오픈베이스",
          "ticker": "049480",
          "sector": "KRX",
          "avgReturn": 3.93,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "SM Life Design",
          "ticker": "063440",
          "sector": "KRX",
          "avgReturn": 3.91,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "바디텍메드",
          "ticker": "206640",
          "sector": "KRX",
          "avgReturn": 3.9,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "코콤",
          "ticker": "015710",
          "sector": "KRX",
          "avgReturn": 3.88,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "KB금융",
          "ticker": "105560",
          "sector": "KRX",
          "avgReturn": 3.87,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "BYC",
          "ticker": "001460",
          "sector": "KRX",
          "avgReturn": 3.87,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "NH투자증권",
          "ticker": "005940",
          "sector": "KRX",
          "avgReturn": 3.86,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "JW홀딩스",
          "ticker": "096760",
          "sector": "KRX",
          "avgReturn": 3.85,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "아이에스동서",
          "ticker": "010780",
          "sector": "KRX",
          "avgReturn": 3.84,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "이글루",
          "ticker": "067920",
          "sector": "KRX",
          "avgReturn": 3.81,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "롯데정밀화학",
          "ticker": "004000",
          "sector": "KRX",
          "avgReturn": 3.8,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "이건홀딩스",
          "ticker": "039020",
          "sector": "KRX",
          "avgReturn": 3.77,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "윈스테크넷",
          "ticker": "136540",
          "sector": "KRX",
          "avgReturn": 3.75,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "DB하이텍",
          "ticker": "000990",
          "sector": "KRX",
          "avgReturn": 3.74,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "호텔신라",
          "ticker": "008770",
          "sector": "KRX",
          "avgReturn": 3.72,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "SFA반도체",
          "ticker": "036540",
          "sector": "KRX",
          "avgReturn": 3.68,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "엠씨넥스",
          "ticker": "097520",
          "sector": "KRX",
          "avgReturn": 3.67,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "동아지질",
          "ticker": "028100",
          "sector": "KRX",
          "avgReturn": 3.66,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "iM금융지주",
          "ticker": "139130",
          "sector": "KRX",
          "avgReturn": 3.64,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "해성산업",
          "ticker": "034810",
          "sector": "KRX",
          "avgReturn": 3.64,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "디와이파워",
          "ticker": "210540",
          "sector": "KRX",
          "avgReturn": 3.62,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "동국홀딩스",
          "ticker": "001230",
          "sector": "KRX",
          "avgReturn": 3.62,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "삼양케이씨아이",
          "ticker": "036670",
          "sector": "KRX",
          "avgReturn": 3.58,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "삼성제약",
          "ticker": "001360",
          "sector": "KRX",
          "avgReturn": 3.53,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "녹십자",
          "ticker": "006280",
          "sector": "KRX",
          "avgReturn": 3.52,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "프로텍",
          "ticker": "053610",
          "sector": "KRX",
          "avgReturn": 3.51,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "원일특강",
          "ticker": "012620",
          "sector": "KRX",
          "avgReturn": 3.51,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "이상네트웍스",
          "ticker": "080010",
          "sector": "KRX",
          "avgReturn": 3.49,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "YG PLUS",
          "ticker": "037270",
          "sector": "KRX",
          "avgReturn": 3.44,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "SDN",
          "ticker": "099220",
          "sector": "KRX",
          "avgReturn": 3.39,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한국캐피탈",
          "ticker": "023760",
          "sector": "KRX",
          "avgReturn": 3.39,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "폴라리스우노",
          "ticker": "114630",
          "sector": "KRX",
          "avgReturn": 3.38,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "TPC로보틱스",
          "ticker": "048770",
          "sector": "KRX",
          "avgReturn": 3.37,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "대우건설",
          "ticker": "047040",
          "sector": "KRX",
          "avgReturn": 3.29,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "유진기업",
          "ticker": "023410",
          "sector": "KRX",
          "avgReturn": 3.28,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "누리플렉스",
          "ticker": "040160",
          "sector": "KRX",
          "avgReturn": 3.2,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "시큐브",
          "ticker": "131090",
          "sector": "KRX",
          "avgReturn": 3.17,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "나이스디앤비",
          "ticker": "130580",
          "sector": "KRX",
          "avgReturn": 3.14,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "인지컨트롤스",
          "ticker": "023800",
          "sector": "KRX",
          "avgReturn": 3.14,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "대한약품",
          "ticker": "023910",
          "sector": "KRX",
          "avgReturn": 3.08,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "대양전기공업",
          "ticker": "108380",
          "sector": "KRX",
          "avgReturn": 3.06,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "프리티",
          "ticker": "006490",
          "sector": "KRX",
          "avgReturn": 3.05,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "국보디자인",
          "ticker": "066620",
          "sector": "KRX",
          "avgReturn": 3.04,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "새론오토모티브",
          "ticker": "075180",
          "sector": "KRX",
          "avgReturn": 3.03,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "종근당홀딩스",
          "ticker": "001630",
          "sector": "KRX",
          "avgReturn": 3.03,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "케이아이엔엑스",
          "ticker": "093320",
          "sector": "KRX",
          "avgReturn": 3.02,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한성크린텍",
          "ticker": "066980",
          "sector": "KRX",
          "avgReturn": 3.02,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한솔로지스틱스",
          "ticker": "009180",
          "sector": "KRX",
          "avgReturn": 3.01,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "크라운해태홀딩스",
          "ticker": "005740",
          "sector": "KRX",
          "avgReturn": 3.0,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "MDS테크",
          "ticker": "086960",
          "sector": "KRX",
          "avgReturn": 2.99,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "동양",
          "ticker": "001520",
          "sector": "KRX",
          "avgReturn": 2.94,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "다올투자증권",
          "ticker": "030210",
          "sector": "KRX",
          "avgReturn": 2.93,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "기아",
          "ticker": "000270",
          "sector": "KRX",
          "avgReturn": 2.91,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "세아제강지주",
          "ticker": "003030",
          "sector": "KRX",
          "avgReturn": 2.91,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "DSR",
          "ticker": "155660",
          "sector": "KRX",
          "avgReturn": 2.87,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한네트",
          "ticker": "052600",
          "sector": "KRX",
          "avgReturn": 2.87,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "제닉",
          "ticker": "123330",
          "sector": "KRX",
          "avgReturn": 2.85,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "서호전기",
          "ticker": "065710",
          "sector": "KRX",
          "avgReturn": 2.84,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "하나금융지주",
          "ticker": "086790",
          "sector": "KRX",
          "avgReturn": 2.66,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "오텍",
          "ticker": "067170",
          "sector": "KRX",
          "avgReturn": 2.65,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "SJG세종",
          "ticker": "033530",
          "sector": "KRX",
          "avgReturn": 2.64,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "현대위아",
          "ticker": "011210",
          "sector": "KRX",
          "avgReturn": 2.63,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "인포바인",
          "ticker": "115310",
          "sector": "KRX",
          "avgReturn": 2.63,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한샘",
          "ticker": "009240",
          "sector": "KRX",
          "avgReturn": 2.61,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "넥센",
          "ticker": "005720",
          "sector": "KRX",
          "avgReturn": 2.58,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한국자산신탁",
          "ticker": "123890",
          "sector": "KRX",
          "avgReturn": 2.54,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "APS",
          "ticker": "054620",
          "sector": "KRX",
          "avgReturn": 2.53,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "네이블",
          "ticker": "153460",
          "sector": "KRX",
          "avgReturn": 2.52,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "풀무원",
          "ticker": "017810",
          "sector": "KRX",
          "avgReturn": 2.49,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한국기업평가",
          "ticker": "034950",
          "sector": "KRX",
          "avgReturn": 2.48,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "대성홀딩스",
          "ticker": "016710",
          "sector": "KRX",
          "avgReturn": 2.48,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "창해에탄올",
          "ticker": "004650",
          "sector": "KRX",
          "avgReturn": 2.45,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "신세계인터내셔날",
          "ticker": "031430",
          "sector": "KRX",
          "avgReturn": 2.41,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "KX",
          "ticker": "122450",
          "sector": "KRX",
          "avgReturn": 2.4,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "삼호개발",
          "ticker": "010960",
          "sector": "KRX",
          "avgReturn": 2.38,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "엘에스일렉트릭",
          "ticker": "010120",
          "sector": "KRX",
          "avgReturn": 2.37,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "정다운",
          "ticker": "208140",
          "sector": "KRX",
          "avgReturn": 2.35,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "DL",
          "ticker": "000210",
          "sector": "KRX",
          "avgReturn": 2.33,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "CJ프레시웨이",
          "ticker": "051500",
          "sector": "KRX",
          "avgReturn": 2.24,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "메가스터디",
          "ticker": "072870",
          "sector": "KRX",
          "avgReturn": 2.23,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "조광피혁",
          "ticker": "004700",
          "sector": "KRX",
          "avgReturn": 2.23,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "삼영전자공업",
          "ticker": "005680",
          "sector": "KRX",
          "avgReturn": 2.21,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "빌리언스",
          "ticker": "044480",
          "sector": "KRX",
          "avgReturn": 2.18,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "강남제비스코",
          "ticker": "000860",
          "sector": "KRX",
          "avgReturn": 2.16,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "신세계I&C",
          "ticker": "035510",
          "sector": "KRX",
          "avgReturn": 2.13,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "조흥",
          "ticker": "002600",
          "sector": "KRX",
          "avgReturn": 2.04,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한국가구",
          "ticker": "004590",
          "sector": "KRX",
          "avgReturn": 1.98,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "국제약품",
          "ticker": "002720",
          "sector": "KRX",
          "avgReturn": 1.95,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "글로벌텍스프리",
          "ticker": "204620",
          "sector": "KRX",
          "avgReturn": 1.92,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "아바텍",
          "ticker": "149950",
          "sector": "KRX",
          "avgReturn": 1.91,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "시알홀딩스",
          "ticker": "000480",
          "sector": "KRX",
          "avgReturn": 1.91,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "제일연마",
          "ticker": "001560",
          "sector": "KRX",
          "avgReturn": 1.86,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "스틱인베스트먼트",
          "ticker": "026890",
          "sector": "KRX",
          "avgReturn": 1.81,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "영흥",
          "ticker": "012160",
          "sector": "KRX",
          "avgReturn": 1.76,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "LG디스플레이",
          "ticker": "034220",
          "sector": "디스플레이",
          "avgReturn": 1.68,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "기신정기",
          "ticker": "092440",
          "sector": "KRX",
          "avgReturn": 1.6,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한국주철관공업",
          "ticker": "000970",
          "sector": "KRX",
          "avgReturn": 1.55,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "흥국에프엔비",
          "ticker": "189980",
          "sector": "KRX",
          "avgReturn": 1.52,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한섬",
          "ticker": "020000",
          "sector": "KRX",
          "avgReturn": 1.51,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "케이엘넷",
          "ticker": "039420",
          "sector": "KRX",
          "avgReturn": 1.5,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한전KPS",
          "ticker": "051600",
          "sector": "KRX",
          "avgReturn": 1.48,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "대원제약",
          "ticker": "003220",
          "sector": "KRX",
          "avgReturn": 1.46,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "동원수산",
          "ticker": "030720",
          "sector": "KRX",
          "avgReturn": 1.37,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "아이케이세미콘",
          "ticker": "149010",
          "sector": "KRX",
          "avgReturn": 1.33,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "위닉스",
          "ticker": "044340",
          "sector": "KRX",
          "avgReturn": 1.33,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "CJ씨푸드",
          "ticker": "011150",
          "sector": "KRX",
          "avgReturn": 1.26,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한국항공우주",
          "ticker": "047810",
          "sector": "KRX",
          "avgReturn": 1.23,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "고려제강",
          "ticker": "002240",
          "sector": "KRX",
          "avgReturn": 1.16,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "현대자동차",
          "ticker": "005380",
          "sector": "KRX",
          "avgReturn": 1.1,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "웹스",
          "ticker": "196700",
          "sector": "KRX",
          "avgReturn": 1.08,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "삼양홀딩스",
          "ticker": "000070",
          "sector": "KRX",
          "avgReturn": 1.04,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "케이에스피",
          "ticker": "073010",
          "sector": "KRX",
          "avgReturn": 0.99,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "KCC건설",
          "ticker": "021320",
          "sector": "KRX",
          "avgReturn": 0.99,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "진로발효",
          "ticker": "018120",
          "sector": "KRX",
          "avgReturn": 0.9,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "현대제철",
          "ticker": "004020",
          "sector": "KRX",
          "avgReturn": 0.9,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "네오티스",
          "ticker": "085910",
          "sector": "KRX",
          "avgReturn": 0.88,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "금호석유화학",
          "ticker": "011780",
          "sector": "KRX",
          "avgReturn": 0.84,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한국쉘석유",
          "ticker": "002960",
          "sector": "KRX",
          "avgReturn": 0.8,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "도이치모터스",
          "ticker": "067990",
          "sector": "KRX",
          "avgReturn": 0.76,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "엑셈",
          "ticker": "205100",
          "sector": "KRX",
          "avgReturn": 0.74,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "샘표식품",
          "ticker": "248170",
          "sector": "KRX",
          "avgReturn": 0.69,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "맥쿼리인프라",
          "ticker": "088980",
          "sector": "KRX",
          "avgReturn": 0.68,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "케이씨피드",
          "ticker": "025880",
          "sector": "KRX",
          "avgReturn": 0.65,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "유아이디",
          "ticker": "069330",
          "sector": "KRX",
          "avgReturn": 0.64,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "지에이이노더스",
          "ticker": "076340",
          "sector": "KRX",
          "avgReturn": 0.54,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "동방아그로",
          "ticker": "007590",
          "sector": "KRX",
          "avgReturn": 0.36,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "제이에스티나",
          "ticker": "026040",
          "sector": "KRX",
          "avgReturn": 0.3,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "원풍",
          "ticker": "008370",
          "sector": "KRX",
          "avgReturn": 0.3,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "미래아이앤지",
          "ticker": "007120",
          "sector": "KRX",
          "avgReturn": 0.28,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "휴스틸",
          "ticker": "005010",
          "sector": "KRX",
          "avgReturn": 0.19,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "케이씨티",
          "ticker": "089150",
          "sector": "KRX",
          "avgReturn": 0.04,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한국정보통신",
          "ticker": "025770",
          "sector": "KRX",
          "avgReturn": -0.08,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "휴비스",
          "ticker": "079980",
          "sector": "KRX",
          "avgReturn": -0.1,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "신일제약",
          "ticker": "012790",
          "sector": "KRX",
          "avgReturn": -0.26,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "HRS",
          "ticker": "036640",
          "sector": "KRX",
          "avgReturn": -0.34,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "동국알앤에스",
          "ticker": "075970",
          "sector": "KRX",
          "avgReturn": -0.45,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "SK가스",
          "ticker": "018670",
          "sector": "KRX",
          "avgReturn": -0.48,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "MH에탄올",
          "ticker": "023150",
          "sector": "KRX",
          "avgReturn": -0.65,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "씨티씨바이오",
          "ticker": "060590",
          "sector": "KRX",
          "avgReturn": -0.66,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "유니테스트",
          "ticker": "086390",
          "sector": "KRX",
          "avgReturn": -1.63,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "경남스틸",
          "ticker": "039240",
          "sector": "KRX",
          "avgReturn": -3.68,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        }
      ]
    },
    "12": {
      "rank": 4,
      "avgReturn": 2.06,
      "upCount": 18,
      "oddAvg": 2.77,
      "evenAvg": 1.4,
      "title": "산타 랠리(Santa Claus Rally)",
      "summary": "12월 마지막 5거래일~이듬해 첫 2거래일 '산타 랠리'가 기대되는 연중 3위 수익률의 달. 반도체장비·바이오 강세.",
      "top10": [
        {
          "name": "오이솔루션",
          "ticker": "138080",
          "sector": "KRX",
          "avgReturn": 10.85,
          "upYears": 10,
          "totalYears": 10,
          "prob": 100
        },
        {
          "name": "동일기연",
          "ticker": "032960",
          "sector": "KRX",
          "avgReturn": 5.98,
          "upYears": 10,
          "totalYears": 10,
          "prob": 100
        },
        {
          "name": "동신건설",
          "ticker": "025950",
          "sector": "KRX",
          "avgReturn": 43.57,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "나눔테크",
          "ticker": "244880",
          "sector": "KRX",
          "avgReturn": 18.82,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "써니전자",
          "ticker": "004770",
          "sector": "KRX",
          "avgReturn": 16.06,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "한올바이오파마",
          "ticker": "009420",
          "sector": "KRX",
          "avgReturn": 15.72,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "알에스오토메이션",
          "ticker": "140670",
          "sector": "KRX",
          "avgReturn": 15.43,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "한컴위드",
          "ticker": "054920",
          "sector": "KRX",
          "avgReturn": 15.06,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "LIG아큐버",
          "ticker": "073490",
          "sector": "KRX",
          "avgReturn": 13.24,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "리가켐바이오",
          "ticker": "141080",
          "sector": "KRX",
          "avgReturn": 10.87,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        }
      ],
      "bottom10": [
        {
          "name": "앱튼",
          "ticker": "270520",
          "sector": "KRX",
          "avgReturn": -13.43,
          "upYears": 0,
          "totalYears": 10,
          "prob": 0
        },
        {
          "name": "비큐AI",
          "ticker": "148780",
          "sector": "KRX",
          "avgReturn": -11.39,
          "upYears": 0,
          "totalYears": 10,
          "prob": 0
        },
        {
          "name": "에코글로우",
          "ticker": "159910",
          "sector": "KRX",
          "avgReturn": -9.53,
          "upYears": 0,
          "totalYears": 10,
          "prob": 0
        },
        {
          "name": "오늘이엔엠",
          "ticker": "192410",
          "sector": "KRX",
          "avgReturn": -9.03,
          "upYears": 0,
          "totalYears": 10,
          "prob": 0
        },
        {
          "name": "대산F&B",
          "ticker": "065150",
          "sector": "KRX",
          "avgReturn": -7.57,
          "upYears": 0,
          "totalYears": 10,
          "prob": 0
        },
        {
          "name": "일월지엠엘",
          "ticker": "178780",
          "sector": "KRX",
          "avgReturn": -7.32,
          "upYears": 0,
          "totalYears": 10,
          "prob": 0
        },
        {
          "name": "초록뱀미디어",
          "ticker": "047820",
          "sector": "KRX",
          "avgReturn": -7.29,
          "upYears": 0,
          "totalYears": 10,
          "prob": 0
        },
        {
          "name": "정상제이엘에스",
          "ticker": "040420",
          "sector": "KRX",
          "avgReturn": -6.02,
          "upYears": 0,
          "totalYears": 10,
          "prob": 0
        },
        {
          "name": "케이티앤지",
          "ticker": "033780",
          "sector": "KRX",
          "avgReturn": -5.07,
          "upYears": 0,
          "totalYears": 10,
          "prob": 0
        },
        {
          "name": "오가닉티코스메틱",
          "ticker": "900300",
          "sector": "KRX",
          "avgReturn": -13.83,
          "upYears": 1,
          "totalYears": 10,
          "prob": 10
        }
      ],
      "totalYears": 29,
      "qualified70Plus": [
        {
          "name": "오이솔루션",
          "ticker": "138080",
          "sector": "KRX",
          "avgReturn": 10.85,
          "upYears": 10,
          "totalYears": 10,
          "prob": 100
        },
        {
          "name": "동일기연",
          "ticker": "032960",
          "sector": "KRX",
          "avgReturn": 5.98,
          "upYears": 10,
          "totalYears": 10,
          "prob": 100
        },
        {
          "name": "동신건설",
          "ticker": "025950",
          "sector": "KRX",
          "avgReturn": 43.57,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "나눔테크",
          "ticker": "244880",
          "sector": "KRX",
          "avgReturn": 18.82,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "써니전자",
          "ticker": "004770",
          "sector": "KRX",
          "avgReturn": 16.06,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "한올바이오파마",
          "ticker": "009420",
          "sector": "KRX",
          "avgReturn": 15.72,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "알에스오토메이션",
          "ticker": "140670",
          "sector": "KRX",
          "avgReturn": 15.43,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "한컴위드",
          "ticker": "054920",
          "sector": "KRX",
          "avgReturn": 15.06,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "LIG아큐버",
          "ticker": "073490",
          "sector": "KRX",
          "avgReturn": 13.24,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "리가켐바이오",
          "ticker": "141080",
          "sector": "KRX",
          "avgReturn": 10.87,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "메지온",
          "ticker": "140410",
          "sector": "KRX",
          "avgReturn": 9.82,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "화일약품",
          "ticker": "061250",
          "sector": "KRX",
          "avgReturn": 8.09,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "링크제니시스",
          "ticker": "219420",
          "sector": "KRX",
          "avgReturn": 6.83,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "제일연마",
          "ticker": "001560",
          "sector": "KRX",
          "avgReturn": 4.36,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "미원에스씨",
          "ticker": "268280",
          "sector": "KRX",
          "avgReturn": 2.55,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "미원화학",
          "ticker": "134380",
          "sector": "KRX",
          "avgReturn": 2.49,
          "upYears": 9,
          "totalYears": 10,
          "prob": 90
        },
        {
          "name": "안트로젠",
          "ticker": "065660",
          "sector": "KRX",
          "avgReturn": 23.09,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "메디젠휴먼케어",
          "ticker": "236340",
          "sector": "KRX",
          "avgReturn": 19.65,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "재영솔루텍",
          "ticker": "049630",
          "sector": "KRX",
          "avgReturn": 19.39,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "수산아이앤티",
          "ticker": "050960",
          "sector": "KRX",
          "avgReturn": 17.67,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "네오오토",
          "ticker": "212560",
          "sector": "KRX",
          "avgReturn": 17.24,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "삼천당제약",
          "ticker": "000250",
          "sector": "KRX",
          "avgReturn": 16.43,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "오리콤",
          "ticker": "010470",
          "sector": "KRX",
          "avgReturn": 13.92,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "신성델타테크",
          "ticker": "065350",
          "sector": "KRX",
          "avgReturn": 13.81,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "대웅",
          "ticker": "003090",
          "sector": "제약지주",
          "avgReturn": 13.79,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "유니퀘스트",
          "ticker": "077500",
          "sector": "KRX",
          "avgReturn": 12.95,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "에이테크솔루션",
          "ticker": "071670",
          "sector": "KRX",
          "avgReturn": 12.88,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "이글루",
          "ticker": "067920",
          "sector": "KRX",
          "avgReturn": 12.72,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "RFHIC",
          "ticker": "218410",
          "sector": "반도체부품",
          "avgReturn": 12.29,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "에이스테크",
          "ticker": "088800",
          "sector": "KRX",
          "avgReturn": 12.09,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "까뮤이앤씨",
          "ticker": "013700",
          "sector": "KRX",
          "avgReturn": 11.74,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "대웅제약",
          "ticker": "069620",
          "sector": "KRX",
          "avgReturn": 11.64,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "강스템바이오텍",
          "ticker": "217730",
          "sector": "KRX",
          "avgReturn": 11.53,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "씨에스윈드",
          "ticker": "112610",
          "sector": "신재생에너지",
          "avgReturn": 11.51,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "에이디테크놀로지",
          "ticker": "200710",
          "sector": "KRX",
          "avgReturn": 11.21,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "동운아나텍",
          "ticker": "094170",
          "sector": "KRX",
          "avgReturn": 11.14,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "JW신약",
          "ticker": "067290",
          "sector": "KRX",
          "avgReturn": 10.69,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "화신정공",
          "ticker": "126640",
          "sector": "KRX",
          "avgReturn": 10.49,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "에스피지",
          "ticker": "058610",
          "sector": "KRX",
          "avgReturn": 10.4,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "쏠리드",
          "ticker": "050890",
          "sector": "KRX",
          "avgReturn": 10.1,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "가온그룹",
          "ticker": "078890",
          "sector": "KRX",
          "avgReturn": 9.69,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "원익",
          "ticker": "032940",
          "sector": "KRX",
          "avgReturn": 9.64,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "비씨월드제약",
          "ticker": "200780",
          "sector": "KRX",
          "avgReturn": 9.44,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "한국정보공학",
          "ticker": "039740",
          "sector": "KRX",
          "avgReturn": 9.3,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "삼보모터스",
          "ticker": "053700",
          "sector": "KRX",
          "avgReturn": 8.59,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "와이씨",
          "ticker": "232140",
          "sector": "반도체장비",
          "avgReturn": 7.96,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "다우데이타",
          "ticker": "032190",
          "sector": "KRX",
          "avgReturn": 7.89,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "메디포스트",
          "ticker": "078160",
          "sector": "KRX",
          "avgReturn": 7.74,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "아모텍",
          "ticker": "052710",
          "sector": "KRX",
          "avgReturn": 7.4,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "슈프리마",
          "ticker": "236200",
          "sector": "KRX",
          "avgReturn": 7.37,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "티피씨글로벌",
          "ticker": "130740",
          "sector": "KRX",
          "avgReturn": 7.35,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "인터로조",
          "ticker": "119610",
          "sector": "KRX",
          "avgReturn": 7.27,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "LS",
          "ticker": "006260",
          "sector": "KRX",
          "avgReturn": 7.07,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "디지틀조선",
          "ticker": "033130",
          "sector": "KRX",
          "avgReturn": 7.0,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "셀트리온제약",
          "ticker": "068760",
          "sector": "KRX",
          "avgReturn": 6.86,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "MDS테크",
          "ticker": "086960",
          "sector": "KRX",
          "avgReturn": 6.84,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "위닉스",
          "ticker": "044340",
          "sector": "KRX",
          "avgReturn": 6.45,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "DXVX",
          "ticker": "180400",
          "sector": "KRX",
          "avgReturn": 6.36,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "휴온스",
          "ticker": "243070",
          "sector": "KRX",
          "avgReturn": 6.3,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "가비아",
          "ticker": "079940",
          "sector": "KRX",
          "avgReturn": 5.75,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "삼성바이오로직스",
          "ticker": "207940",
          "sector": "KRX",
          "avgReturn": 5.43,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "고려제강",
          "ticker": "002240",
          "sector": "KRX",
          "avgReturn": 5.37,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "유니온바이오메트릭스",
          "ticker": "203450",
          "sector": "KRX",
          "avgReturn": 5.36,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "나무가",
          "ticker": "190510",
          "sector": "KRX",
          "avgReturn": 5.33,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "제이엠아이",
          "ticker": "033050",
          "sector": "KRX",
          "avgReturn": 5.33,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "기아",
          "ticker": "000270",
          "sector": "KRX",
          "avgReturn": 5.22,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "옵티시스",
          "ticker": "109080",
          "sector": "KRX",
          "avgReturn": 5.16,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "풍산",
          "ticker": "103140",
          "sector": "KRX",
          "avgReturn": 5.14,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "KNN",
          "ticker": "058400",
          "sector": "KRX",
          "avgReturn": 4.92,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "코메론",
          "ticker": "049430",
          "sector": "KRX",
          "avgReturn": 4.69,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "아나패스",
          "ticker": "123860",
          "sector": "KRX",
          "avgReturn": 4.61,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "일양약품",
          "ticker": "007570",
          "sector": "KRX",
          "avgReturn": 4.44,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "한화에어로스페이스",
          "ticker": "012450",
          "sector": "KRX",
          "avgReturn": 4.26,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "메가스터디교육",
          "ticker": "215200",
          "sector": "KRX",
          "avgReturn": 4.19,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "JYP Ent.",
          "ticker": "035900",
          "sector": "KRX",
          "avgReturn": 4.15,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "농심",
          "ticker": "004370",
          "sector": "KRX",
          "avgReturn": 4.05,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "신세계",
          "ticker": "004170",
          "sector": "KRX",
          "avgReturn": 3.84,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "플랜티넷",
          "ticker": "075130",
          "sector": "KRX",
          "avgReturn": 3.63,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "신세계인터내셔날",
          "ticker": "031430",
          "sector": "KRX",
          "avgReturn": 3.54,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "케이엠",
          "ticker": "083550",
          "sector": "KRX",
          "avgReturn": 3.47,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "CJ프레시웨이",
          "ticker": "051500",
          "sector": "KRX",
          "avgReturn": 3.47,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "한국경제TV",
          "ticker": "039340",
          "sector": "KRX",
          "avgReturn": 3.22,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "HC보광산업",
          "ticker": "225530",
          "sector": "KRX",
          "avgReturn": 3.02,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "서한",
          "ticker": "011370",
          "sector": "KRX",
          "avgReturn": 2.97,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "코스맥스엔비티",
          "ticker": "222040",
          "sector": "KRX",
          "avgReturn": 2.95,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "인바디",
          "ticker": "041830",
          "sector": "KRX",
          "avgReturn": 2.88,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "대한방직",
          "ticker": "001070",
          "sector": "KRX",
          "avgReturn": 2.87,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "사람인",
          "ticker": "143240",
          "sector": "KRX",
          "avgReturn": 2.72,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "보령",
          "ticker": "003850",
          "sector": "KRX",
          "avgReturn": 2.67,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "대상",
          "ticker": "001680",
          "sector": "KRX",
          "avgReturn": 2.49,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "피제이메탈",
          "ticker": "128660",
          "sector": "KRX",
          "avgReturn": 2.29,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "동우팜투테이블",
          "ticker": "088910",
          "sector": "KRX",
          "avgReturn": 1.73,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "SBI인베스트먼트",
          "ticker": "019550",
          "sector": "KRX",
          "avgReturn": 1.65,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "풍산홀딩스",
          "ticker": "005810",
          "sector": "KRX",
          "avgReturn": 1.63,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "우원개발",
          "ticker": "046940",
          "sector": "KRX",
          "avgReturn": 1.49,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "에프알텍",
          "ticker": "073540",
          "sector": "KRX",
          "avgReturn": 0.94,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "NH투자증권",
          "ticker": "005940",
          "sector": "KRX",
          "avgReturn": -0.06,
          "upYears": 8,
          "totalYears": 10,
          "prob": 80
        },
        {
          "name": "계양전기",
          "ticker": "012200",
          "sector": "KRX",
          "avgReturn": 41.9,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "토탈소프트",
          "ticker": "045340",
          "sector": "KRX",
          "avgReturn": 22.94,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "씨알푸드",
          "ticker": "236030",
          "sector": "KRX",
          "avgReturn": 22.17,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "안랩",
          "ticker": "053800",
          "sector": "KRX",
          "avgReturn": 19.99,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "키네마스터",
          "ticker": "139670",
          "sector": "KRX",
          "avgReturn": 18.88,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "현대약품",
          "ticker": "004310",
          "sector": "KRX",
          "avgReturn": 18.18,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "피에스텍",
          "ticker": "002230",
          "sector": "KRX",
          "avgReturn": 17.7,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "팬엔터테인먼트",
          "ticker": "068050",
          "sector": "KRX",
          "avgReturn": 15.61,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "지니언스",
          "ticker": "263860",
          "sector": "KRX",
          "avgReturn": 15.58,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "코위버",
          "ticker": "056360",
          "sector": "KRX",
          "avgReturn": 15.43,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "켐트로스",
          "ticker": "220260",
          "sector": "KRX",
          "avgReturn": 15.14,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "나노엔텍",
          "ticker": "039860",
          "sector": "KRX",
          "avgReturn": 14.12,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "에스티큐브",
          "ticker": "052020",
          "sector": "KRX",
          "avgReturn": 13.75,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "인포뱅크",
          "ticker": "039290",
          "sector": "KRX",
          "avgReturn": 13.74,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "엑시콘",
          "ticker": "092870",
          "sector": "KRX",
          "avgReturn": 13.04,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "원익홀딩스",
          "ticker": "030530",
          "sector": "지주사",
          "avgReturn": 12.88,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "SP삼화",
          "ticker": "000390",
          "sector": "KRX",
          "avgReturn": 12.76,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "파이오링크",
          "ticker": "170790",
          "sector": "KRX",
          "avgReturn": 12.55,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "CS",
          "ticker": "065770",
          "sector": "KRX",
          "avgReturn": 12.54,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "NEW",
          "ticker": "160550",
          "sector": "KRX",
          "avgReturn": 12.52,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "오파스넷",
          "ticker": "173130",
          "sector": "KRX",
          "avgReturn": 12.08,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "SBS",
          "ticker": "034120",
          "sector": "KRX",
          "avgReturn": 11.26,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "대주산업",
          "ticker": "003310",
          "sector": "KRX",
          "avgReturn": 11.22,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한국전자인증",
          "ticker": "041460",
          "sector": "KRX",
          "avgReturn": 11.05,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "AP위성",
          "ticker": "211270",
          "sector": "KRX",
          "avgReturn": 10.75,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "뉴프렉스",
          "ticker": "085670",
          "sector": "KRX",
          "avgReturn": 10.74,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "칩스앤미디어",
          "ticker": "094360",
          "sector": "KRX",
          "avgReturn": 10.61,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "나이벡",
          "ticker": "138610",
          "sector": "KRX",
          "avgReturn": 10.61,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "펩트론",
          "ticker": "087010",
          "sector": "KRX",
          "avgReturn": 10.6,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "유수홀딩스",
          "ticker": "000700",
          "sector": "KRX",
          "avgReturn": 10.31,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "에치에프알",
          "ticker": "230240",
          "sector": "KRX",
          "avgReturn": 10.27,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "툴젠",
          "ticker": "199800",
          "sector": "KRX",
          "avgReturn": 10.25,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "디아이동일",
          "ticker": "001530",
          "sector": "KRX",
          "avgReturn": 10.12,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "덕산하이메탈",
          "ticker": "077360",
          "sector": "KRX",
          "avgReturn": 10.09,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "남선알미늄",
          "ticker": "008350",
          "sector": "KRX",
          "avgReturn": 10.06,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "동원모빌리티",
          "ticker": "018500",
          "sector": "KRX",
          "avgReturn": 9.93,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "LS에코에너지",
          "ticker": "229640",
          "sector": "KRX",
          "avgReturn": 9.61,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "하이로닉",
          "ticker": "149980",
          "sector": "KRX",
          "avgReturn": 9.47,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "경남스틸",
          "ticker": "039240",
          "sector": "KRX",
          "avgReturn": 9.47,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "이랜텍",
          "ticker": "054210",
          "sector": "KRX",
          "avgReturn": 9.29,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "쎄트렉아이",
          "ticker": "099320",
          "sector": "우주항공",
          "avgReturn": 9.12,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "포메탈",
          "ticker": "119500",
          "sector": "KRX",
          "avgReturn": 9.06,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "디아이",
          "ticker": "003160",
          "sector": "KRX",
          "avgReturn": 9.04,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "코셋",
          "ticker": "189350",
          "sector": "KRX",
          "avgReturn": 9.03,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "YBM넷",
          "ticker": "057030",
          "sector": "KRX",
          "avgReturn": 8.83,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "LIG디펜스앤에어로스페이스",
          "ticker": "079550",
          "sector": "KRX",
          "avgReturn": 8.15,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "디앤씨미디어",
          "ticker": "263720",
          "sector": "KRX",
          "avgReturn": 8.11,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "SJG세종",
          "ticker": "033530",
          "sector": "KRX",
          "avgReturn": 7.94,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "하이텍팜",
          "ticker": "106190",
          "sector": "KRX",
          "avgReturn": 7.86,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "휴온스글로벌",
          "ticker": "084110",
          "sector": "KRX",
          "avgReturn": 7.77,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "아이컴포넌트",
          "ticker": "059100",
          "sector": "KRX",
          "avgReturn": 7.54,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "마이크로컨텍솔",
          "ticker": "098120",
          "sector": "KRX",
          "avgReturn": 7.34,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "엔케이",
          "ticker": "085310",
          "sector": "KRX",
          "avgReturn": 7.3,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "종근당",
          "ticker": "185750",
          "sector": "KRX",
          "avgReturn": 7.26,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "대상홀딩스",
          "ticker": "084690",
          "sector": "KRX",
          "avgReturn": 7.26,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "미래컴퍼니",
          "ticker": "049950",
          "sector": "KRX",
          "avgReturn": 7.21,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "케이알엠",
          "ticker": "093640",
          "sector": "KRX",
          "avgReturn": 7.09,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "현대모비스",
          "ticker": "012330",
          "sector": "KRX",
          "avgReturn": 7.08,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "에넥스",
          "ticker": "011090",
          "sector": "KRX",
          "avgReturn": 7.07,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "경인양행",
          "ticker": "012610",
          "sector": "KRX",
          "avgReturn": 7.06,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "엘티씨",
          "ticker": "170920",
          "sector": "KRX",
          "avgReturn": 7.01,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "신화프리텍",
          "ticker": "095190",
          "sector": "KRX",
          "avgReturn": 6.99,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "제이티",
          "ticker": "089790",
          "sector": "KRX",
          "avgReturn": 6.99,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "HLB테라퓨틱스",
          "ticker": "115450",
          "sector": "KRX",
          "avgReturn": 6.95,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "OCI홀딩스",
          "ticker": "010060",
          "sector": "KRX",
          "avgReturn": 6.93,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "세코닉스",
          "ticker": "053450",
          "sector": "KRX",
          "avgReturn": 6.92,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "포니링크",
          "ticker": "064800",
          "sector": "KRX",
          "avgReturn": 6.89,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "에스티팜",
          "ticker": "237690",
          "sector": "제약",
          "avgReturn": 6.87,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "하이비젼시스템",
          "ticker": "126700",
          "sector": "KRX",
          "avgReturn": 6.86,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "아이에이",
          "ticker": "038880",
          "sector": "KRX",
          "avgReturn": 6.78,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "알에프텍",
          "ticker": "061040",
          "sector": "KRX",
          "avgReturn": 6.77,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "차바이오텍",
          "ticker": "085660",
          "sector": "KRX",
          "avgReturn": 6.7,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "HL만도",
          "ticker": "204320",
          "sector": "KRX",
          "avgReturn": 6.6,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한화엔진",
          "ticker": "082740",
          "sector": "KRX",
          "avgReturn": 6.57,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "녹십자홀딩스",
          "ticker": "005250",
          "sector": "KRX",
          "avgReturn": 6.53,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "서린바이오",
          "ticker": "038070",
          "sector": "KRX",
          "avgReturn": 6.5,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "대창",
          "ticker": "012800",
          "sector": "KRX",
          "avgReturn": 6.4,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "씨앤에스링크",
          "ticker": "245450",
          "sector": "KRX",
          "avgReturn": 6.38,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "태웅",
          "ticker": "044490",
          "sector": "KRX",
          "avgReturn": 6.34,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "푸드웰",
          "ticker": "005670",
          "sector": "KRX",
          "avgReturn": 6.34,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "오상헬스케어",
          "ticker": "036220",
          "sector": "KRX",
          "avgReturn": 6.19,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "벽산",
          "ticker": "007210",
          "sector": "KRX",
          "avgReturn": 6.16,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "제이엠티",
          "ticker": "094970",
          "sector": "KRX",
          "avgReturn": 6.1,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "삼진",
          "ticker": "032750",
          "sector": "KRX",
          "avgReturn": 6.09,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "서플러스글로벌",
          "ticker": "140070",
          "sector": "KRX",
          "avgReturn": 6.06,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "아남전자",
          "ticker": "008700",
          "sector": "KRX",
          "avgReturn": 6.02,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "LX세미콘",
          "ticker": "108320",
          "sector": "KRX",
          "avgReturn": 6.0,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "보라티알",
          "ticker": "250000",
          "sector": "KRX",
          "avgReturn": 5.99,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "포스코DX",
          "ticker": "022100",
          "sector": "KRX",
          "avgReturn": 5.8,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한독",
          "ticker": "002390",
          "sector": "KRX",
          "avgReturn": 5.57,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "우리이앤엘하루틴",
          "ticker": "153490",
          "sector": "KRX",
          "avgReturn": 5.54,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "녹십자",
          "ticker": "006280",
          "sector": "KRX",
          "avgReturn": 5.54,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "디티씨",
          "ticker": "066670",
          "sector": "KRX",
          "avgReturn": 5.5,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "디와이피엔에프",
          "ticker": "104460",
          "sector": "KRX",
          "avgReturn": 5.45,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "지엠비코리아",
          "ticker": "013870",
          "sector": "KRX",
          "avgReturn": 5.43,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "삼화전기",
          "ticker": "009470",
          "sector": "KRX",
          "avgReturn": 5.34,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "유한양행",
          "ticker": "000100",
          "sector": "KRX",
          "avgReturn": 5.34,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "에쎈테크",
          "ticker": "043340",
          "sector": "KRX",
          "avgReturn": 5.32,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "LB세미콘",
          "ticker": "061970",
          "sector": "KRX",
          "avgReturn": 5.31,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "누리플랜",
          "ticker": "069140",
          "sector": "KRX",
          "avgReturn": 5.3,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "유티아이",
          "ticker": "179900",
          "sector": "KRX",
          "avgReturn": 5.29,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "동남합성",
          "ticker": "023450",
          "sector": "KRX",
          "avgReturn": 5.24,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "티에이치엔",
          "ticker": "019180",
          "sector": "KRX",
          "avgReturn": 5.24,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "부광약품",
          "ticker": "003000",
          "sector": "KRX",
          "avgReturn": 5.23,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "GST",
          "ticker": "083450",
          "sector": "KRX",
          "avgReturn": 5.12,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "엔텔스",
          "ticker": "069410",
          "sector": "KRX",
          "avgReturn": 5.07,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "클리오",
          "ticker": "237880",
          "sector": "KRX",
          "avgReturn": 4.97,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "코콤",
          "ticker": "015710",
          "sector": "KRX",
          "avgReturn": 4.95,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "파인디지털",
          "ticker": "038950",
          "sector": "KRX",
          "avgReturn": 4.93,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "SNT에너지",
          "ticker": "100840",
          "sector": "KRX",
          "avgReturn": 4.91,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한화솔루션",
          "ticker": "009830",
          "sector": "KRX",
          "avgReturn": 4.89,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "인지컨트롤스",
          "ticker": "023800",
          "sector": "KRX",
          "avgReturn": 4.88,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "신풍",
          "ticker": "002870",
          "sector": "KRX",
          "avgReturn": 4.85,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "JW중외제약",
          "ticker": "001060",
          "sector": "KRX",
          "avgReturn": 4.75,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "비트컴퓨터",
          "ticker": "032850",
          "sector": "KRX",
          "avgReturn": 4.73,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "동원산업",
          "ticker": "006040",
          "sector": "KRX",
          "avgReturn": 4.54,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "에스폴리텍",
          "ticker": "050760",
          "sector": "KRX",
          "avgReturn": 4.49,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "미코",
          "ticker": "059090",
          "sector": "KRX",
          "avgReturn": 4.48,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "우리산업",
          "ticker": "215360",
          "sector": "KRX",
          "avgReturn": 4.47,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "삼영엠텍",
          "ticker": "054540",
          "sector": "KRX",
          "avgReturn": 4.47,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "키다리스튜디오",
          "ticker": "020120",
          "sector": "KRX",
          "avgReturn": 4.46,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "삼성에스디에스",
          "ticker": "018260",
          "sector": "KRX",
          "avgReturn": 4.44,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "롯데칠성음료",
          "ticker": "005300",
          "sector": "KRX",
          "avgReturn": 4.36,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한미약품",
          "ticker": "128940",
          "sector": "KRX",
          "avgReturn": 4.32,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "일신방직",
          "ticker": "003200",
          "sector": "KRX",
          "avgReturn": 4.22,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "세방",
          "ticker": "004360",
          "sector": "KRX",
          "avgReturn": 4.21,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "대한제강",
          "ticker": "084010",
          "sector": "KRX",
          "avgReturn": 4.18,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "경방",
          "ticker": "000050",
          "sector": "KRX",
          "avgReturn": 4.18,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "대한과학",
          "ticker": "131220",
          "sector": "KRX",
          "avgReturn": 4.13,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "KCC건설",
          "ticker": "021320",
          "sector": "KRX",
          "avgReturn": 4.12,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "삼성물산",
          "ticker": "028260",
          "sector": "KRX",
          "avgReturn": 4.09,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "아스트",
          "ticker": "067390",
          "sector": "KRX",
          "avgReturn": 4.08,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "SNT홀딩스",
          "ticker": "036530",
          "sector": "KRX",
          "avgReturn": 4.08,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "아이즈비전",
          "ticker": "031310",
          "sector": "KRX",
          "avgReturn": 3.95,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "대우건설",
          "ticker": "047040",
          "sector": "KRX",
          "avgReturn": 3.94,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "제룡산업",
          "ticker": "147830",
          "sector": "KRX",
          "avgReturn": 3.91,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "현대이지웰",
          "ticker": "090850",
          "sector": "KRX",
          "avgReturn": 3.79,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "파크시스템스",
          "ticker": "140860",
          "sector": "반도체장비",
          "avgReturn": 3.77,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "메디톡스",
          "ticker": "086900",
          "sector": "KRX",
          "avgReturn": 3.77,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "아이센스",
          "ticker": "099190",
          "sector": "KRX",
          "avgReturn": 3.7,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "특수건설",
          "ticker": "026150",
          "sector": "KRX",
          "avgReturn": 3.68,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "알테오젠",
          "ticker": "196170",
          "sector": "바이오",
          "avgReturn": 3.64,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "쎌바이오텍",
          "ticker": "049960",
          "sector": "KRX",
          "avgReturn": 3.59,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "DSR제강",
          "ticker": "069730",
          "sector": "KRX",
          "avgReturn": 3.56,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "동아에스티",
          "ticker": "170900",
          "sector": "KRX",
          "avgReturn": 3.53,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "유유제약",
          "ticker": "000220",
          "sector": "KRX",
          "avgReturn": 3.5,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한화생명",
          "ticker": "088350",
          "sector": "KRX",
          "avgReturn": 3.47,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "파세코",
          "ticker": "037070",
          "sector": "KRX",
          "avgReturn": 3.47,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "삼익악기",
          "ticker": "002450",
          "sector": "KRX",
          "avgReturn": 3.46,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한화",
          "ticker": "000880",
          "sector": "KRX",
          "avgReturn": 3.44,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "서진시스템",
          "ticker": "178320",
          "sector": "KRX",
          "avgReturn": 3.42,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "TJ미디어",
          "ticker": "032540",
          "sector": "KRX",
          "avgReturn": 3.42,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "아시아경제",
          "ticker": "127710",
          "sector": "KRX",
          "avgReturn": 3.35,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "성도이엔지",
          "ticker": "037350",
          "sector": "KRX",
          "avgReturn": 3.33,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "동아제약",
          "ticker": "000640",
          "sector": "KRX",
          "avgReturn": 3.33,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "뷰웍스",
          "ticker": "100120",
          "sector": "KRX",
          "avgReturn": 3.23,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "성광벤드",
          "ticker": "014620",
          "sector": "KRX",
          "avgReturn": 3.16,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "서부T&D",
          "ticker": "006730",
          "sector": "KRX",
          "avgReturn": 3.08,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "대성창투",
          "ticker": "027830",
          "sector": "KRX",
          "avgReturn": 2.93,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "계룡건설산업",
          "ticker": "013580",
          "sector": "KRX",
          "avgReturn": 2.92,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "동일산업",
          "ticker": "004890",
          "sector": "KRX",
          "avgReturn": 2.89,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "인지소프트",
          "ticker": "100030",
          "sector": "KRX",
          "avgReturn": 2.88,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "삼지전자",
          "ticker": "037460",
          "sector": "KRX",
          "avgReturn": 2.88,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "펄어비스",
          "ticker": "263750",
          "sector": "KRX",
          "avgReturn": 2.86,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "PN풍년",
          "ticker": "024940",
          "sector": "KRX",
          "avgReturn": 2.86,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한전기술",
          "ticker": "052690",
          "sector": "KRX",
          "avgReturn": 2.81,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "DMS",
          "ticker": "068790",
          "sector": "KRX",
          "avgReturn": 2.79,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "LG",
          "ticker": "003550",
          "sector": "KRX",
          "avgReturn": 2.77,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "신대양제지",
          "ticker": "016590",
          "sector": "KRX",
          "avgReturn": 2.69,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "비나텍",
          "ticker": "126340",
          "sector": "KRX",
          "avgReturn": 2.66,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "KB오토시스",
          "ticker": "024120",
          "sector": "KRX",
          "avgReturn": 2.65,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "세운메디칼",
          "ticker": "100700",
          "sector": "KRX",
          "avgReturn": 2.64,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "AK홀딩스",
          "ticker": "006840",
          "sector": "KRX",
          "avgReturn": 2.64,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "국순당",
          "ticker": "043650",
          "sector": "KRX",
          "avgReturn": 2.63,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "현대바이오랜드",
          "ticker": "052260",
          "sector": "KRX",
          "avgReturn": 2.52,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "엘컴텍",
          "ticker": "037950",
          "sector": "KRX",
          "avgReturn": 2.52,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "베뉴지",
          "ticker": "019010",
          "sector": "KRX",
          "avgReturn": 2.49,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "국도화학",
          "ticker": "007690",
          "sector": "KRX",
          "avgReturn": 2.49,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한국전력공사",
          "ticker": "015760",
          "sector": "KRX",
          "avgReturn": 2.43,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "인선이엔티",
          "ticker": "060150",
          "sector": "KRX",
          "avgReturn": 2.4,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "금호석유화학",
          "ticker": "011780",
          "sector": "KRX",
          "avgReturn": 2.4,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "포스코스틸리온",
          "ticker": "058430",
          "sector": "KRX",
          "avgReturn": 2.27,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "진성티이씨",
          "ticker": "036890",
          "sector": "KRX",
          "avgReturn": 2.25,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "아미코젠",
          "ticker": "092040",
          "sector": "KRX",
          "avgReturn": 2.23,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "태양",
          "ticker": "053620",
          "sector": "KRX",
          "avgReturn": 2.08,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "인지디스플레",
          "ticker": "037330",
          "sector": "KRX",
          "avgReturn": 2.03,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "테고사이언스",
          "ticker": "191420",
          "sector": "KRX",
          "avgReturn": 2.02,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "SDN",
          "ticker": "099220",
          "sector": "KRX",
          "avgReturn": 1.97,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "다우기술",
          "ticker": "023590",
          "sector": "KRX",
          "avgReturn": 1.97,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "대한항공",
          "ticker": "003490",
          "sector": "KRX",
          "avgReturn": 1.95,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "SK오션플랜트",
          "ticker": "100090",
          "sector": "KRX",
          "avgReturn": 1.9,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "대동기어",
          "ticker": "008830",
          "sector": "KRX",
          "avgReturn": 1.9,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "오디텍",
          "ticker": "080520",
          "sector": "KRX",
          "avgReturn": 1.79,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "이엘피",
          "ticker": "063760",
          "sector": "KRX",
          "avgReturn": 1.74,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "CJ대한통운",
          "ticker": "000120",
          "sector": "KRX",
          "avgReturn": 1.71,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "알루코",
          "ticker": "001780",
          "sector": "KRX",
          "avgReturn": 1.7,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "퍼시스",
          "ticker": "016800",
          "sector": "KRX",
          "avgReturn": 1.56,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "LF",
          "ticker": "093050",
          "sector": "KRX",
          "avgReturn": 1.54,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "태경케미컬",
          "ticker": "006890",
          "sector": "KRX",
          "avgReturn": 1.54,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "신신제약",
          "ticker": "002800",
          "sector": "KRX",
          "avgReturn": 1.52,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "SK네트웍스",
          "ticker": "001740",
          "sector": "KRX",
          "avgReturn": 1.45,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "더블유게임즈",
          "ticker": "192080",
          "sector": "KRX",
          "avgReturn": 1.39,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "DRB동일",
          "ticker": "004840",
          "sector": "KRX",
          "avgReturn": 1.25,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한온시스템",
          "ticker": "018880",
          "sector": "KRX",
          "avgReturn": 1.05,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "DB손해보험",
          "ticker": "005830",
          "sector": "KRX",
          "avgReturn": 1.01,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "케이에스피",
          "ticker": "073010",
          "sector": "KRX",
          "avgReturn": 0.92,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "엠케이전자",
          "ticker": "033160",
          "sector": "KRX",
          "avgReturn": 0.91,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "아즈텍WB",
          "ticker": "032080",
          "sector": "KRX",
          "avgReturn": 0.46,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "씨큐브",
          "ticker": "101240",
          "sector": "KRX",
          "avgReturn": 0.32,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "아세아제지",
          "ticker": "002310",
          "sector": "KRX",
          "avgReturn": 0.29,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "한화오션",
          "ticker": "042660",
          "sector": "KRX",
          "avgReturn": 0.18,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "고려아연",
          "ticker": "010130",
          "sector": "KRX",
          "avgReturn": 0.17,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "제이에스코퍼레이션",
          "ticker": "194370",
          "sector": "KRX",
          "avgReturn": 0.09,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "아진산업",
          "ticker": "013310",
          "sector": "KRX",
          "avgReturn": 0.0,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
        },
        {
          "name": "JB금융지주",
          "ticker": "175330",
          "sector": "KRX",
          "avgReturn": -0.08,
          "upYears": 7,
          "totalYears": 10,
          "prob": 70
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
          "ticker": "LNG",
          "name": "Cheniere Energy",
          "sector": "Energy",
          "avgReturn": 7.46,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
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
          "ticker": "LNG",
          "name": "Cheniere Energy",
          "sector": "Energy",
          "avgReturn": 7.46,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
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
          "ticker": "LNG",
          "name": "Cheniere Energy",
          "sector": "Energy",
          "avgReturn": 7.28,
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
        },
        {
          "ticker": "REGN",
          "name": "리제네론 (REGN)",
          "sector": "바이오",
          "avgReturn": -0.84,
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
          "ticker": "LNG",
          "name": "Cheniere Energy",
          "sector": "Energy",
          "avgReturn": 11.54,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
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
      "avgReturn": 0.8,
      "upCount": 20,
      "totalYears": 29,
      "oddAvg": 1.86,
      "evenAvg": -0.2,
      "title": "산타 랠리(Santa Claus Rally)",
      "summary": "연말 마지막 5거래일~신년 첫 2거래일 상승 모멘텀과 배당·세금 리밸런싱이 겹치는 시기.",
      "top10": [
        {
          "ticker": "RTX",
          "name": "RTX (RTX)",
          "sector": "방위산업·항공",
          "avgReturn": 1.6,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "ANET",
          "name": "Arista Networks",
          "sector": "Information Technology",
          "avgReturn": 2.21,
          "upYears": 10,
          "totalYears": 13,
          "prob": 77
        },
        {
          "ticker": "TER",
          "name": "Teradyne",
          "sector": "Information Technology",
          "avgReturn": 4.77,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "EL",
          "name": "에스티로더 (EL)",
          "sector": "화장품",
          "avgReturn": 3.19,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "KLAC",
          "name": "KLA (KLAC)",
          "sector": "반도체장비",
          "avgReturn": 2.68,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "MCHP",
          "name": "Microchip Technology",
          "sector": "Information Technology",
          "avgReturn": 2.36,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "HPE",
          "name": "Hewlett Packard Enterprise",
          "sector": "Information Technology",
          "avgReturn": 2.24,
          "upYears": 9,
          "totalYears": 12,
          "prob": 75
        },
        {
          "ticker": "BDX",
          "name": "Becton Dickinson",
          "sector": "Health Care",
          "avgReturn": 1.52,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "ZBH",
          "name": "Zimmer Biomet",
          "sector": "Health Care",
          "avgReturn": 1.12,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "V",
          "name": "비자 (V)",
          "sector": "결제·핀테크",
          "avgReturn": 1.71,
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
          "avgReturn": -7.13,
          "upYears": 3,
          "totalYears": 14,
          "prob": 21
        },
        {
          "ticker": "GILD",
          "name": "길리어드사이언스 (GILD)",
          "sector": "바이오",
          "avgReturn": -1.52,
          "upYears": 5,
          "totalYears": 20,
          "prob": 25
        },
        {
          "ticker": "FDX",
          "name": "페덱스 (FDX)",
          "sector": "물류",
          "avgReturn": -3.34,
          "upYears": 6,
          "totalYears": 20,
          "prob": 30
        },
        {
          "ticker": "BBY",
          "name": "Best Buy",
          "sector": "Consumer Discretionary",
          "avgReturn": -2.84,
          "upYears": 6,
          "totalYears": 20,
          "prob": 30
        },
        {
          "ticker": "HAS",
          "name": "Hasbro",
          "sector": "Consumer Discretionary",
          "avgReturn": -2.57,
          "upYears": 6,
          "totalYears": 20,
          "prob": 30
        },
        {
          "ticker": "AOS",
          "name": "A. O. Smith",
          "sector": "Industrials",
          "avgReturn": -1.88,
          "upYears": 6,
          "totalYears": 20,
          "prob": 30
        },
        {
          "ticker": "KMB",
          "name": "Kimberly-Clark",
          "sector": "Consumer Staples",
          "avgReturn": -1.27,
          "upYears": 6,
          "totalYears": 20,
          "prob": 30
        },
        {
          "ticker": "XYL",
          "name": "Xylem Inc.",
          "sector": "Industrials",
          "avgReturn": -0.62,
          "upYears": 5,
          "totalYears": 16,
          "prob": 31
        },
        {
          "ticker": "XYZ",
          "name": "Block, Inc.",
          "sector": "Financials",
          "avgReturn": -4.41,
          "upYears": 4,
          "totalYears": 12,
          "prob": 33
        },
        {
          "ticker": "MSTR",
          "name": "마이크로스트래티지 (MSTR)",
          "sector": "SW·비트코인",
          "avgReturn": -4.44,
          "upYears": 7,
          "totalYears": 20,
          "prob": 35
        }
      ],
      "qualified70Plus": [
        {
          "ticker": "RTX",
          "name": "RTX (RTX)",
          "sector": "방위산업·항공",
          "avgReturn": 1.6,
          "upYears": 16,
          "totalYears": 20,
          "prob": 80
        },
        {
          "ticker": "ANET",
          "name": "Arista Networks",
          "sector": "Information Technology",
          "avgReturn": 2.21,
          "upYears": 10,
          "totalYears": 13,
          "prob": 77
        },
        {
          "ticker": "TER",
          "name": "Teradyne",
          "sector": "Information Technology",
          "avgReturn": 4.77,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "EL",
          "name": "에스티로더 (EL)",
          "sector": "화장품",
          "avgReturn": 3.19,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "KLAC",
          "name": "KLA (KLAC)",
          "sector": "반도체장비",
          "avgReturn": 2.68,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "MCHP",
          "name": "Microchip Technology",
          "sector": "Information Technology",
          "avgReturn": 2.36,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "HPE",
          "name": "Hewlett Packard Enterprise",
          "sector": "Information Technology",
          "avgReturn": 2.24,
          "upYears": 9,
          "totalYears": 12,
          "prob": 75
        },
        {
          "ticker": "BDX",
          "name": "Becton Dickinson",
          "sector": "Health Care",
          "avgReturn": 1.52,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "ZBH",
          "name": "Zimmer Biomet",
          "sector": "Health Care",
          "avgReturn": 1.12,
          "upYears": 15,
          "totalYears": 20,
          "prob": 75
        },
        {
          "ticker": "V",
          "name": "비자 (V)",
          "sector": "결제·핀테크",
          "avgReturn": 1.71,
          "upYears": 14,
          "totalYears": 19,
          "prob": 74
        },
        {
          "ticker": "PM",
          "name": "필립모리스 (PM)",
          "sector": "필수소비재",
          "avgReturn": 0.02,
          "upYears": 14,
          "totalYears": 19,
          "prob": 74
        },
        {
          "ticker": "AVGO",
          "name": "브로드컴 (AVGO)",
          "sector": "반도체",
          "avgReturn": 7.74,
          "upYears": 13,
          "totalYears": 18,
          "prob": 72
        },
        {
          "ticker": "WDC",
          "name": "Western Digital",
          "sector": "Information Technology",
          "avgReturn": 5.49,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "MPWR",
          "name": "Monolithic Power Systems",
          "sector": "Information Technology",
          "avgReturn": 5.04,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "ILMN",
          "name": "Illumina, Inc.",
          "sector": "Health Care",
          "avgReturn": 4.7,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "ON",
          "name": "ON Semiconductor",
          "sector": "Information Technology",
          "avgReturn": 4.47,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "VTRS",
          "name": "Viatris",
          "sector": "Health Care",
          "avgReturn": 3.69,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "CSCO",
          "name": "시스코 (CSCO)",
          "sector": "네트워크·통신",
          "avgReturn": 3.25,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "STX",
          "name": "Seagate Technology",
          "sector": "Information Technology",
          "avgReturn": 3.22,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "VTR",
          "name": "Ventas",
          "sector": "Real Estate",
          "avgReturn": 3.22,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "ASML",
          "name": "ASML (ASML)",
          "sector": "반도체장비",
          "avgReturn": 3.17,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "TSN",
          "name": "Tyson Foods",
          "sector": "Consumer Staples",
          "avgReturn": 3.11,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "FLEX",
          "name": "Flex Ltd.",
          "sector": "Information Technology",
          "avgReturn": 3.1,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "CRL",
          "name": "Charles River Laboratories",
          "sector": "Health Care",
          "avgReturn": 3.04,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "CRH",
          "name": "CRH plc",
          "sector": "Materials",
          "avgReturn": 2.9,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "ALL",
          "name": "Allstate",
          "sector": "Financials",
          "avgReturn": 2.87,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "EFX",
          "name": "Equifax",
          "sector": "Industrials",
          "avgReturn": 2.4,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "NDAQ",
          "name": "Nasdaq, Inc.",
          "sector": "Financials",
          "avgReturn": 2.33,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "BLK",
          "name": "블랙록 (BLK)",
          "sector": "자산운용",
          "avgReturn": 2.28,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "EME",
          "name": "Emcor",
          "sector": "Industrials",
          "avgReturn": 2.19,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "CPRT",
          "name": "Copart",
          "sector": "Industrials",
          "avgReturn": 2.05,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "NVR",
          "name": "NVR, Inc.",
          "sector": "Consumer Discretionary",
          "avgReturn": 2.02,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "GOOG",
          "name": "Alphabet Inc. (Class C)",
          "sector": "Communication Services",
          "avgReturn": 1.46,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "GOOGL",
          "name": "알파벳 A (GOOGL)",
          "sector": "인터넷·AI",
          "avgReturn": 1.45,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "ES",
          "name": "에버소스 (ES)",
          "sector": "전력·유틸리티",
          "avgReturn": 1.36,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "NOC",
          "name": "노스롭그루먼 (NOC)",
          "sector": "방위산업",
          "avgReturn": 1.34,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "ABT",
          "name": "애보트 (ABT)",
          "sector": "의료기기",
          "avgReturn": 1.23,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "CB",
          "name": "처브 (CB)",
          "sector": "손해보험",
          "avgReturn": 1.12,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "MAA",
          "name": "Mid-America Apartment Communities",
          "sector": "Real Estate",
          "avgReturn": 1.0,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "HUBB",
          "name": "Hubbell Incorporated",
          "sector": "Industrials",
          "avgReturn": 0.62,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "EIX",
          "name": "Edison International",
          "sector": "Utilities",
          "avgReturn": 0.24,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
        },
        {
          "ticker": "LH",
          "name": "Labcorp",
          "sector": "Health Care",
          "avgReturn": 0.21,
          "upYears": 14,
          "totalYears": 20,
          "prob": 70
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
