import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react"
import { useTranslation } from "react-i18next"
import { supabase } from "@/lib/chantan-db"
import { DEFAULTS } from "@/data/defaults"
import { PRODUCTS, type ProductMeta } from "@/data/products"

export interface DbProduct { id: string; slug: string; code: string; price: number; stock: number; active: boolean; sort: number }
export interface CatalogProduct extends ProductMeta { id: string | null; price: number; stock: number | null; active: boolean }
type Texts = Record<string, { fr?: string | null; ar?: string | null }>

interface Store {
  catalog: CatalogProduct[]
  texts: Texts
  loading: boolean
  refresh: () => Promise<void>
}

const Ctx = createContext<Store>({ catalog: [], texts: {}, loading: true, refresh: async () => {} })

const CACHE_KEY = "vs:store:v1"
const readCache = (): { rows: DbProduct[]; texts: Texts } | null => {
  try {
    const raw = localStorage.getItem(CACHE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cached] = useState(readCache)
  const [rows, setRows] = useState<DbProduct[]>(cached?.rows ?? [])
  const [texts, setTexts] = useState<Texts>(cached?.texts ?? {})
  const [loading, setLoading] = useState(!cached)

  const refresh = useCallback(async () => {
    const [p, t] = await Promise.all([
      supabase.from("products").select("*").order("sort"),
      supabase.from("site_texts").select("key, fr, ar"),
    ])
    let map: Texts | null = null
    if (p.data) setRows(p.data as DbProduct[])
    if (t.data) {
      map = {}
      for (const r of t.data as { key: string; fr: string | null; ar: string | null }[]) map[r.key] = { fr: r.fr, ar: r.ar }
      setTexts(map)
    }
    if (p.data && map) {
      try { localStorage.setItem(CACHE_KEY, JSON.stringify({ rows: p.data, texts: map })) } catch { /* quota */ }
    }
    setLoading(false)
  }, [])

  useEffect(() => { void refresh() }, [refresh])

  const catalog = useMemo<CatalogProduct[]>(
    () =>
      PRODUCTS.map((m) => {
        const r = rows.find((x) => x.slug === m.slug)
        return { ...m, id: r?.id ?? null, price: r ? Number(r.price) : m.defaultPrice, stock: r ? r.stock : null, active: r ? r.active : true }
      }).filter((p) => p.active),
    [rows],
  )

  return <Ctx.Provider value={{ catalog, texts, loading, refresh }}>{children}</Ctx.Provider>
}

export const useStore = () => useContext(Ctx)

// tx(key): admin override for the current language, else the default (translated when Arabic).
export function useTx() {
  const { texts } = useStore()
  const { t, i18n } = useTranslation()
  const ar = (i18n.language || "fr").startsWith("ar")
  return useCallback(
    (key: string): string => {
      const def = DEFAULTS[key] ?? key
      const o = texts[key]
      if (ar) return o?.ar || t(def)
      return o?.fr || def
    },
    [texts, ar, t],
  )
}

export const formatDh = (n: number) => `${new Intl.NumberFormat("fr-MA").format(n)} Dh`
