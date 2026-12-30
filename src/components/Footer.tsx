import Link from "next/link"
import { ArrowUp } from "lucide-react"

import { profile } from "@/data/portfolio"

export function Footer() {
  return (
    <footer className="mx-auto w-full max-w-[1080px] px-5 sm:px-8">
      <div className="flex flex-col items-start justify-between gap-3 border-t border-line py-8 text-xs text-muted sm:flex-row sm:items-center">
        <p>
          © 2026 {profile.name}
          <span className="mx-2 text-line">·</span>
          Built with Next.js
        </p>
        <Link
          href="#top"
          className="inline-flex items-center gap-1.5 font-mono transition-colors duration-200 hover:text-ink"
        >
          Back to top
          <ArrowUp className="size-3.5" aria-hidden />
        </Link>
      </div>
    </footer>
  )
}
