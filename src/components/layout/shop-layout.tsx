import { useState, type FormEvent } from "react"
import { Link, Outlet, useNavigate } from "react-router"
import { Menu, Search, ShoppingBag, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { PageContainer } from "@/components/shared/page-container"
import { useAuth } from "@/lib/auth"

export function ShopLayout() {
  const { profile } = useAuth()
  const navigate = useNavigate()
  const [query, setQuery] = useState("")
  const [open, setOpen] = useState(false)

  function onSearch(event: FormEvent) {
    event.preventDefault()
    const next = query.trim()
    navigate(next ? `/products?search=${encodeURIComponent(next)}` : "/products")
    setOpen(false)
  }

  return (
    <div className="min-h-svh bg-background">
      <header className="border-b border-border bg-background">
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
                <Link to="/cart" onClick={() => setOpen(false)}>Cart</Link>
                <Link to={profile?.role === "USER" ? "/profile" : "/login"} onClick={() => setOpen(false)}>Account</Link>
              </nav>
            </SheetContent>
          </Sheet>
          <Link to="/" className="font-heading text-2xl">Atelier</Link>
          <nav className="hidden items-center gap-6 text-sm md:flex">
            <Link to="/products" className="hover:text-muted-foreground">Products</Link>
          </nav>
          <form onSubmit={onSearch} className="ml-auto hidden max-w-sm flex-1 md:block">
            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search" className="pl-9" />
            </div>
          </form>
          <div className="ml-auto flex items-center gap-1 md:ml-0">
            <Link to={profile?.role === "USER" ? "/profile" : "/login"} aria-label="Account">
              <Button variant="ghost" size="icon"><User /></Button>
            </Link>
            <Link to="/cart" aria-label="Cart">
              <Button variant="ghost" size="icon"><ShoppingBag /></Button>
            </Link>
          </div>
        </PageContainer>
      </header>
      <main>
        <Outlet />
      </main>
      <footer className="mt-16 border-t border-border py-8">
        <PageContainer>
          <p className="text-sm text-muted-foreground">Atelier. A considered catalog.</p>
        </PageContainer>
      </footer>
    </div>
  )
}
