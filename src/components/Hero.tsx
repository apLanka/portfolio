import Image from "next/image"
import { ArrowDown } from "lucide-react"

import { profile } from "@/data/portfolio"

export function Hero() {
  return (
    <section className="relative overflow-hidden min-h-[calc(90vh-5rem)] md:min-h-[calc(100vh-5rem)] flex flex-col bg-[#FFFFFF]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#E2E8F0_1px,transparent_1px)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_45%,#000_35%,transparent_100%)]"
      />

      <div className="relative z-10 flex-1 flex items-center justify-center max-w-[1000px] w-full mx-auto px-6 pb-8">
        <h1 className="text-4xl sm:text-5xl md:text-[46px] lg:text-[56px] font-bold tracking-[-0.035em] leading-[1.35] text-[#111111]">
          <span className="block lg:whitespace-nowrap">
            <span className="text-[#9CA3AF] font-normal">Hey, I&apos;m</span>{" "}
            <Image
              src="/images/pasindu.jpg"
              alt={profile.name}
              width={64}
              height={64}
              priority
              className="inline-block w-13 h-13 md:w-16 md:h-16 rounded-[16px] object-cover object-top border border-[#E5E7EB] shadow-sm align-middle mx-2 -mt-1 animate-float-photo hover:scale-105 hover:shadow-md transition-all duration-300"
            />{" "}
            <span className="text-[#111111]">Pasindu Lanka</span>
          </span>
          <span className="block mt-1 lg:whitespace-nowrap">
            <span className="text-[#9CA3AF] font-normal">I build</span>{" "}
            <span className="whitespace-nowrap">
              <Image
                src="/images/icon-ai.png"
                alt=""
                width={64}
                height={64}
                priority
                className="inline-block w-13 h-13 md:w-16 md:h-16 object-contain align-middle mx-2 -mt-1 animate-float-ai hover:scale-110 hover:drop-shadow-[0_8px_14px_rgba(37,99,235,0.18)] transition-all duration-300"
              />
              <span className="text-[#111111]">AI Systems,</span>
            </span>{" "}
            <span className="whitespace-nowrap">
              <Image
                src="/images/icon-terminal.png"
                alt=""
                width={64}
                height={64}
                priority
                className="inline-block w-13 h-13 md:w-16 md:h-16 object-contain align-middle mx-2 -mt-1 animate-float-term hover:scale-110 hover:drop-shadow-[0_8px_14px_rgba(17,17,17,0.22)] transition-all duration-300"
              />
              <span className="text-[#111111]">Software</span>
            </span>
          </span>
          <span className="block mt-1 lg:whitespace-nowrap">
            <span className="text-[#9CA3AF] font-normal">&amp;</span>{" "}
            <span className="whitespace-nowrap">
              <Image
                src="/images/icon-workflow.png"
                alt=""
                width={64}
                height={64}
                priority
                className="inline-block w-13 h-13 md:w-16 md:h-16 object-contain align-middle mx-2 -mt-1 animate-float-flow hover:scale-110 hover:drop-shadow-[0_8px_14px_rgba(37,99,235,0.18)] transition-all duration-300"
              />
              <span className="text-[#111111]">
                Agentic Workflows<span className="text-[#0284C7]">.</span>
              </span>
            </span>
          </span>
        </h1>
      </div>

      <div className="relative z-10 pb-8 flex justify-center">
        <a
          href="#projects"
          className="inline-flex items-center gap-1.5 text-xs text-[#9CA3AF] tracking-wide transition-colors duration-150 hover:text-[#52525B]"
        >
          Scroll to view work
          <ArrowDown className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden />
        </a>
      </div>
    </section>
  )
}
