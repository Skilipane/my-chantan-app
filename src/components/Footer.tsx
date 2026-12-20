import { Link } from "react-router-dom"
import { Mail, MapPin, Truck } from "lucide-react"
import { useStore, useTx } from "@/lib/store"
import { useTranslation } from 'react-i18next'

export default function Footer() {
  const { t } = useTranslation()
  const tx = useTx()
  const { catalog } = useStore()
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:grid-cols-12 md:px-8">
        <div className="md:col-span-5">
          <img src="/assets/logo.webp" alt="VITASPARTA" className="h-14 w-auto" />
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-primary-foreground/75">{tx("footer.tagline")}</p>
        </div>
        <div className="md:col-span-3">
          <h4 className="eyebrow !text-accent">{tx("footer.shop")}</h4>
          <ul className="mt-5 space-y-3 text-sm">
            {catalog.map((p) => (
              <li key={p.slug}>
                <Link to={`/produit/${p.slug}`} className="text-primary-foreground/80 transition-colors hover:text-accent">
                  {p.code}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-4">
          <h4 className="eyebrow !text-accent">{tx("footer.info")}</h4>
          <ul className="mt-5 space-y-3 text-sm text-primary-foreground/80">
            <li className="flex items-center gap-3"><Mail className="h-4 w-4 text-accent" /> {t("support@vitasparta.com")}</li>
            <li className="flex items-center gap-3"><MapPin className="h-4 w-4 text-accent" /> {tx("footer.cod")}</li>
            <li className="flex items-center gap-3"><Truck className="h-4 w-4 text-accent" /> {tx("footer.delivery")}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-primary-foreground/10 py-6 text-center text-xs text-primary-foreground/60">
        © {new Date().getFullYear()} {t("VITASPARTA.")} {tx("footer.rights")}
      </div>
    </footer>
  )
}
