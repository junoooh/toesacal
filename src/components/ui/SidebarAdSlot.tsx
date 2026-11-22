import AdFitAd from "./AdFitAd";
import { ADFIT } from "@/lib/ads";

type SidebarAdSlotProps = {
  side: "left" | "right";
};

/**
 * 좌우 사이드 광고 자리.
 *
 * 애드핏 광고 단위는 한 페이지에 같은 ID를 중복 노출하면 안 되므로
 * 오른쪽에만 광고를 넣고, 왼쪽은 비워둡니다.
 */
export default function SidebarAdSlot({ side }: SidebarAdSlotProps) {
  if (side === "left" || !ADFIT.sidebar.unit) return null;

  return (
    <div
      className="fixed right-4 top-24 z-10 hidden w-40 justify-center 2xl:flex"
      aria-hidden
    >
      <AdFitAd
        unit={ADFIT.sidebar.unit}
        width={ADFIT.sidebar.width}
        height={ADFIT.sidebar.height}
      />
    </div>
  );
}
