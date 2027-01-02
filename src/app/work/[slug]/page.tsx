import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react"

import { Reveal } from "@/components/Reveal"
import { projects } from "@/data/portfolio"

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const project = projects.find((x) => x.slug === slug)
  return project ? { title: project.title, description: project.summary } : {}
}

export default async function CaseStudy({ params }: Props) {
  const { slug } = await params
  const index = projects.findIndex((x) => x.slug === slug)
  if (index === -1) notFound()

  const project = projects[index]
  const nextProject = projects[(index + 1) % projects.length]

  return (
    <article className="pb-8 pt-10 sm:pt-14">
      <Link
        href="/#projects"
        className="inline-flex items-center gap-2 font-mono text-xs text-muted transition-colors duration-200 hover:text-pill-ink"
      >
        <ArrowLeft className="size-3.5" aria-hidden />
        All work
      </Link>

      <header className="mt-8 pb-10 sm:pb-12">
        <p className="font-mono text-xs text-muted">
          {project.category} · {project.type} · {project.year}
        </p>
        <h1 className="mt-3 text-[clamp(2.6rem,6.5vw,4.75rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-ink">
          {project.title}
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-body sm:text-lg">
          {project.overview}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <p className="font-mono text-xs text-muted">{project.stack.join("  ·  ")}</p>

          {project.links.length > 0 && (
            <div className="flex flex-wrap gap-3">
              {project.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-canvas transition-colors duration-200 hover:bg-ink/85"
                >
                  {link.label}
                  <ArrowUpRight className="size-4" aria-hidden />
                </a>
              ))}
            </div>
          )}
        </div>
      </header>

      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl bg-surface ring-1 ring-line">
        <Image
          src={project.image}
          alt={`${project.title} screenshot`}
          fill
          priority
          sizes="(min-width: 1080px) 1016px, 100vw"
          className="object-cover"
        />
      </div>

      <Reveal>
        <section className="mt-14 border-t border-line py-12 sm:mt-16 sm:py-16">
          <div className="flex items-baseline gap-4">
            <span className="font-mono text-xs text-muted">01 /</span>
            <h2 className="text-2xl font-semibold tracking-[-0.03em] text-ink sm:text-3xl">
              Architecture{" "}
              <span className="font-serif text-[1.12em] font-normal italic">flow</span>
            </h2>
          </div>

          <ol className="relative mt-10 flex flex-col gap-5 md:flex-row md:items-stretch md:gap-0">
            {project.architecture.map((step, i) => (
              <li key={step} className="relative flex flex-1 items-center md:flex-col md:items-start">
                {i < project.architecture.length - 1 && (
                  <>
                    <span
                      aria-hidden
                      className="absolute left-[18px] top-9 h-[calc(100%+20px)] w-px bg-line md:hidden"
                    />
                    <span
                      aria-hidden
                      className="absolute left-9 right-0 top-[18px] hidden h-px bg-line md:block"
                    />
                  </>
                )}
                <div className="relative z-10 flex items-center gap-4 md:flex-col md:items-start md:gap-3 md:pr-4">
                  <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-line bg-surface font-mono text-xs font-medium text-pill-ink">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-sm font-medium leading-snug text-ink">{step}</span>
                </div>
              </li>
            ))}
          </ol>
        </section>
      </Reveal>

      <Reveal>
        <section className="border-t border-line py-12 sm:py-16">
          <div className="flex items-baseline gap-4">
            <span className="font-mono text-xs text-muted">02 /</span>
            <h2 className="text-2xl font-semibold tracking-[-0.03em] text-ink sm:text-3xl">
              Key{" "}
              <span className="font-serif text-[1.12em] font-normal italic">decisions</span>
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-12">
            {project.decisions.map((decision) => (
              <div key={decision.title} className="border-t border-line pt-5">
                <h3 className="text-base font-semibold tracking-[-0.02em] text-ink">
                  {decision.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-body">{decision.body}</p>
              </div>
            ))}
          </div>
        </section>
      </Reveal>

      <Reveal>
        <Link
          href={`/work/${nextProject.slug}`}
          className="group flex items-center justify-between gap-4 border-t border-line py-12 transition-colors duration-200 sm:py-14"
        >
          <div>
            <p className="font-mono text-xs text-muted">Next project</p>
            <p className="mt-2 text-2xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl">
              {nextProject.title}
            </p>
            <p className="mt-1 font-mono text-xs text-muted">
              {nextProject.category} · {nextProject.year}
            </p>
          </div>
          <ArrowRight
            aria-hidden
            className="size-6 shrink-0 text-muted transition-transform duration-200 group-hover:translate-x-1.5 group-hover:text-accent"
          />
        </Link>
      </Reveal>
    </article>
  )
}
