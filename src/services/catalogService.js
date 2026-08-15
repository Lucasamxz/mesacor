import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  onSnapshot,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';

import { db } from './firebase';

const PRODUCTS_COLLECTION = 'products';
const ADDONS_COLLECTION = 'addons';
const TAGS_COLLECTION = 'tags';

const VALID_CATEGORIES = [
  'hamburgueres',
  'porcoes',
  'combos',
  'bebidas',
  'massas',
  'sopas',
];

const DEFAULT_TAGS = [
  { id: 'mais-pedido', name: 'Mais pedido', color: 'gold' },
  { id: 'novo', name: 'Novo', color: 'orange' },
  { id: 'promocao', name: 'Promoção', color: 'red' },
  { id: 'gourmet', name: 'Gourmet', color: 'purple' },
  { id: 'da-casa', name: 'Da casa', color: 'green' },
  { id: 'favorito', name: 'Favorito', color: 'pink' },
];

function cleanText(value) {
  return String(value ?? '').trim();
}

function cleanArray(value) {
  if (!Array.isArray(value)) {
    return [];
  }

  return value
    .map((item) => cleanText(item))
    .filter(Boolean);
}

function cleanPrice(value) {
  const number = Number(value);

  if (!Number.isFinite(number) || number < 0) {
    return 0;
  }

  return Number(number.toFixed(2));
}

function createSlug(value) {
  return cleanText(value)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function mapSnapshot(snapshot) {
  return snapshot.docs.map((document) => ({
    id: document.id,
    ...document.data(),
  }));
}

/* =====================================================
   PRODUTOS
===================================================== */

export function subscribeToProducts(onData, onError = console.error) {
  return onSnapshot(
    collection(db, PRODUCTS_COLLECTION),
    (snapshot) => {
      const products = mapSnapshot(snapshot).sort((a, b) =>
        String(a.name ?? '').localeCompare(
          String(b.name ?? ''),
          'pt-BR'
        )
      );

      onData(products);
    },
    onError
  );
}

function normalizeProduct(productData) {
  const category = VALID_CATEGORIES.includes(productData.category)
    ? productData.category
    : 'hamburgueres';

  return {
    name: cleanText(productData.name),
    category,
    price: cleanPrice(productData.price),
    description: cleanText(productData.description),
    ingredients: cleanArray(productData.ingredients),
    tagIds: cleanArray(productData.tagIds),
    addonIds: cleanArray(productData.addonIds),

    image:
      cleanText(productData.image) ||
      '/images/fallback-food.webp',
      imagePublicId: cleanText(productData.imagePublicId),

    available: productData.available !== false,
    menuVisible: productData.menuVisible !== false,
    featured: Boolean(productData.featured),
    launch: Boolean(productData.launch),
    shareCombo: Boolean(productData.shareCombo),

  };
}

export async function createProduct(productData) {
  const product = normalizeProduct(productData);

  if (!product.name) {
    throw new Error('O nome do produto é obrigatório.');
  }

  return addDoc(collection(db, PRODUCTS_COLLECTION), {
    ...product,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
}

export async function updateProduct(productId, productData) {
  if (!productId) {
    throw new Error('Produto inválido.');
  }

  const product = normalizeProduct(productData);

  if (!product.name) {
    throw new Error('O nome do produto é obrigatório.');
  }

  return updateDoc(doc(db, PRODUCTS_COLLECTION, productId), {
    ...product,
    updatedAt: serverTimestamp(),
  });
}

export async function deleteProduct(productId) {
  if (!productId) {
    throw new Error('Produto inválido.');
  }

  return deleteDoc(doc(db, PRODUCTS_COLLECTION, productId));
}

/* =====================================================
   ADICIONAIS
===================================================== */

export function subscribeToAddons(onData, onError = console.error) {
  return onSnapshot(
    collection(db, ADDONS_COLLECTION),
    (snapshot) => {
      const addons = mapSnapshot(snapshot).sort((a, b) =>
        String(a.name ?? '').localeCompare(String(b.name ?? ''), 'pt-BR')
      );

      onData(addons);
    },
    onError
  );
}

function normalizeAddon(addonData) {
  const appliesTo = cleanArray(addonData.appliesTo).filter((category) =>
    ['hamburgueres', 'porcoes'].includes(category)
  );

  return {
    name: cleanText(addonData.name),
    price: cleanPrice(addonData.price),
    appliesTo,
    available: addonData.available !== false,
  };
}

export async function createAddon(addonData) {
  const addon = normalizeAddon(addonData);

  if (!addon.name) {
    throw new Error('O nome do adicional é obrigatório.');
  }

  if (addon.appliesTo.length === 0) {
    throw new Error('Escolha onde o adicional pode ser utilizado.');
  }

  return addDoc(collection(db, ADDONS_COLLECTION), {
    ...addon,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
}

export async function updateAddon(addonId, addonData) {
  if (!addonId) {
    throw new Error('Adicional inválido.');
  }

  const addon = normalizeAddon(addonData);

  if (!addon.name) {
    throw new Error('O nome do adicional é obrigatório.');
  }

  if (addon.appliesTo.length === 0) {
    throw new Error('Escolha onde o adicional pode ser utilizado.');
  }

  return updateDoc(doc(db, ADDONS_COLLECTION, addonId), {
    ...addon,
    updatedAt: serverTimestamp(),
  });
}

export async function deleteAddon(addonId) {
  if (!addonId) {
    throw new Error('Adicional inválido.');
  }

  return deleteDoc(doc(db, ADDONS_COLLECTION, addonId));
}

/* =====================================================
   TAGS RÁPIDAS
===================================================== */

export function subscribeToTags(onData, onError = console.error) {
  return onSnapshot(
    collection(db, TAGS_COLLECTION),
    (snapshot) => {
      const tags = mapSnapshot(snapshot).sort((a, b) =>
        String(a.name ?? '').localeCompare(String(b.name ?? ''), 'pt-BR')
      );

      onData(tags);
    },
    onError
  );
}

export async function seedDefaultTags() {
  await Promise.all(
    DEFAULT_TAGS.map((tag) =>
      setDoc(
        doc(db, TAGS_COLLECTION, tag.id),
        {
          name: tag.name,
          color: tag.color,
          active: true,
          updatedAt: serverTimestamp(),
        },
        { merge: true }
      )
    )
  );
}

export async function createTag(tagData) {
  const name = cleanText(tagData.name);
  const tagId = createSlug(name);

  if (!name || !tagId) {
    throw new Error('Digite um nome válido para a tag.');
  }

  const tagReference = doc(db, TAGS_COLLECTION, tagId);
  const existingTag = await getDoc(tagReference);

  if (existingTag.exists()) {
    throw new Error('Já existe uma tag com esse nome.');
  }

  return setDoc(tagReference, {
    name,
    color: cleanText(tagData.color) || 'gold',
    active: true,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
}

export async function updateTag(tagId, tagData) {
  if (!tagId) {
    throw new Error('Tag inválida.');
  }

  const name = cleanText(tagData.name);

  if (!name) {
    throw new Error('O nome da tag é obrigatório.');
  }

  return updateDoc(doc(db, TAGS_COLLECTION, tagId), {
    name,
    color: cleanText(tagData.color) || 'gold',
    active: tagData.active !== false,
    updatedAt: serverTimestamp(),
  });
}

export async function deleteTag(tagId) {
  if (!tagId) {
    throw new Error('Tag inválida.');
  }

  return deleteDoc(doc(db, TAGS_COLLECTION, tagId));
}