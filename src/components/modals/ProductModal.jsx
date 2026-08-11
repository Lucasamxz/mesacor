import React, { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { formatCurrency } from '../../utils/currency';
import { useBodyScrollLock } from '../../hooks/useBodyScrollLock';
import { SITE_CONFIG } from '../../config/siteConfig';

export function ProductModal({ product, onClose, onAddToCart }) {
  useBodyScrollLock(Boolean(product));
  const closeBtnRef = useRef(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (product) {
      document.addEventListener('keydown', handleKeyDown);
      if (closeBtnRef.current) closeBtnRef.current.focus();
    }
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const handleImageError = (e) => {
    e.target.onerror = null;
    e.target.src = SITE_CONFIG.fallbackImage;
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
      aria-hidden="false"
      role="dialog"
      aria-modal="true"
      aria-label="Detalhes do Produto"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-brandCard border border-gray-800 rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl relative modal-animate">
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label="Fechar detalhes"
          className="absolute top-4 right-4 z-10 bg-brandDark/80 text-white w-10 h-10 rounded-full flex items-center justify-center hover:bg-brandGold hover:text-brandDark transition-all cursor-pointer"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>

        <div className="relative h-64 sm:h-72">
          <img
            src={product.image}
            alt={product.name}
            onError={handleImageError}
            className="w-full h-full object-cover"
          />
          {product.tag && (
            <div className="absolute top-4 left-4 bg-brandGold text-brandDark font-extrabold text-xs uppercase px-3 py-1 rounded-full">
              {product.tag}
            </div>
          )}
        </div>
        <div className="p-6 sm:p-8 space-y-4">
          <h3 className="text-2xl font-black text-white uppercase">{product.name}</h3>
          <p className="text-gray-300 text-sm font-light leading-relaxed">{product.description}</p>
          
          <div>
            <h4 className="text-xs font-bold text-brandGold uppercase tracking-wider mb-2">Ingredientes Principais:</h4>
            <div className="flex flex-wrap gap-2">
              {product.ingredients.map((ing, idx) => (
                <span key={idx} className="bg-brandDark border border-gray-800 text-gray-300 text-xs px-3 py-1 rounded-full">
                  {ing}
                </span>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-gray-800 flex items-center justify-between">
            <span className="text-brandGold font-display text-2xl font-black">{formatCurrency(product.price)}</span>
            <button
              type="button"
              onClick={() => {
                onAddToCart(product);
                onClose();
              }}
              className="bg-gradient-to-r from-brandGold to-amber-600 hover:from-amber-500 hover:to-amber-700 text-brandDark font-black px-6 py-3 rounded-xl uppercase text-sm tracking-wider shadow-lg shadow-brandGold/25 cursor-pointer"
            >
              Adicionar ao Pedido
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}