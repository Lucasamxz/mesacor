export const SITE_CONFIG = {
  empresa: "Mesa Cor",
  cidade: "Irineópolis",
  estado: "Santa Catarina",
  whatsappNumber: import.meta.env.VITE_WHATSAPP_NUMBER || "5547999999999",
  whatsappConfigured: Boolean(import.meta.env.VITE_WHATSAPP_NUMBER),
  instagramUrl: import.meta.env.VITE_INSTAGRAM_URL || "https://instagram.com/MESA__COR",
  instagramUser: import.meta.env.VITE_INSTAGRAM_HANDLE || "@MESA__COR",
  horarioAtendimento: "Terça a Domingo: 18h às 23:30h",
  fallbackImage: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=600&q=80"
};