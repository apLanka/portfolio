import Link from "next/link"
import { ArrowLeft } from "lucide-react"

export default function NotFound() {
  return (
    <section className="flex min-h-[65vh] flex-col items-start justify-center py-24">
      <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">Error / 404</p>
      <h1 className="mt-3 font-serif text-[clamp(5rem,18vw,9rem)] italic leading-none text-ink">
        404
      </h1>
      <p className="mt-4 max-w-sm text-sm text-body">
        This page doesn&apos;t exist or may have been moved.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-ink underline decoration-line underline-offset-4 transition-colors duration-200 hover:decoration-ink"
      >
        <ArrowLeft className="size-4" aria-hidden />
        Back home
      </Link>
    </section>
  )
}
