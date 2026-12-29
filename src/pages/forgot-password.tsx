import { useState, type FormEvent } from "react"
import { useNavigate } from "react-router"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Field } from "@/components/shared/field"
import { PageContainer } from "@/components/shared/page-container"
import { api, ApiError } from "@/lib/api"

export function ForgotPasswordPage() {
  const navigate = useNavigate()
  const [email, setEmail] = useState("")
  const [error, setError] = useState("")

  async function onSubmit(event: FormEvent) {
    event.preventDefault()
    try {
      await api("/api/auth/forgot-password", {
        method: "POST",
        body: JSON.stringify({ email }),
      })
      navigate(`/reset-password?email=${encodeURIComponent(email)}`)
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Unable to send a reset code.")
    }
  }

  return (
    <PageContainer className="flex min-h-[70vh] items-center justify-center py-16">
      <form onSubmit={onSubmit} className="w-full max-w-md rounded-[14px] border border-border bg-card p-8">
        <h1 className="text-4xl">Forgot password</h1>
        <p className="mt-3 text-sm text-muted-foreground">The reset code is written to the API log.</p>
        <div className="mt-8 grid gap-4">
          <Field label="Email" htmlFor="email"><Input id="email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} required /></Field>
          {error ? <p className="text-sm text-destructive">{error}</p> : null}
          <Button type="submit">Send code</Button>
        </div>
      </form>
    </PageContainer>
  )
}
