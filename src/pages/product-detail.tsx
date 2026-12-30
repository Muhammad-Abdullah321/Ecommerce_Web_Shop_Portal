import { useEffect, useState, type FormEvent } from "react"
import { Link, useLocation, useNavigate, useParams } from "react-router"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { PageContainer } from "@/components/shared/page-container"
import { NativeSelect } from "@/components/shared/native-select"
import { QuantityStepper } from "@/components/shared/quantity-stepper"
import { api, ApiError } from "@/lib/api"
import { mediaUrl, money } from "@/lib/format"
import { useAuth } from "@/lib/auth"
import { stockStatus } from "@/lib/stock"
import { buildProductUrl, extractUuid } from "@/lib/url-helpers"

type Product = {
  id: string
  name: string
  description?: string | null
  price: string | number
  stock: number
  size?: string | null
  imageUrl?: string | null
  averageRating?: number | null
  images?: { id: string; imageUrl: string }[]
}

type Comment = {
  id: string
  text: string
  rating: number
  user: { first_Name: string; last_Name: string }
}

type Cart = { id: string }

export function ProductDetailPage() {
  const { id } = useParams()
  const productId = extractUuid(id)
  const { profile } = useAuth()
  const customer = profile?.role === "USER" ? profile : null
  const navigate = useNavigate()
  const location = useLocation()
  const [product, setProduct] = useState<Product | null>(null)
  const [comments, setComments] = useState<Comment[]>([])
  const [text, setText] = useState("")
  const [rating, setRating] = useState("5")
  const [quantity, setQuantity] = useState(1)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState("")
  const [message, setMessage] = useState("")

  async function load() {
    if (!productId) return
    const [nextProduct, nextComments] = await Promise.all([
      api<Product>(`/api/products/${productId}`),
      api<Comment[]>(`/api/products/${productId}/comments`),
    ])
    setProduct(nextProduct)
    setComments(nextComments)
    const canonical = buildProductUrl(nextProduct)
    if (window.location.pathname !== canonical) {
      navigate(canonical, { replace: true })
    }
  }

  useEffect(() => {
    void load()
  }, [productId, navigate])

  useEffect(() => {
    setQuantity(1)
    setMessage("")
    setError("")
  }, [productId])

  useEffect(() => {
    if (!product) return
    if (product.stock < 1) {
      setQuantity(1)
      return
    }
    setQuantity((current) => Math.min(Math.max(current, 1), product.stock))
  }, [product])

  function goToLogin() {
    navigate("/login", { state: { from: location.pathname } })
  }

  async function addSelectedToCart() {
    if (!customer) {
      goToLogin()
      return false
    }
    if (!product || product.stock < 1) return false
    setBusy(true)
    setError("")
    setMessage("")
    try {
      const cart = await api<Cart>("/api/carts")
      await api("/api/cartItems", {
        method: "POST",
        body: JSON.stringify({ cartId: cart.id, productId: product.id, quantity }),
      })
      return true
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Unable to add to cart.")
      return false
    } finally {
      setBusy(false)
    }
  }

  async function addToCart() {
    const added = await addSelectedToCart()
    if (added) setMessage("Added to cart.")
  }

  async function orderNow() {
    const added = await addSelectedToCart()
    if (added) navigate("/checkout")
  }

  async function onComment(event: FormEvent) {
    event.preventDefault()
    if (!productId) return
    try {
      await api(`/api/products/${productId}/comments`, {
        method: "POST",
        body: JSON.stringify({ text, rating: Number(rating) }),
      })
      setText("")
      await load()
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Unable to save the comment.")
    }
  }

  async function onDelete(commentId: string) {
    try {
      await api(`/api/comments/${commentId}`, { method: "DELETE" })
      await load()
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Unable to delete the comment.")
    }
  }

  if (!product) {
    return <PageContainer className="py-12"><p className="text-muted-foreground">Loading product…</p></PageContainer>
  }

  const pictures = product.images?.length ? product.images : product.imageUrl ? [{ id: "main", imageUrl: product.imageUrl }] : []
  const ownComment = comments.find((comment) => customer && comment.user.first_Name === customer.first_Name && comment.user.last_Name === customer.last_Name)

  return (
    <PageContainer className="grid gap-10 py-12 lg:grid-cols-2">
      <div className="grid gap-3">
        {pictures[0] ? <img src={mediaUrl(pictures[0].imageUrl)} alt={product.name} className="aspect-[4/5] w-full rounded-[14px] object-cover" /> : <div className="aspect-[4/5] rounded-[14px] bg-warm" />}
        {pictures.length > 1 ? (
          <div className="grid grid-cols-4 gap-3">
            {pictures.slice(1).map((image) => (
              <img key={image.id} src={mediaUrl(image.imageUrl)} alt="" className="aspect-[4/5] rounded-[10px] object-cover" />
            ))}
          </div>
        ) : null}
      </div>
      <div>
        <h1 className="text-4xl">{product.name}</h1>
        <p className="mt-3 text-xl">{money(product.price)}</p>
        <p className="mt-2 text-sm text-muted-foreground">
          {product.averageRating ? `${product.averageRating.toFixed(1)} average rating` : "No ratings yet"}
          {product.size ? ` · Size ${product.size}` : ""}
        </p>
        <p className="mt-6 text-muted-foreground">{product.description || "No description."}</p>
        <div className="mt-8 grid gap-4">
          <p className={`text-sm ${stockStatus(product.stock).className}`}>{stockStatus(product.stock).text}</p>
          {product.stock > 0 ? (
            <div>
              <p className="mb-2 text-sm">Quantity</p>
              <QuantityStepper value={quantity} max={product.stock} disabled={busy} onChange={setQuantity} />
            </div>
          ) : null}
          <div className="grid gap-3 sm:grid-cols-2">
            <Button onClick={() => void addToCart()} disabled={product.stock < 1 || busy}>
              {busy ? "Adding…" : "Add to cart"}
            </Button>
            <Button variant="outline" onClick={() => void orderNow()} disabled={product.stock < 1 || busy}>
              Order
            </Button>
          </div>
          <Link to="/cart">
            <Button variant="outline" className="w-full">View cart</Button>
          </Link>
          <p className="text-sm text-muted-foreground">Checkout uses your full cart.</p>
        </div>
        {message ? <p className="mt-3 text-sm text-success">{message}</p> : null}
        {error ? <p className="mt-3 text-sm text-destructive">{error}</p> : null}
        <div className="mt-12">
          <h2 className="text-2xl">Comments</h2>
          <div className="mt-4 grid gap-4">
            {comments.map((comment) => (
              <div key={comment.id} className="rounded-[10px] border border-border bg-card p-4">
                <p className="text-sm">{comment.user.first_Name} {comment.user.last_Name} · {comment.rating}/5</p>
                <p className="mt-2 text-sm text-muted-foreground">{comment.text}</p>
                {ownComment?.id === comment.id ? (
                  <Button variant="outline" size="sm" className="mt-3" onClick={() => void onDelete(comment.id)}>Delete</Button>
                ) : null}
              </div>
            ))}
          </div>
          {customer ? (
            ownComment ? (
              <form
                className="mt-6 grid gap-3"
                onSubmit={async (event) => {
                  event.preventDefault()
                  try {
                    await api(`/api/comments/${ownComment.id}`, {
                      method: "PUT",
                      body: JSON.stringify({ text, rating: Number(rating) }),
                    })
                    await load()
                  } catch (err) {
                    setError(err instanceof ApiError ? err.message : "Unable to update the comment.")
                  }
                }}
              >
                <Textarea value={text} onChange={(event) => setText(event.target.value)} placeholder="Update your comment" />
                <NativeSelect value={rating} onChange={(event) => setRating(event.target.value)}>
                  {[1, 2, 3, 4, 5].map((value) => <option key={value} value={value}>{value}</option>)}
                </NativeSelect>
                <Button type="submit">Update comment</Button>
              </form>
            ) : (
              <form onSubmit={onComment} className="mt-6 grid gap-3">
                <Textarea value={text} onChange={(event) => setText(event.target.value)} placeholder="Write a comment" required />
                <NativeSelect value={rating} onChange={(event) => setRating(event.target.value)}>
                  {[1, 2, 3, 4, 5].map((value) => <option key={value} value={value}>{value}</option>)}
                </NativeSelect>
                <Button type="submit">Post comment</Button>
              </form>
            )
          ) : (
            <p className="mt-6 text-sm text-muted-foreground"><Link to="/login" className="underline">Log in</Link> to comment or add this product to your cart.</p>
          )}
        </div>
      </div>
    </PageContainer>
  )
}
