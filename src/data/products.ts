import type { CategoryId } from "./categories"

export interface ProductMeta {
  slug: string
  category: CategoryId
  code: string
  images: string[]
  before: string
  after: string
  defaultPrice: number
  defaultStock: number
}

export const PRODUCTS: ProductMeta[] = [
  {
    slug: "sp-hydra",
    category: "visage",
    code: "SP-HYDRA",
    images: ["/products/sp-hydra-1.webp?v=2", "/products/sp-hydra-2.webp?v=2", "/products/sp-hydra-3.webp?v=2"],
    before: "/results/hydra-before.webp?v=2",
    after: "/results/hydra-after.webp?v=3",
    defaultPrice: 149,
    defaultStock: 100,
  },
  {
    slug: "sp-block-50",
    category: "visage",
    code: "SP-BLOCK 50",
    images: ["/products/sp-block-1.webp?v=2", "/products/sp-block-2.webp?v=2", "/products/sp-block-3.webp?v=2"],
    before: "/results/block-before.webp?v=3",
    after: "/results/block-after.webp?v=3",
    defaultPrice: 169,
    defaultStock: 100,
  },
  {
    slug: "sp-balm",
    category: "visage",
    code: "SP-BALM",
    images: ["/products/sp-balm-1.webp?v=2", "/products/sp-balm-2.webp?v=2", "/products/sp-balm-3.webp?v=2"],
    before: "/results/balm-before.webp?v=3",
    after: "/results/balm-after.webp?v=3",
    defaultPrice: 89,
    defaultStock: 100,
  },
  {
    slug: "sparta-hair",
    category: "complement",
    code: "SPARTA HAIR+",
    images: ["/products/sparta-hair-1.webp", "/products/sparta-hair-2.webp", "/products/sparta-hair-3.webp"],
    before: "/results/hair-before.webp",
    after: "/results/hair-after.webp",
    defaultPrice: 249,
    defaultStock: 100,
  },
]

export const HERO_SLIDES = ["/assets/hero-1.webp", "/assets/hero-2.webp", "/assets/hero-3.webp"]
