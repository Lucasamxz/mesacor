import React from 'react';
import { Zap, ArrowRight, Star } from 'lucide-react';
import { PRODUCTS } from '../../data/products';
import { formatCurrency } from '../../utils/currency';

export function LaunchSection({ onAddToCart }) {
  const launchItem = PRODUCTS.find(item => item.launch) || PRODUCTS[3];

  return (
    <section className="py-16 bg-gradient-to-b from-brandDark to-brandCard/60 border-t border-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-brandCard border border-amber-500/30 rounded-3xl p-8 lg:p-12 shadow-2xl relative overflow-hidden">
          <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-brandGold/10 rounded-full blur-3xl pointer-events-none"></div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 bg-brandOrange/20 border border-brandOrange/40 text-brandOrange px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                <Zap className="w-3.5 h-3.5" aria-hidden="true" /> LANÇAMENTO EXCLUSIVO
              </div>
              <h2 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight">{launchItem.name}</h2>
              <p className="text-gray-300 text-base sm:text-lg font-light leading-relaxed">
                {launchItem.description}
              </p>
              <p className="text-brandGold font-display text-2xl font-black">{formatCurrency(launchItem.price)}</p>
              <div className="flex items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => onAddToCart(launchItem)}
                  className="bg-gradient-to-r from-brandGold to-amber-600 hover:from-amber-500 hover:to-amber-700 text-brandDark font-black px-8 py-3.5 rounded-xl shadow-lg shadow-brandGold/20 uppercase tracking-wider flex items-center gap-2 transition-all cursor-pointer"
                >
                  <span>EXPERIMENTAR</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
            <div className="relative h-72 sm:h-96 rounded-2xl overflow-hidden shadow-2xl border border-gray-800">
              <img src={launchItem.image} alt={launchItem.name} className="w-full h-full object-cover" />
              <div className="absolute top-4 right-4 bg-brandDark/80 backdrop-blur-md px-4 py-2 rounded-xl border border-gray-700 text-brandGold font-bold text-sm flex items-center gap-1.5">
                <Star className="w-4 h-4 fill-brandGold text-brandGold" /> NOVO SABOR
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}