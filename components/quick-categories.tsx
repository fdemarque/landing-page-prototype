import { Layers, Settings, Wrench, Ruler, Droplet } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const categories = [
  {
    icon: Layers,
    title: "MDF & Chapas",
    color: "text-[#2E7D32]",
  },
  {
    icon: Settings,
    title: "Ferragens",
    color: "text-[#D4A017]",
  },
  {
    icon: Wrench,
    title: "Ferramentas",
    color: "text-[#2E7D32]",
  },
  {
    icon: Ruler,
    title: "Fitas de Borda",
    color: "text-[#D4A017]",
  },
  {
    icon: Droplet,
    title: "Químicos & Colas",
    color: "text-[#2E7D32]",
  },
]

export function QuickCategories() {
  return (
    <section className="py-12 md:py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <h3 className="text-2xl md:text-3xl font-bold text-center mb-8 text-gray-900">Categorias</h3>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {categories.map((category, index) => {
            const Icon = category.icon
            return (
              <Card
                key={index}
                className="hover:shadow-lg transition-shadow cursor-pointer border-2 hover:border-[#2E7D32]"
              >
                <CardContent className="flex flex-col items-center justify-center p-6 gap-3">
                  <div className={`${category.color} bg-gray-100 p-4 rounded-full`}>
                    <Icon className="h-8 w-8" strokeWidth={2} />
                  </div>
                  <h4 className="text-sm md:text-base font-semibold text-center text-gray-900">{category.title}</h4>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
