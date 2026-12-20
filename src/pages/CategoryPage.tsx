import { useParams } from "react-router-dom"
import Layout from "@/components/Layout"
import { ProductRows } from "@/components/home/CollectionRows"
import { useStore, useTx } from "@/lib/store"
import { categoryBySlug } from "@/data/categories"
import NotFound from "./NotFound"

export default function CategoryPage() {
  const { slug } = useParams()
  const tx = useTx()
  const { catalog } = useStore()
  const cat = categoryBySlug(slug)
  if (!cat) return <NotFound />
  const products = catalog.filter((p) => p.category === cat.id)
  return (
    <Layout>
      <section className="min-h-[60vh] bg-muted py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <p className="eyebrow">{tx("cat.kicker")}</p>
          <h1 className="mt-4 max-w-3xl text-4xl text-primary md:text-6xl">{tx(`cat.${cat.id}.title`)}</h1>
          <p className="mt-5 max-w-xl text-muted-foreground">{tx(`cat.${cat.id}.text`)}</p>
          {products.length > 0 ? (
            <ProductRows products={products} instant />
          ) : (
            <p className="mt-14 border-t border-border pt-8 text-muted-foreground">{tx("cat.empty")}</p>
          )}
        </div>
      </section>
    </Layout>
  )
}
