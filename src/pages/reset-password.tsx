import { useState, type FormEvent } from "react"
import { useNavigate, useSearchParams } from "react-router"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Field } from "@/components/shared/field"
import { PageContainer } from "@/components/shared/page-container"
import { api, ApiError } from "@/lib/api"

export function ResetPasswordPage() {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const [email, setEmail] = useState(params.get("email") ?? "")
  const [otp, setOtp] = useState("")
  const [newPassword, setNewPassword] = useState("")
  const [error, setError] = useState("")

  async function onSubmit(event: FormEvent) {
    event.preventDefault()
    try {
      await api("/api/auth/reset-password", {
        method: "POST",
        body: JSON.stringify({ email, otp, newPassword }),
      })
      navigate("/login")
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Unable to reset the password.")
    }
  }

  return (
    <PageContainer className="flex min-h-[70vh] items-center justify-center py-16">
      <form onSubmit={onSubmit} className="w-full max-w-md rounded-[14px] border border-border bg-card p-8">
        <h1 className="text-4xl">Reset password</h1>
        <div className="mt-8 grid gap-4">
          <Field label="Email" htmlFor="email"><Input id="email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} required /></Field>
          <Field label="Code" htmlFor="otp"><Input id="otp" value={otp} onChange={(event) => setOtp(event.target.value)} required minLength={6} maxLength={6} /></Field>
          <Field label="New password" htmlFor="newPassword"><Input id="newPassword" type="password" value={newPassword} onChange={(event) => setNewPassword(event.target.value)} required minLength={8} /></Field>
          {error ? <p className="text-sm text-destructive">{error}</p> : null}
          <Button type="submit">Reset password</Button>
        </div>
      </form>
    </PageContainer>
  )
}
