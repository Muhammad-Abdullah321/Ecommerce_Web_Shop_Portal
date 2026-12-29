import { useEffect, useState } from "react"
import { useParams } from "react-router"
import { Button } from "@/components/ui/button"
import { PageContainer } from "@/components/shared/page-container"
import { StatusBadge } from "@/components/shared/status-badge"
import { api, ApiError } from "@/lib/api"
import { formatDate, money } from "@/lib/format"

type Order = {
  id: string
  totalAmount: string | number
  shippingAddress: string
  status: string
  createdAt: string
  payment?: { status: string; method: string } | null
  items: { id: string; quantity: number; price: string | number; product: { name: string } }[]
}

export function OrderDetailPage() {
  const { orderId } = useParams()
  const [order, setOrder] = useState<Order | null>(null)
  const [error, setError] = useState("")

  async function load() {
    if (!orderId) return
    try {
      setOrder(await api<Order>(`/api/orders/${orderId}`))
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Unable to load the order.")
    }
  }

  useEffect(() => {
    void load()
  }, [orderId])

  async function onCancel() {
    if (!order) return
    try {
      await api(`/api/orders/${order.id}/cancel`, { method: "POST" })
      await load()
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Unable to cancel the order.")
    }
  }

  if (!order) {
    return <PageContainer className="py-12"><p>{error || "Loading order…"}</p></PageContainer>
  }

  return (
    <PageContainer className="py-12">
      <h1 className="text-4xl">Order</h1>
      <p className="mt-2 text-sm text-muted-foreground">{order.id}</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <StatusBadge value={order.status} />
        {order.payment ? <StatusBadge value={order.payment.status} /> : null}
      </div>
      <p className="mt-4">{money(order.totalAmount)}</p>
      <p className="mt-2 text-sm text-muted-foreground">{order.shippingAddress}</p>
      <p className="mt-2 text-sm text-muted-foreground">{formatDate(order.createdAt)}</p>
      <div className="mt-8 grid gap-3">
        {order.items.map((item) => (
          <div key={item.id} className="flex justify-between rounded-[10px] border border-border bg-card p-4">
            <span>{item.product.name} × {item.quantity}</span>
            <span>{money(item.price)}</span>
          </div>
        ))}
      </div>
      {error ? <p className="mt-4 text-sm text-destructive">{error}</p> : null}
      {order.status === "PENDING" ? <Button className="mt-8" variant="destructive" onClick={() => void onCancel()}>Cancel order</Button> : null}
    </PageContainer>
  )
}
