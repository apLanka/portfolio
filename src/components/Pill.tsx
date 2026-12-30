import type { PillTone } from "@/data/portfolio"

const tones: Record<PillTone, string> = {
  indigo: "bg-[#EEF2FF] text-[#4F46E5]",
  purple: "bg-[#F5F3FF] text-[#7C3AED]",
  rose: "bg-[#FFF1F2] text-[#E11D48]",
  gray: "bg-[#F3F4F6] text-[#4B5563]",
}

export function Pill({ tone = "gray", children }: { tone?: PillTone; children: React.ReactNode }) {
  return (
    <span className={`inline-flex items-center rounded-md px-2.5 py-1 text-[11px] font-medium leading-none ${tones[tone]}`}>
      {children}
    </span>
  )
}

export function TactileBadge({
  children,
  size = "md",
  className = "",
}: {
  children: React.ReactNode
  size?: "sm" | "md"
  className?: string
}) {
  const dims = size === "sm" ? "w-9 h-9 rounded-[11px]" : "w-11 h-11 rounded-[14px]"
  return (
    <span className={`tactile-badge inline-flex shrink-0 items-center justify-center text-white ${dims} ${className}`}>
      {children}
    </span>
  )
}
