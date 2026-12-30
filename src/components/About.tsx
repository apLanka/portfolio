import Image from "next/image"

import { experience, profile, projects } from "@/data/portfolio"

const excludedTools = new Set(["MIT License", "npm"])

const toolkit = Array.from(
  new Set([...profile.skills, ...projects.flatMap((p) => p.stack)]),
).filter((item) => !excludedTools.has(item))

export function About() {
  return (
    <section id="about" className="scroll-mt-20 border-t border-line py-16 sm:py-24">
      <div className="mb-10 flex flex-wrap items-baseline justify-between gap-4 sm:mb-12">
        <div className="flex items-baseline gap-4">
          <span className="font-mono text-xs text-muted">02 /</span>
          <h2 className="text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-[42px]">
            About{" "}
            <span className="font-serif text-[1.12em] font-normal italic">me</span>
          </h2>
        </div>
        <span className="font-mono text-xs text-muted">{profile.location}</span>
      </div>

      <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-12">
        <figure className="md:col-span-4">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-line/40 ring-1 ring-black/[0.06]">
            <Image
              src={profile.avatar}
              alt={profile.name}
              fill
              sizes="(min-width: 768px) 340px, 100vw"
              className="object-cover object-top"
            />
          </div>
          <figcaption className="mt-3 flex items-baseline justify-between gap-2 text-xs">
            <span className="font-medium text-ink">{profile.name}</span>
            <span className="font-mono text-muted">{profile.role}</span>
          </figcaption>
        </figure>

        <div className="md:col-span-8">
          <h3 className="text-2xl font-semibold leading-[1.15] tracking-[-0.03em] text-ink sm:text-[32px]">
            Engineer who cares about the{" "}
            <span className="font-serif text-[1.12em] font-normal italic">boring parts</span>.
          </h3>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-body sm:text-base">
            {profile.bio}
          </p>

          <div className="mt-10 border-t border-line pt-8">
            <div className="flex items-baseline justify-between gap-2">
              <h4 className="font-mono text-xs uppercase tracking-[0.12em] text-muted">
                Experience
              </h4>
              <span className="font-mono text-xs text-muted">2023 – 2027</span>
            </div>

            <ol className="mt-5 divide-y divide-line">
              {experience.map((item) => (
                <li
                  key={`${item.role}-${item.org}`}
                  className="flex flex-col gap-1 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-start sm:justify-between sm:gap-6"
                >
                  <div className="flex items-start gap-3">
                    <span
                      aria-hidden
                      className={`mt-2 size-2 shrink-0 rounded-full ${
                        item.current ? "bg-[#6d9e00] ring-4 ring-accent/45" : "bg-line"
                      }`}
                    />
                    <div>
                      <p className="text-sm font-semibold text-ink sm:text-[15px]">
                        {item.role}
                      </p>
                      <p className="text-sm text-body">{item.org}</p>
                      {item.note && <p className="mt-1 text-xs text-muted">{item.note}</p>}
                    </div>
                  </div>
                  <span className="shrink-0 pl-5 font-mono text-xs text-muted sm:pl-0 sm:pt-0.5">
                    {item.period}
                  </span>
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-10 border-t border-line pt-8">
            <h4 className="font-mono text-xs uppercase tracking-[0.12em] text-muted">
              Toolkit
            </h4>
            <p className="mt-3 font-mono text-xs leading-loose text-ink">
              {toolkit.join("  ·  ")}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
