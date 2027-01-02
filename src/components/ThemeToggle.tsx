"use client"

import { Moon, Sun } from "lucide-react"
import { useEffect, useRef } from "react"

export function ThemeToggle() {
  const transitionTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)")

    function handleSystemChange(event: MediaQueryListEvent) {
      try {
        if (!localStorage.getItem("theme")) {
          document.documentElement.classList.toggle("dark", event.matches)
        }
      } catch {}
    }

    mq.addEventListener("change", handleSystemChange)
    return () => {
      mq.removeEventListener("change", handleSystemChange)
      if (transitionTimer.current) clearTimeout(transitionTimer.current)
    }
  }, [])

  function handleToggle() {
    const root = document.documentElement
    root.classList.add("theme-transition")
    const isDark = root.classList.toggle("dark")

    try {
      localStorage.setItem("theme", isDark ? "dark" : "light")
    } catch {}

    if (transitionTimer.current) clearTimeout(transitionTimer.current)
    transitionTimer.current = setTimeout(() => {
      root.classList.remove("theme-transition")
    }, 180)
  }

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label="Toggle color theme"
      title="Toggle color theme"
      className="inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full text-body transition-colors duration-150 hover:bg-surface hover:text-pill-ink"
    >
      <Sun className="hidden size-4 dark:block" aria-hidden />
      <Moon className="block size-4 dark:hidden" aria-hidden />
    </button>
  )
}
