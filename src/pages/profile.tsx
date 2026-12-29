import { useState, type FormEvent } from "react"
import { Link, useNavigate } from "react-router"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Field } from "@/components/shared/field"
import { PageContainer } from "@/components/shared/page-container"
import { api, ApiError } from "@/lib/api"
import { useAuth } from "@/lib/auth"

export function ProfilePage() {
  const { profile, logout, reload } = useAuth()
  const navigate = useNavigate()
  const [firstName, setFirstName] = useState(profile?.first_Name ?? "")
  const [lastName, setLastName] = useState(profile?.last_Name ?? "")
  const [address, setAddress] = useState(profile?.address ?? "")
  const [city, setCity] = useState(profile?.city ?? "")
  const [country, setCountry] = useState(profile?.country ?? "")
  const [phone, setPhone] = useState(profile?.contact ?? "")
  const [error, setError] = useState("")
  const [saved, setSaved] = useState("")

  async function onSave(event: FormEvent) {
    event.preventDefault()
    setError("")
    setSaved("")
    try {
      await api("/api/users/profile", {
        method: "PUT",
        body: JSON.stringify({
          firstName,
          lastName,
          ...(address ? { address } : {}),
          ...(city ? { city } : {}),
          ...(country ? { country } : {}),
          ...(phone ? { phone } : {}),
        }),
      })
      await reload()
      setSaved("Profile updated.")
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Unable to update the profile.")
    }
  }

  async function onDelete() {
    if (!confirm("Delete this account?")) return
    await api("/api/users/profile", { method: "DELETE" })
    await logout()
    navigate("/")
  }

  async function onLogout() {
    await logout()
    navigate("/")
  }

  return (
    <PageContainer className="py-12">
      <h1 className="text-4xl">Profile</h1>
      <p className="mt-2 text-sm text-muted-foreground">{profile?.email}</p>
      <p className="mt-4 text-sm"><Link to="/orders" className="underline">View orders</Link></p>
      <form onSubmit={onSave} className="mt-8 grid max-w-xl gap-4 rounded-[14px] border border-border bg-card p-6">
        <Field label="First name" htmlFor="firstName"><Input id="firstName" value={firstName} onChange={(event) => setFirstName(event.target.value)} /></Field>
        <Field label="Last name" htmlFor="lastName"><Input id="lastName" value={lastName} onChange={(event) => setLastName(event.target.value)} /></Field>
        <Field label="Address" htmlFor="address"><Input id="address" value={address} onChange={(event) => setAddress(event.target.value)} /></Field>
        <Field label="City" htmlFor="city"><Input id="city" value={city} onChange={(event) => setCity(event.target.value)} /></Field>
        <Field label="Country" htmlFor="country"><Input id="country" value={country} onChange={(event) => setCountry(event.target.value)} /></Field>
        <Field label="Phone" htmlFor="phone"><Input id="phone" value={phone} onChange={(event) => setPhone(event.target.value)} /></Field>
        {error ? <p className="text-sm text-destructive">{error}</p> : null}
        {saved ? <p className="text-sm text-success">{saved}</p> : null}
        <Button type="submit">Save</Button>
      </form>
      <div className="mt-8 flex gap-3">
        <Button variant="outline" onClick={() => void onLogout()}>Logout</Button>
        <Button variant="destructive" onClick={() => void onDelete()}>Delete account</Button>
      </div>
    </PageContainer>
  )
}
