import { useRef } from "react"
import { Link } from "react-router-dom"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { formatDh, useStore, useTx } from "@/lib/store"
import { useTranslation } from 'react-i18next'

export default function ProductMore({ currentSlug }: { currentSlug: string }) {
  const { t } = useTranslation()
  const tx = useTx()
  const { catalog } = useStore()
  const ref = useRef<HTMLDivElement>(null)
  const others = catalog.filter((p) => p.slug !== currentSlug)
  const scroll = (dir: number) => ref.current?.scrollBy({ left: dir * 320, behavior: "smooth" })

  return (
    <section className="bg-muted py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="flex items-end justify-between gap-6">
          <h2 className="text-3xl text-primary md:text-4xl">{tx("product.sec.more")}</h2>
          <div className="flex gap-2" dir="ltr">
            <button onClick={() => scroll(-1)} aria-label={t("Précédent")} className="flex h-11 w-11 items-center justify-center rounded-full border border-primary/30 text-primary transition-colors hover:bg-primary hover:text-primary-foreground"><ChevronLeft className="h-5 w-5" /></button>
            <button onClick={() => scroll(1)} aria-label={t("Suivant")} className="flex h-11 w-11 items-center justify-center rounded-full border border-primary/30 text-primary transition-colors hover:bg-primary hover:text-primary-foreground"><ChevronRight className="h-5 w-5" /></button>
          </div>
        </div>
        <div ref={ref} className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-2">
          {others.map((p) => (
            <Link key={p.slug} to={`/produit/${p.slug}`} className="group w-64 shrink-0 snap-start md:w-72">
              <div className="aspect-square overflow-hidden rounded-[var(--radius)] bg-white">
                <img src={p.images[0]} alt={p.code} loading="lazy" className="h-full w-full object-contain transition-transform duration-700 group-hover:scale-105" />
              </div>
              <p className="eyebrow mt-4 !text-accent-foreground/60">{p.code}</p>
              <h3 className="mt-1 text-xl leading-snug transition-colors group-hover:text-primary">{tx(`p.${p.slug}.title`)}</h3>
              <p className="mt-1 text-sm font-medium">{formatDh(p.price)}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
