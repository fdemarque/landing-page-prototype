import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Scissors, CheckCircle2 } from "lucide-react"

export function CutPlanFeature() {
  return (
    <section className="py-16 md:py-24 bg-[#2E7D32]">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="text-white">
            <div className="inline-flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full mb-6">
              <Scissors className="h-5 w-5" />
              <span className="font-semibold">Serviço Exclusivo</span>
            </div>

            <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-balance">
              Facilite seu trabalho com nosso Plano de Corte
            </h3>

            <p className="text-lg md:text-xl text-white/90 mb-8 text-pretty">
              Envie suas medidas e receba as chapas cortadas e fitadas, prontas para montagem.
            </p>

            <ul className="space-y-4 mb-8">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="h-6 w-6 flex-shrink-0 mt-0.5" />
                <span className="text-lg">Cortes precisos e profissionais</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="h-6 w-6 flex-shrink-0 mt-0.5" />
                <span className="text-lg">Aplicação de fita de borda inclusa</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="h-6 w-6 flex-shrink-0 mt-0.5" />
                <span className="text-lg">Entrega rápida e organizada</span>
              </li>
            </ul>

            <Button size="lg" className="bg-[#D4A017] hover:bg-[#B8890F] text-white text-lg py-6 px-8">
              Simular Corte
            </Button>
          </div>

          <div className="relative">
            <Card className="overflow-hidden border-4 border-white/20">
              <img
                src="/professional-cutting-mdf-boards-in-workshop.jpg"
                alt="Serviço de Plano de Corte"
                className="w-full h-auto object-cover"
              />
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
