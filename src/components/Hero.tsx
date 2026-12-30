import Image from "next/image"
import Link from "next/link"
import { ArrowDown, Cpu, MapPin } from "lucide-react"

import { CopyEmail } from "@/components/CopyEmail"
import { profile } from "@/data/portfolio"

export function Hero() {
  return (
    <section id="top" className="pb-16 pt-12 sm:pb-24 sm:pt-20">
      <div
        className="animate-fade-up flex flex-wrap items-center justify-between gap-3"
        style={{ animationDelay: "0ms" }}
      >
        {profile.available && (
          <span className="inline-flex items-center gap-2 font-mono text-xs text-ink">
            <span className="relative flex size-2" aria-hidden>
              <span className="absolute inline-flex size-full rounded-full bg-accent opacity-80 ring-2 ring-accent/50" />
              <span className="relative inline-flex size-2 rounded-full bg-[#6d9e00]" />
            </span>
            Available for work
          </span>
        )}

        <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted">
          <MapPin className="size-3.5" aria-hidden />
          {profile.location}
        </span>
      </div>

      <h1
        className="animate-fade-up mt-8 max-w-[18ch] text-[clamp(2.45rem,6.2vw,4.9rem)] font-semibold leading-[1.04] tracking-[-0.04em] text-ink sm:mt-12 sm:max-w-[19ch]"
        style={{ animationDelay: "70ms" }}
      >
        Hi, I&apos;m{" "}
        <span className="mx-0.5 inline-block h-[0.96em] w-[1.12em] -rotate-3 overflow-hidden rounded-full border-2 border-canvas bg-canvas align-[-0.14em] ring-1 ring-black/10 transition-transform duration-200 hover:rotate-0">
          <Image
            src={profile.avatar}
            alt={profile.name}
            width={160}
            height={160}
            priority
            className="size-full object-cover object-top"
          />
        </span>{" "}
        {profile.firstName} — an AI engineer{" "}
        <span className="mx-0.5 inline-flex items-center gap-[0.28em] rounded-full border border-line bg-white/70 px-[0.42em] py-[0.12em] align-[0.1em] text-[0.33em] font-medium leading-none tracking-[-0.01em] text-ink whitespace-nowrap">
          <Cpu className="size-[1.05em] text-ink" aria-hidden />
          LLM · Agents
        </span>{" "}
        building systems that{" "}
        <span className="font-serif text-[1.08em] font-normal italic tracking-[-0.01em]">
          stay reliable
        </span>
        .
      </h1>

      <p
        className="animate-fade-up mt-7 max-w-xl text-base leading-relaxed text-body sm:mt-8 sm:text-[17px]"
        style={{ animationDelay: "140ms" }}
      >
        {profile.subtitle}
      </p>

      <div
        className="animate-fade-up mt-9 flex flex-wrap items-center gap-6"
        style={{ animationDelay: "210ms" }}
      >
        <Link
          href="#projects"
          className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-white transition-colors duration-200 hover:bg-ink/85"
        >
          View my work
          <ArrowDown className="size-4" aria-hidden />
        </Link>
        <CopyEmail />
      </div>

      <p
        className="animate-fade-up mt-10 font-mono text-xs text-muted"
        style={{ animationDelay: "280ms" }}
      >
        {profile.skills.join("  ·  ")}
      </p>
    </section>
  )
}
