import { useEffect, useRef, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { MotionItem, MotionReveal } from "@/components/MotionReveal"
import { useTx } from "@/lib/store"

export function Approach() {
  const tx = useTx()
  return (
    <section id="approche" className="scroll-mt-20 bg-background py-24 md:py-36">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 md:grid-cols-12 md:gap-16 md:px-8">
        <MotionReveal className="md:col-span-5">
          <MotionItem>
            <div className="relative">
              <img src="/assets/story-ritual.webp" alt="" loading="lazy" className="aspect-[4/5] w-full rounded-[var(--radius)] object-cover" />
              <span className="absolute -bottom-3 -end-3 -z-10 h-full w-full rounded-[var(--radius)] border border-accent" />
            </div>
          </MotionItem>
        </MotionReveal>
        <MotionReveal className="md:col-span-7">
          <MotionItem><p className="eyebrow">{tx("home.approach.kicker")}</p></MotionItem>
          <MotionItem><h2 className="mt-4 text-4xl text-primary md:text-5xl">{tx("home.approach.title")}</h2></MotionItem>
          <MotionItem><p className="mt-6 max-w-xl leading-relaxed text-muted-foreground">{tx("home.approach.text")}</p></MotionItem>
          <MotionItem>
            <ul className="mt-10 border-t border-border">
              {[1, 2, 3].map((n) => (
                <li key={n} className="flex items-baseline gap-5 border-b border-border py-4">
                  <span className="font-display text-lg text-accent">0{n}</span>
                  <span className="text-foreground">{tx(`home.approach.point${n}`)}</span>
                </li>
              ))}
            </ul>
          </MotionItem>
        </MotionReveal>
      </div>
    </section>
  )
}

const RITUAL_IMAGES = ["/products/sp-hydra-2.webp?v=2", "/products/sp-block-2.webp?v=2", "/products/sp-balm-2.webp?v=2"]

// Signature moment: a pinned (sticky) scroll-told section — the photo follows the step being read.
export function Ritual() {
  const tx = useTx()
  const [active, setActive] = useState(0)
  const refs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i))
        })
      },
      { rootMargin: "-45% 0px -45% 0px" },
    )
    refs.current.forEach((el) => el && io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <section className="bg-muted py-24 md:py-36">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 md:grid-cols-12 md:gap-16 md:px-8">
        <div className="md:col-span-5">
          <div className="md:sticky md:top-28">
            <p className="eyebrow">{tx("home.ritual.kicker")}</p>
            <h2 className="mt-4 text-4xl text-primary md:text-5xl">{tx("home.ritual.title")}</h2>
            <div className="relative mt-8 aspect-square w-full overflow-hidden rounded-[var(--radius)] bg-primary">
              <AnimatePresence mode="sync">
                <motion.img
                  key={active}
                  src={RITUAL_IMAGES[active]}
                  alt=""
                  className="absolute inset-0 h-full w-full object-cover"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.7 }}
                />
              </AnimatePresence>
              <div className="absolute inset-x-0 bottom-0 flex gap-2 p-4">
                {[0, 1, 2].map((i) => (
                  <span key={i} className={"h-1 flex-1 rounded-full transition-colors duration-500 " + (i <= active ? "bg-accent" : "bg-white/40")} />
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="md:col-span-7">
          {[1, 2, 3].map((n) => (
            <div
              key={n}
              ref={(el) => (refs.current[n - 1] = el)}
              data-i={n - 1}
              className="flex min-h-[44vh] flex-col justify-center border-t border-border py-10 md:min-h-[62vh]"
            >
              <span className="font-display text-7xl text-accent md:text-8xl">0{n}</span>
              <h3 className="mt-4 text-3xl text-primary md:text-4xl">{tx(`home.ritual.step${n}.title`)}</h3>
              <p className="mt-4 max-w-md leading-relaxed text-muted-foreground">{tx(`home.ritual.step${n}.text`)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function SunBreak() {
  const tx = useTx()
  return (
    <section className="on-media relative flex min-h-[70vh] items-end overflow-hidden bg-primary">
      <img src="/assets/break-sun.webp" alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
      <MotionReveal className="relative mx-auto w-full max-w-6xl px-5 pb-16 md:px-8 md:pb-24">
        <MotionItem><h2 className="max-w-3xl text-4xl text-foreground md:text-6xl">{tx("home.break.title")}</h2></MotionItem>
        <MotionItem><p className="mt-5 max-w-xl text-lg text-muted-foreground">{tx("home.break.text")}</p></MotionItem>
      </MotionReveal>
    </section>
  )
}

export function Botanical() {
  const tx = useTx()
  return (
    <section className="bg-background py-24 md:py-36">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 md:grid-cols-12 md:gap-16 md:px-8">
        <MotionReveal className="md:col-span-7">
          <MotionItem><p className="eyebrow">{tx("home.botanical.kicker")}</p></MotionItem>
          <MotionItem><h2 className="mt-4 text-4xl text-primary md:text-5xl">{tx("home.botanical.title")}</h2></MotionItem>
          <MotionItem><p className="mt-6 max-w-xl leading-relaxed text-muted-foreground">{tx("home.botanical.text")}</p></MotionItem>
          <MotionItem>
            <dl className="mt-12 grid grid-cols-2 gap-x-8 gap-y-8 md:grid-cols-4">
              {[1, 2, 3, 4].map((n) => (
                <div key={n} className="border-t border-primary/30 pt-4">
                  <dt className="font-display text-3xl text-primary">{tx(`home.stat${n}.value`)}</dt>
                  <dd className="mt-1 text-xs text-muted-foreground">{tx(`home.stat${n}.label`)}</dd>
                </div>
              ))}
            </dl>
          </MotionItem>
        </MotionReveal>
        <MotionReveal className="md:col-span-5">
          <MotionItem>
            <div className="relative">
              <img src="/assets/story-botanical.webp" alt="" loading="lazy" className="aspect-[4/5] w-full rounded-[var(--radius)] object-cover" />
              <span className="absolute -bottom-3 -start-3 -z-10 h-full w-full rounded-[var(--radius)] border border-accent" />
            </div>
          </MotionItem>
        </MotionReveal>
      </div>
    </section>
  )
}
