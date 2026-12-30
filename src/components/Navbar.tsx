import Link from "next/link"

import { navLinks, profile } from "@/data/portfolio"

export function Navbar() {
  return (
    <header className="w-full bg-[#FFFFFF]">
      <div className="h-20 flex items-center justify-between max-w-[960px] w-full mx-auto px-6 gap-4">
        <Link href="/" className="font-bold text-lg tracking-tight text-[#111111] whitespace-nowrap">
          {profile.brand}
        </Link>
        <nav aria-label="Primary" className="flex items-center gap-5 sm:gap-8">
          {navLinks.map((l) => (
            <Link
              key={l.label}
              href={l.href}
              className="text-sm font-medium text-[#6B7280] hover:text-[#111111] whitespace-nowrap transition-colors duration-150"
            >
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}
