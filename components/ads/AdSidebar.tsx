import { AdSlot } from "@/components/ads/AdSlot"

export function AdSidebar() {
  return (
    <div className="hidden lg:block">
      <div className="sticky top-24">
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
