import React, { useEffect } from 'react';
import { ShoppingBag, X, Plus, Minus, ArrowRight } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { formatCurrency } from '../../utils/currency';
import { useBodyScrollLock } from '../../hooks/useBodyScrollLock';
import { SITE_CONFIG } from '../../config/siteConfig';

export function CartDrawer({ isOpen, onClose, onOpenCheckout }) {
  const { cart, increaseQuantity, decreaseQuantity, totalPrice } = useCart();
  useBodyScrollLock(isOpen);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
    }
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleImageError = (e) => {
    e.target.onerror = null;
    e.target.src = SITE_CONFIG.fallbackImage;
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex justify-end transition-all"
      aria-hidden={!isOpen}
      role="dialog"
      aria-modal="true"
      aria-label="Carrinho de Compras"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-md bg-brandCard border-l border-gray-800 h-full flex flex-col shadow-2xl modal-animate">
        <div className="p-6 border-b border-gray-800 flex items-center justify-between">
          <h3 className="text-xl font-black text-white uppercase flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-brandGold" aria-hidden="true" /> Seu Pedido
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar carrinho"
            className="text-gray-400 hover:text-white p-2 cursor-pointer"
          >
            <X className="w-6 h-6" aria-hidden="true" />
          </button>
        </div>
        
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {cart.length === 0 ? (
            <div className="text-center py-16 text-gray-500 space-y-3">
              <ShoppingBag className="w-12 h-12 text-gray-700 mx-auto" aria-hidden="true" />
              <p className="text-sm font-light">Seu pedido está vazio.<br />Escolha seus itens no cardápio!</p>
            </div>
          ) : (
            cart.map(item => {
              const subtotal = item.price * item.quantity;
              return (
                <div key={item.id} className="flex items-center gap-4 bg-brandDark/40 border border-gray-800 p-3 rounded-xl">
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    onError={handleImageError}
                    className="w-16 h-16 object-cover rounded-lg border border-gray-700"
                  />
                  <div className="flex-1">
                    <h4 className="text-white font-bold text-sm uppercase">{item.name}</h4>
                    <span className="text-brandGold font-display text-sm font-bold">{formatCurrency(subtotal)}</span>
                  </div>
                  <div className="flex items-center gap-2 bg-brandDark border border-gray-700 rounded-lg px-2 py-1">
                    <button
                      type="button"
                      onClick={() => decreaseQuantity(item.id)}
                      aria-label="Diminuir quantidade"
                      className="text-gray-400 hover:text-white px-1 cursor-pointer"
                    >
                      <Minus className="w-3 h-3" aria-hidden="true" />
                    </button>
                    <span className="text-white text-xs font-bold w-4 text-center">{item.quantity}</span>
                    <button
                      type="button"
                      onClick={() => increaseQuantity(item.id)}
                      aria-label="Aumentar quantidade"
                      className="text-gray-400 hover:text-white px-1 cursor-pointer"
                    >
                      <Plus className="w-3 h-3" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        <div className="p-6 border-t border-gray-800 bg-brandDark/50 space-y-4">
          <div className="flex items-center justify-between text-lg font-bold">
            <span className="text-gray-300">Total:</span>
            <span className="text-brandGold font-display text-2xl">{formatCurrency(totalPrice)}</span>
          </div>
          <button
            type="button"
            onClick={onOpenCheckout}
            disabled={cart.length === 0}
            className="w-full bg-gradient-to-r from-brandGold to-amber-600 hover:from-amber-500 hover:to-amber-700 disabled:opacity-50 text-brandDark font-black py-4 rounded-xl uppercase tracking-wider shadow-lg shadow-brandGold/20 flex items-center justify-center gap-2 transition-all cursor-pointer"
          >
            <span>FINALIZAR PEDIDO</span>
            <ArrowRight className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}