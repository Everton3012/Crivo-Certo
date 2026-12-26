import { AdSlot } from "@/components/ads/AdSlot"
import { cn } from "@/lib/utils"

export function AdSidebar({ className }: { className?: string }) {
  return (
    <div className={cn("hidden lg:block", className)}>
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
