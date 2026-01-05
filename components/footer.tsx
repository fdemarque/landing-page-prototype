import { MapPin, Phone, Mail, CreditCard } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-bold text-[#D4A017] mb-4">Madeiras Alba</h3>
            <p className="text-gray-300 mb-4">Sua loja completa de materiais para marcenaria em Cariacica-ES</p>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contato</h4>
            <ul className="space-y-3 text-gray-300">
              <li className="flex items-start gap-2">
                <MapPin className="h-5 w-5 flex-shrink-0 mt-0.5 text-[#D4A017]" />
                <span>Rua São Jorge, 08 - Oriente, Cariacica - ES</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-5 w-5 flex-shrink-0 text-[#D4A017]" />
                <span>(27) 3254-XXXX</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-5 w-5 flex-shrink-0 text-[#D4A017]" />
                <span>contato@madeirasalba.com.br</span>
              </li>
            </ul>
          </div>

          {/* Payment Methods */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Formas de Pagamento</h4>
            <div className="flex items-center gap-3 text-gray-300">
              <div className="flex items-center gap-2 bg-white/10 px-3 py-2 rounded">
                <CreditCard className="h-5 w-5 text-[#D4A017]" />
                <span className="text-sm">Cartão</span>
              </div>
              <div className="bg-white/10 px-3 py-2 rounded">
                <span className="text-sm font-semibold text-[#D4A017]">PIX</span>
              </div>
            </div>
            <p className="text-sm text-gray-400 mt-4">Aceitamos todas as bandeiras de cartão de crédito e débito</p>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-6 text-center text-gray-400 text-sm">
          <p>&copy; {new Date().getFullYear()} Madeiras Alba. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
