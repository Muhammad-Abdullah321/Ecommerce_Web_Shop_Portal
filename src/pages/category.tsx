import { useEffect, useState } from "react"
import { useParams } from "react-router"
import { PageContainer } from "@/components/shared/page-container"
import { ProductCard, type ProductCardData } from "@/components/shared/product-card"
import { api } from "@/lib/api"
import { mediaUrl } from "@/lib/format"

type Category = { id: string; name: string; description?: string | null; imageUrl?: string | null }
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
        api<ProductList>(`/api/products?categoryId=${id}&limit=100`),
      ])
      setCategory(nextCategory)
      setProducts(list.products)
    })()
  }, [id])

  return (
    <div>
      {category?.imageUrl ? (
        <div className="relative h-64 overflow-hidden md:h-80">
          <img src={mediaUrl(category.imageUrl)} alt="" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-[#111111]/35" />
          <PageContainer className="relative flex h-full items-end pb-8">
            <h1 className="text-4xl text-white md:text-5xl">{category.name}</h1>
          </PageContainer>
        </div>
      ) : null}
      <PageContainer className="py-12">
        {!category?.imageUrl ? <h1 className="text-4xl">{category?.name ?? "Category"}</h1> : null}
        {category?.description ? <p className="mt-3 text-muted-foreground">{category.description}</p> : null}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      </PageContainer>
    </div>
  )
}
