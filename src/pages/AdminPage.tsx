import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  type User,
} from 'firebase/auth';
import {
  AlertTriangle,
  Award,
  CheckCircle2,
  Cloud,
  CloudOff,
  ExternalLink,
  FolderKanban,
  LayoutDashboard,
  Lock,
  LogOut,
  Package,
  Pencil,
  Plus,
  Search,
  ShieldCheck,
  Trash2,
  X,
} from 'lucide-react';
import type { Category } from '../data/categories';
import { COMPANY } from '../data/company';
import type { Product } from '../data/products';
import type { CertificationItem } from '../data/certifications';
import type {
  CategoryInput,
  CertificationInput,
  ProductInput,
} from '../context/catalogStore';
import { useCatalog } from '../hooks/useCatalog';
import { useSEO } from '../hooks/useSEO';
import { auth, isFirebaseConfigured } from '../lib/firebase';
import { CategoryFormModal } from '../components/admin/CategoryFormModal';
import { ProductFormModal } from '../components/admin/ProductFormModal';
import { CertificationFormModal } from '../components/admin/CertificationFormModal';

type AdminTab = 'overview' | 'categories' | 'products' | 'certificates';

const ADMIN_SESSION_KEY = 'dv_prime_impex_admin_session';
const ADMIN_PASSWORD_KEY = 'dv_prime_impex_admin_password';
const DEFAULT_ADMIN_PASSWORD = 'admin123';
const FIREBASE_ADMIN_EMAIL =
  (import.meta.env.VITE_FIREBASE_ADMIN_EMAIL as string | undefined)?.trim() ||
  'admin@dvprimeimpex.com';

function getStoredPassword(): string {
  try {
    return localStorage.getItem(ADMIN_PASSWORD_KEY) || DEFAULT_ADMIN_PASSWORD;
  } catch {
    return DEFAULT_ADMIN_PASSWORD;
  }
}

export function AdminPage() {
  useSEO({
    title: `Admin Panel | ${COMPANY.name}`,
    description: `Manage products and certifications for ${COMPANY.name}.`,
    robots: 'noindex, nofollow',
  });

  const {
    categories,
    products,
    certifications,
    syncMode,
    firebaseError,
    addCategory,
    updateCategory,
    deleteCategory,
    addProduct,
    updateProduct,
    deleteProduct,
    addCertification,
    updateCertification,
    deleteCertification,
  } = useCatalog();

  // Auth state
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [authChecking, setAuthChecking] = useState<boolean>(isFirebaseConfigured);
  const [localAuthenticated, setLocalAuthenticated] = useState<boolean>(() => {
    if (isFirebaseConfigured) return false;
    try {
      return sessionStorage.getItem(ADMIN_SESSION_KEY) === 'true';
    } catch {
      return false;
    }
  });

  const [passwordInput, setPasswordInput] = useState('');
  const [signingIn, setSigningIn] = useState(false);
  const [loginError, setLoginError] = useState('');

  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [toast, setToast] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  // Categories state
  const [categorySearch, setCategorySearch] = useState('');
  const [categoryModalOpen, setCategoryModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);

  // Products state
  const [productSearch, setProductSearch] = useState('');
  const [productCategoryFilter, setProductCategoryFilter] = useState('all');
  const [productModalOpen, setProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Certificates state
  const [certModalOpen, setCertModalOpen] = useState(false);
  const [editingCert, setEditingCert] = useState<CertificationItem | null>(null);

  // Delete confirmation modal state
  const [confirmDelete, setConfirmDelete] = useState<{
    kind: 'category' | 'product' | 'certificate';
    id: string;
    label: string;
    extraNote?: string;
  } | null>(null);

  useEffect(() => {
    if (!isFirebaseConfigured || !auth) return;
    const unsub = onAuthStateChanged(auth, (user) => {
      setFirebaseUser(user);
      setAuthChecking(false);
    });
    return () => unsub();
  }, []);

  const isAuthenticated = isFirebaseConfigured ? Boolean(firebaseUser) : localAuthenticated;

  const showToast = (message: string, type: 'success' | 'error' = 'success') => {
    setToast({ type, message });
    window.setTimeout(() => {
      setToast((prev) => (prev?.message === message ? null : prev));
    }, 3500);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');

    if (isFirebaseConfigured && auth) {
      setSigningIn(true);
      try {
        await signInWithEmailAndPassword(auth, FIREBASE_ADMIN_EMAIL, passwordInput);
        setPasswordInput('');
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Login failed.';
        setLoginError(
          msg.includes('invalid-credential') || msg.includes('wrong-password') || msg.includes('user-not-found')
            ? `Incorrect password. Make sure "${FIREBASE_ADMIN_EMAIL}" exists in Firebase Authentication.`
            : msg
        );
      } finally {
        setSigningIn(false);
      }
      return;
    }

    if (passwordInput === getStoredPassword()) {
      setLocalAuthenticated(true);
      setPasswordInput('');
      try {
        sessionStorage.setItem(ADMIN_SESSION_KEY, 'true');
      } catch {
        // Ignore storage errors
      }
    } else {
      setLoginError('Incorrect password. Please try again.');
    }
  };

  const handleLogout = async () => {
    if (isFirebaseConfigured && auth) {
      await signOut(auth);
      return;
    }
    setLocalAuthenticated(false);
    try {
      sessionStorage.removeItem(ADMIN_SESSION_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  const filteredCategories = useMemo(() => {
    const q = categorySearch.trim().toLowerCase();
    if (!q) return categories;
    return categories.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.slug.toLowerCase().includes(q) ||
        c.shortDescription.toLowerCase().includes(q)
    );
  }, [categories, categorySearch]);

  const filteredProducts = useMemo(() => {
    const q = productSearch.trim().toLowerCase();
    return products.filter((p) => {
      const matchesCat =
        productCategoryFilter === 'all' || p.categorySlug === productCategoryFilter;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.categoryName.toLowerCase().includes(q) ||
        p.slug.toLowerCase().includes(q)
      );
    });
  }, [products, productSearch, productCategoryFilter]);

  const categoryCounts = useMemo(() => {
    const map = new Map<string, number>();
    for (const p of products) {
      map.set(p.categorySlug, (map.get(p.categorySlug) ?? 0) + 1);
    }
    return map;
  }, [products]);

  const handleSaveCategory = async (input: CategoryInput) => {
    if (editingCategory) {
      await updateCategory(editingCategory.slug, input);
      showToast(`Updated category "${input.name}".`);
    } else {
      await addCategory(input);
      showToast(`Added category "${input.name}".`);
    }
    setCategoryModalOpen(false);
    setEditingCategory(null);
  };

  const handleSaveProduct = async (input: ProductInput) => {
    try {
      if (editingProduct) {
        await updateProduct(editingProduct.id, input);
        showToast(`Updated product "${input.name}".`);
      } else {
        await addProduct(input);
        showToast(`Added product "${input.name}".`);
      }
      setProductModalOpen(false);
      setEditingProduct(null);
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Failed to save product.', 'error');
    }
  };

  const handleSaveCert = async (input: CertificationInput) => {
    try {
      if (editingCert) {
        await updateCertification(editingCert.id, input);
        showToast(`Updated certificate "${input.name}".`);
      } else {
        await addCertification(input);
        showToast(`Added certificate "${input.name}".`);
      }
      setCertModalOpen(false);
      setEditingCert(null);
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Failed to save certificate.', 'error');
    }
  };

  const executeConfirmedAction = async () => {
    if (!confirmDelete) return;
    try {
      if (confirmDelete.kind === 'category') {
        await deleteCategory(confirmDelete.id);
        if (productCategoryFilter === confirmDelete.id) {
          setProductCategoryFilter('all');
        }
        showToast(`Deleted category "${confirmDelete.label}".`);
      } else if (confirmDelete.kind === 'product') {
        await deleteProduct(confirmDelete.id);
        showToast(`Deleted product "${confirmDelete.label}".`);
      } else if (confirmDelete.kind === 'certificate') {
        await deleteCertification(confirmDelete.id);
        showToast(`Deleted certificate "${confirmDelete.label}".`);
      }
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Action failed.', 'error');
    } finally {
      setConfirmDelete(null);
    }
  };

  if (authChecking) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F7F8F5]">
        <div className="text-center">
          <div className="mx-auto h-9 w-9 animate-spin rounded-full border-4 border-[#0B2B63]/20 border-t-[#0B2B63]" />
          <p className="mt-3 text-sm font-semibold text-[#0B2B63]">
            Checking Firebase session...
          </p>
        </div>
      </div>
    );
  }

  // Login screen
  if (!isAuthenticated) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#F7F8F5] px-4 py-12">
        <div className="w-full max-w-md rounded-2xl border border-[#E5E7EB] bg-white p-8 shadow-sm">
          <div className="flex flex-col items-center text-center">
            <img
              src={COMPANY.logoPath}
              alt={COMPANY.name}
              className="h-20 w-auto object-contain"
            />
            <div className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-[#C99A19]/40 bg-[#F7F1DF] px-3 py-1 text-[11px] font-bold tracking-wider text-[#9A740D] uppercase">
              <Lock className="h-3 w-3" />
              <span>{isFirebaseConfigured ? 'Firebase Admin Auth' : 'Local Admin Access'}</span>
            </div>
            <h1 className="mt-3 font-display text-2xl font-extrabold text-[#0B2B63]">
              Admin Panel Login
            </h1>
            <p className="mt-1.5 text-sm text-[#6B7280]">
              Sign in to manage products and export certificates.
            </p>
          </div>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            {loginError && (
              <div className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
                {loginError}
              </div>
            )}

            <div>
              <label
                htmlFor="admin-password"
                className="mb-1.5 block text-xs font-semibold tracking-wide text-[#0B2B63] uppercase"
              >
                Admin Password
              </label>
              <input
                id="admin-password"
                type="password"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                placeholder="Enter admin password"
                className="w-full rounded-md border border-[#E5E7EB] px-3.5 py-2.5 text-sm text-[#111827] focus:border-[#0B2B63] focus:outline-none"
                autoFocus
                required
              />
            </div>

            <button
              type="submit"
              disabled={signingIn}
              className="w-full rounded-md bg-[#0B2B63] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#071E47] disabled:opacity-60"
            >
              {signingIn ? 'Signing In...' : 'Sign In to Dashboard'}
            </button>
          </form>

          <div className="mt-5 text-center">
            <Link
              to="/"
              className="text-xs font-semibold text-[#0B2B63] hover:text-[#15952F]"
            >
              &larr; Back to Website
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const tabs: Array<{ id: AdminTab; label: string; shortLabel: string; icon: React.ComponentType<{ className?: string }> }> = [
    { id: 'overview', label: 'Overview', shortLabel: 'Home', icon: LayoutDashboard },
    { id: 'categories', label: `Categories (${categories.length})`, shortLabel: 'Categories', icon: FolderKanban },
    { id: 'products', label: `Products (${products.length})`, shortLabel: 'Products', icon: Package },
    { id: 'certificates', label: `Certificates (${certifications.length})`, shortLabel: 'Certs', icon: Award },
  ];

  return (
    <div className="min-h-screen bg-[#F7F8F5] text-[#111827]">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-[#E5E7EB] bg-white">
        <div className="h-1 w-full bg-[#0B2B63]" />
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-2.5 sm:gap-4 sm:px-6 sm:py-3">
          <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
            <img
              src={COMPANY.logoPath}
              alt={COMPANY.name}
              className="h-9 w-auto shrink-0 object-contain sm:h-12"
            />
            <div className="min-w-0 border-l border-[#E5E7EB] pl-2.5 sm:pl-3">
              <p className="truncate font-display text-xs font-bold text-[#0B2B63] sm:text-sm">
                Admin Panel
              </p>
              <span
                className={`inline-flex items-center gap-1 text-[10px] font-bold sm:hidden ${
                  syncMode === 'firebase' ? 'text-[#107825]' : 'text-[#9A740D]'
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    syncMode === 'firebase' ? 'bg-[#15952F]' : 'bg-[#C99A19]'
                  }`}
                />
                {syncMode === 'firebase' ? 'Firebase Live' : 'Local Mode'}
              </span>
              <p className="hidden text-[11px] text-[#6B7280] sm:block">
                Categories, Products &amp; Certifications Manager
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">
            <span
              className={`hidden items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-bold sm:inline-flex ${
                syncMode === 'firebase'
                  ? 'border-[#15952F]/30 bg-[#15952F]/10 text-[#107825]'
                  : 'border-[#C99A19]/40 bg-[#F7F1DF] text-[#9A740D]'
              }`}
            >
              {syncMode === 'firebase' ? (
                <>
                  <Cloud className="h-3.5 w-3.5" />
                  <span>Firebase Live</span>
                </>
              ) : (
                <>
                  <CloudOff className="h-3.5 w-3.5" />
                  <span>Local Mode</span>
                </>
              )}
            </span>

            <Link
              to="/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View Website"
              className="inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-md border border-[#E5E7EB] bg-white px-2.5 py-2 text-xs font-semibold text-[#0B2B63] transition-colors hover:border-[#0B2B63] hover:bg-[#F7F8F5] sm:px-3 sm:text-sm"
            >
              <ExternalLink className="h-4 w-4" />
              <span className="hidden sm:inline">View Website</span>
            </Link>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-md bg-[#0B2B63] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#071E47] sm:text-sm"
            >
              <LogOut className="h-4 w-4" />
              <span>Logout</span>
            </button>
          </div>
        </div>

        {/* Desktop Navigation Tabs (Mobile uses fixed bottom nav bar) */}
        <div className="mx-auto hidden max-w-7xl px-4 md:block sm:px-6">
          <nav className="flex gap-1 border-t border-[#E5E7EB]" aria-label="Admin tabs">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex shrink-0 items-center gap-2 border-b-2 px-4 py-3 text-sm font-semibold transition-colors ${
                    isActive
                      ? 'border-[#15952F] text-[#0B2B63]'
                      : 'border-transparent text-[#6B7280] hover:text-[#0B2B63]'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Mobile Bottom Navigation Bar */}
      <nav
        aria-label="Mobile admin navigation"
        className="fixed right-0 bottom-0 left-0 z-30 border-t border-[#E5E7EB] bg-white/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-2px_10px_rgba(11,43,99,0.06)] backdrop-blur-md md:hidden"
      >
        <div className="grid grid-cols-4">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setActiveTab(tab.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`relative flex min-h-[60px] flex-col items-center justify-center gap-1 px-1 py-2 text-[11px] font-semibold transition-colors ${
                  isActive ? 'text-[#0B2B63]' : 'text-[#6B7280]'
                }`}
              >
                {isActive && (
                  <span className="absolute top-0 right-4 left-4 h-0.5 rounded-full bg-[#15952F]" />
                )}
                <Icon className={`h-5 w-5 ${isActive ? 'text-[#15952F]' : 'text-[#6B7280]'}`} />
                <span className="truncate">{tab.shortLabel}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Toast Notification */}
      {toast && (
        <div className="fixed right-4 bottom-20 left-4 z-50 sm:left-auto sm:max-w-sm md:bottom-4">
          <div
            className={`flex items-center gap-2.5 rounded-xl border px-4 py-3 text-sm font-semibold shadow-lg ${
              toast.type === 'success'
                ? 'border-[#15952F]/30 bg-white text-[#0B2B63]'
                : 'border-red-200 bg-red-50 text-red-700'
            }`}
          >
            {toast.type === 'success' ? (
              <CheckCircle2 className="h-5 w-5 shrink-0 text-[#15952F]" />
            ) : (
              <AlertTriangle className="h-5 w-5 shrink-0 text-red-600" />
            )}
            <span className="flex-1">{toast.message}</span>
            <button
              type="button"
              onClick={() => setToast(null)}
              className="ml-1 rounded p-1 text-[#6B7280] hover:text-[#111827]"
              aria-label="Dismiss notification"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-3.5 py-5 pb-24 sm:px-6 sm:py-8 md:pb-8">
        {firebaseError && (
          <div className="mb-5 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700 sm:text-sm">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
            <div>
              <strong className="font-bold">Firebase Sync Error:</strong>{' '}
              {firebaseError}
            </div>
          </div>
        )}

        {/* OVERVIEW TAB */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-xl border border-[#E5E7EB] bg-white p-6 shadow-2xs">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-bold tracking-wider text-[#6B7280] uppercase">
                    Total Products
                  </p>
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0B2B63]/10 text-[#0B2B63]">
                    <Package className="h-5 w-5" />
                  </div>
                </div>
                <p className="mt-3 font-display text-3xl font-extrabold text-[#0B2B63]">
                  {products.length}
                </p>
                <button
                  type="button"
                  onClick={() => setActiveTab('products')}
                  className="mt-3 text-xs font-semibold text-[#15952F] hover:underline"
                >
                  Manage Products &rarr;
                </button>
              </div>

              <div className="rounded-xl border border-[#E5E7EB] bg-white p-6 shadow-2xs">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-bold tracking-wider text-[#6B7280] uppercase">
                    Categories
                  </p>
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#15952F]/10 text-[#15952F]">
                    <FolderKanban className="h-5 w-5" />
                  </div>
                </div>
                <p className="mt-3 font-display text-3xl font-extrabold text-[#0B2B63]">
                  {categories.length}
                </p>
                <button
                  type="button"
                  onClick={() => setActiveTab('categories')}
                  className="mt-3 text-xs font-semibold text-[#15952F] hover:underline"
                >
                  Manage Categories &rarr;
                </button>
              </div>

              <div className="rounded-xl border border-[#E5E7EB] bg-white p-6 shadow-2xs">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-bold tracking-wider text-[#6B7280] uppercase">
                    Certificates
                  </p>
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#C99A19]/15 text-[#9A740D]">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                </div>
                <p className="mt-3 font-display text-3xl font-extrabold text-[#0B2B63]">
                  {certifications.length}
                </p>
                <button
                  type="button"
                  onClick={() => setActiveTab('certificates')}
                  className="mt-3 text-xs font-semibold text-[#15952F] hover:underline"
                >
                  Manage Certificates &rarr;
                </button>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-[#E5E7EB] bg-white p-6">
                <h2 className="font-display text-lg font-bold text-[#0B2B63]">
                  Quick Actions
                </h2>
                <p className="mt-1 text-sm text-[#6B7280]">
                  Add a new category, product, or upload a registration certificate in seconds.
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setEditingCategory(null);
                      setActiveTab('categories');
                      setCategoryModalOpen(true);
                    }}
                    className="inline-flex items-center gap-2 rounded-md border border-[#0B2B63]/25 bg-[#F7F8F5] px-4 py-2.5 text-sm font-semibold text-[#0B2B63] transition-colors hover:border-[#0B2B63] hover:bg-white"
                  >
                    <Plus className="h-4 w-4" />
                    <span>Add Category</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setEditingProduct(null);
                      setActiveTab('products');
                      setProductModalOpen(true);
                    }}
                    className="inline-flex items-center gap-2 rounded-md bg-[#0B2B63] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#071E47]"
                  >
                    <Plus className="h-4 w-4" />
                    <span>Add Product</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setEditingCert(null);
                      setActiveTab('certificates');
                      setCertModalOpen(true);
                    }}
                    className="inline-flex items-center gap-2 rounded-md bg-[#15952F] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#107825]"
                  >
                    <Plus className="h-4 w-4" />
                    <span>Add Certificate</span>
                  </button>
                </div>
              </div>

              <div className="rounded-xl border border-[#E5E7EB] bg-white p-6">
                <h2 className="font-display text-lg font-bold text-[#0B2B63]">
                  Products by Category
                </h2>
                <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {categories.map((category) => (
                    <button
                      key={category.slug}
                      type="button"
                      onClick={() => {
                        setProductCategoryFilter(category.slug);
                        setActiveTab('products');
                      }}
                      className="flex items-center justify-between rounded-lg border border-[#E5E7EB] bg-[#F7F8F5] px-3 py-2 text-left text-xs transition-colors hover:border-[#0B2B63]"
                    >
                      <span className="truncate font-semibold text-[#374151]">
                        {category.name}
                      </span>
                      <span className="ml-2 rounded-full bg-white px-2 py-0.5 font-bold text-[#0B2B63]">
                        {categoryCounts.get(category.slug) ?? 0}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* CATEGORIES TAB */}
        {activeTab === 'categories' && (
          <div className="space-y-5">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <h1 className="font-display text-2xl font-bold text-[#0B2B63]">
                  Manage Categories
                </h1>
                <p className="text-sm text-[#6B7280]">
                  Add, edit, or remove product categories shown across the Home page, Footer, and Products filters.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setEditingCategory(null);
                  setCategoryModalOpen(true);
                }}
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md bg-[#0B2B63] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#071E47] sm:w-auto"
              >
                <Plus className="h-4 w-4" />
                <span>Add New Category</span>
              </button>
            </div>

            {/* Search */}
            <div className="rounded-xl border border-[#E5E7EB] bg-white p-4">
              <div className="relative">
                <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#9CA3AF]" />
                <input
                  type="search"
                  value={categorySearch}
                  onChange={(e) => setCategorySearch(e.target.value)}
                  placeholder="Search by category name, slug, or description..."
                  className="w-full rounded-md border border-[#E5E7EB] py-2 pr-3 pl-9 text-sm focus:border-[#0B2B63] focus:outline-none"
                />
              </div>
            </div>

            {/* Mobile Categories Cards */}
            <div className="space-y-3 md:hidden">
              {filteredCategories.length === 0 ? (
                <div className="rounded-xl border border-dashed border-[#E5E7EB] bg-white p-8 text-center text-sm text-[#6B7280]">
                  No categories match your search.
                </div>
              ) : (
                filteredCategories.map((category) => {
                  const count = categoryCounts.get(category.slug) ?? 0;
                  return (
                    <div
                      key={category.slug}
                      className="rounded-xl border border-[#E5E7EB] bg-white p-3.5 shadow-2xs"
                    >
                      <div className="flex items-start gap-3">
                        <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-[#E5E7EB] bg-[#F7F8F5]">
                          {category.imageSrc || category.assetSlot ? (
                            <img
                              src={category.imageSrc || category.assetSlot}
                              alt={category.name}
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <FolderKanban className="h-6 w-6 text-[#9CA3AF]" />
                          )}
                        </div>
                        <div className="min-w-0 flex-1">
                          <span className="inline-block rounded-full bg-[#F7F8F5] px-2 py-0.5 text-[10px] font-semibold text-[#15952F]">
                            {count} {count === 1 ? 'product' : 'products'}
                          </span>
                          <p className="mt-1 truncate font-display text-sm font-bold text-[#0B2B63]">
                            {category.name}
                          </p>
                          <p className="mt-0.5 line-clamp-2 text-xs text-[#6B7280]">
                            {category.shortDescription}
                          </p>
                        </div>
                      </div>

                      <div className="mt-3 grid grid-cols-2 gap-2 border-t border-[#E5E7EB] pt-3">
                        <button
                          type="button"
                          onClick={() => {
                            setEditingCategory(category);
                            setCategoryModalOpen(true);
                          }}
                          className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-md border border-[#E5E7EB] bg-white px-3 py-2 text-xs font-semibold text-[#0B2B63] transition-colors active:bg-[#F7F8F5]"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                          <span>Edit</span>
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setConfirmDelete({
                              kind: 'category',
                              id: category.slug,
                              label: category.name,
                              extraNote:
                                count > 0
                                  ? `${count} product${count === 1 ? '' : 's'} currently use this category. They will stay in the catalogue but won't appear under this filter until reassigned.`
                                  : undefined,
                            })
                          }
                          className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-xs font-semibold text-red-700 transition-colors active:bg-red-100"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          <span>Delete</span>
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Desktop Categories Table */}
            <div className="hidden overflow-hidden rounded-xl border border-[#E5E7EB] bg-white shadow-2xs md:block">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[680px] text-left text-sm">
                  <thead className="border-b border-[#E5E7EB] bg-[#F7F8F5] text-xs font-bold tracking-wider text-[#0B2B63] uppercase">
                    <tr>
                      <th className="px-4 py-3">Category</th>
                      <th className="px-4 py-3">Slug</th>
                      <th className="px-4 py-3">Products</th>
                      <th className="px-4 py-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E5E7EB]">
                    {filteredCategories.length === 0 ? (
                      <tr>
                        <td colSpan={4} className="px-4 py-12 text-center text-sm text-[#6B7280]">
                          No categories match your search.
                        </td>
                      </tr>
                    ) : (
                      filteredCategories.map((category) => {
                        const count = categoryCounts.get(category.slug) ?? 0;
                        return (
                          <tr key={category.slug} className="transition-colors hover:bg-[#FAF9F5]">
                            <td className="px-4 py-3">
                              <div className="flex items-center gap-3">
                                <div className="flex h-12 w-14 shrink-0 items-center justify-center overflow-hidden rounded-md border border-[#E5E7EB] bg-[#F7F8F5]">
                                  {category.imageSrc || category.assetSlot ? (
                                    <img
                                      src={category.imageSrc || category.assetSlot}
                                      alt={category.name}
                                      className="h-full w-full object-cover"
                                    />
                                  ) : (
                                    <FolderKanban className="h-5 w-5 text-[#9CA3AF]" />
                                  )}
                                </div>
                                <div className="min-w-0">
                                  <p className="truncate font-semibold text-[#0B2B63]">
                                    {category.name}
                                  </p>
                                  <p className="line-clamp-1 max-w-sm text-xs text-[#6B7280]">
                                    {category.shortDescription}
                                  </p>
                                </div>
                              </div>
                            </td>
                            <td className="px-4 py-3 font-mono text-xs text-[#6B7280]">
                              {category.slug}
                            </td>
                            <td className="px-4 py-3">
                              <span className="inline-block rounded-full bg-[#F7F8F5] px-2.5 py-1 text-xs font-semibold text-[#15952F]">
                                {count}
                              </span>
                            </td>
                            <td className="px-4 py-3 text-right">
                              <div className="inline-flex items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() => {
                                    setEditingCategory(category);
                                    setCategoryModalOpen(true);
                                  }}
                                  className="inline-flex items-center gap-1 rounded-md border border-[#E5E7EB] bg-white px-2.5 py-1.5 text-xs font-semibold text-[#0B2B63] transition-colors hover:border-[#0B2B63] hover:bg-[#F7F8F5]"
                                >
                                  <Pencil className="h-3.5 w-3.5" />
                                  <span>Edit</span>
                                </button>
                                <button
                                  type="button"
                                  onClick={() =>
                                    setConfirmDelete({
                                      kind: 'category',
                                      id: category.slug,
                                      label: category.name,
                                      extraNote:
                                        count > 0
                                          ? `${count} product${count === 1 ? '' : 's'} currently use this category. They will stay in the catalogue but won't appear under this filter until reassigned.`
                                          : undefined,
                                    })
                                  }
                                  className="inline-flex items-center gap-1 rounded-md border border-red-200 bg-red-50 px-2.5 py-1.5 text-xs font-semibold text-red-700 transition-colors hover:bg-red-100"
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                  <span>Delete</span>
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* PRODUCTS TAB */}
        {activeTab === 'products' && (
          <div className="space-y-5">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <h1 className="font-display text-2xl font-bold text-[#0B2B63]">
                  Manage Products
                </h1>
                <p className="text-sm text-[#6B7280]">
                  Add, edit, or remove products displayed across the catalogue.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setEditingProduct(null);
                  setProductModalOpen(true);
                }}
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md bg-[#0B2B63] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#071E47] sm:w-auto"
              >
                <Plus className="h-4 w-4" />
                <span>Add New Product</span>
              </button>
            </div>

            {/* Filters */}
            <div className="flex flex-col gap-3 rounded-xl border border-[#E5E7EB] bg-white p-4 sm:flex-row sm:items-center">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#9CA3AF]" />
                <input
                  type="search"
                  value={productSearch}
                  onChange={(e) => setProductSearch(e.target.value)}
                  placeholder="Search by product name, category, or slug..."
                  className="w-full rounded-md border border-[#E5E7EB] py-2 pr-3 pl-9 text-sm focus:border-[#0B2B63] focus:outline-none"
                />
              </div>

              <select
                value={productCategoryFilter}
                onChange={(e) => setProductCategoryFilter(e.target.value)}
                className="rounded-md border border-[#E5E7EB] bg-white px-3 py-2 text-sm text-[#111827] focus:border-[#0B2B63] focus:outline-none"
              >
                <option value="all">All Categories ({products.length})</option>
                {categories.map((category) => (
                  <option key={category.slug} value={category.slug}>
                    {category.name} ({categoryCounts.get(category.slug) ?? 0})
                  </option>
                ))}
              </select>
            </div>

            {/* Mobile Products Cards */}
            <div className="space-y-3 md:hidden">
              {filteredProducts.length === 0 ? (
                <div className="rounded-xl border border-dashed border-[#E5E7EB] bg-white p-8 text-center text-sm text-[#6B7280]">
                  No products match your search/filter.
                </div>
              ) : (
                filteredProducts.map((product) => (
                  <div
                    key={product.id}
                    className="rounded-xl border border-[#E5E7EB] bg-white p-3.5 shadow-2xs"
                  >
                    <div className="flex items-start gap-3">
                      <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-[#E5E7EB] bg-[#F7F8F5]">
                        {product.imageSrc || product.assetSlot ? (
                          <img
                            src={product.imageSrc || product.assetSlot}
                            alt={product.name}
                            className="h-full w-full object-contain"
                          />
                        ) : (
                          <Package className="h-6 w-6 text-[#9CA3AF]" />
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <span className="inline-block rounded-full bg-[#F7F8F5] px-2 py-0.5 text-[10px] font-semibold text-[#15952F]">
                          {product.categoryName}
                        </span>
                        <p className="mt-1 truncate font-display text-sm font-bold text-[#0B2B63]">
                          {product.name}
                        </p>
                        <p className="mt-0.5 line-clamp-2 text-xs text-[#6B7280]">
                          {product.shortSummary}
                        </p>
                      </div>
                    </div>

                    <div className="mt-3 grid grid-cols-2 gap-2 border-t border-[#E5E7EB] pt-3">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingProduct(product);
                          setProductModalOpen(true);
                        }}
                        className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-md border border-[#E5E7EB] bg-white px-3 py-2 text-xs font-semibold text-[#0B2B63] transition-colors active:bg-[#F7F8F5]"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                        <span>Edit</span>
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setConfirmDelete({
                            kind: 'product',
                            id: product.id,
                            label: product.name,
                          })
                        }
                        className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-xs font-semibold text-red-700 transition-colors active:bg-red-100"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        <span>Delete</span>
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Desktop Products Table */}
            <div className="hidden overflow-hidden rounded-xl border border-[#E5E7EB] bg-white shadow-2xs md:block">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[680px] text-left text-sm">
                  <thead className="border-b border-[#E5E7EB] bg-[#F7F8F5] text-xs font-bold tracking-wider text-[#0B2B63] uppercase">
                    <tr>
                      <th className="px-4 py-3">Product</th>
                      <th className="px-4 py-3">Category</th>
                      <th className="px-4 py-3">Slug</th>
                      <th className="px-4 py-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E5E7EB]">
                    {filteredProducts.length === 0 ? (
                      <tr>
                        <td colSpan={4} className="px-4 py-12 text-center text-sm text-[#6B7280]">
                          No products match your search/filter.
                        </td>
                      </tr>
                    ) : (
                      filteredProducts.map((product) => (
                        <tr key={product.id} className="transition-colors hover:bg-[#FAF9F5]">
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-3">
                              <div className="flex h-12 w-14 shrink-0 items-center justify-center overflow-hidden rounded-md border border-[#E5E7EB] bg-[#F7F8F5]">
                                {product.imageSrc || product.assetSlot ? (
                                  <img
                                    src={product.imageSrc || product.assetSlot}
                                    alt={product.name}
                                    className="h-full w-full object-contain"
                                  />
                                ) : (
                                  <Package className="h-5 w-5 text-[#9CA3AF]" />
                                )}
                              </div>
                              <div className="min-w-0">
                                <p className="truncate font-semibold text-[#0B2B63]">
                                  {product.name}
                                </p>
                                <p className="line-clamp-1 max-w-xs text-xs text-[#6B7280]">
                                  {product.shortSummary}
                                </p>
                              </div>
                            </div>
                          </td>
                          <td className="px-4 py-3">
                            <span className="inline-block rounded-full bg-[#F7F8F5] px-2.5 py-1 text-xs font-semibold text-[#15952F]">
                              {product.categoryName}
                            </span>
                          </td>
                          <td className="px-4 py-3 font-mono text-xs text-[#6B7280]">
                            {product.slug}
                          </td>
                          <td className="px-4 py-3 text-right">
                            <div className="inline-flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => {
                                  setEditingProduct(product);
                                  setProductModalOpen(true);
                                }}
                                className="inline-flex items-center gap-1 rounded-md border border-[#E5E7EB] bg-white px-2.5 py-1.5 text-xs font-semibold text-[#0B2B63] transition-colors hover:border-[#0B2B63] hover:bg-[#F7F8F5]"
                              >
                                <Pencil className="h-3.5 w-3.5" />
                                <span>Edit</span>
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  setConfirmDelete({
                                    kind: 'product',
                                    id: product.id,
                                    label: product.name,
                                  })
                                }
                                className="inline-flex items-center gap-1 rounded-md border border-red-200 bg-red-50 px-2.5 py-1.5 text-xs font-semibold text-red-700 transition-colors hover:bg-red-100"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                                <span>Delete</span>
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* CERTIFICATES TAB */}
        {activeTab === 'certificates' && (
          <div className="space-y-5">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <h1 className="font-display text-2xl font-bold text-[#0B2B63]">
                  Manage Certificates
                </h1>
                <p className="text-sm text-[#6B7280]">
                  Add, edit, or remove official registrations and export approvals shown on Home &amp; About pages.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setEditingCert(null);
                  setCertModalOpen(true);
                }}
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md bg-[#15952F] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#107825] sm:w-auto"
              >
                <Plus className="h-4 w-4" />
                <span>Add New Certificate</span>
              </button>
            </div>

            {certifications.length === 0 ? (
              <div className="rounded-xl border border-dashed border-[#E5E7EB] bg-white p-12 text-center">
                <Award className="mx-auto h-10 w-10 text-[#9CA3AF]" />
                <h2 className="mt-3 font-display text-lg font-bold text-[#0B2B63]">
                  No certificates added
                </h2>
                <p className="mt-1 text-sm text-[#6B7280]">
                  Click &ldquo;Add New Certificate&rdquo; to display a registration badge on your site.
                </p>
              </div>
            ) : (
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {certifications.map((cert) => (
                  <div
                    key={cert.id}
                    className="flex flex-col overflow-hidden rounded-xl border border-[#E5E7EB] bg-white shadow-2xs"
                  >
                    <div
                      className={`flex h-28 items-center justify-center border-b border-[#E5E7EB] p-4 ${
                        cert.darkBg ? 'bg-[#221E5A]' : 'bg-[#FAF9F5]'
                      }`}
                    >
                      <img
                        src={cert.logoSrc}
                        alt={cert.alt}
                        className="max-h-full max-w-full object-contain"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-4">
                      <h3 className="font-display text-base font-bold text-[#0B2B63]">
                        {cert.name}
                      </h3>
                      <p className="mt-0.5 text-xs text-[#6B7280]">{cert.subtitle}</p>
                      <p className="mt-2 truncate text-[11px] text-[#9CA3AF]" title={cert.alt}>
                        Alt: {cert.alt}
                      </p>

                      <div className="mt-4 flex items-center gap-2 border-t border-[#E5E7EB] pt-3">
                        <button
                          type="button"
                          onClick={() => {
                            setEditingCert(cert);
                            setCertModalOpen(true);
                          }}
                          className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-1.5 rounded-md border border-[#E5E7EB] bg-white px-3 py-2 text-xs font-semibold text-[#0B2B63] transition-colors hover:border-[#0B2B63] hover:bg-[#F7F8F5]"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                          <span>Edit</span>
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setConfirmDelete({
                              kind: 'certificate',
                              id: cert.id,
                              label: cert.name,
                            })
                          }
                          className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-1.5 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-xs font-semibold text-red-700 transition-colors hover:bg-red-100"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          <span>Delete</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

      </main>

      {/* Modals */}
      {categoryModalOpen && (
        <CategoryFormModal
          key={editingCategory?.slug ?? 'new-category'}
          initialCategory={editingCategory}
          onClose={() => {
            setCategoryModalOpen(false);
            setEditingCategory(null);
          }}
          onSave={handleSaveCategory}
        />
      )}

      {productModalOpen && (
        <ProductFormModal
          key={editingProduct?.id ?? 'new-product'}
          initialProduct={editingProduct}
          onClose={() => {
            setProductModalOpen(false);
            setEditingProduct(null);
          }}
          onSave={handleSaveProduct}
        />
      )}

      {certModalOpen && (
        <CertificationFormModal
          key={editingCert?.id ?? 'new-cert'}
          initialCertification={editingCert}
          onClose={() => {
            setCertModalOpen(false);
            setEditingCert(null);
          }}
          onSave={handleSaveCert}
        />
      )}

      {/* Delete / Reset Confirmation Modal */}
      {confirmDelete && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-md rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-2xl">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-red-100 text-red-700">
                <AlertTriangle className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-[#0B2B63]">
                  Confirm Action
                </h3>
                <p className="mt-1 text-sm text-[#4B5563]">
                  Are you sure you want to delete{' '}
                  <strong className="text-[#111827]">{confirmDelete.label}</strong>?
                </p>
                {confirmDelete.extraNote && (
                  <p className="mt-2 rounded-lg border border-[#C99A19]/30 bg-[#F7F1DF] px-3 py-2 text-xs text-[#7C5C08]">
                    {confirmDelete.extraNote}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-6 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setConfirmDelete(null)}
                className="rounded-md border border-[#E5E7EB] bg-white px-4 py-2 text-sm font-semibold text-[#374151] hover:bg-[#F7F8F5]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={executeConfirmedAction}
                className="rounded-md bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700"
              >
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
