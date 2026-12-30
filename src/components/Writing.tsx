import { ArrowUpRight } from "lucide-react"

import { writing } from "@/data/portfolio"

function formatMonth(value: string) {
  const [year, month] = value.split("-").map(Number)
  if (!year || !month) return value
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(year, month - 1, 1)))
}

export function Writing() {
  return (
    <section id="writing" className="scroll-mt-20 border-t border-line py-16 sm:py-24">
      <div className="mb-10 flex flex-wrap items-baseline justify-between gap-4 sm:mb-12">
        <div className="flex items-baseline gap-4">
          <span className="font-mono text-xs text-muted">03 /</span>
          <h2 className="text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-[42px]">
            Notes on{" "}
            <span className="font-serif text-[1.12em] font-normal italic">building</span>
          </h2>
        </div>

        <a
          href="https://medium.com/@pasindulanka"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-mono text-xs text-body transition-colors duration-200 hover:text-ink"
        >
          Medium
          <ArrowUpRight className="size-3.5" aria-hidden />
        </a>
      </div>

      <ul className="divide-y divide-line border-y border-line">
        {writing.map((post) => (
          <li key={post.href}>
            <a
              href={post.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group -mx-3 flex flex-col gap-1.5 rounded-lg px-3 py-5 transition-colors duration-200 hover:bg-black/[0.025] sm:flex-row sm:items-center sm:justify-between sm:gap-6"
            >
              <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-8">
                <time
                  dateTime={post.date}
                  className="w-24 shrink-0 font-mono text-xs text-muted"
                >
                  {formatMonth(post.date)}
                </time>
                <span className="text-base font-medium text-ink sm:text-[17px]">
                  {post.title}
                </span>
              </div>
              <ArrowUpRight
                aria-hidden
                className="hidden size-4 shrink-0 text-muted transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink sm:block"
              />
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
