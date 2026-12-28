import { useEffect, useState } from "react"
import { useParams } from "react-router"
import { PageContainer } from "@/components/shared/page-container"
import { ProductCard, type ProductCardData } from "@/components/shared/product-card"
import { api } from "@/lib/api"

type Category = { id: string; name: string; description?: string | null }
type ProductList = { products: ProductCardData[] }

export function CategoryPage() {
  const { id } = useParams()
  const [category, setCategory] = useState<Category | null>(null)
  const [products, setProducts] = useState<ProductCardData[]>([])

  useEffect(() => {
    if (!id) return
    void (async () => {
      const [nextCategory, list] = await Promise.all([
        api<Category>(`/api/categories/${id}`),
        api<ProductList>(`/api/products?categoryId=${id}&limit=24`),
      ])
      setCategory(nextCategory)
      setProducts(list.products)
    })()
  }, [id])

  return (
    <PageContainer className="py-12">
      <h1 className="text-4xl">{category?.name ?? "Category"}</h1>
      {category?.description ? <p className="mt-3 text-muted-foreground">{category.description}</p> : null}
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((product) => <ProductCard key={product.id} product={product} />)}
      </div>
    </PageContainer>
  )
}
