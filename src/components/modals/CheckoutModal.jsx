import React, { useState, useEffect } from 'react';
import { X, ClipboardCheck } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useBodyScrollLock } from '../../hooks/useBodyScrollLock';
import { validateCheckoutForm } from '../../utils/validation';
import { openWhatsAppCheckout } from '../../utils/whatsapp';

export function CheckoutModal({ isOpen, onClose, onBackToCart, onNotify }) {
  useBodyScrollLock(isOpen);
  const { cart, clearCart } = useCart();

  const [formData, setFormData] = useState({
    name: '',
    deliveryType: 'retirada',
    street: '',
    number: '',
    neighborhood: '',
    complement: '',
    reference: '',
    paymentMethod: '',
    changeAmount: ''
  });

  const [errors, setErrors] = useState({});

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

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validation = validateCheckoutForm(formData);

    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    openWhatsAppCheckout(
      { ...formData, cart },
      (errMsg) => onNotify(errMsg),
      (successMsg) => {
        clearCart();
        onClose();
        onNotify(successMsg);
      }
    );
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
      aria-hidden={!isOpen}
      role="dialog"
      aria-modal="true"
      aria-label="Finalizar Pedido"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-brandCard border border-gray-800 rounded-3xl max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-2xl relative modal-animate p-6 sm:p-8">
        <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-800">
          <h3 className="text-xl font-black text-white uppercase flex items-center gap-2">
            <ClipboardCheck className="w-5 h-5 text-brandGold" aria-hidden="true" /> Finalizar Pedido
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar formulário"
            className="text-gray-400 hover:text-white p-2 cursor-pointer"
          >
            <X className="w-6 h-6" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5" noValidate>
          {/* Nome do Cliente */}
          <div>
            <label htmlFor="client-name" className="block text-xs font-bold text-brandGold uppercase tracking-wider mb-2">Seu Nome Completo *</label>
            <input
              type="text"
              id="client-name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="Ex: João da Silva"
              className={`w-full bg-brandDark border rounded-xl px-4 py-3 text-white text-sm focus:outline-none transition-colors ${errors.name ? 'border-brandRed' : 'border-gray-700 focus:border-brandGold'}`}
            />
            {errors.name && <p className="text-brandRed text-xs mt-1">{errors.name}</p>}
          </div>

          {/* Forma de Recebimento */}
          <div>
            <label className="block text-xs font-bold text-brandGold uppercase tracking-wider mb-2">Forma de Recebimento *</label>
            <div className="grid grid-cols-2 gap-3">
              <label className="flex items-center justify-center gap-2 bg-brandDark border border-gray-700 hover:border-brandGold p-3 rounded-xl cursor-pointer text-sm font-semibold transition-all">
                <input
                  type="radio"
                  name="deliveryType"
                  value="retirada"
                  checked={formData.deliveryType === 'retirada'}
                  onChange={handleChange}
                  className="accent-brandGold"
                />
                <span>Retirada no local</span>
              </label>
              <label className="flex items-center justify-center gap-2 bg-brandDark border border-gray-700 hover:border-brandGold p-3 rounded-xl cursor-pointer text-sm font-semibold transition-all">
                <input
                  type="radio"
                  name="deliveryType"
                  value="entrega"
                  checked={formData.deliveryType === 'entrega'}
                  onChange={handleChange}
                  className="accent-brandGold"
                />
                <span>Entrega</span>
              </label>
            </div>
          </div>

          {/* Endereço Condicional */}
          {formData.deliveryType === 'entrega' && (
            <div className="space-y-4 border-l-2 border-brandGold pl-4 pt-2">
              <div>
                <label htmlFor="street" className="block text-xs font-bold text-brandGold uppercase tracking-wider mb-1">Endereço (Rua/Avenida) *</label>
                <input
                  type="text"
                  id="street"
                  name="street"
                  value={formData.street}
                  onChange={handleChange}
                  placeholder="Ex: Rua das Flores"
                  className={`w-full bg-brandDark border rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none ${errors.street ? 'border-brandRed' : 'border-gray-700 focus:border-brandGold'}`}
                />
                {errors.street && <p className="text-brandRed text-xs mt-1">{errors.street}</p>}
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="number" className="block text-xs font-bold text-brandGold uppercase tracking-wider mb-1">Número *</label>
                  <input
                    type="text"
                    id="number"
                    name="number"
                    value={formData.number}
                    onChange={handleChange}
                    placeholder="Ex: 123"
                    className={`w-full bg-brandDark border rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none ${errors.number ? 'border-brandRed' : 'border-gray-700 focus:border-brandGold'}`}
                  />
                  {errors.number && <p className="text-brandRed text-xs mt-1">{errors.number}</p>}
                </div>
                <div>
                  <label htmlFor="neighborhood" className="block text-xs font-bold text-brandGold uppercase tracking-wider mb-1">Bairro *</label>
                  <input
                    type="text"
                    id="neighborhood"
                    name="neighborhood"
                    value={formData.neighborhood}
                    onChange={handleChange}
                    placeholder="Ex: Centro"
                    className={`w-full bg-brandDark border rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none ${errors.neighborhood ? 'border-brandRed' : 'border-gray-700 focus:border-brandGold'}`}
                  />
                  {errors.neighborhood && <p className="text-brandRed text-xs mt-1">{errors.neighborhood}</p>}
                </div>
              </div>
              <div>
                <label htmlFor="complement" className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Complemento (Opcional)</label>
                <input
                  type="text"
                  id="complement"
                  name="complement"
                  value={formData.complement}
                  onChange={handleChange}
                  placeholder="Ex: Apto 201"
                  className="w-full bg-brandDark border border-gray-700 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-brandGold"
                />
              </div>
              <div>
                <label htmlFor="reference" className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Ponto de Referência (Opcional)</label>
                <input
                  type="text"
                  id="reference"
                  name="reference"
                  value={formData.reference}
                  onChange={handleChange}
                  placeholder="Ex: Próximo à praça"
                  className="w-full bg-brandDark border border-gray-700 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-brandGold"
                />
              </div>
            </div>
          )}

          {/* Forma de Pagamento */}
          <div>
            <label htmlFor="payment-method" className="block text-xs font-bold text-brandGold uppercase tracking-wider mb-2">Forma de Pagamento *</label>
            <select
              id="payment-method"
              name="paymentMethod"
              value={formData.paymentMethod}
              onChange={handleChange}
              required
              className={`w-full bg-brandDark border rounded-xl px-4 py-3 text-white text-sm focus:outline-none transition-colors cursor-pointer ${errors.payment ? 'border-brandRed' : 'border-gray-700 focus:border-brandGold'}`}
            >
              <option value="" disabled>Selecione a forma de pagamento</option>
              <option value="Pix">Pix</option>
              <option value="Dinheiro">Dinheiro</option>
              <option value="Cartão de débito">Cartão de débito (na entrega/retirada)</option>
              <option value="Cartão de crédito">Cartão de crédito (na entrega/retirada)</option>
            </select>
            {errors.payment && <p className="text-brandRed text-xs mt-1">{errors.payment}</p>}
          </div>

          {/* Campo de Troco Condicional */}
          {formData.paymentMethod === 'Dinheiro' && (
            <div className="space-y-2 bg-brandDark/60 p-4 rounded-xl border border-gray-800">
              <label htmlFor="change-amount" className="block text-xs font-bold text-brandGold uppercase tracking-wider">Precisa de troco?</label>
              <input
                type="text"
                id="change-amount"
                name="changeAmount"
                value={formData.changeAmount}
                onChange={handleChange}
                placeholder="Ex: Troco para R$ 50,00"
                className="w-full bg-brandDark border border-gray-700 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-brandGold"
              />
            </div>
          )}

          {/* Botões de Ação */}
          <div className="flex items-center gap-3 pt-4 border-t border-gray-800">
            <button
              type="button"
              onClick={onBackToCart}
              className="w-1/3 bg-brandDark border border-gray-700 hover:border-gray-500 text-gray-300 font-bold py-3.5 rounded-xl uppercase tracking-wider text-xs transition-all cursor-pointer"
            >
              Voltar
            </button>
            <button
              type="submit"
              className="w-2/3 bg-gradient-to-r from-brandGold to-amber-600 hover:from-amber-500 hover:to-amber-700 text-brandDark font-black py-3.5 rounded-xl uppercase tracking-wider text-xs shadow-lg shadow-brandGold/20 flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <span>Enviar Pedido WhatsApp</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}