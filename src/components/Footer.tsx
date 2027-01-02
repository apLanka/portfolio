import Link from "next/link"
import { ArrowUp, ArrowUpRight } from "lucide-react"

import { CopyEmail } from "@/components/CopyEmail"
import { SriLankaTime } from "@/components/SriLankaTime"
import { profile, socials } from "@/data/portfolio"

export function Footer() {
  return (
    <footer className="w-full overflow-hidden">
      <div className="mx-auto w-full max-w-[1080px] px-5 sm:px-8">
        <div className="flex flex-col gap-5 border-t border-line pb-6 pt-10 md:flex-row md:items-center md:justify-between">
          <div className="inline-flex items-center gap-2">
            <a
              href={`mailto:${profile.email}`}
              className="text-sm font-medium text-ink transition-colors duration-200 hover:text-pill-ink"
            >
              {profile.email}
            </a>
            <CopyEmail iconOnly />
          </div>

          <SriLankaTime />

          <div className="flex flex-wrap items-center gap-5 sm:gap-6">
            <ul className="flex flex-wrap items-center gap-5 sm:gap-6" aria-label="Social links">
              {socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1 text-sm text-body transition-colors duration-200 hover:text-pill-ink"
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight
                      aria-hidden
                      className="size-3.5 text-muted transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                    />
                  </a>
                </li>
              ))}
            </ul>

            <Link
              href="#top"
              className="inline-flex items-center gap-1.5 font-mono text-xs text-muted transition-colors duration-200 hover:text-pill-ink"
            >
              Back to top
              <ArrowUp className="size-3.5" aria-hidden />
            </Link>
          </div>
        </div>

        <p className="pb-4 font-mono text-[11px] text-muted">© 2027 {profile.name}</p>
      </div>

      <div className="w-full overflow-hidden px-3 text-center">
        <p
          aria-hidden="true"
          className="translate-y-[14%] select-none whitespace-nowrap text-[clamp(3.5rem,13vw,11rem)] font-semibold leading-[0.82] tracking-[-0.04em] text-[#f1ecfe] transition-colors duration-300 hover:text-accent dark:text-[#191624] dark:hover:text-accent"
        >
          {profile.name}
        </p>
      </div>
    </footer>
  )
}
