/**
 * Compresses an uploaded image file in the browser into a lightweight JPEG data URL
 * so guest review photos and past customer gallery photos stay fast and within Firestore limits.
 */
export async function compressImageFile(
  file: File,
  options: { maxDimension?: number; maxChars?: number } = {}
): Promise<string> {
  const maxDimension = options.maxDimension ?? 960;
  const maxChars = options.maxChars ?? 195000;

  if (!file.type.startsWith('image/')) {
    throw new Error('Please choose an image file (JPG, PNG, or WebP).');
  }

  const dataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Could not read the selected image.'));
      }
    };
    reader.onerror = () => reject(new Error('Could not read the selected image.'));
    reader.readAsDataURL(file);
  });

  const img = await new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error('Selected file is not a valid image.'));
    image.src = dataUrl;
  });

  let width = img.naturalWidth || img.width;
  let height = img.naturalHeight || img.height;
  if (width > maxDimension || height > maxDimension) {
    const ratio = Math.min(maxDimension / width, maxDimension / height);
    width = Math.max(1, Math.round(width * ratio));
    height = Math.max(1, Math.round(height * ratio));
  }

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Image processing is not supported in this browser.');
  }
  ctx.drawImage(img, 0, 0, width, height);

  let quality = 0.78;
  let output = canvas.toDataURL('image/jpeg', quality);

  while (output.length > maxChars && quality > 0.35) {
    quality -= 0.1;
    output = canvas.toDataURL('image/jpeg', quality);
  }

  if (output.length > maxChars) {
    // Downscale once more if still large
    const scale = 0.7;
    canvas.width = Math.max(1, Math.round(width * scale));
    canvas.height = Math.max(1, Math.round(height * scale));
    const smallCtx = canvas.getContext('2d');
    if (smallCtx) {
      smallCtx.drawImage(img, 0, 0, canvas.width, canvas.height);
      output = canvas.toDataURL('image/jpeg', 0.68);
    }
  }

  if (output.length > maxChars) {
    throw new Error('This photo is too large even after compression. Please pick a smaller photo.');
  }

  return output;
}

export function isValidImageInput(value: string, maxChars: number): boolean {
  const trimmed = value.trim();
  if (trimmed.length < 10 || trimmed.length > maxChars) return false;
  return (
    trimmed.startsWith('data:image/') ||
    trimmed.startsWith('https://') ||
    trimmed.startsWith('http://')
  );
}
