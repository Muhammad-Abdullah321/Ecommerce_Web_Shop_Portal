import { useState, type FormEvent } from "react"
import { useNavigate, useSearchParams } from "react-router"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Field } from "@/components/shared/field"
import { PageContainer } from "@/components/shared/page-container"
import { api, ApiError } from "@/lib/api"

export function VerifyPage() {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const [email, setEmail] = useState(params.get("email") ?? "")
  const [otp, setOtp] = useState("")
  const [error, setError] = useState("")

  async function onSubmit(event: FormEvent) {
    event.preventDefault()
    try {
      await api("/api/auth/verify-otp", {
        method: "POST",
        body: JSON.stringify({ email, otp }),
      })
      navigate("/login")
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Unable to verify the code.")
    }
  }

  return (
    <PageContainer className="flex min-h-[70vh] items-center justify-center py-16">
      <form onSubmit={onSubmit} className="w-full max-w-md rounded-[14px] border border-border bg-card p-8">
        <h1 className="text-4xl">Verify email</h1>
        <p className="mt-3 text-sm text-muted-foreground">Enter the 6-digit code from the API log until real email sending exists.</p>
        <div className="mt-8 grid gap-4">
          <Field label="Email" htmlFor="email"><Input id="email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} required /></Field>
          <Field label="Code" htmlFor="otp"><Input id="otp" value={otp} onChange={(event) => setOtp(event.target.value)} required minLength={6} maxLength={6} /></Field>
          {error ? <p className="text-sm text-destructive">{error}</p> : null}
          <Button type="submit">Verify</Button>
        </div>
      </form>
    </PageContainer>
  )
}
