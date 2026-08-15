import {
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';

import {
  uploadProductImage,
} from '../../services/imageUploadService';

const EMPTY_FORM = {
  name: '',
  category: 'hamburgueres',
  price: '',
  description: '',
  ingredientsText: '',
  tagIds: [],
  addonIds: [],
  image: '',
  imagePublicId: '',
  available: true,
  menuVisible: true,
  featured: false,
  launch: false,
  shareCombo: false,
};

const CATEGORIES = [
  {
    id: 'hamburgueres',
    name: 'Hambúrgueres',
  },
  {
    id: 'porcoes',
    name: 'Porções',
  },
  {
    id: 'combos',
    name: 'Combos',
  },
  {
    id: 'bebidas',
    name: 'Bebidas',
  },
  {
    id: 'massas',
    name: 'Massas',
  },
  {
    id: 'sopas',
    name: 'Sopas',
  },
];

function createInitialForm(product) {
  if (!product) {
    return EMPTY_FORM;
  }

  return {
    name: product.name || '',
    category: product.category || 'hamburgueres',
    price: product.price ?? '',
    description: product.description || '',
    ingredientsText: Array.isArray(product.ingredients)
      ? product.ingredients.join('\n')
      : '',
    tagIds: product.tagIds || [],
    addonIds: product.addonIds || [],
    image: product.image || '',
    imagePublicId: product.imagePublicId || '',
    available: product.available !== false,
    menuVisible: product.menuVisible !== false,
    featured: Boolean(product.featured),
    launch: Boolean(product.launch),
    shareCombo: Boolean(product.shareCombo),
  };
}

export function ProductForm({
  product = null,
  tags = [],
  addons = [],
  onSave,
  onCancel,
}) {
  const [form, setForm] = useState(() =>
    createInitialForm(product)
  );

  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(
    product?.image || ''
  );

  const [isSaving, setIsSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const imageInputRef = useRef(null);

  useEffect(() => {
    const initialForm = createInitialForm(product);

    setForm(initialForm);
    setImageFile(null);
    setImagePreview(initialForm.image);
    setErrorMessage('');

    if (imageInputRef.current) {
      imageInputRef.current.value = '';
    }
  }, [product]);

  const applicableAddons = useMemo(() => {
    return addons.filter((addon) => {
      return (
        addon.available !== false &&
        addon.appliesTo?.includes(form.category)
      );
    });
  }, [addons, form.category]);

  function handleChange(event) {
    const { name, value, type, checked } = event.target;

    if (name === 'category') {
      const validAddonIds = form.addonIds.filter((addonId) => {
        const addon = addons.find((item) => item.id === addonId);

        return addon?.appliesTo?.includes(value);
      });

      setForm((currentForm) => ({
        ...currentForm,
        category: value,
        addonIds: validAddonIds,
      }));

      return;
    }

    setForm((currentForm) => ({
      ...currentForm,
      [name]: type === 'checkbox' ? checked : value,
    }));
  }

  function toggleArrayItem(field, itemId) {
    setForm((currentForm) => {
      const currentItems = currentForm[field] || [];
      const alreadySelected = currentItems.includes(itemId);

      return {
        ...currentForm,
        [field]: alreadySelected
          ? currentItems.filter((id) => id !== itemId)
          : [...currentItems, itemId],
      };
    });
  }

  function handleImageChange(event) {
    const file = event.target.files?.[0];

    setErrorMessage('');

    if (!file) {
      return;
    }

    const allowedTypes = [
      'image/jpeg',
      'image/png',
      'image/webp',
    ];

    if (!allowedTypes.includes(file.type)) {
      setErrorMessage(
        'Selecione uma imagem JPG, PNG ou WEBP.'
      );

      event.target.value = '';
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setErrorMessage(
        'A imagem deve ter no máximo 5 MB.'
      );

      event.target.value = '';
      return;
    }

    setImageFile(file);

    const reader = new FileReader();

    reader.onload = () => {
      setImagePreview(reader.result);
    };

    reader.readAsDataURL(file);
  }

  function removeImage() {
    setImageFile(null);
    setImagePreview('');

    setForm((currentForm) => ({
      ...currentForm,
      image: '',
      imagePublicId: '',
    }));

    if (imageInputRef.current) {
      imageInputRef.current.value = '';
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setErrorMessage('');

    const normalizedPrice = Number(
      String(form.price).replace(',', '.')
    );

    if (!form.name.trim()) {
      setErrorMessage('Informe o nome do produto.');
      return;
    }

    if (
      form.price === '' ||
      Number.isNaN(normalizedPrice) ||
      normalizedPrice < 0
    ) {
      setErrorMessage('Informe um preço válido.');
      return;
    }

    try {
      setIsSaving(true);

      let image = form.image;
      let imagePublicId = form.imagePublicId;

      if (imageFile) {
        const uploadResult =
          await uploadProductImage(imageFile);

        image = uploadResult.imageUrl;
        imagePublicId = uploadResult.imagePublicId;
      }

      const ingredients = form.ingredientsText
        .split('\n')
        .map((ingredient) => ingredient.trim())
        .filter(Boolean);

      const validAddonIds = form.addonIds.filter(
        (addonId) => {
          const addon = addons.find(
            (item) => item.id === addonId
          );

          return addon?.appliesTo?.includes(form.category);
        }
      );

      await onSave({
        name: form.name.trim(),
        category: form.category,
        price: normalizedPrice,
        description: form.description.trim(),
        ingredients,
        tagIds: form.tagIds,
        addonIds: validAddonIds,
        image,
        imagePublicId,
        available: form.available,
        menuVisible: form.menuVisible,
        featured: form.featured,
        launch: form.launch,
        shareCombo: form.shareCombo,
      });
    } catch (error) {
      console.error(error);

      setErrorMessage(
        error?.message ||
          'Não foi possível salvar o produto.'
      );
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-brandCard border border-gray-800 rounded-2xl p-5 sm:p-6"
    >
      <div className="flex items-start justify-between gap-4 mb-6">
        <div>
          <p className="text-brandGold text-xs font-bold uppercase tracking-widest">
            Cardápio
          </p>

          <h2 className="text-2xl font-black uppercase mt-1">
            {product ? 'Editar produto' : 'Novo produto'}
          </h2>
        </div>

        <button
          type="button"
          onClick={onCancel}
          disabled={isSaving}
          className="text-gray-400 hover:text-white disabled:opacity-60"
        >
          Fechar
        </button>
      </div>

      {errorMessage && (
        <p
          role="alert"
          className="mb-5 bg-red-950/50 border border-red-700/50 text-red-300 rounded-xl px-4 py-3"
        >
          {errorMessage}
        </p>
      )}

      <section className="mb-7">
        <h3 className="text-lg font-black uppercase mb-3">
          Imagem do produto
        </h3>

        <div className="grid md:grid-cols-[280px_1fr] gap-5">
          <div className="h-52 bg-black border border-gray-800 rounded-2xl overflow-hidden flex items-center justify-center">
            {imagePreview ? (
              <img
                src={imagePreview}
                alt="Prévia do produto"
                className="w-full h-full object-cover"
              />
            ) : (
              <p className="text-gray-500 text-sm text-center px-5">
                Nenhuma imagem selecionada
              </p>
            )}
          </div>

          <div className="flex flex-col justify-center">
            <p className="text-gray-400 text-sm mb-4">
              Selecione uma foto JPG, PNG ou WEBP de até
              5 MB.
            </p>

            <input
              ref={imageInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleImageChange}
              disabled={isSaving}
              className="hidden"
              id="product-image"
            />

            <div className="flex flex-wrap gap-3">
              <label
                htmlFor="product-image"
                className={`inline-flex items-center justify-center bg-brandGold text-black font-black uppercase px-5 py-3 rounded-xl ${
                  isSaving
                    ? 'opacity-60 cursor-not-allowed'
                    : 'cursor-pointer hover:brightness-110'
                }`}
              >
                Selecionar imagem
              </label>

              {imagePreview && (
                <button
                  type="button"
                  onClick={removeImage}
                  disabled={isSaving}
                  className="border border-red-700 text-red-400 hover:bg-red-700 hover:text-white font-bold px-5 py-3 rounded-xl disabled:opacity-60"
                >
                  Remover imagem
                </button>
              )}
            </div>

            {imageFile && (
              <p className="text-green-400 text-sm mt-3">
                Imagem selecionada: {imageFile.name}
              </p>
            )}
          </div>
        </div>
      </section>

      <div className="grid md:grid-cols-2 gap-5">
        <label className="block">
          <span className="block text-sm font-bold mb-2">
            Nome
          </span>

          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Ex.: X-Bacon"
            className="admin-input"
            disabled={isSaving}
          />
        </label>

        <label className="block">
          <span className="block text-sm font-bold mb-2">
            Categoria
          </span>

          <select
            name="category"
            value={form.category}
            onChange={handleChange}
            className="admin-input"
            disabled={isSaving}
          >
            {CATEGORIES.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="block text-sm font-bold mb-2">
            Preço
          </span>

          <input
            type="text"
            name="price"
            value={form.price}
            onChange={handleChange}
            placeholder="Ex.: 24,90"
            inputMode="decimal"
            className="admin-input"
            disabled={isSaving}
          />
        </label>
      </div>

      <label className="block mt-5">
        <span className="block text-sm font-bold mb-2">
          Descrição
        </span>

        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Descrição que aparecerá no cardápio"
          rows="3"
          className="admin-input resize-y"
          disabled={isSaving}
        />
      </label>

      <label className="block mt-5">
        <span className="block text-sm font-bold mb-2">
          Ingredientes
        </span>

        <textarea
          name="ingredientsText"
          value={form.ingredientsText}
          onChange={handleChange}
          placeholder={`Pão brioche\nHambúrguer\nQueijo\nBacon`}
          rows="5"
          className="admin-input resize-y"
          disabled={isSaving}
        />

        <small className="text-gray-400">
          Coloque um ingrediente por linha.
        </small>
      </label>

      <fieldset className="mt-7">
        <legend className="text-lg font-black uppercase mb-3">
          Tags rápidas
        </legend>

        {tags.length === 0 ? (
          <p className="text-gray-400 text-sm">
            Nenhuma tag cadastrada.
          </p>
        ) : (
          <div className="flex flex-wrap gap-3">
            {tags.map((tag) => {
              const selected = form.tagIds.includes(tag.id);

              return (
                <button
                  key={tag.id}
                  type="button"
                  onClick={() =>
                    toggleArrayItem('tagIds', tag.id)
                  }
                  disabled={isSaving}
                  className={`border px-4 py-2 rounded-full font-bold disabled:opacity-60 ${
                    selected
                      ? 'border-transparent text-black'
                      : 'border-gray-700 text-gray-300'
                  }`}
                  style={
                    selected
                      ? {
                          backgroundColor:
                            tag.color || '#f59e0b',
                        }
                      : undefined
                  }
                >
                  {tag.name}
                </button>
              );
            })}
          </div>
        )}
      </fieldset>

      {(form.category === 'hamburgueres' ||
        form.category === 'porcoes') && (
        <fieldset className="mt-7">
          <legend className="text-lg font-black uppercase mb-3">
            Adicionais disponíveis
          </legend>

          {applicableAddons.length === 0 ? (
            <p className="text-gray-400 text-sm">
              Nenhum adicional disponível para esta categoria.
            </p>
          ) : (
            <div className="grid sm:grid-cols-2 gap-3">
              {applicableAddons.map((addon) => (
                <label
                  key={addon.id}
                  className="flex items-center gap-3 border border-gray-800 rounded-xl p-4 cursor-pointer hover:border-brandGold"
                >
                  <input
                    type="checkbox"
                    checked={form.addonIds.includes(addon.id)}
                    onChange={() =>
                      toggleArrayItem('addonIds', addon.id)
                    }
                    disabled={isSaving}
                  />

                  <span>
                    <strong className="block">
                      {addon.name}
                    </strong>

                    <small className="text-brandGold">
                      + R${' '}
                      {Number(addon.price || 0)
                        .toFixed(2)
                        .replace('.', ',')}
                    </small>
                  </span>
                </label>
              ))}
            </div>
          )}
        </fieldset>
      )}

      <fieldset className="mt-7">
        <legend className="text-lg font-black uppercase mb-3">
          Exibição
        </legend>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {[
            {
              name: 'available',
              label: 'Produto disponível',
            },
            {
              name: 'menuVisible',
              label: 'Mostrar no cardápio',
            },
            {
              name: 'featured',
              label: 'Produto em destaque',
            },
            {
              name: 'launch',
              label: 'Marcar como lançamento',
            },
            {
              name: 'shareCombo',
              label: 'Combo para compartilhar',
            },
          ].map((option) => (
            <label
              key={option.name}
              className="flex items-center gap-3 border border-gray-800 rounded-xl p-4"
            >
              <input
                type="checkbox"
                name={option.name}
                checked={form[option.name]}
                onChange={handleChange}
                disabled={isSaving}
              />

              <span className="font-bold">
                {option.label}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-3 mt-8">
        <button
          type="button"
          onClick={onCancel}
          disabled={isSaving}
          className="border border-gray-700 px-5 py-3 rounded-xl font-bold disabled:opacity-60"
        >
          Cancelar
        </button>

        <button
          type="submit"
          disabled={isSaving}
          className="bg-brandGold hover:brightness-110 text-black font-black uppercase px-6 py-3 rounded-xl disabled:opacity-60"
        >
          {isSaving
            ? 'Enviando e salvando...'
            : product
              ? 'Salvar alterações'
              : 'Cadastrar produto'}
        </button>
      </div>
    </form>
  );
}