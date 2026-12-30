const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

type NamedRecord = {
  id: string
  name?: string | null
}

export function slugify(text: string) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
}

export function extractUuid(param?: string | null) {
  if (!param) return ""
  const value = decodeURIComponent(param)
  if (value.length >= 36) {
    const candidate = value.slice(-36)
    if (UUID_PATTERN.test(candidate)) return candidate
  }
  return UUID_PATTERN.test(value) ? value : ""
}

function buildNamedUrl(basePath: "/products" | "/categories", record: NamedRecord) {
  const slug = record.name ? slugify(record.name) : ""
  return slug ? `${basePath}/${slug}-${record.id}` : `${basePath}/${record.id}`
}

export function buildProductUrl(product: NamedRecord) {
  return buildNamedUrl("/products", product)
}

export function buildCategoryUrl(category: NamedRecord) {
  return buildNamedUrl("/categories", category)
}
