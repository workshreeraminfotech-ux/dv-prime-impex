import { createContext } from 'react';

export interface InquiryItem {
  id: string;
  slug: string;
  name: string;
  categoryName: string;
}

export interface InquiryContextValue {
  items: InquiryItem[];
  isDrawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  addItem: (item: InquiryItem) => void;
  removeItem: (id: string) => void;
  toggleItem: (item: InquiryItem) => void;
  clearItems: () => void;
  isInInquiry: (id: string) => boolean;
}

export const InquiryContext = createContext<InquiryContextValue | undefined>(undefined);
