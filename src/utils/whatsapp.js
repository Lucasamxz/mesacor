import { formatCurrency } from './currency';
import { SITE_CONFIG } from '../config/siteConfig';

export function generateWhatsAppMessage(orderData) {
  const { name, deliveryType, street, number, neighborhood, complement, reference, paymentMethod, changeAmount, cart } = orderData;

  let message = `NOVO PEDIDO — ${SITE_CONFIG.empresa.toUpperCase()}\n\n`;
  message += `Cliente: ${name}\n`;
  message += `Recebimento: ${deliveryType === 'entrega' ? 'Entrega' : 'Retirada no local'}\n`;
  
  if (deliveryType === 'entrega') {
    message += `Endereço: ${street}, Nº ${number} - Bairro: ${neighborhood}\n`;
    if (complement) message += `Complemento: ${complement}\n`;
    if (reference) message += `Ponto de referência: ${reference}\n`;
  }

  message += `Pagamento: ${paymentMethod}\n`;

  if (paymentMethod === 'Dinheiro' && changeAmount) {
    message += `Troco: ${changeAmount}\n`;
  }

  message += `\nITENS:\n`;
  let total = 0;

  cart.forEach(item => {
    const sub = item.price * item.quantity;
    total += sub;
    message += `• ${item.quantity}x ${item.name} — ${formatCurrency(sub)}\n`;
  });

  message += `\nTOTAL: ${formatCurrency(total)}\n\n_Enviado através do site oficial em ${SITE_CONFIG.cidade}._`;

  return message;
}

export function openWhatsAppCheckout(orderData, onError, onSuccess) {
  if (!SITE_CONFIG.whatsappConfigured) {
    onError("O número de WhatsApp da loja ainda não foi configurado.");
    return;
  }

  const cleanNumber = SITE_CONFIG.whatsappNumber.replace(/\D/g, '');
  if (cleanNumber.length < 10 || cleanNumber.length > 15) {
    onError("Número de WhatsApp inválido nas configurações.");
    return;
  }

  const message = generateWhatsAppMessage(orderData);
  const encoded = encodeURIComponent(message);
  
  window.open(`https://wa.me/${cleanNumber}?text=${encoded}`, '_blank', 'noopener,noreferrer');
  onSuccess("Redirecionando para o WhatsApp com seu pedido!");
}