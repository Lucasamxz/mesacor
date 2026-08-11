import React from 'react';
import { PRODUCTS } from '../../data/products';
import { formatCurrency } from '../../utils/currency';

export function ShareCombosSection({ onAddToCart }) {
  const combos = PRODUCTS.filter(item => item.shareCombo);

  return (
    <section className="py-16 bg-brandDark border-t border-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-brandGold font-bold text-xs uppercase tracking-widest block mb-2">ABUNDÂNCIA E PARTILHA</span>
          <h2 className="text-3xl sm:text-4xl font-black text-white uppercase tracking-tight">CHAMA A GALERA</h2>
          <p className="text-gray-400 text-sm mt-2 font-light">Porque comida boa fica ainda melhor quando é compartilhada com quem a gente gosta.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {combos.map(item => (
            <div key={item.id} className="bg-brandCard border border-gray-800 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row gap-6 items-center shadow-xl">
              <img src={item.image} alt={item.name} loading="lazy" className="w-full sm:w-48 h-48 object-cover rounded-xl border border-gray-700" />
              <div className="space-y-3 flex-1">
                <span className="text-xs font-bold text-brandGold uppercase tracking-wider">Aproveite em Grupo</span>
                <h3 className="text-2xl font-black text-white uppercase">{item.name}</h3>
                <p className="text-gray-300 text-sm font-light">{item.description}</p>
                <div className="flex items-center justify-between pt-2">
                  <span className="text-brandGold font-black text-xl">{formatCurrency(item.price)}</span>
                  <button
                    type="button"
                    onClick={() => onAddToCart(item)}
                    className="bg-brandGold hover:bg-brandGoldHover text-brandDark font-bold px-5 py-2.5 rounded-xl uppercase text-xs tracking-wider transition-all cursor-pointer"
                  >
                    Pedir Combo
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}