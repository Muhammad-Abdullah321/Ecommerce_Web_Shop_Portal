import { Link } from "react-router"
import { mediaUrl, money } from "@/lib/format"
import { buildProductUrl } from "@/lib/url-helpers"

export type ProductCardData = {
  id: string
  name: string
  description?: string | null
  price: string | number
  imageUrl?: string | null
  stock: number
}

export function ProductCard({ product }: { product: ProductCardData }) {
  return (
    <Link to={buildProductUrl(product)} className="group block overflow-hidden rounded-[10px] border border-border bg-card">
      <div className="overflow-hidden bg-warm">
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
      <div className="p-4">
        <p className="text-sm">{product.name}</p>
        {product.description ? (
          <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{product.description}</p>
        ) : null}
        <p className="mt-2 text-sm text-muted-foreground">{money(product.price)}</p>
      </div>
    </Link>
  )
}
