import { profile, socials } from "@/data/portfolio"

export function Footer() {
  return (
    <footer id="contact" className="w-full bg-[#F6F6F6] scroll-mt-8">
      <div className="max-w-[960px] mx-auto px-6 py-10">
        <div className="border-t border-[#E6E6E6] pt-8 flex flex-col gap-4 text-sm text-[#6B7280] md:flex-row md:items-center md:justify-between">
          <span>© 2026 {profile.name}</span>
          <a
            href={`mailto:${profile.email}`}
            className="transition-colors duration-150 hover:text-[#111111]"
          >
            {profile.email}
          </a>
          <div className="flex items-center gap-5">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors duration-150 hover:text-[#111111]"
              >
                {s.label}
              </a>
            ))}
          </div>
          <a href="#top" className="transition-colors duration-150 hover:text-[#111111]">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  )
}
