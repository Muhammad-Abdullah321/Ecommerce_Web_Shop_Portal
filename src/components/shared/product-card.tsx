import { Link } from "react-router"
import { mediaUrl, money } from "@/lib/format"

export type ProductCardData = {
  id: string
  name: string
  price: string | number
  imageUrl?: string | null
  stock: number
}

export function ProductCard({ product }: { product: ProductCardData }) {
  return (
    <Link to={`/products/${product.id}`} className="group block">
      <div className="overflow-hidden rounded-[10px] border border-border bg-warm">
        {product.imageUrl ? (
          <img
            src={mediaUrl(product.imageUrl)}
            alt={product.name}
            className="aspect-[4/5] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="aspect-[4/5] w-full bg-muted" />
        )}
      </div>
      <div className="mt-3">
        <p className="text-sm">{product.name}</p>
        <p className="mt-1 text-sm text-muted-foreground">{money(product.price)}</p>
      </div>
    </Link>
  )
}
