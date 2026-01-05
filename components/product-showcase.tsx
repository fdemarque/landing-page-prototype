import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Plus } from "lucide-react"

const products = [
  {
    name: "MDF Arauco Nogueira Pecan 15mm",
    dimensions: "2750x1850mm",
    price: "R$ 189,90",
    image: "/walnut-wood-texture-mdf-board.jpg",
  },
  {
    name: "MDF Louro Freijó 18mm",
    dimensions: "2750x1850mm",
    price: "R$ 215,50",
    image: "/light-wood-texture-mdf-board.jpg",
  },
  {
    name: "MDF Branco Texturizado 18mm",
    dimensions: "2750x1850mm",
    price: "R$ 165,00",
    image: "/white-textured-mdf-board.jpg",
  },
  {
    name: "MDF Carvalho Mezzo 15mm",
    dimensions: "2750x1850mm",
    price: "R$ 198,90",
    image: "/oak-wood-texture-mdf-board.jpg",
  },
]

export function ProductShowcase() {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h3 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">Produtos em Destaque</h3>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Confira nossa seleção de MDFs de alta qualidade com os melhores preços
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product, index) => (
            <Card key={index} className="overflow-hidden hover:shadow-xl transition-shadow border-2">
              <div className="aspect-square bg-gray-100 overflow-hidden">
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardContent className="p-4">
                <h4 className="font-bold text-base md:text-lg mb-2 text-gray-900 line-clamp-2">{product.name}</h4>
                <p className="text-sm text-gray-600 mb-3">{product.dimensions}</p>
                <div>
                  <p className="text-3xl font-bold text-[#2E7D32]">{product.price}</p>
                  <p className="text-xs text-gray-500">à vista no Pix</p>
                </div>
              </CardContent>
              <CardFooter className="p-4 pt-0">
                <Button className="w-full bg-[#D4A017] hover:bg-[#B8890F] text-white gap-2">
                  <Plus className="h-4 w-4" />
                  Adicionar ao Orçamento
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button
            size="lg"
            variant="outline"
            className="border-2 border-[#2E7D32] text-[#2E7D32] hover:bg-[#2E7D32] hover:text-white bg-transparent"
          >
            Ver Todos os Produtos
          </Button>
        </div>
      </div>
    </section>
  )
}
