import { useMemo, useState } from "react"
import { useTranslation } from "react-i18next"
import { Loader2, RotateCcw, Save } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { supabase } from "@/lib/chantan-db"
import { useStore } from "@/lib/store"
import { DEFAULTS, groupOf } from "@/data/defaults"
import { PRODUCTS } from "@/data/products"

const GROUPS: [string, string][] = [
  ["home", "Page d'accueil"],
  ["nav", "Menu"],
  ["cat", "Pages catégories"],
  ["footer", "Pied de page"],
  ["trust", "Badges de confiance"],
  ["product", "Libellés des pages produit"],
  ["checkout", "Page de paiement (COD)"],
  ...PRODUCTS.map((p) => [p.slug, `Produit : ${p.code}`] as [string, string]),
]

function Field({ k }: { k: string }) {
  const { texts, refresh } = useStore()
  const { t, i18n } = useTranslation()
  const def = DEFAULTS[k]
  const defAr = useMemo(() => i18n.t(def, { lng: "ar" }), [def, i18n])
  const cur = texts[k]
  const [fr, setFr] = useState(cur?.fr ?? def)
  const [ar, setAr] = useState(cur?.ar ?? defAr)
  const [busy, setBusy] = useState(false)
  const dirty = fr !== (cur?.fr ?? def) || ar !== (cur?.ar ?? defAr)
  const long = def.length > 70

  const save = async (reset = false) => {
    setBusy(true)
    const row = reset
      ? { key: k, fr: null, ar: null }
      : { key: k, fr: fr.trim() && fr !== def ? fr : null, ar: ar.trim() && ar !== defAr ? ar : null }
    const { error } = await supabase.from("site_texts").upsert({ ...row, updated_at: new Date().toISOString() })
    setBusy(false)
    if (error) return toast.error(t("Enregistrement impossible."))
    if (reset) { setFr(def); setAr(defAr) }
    await refresh()
    toast.success(t("Texte enregistré"))
  }

  return (
    <div className="border-b border-border py-5">
      <p className="mb-2 font-mono text-[11px] text-muted-foreground">{k.replace(/^p\.[^.]+\./, "")}</p>
      <div className="grid gap-3 md:grid-cols-2">
        <div>
          <span className="text-xs font-semibold text-primary">{t("Français")}</span>
          <Textarea value={fr} onChange={(e) => setFr(e.target.value)} rows={long ? 4 : 1} className="mt-1 resize-y bg-card" />
        </div>
        <div>
          <span className="text-xs font-semibold text-primary">{t("العربية")}</span>
          <Textarea value={ar} onChange={(e) => setAr(e.target.value)} rows={long ? 4 : 1} dir="rtl" className="mt-1 resize-y bg-card" />
        </div>
      </div>
      <div className="mt-3 flex gap-2">
        <Button size="sm" disabled={!dirty || busy} onClick={() => save()}>
          {busy ? <Loader2 className="me-2 h-4 w-4 animate-spin" /> : <Save className="me-2 h-4 w-4" />}{t("Enregistrer")}
        </Button>
        {(cur?.fr || cur?.ar) && (
          <Button size="sm" variant="ghost" disabled={busy} onClick={() => save(true)}><RotateCcw className="me-2 h-4 w-4" />{t("Texte d'origine")}</Button>
        )}
      </div>
    </div>
  )
}

export default function AdminTexts() {
  const { t } = useTranslation()
  const [group, setGroup] = useState("home")
  const keys = useMemo(() => Object.keys(DEFAULTS).filter((k) => groupOf(k) === group), [group])
  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {GROUPS.map(([g, label]) => (
          <button key={g} onClick={() => setGroup(g)} className={"rounded-full border px-4 py-1.5 text-sm transition-colors " + (group === g ? "border-primary bg-primary text-primary-foreground" : "border-border hover:border-primary")}>{t(label)}</button>
        ))}
      </div>
      <p className="mt-4 text-sm text-muted-foreground">{t("Modifiez le texte en français et/ou en arabe, puis cliquez sur « Enregistrer » : le changement est visible immédiatement sur le site.")}</p>
      <div className="mt-4 border-t border-border" key={group}>
        {keys.map((k) => <Field key={k} k={k} />)}
      </div>
    </div>
  )
}
