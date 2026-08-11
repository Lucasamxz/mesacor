import { useEffect, useState } from 'react';
import { signOut } from 'firebase/auth';

import { auth } from '../../services/firebase';

import {
  subscribeToProducts,
  subscribeToAddons,
  subscribeToTags,
  createProduct,
  updateProduct,
  deleteProduct,
  createAddon,
  updateAddon,
  deleteAddon,
  createTag,
  updateTag,
  deleteTag,
  seedDefaultTags,
} from '../../services/catalogService';

import { ProductForm } from './ProductForm';
import { AddonForm } from './AddonForm';
import { TagManager } from './TagManager';

const CATEGORY_LABELS = {
  hamburgueres: 'Hambúrgueres',
  porcoes: 'Porções',
  combos: 'Combos',
  bebidas: 'Bebidas',
};

function formatMoney(value) {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(Number(value) || 0);
}

export function AdminDashboard({ user }) {
  const [activeTab, setActiveTab] = useState('products');

  const [products, setProducts] = useState([]);
  const [addons, setAddons] = useState([]);
  const [tags, setTags] = useState([]);

  const [editingProduct, setEditingProduct] = useState(null);
  const [showProductForm, setShowProductForm] = useState(false);

  const [editingAddon, setEditingAddon] = useState(null);
  const [showAddonForm, setShowAddonForm] = useState(false);

  const [isLoading, setIsLoading] = useState(true);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    let loadedCollections = 0;

    function collectionLoaded() {
      loadedCollections += 1;

      if (loadedCollections >= 3) {
        setIsLoading(false);
      }
    }

    const unsubscribeProducts = subscribeToProducts((items) => {
      setProducts(items);
      collectionLoaded();
    });

    const unsubscribeAddons = subscribeToAddons((items) => {
      setAddons(items);
      collectionLoaded();
    });

    const unsubscribeTags = subscribeToTags((items) => {
      setTags(items);
      collectionLoaded();
    });

    seedDefaultTags().catch((error) => {
      console.error('Erro ao criar tags iniciais:', error);

      setErrorMessage(
        'Não foi possível criar as tags iniciais. Verifique as regras do Firestore.'
      );
    });

    return () => {
      unsubscribeProducts?.();
      unsubscribeAddons?.();
      unsubscribeTags?.();
    };
  }, []);

  function showSuccess(message) {
    setErrorMessage('');
    setSuccessMessage(message);

    window.setTimeout(() => {
      setSuccessMessage('');
    }, 3000);
  }

  function changeTab(tab) {
    setActiveTab(tab);
    setErrorMessage('');
    setSuccessMessage('');

    setShowProductForm(false);
    setEditingProduct(null);

    setShowAddonForm(false);
    setEditingAddon(null);
  }

  async function handleLogout() {
    try {
      setIsLoggingOut(true);
      setErrorMessage('');

      await signOut(auth);
    } catch (error) {
      console.error(error);
      setErrorMessage('Não foi possível sair do painel.');
      setIsLoggingOut(false);
    }
  }

  function openNewProduct() {
    setEditingProduct(null);
    setShowProductForm(true);
    setErrorMessage('');
    setSuccessMessage('');
  }

  function openEditProduct(product) {
    setEditingProduct(product);
    setShowProductForm(true);
    setErrorMessage('');
    setSuccessMessage('');
  }

  function closeProductForm() {
    setEditingProduct(null);
    setShowProductForm(false);
  }

  async function handleSaveProduct(productData) {
    try {
      setErrorMessage('');

      if (editingProduct?.id) {
        await updateProduct(editingProduct.id, productData);
        showSuccess('Produto atualizado com sucesso!');
      } else {
        await createProduct(productData);
        showSuccess('Produto cadastrado com sucesso!');
      }

      closeProductForm();
    } catch (error) {
      console.error(error);

      setErrorMessage(
        'Não foi possível salvar o produto. Verifique o Firebase.'
      );

      throw error;
    }
  }

  async function handleDeleteProduct(product) {
    const confirmed = window.confirm(
      `Deseja realmente excluir o produto "${product.name}"?`
    );

    if (!confirmed) {
      return;
    }

    try {
      setErrorMessage('');

      await deleteProduct(product.id);

      showSuccess('Produto excluído com sucesso!');
    } catch (error) {
      console.error(error);

      setErrorMessage(
        'Não foi possível excluir o produto. Verifique o Firebase.'
      );
    }
  }

  function openNewAddon() {
    setEditingAddon(null);
    setShowAddonForm(true);
    setErrorMessage('');
    setSuccessMessage('');
  }

  function openEditAddon(addon) {
    setEditingAddon(addon);
    setShowAddonForm(true);
    setErrorMessage('');
    setSuccessMessage('');
  }

  function closeAddonForm() {
    setEditingAddon(null);
    setShowAddonForm(false);
  }

  async function handleSaveAddon(addonData) {
    try {
      setErrorMessage('');

      if (editingAddon?.id) {
        await updateAddon(editingAddon.id, addonData);
        showSuccess('Adicional atualizado com sucesso!');
      } else {
        await createAddon(addonData);
        showSuccess('Adicional cadastrado com sucesso!');
      }

      closeAddonForm();
    } catch (error) {
      console.error(error);

      setErrorMessage(
        'Não foi possível salvar o adicional. Verifique o Firebase.'
      );

      throw error;
    }
  }

  async function handleDeleteAddon(addon) {
    const confirmed = window.confirm(
      `Deseja realmente excluir o adicional "${addon.name}"?`
    );

    if (!confirmed) {
      return;
    }

    try {
      setErrorMessage('');

      await deleteAddon(addon.id);

      showSuccess('Adicional excluído com sucesso!');
    } catch (error) {
      console.error(error);

      setErrorMessage(
        'Não foi possível excluir o adicional. Verifique o Firebase.'
      );
    }
  }

  async function handleCreateTag(tagData) {
    await createTag(tagData);
    showSuccess('Tag criada com sucesso!');
  }

  async function handleUpdateTag(tagId, tagData) {
    await updateTag(tagId, tagData);
    showSuccess('Tag atualizada com sucesso!');
  }

  async function handleDeleteTag(tagId) {
    await deleteTag(tagId);
    showSuccess('Tag excluída com sucesso!');
  }

  function getProductTags(product) {
    return (product.tagIds || [])
      .map((tagId) => tags.find((tag) => tag.id === tagId))
      .filter(Boolean);
  }

  const availableProducts = products.filter(
    (product) => product.available
  ).length;

  const availableAddons = addons.filter(
    (addon) => addon.available
  ).length;

  return (
    <main className="min-h-screen bg-[#070707] text-white">
      <header className="bg-black border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-5">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
            <div>
              <p className="text-brandGold text-xs font-black uppercase tracking-widest">
                Mesa Cor
              </p>

              <h1 className="text-2xl sm:text-3xl font-black uppercase mt-1">
                Painel administrativo
              </h1>

              <p className="text-gray-400 text-sm mt-2">
                Conectado como {user?.email || 'Administrador'}
              </p>
            </div>

            <button
              type="button"
              onClick={handleLogout}
              disabled={isLoggingOut}
              className="bg-red-600 hover:bg-red-700 text-white font-bold px-5 py-3 rounded-xl disabled:opacity-60"
            >
              {isLoggingOut ? 'Saindo...' : 'Sair do painel'}
            </button>
          </div>
        </div>
      </header>

      <section className="max-w-7xl mx-auto px-4 sm:px-8 py-8">
        <div className="grid sm:grid-cols-3 gap-4 mb-8">
          <div className="bg-brandCard border border-gray-800 rounded-2xl p-5">
            <p className="text-gray-400 text-sm">
              Produtos cadastrados
            </p>

            <p className="text-3xl font-black mt-2">
              {products.length}
            </p>

            <p className="text-green-400 text-sm mt-1">
              {availableProducts} disponíveis
            </p>
          </div>

          <div className="bg-brandCard border border-gray-800 rounded-2xl p-5">
            <p className="text-gray-400 text-sm">
              Adicionais cadastrados
            </p>

            <p className="text-3xl font-black mt-2">
              {addons.length}
            </p>

            <p className="text-green-400 text-sm mt-1">
              {availableAddons} disponíveis
            </p>
          </div>

          <div className="bg-brandCard border border-gray-800 rounded-2xl p-5">
            <p className="text-gray-400 text-sm">
              Tags rápidas
            </p>

            <p className="text-3xl font-black mt-2">
              {tags.length}
            </p>

            <p className="text-brandGold text-sm mt-1">
              Etiquetas cadastradas
            </p>
          </div>
        </div>

        <nav className="flex flex-wrap gap-3 mb-8">
          <button
            type="button"
            onClick={() => changeTab('products')}
            className={`px-5 py-3 rounded-xl font-black uppercase transition-colors ${
              activeTab === 'products'
                ? 'bg-brandGold text-black'
                : 'bg-brandCard border border-gray-800 text-white hover:border-brandGold'
            }`}
          >
            Produtos
          </button>

          <button
            type="button"
            onClick={() => changeTab('addons')}
            className={`px-5 py-3 rounded-xl font-black uppercase transition-colors ${
              activeTab === 'addons'
                ? 'bg-brandGold text-black'
                : 'bg-brandCard border border-gray-800 text-white hover:border-brandGold'
            }`}
          >
            Adicionais
          </button>

          <button
            type="button"
            onClick={() => changeTab('tags')}
            className={`px-5 py-3 rounded-xl font-black uppercase transition-colors ${
              activeTab === 'tags'
                ? 'bg-brandGold text-black'
                : 'bg-brandCard border border-gray-800 text-white hover:border-brandGold'
            }`}
          >
            Tags rápidas
          </button>
        </nav>

        {errorMessage && (
          <p
            role="alert"
            className="mb-6 bg-red-950/50 border border-red-700/50 text-red-300 rounded-xl px-4 py-3"
          >
            {errorMessage}
          </p>
        )}

        {successMessage && (
          <p
            role="status"
            className="mb-6 bg-green-950/50 border border-green-700/50 text-green-300 rounded-xl px-4 py-3"
          >
            {successMessage}
          </p>
        )}

        {isLoading ? (
          <div className="bg-brandCard border border-gray-800 rounded-2xl p-10 text-center">
            <p className="text-brandGold font-black uppercase">
              Carregando dados...
            </p>
          </div>
        ) : (
          <>
            {activeTab === 'products' && (
              <section>
                {showProductForm ? (
                  <ProductForm
                    product={editingProduct}
                    tags={tags}
                    addons={addons}
                    onSave={handleSaveProduct}
                    onCancel={closeProductForm}
                  />
                ) : (
                  <>
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                      <div>
                        <h2 className="text-2xl font-black uppercase">
                          Produtos
                        </h2>

                        <p className="text-gray-400 mt-1">
                          Cadastre e altere os produtos do cardápio.
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={openNewProduct}
                        className="bg-brandGold hover:brightness-110 text-black font-black uppercase px-5 py-3 rounded-xl"
                      >
                        Novo produto
                      </button>
                    </div>

                    {products.length === 0 ? (
                      <div className="bg-brandCard border border-dashed border-gray-700 rounded-2xl p-10 text-center">
                        <p className="text-gray-400">
                          Nenhum produto cadastrado no Firebase.
                        </p>

                        <button
                          type="button"
                          onClick={openNewProduct}
                          className="mt-5 text-brandGold font-bold"
                        >
                          Cadastrar primeiro produto
                        </button>
                      </div>
                    ) : (
                      <div className="grid lg:grid-cols-2 gap-4">
                        {products.map((product) => {
                          const productTags =
                            getProductTags(product);

                          return (
                            <article
                              key={product.id}
                              className="bg-brandCard border border-gray-800 rounded-2xl p-5"
                            >
                              <div className="flex justify-between gap-4">
                                <div>
                                  <p className="text-brandGold text-xs font-bold uppercase tracking-wider">
                                    {CATEGORY_LABELS[
                                      product.category
                                    ] || product.category}
                                  </p>

                                  <h3 className="text-xl font-black uppercase mt-1">
                                    {product.name}
                                  </h3>
                                </div>

                                <p className="text-brandGold font-black whitespace-nowrap">
                                  {formatMoney(product.price)}
                                </p>
                              </div>

                              {product.description && (
                                <p className="text-gray-400 text-sm mt-3">
                                  {product.description}
                                </p>
                              )}

                              <div className="flex flex-wrap gap-2 mt-4">
                                <span
                                  className={`text-xs font-bold px-3 py-1 rounded-full ${
                                    product.available
                                      ? 'bg-green-950 text-green-300'
                                      : 'bg-red-950 text-red-300'
                                  }`}
                                >
                                  {product.available
                                    ? 'Disponível'
                                    : 'Indisponível'}
                                </span>

                                {product.featured && (
                                  <span className="bg-yellow-950 text-yellow-300 text-xs font-bold px-3 py-1 rounded-full">
                                    Destaque
                                  </span>
                                )}

                                {product.launch && (
                                  <span className="bg-blue-950 text-blue-300 text-xs font-bold px-3 py-1 rounded-full">
                                    Lançamento
                                  </span>
                                )}

                                {productTags.map((tag) => (
                                  <span
                                    key={tag.id}
                                    className="text-black text-xs font-black px-3 py-1 rounded-full"
                                    style={{
                                      backgroundColor:
                                        tag.color || '#f59e0b',
                                    }}
                                  >
                                    {tag.name}
                                  </span>
                                ))}
                              </div>

                              <div className="flex gap-3 mt-5">
                                <button
                                  type="button"
                                  onClick={() =>
                                    openEditProduct(product)
                                  }
                                  className="flex-1 border border-brandGold text-brandGold hover:bg-brandGold hover:text-black font-bold px-4 py-2 rounded-xl"
                                >
                                  Editar
                                </button>

                                <button
                                  type="button"
                                  onClick={() =>
                                    handleDeleteProduct(product)
                                  }
                                  className="border border-red-700 text-red-400 hover:bg-red-700 hover:text-white font-bold px-4 py-2 rounded-xl"
                                >
                                  Excluir
                                </button>
                              </div>
                            </article>
                          );
                        })}
                      </div>
                    )}
                  </>
                )}
              </section>
            )}

            {activeTab === 'addons' && (
              <section>
                {showAddonForm ? (
                  <AddonForm
                    addon={editingAddon}
                    onSave={handleSaveAddon}
                    onCancel={closeAddonForm}
                  />
                ) : (
                  <>
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                      <div>
                        <h2 className="text-2xl font-black uppercase">
                          Adicionais
                        </h2>

                        <p className="text-gray-400 mt-1">
                          Adicionais para hambúrgueres e porções.
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={openNewAddon}
                        className="bg-brandGold hover:brightness-110 text-black font-black uppercase px-5 py-3 rounded-xl"
                      >
                        Novo adicional
                      </button>
                    </div>

                    {addons.length === 0 ? (
                      <div className="bg-brandCard border border-dashed border-gray-700 rounded-2xl p-10 text-center">
                        <p className="text-gray-400">
                          Nenhum adicional cadastrado.
                        </p>

                        <button
                          type="button"
                          onClick={openNewAddon}
                          className="mt-5 text-brandGold font-bold"
                        >
                          Cadastrar primeiro adicional
                        </button>
                      </div>
                    ) : (
                      <div className="grid lg:grid-cols-2 gap-4">
                        {addons.map((addon) => (
                          <article
                            key={addon.id}
                            className="bg-brandCard border border-gray-800 rounded-2xl p-5"
                          >
                            <div className="flex justify-between gap-4">
                              <div>
                                <h3 className="text-xl font-black uppercase">
                                  {addon.name}
                                </h3>

                                <p className="text-gray-400 text-sm mt-2">
                                  Para:{' '}
                                  {(addon.appliesTo || [])
                                    .map(
                                      (category) =>
                                        CATEGORY_LABELS[category] ||
                                        category
                                    )
                                    .join(' e ')}
                                </p>
                              </div>

                              <p className="text-brandGold font-black">
                                {formatMoney(addon.price)}
                              </p>
                            </div>

                            <div className="mt-4">
                              <span
                                className={`text-xs font-bold px-3 py-1 rounded-full ${
                                  addon.available
                                    ? 'bg-green-950 text-green-300'
                                    : 'bg-red-950 text-red-300'
                                }`}
                              >
                                {addon.available
                                  ? 'Disponível'
                                  : 'Indisponível'}
                              </span>
                            </div>

                            <div className="flex gap-3 mt-5">
                              <button
                                type="button"
                                onClick={() => openEditAddon(addon)}
                                className="flex-1 border border-brandGold text-brandGold hover:bg-brandGold hover:text-black font-bold px-4 py-2 rounded-xl"
                              >
                                Editar
                              </button>

                              <button
                                type="button"
                                onClick={() =>
                                  handleDeleteAddon(addon)
                                }
                                className="border border-red-700 text-red-400 hover:bg-red-700 hover:text-white font-bold px-4 py-2 rounded-xl"
                              >
                                Excluir
                              </button>
                            </div>
                          </article>
                        ))}
                      </div>
                    )}
                  </>
                )}
              </section>
            )}

            {activeTab === 'tags' && (
              <TagManager
                tags={tags}
                onCreate={handleCreateTag}
                onUpdate={handleUpdateTag}
                onDelete={handleDeleteTag}
              />
            )}
          </>
        )}
      </section>
    </main>
  );
}