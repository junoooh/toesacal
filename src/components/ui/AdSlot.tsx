import AdFitAd from "./AdFitAd";
import { ADFIT } from "@/lib/ads";

type AdSlotProps = {
  label?: string;
  className?: string;
};

/**
 * 본문 중간 광고 자리.
 *
 * 같은 광고 단위 ID를 한 페이지에 두 번 노출하면 안 되므로,
 * 한 페이지에 이 컴포넌트는 한 번만 사용해야 합니다.
 * 광고 단위 ID가 비어 있으면 아무것도 렌더링하지 않습니다.
 */
export default function AdSlot({ className = "" }: AdSlotProps) {
  if (!ADFIT.inline.unit) return null;

  return (
    <div className={`flex justify-center ${className}`} aria-hidden>
      <AdFitAd
        unit={ADFIT.inline.unit}
        width={ADFIT.inline.width}
        height={ADFIT.inline.height}
      />
    </div>
  );
}
