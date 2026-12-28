import { Navigate, Route, Routes } from "react-router"
import { ShopLayout } from "@/components/layout/shop-layout"

export default function App() {
  return (
    <Routes>
      <Route element={<ShopLayout />}>
        <Route path="/" element={<div className="min-h-svh bg-background text-foreground" />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
