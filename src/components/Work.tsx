import { ProjectCard } from "@/components/ProjectCard"
import { projects } from "@/data/portfolio"

export function Work() {
  return (
    <section id="projects" className="scroll-mt-20 border-t border-line py-16 sm:py-24">
      <div className="mb-10 flex flex-wrap items-baseline justify-between gap-4 sm:mb-12">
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
      </div>

      <div className="grid grid-cols-1 gap-x-7 gap-y-12 md:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </section>
  )
}
