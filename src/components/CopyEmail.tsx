"use client"

import { Check, Copy } from "lucide-react"
import { useEffect, useRef, useState } from "react"

import { profile } from "@/data/portfolio"

type CopyEmailProps = {
  className?: string
  iconOnly?: boolean
}

export function CopyEmail({ className = "", iconOnly = false }: CopyEmailProps) {
  const [copied, setCopied] = useState(false)
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
    }
  }, [])

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
      timeoutRef.current = setTimeout(() => setCopied(false), 1600)
    } catch {
      setCopied(false)
    }
  }

  if (iconOnly) {
    return (
      <button
        type="button"
        onClick={handleCopy}
        aria-live="polite"
        aria-label={copied ? "Email copied" : "Copy email address"}
        title={copied ? "Copied" : "Copy email"}
        className={`inline-flex cursor-pointer items-center justify-center text-muted transition-colors duration-200 hover:text-pill-ink ${className}`}
      >
        {copied ? (
          <Check className="size-3.5 text-accent" aria-hidden />
        ) : (
          <Copy className="size-3.5" aria-hidden />
        )}
      </button>
    )
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-live="polite"
      className={`inline-flex cursor-pointer items-center gap-2 border-b border-line pb-0.5 text-sm font-medium text-ink transition-colors duration-200 hover:border-accent ${className}`}
    >
      {copied ? (
        <>
          <Check className="size-3.5" aria-hidden />
          <span>Copied email</span>
        </>
      ) : (
        <>
          <Copy className="size-3.5 text-muted" aria-hidden />
          <span>{profile.email}</span>
        </>
      )}
    </button>
  )
}
