"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { ArrowDown } from "lucide-react"

import { profile } from "@/data/portfolio"

type FocusKey = "ai" | "software" | "workflows"

function Tooltip({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <span className="relative inline-block align-middle mx-2 -mt-1 group/tip">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#141518] px-2.5 py-1 text-[11px] font-medium tracking-normal leading-none text-white shadow-sm opacity-0 translate-y-1 transition-all duration-200 group-hover/tip:opacity-100 group-hover/tip:translate-y-0 z-20"
      >
        {label}
      </span>
      {children}
    </span>
  )
}

export function Hero() {
  const [focused, setFocused] = useState<FocusKey | null>(null)
  const headlineRef = useRef<HTMLDivElement>(null)
  const metaRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    let rafId = 0

    const reset = () => {
      if (headlineRef.current) {
        headlineRef.current.style.transform = ""
        headlineRef.current.style.opacity = ""
      }
      if (metaRef.current) {
        metaRef.current.style.opacity = ""
        metaRef.current.style.pointerEvents = ""
      }
    }

    const update = () => {
      rafId = 0
      if (mq.matches) {
        reset()
        return
      }
      const y = Math.max(0, window.scrollY)
      const p = Math.min(1, y / 400)
      if (headlineRef.current) {
        headlineRef.current.style.transform = `translate3d(0, ${(-28 * p).toFixed(2)}px, 0) scale(${(1 - 0.04 * p).toFixed(4)})`
        headlineRef.current.style.opacity = (1 - 0.75 * p).toFixed(3)
      }
      const m = Math.min(1, y / 120)
      if (metaRef.current) {
        metaRef.current.style.opacity = (1 - m).toFixed(3)
        metaRef.current.style.pointerEvents = m >= 0.98 ? "none" : ""
      }
    }

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update)
    }

    const onChange = () => {
      if (mq.matches) reset()
      else update()
    }

    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    mq.addEventListener("change", onChange)

    return () => {
      window.removeEventListener("scroll", onScroll)
      mq.removeEventListener("change", onChange)
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [])

  const dim = (key?: FocusKey) =>
    focused !== null && focused !== key
      ? "transition-opacity duration-200 opacity-50"
      : "transition-opacity duration-200 opacity-100"

  return (
    <section className="relative overflow-hidden min-h-[calc(90vh-5rem)] md:min-h-[calc(100vh-5rem)] flex flex-col bg-[#FFFFFF]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#E2E8F0_1px,transparent_1px)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_45%,#000_35%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[260px] rounded-full bg-[#38BDF8]/[0.07] blur-[100px]"
      />

      <div
        ref={headlineRef}
        className="relative z-10 flex-1 flex items-center justify-center max-w-[1000px] w-full mx-auto px-6 pb-8 will-change-[transform,opacity]"
      >
        <h1 className="text-4xl sm:text-5xl md:text-[46px] lg:text-[56px] font-bold tracking-[-0.035em] leading-[1.35] text-[#111111]">
          <span className={`block lg:whitespace-nowrap ${dim()}`}>
            <span className="text-[#9CA3AF] font-normal">Hey, I&apos;m</span>
            <Tooltip label="Colombo, Sri Lanka">
              <Image
                src="/images/pasindu.jpg"
                alt={profile.name}
                width={64}
                height={64}
                priority
                className="inline-block w-13 h-13 md:w-16 md:h-16 rounded-[16px] object-cover object-top border border-[#E5E7EB] shadow-sm animate-float-photo hover:scale-105 hover:shadow-md transition-all duration-300"
              />
            </Tooltip>
            <span className="text-[#111111]">Pasindu Lanka</span>
          </span>

          <span className="block mt-1 lg:whitespace-nowrap">
            <span className={`text-[#9CA3AF] font-normal ${dim()}`}>I build</span>
            <span
              onMouseEnter={() => setFocused("ai")}
              onMouseLeave={() => setFocused(null)}
              className={`whitespace-nowrap cursor-default ${dim("ai")}`}
            >
              <Tooltip label="LLM Apps · RAG · Eval">
                <Image
                  src="/images/icon-ai.png"
                  alt=""
                  width={64}
                  height={64}
                  priority
                  className={`inline-block w-13 h-13 md:w-16 md:h-16 object-contain animate-float-ai hover:scale-110 hover:drop-shadow-[0_8px_14px_rgba(37,99,235,0.18)] transition-all duration-300 ${focused === "ai" ? "scale-105" : ""}`}
                />
              </Tooltip>
              <span className="text-[#111111]">AI Systems,</span>
            </span>{" "}
            <span
              onMouseEnter={() => setFocused("software")}
              onMouseLeave={() => setFocused(null)}
              className={`whitespace-nowrap cursor-default ${dim("software")}`}
            >
              <Tooltip label="TypeScript · Go · Next.js">
                <Image
                  src="/images/icon-terminal.png"
                  alt=""
                  width={64}
                  height={64}
                  priority
                  className={`inline-block w-13 h-13 md:w-16 md:h-16 object-contain animate-float-term hover:scale-110 hover:drop-shadow-[0_8px_14px_rgba(17,17,17,0.22)] transition-all duration-300 ${focused === "software" ? "scale-105" : ""}`}
                />
              </Tooltip>
              <span className="text-[#111111]">Software</span>
            </span>
          </span>

          <span className="block mt-1 lg:whitespace-nowrap">
            <span className={`text-[#9CA3AF] font-normal ${dim()}`}>&amp;</span>
            <span
              onMouseEnter={() => setFocused("workflows")}
              onMouseLeave={() => setFocused(null)}
              className={`whitespace-nowrap cursor-default ${dim("workflows")}`}
            >
              <Tooltip label="MCP · LangGraph · Agents">
                <Image
                  src="/images/icon-workflow.png"
                  alt=""
                  width={64}
                  height={64}
                  priority
                  className={`inline-block w-13 h-13 md:w-16 md:h-16 object-contain animate-float-flow hover:scale-110 hover:drop-shadow-[0_8px_14px_rgba(37,99,235,0.18)] transition-all duration-300 ${focused === "workflows" ? "scale-105" : ""}`}
                />
              </Tooltip>
              <span className="text-[#111111]">
                Agentic Workflows<span className="text-[#0284C7]">.</span>
              </span>
            </span>
          </span>
        </h1>
      </div>

      <div
        ref={metaRef}
        className="relative z-10 w-full max-w-[960px] mx-auto px-6 pb-8 grid grid-cols-1 sm:grid-cols-3 items-center gap-3 will-change-[opacity]"
      >
        <span className="hidden sm:block text-left text-[11px] font-mono tracking-wider text-[#A1A1AA] uppercase">
          6.9271° N, 79.8612° E
        </span>
        <div className="flex justify-center">
          <a
            href="#projects"
            className="inline-flex items-center gap-1.5 text-xs text-[#9CA3AF] tracking-wide transition-colors duration-150 hover:text-[#52525B]"
          >
            Scroll to view work
            <ArrowDown className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden />
          </a>
        </div>
        <span className="hidden sm:block text-right text-[11px] font-mono tracking-wider text-[#A1A1AA] uppercase">
          AI &amp; SOFTWARE ENG.
        </span>
      </div>
    </section>
  )
}
