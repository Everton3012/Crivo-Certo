import { AdSlot } from "@/components/ads/AdSlot"

export function AdInFeed({ className }: { className?: string }) {
  return (
    <div id="ad-container-ranking_infeed">
      <AdSlot
        slotKey="ranking_infeed"
        format="auto"
        minHeightClass="min-h-[120px]"
        className={className}
      />
    </div>
  )
}
