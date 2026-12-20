import { Link } from "react-router-dom"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { MotionItem, MotionReveal } from "@/components/MotionReveal"
import { PhotoGrid } from "@/components/PhotoGrid"
import { useStore, useTx } from "@/lib/store"
import { HOME_REVIEWS } from "@/data/defaults"
import { useTranslation } from 'react-i18next'

const GALLERY = [
  "/products/sp-hydra-2.webp?v=2", "/products/sp-hydra-3.webp?v=2", "/products/sp-block-2.webp?v=2", "/products/sp-block-3.webp?v=2",
  "/products/sp-balm-2.webp?v=2", "/products/sp-balm-3.webp?v=2",
]

export function Gallery() {
  const tx = useTx()
  return (
    <section className="bg-muted py-24 md:py-36">
      <MotionReveal className="mx-auto max-w-6xl px-5 md:px-8">
        <MotionItem>
          <p className="eyebrow">{tx("home.gallery.kicker")}</p>
          <h2 className="mt-4 max-w-3xl text-4xl text-primary md:text-5xl">{tx("home.gallery.title")}</h2>
        </MotionItem>
        <MotionItem className="mt-12">
          <PhotoGrid items={GALLERY.map((src) => ({ src, alt: "VITASPARTA" }))} />
        </MotionItem>
      </MotionReveal>
    </section>
  )
}

export function HomeReviews() {
  const { t } = useTranslation()
  const tx = useTx()
  const { catalog } = useStore()
  const picks = HOME_REVIEWS.filter((r) => catalog.some((p) => p.slug === r.slug)).slice(0, 3)
  return (
    <section id="avis" className="scroll-mt-20 bg-background py-24 md:py-36">
      <MotionReveal className="mx-auto max-w-6xl px-5 md:px-8">
        <MotionItem>
          <p className="eyebrow">{tx("home.reviews.kicker")}</p>
          <h2 className="mt-4 text-4xl text-primary md:text-5xl">{tx("home.reviews.title")}</h2>
        </MotionItem>
        <div className="mt-14 border-t border-border">
          {picks.map((r, i) => (
            <MotionItem key={r.slug} className="grid gap-6 border-b border-border py-10 md:grid-cols-12">
              <p className="font-display text-sm uppercase tracking-widest text-accent md:col-span-3">
                {String(i + 1).padStart(2, "0")} · {r.slug === "sp-block-50" ? t("SP-BLOCK 50") : r.slug === "sparta-hair" ? t("SPARTA HAIR+") : r.slug.toUpperCase()}
              </p>
              <blockquote className="md:col-span-9">
                <p className="font-display text-2xl italic leading-snug text-foreground md:text-3xl">« {tx(`p.${r.slug}.reviews.${r.index}.text`)} »</p>
                <footer className="mt-4 text-sm text-muted-foreground">{tx(`p.${r.slug}.reviews.${r.index}.author`)}</footer>
              </blockquote>
            </MotionItem>
          ))}
        </div>
      </MotionReveal>
    </section>
  )
}

export function FinalCta() {
  const tx = useTx()
  return (
    <section className="bg-primary py-24 text-primary-foreground md:py-32">
      <MotionReveal className="mx-auto max-w-6xl px-5 md:px-8">
        <MotionItem><h2 className="max-w-3xl text-4xl md:text-6xl">{tx("home.cta.title")}</h2></MotionItem>
        <MotionItem><p className="mt-5 max-w-xl text-primary-foreground/75">{tx("home.cta.text")}</p></MotionItem>
        <MotionItem>
          <Button asChild size="lg" className="mt-9 bg-accent text-accent-foreground hover:bg-accent/90">
            <Link to="/#collection">{tx("home.cta.button")} <ArrowRight className="ms-2 h-4 w-4 rtl:rotate-180" /></Link>
          </Button>
        </MotionItem>
      </MotionReveal>
    </section>
  )
}
