import { Reveal } from "@/components/Reveal"
import { educationAndCerts } from "@/data/portfolio"

export function Education() {
  return (
    <section id="education" className="scroll-mt-20 border-t border-line py-16 sm:py-24">
      <Reveal className="mb-10 flex flex-wrap items-baseline justify-between gap-4 sm:mb-12">
        <div className="flex items-baseline gap-4">
          <span className="font-mono text-xs text-muted">04 /</span>
          <h2 className="text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-[42px]">
            Education &amp;{" "}
            <span className="font-serif text-[1.12em] font-normal italic">credentials</span>
          </h2>
        </div>
        <span className="font-mono text-xs text-muted">2023 – 2027</span>
      </Reveal>

      <Reveal delay={50}>
        <ol className="divide-y divide-line border-y border-line">
          {educationAndCerts.map((item) => (
            <li
              key={`${item.title}-${item.org}`}
              className="flex flex-col gap-1 py-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
            >
              <div>
                <p className="text-base font-semibold text-ink">{item.title}</p>
                <p className="text-sm text-body">{item.org}</p>
              </div>
              <span className="shrink-0 font-mono text-xs text-muted">{item.period}</span>
            </li>
          ))}
        </ol>
      </Reveal>
    </section>
  )
}
