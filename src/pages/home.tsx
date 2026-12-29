import { useEffect, useState } from "react"
import { Link } from "react-router"
import { PageContainer } from "@/components/shared/page-container"
import { ProductCard, type ProductCardData } from "@/components/shared/product-card"
import { Skeleton } from "@/components/ui/skeleton"
import { api } from "@/lib/api"
import { mediaUrl } from "@/lib/format"

type Category = { id: string; name: string; slug: string; description?: string | null; imageUrl?: string | null }
type ProductList = { products: ProductCardData[] }

const featuredSlugs = ["electronics", "fashion", "footwear", "home"]

export function HomePage() {
  const [categories, setCategories] = useState<Category[]>([])
  const [products, setProducts] = useState<ProductCardData[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    void (async () => {
      try {
        const cats = await api<Category[]>("/api/categories")
        const featured = featuredSlugs
          .map((slug) => cats.find((category) => category.slug === slug))
          .filter((category): category is Category => Boolean(category))
        const shown = featured.length ? featured : cats.slice(0, 4)
        setCategories(shown)
        const lists = await Promise.all(
          shown.map((category) => api<ProductList>(`/api/products?categoryId=${category.id}&limit=2`)),
        )
        setProducts(lists.flatMap((list) => list.products).filter((product) => product.imageUrl))
      } finally {
        setLoading(false)
      }
    })()
  }, [])

  return (
    <div>
      <section className="relative min-h-[72vh] overflow-hidden">
        <img src="/hero.jpg" alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-[#111111]/35" />
        <PageContainer className="relative flex min-h-[72vh] items-end py-16 md:py-24">
          <div className="max-w-2xl text-white">
            <p className="text-sm text-white/80">New season</p>
            <h1 className="mt-3 text-5xl md:text-6xl">Quiet pieces, made to last.</h1>
            <p className="mt-4 max-w-xl text-white/80">Electronics, fashion, footwear, and home pieces for everyday living.</p>
            <Link to="/products" className="mt-8 inline-flex h-10 items-center rounded-[6px] bg-white px-4 text-sm text-[#111111]">Shop products</Link>
          </div>
        </PageContainer>
      </section>
      <PageContainer className="py-16">
        <h2 className="text-3xl">Categories</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {loading ? <Skeleton className="aspect-[4/5]" /> : categories.map((category) => (
            <Link key={category.id} to={`/categories/${category.id}`} className="group overflow-hidden rounded-[10px] border border-border bg-card">
              <div className="aspect-[4/5] bg-warm">
                {category.imageUrl ? (
                  <img src={mediaUrl(category.imageUrl)} alt={category.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                ) : null}
              </div>
              <div className="p-4">
                <p className="font-heading text-2xl">{category.name}</p>
                <p className="mt-1 text-sm text-muted-foreground">{category.description || "View the collection"}</p>
              </div>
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
