export function TerminalMark({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <rect width="100" height="100" rx="18" fill="#000000" stroke="#22c55e" strokeOpacity="0.35" strokeWidth="4" />
      <path
        d="M24 30 L46 48 L24 66"
        fill="none"
        stroke="#22c55e"
        strokeWidth="11"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="56" y="58" width="26" height="11" rx="5.5" fill="#22c55e" />
    </svg>
  )
}
