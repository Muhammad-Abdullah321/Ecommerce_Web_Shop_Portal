import { Link } from "react-router"
import { PageContainer } from "@/components/shared/page-container"
import { Button } from "@/components/ui/button"

export function PaymentCancelPage() {
  return (
    <PageContainer className="py-16">
      <h1 className="text-4xl">Payment cancelled</h1>
      <p className="mt-4 max-w-xl text-muted-foreground">The Stripe checkout was closed before payment. Your order is still pending if it was created.</p>
      <div className="mt-8 flex gap-3">
        <Link to="/orders"><Button>View orders</Button></Link>
        <Link to="/cart"><Button variant="outline">Back to cart</Button></Link>
      </div>
    </PageContainer>
  )
}
