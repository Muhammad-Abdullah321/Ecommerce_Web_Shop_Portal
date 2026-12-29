import { useState, type FormEvent } from "react"
import { Link, useLocation, useNavigate } from "react-router"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Field } from "@/components/shared/field"
import { PageContainer } from "@/components/shared/page-container"
import { ApiError } from "@/lib/api"
import { useAuth } from "@/lib/auth"

export function LoginPage() {
  const { login, logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const from = (location.state as { from?: string } | null)?.from ?? "/"
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [submitting, setSubmitting] = useState(false)

  async function onSubmit(event: FormEvent) {
    event.preventDefault()
    setSubmitting(true)
    setError("")
    try {
      const profile = await login(email, password)
      if (profile.role !== "USER") {
        await logout()
        setError("Use the admin portal for staff and admin accounts.")
        return
      }
      navigate(from, { replace: true })
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Unable to log in.")
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <PageContainer className="flex min-h-[70vh] items-center justify-center py-16">
      <form onSubmit={onSubmit} className="w-full max-w-md rounded-[14px] border border-border bg-card p-8">
        <h1 className="text-4xl">Sign in</h1>
        <div className="mt-8 grid gap-4">
          <Field label="Email" htmlFor="email"><Input id="email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} required /></Field>
          <Field label="Password" htmlFor="password"><Input id="password" type="password" value={password} onChange={(event) => setPassword(event.target.value)} required /></Field>
          {error ? <p className="text-sm text-destructive">{error}</p> : null}
          <Button type="submit" disabled={submitting}>{submitting ? "Signing in…" : "Sign in"}</Button>
          <p className="text-sm text-muted-foreground"><Link to="/register" className="underline">Create an account</Link> · <Link to="/forgot-password" className="underline">Forgot password</Link></p>
        </div>
      </form>
    </PageContainer>
  )
}
