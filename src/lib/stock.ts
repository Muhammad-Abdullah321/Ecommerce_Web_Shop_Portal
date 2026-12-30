export function stockStatus(stock: number) {
  if (stock < 1) {
    return { text: "Out of stock", className: "text-destructive" }
  }
  if (stock <= 5) {
    return { text: `Only ${stock} left`, className: "text-warning" }
  }
  return { text: `${stock} left`, className: "text-muted-foreground" }
}
