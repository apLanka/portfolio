import Link from "next/link"

export default function NotFound() {
  return (
    <section className="max-w-[960px] mx-auto px-6 py-24 text-center">
      <h1 className="text-4xl font-bold tracking-[-0.03em] text-[#111111]">Page not found</h1>
      <p className="mt-3 text-sm text-[#6B7280]">The page you are looking for does not exist.</p>
      <Link
        href="/"
        className="mt-6 inline-block text-sm font-medium text-[#111111] hover:underline underline-offset-4"
      >
        ← Back home
      </Link>
    </section>
  )
}
