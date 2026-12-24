import { AdSlot } from "@/components/ads/AdSlot"

export function AdInArticle({ className }: { className?: string }) {
  return (
    <div id="ad-container-article_inarticle">
      <AdSlot
        slotKey="article_inarticle"
        format="fluid"
        layout="in-article"
        minHeightClass="min-h-[140px]"
        className={className}
      />
    </div>
  )
}
