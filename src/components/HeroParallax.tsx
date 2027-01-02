"use client"

import { useEffect, useRef } from "react"

export function HeroParallax({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return
    }

    let rafId = 0

    const update = () => {
      rafId = 0
      const distance = Math.max(window.innerHeight * 0.85, 1)
      const progress = Math.min(Math.max(window.scrollY / distance, 0), 1)
      el.style.transform = `translate3d(0, ${(-20 * progress).toFixed(2)}px, 0)`
      el.style.opacity = `${(1 - 0.6 * progress).toFixed(3)}`
    }

    const schedule = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(update)
      }
    }

    update()
    window.addEventListener("scroll", schedule, { passive: true })
    window.addEventListener("resize", schedule, { passive: true })

    return () => {
      window.removeEventListener("scroll", schedule)
      window.removeEventListener("resize", schedule)
      if (rafId) cancelAnimationFrame(rafId)
      el.style.transform = ""
      el.style.opacity = ""
    }
  }, [])

  return <div ref={ref}>{children}</div>
}
