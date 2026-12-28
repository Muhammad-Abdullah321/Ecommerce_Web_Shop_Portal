import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react"
import { api, refreshAccessToken, setAccessToken } from "@/lib/api"

export type Profile = {
  id: string
  email: string
  first_Name: string
  last_Name: string
  country?: string | null
  contact?: string | null
  address?: string | null
  city?: string | null
  role: "USER" | "ADMIN" | "STAFF"
  isBlocked: boolean
}

type AuthContextValue = {
  profile: Profile | null
  loading: boolean
  login: (email: string, password: string) => Promise<Profile>
  logout: () => Promise<void>
  reload: () => Promise<void>
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState<Profile | null>(null)
  const [loading, setLoading] = useState(true)

  async function loadProfile() {
    const next = await api<Profile>("/api/users/profile")
    setProfile(next)
    return next
  }

  useEffect(() => {
    let active = true
    ;(async () => {
      try {
        const token = await refreshAccessToken()
        if (!token) return
        const next = await api<Profile>("/api/users/profile")
        if (active) setProfile(next)
      } catch {
        setAccessToken(null)
        if (active) setProfile(null)
      } finally {
        if (active) setLoading(false)
      }
    })()
    return () => {
      active = false
    }
  }, [])

  const value = useMemo<AuthContextValue>(() => ({
    profile,
    loading,
    async login(email, password) {
      const result = await api<{ accessToken: string }>("/api/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      })
      setAccessToken(result.accessToken)
      return loadProfile()
    },
    async logout() {
      try {
        await api("/api/auth/logout", { method: "POST" })
      } finally {
        setAccessToken(null)
        setProfile(null)
      }
    },
    async reload() {
      await loadProfile()
    },
  }), [profile, loading])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const value = useContext(AuthContext)
  if (!value) throw new Error("useAuth must be used within AuthProvider")
  return value
}
