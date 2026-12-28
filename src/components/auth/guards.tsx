import { Navigate, Outlet, useLocation } from "react-router"
import { useAuth } from "@/lib/auth"
import { Skeleton } from "@/components/ui/skeleton"

export function RequireCustomer() {
  const { profile, loading } = useAuth()
  const location = useLocation()

  if (loading) {
    return (
      <div className="grid min-h-[40vh] place-items-center">
        <Skeleton className="h-10 w-40" />
      </div>
    )
  }

  if (!profile || profile.role !== "USER" || profile.isBlocked) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />
  }

  return <Outlet />
}
