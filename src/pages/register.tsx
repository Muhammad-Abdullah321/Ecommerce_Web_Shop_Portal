import { useState, type FormEvent } from "react"
import { Link, useNavigate } from "react-router"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Field } from "@/components/shared/field"
import { PageContainer } from "@/components/shared/page-container"
import { api, ApiError } from "@/lib/api"

export function RegisterPage() {
  const navigate = useNavigate()
  const [firstName, setFirstName] = useState("")
  const [lastName, setLastName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")

  async function onSubmit(event: FormEvent) {
    event.preventDefault()
    try {
      await api("/api/auth/register", {
        method: "POST",
        body: JSON.stringify({ firstName, lastName, email, password }),
      })
      navigate(`/verify?email=${encodeURIComponent(email)}`)
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Unable to register.")
    }
  }

  return (
    <PageContainer className="flex min-h-[70vh] items-center justify-center py-16">
      <form onSubmit={onSubmit} className="w-full max-w-md rounded-[14px] border border-border bg-card p-8">
        <h1 className="text-4xl">Create account</h1>
        <div className="mt-8 grid gap-4">
          <Field label="First name" htmlFor="firstName"><Input id="firstName" value={firstName} onChange={(event) => setFirstName(event.target.value)} required /></Field>
          <Field label="Last name" htmlFor="lastName"><Input id="lastName" value={lastName} onChange={(event) => setLastName(event.target.value)} required /></Field>
          <Field label="Email" htmlFor="email"><Input id="email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} required /></Field>
          <Field label="Password" htmlFor="password"><Input id="password" type="password" value={password} onChange={(event) => setPassword(event.target.value)} required minLength={8} /></Field>
          {error ? <p className="text-sm text-destructive">{error}</p> : null}
          <Button type="submit">Register</Button>
          <p className="text-sm text-muted-foreground">Already have an account? <Link to="/login" className="underline">Sign in</Link></p>
        </div>
      </form>
    </PageContainer>
  )
}
