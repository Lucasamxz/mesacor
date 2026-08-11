const CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
const UPLOAD_PRESET =
  import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;

const MAX_FILE_SIZE = 5 * 1024 * 1024;

const ALLOWED_IMAGE_TYPES = [
  'image/jpeg',
  'image/png',
  'image/webp',
];

export async function uploadProductImage(file) {
  if (!file) {
    throw new Error('Nenhuma imagem foi selecionada.');
  }

  if (!CLOUD_NAME || !UPLOAD_PRESET) {
    throw new Error(
      'Configuração do Cloudinary ausente no arquivo .env.'
    );
  }

  if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
    throw new Error(
      'Formato inválido. Selecione uma imagem JPG, PNG ou WEBP.'
    );
  }

  if (file.size > MAX_FILE_SIZE) {
    throw new Error(
      'A imagem é muito grande. O tamanho máximo é 5 MB.'
    );
  }

  const formData = new FormData();

  formData.append('file', file);
  formData.append('upload_preset', UPLOAD_PRESET);

  const response = await fetch(
    `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`,
    {
      method: 'POST',
      body: formData,
    }
  );

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result?.error?.message ||
        'Não foi possível enviar a imagem.'
    );
  }

  return {
    imageUrl: result.secure_url,
    imagePublicId: result.public_id,
  };
}