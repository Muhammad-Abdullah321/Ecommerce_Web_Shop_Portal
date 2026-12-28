import { Link, useSearchParams } from "react-router"
import { PageContainer } from "@/components/shared/page-container"
import { Button } from "@/components/ui/button"

export function PaymentSuccessPage() {
  const [params] = useSearchParams()
  const sessionId = params.get("session_id")

  return (
    <PageContainer className="py-16">
      <h1 className="text-4xl">Payment received</h1>
      <p className="mt-4 max-w-xl text-muted-foreground">
        Stripe returned you to the shop. The order is marked paid when the payment webhook arrives.
      </p>
      {sessionId ? <p className="mt-3 text-sm text-muted-foreground">Session {sessionId}</p> : null}
      <Link to="/orders" className="mt-8 inline-block"><Button>View orders</Button></Link>
    </PageContainer>
  )
}
