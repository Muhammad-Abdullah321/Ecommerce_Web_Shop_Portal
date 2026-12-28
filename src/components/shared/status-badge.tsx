import { Badge } from "@/components/ui/badge"

const tones: Record<string, string> = {
  PENDING: "border-warning/30 bg-warning/10 text-warning",
  CONFIRMED: "border-border bg-muted text-foreground",
  PROCESSING: "border-border bg-muted text-foreground",
  SHIPPED: "border-border bg-muted text-foreground",
  DELIVERED: "border-success/30 bg-success/10 text-success",
  CANCELLED: "border-destructive/30 bg-destructive/10 text-destructive",
  PAID: "border-success/30 bg-success/10 text-success",
  FAILED: "border-destructive/30 bg-destructive/10 text-destructive",
}

export function StatusBadge({ value }: { value: string }) {
  return (
    <Badge variant="outline" className={`rounded-[6px] ${tones[value] ?? ""}`}>
      {value}
    </Badge>
  )
}
