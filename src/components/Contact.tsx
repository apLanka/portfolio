import { ArrowUpRight } from "lucide-react"

import { CopyEmail } from "@/components/CopyEmail"
import { socialIcon } from "@/components/ui/Icons"
import { profile, socials } from "@/data/portfolio"

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-20 border-t border-line py-16 sm:py-24">
      <div className="flex items-baseline gap-4">
        <span className="font-mono text-xs text-muted">04 /</span>
        <span className="font-mono text-xs uppercase tracking-[0.12em] text-muted">
          Contact
        </span>
      </div>

      <h2 className="mt-6 max-w-[16ch] text-[clamp(2.4rem,5.8vw,4.6rem)] font-semibold leading-[1.03] tracking-[-0.04em] text-ink">
        Have an idea? Let&apos;s make it{" "}
        <span className="font-serif text-[1.08em] font-normal italic underline decoration-accent decoration-4 underline-offset-8">
          real
        </span>
        .
      </h2>

      <p className="mt-6 max-w-lg text-base leading-relaxed text-body">
        Open to interesting freelance projects, AI engineering roles, and building production
        systems that last.
      </p>

      <div className="mt-9 flex flex-wrap items-center gap-6">
        <a
          href={`mailto:${profile.email}`}
          className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-white transition-colors duration-200 hover:bg-ink/85"
        >
          Email me
          <ArrowUpRight className="size-4" aria-hidden />
        </a>
        <CopyEmail />
      </div>

      <ul
        className="mt-12 flex flex-wrap items-center gap-6"
        aria-label="Social links"
      >
        {socials.map((social) => (
          <li key={social.label}>
            <a
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 text-sm text-body transition-colors duration-200 hover:text-ink"
            >
              {socialIcon(social.label, "size-4 text-muted transition-colors group-hover:text-ink")}
              <span>{social.label}</span>
              <ArrowUpRight
                aria-hidden
                className="size-3.5 text-muted transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink"
              />
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
