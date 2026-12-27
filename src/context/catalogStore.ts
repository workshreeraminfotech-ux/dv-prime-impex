import { createContext } from 'react';
import type { Category } from '../data/categories';
import type { Product } from '../data/products';
import type { CertificationItem } from '../data/certifications';

export interface CategoryInput {
  id?: string;
  slug: string;
  name: string;
  shortDescription: string;
  imageSrc?: string;
  accentTone: Category['accentTone'];
  motif: Category['motif'];
}

export interface ProductInput {
  id?: string;
  slug: string;
  name: string;
  categorySlug: Product['categorySlug'];
  shortSummary: string;
  overview: string;
  description: string;
  packagingSummary: string;
  imageSrc?: string;
}

export interface CertificationInput {
  id?: string;
  name: string;
  subtitle: string;
  logoSrc: string;
  alt: string;
  darkBg?: boolean;
}

export interface CatalogBackupData {
  version: 1;
  exportedAt: string;
  categories?: Category[];
  products: Product[];
  certifications: CertificationItem[];
}

export interface CatalogContextValue {
  categories: Category[];
  products: Product[];
  certifications: CertificationItem[];
  syncMode: 'firebase' | 'local';
  isLoading: boolean;
  firebaseError: string | null;
  getCategoryBySlug: (slug: string) => Category | undefined;
  addCategory: (input: CategoryInput) => Promise<Category>;
  updateCategory: (currentSlug: string, input: CategoryInput) => Promise<void>;
  deleteCategory: (slug: string) => Promise<void>;
  resetCategories: () => Promise<void>;
  getProductBySlug: (slug: string) => Product | undefined;
  addProduct: (input: ProductInput) => Promise<Product>;
  updateProduct: (id: string, input: ProductInput) => Promise<void>;
  deleteProduct: (id: string) => Promise<void>;
  resetProducts: () => Promise<void>;
  addCertification: (input: CertificationInput) => Promise<CertificationItem>;
  updateCertification: (id: string, input: CertificationInput) => Promise<void>;
  deleteCertification: (id: string) => Promise<void>;
  resetCertifications: () => Promise<void>;
  seedDefaultsToFirebase: () => Promise<{ ok: boolean; message: string }>;
  exportBackup: () => CatalogBackupData;
  importBackup: (data: CatalogBackupData) => Promise<{ ok: boolean; message: string }>;
  resetAll: () => Promise<void>;
}

export const CatalogContext = createContext<CatalogContextValue | undefined>(undefined);

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}
