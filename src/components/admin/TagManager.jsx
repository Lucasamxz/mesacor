import { useState } from 'react';

export function TagManager({
  tags = [],
  onCreate,
  onUpdate,
  onDelete,
}) {
  const [newTagName, setNewTagName] = useState('');
  const [newTagColor, setNewTagColor] = useState('#f59e0b');

  const [editingId, setEditingId] = useState(null);
  const [editingName, setEditingName] = useState('');
  const [editingColor, setEditingColor] = useState('#f59e0b');

  const [busyId, setBusyId] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  async function handleCreate(event) {
    event.preventDefault();
    setErrorMessage('');

    const name = newTagName.trim();

    if (!name) {
      setErrorMessage('Digite o nome da tag.');
      return;
    }

    const alreadyExists = tags.some(
      (tag) => tag.name?.toLowerCase() === name.toLowerCase()
    );

    if (alreadyExists) {
      setErrorMessage('Essa tag já está cadastrada.');
      return;
    }

    try {
      setBusyId('creating');

      await onCreate({
        name,
        color: newTagColor,
      });

      setNewTagName('');
      setNewTagColor('#f59e0b');
    } catch (error) {
      console.error(error);
      setErrorMessage('Não foi possível cadastrar a tag.');
    } finally {
      setBusyId('');
    }
  }

  function startEditing(tag) {
    setEditingId(tag.id);
    setEditingName(tag.name || '');
    setEditingColor(tag.color || '#f59e0b');
    setErrorMessage('');
  }

  function cancelEditing() {
    setEditingId(null);
    setEditingName('');
    setEditingColor('#f59e0b');
  }

  async function handleUpdate(tagId) {
    const name = editingName.trim();

    if (!name) {
      setErrorMessage('O nome da tag não pode ficar vazio.');
      return;
    }

    const alreadyExists = tags.some(
      (tag) =>
        tag.id !== tagId &&
        tag.name?.toLowerCase() === name.toLowerCase()
    );

    if (alreadyExists) {
      setErrorMessage('Já existe outra tag com esse nome.');
      return;
    }

    try {
      setBusyId(tagId);
      setErrorMessage('');

      await onUpdate(tagId, {
        name,
        color: editingColor,
      });

      cancelEditing();
    } catch (error) {
      console.error(error);
      setErrorMessage('Não foi possível editar a tag.');
    } finally {
      setBusyId('');
    }
  }

  async function handleDelete(tag) {
    const confirmed = window.confirm(
      `Deseja realmente excluir a tag "${tag.name}"?`
    );

    if (!confirmed) {
      return;
    }

    try {
      setBusyId(tag.id);
      setErrorMessage('');

      await onDelete(tag.id);

      if (editingId === tag.id) {
        cancelEditing();
      }
    } catch (error) {
      console.error(error);
      setErrorMessage(
        'Não foi possível excluir. Talvez essa tag esteja sendo usada por algum produto.'
      );
    } finally {
      setBusyId('');
    }
  }

  return (
    <section className="space-y-6">
      <form
        onSubmit={handleCreate}
        className="bg-brandCard border border-gray-800 rounded-2xl p-5 sm:p-6"
      >
        <div className="mb-6">
          <p className="text-brandGold text-xs font-bold uppercase tracking-widest">
            Configuração
          </p>

          <h2 className="text-2xl font-black uppercase mt-1">
            Tags rápidas
          </h2>

          <p className="text-gray-400 mt-2">
            Crie etiquetas para destacar os produtos do cardápio.
          </p>
        </div>

        {errorMessage && (
          <p
            role="alert"
            className="mb-5 bg-red-950/50 border border-red-700/50 text-red-300 rounded-xl px-4 py-3"
          >
            {errorMessage}
          </p>
        )}

        <div className="grid sm:grid-cols-[1fr_auto_auto] gap-3 items-end">
          <label className="block">
            <span className="block text-sm font-bold mb-2">
              Nome da tag
            </span>

            <input
              type="text"
              value={newTagName}
              onChange={(event) => setNewTagName(event.target.value)}
              placeholder="Ex.: Mais pedido"
              className="admin-input"
              disabled={busyId === 'creating'}
            />
          </label>

          <label className="block">
            <span className="block text-sm font-bold mb-2">
              Cor
            </span>

            <input
              type="color"
              value={newTagColor}
              onChange={(event) => setNewTagColor(event.target.value)}
              className="w-full sm:w-16 h-12 bg-black border border-gray-700 rounded-xl cursor-pointer p-1"
              disabled={busyId === 'creating'}
            />
          </label>

          <button
            type="submit"
            disabled={busyId === 'creating'}
            className="bg-brandGold hover:brightness-110 text-black font-black uppercase px-5 py-3 rounded-xl disabled:opacity-60"
          >
            {busyId === 'creating' ? 'Salvando...' : 'Criar tag'}
          </button>
        </div>
      </form>

      <div className="bg-brandCard border border-gray-800 rounded-2xl p-5 sm:p-6">
        <div className="flex items-center justify-between gap-4 mb-5">
          <h3 className="text-xl font-black uppercase">
            Tags cadastradas
          </h3>

          <span className="text-sm text-gray-400">
            {tags.length} {tags.length === 1 ? 'tag' : 'tags'}
          </span>
        </div>

        {tags.length === 0 ? (
          <div className="border border-dashed border-gray-700 rounded-xl p-8 text-center">
            <p className="text-gray-400">
              Nenhuma tag cadastrada.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {tags.map((tag) => {
              const isEditing = editingId === tag.id;
              const isBusy = busyId === tag.id;

              return (
                <div
                  key={tag.id}
                  className="border border-gray-800 rounded-xl p-4"
                >
                  {isEditing ? (
                    <div className="grid sm:grid-cols-[1fr_auto_auto] gap-3 items-end">
                      <label>
                        <span className="block text-xs text-gray-400 mb-1">
                          Nome
                        </span>

                        <input
                          type="text"
                          value={editingName}
                          onChange={(event) =>
                            setEditingName(event.target.value)
                          }
                          className="admin-input"
                          disabled={isBusy}
                        />
                      </label>

                      <label>
                        <span className="block text-xs text-gray-400 mb-1">
                          Cor
                        </span>

                        <input
                          type="color"
                          value={editingColor}
                          onChange={(event) =>
                            setEditingColor(event.target.value)
                          }
                          className="w-full sm:w-16 h-12 bg-black border border-gray-700 rounded-xl cursor-pointer p-1"
                          disabled={isBusy}
                        />
                      </label>

                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => handleUpdate(tag.id)}
                          disabled={isBusy}
                          className="bg-green-600 hover:bg-green-700 text-white font-bold px-4 py-3 rounded-xl disabled:opacity-60"
                        >
                          {isBusy ? 'Salvando...' : 'Salvar'}
                        </button>

                        <button
                          type="button"
                          onClick={cancelEditing}
                          disabled={isBusy}
                          className="border border-gray-700 px-4 py-3 rounded-xl disabled:opacity-60"
                        >
                          Cancelar
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <span
                          className="w-5 h-5 rounded-full border border-white/20"
                          style={{
                            backgroundColor: tag.color || '#f59e0b',
                          }}
                        />

                        <span
                          className="inline-flex px-3 py-1 rounded-full text-sm font-black uppercase"
                          style={{
                            backgroundColor: tag.color || '#f59e0b',
                            color: '#000000',
                          }}
                        >
                          {tag.name}
                        </span>
                      </div>

                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => startEditing(tag)}
                          disabled={Boolean(busyId)}
                          className="border border-brandGold text-brandGold hover:bg-brandGold hover:text-black px-4 py-2 rounded-xl font-bold disabled:opacity-60"
                        >
                          Editar
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDelete(tag)}
                          disabled={Boolean(busyId)}
                          className="border border-red-700 text-red-400 hover:bg-red-700 hover:text-white px-4 py-2 rounded-xl font-bold disabled:opacity-60"
                        >
                          {isBusy ? 'Excluindo...' : 'Excluir'}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}