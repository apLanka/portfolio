import Image from "next/image"

import { profile } from "@/data/portfolio"

export function Hero() {
  return (
    <section className="min-h-[calc(90vh-5rem)] md:min-h-[calc(100vh-5rem)] flex flex-col bg-[#FFFFFF]">
      <div className="flex-1 flex items-center justify-center max-w-[960px] w-full mx-auto px-6 pb-20">
        <h1 className="text-4xl sm:text-5xl md:text-[46px] lg:text-[56px] font-bold tracking-[-0.035em] leading-[1.3] text-[#111111]">
          <span className="block lg:whitespace-nowrap">
            <span className="text-[#9CA3AF] font-normal">Hey, I&apos;m</span>{" "}
            <Image
              src="/images/pasindu.jpg"
              alt={profile.name}
              width={56}
              height={56}
              priority
              className="inline-block w-12 h-12 md:w-14 md:h-14 rounded-[14px] object-cover object-top border border-[#E5E7EB] shadow-sm align-middle mx-1.5 -mt-1 animate-float-photo hover:scale-105 hover:shadow-md transition-all duration-300"
            />{" "}
            <span className="text-[#111111]">Pasindu Lanka</span>
          </span>
          <span className="block mt-1 lg:whitespace-nowrap">
            <span className="text-[#9CA3AF] font-normal">I build</span>{" "}
            <span className="whitespace-nowrap">
              <Image
                src="/images/icon-ai.png"
                alt=""
                width={56}
                height={56}
                priority
                className="inline-block w-12 h-12 md:w-14 md:h-14 align-middle mx-1.5 -mt-1 animate-float-ai hover:scale-110 hover:drop-shadow-[0_8px_14px_rgba(37,99,235,0.18)] transition-all duration-300"
              />
              <span className="text-[#111111]">AI Systems,</span>
            </span>{" "}
            <span className="whitespace-nowrap">
              <Image
                src="/images/icon-terminal.png"
                alt=""
                width={56}
                height={56}
                priority
                className="inline-block w-12 h-12 md:w-14 md:h-14 align-middle mx-1.5 -mt-1 animate-float-term hover:scale-110 hover:drop-shadow-[0_8px_14px_rgba(17,17,17,0.22)] transition-all duration-300"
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
                width={56}
                height={56}
                priority
                className="inline-block w-12 h-12 md:w-14 md:h-14 align-middle mx-1.5 -mt-1 animate-float-flow hover:scale-110 hover:drop-shadow-[0_8px_14px_rgba(37,99,235,0.18)] transition-all duration-300"
              />
              <span className="text-[#111111]">Agentic Workflows.</span>
            </span>
          </span>
        </h1>
      </div>
    </section>
  )
}
