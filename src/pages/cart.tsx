import { useEffect, useState } from "react"
import { Link } from "react-router"
import { Button } from "@/components/ui/button"
import { PageContainer } from "@/components/shared/page-container"
import { QuantityStepper } from "@/components/shared/quantity-stepper"
import { api, ApiError } from "@/lib/api"
import { mediaUrl, money } from "@/lib/format"
import { stockStatus } from "@/lib/stock"
import { buildProductUrl } from "@/lib/url-helpers"

type CartItem = {
  productId: string
  quantity: number
  product: { id: string; name: string; price: string | number; imageUrl?: string | null; stock: number }
}
type Cart = { id: string; items: CartItem[] }

export function CartPage() {
  const [cart, setCart] = useState<Cart | null>(null)
  const [error, setError] = useState("")
  const [updatingId, setUpdatingId] = useState("")

  async function load() {
    try {
      setCart(await api<Cart>("/api/carts"))
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Unable to load the cart.")
    }
  }

  useEffect(() => {
    void load()
  }, [])

  async function updateQuantity(productId: string, quantity: number) {
    if (!cart) return
    setUpdatingId(productId)
    setError("")
    try {
      await api(`/api/cartItems/${cart.id}/${productId}`, {
        method: "PUT",
        body: JSON.stringify({ quantity }),
      })
      await load()
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Unable to update quantity.")
    } finally {
      setUpdatingId("")
    }
  }

  async function removeItem(productId: string) {
    if (!cart) return
    try {
      await api(`/api/cartItems/${cart.id}/${productId}`, { method: "DELETE" })
      await load()
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Unable to remove the item.")
    }
  }

  const total = cart?.items.reduce((sum, item) => sum + Number(item.product.price) * item.quantity, 0) ?? 0

  return (
    <PageContainer className="py-12">
      <h1 className="text-4xl">Cart</h1>
      {error ? <p className="mt-4 text-sm text-destructive">{error}</p> : null}
      {!cart || cart.items.length === 0 ? (
        <p className="mt-6 text-muted-foreground">Your cart is empty. <Link to="/products" className="underline">Continue shopping</Link></p>
      ) : (
        <div className="mt-8 grid gap-6">
          {cart.items.map((item) => {
            const stock = item.product.stock ?? 0
            const status = stockStatus(stock)
            return (
              <div key={item.productId} className="flex flex-col gap-4 rounded-[10px] border border-border bg-card p-4 sm:flex-row sm:items-center">
                {item.product.imageUrl ? <img src={mediaUrl(item.product.imageUrl)} alt="" className="h-24 w-20 rounded-[6px] object-cover" /> : <div className="h-24 w-20 rounded-[6px] bg-warm" />}
                <div className="flex-1">
                  <Link to={buildProductUrl(item.product)} className="hover:underline">{item.product.name}</Link>
                  <p className="text-sm text-muted-foreground">{money(item.product.price)}</p>
                  <p className={`mt-1 text-sm ${status.className}`}>{status.text}</p>
                </div>
                <QuantityStepper
                  value={item.quantity}
                  max={stock}
                  disabled={updatingId === item.productId || stock < 1}
                  onChange={(quantity) => void updateQuantity(item.productId, quantity)}
                />
                <Button variant="outline" onClick={() => void removeItem(item.productId)}>Remove</Button>
              </div>
            )
          })}
          <div className="flex items-center justify-between">
            <p>Total {money(total)}</p>
            <Link to="/checkout"><Button>Checkout</Button></Link>
          </div>
        </div>
      )}
    </PageContainer>
  )
}
