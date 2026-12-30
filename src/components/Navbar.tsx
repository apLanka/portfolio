import Link from "next/link"

import { navLinks, profile } from "@/data/portfolio"

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-canvas/85 backdrop-blur-md">
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 max-w-[1080px] items-center justify-between gap-6 px-5 sm:px-8"
      >
        <Link
          href="/"
          className="inline-flex shrink-0 items-baseline text-[17px] font-semibold tracking-[-0.03em] text-ink"
        >
          {profile.brand}
          <span className="font-serif text-[22px] italic leading-none text-ink">.</span>
        </Link>

        <ul className="flex items-center gap-5 sm:gap-8">
          {navLinks.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="text-sm text-body transition-colors duration-200 hover:text-ink"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
