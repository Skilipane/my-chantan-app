import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { Menu, X } from "lucide-react"
import { useTx } from "@/lib/store"
import { useTranslation } from 'react-i18next'
import { LanguageToggle } from "./LanguageToggle"
import { categoryPath } from "@/data/categories"

const LINKS = [
  { to: "/", key: "nav.home" },
  { to: categoryPath("visage"), key: "nav.cat.visage" },
  { to: categoryPath("complement"), key: "nav.cat.complement" },
  { to: "/#approche", key: "nav.approach" },
  { to: "/#avis", key: "nav.reviews" },
]

export default function Navbar() {
  const { t } = useTranslation()
  const tx = useTx()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={
        "sticky top-0 z-40 bg-primary text-primary-foreground transition-shadow duration-300 " +
        (scrolled ? "shadow-lg border-b border-accent/30 backdrop-blur" : "border-b border-transparent")
      }
    >
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between gap-6 px-5 md:px-8">
        <Link to="/" className="flex items-center" aria-label="VITASPARTA">
          <img src="/assets/logo.webp" alt="VITASPARTA" className="h-12 w-auto md:h-14" />
        </Link>

        <nav className="hidden items-center gap-6 lg:flex xl:gap-8">
          {LINKS.map((l) => (
            <Link
              key={l.key}
              to={l.to}
              className="whitespace-nowrap text-sm font-medium tracking-wide text-primary-foreground/85 transition-colors hover:text-accent"
            >
              {tx(l.key)}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <div className="[&>button]:border-accent/60 [&>button]:text-primary-foreground [&>button:hover]:bg-accent [&>button:hover]:text-accent-foreground">
            <LanguageToggle />
          </div>
          <button
            className="rounded-md p-2 text-primary-foreground transition-colors hover:text-accent lg:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-label={t("Menu")}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-accent/20 bg-primary px-5 pb-5 lg:hidden">
          {LINKS.map((l) => (
            <Link
              key={l.key}
              to={l.to}
              onClick={() => setOpen(false)}
              className="block border-b border-primary-foreground/10 py-3 text-base text-primary-foreground/90"
            >
              {tx(l.key)}
            </Link>
          ))}
        </nav>
      )}
    </header>
  )
}
