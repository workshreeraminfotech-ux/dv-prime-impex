import React, { useRef, useState } from 'react';
import { getDownloadURL, ref, uploadBytes } from 'firebase/storage';
import { ImagePlus, Trash2, Upload } from 'lucide-react';
import { isFirebaseConfigured, storage } from '../../lib/firebase';

interface ImageFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  darkPreview?: boolean;
  helperText?: string;
  storageFolder?: 'products' | 'categories' | 'certifications';
}

function readAndCompressImage(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read file'));
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      if (!result) {
        reject(new Error('Empty image data'));
        return;
      }

      if (file.type === 'image/svg+xml') {
        resolve(result);
        return;
      }

      const img = new Image();
      img.onerror = () => resolve(result);
      img.onload = () => {
        const maxDim = 900;
        let { width, height } = img;
        if (width <= maxDim && height <= maxDim && file.size < 250 * 1024) {
          resolve(result);
          return;
        }
        if (width > maxDim || height > maxDim) {
          const ratio = Math.min(maxDim / width, maxDim / height);
          width = Math.round(width * ratio);
          height = Math.round(height * ratio);
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(result);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        const outputType = file.type === 'image/png' ? 'image/png' : 'image/jpeg';
        resolve(canvas.toDataURL(outputType, 0.82));
      };
      img.src = result;
    };
    reader.readAsDataURL(file);
  });
}

async function uploadToFirebaseStorage(
  file: File,
  folder: 'products' | 'categories' | 'certifications'
): Promise<string> {
  if (!storage) throw new Error('Firebase Storage is not initialized.');
  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '-').toLowerCase();
  const path = `${folder}/${Date.now()}-${safeName}`;
  const storageRef = ref(storage, path);
  await uploadBytes(storageRef, file, {
    contentType: file.type,
    cacheControl: 'public,max-age=31536000',
  });
  return getDownloadURL(storageRef);
}

export function ImageField({
  label,
  value,
  onChange,
  placeholder = '/assets/images/... or https://...',
  darkPreview = false,
  storageFolder = 'products',
  helperText,
}: ImageFieldProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  const defaultHelper = isFirebaseConfigured
    ? 'Paste an image URL/path or upload directly to Firebase Storage.'
    : 'Paste an image URL/path or upload a PNG, JPG, WebP, or SVG from your computer.';

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setError('Please select a valid image file.');
      return;
    }
    setError('');
    setUploading(true);
    try {
      if (isFirebaseConfigured && storage) {
        const downloadUrl = await uploadToFirebaseStorage(file, storageFolder);
        onChange(downloadUrl);
      } else {
        const dataUrl = await readAndCompressImage(file);
        onChange(dataUrl);
      }
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : 'Failed to upload image.';
      setError(`${msg} Try a smaller image or paste an image URL.`);
    } finally {
      setUploading(false);
      if (inputRef.current) {
        inputRef.current.value = '';
      }
    }
  };

  return (
    <div className="space-y-2">
      <label className="block text-xs font-semibold tracking-wide text-[#0B2B63] uppercase">
        {label}
      </label>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
        <div
          className={`flex h-24 w-28 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-[#E5E7EB] p-2 ${
            darkPreview ? 'bg-[#221E5A]' : 'bg-[#F7F8F5]'
          }`}
        >
          {value ? (
            <img
              src={value}
              alt="Preview"
              className="max-h-full max-w-full object-contain"
            />
          ) : (
            <ImagePlus className="h-7 w-7 text-[#9CA3AF]" />
          )}
        </div>

        <div className="flex-1 space-y-2">
          <input
            type="text"
            value={value.startsWith('data:') ? '' : value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={
              value.startsWith('data:')
                ? 'Uploaded image attached (click Clear to replace)'
                : placeholder
            }
            className="w-full rounded-md border border-[#E5E7EB] bg-white px-3 py-2 text-sm text-[#111827] placeholder:text-[#9CA3AF] focus:border-[#0B2B63] focus:outline-none"
          />

          <div className="flex flex-wrap items-center gap-2">
            <input
              ref={inputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              disabled={uploading}
              className="inline-flex items-center gap-1.5 rounded-md border border-[#0B2B63]/25 bg-[#F7F8F5] px-3 py-1.5 text-xs font-semibold text-[#0B2B63] transition-colors hover:border-[#0B2B63] hover:bg-white disabled:opacity-50"
            >
              <Upload className="h-3.5 w-3.5" />
              <span>{uploading ? 'Uploading...' : 'Upload Image'}</span>
            </button>

            {value && (
              <button
                type="button"
                onClick={() => onChange('')}
                className="inline-flex items-center gap-1.5 rounded-md border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-700 transition-colors hover:bg-red-100"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>Clear</span>
              </button>
            )}
          </div>

          <p className="text-[11px] text-[#6B7280]">{helperText ?? defaultHelper}</p>
          {error && <p className="text-xs font-medium text-red-600">{error}</p>}
        </div>
      </div>
    </div>
  );
}
