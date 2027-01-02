import Image from "next/image"
import { Cpu } from "lucide-react"

import { HeroParallax } from "@/components/HeroParallax"
import { profile } from "@/data/portfolio"

export function Hero() {
  return (
    <section
      id="top"
      className="flex min-h-[calc(100vh-65px)] min-h-[calc(100svh-65px)] flex-col justify-center pb-16 pt-8"
    >
      <HeroParallax>
        <h1 className="max-w-[18ch] text-[clamp(2.45rem,6.2vw,4.9rem)] font-semibold leading-[1.04] tracking-[-0.04em] text-ink sm:max-w-[19ch]">
          Hi, I&apos;m{" "}
          <span className="mx-0.5 inline-block h-[0.96em] w-[1.12em] -rotate-3 overflow-hidden rounded-full border-2 border-canvas bg-canvas align-[-0.14em] ring-1 ring-line transition-transform duration-200 hover:rotate-0">
            <Image
              src={profile.avatar}
              alt={profile.name}
              width={160}
              height={160}
              priority
              className="size-full object-cover object-top"
            />
          </span>{" "}
          {profile.name}, a software &amp; AI engineer{" "}
          <span className="mx-0.5 inline-flex items-center gap-[0.28em] rounded-full border border-line bg-pill-bg px-[0.42em] py-[0.12em] align-[0.1em] text-[0.33em] font-medium leading-none tracking-[-0.01em] text-pill-ink whitespace-nowrap">
            <Cpu className="size-[1.05em] text-pill-ink" aria-hidden />
            AI · Systems
          </span>{" "}
          building systems that{" "}
          <span className="font-serif text-[1.08em] font-normal italic tracking-[-0.01em]">
            stay reliable
          </span>
          .
        </h1>

        <p className="mt-7 max-w-xl text-base leading-relaxed text-body sm:mt-8 sm:text-[17px]">
          {profile.subtitle}
        </p>
      </HeroParallax>
    </section>
  )
}
