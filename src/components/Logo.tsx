export function Mark({ className = 'size-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden>
      <rect width="64" height="64" rx="14" fill="#0b5b3e" />
      <path d="M8 47h9V29.5L32 16l15 13.5V35" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M47 42.5c3.6 4.4 5 6.3 5 8.3a5 5 0 0 1-10 0c0-2 1.4-3.9 5-8.3Z" fill="#9fd6ee" />
    </svg>
  )
}
export function Logo() {
  return (
    <span className="inline-flex items-center gap-2.5 text-[1.45rem] font-extrabold tracking-[-0.035em] [font-stretch:112%]">
      <Mark />Ridgemain
    </span>
  )
}
