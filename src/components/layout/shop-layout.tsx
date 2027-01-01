import { useEffect, useState, type FormEvent } from "react"
import { Link, Outlet, useNavigate } from "react-router"
import { Menu, Search, ShoppingBag, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { StoreLogo } from "@/components/brand/store-logo"
import { CategoryNav } from "@/components/layout/category-nav"
import { PageContainer } from "@/components/shared/page-container"
import { SiteFooter } from "@/components/layout/site-footer"
import { api } from "@/lib/api"
import { useAuth } from "@/lib/auth"
import { splitNavCategories, useNavCategoryLimit, type NavCategory } from "@/lib/nav-categories"
import { buildCategoryUrl } from "@/lib/url-helpers"

export function ShopLayout() {
  const { profile } = useAuth()
  const navigate = useNavigate()
  const [query, setQuery] = useState("")
  const [open, setOpen] = useState(false)
  const [moreOpen, setMoreOpen] = useState(false)
  const [categories, setCategories] = useState<NavCategory[]>([])
  const limit = useNavCategoryLimit()
  const { visible, more } = splitNavCategories(categories, Math.max(limit, 5))

  useEffect(() => {
    void api<NavCategory[]>("/api/categories")
      .then(setCategories)
      .catch(() => setCategories([]))
  }, [])

  function onSearch(event: FormEvent) {
    event.preventDefault()
    const next = query.trim()
    navigate(next ? `/products?search=${encodeURIComponent(next)}` : "/products")
    setOpen(false)
  }

  return (
    <div className="flex min-h-svh flex-col bg-warm">
      <header className="sticky top-0 z-40 border-b border-border bg-card">
        <PageContainer className="flex h-16 items-center gap-3 px-5 md:px-6 lg:px-10">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger render={<Button variant="ghost" size="icon" className="md:hidden" />}>
              <Menu />
              <span className="sr-only">Open menu</span>
            </SheetTrigger>
            <SheetContent side="left">
              <SheetHeader>
                <SheetTitle>Shop</SheetTitle>
              </SheetHeader>
              <nav className="grid gap-3 px-4">
                <Link to="/" onClick={() => setOpen(false)}>Home</Link>
                <Link to="/products" onClick={() => setOpen(false)}>Products</Link>
                {visible.map((category) => (
                  <Link key={category.id} to={buildCategoryUrl(category)} onClick={() => setOpen(false)}>{category.name}</Link>
                ))}
                {more.length > 0 ? (
                  <div className="grid gap-3">
                    <button
                      type="button"
                      className="text-left"
                      aria-expanded={moreOpen}
                      onClick={() => setMoreOpen((current) => !current)}
                    >
                      {moreOpen ? "Fewer categories" : "More categories"}
                    </button>
                    {moreOpen ? more.map((category) => (
                      <Link
                        key={category.id}
                        to={buildCategoryUrl(category)}
                        onClick={() => {
                          setOpen(false)
                          setMoreOpen(false)
                        }}
                      >
                        {category.name}
                      </Link>
                    )) : null}
                  </div>
                ) : null}
                <Link to="/cart" onClick={() => setOpen(false)}>Cart</Link>
                <Link to={profile?.role === "USER" ? "/profile" : "/login"} onClick={() => setOpen(false)}>Account</Link>
              </nav>
            </SheetContent>
          </Sheet>
          <Link to="/" aria-label="OrderDine home" className="shrink-0">
            <StoreLogo />
          </Link>
          <CategoryNav categories={categories} />
          <form onSubmit={onSearch} className="ml-auto hidden w-56 shrink-0 xl:block">
            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search" className="pl-9" />
            </div>
          </form>
          <div className="ml-auto flex items-center gap-1 xl:ml-0">
            <Link to={profile?.role === "USER" ? "/profile" : "/login"} aria-label="Account">
              <Button variant="ghost" size="icon"><User /></Button>
            </Link>
            <Link to="/cart" aria-label="Cart">
              <Button variant="ghost" size="icon"><ShoppingBag /></Button>
            </Link>
          </div>
        </PageContainer>
      </header>
      <main className="flex-1">
        <Outlet />
      </main>
      <SiteFooter />
    </div>
  )
}
