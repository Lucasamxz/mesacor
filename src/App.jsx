import React, { useEffect, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';

import { auth } from './services/firebase';
import { CartProvider, useCart } from './context/CartContext';

import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/sections/Hero';
import { BurgerScrollExperience } from './components/animation/BurgerScrollExperience';
import { CategorySection } from './components/sections/CategorySection';
import { FeaturedSection } from './components/sections/FeaturedSection';
import { LaunchSection } from './components/sections/LaunchSection';
import { MenuSection } from './components/sections/MenuSection';
import { ShareCombosSection } from './components/sections/ShareCombosSection';
import { AboutSection } from './components/sections/AboutSection';
import { InstagramSection } from './components/sections/InstagramSection';
import { CartDrawer } from './components/cart/CartDrawer';
import { ProductModal } from './components/modals/ProductModal';
import { CheckoutModal } from './components/modals/CheckoutModal';
import { Toast } from './components/ui/Toast';

import { AdminLogin } from './components/admin/AdminLogin';
import { AdminDashboard } from './components/admin/AdminDashboard';

function MainContent() {
  const { addToCart } = useCart();

  const [activeCategory, setActiveCategory] = useState('todos');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [isToastVisible, setIsToastVisible] = useState(false);

  function notify(message) {
    setToastMessage(message);
    setIsToastVisible(true);

    window.setTimeout(() => {
      setIsToastVisible(false);
    }, 3000);
  }

  function handleAddToCart(product) {
    addToCart(product);
    notify(`${product.name} adicionado ao pedido!`);
  }

  return (
    <>
      <Header onOpenCart={() => setIsCartOpen(true)} />

      <main>
  <BurgerScrollExperience>
    <Hero />

    <CategorySection
      onSelectCategory={(category) =>
        setActiveCategory(category)
      }
    />

    <FeaturedSection
      onAddToCart={handleAddToCart}
      onOpenDetail={(product) =>
        setSelectedProduct(product)
      }
    />

    <MenuSection
      activeCategory={activeCategory}
      onSelectCategory={(category) =>
        setActiveCategory(category)
      }
      onAddToCart={handleAddToCart}
      onOpenDetail={(product) =>
        setSelectedProduct(product)
      }
    />

  </BurgerScrollExperience>

  <ShareCombosSection
    onAddToCart={handleAddToCart}
  />

  <AboutSection />
  <InstagramSection />
</main>
          activeCategory={activeCategory}
          onSelectCategory={(category) => setActiveCategory(category)}
          onAddToCart={handleAddToCart}
          onOpenDetail={(product) => setSelectedProduct(product)}


        <ShareCombosSection onAddToCart={handleAddToCart} />

        <AboutSection />
        <InstagramSection />

      <Footer />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        onOpenCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
      />

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        onBackToCart={() => {
          setIsCheckoutOpen(false);
          setIsCartOpen(true);
        }}
        onNotify={notify}
      />

      <Toast
        message={toastMessage}
        isVisible={isToastVisible}
      />
    </>
  );
}

function AdminArea() {
  const [adminUser, setAdminUser] = useState(undefined);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setAdminUser(user);
    });

    return unsubscribe;
  }, []);

  if (adminUser === undefined) {
    return (
      <main className="min-h-screen bg-brandDark text-white flex items-center justify-center">
        <p className="text-brandGold font-bold">Carregando painel...</p>
      </main>
    );
  }

  if (!adminUser) {
    return <AdminLogin onLogin={setAdminUser} />;
  }

  return <AdminDashboard user={adminUser} />;
}

export default function App() {
  const isAdminPath = window.location.pathname.startsWith('/admin');

  if (isAdminPath) {
    return <AdminArea />;
  }

  return (
    <CartProvider>
      <MainContent />
    </CartProvider>
  );
}