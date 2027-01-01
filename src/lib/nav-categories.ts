import { useEffect, useState } from "react"

export type NavCategory = {
  id: string
  name: string
  slug: string
}

const PREFERRED_SLUGS = ["electronics", "fashion", "footwear", "home", "toy"]
export const NAV_CATEGORY_LIMIT = 5

export function useNavCategoryLimit() {
  const [limit, setLimit] = useState(4)

  useEffect(() => {
    const media = window.matchMedia("(min-width: 1024px)")
    const update = () => setLimit(media.matches ? 5 : 4)
    update()
    media.addEventListener("change", update)
    return () => media.removeEventListener("change", update)
  }, [])

  return limit
}

export function splitNavCategories(categories: NavCategory[], limit = NAV_CATEGORY_LIMIT) {
  const preferred = PREFERRED_SLUGS
    .map((slug) => categories.find((category) => category.slug === slug))
    .filter((category): category is NavCategory => Boolean(category))
  const rest = categories
    .filter((category) => !PREFERRED_SLUGS.includes(category.slug))
    .sort((a, b) => a.name.localeCompare(b.name))
  const ordered = [...preferred, ...rest]

  return {
    visible: ordered.slice(0, limit),
    more: ordered.slice(limit),
  }
}
