import React, { useEffect, useState } from 'react';
import { InquiryContext, type InquiryItem } from './inquiryStore';

const STORAGE_KEY = 'dv_prime_impex_inquiry_list';

export function InquiryProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<InquiryItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as InquiryItem[]) : [];
    } catch {
      return [];
    }
  });

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage write errors in restricted environments
    }
  }, [items]);

  const addItem = (item: InquiryItem) => {
    setItems((prev) => {
      if (prev.some((existing) => existing.id === item.id)) {
        return prev;
      }
      return [...prev, item];
    });
  };

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const toggleItem = (item: InquiryItem) => {
    setItems((prev) => {
      const exists = prev.some((existing) => existing.id === item.id);
      if (exists) {
        return prev.filter((existing) => existing.id !== item.id);
      }
      return [...prev, item];
    });
  };

  const clearItems = () => setItems([]);

  const isInInquiry = (id: string) => items.some((item) => item.id === id);

  return (
    <InquiryContext.Provider
      value={{
        items,
        isDrawerOpen,
        openDrawer: () => setIsDrawerOpen(true),
        closeDrawer: () => setIsDrawerOpen(false),
        addItem,
        removeItem,
        toggleItem,
        clearItems,
        isInInquiry,
      }}
    >
      {children}
    </InquiryContext.Provider>
  );
}
