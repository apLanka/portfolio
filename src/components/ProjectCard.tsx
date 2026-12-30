import Image from "next/image"
import Link from "next/link"

import type { Project } from "@/data/portfolio"
import { Pill } from "./Pill"

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/work/${project.slug}`}
      className="group flex flex-col rounded-[24px] border border-[#ECECEC] bg-white p-5 transition-colors duration-150 hover:border-[#D4D4D8]"
    >
      <div className="flex flex-wrap gap-2 mb-4">
        <Pill tone="indigo">{project.category}</Pill>
        <Pill tone="purple">{project.type}</Pill>
        <Pill tone="rose">{project.year}</Pill>
      </div>
      <div className="relative aspect-[16/10] w-full rounded-[16px] overflow-hidden mb-5 bg-[#F3F4F6]">
        <Image
          src={project.image}
          alt={`${project.title} abstract preview`}
          fill
          sizes="(max-width: 768px) 100vw, 440px"
          className="object-cover transition-transform duration-150 group-hover:scale-[1.015]"
        />
      </div>
      <h3 className="text-xl font-bold text-[#111111] tracking-[-0.02em] group-hover:underline decoration-1 underline-offset-4">
        {project.title}
      </h3>
      <p className="mt-2 line-clamp-3 text-[13.5px] leading-relaxed text-[#6B7280]">{project.summary}</p>
    </Link>
  )
}
