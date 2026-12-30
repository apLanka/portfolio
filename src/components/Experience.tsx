import { educationAndCerts, experience } from "@/data/portfolio"

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-20 border-t border-line py-16 sm:py-24">
      <div className="mb-10 flex flex-wrap items-baseline justify-between gap-4 sm:mb-12">
        <div className="flex items-baseline gap-4">
          <span className="font-mono text-xs text-muted">03 /</span>
          <h2 className="text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-[42px]">
            Experience
          </h2>
        </div>
        <span className="font-mono text-xs text-muted">2022 – Present</span>
      </div>

      <ol className="divide-y divide-line border-y border-line">
        {experience.map((item) => (
          <li
            key={`${item.role}-${item.org}`}
            className="flex flex-col gap-1 py-5 sm:flex-row sm:items-start sm:justify-between sm:gap-6"
          >
            <div className="flex items-start gap-3">
              <span
                aria-hidden
                className={`mt-2 size-2 shrink-0 rounded-full ${
                  item.current ? "bg-[#6d9e00] ring-4 ring-accent/45" : "bg-line"
                }`}
              />
              <div>
                <p className="text-base font-semibold text-ink">{item.role}</p>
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

      <div className="mt-14 border-t border-line pt-12">
        <div className="flex items-baseline justify-between gap-2">
          <h3 className="font-mono text-xs uppercase tracking-[0.12em] text-muted">
            Education &amp; Certifications
          </h3>
        </div>

        <ol className="mt-6 divide-y divide-line border-y border-line">
          {educationAndCerts.map((item) => (
            <li
              key={`${item.title}-${item.org}`}
              className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
            >
              <div>
                <p className="text-sm font-semibold text-ink sm:text-[15px]">{item.title}</p>
                <p className="text-sm text-body">{item.org}</p>
              </div>
              <span className="shrink-0 font-mono text-xs text-muted">{item.period}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
