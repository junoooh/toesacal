/**
 * 카카오 애드핏 광고 단위 설정.
 *
 * 애드핏은 도메인(매체)별로 광고 단위를 따로 발급합니다.
 * 새 광고 단위를 만들면 아래 unit 값만 채우면 사이트 전체에 반영됩니다.
 * 값이 비어 있으면 광고 마크업과 스크립트를 아예 렌더링하지 않습니다.
 */
export type AdSlotConfig = {
  unit: string;
  width: number;
  height: number;
};

export const ADFIT: Record<"sidebar" | "inline", AdSlotConfig> = {
  /** 사이드바용 160x600 스카이스크래퍼 (넓은 화면에서만 노출) */
  sidebar: {
    unit: "DAN-52tS48nCgaFdgNbF",
    width: 160,
    height: 600,
  },
  /** 본문 중간용 300x250 (모바일 포함 전 화면 노출) */
  inline: {
    unit: "DAN-QDvPKyTxFPgMrgwW",
    width: 300,
    height: 250,
  },
};

/** 광고 단위가 하나라도 설정되어 있으면 애드핏 스크립트를 로드합니다. */
export const ADFIT_ENABLED = Object.values(ADFIT).some((slot) => slot.unit !== "");
