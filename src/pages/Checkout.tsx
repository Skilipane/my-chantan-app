import { useState, type FormEvent } from "react"
import { Link, useParams } from "react-router-dom"
import { CheckCircle2, Loader2, Minus, Plus, Truck } from "lucide-react"
import { toast } from "sonner"
import Layout from "@/components/Layout"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { supabase } from "@/lib/chantan-db"
import { formatDh, useStore, useTx } from "@/lib/store"
import NotFound from "@/pages/NotFound"

const DELIVERY = 30

export default function Checkout() {
  const { slug = "" } = useParams()
  const tx = useTx()
  const { catalog, loading, refresh } = useStore()
  const product = catalog.find((p) => p.slug === slug)
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [address, setAddress] = useState("")
  const [qty, setQty] = useState(1)
  const [busy, setBusy] = useState(false)
  const [done, setDone] = useState(false)

  if (!product) return loading ? <Layout><div className="min-h-[60vh]" /></Layout> : <NotFound />

  const max = product.stock !== null ? Math.max(1, Math.min(10, product.stock)) : 10
  const total = product.price * qty + DELIVERY

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    if (busy) return
    if (name.trim().length < 3 || phone.replace(/\D/g, "").length < 9 || address.trim().length < 6 || !product.id) {
      toast.error(tx("checkout.error.fields"))
      return
    }
    setBusy(true)
    try {
      const { error } = await supabase.from("orders").insert({
        id: crypto.randomUUID(),
        customer_name: name.trim(),
        phone: phone.trim(),
        address: address.trim(),
        product_id: product.id,
        quantity: qty,
      })
      if (error) {
        toast.error(/out_of_stock/.test(error.message) ? tx("checkout.error.stock") : tx("checkout.error.generic"))
        void refresh()
        return
      }
      // Email notification to the shop (best effort — the order is already saved)
      void supabase.functions
        .invoke("notify-order", { body: { product_id: product.id, customer_name: name.trim(), phone: phone.trim(), address: address.trim(), quantity: qty } })
        .catch(() => undefined)
      void refresh()
      setDone(true)
    } catch {
      toast.error(tx("checkout.error.generic"))
    } finally {
      setBusy(false)
    }
  }

  if (done) {
    return (
      <Layout>
        <section className="mx-auto max-w-2xl px-5 py-28 text-center md:py-36">
          <CheckCircle2 className="mx-auto h-16 w-16 text-success" />
          <h1 className="mt-6 text-4xl text-primary md:text-5xl">{tx("checkout.success.title")}</h1>
          <p className="mt-4 text-muted-foreground">{tx("checkout.success.text")}</p>
          <Button asChild size="lg" className="mt-10"><Link to="/#collection">{tx("checkout.success.back")}</Link></Button>
        </section>
      </Layout>
    )
  }

  return (
    <Layout>
      <section className="bg-background py-14 md:py-24">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 md:grid-cols-12 md:gap-16 md:px-8">
          <div className="md:col-span-7">
            <h1 className="text-4xl text-primary md:text-5xl">{tx("checkout.title")}</h1>
            <p className="mt-3 text-muted-foreground">{tx("checkout.subtitle")}</p>
            <form onSubmit={submit} className="mt-10 space-y-6">
              <div className="space-y-2">
                <Label htmlFor="name">{tx("checkout.name")}</Label>
                <Input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder={tx("checkout.namePh")} maxLength={80} autoComplete="name" className="h-12 bg-card" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">{tx("checkout.phone")}</Label>
                <Input id="phone" type="tel" inputMode="tel" dir="ltr" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder={tx("checkout.phonePh")} maxLength={20} autoComplete="tel" className="h-12 bg-card" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="address">{tx("checkout.address")}</Label>
                <Textarea id="address" value={address} onChange={(e) => setAddress(e.target.value)} placeholder={tx("checkout.addressPh")} maxLength={300} rows={3} className="bg-card" />
              </div>
              <div className="space-y-2">
                <Label>{tx("checkout.quantity")}</Label>
                <div className="inline-flex items-center rounded-md border border-input bg-card" dir="ltr">
                  <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} className="flex h-12 w-12 items-center justify-center text-primary hover:bg-muted" aria-label="-"><Minus className="h-4 w-4" /></button>
                  <span className="w-12 text-center font-medium">{qty}</span>
                  <button type="button" onClick={() => setQty((q) => Math.min(max, q + 1))} className="flex h-12 w-12 items-center justify-center text-primary hover:bg-muted" aria-label="+"><Plus className="h-4 w-4" /></button>
                </div>
              </div>
              <Button type="submit" size="lg" disabled={busy} className="h-14 w-full bg-accent text-base text-accent-foreground hover:bg-accent/90">
                {busy ? <Loader2 className="me-2 h-5 w-5 animate-spin" /> : null}
                {tx("checkout.submit")} · {formatDh(total)}
              </Button>
              <p className="flex items-center gap-2 text-sm text-muted-foreground"><Truck className="h-4 w-4 text-accent" /> {tx("checkout.cod")}</p>
            </form>
          </div>

          <aside className="md:col-span-5">
            <div className="rounded-[var(--radius)] bg-muted p-6 md:sticky md:top-28 md:p-8">
              <div className="flex items-center gap-5">
                <img src={product.images[0]} alt={product.code} className="h-24 w-24 rounded-md bg-white object-contain" />
                <div>
                  <p className="eyebrow">{product.code}</p>
                  <p className="mt-1 font-display text-xl leading-snug text-primary">{tx(`p.${slug}.title`)}</p>
                </div>
              </div>
              <dl className="mt-8 space-y-4 text-sm">
                <div className="flex justify-between"><dt className="text-muted-foreground">{tx("checkout.unit")}</dt><dd>{formatDh(product.price)}</dd></div>
                <div className="flex justify-between"><dt className="text-muted-foreground">{tx("checkout.quantity")}</dt><dd>× {qty}</dd></div>
                <div className="flex justify-between"><dt className="text-muted-foreground">{tx("checkout.delivery")}</dt><dd>{formatDh(DELIVERY)}</dd></div>
                <div className="h-px bg-border" />
                <div className="flex items-baseline justify-between"><dt className="font-semibold text-primary">{tx("checkout.total")}</dt><dd className="font-display text-3xl text-primary">{formatDh(total)}</dd></div>
              </dl>
            </div>
          </aside>
        </div>
      </section>
    </Layout>
  )
}
