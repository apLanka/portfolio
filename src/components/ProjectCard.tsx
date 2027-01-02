import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

import type { Project } from "@/data/portfolio"

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link href={`/work/${project.slug}`} className="group flex flex-col">
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-surface ring-1 ring-line transition-colors duration-200 group-hover:ring-accent/60">
        <Image
          src={project.image}
          alt={`${project.title} preview`}
          fill
          sizes="(min-width: 768px) 340px, 100vw"
          className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.025]"
        />
      </div>

      <div className="mt-4 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h3 className="text-xl font-semibold tracking-[-0.025em] text-ink">
            {project.title}
          </h3>
          <p className="mt-0.5 font-mono text-xs text-muted">
            {project.category} · {project.year}
          </p>
        </div>

        <ArrowUpRight
          aria-hidden
          className="mt-1 size-5 shrink-0 text-muted transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
        />
      </div>

      <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-body">{project.summary}</p>

      <p className="mt-3 font-mono text-[11px] text-muted">
        {project.stack.slice(0, 3).join(" · ")}
      </p>
    </Link>
  )
}
