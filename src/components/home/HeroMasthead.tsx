import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useTx } from "@/lib/store"
import { HERO_SLIDES } from "@/data/products"
import { useTranslation } from 'react-i18next'

const EASE = [0.22, 1, 0.36, 1] as const

// Mobile focal point per slide (x position of the product in each wide photo)
const MOBILE_FOCUS = ["100% 50%", "0% 50%", "80% 50%"]

export default function HeroMasthead() {
  const { t } = useTranslation()
  const tx = useTx()
  const reduced = useReducedMotion()
  const [slide, setSlide] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setSlide((s) => (s + 1) % HERO_SLIDES.length), 5200)
    return () => clearInterval(id)
  }, [])

  const words = tx("home.hero.title").split(" ")
  const rise = (delay: number) =>
    reduced ? {} : { initial: { opacity: 0, y: 22 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6, ease: EASE, delay } }

  return (
    <section className="bg-background pt-14 md:pt-20">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <motion.div {...rise(0)} className="flex items-center gap-4">
          <span className="gold-rule w-16" />
          <span className="eyebrow">{tx("home.hero.kicker")}</span>
        </motion.div>

        <h1 className="mt-6 text-[clamp(3rem,8vw,7rem)] font-semibold leading-[1.02] tracking-[-0.03em] text-primary">
          {words.map((w, i) => (
            <span key={i} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
              <motion.span
                className="inline-block"
                initial={reduced ? false : { y: "105%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.7, ease: EASE, delay: 0.08 + i * 0.07 }}
              >
                {w}&nbsp;
              </motion.span>
            </span>
          ))}
        </h1>

        <div className="mt-10 h-px w-full bg-border" />
        <div className="grid gap-8 py-8 md:grid-cols-12 md:items-center">
          <motion.p {...rise(0.5)} className="max-w-xl text-base leading-relaxed text-muted-foreground md:col-span-6 md:text-lg">
            {tx("home.hero.subtitle")}
          </motion.p>
          <motion.div {...rise(0.58)} className="flex flex-wrap gap-3 md:col-span-6 md:justify-end">
            <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
              <Link to="/#collection">
                {tx("home.hero.cta1")} <ArrowRight className="ms-2 h-4 w-4 rtl:rotate-180" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
              <Link to="/#approche">{tx("home.hero.cta2")}</Link>
            </Button>
          </motion.div>
        </div>
        <motion.ul {...rise(0.66)} className="flex flex-wrap gap-x-8 gap-y-2 border-t border-border py-4 text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">
          <li>{tx("home.hero.meta1")}</li>
          <li>{tx("home.hero.meta2")}</li>
          <li>{tx("home.hero.meta3")}</li>
        </motion.ul>
      </div>

      <motion.div
        {...(reduced ? {} : { initial: { opacity: 0, scale: 1.02 }, animate: { opacity: 1, scale: 1 }, transition: { duration: 0.9, ease: EASE, delay: 0.7 } })}
        className="mx-auto mt-6 max-w-[1400px] px-0 md:px-8"
      >
        <div className="on-media relative h-[56vh] min-h-[340px] overflow-hidden bg-primary md:rounded-[var(--radius)]">
          <AnimatePresence mode="sync">
            <motion.img
              key={slide}
              src={HERO_SLIDES[slide]}
              alt={tx(`home.slide.${slide + 1}`)}
              className="absolute inset-0 h-full w-full object-cover [object-position:var(--hp)] md:[object-position:50%_50%]"
              style={{ ["--hp" as string]: MOBILE_FOCUS[slide] }}
              initial={{ opacity: 0, scale: 1.06 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.4, ease: "easeOut" }}
            />
          </AnimatePresence>
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-6 p-5 md:p-8">
            <p className="font-display text-xl text-foreground md:text-3xl">{tx(`home.slide.${slide + 1}`)}</p>
            <div className="flex gap-2">
              {HERO_SLIDES.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setSlide(i)}
                  aria-label={t("Photo")}
                  className={"h-1.5 rounded-full transition-all duration-500 " + (i === slide ? "w-10 bg-accent" : "w-4 bg-white/50")}
                />
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
