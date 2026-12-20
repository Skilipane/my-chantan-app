// chantan:public
// Sends an email to the shop for every new order (best effort, called by the checkout page).
const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
}
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors, "Content-Type": "application/json" } })
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c] as string))

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: cors })
  try {
    const b = await req.json()
    const name = String(b.customer_name ?? "").slice(0, 80)
    const phone = String(b.phone ?? "").slice(0, 20)
    const address = String(b.address ?? "").slice(0, 300)
    const qty = Math.min(Math.max(parseInt(b.quantity) || 1, 1), 20)
    const productId = String(b.product_id ?? "")
    if (!name || !phone || !address || !/^[0-9a-f-]{36}$/i.test(productId)) return json({ error: "invalid" }, 400)

    const url = Deno.env.get("SUPABASE_URL")!
    const anon = Deno.env.get("SUPABASE_ANON_KEY")!
    const r = await fetch(`${url}/rest/v1/products?id=eq.${productId}&select=code,price`, {
      headers: { apikey: anon, Authorization: `Bearer ${anon}` },
    })
    const rows = await r.json()
    if (!Array.isArray(rows) || !rows[0]) return json({ error: "unknown product" }, 404)
    const total = Number(rows[0].price) * qty + 30

    const key = Deno.env.get("RESEND_API_KEY")
    if (!key) return json({ error: "email not configured" }, 500)

    const html = `<h2>Nouvelle commande VITASPARTA</h2>
<p><b>Produit :</b> ${esc(rows[0].code)} × ${qty}</p>
<p><b>Montant à encaisser :</b> ${total} Dh (livraison 30 Dh incluse)</p>
<p><b>Client :</b> ${esc(name)}</p>
<p><b>Téléphone :</b> ${esc(phone)}</p>
<p><b>Adresse :</b> ${esc(address)}</p>
<p>Retrouvez la commande dans le panneau d'administration.</p>`

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: "VITASPARTA <onboarding@resend.dev>",
        to: ["support@vitasparta.com"],
        subject: `Nouvelle commande — ${rows[0].code} × ${qty} — ${total} Dh`,
        html,
      }),
    })
    if (!res.ok) {
      console.error("[resend]", res.status, await res.text())
      return json({ error: "email failed" }, 502)
    }
    return json({ ok: true })
  } catch (e) {
    console.error("[notify-order]", e)
    return json({ error: "server error" }, 500)
  }
})
