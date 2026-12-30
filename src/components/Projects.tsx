import { Briefcase } from "lucide-react"

import { projects } from "@/data/portfolio"
import { TactileBadge } from "./Pill"
import { ProjectCard } from "./ProjectCard"

export function Projects() {
  return (
    <section id="projects" className="scroll-mt-8 max-w-[960px] mx-auto px-6 pt-16 pb-10">
      <div className="flex items-center gap-3.5">
        <TactileBadge>
          <Briefcase className="w-5 h-5" strokeWidth={1.8} aria-hidden />
        </TactileBadge>
        <h2 className="text-2xl md:text-[28px] font-bold tracking-[-0.025em] text-[#111111]">
          Meet some of my Works
        </h2>
      </div>
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </div>
    </section>
  )
}
