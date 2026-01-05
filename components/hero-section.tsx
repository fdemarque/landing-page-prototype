import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative bg-gradient-to-br from-gray-900 to-gray-800 text-white overflow-hidden">
      {/* Background Image with Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-30"
        style={{
          backgroundImage: "url('/carpenter-working-in-organized-lumber-warehouse.jpg')",
        }}
      />

      <div className="relative container mx-auto px-4 py-20 md:py-32">
        <div className="max-w-3xl">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-balance">
            Tudo para sua Marcenaria em um só lugar.
          </h2>
          <p className="text-xl md:text-2xl text-gray-200 mb-8 text-pretty">
            MDFs, Ferragens e Ferramentas com o melhor preço de Cariacica.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" className="bg-[#2E7D32] hover:bg-[#1B5E20] text-white text-lg py-6 px-8 gap-2">
              Enviar Plano de Corte
              <ArrowRight className="h-5 w-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-white text-white hover:bg-white hover:text-gray-900 text-lg py-6 px-8 bg-transparent"
            >
              Ver Produtos
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
