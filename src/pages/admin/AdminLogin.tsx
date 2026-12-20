import { useEffect, useState, type FormEvent } from "react"
import { useNavigate } from "react-router-dom"
import { Loader2, Lock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { supabase } from "@/lib/chantan-db"
import { useAdminSession } from "@/lib/adminAuth"
import { useTranslation } from 'react-i18next'

export default function AdminLogin() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const { ready, isAdmin } = useAdminSession()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState("")

  useEffect(() => {
    if (ready && isAdmin) navigate("/admin", { replace: true })
  }, [ready, isAdmin, navigate])

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    setBusy(true)
    setError("")
    try {
      const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password })
      if (error) setError("Email ou mot de passe incorrect.")
    } catch {
      setError("Connexion impossible pour le moment.")
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-primary px-5">
      <form onSubmit={submit} className="w-full max-w-sm rounded-[var(--radius)] bg-background p-8 shadow-xl">
        <img src="/assets/logo.webp" alt="VITASPARTA" className="mx-auto h-12 w-auto rounded bg-primary px-3 py-1" />
        <h1 className="mt-6 flex items-center justify-center gap-2 text-2xl text-primary"><Lock className="h-5 w-5" /> {t("Administration")}</h1>
        <div className="mt-8 space-y-4">
          <div className="space-y-2"><Label htmlFor="em">{t("Email")}</Label><Input id="em" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="username" /></div>
          <div className="space-y-2"><Label htmlFor="pw">{t("Mot de passe")}</Label><Input id="pw" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required autoComplete="current-password" /></div>
          {error && <p className="text-sm text-destructive">{t(error)}</p>}
          <Button type="submit" disabled={busy} className="w-full">{busy && <Loader2 className="me-2 h-4 w-4 animate-spin" />}{t("Se connecter")}</Button>
        </div>
      </form>
    </div>
  )
}
