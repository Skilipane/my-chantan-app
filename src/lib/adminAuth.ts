import { useEffect, useState } from "react"
import { supabase } from "@/lib/chantan-db"

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Sess = { user?: { app_metadata?: Record<string, any> } } | null

export function isAdminSession(s: Sess): boolean {
  const role = s?.user?.app_metadata?.role
  return role === "admin" || role === "owner" || role === "super"
}

export function useAdminSession() {
  const [session, setSession] = useState<Sess>(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session as Sess)
      setReady(true)
    })
    // synchronous callback only — never await supabase calls in here
    const { data } = supabase.auth.onAuthStateChange((_e, s) => {
      setSession(s as Sess)
      setReady(true)
    })
    return () => data.subscription.unsubscribe()
  }, [])

  return { session, ready, isAdmin: isAdminSession(session) }
}
