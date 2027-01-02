import { ProjectCard } from "@/components/ProjectCard"
import { Reveal } from "@/components/Reveal"
import { projects } from "@/data/portfolio"

export function Work() {
  return (
    <section id="projects" className="scroll-mt-20 border-t border-line py-16 sm:py-24">
      <Reveal className="mb-10 flex flex-wrap items-baseline justify-between gap-4 sm:mb-12">
        <div className="flex items-baseline gap-4">
          <span className="font-mono text-xs text-muted">01 /</span>
          <h2 className="text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-[42px]">
            Selected{" "}
            <span className="font-serif text-[1.12em] font-normal italic">work</span>
          </h2>
        </div>
        <span className="font-mono text-xs text-muted">
          ({String(projects.length).padStart(2, "0")})
        </span>
      </Reveal>

      <div className="grid grid-cols-1 gap-x-7 gap-y-12 md:grid-cols-3">
        {projects.map((project, index) => (
          <Reveal key={project.slug} delay={index * 60}>
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>
    </section>
  )
}
