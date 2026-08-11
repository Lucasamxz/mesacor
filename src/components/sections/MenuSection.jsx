import React from 'react';
import { CATEGORIES } from '../../data/categories';
import { PRODUCTS } from '../../data/products';
import { ProductCard } from '../products/ProductCard';

export function MenuSection({ activeCategory, onSelectCategory, onAddToCart, onOpenDetail }) {
  const filtered = activeCategory === 'todos'
    ? PRODUCTS.filter(p => p.menuVisible)
    : PRODUCTS.filter(item => item.category === activeCategory && item.menuVisible);

  return (
    <section id="cardapio" className="py-20 bg-brandDark border-t border-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-brandGold font-bold text-xs uppercase tracking-widest block mb-2">NOSSO SABOR EM DETALHES</span>
          <h2 className="text-3xl sm:text-4xl font-black text-white uppercase tracking-tight">CARDÁPIO COMPLETO</h2>
          <div className="w-20 h-1 bg-brandGold mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Filtros de Categorias */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-12">
          {CATEGORIES.map(cat => {
            const isActive = activeCategory === cat.id;
            const btnClasses = isActive
              ? 'bg-brandGold text-brandDark shadow-md'
              : 'bg-brandCard border border-gray-800 text-gray-300 hover:border-brandGold';

            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(cat.id)}
                className={`category-btn px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider transition-all cursor-pointer ${btnClasses}`}
              >
                {cat.name}
              </button>
            );
          })}
        </div>

        {/* Grade de Produtos */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.length === 0 ? (
            <p className="col-span-full text-center text-gray-400 py-12">Nenhum produto encontrado nesta categoria.</p>
          ) : (
            filtered.map(item => (
              <ProductCard
                key={item.id}
                product={item}
                onAddToCart={onAddToCart}
                onOpenDetail={onOpenDetail}
              />
            ))
          )}
        </div>
      </div>
    </section>
  );
}