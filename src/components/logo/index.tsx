import React from "react"

// Vector redraw of the Trusty Holding mark (framed "T" + wordmark).
export default function Logo({ variant = "dark", showTagline = false, className = "" }: { variant?: "dark" | "light"; showTagline?: boolean; className?: string }) {
  const word = variant === "light" ? "#FFFFFF" : "rgb(var(--c-fg))"
  const sub = variant === "light" ? "rgba(255,255,255,.65)" : "#5B6B7F"
  return (
    <span className={`inline-flex items-center gap-3 ${className}`} dir="ltr">
      <svg width="34" height="42" viewBox="0 0 34 42" aria-hidden="true">
        <rect x="1" y="1" width="32" height="40" fill="none" stroke="#2BA6C9" strokeWidth="1.6" />
        <rect x="3.6" y="3.6" width="26.8" height="34.8" fill="none" stroke="#2BA6C9" strokeWidth=".8" opacity=".7" />
        <path d="M8 9h18v5.4h-6.1V33h-5.8V14.4H8z" fill="#2BA6C9" />
      </svg>
      <span className="flex flex-col whitespace-nowrap leading-none">
        <span style={{ color: word, fontFamily: "Sora, sans-serif", fontWeight: 700, letterSpacing: ".18em", fontSize: "clamp(13px, 3.6vw, 15px)" }}>TRUSTY HOLDING</span>
        <span className="hidden sm:block" style={{ color: sub, fontSize: 10.5, letterSpacing: ".28em", marginTop: 5, fontWeight: 500 }}>
          {showTagline ? "TRUST IS THE KEY" : "TRADE · FREIGHT · PROJECTS"}
        </span>
      </span>
    </span>
  )
}
