import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { QuickCategories } from "@/components/quick-categories"
import { CutPlanFeature } from "@/components/cut-plan-feature"
import { ProductShowcase } from "@/components/product-showcase"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <QuickCategories />
        <CutPlanFeature />
        <ProductShowcase />
      </main>
      <Footer />
    </div>
  )
}
