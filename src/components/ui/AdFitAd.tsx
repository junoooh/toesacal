type AdFitAdProps = {
  /** 카카오 애드핏 광고 단위 ID (예: DAN-xxxxxxxx) */
  unit: string;
  width: number;
  height: number;
  className?: string;
};

/**
 * 카카오 애드핏 광고 단위.
 *
 * ba.min.js 스크립트는 layout.tsx에서 한 번만 로드하고,
 * 이 컴포넌트는 광고가 들어갈 <ins> 자리만 렌더링합니다.
 * display:none은 애드핏 규격으로, 광고가 로드되면 스크립트가 직접 표시합니다.
 *
 * suppressHydrationWarning: 애드핏 스크립트가 하이드레이션 전에 이 <ins>에
 * id 같은 속성을 직접 붙이기 때문에 서버/클라이언트 속성이 어긋납니다.
 * 외부 스크립트가 의도적으로 건드리는 자리이므로 경고만 끕니다.
 */
export default function AdFitAd({ unit, width, height, className = "" }: AdFitAdProps) {
  return (
    <ins
      suppressHydrationWarning
      className={`kakao_ad_area ${className}`}
      style={{ display: "none" }}
      data-ad-unit={unit}
      data-ad-width={String(width)}
      data-ad-height={String(height)}
    />
  );
}
