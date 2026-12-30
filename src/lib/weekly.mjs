const topics = [
  [
    "연봉이 오르는 것과 쉬는 날이 늘어나는 것, 어느 쪽인가요?",
    "연봉 500만원 인상",
    "연봉 그대로 주 4일 근무",
  ],
  [
    "퇴사 후 가장 먼저 하고 싶은 일은?",
    "여행",
    "충분한 휴식",
    "재취업 준비",
    "새로운 공부",
  ],
  [
    "어떤 출근 조건을 고르시겠어요?",
    "걸어서 10분 출근",
    "왕복 2시간, 연봉 400만원 추가",
  ],
  [
    "다음 직장에서 가장 중요한 조건은?",
    "급여",
    "시간·장소의 자유",
    "동료와 조직 문화",
    "성장 기회",
  ],
  [
    "이직할 때 어느 정도의 공백을 원하나요?",
    "바로 입사",
    "2주 이내",
    "한 달",
    "두 달 이상",
  ],
  [
    "하나만 고를 수 있는 복지라면?",
    "점심 제공",
    "교통비 지원",
    "추가 휴가",
    "교육비 지원",
  ],
  [
    "이직을 결심하게 하는 가장 큰 이유는?",
    "연봉",
    "업무 강도",
    "인간관계",
    "커리어 전환",
  ],
  [
    "어떤 근무 방식을 선호하나요?",
    "완전 재택",
    "재택과 출근 병행",
    "매일 출근",
  ],
];
export function weekly(now = Date.now()) {
  const week = 7 * 86400000;
  const monday = Date.UTC(2026, 0, 5);
  const index = Math.floor((now + 9 * 3600000 - monday) / week);
  const [title, ...options] =
    topics[((index % topics.length) + topics.length) % topics.length];
  const day = (n) =>
    new Date(monday + (index + n) * week).toISOString().slice(0, 10);
  return { id: day(0), next: day(1), title, options };
}
