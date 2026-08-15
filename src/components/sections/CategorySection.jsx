import React from 'react';

const categoriesGrid = [
  {
    id: 'hamburgueres',
    name: 'Hambúrgueres',
    icon: '🍔',
    image:
      'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'porcoes',
    name: 'Porções',
    icon: '🍟',
    image:
      'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'combos',
    name: 'Combos',
    icon: '🔥',
    image:
      'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'bebidas',
    name: 'Bebidas',
    icon: '🥤',
    image:
      'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'massas',
    name: 'Massas',
    icon: '🍝',
    image:
      'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'sopas',
    name: 'Sopas',
    icon: '🥣',
    image:
      'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=700&q=80',
  },
];

export function CategorySection({ onSelectCategory }) {
  function handleClick(categoryId) {
    onSelectCategory(categoryId);

    const cardapioSection = document.getElementById('cardapio');

    if (cardapioSection) {
      cardapioSection.scrollIntoView({
        behavior: 'smooth',
      });
    }
  }

  return (
    <section
      id="gastronomia"
      className="py-20 bg-brandDark/65 border-t border-gray-900"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-brandGold font-bold text-xs uppercase tracking-widest block mb-2">
            EXPERIÊNCIA E ABUNDÂNCIA
          </span>

          <h2 className="text-3xl sm:text-4xl font-black text-white uppercase tracking-tight">
            SABORES PARA TODOS OS MOMENTOS
          </h2>

          <div className="w-20 h-1 bg-brandGold mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categoriesGrid.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => handleClick(category.id)}
              className="group relative h-48 rounded-2xl overflow-hidden shadow-lg border border-gray-800 hover:border-brandGold transition-all block text-left cursor-pointer"
            >
              <img
                src={category.image}
                alt={category.name}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 brightness-[0.6]"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-brandDark via-transparent to-transparent" />

              <div className="absolute bottom-3 left-3 right-3 text-center">
                <span
                  className="text-2xl mb-1 block"
                  aria-hidden="true"
                >
                  {category.icon}
                </span>

                <h3 className="text-white font-bold text-sm tracking-wider uppercase">
                  {category.name}
                </h3>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}