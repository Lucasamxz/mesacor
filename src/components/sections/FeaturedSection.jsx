import React from 'react';
import { PRODUCTS } from '../../data/products';
import { ProductCard } from '../products/ProductCard';

export function FeaturedSection({ onAddToCart, onOpenDetail }) {
  const featured = PRODUCTS.filter(item => item.featured).slice(0, 3);

  return (
    <section id="destaques" className="py-16 bg-brandCard/40 border-t border-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <span className="text-brandGold font-bold text-xs uppercase tracking-widest block mb-2">OS QUERIDINHOS DA MESA COR</span>
            <h2 className="text-3xl sm:text-4xl font-black text-white uppercase tracking-tight">OS CAMPEÕES DE PEDIDO</h2>
          </div>
          <p className="text-gray-400 text-sm max-w-sm mt-2 md:mt-0 font-light">
            Escolhas certeiras de quem já provou e aprovou o nosso sabor inconfundível.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featured.map(item => (
            <div key={item.id} className="bg-brandCard border border-gray-800 hover:border-brandGold/60 rounded-2xl overflow-hidden shadow-xl flex flex-col justify-between group transition-all duration-300">
              <div className="relative h-60 overflow-hidden cursor-pointer" onClick={() => onOpenDetail(item)}>
                <img src={item.image} alt={item.name} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute top-3 left-3 bg-brandGold text-brandDark font-extrabold text-[10px] uppercase tracking-wider px-3 py-1 rounded-full shadow-md">
                  🔥 {item.tag}
                </div>
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <h3 className="text-xl font-black text-white uppercase group-hover:text-brandGold transition-colors cursor-pointer" onClick={() => onOpenDetail(item)}>{item.name}</h3>
                  <p className="text-gray-400 text-sm mt-2 line-clamp-2 font-light">{item.description}</p>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-gray-800/80">
                  <span className="text-brandGold font-display text-2xl font-black">R$ {item.price.toFixed(2).replace('.', ',')}</span>
                  <button type="button" onClick={() => onAddToCart(item)} className="bg-brandGold hover:bg-brandGoldHover text-brandDark font-extrabold px-4 py-2.5 rounded-xl uppercase text-xs tracking-wider flex items-center gap-2 transition-all cursor-pointer">
                    <span>Pedir</span>
                    <span aria-hidden="true">+</span>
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