import { useEffect, useState } from "react"
import { Link } from "react-router"
import { PageContainer } from "@/components/shared/page-container"
import { StatusBadge } from "@/components/shared/status-badge"
import { api } from "@/lib/api"
import { formatDate, money } from "@/lib/format"

type Order = { id: string; totalAmount: string | number; status: string; createdAt: string }

export function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([])

  useEffect(() => {
    void api<Order[]>("/api/orders").then(setOrders)
  }, [])

  return (
    <PageContainer className="py-12">
      <h1 className="text-4xl">Orders</h1>
      <div className="mt-8 grid gap-4">
        {orders.map((order) => (
          <Link key={order.id} to={`/orders/${order.id}`} className="flex items-center justify-between rounded-[10px] border border-border bg-card p-4">
            <div>
              <p>{order.id.slice(0, 8)}</p>
              <p className="text-sm text-muted-foreground">{formatDate(order.createdAt)}</p>
            </div>
            <div className="flex items-center gap-3">
              <span>{money(order.totalAmount)}</span>
              <StatusBadge value={order.status} />
            </div>
          </Link>
        ))}
      </div>
    </PageContainer>
  )
}
