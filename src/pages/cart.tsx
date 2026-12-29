import { useEffect, useState } from "react"
import { Link } from "react-router"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { PageContainer } from "@/components/shared/page-container"
import { api, ApiError } from "@/lib/api"
import { mediaUrl, money } from "@/lib/format"

type CartItem = {
  productId: string
  quantity: number
  product: { id: string; name: string; price: string | number; imageUrl?: string | null }
}
type Cart = { id: string; items: CartItem[] }

export function CartPage() {
  const [cart, setCart] = useState<Cart | null>(null)
  const [error, setError] = useState("")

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
    try {
      await api(`/api/cartItems/${cart.id}/${productId}`, {
        method: "PUT",
        body: JSON.stringify({ quantity }),
      })
      await load()
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Unable to update quantity.")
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
          {cart.items.map((item) => (
            <div key={item.productId} className="flex flex-col gap-4 rounded-[10px] border border-border bg-card p-4 sm:flex-row sm:items-center">
              {item.product.imageUrl ? <img src={mediaUrl(item.product.imageUrl)} alt="" className="h-24 w-20 rounded-[6px] object-cover" /> : <div className="h-24 w-20 rounded-[6px] bg-warm" />}
              <div className="flex-1">
                <p>{item.product.name}</p>
                <p className="text-sm text-muted-foreground">{money(item.product.price)}</p>
              </div>
              <Input
                type="number"
                min={1}
                className="w-24"
                value={item.quantity}
                onChange={(event) => void updateQuantity(item.productId, Number(event.target.value))}
              />
              <Button variant="outline" onClick={() => void removeItem(item.productId)}>Remove</Button>
            </div>
          ))}
          <div className="flex items-center justify-between">
            <p>Total {money(total)}</p>
            <Link to="/checkout"><Button>Checkout</Button></Link>
          </div>
        </div>
      )}
    </PageContainer>
  )
}
