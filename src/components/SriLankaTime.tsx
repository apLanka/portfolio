"use client"

import { useEffect, useState } from "react"

function formatColomboTime() {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Colombo",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(new Date())
}

export function SriLankaTime() {
  const [time, setTime] = useState<string | null>(null)

  useEffect(() => {
    const update = () => setTime(formatColomboTime())
    const initial = setTimeout(update, 0)
    const interval = setInterval(update, 15_000)

    return () => {
      clearTimeout(initial)
      clearInterval(interval)
    }
  }, [])

  return (
    <span className="font-mono text-xs tabular-nums text-muted" aria-label="Sri Lanka local time">
      LK · {time ?? "--:--"}
    </span>
  )
}
