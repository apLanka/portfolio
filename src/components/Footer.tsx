import Link from "next/link"
import { ArrowUp, ArrowUpRight } from "lucide-react"

import { CopyEmail } from "@/components/CopyEmail"
import { profile, socials } from "@/data/portfolio"

export function Footer() {
  return (
    <footer className="mx-auto w-full max-w-[1080px] px-5 sm:px-8">
      <div className="flex flex-col gap-5 border-t border-line py-10 sm:flex-row sm:items-center sm:justify-between">
        <div className="inline-flex items-center gap-2">
          <a
            href={`mailto:${profile.email}`}
            className="text-sm font-medium text-ink transition-colors duration-200 hover:text-pill-ink"
          >
            {profile.email}
          </a>
          <CopyEmail iconOnly />
        </div>

        <ul className="flex flex-wrap items-center gap-6" aria-label="Social links">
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
      </div>

      <div className="flex flex-col items-start justify-between gap-2 pb-8 text-xs text-muted sm:flex-row sm:items-center">
        <p>© 2027 {profile.brand}</p>
        <Link
          href="#top"
          className="inline-flex items-center gap-1.5 font-mono transition-colors duration-200 hover:text-pill-ink"
        >
          Back to top
          <ArrowUp className="size-3.5" aria-hidden />
        </Link>
      </div>
    </footer>
  )
}
