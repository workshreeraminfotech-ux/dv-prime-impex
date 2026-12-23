import { createContext } from 'react';
import type { Product } from '../data/products';
import type { CertificationItem } from '../data/certifications';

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
  products: Product[];
  certifications: CertificationItem[];
}

export interface CatalogContextValue {
  products: Product[];
  certifications: CertificationItem[];
  syncMode: 'firebase' | 'local';
  isLoading: boolean;
  firebaseError: string | null;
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
