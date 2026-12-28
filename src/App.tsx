import { Navigate, Route, Routes } from "react-router"
import { RequireCustomer } from "@/components/auth/guards"
import { ShopLayout } from "@/components/layout/shop-layout"
import { HomePage } from "@/pages/home"
import { ProductsPage } from "@/pages/products"
import { CategoryPage } from "@/pages/category"
import { ProductDetailPage } from "@/pages/product-detail"
import { CartPage } from "@/pages/cart"
import { CheckoutPage } from "@/pages/checkout"
import { OrdersPage } from "@/pages/orders"
import { OrderDetailPage } from "@/pages/order-detail"
import { LoginPage } from "@/pages/login"
import { RegisterPage } from "@/pages/register"
import { VerifyPage } from "@/pages/verify"
import { ForgotPasswordPage } from "@/pages/forgot-password"
import { ResetPasswordPage } from "@/pages/reset-password"
import { ProfilePage } from "@/pages/profile"
import { PaymentSuccessPage } from "@/pages/payment-success"
import { PaymentCancelPage } from "@/pages/payment-cancel"

export default function App() {
  return (
    <Routes>
      <Route element={<ShopLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/categories/:id" element={<CategoryPage />} />
        <Route path="/products/:id" element={<ProductDetailPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/verify" element={<VerifyPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/reset-password" element={<ResetPasswordPage />} />
        <Route path="/payment/cancel" element={<PaymentCancelPage />} />
        <Route element={<RequireCustomer />}>
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/orders" element={<OrdersPage />} />
          <Route path="/orders/:orderId" element={<OrderDetailPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/payment/success" element={<PaymentSuccessPage />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
