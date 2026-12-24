import {
  Headphones,
  Home,
  Keyboard,
  Laptop,
  Mic,
  Mouse,
  Package,
  Smartphone,
  UtensilsCrossed,
  Wrench,
} from "lucide-react"

export function CategoryIcon({
  name,
  className = "size-5",
}: {
  name: string
  className?: string
}) {
  switch (name) {
    case "UtensilsCrossed":
      return <UtensilsCrossed className={className} aria-hidden="true" />
    case "Smartphone":
      return <Smartphone className={className} aria-hidden="true" />
    case "Laptop":
      return <Laptop className={className} aria-hidden="true" />
    case "Headphones":
      return <Headphones className={className} aria-hidden="true" />
    case "Home":
      return <Home className={className} aria-hidden="true" />
    case "Keyboard":
      return <Keyboard className={className} aria-hidden="true" />
    case "Mouse":
      return <Mouse className={className} aria-hidden="true" />
    case "Mic":
      return <Mic className={className} aria-hidden="true" />
    case "Wrench":
      return <Wrench className={className} aria-hidden="true" />
    default:
      return <Package className={className} aria-hidden="true" />
  }
}
