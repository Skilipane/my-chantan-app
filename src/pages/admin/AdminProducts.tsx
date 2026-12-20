import { useEffect, useState } from "react"
import { Loader2, Save } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { supabase } from "@/lib/chantan-db"
import { useTranslation } from 'react-i18next'

interface Row { id: string; slug: string; code: string; price: number; stock: number; active: boolean }

export default function AdminProducts() {
  const { t } = useTranslation()
  const [rows, setRows] = useState<Row[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState<string | null>(null)

  useEffect(() => {
    supabase.from("products").select("*").order("sort").then(({ data }) => {
      setRows((data as Row[]) ?? [])
      setLoading(false)
    })
  }, [])

  const edit = (id: string, patch: Partial<Row>) => setRows((l) => l.map((r) => (r.id === id ? { ...r, ...patch } : r)))

  const save = async (r: Row) => {
    setSaving(r.id)
    const { error } = await supabase
      .from("products")
      .update({ price: Number(r.price), stock: Math.max(0, Math.floor(Number(r.stock))), active: r.active, updated_at: new Date().toISOString() })
      .eq("id", r.id)
    setSaving(null)
    if (error) toast.error(t("Enregistrement impossible."))
    else toast.success(t("{{code}} mis à jour", { code: r.code }))
  }

  if (loading) return <p className="text-muted-foreground">{t("Chargement…")}</p>

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {rows.map((r) => (
        <div key={r.id} className="rounded-md border border-border bg-card p-6">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-xl text-primary">{r.code}</h3>
            <label className="flex items-center gap-2 text-sm text-muted-foreground">
              <input type="checkbox" checked={r.active} onChange={(e) => edit(r.id, { active: e.target.checked })} /> {t("Visible")}
            </label>
          </div>
          <div className="mt-5 grid grid-cols-2 gap-4">
            <div className="space-y-2"><Label>{t("Prix unitaire (Dh)")}</Label><Input type="number" min={0} value={r.price} onChange={(e) => edit(r.id, { price: Number(e.target.value) })} /></div>
            <div className="space-y-2"><Label>{t("Stock (unités)")}</Label><Input type="number" min={0} value={r.stock} onChange={(e) => edit(r.id, { stock: Number(e.target.value) })} /></div>
          </div>
          <Button onClick={() => save(r)} disabled={saving === r.id} className="mt-5">
            {saving === r.id ? <Loader2 className="me-2 h-4 w-4 animate-spin" /> : <Save className="me-2 h-4 w-4" />}{t("Enregistrer")}
          </Button>
        </div>
      ))}
    </div>
  )
}
