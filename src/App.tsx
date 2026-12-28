import { Navigate, Route, Routes } from "react-router"
import { ShopLayout } from "@/components/layout/shop-layout"
import { HomePage } from "@/pages/home"
import { ProductsPage } from "@/pages/products"
import { CategoryPage } from "@/pages/category"

export default function App() {
  return (
    <Routes>
      <Route element={<ShopLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/categories/:id" element={<CategoryPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
