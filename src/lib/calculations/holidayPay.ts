import type { StatusLevel } from "@/lib/types";
import type { YesNoUnknown } from "@/lib/calculations/unemployment";

export const minimumWages: Record<number, number> = { 2025: 10030, 2026: 10320, 2027: 10700 };

export function koreaYear(now = new Date()) {
  return Number(new Intl.DateTimeFormat("en", { timeZone: "Asia/Seoul", year: "numeric" }).format(now));
}

export const DAY_LABELS = ["월", "화", "수", "목", "금", "토", "일"] as const;

export type WorkType = "fullTime" | "partTime" | "dailyWork" | "other";

export const WORK_TYPES: { value: WorkType; label: string }[] = [
  { value: "fullTime", label: "정규직" },
  { value: "partTime", label: "아르바이트·시간제" },
  { value: "dailyWork", label: "일용직" },
  { value: "other", label: "기타" },
];

export type HolidayPayInput = {
  payYear?: number;
  scheduledWeeks?: number[]; // 고정 근무는 생략, 변동 근무는 전체 기준기간 입력
  periodWeeks?: number;
  hourlyWage: number;
  dailyHours: number[]; // 길이 7, 월~일 각 요일별 근무시간
  hadAbsence: YesNoUnknown;
  absenceDays: number; // hadAbsence가 "yes"일 때만 의미 있음
  workType: WorkType;
  wageIncludesHolidayPay: YesNoUnknown;
};

export type HolidayPayResult = {
  averageScheduledHours: number | null;
  status: StatusLevel;
  label: string;
  dailyHours: number[];
  daysWorked: number;
  absenceDays: number;
  totalWeeklyHours: number;
  weeklyHolidayHours: number;
  weeklyHolidayPay: number;
  weeklyPayWithHolidayPay: number;
  weeklyPayWithoutHolidayPay: number | null;
  monthlyEstimateWithHolidayPay: number;
  monthlyEstimateWithoutHolidayPay: number | null;
  belowMinimumWage: boolean;
  notes: string[];
};

// 주 40시간에 유급 주휴 8시간만 포함된 시급을 가정합니다.
export function reverseIncludedWage(wage: number) {
  if (!Number.isSafeInteger(wage) || wage <= 0 || wage > Number.MAX_SAFE_INTEGER / 5) return null;
  const base = wage * 5 / 6;
  const comparisons = [2026, 2027].map(year => {
    const minimum = minimumWages[year];
    const includedMinimum = Math.ceil(minimum * 6 / 5);
    return { year, minimum, includedMinimum, difference: (wage * 5 - minimum * 6) / 6 };
  });
  return { base, comparisons };
}

const WEEKS_PER_MONTH = 365 / 12 / 7; // 약 4.345주

export function calculateHolidayPay(
  input: HolidayPayInput
): HolidayPayResult | null {
  const totalWeeklyHours = input.dailyHours.reduce((sum, h) => sum + h, 0);
  const daysWorked = input.dailyHours.filter((h) => h > 0).length;

  if (input.hourlyWage <= 0 || totalWeeklyHours <= 0) return null;

  const weeks = input.scheduledWeeks;
  const count = input.periodWeeks ?? 4;
  const averageScheduledHours = weeks === undefined
    ? totalWeeklyHours
    : count >= 1 && count <= 4 && weeks.length === count &&
      weeks.every(h => Number.isFinite(h) && h >= 0 && h <= 168)
      ? weeks.reduce((sum, h) => sum + h, 0) / count
      : null;
  const excluded = (averageScheduledHours !== null && averageScheduledHours < 15) ||
    input.hadAbsence === "yes";
  // 대상 주 예상액에만 사용하는 주 40시간·5일제 비례 예시
  const weeklyHolidayHours = excluded ? 0 : Math.min(8, totalWeeklyHours / 5);
  const inputWeeklyPay = input.hourlyWage * totalWeeklyHours;
  const rawHolidayPay = weeklyHolidayHours * input.hourlyWage;


  const wageAlreadyIncludes = input.wageIncludesHolidayPay === "yes";

  const weeklyHolidayPay = wageAlreadyIncludes ? 0 : rawHolidayPay;
  const weeklyPayWithHolidayPay = inputWeeklyPay + weeklyHolidayPay;
  // 포함 시급의 총액만으로는 미포함 급여를 알 수 없습니다.
  const weeklyPayWithoutHolidayPay = wageAlreadyIncludes ? null : inputWeeklyPay;

  let status: StatusLevel;
  let label: string;

  if (averageScheduledHours === null || input.hadAbsence === "unknown") {
    status = "warning";
    label = "추가 확인 필요";
  } else if (excluded) {
    status = "danger";
    label = "발생 가능성 낮음";
  } else if (wageAlreadyIncludes) {
    status = "neutral";
    label = "시급에 이미 포함됨";
  } else if (input.wageIncludesHolidayPay === "unknown") {
    status = "warning";
    label = "추가 확인 필요";
  } else {
    status = "success";
    label = "발생 가능성 높음";
  }

  const notes: string[] = [
    averageScheduledHours === null
      ? "4주간(근로기간이 4주 미만이면 해당 기간) 주별 소정근로시간을 모두 확인해야 해요."
      : `평균 주 소정근로시간 ${averageScheduledHours}시간 · 15시간 요건 ${averageScheduledHours >= 15 ? "충족" : "미충족"}`,
    "소정근로일 개근은 해당 주 기준으로 따로 확인해요.",
    "주휴수당은 주 40시간·5일제를 가정한 대상 주 입력시간 ÷ 5(최대 8시간) × 시급의 참고액이에요. 변동 근무는 통상근로자의 소정근로일수 등에 따라 실제 금액이 달라질 수 있어요.",
  ];
  if (!excluded && (averageScheduledHours === null || input.hadAbsence === "unknown")) {
    notes.push("표시된 금액은 시간·개근 요건을 모두 충족한다고 가정한 예시예요.");
  }

  if (wageAlreadyIncludes) {
    notes.push(
      "입력하신 시급에 주휴수당이 이미 포함되어 있다고 하셨으므로, 예상 주급과 월급에 주휴수당을 한 번 더 더하지 않았어요. 근로계약서에서 포함 여부를 다시 한번 확인해보세요."
    );
  }
  if (input.wageIncludesHolidayPay === "unknown") {
    notes.push(
      "시급에 주휴수당이 포함되어 있는지 모르겠다고 하셨어요. 포함되어 있다면 아래 예상 주휴수당만큼 이미 받고 있는 셈이니 근로계약서나 급여명세서를 확인해보세요."
    );
  }
  if (input.hadAbsence === "unknown") {
    notes.push("결근 여부를 모르겠다고 하셨어요. 결근이 있으면 개근 조건을 충족하지 못해 주휴수당이 발생하지 않을 수 있어요.");
  }
  if (input.hadAbsence === "yes") {
    notes.push(
      `이번 주 ${input.absenceDays}일 결근하여 소정근로일 개근 조건을 충족하지 못했어요. 원칙적으로 이번 주는 주휴수당이 발생하지 않아요.`
    );
  }

  const year = input.payYear ?? koreaYear();
  const minimum = minimumWages[year];
  const belowMinimumWage = minimum !== undefined && input.hourlyWage < minimum;
  notes.push(minimum === undefined
    ? `${year}년 최저임금은 별도 확인이 필요해요.`
    : `${year}년 최저임금 ${minimum.toLocaleString("ko-KR")}원${belowMinimumWage ? "보다 입력 시급이 낮아요. 최저임금 미달 여부를 확인하세요." : " 기준이에요."}`);
  if (input.wageIncludesHolidayPay !== "no") notes.push("주휴수당을 제외한 기본 시급으로 최저임금을 다시 확인하세요.");

  return {
    averageScheduledHours,
    status,
    label,
    dailyHours: input.dailyHours,
    daysWorked,
    absenceDays: input.hadAbsence === "yes" ? input.absenceDays : 0,
    totalWeeklyHours,
    weeklyHolidayHours,
    weeklyHolidayPay,
    weeklyPayWithHolidayPay,
    weeklyPayWithoutHolidayPay,
    monthlyEstimateWithHolidayPay: weeklyPayWithHolidayPay * WEEKS_PER_MONTH,
    monthlyEstimateWithoutHolidayPay: weeklyPayWithoutHolidayPay === null
      ? null
      : weeklyPayWithoutHolidayPay * WEEKS_PER_MONTH,
    belowMinimumWage,
    notes,
  };
}
