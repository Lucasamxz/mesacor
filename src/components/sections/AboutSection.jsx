import React from 'react';
import { MapPin } from 'lucide-react';
import { SITE_CONFIG } from '../../config/siteConfig';

export function AboutSection() {
  return (
    <section id="sobre" className="py-20 bg-brandDark border-t border-gray-900">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span className="text-brandGold font-bold text-xs uppercase tracking-widest block mb-2">IDENTIDADE & ESSÊNCIA</span>
        <h2 className="text-3xl sm:text-4xl font-black text-white uppercase tracking-tight mb-6">UM TOQUE RENOMADO</h2>
        <p className="text-gray-300 text-base sm:text-xl font-light leading-relaxed max-w-3xl mx-auto mb-8">
          “Mais do que comida, a Mesa Cor busca transformar cada pedido em uma experiência. Sabores autorais, ingredientes bem escolhidos e aquele toque especial que faz você querer voltar.”
        </p>
        <div className="inline-flex items-center gap-3 bg-brandCard border border-gray-800 px-6 py-3 rounded-full text-gray-300 text-sm font-semibold shadow-lg">
          <MapPin className="w-4 h-4 text-brandGold" aria-hidden="true" />
          <span>{SITE_CONFIG.cidade} — {SITE_CONFIG.estado} — Brasil</span>
        </div>
      </div>
    </section>
  );
}