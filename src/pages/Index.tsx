import Layout from "@/components/Layout"
import HeroMasthead from "@/components/home/HeroMasthead"
import { CollectionRows, Intro } from "@/components/home/CollectionRows"
import { Approach, Ritual, SunBreak } from "@/components/home/Story"
import { FinalCta, Gallery, HomeReviews } from "@/components/home/Closing"

const Index = () => (
  <Layout>
    <HeroMasthead />
    <Intro />
    <CollectionRows />
    <Approach />
    <Ritual />
    <SunBreak />
    <Gallery />
    <HomeReviews />
    <FinalCta />
  </Layout>
)

export default Index
