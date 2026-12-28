import { Navigate, Route, Routes } from "react-router"
import { ShopLayout } from "@/components/layout/shop-layout"
import { HomePage } from "@/pages/home"
import { ProductsPage } from "@/pages/products"
import { CategoryPage } from "@/pages/category"
import { ProductDetailPage } from "@/pages/product-detail"

export default function App() {
  return (
    <Routes>
      <Route element={<ShopLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/categories/:id" element={<CategoryPage />} />
        <Route path="/products/:id" element={<ProductDetailPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
