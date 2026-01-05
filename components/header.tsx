"use client"

import { Search, User, ShoppingCart, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="container mx-auto px-4 py-4">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          {/* Logo */}
          <div className="flex items-center justify-between">
            <h1 className="text-2xl md:text-3xl font-bold text-[#2E7D32]">Madeiras Alba</h1>
            <div className="flex items-center gap-2 md:hidden">
              <Button variant="ghost" size="icon" aria-label="Minha Conta">
                <User className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" aria-label="Carrinho">
                <ShoppingCart className="h-5 w-5" />
              </Button>
            </div>
          </div>

          {/* Search Bar */}
          <div className="flex-1 md:max-w-2xl md:mx-8">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <Input
                type="search"
                placeholder="O que você procura hoje? (Ex: MDF Arauco, Dobradiças)"
                className="pl-10 pr-4 py-6 text-base w-full"
              />
            </div>
          </div>

          {/* Actions */}
          <div className="hidden md:flex items-center gap-3">
            <Button variant="ghost" className="gap-2">
              <User className="h-5 w-5" />
              <span>Minha Conta</span>
            </Button>
            <Button variant="ghost" className="gap-2">
              <ShoppingCart className="h-5 w-5" />
              <span>Carrinho</span>
            </Button>
            <Button className="gap-2 bg-[#25D366] hover:bg-[#20BD5A] text-white">
              <MessageCircle className="h-5 w-5" />
              <span>Fale no WhatsApp</span>
            </Button>
          </div>
        </div>

        {/* Mobile WhatsApp Button */}
        <div className="md:hidden mt-4">
          <Button className="w-full gap-2 bg-[#25D366] hover:bg-[#20BD5A] text-white py-6">
            <MessageCircle className="h-5 w-5" />
            <span>Fale no WhatsApp</span>
          </Button>
        </div>
      </div>
    </header>
  )
}
