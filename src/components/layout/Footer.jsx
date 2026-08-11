import React from 'react';
import { Utensils } from 'lucide-react';
import { SITE_CONFIG } from '../../config/siteConfig';

export function Footer() {
  return (
    <footer className="bg-brandCard border-t border-gray-800 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-brandGold to-brandOrange flex items-center justify-center text-brandDark font-bold">
                <Utensils className="w-5 h-5" aria-hidden="true" />
              </div>
              <span className="text-xl font-black tracking-wider text-white">MESA <span className="text-brandGold">COR</span></span>
            </div>
            <p className="text-gray-400 text-sm font-light">Um toque renomado. Sabores autorais e experiências inesquecíveis em {SITE_CONFIG.cidade}.</p>
          </div>
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Navegação</h4>
            <ul className="space-y-2 text-sm text-gray-400 font-light">
              <li><a href="#inicio" className="hover:text-brandGold transition-colors">Início</a></li>
              <li><a href="#gastronomia" className="hover:text-brandGold transition-colors">Variedade</a></li>
              <li><a href="#cardapio" className="hover:text-brandGold transition-colors">Cardápio</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Contato & Redes</h4>
            <ul className="space-y-2 text-sm text-gray-400 font-light">
              <li><a href={SITE_CONFIG.instagramUrl} target="_blank" rel="noopener noreferrer" className="hover:text-brandGold transition-colors">Instagram: {SITE_CONFIG.instagramUser}</a></li>
              <li><a href="#cardapio" className="hover:text-brandGold transition-colors">WhatsApp para Pedidos</a></li>
              <li><span className="text-gray-400">{SITE_CONFIG.cidade} — SC</span></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Horário de Atendimento</h4>
            <p className="text-sm text-gray-400 font-light">{SITE_CONFIG.horarioAtendimento}</p>
            <p className="text-xs text-brandGold mt-2">Delivery e Retirada no Local</p>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500">
          <p>&copy; 2026 {SITE_CONFIG.empresa}. Todos os direitos reservados.</p>
          <p className="mt-2 sm:mt-0">Desenvolvido com padrão premium e apetitoso.</p>
        </div>
      </div>
    </footer>
  );
}