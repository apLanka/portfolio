import Image from "next/image"
import { MessageCircle } from "lucide-react"

import { experience, profile } from "@/data/portfolio"
import { Pill } from "./Pill"

export function AboutBento() {
  return (
    <section className="max-w-[960px] mx-auto px-6 py-6 grid grid-cols-1 md:grid-cols-2 gap-6">
      <div
        id="about"
        className="scroll-mt-8 rounded-[24px] border border-[#ECECEC] bg-white p-6 sm:p-7 flex flex-col justify-between"
      >
        <div>
          <div className="flex items-center gap-3.5">
            <Image
              src="/brand/avatar.png"
              alt={profile.name}
              width={44}
              height={44}
              className="w-11 h-11 rounded-full border border-[#ECECEC] object-cover"
            />
            <h2 className="text-xl font-bold tracking-[-0.02em] text-[#111111]">About</h2>
          </div>

          <p className="mt-4 text-[14.5px] leading-relaxed text-[#4B5563]">{profile.bio}</p>

          <a
            href={`mailto:${profile.email}`}
            className="mt-6 tactile-badge inline-flex w-fit items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-white transition-opacity duration-150 hover:opacity-90"
          >
            <MessageCircle className="w-4 h-4" strokeWidth={1.8} aria-hidden />
            Get in Touch
          </a>
        </div>

        <ul className="mt-6 flex flex-wrap gap-2">
          {profile.skills.map((s) => (
            <li
              key={s}
              className="rounded-lg border border-[#ECECEC] bg-[#FAFAFA] px-3 py-1.5 text-xs font-medium text-[#374151]"
            >
              {s}
            </li>
          ))}
        </ul>
      </div>

      <div
        id="experience"
        className="scroll-mt-8 rounded-[24px] border border-[#ECECEC] bg-white p-6 sm:p-7"
      >
        <h2 className="text-xl font-bold tracking-[-0.02em] text-[#111111]">
          Experience &amp; Credentials
        </h2>
        <ol className="mt-5 divide-y divide-[#F0F0F0]">
          {experience.map((item) => (
            <li key={item.role} className="flex items-start justify-between gap-4 py-4 first:pt-1 last:pb-1">
              <div className="min-w-0">
                <p className="text-sm font-semibold text-[#111111] leading-snug">{item.role}</p>
                <p className="text-xs text-[#6B7280] mt-0.5">{item.org}</p>
              </div>
              <div className="shrink-0 pt-0.5">
                <Pill tone={item.pill}>{item.period}</Pill>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
