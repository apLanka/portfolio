import { PenLine } from "lucide-react"

import { writing } from "@/data/portfolio"
import { Pill, TactileBadge } from "./Pill"

export function WritingList() {
  return (
    <section id="writing" className="scroll-mt-8 max-w-[960px] mx-auto px-6 py-6">
      <div className="rounded-[24px] border border-[#ECECEC] bg-white p-6 sm:p-7">
        <div className="flex items-center gap-3">
          <TactileBadge size="sm">
            <PenLine className="w-4 h-4" strokeWidth={1.8} aria-hidden />
          </TactileBadge>
          <h2 className="text-xl font-bold tracking-[-0.02em] text-[#111111]">Writing</h2>
        </div>

        <ul className="mt-4 divide-y divide-[#F0F0F0]">
          {writing.map((w) => (
            <li key={w.title}>
              <a
                href={w.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4 py-4 last:pb-1 text-[#111111] transition-colors duration-150 hover:text-[#4F46E5] group"
              >
                <span className="text-[14.5px] font-medium leading-snug group-hover:underline underline-offset-4">
                  {w.title}
                </span>
                <span className="shrink-0">
                  <Pill tone="gray">{w.date}</Pill>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
