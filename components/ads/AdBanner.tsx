import { AdSlot } from "@/components/ads/AdSlot"
import type { AdSlotKey } from "@/lib/ads/config"

type AdBannerProps = {
  slotKey: Extract<
    AdSlotKey,
    "home_mid" | "home_feed" | "category_mid" | "ranking_top" | "ranking_bottom"
  >
  className?: string
}

export function AdBanner({ slotKey, className }: AdBannerProps) {
  return (
    <div id={`ad-container-${slotKey}`}>
      <AdSlot
        slotKey={slotKey}
        format="auto"
        minHeightClass="min-h-[100px] sm:min-h-[120px]"
        className={className}
      />
    </div>
  )
}
