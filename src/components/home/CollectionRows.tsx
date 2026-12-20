import type { ReactNode } from "react"
import { Link } from "react-router-dom"
import { ArrowUpRight } from "lucide-react"
import { MotionItem, MotionReveal } from "@/components/MotionReveal"
import { formatDh, useStore, useTx, type CatalogProduct } from "@/lib/store"

export function Intro() {
  const tx = useTx()
  return (
    <section className="bg-background py-24 md:py-36">
      <MotionReveal className="mx-auto max-w-6xl px-5 md:px-8">
        <MotionItem>
          <p className="max-w-5xl font-display text-3xl leading-[1.15] text-primary md:text-5xl">{tx("home.intro.text")}</p>
        </MotionItem>
      </MotionReveal>
    </section>
  )
}

function PlainItem({ children }: { children: ReactNode }) {
  return <div>{children}</div>
}

export function ProductRows({ products, instant = false }: { products: CatalogProduct[]; instant?: boolean }) {
  const tx = useTx()
  const Item = instant ? PlainItem : MotionItem
  return (
    <div className="mt-14 border-t border-border">
          {products.map((p, i) => (
            <Item key={p.slug}>
              <Link
                to={`/produit/${p.slug}`}
                className="group grid grid-cols-[auto_1fr] items-center gap-5 py-8 transition-colors hover:text-primary md:grid-cols-[3rem_9rem_1fr_auto] md:gap-10"
              >
                <span className="hidden font-display text-2xl text-accent md:block">{String(i + 1).padStart(2, "0")}</span>
                <img
                  src={p.images[0]}
                  alt={p.code}
                  loading={instant || i < 2 ? "eager" : "lazy"}
                  decoding="async"
                  width={144}
                  height={144}
                  className="h-28 w-28 rounded-md bg-white object-contain md:h-36 md:w-36"
                />
                <div>
                  <p className="eyebrow !text-accent-foreground/60">{p.code}</p>
                  <h3 className="mt-2 text-2xl leading-tight text-foreground transition-colors group-hover:text-primary md:text-3xl">
                    {tx(`p.${p.slug}.title`)}
                  </h3>
                  <p className="mt-2 max-w-xl text-sm text-muted-foreground md:text-base">{tx(`p.${p.slug}.tagline`)}</p>
                  <p className="mt-3 font-medium md:hidden">{formatDh(p.price)}</p>
                </div>
                <div className="hidden items-center gap-4 md:flex">
                  <span className="text-lg font-medium">{formatDh(p.price)}</span>
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-primary/30 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <ArrowUpRight className="h-5 w-5 rtl:-scale-x-100" />
                  </span>
                </div>
              </Link>
              <div className="h-px bg-border" />
            </Item>
          ))}
    </div>
  )
}

export function CollectionRows() {
  const tx = useTx()
  const { catalog } = useStore()
  return (
    <section id="collection" className="scroll-mt-20 bg-muted py-24 md:py-36">
      <MotionReveal className="mx-auto max-w-6xl px-5 md:px-8">
        <MotionItem>
          <p className="eyebrow">{tx("home.collection.kicker")}</p>
          <h2 className="mt-4 max-w-3xl text-4xl text-primary md:text-6xl">{tx("home.collection.title")}</h2>
        </MotionItem>
        <ProductRows products={catalog.filter((p) => p.category === "visage")} />
      </MotionReveal>
    </section>
  )
}
