import React from 'react';
import { Plus } from 'lucide-react';
import { formatCurrency } from '../../utils/currency';
import { SITE_CONFIG } from '../../config/siteConfig';

export function ProductCard({ product, onAddToCart, onOpenDetail }) {
  const handleImageError = (e) => {
    e.target.onerror = null;
    e.target.src = SITE_CONFIG.fallbackImage;
  };

  return (
    <div className="bg-brandCard border border-gray-800 hover:border-brandGold/60 rounded-2xl overflow-hidden shadow-xl flex flex-col justify-between group transition-all duration-300">
      <div
        className="relative h-56 overflow-hidden cursor-pointer"
        onClick={() => onOpenDetail(product)}
      >
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          onError={handleImageError}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {product.tag && (
          <div className="absolute top-3 left-3 bg-brandGold text-brandDark font-extrabold text-[10px] uppercase tracking-wider px-3 py-1 rounded-full shadow-md">
            {product.tag}
          </div>
        )}
      </div>
      <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
        <div>
          <h3
            className="text-lg font-black text-white uppercase group-hover:text-brandGold transition-colors cursor-pointer"
            onClick={() => onOpenDetail(product)}
          >
            {product.name}
          </h3>
          <p className="text-gray-400 text-sm mt-2 line-clamp-2 font-light">{product.description}</p>
        </div>
        <div className="flex items-center justify-between pt-4 border-t border-gray-800/80">
          <span className="text-brandGold font-display text-xl font-black">{formatCurrency(product.price)}</span>
          <button
            type="button"
            onClick={() => onAddToCart(product)}
            className="bg-brandGold hover:bg-brandGoldHover text-brandDark font-extrabold px-4 py-2.5 rounded-xl uppercase text-xs tracking-wider flex items-center gap-2 transition-all cursor-pointer"
          >
            <span>Adicionar</span>
            <Plus className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}