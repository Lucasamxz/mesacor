import React, { useEffect, useState } from 'react';
import { CATEGORIES } from '../../data/categories';
import { subscribeToProducts } from '../../services/catalogService';
import { ProductCard } from '../products/ProductCard';

export function MenuSection({
  activeCategory,
  onSelectCategory,
  onAddToCart,
  onOpenDetail,
}) {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    const unsubscribe = subscribeToProducts(
      (firebaseProducts) => {
        setProducts(firebaseProducts);
        setIsLoading(false);
        setErrorMessage('');
      },
      (error) => {
        console.error('Erro ao carregar produtos:', error);
        setErrorMessage('Não foi possível carregar o cardápio.');
        setIsLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  const visibleProducts = products.filter(
    (product) =>
      product.available !== false &&
      product.menuVisible !== false
  );

  const filtered =
    activeCategory === 'todos'
      ? visibleProducts
      : visibleProducts.filter(
          (product) => product.category === activeCategory
        );

  return (
    <section
  id="cardapio"
  className="relative isolate overflow-hidden py-20 bg-brandDark/65 border-t border-gray-900"
>


  <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-brandGold font-bold text-xs uppercase tracking-widest block mb-2">
            NOSSO SABOR EM DETALHES
          </span>

          <h2 className="text-3xl sm:text-4xl font-black text-white uppercase tracking-tight">
            CARDÁPIO COMPLETO
          </h2>

          <div className="w-20 h-1 bg-brandGold mx-auto mt-4 rounded-full" />
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-12">
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category.id;

            const buttonClasses = isActive
              ? 'bg-brandGold text-brandDark shadow-md'
              : 'bg-brandCard border border-gray-800 text-gray-300 hover:border-brandGold';

            return (
              <button
                key={category.id}
                type="button"
                onClick={() => onSelectCategory(category.id)}
                className={`category-btn px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider transition-all cursor-pointer ${buttonClasses}`}
              >
                {category.name}
              </button>
            );
          })}
        </div>

        {isLoading && (
          <p className="text-center text-gray-400 py-12">
            Carregando cardápio...
          </p>
        )}

        {errorMessage && (
          <p
            role="alert"
            className="text-center text-red-400 py-12"
          >
            {errorMessage}
          </p>
        )}

        {!isLoading && !errorMessage && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.length === 0 ? (
              <p className="col-span-full text-center text-gray-400 py-12">
                Nenhum produto disponível nesta categoria.
              </p>
            ) : (
              filtered.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={onAddToCart}
                  onOpenDetail={onOpenDetail}
                />
              ))
            )}
          </div>
        )}
      </div>
    </section>
  );
}