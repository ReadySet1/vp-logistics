import { cn } from "@/lib/utils"

interface LionWatermarkProps {
  variant?: "hero" | "banner" | "contact" | "subtle"
  className?: string
}

const variants = {
  hero: "right-[-10%] top-[-10%] w-[80%] h-[120%] opacity-[0.04]",
  banner: "right-[-5%] top-[-20%] w-[55%] h-[140%] opacity-[0.08]",
  contact: "left-[-15%] top-[-10%] w-[55%] h-[120%] opacity-[0.05]",
  subtle: "right-0 top-0 w-full h-full opacity-[0.02]",
}

export function LionWatermark({ variant = "subtle", className }: LionWatermarkProps) {
  return (
    <div
      className={cn(
        "absolute bg-no-repeat bg-contain pointer-events-none select-none",
        variants[variant],
        className
      )}
      style={{ backgroundImage: "url(/lion-watermark.svg)" }}
      aria-hidden="true"
    />
  )
}
