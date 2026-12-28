import { API_URL } from "@/lib/api"

export function money(value: string | number | null | undefined) {
  const amount = Number(value ?? 0)
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(amount)
}

export function mediaUrl(path?: string | null) {
  if (!path) return ""
  if (path.startsWith("http://") || path.startsWith("https://")) return path
  return `${API_URL}${path.startsWith("/") ? path : `/${path}`}`
}

export function formatDate(value?: string | null) {
  if (!value) return "—"
  return new Date(value).toLocaleString()
}
