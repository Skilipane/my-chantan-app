import { useState } from "react"
import { Link, useParams } from "react-router-dom"
import { ArrowLeft, Check, ShoppingBag, Star } from "lucide-react"
import Layout from "@/components/Layout"
import TrustBadges from "@/components/TrustBadges"
import ProductMore from "@/components/ProductMore"
import { Button } from "@/components/ui/button"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { MotionItem, MotionReveal } from "@/components/MotionReveal"
import { formatDh, useStore, useTx } from "@/lib/store"
import { LIST_LEN } from "@/data/defaults"
import NotFound from "@/pages/NotFound"

const range = (n: number) => Array.from({ length: n }, (_, i) => i)

function Block({ title, children, tone = "bg-background" }: { title: string; children: React.ReactNode; tone?: string }) {
  return (
    <section className={tone + " py-16 md:py-24"}>
      <MotionReveal className="mx-auto grid max-w-6xl gap-8 px-5 md:grid-cols-12 md:gap-14 md:px-8">
        <MotionItem className="md:col-span-4"><h2 className="text-3xl text-primary md:text-4xl">{title}</h2></MotionItem>
        <MotionItem className="md:col-span-8">{children}</MotionItem>
      </MotionReveal>
    </section>
  )
}

export default function ProductPage() {
  const { slug = "" } = useParams()
  const tx = useTx()
  const { catalog, loading } = useStore()
  const [img, setImg] = useState(0)
  const product = catalog.find((p) => p.slug === slug)

  if (!product) return loading ? <Layout><div className="min-h-[60vh]" /></Layout> : <NotFound />
  const k = (f: string) => `p.${slug}.${f}`
  const n = (f: string) => LIST_LEN[k(f)] ?? 0
  const out = product.stock !== null && product.stock <= 0
  const low = product.stock !== null && product.stock > 0 && product.stock <= 10

  return (
    <Layout>
      <section className="bg-background pb-16 pt-8 md:pb-24">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <Link to="/#collection" className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary">
            <ArrowLeft className="h-4 w-4 rtl:rotate-180" /> {tx("product.back")}
          </Link>
          <div className="mt-8 grid gap-10 md:grid-cols-12 md:gap-14">
            <div className="md:col-span-7">
              <div className="aspect-square overflow-hidden rounded-[var(--radius)] bg-white">
                <img src={product.images[img]} alt={product.code} className="h-full w-full object-contain" />
              </div>
              <div className="mt-4 grid grid-cols-3 gap-3">
                {product.images.map((src, i) => (
                  <button key={src} onClick={() => setImg(i)} className={"aspect-square overflow-hidden rounded-md bg-white transition-opacity " + (i === img ? "ring-2 ring-accent" : "opacity-70 hover:opacity-100")}>
                    <img src={src} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            </div>
            <div className="md:col-span-5">
              <div className="md:sticky md:top-28">
                <p className="eyebrow">{product.code}</p>
                <h1 className="mt-3 text-4xl leading-[1.08] text-primary md:text-5xl">{tx(k("title"))}</h1>
                <p className="mt-3 text-muted-foreground">{tx(k("tagline"))} · {tx(k("size"))}</p>
                <div className="mt-6 flex items-baseline gap-4">
                  <span className="font-display text-4xl text-foreground">{formatDh(product.price)}</span>
                  <span className={"text-sm font-medium " + (out ? "text-destructive" : "text-success")}>
                    {out ? tx("product.outOfStock") : low ? tx("product.lowStock") : tx("product.inStock")}
                  </span>
                </div>
                {out ? (
                  <Button size="lg" disabled className="mt-7 w-full"><ShoppingBag className="me-2 h-5 w-5" />{tx("product.outOfStock")}</Button>
                ) : (
                  <Button asChild size="lg" className="mt-7 w-full bg-primary text-primary-foreground hover:bg-primary/90">
                    <Link to={`/commande/${slug}`}><ShoppingBag className="me-2 h-5 w-5" />{tx("product.buy")}</Link>
                  </Button>
                )}
                <div className="my-8 h-px bg-border" />
                <TrustBadges />
              </div>
            </div>
          </div>
        </div>
      </section>

      <Block title={tx("product.sec.description")} tone="bg-muted">
        <p className="text-lg leading-relaxed text-foreground/90">{tx(k("description"))}</p>
      </Block>

      <Block title={tx("product.sec.actives")}>
        <ul className="border-t border-border">
          {range(n("actives")).map((i) => (
            <li key={i} className="grid gap-1 border-b border-border py-5 md:grid-cols-5 md:gap-6">
              <span className="font-display text-xl text-primary md:col-span-2">{tx(k(`actives.${i}.name`))}</span>
              <span className="text-muted-foreground md:col-span-3">{tx(k(`actives.${i}.text`))}</span>
            </li>
          ))}
        </ul>
      </Block>

      <Block title={tx("product.sec.usage")} tone="bg-muted">
        <ol className="border-t border-border">
          {range(n("usage")).map((i) => (
            <li key={i} className="flex items-baseline gap-5 border-b border-border py-5">
              <span className="font-display text-2xl text-accent">0{i + 1}</span>
              <span className="text-foreground/90">{tx(k(`usage.${i}`))}</span>
            </li>
          ))}
        </ol>
      </Block>

      <Block title={tx("product.sec.benefits")}>
        <ul className="grid gap-4 sm:grid-cols-2">
          {range(n("benefits")).map((i) => (
            <li key={i} className="flex gap-3">
              <Check className="mt-1 h-5 w-5 shrink-0 text-accent" />
              <span className="text-foreground/90">{tx(k(`benefits.${i}`))}</span>
            </li>
          ))}
        </ul>
      </Block>

      <Block title={tx("product.sec.results")} tone="bg-muted">
        <div className="grid grid-cols-2 gap-4">
          {[{ src: product.before, label: "product.before" }, { src: product.after, label: "product.after" }].map((x) => (
            <figure key={x.label} className="relative overflow-hidden rounded-[var(--radius)]">
              <img src={x.src} alt={tx(x.label)} loading="lazy" className="aspect-square w-full object-cover" />
              <figcaption className="absolute start-3 top-3 rounded-full bg-primary px-4 py-1 text-xs font-semibold uppercase tracking-widest text-primary-foreground">{tx(x.label)}</figcaption>
            </figure>
          ))}
        </div>
        <p className="mt-4 text-sm text-muted-foreground">{tx(k("baCaption"))}</p>
      </Block>

      <Block title={tx("product.sec.precautions")}>
        <ul className="border-t border-border">
          {range(n("precautions")).map((i) => (
            <li key={i} className="border-b border-border py-4 text-foreground/90">{tx(k(`precautions.${i}`))}</li>
          ))}
        </ul>
      </Block>

      <Block title={tx("product.sec.reviews")} tone="bg-muted">
        <div className="border-t border-border">
          {range(n("reviews")).map((i) => (
            <blockquote key={i} className="border-b border-border py-8">
              <div className="mb-3 flex gap-1 text-accent">{range(5).map((s) => <Star key={s} className="h-4 w-4 fill-current" />)}</div>
              <p className="font-display text-xl italic leading-snug text-foreground md:text-2xl">« {tx(k(`reviews.${i}.text`))} »</p>
              <footer className="mt-3 text-sm text-muted-foreground">{tx(k(`reviews.${i}.author`))}</footer>
            </blockquote>
          ))}
        </div>
      </Block>

      <Block title={tx("product.sec.faq")}>
        <Accordion type="single" collapsible className="border-t border-border">
          {range(n("faq")).map((i) => (
            <AccordionItem key={i} value={`f${i}`}>
              <AccordionTrigger className="text-start text-base hover:no-underline">{tx(k(`faq.${i}.q`))}</AccordionTrigger>
              <AccordionContent className="leading-relaxed text-muted-foreground">{tx(k(`faq.${i}.a`))}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Block>

      <ProductMore currentSlug={slug} />
    </Layout>
  )
}
