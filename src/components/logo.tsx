import { Truck } from "lucide-react"

interface LogoProps {
  className?: string
  size?: "sm" | "default" | "lg"
}

export function Logo({ className = "", size = "default" }: LogoProps) {
  const sizes = {
    sm: { container: "p-1.5", icon: "h-4 w-4", text: "text-xl", tagline: "text-[9px]", gap: "gap-2" },
    default: { container: "p-2.5", icon: "h-6 w-6", text: "text-2xl", tagline: "text-[10px]", gap: "gap-3" },
    lg: { container: "p-3", icon: "h-8 w-8", text: "text-3xl", tagline: "text-xs", gap: "gap-3" },
  }

  const s = sizes[size]

  return (
    <div className={`flex items-center ${s.gap} ${className}`}>
      <div className="relative">
        {/* Subtle glow effect */}
        <div className="absolute inset-0 bg-primary/20 rounded-xl blur-md" />
        {/* Logo container */}
        <div className={`relative bg-gradient-to-br from-primary to-primary/85 ${s.container} rounded-xl shadow-lg shadow-primary/25`}>
          <Truck className={`${s.icon} text-primary-foreground`} strokeWidth={2} />
        </div>
      </div>
      <div className="flex flex-col">
        <span className={`${s.text} font-bold text-foreground tracking-tight`}>
          VP Logistics
        </span>
        <span className={`${s.tagline} font-medium text-muted-foreground tracking-wider uppercase -mt-0.5`}>
          Professional Delivery
        </span>
      </div>
    </div>
  )
}
