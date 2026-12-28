import { Navigate, Route, Routes } from "react-router"
import { ShopLayout } from "@/components/layout/shop-layout"
import { HomePage } from "@/pages/home"

export default function App() {
  return (
    <Routes>
      <Route element={<ShopLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
