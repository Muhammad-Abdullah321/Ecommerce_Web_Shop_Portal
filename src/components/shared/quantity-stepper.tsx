import { Button } from "@/components/ui/button"

type QuantityStepperProps = {
  value: number
  min?: number
  max: number
  disabled?: boolean
  onChange: (value: number) => void
}

export function QuantityStepper({
  value,
  min = 1,
  max,
  disabled = false,
  onChange,
}: QuantityStepperProps) {
  const canDecrease = !disabled && value > min
  const canIncrease = !disabled && value < max

  return (
    <div className="inline-flex h-10 w-fit items-center rounded-[6px] border border-border bg-card">
      <Button
        type="button"
        variant="ghost"
        size="icon"
        className="rounded-none"
        disabled={!canDecrease}
        aria-label="Decrease quantity"
        onClick={() => onChange(value - 1)}
      >
        −
      </Button>
      <span className="min-w-10 text-center text-sm tabular-nums" aria-live="polite">
        {value}
      </span>
      <Button
        type="button"
        variant="ghost"
        size="icon"
        className="rounded-none"
        disabled={!canIncrease}
        aria-label="Increase quantity"
        onClick={() => onChange(value + 1)}
      >
        +
      </Button>
    </div>
  )
}
