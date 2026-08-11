import React, { useState, useEffect } from 'react';
import { Utensils, ShoppingBag, Menu, X, } from 'lucide-react';
import { useCart } from '../../context/CartContext';

export function Header({ onOpenCart }) {
  const { totalItems } = useCart();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(prev => !prev);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsMobileMenuOpen(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-brandDark/95 backdrop-blur-md border-b border-gray-800/80 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-3 group" aria-label="Mesa Cor - Início">
          <div className="w-11 h-11 rounded-full bg-gradient-to-tr from-brandGold to-brandOrange flex items-center justify-center shadow-lg shadow-brandGold/20 group-hover:scale-105 transition-transform">
            <Utensils className="w-5 h-5 text-brandDark" aria-hidden="true" />
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-black tracking-wider text-white">MESA <span className="text-brandGold">COR</span></span>
            <span className="text-[10px] tracking-widest text-gray-400 uppercase font-medium">Um Toque Renomado</span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-semibold tracking-wide" aria-label="Navegação principal">
          <a href="#inicio" className="text-gray-300 hover:text-brandGold transition-colors">Início</a>
          <a href="#gastronomia" className="text-gray-300 hover:text-brandGold transition-colors">Variedade</a>
          <a href="#cardapio" className="text-gray-300 hover:text-brandGold transition-colors">Cardápio</a>
          <a href="#destaques" className="text-gray-300 hover:text-brandGold transition-colors">Queridinhos</a>
          <a href="#sobre" className="text-gray-300 hover:text-brandGold transition-colors">Sobre</a>
          <a href="#instagram" className="text-gray-300 hover:text-brandGold transition-colors">Instagram</a>
        </nav>

        {/* Ações Header */}
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={onOpenCart}
            aria-label="Abrir carrinho de compras"
            className="relative bg-brandCard border border-gray-800 hover:border-brandGold p-2.5 rounded-full text-brandGold transition-all cursor-pointer"
          >
            <ShoppingBag className="w-5 h-5" aria-hidden="true" />
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 bg-brandOrange text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </button>

          <a
            href="#cardapio"
            className="hidden sm:inline-flex items-center gap-2 bg-gradient-to-r from-brandGold to-amber-600 hover:from-amber-500 hover:to-amber-700 text-brandDark font-extrabold px-6 py-2.5 rounded-full shadow-lg shadow-brandGold/20 transform hover:-translate-y-0.5 transition-all"
          >
            <span>PEDIR AGORA</span>
          </a>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={toggleMobileMenu}
            aria-label="Abrir menu de navegação"
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
            className="md:hidden text-gray-300 hover:text-brandGold p-2 text-xl cursor-pointer"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" aria-hidden="true" /> : <Menu className="w-6 h-6" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div id="mobile-menu" className="md:hidden bg-brandCard border-b border-gray-800 px-6 py-4 space-y-3 modal-animate">
          <a href="#inicio" onClick={closeMobileMenu} className="block text-gray-300 hover:text-brandGold font-semibold py-1">Início</a>
          <a href="#gastronomia" onClick={closeMobileMenu} className="block text-gray-300 hover:text-brandGold font-semibold py-1">Variedade</a>
          <a href="#cardapio" onClick={closeMobileMenu} className="block text-gray-300 hover:text-brandGold font-semibold py-1">Cardápio</a>
          <a href="#destaques" onClick={closeMobileMenu} className="block text-gray-300 hover:text-brandGold font-semibold py-1">Queridinhos</a>
          <a href="#sobre" onClick={closeMobileMenu} className="block text-gray-300 hover:text-brandGold font-semibold py-1">Sobre</a>
          <a href="#instagram" onClick={closeMobileMenu} className="block text-gray-300 hover:text-brandGold font-semibold py-1">Instagram</a>
          <a href="#cardapio" onClick={closeMobileMenu} className="w-full mt-3 bg-brandGold text-brandDark font-bold py-3 rounded-xl flex items-center justify-center gap-2">
            <span>PEDIR AGORA</span>
          </a>
        </div>
      )}
    </header>
  );
}