const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3700"

let accessToken: string | null = null
let refreshPromise: Promise<string | null> | null = null

export function setAccessToken(token: string | null) {
  accessToken = token
}

export function getAccessToken() {
  return accessToken
}

export class ApiError extends Error {
  status: number

  constructor(status: number, message: string) {
    super(message)
    this.status = status
  }
}

async function parseBody(response: Response) {
  const text = await response.text()
  if (!text) return null
  try {
    return JSON.parse(text) as Record<string, unknown>
  } catch {
    return { message: text }
  }
}

async function refreshAccessToken() {
  if (!refreshPromise) {
    refreshPromise = (async () => {
      const response = await fetch(`${API_URL}/api/auth/refresh`, {
        method: "POST",
        credentials: "include",
      })
      const body = await parseBody(response)
      if (!response.ok) {
        setAccessToken(null)
        return null
      }
      const data = (body?.data ?? body) as { accessToken?: string } | undefined
      const token = data?.accessToken ?? null
      setAccessToken(token)
      return token
    })().finally(() => {
      refreshPromise = null
    })
  }
  return refreshPromise
}

export async function api<T>(path: string, options: RequestInit = {}, retry = true): Promise<T> {
  const headers = new Headers(options.headers)
  if (!(options.body instanceof FormData) && !headers.has("Content-Type") && options.body) {
    headers.set("Content-Type", "application/json")
  }
  if (accessToken) {
    headers.set("Authorization", `Bearer ${accessToken}`)
  }

  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers,
    credentials: "include",
  })

  if (response.status === 401 && retry && !path.startsWith("/api/auth/login") && !path.startsWith("/api/auth/refresh")) {
    const token = await refreshAccessToken()
    if (token) {
      return api<T>(path, options, false)
    }
  }

  const body = await parseBody(response)
  if (!response.ok) {
    const message = typeof body?.message === "string" ? body.message : "Request failed"
    throw new ApiError(response.status, message)
  }

  return ((body?.data ?? body) as T)
}

export { API_URL, refreshAccessToken }
