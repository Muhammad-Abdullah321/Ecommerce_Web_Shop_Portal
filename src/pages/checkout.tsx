import { useState, type FormEvent } from "react"
import { useNavigate } from "react-router"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Field } from "@/components/shared/field"
import { NativeSelect } from "@/components/shared/native-select"
import { PageContainer } from "@/components/shared/page-container"
import { api, ApiError } from "@/lib/api"

export function CheckoutPage() {
  const navigate = useNavigate()
  const [shippingAddress, setShippingAddress] = useState("")
  const [paymentMethod, setPaymentMethod] = useState<"COD" | "STRIPE">("COD")
  const [error, setError] = useState("")
  const [submitting, setSubmitting] = useState(false)

  async function onSubmit(event: FormEvent) {
    event.preventDefault()
    setSubmitting(true)
    setError("")
    try {
      const order = await api<{ id: string }>("/api/orders/place-order", {
        method: "POST",
        body: JSON.stringify({ shippingAddress, paymentMethod }),
      })
      if (paymentMethod === "STRIPE") {
        const session = await api<{ checkoutUrl: string }>("/api/payments/checkout", {
          method: "POST",
          body: JSON.stringify({ orderId: order.id }),
        })
        window.location.href = session.checkoutUrl
        return
      }
      navigate(`/orders/${order.id}`)
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Unable to place the order.")
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <PageContainer className="py-12">
      <h1 className="text-4xl">Checkout</h1>
      <form onSubmit={onSubmit} className="mt-8 grid max-w-xl gap-4 rounded-[14px] border border-border bg-card p-6">
        <Field label="Shipping address" htmlFor="address">
          <Textarea id="address" value={shippingAddress} onChange={(event) => setShippingAddress(event.target.value)} required minLength={5} />
        </Field>
        <Field label="Payment method" htmlFor="payment">
          <NativeSelect id="payment" value={paymentMethod} onChange={(event) => setPaymentMethod(event.target.value as "COD" | "STRIPE")}>
            <option value="COD">Cash on delivery</option>
            <option value="STRIPE">Stripe</option>
          </NativeSelect>
        </Field>
        {error ? <p className="text-sm text-destructive">{error}</p> : null}
        <Button type="submit" disabled={submitting}>{submitting ? "Placing order…" : "Place order"}</Button>
      </form>
    </PageContainer>
  )
}
