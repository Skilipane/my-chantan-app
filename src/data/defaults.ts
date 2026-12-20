import texts from "./texts.json"
import { PRODUCTS } from "./products"
import reviews from "./reviews.json"
import faq from "./faq.json"

type Row = { title: string; body: string; slug: string }

// One flat dictionary key -> default French text, for the whole storefront.
export const DEFAULTS: Record<string, string> = {}
for (const r of texts as { id: string; text: string }[]) DEFAULTS[r.id] = r.text

for (const p of PRODUCTS) {
  ;(reviews as Row[])
    .filter((r) => r.slug === p.slug)
    .forEach((r, i) => {
      DEFAULTS[`p.${p.slug}.reviews.${i}.author`] = r.title
      DEFAULTS[`p.${p.slug}.reviews.${i}.text`] = r.body
    })
  ;(faq as Row[])
    .filter((r) => r.slug === p.slug)
    .forEach((r, i) => {
      DEFAULTS[`p.${p.slug}.faq.${i}.q`] = r.title
      DEFAULTS[`p.${p.slug}.faq.${i}.a`] = r.body
    })
}

// Number of items of each list (actives, usage, benefits, precautions, reviews, faq) per product.
export const LIST_LEN: Record<string, number> = {}
for (const key of Object.keys(DEFAULTS)) {
  const m = key.match(/^(p\.[^.]+\.[a-zA-Z]+)\.(\d+)\./) || key.match(/^(p\.[^.]+\.[a-zA-Z]+)\.(\d+)$/)
  if (m) LIST_LEN[m[1]] = Math.max(LIST_LEN[m[1]] ?? 0, Number(m[2]) + 1)
}

// Home page reviews reuse the first review of each product (editable under each product).
export const HOME_REVIEWS = PRODUCTS.map((p) => ({ slug: p.slug, index: 0 }))

export function groupOf(key: string): string {
  if (key.startsWith("p.")) return key.split(".")[1]
  return key.split(".")[0]
}
