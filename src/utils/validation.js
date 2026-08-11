export function validateCheckoutForm(formData) {
  const errors = {};

  if (!formData.name || !formData.name.trim()) {
    errors.name = 'Por favor, informe seu nome completo.';
  }

  if (formData.deliveryType === 'entrega') {
    if (!formData.street || !formData.street.trim()) {
      errors.street = 'Informe o endereço (rua/avenida).';
    }
    if (!formData.number || !formData.number.trim()) {
      errors.number = 'Informe o número.';
    }
    if (!formData.neighborhood || !formData.neighborhood.trim()) {
      errors.neighborhood = 'Informe o bairro.';
    }
  }

  if (!formData.paymentMethod) {
    errors.payment = 'Selecione uma forma de pagamento.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
}