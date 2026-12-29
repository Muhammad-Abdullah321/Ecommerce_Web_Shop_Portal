import { useEffect, useState } from "react"
import { useSearchParams } from "react-router"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { PageContainer } from "@/components/shared/page-container"
import { NativeSelect } from "@/components/shared/native-select"
import { ProductCard, type ProductCardData } from "@/components/shared/product-card"
import { api } from "@/lib/api"

type Category = { id: string; name: string; slug: string }

const featuredSlugs = ["electronics", "fashion", "footwear", "home"]
type ShopProduct = ProductCardData & { categoryId?: string }
type ProductList = { products: ShopProduct[]; total: number; page: number; limit: number }

export function ProductsPage() {
  const [params, setParams] = useSearchParams()
  const search = params.get("search") ?? ""
  const categoryId = params.get("categoryId") ?? ""
  const page = Number(params.get("page") ?? "1")
  const [draft, setDraft] = useState(search)
  const [categories, setCategories] = useState<Category[]>([])
  const [data, setData] = useState<ProductList | null>(null)

  useEffect(() => {
    setDraft(search)
  }, [search])

  useEffect(() => {
    void (async () => {
      const query = new URLSearchParams({ page: "1", limit: "100" })
      if (search) query.set("search", search)
      if (categoryId) query.set("categoryId", categoryId)
      const [list, cats] = await Promise.all([
        api<ProductList>(`/api/products?${query}`),
        api<Category[]>("/api/categories"),
      ])
      const featured = featuredSlugs
        .map((slug) => cats.find((category) => category.slug === slug))
        .filter((category): category is Category => Boolean(category))
      const featuredIds = new Set(featured.map((category) => category.id))
      const visible = list.products.filter((product) => (
        Boolean(product.imageUrl) && (!featuredIds.size || featuredIds.has(product.categoryId ?? ""))
      ))
      const totalPages = Math.max(1, Math.ceil(visible.length / 12))
      const currentPage = Math.min(Math.max(page, 1), totalPages)
      if (currentPage !== page) {
        const next = new URLSearchParams(params)
        next.set("page", String(currentPage))
        setParams(next)
        return
      }
      const start = (currentPage - 1) * 12
      setData({
        products: visible.slice(start, start + 12),
        total: visible.length,
        page: currentPage,
        limit: 12,
      })
      setCategories(featured.length ? featured : cats)
    })()
  }, [search, categoryId, page, params, setParams])

  const totalPages = data ? Math.max(1, Math.ceil(data.total / data.limit)) : 1

  function update(next: Record<string, string>) {
    const merged = new URLSearchParams(params)
    Object.entries(next).forEach(([key, value]) => {
      if (value) merged.set(key, value)
      else merged.delete(key)
    })
    setParams(merged)
  }

  return (
    <PageContainer className="py-12">
      <h1 className="text-4xl">Products</h1>
      <form
        className="mt-8 grid gap-3 md:grid-cols-[1fr_220px_auto]"
        onSubmit={(event) => {
          event.preventDefault()
          update({ search: draft, page: "1" })
        }}
      >
        <Input value={draft} onChange={(event) => setDraft(event.target.value)} placeholder="Search products" />
        <NativeSelect value={categoryId} onChange={(event) => update({ categoryId: event.target.value, page: "1" })}>
          <option value="">All categories</option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>{category.name}</option>
          ))}
        </NativeSelect>
        <Button type="submit" variant="outline">Search</Button>
      </form>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {data?.products.map((product) => <ProductCard key={product.id} product={product} />)}
      </div>
      {data && data.products.length === 0 ? (
        <p className="mt-10 text-sm text-muted-foreground">No products found.</p>
      ) : null}
      <div className="mt-10 flex items-center gap-3">
        <Button variant="outline" disabled={page <= 1} onClick={() => update({ page: String(page - 1) })}>Previous</Button>
        <span className="text-sm text-muted-foreground">Page {page} of {totalPages}</span>
        <Button variant="outline" disabled={page >= totalPages} onClick={() => update({ page: String(page + 1) })}>Next</Button>
      </div>
    </PageContainer>
  )
}
