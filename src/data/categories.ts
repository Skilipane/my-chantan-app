export type CategoryId = "visage" | "complement"

export const CATEGORIES: { id: CategoryId; slug: string }[] = [
  { id: "visage", slug: "soins-visage" },
  { id: "complement", slug: "complement-alimentaire-vitamine" },
]

export const categoryBySlug = (slug?: string) => CATEGORIES.find((c) => c.slug === slug)
export const categoryPath = (id: CategoryId) => `/categorie/${CATEGORIES.find((c) => c.id === id)!.slug}`
