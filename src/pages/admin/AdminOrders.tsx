import { useCallback, useEffect, useState } from "react"
import { Loader2, RefreshCw } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { supabase } from "@/lib/chantan-db"
import { useTranslation } from 'react-i18next'

interface Order {
  id: string; order_number: number; created_at: string; customer_name: string; phone: string
  address: string; product_name: string | null; quantity: number; total: number; status: string
}

const STATUS: Record<string, string> = { a_livrer: "À livrer", annule: "Annulé", livre: "Livré" }
const COLOR: Record<string, string> = { a_livrer: "bg-accent/30 text-primary", annule: "bg-destructive/15 text-destructive", livre: "bg-success/15 text-success" }

export default function AdminOrders() {
  const { t } = useTranslation()
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState("all")

  const load = useCallback(async () => {
    setLoading(true)
    const { data, error } = await supabase.from("orders").select("*").order("order_number", { ascending: false })
    if (error) toast.error(t("Impossible de charger les commandes."))
    else setOrders(data as Order[])
    setLoading(false)
  }, [])
  useEffect(() => { void load() }, [load])

  const setStatus = async (o: Order, status: string) => {
    const { error } = await supabase.from("orders").update({ status }).eq("id", o.id)
    if (error) return toast.error(t("Le statut n'a pas pu être modifié."))
    setOrders((list) => list.map((x) => (x.id === o.id ? { ...x, status } : x)))
    toast.success(`Commande n° ${o.order_number} : ${STATUS[status]}`)
  }

  const shown = orders.filter((o) => filter === "all" || o.status === filter)

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {[["all", `Toutes (${orders.length})`], ...Object.entries(STATUS).map(([k, v]) => [k, `${v} (${orders.filter((o) => o.status === k).length})`])].map(([k, label]) => (
            <button key={k} onClick={() => setFilter(k)} className={"rounded-full border px-4 py-1.5 text-sm transition-colors " + (filter === k ? "border-primary bg-primary text-primary-foreground" : "border-border hover:border-primary")}>{label}</button>
          ))}
        </div>
        <Button variant="outline" size="sm" onClick={load}>{loading ? <Loader2 className="me-2 h-4 w-4 animate-spin" /> : <RefreshCw className="me-2 h-4 w-4" />}{t("Actualiser")}</Button>
      </div>

      <div className="mt-6 overflow-x-auto rounded-md border border-border bg-card">
        <table className="w-full min-w-[900px] text-sm">
          <thead className="bg-muted text-start text-xs uppercase tracking-wider text-muted-foreground">
            <tr>{["N°", "Date", "Nom et prénom", "Téléphone", "Adresse de livraison", "Produit", "Montant", "État"].map((h) => <th key={h} className="px-4 py-3 text-start font-semibold">{t(h)}</th>)}</tr>
          </thead>
          <tbody>
            {shown.map((o) => (
              <tr key={o.id} className="border-t border-border align-top">
                <td className="px-4 py-3 font-semibold">{o.order_number}</td>
                <td className="whitespace-nowrap px-4 py-3">{new Date(o.created_at).toLocaleString("fr-FR", { dateStyle: "short", timeStyle: "short" })}</td>
                <td className="px-4 py-3">{o.customer_name}</td>
                <td className="whitespace-nowrap px-4 py-3" dir="ltr">{o.phone}</td>
                <td className="max-w-xs px-4 py-3">{o.address}</td>
                <td className="px-4 py-3">{o.product_name} × {o.quantity}</td>
                <td className="whitespace-nowrap px-4 py-3 font-medium">{Number(o.total)} {t("Dh")}</td>
                <td className="px-4 py-3">
                  <Select value={o.status} onValueChange={(v) => setStatus(o, v)}>
                    <SelectTrigger className={"h-9 w-32 border-0 " + COLOR[o.status]}><SelectValue /></SelectTrigger>
                    <SelectContent>{Object.entries(STATUS).map(([k, v]) => <SelectItem key={k} value={k}>{v}</SelectItem>)}</SelectContent>
                  </Select>
                </td>
              </tr>
            ))}
            {!shown.length && <tr><td colSpan={8} className="px-4 py-12 text-center text-muted-foreground">{loading ? t("Chargement…") : t("Aucune commande pour le moment.")}</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  )
}
