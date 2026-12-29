import { cn } from "@/lib/utils"

export function StoreMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={cn("size-8 shrink-0", className)}>
      <rect width="32" height="32" rx="6" fill="#111111" />
      <path
        d="M10 13.5h12l-1.1 10.2A2 2 0 0 1 18.9 25.5h-5.8a2 2 0 0 1-2-1.8L10 13.5Z"
        fill="none"
        stroke="#ffffff"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path
        d="M13 13.5V11.4a3 3 0 0 1 6 0v2.1"
        fill="none"
        stroke="#ffffff"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function StoreLogo({ className, markClassName }: { className?: string; markClassName?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <StoreMark className={markClassName} />
      <span className="font-heading text-2xl leading-none">OrderDine</span>
    </span>
  )
}
