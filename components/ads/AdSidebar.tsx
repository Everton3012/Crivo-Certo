import { AdSlot } from "@/components/ads/AdSlot"

export function AdSidebar() {
  return (
    <div id="ad-container-sidebar" className="hidden lg:block">
      <div className="sticky top-32">
        <AdSlot
          slotKey="sidebar"
          format="auto"
          minHeightClass="min-h-[250px]"
          className="my-0"
        />
      </div>
    </div>
  )
}
