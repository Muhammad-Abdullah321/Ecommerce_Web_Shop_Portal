import type { ReactNode } from "react"
import { cn } from "cn"

export function PageContainer({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("mx-auto w-full max-w-[1440px] px-5 md:px-12 lg:px-16", className)}>
      {children}
    </div>
  )
}
