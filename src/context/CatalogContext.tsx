import React, { useEffect, useState } from 'react';
import {
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  setDoc,
  writeBatch,
} from 'firebase/firestore';
import { getCategoryBySlug } from '../data/categories';
import { PRODUCTS, type Product } from '../data/products';
import {
  DEFAULT_CERTIFICATIONS,
  type CertificationItem,
} from '../data/certifications';
import { db, isFirebaseConfigured } from '../lib/firebase';
import {
  CatalogContext,
  slugify,
  type CatalogBackupData,
  type CertificationInput,
  type ProductInput,
} from './catalogStore';

const PRODUCTS_STORAGE_KEY = 'dv_prime_impex_products_v1';
const CERTS_STORAGE_KEY = 'dv_prime_impex_certifications_v1';

const PRODUCTS_COLLECTION = 'products';
const CERTS_COLLECTION = 'certifications';

function stripUndefined<T>(obj: T): T {
  return JSON.parse(JSON.stringify(obj)) as T;
}

function buildProductFromInput(input: ProductInput, existing?: Product): Product {
  const category = getCategoryBySlug(input.categorySlug);
  const cleanSlug = slugify(input.slug || input.name) || `product-${Date.now()}`;
  const id = existing?.id || input.id || `${cleanSlug}-${Date.now().toString(36)}`;
  const imageSrc = input.imageSrc?.trim() || undefined;
  const assetSlot = imageSrc || existing?.assetSlot || `/assets/images/products/${cleanSlug}.jpg`;

  return {
    id,
    slug: cleanSlug,
    name: input.name.trim(),
    categorySlug: input.categorySlug,
    categoryName: category?.name ?? existing?.categoryName ?? input.categorySlug,
    motif: category?.motif ?? existing?.motif ?? 'general',
    accentTone: category?.accentTone ?? existing?.accentTone ?? 'navy',
    shortSummary: input.shortSummary.trim(),
    overview: input.overview.trim() || input.shortSummary.trim(),
    description: input.description.trim() || input.overview.trim() || input.shortSummary.trim(),
    packagingSummary:
      input.packagingSummary.trim() ||
      'Available in customizable bulk export packaging. Final weight and packing specifications are confirmed at quotation.',
    imageSrc,
    assetSlot,
    gallery: existing?.gallery ?? [
      {
        id: `${cleanSlug}-primary`,
        label: `${input.name.trim()} — Primary Commodity View`,
        assetSlot,
      },
    ],
    specifications: existing?.specifications ?? {
      productName: input.name.trim(),
      variety: '[Editable Placeholder] — Specify variety per buyer requirement',
      origin: 'India',
      colour: '[Editable Placeholder] — Natural / grade-dependent',
      sizeGrade: '[Editable Placeholder] — Standard export grade / custom sizing',
      moisture: '[Editable Placeholder] — Max % per product lot',
      purity: '[Editable Placeholder] — % purity per product lot',
      packaging: input.packagingSummary.trim() || 'Customizable export bags / cartons',
      moq: '[Editable Placeholder] — To be confirmed per shipment / container',
      availability: 'Year-round / seasonal export inquiry',
    },
  };
}

function loadLocalProducts(): Product[] {
  try {
    const saved = localStorage.getItem(PRODUCTS_STORAGE_KEY);
    if (!saved) return PRODUCTS;
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? (parsed as Product[]) : PRODUCTS;
  } catch {
    return PRODUCTS;
  }
}

function loadLocalCertifications(): CertificationItem[] {
  try {
    const saved = localStorage.getItem(CERTS_STORAGE_KEY);
    if (!saved) return DEFAULT_CERTIFICATIONS;
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? (parsed as CertificationItem[]) : DEFAULT_CERTIFICATIONS;
  } catch {
    return DEFAULT_CERTIFICATIONS;
  }
}

export function CatalogProvider({ children }: { children: React.ReactNode }) {
  const [products, setProducts] = useState<Product[]>(() =>
    isFirebaseConfigured ? PRODUCTS : loadLocalProducts()
  );
  const [certifications, setCertifications] = useState<CertificationItem[]>(() =>
    isFirebaseConfigured ? DEFAULT_CERTIFICATIONS : loadLocalCertifications()
  );
  const [isLoading, setIsLoading] = useState<boolean>(isFirebaseConfigured);
  const [firebaseError, setFirebaseError] = useState<string | null>(null);

  // Sync to localStorage only in local mode
  useEffect(() => {
    if (isFirebaseConfigured) return;
    try {
      localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(products));
    } catch {
      // Ignore storage quota errors
    }
  }, [products]);

  useEffect(() => {
    if (isFirebaseConfigured) return;
    try {
      localStorage.setItem(CERTS_STORAGE_KEY, JSON.stringify(certifications));
    } catch {
      // Ignore storage quota errors
    }
  }, [certifications]);

  // Real-time Cloud Firestore listeners when configured
  useEffect(() => {
    if (!isFirebaseConfigured || !db) return;

    let productsLoaded = false;
    let certsLoaded = false;
    const markDone = () => {
      if (productsLoaded && certsLoaded) {
        setIsLoading(false);
      }
    };

    const unsubProducts = onSnapshot(
      collection(db, PRODUCTS_COLLECTION),
      (snapshot) => {
        if (!snapshot.empty) {
          const items = snapshot.docs.map((d) => {
            const data = d.data() as Product & { order?: number };
            return { ...data, id: data.id || d.id };
          });
          items.sort((a, b) => {
            const oa = (a as Product & { order?: number }).order ?? Number.MAX_SAFE_INTEGER;
            const ob = (b as Product & { order?: number }).order ?? Number.MAX_SAFE_INTEGER;
            if (oa !== ob) return oa - ob;
            return a.name.localeCompare(b.name);
          });
          setProducts(items);
        } else {
          // Show default products if Firestore collection is not yet seeded
          setProducts(PRODUCTS);
        }
        setFirebaseError(null);
        productsLoaded = true;
        markDone();
      },
      (err) => {
        console.error('Firestore products listener error:', err);
        setFirebaseError(err.message);
        productsLoaded = true;
        markDone();
      }
    );

    const unsubCerts = onSnapshot(
      collection(db, CERTS_COLLECTION),
      (snapshot) => {
        if (!snapshot.empty) {
          const items = snapshot.docs.map((d) => {
            const data = d.data() as CertificationItem & { order?: number };
            return { ...data, id: data.id || d.id };
          });
          items.sort((a, b) => {
            const oa = (a as CertificationItem & { order?: number }).order ?? Number.MAX_SAFE_INTEGER;
            const ob = (b as CertificationItem & { order?: number }).order ?? Number.MAX_SAFE_INTEGER;
            if (oa !== ob) return oa - ob;
            return a.name.localeCompare(b.name);
          });
          setCertifications(items);
        } else {
          setCertifications(DEFAULT_CERTIFICATIONS);
        }
        setFirebaseError(null);
        certsLoaded = true;
        markDone();
      },
      (err) => {
        console.error('Firestore certifications listener error:', err);
        setFirebaseError(err.message);
        certsLoaded = true;
        markDone();
      }
    );

    return () => {
      unsubProducts();
      unsubCerts();
    };
  }, []);

  const getProductBySlug = (slug: string) =>
    products.find((p) => p.slug === slug);

  const addProduct = async (input: ProductInput): Promise<Product> => {
    const created = buildProductFromInput(input);
    if (isFirebaseConfigured && db) {
      await setDoc(
        doc(db, PRODUCTS_COLLECTION, created.id),
        stripUndefined({
          ...created,
          order: -Date.now(),
          updatedAt: new Date().toISOString(),
        })
      );
    } else {
      setProducts((prev) => [created, ...prev]);
    }
    return created;
  };

  const updateProduct = async (id: string, input: ProductInput): Promise<void> => {
    const existing = products.find((p) => p.id === id);
    const updated = buildProductFromInput(input, existing);
    if (isFirebaseConfigured && db) {
      await setDoc(
        doc(db, PRODUCTS_COLLECTION, id),
        stripUndefined({
          ...updated,
          id,
          updatedAt: new Date().toISOString(),
        }),
        { merge: true }
      );
    } else {
      setProducts((prev) => prev.map((item) => (item.id === id ? updated : item)));
    }
  };

  const deleteProduct = async (id: string): Promise<void> => {
    if (isFirebaseConfigured && db) {
      await deleteDoc(doc(db, PRODUCTS_COLLECTION, id));
    } else {
      setProducts((prev) => prev.filter((item) => item.id !== id));
    }
  };

  const resetProducts = async (): Promise<void> => {
    if (isFirebaseConfigured && db) {
      const firestore = db;
      const batch = writeBatch(firestore);
      PRODUCTS.forEach((product, idx) => {
        batch.set(
          doc(firestore, PRODUCTS_COLLECTION, product.id),
          stripUndefined({ ...product, order: idx, updatedAt: new Date().toISOString() })
        );
      });
      await batch.commit();
    } else {
      setProducts(PRODUCTS);
    }
  };

  const addCertification = async (input: CertificationInput): Promise<CertificationItem> => {
    const cleanId = slugify(input.id || input.name) || `cert-${Date.now()}`;
    const created: CertificationItem = {
      id: `${cleanId}-${Date.now().toString(36)}`,
      name: input.name.trim(),
      subtitle: input.subtitle.trim(),
      logoSrc: input.logoSrc.trim(),
      alt: input.alt.trim() || `${input.name.trim()} Logo`,
      darkBg: Boolean(input.darkBg),
    };
    if (isFirebaseConfigured && db) {
      await setDoc(
        doc(db, CERTS_COLLECTION, created.id),
        stripUndefined({
          ...created,
          order: certifications.length,
          updatedAt: new Date().toISOString(),
        })
      );
    } else {
      setCertifications((prev) => [...prev, created]);
    }
    return created;
  };

  const updateCertification = async (
    id: string,
    input: CertificationInput
  ): Promise<void> => {
    const updated: CertificationItem = {
      id,
      name: input.name.trim(),
      subtitle: input.subtitle.trim(),
      logoSrc: input.logoSrc.trim(),
      alt: input.alt.trim() || `${input.name.trim()} Logo`,
      darkBg: Boolean(input.darkBg),
    };
    if (isFirebaseConfigured && db) {
      await setDoc(
        doc(db, CERTS_COLLECTION, id),
        stripUndefined({
          ...updated,
          updatedAt: new Date().toISOString(),
        }),
        { merge: true }
      );
    } else {
      setCertifications((prev) =>
        prev.map((item) => (item.id === id ? updated : item))
      );
    }
  };

  const deleteCertification = async (id: string): Promise<void> => {
    if (isFirebaseConfigured && db) {
      await deleteDoc(doc(db, CERTS_COLLECTION, id));
    } else {
      setCertifications((prev) => prev.filter((item) => item.id !== id));
    }
  };

  const resetCertifications = async (): Promise<void> => {
    if (isFirebaseConfigured && db) {
      const firestore = db;
      const batch = writeBatch(firestore);
      DEFAULT_CERTIFICATIONS.forEach((cert, idx) => {
        batch.set(
          doc(firestore, CERTS_COLLECTION, cert.id),
          stripUndefined({ ...cert, order: idx, updatedAt: new Date().toISOString() })
        );
      });
      await batch.commit();
    } else {
      setCertifications(DEFAULT_CERTIFICATIONS);
    }
  };

  const seedDefaultsToFirebase = async () => {
    if (!isFirebaseConfigured || !db) {
      return { ok: false, message: 'Firebase is not configured yet. Add .env.local keys first.' };
    }
    const firestore = db;
    const batch = writeBatch(firestore);
    PRODUCTS.forEach((product, idx) => {
      batch.set(
        doc(firestore, PRODUCTS_COLLECTION, product.id),
        stripUndefined({ ...product, order: idx, updatedAt: new Date().toISOString() })
      );
    });
    DEFAULT_CERTIFICATIONS.forEach((cert, idx) => {
      batch.set(
        doc(firestore, CERTS_COLLECTION, cert.id),
        stripUndefined({ ...cert, order: idx, updatedAt: new Date().toISOString() })
      );
    });
    await batch.commit();
    return {
      ok: true,
      message: `Synced ${PRODUCTS.length} products and ${DEFAULT_CERTIFICATIONS.length} certificates to Firebase Firestore.`,
    };
  };

  const exportBackup = (): CatalogBackupData => ({
    version: 1,
    exportedAt: new Date().toISOString(),
    products,
    certifications,
  });

  const importBackup = async (data: CatalogBackupData) => {
    if (!data || !Array.isArray(data.products) || !Array.isArray(data.certifications)) {
      return { ok: false, message: 'Invalid backup file format.' };
    }
    if (isFirebaseConfigured && db) {
      const firestore = db;
      const batch = writeBatch(firestore);
      data.products.forEach((product, idx) => {
        batch.set(
          doc(firestore, PRODUCTS_COLLECTION, product.id),
          stripUndefined({ ...product, order: idx, updatedAt: new Date().toISOString() })
        );
      });
      data.certifications.forEach((cert, idx) => {
        batch.set(
          doc(firestore, CERTS_COLLECTION, cert.id),
          stripUndefined({ ...cert, order: idx, updatedAt: new Date().toISOString() })
        );
      });
      await batch.commit();
    } else {
      setProducts(data.products);
      setCertifications(data.certifications);
    }
    return {
      ok: true,
      message: `Imported ${data.products.length} products and ${data.certifications.length} certificates.`,
    };
  };

  const resetAll = async () => {
    await resetProducts();
    await resetCertifications();
  };

  return (
    <CatalogContext.Provider
      value={{
        products,
        certifications,
        syncMode: isFirebaseConfigured ? 'firebase' : 'local',
        isLoading,
        firebaseError,
        getProductBySlug,
        addProduct,
        updateProduct,
        deleteProduct,
        resetProducts,
        addCertification,
        updateCertification,
        deleteCertification,
        resetCertifications,
        seedDefaultsToFirebase,
        exportBackup,
        importBackup,
        resetAll,
      }}
    >
      {children}
    </CatalogContext.Provider>
  );
}
