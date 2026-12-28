import { useEffect, useState } from "react"
import { Link } from "react-router"
import { PageContainer } from "@/components/shared/page-container"
import { ProductCard, type ProductCardData } from "@/components/shared/product-card"
import { Skeleton } from "@/components/ui/skeleton"
import { api } from "@/lib/api"

type Category = { id: string; name: string; description?: string | null }
type ProductList = { products: ProductCardData[] }

export function HomePage() {
  const [categories, setCategories] = useState<Category[]>([])
  const [products, setProducts] = useState<ProductCardData[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    void (async () => {
      try {
        const [cats, list] = await Promise.all([
          api<Category[]>("/api/categories"),
          api<ProductList>("/api/products?limit=8"),
        ])
        setCategories(cats)
        setProducts(list.products)
      } finally {
        setLoading(false)
      }
    })()
  }, [])

  return (
    <div>
      <section className="bg-warm py-16 md:py-24">
        <PageContainer>
          <p className="text-sm text-muted-foreground">New season</p>
          <h1 className="mt-3 max-w-2xl text-5xl md:text-6xl">Quiet pieces, made to last.</h1>
          <p className="mt-4 max-w-xl text-muted-foreground">Browse the catalog, choose a category, and shop when you are ready.</p>
          <Link to="/products" className="mt-8 inline-flex h-10 items-center rounded-[6px] bg-primary px-4 text-sm text-primary-foreground">Shop products</Link>
        </PageContainer>
      </section>
      <PageContainer className="py-16">
        <h2 className="text-3xl">Categories</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {loading ? <Skeleton className="h-24" /> : categories.map((category) => (
            <Link key={category.id} to={`/categories/${category.id}`} className="rounded-[10px] border border-border p-6 hover:bg-warm">
              <p className="font-heading text-2xl">{category.name}</p>
              <p className="mt-2 text-sm text-muted-foreground">{category.description || "View the collection"}</p>
            </Link>
          ))}
        </div>
        <h2 className="mt-16 text-3xl">Featured products</h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {loading ? <Skeleton className="aspect-[4/5]" /> : products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </PageContainer>
    </div>
  )
}
