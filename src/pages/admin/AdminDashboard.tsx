import { Link, Navigate } from "react-router-dom"
import { ExternalLink, Loader2, LogOut } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { supabase } from "@/lib/chantan-db"
import { useAdminSession } from "@/lib/adminAuth"
import AdminOrders from "./AdminOrders"
import AdminProducts from "./AdminProducts"
import AdminTexts from "./AdminTexts"
import { useTranslation } from 'react-i18next'

export default function AdminDashboard() {
  const { t } = useTranslation()
  const { ready, session, isAdmin } = useAdminSession()

  if (!ready) return <div className="flex min-h-screen items-center justify-center"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>
  if (!session || !isAdmin) return <Navigate to="/admin/login" replace />

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-primary text-primary-foreground">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          <div className="flex items-center gap-4">
            <img src="/assets/logo.webp" alt="VITASPARTA" className="h-9 w-auto" />
            <span className="hidden text-sm text-primary-foreground/70 sm:inline">{t("Administration")}</span>
          </div>
          <div className="flex items-center gap-2">
            <Button asChild variant="ghost" size="sm" className="text-primary-foreground hover:bg-primary-foreground/10 hover:text-accent"><Link to="/"><ExternalLink className="me-2 h-4 w-4" />{t("Voir le site")}</Link></Button>
            <Button variant="ghost" size="sm" className="text-primary-foreground hover:bg-primary-foreground/10 hover:text-accent" onClick={() => supabase.auth.signOut()}><LogOut className="me-2 h-4 w-4" />{t("Déconnexion")}</Button>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-5 py-10">
        <Tabs defaultValue="orders">
          <TabsList className="mb-8">
            <TabsTrigger value="orders">{t("Commandes")}</TabsTrigger>
            <TabsTrigger value="products">{t("Prix et stock")}</TabsTrigger>
            <TabsTrigger value="texts">{t("Textes du site")}</TabsTrigger>
          </TabsList>
          <TabsContent value="orders"><AdminOrders /></TabsContent>
          <TabsContent value="products"><AdminProducts /></TabsContent>
          <TabsContent value="texts"><AdminTexts /></TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
