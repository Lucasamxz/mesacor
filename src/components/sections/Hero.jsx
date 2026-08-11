import React from 'react';
import { Star, Utensils } from 'lucide-react';
import { SITE_CONFIG } from '../../config/siteConfig';

export function Hero() {
  return (
    <section id="inicio" className="relative min-h-[90vh] flex items-center justify-center overflow-hidden py-16">
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1920&q=80"
          alt="Hambúrguer Artesanal Mesa Cor"
          className="w-full h-full object-cover object-center filter brightness-[0.45] hero-img-animate"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brandDark via-brandDark/60 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 bg-brandGold/10 border border-brandGold/30 text-brandGold px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-6 backdrop-blur-sm">
          <Star className="w-3.5 h-3.5" aria-hidden="true" /> {SITE_CONFIG.cidade} — {SITE_CONFIG.estado}
        </div>
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black text-white tracking-tight uppercase mb-4 leading-none">
          UM TOQUE <span className="text-transparent bg-clip-text bg-gradient-to-r from-brandGold via-amber-400 to-brandOrange">RENOMADO.</span>
        </h1>
        <p className="text-lg sm:text-2xl text-brandGold font-medium mb-4 tracking-wide font-display">Gastronomia em cada detalhe.</p>
        <p className="text-gray-300 text-base sm:text-lg max-w-2xl mx-auto mb-10 font-light leading-relaxed">
          Sabores autorais, lanches artesanais, porções generosas e experiências memoráveis feitas para despertar sua melhor fome.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#cardapio"
            className="w-full sm:w-auto bg-gradient-to-r from-brandGold to-amber-600 hover:from-amber-500 hover:to-amber-700 text-brandDark font-black px-8 py-4 rounded-xl shadow-xl shadow-brandGold/25 text-base tracking-wider uppercase flex items-center justify-center gap-3 transform hover:-translate-y-1 transition-all"
          >
            <span>PEDIR AGORA</span>
            <Utensils className="w-5 h-5" aria-hidden="true" />
          </a>
          <a
            href="#cardapio"
            className="w-full sm:w-auto bg-brandCard/80 hover:bg-brandCard border border-gray-700 hover:border-brandGold text-white font-bold px-8 py-4 rounded-xl backdrop-blur-sm text-base tracking-wider uppercase flex items-center justify-center gap-3 transition-all"
          >
            <span>VER CARDÁPIO</span>
          </a>
        </div>
      </div>
    </section>
  );
}