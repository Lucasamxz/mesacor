import { useEffect, useState } from 'react';

const EMPTY_ADDON = {
  name: '',
  price: '',
  appliesTo: ['hamburgueres', 'porcoes'],
  available: true,
};

function createInitialForm(addon) {
  if (!addon) {
    return EMPTY_ADDON;
  }

  return {
    name: addon.name || '',
    price: addon.price ?? '',
    appliesTo: addon.appliesTo || [],
    available: addon.available !== false,
  };
}

export function AddonForm({
  addon = null,
  onSave,
  onCancel,
}) {
  const [form, setForm] = useState(() => createInitialForm(addon));
  const [isSaving, setIsSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    setForm(createInitialForm(addon));
    setErrorMessage('');
  }, [addon]);

  function handleChange(event) {
    const { name, value, type, checked } = event.target;

    setForm((currentForm) => ({
      ...currentForm,
      [name]: type === 'checkbox' ? checked : value,
    }));
  }

  function toggleCategory(category) {
    setForm((currentForm) => {
      const alreadySelected =
        currentForm.appliesTo.includes(category);

      return {
        ...currentForm,
        appliesTo: alreadySelected
          ? currentForm.appliesTo.filter((item) => item !== category)
          : [...currentForm.appliesTo, category],
      };
    });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setErrorMessage('');

    const normalizedPrice = Number(
      String(form.price).replace(',', '.')
    );

    if (!form.name.trim()) {
      setErrorMessage('Informe o nome do adicional.');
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

    if (form.appliesTo.length === 0) {
      setErrorMessage(
        'Escolha pelo menos uma categoria para o adicional.'
      );
      return;
    }

    try {
      setIsSaving(true);

      await onSave({
        name: form.name.trim(),
        price: normalizedPrice,
        appliesTo: form.appliesTo,
        available: form.available,
      });
    } catch (error) {
      console.error(error);

      setErrorMessage(
        'Não foi possível salvar o adicional. Verifique o Firebase.'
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
            Adicionais
          </p>

          <h2 className="text-2xl font-black uppercase mt-1">
            {addon ? 'Editar adicional' : 'Novo adicional'}
          </h2>
        </div>

        <button
          type="button"
          onClick={onCancel}
          className="text-gray-400 hover:text-white"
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

      <div className="grid md:grid-cols-2 gap-5">
        <label className="block">
          <span className="block text-sm font-bold mb-2">
            Nome do adicional
          </span>

          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Ex.: Bacon extra"
            className="admin-input"
            disabled={isSaving}
          />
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
            placeholder="Ex.: 4,50"
            inputMode="decimal"
            className="admin-input"
            disabled={isSaving}
          />
        </label>

        <label className="block">
          <span className="block text-sm font-bold mb-2">
          </span>

          <input
            type="number"
            name="order"
            value={form.order}
            onChange={handleChange}
            min="0"
            className="admin-input"
            disabled={isSaving}
          />
        </label>
      </div>

      <fieldset className="mt-6">
        <legend className="text-sm font-bold mb-3">
          Disponibilizar para
        </legend>

        <div className="flex flex-wrap gap-3">
          <label className="flex items-center gap-3 border border-gray-700 rounded-xl px-4 py-3 cursor-pointer hover:border-brandGold">
            <input
              type="checkbox"
              checked={form.appliesTo.includes('hamburgueres')}
              onChange={() => toggleCategory('hamburgueres')}
              disabled={isSaving}
            />

            <span>Hambúrgueres</span>
          </label>

          <label className="flex items-center gap-3 border border-gray-700 rounded-xl px-4 py-3 cursor-pointer hover:border-brandGold">
            <input
              type="checkbox"
              checked={form.appliesTo.includes('porcoes')}
              onChange={() => toggleCategory('porcoes')}
              disabled={isSaving}
            />

            <span>Porções</span>
          </label>
        </div>
      </fieldset>

      <label className="flex items-center gap-3 mt-6 border border-gray-800 rounded-xl px-4 py-3">
        <input
          type="checkbox"
          name="available"
          checked={form.available}
          onChange={handleChange}
          disabled={isSaving}
        />

        <span>
          <strong className="block">Adicional disponível</strong>

          <small className="text-gray-400">
            O cliente poderá selecionar este adicional.
          </small>
        </span>
      </label>

      <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-3 mt-7">
        <button
          type="button"
          onClick={onCancel}
          disabled={isSaving}
          className="border border-gray-700 hover:border-gray-500 px-5 py-3 rounded-xl font-bold disabled:opacity-60"
        >
          Cancelar
        </button>

        <button
          type="submit"
          disabled={isSaving}
          className="bg-brandGold hover:brightness-110 text-black px-6 py-3 rounded-xl font-black uppercase disabled:opacity-60"
        >
          {isSaving
            ? 'Salvando...'
            : addon
              ? 'Salvar alterações'
              : 'Cadastrar adicional'}
        </button>
      </div>
    </form>
  );
}