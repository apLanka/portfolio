import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowUpRight, ChevronRight } from "lucide-react"

import { Pill } from "@/components/Pill"
import { projects } from "@/data/portfolio"

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const p = projects.find((x) => x.slug === slug)
  return p ? { title: p.title, description: p.summary } : {}
}

export default async function CaseStudy({ params }: Props) {
  const { slug } = await params
  const p = projects.find((x) => x.slug === slug)
  if (!p) notFound()

  return (
    <article>
      <section className="w-full bg-white">
        <div className="max-w-[960px] mx-auto px-6 pt-10 pb-14">
          <Link
            href="/#projects"
            className="text-sm font-medium text-[#6B7280] transition-colors duration-150 hover:text-[#111111]"
          >
            ← Back to projects
          </Link>
          <div className="mt-6 flex flex-wrap gap-2">
            <Pill tone="indigo">{p.category}</Pill>
            <Pill tone="purple">{p.type}</Pill>
            <Pill tone="rose">{p.year}</Pill>
          </div>
          <h1 className="mt-4 text-4xl md:text-[48px] font-bold tracking-[-0.03em] leading-[1.15] text-[#111111]">
            {p.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base sm:text-lg leading-relaxed text-[#6B7280]">
            {p.overview}
          </p>
        </div>
      </section>

      <div className="w-full bg-[#F6F6F6] rounded-t-[32px] md:rounded-t-[44px] border-t border-[#EFEFEF] py-12">
        <div className="max-w-[960px] mx-auto px-6 flex flex-col gap-6">
          <div className="rounded-[24px] border border-[#ECECEC] bg-white p-4 sm:p-5">
            <div className="relative aspect-[16/10] w-full rounded-[16px] overflow-hidden bg-[#F3F4F6]">
              <Image
                src={p.image}
                alt={`${p.title} abstract preview`}
                fill
                priority
                sizes="(max-width: 960px) 100vw, 880px"
                className="object-cover"
              />
            </div>
          </div>

          <section className="rounded-[24px] border border-[#ECECEC] bg-white p-6 sm:p-8">
            <h2 className="text-xl font-bold tracking-[-0.02em] text-[#111111]">
              Architecture flow
            </h2>
            <ol className="mt-5 flex flex-col gap-3 md:flex-row md:flex-wrap md:items-center">
              {p.architecture.map((step, i) => (
                <li key={step} className="flex items-center gap-3">
                  <span className="rounded-xl border border-[#ECECEC] bg-[#FAFAFA] px-4 py-2.5 text-sm font-medium text-[#111111]">
                    {step}
                  </span>
                  {i < p.architecture.length - 1 && (
                    <ChevronRight className="hidden size-4 text-[#9CA3AF] md:block" aria-hidden />
                  )}
                </li>
              ))}
            </ol>
          </section>

          <section className="rounded-[24px] border border-[#ECECEC] bg-white p-6 sm:p-8">
            <h2 className="text-xl font-bold tracking-[-0.02em] text-[#111111]">Key decisions</h2>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {p.decisions.map((d) => (
                <div key={d.title} className="rounded-2xl border border-[#ECECEC] bg-[#FAFAFA] p-5">
                  <h3 className="text-sm font-semibold text-[#111111]">{d.title}</h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-[#6B7280]">{d.body}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-2">
              {p.stack.map((s) => (
                <Pill key={s} tone="gray">
                  {s}
                </Pill>
              ))}
            </div>
            {p.links.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-3">
                {p.links.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tactile-badge inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-medium text-white transition-opacity duration-150 hover:opacity-90"
                  >
                    {l.label} <ArrowUpRight className="size-4" aria-hidden />
                  </a>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </article>
  )
}
