const CART_STORAGE_KEY = 'mesa-cor-cart';

export function loadCartFromStorage() {
  try {
    const stored = localStorage.getItem(CART_STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      if (Array.isArray(parsed)) {
        return parsed.filter(item => item && typeof item.id === 'number' && typeof item.quantity === 'number' && item.quantity > 0);
      }
    }
  } catch (e) {
    // Retorna array vazio em caso de erro
  }
  return [];
}

export function saveCartToStorage(cart) {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  } catch (e) {
    // Silencia falhas de storage restrito
  }
}