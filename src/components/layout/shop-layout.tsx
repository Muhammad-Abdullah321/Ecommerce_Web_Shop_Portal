import { useEffect, useState, type FormEvent } from "react"
import { Link, Outlet, useNavigate } from "react-router"
import { Menu, Search, ShoppingBag, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { StoreLogo } from "@/components/brand/store-logo"
import { PageContainer } from "@/components/shared/page-container"
import { SiteFooter } from "@/components/layout/site-footer"
import { api } from "@/lib/api"
import { useAuth } from "@/lib/auth"

type Category = { id: string; name: string; slug: string }

const featuredSlugs = ["electronics", "fashion", "footwear", "home"]

export function ShopLayout() {
  const { profile } = useAuth()
  const navigate = useNavigate()
  const [query, setQuery] = useState("")
  const [open, setOpen] = useState(false)
  const [categories, setCategories] = useState<Category[]>([])

  useEffect(() => {
    void api<Category[]>("/api/categories")
      .then((cats) => {
        const featured = featuredSlugs
          .map((slug) => cats.find((category) => category.slug === slug))
          .filter((category): category is Category => Boolean(category))
        setCategories(featured)
      })
      .catch(() => setCategories([]))
  }, [])

  function onSearch(event: FormEvent) {
    event.preventDefault()
    const next = query.trim()
    navigate(next ? `/products?search=${encodeURIComponent(next)}` : "/products")
    setOpen(false)
  }

  return (
    <div className="flex min-h-svh flex-col bg-background">
      <header className="sticky top-0 z-40 border-b border-border bg-background">
        <PageContainer className="flex h-16 items-center gap-4">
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
                {categories.map((category) => (
                  <Link key={category.id} to={`/categories/${category.id}`} onClick={() => setOpen(false)}>{category.name}</Link>
                ))}
                <Link to="/cart" onClick={() => setOpen(false)}>Cart</Link>
                <Link to={profile?.role === "USER" ? "/profile" : "/login"} onClick={() => setOpen(false)}>Account</Link>
              </nav>
            </SheetContent>
          </Sheet>
          <Link to="/" aria-label="OrderDine home" className="shrink-0">
            <StoreLogo />
          </Link>
          <nav className="hidden items-center gap-6 text-sm md:flex">
            <Link to="/products" className="hover:text-muted-foreground">Products</Link>
            {categories.map((category) => (
              <Link key={category.id} to={`/categories/${category.id}`} className="hover:text-muted-foreground">{category.name}</Link>
            ))}
          </nav>
          <form onSubmit={onSearch} className="ml-auto hidden max-w-sm flex-1 lg:block">
            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search" className="pl-9" />
            </div>
          </form>
          <div className="ml-auto flex items-center gap-1 lg:ml-0">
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
