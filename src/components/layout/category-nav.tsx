import { useEffect, useRef, useState } from "react"
import { Link, useLocation } from "react-router"
import { ChevronDown } from "lucide-react"
import { buildCategoryUrl } from "@/lib/url-helpers"
import { splitNavCategories, useNavCategoryLimit, type NavCategory } from "@/lib/nav-categories"
import { cn } from "cn"

type CategoryNavProps = {
  categories: NavCategory[]
}

export function CategoryNav({ categories }: CategoryNavProps) {
  const location = useLocation()
  const [open, setOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)
  const limit = useNavCategoryLimit()
  const { visible, more } = splitNavCategories(categories, limit)

  useEffect(() => {
    if (!open) return

    function onPointerDown(event: MouseEvent) {
      if (!menuRef.current?.contains(event.target as Node)) {
        setOpen(false)
      }
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false)
    }

    document.addEventListener("mousedown", onPointerDown)
    document.addEventListener("keydown", onKeyDown)
    return () => {
      document.removeEventListener("mousedown", onPointerDown)
      document.removeEventListener("keydown", onKeyDown)
    }
  }, [open])

  return (
    <nav className="hidden min-w-0 flex-1 items-center gap-4 text-sm md:flex lg:gap-5">
      <NavLink to="/products" active={location.pathname === "/products"} onClick={() => setOpen(false)}>Products</NavLink>
      {visible.map((category) => {
        const to = buildCategoryUrl(category)
        return (
          <NavLink key={category.id} to={to} active={location.pathname === to} onClick={() => setOpen(false)}>
            {category.name}
          </NavLink>
        )
      })}
      {more.length > 0 ? (
        <div className="relative" ref={menuRef}>
          <button
            type="button"
            className={cn(
              "inline-flex items-center gap-1 hover:text-muted-foreground",
              open && "text-muted-foreground",
            )}
            aria-expanded={open}
            aria-haspopup="menu"
            onClick={() => setOpen((current) => !current)}
          >
            More
            <ChevronDown className={cn("size-4 transition-transform", open && "rotate-180")} />
          </button>
          {open ? (
            <div
              role="menu"
              className="absolute top-[calc(100%+12px)] left-0 z-50 max-h-80 w-64 overflow-y-auto rounded-[10px] border border-border bg-card p-2 shadow-sm"
            >
              {more.map((category) => {
                const to = buildCategoryUrl(category)
                return (
                  <Link
                    key={category.id}
                    role="menuitem"
                    to={to}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "block rounded-[6px] px-3 py-2 hover:bg-warm",
                      location.pathname === to && "bg-warm",
                    )}
                  >
                    {category.name}
                  </Link>
                )
              })}
            </div>
          ) : null}
        </div>
      ) : null}
    </nav>
  )
}

function NavLink({
  to,
  active,
  onClick,
  children,
}: {
  to: string
  active: boolean
  onClick: () => void
  children: string
}) {
  return (
    <Link to={to} onClick={onClick} className={cn("shrink-0 hover:text-muted-foreground", active && "text-muted-foreground")}>
      {children}
    </Link>
  )
}
